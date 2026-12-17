# ==== mocambique-numero-unico-de-identificacao-tributaria
defp validate_compact(s) do
  # A NUIT is nine digits.
  with :ok <- check_digits(s, [9]) do
    d = digits_of(s)
    # The first eight digits weighted 8 9 4 5 6 7 8 9, modulo 11.
    remainder = rem(weighted_sum(d, [8, 9, 4, 5, 6, 7, 8, 9]), 11)
    # A remainder of 10 is written as 1; otherwise the remainder is the check digit. The ninth
    # digit must equal it, else Checksum.
    check = if remainder == 10, do: 1, else: remainder
    if check == Enum.at(d, 8), do: :ok, else: {:error, :checksum}
  end
end
# TESTS
test "covers worked cases" do
  expect("12345678", :length)
  expect("123456784", :checksum)
  expect("401626638", :ok)
  expect("100000131", :ok)
  expect("100000130", :checksum)
end
