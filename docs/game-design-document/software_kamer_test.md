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
5. Wanneer je de afstandsbediening onderzoekt (**ExamineAction**), krijg je een code. Deze code kan worden gebruikt in de **NpcCompente** voor hints.
6. **Foutmeldingen:**
   - Als je de **TalkAction** op de deur probeert, krijg je de melding: *"It doesn’t make sense."*
   - Als je de **OpenAction** op Joker probeert, krijg je dezelfde melding: *"It doesn’t make sense."*
   - Als je de **ExamineAction** op Joker probeert, krijg je dezelfde melding: *"It doesn’t make sense."*
   - Als je de **TalkAction** op de remote probeert, krijg je de melding: *"It doesn’t make sense."*
   - Als je de **OpenAction** op de remote probeert, krijg je dezelfde melding: *"It doesn’t make sense."*

---

**NpcCompente**
De **NpcCompente** geeft hints om puzzels op te lossen.

**Testscenario:**
1. Als je de juiste code invoert, krijg je een hint om je te helpen met het oplossen van de puzzel.
2. Als je geen code invoert, krijg je een melding: *"Voer een code in."*
3. Als je een verkeerde code invoert, krijg je een melding: *"Foute code."*