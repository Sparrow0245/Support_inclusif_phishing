# Limites connues, défauts résiduels et évolutions
 
Ce document sépare trois choses : ce que le site **ne fait pas par conception**, ce qui **n'a pas été vérifié**, et ce qui **reste à corriger ou à ajouter**. Rien de ce qui est listé en sections 3 et 4 n'est livré.
 
## 1. Limites de conception (voulues ou inévitables)
 
| Limite | Explication |
|---|---|
| Aucun compte | Le site ne connaît pas l'utilisateur. |
| Sauvegarde locale non synchronisée | La progression reste dans un navigateur, sur un appareil. Elle ne passe pas d'un appareil, d'un navigateur ou d'un profil à l'autre. |
| Effacement possible | Vider les données du site, réinitialiser le navigateur ou changer de profil supprime la progression. La navigation privée ne la conserve pas. |
| Données non confidentielles | `localStorage` n'est pas un espace sécurisé : toute personne ayant accès au navigateur peut lire ou modifier `pdp:save`. Sur un fichier ouvert en `file://`, d'autres pages locales du même navigateur peuvent aussi le lire (observé dans Chromium). Le site n'y stocke aucun secret ni donnée personnelle. |
| Deux onglets | Si le site est ouvert dans deux onglets, le dernier enregistrement remplace l'autre (observé dans le test SAV-18). |
| Évaluation par choix fermés | Les activités mesurent la reconnaissance. Elles ne mesurent ni le comportement réel, ni la capacité à repérer un indice dans une vraie messagerie. Une réponse « Réussie » peut résulter d'une élimination. |
| Périmètre : courriels | Seuls des courriels fictifs sont traités. Le SMS (33700) est cité, sans exemple. Pas d'appel, de QR code ni de réseau social. |
| Pas de glisser-déposer | L'association se fait par listes déroulantes. |
| Aucune mesure de durée | Les durées affichées (20 à 30 minutes au total) sont indicatives et **n'ont pas été mesurées**. |
 
## 2. Limites de vérification : ce qui n'a pas pu être contrôlé
 
### 2.1 Tests non exécutés (procédures dans `tests/matrice-tests.md`, MAN-01 à MAN-15)
 
| ID | Test | Pourquoi non exécuté |
|---|---|---|
| MAN-01 | Firefox : ouverture, parcours, sauvegarde, politique CSP | Aucun Firefox disponible |
| MAN-02 | Safari (macOS, iOS) : idem + boîte de confirmation | Aucun appareil Apple |
| MAN-03 | Edge | Non disponible |
| MAN-04 | Téléphone réel : tactile, clavier virtuel, rotation, zoom | Seul un écran mobile émulé (320 × 640) a été testé |
| MAN-05 à 07 | Lecteurs d'écran NVDA, VoiceOver, TalkBack | Aucun lecteur d'écran disponible |
| MAN-08 | Navigation privée réelle | Refus de stockage simulé seulement |
| MAN-09 | Quota de stockage réellement saturé | Refus d'écriture simulé seulement |
| MAN-10 | Contraste élevé réel du système | Émulation « forced-colors » de Chromium seulement |
| MAN-11 | Zoom du navigateur à 400 % et zoom du texte seul | Équivalents émulés seulement |
| MAN-12 | Hébergement statique (https) et en-têtes de sécurité | Le site n'a été ouvert qu'en `file://` |
| MAN-13 | Essais avec de vrais apprenants | Aucun essai réalisé |
| MAN-14 | Relecture pédagogique des contenus par un tiers | Non réalisée |
| MAN-15 | Fonctionnement hors connexion réel (mode avion) | Seule l'absence de requête réseau a été observée |
 
### 2.2 Limites de l'audit d'accessibilité
 
- Ce qui a été fait : analyse automatique axe-core (WCAG 2.0 à 2.2 niveau AA et bonnes pratiques) sur 113 états de pages et d'activités, **sans violation détectée** ; mesures de typographie, de contraste, de cibles, d'espacement du texte, de zoom, de tabulation, de mouvement réduit et de couleurs forcées dans Chromium.
- Ce que cela ne prouve pas : un outil automatique ne couvre qu'une partie des critères. Aucun lecteur d'écran, aucun autre navigateur, aucun appareil réel et aucune personne en situation de handicap n'ont servi aux essais. La compatibilité avec les technologies d'assistance est **non vérifiée**.
- **Aucune conformité WCAG ni RGAA n'est revendiquée.** Le cahier des charges exclut explicitement cette promesse sans audit formel.
- axe-core relit les feuilles de style par `XMLHttpRequest`, refusé sur `file://`. Une règle qui en dépend (verrouillage de l'orientation) n'a pas pu s'appuyer sur cette lecture ; l'absence de toute règle d'orientation dans les feuilles de style a été vérifiée à la main.
 
### 2.3 Autres limites de vérification
 
- **Un seul navigateur** : Chromium 153, en mode sans fenêtre, site ouvert en `file://`.
- **Évaluation pédagogique** : revue par analyse uniquement ([REVUE-PEDAGOGIQUE.md](REVUE-PEDAGOGIQUE.md)). Aucune mesure d'apprentissage.
- **Scripts de tests de développement non conservés.** Pendant le développement, des tests de contenu, de moteur, de sauvegarde, de syntaxe et un test jsdom ont été exécutés ; leurs scripts ont disparu lors de réinitialisations de l'environnement. Leurs résultats ne sont pas reproductibles avec les fichiers livrés. **Seule la campagne `tests/` (191 tests) est rejouable.**
- **Sources** : les conseils de cybersécurité ont été confrontés à des sources officielles pendant la conception (Cybermalveillance.gouv.fr, notamment). Aucune table de correspondance conseil-source n'est livrée et aucune relecture externe n'a eu lieu.
 
## 3. Défauts résiduels (livrés tels quels)
 
Ils sont connus et **non corrigés**. Le détail et les corrections proposées sont dans [REVUE-PEDAGOGIQUE.md](REVUE-PEDAGOGIQUE.md).
 
### 3.1 Priorité haute (pédagogie et sûreté)
 
| N° | Défaut |
|---|---|
| 1 | Leçon 2 : l'objectif « comparer trois messages avec une grille » n'est pas évalué ; chaque message est décidé seul. |
| 3 | Q1.1 reprend le courriel de la lecture guidée, dont la légende donne les réponses : mesure faible du transfert. |
| 8 | Le principe « un indice ne prouve rien à lui seul » côtoie « la demande d'informations bancaires est à elle seule une raison de ne pas répondre » : contradiction apparente. |
| 9 | Sur 7 messages fictifs, 6 sont suspects et 1 est légitime : biais « tout message est un piège ». |
| 12 | Vrai/faux : après une erreur à l'étape 1, l'explication affichée commente les options B, C, D et n'explique pas l'étape 1. |
| 23 | Retours positifs : le « pourquoi » manque (Q1.3) et le bloc « Pourquoi les autres choix… » n'existe qu'en leçon 3. |
| 24 | Les activités à choix fermés ne prouvent pas l'apprentissage. |
| 25 | Q3.1 conseille d'ouvrir « le site officiel » : un moteur de recherche pourrait afficher une annonce frauduleuse. |
| 29 | Q1.2 (comparaison caractère par caractère) s'oppose aux adaptations pour la dyslexie et la basse vision. |
 
### 3.2 Défauts techniques ou d'interface connus
 
- Les choix verrouillés après validation apparaissent en gris clair.
- Q2.5 : à 320 px, une option peut être plus large que la liste fermée ; un écho visible du choix existe (non lu par les lecteurs d'écran).
- La barre de progression utilise l'élément natif `<progress>`.
- Les statuts « Terminée » pour une lecture ou un récapitulatif sont attribués dès l'ouverture, pas après une action.
- Aucun contrôle de taille de texte dans le site ; thème sombre non prévu.
- La langue des emprunts (« phishing ») n'est pas annotée.
- Le mécanisme de migration de sauvegarde est testé avec de fausses versions seulement ; aucune migration réelle n'existe.
- Les textes d'interface créés pendant le développement (messages d'état, avis de recommencement, page Sauvegarde) ne proviennent pas de contenus validés.
- Les lignes « À retenir » n'existent pas ; la leçon 2 n'a pas de récapitulatif.
 
### 3.3 Éléments du cahier des charges non livrés
 
Bilan global (F14), page « Sources » (F17), explication du fonctionnement et objectifs sur l'accueil, justification universitaire d'une page. Le journal de conception n'existe que comme brouillon à relire et compléter. Voir [TRACABILITE.md](TRACABILITE.md).
 
## 4. Évolutions envisageables (non livrées)
 
| Domaine | Évolution |
|---|---|
| Contenu | Un nouveau courriel pour Q1.1 ; deux messages légitimes à traits alarmants ; une activité « lire une adresse web » ; une variante avec bonne adresse mais demande suspecte ; un récapitulatif de leçon 2 ; un exemple hors entreprise par leçon ; un exemple de SMS. |
| Explications | Notes spécifiques à l'étape 1 des vrai/faux ; bloc « Pourquoi les autres choix… » étendu aux leçons 1 et 2 ; raisons ajoutées aux retours positifs. |
| Interface | Grille ouverte en Q2.1 puis repliée ; libellé « Un mot vous bloque ? » ; libellés de statut neutres ; contrôle de taille de texte ; page « Sources » ; bilan final. |
| Vérification | Tests dans Firefox, Safari, Edge ; essais avec lecteurs d'écran ; appareils réels ; pilote avec 5 à 8 apprenants ; audit d'accessibilité par un tiers. |
| Technique | Fusion des progressions entre onglets ; migrations de sauvegarde réelles ; hébergement avec en-têtes de sécurité. |
 
## 5. Constats de l'audit final
 
L'audit final ([AUDIT-FINAL.md](AUDIT-FINAL.md)) ajoute à la liste ci-dessus, avec preuve :
 
- **Exécutés :** après une erreur à l'étape 1 des quatre vrai/faux, l'explication commente des propositions non choisies (AF-05) ; avec JavaScript désactivé, un message de chargement trompeur s'ajoute au message `<noscript>` (AF-09) ; une lecture est « Terminée » dès l'ouverture (AF-11).
- **Analyse des données (inspection statique) :** les 4 affirmations vrai/faux ont toutes la réponse « Faux » ; leur bonne justification est toujours la première proposition et la plus longue ; sur 16 choix à trois options ou plus, la bonne réponse est la plus longue dans 12 cas.
- **Non réalisés indispensables :** bilan final (F14), page Sources (F17), accueil incomplet (F01).
 
