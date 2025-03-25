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

### Stap 6: Beveiliging van systemen
Om systemen veilig in te richten, kunnen de volgende maatregelen worden genomen:
### *Bronnen:* 
- [1](https://expressjs.com/en/advanced/best-practice-security.html)
- [2](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Website_security)  
- [3](https://www.youtube.com/watch?v=dZ2CkvxuWIo)
- [4](https://www.youtube.com/watch?v=6NlsWDjIS7w)
- [5](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

#### HTTPS
- Alle communicatie tussen de server en de gebruiker wordt versleuteld met HTTPS. Dit voorkomt dat gegevens worden onderschept of gemanipuleerd tijdens de overdracht.
- **HSTS (HTTP Strict Transport Security)**: Wij **willen** HSTS implementeren om ervoor te zorgen dat browsers altijd HTTPS gebruiken. Dit voorkomt downgrade-aanvallen.

#### Inputvalidatie
- Gebruikersinvoer wordt gecontroleerd en gefilterd om schadelijke gegevens, zoals SQL-injecties en cross-site scripting (XSS), te voorkomen. Dit zorgt ervoor dat alleen veilige en verwachte gegevens worden verwerkt.

#### Rate limiting
- Het aantal verzoeken dat een gebruiker binnen een bepaalde periode kan indienen, wordt beperkt. Dit helpt overbelasting van de server te voorkomen en beschermt tegen misbruik, zoals brute-force aanvallen en DDoS-aanvallen.

#### CORS (Cross-Origin Resource Sharing)
- De CORS-instellingen zijn aangepast om alleen verzoeken van specifieke, vertrouwde domeinen toe te staan.
- **Betekenis van `access-control-allow-origin: *`**:  
  De header `access-control-allow-origin: *` staat toe dat verzoeken vanaf **elk domein** worden toegestaan. Dit betekent dat elke website of applicatie toegang heeft tot je API. Hoewel dit handig kan zijn tijdens ontwikkeling, is het **onveilig voor productieomgevingen**, omdat het kwaadwillende websites in staat stelt gevoelige gegevens te benaderen of misbruik te maken van je API.
- **Onze aanpak**:  
  Wij willen de CORS-instellingen aanpassen om alleen verzoeken van specifieke, vertrouwde domeinen toe te staan. Dit beperkt de toegang tot je API en verhoogt de beveiliging.

#### Environment variables
- Gevoelige gegevens, zoals wachtwoorden en API-sleutels, worden opgeslagen in `.env`-bestanden. Dit voorkomt dat deze informatie in de broncode terechtkomt en maakt het beheer en de beveiliging ervan eenvoudiger.

#### Database en login
- Momenteel wordt er **geen database** gebruikt in dit project. Daarom zijn maatregelen zoals SQL-injectiepreventie niet van toepassing.
- Als we in de toekomst een database **willen gebruiken**, zullen we aanvullende beveiligingsmaatregelen implementeren, zoals:
  - Het hashen van wachtwoorden.
  - Het gebruik van prepared statements.

#### Onderbouwing met bronnen
- **HTTPS en HSTS**: Gebaseerd op [Express.js Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html), die het belang van HTTPS en HSTS benadrukken.
- **CORS**: Gebaseerd op [MDN Web Docs: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS), die uitleggen waarom `access-control-allow-origin: *` onveilig is.
- **Rate limiting**: Gebaseerd op [kinsta: api-rate-limiting](https://kinsta.com/nl/kennisbank/api-rate-limiting/), die het belang van rate limiting voor beveiliging benadrukt.
- **Inputvalidatie**: Gebaseerd op [OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html), die het belang van inputvalidatie benadrukt.
- **Environment variables**: Gebaseerd op [12 Factor App: Config](https://12factor.net/config), die het gebruik van omgevingsvariabelen aanbevelen voor het opslaan van gevoelige gegevens.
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
