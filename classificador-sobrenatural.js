/**
 * Classificador de Nível de Herói — tema sobrenatural
 *
 * Desafio de lógica de programação da DIO em JavaScript.
 * Classifica cada personagem pelo XP usando variáveis, operadores,
 * estruturas de decisão e laço de repetição.
 */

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

function definirNivel(xp) {
  if (xp <= 1000) return "Ferro";
  if (xp <= 2000) return "Bronze";
  if (xp <= 5000) return "Prata";
  if (xp <= 7000) return "Ouro";
  if (xp <= 8000) return "Platina";
  if (xp <= 9000) return "Ascendente";
  if (xp <= 10000) return "Imortal";
  return "Radiante";
}

for (const personagem of personagens) {
  const nivel = definirNivel(personagem.xp);

  console.log(
    `Personagem: ${personagem.nome} | Espécie: ${personagem.especie} | Poder: ${personagem.poder} | XP: ${personagem.xp} | Nível: ${nivel}`,
  );
}
