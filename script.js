document.documentElement.classList.add('js');

// Menu (tablette et téléphone)
const boutonMenu = document.querySelector('.nav-menu');
const menu = document.getElementById('menu');
function basculerMenu(ouvert) {
  menu.classList.toggle('ouvert', ouvert);
  boutonMenu.setAttribute('aria-expanded', ouvert);
}
boutonMenu.addEventListener('click', () => basculerMenu(!menu.classList.contains('ouvert')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) basculerMenu(false); });

// Passeport : fermé au départ, il s'ouvre au survol, au toucher ou au clavier
const passeport = document.querySelector('.passeport');
const couverture = document.querySelector('.couverture');
let ouvertDepuis = 0;
function basculerPasseport(ouvert) {
  passeport.classList.toggle('ferme', !ouvert);
  couverture.setAttribute('aria-expanded', ouvert);
  if (ouvert) ouvertDepuis = Date.now();
}
basculerPasseport(false);
// L'animation n'est activée qu'après, pour ne pas voir la page se fermer au chargement
requestAnimationFrame(() => requestAnimationFrame(() => passeport.classList.add('anime')));
couverture.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse' && passeport.classList.contains('ferme')) basculerPasseport(true);
});
couverture.addEventListener('click', () => {
  // Un clic juste après l'ouverture au survol ne doit pas refermer le passeport
  if (!passeport.classList.contains('ferme') && Date.now() - ouvertDepuis < 800) return;
  basculerPasseport(passeport.classList.contains('ferme'));
});

// Carte : une seule bulle ouverte à la fois
const etapes = document.querySelectorAll('.etape');
function ouvrirBulle(choisie) {
  etapes.forEach((etape) => {
    const ouverte = etape === choisie && etape.getAttribute('aria-expanded') === 'false';
    etape.setAttribute('aria-expanded', ouverte);
    document.getElementById(etape.getAttribute('aria-controls')).hidden = !ouverte;
  });
}
etapes.forEach((etape) => {
  etape.addEventListener('click', () => ouvrirBulle(etape));
  document.getElementById(etape.getAttribute('aria-controls'))
    .querySelector('.bulle-fermer')
    .addEventListener('click', () => { ouvrirBulle(null); etape.focus(); });
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.etape, .bulle')) ouvrirBulle(null);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { ouvrirBulle(null); basculerMenu(false); }
});

// Formulaire : GitHub Pages n'a pas de serveur, le message part donc
// depuis la messagerie de la personne qui écrit.
const ouvrir = document.getElementById('ouvrir-formulaire');
const formulaire = document.getElementById('formulaire');
const etat = document.getElementById('etat');
function basculerFormulaire(ouvert) {
  formulaire.hidden = !ouvert;
  ouvrir.setAttribute('aria-expanded', ouvert);
  (ouvert ? document.getElementById('expediteur') : ouvrir).focus();
}
ouvrir.addEventListener('click', () => basculerFormulaire(formulaire.hidden));
document.getElementById('fermer-formulaire').addEventListener('click', () => basculerFormulaire(false));
formulaire.addEventListener('submit', (e) => {
  e.preventDefault();
  const adresse = document.getElementById('email').textContent.trim();
  if (!adresse.includes('@')) {
    etat.textContent = 'L’adresse e-mail du site n’est pas encore renseignée.';
    return;
  }
  const expediteur = document.getElementById('expediteur').value;
  const message = document.getElementById('message').value;
  window.location.href = `mailto:${adresse}?subject=${encodeURIComponent('Message depuis ton portfolio')}`
    + `&body=${encodeURIComponent(`${message}\n\nMe répondre à : ${expediteur}`)}`;
  etat.textContent = 'Votre messagerie s’ouvre : il reste à envoyer le message depuis celle-ci.';
});

// Mouvement : les éléments s'animent quand ils entrent à l'écran,
// et l'avion parcourt le trajet de la carte.
const animes = document.querySelectorAll('.embarquement, .visa, .tampon, .polaroid');
document.querySelectorAll('.visa').forEach((el, i) => el.style.setProperty('--attente', `${(i % 2) * 0.12}s`));
document.querySelectorAll('.tampon').forEach((el, i) => el.style.setProperty('--attente', `${(i % 3) * 0.18}s`));
const arrivee = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (!entree.isIntersecting) return;
    entree.target.classList.add('visible');
    arrivee.unobserve(entree.target);
  });
}, { threshold: 0.15 });
animes.forEach((el) => arrivee.observe(el));

// Les vagues hors de l'écran sont mises en pause
const houle = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => entree.target.classList.toggle('visible', entree.isIntersecting));
});
document.querySelectorAll('.vagues').forEach((el) => houle.observe(el));

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const creer = (nom, attributs) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', nom);
    Object.entries(attributs).forEach(([cle, valeur]) => el.setAttribute(cle, valeur));
    return el;
  };
  document.querySelectorAll('.fond').forEach((carte) => {
    const avion = carte.querySelector('.avion');
    const trajet = carte.querySelector('.trajet:not(.suite)').getAttribute('d');
    avion.setAttribute('transform', 'rotate(90)');
    avion.append(
      creer('animateMotion', { path: trajet, rotate: 'auto', dur: '9s', repeatCount: 'indefinite', calcMode: 'linear', keyPoints: '0;1;1', keyTimes: '0;0.85;1' }),
      creer('animate', { attributeName: 'opacity', dur: '9s', repeatCount: 'indefinite', values: '0;1;1;0;0', keyTimes: '0;0.08;0.78;0.86;1' }),
    );
  });
}

// Mode sombre : le choix est gardé dans le navigateur ; sans choix, on suit l'appareil
const boutonTheme = document.querySelector('.nav-theme');
const prefereSombre = matchMedia('(prefers-color-scheme: dark)');
function nommerBouton() {
  const sombre = document.documentElement.dataset.theme === 'sombre';
  boutonTheme.setAttribute('aria-label', sombre ? 'Passer en mode clair' : 'Passer en mode sombre');
}
function appliquerTheme(theme) {
  const changer = () => { document.documentElement.dataset.theme = theme; nommerBouton(); };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(changer);
  else changer();
}
nommerBouton();
boutonTheme.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'sombre' ? 'clair' : 'sombre';
  try { localStorage.setItem('theme', theme); } catch { /* navigation privée */ }
  appliquerTheme(theme);
});
prefereSombre.addEventListener('change', (e) => {
  let choix = null;
  try { choix = localStorage.getItem('theme'); } catch { /* navigation privée */ }
  if (!choix) appliquerTheme(e.matches ? 'sombre' : 'clair');
});
