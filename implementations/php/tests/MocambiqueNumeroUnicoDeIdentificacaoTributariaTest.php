<?php

declare(strict_types=1);

namespace PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\ErrorKind;
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\IdentifierException;
use PublicProjects\MocambiqueNumeroUnicoDeIdentificacaoTributaria\MocambiqueNumeroUnicoDeIdentificacaoTributaria;

final class MocambiqueNumeroUnicoDeIdentificacaoTributariaTest extends TestCase
{
    /**
     * Every worked example in spec/index.md, with its documented result (null when valid).
     *
     * @return list<array{string, ?ErrorKind}>
     */
    public static function worked(): array
    {
        return [
            ['123456785', null],
            ['12345678', ErrorKind::Length],
            ['123456784', ErrorKind::Checksum],
            ['401626638', null],
            ['100000131', null],
            ['100000130', ErrorKind::Checksum],
            ['§23456785', ErrorKind::Characters],
        ];
    }

    /**
     * Asserts the result of validate for one value; a null expected kind means valid.
     */
    private function expect(string $value, ?ErrorKind $expected): void
    {
        self::assertSame($expected, MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate($value), $value);
    }

    public function testExampleIsValidAndEveryConstructorAgrees(): void
    {
        $this->expect('123456785', null);
        self::assertTrue(MocambiqueNumeroUnicoDeIdentificacaoTributaria::isValid('123456785'));
        $id = MocambiqueNumeroUnicoDeIdentificacaoTributaria::parse('123456785');
        self::assertSame(MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact('123456785'), $id->value());
        self::assertSame('123456785', $id->value());
        self::assertSame($id->value(), (string) $id);
        $again = MocambiqueNumeroUnicoDeIdentificacaoTributaria::tryParse('123456785');
        self::assertNotNull($again);
        self::assertTrue($id->equals($again));
        self::assertTrue($id->equals(MocambiqueNumeroUnicoDeIdentificacaoTributaria::parse(MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact('123456785'))));
        self::assertFalse($id->equals($id->value()));
        self::assertSame('"123456785"', json_encode($id, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    #[DataProvider('worked')]
    public function testWorkedExamples(string $value, ?ErrorKind $expected): void
    {
        $this->expect($value, $expected);
        self::assertSame($expected === null, MocambiqueNumeroUnicoDeIdentificacaoTributaria::isValid($value));
        if ($expected === null) {
            self::assertSame(MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact($value), MocambiqueNumeroUnicoDeIdentificacaoTributaria::parse($value)->value());
        } else {
            try {
                MocambiqueNumeroUnicoDeIdentificacaoTributaria::parse($value);
                self::fail('parse accepted an invalid value');
            } catch (IdentifierException $e) {
                self::assertSame($expected, $e->kind());
            }
            self::assertNull(MocambiqueNumeroUnicoDeIdentificacaoTributaria::tryParse($value));
        }
    }

    #[DataProvider('worked')]
    public function testCompactIsIdempotent(string $value, ?ErrorKind $expected): void
    {
        $once = MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact($value);
        self::assertSame($once, MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact($once));
        $this->expect($once, $expected);
    }

    public function testValidationIsTotal(): void
    {
        $chars = preg_split('//u', '123456785', -1, PREG_SPLIT_NO_EMPTY);
        self::assertIsArray($chars);
        $n = count($chars);
        $values = [];
        for ($i = 0; $i < $n; $i++) {
            foreach (['é', '€', '𝟘', "\0", 'a', 'Z', '-', ' '] as $replacement) {
                $copy = $chars;
                $copy[$i] = $replacement;
                $values[] = implode('', $copy);
            }
        }
        for ($i = 0; $i + 1 < $n; $i++) {
            foreach (['é', 'ß', 'Ñ', '𝟘'] as $replacement) {
                $values[] = implode('', array_slice($chars, 0, $i)) . $replacement . implode('', array_slice($chars, $i + 2));
            }
        }
        for ($k = 0; $k < 40; $k++) {
            foreach (['0', '9', 'A', 'é', '€', '§'] as $c) {
                $values[] = str_repeat($c, $k);
            }
        }
        // Invalid UTF-8 is a PHP string too.
        $values[] = "\xff\xfe";
        foreach ($values as $value) {
            $result = MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate($value);
            self::assertSame($result === null, MocambiqueNumeroUnicoDeIdentificacaoTributaria::isValid($value));
            $once = MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact($value);
            self::assertSame($once, MocambiqueNumeroUnicoDeIdentificacaoTributaria::compact($once));
            self::assertSame($result, MocambiqueNumeroUnicoDeIdentificacaoTributaria::validate($once));
        }
    }

    public function testErrorsNameTheRuleAndNeverEchoTheInput(): void
    {
        $this->expect('§23456785', ErrorKind::Characters);
        try {
            MocambiqueNumeroUnicoDeIdentificacaoTributaria::parse('§23456785');
            self::fail('parse accepted an invalid value');
        } catch (IdentifierException $e) {
            self::assertSame(ErrorKind::Characters, $e->kind());
            self::assertSame(ErrorKind::Characters->description(), $e->getMessage());
            self::assertStringNotContainsString('§', $e->getMessage());
        }
        self::assertSame('the check digit or check letter does not match', ErrorKind::Checksum->description());
        self::assertSame(
            [ErrorKind::Characters, ErrorKind::Length, ErrorKind::Checksum, ErrorKind::Date, ErrorKind::Structure],
            ErrorKind::cases(),
        );
        foreach (ErrorKind::cases() as $kind) {
            self::assertSame($kind->name, $kind->value);
        }
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    public function testCoversWorkedCases(): void
    {
        $this->expect('12345678', ErrorKind::Length);
        $this->expect('123456784', ErrorKind::Checksum);
        $this->expect('401626638', null);
        $this->expect('100000131', null);
        $this->expect('100000130', ErrorKind::Checksum);
    }
}
