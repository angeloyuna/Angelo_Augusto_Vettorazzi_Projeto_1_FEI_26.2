var {indexPerfilLogado} = await import("./storage.js");


const carrinhoFinalizarCompra = document.getElementById("carrinho-finalizar-compra");

function finalizarCompra() {

    if (indexPerfilLogado == undefined || indexPerfilLogado == "undefined") {
        window.location.href = "../html/login.html?necessarioEntrarCarrinho=true";
    }
}

carrinhoFinalizarCompra.addEventListener("click", finalizarCompra);