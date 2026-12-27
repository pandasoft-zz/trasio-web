---
title: Location in the app
description: What the Android app uses the location for, what to allow and what works without it.
order: 11
---

The [Android app](../android/) uses the location only for what you turn on.
Each purpose has its own switch, and none is on from the start.

## What the location is for

| What for | What to allow | Where to turn it on |
|---|---|---|
| **Map** and search from my location | While using the app | The button **Moje poloha** (My location) |
| **Track record** | While using the app, **precise location** | **Nahrávat teď** (Record now) |
| **Watch** | **Allow all the time** | **Profil › Hodinky** (Profile › Watch) |
| **Guide on the way** and the record of a stage that starts by itself | **Allow all the time**, for the record **precise location** | **Profil › Asistent cesty › Poloha pro průvodce** (Profile › Trip assistant › Location for the guide) |

## Track record

Each stage of a trip has its own record. With **Poloha pro průvodce**
(Location for the guide) on, it starts by itself on the days of the trip
when you set out on a stage, and ends by itself at the end of the stage.
Without it, you start the record with **Nahrávat teď** (Record now).

The record runs also with the app closed and the screen off. A notification
shows all the time, and you can end the record in it. The record is saved
with the stage and copied to your account. A record you drop does not start
by itself again.

When you take a planned ride during the trip, the record pauses by itself.
The ride stays marked in it, but it does not count as walked kilometres. Turn
this off in **Profil › Asistent cesty › Pauza záznamu při jízdě** (Pause the
record on a ride).

## Watch

The watch asks the phone for the map, departures and journeys, also while
Trasio is closed. The phone answers by its last known location. It does not
turn on the GPS for that. More is in the chapter [Garmin watch](../watch/).

## Guide on the way

On the day of a trip the guide watches your rides. With the location it also
knows that:

- your ride left and you are still at the stop,
- you got on, missed your stop or got off somewhere else,
- a point with a note or a place you want to visit is ahead,
- you have been off the route for a longer time.

It reads the location only from the time to leave for the first ride to the
end of the journey. At the moment it needs it, it takes the last known
location, or asks for one approximate fix. When you tap **Vyrážím** (Setting
out), it reads the location about once a minute, mostly without the GPS, and
its notification shows all the time. The guide does not store it; only the
record of a stage is stored. When you miss a ride, it sends it to the server as the start of a search for another journey.

## What works without the location

- Planning, journey search, the offline map and trips in the phone.
- Reminders, the time to leave, getting off and transfers. The assistant
  goes by the timetable and delays, it only does not know where you are.
  You start the record of a stage by hand.
- The map and the route on the watch. For departures and journeys the watch
  finds the location by itself, which takes longer.

## How to turn the location off

- Only one purpose: turn off its switch in **Profil › Asistent cesty**
  (Profile › Trip assistant) or **Profil › Hodinky** (Profile › Watch).
- All of it: in the settings of the phone open **Apps › Trasio › Permissions
  › Location** and choose **Don't allow**, or **Allow only while using the
  app**.

What happens with the location in detail is in the [Privacy
policy](/en/legal/privacy/).
