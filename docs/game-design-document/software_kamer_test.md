**Software Testplan**

**Kamer 5**

In kamer 5 is er een karakter genaamd Ren en een tv. De beschikbare acties zijn:
- **Examine** (onderzoeken)
- **Open** (openen)
- **Talk** (praten)
- **NextRoom** (naar de volgende kamer gaan)

**Testscenario:**
1. Wanneer je de tv onderzoekt (**Examine**), krijg je een melding dat je met Ren moet praten om de tv te openen.
2. Wanneer je met Ren praat (**TalkAction**), krijg je uitleg over de kamer en wordt de tv ontgrendeld.
3. Zodra de tv ontgrendeld is, kun je de **OpenAction** gebruiken om de tv te openen.
4. Binnen de tv-interface is de enige beschikbare actie **NextRoom** om verder te gaan naar de volgende kamer.
5. **Foutmeldingen:**
   - Als je de **TalkAction** op de tv probeert, krijg je de melding: *"It doesn’t make sense."*
   - Als je de **OpenAction** op Ren probeert, krijg je dezelfde melding: *"It doesn’t make sense."*

---

**Flashback Kamer**
In de flashback kamer is er een afstandsbediening (remote). De beschikbare actie is:

- **Open** (openen)

**Testscenario:**
1. Je gebruikt de **OpenAction** om naar de volgende kamer te gaan.

---

**Kamer 6**

In kamer 6 is er een karakter genaamd Joker, een deur en een afstandsbediening (remote). De beschikbare acties zijn:
- **Examine** (onderzoeken)
- **Open** (openen)
- **Talk** (praten)
- **NextRoom** (naar de volgende kamer gaan)

**Testscenario:**
1. Om naar de volgende kamer te gaan, moet je een puzzel oplossen.
2. Tijdens het oplossen van de puzzel moet je met Ren praten (**TalkAction**) om hulp te krijgen.
3. Als je een fout antwoord kiest, krijg je de melding *"Helaas, probeer opnieuw."* en verschijnt er een knop met *"Probeer opnieuw"*.
4. Na het correct oplossen van de puzzel, kun je de deur openen met de **OpenAction**.
5. Wanneer je de afstandsbediening onderzoekt (**ExamineAction**), krijg je een code. Deze code kan worden gebruikt in de **NpcComponent** voor hints.
6. **Foutmeldingen:**
   - Als je de **TalkAction** op de deur probeert, krijg je de melding: *"It doesn’t make sense."*
   - Als je de **OpenAction** op Joker probeert, krijg je dezelfde melding: *"It doesn’t make sense."*
   - Als je de **ExamineAction** op Joker probeert, krijg je dezelfde melding: *"It doesn’t make sense."*
   - Als je de **TalkAction** op de remote probeert, krijg je de melding: *"It doesn’t make sense."*
   - Als je de **OpenAction** op de remote probeert, krijg je dezelfde melding: *"It doesn’t make sense."*

---

**NpcComponent**
De **NpcComponent** geeft hints om puzzels op te lossen.

**Testscenario:**
1. Als je de juiste code invoert, krijg je een hint om je te helpen met het oplossen van de puzzel.
2. Als je geen code invoert, krijg je een melding: *"Voer een code in."*
3. Als je een verkeerde code invoert, krijg je een melding: *"Foute code."*

---

**Kamer 7**

In kamer 7 is er een karakter genaamd mysterieuze man. De beschikbare acties zijn: 
- **Examineren** 
- **Praat met**
- **Volgende kamer**

**Testscenario:**
1. Om de kamer te voltooien, moet je de dialoog met de mysterieuze man doorlopen.
2. Je krijgt meerdere dialoogopties waarmee je kunt communiceren met het karakter.
3. Bij elke keuze krijg je een logische reactie van het karakter.
4. De speler kan de kamer niet voltooien zonder met de mysterieuze man te praten.
5. Wanneer je de dialoog volledig doorloopt, verschijnt de knop **Volgende kamer**.
6. Wanneer je op de knop drukt, ga je naar de volgende kamer.

---

**Kamer 8**

In de kamer heb je twee objecten: een rekenbord en een rekenmachine. De beschikbare acties zijn:
- **Examineren** 
- **Interacteer met**
- **Open**
- **Volgende kamer**

**Testscenario:**
1. Om de kamer te voltooien moet je de rekensommen oplossen.
2. Je krijgt 3 verschillende sommen en per som krijg je 4 keuzes.
3. Wanneer je een som correct oplost, krijg je een melding dat je de som goed hebt opgelost.
4. Wanneer je een som fout oplost, krijg je een melding dat je het fout hebt.
5. Als je een som fout oplost, krijg je de optie om het opnieuw te proberen.
6. Je kunt een rekenmachine op het scherm openen die je kunt gebruiken om de sommen op te lossen.
7. Wanneer je alle sommen correct oplost, krijg je de knop **Volgende kamer** te zien.

---


**Kamer 9** 

In kamer 9 bevindt zich een karakter genaamd **Elias**. De beschikbare acties zijn:

- **Onderzoeken**
- **Praten**
- **Volgende kamer gaan**


### Testscenario:

1. Wanneer je de kamer onderzoekt met **ExamineAction**, krijg je de tekst:  
   _"Je kijkt om je heen en de kamer voelt nostalgisch aan..."_

2. Wanneer je met Elias praat via **TalkAction**, krijg je dialoogopties te zien:
   - Bij keuze 1 zegt Elias: _"Je bent verdwaald in je eigen herinneringen... Maar waar leidt dit toe?"_
   - Bij andere keuzes zegt Elias: _"De herinneringen vormen zich langzaam. Denk goed na."_

3. Na het doorlopen van de dialoog wordt de actie **NextRoom** beschikbaar en kan de speler doorgaan naar **Kamer 10**.

---

### Foutmeldingen:

- Als je **TalkAction** probeert op iets anders dan Elias, krijg je de foutmelding:  
  _"It doesn’t make sense."_

- Als je een andere actie probeert op Elias die niet ondersteund wordt (zoals Open), krijg je ook de foutmelding:  
  _"It doesn’t make sense."_

  ---

  **Kamer 10** 

In kamer 10 bevindt zich een karakter genaamd **Viskas**. De beschikbare acties zijn:

- **Praten**

### Testscenario:

1. Wanneer je met **Viskas** praat via **TalkAction**, stelt hij de vraag:  
   _"Wat was de naam van kamer 1?"_

2. Je krijgt drie antwoordopties te zien:
   - **De kamer van beslissingen** ✅ (juist antwoord)  
   - **De mistige gang**  
   - **De geheime boekenplank**

3. Wanneer je het juiste antwoord kiest, wordt de actie **NextRoom** geactiveerd en kun je doorgaan naar de volgende kamer.

4. Bij een fout antwoord blijf je in de kamer en krijg je de mogelijkheid om het opnieuw te proberen.


### Foutmeldingen:

- Als je **TalkAction** probeert op iets anders dan Viskas, krijg je de foutmelding:  
  _"It doesn’t make sense."_

- Andere acties zoals **Examine**, **Open** of **NextRoom** zijn niet beschikbaar totdat het juiste antwoord is gegeven.

---

