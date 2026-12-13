# Livraison finale : fichiers, bilan, checklist
 
## 1. Fichiers livrés et rôle
 
### 1.1 Le site (`public/`)
 
La liste détaillée, avec le rôle de chaque fichier du site, figure dans la section « Structure des fichiers » du `README.md`. En résumé :
 
| Ensemble | Fichiers | Rôle |
|---|---|---|
| Page | `index.html` | Structure, politique CSP, chargement des scripts |
| Styles | `css/tokens.css`, `base.css`, `layout.css`, `components.css` | Apparence |
| Contenus | `data/course.js`, `lesson-1.js`, `lesson-2.js`, `lesson-3.js`, `messages.js`, `ui-text.js` | Leçons, questions, retours, indices, courriels fictifs, textes d'interface |
| Logique | `js/namespace.js`, `js/app.js`, `js/core/*.js` (6 fichiers) | Démarrage, routes, moteur de questions, sauvegarde, progression |
| Interface | `js/ui/*.js` (5 fichiers), `js/views/*.js` (5 fichiers) | Composants et pages |
| Documentation | `README.md`, `SUIVI.md`, `docs/*.md` (9 fichiers) | Voir ci-dessous |
 
### 1.2 La documentation (`docs/`)
 
| Fichier | Rôle |
|---|---|
| `TESTS-MANUELS.md` | 15 procédures de test manuel et fiche de relevé vide |
| `LIMITES-ET-EVOLUTIONS.md` | Limites, tests non exécutés, défauts résiduels, évolutions (séparés) |
| `CHOIX.md` | Choix techniques et pédagogiques, contribution de l'IA |
| `TRACABILITE.md` | Exigences du cahier des charges et statut |
| `REVUE-PEDAGOGIQUE.md` | 30 constats et protocole d'évaluation avec des apprenants |
| `AUDIT-FINAL.md` | Audit critique final : constats (bloquants, importants, mineurs, facultatifs), preuves, plan de correction |
| `JOURNAL-DE-CONCEPTION-IA.md` | Journal de conception de l'IA : brouillon à relire et compléter (dates, décisions, validations) |
| `DEPLOIEMENT.md` | Envoyer sur GitHub, relier à Vercel, obtenir une URL publique |
| `LIVRAISON.md` | Ce fichier |
 
### 1.3 La campagne de tests (`tests/`, hors site)
 
| Fichier ou dossier | Rôle |
|---|---|
| `README.md` | Rejouer la campagne |
| `matrice-tests.md` | Matrice de 191 tests : prérequis, étapes, attendu, observé, statut, preuve |
| `resultats-fusionnes.json`, `resultats/` | Résultats bruts (11 séries) |
| `preuves/` | 18 captures d'écran citées dans la matrice |
| `campagne.js`, `lib.js`, `strict.js` | Exécuteur et aides |
| `t-nav.js`, `t-act.js`, `t-prg.js`, `t-sav.js`, `t-inv.js`, `t-ui.js`, `t-axe.js` | Tests par domaine |
| `merge.js` | Génère la matrice depuis les résultats |
| `doc-check.js` | Compare la documentation au code (fichiers, libellés, compteurs, liens) |
| `package.json` | Dépendances de test, versions verrouillées (`puppeteer-core`, `@sparticuz/chromium`, `axe-core`, `acorn`, `html-validate`) |
 
### 1.4 Hors dépôt
 
Les archives `.zip` des étapes intermédiaires et l'archive de livraison ne font pas partie du dépôt GitHub.
 
## 2. Bilan honnête
 
**Ce qui est livré et fonctionne (dans Chromium 153).**
- Trois leçons complètes, 17 questions, une lecture guidée, deux récapitulatifs, 7 messages fictifs.
- Réponses, indices, explications, réessais, progression, sauvegarde, reprise, recommencement, réinitialisation avec confirmation.
- Gestion des données invalides, du stockage indisponible, plein ou en lecture seule (par simulation).
- Aucune requête réseau, aucun cookie, aucun lien actif dans les exemples.
- 191 tests de la campagne : 176 réussis, 0 échoué, 0 bloqué, 15 non exécutés. Analyse automatique axe-core sans violation sur 113 états.
 
**Ce qui manque par rapport au cahier des charges.**
- Deux fonctions « indispensables » : le bilan final (F14) et l'affichage des sources (F17).
- L'accueil sans objectifs ni explication du fonctionnement.
- Deux livrables : références documentaires, justification universitaire d'une page. Le journal de conception n'existe que comme **brouillon** à relire et compléter par l'auteur.
 
**Ce qui n'a pas été vérifié.**
- Le déploiement réel sur Vercel, l'URL publique et les réglages du compte. Les essais « en ligne » ont été faits sur un serveur HTTP et HTTPS local avec Chromium 158.
- Firefox, Safari, Edge ; lecteurs d'écran ; appareils mobiles réels ; navigation privée et quota réels ; hébergement.
- L'effet des leçons sur les apprenants : **aucun essai** avec de vrais apprenants.
- La compréhension de la page « Sauvegarde et confidentialité ».
 
**Ce qui est connu et non corrigé.**
- Neuf défauts pédagogiques de priorité haute (voir `LIMITES-ET-EVOLUTIONS.md` §3.1 et `REVUE-PEDAGOGIQUE.md`). Ils attendent l'accord du commanditaire.
 
**Verdict.**
Le projet est un **prototype fonctionnel**, utilisable pour une **démonstration commentée** et un **pilote avec quelques apprenants**.
Il n'est **pas prêt** pour une diffusion publique, ni pour un rendu complet du cahier des charges : des fonctions indispensables et des livrables sont absents, et des défauts pédagogiques de priorité haute subsistent.
Aucune conformité WCAG complète n'est revendiquée.
 
**Après l'audit final.** Trois défauts supplémentaires ont été confirmés par exécution (explication des vrai/faux, message sans JavaScript, statut d'une lecture) et un biais des réponses a été mesuré. Détail dans `AUDIT-FINAL.md`.
 
## 3. Documentation relue par rapport au code
 
Un contrôle par script a comparé la documentation au code final (voir la section 4). Il vérifie les chemins, les libellés cités, les compteurs et les liens. Il ne vérifie pas que la documentation est complète ni qu'elle est comprise.
 
## 4. Checklist de livraison
 
### Fait et vérifié
- [x] Le site s'ouvre en double-clic (`file://`) dans Chromium 153.
- [x] Les trois leçons s'enchaînent jusqu'à la fin du parcours (PRG-01 à 04).
- [x] Réponses, indices, explications, réessais : 17 questions × 4 scénarios (Q*-AFF, -OK, -IND, -EXP).
- [x] Sauvegarde, reprise, recommencement, réinitialisation (SAV-01 à 19).
- [x] Données invalides et stockage défaillant (INV-01 à 19, STO-01 à 10).
- [x] Aucune requête réseau, aucun cookie, aucun lien actif dans les exemples (CON-02, SEC-01 à 04).
- [x] Clavier, petit écran, zoom, lisibilité (CLA, ECR, ZOM).
- [x] Analyse automatique axe-core : aucune violation (AXE-01, AXE-02).
- [x] README, instructions de test manuel, limites, choix, traçabilité, revue pédagogique.
- [x] Documentation comparée au code par script.
- [x] Limites et tests non exécutés signalés.
 
### À faire avant toute diffusion
- [ ] Déployer sur Vercel et exécuter les vérifications de `docs/DEPLOIEMENT.md`.
- [ ] Examiner les constats de `AUDIT-FINAL.md` (3 bloquants, 11 importants) et décider de l'ordre des corrections.
- [ ] Tester dans Firefox, Safari et Edge (en particulier la politique CSP et `<dialog>`).
- [ ] Tester avec au moins un lecteur d'écran (NVDA, VoiceOver ou TalkBack).
- [ ] Tester sur un téléphone réel.
- [ ] Exécuter les 15 procédures manuelles de `TESTS-MANUELS.md` et renseigner la fiche.
- [ ] Obtenir l'accord sur les corrections pédagogiques de priorité haute, puis les appliquer et relancer la campagne.
- [ ] Ajouter le bilan final (F14) et la page « Sources » (F17).
- [ ] Ajouter les objectifs et l'explication du fonctionnement à l'accueil.
- [ ] Mener le pilote avec 5 à 8 apprenants (protocole dans `REVUE-PEDAGOGIQUE.md`).
- [ ] Faire relire les contenus et les conseils par un tiers qualifié.
- [ ] Relire et compléter le journal de conception (brouillon fourni) et rédiger la justification d'une page.
- [ ] Choisir et indiquer une licence d'utilisation.
- [ ] En cas d'hébergement : ajouter les en-têtes de sécurité (`frame-ancestors`) et tester en https.
 
