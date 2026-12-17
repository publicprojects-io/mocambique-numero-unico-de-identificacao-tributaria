# Spec: Single Tax Identification Number (NUIT) (Mozambique) — Zig

- **Package**: `mocambique_numero_unico_de_identificacao_tributaria`
- **Source**: [`src/root.zig`](../src/root.zig)
- **Status**: implemented
- **Twin**: the Rust crate `mocambique-numero-unico-de-identificacao-tributaria`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `mocambique-numero-unico-de-identificacao-tributaria` components and validator; [National identification number](https://en.wikipedia.org/wiki/National_identification_number)

This file is the contract for the package and the source of truth. Where the code, the
doc comments, the README or the tests disagree with it, this file wins: fix the other file, or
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

### `fn compact(value: []const u8, out: []u8) []u8`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; never fails, given a buffer of `compactBufferLen(value.len)` bytes.
- Idempotent: `compact(compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `123456785` | `123456785` |

## Contract

### `fn validate(value: []const u8) ?ErrorKind`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.
- The rules are tried in this order and the first broken is returned:

1. `.characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `.length`: too few or too many characters once separators are removed.
3. `.checksum`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `null` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `null`, `Err(Error::K)` ↔ `.k`).

- `validate` returns either `null` or one `ErrorKind`.
- `isValid(x)` is true exactly when `validate(x)` is `null`.
- `Identifier.parse(x)` returns the error of `validate(x).?.toError()` exactly when `validate(x)` is not `null`; otherwise an `Identifier` holding `compact(x)`.
- `Identifier.value()` is the compact form; two values are `eql` when their compact forms are equal.
- `ErrorKind.description()` gives the fixed description of the kind, never any part of the input.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `.characters` | `characters that cannot appear in this identifier` | yes |
| `.length` | `the wrong number of characters` | yes |
| `.checksum` | `the check digit or check letter does not match` | yes |
| `.date` | `an embedded date that is not a real calendar date` | no |
| `.structure` | `a structural rule of the scheme is broken` | no |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `123456785` | `null` |
| `12345678` | `.length` |
| `123456784` | `.checksum` |
| `401626638` | `null` |
| `100000131` | `null` |
| `100000130` | `.checksum` |
| `§23456785` | `.characters` |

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
2. the code in `src/root.zig`, and the Rust twin's;
3. the doc comments and the README;
4. the tests, including the worked examples table above.

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` component documentation.
