var {indexPerfilLogado, nomesCadastrados, hashesCadastrados, saltCadastrados, tiposPerfisCadastrados} = await import("./storage.js");
var {obterHashSaltSenha, verificarValidadeSenhaComHash} = await import("./auth.js");


function verificarValidadeNome(elementInput, mensagemErro, booleanValidade) {

    if (elementInput.value.length >= 3) {
        mensagemErro.classList.remove("revelado");
        return booleanValidade = true;
    } else {
        mensagemErro.classList.add("revelado");
        return booleanValidade = false;
    }
}

function verificarValidadeCPF(elementInput, mensagemErroDigitos, mensagemErroUsado, booleanValidade, emPerfil) {

    if (elementInput.value.length >= 14) {
        mensagemErroDigitos.classList.remove("revelado");

        if (emPerfil) {
            if (cpfCadastrados.includes(elementInput.value) && (elementInput.value != cpfCadastrados[indexPerfilLogado])) {
                mensagemErroUsado.classList.add("revelado");
            } else {
                mensagemErroUsado.classList.remove("revelado");
                return booleanValidade = true;
            }
        } else {
            if (cpfCadastrados.includes(elementInput.value)) {
                mensagemErroUsado.classList.add("revelado");
            } else {
                mensagemErroUsado.classList.remove("revelado");
                return booleanValidade = true;
            }
        }

    } else {
        mensagemErroDigitos.classList.add("revelado");
        return booleanValidade = false;
    }
}

function verificarValidadeEmail(elementInput, mensagemErroFormato, mensagemErroUsado, booleanValidade, emPerfil) {

    if (elementInput.validity.valid) {
        mensagemErroFormato.classList.remove("revelado");

        if (emPerfil) {
            if (emailCadastrados.includes(elementInput.value) && (elementInput.value != emailCadastrados[indexPerfilLogado])) {
                mensagemErroUsado.classList.add("revelado");
            } else {
                mensagemErroUsado.classList.remove("revelado");
                return booleanValidade = true;
            }
            return booleanValidade = true;
        } else {
            if (emailCadastrados.includes(elementInput.value)) {
                mensagemErroUsado.classList.add("revelado");
            } else {
                mensagemErroUsado.classList.remove("revelado");
                return booleanValidade = true;
            }
            return booleanValidade = true;
        }

    } else {
        mensagemErroFormato.classList.add("revelado");
        return booleanValidade = false;
    }
}

function verificarValidadeTelefone(elementInput, mensagemErro, booleanValidade) {

    if (elementInput.value.length >= 18) {
        mensagemErro.classList.remove("revelado");
        return booleanValidade = true;
    } else {
        mensagemErro.classList.add("revelado");
        return booleanValidade = false;
    }
}

function verificarValidadeSenha(elementInput, mensagemErro, booleanValidade) {

    if (elementInput.value.length >= 8 && /[a-z]/i.test(elementInput.value) && /[0-9]/.test(elementInput.value)) {
        mensagemErro.classList.remove("revelado");
        return booleanValidade = true;
    } else {
        mensagemErro.classList.add("revelado");
        return booleanValidade = false;
    }
}

function verificarValidadeConfirmacaoSenha(elementInputSenha, elementInputConfirmacaoSenha, mensagemErro, booleanValidade) {

    if (elementInputSenha.value === elementInputConfirmacaoSenha.value) {
        mensagemErro.classList.remove("revelado");
        return booleanValidade = true;
    } else {
        mensagemErro.classList.add("revelado");
        return booleanValidade = false;
    }
}

function verificarCadastroSenhas(elementInputSenha, elementInputConfirmacaoSenha, mensagemErroSenha, mensagemErroConfirmacaoSenha, booleanValidadeSenha, booleanValidadeConfirmacaoSenha) {

    booleanValidadeSenha = verificarValidadeSenha(elementInputSenha, mensagemErroSenha, booleanValidadeSenha);
    booleanValidadeConfirmacaoSenha = verificarValidadeConfirmacaoSenha(elementInputConfirmacaoSenha, elementInputSenha, mensagemErroConfirmacaoSenha, booleanValidadeConfirmacaoSenha);
}

function atualizarIndForcaSenha(elementInput, elementForcaSenhaBarra) {

    let numForcaSenha = 0;
    let value = elementInput.value;

    if (value.length < 8 && !(/[a-z]/i.test(value) && /[0-9]/.test(value))) {
        numForcaSenha = 0;
    }

    if (value.length >= 8 && /[a-z]/i.test(value) && /[0-9]/.test(value)) {

        if (new RegExp(`(.)\\1{${3}}`).test(value)) {
            numForcaSenha = 1;
        } else {
            numForcaSenha = 2

            if (value.length >= 16) {
                numForcaSenha = 3;

                if (/[!@#$%¨&*()?_+{}'";:|.,]/.test(value)) {
                    numForcaSenha = 4;
                }
            } else if (/[!@#$%¨&*()?_+{}'";:|.,]/.test(value)) {
                numForcaSenha = 3;
            }
        }
    }
    
    switch (numForcaSenha) {
        case 0:
            elementForcaSenhaBarra.style.backgroundColor = "#06182a";
            elementForcaSenhaBarra.textContent = "Senha inválida";
            break;
        case 1:
            elementForcaSenhaBarra.style.backgroundColor = "darkred";
            elementForcaSenhaBarra.textContent = "Frágil";
            break;
        case 2:
            elementForcaSenhaBarra.style.backgroundColor = "red";
            elementForcaSenhaBarra.textContent = "Melhorável"
            break;
        case 3:
            elementForcaSenhaBarra.style.backgroundColor = "orange";
            elementForcaSenhaBarra.textContent = "Moderada"
            break;
        case 4:
            elementForcaSenhaBarra.style.backgroundColor = "green";
            elementForcaSenhaBarra.textContent = "Forte"
            break;
    }
}

// ==================
//      Header
// ==================

const parametros = new URLSearchParams(window.location.search);

// Carregamento de Nome de Usuário e Botões Cadastro, Login, Perfil

const headerUserUsuarioNome = document.getElementById("header-user-usuario-nome");
const headerUserBotaoCadastro = document.getElementById("header-user-botao-cadastro");
const headerUserBotaoLogin = document.getElementById("header-user-botao-login");
const headerUserBotaoPerfil = document.getElementById("header-user-botao-perfil");

if (indexPerfilLogado == undefined || indexPerfilLogado == "undefined") { 
    headerUserUsuarioNome.hidden = true;
    headerUserBotaoCadastro.hidden = false;
    headerUserBotaoLogin.hidden = false;
    headerUserBotaoPerfil.hidden = true;
} else {
    headerUserUsuarioNome.textContent = `Olá, ${nomesCadastrados[indexPerfilLogado]}`;
    headerUserBotaoCadastro.hidden = true;
    headerUserBotaoLogin.hidden = true;
    headerUserBotaoPerfil.hidden = false;
}

// Mudanças Admin

const headerUserBotaoRelatorios = document.getElementById("header-user-botao-relatorios");

if (tiposPerfisCadastrados[indexPerfilLogado] == "admin") {
    headerUserBotaoRelatorios.style.display = "revert"
    headerUserUsuarioNome.classList.add("header-user-p-admin");
}

// Abrindo o Menu

const headerUserMenu = document.getElementById("header-user-menu");

const botaoHeaderUserAbrirMenu = document.getElementById("botao-header-user-abrir-menu");
const botaoHeaderUserMenuFinalizarSessao = document.getElementById("botao-header-user-menu-finalizar-sessao");
const botaoHeaderUserMenuFechar = document.getElementById("botao-header-user-menu-fechar");


function abrirMenu() {
    headerUserMenu.showModal();

    if (indexPerfilLogado == undefined || indexPerfilLogado == "undefined") {
        botaoHeaderUserMenuFinalizarSessao.style.display = "none";
    } 
}

function fecharMenu() {
    headerUserMenu.close();
}

botaoHeaderUserAbrirMenu.addEventListener("click", abrirMenu);
botaoHeaderUserMenuFechar.addEventListener("click", fecharMenu);

// Texto Expiração de Sessão

if (indexPerfilLogado != "undefined" && indexPerfilLogado != null && indexPerfilLogado != "") {

    const headerUserExpiracaoSessao = document.getElementById("header-user-expiracao-sessao");
    headerUserExpiracaoSessao.textContent = "Expiração de Sessão: ";
    const expiracaoSessaoTempo = document.createElement("b");
    expiracaoSessaoTempo.id = "expiracao-sessao-tempo";
    headerUserExpiracaoSessao.append(expiracaoSessaoTempo);

}

// Aviso de Sessão Expirada

if (document.querySelector("#header-user-sessao-expirada")) {

    const headerUserSessaoExpirada = document.getElementById("header-user-sessao-expirada");
    const botaoHeaderUserSessaoFechar = document.getElementById("botao-header-user-sessao-fechar");

    if (parametros.has("sessaoExpirada")) {
        if (parametros.get("sessaoExpirada")) {
            headerUserSessaoExpirada.showModal();
        }
    }

    function fecharAvisoSessaoExpirada() {
        headerUserSessaoExpirada.close();
    }

    botaoHeaderUserSessaoFechar.addEventListener("click", fecharAvisoSessaoExpirada);
}

// Aviso de Necessidade de Entrar para acessar perfil.html

if (document.querySelector("#header-user-necessario-entrar-perfil")) {

    const headerUserNecessarioEntrarPerfil = document.getElementById("header-user-necessario-entrar-perfil");
    const botaoHeaderUserNecessarioEntrarPerfilFechar = document.getElementById("botao-header-user-necessario-entrar-perfil-fechar");

    if (parametros.has("necessarioEntrarPerfil")) {
        if (parametros.get("necessarioEntrarPerfil")) {
            headerUserNecessarioEntrarPerfil.showModal();
        }
    }

    botaoHeaderUserNecessarioEntrarPerfilFechar.addEventListener("click", () => headerUserNecessarioEntrarPerfil.close())
}

// Aviso de Necessidade de Entrar para Finalizar Compra

if (document.querySelector("#header-user-necessario-entrar-carrinho")) {

    const headerUserNecessarioEntrarCarrinho = document.getElementById("header-user-necessario-entrar-carrinho");
    const botaoHeaderUserNecessarioEntrarCarrinhoFechar = document.getElementById("botao-header-user-necessario-entrar-carrinho-fechar");

    if (parametros.has("necessarioEntrarCarrinho")) {
        if (parametros.get("necessarioEntrarCarrinho")) {
            headerUserNecessarioEntrarCarrinho.showModal();
        }
    }

    botaoHeaderUserNecessarioEntrarCarrinhoFechar.addEventListener("click", () => headerUserNecessarioEntrarCarrinho.close())
}

// Aviso de Restrito a Administradores

if (document.querySelector("#header-user-necessario-admin")) {

    const headerUserNecessarioAdmin = document.getElementById("header-user-necessario-admin");
    const botaoHeaderUserNecessarioAdminFechar = document.getElementById("botao-header-user-necessario-admin-fechar");

    if (parametros.has("necessarioAdmin")) {
        if (parametros.get("necessarioAdmin")) {
            headerUserNecessarioAdmin.showModal();
        }
    }

    botaoHeaderUserNecessarioAdminFechar.addEventListener("click", () => headerUserNecessarioAdmin.close())
}


// ==================
//      Cadastro
// ==================

// Mensagens de Erro

var {IDsCadastrados, nomesCadastrados, cpfCadastrados, emailCadastrados, telefonesCadastrados, senhasCadastradas} = await import("./storage.js");

if (document.querySelector("#cadastro-header")) {


    const inputCadastroNome = document.getElementById("input-cadastro-nome");
    const inputCadastroCPF = document.getElementById("input-cadastro-cpf");
    const inputCadastroEmail = document.getElementById("input-cadastro-email");
    const inputCadastroTelefone = document.getElementById("input-cadastro-telefone");
    const inputCadastroSenha = document.getElementById("input-cadastro-senha");
    const inputCadastroConfirmacaoSenha = document.getElementById("input-cadastro-confirmacao-senha");

    const mensagemErroCadastroNomeFormato = document.getElementById("mensagem-erro-cadastro-nome-formato");

    const mensagemErroCadastroCPFDigitos = document.getElementById("mensagem-erro-cadastro-cpf-digitos");
    const mensagemErroCadastroCPFUsado = document.getElementById("mensagem-erro-cadastro-cpf-usado");

    const mensagemErroCadastroEmailFormato = document.getElementById("mensagem-erro-cadastro-email-formato");
    const mensagemErroCadastroEmailUsado = document.getElementById("mensagem-erro-cadastro-email-usado");

    const mensagemErroCadastroTelefoneFormato = document.getElementById("mensagem-erro-cadastro-telefone-formato");

    const mensagemErroCadastroSenhaFormato = document.getElementById("mensagem-erro-cadastro-senha-formato");
    const mensagemErroCadastroConfirmacaoSenha = document.getElementById("mensagem-erro-cadastro-confirmacao-senha");

    var cadastroNomeValido = false;
    var cadastroCPFValido = false;
    var cadastroEmailValido = false;
    var cadastroTelefoneValido = false;
    var cadastroSenhaValida = false;
    var cadastroConfirmacaoSenhaValida = false;
    
    inputCadastroNome.addEventListener("input", () => cadastroNomeValido = verificarValidadeNome(inputCadastroNome, mensagemErroCadastroNomeFormato, cadastroNomeValido));
    inputCadastroCPF.addEventListener("input", () => cadastroCPFValido = verificarValidadeCPF(inputCadastroCPF, mensagemErroCadastroCPFDigitos, mensagemErroCadastroCPFUsado, cadastroCPFValido, false));
    inputCadastroEmail.addEventListener("input", () => cadastroEmailValido = verificarValidadeEmail(inputCadastroEmail, mensagemErroCadastroEmailFormato, mensagemErroCadastroEmailUsado, cadastroEmailValido, false)); 
    inputCadastroTelefone.addEventListener("input", () => cadastroTelefoneValido = verificarValidadeTelefone(inputCadastroTelefone, mensagemErroCadastroTelefoneFormato, cadastroTelefoneValido));    

    inputCadastroSenha.addEventListener("input", () => cadastroSenhaValida = verificarValidadeSenha(inputCadastroSenha, mensagemErroCadastroSenhaFormato, cadastroSenhaValida, false));
    inputCadastroConfirmacaoSenha.addEventListener("input", () => cadastroConfirmacaoSenhaValida = verificarValidadeConfirmacaoSenha(inputCadastroSenha, inputCadastroConfirmacaoSenha, mensagemErroCadastroConfirmacaoSenha, cadastroConfirmacaoSenhaValida));
    inputCadastroSenha.addEventListener("input", () => verificarCadastroSenhas(inputCadastroSenha, inputCadastroConfirmacaoSenha, mensagemErroCadastroSenhaFormato, mensagemErroCadastroConfirmacaoSenha, cadastroSenhaValida, cadastroConfirmacaoSenhaValida));
    inputCadastroConfirmacaoSenha.addEventListener("input", () => verificarCadastroSenhas(inputCadastroSenha, inputCadastroConfirmacaoSenha, mensagemErroCadastroSenhaFormato, mensagemErroCadastroConfirmacaoSenha, cadastroSenhaValida, cadastroConfirmacaoSenhaValida));

    // Indicador de Força da Senha

    const forcaSenhaBarra = document.getElementById("forca-senha-barra");
    inputCadastroSenha.addEventListener("input", () => atualizarIndForcaSenha(inputCadastroSenha, forcaSenhaBarra));
}

// Exportação de Métodos de Cadastro

export function obterCadastroNomeValido() {
    return cadastroNomeValido;
}

export function obterCadastroCpfValido() {
    return cadastroCPFValido;
}

export function obterCadastroEmailValido() {
    return cadastroEmailValido;
}

export function obterCadastroTelefoneValido() {
    return cadastroTelefoneValido;
}

export function obterCadastroSenhaValida() {
    return cadastroSenhaValida;
}

export function obterCadastroConfirmacaoSenhaValida() {
    return cadastroConfirmacaoSenhaValida;
}

// ==================
//      Perfil
// ==================

// Mostrar/Esconder Editar Dados

if (document.querySelector("#usuario-perfil")) {

    const perfilDadosAtuais = document.getElementById("perfil-dados-atuais");
    const perfilEditarDados = document.getElementById("perfil-editar-dados");

    const botaoPerfilEditarDados = document.getElementById("botao-perfil-editar-dados");
    const botaoPerfilEditarCancelar = document.getElementById("botao-perfil-editar-cancelar");

    function mostrarCaixaEditarDados() {
        perfilDadosAtuais.hidden = true;
        perfilEditarDados.hidden = false;
    }

    function esconderCaixaEditarDados() {
        perfilDadosAtuais.hidden = false;
        perfilEditarDados.hidden = true;
    }

    botaoPerfilEditarDados.addEventListener("click", mostrarCaixaEditarDados);
    botaoPerfilEditarCancelar.addEventListener("click", esconderCaixaEditarDados);

    const botaoPerfilEditarSenha = document.getElementById("botao-perfil-editar-senha");
    const botaoPerfilCancelarEdicaoSenha = document.getElementById("botao-perfil-cancelar-edicao-senha");

    const perfilEditarSenhaAtual = document.getElementById("perfil-editar-senha-atual");
    const perfilEditarSenhaInserir = document.getElementById("perfil-editar-senha-inserir");
    const perfilEditarSenhaNova = document.getElementById("perfil-editar-senha-nova");

    const perfilEditarNovaSenha = document.getElementById("perfil-editar-nova-senha");
    const perfilEditarInserirSenha = document.getElementById("perfil-editar-inserir-senha");

    function editarSenha() {
        perfilEditarSenhaAtual.style.display = "none";
        perfilEditarSenhaInserir.style.display = "revert";
        perfilEditarSenhaNova.style.display = "revert";

        botaoPerfilEditarSenha.style.display = "none";
        botaoPerfilCancelarEdicaoSenha.style.display = "revert";
    }

    function cancelarEdicaoSenha() {
        perfilEditarSenhaAtual.style.display = "revert";
        perfilEditarSenhaInserir.style.display = "none";
        perfilEditarSenhaNova.style.display = "none";

        botaoPerfilEditarSenha.style.display = "revert";
        botaoPerfilCancelarEdicaoSenha.style.display = "none";
    }

    botaoPerfilEditarSenha.addEventListener("click", editarSenha);
    botaoPerfilCancelarEdicaoSenha.addEventListener("click", cancelarEdicaoSenha);


// Mensagens de Erro de Edição de Dados

    const perfilEditarNome = document.getElementById("perfil-editar-nome");
    const perfilEditarCPF = document.getElementById("perfil-editar-cpf");
    const perfilEditarEmail = document.getElementById("perfil-editar-email");
    const perfilEditarTelefone = document.getElementById("perfil-editar-telefone");

    const mensagemErroEditarNomeFormato = document.getElementById("mensagem-erro-editar-nome-formato");

    const mensagemErroEditarCPFDigitos = document.getElementById("mensagem-erro-editar-cpf-digitos");
    const mensagemErroEditarCPFUsado = document.getElementById("mensagem-erro-editar-cpf-usado");

    const mensagemErroEditarEmailFormato = document.getElementById("mensagem-erro-editar-email-formato");
    const mensagemErroEditarEmailUsado = document.getElementById("mensagem-erro-editar-email-usado");

    const mensagemErroEditarTelefoneFormato = document.getElementById("mensagem-erro-editar-telefone-formato");

    const mensagemErroEditarSenhaFormato = document.getElementById("mensagem-erro-editar-senha-formato");
    const mensagemErroEditarInserirSenha = document.getElementById("mensagem-erro-editar-inserir-senha");

    var editarNomeValido = false;
    var editarCPFValido = false;
    var editarEmailValido = false;
    var editarTelefoneValido = false;
    var editarInserirSenhaValida = false;
    var editarNovaSenhaValida = false;

    async function verificarValidadeInserirSenha(elementInput, mensagemErro, booleanValidade) {

        let salt = saltCadastrados[indexPerfilLogado];
        let hash = hashesCadastrados[indexPerfilLogado];

        let senhaValida = await verificarValidadeSenhaComHash(elementInput.value, salt, hash);

        if (senhaValida) {
            return booleanValidade = true;
        } else {
            return booleanValidade = false;
        }            
    }

    perfilEditarNome.addEventListener("input", () => editarNomeValido = verificarValidadeNome(perfilEditarNome, mensagemErroEditarNomeFormato, editarNomeValido));
    perfilEditarCPF.addEventListener("input", () => editarCPFValido = verificarValidadeCPF(perfilEditarCPF, mensagemErroEditarCPFDigitos, mensagemErroEditarCPFUsado, editarCPFValido, true));
    perfilEditarEmail.addEventListener("input", () => editarEmailValido = verificarValidadeEmail(perfilEditarEmail, mensagemErroEditarEmailFormato, mensagemErroEditarEmailUsado, editarEmailValido, true)); 
    perfilEditarTelefone.addEventListener("input", () => editarTelefoneValido = verificarValidadeTelefone(perfilEditarTelefone, mensagemErroEditarTelefoneFormato, editarTelefoneValido));    
    perfilEditarInserirSenha.addEventListener("input", () => editarInserirSenhaValida = verificarValidadeInserirSenha(perfilEditarInserirSenha, mensagemErroEditarInserirSenha, editarNovaSenhaValida));
    perfilEditarNovaSenha.addEventListener("input", () => editarNovaSenhaValida = verificarValidadeSenha(perfilEditarNovaSenha, mensagemErroEditarSenhaFormato, editarNovaSenhaValida));

    // Indicador de Força de Senha

    const forcaSenhaBarra = document.getElementById("forca-senha-barra");

    perfilEditarNovaSenha.addEventListener("input", () => atualizarIndForcaSenha(perfilEditarNovaSenha, forcaSenhaBarra));

    // Mostrar/Esconder Configurações Avançadas

    const perfilConfiguracoesAvancadas = document.getElementById("perfil-configuracoes-avancadas");
    const botaoPerfilConfiguracoesAvancadas = document.getElementById("botao-perfil-configuracoes-avancadas");
    const botaoPerfilSairConfiguracoesAvancadas = document.getElementById("botao-perfil-sair-configuracoes-avancadas");

    function mostrarConfiguracoesAvancadas() {
        perfilDadosAtuais.hidden = true;
        perfilConfiguracoesAvancadas.hidden = false;
    }

    function esconderConfiguracoesAvancadas() {
        perfilDadosAtuais.hidden = false;
        perfilConfiguracoesAvancadas.hidden = true;
    }

    botaoPerfilConfiguracoesAvancadas.addEventListener("click", mostrarConfiguracoesAvancadas);
    botaoPerfilSairConfiguracoesAvancadas.addEventListener("click", esconderConfiguracoesAvancadas);

    // Mensagem de Erro de Senhas de Exclusão de Conta
    
    const perfilExcluirContaSenha = document.getElementById("perfil-excluir-conta-senha");
    const perfilExcluirContaConfirmacaoSenha = document.getElementById("perfil-excluir-conta-confirmacao-senha");

    const mensagemErroExcluirContaSenha = document.getElementById("mensagem-erro-excluir-conta-senha");
    const mensagemErroExcluirContaConfirmacaoSenha = document.getElementById("mensagem-erro-excluir-conta-confirmacao-senha")

    var excluirContaSenhaValida = false;
    var excluirContaConfirmacaoSenhaValida = false;

    perfilExcluirContaSenha.addEventListener("input", async () => excluirContaSenhaValida = await verificarValidadeInserirSenha(perfilExcluirContaSenha, mensagemErroExcluirContaSenha, excluirContaSenhaValida));
    perfilExcluirContaConfirmacaoSenha.addEventListener("input", async () => excluirContaConfirmacaoSenhaValida = await verificarValidadeInserirSenha(perfilExcluirContaConfirmacaoSenha, mensagemErroExcluirContaConfirmacaoSenha, excluirContaConfirmacaoSenhaValida));
    perfilExcluirContaConfirmacaoSenha.addEventListener("input", () => console.log(excluirContaConfirmacaoSenhaValida));

    // Mostrar/Esconder Confirmação de Exclusão de Conta

    const perfilExcluirContaDialogo = document.getElementById("perfil-excluir-conta-dialogo");

    const botaoPerfilExcluirConta = document.getElementById("botao-perfil-excluir-conta");
    const botaoPerfilExcluirContaCancelar = document.getElementById("botao-perfil-excluir-conta-cancelar");
    const botaoPerfilExcluirContaConfirmacao = document.getElementById("botao-perfil-excluir-conta-confirmacao");

    function mostrarExcluirContaDialogo() {
        
        if (excluirContaSenhaValida) {
            mensagemErroExcluirContaSenha.classList.remove("revelado");
            perfilExcluirContaDialogo.showModal()
        } else {
            mensagemErroExcluirContaSenha.classList.add("revelado");
        }
    }

    function mostrarMensagemErroExcluirConta() {

        if (excluirContaConfirmacaoSenhaValida) {
            mensagemErroExcluirContaConfirmacaoSenha.classList.remove("revelado");
        } else {
            mensagemErroExcluirContaConfirmacaoSenha.classList.add("revelado");
        }
    }

    botaoPerfilExcluirConta.addEventListener("click", mostrarExcluirContaDialogo);
    botaoPerfilExcluirContaCancelar.addEventListener("click", () => perfilExcluirContaDialogo.close());
    botaoPerfilExcluirContaConfirmacao.addEventListener("click", mostrarMensagemErroExcluirConta);
}

// Exportar Métodos de Perfil

export function obterEditarNomeValido() {
    return editarNomeValido;
}

export function obterEditarCpfValido() {
    return editarCPFValido;
}

export function obterEditarEmailValido() {
    return editarEmailValido;
}

export function obterEditarTelefoneValido() {
    return editarTelefoneValido;
}

export function obterEditarInserirValida() {
    return editarInserirSenhaValida;
}

export function obterEditarNovaSenhaValida() {
    return editarNovaSenhaValida;
}

export function obterExcluirContaConfirmacaoSenhaValida() {
    return excluirContaConfirmacaoSenhaValida;
}

// ==================
//       Login
// ==================

export function mostrarMensagemErroLoginInvalido(mensagemErro) {
   mensagemErro.classList.add("revelado");
}

export function esconderMensagemErroLoginInvalido(mensagemErro) {
   mensagemErro.classList.remove("revelado");
}

export function mostrarMensagemErroLoginPerfilBloqueado(mensagemErro) {
   mensagemErro.classList.add("revelado");
}

export function esconderMensagemErroLoginPerfilBloqueado(mensagemErro) {
   mensagemErro.classList.remove("revelado");
}