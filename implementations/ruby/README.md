# mocambique-numero-unico-de-identificacao-tributaria-with-ruby

Validate the **Single Tax Identification Number (NUIT)** of **Mozambique** — Número Único de Identificação Tributária (NUIT) (Moçambique) — in Ruby.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Ruby twin of the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust): same rules, same results.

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
gem install publicprojects-mocambique-numero-unico-de-identificacao-tributaria
```

Or in a Gemfile:

```ruby
gem "publicprojects-mocambique-numero-unico-de-identificacao-tributaria"
```

The gem needs Ruby 3.0 or later and has no dependencies. Load it with `require "publicprojects/mocambique_numero_unico_de_identificacao_tributaria"`; everything lives in the module `PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria`, so gems of this family can be loaded together.

## Quick start

```ruby
require "publicprojects/mocambique_numero_unico_de_identificacao_tributaria"

# A well-formed value passes.
PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("123456785") # => nil
PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.valid?("123456785") # => true

# A malformed value fails with the rule it broke.
PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("§23456785") # => :characters
```

## Tutorial

### 1. Validate what the user typed

```ruby
require "publicprojects/mocambique_numero_unico_de_identificacao_tributaria"

typed = "123456785"
PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(typed) # => nil
PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.valid?(typed) # => true
```

### 2. Tell the user what is wrong

```ruby
require "publicprojects/mocambique_numero_unico_de_identificacao_tributaria"

messages = {
  characters: "This number contains characters that are not allowed.",
  length: "This number has the wrong number of characters.",
  checksum: "This number looks mistyped: its check digit does not match.",
  date: "The date of birth in this number is not a real date.",
  structure: "This number does not follow the issuing rules."
}

error = PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate("§23456785")
error # => :characters
messages.fetch(error) # => "This number contains characters that are not allowed."
```

### 3. Keep the validated value

```ruby
require "publicprojects/mocambique_numero_unico_de_identificacao_tributaria"

number = PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria::Identifier.parse("123456785")
number.value # => "123456785"
number.to_s # => "123456785"
"stored #{number.value.length} characters" # => "stored 9 characters"
```

### 4. Normalize before storing

```ruby
require "publicprojects/mocambique_numero_unico_de_identificacao_tributaria"

PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact("123456785") # => "123456785"
```

### 5. Check many values at once

```ruby
require "publicprojects/mocambique_numero_unico_de_identificacao_tributaria"

inputs = ["123456785", "§23456785", ""]
inputs.select { |value| PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.valid?(value) } # => ["123456785"]
inputs.count { |value| PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(value) } # => 2
```

### 6. Catch an invalid value

```ruby
require "publicprojects/mocambique_numero_unico_de_identificacao_tributaria"

error =
  begin
    PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria::Identifier.parse("§23456785")
  rescue PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria::Error => e
    e
  end
error.kind # => :characters
error.message # => "characters that cannot appear in this identifier"
PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.describe(:characters) # => "characters that cannot appear in this identifier"

PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria::Identifier.try_parse("§23456785") # => nil
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `123456785` | `nil` |
| `12345678` | `:length` |
| `123456784` | `:checksum` |
| `401626638` | `nil` |
| `100000131` | `nil` |
| `100000130` | `:checksum` |
| `§23456785` | `:characters` |

## Format

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Validation rules

Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `:characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§23456785` |
| `:length` | too few or too many characters once separators are removed | `12345678` |
| `:checksum` | the check digit or check letter does not match the rest of the number, which usually means a typing mistake | `123456784` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate(value) -> Symbol or nil` | Check a value; on failure, name the rule it broke. |
| `PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.valid?(value) -> true or false` | Check a value when only yes or no matters. |
| `PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.compact(value) -> String` | The normalized form that is validated and stored. |
| `PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria.describe(kind) -> String` | A fixed description of an error kind. |
| `PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria::Identifier` | A validated, frozen value: `.parse(value)` or `.new(value)` (raise `Error`), `.try_parse(value)` (returns `nil`), `#value`, `#to_s`; `==`, `eql?`, `hash` and `<=>` use the compact form. |
| `PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria::Error` | Raised by `parse`; `#kind` names the rule (`:characters`, `:length`, `:checksum`, `:date`, `:structure`). Subclass of `ArgumentError`. |
| `PublicProjects::MocambiqueNumeroUnicoDeIdentificacaoTributaria::KINDS` | The five error kinds, in order. |

A value that is not a `String` is a programming error, not invalid data: every function raises `TypeError` for it. Input is read as UTF-8: a string in another encoding is converted, and invalid bytes never raise (they are reported as `:characters` like any other character outside the scheme). Full documentation is in the YARD comments (`yard doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the YARD documentation comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Warning-free under `ruby -w`; frozen string literals; ASCII-only character tests (explicit ranges such as `[0-9]`, never `[[:digit:]]`, which accepts other scripts), as the Rust crate's byte tests.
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
rake test               # unit tests, worked examples and the README examples
ruby -wc lib/**/*.rb     # syntax and warnings
gem build *.gemspec
```

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- [Specification](spec/index.md)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
