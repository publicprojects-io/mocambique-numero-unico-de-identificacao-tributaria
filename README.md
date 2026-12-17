# Single Tax Identification Number (NUIT) (Mozambique)

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) across
15 programming languages, backed by a single language-neutral specification.

## At a glance

| | |
|---|---|
| Country | Mozambique (Moçambique), ISO 3166 code `MZ` |
| Identifier | Single Tax Identification Number (NUIT) |
| Native name | Número Único de Identificação Tributária (NUIT) |
| Example | `123456785` (compact form `123456785`) |
| Check digit | yes, verified by every package |
| Error kinds reported | `Characters`, `Length`, `Checksum` |

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

**Where to find it:** Printed on the NUIT card issued by the Tax Authority, and on invoices, contracts and procurement notices.

## Format and validation rules

**Format:** Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

**Rules:** Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.

Validation is not verification: a valid value is well formed, not proof that the identifier was
issued or belongs to a particular person.

## Specification

- [Language-neutral specification](../specifications/mocambique-numero-unico-de-identificacao-tributaria-with-specifications/spec/index.md)
- [Algorithm (pseudocode)](../specifications/mocambique-numero-unico-de-identificacao-tributaria-with-specifications/spec/algorithm.md)
- [Test vectors (JSON)](../specifications/mocambique-numero-unico-de-identificacao-tributaria-with-specifications/test-vectors.json)
- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)

## Implementations

Every package is standalone, has zero runtime dependencies, and agrees with the Rust reference
crate on every input:

| Language | Package | Documentation | Package spec |
|---|---|---|---|
| C | [`mocambique-numero-unico-de-identificacao-tributaria-c`](mocambique-numero-unico-de-identificacao-tributaria-c/) | [README](mocambique-numero-unico-de-identificacao-tributaria-c/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-c/spec/index.md) |
| C++ | [`mocambique-numero-unico-de-identificacao-tributaria-cpp`](mocambique-numero-unico-de-identificacao-tributaria-cpp/) | [README](mocambique-numero-unico-de-identificacao-tributaria-cpp/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-cpp/spec/index.md) |
| C# | [`mocambique-numero-unico-de-identificacao-tributaria-csharp`](mocambique-numero-unico-de-identificacao-tributaria-csharp/) | [README](mocambique-numero-unico-de-identificacao-tributaria-csharp/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-csharp/spec/index.md) |
| Elixir | [`mocambique-numero-unico-de-identificacao-tributaria-elixir`](mocambique-numero-unico-de-identificacao-tributaria-elixir/) | [README](mocambique-numero-unico-de-identificacao-tributaria-elixir/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-elixir/spec/index.md) |
| Go | [`mocambique-numero-unico-de-identificacao-tributaria-go`](mocambique-numero-unico-de-identificacao-tributaria-go/) | [README](mocambique-numero-unico-de-identificacao-tributaria-go/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-go/spec/index.md) |
| Java | [`mocambique-numero-unico-de-identificacao-tributaria-java`](mocambique-numero-unico-de-identificacao-tributaria-java/) | [README](mocambique-numero-unico-de-identificacao-tributaria-java/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-java/spec/index.md) |
| JavaScript | [`mocambique-numero-unico-de-identificacao-tributaria-javascript`](mocambique-numero-unico-de-identificacao-tributaria-javascript/) | [README](mocambique-numero-unico-de-identificacao-tributaria-javascript/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-javascript/spec/index.md) |
| Kotlin | [`mocambique-numero-unico-de-identificacao-tributaria-kotlin`](mocambique-numero-unico-de-identificacao-tributaria-kotlin/) | [README](mocambique-numero-unico-de-identificacao-tributaria-kotlin/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-kotlin/spec/index.md) |
| PHP | [`mocambique-numero-unico-de-identificacao-tributaria-php`](mocambique-numero-unico-de-identificacao-tributaria-php/) | [README](mocambique-numero-unico-de-identificacao-tributaria-php/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-php/spec/index.md) |
| Python | [`mocambique-numero-unico-de-identificacao-tributaria-python`](mocambique-numero-unico-de-identificacao-tributaria-python/) | [README](mocambique-numero-unico-de-identificacao-tributaria-python/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-python/spec/index.md) |
| Ruby | [`mocambique-numero-unico-de-identificacao-tributaria-ruby`](mocambique-numero-unico-de-identificacao-tributaria-ruby/) | [README](mocambique-numero-unico-de-identificacao-tributaria-ruby/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-ruby/spec/index.md) |
| Rust | [`mocambique-numero-unico-de-identificacao-tributaria-rust`](mocambique-numero-unico-de-identificacao-tributaria-rust/) | [README](mocambique-numero-unico-de-identificacao-tributaria-rust/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-rust/spec/index.md) |
| Swift | [`mocambique-numero-unico-de-identificacao-tributaria-swift`](mocambique-numero-unico-de-identificacao-tributaria-swift/) | [README](mocambique-numero-unico-de-identificacao-tributaria-swift/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-swift/spec/index.md) |
| TypeScript | [`mocambique-numero-unico-de-identificacao-tributaria-typescript`](mocambique-numero-unico-de-identificacao-tributaria-typescript/) | [README](mocambique-numero-unico-de-identificacao-tributaria-typescript/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-typescript/spec/index.md) |
| Zig | [`mocambique-numero-unico-de-identificacao-tributaria-zig`](mocambique-numero-unico-de-identificacao-tributaria-zig/) | [README](mocambique-numero-unico-de-identificacao-tributaria-zig/README.md) | [spec](mocambique-numero-unico-de-identificacao-tributaria-zig/spec/index.md) |

## Privacy and security

A national identifier is personal data. Validate it at the point of entry, store it only where
needed, and keep it out of logs, URLs, analytics, and error messages. None of these packages log,
store, or transmit input, and their errors carry no part of the rejected value.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](../LICENSE.md).
