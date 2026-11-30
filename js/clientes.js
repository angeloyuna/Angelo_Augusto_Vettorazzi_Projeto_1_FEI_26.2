var {IDsCadastrados, nomesCadastrados, cpfCadastrados, emailCadastrados, telefonesCadastrados, hashesCadastrados, saltCadastrados} = await import("./storage.js");
var {atualizarIDsCadastrados, atualizarTiposPerfisCadastrados, atualizarNomesCadastrados, atualizarCpfCadastrados, atualizarEmailCadastrados, atualizarTelefonesCadastrados, atualizarHashesCadastradas, atualizarSaltCadastradas, atualizarIndexPerfilLogado, atualizarTentativasIncorretasLogin, atualizarIsLoginBloqueado, atualizarPerfisBloqueados} = await import("./storage.js");
var {indexPerfilLogado, tentativasIncorretasLogin, isLoginBloqueado, tiposPerfisCadastrados, perfisBloqueados} = await import("./storage.js");
var {obterHashSaltSenha, verificarValidadeSenhaComHash} = await import("./auth.js");
var {mostrarMensagemErroLoginInvalido, esconderMensagemErroLoginInvalido, mostrarMensagemErroLoginPerfilBloqueado, esconderMensagemErroLoginPerfilBloqueado} = await import("./ui.js");

// ==================
//       Geral
// ==================

if (indexPerfilLogado == undefined) {
    atualizarIndexPerfilLogado(undefined)
}

// Pré-Criação de  Conta Admin

if (IDsCadastrados[0] != "C001") {

    const IDsCadastradosAtuais = IDsCadastrados;
    IDsCadastradosAtuais.push("C001");
    atualizarIDsCadastrados(IDsCadastradosAtuais);

    const tiposPerfisCadastradosAtuais = tiposPerfisCadastrados;
    tiposPerfisCadastradosAtuais.push("admin");
    atualizarTiposPerfisCadastrados(tiposPerfisCadastradosAtuais);

    const nomesCadastrosAtuais = nomesCadastrados;
    nomesCadastrosAtuais.push("Enna Malryn");
    atualizarNomesCadastrados(nomesCadastrosAtuais);

    const cpfCadastrosAtuais = cpfCadastrados;
    cpfCadastrosAtuais.push("000.000.000-00")
    atualizarCpfCadastrados(cpfCadastrosAtuais);

    const emailCadastradosAtuais = emailCadastrados;
    emailCadastradosAtuais.push("contact@ennafishingwares.com");
    atualizarEmailCadastrados(emailCadastradosAtuais);

    const telefonesCadastrosAtuais = telefonesCadastrados;
    telefonesCadastrosAtuais.push("+00 (00) 0000-0000");
    atualizarTelefonesCadastrados(telefonesCadastrosAtuais);

    const hashesCadastrosAtuais = hashesCadastrados;
    hashesCadastrosAtuais.push("f56df4cea378aebcba502946346923b83a7360e723bd90289e6aefa66ca66986");
    atualizarHashesCadastradas(hashesCadastrosAtuais);

    const saltCadastradosAtuais = saltCadastrados;
    saltCadastradosAtuais.push("940051c8f2a3fff83a5a421103775283");
    atualizarSaltCadastradas(saltCadastradosAtuais);

    const perfisBloqueadosAtuais = perfisBloqueados;
    perfisBloqueadosAtuais.push(false);
    atualizarPerfisBloqueados(perfisBloqueadosAtuais);
}

// Pré-Criação de Conta Bloqueada

if (IDsCadastrados[1] != "C002") {

    const IDsCadastradosAtuais = IDsCadastrados;
    IDsCadastradosAtuais.push("C002");
    atualizarIDsCadastrados(IDsCadastradosAtuais);

    const tiposPerfisCadastradosAtuais = tiposPerfisCadastrados;
    tiposPerfisCadastradosAtuais.push("cliente");
    atualizarTiposPerfisCadastrados(tiposPerfisCadastradosAtuais);

    const nomesCadastrosAtuais = nomesCadastrados;
    nomesCadastrosAtuais.push("Perfil Bloqueado");
    atualizarNomesCadastrados(nomesCadastrosAtuais);

    const cpfCadastrosAtuais = cpfCadastrados;
    cpfCadastrosAtuais.push("010.010.010-11")
    atualizarCpfCadastrados(cpfCadastrosAtuais);

    const emailCadastradosAtuais = emailCadastrados;
    emailCadastradosAtuais.push("perfilbloqueado@gmail.com");
    atualizarEmailCadastrados(emailCadastradosAtuais);

    const telefonesCadastrosAtuais = telefonesCadastrados;
    telefonesCadastrosAtuais.push("+01 (01) 0101-0101");
    atualizarTelefonesCadastrados(telefonesCadastrosAtuais);

    const hashesCadastrosAtuais = hashesCadastrados;
    hashesCadastrosAtuais.push("677e277a4d1c7c1a0513f2343c5dc56696e130eccc2e581ecd33c337bd7d7a86");
    atualizarHashesCadastradas(hashesCadastrosAtuais);

    const saltCadastradosAtuais = saltCadastrados;
    saltCadastradosAtuais.push("c4e9cb9193a7ae90f11e6bef480acdb3");
    atualizarSaltCadastradas(saltCadastradosAtuais);

    const perfisBloqueadosAtuais = perfisBloqueados;
    perfisBloqueadosAtuais.push(true);
    atualizarPerfisBloqueados(perfisBloqueadosAtuais);
}

// Finalizando Seção

const botaoHeaderUserMenuFinalizarSessao = document.getElementById("botao-header-user-menu-finalizar-sessao");

function finalizarSessao() {
    atualizarIndexPerfilLogado(undefined);
    window.location.href = "../html/index.html";
}

botaoHeaderUserMenuFinalizarSessao.addEventListener("click", finalizarSessao);

// Expiração de Sessão

if (indexPerfilLogado != "undefined" && indexPerfilLogado != null && indexPerfilLogado != "null") {
    
    const expiracaoSessaoTempo = document.getElementById("expiracao-sessao-tempo");

    async function decrementarTempoSessao() {
        for (let i = 30; i >= 0; i--) {
            expiracaoSessaoTempo.textContent = ` ${i}m`;
            await new Promise((resolve) => setTimeout(resolve, 60000));

            if (i == 1) {
                atualizarIndexPerfilLogado(undefined);
                window.location.href = "../html/index.html?sessaoExpirada=true";
            }
        }
    }

    decrementarTempoSessao();
}

// ==================
//      Cadastro
// ==================

// Validação e Salvamento de Dados

if (document.querySelector("#cadastro-header")) {

    var {obterCadastroNomeValido, obterCadastroCpfValido, obterCadastroEmailValido, obterCadastroTelefoneValido, obterCadastroSenhaValida, obterCadastroConfirmacaoSenhaValida} = await import("./ui.js")
    
    const botaoCadastroSubmeter = document.getElementById("botao-cadastro-submeter");

    const inputCadastroNome = document.getElementById("input-cadastro-nome");
    const inputCadastroCPF = document.getElementById("input-cadastro-cpf");
    const inputCadastroEmail = document.getElementById("input-cadastro-email");
    const inputCadastroTelefone = document.getElementById("input-cadastro-telefone");
    const inputCadastroSenha = document.getElementById("input-cadastro-senha");

    function handleRedirect(event) {
        event.preventDefault();
        window.location.href = "../html/perfil.html";
    }

    async function submeterDadosCadastro() {

        let cadastroNomeValido = obterCadastroNomeValido();
        let cadastroCpfValido = obterCadastroCpfValido();
        let cadastroEmailValido = obterCadastroEmailValido();
        let cadastroTelefoneValido = obterCadastroTelefoneValido();
        let cadastroSenhaValida = obterCadastroSenhaValida();
        let cadastroConfirmacaoSenhaValida = obterCadastroConfirmacaoSenhaValida();

        if (cadastroNomeValido && cadastroCpfValido && cadastroEmailValido && cadastroTelefoneValido && cadastroSenhaValida && cadastroConfirmacaoSenhaValida) {
            
            const IDsCadastrosAtuais = IDsCadastrados;
            let IDCadastrar;

            if (IDsCadastrosAtuais.length < 9) {
                IDCadastrar = `C00${IDsCadastrosAtuais.length + 1}`;
                IDsCadastrosAtuais.push(IDCadastrar);
            } else if (IDsCadastrosAtuais.length < 99) {
                IDCadastrar = `C0${IDsCadastrosAtuais.length + 1}`
                IDsCadastrosAtuais.push(IDCadastrar);
            } else {
                IDCadastrar = `C${IDsCadastrosAtuais.length + 1}`
                IDsCadastrosAtuais.push(IDCadastrar);
            }; 
            
            atualizarIDsCadastrados(IDsCadastrosAtuais);
            atualizarIndexPerfilLogado(IDCadastrar);

            const nomesCadastrosAtuais = nomesCadastrados;
            nomesCadastrosAtuais.push(inputCadastroNome.value);
            atualizarNomesCadastrados(nomesCadastrosAtuais);

            const tiposPerfisCadastradosAtuais = tiposPerfisCadastrados;

            if (inputCadastroEmail.value == "contact@ennafishingwares.com") {
                tiposPerfisCadastradosAtuais.push("admin");
            } else {
                tiposPerfisCadastradosAtuais.push("cliente")
            }

            atualizarTiposPerfisCadastrados(tiposPerfisCadastradosAtuais);

            const cpfCadastrosAtuais = cpfCadastrados;
            cpfCadastrosAtuais.push(inputCadastroCPF.value);
            atualizarCpfCadastrados(cpfCadastrosAtuais);

            const emailCadastrosAtuais = emailCadastrados;
            emailCadastrosAtuais.push(inputCadastroEmail.value);
            atualizarEmailCadastrados(emailCadastrosAtuais);

            const telefonesCadastrosAtuais = telefonesCadastrados;
            telefonesCadastrosAtuais.push(inputCadastroTelefone.value);
            atualizarTelefonesCadastrados(telefonesCadastrosAtuais)

            const { salt, hash } = await obterHashSaltSenha(inputCadastroSenha.value);
            
            const saltCadastrosAtuais = saltCadastrados;
            saltCadastrosAtuais.push(salt);
            atualizarSaltCadastradas(saltCadastrosAtuais);

            const hashesCadastrosAtuais = hashesCadastrados;
            hashesCadastrosAtuais.push(hash);
            atualizarHashesCadastradas(hashesCadastrosAtuais);

            const perfisBloqueadosAtuais = perfisBloqueados;
            perfisBloqueadosAtuais.push(false);
            atualizarPerfisBloqueados(perfisBloqueadosAtuais);
        }


    }

    botaoCadastroSubmeter.addEventListener("click", submeterDadosCadastro)
}

// ==================
//      Perfil
// ==================


if (document.querySelector("#usuario-perfil")) {

    if (indexPerfilLogado == undefined || indexPerfilLogado == "undefined") {
        window.location.href = "../html/login.html?necessarioEntrarPerfil=true";
    }

    // Carregamento de Dados Atuais


    var {obterEditarNomeValido, obterEditarCpfValido, obterEditarEmailValido, obterEditarTelefoneValido, obterEditarInserirValida, obterEditarNovaSenhaValida, obterExcluirContaConfirmacaoSenhaValida} = await import("./ui.js")

    const perfilID = document.getElementById("perfil-id");
    const perfilDadosAtuaisNome = document.getElementById("perfil-dados-atuais-nome");
    const perfilDadosAtuaisCPF = document.getElementById("perfil-dados-atuais-cpf");
    const perfilDadosAtuaisEmail = document.getElementById("perfil-dados-atuais-email");
    const perfilDadosAtuaisTelefone = document.getElementById("perfil-dados-atuais-telefone");

    perfilID.value = IDsCadastrados[indexPerfilLogado]; 
    perfilDadosAtuaisNome.value = nomesCadastrados[indexPerfilLogado];
    perfilDadosAtuaisCPF.value = cpfCadastrados[indexPerfilLogado];
    perfilDadosAtuaisEmail.value = emailCadastrados[indexPerfilLogado];
    perfilDadosAtuaisTelefone.value = telefonesCadastrados[indexPerfilLogado];

    const perfilEditarNome = document.getElementById("perfil-editar-nome");
    const perfilEditarCPF = document.getElementById("perfil-editar-cpf");
    const perfilEditarEmail = document.getElementById("perfil-editar-email");
    const perfilEditarTelefone = document.getElementById("perfil-editar-telefone");

    perfilEditarNome.value = nomesCadastrados[indexPerfilLogado];
    perfilEditarCPF.value = cpfCadastrados[indexPerfilLogado];
    perfilEditarEmail.value = emailCadastrados[indexPerfilLogado];
    perfilEditarTelefone.value = telefonesCadastrados[indexPerfilLogado];

    // Atualização de Dados

    const perfilEditarNovaSenha = document.getElementById("perfil-editar-nova-senha");

    const botaoPerfilEditarSenha = document.getElementById("botao-perfil-editar-senha");
    const botaoPerfilCancelarEdicaoSenha = document.getElementById("botao-perfil-cancelar-edicao-senha");

    const botaoPerfilEditarSalvar = document.getElementById("botao-perfil-editar-salvar");

    let fazerEdicaoNome = false;
    let fazerEdicaoCpf = false;
    let fazerEdicaoEmail = false;
    let fazerEdicaoTelefone = false;
    let fazerEdicaoSenha = false;

    botaoPerfilEditarSenha.addEventListener("click", () => fazerEdicaoSenha = true);
    botaoPerfilCancelarEdicaoSenha.addEventListener("click", () => fazerEdicaoSenha = false);
    

    async function submeterDadosEdicao() {
 
        let editarNomeValido = obterEditarNomeValido();
        let editarCpfValido = obterEditarCpfValido();
        let editarEmailValido = obterEditarEmailValido();
        let editarTelefoneValido = obterEditarTelefoneValido();
        let editarInserirValida = await obterEditarInserirValida();
        let editarNovaSenhaValida = obterEditarNovaSenhaValida();

        const mensagemErroEditarInserirSenha = document.getElementById("mensagem-erro-editar-inserir-senha");

        if (perfilEditarNome.value != nomesCadastrados[indexPerfilLogado]) {
            fazerEdicaoNome = true;
        }

        if (perfilEditarCPF.value != cpfCadastrados[indexPerfilLogado]) {
            fazerEdicaoCpf = true;
        }

        if (perfilEditarEmail.value != emailCadastrados[indexPerfilLogado]) {
            fazerEdicaoEmail = true;
        }

        if (perfilEditarTelefone.value != telefonesCadastrados[indexPerfilLogado]) {
            fazerEdicaoTelefone = true;
        }

        console.log(editarNovaSenhaValida);

        if ((fazerEdicaoNome && !editarNomeValido) || (fazerEdicaoCpf && !editarCpfValido) || (fazerEdicaoEmail && !editarEmailValido) || (fazerEdicaoTelefone && !editarTelefoneValido) || (fazerEdicaoSenha && (!editarInserirValida || !editarNovaSenhaValida))) {
            
            console.log(editarInserirValida);

            if (fazerEdicaoSenha && (!editarInserirValida)) {
                mensagemErroEditarInserirSenha.classList.add("revelado");
            } else if (fazerEdicaoSenha && (editarInserirValida)) {
                mensagemErroEditarInserirSenha.classList.remove("revelado");
            }

        } else {

            if (fazerEdicaoNome && editarNomeValido) {
                const nomesCadastrosAtuais = nomesCadastrados;
                nomesCadastrosAtuais[indexPerfilLogado] = perfilEditarNome.value;
                atualizarNomesCadastrados(nomesCadastrosAtuais);
            } 

            if (fazerEdicaoCpf && editarCpfValido) {
                const cpfCadastrosAtuais = cpfCadastrados;
                cpfCadastrosAtuais[indexPerfilLogado] = perfilEditarCPF.value;
                atualizarCpfCadastrados(cpfCadastrosAtuais);
            }

            if (fazerEdicaoEmail && editarEmailValido) {
                const emailCadastrosAtuais = emailCadastrados;
                emailCadastrosAtuais[indexPerfilLogado] = perfilEditarEmail.value;
                atualizarEmailCadastrados(emailCadastrosAtuais);
            }

            if (fazerEdicaoTelefone && editarTelefoneValido) {
                const telefonesCadastrosAtuais = telefonesCadastrados;
                telefonesCadastrosAtuais[indexPerfilLogado] = perfilEditarTelefone.value;
                atualizarTelefonesCadastrados(telefonesCadastrosAtuais)
            }

            if (fazerEdicaoSenha && editarInserirValida && editarNovaSenhaValida) {

                mensagemErroEditarInserirSenha.classList.remove("revelado");

                const { salt, hash } = await obterHashSaltSenha(perfilEditarNovaSenha.value);

                const hashesCadastradosAtuais = hashesCadastrados;
                hashesCadastradosAtuais[indexPerfilLogado] = hash;

                const saltCadastradosAtuais = saltCadastrados;
                saltCadastradosAtuais[indexPerfilLogado] = salt;

                atualizarHashesCadastradas(hashesCadastradosAtuais);
                atualizarSaltCadastradas(saltCadastradosAtuais);
            }

            window.location.reload();
        }
    }   

    botaoPerfilEditarSalvar.addEventListener("click", submeterDadosEdicao);

    // Exclusão de Conta

    const botaoPerfilExcluirContaConfirmacao = document.getElementById("botao-perfil-excluir-conta-confirmacao");

    function excluirConta() {

        let exclusaoContaConfirmacaoSenhaValido = obterExcluirContaConfirmacaoSenhaValida();

        if (exclusaoContaConfirmacaoSenhaValido) {

            const nomesCadastrosAtuais = nomesCadastrados;
            nomesCadastrosAtuais[indexPerfilLogado] = undefined;
            atualizarNomesCadastrados(nomesCadastrosAtuais);

            const cpfCadastrosAtuais = cpfCadastrados;
            cpfCadastrosAtuais[indexPerfilLogado] = undefined;
            atualizarCpfCadastrados(cpfCadastrosAtuais)
            
            const emailCadastrosAtuais = emailCadastrados;
            emailCadastrosAtuais[indexPerfilLogado] = undefined;
            atualizarEmailCadastrados(emailCadastrosAtuais);

            const telefonesCadastrosAtuais = telefonesCadastrados;
            telefonesCadastrosAtuais[indexPerfilLogado] = undefined;
            atualizarTelefonesCadastrados(telefonesCadastrosAtuais);

            const hashesCadastradosAtuais = hashesCadastrados;
            hashesCadastradosAtuais[indexPerfilLogado] = undefined;
            atualizarHashesCadastradas(hashesCadastradosAtuais);

            const saltCadastradosAtuais = saltCadastrados;
            saltCadastradosAtuais[indexPerfilLogado] = undefined;
            atualizarSaltCadastradas(saltCadastradosAtuais);

            atualizarIndexPerfilLogado(undefined);

            window.location.href = "../html/index.html";
        }
    }

    botaoPerfilExcluirContaConfirmacao.addEventListener("click", excluirConta);
    
}

// ==================
//       Login
// ==================

// Entrando em uma Conta

if (document.querySelector("#login-header")) {

    const inputLoginEmail = document.getElementById("input-login-email");
    const inputLoginSenha = document.getElementById("input-login-senha");
    const mensagemErroLoginInvalido = document.getElementById("mensagem-erro-login-invalido");
    const mensagemErroLoginBloqueado = document.getElementById("mensagem-erro-login-bloqueado");
    const mensagemErroLoginPerfilBloqueado = document.getElementById("mensagem-erro-login-perfil-bloqueado");
    const loginBloqueadoSegundos = document.getElementById("login-bloqueado-segundos");

    const botaoLoginSubmeter = document.getElementById("botao-login-submeter");

    async function bloquearLogin() {

        botaoLoginSubmeter.disabled = true;
        botaoLoginSubmeter.style.opacity = "0.5";
        botaoLoginSubmeter.style.cursor = "not-allowed";
        mensagemErroLoginBloqueado.classList.add("revelado");

        for (let i = 59; i >= 0; i--) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            loginBloqueadoSegundos.textContent = ` ${i}s`
        }

        botaoLoginSubmeter.disabled = false;
        botaoLoginSubmeter.style.opacity = "revert";
        botaoLoginSubmeter.style.cursor = "revert";
        mensagemErroLoginBloqueado.classList.remove("revelado");
        
        atualizarTentativasIncorretasLogin(0);
        atualizarIsLoginBloqueado(false);    

        window.location.reload();
    }

    if (isLoginBloqueado && isLoginBloqueado != "false") {
        await bloquearLogin();
    }

    async function entrarEmConta() {

        let indexPerfilEntrar = emailCadastrados.indexOf(inputLoginEmail.value);

        if (perfisBloqueados[indexPerfilEntrar] == true) {
            esconderMensagemErroLoginInvalido(mensagemErroLoginInvalido);
            mostrarMensagemErroLoginPerfilBloqueado(mensagemErroLoginPerfilBloqueado);
        } else {

            esconderMensagemErroLoginPerfilBloqueado(mensagemErroLoginPerfilBloqueado);

            if (tentativasIncorretasLogin == undefined) {
                tentativasIncorretasLogin = 0;
                atualizarTentativasIncorretasLogin(tentativasIncorretasLogin);
            }

            if (indexPerfilEntrar != -1) {

                let indexPerfilSalt = saltCadastrados[indexPerfilEntrar];
                let indexPerfilHash = hashesCadastrados[indexPerfilEntrar];

                let senhaCorreta = await verificarValidadeSenhaComHash(inputLoginSenha.value, indexPerfilSalt, indexPerfilHash);

                if (senhaCorreta) {
                    atualizarIndexPerfilLogado(indexPerfilEntrar);
                    atualizarTentativasIncorretasLogin(0);

                    const parametros = new URLSearchParams(window.location.search);

                    if (parametros.has("necessarioAdmin") && tiposPerfisCadastrados[indexPerfilEntrar] == "admin") {
                        if (parametros.get("necessarioAdmin")) {
                            window.location.href = "../html/relatorios.html";
                        }
                    } else if (parametros.has("necessarioEntrarCarrinho")) {
                        if (parametros.get("necessarioEntrarCarrinho")) {
                            window.location.href = "../html/loja.html";
                        } 
                    } else {
                        window.location.href = "../html/perfil.html";
                    }
                    
                } else {
                    mostrarMensagemErroLoginInvalido(mensagemErroLoginInvalido);

                    tentativasIncorretasLogin = parseInt(tentativasIncorretasLogin) + 1;
                    atualizarTentativasIncorretasLogin(tentativasIncorretasLogin);
                
                    if (tentativasIncorretasLogin > 2) {
                        atualizarIsLoginBloqueado(true);
                        window.location.reload();
                    }
                }

            } else {
                mostrarMensagemErroLoginInvalido(mensagemErroLoginInvalido);

                tentativasIncorretasLogin = parseInt(tentativasIncorretasLogin) + 1;
                atualizarTentativasIncorretasLogin(tentativasIncorretasLogin);
                
                if (tentativasIncorretasLogin > 2) {
                    atualizarIsLoginBloqueado(true);
                    window.location.reload();
                }
            }
        }
    }

    botaoLoginSubmeter.addEventListener("click", entrarEmConta);
}

// ==================
//     Relatórios
// ==================

if (document.querySelector("#relatorios")) {

    if ((indexPerfilLogado == undefined || indexPerfilLogado == "undefined") || (tiposPerfisCadastrados[indexPerfilLogado] != "admin")) {
        window.location.href = "../html/login.html?necessarioAdmin=true";
    }
}