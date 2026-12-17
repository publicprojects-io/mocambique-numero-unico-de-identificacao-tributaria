// ==== mocambique-numero-unico-de-identificacao-tributaria
static E validate_compact(const char *s, size_t n) {
    // A NUIT is nine digits.
    E r = check_digits(s, n, (const size_t[]){9}, 1);
    if (r != E_OK) {
        return r;
    }
    uint32_t d[9];
    digits_of(s, n, d);
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    uint32_t remainder = weighted_sum(d, 9, (const uint32_t[]){8, 9, 4, 5, 6, 7, 8, 9}, 8) % 11;
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    uint32_t check = remainder == 10 ? 1 : remainder;
    if (check == d[8]) {
        return E_OK;
    }
    return E_CHECKSUM;
}
// TESTS
static void test_covers_worked_cases(void) {
    expect("12345678", E_LENGTH);
    expect("123456784", E_CHECKSUM);
    expect("401626638", E_OK);
    expect("100000131", E_OK);
    expect("100000130", E_CHECKSUM);
}
