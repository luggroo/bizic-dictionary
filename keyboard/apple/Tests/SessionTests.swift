#if BIZIC_EXPERIMENT
import Foundation
import XCTest
import TujiaInput

final class SessionTests: XCTestCase {
    func testSession() throws {
        XCTAssertEqual(InputSession.personalOrder([0, 2, 1, 8, 2]), [3, 1, 4])
        XCTAssertEqual(InputSession.personalOrder([]), [])
        let path = try XCTUnwrap(ProcessInfo.processInfo.environment["BIZIC_GLOSSES"],
                                 "Set BIZIC_GLOSSES to the output of tools/session_glosses.py")
        let dictionary = try TujiaDictionary(sessionGlosses: Data(contentsOf: URL(fileURLWithPath: path)))
        let root = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
            .deletingLastPathComponent().deletingLastPathComponent()
        let ipa = try String(contentsOf: root.appendingPathComponent("app/src/main/assets/ipa-completions.tsv"),
                             encoding: .utf8)
        let session = try dictionary.makeSession(ipa: ipa)
        let south = try session.query("a²¹dʑe⁵⁵", intent: .ipaPrefix, dialects: 2)
        XCTAssertTrue(south.contains { $0.dialect == "south" && $0.meaning == "手" })
        let samples = try String(contentsOf: root.appendingPathComponent("tools/web-demo/session-cases.tsv"),
                                 encoding: .utf8)
        let formats: [String: InputSession.Output] = [
            "marked": .marked, "ye": .ye, "ipa": .ipa, "directIpa": .directIpa
        ]
        for line in samples.split(separator: "\n") {
            let parts = line.components(separatedBy: "\t")
            let rows = try session.query(parts[1], output: XCTUnwrap(formats[parts[0]]))
            XCTAssertTrue(rows.contains { $0.text == parts[2] && (parts.count == 3 || $0.lexemeIds == parts[3]) },
                          String(line))
        }
        XCTAssertNil(try session.ipaKey(.character("2")))
        XCTAssertNil(try session.ipaKey(.character("N")))
        XCTAssertNotNil(try session.ipaKey(.character("n")))
        XCTAssertTrue(try session.query("a", caret: 2).isEmpty)
        XCTAssertNil(try session.ipaKey(.next))
        XCTAssertNotNil(try session.ipaKey(.character("n")))
        XCTAssertFalse(session.reset(history: "a\0"))
        XCTAssertNil(try session.ipaKey(.next))
        XCTAssertNotNil(try session.ipaKey(.character("n")))
        XCTAssertFalse(session.addPhrase(key: "a", text: "b\0"))
        XCTAssertNil(try session.ipaKey(.next))
        let initial = try XCTUnwrap(session.ipaKey(.character("n")))
        XCTAssertEqual(initial.items.map { $0.text }, ["n", "ŋ", "ȵ", "ŋ̍"])
        XCTAssertEqual(try session.ipaKey(.previous)?.selected?.text, "n")
        XCTAssertEqual(try session.ipaKey(.next)?.selected?.text, "ŋ")
        XCTAssertFalse(session.commit(try XCTUnwrap(initial.selected)))
        XCTAssertEqual(try session.ipaKey(.next)?.selected?.text, "ȵ")
        XCTAssertEqual(try session.ipaKey(.character("g"))?.selected?.text, "ŋ")
        XCTAssertEqual(try session.ipaKey(.backspace)?.selected?.text, "n")
        let selected = try XCTUnwrap(session.ipaKey(.next)?.selected)
        XCTAssertTrue(session.commit(selected))
        XCTAssertNil(try session.ipaKey(.next))
        XCTAssertEqual(try session.ipaKey(.character("C"))?.selected?.text, "ɕ")
        XCTAssertEqual(try session.ipaKey(.cancel)?.items.count, 0)
        var traces = try String(contentsOf: root.appendingPathComponent("rime/ipa-typing.tsv"), encoding: .utf8)
        if let corpus = ProcessInfo.processInfo.environment["BIZIC_IPA_TRACES"] {
            let words = try String(contentsOfFile: corpus, encoding: .utf8)
            XCTAssertGreaterThanOrEqual(words.split(separator: "\n").count, 5745)
            traces += "\n" + words
        }
        let controls: [Character: InputSession.IPAKey] = [
            "<": .backspace, ">": .next, "]": .next, "[": .previous
        ]
        for line in traces.split(separator: "\n") {
            let pair = line.components(separatedBy: "\t")
            var result: SessionChoice?
            for key in pair[0] {
                result = try session.ipaKey(controls[key] ?? .character(key))?.selected
            }
            let actual = try XCTUnwrap(result, pair[0])
            XCTAssertEqual(Array(actual.text.utf8), Array(pair[1].utf8), pair[0])
            XCTAssertTrue(session.commit(actual))
        }
        let wo = try XCTUnwrap(session.query("wo").first)
        XCTAssertEqual(wo.text, "ngá")
        session.setInputPolicy(preferSpelling: true)
        XCTAssertFalse(session.commit(wo))
        XCTAssertEqual(try session.query("wo").first?.text, "wō")
        session.setInputPolicy(allowReverse: false)
        XCTAssertTrue(try session.query("chirou", intent: .reverse).isEmpty)
        session.setInputPolicy()
        let previous = try XCTUnwrap(session.query("chirou").first { $0.composed })
        let current = try XCTUnwrap(session.query("chirou").first { $0.lexemeIds == "w2059 w684" })
        XCTAssertFalse(session.commit(previous))
        XCTAssertTrue(session.commit(current))
        XCTAssertEqual(session.history, "w2059 w684")
        XCTAssertFalse(session.commit(current))
        XCTAssertTrue(session.reset(history: "w309"))
        let hand = try XCTUnwrap(session.query("𠀀前波粒后", form: .recommendedHan,
                                             intent: .handwritten, caret: 5).first { $0.text == "波立垄" })
        XCTAssertEqual([hand.start, hand.end, hand.handPrefixLength], [3, 5, 2])
        XCTAssertEqual(hand.history, "w309")
        XCTAssertTrue(try session.query("ga\u{301}", caret: 2).isEmpty)
        XCTAssertTrue(try session.query("ga\0f").isEmpty)
        XCTAssertFalse(session.addPhrase(key: String(repeating: "q", count: 129), text: "拒绝过长输入"))
        XCTAssertTrue(session.addPhrase(key: "XXQA", text: "雪\"\n🌲"))
        XCTAssertTrue(try session.query("xxqa", learn: true).contains { $0.text == "雪\"\n🌲" })
    }
}
#endif
