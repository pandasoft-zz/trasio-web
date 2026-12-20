---
title: Android app
description: Trasio on your phone, also without signal. Track recording, export and watches.
order: 9
---

![Android app: the offline hiking map and a route near Babí lom](../../../assets/screens/cut-android-map.png)

The Android app has the same parts as the web: **Journeys**, **Trips**,
**Map**, **Places** and **Profile**. You sign in with the same account as on
the web. On a tablet and in a wide window the layout is wider, with the list
and the detail side by side.

> **Beta programme:** The Android app and the Garmin watch app are in a beta programme for now. We will add them to Google Play and the Connect IQ Store when the beta programme ends. Want to join? Write to [support@pandasoft.cz](mailto:support@pandasoft.cz).

## Works without signal

The app reads data from the phone. Without signal, your trips, plans and
places stay available. Changes go to the server when there is a connection.
The app does not sign you out when the sign-in expires offline.

## Offline map

Download the hiking map to your phone in **Map › Offline maps**. Then you
have it where there is no signal, with hiking routes, relief and contour
lines. The map on a [Garmin watch](../watch/) is drawn from this map too.

## Journeys

The journey search works as on the web, with departure delays. An open
journey card also has:

- **prep time** — the search counts with the time before you leave home
  (set it in the profile, see [Profile and settings](../profile/)),
- **share** the journey and add it **to the calendar**.

The countdown keeps the chosen journey until it leaves.

## On the trip

**Start trip** and **Finish trip** are only in the app. The web does not
have these buttons.

After **Start trip** the app asks how you record:

| Choice | What happens |
|---|---|
| **Only the phone** | The GPS record runs on the phone. |
| **Phone + watch** | The route is sent to the watch. The phone records as a backup. |
| **Only the watch** | The route is sent to the watch and the watch records. You do not need to carry the phone. |

The watch choices show when you have picked a watch in **Profile › Watch**.
The app remembers your last choice.

To record on the phone, give the app the **precise location**. Only the
phone where you started the trip records. A trip started on the web, from
the watch or on another phone does not turn on the GPS of this phone. What
else the app uses the location for, and how to turn it off, is in the chapter
[Location in the app](../location/).

### A cut recording

When the recording stops (the app was closed, the battery died), it goes on
by itself after a short break of up to 10 minutes. After a longer break the
app asks: go on, finish the trip, or drop the record. Drop deletes what this
phone recorded.

## Route export

The trip detail has **Export GPX** and **Export FIT**. Both files contain
the plan's points too. FIT is the format that Garmin watches and navigation
devices read.

## Reschedule

You can move a trip with transport to another day on the phone too. It
works as on the web, see [Plans and trips](../plans-and-trips/#reschedule).

## Import from Samsung Health

Import older tracks from Samsung Health. The import runs in the background,
so you can close the app. The result is in the Profile under the bell.

## Garmin watch

The app sends the route to a Garmin watch and answers the Trasio app on the
watch: map, journeys, departures and trip start. To make this work while
Trasio is closed, the phone needs **location "all the time"** and
**internet in the background**. All of it is in the chapter [Garmin
watch](../watch/).
