var {produtosDaLoja} = await import("./storage.js");
var {atualizarProdutosDaLoja} = await import("./storage.js");

function criarCaixaProduto(index, noCatalogo) {
    
    const divCaixaProduto = document.createElement("div");
    const divInfoProduto = document.createElement("div");

    if (noCatalogo) {
        divCaixaProduto.classList.add("caixa-produto-catalogo");
        divCaixaProduto.id = produtosDaLoja[index].id;
        divInfoProduto.classList.add("info-produto-catalogo");
    } else {
        divCaixaProduto.classList.add("caixa-produto");
        divInfoProduto.classList.add("info-produto");
    }

    const imgProduto = document.createElement("img");
    imgProduto.src = produtosDaLoja[index].imgFonte;   
    imgProduto.alt = produtosDaLoja[index].imgTexto;

    const headerLineSeparador = document.createElement("hr");
    
    const headerThreeNomeProduto = document.createElement("h3");
    headerThreeNomeProduto.textContent = produtosDaLoja[index].nome;

    const paragraphDescricaoProduto = document.createElement("p");
    paragraphDescricaoProduto.textContent = produtosDaLoja[index].descricao;

    const divPrecoBotaoProduto = document.createElement("div");
    divPrecoBotaoProduto.classList.add("preco-botao-produto");

    const headerFourPrecoProduto = document.createElement("h4");
    headerFourPrecoProduto.textContent = `R$${produtosDaLoja[index].preco}`;

    const botaoAdicionarCarrinho = document.createElement("button");
    botaoAdicionarCarrinho.textContent = "Adicionar ao Carrinho"

    if (noCatalogo) {
        botaoAdicionarCarrinho.id = `catalogo-adicionar-${produtosDaLoja[index].botaoId}`;
    } else {
        botaoAdicionarCarrinho.id = `produtos-adicionar-${produtosDaLoja[index].botaoId}`;
    }

    if (noCatalogo) {
        const divAppend = document.getElementById("produtos-catalogo");
        divAppend.append(divCaixaProduto);
    } else {
        const divAppend = document.getElementById("produtos-disponiveis");
        divAppend.append(divCaixaProduto);
    }

    divCaixaProduto.append(divInfoProduto);

    divInfoProduto.append(imgProduto);
    divInfoProduto.append(headerLineSeparador);
    divInfoProduto.append(headerThreeNomeProduto);
    divInfoProduto.append(paragraphDescricaoProduto);
    divInfoProduto.append(divPrecoBotaoProduto);

    divPrecoBotaoProduto.append(headerFourPrecoProduto);
    divPrecoBotaoProduto.append(botaoAdicionarCarrinho);

}

if (document.querySelector("#produtos-disponiveis")) {

    // Adicionando Produtos em Destaque (index.html)

    let index;
    
    index = produtosDaLoja.findIndex(produto => produto.id === "PV002");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PV003");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PV004");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PM002");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PM001");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PCA001");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PCA002");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PKI001");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PKI002");
    criarCaixaProduto(index, false);

    index = produtosDaLoja.findIndex(produto => produto.id === "PKI003");
    criarCaixaProduto(index, false);
}

if (document.querySelector("#produtos-catalogo")) {

    // Adicionando Produtos do Catálogo (loja.html)

    let index;

    index = produtosDaLoja.findIndex(produto => produto.id === "PV001");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PV002");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PV003");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PV004");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PM002");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PM001");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PCA002");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PCA001");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PKI001");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PKI002");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PKI003");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PKA001");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PKA002");
    criarCaixaProduto(index, true);

    index = produtosDaLoja.findIndex(produto => produto.id === "PL001");
    criarCaixaProduto(index, true);
    
    index = produtosDaLoja.findIndex(produto => produto.id === "PL002");
    criarCaixaProduto(index, true);

    // Pesquisando Produtos

    const barraPesquisaCatalogo = document.getElementById("barra-pesquisa-catalogo");
    
    function debounce(fn, delay) {

        let timer;
        return function (...args) {

            clearTimeout(timer);
            timer = setTimeout(() => { fn.apply(this, args); }, delay);
        };
    }

    function mostrarProdutosPorId(idFiltrado) {

        for (let i = 0; i < produtosDaLoja.length; i++) {

            if (produtosDaLoja[i].id.includes(idFiltrado)) {
                document.getElementById(produtosDaLoja[i].id).style.display = "inline-flex"; 
            }
        }
    }

    function esconderProdutosPorId(idFiltrado) {

        for (let i = 0; i < produtosDaLoja.length; i++) {

            if (produtosDaLoja[i].id.includes(idFiltrado)) {
                document.getElementById(produtosDaLoja[i].id).style.display = "none"; 
            }
        }
    }

    function pesquisarProdutos(texto) {

        if (texto.length <= 2) {
            mostrarProdutosPorId("PV");
            mostrarProdutosPorId("PM");
            mostrarProdutosPorId("PCA");
            mostrarProdutosPorId("PKI");
            mostrarProdutosPorId("PKA");
            mostrarProdutosPorId("PL");
        } else {
            esconderProdutosPorId("PV");
            esconderProdutosPorId("PM");
            esconderProdutosPorId("PCA");
            esconderProdutosPorId("PKI");
            esconderProdutosPorId("PKA");
            esconderProdutosPorId("PL");
            
            if (texto.includes("var")) {
                mostrarProdutosPorId("PV");
            }

            if (texto.includes("mol")) {
                mostrarProdutosPorId("PM");
            }

            if (texto.includes("car")) {
                mostrarProdutosPorId("PCA");
            }

            if (texto.includes("isc")) {
                mostrarProdutosPorId("PKI");
            }

            if (texto.includes("anz")) {
                mostrarProdutosPorId("PKA");
            }

            if (texto.includes("lin")) {
                mostrarProdutosPorId("PL");
            }
        }

    }

    barraPesquisaCatalogo.addEventListener("input", (e) => debounce(pesquisarProdutos(e.target.value), 300));

    // Filtrando Produtos Por Botões

    function mostrarProdutosPorPreco(precoFiltradoUm, precoFiltradoDois, menorIgualQue) {

        if (menorIgualQue) {
            for (let i = 0; i < produtosDaLoja.length; i++) {

                if (precoFiltradoUm <= produtosDaLoja[i].preco && produtosDaLoja[i].preco <= precoFiltradoDois) {
                    document.getElementById(produtosDaLoja[i].id).style.display = "inline-flex"; 
                }
            }
        } else {
            for (let i = 0; i < produtosDaLoja.length; i++) {

                if (produtosDaLoja[i].preco > precoFiltradoDois) {
                    document.getElementById(produtosDaLoja[i].id).style.display = "inline-flex"; 
                }
            }
        }
    }

    function esconderProdutosPorPreco(precoFiltradoUm, precoFiltradoDois, menorIgualQue) {

        if (menorIgualQue) {
            for (let i = 0; i < produtosDaLoja.length; i++) {

                if (precoFiltradoUm <= produtosDaLoja[i].preco && produtosDaLoja[i].preco <= precoFiltradoDois) {
                    document.getElementById(produtosDaLoja[i].id).style.display = "none"; 
                }
            }
        } else {
            for (let i = 0; i < produtosDaLoja.length; i++) {

                if (produtosDaLoja[i].preco > precoFiltradoDois) {
                    document.getElementById(produtosDaLoja[i].id).style.display = "none"; 
                }
            }
        }
    }

    const filtroCategoriaVaras = document.getElementById("checkbox-categoria-varas");
    const filtroCategoriaMolinetes = document.getElementById("checkbox-categoria-molinetes");
    const filtroCategoriaCarretilhas = document.getElementById("checkbox-categoria-carretilhas");
    const filtroCategoriaKitIscas= document.getElementById("checkbox-categoria-kit-iscas")
    const filtroCategoriaLinhas = document.getElementById("checkbox-categoria-linhas");
    const filtroCategoriaAnzois = document.getElementById("checkbox-categoria-anzois");

    const filtroPrecoZeroCinquenta = document.getElementById("faixa-preco-zero-cinquenta");
    const filtroPrecoCinquentaCem = document.getElementById("faixa-preco-cinquenta-cem");
    const filtroPrecoCemCentoCinquenta = document.getElementById("faixa-preco-cem-cento-cinquenta");
    const filtroPrecoCentoCinquentaDuzentos = document.getElementById("faixa-preco-cento-cinquenta-duzentos");
    const filtroPrecoCemDuzentosTrezentos = document.getElementById("faixa-preco-duzentos-trezentos");
    const filtroPrecoMaisTrezentos = document.getElementById("faixa-preco-mais-trezentos");

    const filtroOrdenacaoMaisVendidos = document.getElementById("ordenacao-mais-vendidos");
    const filtroOrdenacaoMenoresPrecos = document.getElementById("ordenacao-menores-precos");
    const filtroOrdenacaoMelhorAvaliados = document.getElementById("ordenacao-melhor-avaliados");
    const filtroOrdenacaoLancamentos = document.getElementById("ordenacao-lancamentos");

    function filtrarProdutos() {

        if (!(filtroCategoriaVaras.checked == false && filtroCategoriaMolinetes.checked == false && filtroCategoriaCarretilhas.checked == false && filtroCategoriaKitIscas.checked == false && filtroCategoriaLinhas.checked == false && filtroCategoriaAnzois.checked == false)) {
            esconderProdutosPorId("PV");
            esconderProdutosPorId("PM");
            esconderProdutosPorId("PCA");
            esconderProdutosPorId("PKI");
            esconderProdutosPorId("PKA");
            esconderProdutosPorId("PL");
    

            if (filtroCategoriaVaras.checked == true) {
                mostrarProdutosPorId("PV");
            }

            if (filtroCategoriaMolinetes.checked == true) {
                mostrarProdutosPorId("PM");
            }

            if (filtroCategoriaCarretilhas.checked == true) {
                mostrarProdutosPorId("PCA");
            }

            if (filtroCategoriaKitIscas.checked == true) {
                mostrarProdutosPorId("PKA");
            }

            if (filtroCategoriaAnzois.checked == true) {
                mostrarProdutosPorId("PKA");
            }

            if (filtroCategoriaLinhas.checked == true) {
                mostrarProdutosPorId("PL");
            }
        }

        if (!(filtroPrecoZeroCinquenta.checked == false && filtroPrecoCinquentaCem.checked == false && filtroPrecoCemCentoCinquenta.checked == false && filtroPrecoCentoCinquentaDuzentos.checked == false && filtroPrecoCemDuzentosTrezentos.checked == false && filtroPrecoMaisTrezentos.checked == false)) {
            esconderProdutosPorPreco(0, 50, true);
            esconderProdutosPorPreco(50, 100, true);
            esconderProdutosPorPreco(100, 150, true);
            esconderProdutosPorPreco(150, 200, true);
            esconderProdutosPorPreco(200, 300, true);
            esconderProdutosPorPreco(undefined, 300, false);

            if (filtroPrecoZeroCinquenta.checked == true) {
                mostrarProdutosPorPreco(0, 50, true);
            }

            if (filtroPrecoCinquentaCem.checked == true) {
                mostrarProdutosPorPreco(50, 100, true);
            }

            if (filtroPrecoCemCentoCinquenta.checked == true) {
                mostrarProdutosPorPreco(100, 150, true);
            }

            if (filtroPrecoCentoCinquentaDuzentos.checked == true) {
                mostrarProdutosPorPreco(150, 200, true);
            }

            if (filtroPrecoCemDuzentosTrezentos.checked == true) {
                mostrarProdutosPorPreco(200, 300, true);
            }

            if (filtroPrecoMaisTrezentos.checked == true) {
                mostrarProdutosPorPreco(undefined, 300, false);
            }
        }

        if (filtroCategoriaVaras.checked == false && filtroCategoriaMolinetes.checked == false && filtroCategoriaCarretilhas.checked == false && filtroCategoriaKitIscas.checked == false && filtroCategoriaLinhas.checked == false && filtroCategoriaAnzois.checked == false && filtroPrecoZeroCinquenta.checked == false && filtroPrecoCinquentaCem.checked == false && filtroPrecoCemCentoCinquenta.checked == false && filtroPrecoCentoCinquentaDuzentos.checked == false && filtroPrecoCemDuzentosTrezentos.checked == false && filtroPrecoMaisTrezentos.checked == false) {
            mostrarProdutosPorId("PV");
            mostrarProdutosPorId("PM");
            mostrarProdutosPorId("PCA");
            mostrarProdutosPorId("PKI");
            mostrarProdutosPorId("PKA");
            mostrarProdutosPorId("PL");
        }
    }

    console.log(document.getElementById(produtosDaLoja[produtosDaLoja.findIndex(produto => 0 <= produto.preco && produto.preco <= 50)].id))
    
    filtroCategoriaVaras.addEventListener("change", filtrarProdutos);
    filtroCategoriaMolinetes.addEventListener("change", filtrarProdutos);
    filtroCategoriaCarretilhas.addEventListener("change", filtrarProdutos);
    filtroCategoriaKitIscas.addEventListener("change", filtrarProdutos);
    filtroCategoriaLinhas.addEventListener("change", filtrarProdutos);
    filtroCategoriaAnzois.addEventListener("change", filtrarProdutos);

    filtroPrecoZeroCinquenta.addEventListener("change", filtrarProdutos);
    filtroPrecoCinquentaCem.addEventListener("change", filtrarProdutos);
    filtroPrecoCemCentoCinquenta.addEventListener("change", filtrarProdutos);
    filtroPrecoCentoCinquentaDuzentos.addEventListener("change", filtrarProdutos);
    filtroPrecoCemDuzentosTrezentos.addEventListener("change", filtrarProdutos);
    filtroPrecoMaisTrezentos.addEventListener("change", filtrarProdutos);
}
