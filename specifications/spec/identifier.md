---
title: "Identifier: Single Tax Identification Number (NUIT) (Mozambique)"
identifier: mocambique-numero-unico-de-identificacao-tributaria
version: 0.1.0
status: accepted
---

# Identifier: Single Tax Identification Number (NUIT) (Mozambique)

| | |
|---|---|
| Country | Mozambique |
| Country (native) | Moçambique |
| ISO 3166 code | `MZ` |
| Identifier | Single Tax Identification Number (NUIT) |
| Native name | Número Único de Identificação Tributária (NUIT) |
| Check digit | yes, verified by `validate` |
| Error kinds reported | `Characters`, `Length`, `Checksum` |

## Description

Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived from issued numbers.

## Where it is found

Printed on the NUIT card issued by the Tax Authority, and on invoices, contracts and procurement notices.

## Validation is not verification

A value that passes `validate` is well formed. Only the issuing authority can say whether it was
issued, whether it is current, and to whom it belongs.

## References

- [National identification number](https://en.wikipedia.org/wiki/National_identification_number)
- Lily Design System `mocambique-numero-unico-de-identificacao-tributaria-input` and `mocambique-numero-unico-de-identificacao-tributaria-view` components, whose documented format
  and validator the family follows.
- The reference implementation, the Rust crate [`mocambique-numero-unico-de-identificacao-tributaria`](https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/rust).
