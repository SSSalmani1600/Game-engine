---
title: Gameplay
---
# Gameplay
**TODO:** Beschrijf hier in grote lijnen de werking van het spel. De standaard *LucaStars Game Engine&trade;* stelt je in staat een hybride van *text-based adventures* en *point-and-click* te ontwikkelen, maar met wat aanpassingen kun je meerdere kanten op. Gaat er een gevecht systeem komen waar spelers op hun *HP* moeten letten, of wellicht wel een *skill tree*? Beschrijf hier dus alles wat aan logica ontwikkeld moet worden en/of moet worden toegevoegd als een [*Web Component*](https://knowledgebase.hbo-ict-hva.nl/3_onderwijs/se/opdracht3/4_terminology.md).

# Game Concept & Werking
Escape Room: The Final Countdown combineert text-based adventure en point-and-click mechanics met een intense tijd- en keuze-gebaseerde gameplay. De speler moet door een reeks gevaarlijke kamers navigeren, puzzels oplossen en overleven terwijl de klok onverbiddelijk doortikt.

De game draait om spanning en strategie, waarbij iedere keuze gevolgen heeft. Je hebt beperkte tijd om puzzels op te lossen en de juiste beslissingen te nemen, terwijl vijanden je constant opjagen.

# Mechanics & Logica
- Navigatie & Interactie
Text-based exploration: De speler krijgt een beschrijving van de ruimte en kan keuzes maken via tekstprompt-opties.

Point-and-click elementen: Klikbare objecten kunnen onderzocht, opgepakt of gebruikt worden voor puzzels.

Inventaris: Items zoals sleutels, zaklampen en klokken kunnen gevonden en gebruikt worden.

- Tijd- en Stresssysteem
Een countdown timer loopt bij elke kamer en neemt af bij foute antwoorden of te veel getreuzel.
Sommige kamers hebben een "sudden death" mechaniek: maak een fout en je sterft meteen.
Items zoals klokken kunnen extra tijd geven, maar zijn schaars.

- Puzzel- en Besluitvorming
Hangman-achtige puzzels: Woorden raden om een code te kraken.
Logische raadsels: Wiskundige of patroonherkenningspuzzels.


- Vijanden & Gevechtssysteem
Vijandelijke NPC’s zoals de sadistische bewaker of andere ‘kandidaten’.
Geen direct gevechtssysteem, maar ontsnappen en slim spelen is de sleutel.
Spelers kunnen levens verliezen door fouten of het voorbij gaan van tijd.

- Progressie & Skill Tree (Optioneel)
Perceptie: Geeft extra hints bij puzzels.
Snelheid: Biedt extra seconden bij tijdsgebonden uitdagingen.


- Web Component Integratie
Dynamische tekstweergave: Reactieve UI die tekstupdates weergeeft op basis van keuzes.
Canvas-gebaseerde point-and-click functionaliteit voor interactieve puzzels.
Timer component: Beheert countdown en penalty’s.
Inventaris & HUD: Overzicht van gevonden objecten en status van de speler.

Conclusie
De game biedt een hybride van klassieke tekstgebaseerde avonturen en interactieve point-and-click puzzels, met een sterke focus op tijdsdruk, spanning en keuzes met impact. Met een optioneel stat-systeem en slimme vijanden wordt het een meeslepende survival-ervaring.
