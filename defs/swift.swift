// ==== mocambique-numero-unico-de-identificacao-tributaria
private func validateCompact(_ s: [UInt8]) -> ErrorKind? {
    // A NUIT is nine digits.
    if let e = checkDigits(s, 9) {
        return e
    }
    let d = digitsOf(s)
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    let remainder = weightedSum(d, [8, 9, 4, 5, 6, 7, 8, 9]) % 11
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    let check = remainder == 10 ? 1 : remainder
    if check == d[8] {
        return nil
    }
    return .checksum
}
// TESTS
func testCoversWorkedCases() {
    expect("12345678", .length)
    expect("123456784", .checksum)
    expect("401626638", nil)
    expect("100000131", nil)
    expect("100000130", .checksum)
}
