# Cahier des charges fonctionnel et pédagogique

## Site pédagogique inclusif : « Phishing, déjouer le piège »

**Version :** 1.0  
**Date :** 21 octobre 2026  
**Statut :** cahier des charges validé pour la phase de conception, avant développement
**Public cible :** adultes en formation
**Technologies prévues :** HTML, CSS et JavaScript, sans serveur
**Persistance :** sauvegarde locale facultative ou activée par défaut via `localStorage`, sans compte utilisateur

---

## 1. Présentation du projet

### 1.1 Contexte

Le projet consiste à concevoir un site pédagogique interactif de sensibilisation au phishing, aussi appelé *hameçonnage*. Le parcours reprend certains principes de progression et d’interaction popularisés par les applications de leçons courtes, notamment Duolingo, sans reproduire leur identité graphique.

Le site doit permettre aux apprenants de découvrir des notions, de les appliquer à des exemples fictifs et de recevoir un retour explicatif après chaque réponse. Il est conçu pour des adultes en formation qui peuvent présenter des niveaux variés de connaissances en cybersécurité, de maîtrise du numérique, de lecture et d’aisance avec les interfaces.

Le projet s’inscrit dans une démarche de conception universelle des apprentissages (CUA). L’inclusion et l’accessibilité doivent être prises en compte dès la conception et vérifiées lors des tests, plutôt que traitées comme des ajouts facultatifs.

### 1.2 Problématique

Comment concevoir un parcours numérique court, interactif et inclusif qui aide des adultes en formation à repérer des indices de phishing, à justifier leur analyse et à choisir une réaction adaptée, sans réduire l’apprentissage à la mémorisation de réponses ?

### 1.3 Objectif général

À l’issue du parcours, l’apprenant doit être capable d’analyser un message potentiellement frauduleux à partir d’indices observables, d’expliquer pourquoi ces indices méritent une vérification et de choisir une conduite à tenir adaptée.

### 1.4 Périmètre du projet

Le projet comprend :
- une page d’accueil présentant le thème, les objectifs et les modalités du parcours ;
- trois leçons progressives ;
- des activités interactives de type QCM, texte à trous, association, vrai/faux et mise en situation ;
- une correction explicative après chaque réponse ;
- la possibilité, après une erreur, de choisir entre lire une explication ou demander un indice ;
- un suivi de la progression ;
- une sauvegarde locale de la progression avec `localStorage` ;
- un récapitulatif final ;
- des consignes, visuels et interactions conçus en tenant compte de la CUA ;
- des tests fonctionnels, pédagogiques et d’accessibilité documentés.

### 1.5 Hors périmètre

La première version ne comprend pas :
- de comptes utilisateurs ;
- de serveur, de base de données distante ou de synchronisation entre appareils ;
- de tableau de bord enseignant ;
- de collecte centralisée des résultats ;
- de classement public ou de compétition entre apprenants ;
- de liens de phishing réellement actifs ;
- de pièces jointes exécutables ou de collecte de données personnelles ;
- de système de certification officielle ;
- de promesse de conformité complète à une norme d’accessibilité sans audit formel.

---

## 2. Public cible et besoins

### 2.1 Public

Le site est destiné à des adultes en formation. Aucun prérequis technique en cybersécurité ne doit être nécessaire.

### 2.2 Hétérogénéité prise en compte

Le parcours doit tenir compte de différences possibles concernant :
- les connaissances du phishing et des pratiques de sécurité ;
- l’aisance à utiliser un navigateur et des interfaces interactives ;
- la compréhension du vocabulaire technique ;
- la vitesse de lecture ;
- les préférences de représentation et les besoins d’accessibilité ;
- la confiance à répondre et à se tromper.

Ces caractéristiques sont des possibilités à anticiper, pas des suppositions sur chaque apprenant.

### 2.3 Principes d’expérience

Le site doit :
- présenter une consigne à la fois lorsque cela est possible ;
- préciser ce que l’apprenant doit faire et ce qui est attendu ;
- utiliser un vocabulaire clair et définir les termes techniques au premier emploi ;
- permettre de relire une consigne ;
- fournir un feedback respectueux, précis et utile ;
- rendre la progression visible sans mettre de pression ;
- éviter les chronomètres obligatoires et les pénalités qui entravent l’apprentissage ;
- permettre de recommencer une activité sans jugement.

---

## 3. Objectifs pédagogiques

### 3.1 Objectifs observables

À l’issue du parcours, l’apprenant doit pouvoir :

1. **Repérer** plusieurs indices qui peuvent rendre un message suspect.
2. **Décrire** les éléments du message sur lesquels repose son analyse.
3. **Distinguer** un indice de suspicion d’une preuve définitive.
4. **Comparer** des messages ou des situations à partir de critères explicites.
5. **Justifier** une décision en s’appuyant sur des éléments observables.
6. **Choisir** une réaction adaptée avant de cliquer, de répondre ou de transmettre des informations.
7. **Identifier** une conduite à tenir si des informations ont déjà été communiquées ou si un lien a été ouvert.

### 3.2 Critères de réussite généraux

L’apprenant réussit le parcours s’il peut :
- identifier des indices pertinents dans les situations proposées ;
- expliquer pourquoi ils appellent une vérification ;
- éviter de conclure uniquement à partir d’un indice isolé ;
- choisir une action prudente et cohérente avec la situation ;
- transférer ces principes à un exemple nouveau.

La réussite ne doit pas être définie uniquement par le score. Le score indique la performance sur les questions proposées, tandis que les justifications et les feedbacks permettent d’apprécier la compréhension.

### 3.3 Principes de progression

Le parcours va du guidage vers une autonomie croissante :
- **Leçon 1 :** repérage avec aide ;
- **Leçon 2 :** comparaison et justification ;
- **Leçon 3 :** transfert dans une mise en situation moins guidée.

---

## 4. Architecture du parcours

Le parcours est organisé en trois leçons, pour une durée indicative totale de **20 à 30 minutes**. Cette durée est une hypothèse de conception à vérifier lors des essais.

### 4.1 Accueil

L’accueil doit afficher :
- le titre du parcours ;
- une courte présentation du phishing ;
- les objectifs pédagogiques ;
- la durée indicative ;
- les trois leçons et leur progression ;
- une explication du fonctionnement des questions et des corrections ;
- une commande pour commencer ou reprendre le parcours ;
- une information claire sur la sauvegarde locale et ses limites.

### 4.2 Leçon 1 : Repérer les indices

**Durée indicative :** 7 à 10 minutes.  
**Objectif :** identifier des indices qui justifient de vérifier un message.

Activités prévues :
1. Présenter un courriel fictif, lisible et structuré.
2. Repérer des éléments tels que l’adresse de l’expéditeur, une demande inhabituelle, une urgence artificielle, une demande d’informations confidentielles ou un lien inattendu.
3. Répondre à des QCM.
4. Compléter une phrase à trous portant sur les précautions à prendre.

Aides :
- éléments du message clairement identifiés ;
- explication des termes nécessaires ;
- exemple commenté ;
- possibilité de consulter un indice après une erreur.

Production attendue :
- identifier au moins deux éléments pertinents ;
- expliquer, avec les moyens prévus par l’activité, pourquoi ils méritent une vérification.

### 4.3 Leçon 2 : Analyser et comparer

**Durée indicative :** 7 à 10 minutes.  
**Objectif :** interpréter des indices et justifier une décision.

Activités prévues :
1. Comparer plusieurs messages fictifs.
2. Associer un indice à une explication.
3. Répondre à des questions vrai/faux accompagnées d’une justification.
4. Choisir la meilleure justification parmi plusieurs propositions.

Les exemples doivent être variés. Certains messages peuvent être suspects malgré une présentation soignée ; d’autres peuvent contenir une erreur sans que cela suffise à établir une fraude.

Production attendue :
- choisir une décision cohérente ;
- l’appuyer sur des indices observables ;
- reconnaître qu’un indice isolé ne prouve pas nécessairement qu’un message est frauduleux.

### 4.4 Leçon 3 : Choisir la bonne réaction

**Durée indicative :** 6 à 10 minutes.  
**Objectif :** appliquer les connaissances à une situation concrète.

Activités prévues :
1. Présenter une situation fictive.
2. Proposer plusieurs réactions possibles.
3. Demander à l’apprenant de sélectionner la conduite la plus adaptée.
4. Présenter un scénario de transfert avec moins d’aide immédiate.
5. Afficher un récapitulatif des pratiques à retenir.

Les réactions proposées peuvent inclure :
- ne pas cliquer sur un lien suspect ;
- ne pas transmettre d’informations confidentielles ;
- vérifier la demande par un canal indépendant, en utilisant des coordonnées obtenues séparément ;
- signaler le message selon la procédure de l’organisation ;
- si une action risquée a déjà été effectuée, suivre les recommandations officielles adaptées à la situation et demander rapidement de l’aide au service compétent.

Les conseils exacts doivent être vérifiés à partir des sources de référence avant publication.

Production attendue :
- choisir une réaction prudente ;
- comprendre pourquoi elle est adaptée ;
- identifier la conduite générale à suivre en cas d’incident.

---

## 5. Types d’activités et règles de conception

### 5.1 QCM

- Présenter une question claire et un nombre raisonnable de réponses.
- Éviter les formulations inutilement complexes, les pièges linguistiques et les doubles négations.
- Rédiger des distracteurs plausibles, mais qui ne reposent pas sur des ambiguïtés injustes.
- Expliquer la réponse attendue et les erreurs fréquentes.
- Ne pas utiliser uniquement la couleur pour distinguer les réponses correctes et incorrectes.

### 5.2 Textes à trous

- Limiter le nombre de mots manquants par exercice.
- Fournir une phrase qui reste compréhensible dans son contexte.
- Éviter les réponses alternatives ambiguës si elles ne peuvent pas être reconnues par le système.
- Lorsque c’est pertinent, proposer une liste de mots à sélectionner plutôt que d’exiger une orthographe exacte.
- Expliquer le principe illustré par la phrase complétée.

### 5.3 Associations

- Employer des éléments courts et explicites.
- Si l’activité utilise le glisser-déposer, fournir une autre manière d’effectuer l’association, par exemple en sélectionnant successivement deux éléments.
- Ne pas faire dépendre la réussite de la précision du geste de souris.

### 5.4 Vrai ou faux

- Éviter de simplifier à l’excès les règles de cybersécurité.
- Inclure une explication après la réponse.
- Utiliser des affirmations qui évaluent une compréhension réelle, pas seulement la mémorisation d’un slogan.

### 5.5 Mises en situation

- Présenter le contexte et la décision attendue.
- Employer des exemples fictifs et crédibles.
- Expliquer pourquoi les autres réactions sont moins adaptées.
- Évaluer la qualité du raisonnement lorsque l’objectif porte sur la justification.

---

## 6. Feedback et gestion des erreurs

### 6.1 Feedback après chaque réponse

Chaque réponse doit déclencher un retour immédiat, avant le passage à la question suivante.

Le feedback doit :
- indiquer clairement si la réponse correspond à la réponse attendue ;
- expliquer le raisonnement ;
- relier la correction à un élément concret de la situation ;
- éviter les messages culpabilisants ou humiliants ;
- préciser les limites de la règle lorsqu’elles sont importantes ;
- permettre de poursuivre l’activité ou de réessayer selon la logique de la question.

### 6.2 Choix après une erreur

Après une réponse incorrecte, l’apprenant peut choisir entre :

**Option A : Voir l’explication**
- afficher la réponse attendue ;
- expliquer pourquoi elle est adaptée ;
- expliquer, lorsque c’est utile, pourquoi le choix effectué ne convient pas ;
- rappeler le principe à retenir.

**Option B : Demander un indice**
- donner une aide limitée qui attire l’attention sur un élément pertinent ;
- ne pas révéler directement la réponse ;
- laisser l’apprenant réessayer ;
- fournir l’explication complète après la tentative suivante ou lorsque l’apprenant la demande.

Le choix entre explication et indice doit être clairement libellé. Il ne doit pas dépendre uniquement d’une icône.

### 6.3 Principes de correction

- Les erreurs font partie de l’apprentissage.
- Les indices ne doivent pas conduire à une réponse unique lorsqu’il existe une ambiguïté réelle.
- Les feedbacks doivent être vérifiés sur le fond et sur la formulation.
- Si une question accepte plusieurs réponses raisonnables, elle doit être reformulée ou prévoir ces réponses.
- Les scores ne doivent pas sanctionner le fait d’avoir demandé de l’aide.

### 6.4 Tentatives et score

Le nombre de tentatives peut être illimité. La demande d’un indice ne doit pas bloquer la progression. Si un score est affiché, sa méthode de calcul doit être compréhensible et ne pas être présentée comme une mesure exhaustive de la compétence réelle.

---

## 7. Sauvegarde locale et gestion des données

### 7.1 Fonctionnement prévu

Le site utilise `localStorage` pour conserver, dans le navigateur de l’appareil :
- l’état de progression des leçons ;
- les activités terminées ;
- les réponses ou résultats nécessaires au récapitulatif ;
- les préférences non sensibles, si elles sont retenues.

La liste exacte des données sauvegardées doit être définie avant le développement. Il est recommandé de ne conserver que les données indispensables.

### 7.2 Limites à afficher

- Les données restent dans le navigateur et sur l’appareil utilisés.
- Elles ne sont pas automatiquement transférées sur un autre appareil.
- Elles peuvent être perdues si les données du site sont effacées, si le navigateur est réinitialisé ou si l’utilisateur change d’appareil ou de profil.
- La sauvegarde locale ne constitue pas un compte utilisateur ni une sauvegarde centralisée.
- Les données stockées dans le navigateur ne doivent pas être considérées comme inviolables ou confidentielles.
- Le site ne doit pas demander de données personnelles réelles pour fonctionner.

### 7.3 Contrôles de l’utilisateur

Le site devrait proposer :
- une indication de l’état de progression ;
- une commande pour reprendre le parcours ;
- une commande permettant de réinitialiser la progression ;
- une confirmation avant la suppression des données locales ;
- une information simple expliquant ce que la sauvegarde contient et où elle est conservée.

### 7.4 Robustesse

Le site doit gérer proprement l’absence de données sauvegardées, une progression corrompue ou un accès à `localStorage` indisponible. Dans ces cas, il doit permettre de continuer dans la mesure du possible et expliquer que la sauvegarde n’est pas disponible.

---

## 8. Conception visuelle et navigation

### 8.1 Identité visuelle

L’interface peut s’inspirer des applications de micro-apprentissage :
- progression par leçons ;
- étapes clairement identifiées ;
- cartes d’activité ;
- retours visuels sobres ;
- animations facultatives et non indispensables à la compréhension.

Elle ne doit pas copier les éléments de marque ou l’identité graphique de Duolingo. Les choix visuels doivent servir l’apprentissage plutôt que distraire.

### 8.2 Mise en page

- Hiérarchie claire des titres et des consignes.
- Paragraphes courts.
- Espacement suffisant entre les réponses.
- Contraste suffisant entre le texte et le fond.
- Taille de texte confortable et possibilité d’agrandissement.
- Affichage adapté aux petits et grands écrans.
- Pas de défilement horizontal nécessaire pour lire une activité standard.
- Pas d’information essentielle portée uniquement par une illustration.

### 8.3 Navigation

- Navigation cohérente entre accueil, leçons, activité et bilan.
- Boutons explicites : « Commencer », « Vérifier ma réponse », « Voir l’explication », « Demander un indice », « Continuer », « Reprendre » et « Réinitialiser ma progression », selon le contexte.
- État de progression compréhensible sans se fier uniquement à une animation.
- Possibilité de parcourir les commandes au clavier.
- Indication visible de l’élément qui reçoit le focus clavier.
- Absence de piège clavier.
- Aucun changement de contexte inattendu après une action.

### 8.4 Visuels et courriels fictifs

- Les courriels doivent être lisibles à l’écran et ne pas être présentés uniquement sous forme d’image.
- Les éléments utiles doivent être identifiés dans le texte ou accompagnés d’explications.
- Les icônes doivent avoir un sens clair et ne pas remplacer une consigne.
- Les couleurs doivent être accompagnées de texte, de formes ou d’étiquettes.
- Les adresses et domaines utilisés doivent être fictifs ou réservés aux exemples et ne doivent pas conduire à des sites dangereux.
- Aucun lien ne doit déclencher l’ouverture d’un véritable site de phishing.

---

## 9. Critères de conception universelle des apprentissages (CUA)

La CUA repose ici sur la prise en compte de plusieurs moyens de représentation, d’action et d’expression, et d’engagement. Les critères ci-dessous constituent des objectifs à vérifier, et non une déclaration automatique de conformité.

### 9.1 Représentation

| Critère | Vérification attendue |
|---|---|
| Texte et visuels complémentaires | Les informations essentielles restent disponibles en texte même si un visuel est présent. |
| Vocabulaire accessible | Les termes techniques sont définis lors de leur première apparition. |
| Structure explicite | Les titres, étapes et consignes rendent le parcours prévisible. |
| Courriels lisibles | Le contenu d’un message fictif peut être lu sans devoir déchiffrer une capture d’écran. |
| Indices identifiables | Les éléments à observer sont signalés sans donner automatiquement la réponse. |
| Pas de code couleur exclusif | Les états et catégories sont également identifiés par un libellé ou un autre indice visuel. |
| Compréhension progressive | Les exemples guidés précèdent les situations plus autonomes. |

### 9.2 Action et expression

| Critère | Vérification attendue |
|---|---|
| Commandes accessibles | Les interactions essentielles sont utilisables au clavier. |
| Cibles interactives | Les boutons et options sont suffisamment grands et espacés. |
| Alternative au glisser-déposer | Les associations peuvent être réalisées sans geste de glisser-déposer. |
| Réponses compréhensibles | Les choix sont formulés clairement et les réponses sélectionnées sont perceptibles. |
| Justification évaluée | Lorsque la justification est l’objectif, l’activité évalue effectivement le raisonnement et non la seule reconnaissance. |
| Retour sur l’action | Chaque réponse déclenche un feedback compréhensible. |
| Réessai possible | L’apprenant peut apprendre de son erreur et continuer sans pénalité liée à la demande d’aide. |

### 9.3 Engagement

| Critère | Vérification attendue |
|---|---|
| Objectifs annoncés | Chaque leçon annonce ce qui sera appris. |
| Progression visible | L’apprenant sait où il en est et ce qui reste à faire. |
| Difficulté graduelle | Le parcours va du guidage vers le transfert. |
| Choix de l’aide | Après une erreur, l’apprenant peut demander un indice ou lire l’explication. |
| Feedback encourageant | Les erreurs sont traitées de façon constructive, sans culpabilisation. |
| Pas de pression inutile | Aucun chronomètre obligatoire ni classement public n’est imposé. |
| Autonomie | L’apprenant peut relire les consignes et avancer à son rythme. |
| Réussite nuancée | Le score ne remplace pas la compréhension et la justification. |

### 9.4 Accessibilité technique complémentaire

Les vérifications doivent également couvrir :
- une structure HTML sémantique ;
- des libellés associés aux contrôles de formulaire ;
- un ordre de tabulation cohérent ;
- un focus clavier visible ;
- des contrastes de texte suffisants ;
- des messages de résultat qui peuvent être perçus par les technologies d’assistance ;
- un zoom du navigateur sans perte majeure de contenu ;
- un affichage adapté aux mobiles ;
- l’absence de clignotements ou d’animations indispensables ;
- une gestion respectueuse de la préférence de réduction des animations, si des animations sont ajoutées.

Ces vérifications s’inspirent des bonnes pratiques d’accessibilité numérique. Elles ne remplacent pas un audit complet ni des essais avec des utilisateurs aux besoins variés.

---



## 9 bis. Prise en compte de besoins spécifiques et diversité des profils

Cette section complète les principes généraux de CUA. Elle vise à anticiper certains obstacles que peuvent rencontrer des apprenants, sans supposer qu’un diagnostic entraîne automatiquement un besoin précis. Les besoins varient d’une personne à l’autre ; les options doivent donc être simples à activer, utiles à plusieurs profils et testées lorsque cela est possible.

### 9 bis.1 Dyslexie et difficultés de lecture

**Obstacles possibles**
- texte dense ou lignes longues ;
- police, taille ou espacement inconfortables ;
- consignes contenant plusieurs actions à réaliser simultanément ;
- vocabulaire technique non expliqué ;
- information importante noyée dans un paragraphe ;
- pression liée à une lecture rapide.

**Mesures de conception**
- employer une police d’interface simple et lisible, sans imposer une police dite « spéciale dyslexie » comme solution universelle ;
- permettre le zoom du navigateur et éviter les tailles de texte trop petites ;
- privilégier des paragraphes courts, des phrases directes et une hiérarchie de titres cohérente ;
- séparer les étapes d’une consigne et présenter une action principale à la fois ;
- expliquer les termes techniques au premier emploi ;
- éviter les blocs de texte en majuscules, les textes justifiés et les effets visuels décoratifs qui nuisent à la lecture ;
- utiliser un contraste suffisant et ne pas coder les informations uniquement par la couleur ;
- ne pas imposer de limite de temps pour lire ou répondre ;
- proposer, si cela est réalisable et utile, une lecture audio des consignes ou des contenus essentiels, sans remplacer la version textuelle.

**Critères de vérification**
- les consignes peuvent être comprises sans lire un long paragraphe ;
- la mise en page reste lisible avec un zoom ;
- les informations importantes sont faciles à repérer ;
- les réponses ne sont pas pénalisées pour des erreurs d’orthographe lorsque l’orthographe n’est pas la compétence évaluée ;
- aucune activité ne repose sur une lecture rapide.

### 9 bis.2 Autisme (TSA) et besoins de prévisibilité

Les personnes autistes ont des profils très divers. Certaines peuvent bénéficier d’une structure stable, d’un langage explicite et d’une réduction des stimulations ; ces adaptations ne sont pas nécessairement utiles ou souhaitées par toutes.

**Obstacles possibles**
- changements d’interface ou de consigne inattendus ;
- formulations ambiguës, implicites, ironiques ou figurées ;
- animations, sons ou éléments visuels distrayants ;
- consignes qui ne précisent pas ce qui est attendu ;
- retour de correction vague ou difficile à interpréter ;
- imprévisibilité de la progression.

**Mesures de conception**
- conserver une structure et une position des commandes cohérentes d’une leçon à l’autre ;
- annoncer les étapes du parcours et expliquer ce qui se passe après une réponse ;
- employer un langage concret, littéral et non culpabilisant ;
- expliciter les attentes et les critères de réussite ;
- éviter les sons automatiques, les animations indispensables et les changements brusques ;
- permettre de désactiver ou de réduire les animations non essentielles ;
- ne pas utiliser de chronomètre obligatoire, de récompense intrusive ou de pression sociale ;
- expliquer les feedbacks de manière précise : ce qui est correct, ce qui doit être revu et pourquoi ;
- proposer une possibilité de relire la consigne et de revenir aux informations utiles.

**Critères de vérification**
- la navigation et les commandes restent cohérentes ;
- les consignes précisent l’action attendue ;
- les animations ne sont jamais indispensables à la compréhension ;
- les corrections expliquent les attentes sans sous-entendus ni jugement sur la personne ;
- le parcours ne sanctionne pas le fait d’avancer lentement ou de demander une aide.

### 9 bis.3 TDAH et attention fluctuante

Le TDAH ne se manifeste pas de la même manière chez tout le monde. Le but n’est pas de présumer les capacités de l’apprenant, mais de limiter les distractions inutiles et de rendre les tâches faciles à suivre.

**Mesures de conception**
- proposer des activités courtes avec un objectif clairement affiché ;
- présenter une question principale à la fois ;
- limiter les éléments décoratifs, les notifications et les animations non essentielles ;
- afficher la progression et permettre de reprendre une activité ;
- fournir des feedbacks immédiats et structurés ;
- éviter les limites de temps obligatoires et les pénalités de vitesse ;
- conserver les consignes visibles pendant la réalisation de la tâche lorsque c’est possible.

**Critères de vérification**
- l’apprenant peut identifier rapidement la tâche à effectuer ;
- l’écran ne contient pas de distractions qui concurrencent la question ;
- la progression est visible et la reprise du parcours fonctionne si la sauvegarde est activée.

### 9 bis.4 Déficience visuelle, daltonisme et sensibilité aux contrastes

**Mesures de conception**
- fournir des contrastes suffisants entre texte et arrière-plan ;
- ne jamais transmettre une information uniquement par une couleur ;
- accompagner les états « correct », « incorrect », « sélectionné » ou « terminé » d’un libellé ou d’un autre signal ;
- utiliser une structure HTML sémantique et des intitulés explicites ;
- rendre les contrôles accessibles au clavier ;
- prévoir des descriptions textuelles utiles pour les images informatives ;
- garder le contenu des courriels fictifs sous forme de texte, et non uniquement dans une capture d’écran ;
- vérifier le site avec le zoom du navigateur et, si possible, avec un lecteur d’écran.

**Critères de vérification**
- l’état d’une réponse reste compréhensible sans distinguer les couleurs ;
- les images informatives disposent d’un équivalent textuel pertinent ;
- les commandes et résultats importants peuvent être identifiés au clavier et avec une technologie d’assistance lors des essais.

### 9 bis.5 Déficience auditive

Le parcours ne doit pas dépendre d’informations uniquement sonores.

**Mesures de conception**
- toute information transmise par un son doit également être présentée visuellement et par écrit ;
- aucune consigne importante ne doit être donnée uniquement à l’oral ;
- si des vidéos ou contenus audio sont ajoutés, fournir des sous-titres ou une transcription adaptée.

**Critères de vérification**
- le parcours complet reste compréhensible sans son ;
- les éventuels contenus audio disposent d’un équivalent textuel.

### 9 bis.6 Difficultés de compréhension, faible maîtrise du français ou faible littératie numérique

**Mesures de conception**
- utiliser des phrases simples sans infantiliser le public adulte ;
- définir les termes techniques, par exemple « expéditeur », « lien », « pièce jointe » et « hameçonnage » ;
- expliquer les icônes et ne pas supposer qu’elles sont universellement comprises ;
- donner un exemple de réponse lorsque cela aide à comprendre la tâche ;
- expliquer les étapes de navigation et les états des boutons ;
- éviter les connaissances préalables qui ne sont pas nécessaires à l’objectif ;
- proposer des exemples concrets et contextualisés.

**Critères de vérification**
- les termes indispensables sont expliqués ;
- chaque activité indique l’action attendue ;
- les icônes ne sont pas le seul moyen de comprendre une fonction ;
- la réussite ne dépend pas de connaissances techniques non enseignées dans le parcours.

### 9 bis.7 Principes communs

Les mesures suivantes s’appliquent à l’ensemble des profils :
- ne pas exiger que l’apprenant indique un diagnostic pour accéder aux aides ;
- proposer des options simples, telles que relire la consigne, demander un indice ou consulter une explication ;
- ne pas inférer un handicap ou un diagnostic à partir des résultats ;
- ne pas collecter de données de santé ou de données personnelles inutiles ;
- vérifier les besoins avec les personnes concernées lorsque des essais utilisateurs sont possibles ;
- décrire les adaptations comme des moyens de réduire des obstacles, et non comme une garantie qu’une activité convient à tout le monde.

### 9 bis.8 Grille de contrôle spécifique

Avant la mise en ligne, vérifier que :
- [ ] les textes sont lisibles, structurés et rédigés dans un langage clair ;
- [ ] les consignes sont explicites et décomposées si elles comportent plusieurs étapes ;
- [ ] aucune tâche ne dépend d’une lecture rapide ;
- [ ] l’interface conserve une structure stable entre les leçons ;
- [ ] les sons et animations ne sont pas nécessaires à la compréhension ;
- [ ] les animations non essentielles peuvent être évitées ou réduites ;
- [ ] la couleur n’est jamais l’unique indicateur d’un état ;
- [ ] les informations visuelles importantes disposent d’un équivalent textuel ;
- [ ] le site est utilisable sans son et au clavier ;
- [ ] les retours d’erreur sont précis, neutres et explicatifs ;
- [ ] les aides sont disponibles sans déclaration de diagnostic ;
- [ ] les critères ont été testés ou sont clairement identifiés comme restant à vérifier.


## 10. Exactitude des contenus et sécurité pédagogique

### 10.1 Principes de fond

Le site doit rappeler que :
- le phishing cherche souvent à tromper la personne pour l’amener à cliquer, à communiquer des informations ou à effectuer une action ;
- un expéditeur inconnu, une urgence inhabituelle, une demande confidentielle ou un lien inattendu sont des indices à examiner ;
- une faute d’orthographe ou une apparence inhabituelle ne suffit pas, à elle seule, à prouver une fraude ;
- un message bien présenté peut être frauduleux ;
- la vérification doit, si nécessaire, se faire par un canal indépendant du message suspect ;
- les consignes en cas d’incident doivent dépendre de ce qui s’est passé et des recommandations officielles en vigueur.

### 10.2 Sécurité des exemples

- Tous les scénarios sont fictifs.
- Aucune information personnelle réelle n’est incluse.
- Aucun lien de phishing actif n’est proposé.
- Aucun fichier exécutable n’est fourni.
- Les apprenants ne sont jamais invités à envoyer des informations confidentielles.
- Les exemples ne doivent pas banaliser le fait de cliquer sur un lien suspect.
- Les recommandations sont vérifiées avant la publication.

### 10.3 Validation du contenu

Chaque question doit disposer d’une fiche de validation comprenant :
- l’objectif évalué ;
- la réponse attendue ;
- la justification de cette réponse ;
- les explications des distracteurs ;
- l’indice proposé en cas d’erreur ;
- la source utilisée pour vérifier le fait technique ;
- les éventuelles limites ou ambiguïtés de la question.

---

## 11. Références documentaires

Les sources ci-dessous sont des références de départ pour élaborer et vérifier les contenus. Elles doivent être consultées au moment de la conception, et leurs informations datées ou susceptibles d’évoluer doivent être vérifiées avant la publication.

1. **CAST**, *Universal Design for Learning Guidelines 3.0*.  
   https://udlguidelines.cast.org/more/downloads/  
   Utilisation prévue : principes de conception universelle des apprentissages, choix des modalités de représentation, d’action, d’expression et d’engagement.

2. **Cybermalveillance.gouv.fr**, *Comment reconnaître un mail de phishing ou d’hameçonnage ?*  
   https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/comment-reconnaitre-un-mail-de-phishing-ou-dhameconnage  
   Utilisation prévue : indices d’hameçonnage et précautions de vérification.

3. **Cybermalveillance.gouv.fr**, dossier *Phishing ou hameçonnage*.  
   https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/dossier-phishing  
   Utilisation prévue : définition, formes de phishing et conduite à tenir.

4. **Cybermalveillance.gouv.fr**, *Kit de sensibilisation aux risques numériques* (document fourni pour le projet).  
   Utilisation prévue : ressource de travail pour examiner les explications, les exemples et le quiz sur l’hameçonnage. Toute adaptation doit conserver l’attribution et respecter les conditions de licence indiquées dans le document.

### Règles d’utilisation des sources

- Distinguer les faits issus des sources des choix de conception pédagogique.
- Ne pas attribuer une affirmation à une source sans l’avoir vérifiée.
- Conserver les références des pages ou sections utiles.
- Vérifier les conseils de sécurité avant la diffusion du site.
- Respecter les conditions de réutilisation et d’attribution des documents.
- Ne pas considérer une réponse générée par l’IA comme une source en elle-même.

---

## 12. Cahier des charges fonctionnel

### 12.1 Fonctions principales

| ID | Fonction | Description | Priorité |
|---|---|---|---|
| F01 | Afficher l’accueil | Présenter le thème, les objectifs, la durée et le parcours. | Indispensable |
| F02 | Accéder aux leçons | Afficher les trois leçons et leur état d’avancement. | Indispensable |
| F03 | Afficher une activité | Présenter une consigne, un support et une interaction. | Indispensable |
| F04 | Répondre à un QCM | Permettre de sélectionner une réponse et de la valider. | Indispensable |
| F05 | Compléter un texte à trous | Permettre de choisir ou saisir le mot manquant selon l’activité. | Indispensable |
| F06 | Réaliser une association | Relier deux éléments, avec alternative au glisser-déposer si celui-ci existe. | Indispensable si l’activité est retenue |
| F07 | Recevoir un feedback | Afficher une correction expliquée après chaque réponse. | Indispensable |
| F08 | Choisir une aide après erreur | Proposer l’explication ou un indice. | Indispensable |
| F09 | Réessayer | Permettre une nouvelle tentative selon la logique de l’activité. | Indispensable |
| F10 | Suivre la progression | Indiquer les activités terminées et les leçons accomplies. | Indispensable |
| F11 | Sauvegarder localement | Conserver la progression dans `localStorage`. | Indispensable |
| F12 | Reprendre le parcours | Restaurer une progression valide lors d’une visite ultérieure. | Indispensable |
| F13 | Réinitialiser | Permettre d’effacer la progression après confirmation. | Indispensable |
| F14 | Afficher le bilan | Présenter les résultats et les principaux acquis à la fin. | Indispensable |
| F15 | Adapter l’affichage | Maintenir l’usage sur ordinateur et téléphone. | Indispensable |
| F16 | Naviguer au clavier | Permettre d’utiliser les fonctions essentielles sans souris. | Indispensable |
| F17 | Afficher les sources | Identifier les références mobilisées dans le parcours. | Indispensable |
| F18 | Gérer une sauvegarde indisponible | Permettre de poursuivre sans sauvegarde si le stockage est inaccessible. | Indispensable |

### 12.2 Règles fonctionnelles

1. Une activité ne doit pas afficher sa correction avant la validation de la réponse, sauf si une aide pédagogique explicite le prévoit.
2. Après validation, un feedback est affiché immédiatement.
3. Après une erreur, les choix « Voir l’explication » et « Demander un indice » sont présentés.
4. Un indice ne doit pas révéler directement la réponse.
5. La progression n’est marquée comme terminée qu’après les conditions de fin définies pour l’activité.
6. Les données locales doivent être actualisées après les étapes importantes de progression.
7. Si la sauvegarde échoue, le site doit avertir l’apprenant sans empêcher inutilement la poursuite du parcours.
8. La réinitialisation doit demander confirmation.
9. Le site ne doit pas transmettre de résultats à un tiers.
10. Les liens externes éventuels doivent être clairement identifiés et ne doivent pas être utilisés pour simuler une attaque réelle.

---

## 13. Critères de validation et plan de tests

Le site sera considéré comme prêt pour une première démonstration lorsque les critères ci-dessous auront été vérifiés et documentés. Les tests ne sont pas réputés réalisés tant qu’ils n’ont pas effectivement été exécutés.

### 13.1 Tests fonctionnels

- [ ] L’accueil et les trois leçons s’affichent correctement.
- [ ] Toutes les questions peuvent être complétées.
- [ ] La validation des réponses fonctionne.
- [ ] Chaque réponse produit le feedback prévu.
- [ ] Après une erreur, les deux options d’aide sont disponibles.
- [ ] L’indice aide sans révéler directement la réponse.
- [ ] Le réessai fonctionne.
- [ ] La progression est mise à jour correctement.
- [ ] Le bilan final correspond aux activités réalisées.
- [ ] La progression est restaurée après fermeture et réouverture du navigateur.
- [ ] La réinitialisation efface les données prévues après confirmation.
- [ ] Une erreur de stockage ne bloque pas tout le site.
- [ ] Les commandes de navigation fonctionnent dans le bon ordre.

### 13.2 Tests pédagogiques

- [ ] Chaque activité est alignée sur un objectif annoncé.
- [ ] Chaque question évalue une connaissance ou une compétence identifiable.
- [ ] Les réponses attendues et les distracteurs sont justifiés.
- [ ] Les feedbacks expliquent le raisonnement.
- [ ] Les exemples ne présentent pas un indice isolé comme une preuve certaine.
- [ ] Les conseils de sécurité sont vérifiés dans les sources.
- [ ] La difficulté progresse de la découverte guidée au transfert.
- [ ] La leçon finale demande une application dans une situation nouvelle.
- [ ] Le bilan final indique les acquis et les points à revoir sans prétendre certifier une compétence professionnelle.

### 13.3 Tests d’accessibilité et de prise en compte des besoins spécifiques

En complément des vérifications techniques, contrôler les points suivants :
- [ ] Les consignes sont courtes, explicites et organisées en étapes lorsque nécessaire.
- [ ] Le vocabulaire technique est défini et le langage évite les formulations ambiguës inutiles.
- [ ] La structure et la position des commandes restent cohérentes entre les leçons.
- [ ] Aucune activité ne dépend d’une lecture rapide ou d’un chronomètre.
- [ ] Les animations et sons ne sont pas indispensables et les stimulations non essentielles sont limitées.
- [ ] Les apprenants peuvent relire les consignes et demander de l’aide sans déclarer un diagnostic.
- [ ] Les textes sont lisibles avec le zoom et les informations importantes sont faciles à repérer.
- [ ] Les couleurs ne sont jamais l’unique moyen de transmettre une information.
- [ ] Le parcours reste compréhensible sans son.
- [ ] Les corrections sont explicites, neutres et utiles.
- [ ] Les options de réponse ne pénalisent pas une difficulté qui n’est pas la compétence évaluée.


- [ ] Les principales fonctions sont accessibles au clavier.
- [ ] Le focus clavier est visible.
- [ ] Les contrôles ont des noms ou libellés compréhensibles.
- [ ] Les états ne sont pas signalés uniquement par la couleur.
- [ ] Le contraste est vérifié.
- [ ] Le texte reste lisible avec un zoom du navigateur.
- [ ] L’affichage reste utilisable sur un petit écran.
- [ ] Les courriels fictifs sont disponibles sous forme de texte lisible.
- [ ] Les retours de correction sont perceptibles sans dépendre uniquement d’un changement visuel.
- [ ] Les interactions ne reposent pas uniquement sur le glisser-déposer.
- [ ] Les animations, si elles existent, ne sont pas indispensables à la compréhension.

### 13.4 Tests de sauvegarde et de robustesse

- [ ] Un premier lancement sans données sauvegardées fonctionne.
- [ ] Une progression partielle est restaurée.
- [ ] Une progression terminée est restaurée.
- [ ] La réinitialisation est effective.
- [ ] Des données locales absentes ou invalides sont gérées proprement.
- [ ] Le site reste utilisable lorsque `localStorage` n’est pas disponible.
- [ ] Le comportement hors ligne est vérifié selon la manière dont le site est ouvert et hébergé.

### 13.5 Essais auprès d’utilisateurs

Si possible, faire essayer le site à quelques personnes aux profils différents. Leur demander de réaliser des tâches précises, d’expliquer ce qu’elles comprennent et de signaler les obstacles rencontrés.

À documenter :
- profil général des testeurs, sans collecter de données personnelles inutiles ;
- tâches proposées ;
- difficultés observées ;
- retours des participants ;
- changements effectués à la suite des essais.

Si aucun essai auprès d’apprenants n’a lieu, l’indiquer explicitement et ne pas présenter des hypothèses comme des résultats observés.

---

## 14. Limites et risques du projet

### 14.1 Limites pédagogiques

- Un parcours court ne peut pas couvrir toutes les formes de phishing.
- Des QCM peuvent favoriser la reconnaissance sans démontrer une capacité à agir dans une situation réelle.
- Les réponses prévues par le système ne couvrent pas nécessairement toutes les justifications raisonnables.
- Le feedback peut simplifier une situation complexe s’il n’est pas rédigé avec soin.
- La réussite au parcours ne garantit pas que l’apprenant reconnaîtra toutes les attaques futures.

**Mesure prévue :** varier les situations, expliquer les limites des indices, demander des justifications lorsque cela est pertinent et prévoir une activité de transfert.

### 14.2 Limites d’accessibilité

- Des critères techniques vérifiés ne garantissent pas que l’interface sera adaptée à toutes les personnes.
- Les besoins peuvent différer selon les personnes, les appareils et les technologies d’assistance.
- Une interface visuelle simple peut rester difficile à utiliser si les consignes, les interactions ou le feedback sont mal conçus.

**Mesure prévue :** effectuer des vérifications techniques, puis des essais avec des utilisateurs lorsque cela est possible.

### 14.3 Limites techniques

- `localStorage` est propre au navigateur et à l’appareil utilisés.
- Les données peuvent être supprimées ou modifiées.
- Il n’existe pas de synchronisation automatique entre appareils.
- Sans serveur, aucun compte sécurisé ni suivi enseignant centralisé n’est prévu.
- L’ouverture directe d’un fichier HTML peut présenter des différences de comportement selon le navigateur ; les conditions de lancement doivent être testées.

**Mesure prévue :** expliquer les limites de la sauvegarde, tester le mode de lancement retenu et ne pas y stocker de données sensibles.

### 14.4 Limites liées à l’IA générative

- L’IA peut produire des informations inexactes, des réponses ambiguës ou des exemples peu réalistes.
- Elle peut proposer des activités interactives qui semblent inclusives sans répondre aux besoins réels des apprenants.
- Elle peut générer du code comportant des défauts fonctionnels, de sécurité ou d’accessibilité.
- Une référence citée par l’IA doit être vérifiée.
- La qualité de l’interface générée ne suffit pas à démontrer sa qualité pédagogique.

**Mesure prévue :** conserver les prompts et les versions utiles, vérifier les contenus à partir des sources, tester le code et consigner les propositions acceptées, modifiées ou rejetées avec leur justification.

### 14.5 Risques de sécurité et de confidentialité

- Un exemple trop réaliste pourrait utiliser involontairement une adresse ou un domaine réel.
- Une sauvegarde locale peut être consultée ou modifiée par une personne ayant accès au même profil de navigateur.
- Des liens externes peuvent évoluer après la publication.

**Mesure prévue :** employer des exemples fictifs, éviter les données sensibles, limiter les données sauvegardées et vérifier les liens avant diffusion.

---

## 15. Livrables attendus

1. Le site fonctionnel en HTML, CSS et JavaScript.
2. Les trois leçons avec l’ensemble des questions, réponses attendues, feedbacks et indices.
3. Un jeu de courriels et de situations fictifs.
4. Une page ou section de références documentaires.
5. Une grille de tests fonctionnels, pédagogiques et d’accessibilité renseignée après les essais.
6. Un journal de conception indiquant les prompts utilisés, les réponses de l’IA, les décisions prises et leurs justifications.
7. Une justification universitaire d’une page présentant les choix CUA, la contribution de l’IA et les limites identifiées.
8. Une documentation concise expliquant comment lancer le site, comment fonctionne la sauvegarde locale et quelles sont ses limites.

---

## 16. Journal de conception assistée par IA

Pour rendre la démarche vérifiable, conserver au minimum les éléments suivants pour chaque étape importante :

| Élément | Contenu à conserver |
|---|---|
| Objectif | Ce que l’étape doit produire. |
| Source(s) | Références utilisées pour documenter le contenu. |
| Prompt | Texte exact envoyé à l’IA. |
| Proposition de l’IA | Réponse ou extrait pertinent. |
| Analyse critique | Exactitude, clarté, inclusion, cohérence pédagogique et sécurité. |
| Décision | Acceptée, modifiée ou rejetée. |
| Justification | Raison de la décision et obstacle visé. |
| Vérification | Test, source ou essai permettant de vérifier le résultat. |
| État | À faire, en cours, vérifié ou corrigé. |

Ne pas indiquer qu’un test, une validation par un enseignant ou un essai auprès d’apprenants a eu lieu tant que ce n’est pas effectivement le cas.

---

## 17. Conditions de réussite du projet

Le projet sera jugé abouti pour sa première version lorsque :
- les trois leçons sont complètes et utilisables ;
- les activités correspondent aux objectifs pédagogiques ;
- les feedbacks et indices ont été relus et vérifiés ;
- les critères d’inclusion annoncés ont été traduits en éléments observables ;
- les tests prévus ont été réalisés ou leurs limites explicitement indiquées ;
- la sauvegarde locale et ses limites sont compréhensibles ;
- les sources sont identifiées et les conseils de cybersécurité vérifiés ;
- la contribution de l’IA est documentée et fait l’objet d’une analyse critique ;
- le dossier final distingue clairement les éléments conçus, les éléments testés et les éléments restant à améliorer.

## 18. Décisions retenues

Les décisions suivantes constituent la base de la version 1.0 :

- **Format :** site pédagogique fonctionnel inspiré des leçons courtes et progressives.
- **Public :** adultes en formation, niveaux hétérogènes.
- **Thème :** phishing et hameçonnage.
- **Parcours :** trois leçons, de la reconnaissance des indices à la réaction adaptée.
- **Technologies :** HTML, CSS et JavaScript, sans serveur.
- **Sauvegarde :** `localStorage`, sans compte utilisateur.
- **Corrections :** feedback après chaque réponse.
- **Gestion des erreurs :** choix entre lire l’explication ou demander un indice.
- **Approche inclusive :** CUA, consignes explicites, textes et visuels complémentaires, navigation clavier, progression à son rythme et absence de dépendance exclusive à la couleur.
- **Méthode :** conception itérative avec IA, vérification documentaire, tests et journal des décisions.
- **Code :** non produit dans ce document ; le développement commencera après validation du contenu pédagogique et de la structure fonctionnelle.

---

**Fin du cahier des charges.**
