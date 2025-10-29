const words = [
  { word: "panetone", clue: "Tem no natal" },
  { word: "areia", clue: "Tem na praia" },
  { word: "poste", clue: "Tem na rua" },
  { word: "capacete", clue: "Motoboy usa" },
  { word: "Guepardo", clue: "Animal" },
  { word: "Portugal", clue: "Pais" },
  { word: "Antarida", clue: "Continente" },
  { word: "Caderno", clue: "Tem na escola" },
  { word: "Dinossauro", clue: "Foi extinto" },
  { word: "xtudo", clue: "Lanche" },
  { word: "som", clue: "tem no carro" },
  { word: "rosquinha", clue: "tem na padraria" },
  { word: "bruxa", clue: "Halloween" },
  { word: "bagagem", clue: "O que tem no aviao" },
  { word: "eucalipto", clue: "Madeira" },
  { word: "nike", clue: "Marca" },
  { word: "fifa", clue: "jogo" },
  { word: "teclado", clue: "periferico" },
  { word: "tomate", clue: "fruta" },
   { word: "carrinho de golf", clue: "Automóvel esportivo" },
  ];

export default function getWord() {
  const index = Math.floor(Math.random() * words.length);
  return words[index];
}
