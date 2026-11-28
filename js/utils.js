function mascararInputCPF(element) {

    let value = element.value.replace(/\D/g, '');

    if (value.length > 3) {
        value = value.slice(0, 3) + "." + value.slice(3);
    }

    if (value.length > 7) {
        value = value.slice(0, 7) + "." + value.slice(7);
    }

    if (value.length > 11) {
        value = value.slice(0, 11) + "-" + value.slice(11, 13);
    }

    element.value = value;
}

function mascararInputTelefone(element) {

    let value = element.value.replace(/\D/g, '');

    if (value.length > 0) {
        value = "+" + value.slice(0);
    }

    if (value.length > 3) {
        value = value.slice(0, 3) + " " + value.slice(3);
    }

    if (value.length > 4) {
        value = value.slice(0, 4) + "(" + value.slice(4);
    }

    if (value.length > 7) {
        value = value.slice(0, 7) + ")" + value.slice(7);
    }

    if (value.length > 8) {
        value = value.slice(0, 8) + " " + value.slice(8);
    }

    if (value.length > 13) {
        value = value.slice(0, 13) + "-" + value.slice(13, 17);
    }

    element.value = value;
}

// ==================
//      Cadastro
// ==================

// Máscara CPF e Telefone

if (document.querySelector("#cadastro-header")) {

    const inputCadastroCPF = document.getElementById("input-cadastro-cpf");
    inputCadastroCPF.addEventListener("input", () => mascararInputCPF(inputCadastroCPF));

    const inputCadastroTelefone = document.getElementById("input-cadastro-telefone");
    inputCadastroTelefone.addEventListener("input", () => mascararInputTelefone(inputCadastroTelefone));

}

// ==================
//      Perfil
// ==================

// Máscara CPF e Telefone

if (document.querySelector("#usuario-perfil")) {

    const perfilEditarCPF = document.getElementById("perfil-editar-cpf");
    perfilEditarCPF.addEventListener("input", () => mascararInputCPF(perfilEditarCPF));

    const perfilEditarTelefone = document.getElementById("perfil-editar-telefone");
    perfilEditarTelefone.addEventListener("input", () => mascararInputTelefone(perfilEditarTelefone));

}