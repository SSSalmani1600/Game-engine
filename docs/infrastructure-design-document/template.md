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

# Stap 1: Beschrijf de organisatorische context

## Voorbeelden van processen in een text-based adventure game:

### Voorbeelden van contextonderdelen in dit project:

1. **Opdracht en opdrachtgever**:
   - De game wordt ontwikkeld als **Proof of Concept** voor **Game Studio Luca Stars**. Dit betekent dat we een werkend prototype maken om te testen of het idee haalbaar is en of het aantrekkelijk is voor spelers.
   - **Stakeholders**, zoals de **Product Owner (P.O.)** en **CTO**, bepalen de inhoudelijke en technische eisen van de game. Zij zorgen ervoor dat het project de juiste richting opgaat en voldoen aan de technische normen.

2. **Gebruikers en hun rollen**:
   - **Spelers** gebruiken de game, slaan voortgang op en hervatten het spel. De spelers zijn de eindgebruikers en de belangrijkste doelgroep van de game.
   - **Ontwikkelteam** werkt aan de gamefunctionaliteit, backend (serverkant van de game) en database (waar alle gegevens van de speler en voortgang worden opgeslagen).
   - **Docenten & begeleiders** begeleiden het ontwikkelproces en beoordelen het eindproduct om ervoor te zorgen dat het voldoet aan de academische en technische eisen.

## Vragen om de context te beschrijven:

1. **Wie zijn de gebruikers van de infrastructuur?**
   - De gebruikers van de infrastructuur zijn de **spelers**, die de game spelen en hun voortgang opslaan, en het **ontwikkelteam**, dat de backend en infrastructuur van de game beheert en ontwikkelt.

2. **Welke acties voeren zij uit? Hoe vaak?**
   - **Spelers** voeren acties uit zoals het spelen van de game, het oplossen van raadsels en het opslaan van voortgang. Dit gebeurt elke keer als zij de game spelen.
   - **Ontwikkelteam** voert acties uit zoals het ontwikkelen van gamefunctionaliteit, het testen van de game en het beheren van de database. Dit gebeurt dagelijks.
   - **Docenten en begeleiders** beoordelen het eindproduct en geven feedback, meestal aan het einde van een ontwikkelperiode of na belangrijke mijlpalen.

3. **Welke bedrijfsdoelen ondersteunt de infrastructuur?**
   - De infrastructuur ondersteunt de bedrijfsdoelen van **Game Studio Luca Stars** door de game te ontwikkelen en te testen, de prestaties te optimaliseren en feedback van gebruikers te verzamelen om de game verder te verbeteren.
   - De infrastructuur ondersteunt ook het **onderwijsdoel** van de opleiding door studenten de mogelijkheid te bieden om praktische ervaring op te doen in gameontwikkeling en infrastructuurbeheer.

4. **Welke interacties vinden plaats tussen gebruikers en de infrastructuur?**
   - **Spelers** hebben interactie met de frontend van de game (de gebruikersinterface), die de gegevens van de speler verwerkt en opslaat in de backend. De backend communiceert met de database om voortgang op te slaan.
   - **Ontwikkelteam** werkt aan het verbeteren van de backend van de game, test de interacties tussen de frontend en backend, en beheert de database waar de gegevens van de spelers worden opgeslagen.
   - **Docenten en begeleiders** hebben interactie met de infrastructuur door het beoordelen van de voortgang van het project en het geven van feedback op de implementatie.

5. **Hoe worden gegevens verwerkt, opgeslagen en beveiligd binnen de infrastructuur?**
   - **Gegevensverwerking**: De gegevens van de speler, zoals voortgang en raadsels, worden verwerkt via de backend van de game, die de acties van de speler ontvangt en de juiste gegevens naar de database stuurt.
   - **Gegevensopslag**: De gegevens worden opgeslagen in **JSON-bestanden** voor nu, maar het kan later worden uitgebreid naar een SQL-database. Gegevens zoals de kamer waar de speler zich bevindt en items in hun inventaris worden opgeslagen.
   - **Beveiliging**: De gegevens van de speler worden beveiligd door HTTPS voor veilige communicatie tussen frontend en backend. Er worden ook **environment variables** gebruikt voor gevoelige gegevens zoals API-sleutels.

6. **Welke eisen of verwachtingen stellen stakeholders aan de infrastructuur?**
   - **Game Studio Luca Stars** verwacht een robuuste en schaalbare infrastructuur die in staat is om de voortgang van meerdere spelers tegelijk op te slaan en snel te reageren op gebruikersinteracties.
   - **Docenten en begeleiders** stellen eisen aan de technische kwaliteit van de code, de documentatie en de werking van de infrastructuur. Ze willen zien dat het project voldoet aan academische normen en dat de game gebruiksvriendelijk en technisch goed opgebouwd is.
   - **Spelers** verwachten een snelle en betrouwbare game-ervaring zonder onderbrekingen of verlies van voortgang.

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

**Stap 6: Omschrijf hoe de systemen veilig ingericht kunnen worden**
``` mark down
De Express.js-server biedt mogelijkheden om de infrastructuur veiliger te maken. Onderzoek en beschrijf welke beveiligingen je kunt implementeren, zoals:

- bron: https://expressjs.com/en/advanced/best-practice-security.html
- video: https://www.youtube.com/watch?v=dZ2CkvxuWIo
- Video: https://www.youtube.com/watch?v=6NlsWDjIS7w
## 1. Gebruik Transport Layer Security (TLS)

### Wat is TLS?
Transport Layer Security (TLS) is de opvolger van SSL en zorgt voor versleutelde communicatie tussen client en server. Dit voorkomt dat gevoelige gegevens, zoals wachtwoorden en persoonlijke informatie, onderschept worden door aanvallers.

### Waarom is TLS belangrijk?
Zelfs als een verzoek via Ajax of een POST-aanroep niet zichtbaar is in de browser, kan het nog steeds kwetsbaar zijn voor man-in-the-middle (MITM) aanvallen en pakket sniffing als het onbeveiligd wordt verzonden.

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


---

## 2. Valideer en filter gebruikersinvoer

### Waarom is dit belangrijk?
Een van de meest voorkomende oorzaken van beveiligingslekken in webapplicaties is onvoldoende validatie van gebruikersinvoer. Dit kan leiden tot aanvallen zoals:
- SQL-injectie
- Cross-Site Scripting (XSS)
- Command Injection

### Hoe bescherm je je app?
- Gebruik bibliotheken zoals `express-validator` of `Joi` voor inputvalidatie.
- Escape gebruikersinvoer bij database-interacties om SQL-injecties te voorkomen.
- Strip onveilige HTML en JavaScript uit invoervelden om XSS-aanvallen te blokkeren.
- Sta alleen verwachte invoertypes toe (bijvoorbeeld: e-mailadressen mogen geen speciale tekens bevatten).

---

## 3. Beperk verzoeken met rate limiting

### Wat is rate limiting?
Rate limiting voorkomt dat kwaadwillenden je server overbelasten met een groot aantal verzoeken, wat kan leiden tot:
- Brute-force aanvallen (op login-systemen)
- Denial-of-Service (DoS) aanvallen

### Hoe implementeer je rate limiting?
Gebruik een middleware zoals `express-rate-limit` om het aantal verzoeken per IP te beperken.

```javascript
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minuten
  max: 100, // Max 100 verzoeken per IP per window
  message: "Te veel verzoeken, probeer het later opnieuw."
});

app.use(limiter);
```

---

## 4. Beheer Cross-Origin Resource Sharing (CORS) zorgvuldig

### Wat is CORS?
CORS bepaalt welke domeinen verzoeken mogen maken naar je server. Als dit niet goed is geconfigureerd, kunnen kwaadwillenden gevoelige gegevens stelen via kwaadaardige websites.

### Hoe implementeer je een veilige CORS-configuratie?
Gebruik het `cors`-pakket in Express en beperk toegang tot vertrouwde domeinen:

```javascript
const cors = require("cors");

app.use(cors({
  origin: "https://vertrouwd-domein.com",
  methods: ["GET", "POST"],
  credentials: true
}));
```

Gebruik **geen** `origin: "*"` in productie, tenzij je bewust een publieke API bouwt.

---

## 5. Gebruik Helmet voor extra beveiliging

### Wat is Helmet?
Helmet is een middleware die helpt beschermen tegen veelvoorkomende beveiligingsrisico’s door belangrijke HTTP-headers in te stellen.

### Hoe gebruik je Helmet?

```javascript
const helmet = require("helmet");
app.use(helmet());
```

### Welke beveiligingen biedt Helmet?
- **Content-Security-Policy** → voorkomt XSS-aanvallen.
- **Strict-Transport-Security (HSTS)** → dwingt HTTPS af.
- **X-Frame-Options** → voorkomt Clickjacking.
- **X-XSS-Protection** → helpt tegen Cross-Site Scripting.

Met Helmet kun je eenvoudig beveiligingsheaders aanpassen of uitschakelen als dat nodig is.

---

## 6. Beheer gevoelige gegevens met omgevingsvariabelen

### Waarom is dit belangrijk?
Sleutels, wachtwoorden en API-tokens mogen nooit in de codebase staan. Als ze in een publiek toegankelijke repository belanden, kunnen aanvallers ze misbruiken.

### Hoe bescherm je gevoelige gegevens?
- Gebruik een `.env`-bestand om configuratiegegevens op te slaan.
- Voeg het bestand toe aan `.gitignore` zodat het niet in versiebeheer belandt.

**Voorbeeld .env-bestand:**
```plaintext
DB_USER=mydatabaseuser
DB_PASS=superveiligwachtwoord
JWT_SECRET=geheimejwtkey
```

En laad deze variabelen in je app:
```javascript
require('dotenv').config();
console.log(process.env.DB_USER);
```

---

## 7. Vermijd kwetsbare versies van Express en dependencies

### Waarom is dit belangrijk?
Oude en niet-ondersteunde versies van Express en andere pakketten bevatten vaak beveiligingslekken die niet meer worden opgelost.

### Hoe zorg je voor veilige dependencies?
- Gebruik altijd de nieuwste stabiele versie van Express.
- Controleer kwetsbaarheden met:

```bash
npm audit
```

- Gebruik een tool zoals Snyk om updates te monitoren en automatisch patches toe te passen.

---

## 8. Beperk fingerprinting van je server

### Wat is fingerprinting?
Fingerprinting is een techniek waarbij aanvallers ontdekken welke software je server gebruikt op basis van headers en foutmeldingen.

### Hoe verminder je fingerprinting?
- Verwijder de `X-Powered-By` header die verraadt dat je Express gebruikt:

```javascript
app.disable("x-powered-by");
```

- Gebruik aangepaste foutmeldingen in plaats van standaard Express-404/500 berichten:

```javascript
app.use((req, res, next) => {
  res.status(404).send("Pagina niet gevonden");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Er is een fout opgetreden");
});
```

---

## 9. Gebruik cookies veilig

### Waarom is dit belangrijk?
Cookies kunnen misbruikt worden bij Cross-Site Request Forgery (CSRF) en session hijacking.

### Hoe zorg je voor veilige cookies?
- Gebruik veilige sessiebeheer middleware zoals `express-session`.
- Stel `Secure`, `HttpOnly` en `SameSite` flags in:

```javascript
app.use(session({
  secret: 'eensterkewachtwoordzin',
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: true, // Alleen via HTTPS
    httpOnly: true, // Geen toegang via JavaScript
    sameSite: 'strict' // Geen cross-site requests
  }
}));
```
# Realiseren

In dit hoofdstuk beschrijf je hoe het project live wordt gezet op de HBO-ICT.Cloud, welke beveiligingsmaatregelen je implementeert, en hoe je omgaat met de inrichting van de database.

## Deployen op de HBO-ICT.Cloud

## 7. Handmatig uitrollen op de HBO-ICT.Cloud

### **Stap 1: CI/CD-pipeline**
1. We zorgen ervoor dat we op de **main** branch zitten in onze lokale repository.
2. Voer `npm install` uit om alle dependencies up-to-date te maken.
3. Vervolgens draaien we `npm run build` om de applicatie te bouwen.
4. Na een succesvolle build wordt er een `dist` map gegenereerd met daarin:
   - `dist/web/` → voor de frontend
   - `dist/api/` → voor de backend

### **Stap 2: Verbinding maken met HBO-ICT.Cloud**
1. We openen **FileZilla** en maken verbinding met de **HBO-ICT.Cloud** via **SFTP**.
2. Na verbinding zien we de mappen: `dev` en `live`.
   - We gebruiken de `live` map voor de productieversie die altijd werkt en die gepresenteerd wordt tijdens de sprint review.

### **Stap 3: Uploaden van bestanden**
1. **Frontend**:
   - We navigeren naar `/live/wwwroot/`.
   - Vervolgens uploaden we **`index.html` bestand en de `assets` map uit `dist/web/`**.

2. **Backend**:
   - We navigeren naar `/live/app/`.
   - Vervolgens uploaden we **`index.js` en `index.js.map` bestanden uit `dist/api/`**.

### **Stap 4: Herstarten en controleren**
1. We gaan naar de HBO-ICT.Cloud omgeving en herstarten deze.
2. Daarna controleren we of de applicatie correct werkt door een test uit te voeren op de live versie.

---

## Beveiligingsmaatregelen

| Maatregel           | Omschrijving                                                       |
|---------------------|---------------------------------------------------------------------|
| **HTTPS**           | Verzekert dat de communicatie tussen frontend en backend veilig is.|
| **CORS**            | Beheert welke domeinen toegang hebben tot de server.               |
| **Environment Variables** | Gebruikt om gevoelige gegevens op te slaan, zoals API-sleutels. |
| **Rate Limiting**   | Beperkt het aantal aanvragen per gebruiker om overbelasting te voorkomen.|
| **Authenticatie**   | Voorkomt dat onbevoegden toegang krijgen tot de applicatie.        |
| **API**             | Beperkt de communicatie tussen frontend en backend.                |

---

## Database-inrichting

Het project maakt gebruik van een **JSON-bestand** om gegevens op te slaan, in plaats van een traditionele database. Dit bestand wordt aangemaakt wanneer de speler het spel voor het eerst speelt. Het bevat belangrijke informatie over de voortgang van de speler, zoals de kamer waarin ze zich bevinden en welke items ze hebben verzameld.

### Voorbeeld van opgeslagen data:

| Gegevens       | Reden voor opslaan                                                        |
|----------------|---------------------------------------------------------------------------|
| **lastAction** | Gebruikt om de laatste actie van de speler terug te halen bij herstarten. |
| **currentRoom**| Houdt bij in welke kamer de speler zich bevindt wanneer het spel opnieuw wordt geopend. |
| **inventory**  | Houdt bij welke items de speler heeft verzameld.                         |
| **rooms**      | Slaat kamer-specifieke informatie op, zoals de status van puzzels.        |

Deze structuur zorgt ervoor dat de speler zijn voortgang kan opslaan en het spel kan voortzetten zonder verlies van gegevens.

## Beveiligingsmaatregelen

# Stap 8: Beveiligingsmaatregelen voor de Backend  

Hoewel HTTPS standaard is geactiveerd op de HBO-ICT.Cloud, zijn aanvullende maatregelen nodig om de backend te beveiligen. Dit document beschrijft de geplande maatregelen.  

### Bronnen  
- [1](https://expressjs.com/en/advanced/best-practice-security.html)  
- [2](https://www.youtube.com/watch?v=dZ2CkvxuWIo)  
- [3](https://www.youtube.com/watch?v=6NlsWDjIS7w)  

---

## Beveiligingsmaatregelen  

Voor dit project is **geen database** in gebruik. Daarom zijn maatregelen zoals SQL-injectiepreventie niet van toepassing. De volgende beveiligingsmaatregelen **willen we implementeren**:  

### **CORS-configuratie**  
- **Wat we willen doen**:  
  We willen de CORS-instellingen aanpassen om alleen verzoeken van specifieke, vertrouwde domeinen te accepteren.  
- **Waarom**:  
  Standaard staat CORS verzoeken vanaf elk domein toe (`access-control-allow-origin: *`), maar dit is onveilig voor productieomgevingen. Door alleen vertrouwde domeinen toe te staan, kunnen we de toegang tot onze API beperken en ongeautoriseerde toegang vanaf onbekende of schadelijke bronnen voorkomen.  

### **Rate limiting**  
- **Wat we willen doen**:  
  We willen rate limiting toevoegen om het aantal verzoeken dat een gebruiker binnen een bepaalde tijd kan indienen te beperken.  
- **Waarom**:  
  Rate limiting beschermt de server tegen misbruik, zoals brute-force aanvallen en DDoS-aanvallen. Het voorkomt ook overbelasting van de server, waardoor de stabiliteit en prestaties van de applicatie worden gewaarborgd.  

### **Environment variables**  
- **Wat we willen doen**:  
  We willen een `.env`-bestand gebruiken om gevoelige gegevens, zoals API-sleutels en wachtwoorden, veilig op te slaan.  
- **Waarom**:  
  Het opslaan van gevoelige gegevens in de broncode is onveilig, omdat deze informatie dan zichtbaar is voor iedereen die toegang heeft tot de code. Door gebruik te maken van een `.env`-bestand, kunnen we blootstelling van deze gegevens voorkomen en het beheer ervan eenvoudiger en veiliger maken.  

---
Deze maatregelen zullen helpen bij het waarborgen van een veilige en stabiele backend. 
---

## Database-inrichting

**Stap 9: Omschrijving van de gegevensopslag**

**Niet van toepassing:** Op dit moment maakt de game geen gebruik van een database om gegevens op te slaan.

**Voorbeeld bij gebruik van een database:**

Indien er een database gebruikt zou worden, zou de structuur er als volgt uit kunnen zien:

### Data per tabel

**1. Gebruikers**  
- ID (uniek, integer, primary key)  
- Gebruikersnaam (string, uniek)  
- E-mailadres (string, uniek)  
- Wachtwoord (gehasht, string)  
- Aangemaakte datum (timestamp)  

**Waarom?**  
Deze gegevens zijn nodig om spelers te identificeren, in te laten loggen en hun voortgang op te slaan. Wachtwoorden worden gehasht opgeslagen voor extra beveiliging.

**2. Spelvoortgang**  
- ID (uniek, integer, primary key)  
- Gebruiker_ID (foreign key naar Gebruikers)  
- Level (integer)  
- Score (integer)  
- Laatste opgeslagen datum (timestamp)  

**Waarom?**  
Deze gegevens zorgen ervoor dat spelers hun voortgang kunnen bewaren en later verder kunnen spelen.

**3. In-game aankopen**  
- ID (uniek, integer, primary key)  
- Gebruiker_ID (foreign key naar Gebruikers)  
- Productnaam (string)  
- Bedrag (decimal)  
- Aankoopdatum (timestamp)  

**Waarom?**  
Als de game microtransacties heeft, worden deze gegevens opgeslagen om aankopen te beheren en ondersteuning te bieden bij vragen.


### Privacy by design

1. **Minimalisatie van gegevens**  
   - Alleen noodzakelijke gegevens worden opgeslagen. Bijvoorbeeld, wachtwoorden worden niet als platte tekst bewaard, maar gehasht.
   
2. **Versleuteling en beveiliging**  
   - Wachtwoorden worden gehasht met bcrypt of Argon2.
   - Gevoelige gegevens (zoals e-mails) worden versleuteld.
   
3. **Beperkte toegang**  
   - Alleen geauthenticeerde gebruikers kunnen hun eigen gegevens inzien.
   - Beheerders hebben alleen toegang tot noodzakelijke gegevens.
   - SQL-injectiepreventie en rolgebaseerde toegang worden toegepast.


## Implementatieplan

### 1. Backend Configureren
- **Omgeving opzetten:** Ik installeer en configureer Node.js en TypeScript.
- **Projectstructuur:** Ik organiseer de backend volgens best practices (bijv. met Express en TypeScript).
- **API-routes:** Ik definieer en implementeer API-endpoints.
- **Middleware:** Ik implementeer middleware voor logging, foutafhandeling en beveiliging (bijv. CORS, Helmet).
- **Testen:** Ik voer unit- en integratietests uit met Jest of Mocha.

### 2. Frontend Uploaden
- **Project opzetten:** Ik gebruik een framework html met TypeScript.
- **CSS-optimalisatie:** Ik minimaliseer en combineer CSS-bestanden om de laadtijden van de website te versnellen.
- **Hosting:** Ik upload de bestanden naar een hostingprovider of een CDN (bijv. Vercel, Netlify).
- **Routing & State Management:** Ik implementeer client-side routing (React Router, Angular Router) en state management (Redux, Zustand, of context API).
- **Hosting:** Ik zet de bestanden op een lokale server (localhost) voor ontwikkeling en testen.

### 3. Database-inrichting *(Niet van toepassing, maar een voorbeeld indien nodig)*
Momenteel gebruik ik geen database in de applicatie. Indien een database nodig zou zijn, zou de inrichting er als volgt uit kunnen zien:

**Voorbeeld database-inrichting:**

- **Gebruikers**  
  - `id` (integer, primary key, auto-increment)  
  - `gebruikersnaam` (string, uniek)  
  - `email` (string, uniek)  
  - `wachtwoord` (string, gehasht)  
  
- **Spelvoortgang**  
  - `id` (integer, primary key)  
  - `gebruiker_id` (foreign key naar Gebruikers)  
  - `level` (integer)  
  - `score` (integer)  

### 4. Beveiliging Implementeren
- **Authenticatie & Autorisatie:** Ik implementeer JWT-tokens of OAuth voor gebruikersbeheer.
- **Input Validatie:** Ik gebruik Zod of Joi om invoervalidatie te implementeren.
- **HTTPS:** Ik zorg voor SSL/TLS-certificaten voor veilige communicatie.
- **Gevoelige gegevens:** Ik hash wachtwoorden met bcrypt of Argon2.

### 5. Controle en Afronding
- **Eindtesten:** Ik voer functionele en performance tests uit.
- **Logging & Monitoring:** Ik gebruik tools zoals Winston, Datadog of Sentry voor foutopsporing en monitoring.
- **Deployment:** Ik zet CI/CD pipelines op met GitHub Actions of GitLab CI/CD.
- **Documentatie:** Ik zorg voor duidelijke technische documentatie voor toekomstige ontwikkelaars.
