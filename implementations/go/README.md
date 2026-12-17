# mocambique-numero-unico-de-identificacao-tributaria-with-go

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) — in Go.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Go twin of the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust): same rules, same results.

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
go get github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/implementations/go
```

The module needs Go 1.22 or later. Import it as `mocambique_numero_unico_de_identificacao_tributaria "github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/implementations/go"`.

## Quick start

```go
// A well-formed value passes.
mocambique_numero_unico_de_identificacao_tributaria.Validate("123456785") // nil
mocambique_numero_unico_de_identificacao_tributaria.IsValid("123456785") // true

// A malformed value fails with the rule it broke.
errors.Is(mocambique_numero_unico_de_identificacao_tributaria.Validate("§23456785"), mocambique_numero_unico_de_identificacao_tributaria.Characters) // true
```

## Tutorial

### 1. Validate what the user typed

```go
package main

import (
	"fmt"

	mocambique_numero_unico_de_identificacao_tributaria "github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/implementations/go"
)

func main() {
	typed := "123456785"
	if err := mocambique_numero_unico_de_identificacao_tributaria.Validate(typed); err == nil {
		// Accept the value.
		fmt.Println("accepted")
	}
	// Output:
	// accepted
}
```

### 2. Tell the user what is wrong

```go
package main

import (
	"errors"
	"fmt"

	mocambique_numero_unico_de_identificacao_tributaria "github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/implementations/go"
)

func main() {
	message := func(err error) string {
		switch {
		case errors.Is(err, mocambique_numero_unico_de_identificacao_tributaria.Characters):
			return "This number contains characters that are not allowed."
		case errors.Is(err, mocambique_numero_unico_de_identificacao_tributaria.Length):
			return "This number has the wrong number of characters."
		case errors.Is(err, mocambique_numero_unico_de_identificacao_tributaria.Checksum):
			return "This number looks mistyped: its check digit does not match."
		case errors.Is(err, mocambique_numero_unico_de_identificacao_tributaria.Date):
			return "The date of birth in this number is not a real date."
		case errors.Is(err, mocambique_numero_unico_de_identificacao_tributaria.Structure):
			return "This number does not follow the issuing rules."
		}
		return "This number is not valid."
	}

	fmt.Println(message(mocambique_numero_unico_de_identificacao_tributaria.Validate("§23456785")))
	// Output:
	// This number contains characters that are not allowed.
}
```

### 3. Keep the validated value

```go
package main

import (
	"fmt"

	mocambique_numero_unico_de_identificacao_tributaria "github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/implementations/go"
)

func main() {
	id, err := mocambique_numero_unico_de_identificacao_tributaria.Parse("123456785")
	if err != nil {
		panic(err)
	}
	fmt.Println(id)
	fmt.Printf("stored %d characters\n", len(id.String()))
	// Output:
	// 123456785
	// stored 9 characters
}
```

### 4. Normalize before storing

```go
package main

import (
	"fmt"

	mocambique_numero_unico_de_identificacao_tributaria "github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/implementations/go"
)

func main() {
	fmt.Println(mocambique_numero_unico_de_identificacao_tributaria.Compact("123456785"))
	// Output:
	// 123456785
}
```

### 5. Check many values at once

```go
package main

import (
	"fmt"

	mocambique_numero_unico_de_identificacao_tributaria "github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/implementations/go"
)

func main() {
	inputs := []string{"123456785", "§23456785", ""}
	var accepted []string
	problems := 0
	for _, value := range inputs {
		if mocambique_numero_unico_de_identificacao_tributaria.IsValid(value) {
			accepted = append(accepted, value)
		} else {
			problems++
		}
	}
	fmt.Println(len(accepted), problems)
	// Output:
	// 1 2
}
```

### 6. Catch an invalid value

```go
package main

import (
	"errors"
	"fmt"

	mocambique_numero_unico_de_identificacao_tributaria "github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/implementations/go"
)

func main() {
	_, err := mocambique_numero_unico_de_identificacao_tributaria.Parse("§23456785")
	var kind mocambique_numero_unico_de_identificacao_tributaria.ErrorKind
	fmt.Println(errors.As(err, &kind), kind == mocambique_numero_unico_de_identificacao_tributaria.Characters)
	fmt.Println(err)
	// Output:
	// true true
	// characters that cannot appear in this identifier
}
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `123456785` | `nil` |
| `12345678` | `mocambique_numero_unico_de_identificacao_tributaria.Length` |
| `123456784` | `mocambique_numero_unico_de_identificacao_tributaria.Checksum` |
| `401626638` | `nil` |
| `100000131` | `nil` |
| `100000130` | `mocambique_numero_unico_de_identificacao_tributaria.Checksum` |
| `§23456785` | `mocambique_numero_unico_de_identificacao_tributaria.Characters` |

## Format

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Validation rules

Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§23456785` |
| `Length` | too few or too many characters once separators are removed | `12345678` |
| `Checksum` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `123456784` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `Validate(value string) error` | Check a value; on failure, return the `ErrorKind` of the rule it broke. |
| `IsValid(value string) bool` | Check a value when only yes or no matters. |
| `Compact(value string) string` | The normalized form that is validated and stored. |
| `MocambiqueNumeroUnicoDeIdentificacaoTributaria` | A validated value: `Parse` (returns an error), `String`, `MarshalText`, `UnmarshalText`; comparable with `==`. |
| `ErrorKind` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`; implements `error`, so `errors.Is` and `errors.As` work. |

Every exported function is total over strings: none panics. Full documentation is in the Go doc comments (`go doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Go doc comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** `go vet` clean; byte-level ASCII tests, as the Rust crate's.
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
go test ./...   # unit tests, worked examples and the README examples
go vet ./...
```

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- [Specification](spec/index.md)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
