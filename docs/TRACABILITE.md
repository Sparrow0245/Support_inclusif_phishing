# Traçabilité : cahier des charges (v1.0) et statut
 
**Statuts.**
- **Réalisé** : implémenté et vérifié par au moins un test exécuté, dans les limites indiquées.
- **Partiellement réalisé** : une partie de l'exigence est livrée ; ce qui manque est précisé.
- **Non réalisé** : rien n'est livré.
- **Non vérifié** : livré ou supposé, mais aucune vérification n'a pu être faite.
 
Les identifiants de tests (NAV-01, Q1.3-OK…) renvoient à `../tests/matrice-tests.md`. Tous les tests ont été exécutés dans Chromium 153 seulement.
 
## 1. Périmètre (§1.4) et hors périmètre (§1.5)
 
| Exigence | Statut | Preuve ou limite |
|---|---|---|
| Page d'accueil : thème, objectifs, modalités du parcours | Partiellement réalisé | Présents : titre, définition, durée, leçons et avancement, commencer ou reprendre, information sur la sauvegarde. **Manquent** : les objectifs sur l'accueil (ils figurent sur chaque page de leçon) et l'explication du fonctionnement des questions et des corrections. NAV-01, NAV-02 |
| Trois leçons progressives | Réalisé | NAV-03, LES-01 à 05, PRG-01 à 03. Efficacité pédagogique non mesurée |
| Types : QCM, texte à trous, association, vrai/faux, mise en situation | Réalisé | Une activité de chaque type : Q1.1, Q1.3, Q2.5, Q1.4, Q3.5 |
| Correction explicative après chaque réponse | Réalisé | Q*-OK (17 questions) |
| Choix explication ou indice après une erreur | Réalisé | Q*-IND, Q*-EXP (17 questions) |
| Suivi de la progression | Réalisé | SAV-06, PRG-04 |
| Sauvegarde locale `localStorage` | Réalisé | SAV-02 à 07, INV-01 à 19 |
| Récapitulatif final | **Non réalisé** | Seuls les récapitulatifs « Ce que je retiens » de fin de leçons 1 et 3 existent. Ni bilan global, ni récapitulatif de leçon 2 |
| Consignes, visuels et interactions inspirés de la CUA | Partiellement réalisé | Éléments observables en place (voir §3). Aucune validation par des apprenants |
| Tests fonctionnels, pédagogiques et d'accessibilité documentés | Partiellement réalisé | Fonctionnels et accessibilité automatisée : matrice de 191 tests. Pédagogie : revue par analyse seulement. 15 tests non exécutés |
| Hors périmètre respecté (aucun compte, serveur, synchronisation, collecte, classement, lien actif, pièce jointe exécutable, promesse de conformité complète) | Réalisé | SEC-01 à SEC-04, CON-02, SAV-01 |
 
## 2. Fonctions (§12.1)
 
| ID | Fonction | Statut | Preuve ou limite |
|---|---|---|---|
| F01 | Afficher l'accueil | Partiellement réalisé | Voir §1 : objectifs et explication du fonctionnement absents de l'accueil. NAV-01 |
| F02 | Accéder aux leçons | Réalisé | NAV-03, LES-01 à 03 |
| F03 | Afficher une activité | Réalisé | Q*-AFF |
| F04 | Répondre à un QCM | Réalisé | Q1.1, Q1.2, Q2.1 à 2.4, Q3.1 à 3.4 |
| F05 | Compléter un texte à trous (choix) | Réalisé | Q1.3-AFF, -OK, -IND, -EXP. Le choix se fait par propositions, sans saisie |
| F06 | Réaliser une association | Réalisé | Q2.5 par listes déroulantes. Pas de glisser-déposer, donc aucune alternative à prévoir |
| F07 | Recevoir un feedback | Réalisé | Q*-OK |
| F08 | Choisir une aide après erreur | Réalisé | Q*-IND, Q*-EXP |
| F09 | Réessayer | Réalisé | Q*-IND, Q*-EXP, SAV-13a à c |
| F10 | Suivre la progression | Réalisé | SAV-06, PRG-04 |
| F11 | Sauvegarder localement | Réalisé | SAV-02 à 05 |
| F12 | Reprendre le parcours | Réalisé | SAV-06 à 12 |
| F13 | Réinitialiser | Réalisé | SAV-14 à 17 |
| F14 | Afficher le bilan | **Non réalisé** | Aucun bilan de fin de parcours. L'accueil affiche seulement « Vous avez terminé les trois leçons » et les statuts (PRG-04) |
| F15 | Adapter l'affichage | Réalisé | ECR-01 à 06, ZOM-01 à 03. Écrans émulés (320, 768, 1280 px) ; **appareils réels non vérifiés** |
| F16 | Naviguer au clavier | Réalisé | CLA-01 à 11 dans Chromium. **Lecteurs d'écran non vérifiés** |
| F17 | Afficher les sources | **Non réalisé** | Aucune page ni section « Sources » |
| F18 | Gérer une sauvegarde indisponible | Réalisé | STO-01 à 05. Pannes **simulées** ; navigateurs réels non vérifiés (MAN-08, MAN-09) |
 
## 3. Règles fonctionnelles (§12.2)
 
| N° | Règle | Statut | Preuve ou limite |
|---|---|---|---|
| 1 | Pas de correction avant validation | Réalisé | Q*-AFF : aucun retour sans validation. Q*-IND : aucune fuite avant le choix d'aide |
| 2 | Feedback immédiat après validation | Réalisé | Q*-OK |
| 3 | Après erreur : « Voir l'explication » et « Demander un indice » | Réalisé | Q*-IND, Q*-EXP |
| 4 | Un indice ne révèle pas directement la réponse | Partiellement réalisé | Les tests vérifient l'absence de la réponse et des textes d'explication. La revue relève des indices rhétoriques qui orientent la réponse (vrai/faux) : REVUE-PEDAGOGIQUE n° 13 |
| 5 | Terminé seulement après les conditions de fin | Réalisé | SAV-03a à c, SAV-04. Une lecture est « Terminée » dès son ouverture |
| 6 | Données actualisées après les étapes importantes | Réalisé | SAV-02 à 05 |
| 7 | Avertir si la sauvegarde échoue, sans bloquer | Réalisé | STO-02 à 04 (simulations) |
| 8 | Confirmation avant réinitialisation | Réalisé | SAV-14 à 17, STO-08 |
| 9 | Aucune transmission à un tiers | Réalisé | CON-02, SEC-01, SEC-04 : aucune requête hors `file://` observée |
| 10 | Liens externes identifiés, jamais utilisés pour simuler une attaque | Réalisé | Aucun lien externe n'existe. SEC-03 |
 
## 4. Éléments d'accessibilité observables (§8 et §9)
 
| Élément | Statut | Preuve ou limite |
|---|---|---|
| Navigation au clavier, focus visible, ordre de tabulation | Réalisé | CLA-01 à 11 |
| Lien d'évitement, titres, repères | Réalisé | NAV-08, AXE-01 |
| Annonces des retours et des changements de page | Non vérifié | Zone `aria-live` en place ; rendu réel par lecteur d'écran non testé |
| Contrastes, taille et interligne du texte | Réalisé | ZOM-04, ZOM-06 (mesures dans Chromium) |
| Zoom du texte, petit écran | Réalisé | ZOM-01 à 03, ECR-03 à 05 (émulation) |
| Mouvement réduit, couleurs forcées | Réalisé | ZOM-07, ZOM-08 (émulation) |
| Analyse automatique WCAG 2.0 à 2.2 AA | Réalisé | AXE-01, AXE-02 : aucune violation sur 113 analyses. Outil automatique partiel |
| Rythme libre, sans chronomètre ni saisie libre | Réalisé | Aucune minuterie dans le code ; vérifié à la lecture |
| Aides multiples (vocabulaire, situation, grille, indice, explication) | Réalisé | LES-04, LES-05, Q*-IND, Q*-EXP |
| Compatibilité avec les technologies d'assistance, personnes en situation de handicap | **Non vérifié** | Aucun essai |
| Conformité WCAG / RGAA complète | **Non vérifié** (non revendiquée) | Audit formel non réalisé |
 
## 5. Livrables (§15)
 
| N° | Livrable | Statut | Détail |
|---|---|---|---|
| 1 | Site en HTML, CSS, JavaScript | Réalisé | Dossier `public/` |
| 2 | Trois leçons : questions, réponses, feedbacks, indices | Réalisé | `data/lesson-*.js`. Défauts résiduels : voir `LIMITES-ET-EVOLUTIONS.md` |
| 3 | Courriels et situations fictifs | Réalisé | `data/messages.js` (7 messages) et fiche « Votre situation » |
| 4 | Page ou section de références | **Non réalisé** | Voir F17 |
| 5 | Grille de tests fonctionnels, pédagogiques et d'accessibilité renseignée | Partiellement réalisé | `tests/matrice-tests.md` : 191 tests, 176 réussis, 15 non exécutés. Pas d'essai pédagogique avec des apprenants |
| 6 | Journal de conception (prompts, réponses de l'IA, décisions) | Partiellement réalisé | Brouillon fourni (`JOURNAL-DE-CONCEPTION-IA.md`). Dates de la seconde partie, validations et décisions manquantes marquées à compléter dans le document ; relecture de l'auteur non faite |
| 7 | Justification universitaire d'une page | **Non réalisé** | À rédiger |
| 8 | Documentation concise : lancer, sauvegarde, limites | Réalisé | `README.md` et `docs/` (relue par rapport au code : voir `LIVRAISON.md`) |
 
## 6. Conditions de réussite (§17)
 
| Condition | Statut | Détail |
|---|---|---|
| Trois leçons complètes et utilisables | Réalisé | PRG-01 à 04 (Chromium) |
| Activités conformes aux objectifs | Partiellement réalisé | Revue : constats n° 1, 2, 3 |
| Feedbacks et indices relus et vérifiés | Partiellement réalisé | Contenus validés lot par lot par l'utilisateur ; revue par analyse ; aucune relecture externe |
| Critères d'inclusion traduits en éléments observables | Partiellement réalisé | Voir §4. Pas de validation par les personnes concernées |
| Tests réalisés ou limites indiquées | Réalisé | `LIMITES-ET-EVOLUTIONS.md` |
| Sauvegarde et limites compréhensibles | Non vérifié | Page « Sauvegarde et confidentialité » présente ; compréhension jamais testée |
| Sources identifiées et conseils vérifiés | Partiellement réalisé | Conseils confrontés à des sources officielles à la conception ; sources non affichées ni tracées ; pas de relecture externe |
| Contribution de l'IA documentée et analysée | Partiellement réalisé | Brouillon de journal et bilan réflexif fournis (`JOURNAL-DE-CONCEPTION-IA.md`), non relus par l'auteur ; analyse critique personnelle à rédiger |
| Dossier distinguant conçu, testé, à améliorer | Réalisé | Ces documents |
 
## 7. Exigences omises dans la première version de ce tableau (ajoutées lors de l'audit final)
 
La première version de ce document ne traçait pas ces exigences du cahier. Les statuts sont ceux constatés par l'audit final (`AUDIT-FINAL.md`).
 
| Exigence (cahier) | Statut | Preuve ou limite |
|---|---|---|
| §2.3 : une consigne à la fois, termes techniques définis au premier emploi | Non vérifié | Le vocabulaire est disponible dans un rappel repliable, pas défini à chaque premier emploi ; aucune vérification dédiée |
| §5.1 : distracteurs plausibles ; §5.4 : affirmations évaluant une compréhension réelle | Partiellement réalisé | Biais constatés par analyse des données (AUDIT-FINAL IMP-2) : les 4 affirmations vrai/faux ont la même réponse ; la bonne réponse est la plus longue dans 12 cas sur 16 |
| §5.5 : expliquer pourquoi les autres réactions sont moins adaptées (mises en situation) | Partiellement réalisé | Présent en leçon 3 ; absent en leçons 1 et 2, dont Q2.1 à Q2.3 (IMP-4) |
| §6.1 : relier la correction à l'erreur, préciser les limites de la règle | Partiellement réalisé | AF-05 échoué : explication hors sujet après une erreur à l'étape 1 des vrai/faux ; formulations contradictoires (IMP-3, IMP-7) |
| §6.2 A : rappeler le principe à retenir | Non réalisé | Aucune ligne de principe à retenir dans les explications |
| §6.2 B et §6.3 : indice puis explication, sans pénalité | Réalisé | AF-01, AF-02, Q*-IND, Q*-EXP. L'indice est reproposé après une explication et un réessai (MIN-6) |
| §9.2 : justification évaluée, non seulement reconnue | Partiellement réalisé | Les justifications sont choisies parmi des propositions : reconnaissance, pas production |
| §10.3 : fiche de validation par question (objectif, réponse, justification, distracteurs, indice, source, limites) | Non réalisé | Aucune fiche livrée (IMP-9) |
| §13.2 : tests pédagogiques | Partiellement réalisé | Revue par analyse seulement ; aucun apprenant |
| §13.3 : options qui ne pénalisent pas une difficulté étrangère à la compétence | Partiellement réalisé | Q1.2 (comparaison caractère par caractère) reste en conflit avec les adaptations dyslexie et basse vision (IMP-6) |
| §13.4 : comportement hors ligne vérifié | Partiellement réalisé | Aucune requête réseau observée (CON-02) ; mode avion réel non testé (MAN-15) |
| §14.4 : références citées vérifiées | Partiellement réalisé | Conseils confrontés à des pages officielles à la conception ; aucune table conseil-source ; pages officielles non relues depuis |
| §16 : journal (prompt exact, proposition, analyse critique, décision, justification, vérification, état) | Partiellement réalisé | Brouillon : prompts résumés, pas de colonne dédiée à l'analyse critique |
| Vérifications ajoutées par l'audit final | Réalisé | AF-01 à AF-11 : voir `AUDIT-FINAL.md` |
 
