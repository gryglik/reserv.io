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
  - [POST /auth/register/owner](#post-register-owner)
  - [POST /auth/register/specialist]
  - [POST /auth/register/client] ? with default address
  - [POST /auth/login](#post-login)

- [Endpoints](#endpoints)
  - [GET /info/types](#get-types)
  - [GET /info/salon/id](#get-salon)
  - [GET /info/owner/id/salons](#get-owner-salons)
  - [POST /create/salon](#post-create-salon)

---

## Autoryzacja

### 🔐 POST `/auth/login`
<a id="post-login"></a>

**Opis:** Loguje użytkownika na podstawie e-maila i hasła.

#### 🧾 Body (JSON)

```json
{
  "email": "user@example.com",
  "password": "securePassword"
}
```

### 🔐 POST `/auth/register/owner`
<a id="post-register-owner"></a>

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

### 🔹 GET `/info/salon/:id`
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


### 🔹 GET `/info/owner/:id/salons`
<a id="get-owner-salons"></a>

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

### 🏗 POST `/create/salon`
<a id="post-create-salon"></a>

**Opis:** Tworzy nowy salon dla zalogowanego właściciela.

**Wymagane nagłówki:**
- `Content-Type: application/json`
- `Cookie` (dla sesji)

#### 🧾 Body (JSON)

```json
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