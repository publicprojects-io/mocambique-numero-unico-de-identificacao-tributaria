// ==== mocambique-numero-unico-de-identificacao-tributaria
private fun validateCompact(s: String): ErrorKind? {
    // A NUIT is nine digits.
    checkDigits(s, 9)?.let { return it }
    val d = digitsOf(s)
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    val remainder = weightedSum(d, intArrayOf(8, 9, 4, 5, 6, 7, 8, 9)) % 11
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    val check = if (remainder == 10) 1 else remainder
    return if (check == d[8]) null else ErrorKind.CHECKSUM
}
// TESTS
@Test
fun coversWorkedCases() {
    expect("12345678", ErrorKind.LENGTH)
    expect("123456784", ErrorKind.CHECKSUM)
    expect("401626638", null)
    expect("100000131", null)
    expect("100000130", ErrorKind.CHECKSUM)
}
