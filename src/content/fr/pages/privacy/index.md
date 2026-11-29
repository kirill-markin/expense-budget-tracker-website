---
title: Politique de confidentialité
description: Politique de confidentialité de Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: novembre 2026
---
## Données collectées

Lorsque vous utilisez la version cloud, nous stockons les données financières que vous saisissez (transactions, budgets, noms de comptes) et votre adresse e-mail pour l’authentification. Les instances auto-hébergées ne nous transmettent aucune donnée.

## Exploitant

Le service hébergé Nentaf est exploité par SAMO DANNI EOOD (TVA : BG207395566). Le site personnel de son créateur, Kirill Markin, se trouve à l’adresse [kirill-markin.com](https://kirill-markin.com/) et fait partie du même ensemble de produits.

Cette politique s’applique au site web, à l’application, à l’API et au service MCP distant que nous hébergeons et exploitons. Les instances auto-hébergées restent sous le contrôle de leur exploitant.

## Utilisation de vos données

Nous utilisons vos données financières uniquement pour fournir le service. Nous ne les vendons pas et ne les utilisons pas à des fins publicitaires. Nous les communiquons à un client tiers uniquement sur votre instruction, par exemple lorsque vous autorisez une connexion MCP. Chaque espace de travail est isolé grâce à la sécurité au niveau des lignes dans Postgres.

## MCP et clients IA tiers

Lorsque vous connectez un client IA au service MCP hébergé, Nentaf traite la demande d’autorisation OAuth, l’outil demandé et ses arguments, l’espace de travail sélectionné et les données financières nécessaires pour répondre à une requête de lecture ou effectuer une opération d’écriture approuvée. Les modifications effectuées via MCP sont enregistrées dans les mêmes données financières hébergées que celles faites dans l’application web.

Le service conserve le nom et les URL de redirection du client enregistré, les métadonnées de connexion et des autorisations accordées, les horodatages de création, d’activité et de révocation, ainsi que les empreintes issues du hachage à sens unique des codes d’autorisation OAuth et des jetons d’accès et de renouvellement. Le service ne stocke pas les jetons OAuth en clair. Le service MCP reçoit chaque appel à un outil et renvoie le résultat demandé. Il ne conserve pas la conversation du client IA dans l’historique des conversations du produit.

Le client IA est un tiers distinct. Il peut traiter ou conserver les instructions que vous lui envoyez, les arguments des outils et les données financières renvoyées, selon ses propres conditions et sa politique de confidentialité. Consultez la politique du client avant de le connecter. Vous pouvez révoquer une connexion MCP à tout moment dans **Paramètres > Accès des agents et des programmes**. La section « Suppression des données » ci-dessous explique comment demander la suppression de votre compte sur le service hébergé.

## Stockage des données

Nous stockons les données de la version cloud dans AWS RDS (Postgres), dans la région eu-central-1, et les sauvegardons automatiquement chaque jour. Les données sont chiffrées au repos et en transit.

## Cookies

Nous utilisons un cookie `session` pour l’authentification (HttpOnly, Secure, SameSite=Lax). Nous n’utilisons aucun cookie de suivi ni outil d’analyse tiers. Pour notre propre analyse du trafic du site, nous conservons vos préférences et, lorsque son utilisation est autorisée, un jeton d’identifiant de visiteur dans le stockage local du navigateur.

## Analyse du trafic du site

Nous utilisons notre propre outil d’analyse du trafic sur nentaf.com pour comprendre comment les internautes trouvent et utilisent le site, et pour améliorer ses pages et la navigation.

Lorsque l’analyse du trafic est activée dans votre navigateur, nous enregistrons les consultations de certaines pages publiques, un signal indiquant qu’une page a été affichée au moins 10 secondes au total et que vous avez interagi avec elle et les clics sur certains liens, par exemple le lien qui ouvre l’application. Chaque événement comprend l’heure et un identifiant de page prédéfini. Pour un clic, nous enregistrons aussi un identifiant de lien prédéfini. Pour une consultation de page, nous relevons la langue de la page, le type général d’appareil et la façon dont vous êtes arrivé sur la page, par exemple depuis un moteur de recherche. Si le site de provenance figure dans une liste prédéfinie, nous enregistrons aussi son nom.

Les requêtes d’analyse excluent les cookies de connexion, l’activité dans l’application Nentaf, les données de votre compte, vos données financières, les textes que vous saisissez, les URL complètes, y compris celles des pages de provenance, ainsi que les paramètres d’URL.

Lorsque l’analyse est activée, nous estimons le pays depuis lequel vous vous connectez pour savoir si votre consentement est nécessaire. Nous utilisons un identifiant de visiteur persistant uniquement avec votre consentement dans l’Espace économique européen (EEE), au Royaume-Uni, à Åland, en Guyane française, en Guadeloupe, en Martinique, dans la partie française de Saint-Martin, à La Réunion et à Mayotte. Il en va de même lorsque nous ne pouvons pas déterminer le pays. Dans ces cas, nous affichons un bandeau de consentement si vous n’avez pas encore fait de choix. Dans les autres pays que nous pouvons identifier, nous attribuons automatiquement notre propre identifiant si vos paramètres d’analyse l’autorisent et si vous ne l’avez pas refusé.

L’identifiant est généré aléatoirement et nous aide à reconnaître les nouvelles visites depuis le même navigateur. Nous conservons son jeton dans le stockage local du navigateur (`localStorage`). Chaque jeton est valable 90 jours. Nous pouvons aussi associer certaines interactions et certains clics à la consultation de page correspondante.

Lorsqu’un événement est collecté sans identifiant persistant, y compris tant que vous n’avez pas fait de choix ou après un refus, notre service peut créer un pseudonyme temporaire à partir de l’adresse IP de la connexion observée via une source fiable et de l’agent utilisateur du navigateur, si ces deux éléments sont utilisables. Le pseudonyme permet de relier des événements uniquement au sein d’une même journée calendaire en UTC. Nous utilisons une nouvelle clé aléatoire chaque jour et la supprimons peu après la fin de la journée. Une fois la clé supprimée, nous ne pouvons plus recréer le pseudonyme de ce jour à partir de l’adresse IP et de l’agent utilisateur. Les événements déjà enregistrés ce jour-là peuvent conserver le même pseudonyme. Nous ne conservons pas l’adresse IP ni l’agent utilisateur sous leur forme brute dans les données d’analyse.

Vous pouvez refuser l’identifiant dans le bandeau. Pour retirer votre autorisation et supprimer un jeton enregistré, désactivez **Autoriser un identifiant de visiteur** dans les **Paramètres d’analyse**, au bas de cette page ou dans le pied de page du site. Pour arrêter toutes les requêtes d’analyse de ce navigateur, désactivez **Analyse du trafic du site**. Tout jeton encore autorisé reste dans le stockage local. Il ne peut plus être utilisé après son expiration. Vos choix sont conservés dans ce navigateur. Si nous détectons un signal Global Privacy Control (GPC) ou Do Not Track (DNT), nous arrêtons les requêtes d’analyse, supprimons le jeton enregistré et effaçons toute autorisation antérieure. Nous conservons un éventuel refus antérieur.

Les événements individuels de la base d’analyse active peuvent être supprimés à partir de 90 jours. Le nettoyage est programmé toutes les cinq minutes. Chaque exécution qui aboutit supprime par lots les enregistrements ayant atteint ce seuil. La file de traitement chiffrée est configurée pour conserver les messages pendant un jour, et la file chiffrée des messages en échec pendant trois jours. La durée de conservation est de sept jours pour les sauvegardes RDS et de 35 jours pour les copies quotidiennes AWS Backup.

Pour toute question ou demande concernant l’analyse du site, contactez l’[Assistance](/fr/support/). La procédure de suppression de compte dans l’application, décrite ci-dessous, concerne les données du compte hébergé.

## Suppression des données

Vous pouvez demander la suppression de votre compte sur le service hébergé dans les **Paramètres** de l’application. Lorsque nous acceptons votre demande, nous supprimons votre compte et vos données privées de la base de données de production, ainsi que les espaces de travail dont vous êtes l’unique membre. Après avoir accepté la demande, nous supprimons séparément votre identité de connexion et les fichiers de conversation stockés.

Les espaces de travail partagés conservent leurs données financières et leurs liens publics, et les autres membres gardent leur accès. Si un espace de travail dont vous êtes l’unique membre contient des données privées appartenant à un autre compte ou des paramètres de partage mensuel encore associés à un autre compte, même si le partage est désactivé, contactez l’assistance pour faire examiner votre demande de suppression.

Les sauvegardes régulières de la base de données peuvent contenir des copies pendant 35 jours au maximum. Les autres sauvegardes, les journaux de service et d’audit ainsi que les copies détenues par des tiers sont soumis à leurs propres durées de conservation. Si vous auto-hébergez l’application, vous contrôlez directement la base de données.

## Open source

L’intégralité du code est open source. Vous pouvez vérifier précisément ce que l’application fait de vos données.
