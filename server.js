// git init => git touch server.js .gitignore => npm install express => npm install nodemon --save-dev
//ir para package.json, vá em scripts e coloca 

//Importando express
const express = require('express')

//Criando o servidor
const app = express();

app.use(express.json()) //Middleware fica entre a requisição e a resposta,ele interpreta em formato JSON

//Criando uma rota principal (/ )
//A estrutura é servidor.verbo("caminho", (req,res) => {função})
//req entra no servido, res sai do servidor

app.get("/", (req, res) => {
    res.send("API de filmes")
})

//Criando a porta
const PORT = 3000;

//Servidor(app), escute (listen) a nossa porta(PORT). E faça tal coisa: Mostre no localhost a nossa porta 3000
app.listen(PORT, () => {
    console.log(`A porta está rodando na porta http://localhost:${PORT}`)
})

//Criando um mini banco de dados,array de objetos [{}, {}, {}]

const filmes = [
    {
        id: 1,
        titulo: "Interestelar",
        genero: "Ficção",
    },
    {
        id: 2,
        titulo: "velozes e furiosos 5",
        genero: " ação",
    },

    {
        id: 3,
        titulo: "As branquelas",
        genero: "Comédia",
    }
];

//Criando uma rota para mostrar os filmes
app.get("/filmes", (req, res)=> {
    res.json(filmes)
})

//-------------- Parâmetros de rotas

// O ID vem da URL, e vem como string, tem que converter para number

app.get( "/filmes/:id", (req,res) => {

    const idRecebido = Number(req.params.id);  // Recebe e transforma string para number

    const filmeEncontrado = filmes.find(
        (filmes) => filmes.id === idRecebido  ); // Metodo find para encontrar o id do filme

    // Retorne em formato JSON
    res.json(filmeEncontrado);

} )

//---------------Criar um novo filme

app.post("/filmes", (req,res) => {
//Adiconando um objeto no final do array filmes

filmes.push(req.body) //Adicione o filme no final da array
res.send("Filme cadastrado com sucesso!") //Envia uma mensagem confirmando o cadastro

})
//----- Testar no postman