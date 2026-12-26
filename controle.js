// Mode sombre / clair, mémorisé dans le navigateur
const boutonTheme = document.getElementById("theme");

function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  boutonTheme.textContent = sombre ? "Mode clair" : "Mode sombre";
}

appliquerTheme(localStorage.getItem("theme") === "sombre");

boutonTheme.addEventListener("click", () => {
  const sombre = !document.body.classList.contains("sombre");
  appliquerTheme(sombre);
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});

// Animation des compétences quand la section devient visible
const barres = document.querySelectorAll("progress");

function animer(barre) {
  const cible = barre.value;
  let niveau = 0;
  barre.value = 0;
  const minuteur = setInterval(() => {
    niveau += 1;
    barre.value = niveau;
    if (niveau >= cible) clearInterval(minuteur);
  }, 15);
}

const observateur = new IntersectionObserver((entrees) => {
  if (entrees[0].isIntersecting) {
    barres.forEach(animer);
    observateur.disconnect();
  }
});

observateur.observe(document.getElementById("competences"));

// Bouton retour en haut
const boutonHaut = document.getElementById("haut");

window.addEventListener("scroll", () => {
  boutonHaut.hidden = window.scrollY < 400;
});

boutonHaut.addEventListener("click", () => window.scrollTo({ top: 0 }));

// Validation du formulaire de contact
const formulaire = document.getElementById("formulaire");
const nom = document.getElementById("nom");
const email = document.getElementById("email");
const message = document.getElementById("message");

function verifier(champ, valide, texte) {
  document.getElementById(`erreur-${champ.id}`).textContent = valide ? "" : texte;
  champ.classList.toggle("invalide", !valide);
  return valide;
}

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  const resultats = [
    verifier(nom, nom.value.trim().length >= 3, "Au moins 3 caractères."),
    verifier(email, /^\S+@\S+\.\S+$/.test(email.value), "E-mail invalide."),
    verifier(message, message.value.trim().length >= 10, "Au moins 10 caractères.")
  ];

  if (resultats.every(Boolean)) {
    const corps = `${message.value}\n\n${nom.value} (${email.value})`;
    window.location.href = `mailto:votre.email@example.com?subject=Contact depuis mon CV&body=${encodeURIComponent(corps)}`;
  }
});