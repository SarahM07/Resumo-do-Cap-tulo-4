// Mensagem no console
console.log("Página carregada com sucesso!");

// Variáveis
let linguagem = "JavaScript";
let versao = "Capítulo 4";

// Exibindo informações no console
console.info("Linguagem estudada: " + linguagem);
console.info("Conteúdo: " + versao);

// Caixa de diálogo
alert("Bem-vindo ao resumo de JavaScript!");

// Função
function mostrarMensagem() {
    alert("JavaScript deixa as páginas interativas!");
}

// Chamando a função
mostrarMensagem();

// Arrays
let funcionalidades = [
    "Mensagens na tela",
    "Validação de formulários",
    "Menus dinâmicos",
    "Animações",
    "Cálculos"
];

// Exibindo elementos do array
console.log("Funcionalidades do JavaScript:");

// Loop
for (let i = 0; i < funcionalidades.length; i++) {

    console.log(funcionalidades[i]);

}

// Exemplo de condição
let nota = 8;

if (nota >= 7) {

    console.log("Aluno aprovado!");

} else {

    console.log("Aluno reprovado!");

}

// Exemplo usando prompt
let nome = prompt("Digite seu nome:");

console.log("Usuário digitou: " + nome);

// Exemplo usando confirm
let resposta = confirm("Você está gostando de JavaScript?");

if (resposta) {

    console.log("O usuário gosta de JavaScript!");

} else {

    console.log("O usuário não gosta de JavaScript!");

}