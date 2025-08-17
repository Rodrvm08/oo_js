function animal(nome, especie) {
    this.nome = nome;
    this.especie = especie;
}

function tigre (nome, especie, familia, genero) {
    animal.call(this, nome, especie);
    this.familia = familia;
    this.genero = genero;
}

function urso (nome, especie, familia, genero) {
    animal.call(this, nome, especie);
    this.familia = familia;
    this.genero = genero;
}

function hippo (nome, especie, familia, genero) {
    animal.call(this, nome, especie);
    this.familia = familia;
    this.genero = genero;
}

const tigre1 = new tigre("Tigre de bengala", "P. tigris", "felidae", "panthera");
const urso1 = new urso ("Urso de kodiak", "U. arctos", "ursidae", "ursus");
const hippo1 = new hippo("Hipopótamo do nilo", "H. amphibius", "Hippopotamidae", "hippopotamus");

console.log(tigre1);
console.log(urso1);
console.log(hippo1);