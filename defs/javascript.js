// ==== mocambique-numero-unico-de-identificacao-tributaria
function validateCompact(s) {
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
    assert.deepEqual(validate("12345678"), { valid: false, error: "Length" });
    assert.deepEqual(validate("123456784"), { valid: false, error: "Checksum" });
    assert.deepEqual(validate("401626638"), { valid: true });
    assert.deepEqual(validate("100000131"), { valid: true });
    assert.deepEqual(validate("100000130"), { valid: false, error: "Checksum" });
});
