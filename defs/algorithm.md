## Steps

The input `s` is the compact form of the value (see [Normalization](format.md#normalization)).

1. **Characters and length.** `check_digits(s, [9])`: every character of `s` must be an ASCII
   digit (an empty `s` fails too), else report `Characters`; `len(s)` must be 9, else report
   `Length`.
2. **Check digit.** Let `d = digits_of(s)`.
   `remainder = weighted_sum(d, [8, 9, 4, 5, 6, 7, 8, 9]) mod 11` (the first eight digits). The
   check is `1` when `remainder` is 10, else `remainder`. It must equal `d[8]`, else report
   `Checksum`.
3. Accept.

## Pseudocode

```text
function validate_compact(s):
    check_digits(s, [9])                       # Characters, Length
    d = digits_of(s)
    remainder = weighted_sum(d, [8, 9, 4, 5, 6, 7, 8, 9]) mod 11
    check = 1 if remainder == 10 else remainder
    if check != d[8]:
        report Checksum                        # Checksum
    accept
```

## Notes

- Non-ASCII input: a non-ASCII character is never a digit, so it fails step 1 and is always
  reported as `Characters`; so is the empty string.
- The algorithm is not published by the Tax Authority; it is derived from issued numbers.
- Worked examples: `401626638`: 4·8 + 0·9 + 1·4 + 6·5 + 2·6 + 6·7 + 6·8 + 3·9 = 195; 195 mod 11
  = 8, matching. `100000131`: the sum is 43; 43 mod 11 = 10, written as 1, matching (so
  `100000130` is `Checksum`).
