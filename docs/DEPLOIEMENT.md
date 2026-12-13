# Déploiement : GitHub, puis Vercel
 
> **Statut.** Les étapes ci-dessous n'ont **pas** été exécutées sur de vrais comptes GitHub et Vercel : aucun déploiement n'a été fait, aucune URL publique n'existe encore.
> Elles s'appuient sur la documentation officielle de Vercel consultée pendant la préparation et sur des essais avec un serveur local. Chaque point non vérifié est signalé.
 
## 1. Ce qui est vérifié et ce qui ne l'est pas
 
| Point | Statut | Preuve ou limite |
|---|---|---|
| Les 28 ressources de `index.html` sont servies avec les bons types (`text/css`, `text/javascript`) | **Vérifié** | Serveur HTTP statique local |
| Tous les chemins sont relatifs ; aucun chemin absolu, aucune balise `<base>` | **Vérifié** | Inspection statique et serveur local |
| Les trois leçons, la navigation, la sauvegarde, la reprise, la réinitialisation, le clavier, les écrans : 170 tests rejoués, 169 réussis | **Vérifié** | Serveur HTTP local, Chromium 158. Le seul échec (SEC-04) vient du test, qui supposait des adresses `file://` |
| `localStorage` : écriture, persistance au rechargement et dans un nouvel onglet, absence de progression dans un autre profil ; la CSP refuse réseau, script en ligne et formulaire externe | **Vérifié** | Origines HTTP et HTTPS locales (certificat auto-signé), 20 contrôles sur 20 |
| Le site fonctionne servi depuis un dossier `public/` | **Vérifié** | 10 contrôles sur 10, serveur local |
| Déploiement réel sur Vercel, URL publique, réglages du compte | **Non vérifié** | À faire par toi |
| Firefox, Safari, Edge, téléphone réel, lecteur d'écran | **Non vérifié** | Voir `TESTS-MANUELS.md` |
| Comportement des en-têtes, du cache et de la protection des déploiements chez Vercel | **Non vérifié** | Seule la documentation a été lue |
 
## 2. Contenu du dépôt
 
```
phishing-dejouer-le-piege/
├─ public/    le site : c'est le seul dossier publié
├─ docs/      la documentation (non publiée)
├─ tests/     les outils de test et leurs résultats (non publiés)
├─ README.md, SUIVI.md, .gitignore
```
 
Avec le préréglage **Other**, Vercel sert le dossier `public` s'il existe, sinon la racine du projet (documentation officielle « Configuring a Build »). Le dossier `public/` évite donc de publier la documentation, le journal de conception et les résultats de tests.
 
## 3. Envoyer le projet sur GitHub
 
### 3.1 Créer le dépôt
1. Sur GitHub : **New repository**. Nom suggéré : `phishing-dejouer-le-piege`.
2. Choisis **Public** ou **Private**. Le journal de conception (`docs/JOURNAL-DE-CONCEPTION-IA.md`) est un **brouillon** qui résume tes échanges avec l'IA : relis-le avant de rendre le dépôt public.
3. **Ne coche pas** « Add a README », « Add .gitignore » ni de licence : le dépôt contient déjà ces fichiers.
 
### 3.2 Option A : interface web, sans installer Git
1. Décompresse l'archive. Ouvre le dossier `phishing-dejouer-le-piege/`.
2. Sur la page du dépôt vide : **uploading an existing file**.
3. Fais glisser le **contenu** du dossier (`public/`, `docs/`, `tests/`, `README.md`, `SUIVI.md` et le fichier caché `.gitignore`), pas le dossier parent ni l'archive.
4. L'interface web peut limiter le nombre de fichiers envoyés en une fois (limite non vérifiée ici). Si elle refuse, envoie par lots : `public/`, puis `docs/`, puis `tests/`, puis les fichiers de la racine.
5. Le fichier `.gitignore` est **caché** sous Windows et macOS : active l'affichage des fichiers cachés pour le voir.
6. **Commit changes** sur la branche `main`.
 
### 3.3 Option B : Git en ligne de commande
Depuis le dossier `phishing-dejouer-le-piege/` décompressé :
```
git init -b main
git add .
git status
git commit -m "Version initiale"
git remote add origin https://github.com/<ton-compte>/phishing-dejouer-le-piege.git
git push -u origin main
```
Avant le `commit`, lis la liste de `git status` : elle doit montrer les dossiers `public/`, `docs/`, `tests/` et les fichiers de la racine, sans `node_modules/`.
 
### 3.4 Vérifier sur GitHub
- La page d'accueil du dépôt affiche le `README.md`.
- Les dossiers `public/`, `docs/`, `tests/` sont présents, et `public/index.html` aussi.
- Aucun dossier `node_modules/` n'est présent.
 
## 4. Relier le dépôt à Vercel
 
1. Connecte-toi à Vercel avec ton compte GitHub.
2. **Add New… → Project**, puis **Import** du dépôt `phishing-dejouer-le-piege`.
3. Règle les paramètres comme ci-dessous.
4. **Deploy**.
 
| Paramètre | Valeur |
|---|---|
| Framework Preset | **Other** |
| Root Directory | `./` (laisser par défaut) |
| Build Command | **vide** : active le remplacement (« Override ») et laisse le champ vide pour ne lancer aucune construction |
| Output Directory | par défaut (`public`, utilisé automatiquement quand il existe) |
| Install Command | par défaut |
| Variables d'environnement | aucune |
 
Remarques :
- Aucun fichier `vercel.json` n'est nécessaire pour servir ce site.
- Il n'y a pas de `package.json` à la racine (le seul est dans `tests/`) : il n'y a donc rien à installer. **À confirmer** dans le journal de construction (« Build Logs ») après le premier déploiement.
- Si la page est introuvable (erreur 404) après le déploiement : vérifie que `index.html` est bien dans `public/` et que l'Output Directory est celui par défaut.
 
## 5. Obtenir une URL publique
 
- À la fin du déploiement, Vercel affiche une adresse du type `nom-du-projet.vercel.app`.
- La documentation de Vercel (« Deployment Protection ») indique que les URL de prévisualisation et les URL générées pour chaque déploiement peuvent être protégées par une connexion Vercel, alors que le **domaine de production** reste public. Partage donc le domaine de production, pas l'URL longue d'un déploiement.
- **Teste en navigation privée**, sans être connecté à Vercel : si une page de connexion s'affiche, ouvre **Settings → Deployment Protection**.
- Vérifie les conditions du plan que tu utilises (par exemple les usages autorisés). Ce point n'a pas été vérifié ici.
 
## 6. Vérifier le site en ligne (à faire par toi)
 
Ouvre l'URL de production dans **Chrome, Firefox et Safari** (et sur un téléphone). Suis les procédures de [TESTS-MANUELS.md](TESTS-MANUELS.md), en particulier :
1. TM-01 : l'accueil s'affiche, sans message d'erreur.
2. TM-02 à TM-04 : une bonne réponse, une erreur puis un indice, une erreur puis l'explication.
3. TM-05 : progression, rechargement, « Reprendre ».
4. TM-07 : réinitialisation avec confirmation.
5. Fais les trois leçons en entier.
6. TM-14 : onglet « Réseau » : aucune requête vers un autre domaine ; Application → Cookies : aucun cookie.
7. Si la page reste sur « Le site est en cours de chargement » dans un navigateur : retire la balise `<meta http-equiv="Content-Security-Policy">` de `public/index.html` et redéploie (la compatibilité de la CSP avec Firefox et Safari n'est pas vérifiée).
 
## 7. Progression et `localStorage` en ligne
 
- La progression est enregistrée dans **le navigateur utilisé**, sur **cet appareil**. Elle n'est **pas synchronisée** entre appareils, navigateurs ou profils.
- Le stockage est propre à chaque **origine** (adresse du site). L'adresse de production, une adresse de prévisualisation et un domaine personnalisé ont donc des progressions séparées : changer d'adresse fait repartir de zéro. (Déduit du fonctionnement des navigateurs ; vérifié seulement sur des origines locales.)
- Vider les données du site efface la progression. Elle n'est pas confidentielle : toute personne qui utilise le navigateur peut la lire.
 
## 8. Confidentialité de l'hébergement
 
- Le site ne transmet jamais la progression. Mais **tout hébergeur** voit les requêtes qui lui demandent les fichiers (adresse IP, date, page demandée) et peut les journaliser.
- La page « Sauvegarde et confidentialité » du site le dit désormais.
- **N'active pas** les outils de mesure d'audience ou de performance de Vercel : ils ajouteraient une collecte de données. Leur état par défaut n'a pas été vérifié ici.
 
## 9. Mettre à jour le site
 
Modifie les fichiers, puis envoie les changements sur GitHub (interface web ou `git add . && git commit -m "…" && git push`). Vercel redéploie ensuite le site : c'est le comportement habituel de son intégration Git, non vérifié ici. Après une mise à jour, refais la vérification de la section 6.
 
## 10. Rejouer les tests
 
Les outils de `tests/` lisent le dossier local `public/`, pas une URL. Pour tester le site déployé, utilise les procédures manuelles de [TESTS-MANUELS.md](TESTS-MANUELS.md). Le mode d'emploi, les versions et les limites (lanceur pour Linux) sont dans [../tests/README.md](../tests/README.md).
 
