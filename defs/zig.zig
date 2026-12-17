// ==== mocambique-numero-unico-de-identificacao-tributaria
/// The longest compact form a valid value can have.
const max_compact_length: usize = 9;

fn validateCompact(s: []const u8) ?ErrorKind {
    // A NUIT is nine digits.
    if (checkDigits(s, &.{9})) |e| return e;
    var buf: [9]i64 = undefined;
    const d = digitsOf(s, &buf);
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    const remainder = @mod(weightedSum(d, &.{ 8, 9, 4, 5, 6, 7, 8, 9 }), 11);
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    const check = if (remainder == 10) 1 else remainder;
    if (check == d[8]) return null;
    return .checksum;
}
// TESTS
test "covers_worked_cases" {
    try expect("12345678", .length);
    try expect("123456784", .checksum);
    try expect("401626638", null);
    try expect("100000131", null);
    try expect("100000130", .checksum);
}
