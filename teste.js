// 1️⃣ forEach — Exibição simples
const nomes = ["Ana", "Carlos", "Bruna", "Diego"];

nomes.forEach(nome => {
  console.log(`Nome: ${nome}`);
});


// 2️⃣ forEach — Cálculo com efeito colateral
const numerosDobro = [2, 4, 6, 8];

numerosDobro.forEach(numero => {
  console.log(numero * 2);
});


// 3️⃣ map — Transformação de dados
const numerosQuadrado = [1, 2, 3, 4, 5];

const quadrados = numerosQuadrado.map(numero => numero ** 2);

console.log(quadrados);


// 4️⃣ map — Preparando dados para React
const alunos = ["João", "Maria", "Pedro"];

const alunosFormatados = alunos.map(nome => ({
  nome,
  ativo: true
}));

console.log(alunosFormatados);


// 5️⃣ filter — Filtrando números
const numerosFiltro = [10, 15, 20, 25, 30];

const maioresQue20 = numerosFiltro.filter(numero => numero > 20);

console.log(maioresQue20);


// 6️⃣ filter — Caso real de React
const tarefas = [
  { id: 1, titulo: "Estudar JS", concluida: true },
  { id: 2, titulo: "Praticar React", concluida: false },
  { id: 3, titulo: "Fazer exercícios", concluida: true }
];

const tarefasConcluidas = tarefas.filter(
  tarefa => tarefa.concluida
);

console.log(tarefasConcluidas);


// 7️⃣ reduce — Soma simples
const valores = [10, 20, 30, 40];

const total = valores.reduce(
  (acumulador, valor) => acumulador + valor,
  0
);

console.log(total);


// 8️⃣ reduce — Contador
const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];

const contagem = frutas.reduce((acumulador, fruta) => {
  acumulador[fruta] = (acumulador[fruta] || 0) + 1;
  return acumulador;
}, {});

console.log(contagem);


// 9️⃣ Desafio — filter + map
const produtos = [
  { nome: "Notebook", preco: 3500 },
  { nome: "Mouse", preco: 80 },
  { nome: "Teclado", preco: 150 }
];

const produtosCaros = produtos
  .filter(produto => produto.preco > 100)
  .map(produto => produto.nome);

console.log(produtosCaros);


// 🔟 Desafio React Mentality — Qual usar?

// a) Renderizar uma lista na tela → map
const usuarios = [
  { id: 1, nome: "Ana", ativo: true },
  { id: 2, nome: "Carlos", ativo: false }
];

usuarios.map(usuario => (
  console.log(usuario.nome)
));

// b) Somar o total de um carrinho → reduce
const carrinho = [
  { produto: "Mouse", preco: 80 },
  { produto: "Teclado", preco: 150 }
];

const totalCarrinho = carrinho.reduce(
  (soma, item) => soma + item.preco,
  0
);

console.log(totalCarrinho);

// c) Exibir apenas itens ativos → filter
const ativos = usuarios.filter(
  usuario => usuario.ativo
);

console.log(ativos);

// d) Apenas executar um console.log para cada item → forEach
usuarios.forEach(usuario => {
  console.log(usuario.nome);
});