/*const jmeno="Adam";
let student = true;
let cisla = [1, 2, 3, 4, 5, 6];

console.log("Moje jméno je " + jmeno);

const dovednosti = ["HTML", "CSS", "JavaScript", "ArcGIS"]

// Document Object Model DOM: window.location
const seznam = document.getElementById("mujseznam")

for (let prvek of dovednosti){
    console.log(prvek)
    const polozka = document.createElement("li")
    polozka.textContent = prvek
    seznam.append(polozka)
}
*/
const button = document.getElementById("bgButton");
const box = document.querySelector(".rounder-rectangle");
const header2 = document.querySelectorAll(".bp-nadpis");
const header = document.querySelector("h1");
console.log(header2);

button.addEventListener("click", function () {
    document.body.classList.toggle("dark-bg");
    box.classList.toggle("second-color");
    header2.forEach(h2 => {
        h2.classList.toggle("dark-mode");
    });
    header.classList.toggle("dark-mode");
});