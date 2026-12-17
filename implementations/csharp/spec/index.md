# Spec: Single Tax Identification Number (NUIT) (Mozambique) — C#

- **Package**: `PublicProjects.MocambiqueNumeroUnicoDeIdentificacaoTributaria`
- **Source**: [`src/PublicProjects.MocambiqueNumeroUnicoDeIdentificacaoTributaria/MocambiqueNumeroUnicoDeIdentificacaoTributaria.cs`](../src/PublicProjects.MocambiqueNumeroUnicoDeIdentificacaoTributaria/MocambiqueNumeroUnicoDeIdentificacaoTributaria.cs)
- **Status**: implemented
- **Twin**: the Rust crate `mocambique-numero-unico-de-identificacao-tributaria`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `mocambique-numero-unico-de-identificacao-tributaria` components and validator; [National identification number](https://en.wikipedia.org/wiki/National_identification_number)

This file is the contract for the package and the source of truth. Where the code, the
XML documentation, the README or the tests disagree with it, this file wins: fix the other file, or
change this spec on purpose and bring the others, and the Rust twin, into line in the same change.

## Identifier

| | |
|---|---|
| Country | Mozambique (Moçambique) |
| ISO 3166 code | `MZ` |
| Identifier | Single Tax Identification Number (NUIT) |
| Native name | Número Único de Identificação Tributária (NUIT) |
| Check digit | yes |

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

Where a person finds it: Printed on the NUIT card issued by the Tax Authority, and on invoices, contracts and procurement notices.

## Format

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Normalization

### `MocambiqueNumeroUnicoDeIdentificacaoTributaria.Compact(string value) : string`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; throws `ArgumentNullException` only for null.
- Idempotent: `Compact(Compact(x)) == Compact(x)`.

| Input | `compact` |
|---|---|
| `123456785` | `123456785` |

## Contract

### `MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate(string value) : MocambiqueNumeroUnicoDeIdentificacaoTributariaError?`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.
- The rules are tried in this order and the first broken is returned:

1. `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Length`: too few or too many characters once separators are removed.
3. `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `null` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `null`, `Err(Error::K)` ↔ `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.K`).

- `MocambiqueNumeroUnicoDeIdentificacaoTributaria.IsValid(x)` is true exactly when `Validate(x)` is null; it is false for null.
- `MocambiqueNumeroUnicoDeIdentificacaoTributaria.Parse(x)` throws `MocambiqueNumeroUnicoDeIdentificacaoTributariaException` with `Error == e` exactly when `Validate(x) == e`; otherwise it holds `Compact(x)`.
- `MocambiqueNumeroUnicoDeIdentificacaoTributaria.TryParse(x, out id)` returns false exactly when `Parse` would throw.
- `Value` and `ToString()` give the compact form; equality and hashing compare it.
- The constructor is private; `default` holds an empty string and was never validated.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters` | `characters that cannot appear in this identifier` | yes |
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Length` | `the wrong number of characters` | yes |
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum` | `the check digit or check letter does not match` | yes |
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Date` | `an embedded date that is not a real calendar date` | no |
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Structure` | `a structural rule of the scheme is broken` | no |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `123456785` | `null` |
| `12345678` | `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Length` |
| `123456784` | `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum` |
| `401626638` | `null` |
| `100000131` | `null` |
| `100000130` | `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum` |
| `§23456785` | `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no string makes validation fail with anything other than an error kind, including empty
  strings, multi-byte characters at any position and strings of any length.
- No runtime dependencies, no code shared with other packages.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file, and the Rust twin's spec;
2. the code in `src/PublicProjects.MocambiqueNumeroUnicoDeIdentificacaoTributaria/MocambiqueNumeroUnicoDeIdentificacaoTributaria.cs`, and the Rust twin's;
3. the XML documentation and the README;
4. the tests, including the worked examples table above.

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` component documentation.
