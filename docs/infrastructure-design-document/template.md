---
title: Template
---
# Inleiding

De inleiding geeft een beknopt overzicht van de aanleiding, centrale vraag, en opzet van het document. Beantwoordt de volgende vragen in ca. 1 alinea per vraag:

-   Je schrijft het verslag voor Lucastars. Geeft kort uitleg over de organisatie en de betrokken stakeholders. Gebruik hiervoor de HBO-ICT Knowledgebase.

-   De aanleiding en doel van het verslag is duidelijk krijgen wat de technische netwerkeisen zijn voor de game. Ligt kort toe hoe je deze onderzocht hebt, noem hierbij ook je de hoofdvraag. **Tip:** Je kunt het onderzoeken met behulp van de bestaande (technische) product documentatie, documentatie van Express.js en gesprekken met de product owner.

-   Leg kort uit aan de hand van welke onderwerpen je de bovenstaande hoofdvraag beantwoord.

# Context en Vereisten

Om een IT-infrastructuur te ontwerpen, moet je twee belangrijke onderdelen beschrijven: de organisatorische context en de vereisten. Volg onderstaande stappen om dit helder en bondig op te stellen:

## Organisatorische Context

**Stap 1: Beschrijf de organisatorische context**

Voorbeelden van processen in een text-based adventure game:

**Voorbeelden van contextonderdelen in dit project:**

1.  Opdracht en opdrachtgever

    -   De game wordt ontwikkeld als Proof of Concept voor Game Studio Luca Stars.

    -   Stakeholders zoals de Product Owner (P.O.) en CTO bepalen de inhoudelijke en technische eisen.

2.  Gebruikers en hun rollen

    -   Spelers: Gebruiken de game, slaan voortgang op en hervatten het spel.

    -   Ontwikkelteam: Werkt aan gamefunctionaliteit, backend en database.

    -   Docenten & begeleiders: Begeleiden het ontwikkelproces en beoordelen het eindproduct.

Vragen om de context te beschrijven:

-   Wie zijn de gebruikers van de infrastructuur?

-   Welke acties voeren zij uit? Hoe vaak?

-   Welke bedrijfsdoelen ondersteunt de infrastructuur?

-   Welke interacties vinden plaats tussen gebruikers en de infrastructuur?

-   Hoe worden gegevens verwerkt, opgeslagen en beveiligd binnen de infrastructuur?

-   Welke eisen of verwachtingen stellen stakeholders aan de infrastructuur?

## Technische Context

**Stap 2: Beschrijf de belangrijkste infrastructuur-concepten**

Gebruik de HBO-ICT Knowledgebase om de infrastructuur-concepten beter te begrijpen en concreet te maken. Hier zijn enkele voorbeelden:

-   Centrale data-opslag: Een database waarin voortgang, keuzes en spelgegevens worden opgeslagen, zoals MySQL.

-   API's voor communicatie: Back-end endpoints gebouwd met Express om frontend en database te verbinden.

-   Authenticatie en beveiliging: Mechanismen zoals inloggen, HTTPS, en encryptie om gegevens veilig te houden.

-   Frontend-componenten: Herbruikbare en modulaire elementen met Web Components om de gebruikersinterface te ondersteunen.

-   Data-uitwisseling: Gebruik van de Fetch API voor real-time communicatie tussen de frontend en backend.

> De volgende Deployment Diagram geeft inzicht in de verschillende onderdelen van "The Game":

![Deployment diagram the game](./assets/deployment.png)

Deze concepten ondersteunen functionele vereisten zoals het opslaan van voortgang, veilige communicatie, en ondersteuning voor meerdere gebruikers. Raadpleeg de HBO-ICT Knowledgebase voor uitgebreide uitleg en praktische voorbeelden.

## Vereisten, standaarden, en richtlijnen

**Stap 3: Beschrijf vereisten, standaarden, en richtlijnen**

Bij het ontwerpen van de infrastructuur moet je de vereisten, standaarden, en richtlijnen van de opdrachtgever helder beschrijven. Je moet ze niet alleen noemen, maar ook uitleggen wat hier voor nodig is. Overleg met de product owner over wat hij hier van jullie verwacht. Hier zijn enkele voorbeelden:

### Functionele vereisten

- De game is een singleplayer-ervaring, dus er speelt altijd maar één speler tegelijk.
- De voortgang van de speler wordt automatisch opgeslagen. Dit gebeurt via de browser session en vereist geen handmatige acties van de speler.
- De game is alleen speelbaar via een webbrowser.
- NPC-interacties en puzzels moeten correct functioneren en soepel verlopen zonder bugs.

### Technische vereisten

- De game bestaat uit een backend API en een frontend web folder, beide geschreven in TypeScript.
- De game maakt gebruik van de LucaStars Game Engine.
- Spelerdata wordt niet centraal opgeslagen, behalve de persoonlijke saves in de browser session.
- De infrastructuur hoeft niet schaalbaar te zijn voor meerdere gebruikers, aangezien het een singleplayer-game betreft.
- Er is geen encryptie of andere beveiliging vereist voor gebruikersdata, omdat er geen gevoelige informatie wordt opgeslagen.

### Standaarden en richtlijnen

- De code volgt de coding standards voor TypeScript en Node.js, zoals de ESLint-configuratie in de HBO-ICT Knowledgebase.

### Wetten en regelgeving

- De game voldoet aan de privacywetten zoals de AVG (GDPR) bij het opslaan van gebruikersdata.
- Er zijn geen specifieke leeftijdsbeperkingen of andere juridische vereisten van toepassing op de game.

# Infrastructuur

Dit hoofdstuk richt zich op het beschrijven van de infrastructuur zoals deze draait op de HBO-ICT.Cloud. Tijdens de ontwikkeling werkt het team lokaal (op je eigen pc) aan de game, maar voor testen en productie wordt gebruikgemaakt van een ontwikkel- en liveomgeving op de HBO-ICT.Cloud. Aangezien de infrastructuur vooraf is vastgelegd, ligt de nadruk op het documenteren van bestaande configuraties, het verduidelijken van de communicatie tussen onderdelen en het onderzoeken van verbeterpunten.

## Inrichting van de infrastructuur

**Stap 4: Beschrijf de inrichting van de infrastructuur**

De infrastructuur voor dit project wordt volledig gehost op de HBO-ICT.Cloud, bestaande uit:

1.  Frontend: Een statisch gehoste webapplicatie.

2.  Backend: Een API-server, draaiend op Express.js.

3.  Database: Een MySQL-server, die door het team wordt ingericht.

Teamgegevens

Vul hieronder de specifieke gegevens in die voor jouw team van toepassing zijn:

-   Frontend URL: https://daapuuqiidii17-pb3sea2425.hbo-ict.cloud

-   Backend URL: https://daapuuqiidii17-pb3sea2425.hbo-ict.cloud/api/

-   MySQL-server: db.hbo-ict.cloud:3366

-   Poorten: 3001 (API), 3000 (WEB), 3366 (MySQL)

## Communicatie en sequence diagram

**Stap 5: Beschrijf de communicatie tussen de systemen**

Maak een sequence diagram voor een van fetch verzoeken van frontend naar backend en terug, waarin de communicatie tussen frontend, backend, en database wordt uitgelegd. Zorg ervoor dat je per communicatielijn duidelijk beschrijft:

-   De agents: gebruiker, frontend, backend en database.

-   Welke protocollen worden gebruikt (bijv. HTTP, SQL).

-   Wat de inhoud van de berichten is:

    -   HTTP-requests: Methode, headers, adres, eventuele body-inhoud.

    -   SQL-queries: Globaal beschrijven welke data wordt opgevraagd of opgeslagen.

Opdracht: Onderzoek de datastroom in jouw applicatie en gebruik deze inzichten om het diagram aan te vullen met gedetailleerde informatie.

## Beveiliging van de infrastructuur

# Stap 6 - Beveiliging van systemen
- bron: https://expressjs.com/en/advanced/best-practice-security.html
- bron: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Website_security
- video: https://www.youtube.com/watch?v=dZ2CkvxuWIo
- Video: https://www.youtube.com/watch?v=6NlsWDjIS7w

---

Om systemen veilig in te richten, kunnen de volgende maatregelen worden genomen:  

- **HTTPS**: Zorg ervoor dat alle communicatie tussen de server en de gebruiker versleuteld is met HTTPS. Dit voorkomt dat gegevens kunnen worden onderschept of gemanipuleerd tijdens de overdracht.  

- **Inputvalidatie**: Controleer en filter gebruikersinvoer om te voorkomen dat schadelijke gegevens, zoals SQL-injecties en cross-site scripting (XSS), het systeem binnendringen. Dit garandeert dat alleen veilige en verwachte gegevens worden verwerkt.  

- **Rate limiting**: Beperk het aantal verzoeken dat een gebruiker binnen een bepaalde periode kan indienen. Dit helpt overbelasting van de server te voorkomen en beschermt tegen misbruik, zoals brute-force aanvallen en DDoS-aanvallen.  

- **CORS (Cross-Origin Resource Sharing)**: Stel strikte regels in voor welke domeinen toegang krijgen tot de API. Hierdoor wordt ongeautoriseerde toegang vanaf onbekende of schadelijke bronnen voorkomen.  

- **Environment variables**: Sla gevoelige gegevens, zoals wachtwoorden en API-sleutels, op in `.env`-bestanden. Dit voorkomt dat deze informatie in de broncode terechtkomt en maakt het beheer en de beveiliging ervan eenvoudiger.
- bron: https://expressjs.com/en/advanced/best-practice-security.html
- video: https://www.youtube.com/watch?v=dZ2CkvxuWIo
- Video: https://www.youtube.com/watch?v=6NlsWDjIS7w

---

## 1. Gebruik TLS (HTTPS)

Zorg ervoor dat je server alleen via HTTPS communiceert door een TLS-certificaat te installeren. Dit versleutelt de gegevens tussen de client en server en voorkomt onderschepping van gevoelige informatie zoals wachtwoorden en persoonlijke gegevens.

- **Installeer een TLS-certificaat**: Gratis via Let's Encrypt of gekocht via een commerciële leverancier.
- **Forceer HTTPS**: Gebruik een reverse proxy zoals Nginx of Apache om verkeer van HTTP naar HTTPS om te leiden.
- **HSTS-header**: Zorg ervoor dat je een HTTP Strict Transport Security (HSTS)-header instelt, zodat browsers altijd via HTTPS verbinden.

Voorbeeld van HSTS-header in Express:

```javascript
app.use(function (req, res, next) {
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  next();
});
```

---

## 2. Valideer en filter gebruikersinvoer

Voorkom kwaadaardige invoer van gebruikers die kan leiden tot SQL-injecties, XSS en andere kwetsbaarheden. Gebruik bibliotheken zoals `express-validator` om de invoer van gebruikers te valideren en te filteren.

- **SQL-injecties voorkomen**: Gebruik altijd parameterized queries of prepared statements in plaats van direct gebruikersinvoer in je SQL-query’s op te nemen.

### Veilig (Parameterized Query):

```javascript
const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
db.query(query, [username, password]);
```

Voorbeeld van validatie met `express-validator`:

```javascript
const { body, validationResult } = require('express-validator');

app.post('/login', 
  body('username').isLength({ min: 3 }).trim().escape(),
  body('password').isLength({ min: 6 }).trim().escape(),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Verwerk login
  }
);
```

- **XSS-aanvallen voorkomen**: Filter en escape HTML-invoer om ervoor te zorgen dat er geen ongewenste scripts worden uitgevoerd.

---

## 3. Beperk verzoeken met rate limiting

Rate limiting beschermt je server tegen overbelasting door het aantal verzoeken per IP te beperken, wat vooral effectief is tegen brute-force aanvallen.

- **Gebruik `express-rate-limit`**: Beperk het aantal verzoeken per IP binnen een bepaalde tijdsperiode.

Voorbeeld van rate limiting in Express:

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minuten
  max: 100, // maximum 100 verzoeken per IP per 15 minuten
  message: 'Te veel verzoeken, probeer het later opnieuw.'
});

app.use(limiter);
```

---

## 4. Gebruik Helmet voor extra beveiligingsheaders

Helmet is een middleware die standaard beveiligingsheaders toevoegt, zoals bescherming tegen XSS en clickjacking. Dit helpt bij het voorkomen van veelvoorkomende aanvallen.

- **Bescherm tegen XSS-aanvallen**: Stel bijvoorbeeld een Content Security Policy (CSP) in om externe scripts te beperken.
- **Bescherm tegen clickjacking**: Voeg de `X-Frame-Options`-header toe om te voorkomen dat je site in een iframe wordt geladen.

Voorbeeld van het gebruik van Helmet:

```javascript
const helmet = require('helmet');
app.use(helmet());
```

Met één regel code voeg je alle aanbevolen beveiligingsheaders toe, maar je kunt ze ook aanpassen naar behoefte.

---
# Realiseren

In dit hoofdstuk beschrijf je hoe het project live wordt gezet op de HBO-ICT.Cloud, welke beveiligingsmaatregelen je implementeert, en hoe je omgaat met de inrichting van de database.

## Deployen op de HBO-ICT.Cloud

**Stap 7: Omschrijf hoe je het project uitrolt op de HBO-ICT.Cloud en welke methode je gebruikt:**

1.  CI/CD-pipeline\
    Als je een CI/CD-pipeline gebruikt:

    -   Beschrijf hoe de pipeline is opgezet:

        -   Automatisch bouwen van frontend en backend.

        -   Deployen naar de HBO-ICT.Cloud.

    -   Vermeld configuraties, zoals een .gitlab-ci.yml-bestand of andere pipelines.

2.  Handmatige deployment (FTP)\
    Als je handmatig deployt:

    -   Frontend: Bouw de frontend (bijvoorbeeld met npm run build) en upload de bestanden naar de cloud.

    -   Backend: Upload de backend-code naar de HBO-ICT.Cloud en configureer deze met de benodigde .env-variabelen.

    -   Controleer de verbindingen: Zorg ervoor dat de frontend, backend, en database correct samenwerken.

## Beveiligingsmaatregelen

# Stap 8: Beveiligingsmaatregelen voor de Backend  

Hoewel HTTPS standaard is geactiveerd op de HBO-ICT.Cloud, zijn aanvullende maatregelen nodig om de backend te beveiligen. Dit document beschrijft de geïmplementeerde maatregelen.  

### Bronnen  
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)  
- [YouTube: Beveiliging van Webapplicaties](https://www.youtube.com/watch?v=dZ2CkvxuWIo)  
- [YouTube: OWASP Top 10 en Backend Security](https://www.youtube.com/watch?v=6NlsWDjIS7w)  

---

## Geïmplementeerde beveiligingsmaatregelen  

Voor dit project is **geen database** in gebruik. Daarom zijn maatregelen zoals SQL-injectiepreventie niet van toepassing. De volgende beveiligingsmaatregelen zijn wél geïmplementeerd:  

- **CORS-configuratie**: Beperkt API-toegang door alleen verzoeken van specifieke, vertrouwde domeinen te accepteren.  

- **Rate limiting**: Beschermt de server tegen misbruik en overbelasting door het aantal toegestane verzoeken per gebruiker binnen een bepaalde tijd te beperken.  

- **Environment variables**: Voorkomt blootstelling van gevoelige gegevens zoals API-sleutels door deze op te slaan in een `.env`-bestand in plaats van in de broncode.  

Deze maatregelen helpen bij het waarborgen van een veilige en stabiele backend.  

## Database-inrichting

**Stap 9: Omschrijf welke gegevens je opslaat in de database en waarom, met aandacht voor "privacy by design":**

-   Data per tabel:

    -   Gegevens: Welke gegevens sla je op? Voeg een ERD toe.

    -   Waarom: Waarom heb je deze gegevens nodig?

-   Privacy by design:

    -   Minimaliseer opgeslagen data: sla alleen op wat nodig is voor de functionaliteit.

    -   Gebruik versleuteling (bijv. hashing voor wachtwoorden).

    -   Zorg dat gevoelige gegevens niet toegankelijk zijn zonder authenticatie.

## Implementatieplan

**Stap 10: Stel een implementatieplan op met duidelijke stappen**

1.  Backend configureren

2.  Frontend uploaden

3.  Database-inrichting

4.  Beveiliging implementeren

5.  Controle en afronding

Dit hoofdstuk richt zich op een efficiënte en veilige uitrol van de applicatie. Door de stappen systematisch te volgen, zorg je voor een goed functionerende infrastructuur. **Tip:** Raadpleeg de HBO-ICT Knowledgebase voor voorbeelden van configuratie en deployment-methoden.
