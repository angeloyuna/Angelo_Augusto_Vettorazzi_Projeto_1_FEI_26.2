var {produtosDaLoja} = await import("../storage.js");
var {atualizarProdutosDaLoja} = await import("../storage.js");

function adicionarProdutoParaLoja(idProduto, nomeProduto, descricaoProduto, precoProduto, botaoIdProduto, imgSrc, imgAlt, tipoProduto, estoqueProduto) {

    const produtosDaLojaAtuais = produtosDaLoja;
    
    let produto = {
        id: idProduto,
        nome: nomeProduto, 
        descricao: descricaoProduto,
        preco: precoProduto,
        botaoId: botaoIdProduto,
        imgFonte: imgSrc,
        imgTexto: imgAlt,
        tipo: tipoProduto,
        estoque: estoqueProduto
    };

    produtosDaLojaAtuais.push(produto);
    atualizarProdutosDaLoja(produtosDaLojaAtuais);
}

// Adicionando Varas de Pesca

if (produtosDaLoja.find(produto => produto.id === "PV001") == undefined) {

    adicionarProdutoParaLoja(
        "PV001",
        "Vara de Pesca M",
        "Vara de Pesca Medium (12 a 20 lb), adequada para a pesca de peixes de tamanho médio, 4kg a 7kg . Oferece grande versatilidade.",
        329.99,
        "vara-m",
        "../img/produtos/varaM.png",
        "Desenho de Vara de Pesca Medium",
        "vara",
        "5"  
    );
}


if (produtosDaLoja.find(produto => produto.id === "PV002") == undefined) {
    adicionarProdutoParaLoja(
        "PV002",
        "Vara de Pesca ML",
        "Vara de Pesca Medium Light (6 a 17 lb), adequada para a pesca de peixes de 2kg a 7kg. Equilíbrio entre sensibilidade e força.",
        239.99,
        "vara-ml",
        "../img/produtos/varaML.png",
        "Desenho de Vara de Pesca Medium Light",
        "vara",
        "5"
    );
}

if (produtosDaLoja.find(produto => produto.id === "PV003") == undefined) {
    adicionarProdutoParaLoja(
        "PV003",
        "Vara de Pesca L",
        "Vara de Pesca Light (4 a 10 lb), adequada para a pesca de peixes leves a médios. Permite arremessos suaves de iscas pequenas",
        139.99,
        "vara-l",
        "../img/produtos/varaL.png",
        "Desenho de Vara de Pesca Light",
        "vara",
        "5"
    );
}

if (produtosDaLoja.find(produto => produto.id === "PV004") == undefined) {
    adicionarProdutoParaLoja(
        "PV004",
        "Vara de Pesca UL",
        "Vara de Pesca Ultra Light (1 a 6 lb), adequada para a pesca de espécies muito pequenas (até 2kg). Sensibilidade com iscas ultraleves.",
        89.99,
        "vara-ul",
        "../img/produtos/varaUL.png",
        "Desenho de Vara de Pesca Ultra Light",
        "vara",
        "5"
    );
}

// Adicionando Molinetes

if (produtosDaLoja.find(produto => produto.id === "PM001") == undefined) {
    adicionarProdutoParaLoja(
        "PM001",
        "Molinete L",
        "Molinete adequado para a pesca de espécies pequenas, compatível com varas de libragem de 6 a 14 lb.",
        129.99,
        "molinete-l",
        "../img/produtos/molineteL.png",
        "Desenho de Molinete Light",
        "molinete",
        "3"
    );
}

if (produtosDaLoja.find(produto => produto.id === "PM002") == undefined) {
    adicionarProdutoParaLoja(
        "PM002",
        "Molinete UL",
        "Molinete adequado para a pesca de espécies muito pequenas, compatível com varas de libragem de 2 a 6 lb.",
        79.99,
        "molinete-ul",
        "../img/produtos/molineteUL.png",
        "Desenho de Molinete Ultra Light",
        "molinete",
        "3"
    );
}

// Adicionando Carretilhas


if (produtosDaLoja.find(produto => produto.id === "PCA001") == undefined) {
    adicionarProdutoParaLoja(
        "PCA001",
        "Carretilha Perfil Alto",
        "Carretilha adequada para a pesca de espécies de tamanhos maiores.",
        429.99,
        "carretilha-alto",
        "../img/produtos/carretilhaAlto.png",
        "Desenho de Carretihla de Perfil Alto",
        "carretilha",
        "3"
    );
}

if (produtosDaLoja.find(produto => produto.id === "PCA002") == undefined) {
    adicionarProdutoParaLoja(
        "PCA002",
        "Carretilha Perfil Baixo",
        "Carretilha adequada para a pesca de espécies de tamanhos pequenos a médios.",
        299.99,
        "carretilha-baixo",
        "../img/produtos/carretilhaBaixo.png",
        "Desenho de Carretihla de Perfil Baixo",
        "carretilha",
        "3"
    );
}


// Adicionado Kit de Iscas

if (produtosDaLoja.find(produto => produto.id === "PKI001") == undefined) {
    adicionarProdutoParaLoja(
        "PKI001",
        "Kit Iscas de Superfície",
        "20 Iscas Artificiais de Superfície, adequadas para a pesca de espécies presentes na flor d' água.",
        59.99,
        "kit-isca-superficie",
        "../img/produtos/iscaSuperficie.png",
        "Desenho de Isca Artificial de Superfície",
        "kit isca",
        "10"
    );
}

if (produtosDaLoja.find(produto => produto.id === "PKI002") == undefined) {
    adicionarProdutoParaLoja(
        "PKI002",
        "Kit Iscas de Meia-Água",
        "20 Iscas Artificiais de Meia-Água, adequadas para a pesca de espécies presentes em pequenas profundidades.",
        99.99,
        "kit-isca-meia-agua",
        "../img/produtos/iscaMeiaAgua.png",
        "Desenho de Isca Artificial de Meia-Água",
        "kit isca",
        "10"
    );
}

if (produtosDaLoja.find(produto => produto.id === "PKI003") == undefined) {
    adicionarProdutoParaLoja(
        "PKI003",
        "Kit Iscas de Fundo",
        "20 Iscas Artificiais de Fundo, adequadas para a pesca de espécies presentes em grandes profundidades.",
        99.99,
        "kit-isca-fundo",
        "../img/produtos/iscaFundo.png",
        "Desenho de Isca Artificial de Fundo",
        "kit isca",
        "10"
    );
}

// Adicionando Kit Anzóis

if (produtosDaLoja.find(produto => produto.id === "PKA001") == undefined) {
    adicionarProdutoParaLoja(
        "PKA001",
        "Kit Anzol Maruseigo",
        "20 Anzóis Maruseigos, adequados para pesca de grande variedade de peixes.",
        15.99,
        "kit-anzol-maruseigo",
        "../img/produtos/anzolMaruseigo.png",
        "Desenho de Anzol Maruseigo",
        "kit anzol",
        "10"
    );
}

if (produtosDaLoja.find(produto => produto.id === "PKA002") == undefined) {
    adicionarProdutoParaLoja(
        "PKA002",
        "Kit Anzol Circle Hook",
        "20 Anzóis Circle Hook, adequados para a pesca de espécies através da pescaria pesque e solte",
        19.99,
        "kit-anzol-circle-hook",
        "../img/produtos/anzolCircleHook.png",
        "Desenho de Anzol Circle Hook",
        "kit anzol",
        "10"
    );
}

// Adicionando Linhas de Pesca

if (produtosDaLoja.find(produto => produto.id === "PL001") == undefined) {
    adicionarProdutoParaLoja(
        "PL001",
        "Linha de Monofilamento",
        "150 metros de Linha de Monofilamento, possui grande versatilidade e elasticidade.",
        25.99,
        "cento-cinquenta-linha-monofilamento",
        "../img/produtos/linhaMonofilamento.png",
        "Desenho de Linha de Monofilamento",
        "linha de pesca",
        "10"
    );
}

if (produtosDaLoja.find(produto => produto.id === "PL002") == undefined) {
    adicionarProdutoParaLoja(
        "PL002",
        "Linha de Multifilamento",
        "150 metros de Linha de Multifilamento, alta sensibilidade com nenhuma elasticidade, várias fibras.",
        49.99,
        "cento-cinquenta-linha-multifilamento",
        "../img/produtos/linhaMultifilamento.png",
        "Desenho de Linha de Multifilamento",
        "linha de pesca",
        "10"
    );
}