// ==== mocambique-numero-unico-de-identificacao-tributaria
// EXAMPLE: "123456785"
/// Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a
/// seven-digit serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed,
/// modulo 11, with a remainder of 10 written as 1. The Tax Authority does not publish the
/// algorithm; it is derived from issued numbers, so a checksum failure deserves a second look.
fn validate_compact(s: &str) -> Result<(), E> {
    // A NUIT is nine digits.
    check_digits(s, &[9])?;
    let d = digits_of(s);
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    let remainder = weighted_sum(&d, &[8, 9, 4, 5, 6, 7, 8, 9]) % 11;
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    let check = if remainder == 10 { 1 } else { remainder };
    if check == d[8] { Ok(()) } else { Err(E::Checksum) }
}
// TESTS
#[test]
fn covers_worked_cases() {
    assert_eq!(validate("12345678"), Err(E::Length));
    assert_eq!(validate("123456784"), Err(E::Checksum));
    assert_eq!(validate("401626638"), Ok(()));
    assert_eq!(validate("100000131"), Ok(()));
    assert_eq!(validate("100000130"), Err(E::Checksum));
}
