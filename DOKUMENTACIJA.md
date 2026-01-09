Maisto pristatymo admin web sistemos dokumentacija

## Sistemos aprašymas

React Vite admin web aplikacija, skirta maisto pristatymo užsakymų administravimui. Sistema naudoja:
- Firebase Authentication (email/password)
- Firestore bazę (real-time duomenys)
- React Context API (būsenos valdymas)

## Prieiga prie sistemos

### Prisijungimas
1. Eiti į login puslapį (http://localhost:5173)
2. Įvesti administratoriaus el. paštą ir slaptažodį
3. Sistema patikrina, ar vartotojas turi "admin" rolę Firestore
4. Sėkmingai prisijungus - nukreipiama į OrdersPage

### Administratoriaus konfigūracija
Prieš naudotis sistema, Firestore bazėje reikia sukurti vartotojo dokumentą:

```
Kolekciją: users
Dokumentas: {uid vartotojo}
Laukai:
{
  "role": "admin",
  "email": "admin@example.com"
}
```

## Pagrindiniai funkcionalumai

### 1. Užsakymų valdymas

#### Naujo užsakymo sukūrimas
- Mygtukas "+ Sukurti užsakymą"
- Forma su laukais:
  - Pavadinimas (privaloma)
  - Paėmimo adresas (privaloma)
  - Pristatymo adresas (privaloma)
  - Prekės (neprivaloma)

#### Užsakymo redagavimas
- OrderCard komponento "Redaguoti" mygtukas
- Forma palaiko redagavimą esamų duomenų

#### Užsakymo trynimas
- OrderCard komponento "Trinti" mygtukas
- Patvirtinamas dialogo langas prieš trynimą

#### Detalių peržiūra
- OrderCard komponento "Detaliau" mygtukas
- Modal langas su visa informacija
- Jei status = "DELIVERED" - galima:
  - Patvirtinti (Approve) → status = "APPROVED"
  - Atmesti (Reject) → status = "REJECTED"

### 2. Filtravimas pagal statusą

Statuso filtrų mygtukai:
- **Visi** - visi užsakymai
- **OPEN** - nauji, nepradėti užsakymai
- **ASSIGNED** - priskirti kurjeriui
- **DELIVERED** - pristatyti
- **APPROVED** - patvirtinti
- **REJECTED** - atmesti

### 3. Real-time duomenys

Visi datalūs atnaujinami real-time iš Firestore. Kai kas nors atliks operaciją:
- Naujas užsakymas
- Atnaujina statusą
- Ištrins užsakymą

Visiems prijungtiems administratoriams duomenys atnaujinami automatiškai.

## Failų struktūra

```
src/
├── contexts/
│   ├── AuthContext.jsx       # Firebase Auth kontekstas
│   └── OrdersContext.jsx     # Firestore Orders kontekstas
├── components/
│   ├── Loading.jsx           # Loading indikatorius
│   ├── OrderCard.jsx         # Užsakymo kortelė
│   ├── OrderForm.jsx         # Užsakymo forma
│   └── OrderDetailsModal.jsx # Detalių modalas
├── pages/
│   ├── LoginPage.jsx         # Login puslapis
│   └── OrdersPage.jsx        # Pagrindinė admin sąsaja
├── firebase/
│   └── firebaseConfig.js     # Firebase konfigūracija
├── App.jsx                   # Pagrindinis komponentas
├── main.jsx                  # Entry point
└── index.css                 # Globaliniai stiliai
```

## Kontekstai

### AuthContext.jsx

Teikia:
- `user` - Firebase User objektas
- `userDoc` - Firestore users dokumentas
- `loading` - Boolean, ar duomenys dar kraunasi
- `error` - Klaidos žinutė
- `login(email, password)` - Prisijungimo funkcija
- `logout()` - Atsijungimo funkcija

Panaudojimas:
```jsx
const { user, userDoc, login, logout } = useAuth();
```

### OrdersContext.jsx

Teikia:
- `orders` - Masyvas visų užsakymų
- `loading` - Boolean
- `error` - Klaidos žinutė
- `createOrder(data)` - Sukurti užsakymą
- `updateOrder(orderId, data)` - Atnaujinti užsakymą
- `deleteOrder(orderId)` - Ištrinti užsakymą
- `approveOrder(orderId)` - Patvirtinti pristatymą
- `rejectOrder(orderId)` - Atmesti pristatymą

Panaudojimas:
```jsx
const { orders, createOrder, deleteOrder } = useOrders();
```

## Užsakymo duomenų struktūra

Firestore kolekciją "orders":

```javascript
{
  id: "auto_generated",
  title: "Virtuvės įranga",
  pickupAddress: "Vilniaus g. 1",
  dropoffAddress: "Kauno g. 5",
  items: "Puodai, keptuvės",
  status: "OPEN", // OPEN, ASSIGNED, DELIVERED, APPROVED, REJECTED
  assignedCourierId: null,
  assignedCourierName: null,
  proofPhotoUrl: null,
  createdAt: {_seconds: 1234567890},
  updatedAt: {_seconds: 1234567890},
  approvedAt: null
}
```

## Stilizacija

Sistema naudoja inline CSS stilius (JavaScriptiniuose objektuose). Jokių priklausomybių nuo CSS frameworks.

Pagrindinės spalvos:
- Mėlyna (#007bff) - pirminis veiksmas
- Žalia (#28a745) - sėkmė
- Raudona (#dc3545) - pavojus
- Pilka (#6c757d) - default
- Geltona (#ffc107) - OPEN statusas
- Žydra (#17a2b8) - ASSIGNED statusas

## Klaidos valdymas

Kiekviena operacija turi error handling:
- Formos validacija
- Firebase operacijų error catching
- User-friendly error žinutės

## Saugumo pastabos

⚠️ **Dėmesio!**
- Firebase config yra viešoje pusėje (žiūr. firebaseConfig.js)
- Saugumą užtikriną:
  1. Firebase Auth - tik email/password
  2. Firestore Security Rules - patikrinti administratoriaus rolę
  3. AuthContext - patikrinti role, kai kraunasi puslapis

Rekomenduojamos Firestore Security Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    match /orders/{document=**} {
      allow read, write: if exists(/databases/$(database)/documents/users/$(request.auth.uid)) && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

## Paleisimas

```bash
npm install
npm run dev
```

Aplikacija bus prieinama http://localhost:5173

## Build

```bash
npm run build
```

## Dėl problemų

1. Firestore jungties klaida - patikrinti firebaseConfig.js
2. Login klaida - patikrinti:
   - El. paštas ir slaptažodis
   - Firestore users kolekciją
   - role lauką = "admin"
3. Real-time duomenys neatnaujinami - patikrinti Firestore Security Rules
