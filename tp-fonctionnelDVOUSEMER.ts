//Ce tp est à compilé en JavaScript avant d'être exécuté
console.log("Partie 1 — Fonctions Pures");
let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}

function increment(): number {
  counter++;
  return counter;
}

console.log("add(2, 3) =", add(2, 3));
console.log("add(2, 3) encore =", add(2, 3));

//Add étant une fontction pure, elle retourne toujours le meme resultat puet importe

//PARTIE:2 
const student = { name: "Léo", grade: 14 };

function updateGrade(student: { name: string; grade: number }, newGrade: number) {
  return { ...student, grade: newGrade };
}

const newStudent = updateGrade(student, 18);

console.log("Partie 2 — Immutabilité");
console.log("Ancien student:", student);
console.log("Nouveau student:", newStudent);
console.log();

//PARTIE:3
function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

const double = (x: number) => x * 2;

console.log("Partie 3 — Fonctions d’ordre supérieur");
console.log("applyNTimes(double, 3, 1) =", applyNTimes(double, 3, 1));
console.log();

//PARTIE:4
const numbers = [1, 2, 3, 4, 5, 6];

const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((acc, n) => acc + n, 0);

console.log("Partie 4.1 — Filtrer et transformer");
console.log("Somme attendue: 24 ->", result);
console.log();


const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);
const average = (arr: number[]) => sum(arr) / arr.length;
const product = (arr: number[]) => arr.reduce((a, b) => a * b, 1);

console.log("Partie 4.2 — Somme, moyenne et produit");
console.log("Somme =", sum(numbers));
console.log("Moyenne =", average(numbers));
console.log("Produit =", product(numbers));
console.log();



