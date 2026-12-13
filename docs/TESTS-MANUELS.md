# Instructions de test manuel
 
Ces procédures permettent de **vérifier soi-même** le site dans un vrai navigateur.
Les résultats attendus sont décrits d'après le code et d'après les tests automatisés dans Chromium.
**Aucun résultat observé n'est fourni ici** : la fiche de relevé à la fin est vide, à remplir par la personne qui teste.
 
## Préparation
 
1. Ouvrir `public/index.html` (ou l'URL du site déployé) dans le navigateur à tester (profil neuf de préférence).
2. Ouvrir les outils de développement (F12).
   - Chrome et Edge : onglet **Application**, puis **Stockage local** (Local Storage), puis le fichier ou le site.
   - Firefox : onglet **Stockage**, puis **Stockage local**.
   - Safari : activer le menu Développement, puis onglet **Stockage**.
3. La seule clé créée par le site est `pdp:save`.
4. Pour repartir de zéro : supprimer la clé `pdp:save`, ou utiliser « Réinitialiser ma progression ».
5. Pour modifier la valeur : console des outils, `localStorage.setItem('pdp:save', '…')`, puis recharger la page.
 
> Sur un fichier ouvert directement (`file://`), le stockage peut être partagé avec d'autres pages locales du même navigateur.
> Utiliser un profil neuf évite de mélanger des données.
 
## Procédures
 
### TM-01 Ouverture et premier lancement
- **Prérequis :** profil neuf, aucune clé `pdp:save`.
- **Étapes :** ouvrir `public/index.html` (ou l'URL du site). Lire la page.
- **Attendu :** titre « Phishing : déjouer le piège » ; trois cartes de leçon, chacune « À faire · 0 étape sur … » ; bouton « Commencer par la leçon 1 » ; phrase « Votre progression est enregistrée dans ce navigateur, sur cet appareil. » ; aucune clé `pdp:save` ; aucun message d'erreur.
 
### TM-02 Bonne réponse sans aide (texte à trous, Q1.3)
- **Prérequis :** aucune sauvegarde. Ouvrir l'accueil, la leçon 1, puis l'étape « Texte à trous ». Adresse directe : l'adresse du site suivie de `#/lecon/1/etape/l1-q3`.
- **Étapes :**
  1. Blanc 1 : choisir « ne clique sur aucun lien du message ».
  2. Blanc 2 : choisir « par un moyen que je choisis moi-même, comme l'application ou le site officiel que j'ouvre habituellement ».
  3. Cliquer « Vérifier ma réponse ».
- **Attendu :** retour intitulé « Réponse attendue. » avec le texte « Vous ne cliquez pas. Vous vérifiez avec un moyen que vous choisissez. … » ; les choix sont verrouillés ; le bouton « Vérifier ma réponse » disparaît ; lien « Continuer » ; focus sur le titre du retour ; clé `pdp:save` : `l1-q3` vaut `solved` et `last` vaut `l1-q3`.
 
### TM-03 Mauvaise réponse, puis indice, puis nouvelle tentative
- **Prérequis :** `#/lecon/1/etape/l1-q3`, aucune réponse donnée.
- **Étapes :**
  1. Blanc 1 : « clique sur le lien pour voir ce qui se passe ». Blanc 2 : n'importe quelle proposition. Cliquer « Vérifier ma réponse ».
  2. Lire le retour. Vérifier la clé `pdp:save`.
  3. Cliquer « Demander un indice ». Lire l'indice.
  4. Corriger les deux blancs (voir TM-02). Cliquer « Vérifier ma réponse ».
- **Attendu :**
  - Après l'erreur : retour « Pas encore. » ; deux boutons « Voir l'explication » et « Demander un indice » ; la bonne réponse n'est pas affichée ; pas de lien « Continuer » ; choix verrouillés ; **aucune entrée `l1-q3`** dans `steps`.
  - Après l'indice : retour « Indice » avec « Pour chaque blanc, demandez-vous : ce choix m'expose-t-il à un risque si le message est faux ? » ; les choix sont de nouveau modifiables ; toujours aucune entrée `l1-q3`.
  - Après la bonne réponse : « Réponse attendue. » ; `l1-q3` vaut `solved_hint` ; sur la page de la leçon, l'étape affiche « Réussie avec indice ».
 
### TM-04 Mauvaise réponse, puis explication, puis réessai
- **Prérequis :** `#/lecon/1/etape/l1-q3`, profil neuf ou clé supprimée.
- **Étapes :**
  1. Mauvaise réponse au blanc 1 (« clique sur le lien… »). Valider.
  2. Cliquer « Voir l'explication ».
  3. Cliquer « Réessayer ». Choisir les bonnes réponses. Valider.
- **Attendu :**
  - Après l'explication : titre « Explication » ; « Réponse attendue : » suivi de la bonne proposition ; le texte « Un lien ou un fichier peut mener à un faux site ou contenir un virus. Le plus sûr est de ne pas cliquer et de ne pas ouvrir. » ; boutons « Réessayer » et « Continuer » ; `l1-q3` vaut `explained` ; la leçon affiche « À revoir ».
  - Après le réessai : « Réponse attendue. » ; `l1-q3` **reste** `explained`.
 
### TM-05 Progression et reprise
- **Prérequis :** clé supprimée.
- **Étapes :**
  1. Ouvrir `#/lecon/1/etape/l1-q2`. Choisir « A. securite@banque-exemple.example ». Valider. Cliquer « Continuer ».
  2. Retourner à l'accueil. Lire la carte de la leçon 1. Cliquer « Reprendre ».
  3. Ouvrir la page de la leçon 1. Recharger la page.
- **Attendu :** après l'étape 1 : `l1-q2` vaut `solved` ; l'accueil propose « Reprendre » vers l'étape ouverte en dernier (ici « Texte à trous ») ; la leçon 1 affiche « En cours · 1 étape sur 7 » et l'étape QCM « Réussie » ; ces informations sont identiques après rechargement.
 
### TM-06 Recommencer une activité
- **Prérequis :** TM-05 effectué (`l1-q2` terminée).
- **Étapes :** ouvrir `#/lecon/1/etape/l1-q2`. Lire l'avis. Choisir une mauvaise adresse. Valider. Cliquer « Voir l'explication ». Ouvrir l'accueil sans cliquer « Continuer ».
- **Attendu :**
  - Avis : « Vous avez déjà terminé cette activité. Résultat actuel : Réussie. Vous pouvez la refaire : le résultat sera remplacé à la fin de cette nouvelle tentative. Si vous quittez avant la fin, il est conservé. »
  - Après l'explication : `l1-q2` vaut `explained`. La leçon affiche « À revoir ».
  - Variante : quitter la page **avant** d'avoir validé : `l1-q2` reste `solved`.
 
### TM-07 Réinitialisation
- **Prérequis :** une progression existe.
- **Étapes :** ouvrir « Sauvegarde et confidentialité » (lien en pied de page). Cliquer « Réinitialiser ma progression ». Appuyer sur Échap. Recommencer, cliquer « Annuler ». Recommencer, cliquer « Réinitialiser ».
- **Attendu :** une boîte de confirmation s'ouvre ; le focus est sur « Annuler » ; le texte indique « Vous ne pourrez pas la récupérer. » ; Échap et « Annuler » ne suppriment rien et rendent le focus au bouton ; « Réinitialiser » supprime la clé `pdp:save`, ramène à l'accueil avec le message « La progression a été réinitialisée. » ; l'accueil est à zéro, y compris après rechargement.
 
### TM-08 Contenu de `localStorage`
- **Étapes :** après TM-05, lire la valeur de `pdp:save`.
- **Attendu :** `{"schema":1,"last":"…","steps":{…}}` ; chaque valeur de `steps` est `read`, `solved`, `solved_hint` ou `explained` ; **aucune réponse, aucun texte libre, aucune date, aucune donnée personnelle** ; une seule clé dans le stockage local ; moins de 200 caractères pour quelques étapes.
- **À ne pas conclure :** cette donnée n'est ni secrète ni protégée. Toute personne ayant accès au navigateur peut la lire ou la modifier.
 
### TM-09 Données invalides
- **Étapes :** pour chaque valeur ci-dessous : `localStorage.setItem('pdp:save', VALEUR)`, recharger, lire l'accueil. Puis terminer une activité et relire la valeur.
  1. `{not json`
  2. `[]`
  3. `{"schema":1,"last":null,"steps":{"l1-q1":"zzz"}}`
- **Attendu :** message « La sauvegarde n'a pas pu être lue. Le parcours repart du début. » ; bouton « Commencer par la leçon 1 » ; la valeur n'est **pas** effacée au chargement ; elle est remplacée par une valeur valide à la première sauvegarde normale ; le message disparaît.
- **Cas particulier (aucun message attendu) :** `{"schema":1,"last":"l9-x","steps":{"l1-q1":"solved","vieille":"solved"}}`. Le site retient `l1-q1` (Réussie) et ignore les étapes inconnues. « Reprendre » est proposé.
 
### TM-10 Sauvegarde d'une version plus récente
- **Étapes :** `localStorage.setItem('pdp:save','{"schema":2,"last":null,"steps":{},"futur":true}')`. Recharger. Terminer une activité. Relire la valeur. Ouvrir « Sauvegarde et confidentialité » et réinitialiser.
- **Attendu :** message « Cette sauvegarde a été créée par une version plus récente du site. Elle n'est pas utilisée et elle est conservée telle quelle. … » ; aucune phrase « Votre progression est enregistrée » ; la valeur reste **inchangée** pendant la session ; la progression est visible en cours de session ; la réinitialisation supprime la valeur puis l'enregistrement redevient possible.
 
### TM-11 Stockage indisponible ou refusé — résultat attendu, non vérifié dans un vrai navigateur
- **Étapes :** dans les réglages du navigateur, bloquer les données de site (cookies et stockage) pour ce site ou pour tous les sites. Ouvrir le site. Terminer une activité. Recharger.
- **Attendu :** message « L'enregistrement n'est pas disponible dans ce navigateur. Vous pouvez continuer, mais la progression sera perdue quand vous fermerez ou rechargerez la page. » ; l'activité fonctionne ; la page de leçon affiche la progression en cours de session ; après rechargement, la progression est perdue et le message demeure.
- **Variante « plein » :** si l'écriture est refusée alors que la lecture fonctionne, le message est « Le navigateur refuse l'enregistrement (espace plein ou stockage restreint). Votre progression précédente a été retrouvée… ».
- **Remarque :** le comportement exact dépend du navigateur. Les messages d'indisponibilité du stockage et de refus d'écriture ont été testés par simulation dans Chromium seulement.
 
### TM-12 Clavier
- **Étapes :** sans souris, depuis l'accueil : Tab, Tab…, Entrée sur « Ouvrir la leçon 1 », puis sur une étape. Répondre à une question de chaque type : cases (Espace), boutons radio (flèches, Espace), listes (flèches), texte à trous. Valider avec Entrée. Ouvrir et fermer la confirmation de réinitialisation (Échap).
- **Attendu :** le premier Tab atteint « Aller au contenu » ; chaque élément atteint a un contour visible ; l'ordre de tabulation suit l'ordre de lecture ; après validation, le focus est sur le titre du retour ; la boîte de confirmation ne laisse pas le focus atteindre la page d'arrière-plan.
 
### TM-13 Petit écran et zoom
- **Étapes :** réduire la fenêtre à 320 px de large (ou le mode appareil des outils). Parcourir l'accueil, une leçon, Q2.5 (association) et la confirmation. Puis agrandir le texte à 200 % (zoom du navigateur).
- **Attendu :** aucun défilement horizontal ; aucun contenu coupé ; boutons et choix faciles à toucher ; adresses longues retournées à la ligne.
- **Non vérifié :** appareil réel, rotation, zoom par pincement, zoom du navigateur à 400 %.
 
### TM-14 Aucune requête réseau, aucun cookie
- **Étapes :** onglet **Réseau**, recharger, parcourir une leçon. Onglet Application, **Cookies**.
- **Attendu :** uniquement des requêtes de fichiers locaux (ou du site hébergé) ; aucune requête vers un autre hôte ; aucun cookie.
 
### TM-15 Exemples inertes
- **Étapes :** ouvrir `#/lecon/1/etape/l1-lecture` et `#/lecon/2/etape/l2-q1`. Passer la souris et cliquer sur les adresses, liens et pièces jointes affichés dans le courriel fictif.
- **Attendu :** ce sont de simples textes : aucun lien, aucun téléchargement, aucune ouverture de page.
 
## Fiche de relevé (à remplir par la personne qui teste)
 
| ID | Date | Navigateur et version | Résultat observé | Statut (réussi / échoué / bloqué) |
|---|---|---|---|---|
| TM-01 | | | | |
| TM-02 | | | | |
| TM-03 | | | | |
| TM-04 | | | | |
| TM-05 | | | | |
| TM-06 | | | | |
| TM-07 | | | | |
| TM-08 | | | | |
| TM-09 | | | | |
| TM-10 | | | | |
| TM-11 | | | | |
| TM-12 | | | | |
| TM-13 | | | | |
| TM-14 | | | | |
| TM-15 | | | | |
 
Les 15 procédures supplémentaires **non exécutées** (autres navigateurs, lecteurs d'écran, appareils réels, essais avec des apprenants) sont décrites dans `../tests/matrice-tests.md`, tests MAN-01 à MAN-15.
 
