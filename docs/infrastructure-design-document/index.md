---
title: Infrastructure Design Document
children:
    - voorbereiding.md
    - template.md
---
# Infrastructure Design Document
**Opleiding:** Software Engineering
**Blok:** 3
**Opdracht:** The Game

**Klas:** ... 
**Teamnummer**: team 6

**Teamleden:**
- Wail hegazy
- Ramazan 
- Berdj
- bassem
- nabil 

## Inleiding
De inleiding geeft een beknopt overzicht van de aanleiding, centrale vraag, en opzet van het document. 

### Organisatie en Stakeholders
Je schrijft het verslag voor LucaStars. LucaStars is een game studio die samenwerkt met de Hogeschool van Amsterdam om jong talent te begeleiden in hun ontwikkeling. De belangrijkste stakeholders in dit project zijn de CEO Bert Rongil, de CTO Marley Elaine en de Product Owner Chuck Le. Bert Rongil fungeert als stakeholder en blijft betrokken bij de voortgang. Marley Elaine heeft een game engine ontwikkeld die gebruikt wordt voor dit project, en Chuck Le heeft de projectbeschrijving opgesteld en bewaakt de productvereisten.

### Aanleiding en Doel
Het doel van dit verslag is om inzicht te krijgen in de technische netwerkeisen voor de game. Dit onderzoek wordt uitgevoerd door bestaande technische documentatie te bestuderen, documentatie van Express.js door te nemen en gesprekken te voeren met de Product Owner. De hoofdvraag is: *Wat zijn de technische netwerkeisen voor de text-based adventure game?*

### Onderzoeksonderwerpen
Om bovenstaande hoofdvraag te beantwoorden, worden de volgende onderwerpen behandeld:
- De organisatorische context en vereisten van het project.
- De technische infrastructuur en architectuur.
- De benodigde beveiligingsmaatregelen.
- De implementatie en uitrolstrategie op HBO-ICT.Cloud.

## Context en Vereisten

### Organisatorische Context
#### Opdracht en Opdrachtgever
De game wordt ontwikkeld als Proof of Concept voor Game Studio LucaStars. De CTO en Product Owner bepalen de inhoudelijke en technische eisen.

#### Gebruikers en Hun Rollen
- **Spelers**: Gebruiken de game, slaan voortgang op en hervatten het spel.
- **Ontwikkelteam**: Werkt aan gamefunctionaliteit, backend en database.
- **Docenten & Begeleiders**: Begeleiden het ontwikkelproces en beoordelen het eindproduct.

#### Belangrijke Vragen
- Wie zijn de gebruikers van de infrastructuur?
- Welke acties voeren zij uit? Hoe vaak?
- Welke bedrijfsdoelen ondersteunt de infrastructuur?
- Welke interacties vinden plaats tussen gebruikers en de infrastructuur?
- Hoe worden gegevens verwerkt, opgeslagen en beveiligd?
- Welke eisen stellen stakeholders aan de infrastructuur?

### Technische Context
#### Belangrijke Infrastructuurconcepten
- **Centrale data-opslag**: Een MySQL-database voor het opslaan van spelvoortgang en keuzes.
- **API's voor communicatie**: Backend endpoints gebouwd met Express.js.
- **Authenticatie en beveiliging**: HTTPS, inlogmechanismen en encryptie.
- **Frontend-componenten**: Herbruikbare webcomponenten.
- **Data-uitwisseling**: Fetch API voor real-time communicatie.

Een deployment diagram geeft inzicht in de samenhang van deze componenten.

## Vereisten, standaarden, en richtlijnen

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

## Standaarden en richtlijnen

- De code volgt de coding standards voor TypeScript en Node.js, zoals de ESLint-configuratie in de HBO-ICT Knowledgebase.

## Wetten en regelgeving

- De game voldoet aan de privacywetten zoals de AVG (GDPR) bij het opslaan van gebruikersdata.
- Er zijn geen specifieke leeftijdsbeperkingen of andere juridische vereisten van toepassing op de game.


## Inrichting van de infrastructuur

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

## Communicatie en Sequence Diagram
Een sequence diagram beschrijft een fetch-verzoek van frontend naar backend en database, inclusief:
- Gebruikte protocollen (HTTP, SQL).
- Inhoud van berichten (HTTP-requests, SQL-queries).

### Beveiliging van de Infrastructuur
Maatregelen om de infrastructuur veiliger te maken:
- **HTTPS**: Automatisch geconfigureerd op HBO-ICT.Cloud.
- **Inputvalidatie**: Voorkomt injectie-aanvallen.
- **Rate limiting**: Beperkt aantal verzoeken per gebruiker.
- **CORS**: Regelt API-toegangsrechten.
- **Environment variables**: Beveiligde opslag van API-keys en wachtwoorden.

## Realiseren
### Deployen op de HBO-ICT.Cloud
Mogelijke methodes:
- **CI/CD-pipeline**: Automatische build en deployment via .gitlab-ci.yml.
- **Handmatige deployment**: Uploaden van frontend en backend-bestanden.

### Beveiligingsmaatregelen
- **CORS-configuratie**: Beperkt API-toegang.
- **Rate limiting**: Voorkomt misbruik.
- **Environment variables**: Beveiligen van gevoelige gegevens.

### Database-inrichting
#### Data per tabel
- **Welke gegevens worden opgeslagen?**
- **Waarom zijn deze gegevens nodig?**

#### Privacy by Design
- Minimaliseren van opgeslagen data.
- Versleuteling van gevoelige gegevens.
- Authenticatie voor toegang tot gevoelige data.

### Implementatieplan
1. Backend configureren.
2. Frontend uploaden.
3. Database-inrichting.
4. Beveiliging implementeren.
5. Controle en afronding.

Door deze stappen te volgen, wordt een efficiënte en veilige infrastructuur gerealiseerd. Raadpleeg de HBO-ICT Knowledgebase voor aanvullende documentatie en best practices.
