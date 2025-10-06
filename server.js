const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Données initiales du cahier de charges
let cahier = {
  titre: "Cahier de Charges – Projet Site Web Dynamique",
  auteur: "Céleste",
  date: "Octobre 2025",
  sections: [
    { titre: "1. Contexte du projet", contenu: "Ce projet vise à concevoir une application web moderne permettant la gestion et la présentation d’un cahier de charges interactif." },
    { titre: "2. Objectifs", contenu: "Créer un site web clair et ergonomique pour présenter les différentes étapes du projet de manière professionnelle." },
    { titre: "3. Besoins fonctionnels", contenu: "Le site doit permettre d’ajouter, modifier et afficher les sections du cahier de charges." },
    { titre: "4. Contraintes techniques", contenu: "Utilisation d’Express.js, EJS pour le rendu dynamique, et CSS pour le style." },
    { titre: "5. Livrables attendus", contenu: "Prototype du site, documentation technique, et code source complet." }
  ]
};

// Route principale : affichage
app.get('/', (req, res) => {
  res.render('pages/cahier', { cahier });
});

// Page pour ajouter une section (formulaire simple)
app.get('/add', (req, res) => {
  res.render('pages/add', { cahier });
});

app.post('/add', (req, res) => {
  const { titre, contenu } = req.body;
  if (titre && contenu) {
    cahier.sections.push({ titre, contenu });
  }
  res.redirect('/');
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
