// ==== mocambique-numero-unico-de-identificacao-tributaria
function validateCompact(s: string): ErrorKind | null {
    // A NUIT is nine digits.
    const e = checkDigits(s, [9]);
    if (e) return e;
    const d = digitsOf(s);
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    const remainder = weightedSum(d, [8, 9, 4, 5, 6, 7, 8, 9]) % 11;
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    const check = remainder === 10 ? 1 : remainder;
    return check === d[8] ? null : "Checksum";
}
// TESTS
test("covers worked cases", () => {
    expect(validate("12345678")).toEqual({ valid: false, error: "Length" });
    expect(validate("123456784")).toEqual({ valid: false, error: "Checksum" });
    expect(validate("401626638")).toEqual({ valid: true });
    expect(validate("100000131")).toEqual({ valid: true });
    expect(validate("100000130")).toEqual({ valid: false, error: "Checksum" });
});
