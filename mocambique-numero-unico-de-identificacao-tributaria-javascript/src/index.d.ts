/**
 * # Single Tax Identification Number (NUIT) — Mozambique
 *
 * Validate the Single Tax Identification Number (NUIT) of Mozambique (Número Único de Identificação
 * Tributária (NUIT)).
 *
 * Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit
 * serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1.
 * The Tax Authority does not publish the algorithm; it is derived from issued numbers.
 *
 * **Where to find it:** Printed on the NUIT card issued by the Tax Authority, and on invoices,
 * contracts and procurement notices.
 *
 * | | |
 * |---|---|
 * | Country | Mozambique (Moçambique), ISO 3166 code `MZ` |
 * | Identifier | Single Tax Identification Number (NUIT) |
 * | Native name | Número Único de Identificação Tributária (NUIT) |
 * | Check digit | yes, verified by this package |
 *
 * ## Format
 *
 * Nine digits issued by the Tax Authority of Mozambique (AT): a taxpayer-type digit, a seven-digit
 * serial and a Modulus-11 check digit with weights 8 9 4 5 6 7 8 9, a remainder of 10 written as 1.
 * The Tax Authority does not publish the algorithm; it is derived from issued numbers.
 *
 * ## Validation rules
 *
 * Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit
 * serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a
 * remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived
 * from issued numbers, so a checksum failure deserves a second look.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 * - `"Checksum"`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * ## Example
 *
 * ```js
 * import { validate, MocambiqueNumeroUnicoDeIdentificacaoTributaria } from "@publicprojects/mocambique-numero-unico-de-identificacao-tributaria-with-javascript";
 *
 * validate("123456785"); // { valid: true }
 * MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785").value; // "123456785"
 * ```
 *
 * This package is the JavaScript twin of the Rust crate
 * `mocambique-numero-unico-de-identificacao-tributaria`: same rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @packageDocumentation
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 */
export type ErrorKind = "Characters" | "Length" | "Checksum" | "Date" | "Structure";

/** The result of {@link validate}: valid, or invalid with the first rule broken. */
export type ValidationResult =
    | { readonly valid: true }
    | { readonly valid: false; readonly error: ErrorKind };

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. It never contains any part of the input.
 */
export declare const ERROR_MESSAGES: {
    readonly Characters: "characters that cannot appear in this identifier";
    readonly Length: "the wrong number of characters";
    readonly Checksum: "the check digit or check letter does not match";
    readonly Date: "an embedded date that is not a real calendar date";
    readonly Structure: "a structural rule of the scheme is broken";
};

/**
 * Thrown by {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 */
export declare class IdentifierError extends Error {
    /** The rule the value broke. */
    readonly kind: ErrorKind;
    /** @param kind - The rule the value broke. */
    constructor(kind: ErrorKind);
}

/**
 * Validates a Single Tax Identification Number (NUIT) (Mozambique): `{ valid: true }`, or
 * `{ valid: false, error }` naming the first rule broken.
 *
 * @param value - The identifier as typed or stored, with or without separators.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * validate("123456785"); // { valid: true }
 * validate("§23456785"); // { valid: false, error: "Characters" }
 * ```
 */
export declare function validate(value: string): ValidationResult;

/**
 * True when {@link validate} accepts the identifier.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 */
export declare function isValid(value: string): boolean;

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * compact("123456785"); // "123456785"
 * ```
 */
export declare function compact(value: string): string;

/**
 * A Single Tax Identification Number (NUIT) (Mozambique) that has passed {@link validate}, held in its
 * {@link compact} form. Make one with {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse} or {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse}.
 */
export declare class MocambiqueNumeroUnicoDeIdentificacaoTributaria {
    #private;
    private constructor();
    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @throws {@link IdentifierError} naming the first rule broken.
     * @throws TypeError when `value` is not a string.
     */
    static parse(value: string): MocambiqueNumeroUnicoDeIdentificacaoTributaria;
    /**
     * Like {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse}, but returns `undefined` instead of throwing for an
     * invalid value.
     *
     * @throws TypeError when `value` is not a string.
     */
    static tryParse(value: string): MocambiqueNumeroUnicoDeIdentificacaoTributaria | undefined;
    /** The identifier in its {@link compact} form. */
    get value(): string;
    /** True when both hold the same identifier (compared in {@link compact} form). */
    equals(other: unknown): boolean;
    /** The {@link compact} form, without separators. */
    toString(): string;
    /** The {@link compact} form, so `JSON.stringify` writes the identifier as a string. */
    toJSON(): string;
}
