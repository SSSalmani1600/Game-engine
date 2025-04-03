# TMC Proces Test – The Locked Rooms (Gebaseerd op Feedback Sprint 3)

**Doel van de test**  
Deze test valideert of alle feedback uit de guerillatest (Bram, Hermon en Helio) correct is verwerkt in de spelervaring van *The Locked Rooms*. De test simuleert een volledige playthrough, met focus op examine, pacing, hints, dialogen, inventory en UI.

---

## Testflow-overzicht

| Fase            | Doel                                           |
|------------------|------------------------------------------------|
| Introductie      | Startgame, visuele indruk                      |
| Interactie       | Personages aanspreken + objecten onderzoeken  |
| Vooruitgang      | Objecten oppakken, puzzels uitvoeren           |
| Overgangen       | Verhaalvolgorde & overgang naar nieuwe kamer   |
| Afsluiting       | Eind van kamer of verhaalmoment                |

---

## Testscenario – Stap voor Stap

### 1. Introductie van de game
- [ ] Start de game.
- [ ] Observeer of de introductie-tekst kort en begrijpelijk is (Helio-feedback).
- [ ] Controleer of het taalgebruik consistent is in de interface en tekst (Bram-feedback).
- [ ] Is het visueel in balans? → afbeelding/tekstverhouding klopt (Hermon-feedback).

### 2. Interactie met Ren
- [ ] Spreek Ren aan met Talk To.
- [ ] Bekijk of de speler duidelijk wordt gestuurd richting de tv na het gesprek (Hermon-feedback).
- [ ] Onderzoek Ren met Examine. Controleer of er voldoende informatie verschijnt (Bram/Hermon).

### 3. Objecten in de kamer
- [ ] Gebruik Examine op bril, kast, muur, pen, contract.
- [ ] Controleer of alle objecten een relevante beschrijving geven (Bram/Helio).
- [ ] Pak pen en contract op met PickUp.
- [ ] Bekijk of items uit de kamer verdwijnen na oppakken (Deliar-feedback).
- [ ] Is de inventory zichtbaar en actueel? (Helio-feedback)

### 4. Hint-systeem
- [ ] Activeer het hintsysteem.
- [ ] Heeft het nu een duidelijke titel en uitleg? (Bram/Hermon)
- [ ] Krijg je een hint in duidelijke, korte tekst?
- [ ] Wordt uitgelegd hoe en wanneer je hints kunt gebruiken? (Helio)

### 5. Tv openen en overgang
- [ ] Gebruik de juiste objecten en volg hints om de tv te openen.
- [ ] Controleer of dit alleen mogelijk is na interactie met Ren (Hermon-feedback).
- [ ] Wordt er een visuele of tekstuele overgang getoond? ("The End" of effect – Bram).

### 6. Andere personages
- [ ] Onderzoek Elias, Viskas en de Mysterieuze Man met Examine.
- [ ] Bevatten ze nu tekst en context over hun rol? (Hermon)

---

## Verwachte Resultaten

| Testonderdeel                    | Verwachte uitkomst                                 |
|----------------------------------|----------------------------------------------------|
| Intro is kort en duidelijk       | Ja                                                 |
| Taalgebruik is consistent        | Ja                                                 |
| Alle personages zijn examineerbaar| Ja                                                |
| Speler wordt geleid naar de tv   | Ja                                                 |
| Alle objecten geven info         | Ja                                                 |
| Hint-component heeft uitleg/titel| Ja                                                 |
| Inventory is zichtbaar/functioneel| Ja                                                |
| Teksten zijn niet te lang        | Ja                                                 |
| Kamer sluit af met overgang      | Ja                                                 |

---

## Conclusie (na testen invullen)

> Resultaat:  
Bij het doorlopen van dit proces zijn alle geïmplementeerde verbeterpunten zichtbaar en functioneel. De feedback van Bram, Hermon en Helio is correct verwerkt in gameplay, pacing, tekst, interactie en UI.

---

## Bonus – Suggesties voor retesting

- Laat een tester het proces doorlopen zonder uitleg en vraag of ze weten wat ze moeten doen.
- Houd een stopwatch bij: hoe lang duurt het tot de tv wordt geopend?
- Observeer of de speler de hint-component vrijwillig gebruikt (usability).
