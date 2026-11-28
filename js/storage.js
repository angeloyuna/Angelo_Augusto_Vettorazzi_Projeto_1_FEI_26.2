
function lerLocalStorageVar(key) {
    try {
        const localStorageVar = localStorage.getItem(key);
        if (!localStorageVar) {return undefined};
        return localStorageVar;
    } catch (err) {
        return undefined;
    }
}

export var indexPerfilLogado = lerLocalStorageVar("localIndexPerfilLogado");

export function atualizarIndexPerfilLogado(id) {

    if (id != undefined) {
        let index = Number(id.slice(1));
        localStorage.setItem("localIndexPerfilLogado", (index - 1));
    } else {
        localStorage.setItem("localIndexPerfilLogado", undefined);
    }
}

function lerLocalStorageArray(key) {
    try {
        const semParse = localStorage.getItem(key);
        if (!semParse) {return []};
        return JSON.parse(semParse);
    } catch (err) {
        return [];
    }
}

export var IDsCadastrados = lerLocalStorageArray("localIDsCadastrados");
export var nomesCadastrados = lerLocalStorageArray("localNomesCadastrados");
export var cpfCadastrados = lerLocalStorageArray("localCpfCadastrados");
export var emailCadastrados = lerLocalStorageArray("localEmailCadastrados");
export var telefonesCadastrados = lerLocalStorageArray("localTelefonesCadastrados");
export var hashesCadastrados = lerLocalStorageArray("localHashesCadastrados");
export var saltCadastrados = lerLocalStorageArray("localSaltCadastrados");

export function atualizarIDsCadastrados(array) {
    localStorage.setItem("localIDsCadastrados", JSON.stringify(array));
}

export function atualizarNomesCadastrados(array) {
    localStorage.setItem("localNomesCadastrados", JSON.stringify(array));
}

export function atualizarCpfCadastrados(array) {
    localStorage.setItem("localCpfCadastrados", JSON.stringify(array));
}

export function atualizarEmailCadastrados(array) {
    localStorage.setItem("localEmailCadastrados", JSON.stringify(array));
}

export function atualizarTelefonesCadastrados(array) {
    localStorage.setItem("localTelefonesCadastrados", JSON.stringify(array));
}

export function atualizarHashesCadastradas(array) {
    localStorage.setItem("localHashesCadastrados", JSON.stringify(array));
}

export function atualizarSaltCadastradas(array) {
    localStorage.setItem("localSaltCadastrados", JSON.stringify(array));
}