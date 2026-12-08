---
title: Hodinky Garmin
description: Trasa do hodinek, mapa na zápěstí, spojení a odjezdy. A co musíš v telefonu povolit.
order: 10
---

![Trasio v hodinkách: spojení do práce, turistická mapa s trasou a odjezdy ze zastávky](../../../assets/screens/cut-watch-lineup.png)

Trasio funguje s hodinkami Garmin. Hodinky nemají vlastní připojení k
Trasiu: všechno jim posílá [aplikace pro Android](../android/) v telefonu.

## Co hodinky umí

- **Trasa s navigací.** Když začneš výlet, telefon pošle trasu do hodinek
  jako kurz a hodinky spustí navigaci. Body plánu jsou v kurzu jako body
  trasy.
- **Aplikace Trasio v hodinkách** má menu:
  - **Mapa** — turistická mapa z telefonu, jde posouvat a přibližovat,
  - **Výlety** — spustí nový výlet,
  - **Odjezdy** — odjezdy z nejbližší zastávky,
  - **Spojení** — spojení do tvých Mých míst (domů, do práce), se
    zpožděním na příjezdu.
- **Datové pole Trasio** s mapou. Přidáš si ho na obrazovku aktivity
  Garmin (třeba Turistika nebo Chůze), takže mapu vidíš přímo během
  aktivity.

Aktivitu spouštíš v hodinkách jako obvykle, vlastní aktivitou Garmin.
Záznam aktivity se ukládá do Garmin Connect.

## Co potřebuješ

- Hodinky Garmin s Connect IQ 4.0 nebo novějším.
- V telefonu aplikaci **Garmin Connect** a v ní spárované hodinky.
- [Aplikaci Trasio pro Android](../android/) a přihlášení.
- V hodinkách aplikaci **Trasio** a datové pole **Trasio** (zatím v beta
  programu, viz níže).
- Pro mapu v hodinkách staženou offline mapu v telefonu (**Mapa › Offline
  mapy**).

> **Beta program:** Aplikace pro Android a aplikace pro hodinky Garmin jsou zatím v beta programu. Do Google Play a Connect IQ Store je přidáme po skončení beta programu. Chceš se přidat? Napiš na [support@pandasoft.cz](mailto:support@pandasoft.cz).

## Nastavení

1. V telefonu otevři **Profil › Hodinky**.
2. Vyber své hodinky. Stav má být **Připojené · Trasio nainstalované**.
3. V části **Když je Trasio zavřené** povol **Polohu** i **Internet**
   (viz dál).
4. Volitelně nastav **Mapu v hodinkách**.

## Poloha a internet na pozadí

> **Důležité:** Hodinky se ptají telefonu, i když je Trasio v telefonu
> zavřené. Android ale aplikaci na pozadí polohu i internet omezuje. Bez
> těchto dvou povolení hodinky Trasio v telefonu spolehlivě nevyužijí.

V **Profil › Hodinky › Když je Trasio zavřené** jsou dva řádky:

| Řádek | Správný stav | Co dělá tlačítko **Povolit** |
|---|---|---|
| **Poloha** | **Povolená vždy** | Zeptá se na polohu. V systémovém okně zvol **Povolit vždy**. Když volba chybí, otevře nastavení aplikace: **Oprávnění › Poloha › Povolit vždy**. |
| **Internet** | **Bez omezení** | Otevře nastavení. Vypni pro Trasio **Spořič dat**, nebo povol **neomezená data**, a vypni **optimalizaci baterie**. |

Proč to Trasio potřebuje:

- **Poloha „vždy“:** Trasio přečte poslední známou polohu telefonu a na
  **Spojení** a **Odjezdy** odpoví hned. Bez ní (**Jen při používání**)
  hledají polohu hodinky samy vlastní GPS. To trvá déle a pod střechou se to
  nemusí povést. Kvůli tomuto povolení Trasio GPS v telefonu nezapíná.
- **Internet na pozadí:** **Spojení** a **Odjezdy** se hledají na serveru.
  Když Spořič dat nebo úspora baterie vezme Trasiu internet, hodinky
  napíšou, že telefon není online.

Pro posílání trasy a mapu v hodinkách tato povolení potřeba nejsou. Mapa
se kreslí z offline mapy v telefonu.

## Mapa v hodinkách

![Turistická mapa v hodinkách s trasou, body a ovládáním přiblížení](../../../assets/screens/cut-watch-map.png)

V **Profil › Hodinky › Mapa v hodinkách** nastavíš mapu zvlášť od mapy v
telefonu:

- **styl** — ze stažených map (Turistická, Topografická),
- **vrstvy** — turistické trasy, cyklotrasy, reliéf a vrstevnice,
- **Kvalita mapy v hodinkách** — číslo, výchozí je 45. Nižší kvalita přijde
  rychleji,
- **Datové pole: šířka mapy** — během aktivity mapu nejde přibližovat. Tolik
  mapy je vidět na šířku displeje.

## Na výletě

V telefonu klepni na **Začít výlet** a vyber **Telefon + hodinky**, nebo
**Jen hodinky** (viz [Aplikace pro Android](../android/#na-výletě)).
Trasa se pošle do hodinek. Na hodinkách potvrď Trasio, když se zeptají.
Pak se ukáže **Hodinky mají trasu a spouští navigaci.**

Trasu pošleš znovu tlačítkem **Poslat trasu znovu do hodinek** v detailu
výletu.

Výlet spustíš i z hodinek: **Výlety** v menu hodinek ukážou tvoje nové
výlety. Výlet spuštěný z hodinek GPS v telefonu nezapne.

## Když něco nefunguje

| Hláška | Co s tím |
|---|---|
| **Garmin Connect v telefonu chybí nebo neodpovídá.** | Nainstaluj Garmin Connect a spáruj v něm hodinky. |
| **Garmin Connect nezná žádné hodinky.** | Spáruj hodinky v aplikaci Garmin Connect a klepni na **Hledat znovu**. |
| **Připojené · aplikace Trasio chybí** | Nainstaluj do hodinek aplikaci Trasio. |
| **Hodinky neodpověděly.** | Otevři Trasio na hodinkách a zkus to znovu. |
| V hodinkách: **Telefon neodpovídá. Běží v něm Trasio?** | Zkontroluj, že jsou hodinky připojené k telefonu a Trasio v telefonu je přihlášené. |
| V hodinkách: **Telefon není online** | Povol **Internet** v **Když je Trasio zavřené**. |
| V hodinkách dlouho svítí **Hledám polohu hodinek** | Povol **Polohu** na **Povolená vždy**. |

Když problém trvá, otevři v **Profil › Hodinky** část **Diagnostika**.
Tlačítkem **Zkopírovat** zkopíruješ záznam komunikace s hodinkami a můžeš
ho poslat s popisem problému.
