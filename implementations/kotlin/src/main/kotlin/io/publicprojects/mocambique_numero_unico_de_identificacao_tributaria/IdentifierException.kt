package io.publicprojects.mocambique_numero_unico_de_identificacao_tributaria

/**
 * Thrown by [MocambiqueNumeroUnicoDeIdentificacaoTributaria.parse] for a value that [MocambiqueNumeroUnicoDeIdentificacaoTributaria.validate] rejects. Its [kind] names the rule
 * broken and its message is that rule's [ErrorKind.description]; neither contains any part of the
 * input, so it is safe to log.
 *
 * @property kind The rule the value broke.
 */
class IdentifierException(val kind: ErrorKind) : IllegalArgumentException(kind.description)
