# Maisto Pristatymo Admin Web Sistema

Administracinė web sąsaja maisto pristatymo paslaugos užsakymų valdymui.

## Funkcionalumas

✅ **Firebase Auth integracijos** - Saugus prisijungimas su email/password
✅ **Real-time Firestore duomenys** - Momentinis duomenų atnaujinimas
✅ **Užsakymų CRUD operacijos** - Sukūrimas, redagavimas, šalinimas
✅ **Statusų filtravimas** - Filtruoti pagal 6 skirtingus statusus
✅ **Detalių peržiūra** - Modal langas su pilna informacija
✅ **Pristatymo patvirtinimas** - Approve/Reject pristatytas nuotraukas
✅ **Responsyvus dizainas** - Veikia visose įrenginiuose

## Greitasis pradžios vadovas

### 1. Instalacija

```bash
npm install
```

### 2. Firebase Konfigūracija

Atnaujinkite `src/firebase/firebaseConfig.js` su jūsų Firebase projekto duomenimis.

### 3. Firestore Duomenų Bazės Nustatymas

Sukurkite šią struktūrą Firestore:

**Kolekciją `users`** (administratoriaus konfigūracija):
```
users/{uid}
├── role: "admin"
├── email: "admin@example.com"
└── createdAt: timestamp
```

**Kolekciją `orders`** (užsakymų saugojimas):
```
orders/{dokumentas}
├── title: "Čia įvesti pavadinimai"
├── pickupAddress: "Paėmimo vieta"
├── dropoffAddress: "Pristatymo vieta"
├── items: "Prekių aprašymas"
├── status: "OPEN" | "ASSIGNED" | "DELIVERED" | "APPROVED" | "REJECTED"
├── assignedCourierName: string | null
├── proofPhotoUrl: string | null
├── createdAt: timestamp
├── updatedAt: timestamp
└── approvedAt: timestamp | null
```

### 4. Firebase Security Rules

Nustatyti šias taisykles Firestore:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Leisti naudotojams skaityti/rašyti savo dokumentą
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Leisti tik admin vartotojams valdyti užsakymus
    match /orders/{document=**} {
      allow read, write: if exists(/databases/$(database)/documents/users/$(request.auth.uid)) 
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### 5. Paleisimas

```bash
npm run dev
```

Aplikacija bus prieinama: **http://localhost:5173**

## Naudojimui

### Prisijungimas
1. Atverkite aplikaciją
2. Įveskite administratoriaus el. paštą ir slaptažodį
3. Patvirtinkite prisijungimą

### Užsakymo Sukūrimas
1. Paspauskite "+ Sukurti užsakymą"
2. Užpildykite formą:
   - **Pavadinimas** - Užsakymo pavadinimas
   - **Paėmimo adresas** - Kur pasiimti
   - **Pristatymo adresas** - Kur pristatyti
   - **Prekės** - Prekių sąrašas (neprivaloma)
3. Paspauskite "Sukurti"

### Užsakymo Redagavimas
1. Paspauskite "Redaguoti" OrderCard mygtukus
2. Modifikuokite duomenis
3. Paspauskite "Atnaujinti"

### Pristatymo Patvirtinimas
1. Paspaudikite "Detaliau" užsakyme
2. Jei statusas "DELIVERED" - matote nuotrauką
3. Spauskite "Patvirtinti" arba "Atmesti"

### Filtravimas
Spausdami filtro mygtukus viršuje galite filtruoti pagal statusą:
- **Visi** - visi užsakymai
- **OPEN** - nauji užsakymai
- **ASSIGNED** - priskirti kurjeriams
- **DELIVERED** - pristatyti
- **APPROVED** - patvirtinti
- **REJECTED** - atmesti

## Technologinė Suma

- **React 18** - UI biblioteka
- **Vite** - Build tool
- **Firebase** - Auth & Firestore
- **Context API** - Būsenos valdymas
- **React Router** - Navigacija

## Failų Struktūra

```
src/
├── contexts/
│   ├── AuthContext.jsx      # Autentifikacijos logika
│   └── OrdersContext.jsx    # Užsakymų logika
├── components/
│   ├── Loading.jsx          # Loading indikatorius
│   ├── OrderCard.jsx        # Užsakymo kortelė
│   ├── OrderForm.jsx        # Forma užsakymams
│   └── OrderDetailsModal.jsx # Detalių langas
├── pages/
│   ├── LoginPage.jsx        # Login puslapis
│   └── OrdersPage.jsx       # Pagrindinė sąsaja
├── firebase/
│   └── firebaseConfig.js    # Firebase config
├── App.jsx                  # Pagrindinė logika
└── main.jsx                 # App entry point
```

## Problemų sprendimas

### ❌ "Jūs neturite administratoriaus prieigos"
- Patikrinkite Firestore `users/{uid}` dokumentą
- Įsitikinkite, kad `role` = `"admin"`

### ❌ Užsakymai neatsinaujina
- Patikrinkite Firestore Security Rules
- Patikrinkite tinklo ryšį

### ❌ Login neveikia
- Patikrinkite el. paštą ir slaptažodį
- Patikrinkite Firebase Auth konfigūraciją
- Patikrinkite Firestore users kolekciją

## Kūrimas (Production Build)

```bash
npm run build
npm run preview
```

## License

MIT

## Autorius

Sukurta kaip studijų projektas.
