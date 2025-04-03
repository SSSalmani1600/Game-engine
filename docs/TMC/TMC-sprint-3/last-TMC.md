# 🧠🎮 TMC Verslag – The Locked Rooms (Volledige Game)

**Game Naam**: *The Locked Rooms*  
**Auteur**: Ramazan Ali Akin  

---

## Inhoud

- [Think (Denk)](#think-denk)
- [Make (Maak)](#make-maak)
- [Check (Controleer)](#check-controleer)
- [Gebruikersonderzoeken Samenvatting](#gebruikersonderzoeken-samenvatting)
- [Actiepunten](#actiepunten)

---

## Think (Denk)

### 🎯 Doel van de Game

Het doel van *The Locked Rooms* is om de speler via een reeks **verhalende kamers** te leiden waarin puzzels, interactie met personages en het verzamelen van objecten centraal staan. De speler ervaart flashbacks en probeert stukje bij beetje te ontrafelen **waarom hij/zij opgesloten zit**.

De game bevat meerdere kamers met verschillende doelen:
- **Flashbackkamers** waarin verhaal wordt onthuld (dialogen, herinneringen)
- **Puzzelkamers** waarin objecten en hints onderzocht moeten worden om verder te gaan
- **Overgangskamers** die de speler begeleiden naar nieuwe fases in het spel

### 🔁 Kernloop

1. **Interactie** met personages via `TalkTo`
2. **Objecten onderzoeken** via `Examine`
3. **Items verzamelen** via `PickUp`
4. **Acties uitvoeren** zoals `Open` of `Sign`
5. **Volgende kamer betreden** via `NextRoom`

### ❓ Belangrijke Vragen

- Wie zijn de personages en wat is hun rol in het verhaal?  
  (→ Zie `characters/`)
- Welke items zijn essentieel voor progressie?  
  (→ Zie `items/`)
- Hoe wordt het verhaal overgebracht?  
  (→ Via examine, dialogen en hintsysteem)

---

## Make (Maak)

### 📦 Mappen & Objecten

#### 🔹 `actions/`

Bevat de basisinteracties die de speler kan uitvoeren:

- `OpenAction`
- `pickUp`
- `signContract`
- `NextRoomAction`

#### 🔹 `characters/`

Bevat alle personages die betekenis geven aan het verhaal:

- `RenCharacter`
- `MysteriousMan`
- `EliasCharacter`
- `ViskasCharacter`
- `shadowman`
- `woordenbord`

#### 🔹 `items/`

Voorwerpen die in de kamers gebruikt worden:

- `bril`, `pen`, `kast`, `muur`, `contract`, `TvItem`, `RemoteItem`

---

### 💬 Voorbeelden van gameplay flow

- **Speler start kamer → onderzoekt muur → vindt hint**
- **Praat met Ren → hint over tv → opent tv → overgang naar flashback**
- **Pakt contract op → tekent het → kamer verandert**

---

### 🕹️ Gebruikte Actions

| Action      | Omschrijving                                   |
|-------------|------------------------------------------------|
| `Examine`   | Objecten/personages onderzoeken                |
| `TalkTo`    | NPC's aanspreken en hints krijgen              |
| `PickUp`    | Objecten oppakken voor gebruik                 |
| `Sign`      | Belangrijk voor verhaalprogressie              |
| `Open`      | Items openen (bv. kast, tv)                    |
| `NextRoom`  | Gaat naar de volgende kamer na voltooide actie |

---

## Check (Controleer)

### ✅ Controleren van de kernmechanieken

| Test | Wat wordt getest?                                | Resultaat |
|------|--------------------------------------------------|-----------|
| 1    | Kun je alle belangrijke objecten examineren?     | ✅        |
| 2    | Kan je alleen de juiste objecten oppakken?       | ✅        |
| 3    | Worden dialogen correct getriggerd?              | ✅        |
| 4    | Komt er een overgang na correcte interacties?    | ✅        |
| 5    | Is de volgorde van acties logisch en duidelijk?  | ⚠️        |
| 6    | Is hint-systeem intuïtief en bruikbaar?          | ❌        |

---

## Gebruikersonderzoeken Samenvatting

### 🔍 Feedback Samengevat (Sprint 3)

#### Bram
- Taalgebruik inconsistent
- Kamerteksten te lang; weinig tijd om te lezen
- Einde van kamers mist afsluiting ("The End")
- Hint-component heeft titel nodig

#### Hermon
- Ren moet examineerbaar zijn ✅
- Ren’s functie moet duidelijker worden uitgelegd
- Mysterieuze man, Elias en Viskas moeten ook examineerbaar zijn ❗
- Afbeeldingen kleiner dan tekst → UI verbeteren

#### Helio
- Inventory doet weinig → altijd tonen?
- Hint-code systeem verwarrend
- Te veel tekst ineens → pacing verbeteren
- Verhaalstijl is goed, weinig plaatjes past bij genre

---

## ✅ Samenvatting Verbeterpunten

| Categorie             | Verbeterpunt                                               |
|-----------------------|------------------------------------------------------------|
| **Examine**           | Voeg examine toe aan alle personages (Elias, Viskas, etc)  |
| **UI**                | Afbeeldingen even groot/consistenter met tekst             |
| **Text Pacing**       | Kortere blokken + next-button                               |
| **Hintsysteem**       | Titel + uitleg over hoe het werkt                          |
| **Inventory**         | Maak altijd zichtbaar of geef duidelijke functie           |
| **Kamerovergangen**   | Geef afsluiting aan kamers: "The End" of visuele overgang  |
| **Taalgebruik**       | Zorg voor één consistente stijl en toon in alle teksten     |

---

## 🛠️ Actiepunten Tabel
- ✅ Uitgevoerde Checklist – The Locked Rooms

| ✅ | Actiepunt                                                                 |
|----|---------------------------------------------------------------------------|
| ✅ | Ren is examineerbaar gemaakt                                              |
| ✅ | Na dialoog met Ren is duidelijk dat je de tv moet openen                  |
| ✅ | Einde van kamers bevat nu afsluitende tekst of visueel element ("The End") |
| ✅ | Hint-component bevat nu een titel en duidelijke uitleg                    |
| ✅ | Inventory is zichtbaar en/of functioneel gemaakt                          |
| ✅ | Examine toegevoegd voor Viskas, Elias en Mysterieuze Man                  |
| ✅ | Teksten zijn ingekort en worden stapsgewijs weergegeven (pacing)         |
| ✅ | UI verbeterd: afbeeldingen in balans met tekstveld                        |
| ✅ | Taalgebruik is consistent door de gehele game                             |
