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
### *Bronnen:* 
- [1](https://expressjs.com/en/advanced/best-practice-security.html)
- [2](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Website_security)  
- [3](https://www.youtube.com/watch?v=dZ2CkvxuWIo)
- [4](https://www.youtube.com/watch?v=6NlsWDjIS7w)

---

Om systemen veilig in te richten, kunnen de volgende maatregelen worden genomen:  

- **HTTPS**: Zorg ervoor dat alle communicatie tussen de server en de gebruiker versleuteld is met HTTPS. Dit voorkomt dat gegevens kunnen worden onderschept of gemanipuleerd tijdens de overdracht.  

- **Inputvalidatie**: Controleer en filter gebruikersinvoer om te voorkomen dat schadelijke gegevens, zoals SQL-injecties en cross-site scripting (XSS), het systeem binnendringen. Dit garandeert dat alleen veilige en verwachte gegevens worden verwerkt.  

- **Rate limiting**: Beperk het aantal verzoeken dat een gebruiker binnen een bepaalde periode kan indienen. Dit helpt overbelasting van de server te voorkomen en beschermt tegen misbruik, zoals brute-force aanvallen en DDoS-aanvallen.  

- **CORS (Cross-Origin Resource Sharing)**: Stel strikte regels in voor welke domeinen toegang krijgen tot de API. Hierdoor wordt ongeautoriseerde toegang vanaf onbekende of schadelijke bronnen voorkomen.  

- **Environment variables**: Sla gevoelige gegevens, zoals wachtwoorden en API-sleutels, op in `.env`-bestanden. Dit voorkomt dat deze informatie in de broncode terechtkomt en maakt het beheer en de beveiliging ervan eenvoudiger.  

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
- [1](https://expressjs.com/en/advanced/best-practice-security.html)  
- [2](https://www.youtube.com/watch?v=dZ2CkvxuWIo)  
- [3](https://www.youtube.com/watch?v=6NlsWDjIS7w)  

---

## Geïmplementeerde beveiligingsmaatregelen  

Voor dit project is **geen database** in gebruik. Daarom zijn maatregelen zoals SQL-injectiepreventie niet van toepassing. De volgende beveiligingsmaatregelen zijn wél geïmplementeerd:  

- **CORS-configuratie**: Beperkt API-toegang door alleen verzoeken van specifieke, vertrouwde domeinen te accepteren.  

- **Rate limiting**: Beschermt de server tegen misbruik en overbelasting door het aantal toegestane verzoeken per gebruiker binnen een bepaalde tijd te beperken.  

- **Environment variables**: Voorkomt blootstelling van gevoelige gegevens zoals API-sleutels door deze op te slaan in een `.env`-bestand in plaats van in de broncode.  

### Deze maatregelen helpen bij het waarborgen van een veilige en stabiele backend.  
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
