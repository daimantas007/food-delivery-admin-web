# Test Data - Bandymų duomenys

## Firebase Konfigūracija

### 1. Firebase Authentication Konfigūracija

Firestore saugume nustatykite:
- Email/Password testavimo vartotojus

Pavyzdžiai:
```
El. paštas: admin@test.com
Slaptažodis: Test123456
```

### 2. Firestore Duomenų Pavyzdžiai

#### Users Kolekciją:
```
Dokumentas ID: (Firebase Auth UID)

{
  "email": "admin@test.com",
  "role": "admin",
  "createdAt": {
    "_seconds": 1704844800
  }
}
```

#### Orders Kolekciją:

**Pavyzdys 1 - OPEN užsakymas:**
```
{
  "title": "Virtuvės įranga",
  "pickupAddress": "Vilniaus gatvė 1, Vilnius",
  "dropoffAddress": "Kauno gatvė 5, Kaunas",
  "items": "Puodai, keptuvės, pieštukai",
  "status": "OPEN",
  "assignedCourierName": null,
  "assignedCourierId": null,
  "proofPhotoUrl": null,
  "createdAt": {
    "_seconds": 1704844800
  },
  "updatedAt": {
    "_seconds": 1704844800
  },
  "approvedAt": null
}
```

**Pavyzdys 2 - ASSIGNED užsakymas:**
```
{
  "title": "Maisto pristatymas",
  "pickupAddress": "Gedimino 10, Vilnius",
  "dropoffAddress": "Pilies 8, Vilnius",
  "items": "Pirsas, salotas, kumpis",
  "status": "ASSIGNED",
  "assignedCourierName": "Jonas Jonaitis",
  "assignedCourierId": "courier_123",
  "proofPhotoUrl": null,
  "createdAt": {
    "_seconds": 1704758400
  },
  "updatedAt": {
    "_seconds": 1704844800
  },
  "approvedAt": null
}
```

**Pavyzdys 3 - DELIVERED užsakymas:**
```
{
  "title": "Elektronika",
  "pickupAddress": "Lazdynų 2, Vilnius",
  "dropoffAddress": "Savanorių 59, Vilnius",
  "items": "Nešiojamas kompiuteris, pelė",
  "status": "DELIVERED",
  "assignedCourierName": "Marija Marienė",
  "assignedCourierId": "courier_456",
  "proofPhotoUrl": "https://example.com/photo.jpg",
  "createdAt": {
    "_seconds": 1704672000
  },
  "updatedAt": {
    "_seconds": 1704844800
  },
  "approvedAt": null
}
```

**Pavyzdys 4 - APPROVED užsakymas:**
```
{
  "title": "Namų baldai",
  "pickupAddress": "Laisvės 50, Vilnius",
  "dropoffAddress": "Konstitucijos 31, Vilnius",
  "items": "Kėdė, stalas",
  "status": "APPROVED",
  "assignedCourierName": "Petras Petraitis",
  "assignedCourierId": "courier_789",
  "proofPhotoUrl": "https://example.com/photo2.jpg",
  "createdAt": {
    "_seconds": 1704585600
  },
  "updatedAt": {
    "_seconds": 1704844800
  },
  "approvedAt": {
    "_seconds": 1704844800
  }
}
```

## Testavimo Scenarijai

### Testas 1: Login ir Admin Patikra
**Žingsniai:**
1. Atidarykite aplikaciją
2. Įveskite admin@test.com ir slaptažodį
3. Turėtumėte būti nukreiptas į OrdersPage

**Tikėtinas rezultatas:** ✅ Sėkmingai prisijungta

### Testas 2: Naujo Užsakymo Sukūrimas
**Žingsniai:**
1. Paspauskite "+ Sukurti užsakymą"
2. Užpildykite:
   - Pavadinimas: "Test Order"
   - Pickup: "Vilniaus 1"
   - Dropoff: "Kauno 5"
   - Items: "Test items"
3. Paspauskite "Sukurti"

**Tikėtinas rezultatas:** ✅ Užsakymas pasirodžius sąraše su OPEN statusu

### Testas 3: Filtravimas
**Žingsniai:**
1. Spauskite skirtingus filtro mygtukus
2. Patikrinkite ar rodyti tik atitinkami statusai

**Tikėtinas rezultatas:** ✅ Filtrai veikia korektiškai

### Testas 4: Redagavimas
**Žingsniai:**
1. Paspauskite "Redaguoti" kuriam nors užsakymui
2. Modifikuokite "Pavadinimas" lauką
3. Paspauskite "Atnaujinti"

**Tikėtinas rezultatas:** ✅ Užsakymas atnaujintas

### Testas 5: Modal ir Detalės
**Žingsniai:**
1. Paspauskite "Detaliau" mygtukus
2. Patikrinkite visus laukus
3. Jei DELIVERED - turėtumėte pamatyti Approve/Reject mygtukus

**Tikėtinas rezultatas:** ✅ Modal atveria su teisingais duomenimis

### Testas 6: Real-time Atnaujinimas
**Žingsniai:**
1. Atidarykite aplikaciją dvejose naršyklės kortelėse
2. Sukurkite naują užsakymą vienoje kortelėje
3. Patikrinkite kitoje kortelėje

**Tikėtinas rezultatas:** ✅ Naujas užsakymas pasirodžia iš karto antroje kortelėje

### Testas 7: Atsijungimas
**Žingsniai:**
1. Paspauskite "Atsijungti" mygtukus
2. Turėtumėte grįžti į login puslapį

**Tikėtinas rezultatas:** ✅ Session baigtas, negrįžtama į OrdersPage

## Bandymų Duomenų Šaltinis

Naudokite šiuos duomenis Firestore Emulator arba realioje Firebase dešimtyje:

1. **Sukurti Firebase projektas** -> https://console.firebase.google.com
2. **Sukurti auth vartotoją**: admin@test.com
3. **Sukurti users kolekciją** su admin dokumentu
4. **Sukurti orders kolekciją** su pavyzdinio duomenimis
5. **Nustatyti Security Rules** iš SETUP.md

## Papildomos Pastabos

- Jei naudojate Firestore Emulator, pasitikrinkite firebaseConfig.js
- timestamp'ai gali būti sukurti per Firestore UI (serverTimestamp())
- Email/password vartotojai turi egzistuoti Firebase Auth saugyme

## Problemos Sprendimas

**Problema:** Testiniai duomenys nerodomi
- Sprendimas: Patikrinkite Firestore Security Rules ir jei naudojate emuliatorių

**Problema:** Login nepavyksta
- Sprendimas: Patikrinkite Firebase Auth - vartotojas turi egzistuoti

**Problema:** Real-time duomenys neatsinaujina
- Sprendimas: Patikrinkite interneto ryšį ir Security Rules
