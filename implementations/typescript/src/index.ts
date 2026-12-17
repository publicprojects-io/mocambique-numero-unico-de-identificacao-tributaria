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
 * ```ts
 * import { validate, MocambiqueNumeroUnicoDeIdentificacaoTributaria } from "@publicprojects/mocambique-numero-unico-de-identificacao-tributaria-with-typescript";
 *
 * validate("123456785"); // { valid: true }
 * MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785").value; // "123456785"
 * ```
 *
 * This package is the TypeScript twin of the Rust crate
 * `mocambique-numero-unico-de-identificacao-tributaria`: same rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @packageDocumentation
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 *
 * - `"Characters"`: reported for a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: reported for too few or too many characters once separators are removed.
 * - `"Checksum"`: reported for the check digit or check letter does not match the rest of the number, which usually means a typing mistake.
 * - `"Date"`: never reported by this identifier.
 * - `"Structure"`: never reported by this identifier.
 */
export type ErrorKind = "Characters" | "Length" | "Checksum" | "Date" | "Structure";

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. Suitable for a log line or as the basis of a user-facing message; it never contains
 * any part of the input.
 *
 * @example
 * ```ts
 * ERROR_MESSAGES.Checksum; // "the check digit or check letter does not match"
 * ```
 */
export const ERROR_MESSAGES: Readonly<Record<ErrorKind, string>> = Object.freeze({
    Characters: "characters that cannot appear in this identifier",
    Length: "the wrong number of characters",
    Checksum: "the check digit or check letter does not match",
    Date: "an embedded date that is not a real calendar date",
    Structure: "a structural rule of the scheme is broken",
});

/**
 * The result of {@link validate}: valid, or invalid with the first rule broken.
 */
export type ValidationResult =
    | { readonly valid: true }
    | { readonly valid: false; readonly error: ErrorKind };

/**
 * Thrown by {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 *
 * @example
 * ```ts
 * try {
 *     MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("§23456785");
 * } catch (error) {
 *     if (error instanceof IdentifierError) error.kind; // "Characters"
 * }
 * ```
 */
export class IdentifierError extends Error {
    /** The rule the value broke. */
    readonly kind: ErrorKind;

    /** @param kind - The rule the value broke. */
    constructor(kind: ErrorKind) {
        super(ERROR_MESSAGES[kind]);
        this.name = "IdentifierError";
        this.kind = kind;
    }
}

/** The one valid result, shared because it carries no data. */
const VALID: ValidationResult = Object.freeze({ valid: true });

/**
 * A value that is not a string is a programming error, not invalid data, so it throws.
 *
 * @throws TypeError when `value` is not a string.
 */
function requireString(value: unknown, name: string): string {
    if (typeof value !== "string") {
        throw new TypeError(`${name}: expected a string, got ${typeof value}`);
    }
    return value;
}

/**
 * Validates a Single Tax Identification Number (NUIT) (Mozambique).
 *
 * Nine digits, the single tax identification number (NUIT): a taxpayer-type digit, a seven-digit
 * serial and a check digit: the first eight digits times 8 9 4 5 6 7 8 9, summed, modulo 11, with a
 * remainder of 10 written as 1. The Tax Authority does not publish the algorithm; it is derived
 * from issued numbers, so a checksum failure deserves a second look.
 *
 * The value is first reduced to its {@link compact} form; the rules then run in order and the
 * first one broken is returned. The errors this identifier can report, in that order:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 * - `"Checksum"`: the check digit or check letter does not match the rest of the number, which usually means a typing mistake.
 *
 * @param value - The identifier as typed or stored, with or without separators.
 * @returns `{ valid: true }`, or `{ valid: false, error }` naming the first rule broken. A
 *   valid value is well formed; it is not proof that the identifier was issued.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * validate("123456785"); // { valid: true }
 * validate("§23456785"); // { valid: false, error: "Characters" }
 * ```
 */
export function validate(value: string): ValidationResult {
    // Separators are removed first, then the identifier's own rules run on what remains.
    const error = validateCompact(compactUnchecked(requireString(value, "validate")));
    return error === null ? VALID : Object.freeze({ valid: false, error });
}

/**
 * True when {@link validate} accepts the identifier. Use it where only a yes or no is needed,
 * such as filtering a list; use {@link validate} when the reason matters.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * isValid("123456785"); // true
 * isValid(""); // false
 * ```
 */
export function isValid(value: string): boolean {
    return validateCompact(compactUnchecked(requireString(value, "isValid"))) === null;
}

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * {@link validate} calls this first, and {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria} stores its result. It never fails on
 * a string: validation, not normalization, decides whether a value is acceptable. Applying it
 * twice gives the same result as applying it once.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * compact("123456785"); // "123456785"
 * ```
 */
export function compact(value: string): string {
    return compactUnchecked(requireString(value, "compact"));
}

/**
 * A Single Tax Identification Number (NUIT) (Mozambique) that has passed {@link validate}, held in its
 * {@link compact} form.
 *
 * The constructor is private: the only ways to make one are {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse} and
 * {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse}, and both validate first, so holding a `MocambiqueNumeroUnicoDeIdentificacaoTributaria` proves the value
 * is well formed. Two spellings of one identifier give equal values.
 *
 * @example
 * ```ts
 * const id = MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785");
 * id.value; // "123456785"
 * String(id); // "123456785"
 * JSON.stringify({ id }); // "{\"id\":\"123456785\"}"
 * ```
 */
export class MocambiqueNumeroUnicoDeIdentificacaoTributaria {
    readonly #value: string;

    private constructor(value: string) {
        this.#value = value;
    }

    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @param value - The identifier as typed or stored.
     * @returns The validated identifier.
     * @throws {@link IdentifierError} naming the first rule broken; see {@link validate}.
     * @throws TypeError when `value` is not a string.
     *
     * @example
     * ```ts
     * MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785").value; // "123456785"
     * ```
     */
    static parse(value: string): MocambiqueNumeroUnicoDeIdentificacaoTributaria {
        const normalized = compactUnchecked(requireString(value, "MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse"));
        const error = validateCompact(normalized);
        if (error !== null) throw new IdentifierError(error);
        return new MocambiqueNumeroUnicoDeIdentificacaoTributaria(normalized);
    }

    /**
     * Like {@link MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse}, but returns `undefined` instead of throwing for an invalid
     * value.
     *
     * @param value - The identifier as typed or stored.
     * @throws TypeError when `value` is not a string.
     *
     * @example
     * ```ts
     * MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse("§23456785"); // undefined
     * ```
     */
    static tryParse(value: string): MocambiqueNumeroUnicoDeIdentificacaoTributaria | undefined {
        const normalized = compactUnchecked(requireString(value, "MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse"));
        return validateCompact(normalized) === null ? new MocambiqueNumeroUnicoDeIdentificacaoTributaria(normalized) : undefined;
    }

    /** The identifier in its {@link compact} form. */
    get value(): string {
        return this.#value;
    }

    /** True when both hold the same identifier (compared in {@link compact} form). */
    equals(other: unknown): boolean {
        return other instanceof MocambiqueNumeroUnicoDeIdentificacaoTributaria && this.#value === other.#value;
    }

    /** The {@link compact} form, without separators. */
    toString(): string {
        return this.#value;
    }

    /** The {@link compact} form, so `JSON.stringify` writes the identifier as a string. */
    toJSON(): string {
        return this.#value;
    }
}

// ---------------------------------------------------------------------------------------------
// The validator. It receives the compact form and applies the scheme's rules in order,
// returning the first rule broken, or null when every rule passes. It returns exactly what the
// Rust crate's validator returns for the same input.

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

/** Separators removed; see the exported `compact`. */
function compactUnchecked(value: string): string {
    return stripSeparators(value);
}

// ---------------------------------------------------------------------------------------------
// Private helpers. Each identifier package carries its own copy of the helpers it uses, so the
// packages share no code and have no runtime dependencies.

/** The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched. */
function stripSeparators(value: string): string {
    return value.replace(/[ .\-/]/g, "");
}

/** True when `s` is non-empty and every character is an ASCII digit. */
function isDigits(s: string): boolean {
    return /^[0-9]+$/.test(s);
}

/**
 * Every character a digit (else `"Characters"`), and one of the allowed lengths (else
 * `"Length"`); `null` when both hold.
 */
function checkDigits(s: string, lengths: readonly number[]): ErrorKind | null {
    if (!isDigits(s)) return "Characters";
    if (!lengths.includes(s.length)) return "Length";
    return null;
}

/** The value of each character of an all-digit string. */
function digitsOf(s: string): number[] {
    return Array.from(s, (c) => c.charCodeAt(0) - 48);
}

/** The sum of each digit times its weight, over as many digits as both lists have. */
function weightedSum(digits: readonly number[], weights: readonly number[]): number {
    let sum = 0;
    const n = Math.min(digits.length, weights.length);
    for (let i = 0; i < n; i++) sum += (digits[i] as number) * (weights[i] as number);
    return sum;
}
