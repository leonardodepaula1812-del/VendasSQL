//Comunicação com o Banco de Dados - NO-SQL - JSON//

fetch('dados.json').then(resposta => resposta.json()).then(banco => {
    console.log(banco)

    //FRONT-END
    document.getElementById('imagem').innerHTML = banco[3].imagemProdutos.image001
    document.getElementById('vendedor').innerHTML = banco[1].vendedor.vend456
    document.getElementById('preco').innerHTML = banco[2].preco.preco789
    document.getElementById('produto').innerHTML = banco[0].produtos.prod123
    document.getElementById('cliente').innerHTML = banco[4].nomeClientes.cliente004


    document.getElementById('imagem2').innerHTML = banco[3].imagemProdutos.image002
    document.getElementById('vendedor2').innerHTML = banco[1].vendedor.vend457
    document.getElementById('preco2').innerHTML = banco[2].preco.preco790
    document.getElementById('produto2').innerHTML = banco[0].produtos.prod124
    document.getElementById('cliente2').innerHTML = banco[4].nomeClientes.cliente005


    document.getElementById('imagem3').innerHTML = banco[3].imagemProdutos.image003
    document.getElementById('vendedor3').innerHTML = banco[1].vendedor.vend458
    document.getElementById('preco3').innerHTML = banco[2].preco.preco791
    document.getElementById('produto3').innerHTML = banco[0].produtos.prod125
    document.getElementById('cliente3').innerHTML = banco[4].nomeClientes.cliente006

    document.getElementById('imagem4').innerHTML = banco[3].imagemProdutos.image004
    document.getElementById('vendedor4').innerHTML = banco[1].vendedor.vend459
    document.getElementById('preco4').innerHTML = banco[2].preco.preco792
    document.getElementById('produto4').innerHTML = banco[0].produtos.prod126
    document.getElementById('cliente4').innerHTML = banco[4].nomeClientes.cliente007

    document.getElementById('imagem5').innerHTML = banco[3].imagemProdutos.image005
    document.getElementById('vendedor5').innerHTML = banco[1].vendedor.vend460
    document.getElementById('preco5').innerHTML = banco[2].preco.preco793
    document.getElementById('produto5').innerHTML = banco[0].produtos.prod127
    document.getElementById('cliente5').innerHTML = banco[4].nomeClientes.cliente008

})