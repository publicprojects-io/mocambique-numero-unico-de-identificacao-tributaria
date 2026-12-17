/**
 * @file mocambique_numero_unico_de_identificacao_tributaria.h
 * @brief Validate the Single Tax Identification Number (NUIT) of Mozambique (Número Único de
 *     Identificação Tributária (NUIT)).
 *
 * Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit
 * serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1.
 * The Tax Authority does not publish the algorithm; it is derived from issued numbers.
 *
 * Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit
 * serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a
 * remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived
 * from issued numbers, so a checksum failure deserves a second look.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS: a character outside the
 *   identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a
 *   symbol.
 * - MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH: too few or too many characters once
 *   separators are removed.
 * - MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM: the check digit or check letter
 *   does not match the rest of the number, which usually means a typing mistake.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * Strings are NUL-terminated and read as bytes (UTF-8), exactly as the Rust crate reads its
 * &str. Every function is total: it returns for any string of any length and any bytes, never
 * reads or writes out of bounds, and keeps no state, so it is safe to call from any thread.
 *
 * This library is the C twin of the Rust crate mocambique-numero-unico-de-identificacao-tributaria:
 * same rules, same error kinds, same worked examples. The contract is in spec/index.md.
 */
#ifndef MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_H
#define MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_H

#include <stdbool.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

/**
 * The result of validation: MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK, or why the
 * identifier failed (which rule it broke).
 *
 * The error kinds are the same in every identifier library of this family, and match the Rust
 * crates' Error variants. Describe one with
 * mocambique_numero_unico_de_identificacao_tributaria_describe(); the description never contains
 * any part of the input, so it is safe to log.
 */
typedef enum mocambique_numero_unico_de_identificacao_tributaria_result {
    /** Every rule passes: the value is well formed. */
    MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK = 0,
    /**
     * Characters: Characters that cannot appear in this identifier. For this identifier: a
     * character outside the identifier's alphabet, such as a letter where only digits belong, a
     * lower-case letter, or a symbol.
     */
    MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS = 1,
    /**
     * Length: The wrong number of characters. For this identifier: too few or too many characters
     * once separators are removed.
     */
    MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_LENGTH = 2,
    /**
     * Checksum: The check digit or check letter does not match. For this identifier: the check
     * digit or check letter does not match the rest of the number, which usually means a typing
     * mistake.
     */
    MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHECKSUM = 3,
    /**
     * Date: An embedded date of birth that is not a real calendar date. Never reported by this
     * identifier; it exists so that every identifier package has the same error kinds.
     */
    MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_DATE = 4,
    /**
     * Structure: Another structural rule of the scheme (an unassigned prefix, a reserved block, an
     * impossible serial). Never reported by this identifier; it exists so that every identifier
     * package has the same error kinds.
     */
    MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_STRUCTURE = 5,
} mocambique_numero_unico_de_identificacao_tributaria_result;

/**
 * The size of mocambique_numero_unico_de_identificacao_tributaria_value::compact: longer than the
 * compact form of any valid value.
 */
#define MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_VALUE_CAPACITY 64

/**
 * A Single Tax Identification Number (NUIT) (Mozambique) that has passed
 * mocambique_numero_unico_de_identificacao_tributaria_validate(), held in its compact form. Make
 * one with mocambique_numero_unico_de_identificacao_tributaria_parse(); two spellings of one
 * identifier give equal compact strings (compare them with strcmp).
 */
typedef struct mocambique_numero_unico_de_identificacao_tributaria_value {
    /** The compact form, NUL-terminated. */
    char compact[MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_VALUE_CAPACITY];
} mocambique_numero_unico_de_identificacao_tributaria_value;

/**
 * Validates a Single Tax Identification Number (NUIT) (Mozambique). The value is first reduced to
 * its compact form (see mocambique_numero_unico_de_identificacao_tributaria_compact()); the rules
 * then run in order and the first one broken is returned. A passing value is well formed; it is not
 * proof that the identifier was issued.
 *
 * @param value A NUL-terminated string, read as UTF-8 bytes. NULL is rejected as
 *              MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS.
 * @return MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK when every rule passes, otherwise
 *     the kind of the first rule broken.
 */
mocambique_numero_unico_de_identificacao_tributaria_result mocambique_numero_unico_de_identificacao_tributaria_validate(const char *value);

/**
 * True when mocambique_numero_unico_de_identificacao_tributaria_validate() returns
 * MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK.
 *
 * @param value A NUL-terminated string, or NULL (which is not valid).
 */
bool mocambique_numero_unico_de_identificacao_tributaria_is_valid(const char *value);

/**
 * As mocambique_numero_unico_de_identificacao_tributaria_validate(), for a string given by its
 * bytes and length rather than NUL-terminated, so
 * it may contain NUL bytes (which no identifier allows).
 *
 * @param value  The bytes of the string; NULL is rejected as
 *               MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS.
 * @param length The number of bytes.
 */
mocambique_numero_unico_de_identificacao_tributaria_result mocambique_numero_unico_de_identificacao_tributaria_validate_n(const char *value, size_t length);

/**
 * True when mocambique_numero_unico_de_identificacao_tributaria_validate_n() returns
 * MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK.
 *
 * @param value  The bytes of the string, or NULL (which is not valid).
 * @param length The number of bytes.
 */
bool mocambique_numero_unico_de_identificacao_tributaria_is_valid_n(const char *value, size_t length);

/**
 * Writes the form that is validated and stored. The identifier with its separators (space, dot,
 * dash, slash) removed; nothing else is touched. It never fails: validation, not normalization,
 * decides whether a value is acceptable. Applying it twice gives the same result as applying it
 * once.
 *
 * It behaves like snprintf: it returns the length of the whole compact form (without the NUL)
 * and, when out_size is not zero, writes as much of it as fits in out_size - 1 bytes followed by
 * a NUL. The result was cut short exactly when the return value is out_size or more; a cut may
 * fall inside a multi-byte character. Nothing is written when out_size is zero.
 *
 * @param value    A NUL-terminated string; NULL compacts to the empty string.
 * @param out      The buffer to write to; may be NULL (nothing is written).
 * @param out_size The size of out in bytes.
 * @return The length of the compact form, which may be more than out_size - 1.
 */
size_t mocambique_numero_unico_de_identificacao_tributaria_compact(const char *value, char *out, size_t out_size);

/**
 * As mocambique_numero_unico_de_identificacao_tributaria_compact(), for a string given by its bytes
 * and length rather than NUL-terminated. A NUL
 * byte in the value is kept in the compact form like any other non-separator byte, so use the
 * returned length rather than strlen on the result.
 *
 * @param value    The bytes of the string; NULL compacts to the empty string.
 * @param length   The number of bytes.
 * @param out      The buffer to write to; may be NULL (nothing is written).
 * @param out_size The size of out in bytes.
 * @return The length of the compact form, which may be more than out_size - 1.
 */
size_t mocambique_numero_unico_de_identificacao_tributaria_compact_n(const char *value, size_t length, char *out, size_t out_size);

/**
 * Validates the value as mocambique_numero_unico_de_identificacao_tributaria_validate() does and,
 * when it is valid, keeps its compact form.
 *
 * @param value A NUL-terminated string, or NULL (rejected as
 *              MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS).
 * @param out   Receives the compact form when the result is
 *              MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK, and the empty string
 * otherwise; NULL is rejected as MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_CHARACTERS.
 * @return The same result as mocambique_numero_unico_de_identificacao_tributaria_validate().
 */
mocambique_numero_unico_de_identificacao_tributaria_result mocambique_numero_unico_de_identificacao_tributaria_parse(const char *value, mocambique_numero_unico_de_identificacao_tributaria_value *out);

/**
 * A short lower-case description of a result, the same text as the Rust crate's Display for
 * the matching Error (and "valid" for MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_OK). It
 * never contains any part of the input.
 *
 * @param result A mocambique_numero_unico_de_identificacao_tributaria_result value.
 * @return A static string; "unknown result" for a value outside the enum.
 */
const char *mocambique_numero_unico_de_identificacao_tributaria_describe(mocambique_numero_unico_de_identificacao_tributaria_result result);

#ifdef __cplusplus
}
#endif

#endif /* MOCAMBIQUE_NUMERO_UNICO_DE_IDENTIFICACAO_TRIBUTARIA_H */
