# Audit critique final
 
Audit du projet complet, comparé au cahier des charges v1.0 (relu en entier pour cet audit) et aux décisions validées.
Date : 2026-12-10 (date fournie par l'environnement ; heure du message à compléter).
**Aucune modification du code du site n'a été faite pendant cet audit.** Seules la documentation et les outils de test ont été complétés.
 
## 1. Niveaux de preuve utilisés
 
| Marque | Sens |
|---|---|
| **[EXÉC]** | Vérifié par exécution dans Chromium 153 (test cité). |
| **[STAT]** | Inspection statique : lecture du code ou des données, ou analyse par script **sans** exécuter le site. Ce n'est pas un test d'exécution. |
| **[DOC]** | Constaté dans les documents. |
| **[NON]** | Aucune vérification possible ici. |
 
Preuves : `../tests/matrice-tests.md` (191 tests), `../tests/audit-final/` (13 vérifications de cet audit et 6 contrôles négatifs), `../tests/t-audit.js`.
 
## 2. Résultats des vérifications ajoutées par cet audit
 
| ID | Vérification | Type | Statut |
|---|---|---|---|
| AF-01 | Indice, puis nouvelle erreur : explication automatique (17 questions) | EXÉC | Réussi |
| AF-02 | Explication, « Réessayer », nouvelle erreur : aucune impasse (17 questions) | EXÉC | Réussi |
| AF-03 | Réponses incomplètes ou partielles (6 cas) | EXÉC | Réussi |
| AF-04 | Erreur sur une partie ultérieure seulement (9 cas) | EXÉC | Réussi |
| AF-05 | Vrai/faux : explication après une erreur à l'étape 1 | EXÉC | **Échoué (4 questions sur 4)** |
| AF-06 L1, L2, L3 | Chaque mauvais choix a une explication : 17 + 33 + 18 = 68 choix essayés | EXÉC | Réussi |
| AF-07 | Aucun texte parasite (`undefined`, `null`…) : 93 affichages | EXÉC | Réussi |
| AF-08 | HTML valide, 24 fichiers en ES5, archive identique au dossier du site | STAT | Réussi (relancé après regénération de l'archive). Dans le dépôt, la comparaison avec l'archive a été retirée : elle dépendait de l'archive livrée à l'époque. |
| AF-09 | JavaScript désactivé | EXÉC | **Échoué** |
| AF-10 | Reprise en fin de parcours (2 cas) | EXÉC | Réussi |
| AF-11 | Une lecture est « Terminée » seulement après une action | EXÉC | **Échoué** |
| Contrôles négatifs | 6 défauts injectés dans des copies du site | EXÉC | 5 détectés, 1 non détectable (voir §6) |
| Biais des réponses | Position, longueur, vrai/faux des bonnes réponses | **STAT** (script sur les données) | Biais constatés (IMP-2) |
 
## 3. Constats
 
Gravité : **Bloquant** = exigence « Indispensable » du cahier absente, ou risque d'échec d'une démonstration. **Important** = écart net avec une exigence ou risque pédagogique, de sûreté ou de vérification. **Mineur** = défaut limité. **Facultatif** = amélioration.
 
### 3.1 Bloquants
 
| ID | Exigence | Constat et preuve | Correction proposée | Test de confirmation |
|---|---|---|---|---|
| BLQ-1 | F14 (Indispensable), §8.3, §13.1, §13.2 : bilan final | Aucun bilan. Le site affiche seulement « Vous avez terminé les trois leçons » et les statuts. **[STAT]** aucune vue de bilan dans `js/views/` ; **[EXÉC]** PRG-04. | Page « Bilan » (`#/bilan`) construite à partir des résultats déjà enregistrés : par leçon, étapes Réussie, Avec indice, À revoir, liens vers les étapes à revoir, sans prétendre certifier. | Nouveaux tests : parcours complet (20 étapes, statuts conformes) ; parcours partiel (étapes à revoir listées avec liens) ; aucun mot « certifié » ; clavier et axe. |
| BLQ-2 | F17 (Indispensable), §11, §15.4, §17 : sources | Aucune page ni section « Sources ». **[STAT]** aucune vue ; **[DOC]** README. | Page « Sources » (`#/sources`) listant seulement les sources réellement consultées (le journal §6 en est la base), avec date de vérification et liens externes identifiés. | Tests : liens externes balisés `rel="noopener noreferrer"`, aucun lien dans les exemples (SEC-03 adapté). **Manuel** : vérifier chaque URL. |
| BLQ-3 | §15.4, 15.6, 15.7, §16, §17 : livrables du dossier | Références absentes ; journal de conception à l'état de brouillon (prompts résumés, pas de colonne « analyse critique ») ; justification universitaire d'une page non rédigée. **[DOC]**. | Travail de l'auteur : compléter le journal avec les textes exacts, rédiger l'analyse critique et la justification. | Relecture par l'auteur ; liste « à compléter » du journal vide. |
 
### 3.2 Importants
 
| ID | Exigence | Constat et preuve | Correction proposée | Test de confirmation |
|---|---|---|---|---|
| IMP-1 | F01 (Indispensable), §4.1 : accueil | Manquent les objectifs et l'explication du fonctionnement des questions et corrections. **[STAT]** `data/ui-text.js`, `js/views/home.js` ; **[EXÉC]** NAV-01. | Ajouter les objectifs (déjà validés par leçon) et un court texte « Comment ça marche » (à valider). | NAV-01 étendu au texte ajouté. |
| IMP-2 | §5.1 (distracteurs plausibles), §5.4 (compréhension réelle), §9.2 (justification évaluée), §13.2 | **Les 4 affirmations vrai/faux ont la réponse « Faux ».** Pour ces 4 questions, la bonne justification est toujours la 1re proposition et toujours la plus longue. Sur 16 choix à 3 options ou plus, la bonne réponse est la plus longue dans 12 cas (75 %) et en 1re position dans 9 cas (56 %). **[STAT]** script sur `data/lesson-*.js`, pas un test dans le navigateur. | Équilibrer : ajouter des affirmations vraies, répartir les positions, égaliser les longueurs. | Relancer l'analyse des réponses (seuils à fixer par l'auteur) ; campagne rejouée : les tests lisent les réponses dans les données. |
| IMP-3 | §6.1 (relier la correction à l'erreur), §6.2 A | Après une erreur à l'étape 1 seule, l'explication commente des propositions B, C, D non choisies et n'explique pas l'étape 1. **[EXÉC]** AF-05 : 4 questions sur 4 (Q1.4, Q1.5, Q2.6, Q2.7). | Note propre à l'étape 1 (reprise du retour validé) ; commentaire B, C, D seulement si l'erreur est à l'étape 2. | AF-05 réussi. |
| IMP-4 | §6.2 A (rappeler le principe à retenir), §5.5 (expliquer pourquoi les autres réactions sont moins adaptées), §5.1 | Aucune ligne « À retenir » (0 occurrence). Le bloc « Pourquoi les autres choix… » existe en leçon 3 (5 questions sur 5) et pas en leçons 1 et 2 (0 sur 12), dont Q2.1 à Q2.3 (mises en situation). Le retour de Q1.3 n'explique pas pourquoi ne pas cliquer. **[STAT]** analyse des données ; **[EXÉC]** Q1.3-OK. | Étendre le bloc dépliable aux leçons 1 et 2 avec les notes déjà validées ; ajouter une ligne « À retenir » par question (nouveau texte à valider). | Nouveau test : chaque retour correct de Q2.1 à Q2.3 contient le bloc ; chaque question affiche sa ligne « À retenir ». |
| IMP-5 | §3.1 (obj. 2, 4, 5), §9.2, §13.2 : alignement objectifs, activités | Objectif de leçon 2 « comparer » : aucune comparaison de messages entre eux. Objectifs « expliquer » (leçon 1) évalués par reconnaissance. Q1.1 reprend le courriel de la lecture guidée. **[STAT]** relecture. | Reformuler les objectifs ou ajouter une activité de comparaison ; nouveau courriel pour Q1.1. | Relecture croisée objectif, activité ; pilote avec apprenants. |
| IMP-6 | §13.3 : options qui ne pénalisent pas une difficulté étrangère à la compétence | Q1.2 (comparaison caractère par caractère) s'oppose aux adaptations dyslexie et basse vision (P15 non tranché). **[STAT]** | Adresses découpées ou question sur la différence. | Essai avec lecteurs concernés ; axe. |
| IMP-7 | §6.1 (préciser les limites de la règle), §10.1 | « Aucun élément ne prouve la fraude à lui seul » côtoie « à elle seule une raison de ne pas répondre ». **[STAT]** lecture. | Séparer preuve et règle d'action, harmoniser notion de L1, retour Q1.1, récapitulatif L3. | Recherche croisée des formulations ; pilote. |
| IMP-8 | §10.2 et §10.3 : recommandations vérifiées | Q3.1 : « ouvrir le site officiel » (un moteur de recherche peut afficher des annonces frauduleuses). Q3.4 : « contacter votre banque » sans préciser le moyen. **[STAT]** | Formulations sûres (application, favori, adresse saisie ; numéro de la carte). | Relecture par un tiers qualifié. |
| IMP-9 | §10.3 : fiche de validation par question (objectif, réponse, justification, distracteurs, indice, **source**, limites) | Aucune fiche livrée ; aucune table conseil, source. **[STAT]** aucun fichier ; **[DOC]** | Générer un tableau par question à partir des données, avec les sources fournies par l'auteur. | Script : chaque question a une ligne complète, source non vide. |
| IMP-10 | §13.1, 13.3, 13.4, §14.2 : vérifications attendues | **Non vérifié** : Firefox, Safari, Edge (la CSP pourrait bloquer la page), lecteurs d'écran, appareils réels, navigation privée, quota réel, hors connexion réel, essais avec apprenants. **[NON]** | Exécuter MAN-01 à MAN-15 (`tests/matrice-tests.md`) et `TESTS-MANUELS.md`. | Ces mêmes tests, relevés dans la fiche. |
| IMP-11 | §4.3 (exemples variés), §10.1 | Corpus de 7 messages dont 6 suspects et 1 légitime. **[STAT]** relecture lors de la revue pédagogique. | Ajouter 2 messages légitimes à traits alarmants. | Relecture ; pilote (questions de sur-suspicion). |
 
### 3.3 Mineurs
 
| ID | Exigence | Constat et preuve | Correction proposée | Test de confirmation |
|---|---|---|---|---|
| MIN-1 | §7.4, §8.3 : robustesse, pas de message trompeur | Avec JavaScript désactivé, la page affiche « Le site est en cours de chargement… vérifiez les fichiers » **et** le message `<noscript>`. Introduit par le correctif de robustesse. **[EXÉC]** AF-09. | Masquer le message de chargement quand JavaScript est désactivé (par exemple feuille de style chargée dans `<noscript>`). | AF-09 réussi. |
| MIN-2 | §12.2, règle 5 | Une lecture ou un récapitulatif est « Terminée » dès l'ouverture. **[EXÉC]** AF-11 ; déjà connu et documenté. | Enregistrer l'étape au clic sur « Continuer ». Impact : changement du moment d'écriture, tests SAV-02 et PRG à adapter. | AF-11 réussi. |
| MIN-3 | Qualité du code | Commentaire périmé dans `css/tokens.css` : « Valeurs provisoires issues de la maquette, à confirmer au lot 2 ». Jamais confirmées explicitement. **[STAT]** | Remplacer par un commentaire exact. | Recherche du mot « provisoires » : aucun résultat. |
| MIN-4 | §16 : journal | Prompts résumés au lieu du texte exact ; colonnes « source » et « analyse critique » absentes. **[DOC]** | Compléter à partir de la transcription. | Relecture de l'auteur. |
| MIN-5 | §13 : tests documentés | La campagne a une sensibilité limitée : SAV-15 seul ne détecte pas l'absence de confirmation de réinitialisation ; les annonces vocales ne sont détectables par aucun test. **[EXÉC]** contrôles négatifs. | Ajouter à SAV-15 la vérification qu'une boîte est ouverte avant la suppression ; test manuel avec lecteur d'écran. | Relancer la mutation correspondante. |
| MIN-6 | Décision D5 (« un indice par question ») | Après une explication puis « Réessayer » et une nouvelle erreur, l'indice est proposé de nouveau (17 questions sur 17). **[EXÉC]** AF-02. La décision est ambiguë (un niveau d'indice, ou un seul indice). | Confirmer l'intention ; documenter ou limiter. | AF-02 adapté. |
| MIN-7 | Documentation | La traçabilité omettait des exigences du cahier (§2.3, §5, §6.2, §9, §10.3, §13.2, §13.4, §16). **[DOC]** | **Corrigé dans cet audit** (`TRACABILITE.md` §7). | `doc-check.js` : 15 contrôles sur 15. |
 
### 3.4 Améliorations facultatives
 
| ID | Amélioration |
|---|---|
| FAC-1 | Thème sombre et contrôle de la taille du texte (non retenus). |
| FAC-2 | Libellés de statut plus neutres (« Avec aide », « Expliquée ») au lieu de « À revoir ». |
| FAC-3 | Un exemple de SMS et au moins un scénario hors entreprise par leçon. |
| FAC-4 | Un second scénario de transfert et une activité « lire une adresse web ». |
| FAC-5 | Libellé « Un mot vous bloque ? » sur le rappel « Vocabulaire ». |
| FAC-6 | Mesure réelle des durées affichées (20 à 30 minutes). |
| FAC-7 | Fusion des progressions entre onglets ; migrations de sauvegarde réelles. |
| FAC-8 | Vocabulaire unifié pour « vérifier par un moyen que l'on choisit soi-même ». |
 
## 4. Ce que l'audit n'a pas trouvé (vérifié par exécution)
 
- Aucun texte parasite sur 93 affichages (AF-07).
- Les 68 mauvais choix essayés ont tous une explication (AF-06).
- Aucune impasse après explication ou indice (AF-01, AF-02) ; reprise correcte en fin de parcours (AF-10) ; réponses incomplètes bien gérées (AF-03, AF-04).
- HTML valide, 24 fichiers en ES5, archive identique au dossier (AF-08, inspection statique).
- La campagne détecte 5 défauts injectés sur 6.
 
## 5. Conclusion honnête
 
**Vérifié.** Dans Chromium 153, en `file://` : le parcours complet, les 17 questions, les aides, la sauvegarde, la reprise, la réinitialisation, les données invalides, le stockage défaillant (simulé), l'absence de requête réseau, le clavier, les écrans, le zoom, les contrastes, une analyse automatique sans violation, la détection de 5 défauts injectés sur 6.
 
**Incertain.** L'effet pédagogique réel ; le comportement dans Firefox, Safari, Edge (en particulier la CSP) ; les annonces vocales ; la compatibilité mobile réelle ; la compréhension de la page « Sauvegarde et confidentialité » ; la qualité des conseils faute de relecture externe ; les validations de l'auteur non retrouvées (voir le journal).
 
**À tester manuellement.** MAN-01 à MAN-15 et les 15 procédures de `TESTS-MANUELS.md`. Avant toute présentation : ouvrir le site dans Firefox et Safari (5 minutes).
 
**Le projet est-il prêt ?**
- **Comme prototype commenté** : oui, à condition de dire clairement ce qui manque (bilan, sources) et de l'avoir ouvert dans le navigateur de la présentation.
- **Comme version 1.0 conforme au cahier** : **non.** Deux fonctions « Indispensables » (F14, F17) sont absentes, F01 est incomplète, des livrables du dossier manquent (BLQ-1 à 3), et plusieurs écarts pédagogiques importants subsistent (IMP-2 à IMP-8).
 
## 6. Contrôles négatifs de la campagne
 
| Défaut injecté | Détecté par | Résultat |
|---|---|---|
| Résultat « solved » au lieu de « solved_hint » après indice | Q1.3-IND, SAV-03b | Détecté |
| Lien « Continuer » renvoyant à l'accueil | Q1.3-OK, Q2.1-OK | Détecté |
| Dernière étape ouverte non enregistrée | SAV-12 | Détecté (SAV-08 ne le voit pas : sa sauvegarde est posée à l'avance) |
| Indice qui révèle la réponse | Q1.3-IND | Détecté |
| Réinitialisation sans confirmation | SAV-14 (bloqué), SAV-16, SAV-17 | Détecté (SAV-15 passe à tort) |
| Annonce vocale supprimée | aucun | **Non détectable** sans lecteur d'écran |
 
## 7. Plan de correction priorisé (aucune modification sans ton accord)
 
| Rang | Lot | Contenu | Impact | Validation nécessaire |
|---|---|---|---|---|
| 1 | A. Vérifications manuelles | IMP-10 : Firefox, Safari, mobile, lecteur d'écran | Aucun changement de code. Peut révéler un défaut bloquant (CSP). | Toi |
| 2 | B. Corrections mineures | MIN-1, MIN-3, MIN-5, MIN-6 (après ta décision) | Petit : une feuille de style, un commentaire, un test. | Régression complète |
| 3 | C. Fonctions manquantes | BLQ-1 bilan, BLQ-2 sources, IMP-1 accueil | **Majeur** : deux nouvelles routes et vues, nouveaux textes, premiers liens externes. Le format de sauvegarde ne change pas. | Textes et liste de sources : toi |
| 4 | D. Reformulations sans nouveau contenu | IMP-3, IMP-7, IMP-8, IMP-4 en réutilisant les notes validées | Modéré : textes validés modifiés, tests adaptés | Chaque formulation : toi |
| 5 | E. Nouveau contenu pédagogique | IMP-2, IMP-5, IMP-6, IMP-11, lignes « À retenir », fiches IMP-9 | **Majeur** : nouveaux messages et questions, réécriture des notes citant des lettres | Toi, puis pilote avec apprenants |
| 6 | F. Pilote | Protocole de `REVUE-PEDAGOGIQUE.md` | Aucun code | Toi |
| 7 | G. Dossier | BLQ-3 : journal, justification, références | Documents | Toi |
 
**Décisions attendues :** ordre des lots ; la sémantique de l'indice (MIN-6) ; le moment où une lecture est « Terminée » (MIN-2) ; la validation de la liste des sources.
 
