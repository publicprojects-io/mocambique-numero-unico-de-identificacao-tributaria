// ==== mocambique-numero-unico-de-identificacao-tributaria
inline std::optional<error_kind> validate_compact(std::string_view s) {
    // A NUIT is nine digits.
    if (auto e = check_digits(s, {9})) {
        return e;
    }
    const auto d = digits_of(s);
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    const long long remainder = weighted_sum(d, {8, 9, 4, 5, 6, 7, 8, 9}) % 11;
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    const long long check = remainder == 10 ? 1 : remainder;
    if (check == d[8]) {
        return std::nullopt;
    }
    return error_kind::checksum;
}
// TESTS
void test_covers_worked_cases() {
    expect("12345678", error_kind::length);
    expect("123456784", error_kind::checksum);
    expect("401626638", std::nullopt);
    expect("100000131", std::nullopt);
    expect("100000130", error_kind::checksum);
}
