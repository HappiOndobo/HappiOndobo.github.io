// Ce fichier place le contenu de contenu.js dans la page.
const $ = id => document.getElementById(id);
$("logo").textContent = SITE.nom.toUpperCase();
$("titre").innerHTML = SITE.titre.join("<br>");
$("intro").textContent = SITE.intro;
$("texte").textContent = SITE.apropos;
$("code").innerHTML = SITE.code.map((l, i) => `<div style="animation-delay:${i * 0.5}s">${l}</div>`).join("");
// La liste est doublée pour que le défilement boucle sans trou.
$("bande").innerHTML = [...SITE.bande, ...SITE.bande].map(t => `<span>⬢ ${t}</span>`).join("");
$("competences").innerHTML = Object.entries(SITE.competences).map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");
$("etapes").innerHTML = SITE.processus.map(([t, d], i) => `<div class="etape"><h3>0${i + 1}. ${t}</h3><p>${d}</p></div>`).join("");
// Fabrique une carte ; "lien" est vide pour les projets en cours.
const carte = ([t, d, img], lien) => `<article>${img ? `<img src="${img}" alt="Aperçu de ${t}">` : ""}<h3>${t}</h3><p>${d}</p>${lien}</article>`;
$("liste-encours").innerHTML = SITE.encours.map(p => carte(p, "<b class=\"statut\">● En cours</b>")).join("");
$("liste").innerHTML = SITE.projets.map(p => carte(p, `<a href="${SITE.github}">Voir sur GitHub →</a>`)).join("");
$("chiffres").innerHTML = SITE.chiffres.map(([n, t]) => `<div><b>${n}</b> ${t}</div>`).join("");
$("mail").textContent = SITE.email;
$("mail").href = "mailto:" + SITE.email;
$("git").href = SITE.github;
