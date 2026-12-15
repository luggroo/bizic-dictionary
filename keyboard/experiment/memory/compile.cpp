// Build on a desktop, never on the IME's input thread.
#include "index_writer.hpp"
#include <fstream>
#include <iostream>
#include <stdexcept>

#ifdef _WIN32
int wmain(int argc, wchar_t** argv) try {
#else
int main(int argc, char** argv) try {
#endif
    if (argc != 3 && argc != 4) {
        std::cerr << "usage: compile-index TSV_DIRECTORY OUTPUT [handwriting-readings.tsv]\n";
        return 2;
    }
    auto read = [](const std::filesystem::path& path) {
        std::ifstream in(path, std::ios::binary);
        if (!in) throw std::runtime_error("missing " + path.u8string());
        std::string bytes(std::istreambuf_iterator<char>(in), {});
        if (bytes.empty()) throw std::runtime_error("empty " + path.u8string());
        return bytes;
    };
    const std::filesystem::path directory(argv[1]);
    auto data = [&](const std::string& name) { return read(directory / (name + ".tsv")); };
    auto compile = [&] {
        tujia::Lexicon words(data("words") + data("northern-words"), data("ngrams"), data("syllable_bigrams"),
                             data("syllable_senses"), argc == 4 ? read(argv[3]) : "", data("gloss-pinyin"));
        return words.pack();
    };
    auto bytes = compile();
    tujia::packed::replaceIndex(argv[2], bytes);
    std::cout << bytes.size() << " bytes compiled\n";
    return 0;
} catch (const std::exception& e) {
    std::cerr << e.what() << '\n';
    return 1;
}
