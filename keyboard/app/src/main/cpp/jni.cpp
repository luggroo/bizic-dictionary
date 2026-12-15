#include <jni.h>

#include "lexicon.hpp"
#ifdef BIZIC_EXPERIMENT
#include "session.hpp"
#include "language_rules.hpp"
#include "personal.hpp"
#include "physical_keys.hpp"
#include <algorithm>
#include <set>
#include <tuple>
#include <utility>
#endif
#include "strokes.hpp"
#include "edit.hpp"

#include <codecvt>
#include <cstdint>
#include <limits>
#include <locale>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>

namespace {

// JNI modified UTF-8 encodes NUL and supplementary characters differently from
// the UTF-8 shared by the data files and the native backend. Decode output
// into Java UTF-16 and receive Java UTF-8 as byte arrays.
std::string bytes(JNIEnv* env, jbyteArray input) {
    if (!input) throw std::invalid_argument("Missing UTF-8 input");
    const jsize length = env->GetArrayLength(input);
    std::string result(static_cast<size_t>(length), '\0');
    if (length) env->GetByteArrayRegion(input, 0, length, reinterpret_cast<jbyte*>(result.data()));
    if (env->ExceptionCheck()) throw std::runtime_error("Could not read UTF-8 input");
    return result;
}

jsize lengthOf(size_t count) {
    if (count > static_cast<size_t>(std::numeric_limits<jsize>::max())) {
        throw std::length_error("Result exceeds Java collection limits");
    }
    return static_cast<jsize>(count);
}

jstring stringToJava(JNIEnv* env, const std::string& value) {
    std::wstring_convert<std::codecvt_utf8_utf16<char16_t>, char16_t> codec;
    const auto utf16 = codec.from_bytes(value);
    return env->NewString(reinterpret_cast<const jchar*>(utf16.data()), lengthOf(utf16.size()));
}

template <class T> T* model(jlong address) {
    if (!address) throw std::invalid_argument("Model is closed");
    return reinterpret_cast<T*>(static_cast<uintptr_t>(address));
}

template <class T> jlong makeModel(JNIEnv* env, jbyteArray input) {
    auto value = std::make_unique<T>(bytes(env, input));
    return static_cast<jlong>(reinterpret_cast<uintptr_t>(value.release()));
}

void raise(JNIEnv* env, const char* className, const char* message) {
    if (env->ExceptionCheck()) return;
    jclass type = env->FindClass(className);
    if (type) env->ThrowNew(type, message);
}

template<typename T, typename Function>
T guarded(JNIEnv* env, const char* error, Function operation) {
    try { return operation(); }
    catch (const std::bad_alloc&) { raise(env, "java/lang/OutOfMemoryError", "Insufficient memory for Tujia keyboard"); }
    catch (const std::exception& e) { raise(env, error, e.what()); }
    catch (...) { raise(env, error, "Unknown error in Tujia keyboard"); }
    return T{};
}

#ifdef BIZIC_EXPERIMENT
// LexiconStore shares one dictionary across editors. Rehydrate transient
// session state from the caller's editor context, never a process-wide history.
bool sessionQuery(const tujia::Lexicon& lexicon, const std::string& input, tujia::Mode mode,
                  tujia::Orthography style, int operation, const std::string& history,
                  uint32_t chineseInput, std::vector<tujia::Choice>& choices) {
    tujia::Request request;
    request.input = input;
    request.mode = mode;
    request.output = style == tujia::Orthography::Ye ? tujia::Output::Ye : tujia::Output::Marked;
    request.chineseInput = chineseInput;
    request.handwritten = operation == 11;
    request.includeExtensions = operation == 8;
    using tujia::Intent;
    switch (operation) {
        case 0: request.intent = Intent::Lookup; break;
        case 1: request.intent = Intent::HandwritingSuggestions; break;
        case 2:
            request.intent = Intent::Next;
            request.input.clear(); // The IDs travel as context, never as editor offsets.
            break;
        case 3: request.intent = Intent::Syllable; break;
        case 4: request.intent = Intent::Completion; break;
        case 5: case 8: request.intent = Intent::Handwritten; break;
        case 6: request.intent = Intent::NextGlyph; break;
        case 10: case 11: request.intent = Intent::Reverse; break;
        case 12:
            request.intent = Intent::Mixed;
            // ChineseInputOptions always includes at least one flag when enabled.
            request.allowReverse = chineseInput != 0;
            request.preferSpelling = true;
            break;
        default: return false; // stroke/readings/space helpers retain their native entry points
    }
    tujia::Session session(lexicon);
    session.reset(operation == 2 ? input : history);
    choices = session.query(request);
    if (operation == 12) {
        // Mixed consumes a whole segment. Keep shorter edits, syllable cards,
        // verbatim Han and other mobile-only actions from the SAME lexicon.
        // Never drop a distinct source ID or a different consumption range.
        request.intent = Intent::Lookup;
        auto mobile = session.query(request);
        // The direct lookup already resolves reviewed loan forms. Restore
        // that same whole-word action ahead of its ordinary homophones and
        // reverse duplicates, but never displace an attested OV expression.
        if (mode == tujia::Mode::Han && !choices.empty() && !mobile.empty() &&
                mobile.front().plainHanLoan && choices.front().rankReason != "ov") {
            const auto& loan = mobile.front();
            auto reviewed = std::find_if(choices.begin(), choices.end(), [&](const tujia::Choice& c) {
                return c.source == "dictionary" && !c.chineseReverse && c.plainHanLoan &&
                       c.lexemeIds == loan.lexemeIds && c.text == loan.text && c.consumed == loan.consumed;
            });
            if (reviewed != choices.end()) std::rotate(choices.begin(), reviewed, reviewed + 1);
        }
        // Han cards group identical written forms. Keep one leading direct
        // spelling, then expose distinct reverse senses before the remaining
        // direct homophones, as on the legacy four-column Android strip.
        if (mode == tujia::Mode::Han && !choices.empty() &&
            choices.front().source == "dictionary" && !choices.front().chineseReverse) {
            std::stable_partition(choices.begin() + 1, choices.end(),
                [](const tujia::Choice& c) { return c.source == "reverse" && !c.composed; });
            for (size_t i = 0; i < choices.size(); ++i) choices[i].rank = static_cast<int>(i);
        }
        auto identity = [](const tujia::Choice& c) {
            return std::tie(c.kind, c.syllableOnly, c.consumed, c.lexemeIds, c.text,
                            c.meaning, c.hanSenseId, c.lastSyllable);
        };
        using Key = decltype(identity(std::declval<const tujia::Choice&>()));
        // The keys borrow the existing choices. Appending must not relocate them.
        choices.reserve(choices.size() + mobile.size());
        std::set<Key> whole;
        for (const auto& c : choices) whole.insert(identity(c));
        for (auto& c : mobile) {
            if (whole.count(identity(c))) continue;
            c.rank = static_cast<int>(choices.size());
            choices.push_back(std::move(c));
        }
    }
    return true;
}

bool attachSession(JNIEnv* env, jobject item, jmethodID method, jclass strings, jstring empty, const tujia::Choice& c) {
    // Keep field order in sync with CandidateEngine.SessionInfo.
    const std::string* fields[] = {&c.history, &c.source, &c.pos, &c.dialect, &c.rankReason,
                                   &c.verbHost, &c.chain, &c.allowedTones, &c.fixedTone};
    const size_t count = sizeof(fields) / sizeof(fields[0]);
    jobjectArray data = env->NewObjectArray(lengthOf(count + c.nextEndings.size()), strings, empty);
    if (!data) return false;
    for (size_t j = 0; j < count + c.nextEndings.size(); ++j) {
        const auto& field = j < count ? *fields[j] : c.nextEndings[j - count];
        if (field.empty()) continue;
        jstring part = stringToJava(env, field);
        if (!part) return false;
        env->SetObjectArrayElement(data, static_cast<jsize>(j), part);
        env->DeleteLocalRef(part);
        if (env->ExceptionCheck()) return false;
    }
    env->CallVoidMethod(item, method, data, c.start, c.end, c.rank, static_cast<jboolean>(c.composed),
                        static_cast<jboolean>(c.loan));
    env->DeleteLocalRef(data);
    return !env->ExceptionCheck();
}
#endif

constexpr auto LOAD_ERROR = "java/io/IOException";
constexpr auto CALL_ERROR = "java/lang/IllegalStateException";
} // namespace

extern "C" JNIEXPORT jboolean JNICALL
Java_biz_tujia_ime_NativeCore_sessionEnabled(JNIEnv*, jclass) {
#ifdef BIZIC_EXPERIMENT
    return JNI_TRUE;
#else
    return JNI_FALSE;
#endif
}

#ifdef BIZIC_EXPERIMENT
extern "C" JNIEXPORT jobject JNICALL
Java_biz_tujia_ime_NativeCore_physicalIpa(JNIEnv* env, jclass, jlong handle, jbyteArray raw,
                                        jint selected, jint key) {
    return guarded<jobject>(env, CALL_ERROR, [&]() -> jobject {
        tujia::PhysicalKeys keys;
        for (char ch : bytes(env, raw)) if (!keys.insert(ch)) return nullptr;
        // Same controls as tji_session_ipa_key. Replay is bounded to 512 raw
        // ASCII keys. The editor can discard a segment without native cleanup.
        const bool move = key == 9 || key == -2 || key == -1;
        if (move) {
            if (keys.input().empty()) return nullptr;
        } else if (key == 8) {
            if (!keys.backspace()) return nullptr;
        } else if (key < 32 || key > 126 || !keys.insert(static_cast<char>(key))) return nullptr;
        tujia::Session session(*model<tujia::Lexicon>(handle));
        auto menu = session.query({keys.input(), tujia::Mode::Pinyin, tujia::Output::DirectIpa});
        if (move) {
            if (menu.size() < 2) return nullptr; // allow ordinary focus navigation
            keys.move(selected, menu.size());
            keys.move(key == -1 ? -1 : 1, menu.size());
        }
        if (menu.empty() && !keys.input().empty()) return nullptr;
        auto type = env->FindClass("biz/tujia/ime/CandidateEngine$PhysicalIpa");
        if (!type) return nullptr;
        auto init = env->GetMethodID(type, "<init>", "(Ljava/lang/String;Ljava/lang/String;I)V");
        if (!init) return nullptr;
        auto input = stringToJava(env, keys.input());
        if (!input) return nullptr;
        auto output = stringToJava(env, menu.empty() ? "" : menu[keys.index()].text);
        if (!output) return nullptr;
        return env->NewObject(type, init, input, output, lengthOf(keys.index()));
    });
}

extern "C" JNIEXPORT jintArray JNICALL
Java_biz_tujia_ime_NativeCore_rankPersonal(JNIEnv* env, jclass, jintArray input) {
    return guarded<jintArray>(env, CALL_ERROR, [&]() -> jintArray {
        if (!input) throw std::invalid_argument("Missing personal counts");
        const auto size = env->GetArrayLength(input);
        std::vector<int32_t> counts(size);
        if (size) env->GetIntArrayRegion(input, 0, size, counts.data());
        if (env->ExceptionCheck()) return nullptr;
        const auto order = tujia::rankPersonal(counts.data(), counts.size());
        auto result = env->NewIntArray(lengthOf(order.size()));
        if (result && !order.empty()) env->SetIntArrayRegion(result, 0, lengthOf(order.size()), order.data());
        return result;
    });
}

// Read the same generated rules as Session. The editor owns the anchor and
// learned frequency. Neither should change which endings the host permits.
extern "C" JNIEXPORT jobjectArray JNICALL
Java_biz_tujia_ime_VerbEndings_endings(JNIEnv* env, jclass, jbyteArray rawChain,
                                      jbyteArray rawPrefix, jboolean ye) {
    return guarded<jobjectArray>(env, CALL_ERROR, [&]() -> jobjectArray {
        using namespace tujia::rules;
        const auto chain = bytes(env, rawChain);
        const auto prefix = bytes(env, rawPrefix);
        jclass type = env->FindClass("biz/tujia/ime/VerbEndings$Option");
        if (!type) return nullptr;
        auto init = env->GetMethodID(type, "<init>",
                "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;IZ)V");
        if (!init) return nullptr;
        std::vector<std::pair<const Ending*, int>> menu;
        int order = -1;
        std::string_view previous;
        for (const auto& e : endings) {
            if ((e.modal && prefix.empty()) || !follows(chain, e.base)) continue;
            if (e.base != previous) { ++order; previous = e.base; }
            auto form = ye ? e.ye : e.marked;
            // The Android popup only matches the chosen orthography. In
            // marked mode a Ye tone letter must not open another ending.
            auto visible = e;
            visible.ye = form;
            if (!form.empty() && matchesPrefix(visible, prefix)) menu.emplace_back(&e, order);
        }
        auto result = env->NewObjectArray(lengthOf(menu.size()), type, nullptr);
        if (!result) return nullptr;
        for (size_t i = 0; i < menu.size(); ++i) {
            const auto& e = *menu[i].first;
            if (env->PushLocalFrame(5) < 0) return nullptr;
            auto base = stringToJava(env, std::string(e.base));
            if (!base) return nullptr;
            auto form = stringToJava(env, std::string(ye ? e.ye : e.marked));
            if (!form) return nullptr;
            auto label = stringToJava(env, gloss(chain, e));
            if (!label) return nullptr;
            auto join = stringToJava(env, separator(chain, e.base));
            if (!join) return nullptr;
            auto item = env->NewObject(type, init, base, form, label, join,
                                       menu[i].second, static_cast<jboolean>(e.modal));
            if (!item) return nullptr;
            env->SetObjectArrayElement(result, static_cast<jsize>(i), item);
            env->PopLocalFrame(nullptr);
            if (env->ExceptionCheck()) return nullptr;
        }
        return result;
    });
}
#endif

extern "C" JNIEXPORT jlong JNICALL
Java_biz_tujia_ime_NativeCore_loadLexicon(JNIEnv* env, jclass, jbyteArray data, jbyteArray ngrams, jbyteArray syllableBigrams,
                                      jbyteArray syllableSenses, jbyteArray readings, jbyteArray glossPinyin) {
    return guarded<jlong>(env, LOAD_ERROR, [&] {
        auto value = std::make_unique<tujia::Lexicon>(bytes(env, data), bytes(env, ngrams), bytes(env, syllableBigrams),
                                                     bytes(env, syllableSenses), bytes(env, readings), bytes(env, glossPinyin));
        return static_cast<jlong>(reinterpret_cast<uintptr_t>(value.release()));
    });
}

extern "C" JNIEXPORT void JNICALL
Java_biz_tujia_ime_NativeCore_freeLexicon(JNIEnv*, jclass, jlong handle) {
    delete reinterpret_cast<tujia::Lexicon*>(static_cast<uintptr_t>(handle));
}

extern "C" JNIEXPORT jobjectArray JNICALL
Java_biz_tujia_ime_NativeCore_lookup(JNIEnv* env, jclass, jlong handle, jbyteArray raw, jint mode, jint orthography, jint operation, jbyteArray history, jint chineseInput) {
    return guarded<jobjectArray>(env, CALL_ERROR, [&]() -> jobjectArray {
        const auto lexicon = model<tujia::Lexicon>(handle);
        const auto input = bytes(env, raw);
        const auto form = static_cast<tujia::Mode>(mode);
        const auto style = static_cast<tujia::Orthography>(orthography);
        std::vector<tujia::Candidate> found;
#ifdef BIZIC_EXPERIMENT
        std::vector<tujia::Choice> choices;
        const bool session = sessionQuery(*lexicon, input, form, style, operation, history ? bytes(env, history) : "",
                                          static_cast<uint32_t>(chineseInput), choices);
        if (!session)
#endif
        switch (operation) {
            case 0: found = lexicon->lookup(input, form, style); break;
            case 1: found = lexicon->handwritingSuggestions(input, form, style); break;
            case 2: found = lexicon->nextWords(input, form, style); break;
            case 3: found = lexicon->nextSyllables(input, form, style); break;
            case 4: found = lexicon->spellingCompletions(input, bytes(env, history), form, style); break;
            case 5: found = lexicon->handwrittenWords(input, form, style); break;
            case 6: found = lexicon->nextHandwrittenGlyphs(input); break;
            case 8: found = lexicon->handwrittenWords(input, form, style, true); break;
            case 9: found = lexicon->handwritingReadings(input, style, bytes(env, history)); break;
            case 7: found = lexicon->spellingOnSpace(input, style); break;
            case 10: case 11: found = lexicon->reverseChinese(input, form, style, bytes(env, history), operation == 11,
                                                            static_cast<uint32_t>(chineseInput)); break;
            default: throw std::invalid_argument("Unknown candidate operation");
        }
        jclass item = env->FindClass("biz/tujia/ime/CandidateEngine$Candidate");
        if (!item) return nullptr;
        jmethodID init = env->GetMethodID(item, "<init>", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;II[IZLjava/lang/String;Ljava/lang/String;ZLjava/lang/String;IZZ)V");
        if (!init) return nullptr;
        auto count = found.size();
#ifdef BIZIC_EXPERIMENT
        if (session) count = choices.size();
        jmethodID attach = env->GetMethodID(item, "attachSession", "([Ljava/lang/String;IIIZZ)V");
        if (!attach) return nullptr;
        jclass strings = env->FindClass("java/lang/String");
        if (!strings) return nullptr;
        jstring empty = env->NewStringUTF("");
        if (!empty) return nullptr;
#endif
        jobjectArray result = env->NewObjectArray(lengthOf(count), item, nullptr);
        if (!result) return nullptr;
        for (size_t i = 0; i < count; ++i) {
#ifdef BIZIC_EXPERIMENT
            const tujia::Candidate& candidate = session ? static_cast<const tujia::Candidate&>(choices[i]) : found[i];
#else
            const auto& candidate = found[i];
#endif
            jstring text = stringToJava(env, candidate.text);
            if (!text) return nullptr;
            jstring meaning = stringToJava(env, candidate.meaning);
            if (!meaning) return nullptr;
            jstring shortMeaning = candidate.shortMeaning == candidate.meaning ? meaning :
                stringToJava(env, candidate.shortMeaning);
            if (!shortMeaning) return nullptr;
            jintArray ranges = env->NewIntArray(lengthOf(candidate.joinedHanRanges.size()));
            if (!ranges) return nullptr;
            if (!candidate.joinedHanRanges.empty()) {
                env->SetIntArrayRegion(ranges, 0, lengthOf(candidate.joinedHanRanges.size()),
                                       candidate.joinedHanRanges.data());
                if (env->ExceptionCheck()) return nullptr;
            }
            jstring ids = stringToJava(env, candidate.lexemeIds);
            if (!ids) return nullptr;
            jstring syllable = stringToJava(env, candidate.lastSyllable);
            if (!syllable) return nullptr;
            jstring sense = stringToJava(env, candidate.hanSenseId);
            if (!sense) return nullptr;
            jobject value = env->NewObject(item, init, text, meaning, shortMeaning,
                                            static_cast<jint>(candidate.kind), static_cast<jint>(candidate.consumed),
                                            ranges, static_cast<jboolean>(candidate.syllableOnly), ids, syllable,
                                            static_cast<jboolean>(candidate.plainHanLoan), sense, candidate.handPrefixLength,
                                            static_cast<jboolean>(candidate.exactHandCompletion),
                                            static_cast<jboolean>(candidate.chineseReverse));
            if (!value) return nullptr;
#ifdef BIZIC_EXPERIMENT
            if (session && !attachSession(env, value, attach, strings, empty, choices[i])) return nullptr;
#endif
            env->SetObjectArrayElement(result, static_cast<jsize>(i), value);
            env->DeleteLocalRef(value);
            env->DeleteLocalRef(ids);
            env->DeleteLocalRef(syllable);
            env->DeleteLocalRef(sense);
            env->DeleteLocalRef(ranges);
            if (shortMeaning != meaning) env->DeleteLocalRef(shortMeaning);
            env->DeleteLocalRef(meaning);
            env->DeleteLocalRef(text);
            if (env->ExceptionCheck()) return nullptr;
        }
        return result;
    });
}

extern "C" JNIEXPORT jint JNICALL
Java_biz_tujia_ime_NativeCore_handwritingContextLength(JNIEnv* env, jclass, jlong handle) {
    return guarded<jint>(env, CALL_ERROR, [&] { return model<tujia::Lexicon>(handle)->handwritingContextLength(); });
}

extern "C" JNIEXPORT jint JNICALL
Java_biz_tujia_ime_NativeCore_scoreHandwritingPrefix(JNIEnv* env, jclass, jlong handle, jbyteArray raw, jboolean includeChineseGlosses) {
    return guarded<jint>(env, CALL_ERROR, [&] {
        return model<tujia::Lexicon>(handle)->scoreHandwritingPrefix(bytes(env, raw), includeChineseGlosses);
    });
}

extern "C" JNIEXPORT jboolean JNICALL
Java_biz_tujia_ime_NativeCore_matchesSpellingPrefix(JNIEnv* env, jclass, jbyteArray input, jbyteArray ye, jbyteArray marked, jboolean allowYe) {
    return guarded<jboolean>(env, CALL_ERROR, [&] {
        return tujia::matchesSpellingPrefix(bytes(env, input), bytes(env, ye), bytes(env, marked), allowYe);
    });
}

extern "C" JNIEXPORT jstring JNICALL
Java_biz_tujia_ime_NativeCore_suffix(JNIEnv* env, jclass, jbyteArray raw, jint consumed) {
    return guarded<jstring>(env, CALL_ERROR, [&] {
        return stringToJava(env, tujia::suffixAfterChoice(bytes(env, raw), consumed));
    });
}

extern "C" JNIEXPORT jstring JNICALL
Java_biz_tujia_ime_NativeCore_space(JNIEnv* env, jclass, jbyteArray raw, jchar before, jchar after) {
    return guarded<jstring>(env, CALL_ERROR, [&] {
        return stringToJava(env, tujia::spaceWord(bytes(env, raw), before, after));
    });
}

extern "C" JNIEXPORT jlong JNICALL
Java_biz_tujia_ime_NativeCore_loadStrokes(JNIEnv* env, jclass, jbyteArray data) {
    return guarded<jlong>(env, LOAD_ERROR, [&] { return makeModel<tujia::Strokes>(env, data); });
}

extern "C" JNIEXPORT void JNICALL
Java_biz_tujia_ime_NativeCore_freeStrokes(JNIEnv*, jclass, jlong handle) {
    delete reinterpret_cast<tujia::Strokes*>(static_cast<uintptr_t>(handle));
}

extern "C" JNIEXPORT jint JNICALL
Java_biz_tujia_ime_NativeCore_strokeCount(JNIEnv* env, jclass, jlong handle) {
    return guarded<jint>(env, CALL_ERROR, [&] { return lengthOf(model<tujia::Strokes>(handle)->size()); });
}

extern "C" JNIEXPORT jstring JNICALL
Java_biz_tujia_ime_NativeCore_recognizeStrongStroke(JNIEnv* env, jclass, jlong handle, jobjectArray input) {
    return guarded<jstring>(env, CALL_ERROR, [&]() -> jstring {
        if (!input) throw std::invalid_argument("Missing handwriting strokes");
        const jsize count = env->GetArrayLength(input);
        std::vector<std::vector<float>> strokes;
        strokes.reserve(count);
        for (jsize i = 0; i < count; ++i) {
            auto points = static_cast<jfloatArray>(env->GetObjectArrayElement(input, i));
            if (!points) throw std::invalid_argument("Missing handwriting points");
            const jsize length = env->GetArrayLength(points);
            if (length < 2 || length % 2 != 0) throw std::invalid_argument("Invalid handwriting stroke");
            auto& stroke = strokes.emplace_back(static_cast<size_t>(length));
            env->GetFloatArrayRegion(points, 0, length, stroke.data());
            env->DeleteLocalRef(points);
            if (env->ExceptionCheck()) return nullptr;
        }
        bool strong = false;
        const auto found = model<tujia::Strokes>(handle)->recognize(strokes, 1, &strong);
        return strong && !found.empty() ? stringToJava(env, found[0]) : nullptr;
    });
}

extern "C" JNIEXPORT jobjectArray JNICALL
Java_biz_tujia_ime_NativeCore_recognize(JNIEnv* env, jclass, jlong handle, jobjectArray input, jint limit) {
    return guarded<jobjectArray>(env, CALL_ERROR, [&]() -> jobjectArray {
        if (!input) throw std::invalid_argument("Missing handwriting strokes");
        const jsize count = env->GetArrayLength(input);
        std::vector<std::vector<float>> strokes;
        strokes.reserve(count);
        for (jsize i = 0; i < count; ++i) {
            auto points = static_cast<jfloatArray>(env->GetObjectArrayElement(input, i));
            if (!points) throw std::invalid_argument("Missing handwriting points");
            const jsize length = env->GetArrayLength(points);
            if (length < 2 || length % 2 != 0) throw std::invalid_argument("Invalid handwriting stroke");
            auto& stroke = strokes.emplace_back(static_cast<size_t>(length));
            env->GetFloatArrayRegion(points, 0, length, stroke.data());
            env->DeleteLocalRef(points);
            if (env->ExceptionCheck()) return nullptr;
        }
        const auto found = model<tujia::Strokes>(handle)->recognize(strokes, limit);
        jclass item = env->FindClass("java/lang/String");
        if (!item) return nullptr;
        jobjectArray result = env->NewObjectArray(lengthOf(found.size()), item, nullptr);
        if (!result) return nullptr;
        for (size_t i = 0; i < found.size(); ++i) {
            jstring glyph = stringToJava(env, found[i]);
            if (!glyph) return nullptr;
            env->SetObjectArrayElement(result, static_cast<jsize>(i), glyph);
            env->DeleteLocalRef(glyph);
            if (env->ExceptionCheck()) return nullptr;
        }
        return result;
    });
}
