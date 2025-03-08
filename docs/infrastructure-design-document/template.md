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

-   Minstens 100 gelijktijdige spelers kunnen de game spelen.

-   Gebruikers kunnen als de P.O. dit wil voortgang opslaan en hervatten op verschillende apparaten.

-   De game is toegankelijk via een webbrowser met een centrale database, of wellicht ook via een app.

### Technische vereisten

-   De API ondersteunt veilige communicatie via HTTPS.

-   Data wordt centraal opgeslagen in een database.

-   Er is een schaalbare infrastructuur om groeiende spelersaantallen aan te kunnen.

### Standaarden en richtlijnen

-   Volg industriepraktijken zoals OWASP-beveiligingsrichtlijnen voor veilige API's.

-   Gebruik coding standards voor TypeScript en Node.js, zoals de ESLint-configuratie in de HBO-ICT Knowledgebase.

### Wetten en regelgeving

-   Voldoe aan privacywetten zoals de AVG (GDPR) bij het opslaan van gebruikersdata.

Tip: Controleer of alle vereisten testbaar zijn. Testbaarheid helpt je later in het project om succes te meten en eventuele aanpassingen te maken. Raadpleeg de HBO-ICT Knowledgebase voor meer details over standaarden en richtlijnen.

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

-   Frontend URL: \<URL van team\>

-   Backend URL: \<URL van API-server\>

-   MySQL-server: \<Serveradres\>

-   Poorten: Controleer en documenteer welke poorten door je team worden gebruikt voor database- en API-communicatie.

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

**Stap 6: Omschrijf hoe de systemen veilig ingericht kunnen worden**
``` mark down
De Express.js-server biedt mogelijkheden om de infrastructuur veiliger te maken. Onderzoek en beschrijf welke beveiligingen je kunt implementeren, zoals:

-   HTTPS: Je hoeft HTTPS niet zelf te configureren, omdat dit al standaard is geregeld binnen de HBO-ICT.Cloud. Alle communicatie via de cloudomgeving verloopt automatisch versleuteld.Inputvalidatie: Bescherm tegen injectie-aanvallen door gebruikersinput te valideren.

-   Rate limiting: Beperk het aantal requests per gebruiker om misbruik te voorkomen.

-   CORS: Stel specifieke regels in voor welke domeinen toegang hebben tot de API.

-   Environment variables: Gebruik .env-bestanden om gevoelige gegevens zoals wachtwoorden en API-keys veilig te beheren. 
```
## Hoe systemen veilig ingericht kunnen worden

Een Express.js-server biedt diverse mogelijkheden om de infrastructuur te beveiligen. Hieronder worden de belangrijkste maatregelen beschreven over waarom elke stap essentieel is voor de veiligheid.

---

### 1. Inputvalidatie

**Waarom het veilig is:**  
Ongevalideerde gebruikersinput is een van de meest voorkomende kwetsbaarheden in webapplicaties. Het kan leiden tot injectie-aanvallen zoals SQL-injectie, waarbij aanvallers schadelijke SQL-query's injecteren, of cross-site scripting (XSS), waarbij kwaadaardige scripts worden uitgevoerd in de browser van de gebruiker. Door input te valideren en te sanitiseren, wordt voorkomen dat onverwachte of schadelijke data wordt verwerkt.

**Hoe het werkt:**  
- Bibliotheken zoals `express-validator` controleren of de invoer voldoet aan verwachte patronen (bijvoorbeeld een geldig e-mailadres of telefoonnummer).  
- Sanitisatie verwijdert of vervangt ongewenste karakters, zoals HTML-tags of JavaScript-code, die gebruikt kunnen worden voor XSS-aanvallen.  
- Parameterized queries of ORM's zoals Sequelize voorkomen SQL-injecties door ervoor te zorgen dat gebruikersinput niet rechtstreeks in SQL-query's wordt ingevoegd.

**Voorbeeld:**  
```javascript
const { body, validationResult } = require("express-validator");
app.post("/user", [
    body("email").isEmail(),
    body("password").isLength({ min: 8 })
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    // Verwerk veilige invoer
});
```

---

### 2. Rate Limiting

**Waarom het veilig is:**  
Rate limiting beschermt tegen misbruik en Denial-of-Service (DoS)-aanvallen door het aantal aanvragen per gebruiker of IP-adres te beperken. Zonder rate limiting kan een aanvaller duizenden verzoeken per seconde sturen, waardoor de server overbelast raakt en onbeschikbaar wordt voor legitieme gebruikers.

**Hoe het werkt:**  
- De `express-rate-limit` middleware houdt bij hoeveel verzoeken een IP-adres heeft gedaan binnen een bepaalde tijd (bijvoorbeeld 100 verzoeken per 15 minuten).  
- Als de limiet wordt overschreden, krijgt de gebruiker een foutmelding en wordt verdere toegang tijdelijk geblokkeerd.

**Voorbeeld:**  
```javascript
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minuten
    max: 100, // Max 100 verzoeken per IP
    message: "Te veel verzoeken, probeer het later opnieuw."
});
app.use(limiter);
```

---

### 3. CORS (Cross-Origin Resource Sharing)

**Waarom het veilig is:**  
CORS-beperkingen voorkomen dat externe domeinen ongeautoriseerde toegang krijgen tot de API. Zonder CORS-beperkingen kan een kwaadwillende website verzoeken sturen naar jouw API, wat kan leiden tot datalekken of misbruik van functionaliteiten.

**Hoe het werkt:**  
- De `cors`-middleware bepaalt welke domeinen toegang hebben tot de API.  
- Alleen verzoeken van vertrouwde domeinen (bijvoorbeeld `https://jouwdomein.com`) worden toegestaan.  
- Methoden zoals `GET`, `POST`, `PUT` en `DELETE` kunnen worden beperkt tot specifieke use cases.

**Voorbeeld:**  
```javascript
const cors = require("cors");
app.use(cors({
    origin: "https://jouwdomein.com", // Alleen verzoeken van dit domein toestaan
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
```

---

### 4. Environment Variables

**Waarom het veilig is:**  
Gevoelige gegevens zoals API-sleutels, wachtwoorden en database-URL's mogen nooit in de code worden opgeslagen, omdat dit risico's met zich meebrengt als de code wordt gelekt of gepubliceerd. Environment variables zorgen ervoor dat deze gegevens veilig worden opgeslagen en alleen toegankelijk zijn voor geautoriseerde processen.

**Hoe het werkt:**  
- Gevoelige gegevens worden opgeslagen in een `.env`-bestand, dat niet wordt meegestuurd met de code (bijvoorbeeld via `.gitignore`).  
- De `dotenv`-bibliotheek laadt deze variabelen tijdens runtime, zodat ze beschikbaar zijn in de applicatie.

**Voorbeeld:**  
```javascript
require("dotenv").config();
const dbPassword = process.env.DB_PASSWORD;
```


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

**Stap 8: Omschrijf welke maatregelen je implementeert**

Hoewel HTTPS standaard is geactiveerd op de HBO-ICT.Cloud, zijn aanvullende beveiligingen nodig voor de backend en database, zoals:

-   CORS: Beperk toegang tot de API vanuit specifieke domeinen om ongeautoriseerde toegang te voorkomen.

-   Rate limiting: Voeg beperkingen toe aan het aantal verzoeken per tijdseenheid om misbruik te voorkomen.

-   Environment variables: Gebruik een .env-bestand om gevoelige gegevens zoals databasewachtwoorden en API-sleutels te beheren.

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
