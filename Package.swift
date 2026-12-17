// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "mocambique-numero-unico-de-identificacao-tributaria-with-swift",
    platforms: [.macOS(.v10_15), .iOS(.v13), .tvOS(.v13), .watchOS(.v6)],
    products: [
        .library(name: "PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria", targets: ["PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria"]),
    ],
    targets: [
        .target(name: "PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria", path: "implementations/swift/Sources/PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria"),
        .testTarget(name: "PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributariaTests", dependencies: ["PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributaria"], path: "implementations/swift/Tests/PublicProjectsMocambiqueNumeroUnicoDeIdentificacaoTributariaTests"),
    ]
)
