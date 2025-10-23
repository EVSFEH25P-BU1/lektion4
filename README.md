---
author: Lektion 4
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 4

```javascript
console.log("God dag!");
```

## Dagens agenda

1. Frågor och repetition
2. Fortsättning gruppövning
3. Fortsättning JavaScript
   - Felhantering
   - Klasser
4. Introduktion till JSON
5. Kahoot test
6. Eget arbete med handledning

---

# Fråga

Det finns två sätt att använda ES Modules (import/export), visst? Ena är att ändra filändelsen på varje fil som ska använda import/export till .mjs och den andra varianten är att ändra i package.json och skriva ”type”: ”module”. Vilket sätt rekommenderar du?

# Svar

Jag rekommenderar `file.mjs` för det framstår tydligare att moduler används. Om man inte tittar i `package.json` vet man inte att moduler är på annars.

---

# Fråga

Ska vi använda readline för att ta emot data från användare för inlämningsuppgiften? Tänkte på att det är promt()som används i övningsuppgifterna

# Svar

I uppgiften behöver vi inte input från terminalen, utan då använder vi Express.js endpoints istället!

Vi kommer att introducera API:er och endpoints på fredag.

---

# Fråga

kan du förklara varför man har "!" före vissa variabel namn? tex (!myName).

# Svar

`!` är antagligen NOT-operatorn, men det fungerar bara på booleans. Detta fungerar INTE exempelvis:

```javascript
const myName = "Ironman";
console.log(!myName);
```

Dessa fungerar:

```javascript
const myBool = true;
console.log(!myBool); // blir false
const myNum = 2;
console.log(!(myNum === 3)); // blir true
```
