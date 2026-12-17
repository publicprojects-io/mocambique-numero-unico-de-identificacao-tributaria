// ==== mocambique-numero-unico-de-identificacao-tributaria
private static ErrorKind validateCompact(String s) {
    // A NUIT is nine digits.
    ErrorKind shape = checkDigits(s, 9);
    if (shape != null) {
        return shape;
    }
    int[] d = digitsOf(s);
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    int remainder = weightedSum(d, new int[] {8, 9, 4, 5, 6, 7, 8, 9}) % 11;
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    int check = remainder == 10 ? 1 : remainder;
    return check == d[8] ? null : ErrorKind.CHECKSUM;
}
// TESTS
@Test
void coversWorkedCases() {
    expect("12345678", ErrorKind.LENGTH);
    expect("123456784", ErrorKind.CHECKSUM);
    expect("401626638", null);
    expect("100000131", null);
    expect("100000130", ErrorKind.CHECKSUM);
}
