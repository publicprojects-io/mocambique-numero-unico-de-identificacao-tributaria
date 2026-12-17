---
title: "Test vectors: Single Tax Identification Number (NUIT) (Mozambique)"
identifier: mocambique-numero-unico-de-identificacao-tributaria
version: 0.1.0
status: accepted
---

# Test vectors: Single Tax Identification Number (NUIT) (Mozambique)

Every row is a test that an implementation MUST pass ([REQ-30](requirements.md#req-30),
[REQ-31](requirements.md#req-31)). The same vectors are in
[test-vectors.json](../test-vectors.json). Each comes from the reference implementation's
documentation and tests and is checked against it. Inputs are shown in backticks;
"(empty string)" is the empty string, and `\|` stands for a vertical bar.

## Worked examples

`Expected` is `Ok` (valid) or the error kind `validate(input)` reports. `Compact form` is
`compact(input)`.

| ID | Input | Expected | Compact form |
|---|---|---|---|
| <a id="tv-1"></a>TV-1 | `123456785` | `Ok` | `123456785` |
| <a id="tv-2"></a>TV-2 | `12345678` | `Length` | `12345678` |
| <a id="tv-3"></a>TV-3 | `123456784` | `Checksum` | `123456784` |
| <a id="tv-4"></a>TV-4 | `401626638` | `Ok` | `401626638` |
| <a id="tv-5"></a>TV-5 | `100000131` | `Ok` | `100000131` |
| <a id="tv-6"></a>TV-6 | `100000130` | `Checksum` | `100000130` |
| <a id="tv-7"></a>TV-7 | `§23456785` | `Characters` | `§23456785` |

## Compact examples

| ID | Input | `compact(input)` |
|---|---|---|
| <a id="cv-1"></a>CV-1 | `123456785` | `123456785` |
