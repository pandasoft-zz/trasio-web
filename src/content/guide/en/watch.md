---
title: Garmin watch
description: The route on your watch, a map on your wrist, journeys and departures. And what to allow on the phone.
order: 10
---

![Trasio on the watch: a journey to work, the hiking map with the route and departures from a stop](../../../assets/screens/cut-watch-lineup.png)

Trasio works with Garmin watches. The watch does not talk to Trasio by
itself: the [Android app](../android/) on your phone sends it everything.
The pictures show the watch app in Czech.

## What the watch can do

- **Route with navigation.** When you start a trip, the phone sends the
  route to the watch as a course, and the watch starts navigation. The
  plan's points are course points.
- **The Trasio app on the watch** has a menu:
  - **Map** — the hiking map from the phone, you can move and zoom it,
  - **Trips** — starts a new trip,
  - **Departures** — departures from the nearest stop,
  - **Transit** — journeys to your My places (home, work), with the delay
    at arrival.
- **The Trasio data field** with a map. Add it to a screen of a Garmin
  activity (for example Hike or Walk), and you see the map during the
  activity.

You start the activity on the watch as usual, with Garmin's own activity.
The activity record goes to Garmin Connect.

## What you need

- A Garmin watch with Connect IQ 4.0 or newer.
- The **Garmin Connect** app on the phone, with the watch paired in it.
- The [Trasio Android app](../android/), signed in.
- The **Trasio** app and the **Trasio** data field on the watch (in a beta
  programme for now, see below).
- For the map on the watch, an offline map downloaded on the phone
  (**Map › Offline maps**).

> **Beta programme:** The Android app and the Garmin watch app are in a beta programme for now. We will add them to Google Play and the Connect IQ Store when the beta programme ends. Want to join? Write to [support@pandasoft.cz](mailto:support@pandasoft.cz).

## Setup

1. On the phone, open **Profile › Watch**.
2. Pick your watch. The state should be **Connected · Trasio installed**.
3. In **While Trasio is closed**, allow both **Location** and **Internet**
   (see below).
4. Optionally set up the **Map on the watch**.

## Location and internet in the background

> **Important:** The watch asks the phone also when Trasio on the phone is
> closed. Android limits location and internet for an app in the
> background. Without these two permissions the watch cannot rely on
> Trasio on the phone.

**Profile › Watch › While Trasio is closed** has two rows:

| Row | Right state | What **Allow** does |
|---|---|---|
| **Location** | **Allowed all the time** | Asks for the location. In the system dialog pick **Allow all the time**. When the choice is missing, it opens the app settings: **Permissions › Location › Allow all the time**. |
| **Internet** | **Not limited** | Opens the settings. Turn off **Data Saver** for Trasio, or allow **unrestricted data**, and turn off **battery optimisation**. |

Why Trasio needs it:

- **Location "all the time":** Trasio reads the last known location of the
  phone and answers **Transit** and **Departures** at once. Without it
  (**Only while in use**) the watch finds its own position with its GPS.
  That takes longer and may fail under a roof. Trasio does not turn on the
  phone's GPS for this.
- **Internet in the background:** **Transit** and **Departures** are
  searched on the server. When Data Saver or battery optimisation cuts
  Trasio off, the watch says that the phone is not online.

Sending the route and the map on the watch do not need these permissions.
The map is drawn from the offline map on the phone.

## Map on the watch

![The hiking map on the watch with the route, its points and the zoom control](../../../assets/screens/cut-watch-map.png)

In **Profile › Watch › Map on the watch** you set the map apart from the map
on the phone:

- **style** — from the downloaded maps (hiking, topographic),
- **layers** — hiking routes, cycle routes, relief and contour lines,
- **Map quality on the watch** — a number, 45 by default. Lower quality
  arrives sooner,
- **Data field: map width** — the map cannot be zoomed during an activity.
  This is how much map the screen shows across.

## On the trip

On the phone, tap **Start trip** and pick **Phone + watch** or **Only the
watch** (see [Android app](../android/#on-the-trip)). The route goes to the
watch. Confirm Trasio on the watch when it asks. Then the phone says the
watch has the route and starts navigation.

To send the route again, use **Send the route to the watch again** in the
trip detail.

You can start a trip from the watch too: **Trips** in the watch menu shows
your new trips. A trip started from the watch does not turn on the phone's
GPS.

## When something does not work

| Message | What to do |
|---|---|
| Garmin Connect is missing or does not answer | Install Garmin Connect and pair the watch in it. |
| Garmin Connect knows no watch | Pair the watch in the Garmin Connect app and search again. |
| **Connected · the Trasio app is missing** | Install the Trasio app on the watch. |
| The watch did not answer | Open Trasio on the watch and try again. |
| On the watch: **The phone does not answer. Is Trasio running on it?** | Check that the watch is connected to the phone and Trasio on the phone is signed in. |
| On the watch: **The phone is not online** | Allow **Internet** in **While Trasio is closed**. |
| On the watch: **Finding where the watch is** for a long time | Set **Location** to **Allowed all the time**. |

When the problem stays, open **Diagnostics** in **Profile › Watch**. Copy
the log of the talk with the watch and send it with a description of the
problem.
