/**
 * Validate the Single Tax Identification Number (NUIT) of Mozambique (Número Único de Identificação Tributária (NUIT)).
 *
 * <p>Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit
 * serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1.
 * The Tax Authority does not publish the algorithm; it is derived from issued numbers.
 *
 * <p>Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit
 * serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a
 * remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived
 * from issued numbers, so a checksum failure deserves a second look.
 *
 * <p>The rules are tried in order and the first one broken is reported:
 *
 * <ul>
 *   <li>{@link ErrorKind#CHARACTERS}: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.</li>
 *   <li>{@link ErrorKind#LENGTH}: too few or too many characters once separators are removed.</li>
 *   <li>{@link ErrorKind#CHECKSUM}: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.</li>
 * </ul>
 *
 * <p>Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A
 * value that passes is well formed; it does not prove that the identifier was issued.
 *
 * <p>This package is the Java twin of the Rust crate {@code mocambique-numero-unico-de-identificacao-tributaria}: same rules, same error
 * kinds, same worked examples. The contract is in {@code spec/index.md}.
 */
package io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria;
