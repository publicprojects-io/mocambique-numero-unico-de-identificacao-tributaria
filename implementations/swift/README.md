# mocambique-numero-unico-de-identificacao-tributaria-with-swift

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) — in Swift.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Swift twin of the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust): same rules, same results.

## Introduction

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

**Where to find it:** Printed on the NUIT card issued by the Tax Authority, and on invoices, contracts and procurement notices.

| | |
|---|---|
| Country | Mozambique (Moçambique), ISO 3166 code `MZ` |
| Identifier | Single Tax Identification Number (NUIT) |
| Native name | Número Único de Identificação Tributária (NUIT) |
| Check digit | yes, verified by this package |

People mistype identifiers. A check digit, where the scheme has one, catches most single-digit
mistakes and swapped neighbours; format and date rules catch much of the rest. Validating at
the point of entry turns a silent data-quality problem into an immediate, specific message.

Validation is not verification. A valid value is well formed; only the issuing authority can say
whether it was issued, and to whom.

## Installation

Swift Package Manager, in `Package.swift`:

```swift
dependencies: [
    .package(url: "https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria.git", from: "0.1.1"),
],
targets: [
    .target(name: "MyApp", dependencies: [
        .product(name: "PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria", package: "mocambique-numero-unico-de-identificacao-tributaria-with-swift"),
    ]),
]
```

The package needs Swift 5.9 or later and imports nothing, not even Foundation, so it builds on macOS 10.15+, iOS 13+, tvOS 13+, watchOS 6+, Linux and Windows. Import it as `import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria`; the module is named `PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria` and the type `MocambiqueNumeroUnicoDeIdentificacaoTributaria`, so they never shadow each other, and it can be used alongside the other identifier packages of this family.

## Quick start

```swift
import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria

// A well-formed value passes.
MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("123456785") // nil
MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid("123456785") // true

// A malformed value fails with the rule it broke.
MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("§23456785") == .characters // true
```

## Tutorial

### 1. Validate what the user typed

```swift
import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria

let typed = "123456785"
if MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(typed) == nil {
    // Accept the value.
    print("accepted")
}
// Prints:
// accepted
```

### 2. Tell the user what is wrong

```swift
import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria

func message(_ error: ErrorKind) -> String {
    switch error {
    case .characters:
        return "This number contains characters that are not allowed."
    case .length:
        return "This number has the wrong number of characters."
    case .checksum:
        return "This number looks mistyped: its check digit does not match."
    case .date:
        return "The date of birth in this number is not a real date."
    case .structure:
        return "This number does not follow the issuing rules."
    }
}

if let error = MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("§23456785") {
    print(message(error))
}
// Prints:
// This number contains characters that are not allowed.
```

### 3. Keep the validated value

```swift
import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria

let id = try MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785")
print(id)
print("stored \(id.value.count) characters")
// Prints:
// 123456785
// stored 9 characters
```

### 4. Normalize before storing

```swift
import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria

print(MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact("123456785"))
// Prints:
// 123456785
```

### 5. Check many values at once

```swift
import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria

let inputs = ["123456785", "§23456785", ""]
let accepted = inputs.filter { MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid($0) }
print(accepted.count, inputs.count - accepted.count)
// Prints:
// 1 2
```

### 6. Catch an invalid value

```swift
import PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria

do {
    _ = try MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("§23456785")
} catch {
    print(error as? ErrorKind == .characters)
    print(error)
}
// Prints:
// true
// characters that cannot appear in this identifier
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `123456785` | `nil` |
| `12345678` | `.length` |
| `123456784` | `.checksum` |
| `401626638` | `nil` |
| `100000131` | `nil` |
| `100000130` | `.checksum` |
| `§23456785` | `.characters` |

## Format

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Validation rules

Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `.characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§23456785` |
| `.length` | too few or too many characters once separators are removed | `12345678` |
| `.checksum` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `123456784` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(_ value: String) -> ErrorKind?` | Check a value; `nil` when valid, otherwise the rule it broke. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid(_ value: String) -> Bool` | Check a value when only yes or no matters. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact(_ value: String) -> String` | The normalized form that is validated and stored. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse(_ value: String) throws -> MocambiqueNumeroUnicoDeIdentificacaoTributaria` | Validate and keep the value; throws the `ErrorKind`. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.init?(_ description: String)` | Validate and keep the value, or `nil` (`LosslessStringConvertible`). |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria` | A validated value: `value` and `description` give the compact form; `Hashable`, `Comparable`, `Sendable`, `Codable` (a single string, validated when decoded). |
| `ErrorKind` | `.characters`, `.length`, `.checksum`, `.date`, `.structure`; an `Error`, `CaseIterable` and `Sendable` enum whose `rawValue` is the Rust variant name and whose `description` is the fixed message. |

Every function is total over strings: none traps or throws anything but an `ErrorKind`. Full documentation is in the Swift doc comments (Quick Help, DocC).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Swift doc comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Builds with `-warnings-as-errors`; no Foundation, no dependencies.
- **Bytes, not grapheme clusters.** Rules run on the UTF-8 bytes of the string, exactly as the Rust crate's do, so canonical equivalence and grapheme clustering never change a result; equality, hashing and ordering of values compare bytes too.
- **Same as Rust.** Results match the Rust crate `mocambique-numero-unico-de-identificacao-tributaria` for every input.

## Privacy and security

A national identifier is personal data, and in many countries a sensitive one. Validate it where
it is entered; store it only where it is needed; keep it out of logs, URLs, analytics and error
messages. This package never logs, stores or transmits anything, and its errors carry no part
of the input.

## Limitations

- A valid value is well formed, not necessarily issued, current or belonging to the person who
  presents it. Only the issuing authority can confirm that.
- Only published rules are applied. The check digit is verified.
- Rules follow the scheme as documented in the references below; issuing practice can change.

## Development

```sh
swift build -Xswiftc -warnings-as-errors
swift test   # unit tests, worked examples and the README examples
```

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- [Specification](spec/index.md)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
