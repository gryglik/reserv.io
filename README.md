# Reserv.io -  Projekt \[BD2\]

## Opis
***Reserv.io*** to system do umawiania wizyt u fryzjera, kosmetyczki i innych usług z branży ***beauty & personal care***. Serwis dostępny jest dla z trzech różnych poziomów: klienta, pracownika lub właściciela salonu. Każdy oferuje inne funkcjonalności dostosowane w zależności od potrzeb użytkowników: 
- Klientom pozwala na rezerwację wizyt online z wyborem specjalisty, usługi i dogodnego terminu. Po odbytych wizytach mają również możliwośc wystawiania opini odwiedzanym salonom. 
- Pracownikom umożliwia dostęp do indywidualnego grafiku pracy, podgląd nadchodzących wizyt oraz zarządzanie ich statusem (np. potwierdzenie, odwołanie, oznaczenie jako zrealizowana).
- Właścicielom oferuje kontrolę nad salonami w jego posiadaniu w jednym miejscu, a w tym: zarządzanie personelem salonów, harmonogramem pracowników i ich usługami. Udostępnia również wgląd w statyski związane z przychodem placówek. 

## Technologie
- Baza - danych Postgres
    - [DOKUMENTACJA](services/backend/README.md)  
- Backend - Flask &  SQLAlchemy
    - [DOKUMENTACJA](services/database/README.md)
- Frontend - React.js

## Zrealizowane funkcjonalności
- ✅ Rezerwacje
    - Umawianie się 
    - Terminarz 
    - Zarządznie rezerwacją z poziomu pracownika
        - Akceptacja
        - Odrzucenie
    - Zarządzanie rezerwacją z poziomu klienta
        - Odwołanie
        - Przełożenie
- ✅ Wyszukiwarka
    - Po imieniu 
    - Po salonie
    - W okolicy
- ✅ Profile
    - Fryzjera
    - Salonu 
        - opisy salonu
        - opisy usług
- ✅ Zakład może tworzyć swoją ofertę
    - dodawać usługi
    - zmieniać ceny
    - ustalać terminarz
    - godziny otwarcia 
- ✅ Analityka
    - Zarobki salonu
    - Wyniki pracowników
- ❌ Ocena salonów
    - Możliwość dodawania zdjęć
    - Gwiazdki
    - Opinie pisane przez użytkowników
- ❌ Wysyłanie maili


## Instalacja
### Utworzenie i uruchomienie kontenera
```
docker compose up -d [--build]
```
* opcja `--build` przebudowuje wszystkie obrazy (potrzebne podczas przeładowywania plików inicjalizacyjnych[`*.sql`](services/database/create-schema.sql))

### Utworzenie i uruchomienie tylko jednej usługi
```
docker compose up -d [--build] <<usługa>>
```

* `<<usługa>>` - `database`, `backend`, `frontend`

### Zakmnięcie kontenera
```
docker compose down [-v]
```
* opcja `-v` usuwa wszystkie nośniki powiązane z kontenerem (potrzebne podczas przeładowywania plików inicjalizacyjnych[`*.sql`](services/database/create-schema.sql))

## Testowanie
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
Przetestuj: [`http://localhost:8000/members`](http://localhost:8000/hello)

### Frontend - React
```
server: localhost:8001
```
Przetestuj: [`http://localhost:8001`](http://localhost:8001)


## Dokumentacja


## Autorzy
- Marcin Polewski
- Zuzanna Waszczuk
- Mateusz Woźniak
- Michał Gryglicki
- Kamil Szczawiński