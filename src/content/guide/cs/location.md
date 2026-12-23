---
title: Poloha v aplikaci
description: K čemu aplikace pro Android používá polohu, co je potřeba povolit a co funguje bez ní.
order: 11
---

[Aplikace pro Android](../android/) používá polohu jen k tomu, co si
zapneš. Každý účel má vlastní přepínač a nic z toho není zapnuté předem.

## K čemu poloha slouží

| K čemu | Co povolit | Kde se to zapíná |
|---|---|---|
| **Mapa** a hledání z mojí polohy | Při používání aplikace | Tlačítko **Moje poloha** |
| **Záznam výletu** | Při používání aplikace, **přesná poloha** | **Začít výlet** |
| **Hodinky** | **Povolit vždy** | **Profil › Hodinky** |
| **Průvodce cestou** | **Povolit vždy** | **Profil › Asistent cesty › Poloha pro průvodce** |

## Záznam výletu

Záznam běží od **Začít výlet** do **Dokončit výlet**, i se zhasnutým
displejem. Po celou dobu je vidět oznámení **Právě jdeš**. Záznam se uloží k
výletu a přenese se do tvého účtu.

Když v průběhu výletu jedeš naplánovaným spojem, záznam se sám pozastaví.
Jízda v něm zůstane vyznačená, ale nepočítá se do ušlých kilometrů. Vypneš to
v **Profil › Asistent cesty › Pauza záznamu při jízdě**.

## Hodinky

Hodinky se ptají telefonu na mapu, odjezdy a spojení, i když je Trasio
zavřené. Telefon jim odpoví podle poslední známé polohy. GPS kvůli tomu
nezapíná. Více je v kapitole [Hodinky Garmin](../watch/).

## Průvodce cestou

Průvodce hlídá v den výletu tvoje spoje. S polohou pozná i to, že:

- ti spoj ujel a pořád stojíš na zastávce,
- jsi nastoupil, přejel výstup nebo vystoupil jinde,
- je před tebou bod s poznámkou nebo místo, které chceš navštívit,
- jdeš delší dobu mimo trasu.

Polohu čte jen od chvíle, kdy máš vyrazit na první spoj, do konce cesty.
V okamžiku, kdy ji potřebuje, vezme poslední známou polohu, nebo si vyžádá
jedno přibližné určení. Když klepneš na **Vyrážím**, zjišťuje polohu asi
jednou za minutu, většinou bez GPS, a po celou dobu je vidět jeho oznámení.
Nikam ji neukládá. Když ti ujede spoj, pošle ji na server jako začátek hledání
jiného spojení.

## Co funguje bez polohy

- Plánování, hledání spojení, offline mapa a výlety v telefonu.
- Připomínky, čas odchodu, výstup a přestup. Asistent jede podle jízdního
  řádu a zpoždění, jen nepozná, kde jsi.
- V hodinkách mapa a trasa. Na odjezdy a spojení hledají hodinky polohu
  samy, trvá to déle.

## Jak polohu vypnout

- Jen jeden účel: vypni jeho přepínač v **Profil › Asistent cesty** nebo
  **Profil › Hodinky**.
- Úplně: v nastavení telefonu otevři **Aplikace › Trasio › Oprávnění ›
  Poloha** a vyber **Nepovolovat**, nebo **Povolit jen při používání
  aplikace**.

Co se s polohou děje podrobně, popisuje [Ochrana osobních
údajů](/cs/legal/privacy/).
