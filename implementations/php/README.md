# mocambique-numero-unico-de-identificacao-tributaria-with-php

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) — in PHP.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The PHP twin of the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust): same rules, same results.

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
composer require publicprojects/mocambique-numero-unico-de-identificacao-tributaria-with-php
```

The package needs PHP 8.1 or later and no extension beyond the core. Its namespace is `PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria`, so it can be used alongside the other identifier packages of this family.

## Quick start

```php
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\MocambiqueNumeroUnicoDeIdentificacaoTributaria;

// A well-formed value passes.
MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate('123456785'); // null
MocambiqueNumeroUnicoDeIdentificacaoTributaria::isValid('123456785'); // true

// A malformed value fails with the rule it broke.
MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate('§23456785'); // ErrorKind::Characters
```

## Tutorial

### 1. Validate what the user typed

```php
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\MocambiqueNumeroUnicoDeIdentificacaoTributaria;

$typed = '123456785';
if (MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate($typed) === null) {
    // Accept the value.
    echo "accepted\n";
}

// Prints:
// accepted
```

### 2. Tell the user what is wrong

```php
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\MocambiqueNumeroUnicoDeIdentificacaoTributaria;
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\ErrorKind;

$message = fn (ErrorKind $error): string => match ($error) {
    ErrorKind::Characters => 'This number contains characters that are not allowed.',
    ErrorKind::Length => 'This number has the wrong number of characters.',
    ErrorKind::Checksum => 'This number looks mistyped: its check digit does not match.',
    ErrorKind::Date => 'The date of birth in this number is not a real date.',
    ErrorKind::Structure => 'This number does not follow the issuing rules.',
};

$error = MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate('§23456785');
if ($error !== null) {
    echo $message($error), "\n";
}

// Prints:
// This number contains characters that are not allowed.
```

### 3. Keep the validated value

```php
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\MocambiqueNumeroUnicoDeIdentificacaoTributaria;

$id = MocambiqueNumeroUnicoDeIdentificacaoTributaria::parse('123456785');
echo $id, "\n";
echo 'stored ', strlen($id->value()), " characters\n";

// Prints:
// 123456785
// stored 9 characters
```

### 4. Normalize before storing

```php
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\MocambiqueNumeroUnicoDeIdentificacaoTributaria;

echo MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact('123456785'), "\n";

// Prints:
// 123456785
```

### 5. Check many values at once

```php
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\MocambiqueNumeroUnicoDeIdentificacaoTributaria;

$inputs = ['123456785', '§23456785', ''];
$accepted = array_values(array_filter($inputs, MocambiqueNumeroUnicoDeIdentificacaoTributaria::isValid(...)));
$problems = count($inputs) - count($accepted);
echo count($accepted), ' ', $problems, "\n";

// Prints:
// 1 2
```

### 6. Catch an invalid value

```php
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\MocambiqueNumeroUnicoDeIdentificacaoTributaria;
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\IdentifierException;

try {
    MocambiqueNumeroUnicoDeIdentificacaoTributaria::parse('§23456785');
} catch (IdentifierException $e) {
    echo $e->kind()->name, "\n";
    echo $e->getMessage(), "\n";
}
echo MocambiqueNumeroUnicoDeIdentificacaoTributaria::tryParse('§23456785') === null ? 'null' : 'parsed', "\n";

// Prints:
// Characters
// characters that cannot appear in this identifier
// null
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `123456785` | `null` |
| `12345678` | `ErrorKind::Length` |
| `123456784` | `ErrorKind::Checksum` |
| `401626638` | `null` |
| `100000131` | `null` |
| `100000130` | `ErrorKind::Checksum` |
| `§23456785` | `ErrorKind::Characters` |

## Format

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Validation rules

Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind::Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§23456785` |
| `ErrorKind::Length` | too few or too many characters once separators are removed | `12345678` |
| `ErrorKind::Checksum` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `123456784` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate(string $value): ?ErrorKind` | Check a value; on failure, name the rule it broke. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria::isValid(string $value): bool` | Check a value when only yes or no matters. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact(string $value): string` | The normalized form that is validated and stored. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria` | A validated value: `parse` (throws), `tryParse` (returns `null`), `value`, `__toString`, `equals`, `jsonSerialize`. |
| `ErrorKind` | A string-backed enum: `Characters`, `Length`, `Checksum`, `Date`, `Structure`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `InvalidArgumentException`. |

Every method takes a `string` under `declare(strict_types=1)`; a non-string is a `TypeError`, not invalid data. Full documentation is in the PHPDoc comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the PHPDoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** `declare(strict_types=1)` in every file; checked by PHPStan at its highest level; the class is final and immutable.
- **Bytes, like Rust.** PHP strings are bytes, as Rust's are, so the validator reads them byte by byte with ASCII-only tests; no `mbstring` needed.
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
composer install
vendor/bin/phpunit   # unit tests, worked examples and the README examples
```

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- [Specification](spec/index.md)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
