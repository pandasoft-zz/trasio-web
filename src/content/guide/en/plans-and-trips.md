---
title: Plans and trips
description: How to plan a trip, walk it and keep it in the archive.
order: 2
---

![Trip detail: transport there, route points with a note, transport back and the elevation profile](../../../assets/screens/guide-trip-detail.jpg)

## Plan and trip

A **plan** is a trip template. It has no date, so you can use it at any time
and more than once. A **trip** is a plan that you really walked — it has a date.

Every trip has a state:

| State | Meaning |
|---|---|
| **Nový** (New) | Planned, not walked yet. |
| **Aktivní** (Active) | You are walking it now. Only one trip can be active. |
| **Absolvovaný** (Walked) | You walked it. It has a date. |
| **Archiv** (Archive) | Filed away. Only you see it. |

Only you see the state of a trip. A shared or public trip does not show it.

## New plan

1. On the **Mapa** (Map) screen click **Nový výlet** (New trip).
2. Type a name at the top. The magic wand button next to the name fills it
   in from the start and the end of the route.
3. Click the route points on the map. The route between points follows
   paths. You can drag points, change their order and insert new points
   between them.
4. Click **Uložit změny** (Save changes).

A plan is a list of parts in the order you go: **Doprava tam** (Transport
there), **Trasa** (Route) and **Doprava zpět** (Transport back). Transport is
optional. You can start with the route only and find the journey later.

For the route you pick the activity: **Pěší** (Walking), **Kolo** (Bike),
**Kolo — terén** (Mountain bike) or **Běh** (Running). Trasio uses it for
the routing and the time.

With **+ přidat úsek** (+ add part) you add another part of the trip:

- **+ Doprava / přesun** (Transport / transfer) — for example a train to
  the next town,
- **+ Pěší trasa** (Walking route) — another stage,
- **+ Další den** (Next day) — starts a new day of the trip.

## Points, notes and places nearby

![An open point: note and places nearby](../../../assets/screens/guide-plan-editor.jpg)

While you edit a plan, click a point to open it. Then you can:

- **Přidat poznámku** (Add a note) — entry fee, opening hours, where to eat,
  where to sleep. A note can have bold and italic text, lists and links
  (Markdown). A filled note shows right in the list of points.
- open **Místa z okolí** (Places nearby) within 250 m, 500 m, 1 km or 2 km
  and add a place to the route with **Přidat** (Add),
- move the point up or down, or remove it with **Odebrat bod** (Remove
  point).

You can also add a place to the route right from the map: click it and
choose **Přidat do trasy jako bod** (Add to route as a point).

## Multi-day trip

A trip can have more days. Every day has its stages and every stage has its
points. Between stages there can be transport. You see length, time and
climb for the whole trip and for every day.

## Transport in a plan

You plan each transport in one of three ways:

- **Den v týdnu** (Day of week) — an example journey for the day you pick.
  The default is your preferred day from the profile (Sunday at first).
- **Konkrétní datum** (Exact date) — Trasio checks the real timetable.
- **Neřeším** (No transport) — you go by car or by bike.

Fill in **Odkud jedeš?** (From), maybe **Kam jedeš?** (To), and the
**Odjezd** (Departure) time. Then click **Hledat spoje →** (Find journeys)
and pick one journey from the list. For the transport back Trasio offers
**Spočítat z trasy** (Count from the route) — a departure time based on the
route length.

## Reschedule

Do you want to go on another day, or does a connection in the plan no
longer run? Click **Termín** (Date) in the plan. **Přeplánovat termín**
(Reschedule) opens:

1. Pick the new day: **Dnes** (Today), **Zítra** (Tomorrow), **Sobota**
   (Saturday), **Neděle** (Sunday), **O týden později** (A week later), or
   **Nový termín** (New date) and a departure time. **Ponechat termín**
   (Keep the date) searches only the connections that stopped running.
2. In **Odkud a kam** (Start and end) you can change where the journey
   starts and ends, for example **Domov** (Home) instead of the place from
   the plan, or **Zpět tamtéž** (Back to the same place).
3. Click **Najít spoje** (Find connections). Trasio searches every
   connection again for the new day and marks what happened: **stejný spoj**
   (same connection), **nový spoj** (new connection), **nejede** (does not
   run) or **zkontroluj** (check it: another line, another time, more
   transfers).
4. Go through the connections marked **zkontroluj** and confirm them, or
   pick another one.
5. Click **Uložit** (Save).

Until you save, it is only a preview. The plan keeps its old connections.
Another date also moves the next days of a multi-day trip.

## Itinerary

![Itinerary: transport there, route points, the map of the day and the elevation profile](../../../assets/screens/guide-itinerary.jpg)

The **Itinerář** (Itinerary) is the course of the trip by day: transport,
route points, notes, the map of the day and the elevation profile. Open it
with **Itinerář** in the plan or in the trip preview in the list of trips.
Here you add a note to a point (**Přidat poznámku**, Add a note) without
opening the plan editor.

![Print the itinerary: the template and the content of the pages](../../../assets/screens/guide-itinerary-print.jpg)

**Tisk** (Print) makes a PDF to print. Pick a template:

- **Mapa a průběh · A4** (Map and course · A4) — each day a big map, then
  the course,
- **Kapesní · A5** (Pocket · A5) — an A4 folded for a pocket, only the key
  facts.

Then pick what goes on every page: **Mapa dne** (Map of the day),
**Výškový profil** (Elevation profile), **Poznámky bodů** (Point notes) and
**Řádky na ruční poznámky** (Lines for hand notes). **Vytvořit PDF**
(Create PDF) opens the pages to print, and the browser offers "Save as
PDF" (see the [A4 sample](/samples/itinerar-a4.pdf) and the [pocket A5
sample](/samples/itinerar-a5.pdf)). Always check the connections in another source before you go,
timetables change.

## Trip detail

The trip detail shows the days, the transport, the route points and the
elevation profile. **Místa na trase** (Places on the route) lists the places
along the route and how far from it they are.

The buttons at the top:

- **GPX** — export the route to a navigation app or a watch,
- **…** — **Nahrát záznam GPS** (Upload GPS track) and **Do kalendáře** (To
  calendar),
- **Upravit** (Edit) — opens the plan for editing.

Only a plan with transport on an exact date can go to the calendar.

Trasio adds some tags by itself, for example **Jednodenní** (One-day).

### Trip photos

In **Fotky** (Photos) you add your own photos to the trip (**Přidat
fotku**, Add photo) with a caption. Whoever may see the trip sees them.
Photos are published under the CC BY-SA 4.0 licence with the name you pick
in the profile (**Autor mých fotek**, Author of my photos). How many photos
a trip can have depends on the account level.

## List of trips

![List of trips with the filter and a preview](../../../assets/screens/guide-trips-list.jpg)

In **Výlety** (Trips) your trips are split into **Nové** (New),
**Absolvované** (Walked) and **Archiv** (Archive). The **Moje** (Mine) /
**Veřejné** (Public) switch shows your trips, or the public trips of others.

On the left you filter by date, tags, length, activity and area (region,
district). A trip in the list shows a preview. A double click, or
**Otevřít v Mapě** (Open in Map), opens it on the map.

**Ze souboru** (From file) creates a trip from a GPX or KML file.

## On the trip

You start and finish a trip in the [Android app](../android/), which
records the route and can send it to a [Garmin watch](../watch/). On the web you change the state by hand in the trip
detail, on the **Info a sdílení** (Info and sharing) tab.

## Track record

Upload a track from your watch or phone as **GPX** or **KML** with
**… → Nahrát záznam GPS** (Upload GPS track). The trip detail then shows
**Plán** (Plan), **Záznam** (Record) or **Obojí** (Both) and the elevation
profile.

Tracks that you rejected, or whose trip you deleted, are in **Profil**
(Profile) under **Odmítnuté importy** (Rejected imports). You can restore
them there.
