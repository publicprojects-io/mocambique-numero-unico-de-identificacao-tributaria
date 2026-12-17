// ==== mocambique-numero-unico-de-identificacao-tributaria
private static function validateCompact(string $s): ?ErrorKind
{
    // A NUIT is nine digits.
    $e = self::checkDigits($s, [9]);
    if ($e !== null) {
        return $e;
    }
    $d = self::digitsOf($s);
    // The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    $remainder = self::weightedSum($d, [8, 9, 4, 5, 6, 7, 8, 9]) % 11;
    // A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    // digit must equal it, else Checksum.
    $check = $remainder === 10 ? 1 : $remainder;
    return $check === $d[8] ? null : ErrorKind::Checksum;
}
// TESTS
public function testCoversWorkedCases(): void
{
    $this->expect('12345678', ErrorKind::Length);
    $this->expect('123456784', ErrorKind::Checksum);
    $this->expect('401626638', null);
    $this->expect('100000131', null);
    $this->expect('100000130', ErrorKind::Checksum);
}
