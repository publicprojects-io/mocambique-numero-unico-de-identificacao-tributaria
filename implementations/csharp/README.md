# PublicProjects.MocambiqueNumeroUnicoDeIdentificacaoTributaria

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) — in C#.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C# twin of the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust): same rules, same results.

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

```sh
dotnet add package PublicProjects.MocambiqueNumeroUnicoDeIdentificacaoTributaria
```

The package targets .NET 8 or later. Everything is in the `PublicProjects` namespace, under names unique to this identifier, so it can be used alongside the other identifier packages of this family.

## Quick start

```csharp
using PublicProjects;

// A well-formed value passes.
MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate("123456785"); // null
MocambiqueNumeroUnicoDeIdentificacaoTributaria.IsValid("123456785"); // true

// A malformed value fails with the rule it broke.
MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate("\u00a723456785"); // MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters
```

## Tutorial

### 1. Validate what the user typed

```csharp
using PublicProjects;
using Xunit;

var typed = "123456785";
if (MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate(typed) is null)
{
    // Accept the value.
}
Assert.True(MocambiqueNumeroUnicoDeIdentificacaoTributaria.IsValid(typed));
```

### 2. Tell the user what is wrong

```csharp
using PublicProjects;
using Xunit;

static string Message(MocambiqueNumeroUnicoDeIdentificacaoTributariaError error) => error switch
{
        MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters => "This number contains characters that are not allowed.",
        MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Length => "This number has the wrong number of characters.",
        MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum => "This number looks mistyped: its check digit does not match.",
        MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Date => "The date of birth in this number is not a real date.",
        MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Structure => "This number does not follow the issuing rules.",
    _ => "This number is not valid.",
};

var error = MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate("\u00a723456785");
Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
```

### 3. Keep the validated value

```csharp
using PublicProjects;
using Xunit;

static string Record(MocambiqueNumeroUnicoDeIdentificacaoTributaria id) => $"stored {id.Value.Length} characters";

var id = MocambiqueNumeroUnicoDeIdentificacaoTributaria.Parse("123456785");
Assert.Equal("123456785", id.Value);
Assert.Equal("stored 9 characters", Record(id));
```

### 4. Normalize before storing

```csharp
using PublicProjects;
using Xunit;

Assert.Equal("123456785", MocambiqueNumeroUnicoDeIdentificacaoTributaria.Compact("123456785"));
```

### 5. Check many values at once

```csharp
using PublicProjects;
using Xunit;

string[] inputs = ["123456785", "\u00a723456785", ""];
var accepted = inputs.Where(MocambiqueNumeroUnicoDeIdentificacaoTributaria.IsValid).ToArray();
Assert.Equal(new[] { "123456785" }, accepted);

var problems = inputs.Select(MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate).Where(error => error is not null).ToArray();
Assert.Equal(2, problems.Length);
```

### 6. Catch an invalid value

```csharp
using PublicProjects;
using Xunit;

var thrown = Assert.Throws<MocambiqueNumeroUnicoDeIdentificacaoTributariaException>(() => MocambiqueNumeroUnicoDeIdentificacaoTributaria.Parse("\u00a723456785"));
Assert.Equal(MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters, thrown.Error);
Assert.False(MocambiqueNumeroUnicoDeIdentificacaoTributaria.TryParse("\u00a723456785", out _));
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `123456785` | `null` |
| `12345678` | `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Length` |
| `123456784` | `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum` |
| `401626638` | `null` |
| `100000131` | `null` |
| `100000130` | `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum` |
| `§23456785` | `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters` |

## Format

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Validation rules

Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§23456785` |
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Length` | too few or too many characters once separators are removed | `12345678` |
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `123456784` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate(string) : MocambiqueNumeroUnicoDeIdentificacaoTributariaError?` | Check a value; on failure, name the rule it broke. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.IsValid(string?) : bool` | Check a value when only yes or no matters. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.Compact(string) : string` | The normalized form that is validated and stored. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria` | A validated value: `Parse` (throws), `TryParse`, `Value`, `ToString`, equality; implements `IParsable`. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaError` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.Describe(MocambiqueNumeroUnicoDeIdentificacaoTributariaError) : string` | A fixed description of each error kind. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributariaException` | Thrown by `Parse`; `Error` names the rule. Extends `FormatException`. |

A null string is a programming error, not invalid data: `Validate`, `Compact` and `Parse` throw `ArgumentNullException`, while `IsValid` and `TryParse` return false. Full documentation is in the XML documentation comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the XML documentation and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Nullable reference types, warnings as errors, and the recommended .NET analyzers; trimming- and AOT-compatible.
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
dotnet test     # unit tests, worked examples and the README examples
dotnet pack -c Release
```

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- [Specification](spec/index.md)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
