// ==== mocambique-numero-unico-de-identificacao-tributaria
private static E? ValidateCompact(string s)
{
    // A NUIT is nine digits.
    if (CheckDigits(s, 9) is { } shape)
    {
        return shape;
    }
    var d = DigitsOf(s);
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    var remainder = WeightedSum(d, [8, 9, 4, 5, 6, 7, 8, 9]) % 11;
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    var check = remainder == 10 ? 1 : remainder;
    return check == d[8] ? null : E.Checksum;
}
// TESTS
/// <summary>Covers worked cases.</summary>
[Fact]
public void CoversWorkedCases()
{
    Assert.Equal(E.Length, Id.Validate("12345678"));
    Assert.Equal(E.Checksum, Id.Validate("123456784"));
    Assert.Null(Id.Validate("401626638"));
    Assert.Null(Id.Validate("100000131"));
    Assert.Equal(E.Checksum, Id.Validate("100000130"));
}
