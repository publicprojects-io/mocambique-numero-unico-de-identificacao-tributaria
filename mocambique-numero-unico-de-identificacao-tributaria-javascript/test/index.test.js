import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { compact, ERROR_MESSAGES, IdentifierError, isValid, MocambiqueNumeroUnicoDeIdentificacaoTributaria, validate } from "../src/index.js";

/** @typedef {import("../src/index.js").ValidationResult} ValidationResult */

/**
 * Every worked example in spec/index.md, with its documented result.
 *
 * @type {ReadonlyArray<readonly [string, ValidationResult]>}
 */
const WORKED = [
    ["123456785", { valid: true }],
    ["12345678", { valid: false, error: "Length" }],
    ["123456784", { valid: false, error: "Checksum" }],
    ["401626638", { valid: true }],
    ["100000131", { valid: true }],
    ["100000130", { valid: false, error: "Checksum" }],
    ["§23456785", { valid: false, error: "Characters" }],
];

describe("@publicprojects/mocambique-numero-unico-de-identificacao-tributaria-with-javascript", () => {
    test("the documented example is valid, and every constructor agrees with validate", () => {
        assert.deepEqual(validate("123456785"), { valid: true });
        assert.equal(isValid("123456785"), true);
        const id = MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("123456785");
        assert.equal(id.value, compact("123456785"));
        assert.equal(id.value, "123456785");
        assert.equal(String(id), id.value);
        assert.equal(JSON.parse(JSON.stringify(id)), id.value);
        assert.equal(MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse("123456785")?.equals(id), true);
        assert.equal(MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse(compact("123456785")).equals(id), true);
        assert.equal(id.equals(null), false);
        assert.equal(id.equals(undefined), false);
        assert.equal(id.equals(id.value), false);
        assert.equal(id.equals({}), false);
    });

    for (const [value, expected] of WORKED) {
        test(`worked example ${JSON.stringify(value)}`, () => {
            assert.deepEqual(validate(value), expected);
            assert.equal(isValid(value), expected.valid);
            if (expected.valid) {
                assert.equal(MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse(value).value, compact(value));
            } else {
                assert.throws(() => MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse(value), { name: "IdentifierError", kind: expected.error });
                assert.equal(MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse(value), undefined);
            }
        });
    }

    test("compact is idempotent, and validating a value or its compact form agrees", () => {
        for (const [value] of WORKED) {
            const once = compact(value);
            assert.equal(compact(once), once);
            assert.deepEqual(validate(once), validate(value));
        }
    });

    test("validation is total: no string throws", () => {
        const example = [..."123456785"];
        for (let i = 0; i < example.length; i++) {
            for (const replacement of ["é", "€", "𝟘", "\u0000", "a", "Z", "-", " "]) {
                const chars = [...example];
                chars[i] = replacement;
                assert.doesNotThrow(() => validate(chars.join("")));
                assert.doesNotThrow(() => compact(chars.join("")));
            }
        }
        for (let i = 0; i + 1 < example.length; i++) {
            for (const replacement of ["é", "ß", "Ñ", "𝟘"]) {
                const chars = [...example];
                chars.splice(i, 2, replacement);
                assert.doesNotThrow(() => validate(chars.join("")));
            }
        }
        for (let n = 0; n < 40; n++) {
            for (const c of ["0", "9", "A", "é", "€", "§"]) {
                assert.doesNotThrow(() => validate(c.repeat(n)));
            }
        }
        // A lone surrogate is a JavaScript string too.
        assert.doesNotThrow(() => validate("\ud800" + "123456785"));
    });

    test("errors name the rule and never echo the input", () => {
        assert.deepEqual(validate("§23456785"), { valid: false, error: "Characters" });
        assert.throws(() => MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("§23456785"), IdentifierError);
        try {
            MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse("§23456785");
            assert.fail("expected an IdentifierError");
        } catch (error) {
            assert.ok(error instanceof IdentifierError);
            assert.equal(error.kind, "Characters");
            assert.equal(error.message, ERROR_MESSAGES.Characters);
            assert.equal(error.message.includes("§"), false);
        }
        assert.equal(MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse("§23456785"), undefined);
        assert.equal(ERROR_MESSAGES.Checksum, "the check digit or check letter does not match");
        assert.equal(Object.isFrozen(ERROR_MESSAGES), true);
    });

    test("a value that is not a string is a programming error", () => {
        // @ts-expect-error: a number is not a string.
        assert.throws(() => validate(42), { name: "TypeError", message: /^validate:/ });
        // @ts-expect-error: a number is not a string.
        assert.throws(() => isValid(42), { name: "TypeError", message: /^isValid:/ });
        // @ts-expect-error: null is not a string.
        assert.throws(() => compact(null), { name: "TypeError", message: /^compact:/ });
        // @ts-expect-error: undefined is not a string.
        assert.throws(() => MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse(undefined), { name: "TypeError", message: /^MocambiqueNumeroUnicoDeIdentificacaoTributaria\.parse:/ });
        // @ts-expect-error: undefined is not a string.
        assert.throws(() => MocambiqueNumeroUnicoDeIdentificacaoTributaria.tryParse(undefined), { name: "TypeError", message: /^MocambiqueNumeroUnicoDeIdentificacaoTributaria\.tryParse:/ });
    });

    test("the constructor is private", () => {
        // @ts-expect-error: the constructor is private.
        assert.throws(() => new MocambiqueNumeroUnicoDeIdentificacaoTributaria(Symbol("MocambiqueNumeroUnicoDeIdentificacaoTributaria"), "123456785"), TypeError);
    });
});

describe("@publicprojects/mocambique-numero-unico-de-identificacao-tributaria-with-javascript: scheme-specific cases", () => {
    test("covers worked cases", () => {
        assert.deepEqual(validate("12345678"), { valid: false, error: "Length" });
        assert.deepEqual(validate("123456784"), { valid: false, error: "Checksum" });
        assert.deepEqual(validate("401626638"), { valid: true });
        assert.deepEqual(validate("100000131"), { valid: true });
        assert.deepEqual(validate("100000130"), { valid: false, error: "Checksum" });
    });
});
