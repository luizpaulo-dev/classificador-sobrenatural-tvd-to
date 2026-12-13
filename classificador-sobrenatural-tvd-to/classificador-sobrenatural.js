// ============================================================================
// Classificador Sobrenatural (TVD & The Originals)
// Desafio de lógica de programação em JavaScript (inspirado nos desafios da DIO)
// Nota de organização: Este código utiliza indentação (recuo com espaços) para
// deixar visualmente claro o que está dentro de cada bloco (for, if, else if e else).
// ============================================================================

// Lista (array) de personagens com nome, espécie, poder principal e XP
const personagens = [
  {
    nome: "Marcel Gerard",
    especie: "Vampiro Original Aprimorado",
    poder: "Força e velocidade aprimoradas, mordida fatal para Originais",
    xp: 12500
  },
  {
    nome: "Freya Mikaelson",
    especie: "Bruxa Original",
    poder: "Magia ancestral e canalização de poder",
    xp: 11800
  },
  {
    nome: "Vincent Griffith",
    especie: "Bruxo",
    poder: "Alta magia, feitiços de contenção e rituais",
    xp: 11200
  },
  {
    nome: "Niklaus Mikaelson",
    especie: "Híbrido Original",
    poder: "Força híbrida, lobisomem e vampiro Original",
    xp: 10900
  },
  {
    nome: "Elijah Mikaelson",
    especie: "Vampiro Original",
    poder: "Força Original, combate corpo a corpo e imortalidade",
    xp: 9400
  },
  {
    nome: "Rebekah Mikaelson",
    especie: "Vampira Original",
    poder: "Força Original e resistência sobrenatural",
    xp: 8500
  },
  {
    nome: "Hayley Marshall",
    especie: "Híbrida",
    poder: "Agilidade de lobo e força híbrida",
    xp: 6800
  },
  {
    nome: "Jackson Kenner",
    especie: "Lobisomem",
    poder: "Força de alcateia e transformação lunar",
    xp: 3900
  },
  {
    nome: "Tyler Lockwood",
    especie: "Híbrido",
    poder: "Força híbrida e instinto de lobo",
    xp: 1850
  },
  {
    nome: "Matt Donovan",
    especie: "Humano",
    poder: "Resistência humana e estratégia",
    xp: 850
  }
];

// Laço de repetição 'for': percorre todos os personagens da lista automaticamente
for (let i = 0; i < personagens.length; i++) {
  // Variáveis locais obtidas do personagem atual (indentadas dentro do 'for')
  const nome = personagens[i].nome;
  const especie = personagens[i].especie;
  const poder = personagens[i].poder;
  const xp = personagens[i].xp;
  let nivel = "";

  // Estruturas de decisão com operadores de comparação e lógicos (<, >=, <=, &&)
  // (indentadas dentro do 'for', com suas instruções internas mais recuadas)
  if (xp < 1000) {
    nivel = "Ferro";
  } else if (xp >= 1001 && xp <= 2000) {
    nivel = "Bronze";
  } else if (xp >= 2001 && xp <= 5000) {
    nivel = "Prata";
  } else if (xp >= 5001 && xp <= 7000) {
    nivel = "Ouro";
  } else if (xp >= 7001 && xp <= 8000) {
    nivel = "Platina";
  } else if (xp >= 8001 && xp <= 9000) {
    nivel = "Ascendente";
  } else if (xp >= 9001 && xp <= 10000) {
    nivel = "Imortal";
  } else {
    nivel = "Radiante";
  }

  // Exibe o resultado final de cada personagem no console
  console.log(
    `Personagem: ${nome} | Espécie: ${especie} | Poder: ${poder} | XP: ${xp} | Nível: ${nivel}`
  );
}

Solução do desafio Classificador de Nível de Herói em JavaScript inspirada em The Vampire Diaries e The Originals, 
//aplicando variáveis, operadores lógicos, laço for, estruturas de decisão if/else 
//e indentação para classificar o nível dos personagens pelo XP.  