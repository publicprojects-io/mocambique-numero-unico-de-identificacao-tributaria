cmake_minimum_required(VERSION 3.16)

project(mocambique_numero_unico_de_identificacao_tributaria
  VERSION 0.1.0
  DESCRIPTION "Validate the Single Tax Identification Number (NUIT) of Mozambique"
  HOMEPAGE_URL "https://github.com/publicprojects-io/mocambique-numero-unico-de-identificacao-tributaria/tree/main/implementations/cpp"
  LANGUAGES CXX)

include(GNUInstallDirs)

# The header-only library: link publicprojects::mocambique_numero_unico_de_identificacao_tributaria to get the include path and C++17.
add_library(mocambique_numero_unico_de_identificacao_tributaria INTERFACE)
add_library(publicprojects::mocambique_numero_unico_de_identificacao_tributaria ALIAS mocambique_numero_unico_de_identificacao_tributaria)
target_include_directories(mocambique_numero_unico_de_identificacao_tributaria INTERFACE
  $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
  $<INSTALL_INTERFACE:${CMAKE_INSTALL_INCLUDEDIR}>)
target_compile_features(mocambique_numero_unico_de_identificacao_tributaria INTERFACE cxx_std_17)

# cmake --install puts the header and a package configuration in place, so that
# find_package(mocambique_numero_unico_de_identificacao_tributaria CONFIG REQUIRED) provides publicprojects::mocambique_numero_unico_de_identificacao_tributaria.
install(TARGETS mocambique_numero_unico_de_identificacao_tributaria EXPORT mocambique_numero_unico_de_identificacao_tributaria-targets)
install(DIRECTORY include/ DESTINATION ${CMAKE_INSTALL_INCLUDEDIR})
install(EXPORT mocambique_numero_unico_de_identificacao_tributaria-targets
  FILE mocambique_numero_unico_de_identificacao_tributariaConfig.cmake
  NAMESPACE publicprojects::
  DESTINATION ${CMAKE_INSTALL_LIBDIR}/cmake/mocambique_numero_unico_de_identificacao_tributaria)

# The tests build only when this is the top-level project, not when it is fetched by another.
if(CMAKE_SOURCE_DIR STREQUAL CMAKE_CURRENT_SOURCE_DIR)
  option(BUILD_TESTING "Build the tests" ON)
  if(BUILD_TESTING)
    enable_testing()
    add_executable(test_mocambique_numero_unico_de_identificacao_tributaria tests/test_mocambique_numero_unico_de_identificacao_tributaria.cpp tests/second_unit.cpp)
    target_link_libraries(test_mocambique_numero_unico_de_identificacao_tributaria PRIVATE publicprojects::mocambique_numero_unico_de_identificacao_tributaria)
    set_target_properties(test_mocambique_numero_unico_de_identificacao_tributaria PROPERTIES CXX_EXTENSIONS OFF)
    if(MSVC)
      target_compile_options(test_mocambique_numero_unico_de_identificacao_tributaria PRIVATE /W4 /WX /utf-8)
    else()
      target_compile_options(test_mocambique_numero_unico_de_identificacao_tributaria PRIVATE -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion -Wshadow)
    endif()
    add_test(NAME test_mocambique_numero_unico_de_identificacao_tributaria COMMAND test_mocambique_numero_unico_de_identificacao_tributaria)
  endif()
endif()
