# mocambique-numero-unico-de-identificacao-tributaria-with-c

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) — in C.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C twin of the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust): same rules, same results.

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

Copy `include/mocambique_numero_unico_de_identificacao_tributaria.h` and `src/mocambique_numero_unico_de_identificacao_tributaria.c` into your project, or build the static library:

```sh
make            # build/libmocambique_numero_unico_de_identificacao_tributaria.a
make test       # unit tests, worked examples, README examples, and a sanitizer run
```

or with CMake:

```sh
cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
```

The library needs a C11 compiler and nothing else: no allocation in the common case, no global state, no locale. Include it as `#include "mocambique_numero_unico_de_identificacao_tributaria.h"`.

## Quick start

```c
#include "mocambique_numero_unico_de_identificacao_tributaria.h"

/* A well-formed value passes. */
mocambique_numero_unico_de_identificacao_tributaria_validate("123456785"); /* MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK */
mocambique_numero_unico_de_identificacao_tributaria_is_valid("123456785"); /* true */

/* A malformed value fails with the rule it broke. */
mocambique_numero_unico_de_identificacao_tributaria_validate("§23456785"); /* MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS */
```

## Tutorial

### 1. Validate what the user typed

```c
#include <assert.h>
#include "mocambique_numero_unico_de_identificacao_tributaria.h"

void example_validate(void) {
    const char *typed = "123456785";
    if (mocambique_numero_unico_de_identificacao_tributaria_validate(typed) == MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK) {
        /* Accept the value. */
    }
    assert(mocambique_numero_unico_de_identificacao_tributaria_is_valid(typed));
}
```

### 2. Tell the user what is wrong

```c
#include <assert.h>
#include <string.h>
#include "mocambique_numero_unico_de_identificacao_tributaria.h"

static const char *message(mocambique_numero_unico_de_identificacao_tributaria_result result) {
    switch (result) {
    case MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK:
        return "";
    case MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS:
        return "This number contains characters that are not allowed.";
    case MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH:
        return "This number has the wrong number of characters.";
    case MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM:
        return "This number looks mistyped: its check digit does not match.";
    case MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_DATE:
        return "The date of birth in this number is not a real date.";
    case MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_STRUCTURE:
        return "This number does not follow the issuing rules.";
    }
    return "This number is not valid.";
}

void example_message(void) {
    assert(strcmp(message(mocambique_numero_unico_de_identificacao_tributaria_validate("§23456785")), "This number contains characters that are not allowed.") == 0);
}
```

### 3. Keep the validated value

```c
#include <assert.h>
#include <string.h>
#include "mocambique_numero_unico_de_identificacao_tributaria.h"

void example_parse(void) {
    mocambique_numero_unico_de_identificacao_tributaria_value id;
    if (mocambique_numero_unico_de_identificacao_tributaria_parse("123456785", &id) == MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK) {
        /* id.compact holds the compact form, ready to store. */
        assert(strcmp(id.compact, "123456785") == 0);
    }
}
```

### 4. Normalize before storing

```c
#include <assert.h>
#include <string.h>
#include "mocambique_numero_unico_de_identificacao_tributaria.h"

void example_compact(void) {
    char out[64];
    /* Returns the length the compact form needs, like snprintf. */
    size_t needed = mocambique_numero_unico_de_identificacao_tributaria_compact("123456785", out, sizeof out);
    assert(needed < sizeof out);
    assert(strcmp(out, "123456785") == 0);
}
```

### 5. Check many values at once

```c
#include <assert.h>
#include "mocambique_numero_unico_de_identificacao_tributaria.h"

void example_many(void) {
    const char *inputs[] = {"123456785", "§23456785", ""};
    size_t accepted = 0;
    size_t problems = 0;
    for (size_t i = 0; i < sizeof inputs / sizeof inputs[0]; i++) {
        if (mocambique_numero_unico_de_identificacao_tributaria_is_valid(inputs[i])) {
            accepted++;
        } else {
            problems++;
        }
    }
    assert(accepted == 1 && problems == 2);
}
```

### 6. Describe an invalid value

```c
#include <assert.h>
#include <string.h>
#include "mocambique_numero_unico_de_identificacao_tributaria.h"

void example_describe(void) {
    mocambique_numero_unico_de_identificacao_tributaria_result result = mocambique_numero_unico_de_identificacao_tributaria_validate("§23456785");
    assert(result == MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS);
    /* The description names the rule; it never contains any part of the input. */
    assert(strcmp(mocambique_numero_unico_de_identificacao_tributaria_describe(result), "characters that cannot appear in this identifier") == 0);
}
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `123456785` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` |
| `12345678` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH` |
| `123456784` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM` |
| `401626638` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` |
| `100000131` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` |
| `100000130` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM` |
| `§23456785` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS` |

## Format

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Validation rules

Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§23456785` |
| `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH` | too few or too many characters once separators are removed | `12345678` |
| `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `123456784` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `mocambique_numero_unico_de_identificacao_tributaria_result mocambique_numero_unico_de_identificacao_tributaria_validate(const char *value)` | Check a value: `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK`, or the kind of the first rule it broke. |
| `bool mocambique_numero_unico_de_identificacao_tributaria_is_valid(const char *value)` | Check a value when only yes or no matters. |
| `size_t mocambique_numero_unico_de_identificacao_tributaria_compact(const char *value, char *out, size_t out_size)` | Write the normalized form that is validated and stored; returns the length it needs, like `snprintf`. |
| `mocambique_numero_unico_de_identificacao_tributaria_validate_n`, `mocambique_numero_unico_de_identificacao_tributaria_is_valid_n`, `mocambique_numero_unico_de_identificacao_tributaria_compact_n` | The same, for a string given by pointer and length (which may hold NUL bytes). |
| `mocambique_numero_unico_de_identificacao_tributaria_result mocambique_numero_unico_de_identificacao_tributaria_parse(const char *value, mocambique_numero_unico_de_identificacao_tributaria_value *out)` | Validate and keep the compact form in a `mocambique_numero_unico_de_identificacao_tributaria_value`. |
| `const char *mocambique_numero_unico_de_identificacao_tributaria_describe(mocambique_numero_unico_de_identificacao_tributaria_result result)` | A short description of the rule, which never contains any part of the input. |
| `mocambique_numero_unico_de_identificacao_tributaria_result` | `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK` (0), `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS`, `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH`, `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM`, `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_DATE`, `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_STRUCTURE`. |

Every function is total over NUL-terminated strings, of any length and any bytes, and never reads or writes out of bounds. A `NULL` value is rejected as `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS` (and compacts to the empty string). Every public symbol starts with `mocambique_numero_unico_de_identificacao_tributaria_` or `MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_`, so this library links together with the other libraries of its family. Full documentation is in the Doxygen comments of `include/mocambique_numero_unico_de_identificacao_tributaria.h`.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Doxygen comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Built with `-std=c11 -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion`, and tested under AddressSanitizer and UndefinedBehaviorSanitizer; byte-level ASCII tests, as the Rust crate's.
- **No allocation in the common case.** The compact form is built in a 256-byte stack buffer; only a compact form longer than that (far beyond any identifier) is built on the heap, so even a very long string gets exactly the Rust crate's answer.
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
make test    # unit tests, worked examples, README examples, sanitizer run
make clean
```

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- [Specification](spec/index.md)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
