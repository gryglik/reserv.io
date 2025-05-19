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