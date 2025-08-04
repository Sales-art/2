let img;
let dicas = [
  "Essa série mistura elementos de ficção científica e fantasia em um desenho animado.",
  "É conhecida por sua trilha sonora original e inclusiva.",
  "O personagem principal tem uma gema rosa em seu umbigo.",
  "Ele é filho de uma humana e uma guerreira de cristal.",
  "Seu nome é o mesmo do título da série."
];
let dicaAtual = 0;
let input, botaoDica, botaoResponder;
let acertou = false;
let pontuacao = 5;

function preload() {
  img = loadImage("steve.jpg");
}

function setup() {
  createCanvas(700, 700);
  imageMode(CENTER);
  textAlign(CENTER, CENTER);

  // Input centralizado
  input = createInput();
  input.size(250);
  input.position(width / 2 - input.width / 2, height - 120);

  // Botão de responder
  botaoResponder = createButton("Responder");
  botaoResponder.position(width / 2 - 100, input.y + 40);
  botaoResponder.mousePressed(verificaResposta);

  // Botão de dica
  botaoDica = createButton("Pedir Dica");
  botaoDica.position(width / 2 + 55, input.y + 40);
  botaoDica.mousePressed(mostraDica);
}

function draw() {
  background('#ffe4f0');

  // Quadro da imagem
  fill(255);
  stroke(220);
  strokeWeight(3);
  rectMode(CENTER);
  rect(width / 2, 200, 320, 320, 40);
  image(img, width / 2, 200, 280, 280);

  // Legenda abaixo da imagem
  noStroke();
  fill(50);
  textSize(20);
  text("Que animação é essa?", width / 2, 400);

  // Mostrar dica
  if (dicaAtual > 0 && dicaAtual <= dicas.length) {
    fill(255, 255, 255, 230);
    stroke(200);
    rect(width / 2, 420, 620, 60, 12);
    fill(50);
    noStroke();
    textSize(16);
    text("Dica: " + dicas[dicaAtual - 1], width / 2, 420);
  }

  // Pontuação com rótulo
  fill('#ff66aa');
  stroke(255);
  strokeWeight(2);
  ellipse(width - 60, 60, 60);
  fill(255);
  noStroke();
  textSize(10);
  text("Pontos", width - 60, 40);
  textSize(20);
  text(pontuacao, width - 60, 65);

  // Mensagem de acerto
  if (acertou) {
    textSize(24);
    fill('#008800');
    text("Acertou! Steven Universe 💎", width / 2, 500);
  }
}

function mostraDica() {
  if (!acertou && dicaAtual < dicas.length) {
    dicaAtual++;
    pontuacao = constrain(5 - dicaAtual + 1, 1, 5);
  }
}

function verificaResposta() {
  let tentativa = input.value().trim().toLowerCase();
  if (tentativa === "steven universe") {
    acertou = true;
    input.attribute('disabled', '');
    botaoResponder.attribute('disabled', '');
    botaoDica.attribute('disabled', '');
  } else {
    alert("Resposta incorreta. Tente novamente!");
  }
}
