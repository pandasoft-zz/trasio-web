---
title: Aplikace pro Android
description: Trasio v telefonu, i bez signálu. Záznam trasy, export a hodinky.
order: 9
---

![Aplikace pro Android: offline turistická mapa a trasa u Babího lomu](../../../assets/screens/cut-android-map.png)

Aplikace pro Android má stejné části jako web: **Spojení**, **Výlety**,
**Mapa**, **Místa** a **Profil**. Přihlásíš se stejným účtem jako na webu.
Na tabletu a v širokém okně je rozložení širší, se seznamem a detailem
vedle sebe.

> **Beta program:** Aplikace pro Android a aplikace pro hodinky Garmin jsou zatím v beta programu. Do Google Play a Connect IQ Store je přidáme po skončení beta programu. Chceš se přidat? Napiš na [support@pandasoft.cz](mailto:support@pandasoft.cz).

## Funguje i bez signálu

Aplikace čte data z telefonu. Když není signál, výlety, plány a místa
zůstanou dostupné. Změny se pošlou na server, až bude spojení. Aplikace tě
neodhlásí, když vyprší přihlášení offline.

## Offline mapa

Turistickou mapu si stáhneš do telefonu v **Mapa › Offline mapy**. Pak ji
máš i tam, kde není signál, včetně turistických tras, reliéfu a vrstevnic.
Z této mapy se kreslí i mapa v [hodinkách Garmin](../watch/).

## Spojení

Hledání spojení funguje jako na webu, včetně zpoždění odjezdů. Na otevřené
kartě spojení je navíc:

- **čas na přípravu** — hledání počítá s časem, než vyjdeš z domu (nastavíš
  ho v Profilu, viz [Profil a nastavení](../profile/)),
- **sdílení** spojení a přidání **do kalendáře**.

Odpočet drží vybrané spojení, dokud neodjede.

## Na výletě

**Začít výlet** a **Dokončit výlet** jsou jen v aplikaci. Na webu tato
tlačítka nejsou.

Po klepnutí na **Začít výlet** se aplikace zeptá **Čím zaznamenáš?**:

| Volba | Co se stane |
|---|---|
| **Jen telefon** | Záznam GPS běží v telefonu. |
| **Telefon + hodinky** | Trasa se pošle do hodinek, telefon zaznamenává jako záloha. |
| **Jen hodinky** | Trasa se pošle do hodinek a záznam běží v nich. Telefon s sebou mít nemusíš. |

Volby s hodinkami se ukážou, když máš hodinky vybrané v **Profil ›
Hodinky**. Poslední volbu si aplikace pamatuje.

Pro záznam v telefonu povol aplikaci **přesnou polohu**. Záznam běží jen v
telefonu, kde jsi výlet začal. Výlet spuštěný na webu, z hodinek nebo na
jiném telefonu GPS v tomto telefonu nezapne. K čemu dalšímu aplikace polohu
používá a jak ji vypneš, je v kapitole [Poloha v aplikaci](../location/).

### Přerušený záznam

Když se záznam přeruší (aplikace se zavřela, došla baterie), po krátké
přestávce do 10 minut pokračuje sám. Po delší přestávce se aplikace zeptá:
**Pokračovat**, **Dokončit výlet**, nebo **Zahodit záznam**. Zahodit smaže,
co tenhle telefon nahrál.

## Export trasy

V detailu výletu je **Exportovat GPX** a **Exportovat FIT**. Oba soubory
obsahují i body plánu. FIT je formát, kterému rozumí hodinky a navigace
Garmin.

## Přeplánovat termín

Výlet s dopravou přeplánuješ na jiný den i v telefonu. Postup je stejný
jako na webu, viz [Plány a výlety](../plans-and-trips/#přeplánovat-termín).

## Import ze Samsung Health

Starší záznamy tras naimportuješ ze Samsung Health. Import běží na pozadí,
aplikaci klidně zavři. Výsledek najdeš v Profilu pod zvonečkem.

## Hodinky Garmin

Aplikace posílá trasu do hodinek Garmin a odpovídá aplikaci Trasio v
hodinkách: mapa, spojení, odjezdy a start výletu. Aby to fungovalo i se
zavřeným Trasiem, potřebuje v telefonu **polohu „vždy“** a **internet na
pozadí**. Vše popisuje kapitola [Hodinky Garmin](../watch/).
