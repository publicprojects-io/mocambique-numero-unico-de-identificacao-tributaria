# mocambique-numero-unico-de-identificacao-tributaria-with-kotlin

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) — in Kotlin.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Kotlin twin of the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust): same rules, same results.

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

Gradle (Kotlin DSL):

```kotlin
implementation("io.publicprojects:mocambique-numero-unico-de-identificacao-tributaria-with-kotlin:0.1.0")
```

Maven:

```xml
<dependency>
  <groupId>io.publicprojects</groupId>
  <artifactId>mocambique-numero-unico-de-identificacao-tributaria-with-kotlin</artifactId>
  <version>0.1.0</version>
</dependency>
```

The package targets the JVM, Java 17 or later, and its only runtime dependency is the Kotlin standard library. Its Kotlin package is `io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria`, so it can be used alongside the other identifier packages of this family. It is usable from Java too: the companion functions are `@JvmStatic`.

## Quick start

```kotlin
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria

// A well-formed value passes.
MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("123456785") // null
MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid("123456785") // true

// A malformed value fails with the rule it broke.
MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("\u00a723456785") // ErrorKind.CHARACTERS
```

## Tutorial

### 1. Validate what the user typed

```kotlin
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException
import kotlin.test.*

val typed = "123456785"
if (MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(typed) == null) {
    // Accept the value.
}
assertTrue(MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid(typed))
```

### 2. Tell the user what is wrong

```kotlin
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException
import kotlin.test.*

fun message(error: ErrorKind): String = when (error) {
    ErrorKind.CHARACTERS -> "This number contains characters that are not allowed."
    ErrorKind.LENGTH -> "This number has the wrong number of characters."
    ErrorKind.CHECKSUM -> "This number looks mistyped: its check digit does not match."
    ErrorKind.DATE -> "The date of birth in this number is not a real date."
    ErrorKind.STRUCTURE -> "This number does not follow the issuing rules."
}

val error = MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("\u00a723456785")
assertEquals("This number contains characters that are not allowed.", error?.let { message(it) })
```

### 3. Keep the validated value

```kotlin
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException
import kotlin.test.*

val id = MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785")
assertEquals("123456785", id.value)
assertEquals("stored 9 characters", "stored ${id.value.length} characters")
```

### 4. Normalize before storing

```kotlin
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException
import kotlin.test.*

assertEquals("123456785", MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact("123456785"))
```

### 5. Check many values at once

```kotlin
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException
import kotlin.test.*

val inputs = listOf("123456785", "\u00a723456785", "")
val accepted = inputs.filter { MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid(it) }
assertEquals(listOf("123456785"), accepted)

val problems = inputs.mapNotNull { MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(it) }
assertEquals(2, problems.size)
```

### 6. Catch an invalid value

```kotlin
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException
import kotlin.test.*

val thrown = assertFailsWith<IdentifierException> { MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("\u00a723456785") }
assertEquals(ErrorKind.CHARACTERS, thrown.kind)
assertNull(MocambiqueNumeroUnicoDeIdentificacaoTributaria.parseOrNull("\u00a723456785"))
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `123456785` | `null` |
| `12345678` | `ErrorKind.LENGTH` |
| `123456784` | `ErrorKind.CHECKSUM` |
| `401626638` | `null` |
| `100000131` | `null` |
| `100000130` | `ErrorKind.CHECKSUM` |
| `§23456785` | `ErrorKind.CHARACTERS` |

## Format

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Validation rules

Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind.CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§23456785` |
| `ErrorKind.LENGTH` | too few or too many characters once separators are removed | `12345678` |
| `ErrorKind.CHECKSUM` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `123456784` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(value: String): ErrorKind?` | Check a value; on failure, name the rule it broke (`null` means valid). |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid(value: String): Boolean` | Check a value when only yes or no matters. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact(value: String): String` | The normalized form that is validated and stored. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria` | A validated value: `parse` (throws), `parseOrNull`, `value`, `toString`, `equals`, `hashCode`, `compareTo`. |
| `ErrorKind` | `CHARACTERS`, `LENGTH`, `CHECKSUM`, `DATE`, `STRUCTURE`; `description` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind` names the rule. Extends `IllegalArgumentException`. |

Parameters are non-null `String`s; a Java caller passing null gets a `NullPointerException`, a programming error rather than invalid data. Full documentation is in the KDoc.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the KDoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiled with all warnings as errors; `MocambiqueNumeroUnicoDeIdentificacaoTributaria` is a final, immutable class (a plain class rather than a value class, so that Java callers see ordinary, unmangled method names).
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
mvn verify        # compile with all warnings (and -Wextra checks) as errors, then run the tests
```

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- [Specification](spec/index.md)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
