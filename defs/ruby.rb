# ==== mocambique-numero-unico-de-identificacao-tributaria
def validate_compact(s)
  # A NUIT is nine digits.
  shape = check_digits(s, 9)
  return shape if shape

  d = digits_of(s)
  # The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
  remainder = weighted_sum(d, [8, 9, 4, 5, 6, 7, 8, 9]) % 11
  # A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
  # digit must equal it, else Checksum.
  check = remainder == 10 ? 1 : remainder
  check == d[8] ? nil : :checksum
end
# TESTS
def test_covers_worked_cases
  assert_kind "12345678", :length
  assert_kind "123456784", :checksum
  assert_kind "401626638", nil
  assert_kind "100000131", nil
  assert_kind "100000130", :checksum
end
