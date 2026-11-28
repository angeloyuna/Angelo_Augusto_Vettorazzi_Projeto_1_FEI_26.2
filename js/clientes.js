var {IDsCadastrados, nomesCadastrados, cpfCadastrados, emailCadastrados, telefonesCadastrados, hashesCadastrados, saltCadastrados} = await import("./storage.js");
var {atualizarIDsCadastrados, atualizarNomesCadastrados, atualizarCpfCadastrados, atualizarEmailCadastrados, atualizarTelefonesCadastrados, atualizarHashesCadastradas, atualizarSaltCadastradas, atualizarIndexPerfilLogado} = await import("./storage.js");
var {indexPerfilLogado} = await import("./storage.js");
var {obterHashSaltSenha, verificarValidadeSenhaComHash} = await import("./auth.js");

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
        }


    }

    botaoCadastroSubmeter.addEventListener("click", submeterDadosCadastro)
}

// ==================
//      Perfil
// ==================

// Carregamento de Dados Atuais

if (document.querySelector("#usuario-perfil")) {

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