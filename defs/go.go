// ==== mocambique-numero-unico-de-identificacao-tributaria
func validateCompact(s string) ErrorKind {
	// A NUIT is nine digits.
	if e := checkDigits(s, 9); e != none {
		return e
	}
	d := digitsOf(s)
	// The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
	remainder := weightedSum(d, []int{8, 9, 4, 5, 6, 7, 8, 9}) % 11
	// A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
	// digit must equal it, else Checksum.
	check := remainder
	if remainder == 10 {
		check = 1
	}
	if check == d[8] {
		return none
	}
	return Checksum
}
// TESTS
func TestCoversWorkedCases(t *testing.T) {
	expect(t, "12345678", Length)
	expect(t, "123456784", Checksum)
	expect(t, "401626638", none)
	expect(t, "100000131", none)
	expect(t, "100000130", Checksum)
}
