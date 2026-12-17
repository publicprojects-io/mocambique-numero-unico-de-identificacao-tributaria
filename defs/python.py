# ==== mocambique-numero-unico-de-identificacao-tributaria
def _validate_compact(s: str) -> ErrorKind | None:
    # A NUIT is nine digits.
    shape = _check_digits(s, 9)
    if shape is not None:
        return shape
    d = _digits_of(s)
    # The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    remainder = _weighted_sum(d, [8, 9, 4, 5, 6, 7, 8, 9]) % 11
    # A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    # digit must equal it, else Checksum.
    check = 1 if remainder == 10 else remainder
    return None if check == d[8] else ErrorKind.CHECKSUM
# TESTS
def test_covers_worked_cases() -> None:
    expect("12345678", ErrorKind.LENGTH)
    expect("123456784", ErrorKind.CHECKSUM)
    expect("401626638", None)
    expect("100000131", None)
    expect("100000130", ErrorKind.CHECKSUM)
