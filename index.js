const express = require("express");
const app = express();
app.use(express.json());

let produtos = [
    { id: 1, nome: "Dom Aurudo", descricao: "Livro de AnnaJulia", preco: 29.99, estoque: 10},
    { id: 2, nome: "Não sei", descricao: "Livro de José", preco: 39.99, estoque: 5},
    { id: 3, nome: "aiii", descricao: "Livro de leanderson", preco: 49.99, estoque: 8}
]

let proximoId = 4;  

console.log(produtos);

app.get("/produtos/:id", (req, res) => { 
let id = Number(req.params.id);
let posicao = -1;
for (let i = 0; i < produtos.length; i++){
    if (produtos[i].id === id) {
        posicao = i;
        break;
    }
}
if (posicao !== -1) {
    res.status(200).json(produtos[posicao]);
} else {
    res.status(404).json({mensagem: "produto n encontrado"});
}
});
    
    
    // BUSCAR: GET em /produtos/2, /produtos/3... (:id = o número que vem na rota)
    app.get("/produtos/:id", (req, res) => {
        let id = Number(req.params.id);   // pega o id da rota e transforma em número
        let posicao = -1;                 // -1 = ainda não achei
    
        for (let i = 0; i < produtos.length; i++) {  // passa por cada produto
            if (produtos[i].id === id) {             // é este o produto?
                posicao = i;                       // guarda a posição dele no array
                break;                             // achei! para o for
            }
        }
    
        if (posicao !== -1) {                      // achou?
            res.status(200).json(produtos[posicao]); // responde 200 com o produto
        } else {                                   // não achou:
            res.status(404).json({ mensagem: "Produto não encontrado" }); // responde 404
        }
    });

    app.get("/produtos/:id1/:id2", (req, res)=>{
        let id1 = Number(req.params.id1)
        let id2 = Number(req.params.id2)
        let posicao1 = -1
        let posicao2 = -1

        for(let i = 0; i < produtos.length; i++){
            if (produtos[i].id === id1){
                posicao1 = i;
            }
        }
         for(let i = 0; i < produtos.length; i++){
            if (produtos[i].id === id2){
                posicao2 = i;
            }
        }

        if(posicao1 !== -1 && posicao2 !== -1){
            res.status(200).json([produtos[posicao1], produtos[posicao2]])
        }
        else{
            res.status(404).json({"ERROR":"ID NÃO ENCONTRADO"})
        }
        
        

    })

    app.post ("/produtos", (req, res) => {
        let novoproduto = {
            id: proximoId,
            nome: req.body.nome,
            descricao: req.body.descricao,
            preco: req.body.preco,
            estoque: req.body.estoque
        };
        proximoId++;
        produtos.push(novoproduto);
        res.status(201).json(novoproduto);
    });



    app.put("/produtos/:id", (req, res) => {
    let id = Number(req.params.id);
    let posicao = -1;
    for (let i = 0; i < produtos.length; i++){
        if (produtos[i].id === id) {
            posicao = i;
            break;
        }
    }
    if (posicao !== -1) {
        produtos[posicao].nome = req.body.nome;
        produtos[posicao].descricao = req.body.descricao;
        produtos[posicao].preco = req.body.preco;
        produtos[posicao].estoque = req.body.estoque;
        res.status(200).json(produtos[posicao]);
    } else {
        res.status(404).json({mensagem: "produto não encontrado"});
    }


});

    app.delete("/produtos/:id", (req, res) => {
        let id = Number(req.params.id);
        let posicao = -1;
        for (let i = 0; i < produtos.length; i++) {
            if (produtos[i].id === id) {
                posicao = i;
                break
            }
        }  
        if (posicao !== -1) {
            produtos.splice(posicao, 1);
            res.status(200).json({ mensagem: "Produto removido" });
        } else {
            res.status(404).json({ mensagem: "Produto não encontrado" });
        }
    })

        app.listen(3000, () => {
      console.log("API rodando em http://localhost:3000");
    });