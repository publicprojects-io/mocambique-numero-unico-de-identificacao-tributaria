import Foundation
import XCTest
import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria

final class MocambiqueNumeroUnicoDeIdentificacaoTributariaTests: XCTestCase {
    /// Every worked example in spec/index.md, with its documented result (nil when valid).
    let worked: [(String, ErrorKind?)] = [
        ("123456785", nil),
        ("12345678", .length),
        ("123456784", .checksum),
        ("401626638", nil),
        ("100000131", nil),
        ("100000130", .checksum),
        ("§23456785", .characters),
    ]

    /// Asserts the result of `validate` for one value; nil means valid.
    func expect(_ value: String, _ want: ErrorKind?, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(value), want, "validate(\(value.debugDescription))", file: file, line: line)
    }

    /// Asserts that two strings have the same UTF-8 bytes (String == would allow canonical
    /// equivalents).
    func sameBytes(_ a: String, _ b: String, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(Array(a.utf8), Array(b.utf8), "\(a.debugDescription) != \(b.debugDescription)", file: file, line: line)
    }

    func testExampleIsValidAndEveryConstructorAgrees() throws {
        expect("123456785", nil)
        XCTAssertTrue(MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid("123456785"))
        let id = try MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785")
        sameBytes(id.value, MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact("123456785"))
        sameBytes(id.value, "123456785")
        sameBytes(id.description, id.value)
        XCTAssertEqual(MocambiqueNumeroUnicoDeIdentificacaoTributaria("123456785"), id)
        XCTAssertEqual(MocambiqueNumeroUnicoDeIdentificacaoTributaria(id.description), id)
        XCTAssertEqual(try MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse(MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact("123456785")), id, "two spellings of one identifier differ")
        XCTAssertEqual(Set([id, try MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse(MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact("123456785"))]).count, 1)
        XCTAssertFalse(id < id)
        let data = try JSONEncoder().encode([id])
        let encoder = JSONEncoder()
        encoder.outputFormatting = .withoutEscapingSlashes
        XCTAssertEqual(String(decoding: try encoder.encode([id]), as: UTF8.self), "[\"123456785\"]")
        XCTAssertEqual(try JSONDecoder().decode([MocambiqueNumeroUnicoDeIdentificacaoTributaria].self, from: data), [id])
        XCTAssertThrowsError(try JSONDecoder().decode([MocambiqueNumeroUnicoDeIdentificacaoTributaria].self, from: Data("[\"§23456785\"]".utf8)))
    }

    func testWorkedExamples() {
        for (value, want) in worked {
            expect(value, want)
            XCTAssertEqual(MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid(value), want == nil, "isValid(\(value.debugDescription)) disagrees with validate")
            XCTAssertEqual(MocambiqueNumeroUnicoDeIdentificacaoTributaria(value) == nil, want != nil)
            do {
                let id = try MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse(value)
                XCTAssertNil(want, "parse(\(value.debugDescription)) accepted")
                sameBytes(id.value, MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact(value))
            } catch {
                XCTAssertEqual(error as? ErrorKind, want, "parse(\(value.debugDescription)) threw \(error)")
            }
        }
    }

    func testCompactIsIdempotent() {
        for (value, want) in worked {
            let once = MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact(value)
            sameBytes(MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact(once), once)
            expect(once, want)
        }
    }

    func testValidationIsTotal() {
        let scalars = Array("123456785".unicodeScalars)
        let replacements: [Unicode.Scalar] = ["é", "€", "𝟘", "\u{0}", "a", "Z", "-", " ", "\u{301}"]
        for i in scalars.indices {
            for r in replacements {
                var copied = scalars
                copied[i] = r
                let value = String(String.UnicodeScalarView(copied))
                _ = MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(value)
                _ = MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact(value)
                _ = MocambiqueNumeroUnicoDeIdentificacaoTributaria(value)
            }
        }
        for i in 0..<max(scalars.count - 1, 0) {
            for r in ["é", "ß", "Ñ", "𝟘", "e\u{301}", "🇬🇧"] {
                let value = String(String.UnicodeScalarView(scalars[..<i])) + r + String(String.UnicodeScalarView(scalars[(i + 2)...]))
                _ = MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(value)
            }
        }
        for n in 0..<40 {
            for c in ["0", "9", "A", "é", "€", "§"] {
                _ = MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(String(repeating: c, count: n))
            }
        }
        // Swift strings are always valid Unicode; decoding invalid UTF-8 gives U+FFFD.
        _ = MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(String(decoding: [0xFF, 0xFE], as: UTF8.self))
    }

    func testErrorsNameTheRuleAndNeverEchoTheInput() {
        let error = MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("§23456785")
        XCTAssertEqual(error, .characters)
        XCTAssertEqual(error?.description, "characters that cannot appear in this identifier")
        XCTAssertFalse(String(describing: error).contains("§"))
        XCTAssertEqual(ErrorKind.checksum.description, "the check digit or check letter does not match")
        XCTAssertEqual(ErrorKind.allCases.map(\.rawValue), ["Characters", "Length", "Checksum", "Date", "Structure"])
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    func testCoversWorkedCases() {
        expect("12345678", .length)
        expect("123456784", .checksum)
        expect("401626638", nil)
        expect("100000131", nil)
        expect("100000130", .checksum)
    }
}
