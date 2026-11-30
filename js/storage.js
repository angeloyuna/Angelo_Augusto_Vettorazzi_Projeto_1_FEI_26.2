
// Variáveis

function lerLocalStorageVar(key) {
    try {
        const localStorageVar = localStorage.getItem(key);
        if (!localStorageVar) {return undefined};
        return localStorageVar;
    } catch (err) {
        return undefined;
    }
}

export function atualizarIndexPerfilLogado(id) {

    if (id != undefined && !(Number.isInteger(id))) {
        let index = Number(id.slice(1));
        localStorage.setItem("localIndexPerfilLogado", (index - 1));
    } else if (id != undefined && Number.isInteger(id)) {
        localStorage.setItem("localIndexPerfilLogado", id);
    } else {
        localStorage.setItem("localIndexPerfilLogado", undefined);
    }
}

export function atualizarTentativasIncorretasLogin(tentativas) {
    localStorage.setItem("localTentativasIncorretasLogin", tentativas);
}

export function atualizarIsLoginBloqueado(boolean) {
    localStorage.setItem("localIsLoginBloqueado", boolean);
}

export var indexPerfilLogado = lerLocalStorageVar("localIndexPerfilLogado");
export var tentativasIncorretasLogin = lerLocalStorageVar("localTentativasIncorretasLogin");
export var isSessaoExpirada = lerLocalStorageVar("localIsSessaoExpirada");
export var isLoginBloqueado = lerLocalStorageVar("localIsLoginBloqueado");

// Arrays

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
export var tiposPerfisCadastrados = lerLocalStorageArray("localTiposPerfisCadastrados")
export var nomesCadastrados = lerLocalStorageArray("localNomesCadastrados");
export var cpfCadastrados = lerLocalStorageArray("localCpfCadastrados");
export var emailCadastrados = lerLocalStorageArray("localEmailCadastrados");
export var telefonesCadastrados = lerLocalStorageArray("localTelefonesCadastrados");
export var hashesCadastrados = lerLocalStorageArray("localHashesCadastrados");
export var saltCadastrados = lerLocalStorageArray("localSaltCadastrados");
export var perfisBloqueados = lerLocalStorageArray("localPerfisBloqueados")


export function atualizarIDsCadastrados(array) {
    localStorage.setItem("localIDsCadastrados", JSON.stringify(array));
}

export function atualizarTiposPerfisCadastrados(array) {
    localStorage.setItem("localTiposPerfisCadastrados", JSON.stringify(array));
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

export function atualizarPerfisBloqueados(array) {
    localStorage.setItem("localPerfisBloqueados", JSON.stringify(array));
}