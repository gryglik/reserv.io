## Terminarz:
1. etap 1 - 14.04.2025
    - Zdefiniowanie modelu pojęciowego (ER)
    - Wstepny projekt aplikacji
2. etap 2 - 28.04.2025
    - Zdefiniowanie (relacyjnego) modelu danych
    - projekt aplikacji
3. etap 3 - 19.05.2025
    - prototyp aplikacji
4. etap 4 - 9.06.2025
    - Stworzenie modelu fizycznego
    - Implementacja BD
    - Implementacja aplikacji
    - Zapewnienie danych testowych
    - Opracowanie dokumentacji analityczno-projektowej
    - Opracowanie dokumentacji aplikacji użytkowej

## Funkcjonalności:
- Skalowanie UI na telefon
- Ocena salonów
    - Możliwość dodawania zdjęć
    - Gwiazdki
    - Opinie pisane przez użytkowników
    - Oceny konkretnie wykonanej usługi
- Rezerwacje
    - Umawianie się
        - Stylista musi zaakceptować
    - Terminarz
    - Zarządzanie rezerwacją (odwołanie, przełożenie)
- Wyszukiwarka
    - Po imieniu
    - Po salonie
    - W okolicy

- Profile
    - Salonu
    - Fryzjera
- Opisy usług
- Promocje, karty lojalnościowe
- Zakład może tworzyć swoją ofertę (dodawać usługi, zmieniać ceny, ustalać terminarz, godziny otwarcia)
- Jakiś AI
     - Wyszukiwanie
     - Zgadywanie preferencji użytkownika

- Wysyłanie maili
- Analityka
    - Zarobki salonu
    - Wyniki pracowników

## Technologie
- Postgres
- React
- Spring Boot (backend) / NodeJS /

## Docker compose
### Utworzenie i uruchomienie kontenera
```
docker compose up -d [--build]
```
* opcja `--build` przebudowuje wszystkie obrazy (potrzebne podczas przeładowywania plików inicjalizacyjnych[`*.sql`](services/database/create-schema.sql))

### Utworzenie i uruchomienie tylko jednej usługi np. database
```
docker compose run --rm --build -d -p 5432:5432 database
```

Wyączenie
```
docker stop [id]
```
* `id` można uzyskać używając komendy `docker ps`

### Zakmnięcie kontenera
```
docker compose down [-v]
```
* opcja `-v` usuwa wszystkie nośniki powiązane z kontenerem (potrzebne podczas przeładowywania plików inicjalizacyjnych[`*.sql`](services/database/create-schema.sql))

### Baza danych Postgres
```
server: localhost:5432
username: admin
password: admin
```
Przetestuj łącząc się przez dodatek `cweijan.vscode-postgresql-client2`

### Backend - Flask API
```
server: localhost:8000
```
Przetestuj: [`http://localhost:8000/members`](http://localhost:8000/members)

### Frontend - React
```
server: localhost:8001
```
Przetestuj: [`http://localhost:8001`](http://localhost:8001)