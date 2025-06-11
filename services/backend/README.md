### Uruchomienia

#### Uruchomnienie w trybie `development`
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

#### Uruchomienie w trybie production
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
  - [GET /salon/owner?owner_id=<id>](#get-owner-salons)
  - [POST /salon/create](#post-create-salon)
  - [GET /user/details](#get-user-details)
  - [GET /user/type](#get-type)

 - [Photos](#phothos)
   - [POST /salon/upload?salon_id=<id>](#post-photo-salon)
   - [GET /photo/salon/filename](#get-photo-salon)

- [Harnmonogram endpoints](#endpoints)
  - [GET /schedule/salon/:salon_id/service/:service_id/start-date/:start_date/end-date/:end_date](#get-schedule-salon)
  - [GET /schedule/get-timeslots/specialist/:specialist_id/start-date/:start_date/end-date/:end_date](#get-schedule-specialist)
  - [ POST /schedule/make-appointment/specialist/:specialist_id/user/:user_id/start-time/:start_time/end-time/:end_time](#post-schedule)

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


### 🔹 GET `/salon/owner?owner_id=id`
<a id="get-owner-salons"></a>
http://localhost:8000/salon/owner?owner_id=1

**Opis:** Zwraca listę wszystkich salonów przypisanych do właściciela o podanym ID.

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



# 📅 Harmonogram

#### 🔹 GET /schedule/salon/:salon_id/service/:service_id/start-date/:start_date/end-date/:end_date

<a id="get-schedule-salon"></a>

**Opis:** Zwraca dostępne sloty czasowe dla danego salonu i usługi w wybranym zakresie dat.

**Parametry:**
- `salon_id`: ID salonu
- `service_id`: ID usługi
- `start_date`, `end_date`: daty w formacie `YYYY-MM-DD`

**Przykładowa odpowiedź (200):**
```
[
  {
    "date": "2025-06-10",
    "slots": [
      {
        "specialist_id": 1,
        "start_hour": "10:00",
        "end_hour": "11:00"
      }
    ]
  }
]
```

---

#### 🔹 GET /schedule/get-timeslots/specialist/:specialist_id/start-date/:start_date/end-date/:end_date

<a id="get-schedule-specialist"></a>

**Opis:** Zwraca dostępne sloty czasowe dla danego specjalisty w określonym zakresie dat.

**Parametry:**
- `specialist_id`: ID specjalisty
- `start_date`, `end_date`: daty w formacie `YYYY-MM-DD`

**Przykładowa odpowiedź (200):**
```
[
  {
    "date": "2025-06-10",
    "slots": [
      {
        "start_hour": "10:00",
        "end_hour": "11:00"
      }
    ]
  }
]
```

---

#### 🔹 🆕 POST /schedule/make-appointment/specialist/:specialist_id/user/:user_id/start-time/:start_time/end-time/:end_time

<a id="post-schedule"></a>

**Opis:** Tworzy nowe spotkanie (wizytę) dla danego specjalisty i użytkownika w podanym przedziale czasu.

**Parametry:**
- `specialist_id`: ID specjalisty
- `user_id`: ID użytkownika
- `start_time`, `end_time`: w formacie ISO `YYYY-MM-DDTHH:MM:SS`

**Odpowiedzi:**
- `201 Created` – Spotkanie zostało utworzone
- `404 Not Found` – Brak klienta lub wolnego slotu

**Przykład odpowiedzi (201):**
"Appointment created successfully"
