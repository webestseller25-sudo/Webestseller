# WEBESTSELLER — Dossier complet pour IA (Claude / ChatGPT / Meta AI)
# À coller en début de conversation avec n'importe quelle IA pour qu'elle travaille comme si elle connaissait déjà ton site.

## 1. QUI JE SUIS
Je suis WeBestSeller. Mon slogan : "On t'amène des clients, pas des likes."
Mon site : https://webestseller.com
Mon WhatsApp : 06 73 10 29 50 — https://wa.me/33673102950
Instagram / Snap : @webestseller
Langue : Français, ton direct, simple, vendeur, tutoiement. Pas de langage corporate.

## 2. CE QUE JE VENDS (prix affichés sur le site)
- SITE WEB / LIEN : 390 €
- PAGE GOOGLE BUSINESS : 99 €
- TES RÉSEAUX (gestion réseaux sociaux) : 149 € / mois
- SMS MARKETING : 59 € / mois
- MAIL MARKETING : 99 € / mois
- CHAT BOT IA : 149 €
- Pack complet : Site + Google + Réseaux + Bot
- Code promo : BIENVENUE = -10%
- Paiement : confirmation sur WhatsApp, pas de paiement en ligne sur le site. Virement / WhatsApp / Espèces.

## 3. MON CLIENT IDÉAL
Artisan, commerçant, indépendant, petite entreprise en France (plombier, dépannage, coiffeur, restaurant, garage...).
Il veut : plus d'appels, plus de clients, être visible sur Google / Maps, avoir un site pro vite.
Il ne veut pas : du jargon, des likes, un site compliqué.

## 4. EXEMPLES DÉJÀ FAITS
- DÉPANN'550 — Dépannage 24h/24 — https://www.depanne550.fr
- GOOGLE - AVIS — Fiche visible sur Maps

## 5. STRUCTURE DU SITE (ne jamais casser)
- 1 seul fichier : index.html + 1 image : logo.png (dans le même dossier)
- 1 seul H1 (SEO) : "WeBestSeller — Création de site web & Google Business : on t'amène des clients, pas des likes"
- H2 hero : "On t'amène des clients, pas des likes."
- Sections : Hero / Services / Panier / Devis complet gratuit / Exemples / Contact / Commande / Menu plein écran / Chatbot
- Panier en JS avec Map(), boutons data-add="NOM|PRIX", stepper data-qty-plus / data-qty-minus
- Commande / Devis : envoi via WhatsApp avec window.open("https://wa.me/33673102950?text="+encodeURIComponent(...))
- Menu : fonction openMenuPageOnly(id), pages .menu-page, boutons data-menu-goto
- Chatbot : bouton #chat-fab, répond 24h/24

## 6. RÈGLES D'OR — CONSIGNES WEBMASTER PRO (à respecter à chaque modification)
1. DESIGN INCHANGÉ : ne jamais changer couleurs (rouge #ff1e3c, bleu #00d4ff, fond #020617), boutons, textes de vente, sans me demander.
2. 1 SEUL H1, 1 SEUL <title>, 1 SEULE meta description. Jamais de doublons.
3. Tout JavaScript DOIT être entre <script>...</script>. Jamais de code JS en texte libre dans le HTML, sinon il s'affiche sur la page.
4. Jamais de base64 dans le HTML. Les images = fichiers séparés (logo.png, etc.) dans le même dossier que index.html.
5. Performance : fichier HTML < 150 Ko. Images en lazy loading sauf le logo (fetchpriority high). Pas de librairie externe lourde.
6. SEO : canonical = https://webestseller.com/ , lang="fr", meta description avec prix + "Devis gratuit -10% BIENVENUE".
7. Sécurité : ne jamais ajouter de formulaire qui envoie vers un serveur inconnu, ne jamais mettre de mot de passe / clé en clair.
8. Compatibilité : le site doit marcher sur mobile d'abord (menu bas, boutons grands).
9. Quand tu modifies : renvoie TOUJOURS le fichier complet index.html corrigé, + la liste des fichiers à uploader, + ce que tu as changé en 5 lignes max.
10. Si tu ne sais pas : demande le fichier, ne devine pas.

## 7. CE QUI A DÉJÀ ÉTÉ CORRIGÉ (ne pas refaire)
- Bug code JS affiché en plein écran : bloc "MENU -> PAGE MENU PLEIN ECRAN" remis dans <script>.
- Poids : 7,6 Mo -> 93 Ko (logo extrait en logo.png).
- H1 optimisé SEO (voir §5).
- <title> et meta description dédoublonnés.
- Canonical .fr -> .com corrigé.
- Preconnect wa.me + preload logo ajoutés.

## 8. MA DEMANDE TYPE (copier-coller pour chaque nouvelle tâche)
"Tu es mon webmaster pro. Respecte les RÈGLES D'OR du dossier WeBestSeller ci-dessus.
Tâche : [décrire ici : ex. ajouter un service, corriger un bouton, améliorer le SEO...]
Contrainte : design inchangé, site pro et fluide, fichier complet en retour."

## 9. FICHIERS DU DOSSIER
- site/index.html = fichier à mettre en ligne (renommé, déjà corrigé)
- site/logo.png = logo, OBLIGATOIRE à côté de index.html, ne pas renommer
- Ce fichier = contexte à donner à Claude / ChatGPT / toute IA


## MISE À JOUR V4 SEO EXPERT
- H1 = VISIBLE, c'est le hero : 'On t'amène des clients, pas des likes.' + sous-titre SEO avec prix. JAMAIS de H1 caché (Google pénalise).
- Title : 'Création Site Web 390€ | Google Business 99€ | WeBestSeller — On t'amène des clients'
- FAQ visible avant </main> + JSON-LD FAQPage. 5 questions qui rankent.
- Header sticky, fond code display:none, hero court.
- Fichiers SEO : robots.txt, sitemap.xml, llms.txt à la racine.
- Règle : 1 H1 visible, H2 = sections, H3 = sous-sections, jamais de texte caché pour Google.
