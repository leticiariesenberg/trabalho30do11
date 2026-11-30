const express = require("express");
const app = express();
app.use(express.json());

let produtos = [
    { id: 1, nome: "Dom Aurudo", descricao: "Livro de AnnaJulia", preco: 29.99, estoque: 10},
    { id: 2, nome: "Não sei", descricao: "Livro de José", preco: 39.99, estoque: 5},
    { id: 3, nome: "aiii", descricao: "Livro de leanderson", preco: 49.99, estoque: 8}
]

let proximoId = 4;  

app.get("/produtos", (req, res) => { 
    res.status(200).json(produtos);
});

 app.get("/produtos/:id", (req, res) => {
        let id = Number(req.params.id);  
        let posicao = -1;              
    
        for (let i = 0; i < produtos.length; i++) { 
            if (produtos[i].id === id) {           
                posicao = i;                      
                break;                         
            }
        }
    
        if (posicao !== -1) {                      
            res.status(200).json(produtos[posicao]); 
        } else {                                
            res.status(404).json({ mensagem: "Produto não encontrado" }); // responde 404
        }
    });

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
    console.log("Api rodando em http://localhost:3000")
});
