// 1. Sélection des éléments du DOM
const body = document.querySelector("#colorBody");
const colorCode = document.querySelector("#colorCode");
const btnGenerate = document.querySelector("#btnGenerate");
const btnCopy = document.querySelector("#btnCopy");
const copyHint = document.querySelector("#copyHint");

// 2. Génère un nombre entier aléatoire entre 0 et 255
function randomChannel() {
  return Math.floor(Math.random() * 256);
}

// 3. Convertit un nombre (0-255) en deux caractères hexadécimaux
function toHex(channel) {
  return channel.toString(16).padStart(2, "0");
}

// 4. Calcule la luminosité perçue d'une couleur RGB (formule standard)
//    et renvoie "clair" ou "foncé" pour savoir quel texte poser dessus.
function getLuminance(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

// 5. Génère une couleur, met à jour le fond, le texte et le code affiché
function generateColor() {
  const r = randomChannel();
  const g = randomChannel();
  const b = randomChannel();

  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();

  body.style.backgroundColor = hex;
  colorCode.textContent = hex;

  //  adapter la couleur du texte selon la luminosité du fond
  const luminance = getLuminance(r, g, b);
  body.style.color = luminance > 150 ? "#0f172a" : "#f1f5f9";

  // On efface le message de copie précédent si on regénère une couleur
  copyHint.textContent = "";
}

// 6. Copie le code hexadécimal affiché dans le presse-papiers
async function copyColorCode() {
  try {
    await navigator.clipboard.writeText(colorCode.textContent);
    copyHint.textContent = "Code copié !";
  } catch (error) {
    copyHint.textContent = "Impossible de copier, sélectionne le code manuellement.";
  }
}

// 7. Écouteurs d'événements
btnGenerate.addEventListener("click", generateColor);
btnCopy.addEventListener("click", copyColorCode);

// 8. Couleur initiale au chargement de la page
generateColor();