// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
using System.Linq;
using Xunit;

namespace PublicProjects.Tests;

public class MocambiqueNumeroUnicoDeIdentificacaoTributariaReadmeTests
{
    /// <summary>README: 1. Validate what the user typed</summary>
    [Fact]
    public void Tutorial1()
    {
        var typed = "123456785";
        if (MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate(typed) is null)
        {
            // Accept the value.
        }
        Assert.True(MocambiqueNumeroUnicoDeIdentificacaoTributaria.IsValid(typed));
    }

    /// <summary>README: 2. Tell the user what is wrong</summary>
    [Fact]
    public void Tutorial2()
    {
        static string Message(MocambiqueNumeroUnicoDeIdentificacaoTributariaError error) => error switch
        {
                MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters => "This number contains characters that are not allowed.",
                MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Length => "This number has the wrong number of characters.",
                MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Checksum => "This number looks mistyped: its check digit does not match.",
                MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Date => "The date of birth in this number is not a real date.",
                MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Structure => "This number does not follow the issuing rules.",
            _ => "This number is not valid.",
        };

        var error = MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate("\u00a723456785");
        Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
    }

    /// <summary>README: 3. Keep the validated value</summary>
    [Fact]
    public void Tutorial3()
    {
        static string Record(MocambiqueNumeroUnicoDeIdentificacaoTributaria id) => $"stored {id.Value.Length} characters";

        var id = MocambiqueNumeroUnicoDeIdentificacaoTributaria.Parse("123456785");
        Assert.Equal("123456785", id.Value);
        Assert.Equal("stored 9 characters", Record(id));
    }

    /// <summary>README: 4. Normalize before storing</summary>
    [Fact]
    public void Tutorial4()
    {
        Assert.Equal("123456785", MocambiqueNumeroUnicoDeIdentificacaoTributaria.Compact("123456785"));
    }

    /// <summary>README: 5. Check many values at once</summary>
    [Fact]
    public void Tutorial5()
    {
        string[] inputs = ["123456785", "\u00a723456785", ""];
        var accepted = inputs.Where(MocambiqueNumeroUnicoDeIdentificacaoTributaria.IsValid).ToArray();
        Assert.Equal(new[] { "123456785" }, accepted);

        var problems = inputs.Select(MocambiqueNumeroUnicoDeIdentificacaoTributaria.Validate).Where(error => error is not null).ToArray();
        Assert.Equal(2, problems.Length);
    }

    /// <summary>README: 6. Catch an invalid value</summary>
    [Fact]
    public void Tutorial6()
    {
        var thrown = Assert.Throws<MocambiqueNumeroUnicoDeIdentificacaoTributariaException>(() => MocambiqueNumeroUnicoDeIdentificacaoTributaria.Parse("\u00a723456785"));
        Assert.Equal(MocambiqueNumeroUnicoDeIdentificacaoTributariaError.Characters, thrown.Error);
        Assert.False(MocambiqueNumeroUnicoDeIdentificacaoTributaria.TryParse("\u00a723456785", out _));
    }
}
