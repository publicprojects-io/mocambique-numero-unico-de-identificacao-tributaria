// A second translation unit that includes the header. The test program links it with
// test_mocambique_numero_unico_de_identificacao_tributaria.cpp, which proves that every function in the header is inline: a function that
// is not would be defined twice and fail to link.

#include <publicprojects/mocambique_numero_unico_de_identificacao_tributaria.hpp>

#include <string_view>

bool second_unit_is_valid(std::string_view value);

bool second_unit_is_valid(std::string_view value) {
    return publicprojects::mocambique_numero_unico_de_identificacao_tributaria::is_valid(value);
}
