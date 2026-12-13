// Este projeto foi inspirado nas séries The Vampire Diaries e The Originals, adaptando o desafio do herói para esse universo.
// Crio uma nova lista (vetor) com personagens das séries, incluindo Freya, Vincent, os Originais, lobos, híbridos e Marcel no topo.
const personagens = [
  { nome: "Mason Lockwood", especie: "Lobisomem", poder: "Força lupina e instinto selvagem na lua cheia", xp: 900 },
  { nome: "Tyler Lockwood", especie: "Híbrido (Lobisomem/Vampiro)", poder: "Força de híbrido e transformação controlada", xp: 1500 },
  { nome: "Hayley Marshall", especie: "Híbrida (Lobisomem/Vampira)", poder: "Força de híbrida alfa e agilidade sobrenatural", xp: 3900 },
  { nome: "Finn Mikaelson", especie: "Vampiro Original", poder: "Imortalidade original e força primordial", xp: 5600 },
  { nome: "Rebekah Mikaelson", especie: "Vampira Original", poder: "Imortalidade original, força e compulsão vampírica", xp: 6500 },
  { nome: "Kol Mikaelson", especie: "Vampiro Original", poder: "Imortalidade original e domínio de feitiços antigos", xp: 7400 },
  { nome: "Vincent Griffith", especie: "Bruxo", poder: "Magia ancestral de Nova Orleans, rituais e feitiços de contenção", xp: 8400 },
  { nome: "Elijah Mikaelson", especie: "Vampiro Original", poder: "Imortalidade original, força brutal e combate letal", xp: 9100 },
  { nome: "Freya Mikaelson", especie: "Bruxa Original", poder: "Magia ancestral milenar, feitiços de ligação e canalização", xp: 9600 },
  { nome: "Dahlia", especie: "Bruxa", poder: "Magia negra ancestral vinculada e enorme poder arcano", xp: 9900 },
  { nome: "Niklaus Mikaelson", especie: "Híbrido Original", poder: "Imortalidade original, força de híbrido e maldição quebrada", xp: 11500 },
  { nome: "Marcel Gerard", especie: "Vampiro Original Aprimorado", poder: "Veneno mortal para Originais, força extrema e imortalidade aprimorada", xp: 14000 }
];

// Uso um laço de repetição "for" para percorrer todos os personagens da lista sem repetir código manualmente.
for (let i = 0; i < personagens.length; i++) {
  // Guardo o nome do personagem atual na variável "nome".
  let nome = personagens[i].nome;

  // Guardo o que o personagem é (lobo, híbrido, Original, bruxo/bruxa, Original aprimorado) na variável "especie".
  let especie = personagens[i].especie;

  // Guardo o poder principal do personagem na variável "poder".
  let poder = personagens[i].poder;

  // Guardo a quantidade de XP do personagem na variável "xp".
  let xp = personagens[i].xp;

  // Crio a variável "nivel" vazia para receber o resultado da estrutura de decisão.
  let nivel = "";

  // Verifico se o XP é menor que 1000 usando o operador menor que (<).
  if (xp < 1000) {
    // Atribuo o nível "Ferro" quando o XP fica abaixo de 1000.
    nivel = "Ferro";
  } else if (xp >= 1001 && xp <= 2000) {
    // Uso o operador "E" (&&) para verificar se o XP está entre 1001 e 2000.
    nivel = "Bronze";
  } else if (xp >= 2001 && xp <= 5000) {
    // Verifico se o XP está entre 2001 e 5000.
    nivel = "Prata";
  } else if (xp >= 5001 && xp <= 7000) {
    // Verifico se o XP está entre 5001 e 7000 para o nível Ouro.
    nivel = "Ouro";
  } else if (xp >= 7001 && xp <= 8000) {
    // Verifico se o XP está entre 7001 e 8000 para o nível Platina.
    nivel = "Platina";
  } else if (xp >= 8001 && xp <= 9000) {
    // Verifico se o XP está entre 8001 e 9000 para o nível Ascendente.
    nivel = "Ascendente";
  } else if (xp >= 9001 && xp <= 10000) {
    // Verifico se o XP está entre 9001 e 10000 para o nível Imortal.
    nivel = "Imortal";
  } else {
    // Se o XP for maior que 10000 (como Klaus e Marcel), o personagem alcança o nível Radiante.
    nivel = "Radiante";
  }

  // Mostro no console a mensagem final com o nome do personagem, sua classificação, poder e nível.
  console.log(`O Herói de nome **${nome}** (${especie} | Poder: ${poder} | XP: ${xp}) está no nível de **${nivel}**`);
}

