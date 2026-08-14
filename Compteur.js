// 1. Sélection des éléments du DOM dont on a besoin
const counterValue = document.querySelector("#counterValue");
const btnIncrement = document.querySelector("#btnIncrement");
const btnDecrement = document.querySelector("#btnDecrement");
const btnReset = document.querySelector("#btnReset");

// 2. État de l'application : une seule source de vérité
let count = 0;

// 3. Fonction qui met à jour l'affichage à partir de l'état
function renderCounter() {
  counterValue.textContent = count;

  // On retire les anciennes classes de signe avant d'ajouter la bonne
  counterValue.classList.remove("is-positive", "is-negative", "is-zero");

  if (count > 0) {
    counterValue.classList.add("is-positive");
  } else if (count < 0) {
    counterValue.classList.add("is-negative");
  } else {
    counterValue.classList.add("is-zero");
  }
}

// 4. Écouteurs d'événements : chaque bouton modifie l'état puis redessine
btnIncrement.addEventListener("click", () => {
  count += 1;
  renderCounter();
});

btnDecrement.addEventListener("click", () => {
  count -= 1;
  renderCounter();
});

btnReset.addEventListener("click", () => {
  count = 0;
  renderCounter();
});

// 5. Affichage initial au chargement de la page
renderCounter();