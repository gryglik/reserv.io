# [Powrót do głównego README](../../README.md)

### Uruchomienie

#### Tryb pracy `development`
Taki tryb pozwala uruchomić api flask'a bez konieczności uruchamiania docker-a. Tworzona jest lekka baza danych w pamięci `sqlite3`

Proste uruchomienie
```
# opcjonalne domyślnie ładowana jest konfiguracja development
# export SALONIQUE_MODE=development

flask --app app run --debug
```

Uruchomienie ze wsparciem SSL/TLS
```
flask --app app run --debug --cert=adhoc
```
* najlepiej uruchamiać przez firefox

#### Tryb pracy 'production'
Taki tryb pozwala uruchomić aplikację w środowisku pseudoprodukcyjnym
[Należy uruchomić kontener zgodnie z instrukcją](../../README.md)

### Plik konfiguracyjny `config.py`

#### `DB_INSERT_DATA_PATH`
Ścieżka do skryptu inicjalizującego bazę danych danymi.

Domyślnie: `None`

#### `DB_CROP_CREATE_MODE`
System będzie usuwał całą bazę danych i inicjalizował ją od początku przy każdym starcie.

Domyślnie: `False`


# 📘 API Dokumentacja

## 🧾 Spis treści

- [Autoryzacja](#autoryzacja)
  - [POST /auth/register/<choice>](#post-register)
  - [POST /auth/login/<choice>](#post-login)
  - [POST /auth/logout](#post-logout)

- [Endpoints](#endpoints)
  - [GET /info/types](#get-types)
  - [GET /salon?salon_id=<id>](#get-salon)
  - [GET /salon/type/?type_name=<stpr>](#get-salon-type)
  - [GET /salon/top/<count>](#get-salon-top)
  - [GET /salon/owner](#get-owner-salons)
  - [POST /salon/create](#post-create-salon)
  - [GET /salon/last-week-incomes](#get-salon-incomes)
  - [GET /user/details](#get-user-details)
  - [GET /user/type](#get-type)

 - [Photos](#phothos)
   - [POST /salon/upload?salon_id=<id>](#post-photo-salon)
   - [GET /photo/salon/filename](#get-photo-salon)

 - [Appointments](#appointments)
   - [GET /appointment/for-logged-in-user](#get-appointment-user)
   - [GET /appointment/past/for-logged-in-user](#get-appointment-past-user)
   - [GET /appointment/for-logged-in-specialist](#get-appointment-specialist)
   - [GET /appointment/for-salon?salon_id=<id>](#get-appointment-salon)
   - [POST /appointment/make](#post-appointment-make)
   - [POST /appointment/cancel-as-user](#post-appointment-cancel-as-user)
   - [POST /appointment/cancel-as-specialist](#post-appointment-cancel-as-specialist)
   - [POST /appointment/confirm](#post-appointment-confirm)

 - [Timeslot](#timeslot)
   - [GET /timeslot/free/for-salon-and-service](#get-timeslot-salon-service)
   - [GET /timeslot/free/for-specialist](#get-timeslot-specialist)

 - [Specialist](#specialist)
   - [GET /specialist](#get-specialist)
   - [GET /specialist/delete](#get-specialist-delete)
   - [POST /specialist/add](#post-specialist-add)

 - [Oferta](#oferta)
   - [GET /offer/for-specialist](#get-offer-for-specialist)
   - [GET /offer/for-salon](#get-offer-for-salon)
   - [POST /offer/add-to-specialist-offer](#post-offer-add-to-specialist-offer)
   - [GET /offer/service-types](#get-offer-service-types)
   - [POST /offer/create-service](#post-offer-create-service)

---

## Autoryzacja

### 🔐 POST `/auth/login/<choice>`
<a id="post-login"></a>

**Opis:** Loguje użytkownika na podstawie e-maila i hasła.

#### 🧾 Body (JSON)

```json
{
  "email": "user@example.com",
  "password": "securePassword"
}
```

### 🔐 POST `/auth/register/<choice>`
<a id="post-register"></a>

**Opis:** Rejestruje użytkownika jako właściciela salonu.

#### 🧾 Body (JSON)
```json
{
  "name": "Jan",
  "surname": "Kowalski",
  "phone": "123456789",
  "email": "jan.owner@example.com",
  "password": "securePassword"
}
```
### 🔐 POST `/auth/logout`
<a id="post-logout"></a>

**Opis:** 
Wylogowuje aktualnie zalogowanego użytkownika, usuwając `user_id` z sesji.


- **200 OK**  
  Zwraca wiadomość potwierdzającą pomyślne wylogowanie:  
Logged out successfully

- **400 Bad Request**  
Jeśli użytkownik nie jest zalogowany (brak `user_id` w sesji), zwraca komunikat:  Already logged out

## Endpointy

### 🔹 GET `/info/types`  
<a id="get-types"></a>

**Opis:** Zwraca listę typów usług z URL do obrazka.  
**Response (200):**
```json
[
  {
    "name": "Haircut",
    "image_url": "https://your-domain.com/info/images/haircut.png"
  },
  ...
]
```

### 🔹 GET `/salon?salon_id=1`
http://localhost:8000/salon?salon_id=1
<a id="get-salon"></a>

**Opis:** Zwraca dane salonu o podanym ID.


**Przykładowa odpowiedź (200):**
```json
{
    "id": 1,
    "image_paths": [
        "http://127.0.0.1:5000/info/images/fryzjer.jpg"
    ],
    "name": "Wolę kręcone",
    "phone": "+48 223 456 789",
    "type": "fryzjer",
    "address": "Leśna 56B 00-003 Warszawa",
    "services": [
        {
            "id": 1,
            "name": "Damskie włosy długie: strzyżenie",
            "description": "Mycie włosów i strzyżenie",
            "cost": 150,
            "time": "1h"
        },
        ...
    ],
    "personel": [
        {
            "id": 1,
            "name": "Anna",
            "surname": "Nowak",
            "offers": [
                {
                    "service_id": 1
                }
            ]
        },
        ...
    ]
}
```


### 🔹 GET `/salon/owner`
<a id="get-owner-salons"></a>
http://localhost:8000/salon/owner

**Opis:** Zwraca listę wszystkich salonów przypisanych do właściciela, który jest obecnie zalogowany. Zwróci błąd 401 jeśli nie zalogowany użytkownik lub 403 jeśli nie jest właścicielem.

**Przykładowa odpowiedź (200):**
```json
[
    {
        "id": 1,
        "image_paths": [
            "http://127.0.0.1:5000/info/images/fryzjer.jpg"
        ],
        "name": "Wolę kręcone",
        "phone": "+48 223 456 789",
        "type": "fryzjer",
        "address": "Leśna 56B 00-003 Warszawa",
        "services": [
            {
                "id": 1,
                "name": "Damskie włosy długie: strzyżenie",
                "description": "Mycie włosów i strzyżenie",
                "cost": 150,
                "time": "1h"
            },
        ...
        ],
        "personel": [
            {
                "id": 1,
                "name": "Anna",
                "surname": "Nowak",
                "offers": [
                    {
                        "service_id": 1
                    }
                ]
            },
           ...
        ]
    }
]
```

### 🔹 GET `/salon/type/?type_name=<type>`
<a id="get-salon-type"></a>
http://localhost:8000/salon/type/?type_name=Fryzjer

**Opis:** Zwraca listę salonów, które mają chociaż jedną usługę z tej kategorii, jeśli jest ich więcej to zwraca od tych, które mają ich najwięcej.

**Przykładowa odpowiedź (200):**
```json
[
    {
        "id": 1,
        "image_paths": [
            "http://127.0.0.1:5000/info/images/fryzjer.jpg"
        ],
        "name": "Wolę kręcone",
        "phone": "+48 223 456 789",
        "type": "fryzjer",
        "address": "Leśna 56B 00-003 Warszawa",
        "services": [
            {
                "id": 1,
                "name": "Damskie włosy długie: strzyżenie",
                "description": "Mycie włosów i strzyżenie",
                "cost": 150,
                "time": "1h"
            },
        ...
        ],
        "personel": [
            {
                "id": 1,
                "name": "Anna",
                "surname": "Nowak",
                "offers": [
                    {
                        "service_id": 1
                    }
                ]
            },
           ...
        ]
    }
]
```




### 🔹 GET `/salon/top/<count>`
<a id="get-salon-top"></a>
http://localhost:8000/salon/top/<count>

**Opis:** Zwraca listę najlepszych salonów. Minimalnie 1 maksymalnie 5. Zwraca błąd *404* jeśli nie ma wystarczającej liczby najlepszych salonów.

**Przykładowa odpowiedź (200):**
```json
[
    {
        "id": 1,
        "image_paths": [
            "http://127.0.0.1:5000/info/images/fryzjer.jpg"
        ],
        "name": "Wolę kręcone",
        "phone": "+48 223 456 789",
        "type": "fryzjer",
        "address": "Leśna 56B 00-003 Warszawa",
        "services": [
            {
                "id": 1,
                "name": "Damskie włosy długie: strzyżenie",
                "description": "Mycie włosów i strzyżenie",
                "cost": 150,
                "time": "1h"
            },
        ...
        ],
        "personel": [
            {
                "id": 1,
                "name": "Anna",
                "surname": "Nowak",
                "offers": [
                    {
                        "service_id": 1
                    }
                ]
            },
           ...
        ]
    }
]
```

### 400 Wrong count

Jeśli mniej niż 1 salon lub więcej niż 5.


### 404 Not Found

Jeśli nie znaleziono salonów.



### 🏗 POST `/salon/create`
<a id="post-create-salon"></a>

**Opis:** Tworzy nowy salon dla zalogowanego właściciela.

**Wymagane nagłówki:**
- `Content-Type: application/json`
- `Cookie` (dla sesji)

#### 🧾 Body (JSON)

```
{
  "name": "string",
  "type": "string",
  "description": "string",
  "street_name": "string",
  "street_number": "string", 
  "postcode": "string",
  "city": "string",
  "country": "string"
}
```

### GET `/salon/last-week-incomes?salon_id=<salon_id>`  
<a id="get-salon-incomes"></a>

**Opis:** Zwraca zarobki z ostatniego tygodnia dla danego salonu.


#### 🧾 Body (JSON)

```
{
  '2000-01-01': 0,
  '2000-01-02': 100,
  ... itd
  '2000-01-07': 0,
}
```

### 🔹 GET `/user/details`  
<a id="get-user-details"></a>

**Opis:** Pobiera szczegóły aktualnie zalogowanego użytkownika.

**Authentication:** Wymagane — sprawdzane przez sesję (`session["user_id"]`)

**Response (200):** 
  ```json
  {
    "name": "Jan",
    "surname": "Kowalski",
    "phone": "123456789",
    "email": "jan.kowalski@example.com"
  }
```

### 401 Unauthorized

Jeśli użytkownik nie jest zalogowany (brak `user_id` w sesji).


### 404 Not Found

Jeśli użytkownik o podanym `user_id` nie istnieje w bazie.

### 🔹 GET `/auth/type`  
<a id="get-type"></a>

**Opis:** Zwraca typ użytkownika.  
**Response (200):**
```json
{
    "type": "owner"
}
```

### 🔹 POST `/salon/upload?salon_id=<id>`  
<a id="post-photo-salon"></a>
**Opis:** Dodaje zdjęcie do folderu salonu.  

```
Query Parameters:
    - salon_id (int, required): ID of the salon to which the photo will be attached.

    Form Data:
    - file (file, required): Image file to upload. Allowed file types must pass be 'jpg', 'png', 'jpeg'.

    Responses:
    - 200 OK: File uploaded successfully. Returns JSON with message and filename.
    - 400 Bad Request: Missing file, invalid file type, no selected file, or filename already exists.
    - 404 Not Found: Salon with the given ID does not exist.
    - 500 Internal Server Error: Storage-related error occurred during upload.
```


### 🔹 GET `/photo/salon/filename`  
<a id="get-photo"></a>

**Opis:** Pobranie zdjęcia salonu po ścieżce, trzeba sprawdzić ścieżkę w danych salonu, bo dodawany unikalny identyfikator przy dodawaniu.


```
    Responses:
    - 200 OK: Zwraca obrazek z odpowiednim nagłówkiem MIME.
    - 404 Not Found: Plik nie istnieje.
```

## 🗓 Appointments
### 🔹 GET `/appointment/for-logged-in-user`
<a id="get-appointment-user"></a>
**Opis:** Zwraca wszystkie wizyty dla zalogowanego użytkownika (klienta) nie anulowane.

**Przykład:**  
`GET http://localhost:8000/appointment/for-logged-in-user`

**Przykładowa odpowiedź (200):**
```json
[
  {
    "client": "Ewa Zielińska",
    "date": "2025-01-01",
    "deposit_status": "paid",
    "end_hour": "08:30",
    "id": 1,
    "service": "Damskie włosy długie: strzyżenie",
    "service_id": 1,
    "specialist": "Anna Nowak",
    "specialist_id": 1,
    "salon_id": 1,
    "start_hour": "08:00",
    "status": "confirmed"
  }
]
```

---

### 🔹 GET `/appointment/past/for-logged-in-user`
<a id="get-appointment-user"></a>
**Opis:** Zwraca wszystkie wizyty dla zalogowanego użytkownika (klienta) z przeszłości nie anulowane.

**Przykład:**  
`GET http://localhost:8000/appointment/past/for-logged-in-user`

**Przykładowa odpowiedź (200):**
```json
[
  {
    "client": "Ewa Zielińska",
    "date": "2025-01-01",
    "deposit_status": "paid",
    "end_hour": "08:30",
    "id": 1,
    "service": "Damskie włosy długie: strzyżenie",
    "service_id": 1,
    "specialist": "Anna Nowak",
    "specialist_id": 1,
    "salon_id": 1,
    "start_hour": "08:00",
    "status": "confirmed"
  }
]
```

---

### 🔹 GET `/appointment/for-logged-in-specialist`
<a id="get-appointment-specialist"></a>
**Opis:** Zwraca wszystkie wizyty dla zalogowanego specjalisty.

**Przykład:**  
`GET http://localhost:8000/appointment/for-logged-in-specialist`

**Przykładowa odpowiedź (200):**
```json
[
  {
    "client": "Ewa Zielińska",
    "date": "2025-01-01",
    "deposit_status": "paid",
    "end_hour": "08:30",
    "id": 1,
    "service": "Damskie włosy długie: strzyżenie",
    "service_id": 1,
    "specialist": "Anna Nowak",
    "specialist_id": 1,
    "salon_id": 1,
    "start_hour": "08:00",
    "status": "confirmed"
  }
]
```

---

### 🔹 GET `/appointment/for-salon?salon_id=1`
<a id="get-appointment-salon"></a>
**Opis:** Zwraca wszystkie wizyty dla danego salonu.

**Przykład:**  
`GET http://localhost:8000/appointment/for-salon?salon_id=1`

**Przykładowa odpowiedź (200):**
```json
[
  {
    "client": "Ewa Zielińska",
    "date": "2025-01-01",
    "deposit_status": "paid",
    "end_hour": "08:30",
    "id": 1,
    "service": "Damskie włosy długie: strzyżenie",
    "service_id": 1,
    "specialist": "Anna Nowak",
    "specialist_id": 1,
    "salon_id": 1,
    "start_hour": "08:00",
    "status": "confirmed"
  }
]
```

---

### 🔹 POST `/appointment/make?specialist_id=1&service_id=2&date=2025-06-01&start_time=10:00&end_time=11:00`
<a id="post-appointment-make"></a>
**Opis:** Tworzy nową wizytę dla zalogowanego użytkownika.

**Przykład:**  
`POST http://localhost:8000/appointment/make?specialist_id=1&service_id=2&date=2025-06-01&start_time=10:00&end_time=11:00`

**Przykładowa odpowiedź (200):**
```
Appointment created successfully
```

---

### 🔹 POST `/appointment/cancel-as-user?appointment_id=1`
<a id="post-appointment-cancel-as-user"></a>
**Opis:** Anuluje wizytę jako użytkownik.

**Przykład:**  
`POST http://localhost:8000/appointment/cancel-as-user?appointment_id=1`

**Przykładowa odpowiedź (200):**
```
Appointment cancelled successfully
```

---

### 🔹 POST `/appointment/cancel-as-specialist?appointment_id=1`
<a id="post-appointment-cancel-as-user"></a>
**Opis:** Anuluje wizytę jako użytkownik.

**Przykład:**  
`POST http://localhost:8000/appointment/cancel-as-specialist?appointment_id=1`

**Przykładowa odpowiedź (200):**
```
Appointment cancelled successfully
```

---

### 🔹 POST `/appointment/confirm?appointment_id=1`
<a id="post-appointment-confirm"></a>
**Opis:** Potwierdza wizytę jako specjalista.

**Przykład:**  
`POST http://localhost:8000/appointment/confirm?appointment_id=1`

**Przykładowa odpowiedź (200):**
```
Appointment confirmed successfully
```

---

## ⏰ Timeslot

### 🔹 GET `/timeslot/free/for-salon-and-service?salon_id=1&service_id=2&start_date=2025-06-01&end_date=2025-06-30`
<a id="get-timeslot-salon-service"></a>
**Opis:** Zwraca dostępne sloty czasowe dla specjalistów w danym salonie i usłudze w wybranym zakresie dat.

**Przykład:**  
`GET http://localhost:8000/timeslot/free/for-salon-and-service?salon_id=1&service_id=2&start_date=2025-06-01&end_date=2025-06-30`

**Przykładowa odpowiedź (200):**
```json
[
  {
    "date": "2025-06-01",
    "slots": [
      {
        "specialist_id": 1,
        "start_hour": "8:00",
        "end_hour": "9:00"
      }
    ]
  },
  ...
]
```

---

### 🔹 GET `/timeslot/free/for-specialist?specialist_id=1&start_date=2025-01-01&end_date=2025-01-01`
<a id="get-timeslot-specialist"></a>
**Opis:** Zwraca dostępne sloty czasowe dla wybranego specjalisty w wybranym zakresie dat.

**Przykład:**  
`GET http://localhost:8000/timeslot/free/for-specialist?specialist_id=1&start_date=2025-01-01&end_date=2025-01-01`

**Przykładowa odpowiedź (200):**
```json
[
  {
    "date": "2025-01-01",
    "slots": [
      {
        "start_hour": "8:00",
        "end_hour": "9:00"
      }
    ]
  }
]
```

---

## 👩‍🔬 Specialist

### 🔹 GET `/specialist?salon_id=1`
<a id="get-specialist"></a>
**Opis:** Zwraca wszystkich specjalistów przypisanych do danego salonu.

**Przykład:**  
`GET http://localhost:8000/specialist?salon_id=1`

**Przykładowa odpowiedź (200):**
```json
{
  "specialists": [
    {
      "id": 1,
      "name": "Anna",
      "surname": "Nowak",
      "salon_id": 1,
      "user_id": 2,
      "images_id": 3
    }
  ]
}
```

---

### 🔹 GET `/specialist/delete?specialist_id=1`
<a id="get-specialist-delete"></a>
**Opis:** Usuwa specjalistę o podanym ID (tylko właściciel salonu).

**Przykład:**  
`GET http://localhost:8000/specialist/delete?specialist_id=1`

**Przykładowa odpowiedź (200):**
```json
{
  "message": "Specialist deleted successfully"
}
```

---

### 🔹 POST `/specialist/add?email=email@gmail.com&salon_id=1&images_id=1`
<a id="post-specialist-add"></a>
**Opis:** Dodaje nowego specjalistę do salonu (tylko właściciel salonu).

**Przykład:**  
`POST http://localhost:8000/specialist/add?email=email@gmail.com&salon_id=1&images_id=1`

**Przykładowa odpowiedź (200):**
```json
{
  "message": "Specialist added successfully"
}
```

---

## 👔 Oferta

### 🔹 GET `/offer/for-specialist?specialist_id=<specialist_id>`
<a id="get-offer-for-specialist"></a>
**Opis:** Zwraca listę usług (ofert) przypisanych do danego specjalisty.

**Przykład:**  
`GET http://localhost:8000/offer/for-specialist?specialist_id=1`

**Przykładowa odpowiedź (200):**
```json
[
  {
    "id": 1,
    "service_id": 2,
    "specialist_id": 1
  },
  ...
]
```

---

### 🔹 GET `/offer/for-salon?salon_id=<salon_id>`
<a id="get-offer-for-salon"></a>
**Opis:** Zwraca listę usług (ofert) przypisanych do wszystkich specjalistów w danym salonie.

**Przykład:**  
`GET http://localhost:8000/offer/for-salon?salon_id=1`

**Przykładowa odpowiedź (200):**
```json
[
  {
    "id": 1,
    "service_id": 2,
    "specialist_id": 1
  },
  ...
]
```

---

### 🔹 POST `/offer/add-to-specialist-offer?service_id=<service_id>&specialist_id=<specialist_id>`
<a id="post-offer-add-to-specialist-offer"></a>
**Opis:** Dodaje usługę do oferty specjalisty (tylko właściciel salonu).

**Przykład:**  
`POST http://localhost:8000/offer/add-to-specialist-offer?service_id=2&specialist_id=1`

**Przykładowa odpowiedź (201):**
```json
{
  "message": "Service added to specialist's offer successfully"
}
```
**Możliwe odpowiedzi błędów:**
- 400: Service already exists in specialist's offer lub brak wymaganych parametrów
- 404: Specialist not found, User not registered as owner, This specialist doesn't belong to your salon

---

### 🔹 GET `/offer/service-types`
<a id="get-offer-service-types"></a>
**Opis:** Zwraca listę wszystkich typów usług.

**Przykład:**  
`GET http://localhost:8000/offer/service-types`

**Przykładowa odpowiedź (200):**
```json
[
  "fryzjer",
  "kosmetyka",
  "masaż"
]
```

---

### 🔹 POST `/offer/create-service`
<a id="post-offer-create-service"></a>
**Opis:** Tworzy nową usługę w salonie (tylko właściciel salonu).

**Wymagane nagłówki:**
- `Content-Type: application/json`
- `Cookie` (dla sesji)

#### 🧾 Body (JSON)
```json
{
  "name": "Strzyżenie męskie",
  "description": "Strzyżenie włosów męskich",
  "cost": 80,
  "time": "30m",
  "service_type": "fryzjer",
  "salon_id": 1
}
```

**Przykładowa odpowiedź (201):**
```json
{
  "message": "Service created successfully"
}
```
**Możliwe odpowiedzi błędów:**
- 400: All fields are required
- 404: Service type not found, Salon not found, User not registered as owner
- 403: This salon doesn't belong to you
