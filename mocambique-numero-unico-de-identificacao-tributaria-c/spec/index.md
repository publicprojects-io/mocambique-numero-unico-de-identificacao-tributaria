# Spec: Single Tax Identification Number (NUIT) (Mozambique) — C

- **Package**: `mocambique-numero-unico-de-identificacao-tributaria-with-c`
- **Source**: [`src/mocambique_numero_unico_de_identificacao_tributaria.c`](../src/mocambique_numero_unico_de_identificacao_tributaria.c)
- **Status**: implemented
- **Twin**: the Rust crate `mocambique-numero-unico-de-identificacao-tributaria`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `mocambique-numero-unico-de-identificacao-tributaria` components and validator; [National identification number](https://en.wikipedia.org/wiki/National_identification_number)

This file is the contract for the package and the source of truth. Where the code, the
Doxygen comments, the README or the tests disagree with it, this file wins: fix the other file, or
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

### `size_t mocambique_numero_unico_de_identificacao_tributaria_compact(const char *value, char *out, size_t out_size)`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; `NULL` compacts to the empty string; returns the full length and writes at most `out_size` bytes, NUL included.
- Idempotent: `compact(compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `123456785` | `123456785` |

## Contract

### `mocambique_numero_unico_de_identificacao_tributaria_result mocambique_numero_unico_de_identificacao_tributaria_validate(const char *value)`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.
- The rules are tried in this order and the first broken is returned:

1. `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH`: too few or too many characters once separators are removed.
3. `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK`, `Err(Error::K)` ↔ `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_K`).

- `mocambique_numero_unico_de_identificacao_tributaria_validate` returns `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` (zero) or exactly one of the five error kinds; `NULL` gives `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS`.
- `mocambique_numero_unico_de_identificacao_tributaria_is_valid(x)` is true exactly when `mocambique_numero_unico_de_identificacao_tributaria_validate(x)` is `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK`.
- `mocambique_numero_unico_de_identificacao_tributaria_compact(x, out, size)` returns the length of the compact form and, when `out` is not `NULL` and `size` is not zero, writes as much of it as fits followed by a NUL (as `snprintf` does); `out` may be `NULL` (then nothing is written).
- `mocambique_numero_unico_de_identificacao_tributaria_parse(x, &v)` returns what `mocambique_numero_unico_de_identificacao_tributaria_validate(x)` returns; on `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK`, `v.compact` holds the compact form, otherwise the empty string.
- `mocambique_numero_unico_de_identificacao_tributaria_describe(k)` returns the fixed description of `k`, the same text as the Rust crate's `Display`.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS` | `characters that cannot appear in this identifier` | yes |
| `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH` | `the wrong number of characters` | yes |
| `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM` | `the check digit or check letter does not match` | yes |
| `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_DATE` | `an embedded date that is not a real calendar date` | no |
| `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_STRUCTURE` | `a structural rule of the scheme is broken` | no |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `123456785` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` |
| `12345678` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH` |
| `123456784` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM` |
| `401626638` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` |
| `100000131` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` |
| `100000130` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM` |
| `§23456785` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS` |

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
2. the code in `src/mocambique_numero_unico_de_identificacao_tributaria.c`, and the Rust twin's;
3. the Doxygen comments and the README;
4. the tests, including the worked examples table above.

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` component documentation.
