let nome = "Dryl";
let xp = 0;

// Laço de repetição: o herói ganha XP em 15 batalhas
for (let batalha = 1; batalha <= 15; batalha++) {
  xp += 500;
}

// Estrutura de decisão: classifica o nível pelo XP final
let nivel;

if (xp < 1000) {
  nivel = "Ferro";
} else if (xp <= 2000) {
  nivel = "Bronze";
} else if (xp <= 5000) {
  nivel = "Prata";
} else if (xp <= 7000) {
  nivel = "Ouro";
} else if (xp <= 8000) {
  nivel = "Platina";
} else if (xp <= 9000) {
  nivel = "Ascendente";
} else if (xp <= 10000) {
  nivel = "Imortal";
} else {
  nivel = "Radiante";
}

console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);