# An alternative to the Makefile:
#   cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
cmake_minimum_required(VERSION 3.16)
project(mocambique_numero_unico_de_identificacao_tributaria LANGUAGES C)

set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)
set(CMAKE_C_EXTENSIONS OFF)

add_library(mocambique_numero_unico_de_identificacao_tributaria STATIC src/mocambique_numero_unico_de_identificacao_tributaria.c)
target_include_directories(mocambique_numero_unico_de_identificacao_tributaria PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)
if(NOT MSVC)
  target_compile_options(mocambique_numero_unico_de_identificacao_tributaria PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion)
endif()

include(CTest)
if(BUILD_TESTING)
  add_executable(test_mocambique_numero_unico_de_identificacao_tributaria tests/test_mocambique_numero_unico_de_identificacao_tributaria.c)
  target_link_libraries(test_mocambique_numero_unico_de_identificacao_tributaria PRIVATE mocambique_numero_unico_de_identificacao_tributaria)
  if(NOT MSVC)
    target_compile_options(test_mocambique_numero_unico_de_identificacao_tributaria PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion)
  endif()
  add_test(NAME test_mocambique_numero_unico_de_identificacao_tributaria COMMAND test_mocambique_numero_unico_de_identificacao_tributaria)
endif()
