# mocambique-numero-unico-de-identificacao-tributaria-with-java

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) — in Java.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Java twin of the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust): same rules, same results.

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

Maven:

```xml
<dependency>
  <groupId>io.publicprojects</groupId>
  <artifactId>mocambique-numero-unico-de-identificacao-tributaria-with-java</artifactId>
  <version>0.1.0</version>
</dependency>
```

Gradle:

```kotlin
implementation("io.publicprojects:mocambique-numero-unico-de-identificacao-tributaria-with-java:0.1.0")
```

The package needs Java 17 or later. Its Java package is `io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria` (the JPMS module has the same name), so it can be used alongside the other identifier packages of this family.

## Quick start

```java
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria;

// A well-formed value passes.
MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("123456785"); // Optional.empty
MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid("123456785"); // true

// A malformed value fails with the rule it broke.
MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("\u00a723456785"); // Optional[CHARACTERS]
```

## Tutorial

### 1. Validate what the user typed

```java
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

String typed = "123456785";
if (MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(typed).isEmpty()) {
    // Accept the value.
}
assertTrue(MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid(typed));
```

### 2. Tell the user what is wrong

```java
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

java.util.function.Function<ErrorKind, String> message = error -> switch (error) {
        case CHARACTERS -> "This number contains characters that are not allowed.";
        case LENGTH -> "This number has the wrong number of characters.";
        case CHECKSUM -> "This number looks mistyped: its check digit does not match.";
        case DATE -> "The date of birth in this number is not a real date.";
        case STRUCTURE -> "This number does not follow the issuing rules.";
};

Optional<ErrorKind> error = MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("\u00a723456785");
assertEquals("This number contains characters that are not allowed.", error.map(message).orElse(""));
```

### 3. Keep the validated value

```java
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

MocambiqueNumeroUnicoDeIdentificacaoTributaria id = MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785");
assertEquals("123456785", id.value());
assertEquals("stored 9 characters", "stored " + id.value().length() + " characters");
```

### 4. Normalize before storing

```java
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

assertEquals("123456785", MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact("123456785"));
```

### 5. Check many values at once

```java
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

List<String> inputs = List.of("123456785", "\u00a723456785", "");
List<String> accepted = inputs.stream().filter(MocambiqueNumeroUnicoDeIdentificacaoTributaria::isValid).toList();
assertEquals(List.of("123456785"), accepted);

long problems = inputs.stream().map(MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate).filter(Optional::isPresent).count();
assertEquals(2, problems);
```

### 6. Catch an invalid value

```java
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.MocambiqueNumeroUnicoDeIdentificacaoTributaria;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.ErrorKind;
import io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

IdentifierException thrown = assertThrows(IdentifierException.class, () -> MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("\u00a723456785"));
assertEquals(ErrorKind.CHARACTERS, thrown.kind());
assertTrue(MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse("\u00a723456785").isEmpty());
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `123456785` | `Optional.empty()` |
| `12345678` | `Optional.of(ErrorKind.LENGTH)` |
| `123456784` | `Optional.of(ErrorKind.CHECKSUM)` |
| `401626638` | `Optional.empty()` |
| `100000131` | `Optional.empty()` |
| `100000130` | `Optional.of(ErrorKind.CHECKSUM)` |
| `§23456785` | `Optional.of(ErrorKind.CHARACTERS)` |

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
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(String) : Optional<ErrorKind>` | Check a value; on failure, name the rule it broke. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.isValid(String) : boolean` | Check a value when only yes or no matters. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact(String) : String` | The normalized form that is validated and stored. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria` | A validated value: `parse` (throws), `tryParse` (returns `Optional`), `value`, `toString`, `equals`, `hashCode`, `compareTo`. |
| `ErrorKind` | `CHARACTERS`, `LENGTH`, `CHECKSUM`, `DATE`, `STRUCTURE`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `IllegalArgumentException`. |

A null string is a programming error, not invalid data: every method throws `NullPointerException` for it. Full documentation is in the Javadoc.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Javadoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiled with `-Xlint:all -Werror`; the class is final and immutable.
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
mvn verify        # compile with all lint warnings as errors, then run the tests
mvn javadoc:javadoc
```

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- [Specification](spec/index.md)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
