export type GrupaGalerii = {
  tytul: string;
  obrazy: string[];
};

const zdjecie = (numer: number) =>
  `/images/galeria/galeria-${String(numer).padStart(2, "0")}.jpg`;

// Kolejność grup i numerów w tablicach = kolejność na stronie "Realizacje".
export const galeria: GrupaGalerii[] = [
  {
    tytul: "Sieci wodociągowe",
    obrazy: [37, 34, 35, 18].map(zdjecie),
  },
  {
    tytul: "Kanalizacja i przepompownie",
    obrazy: [12, 19, 20, 11, 30, 31, 9, 32, 15, 36].map(zdjecie),
  },
  {
    tytul: "Zbiorniki retencyjne",
    obrazy: [1, 4, 6, 7, 10, 13, 14, 16, 17].map(zdjecie),
  },
  {
    tytul: "Stacja uzdatniania wody",
    obrazy: [21, 22, 23, 24, 25, 26, 27, 28, 29].map(zdjecie),
  },
];
