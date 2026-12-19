---
title: Focus Flow
summary: "Built an Android app that tracks screen time, limits app use and blocks short videos on YouTube and Instagram."
layer: mobile
stack: [Kotlin, Jetpack Compose, Room, WorkManager, UsageStatsManager, AccessibilityService, JUnit]
team: Solo
context: Personal project, preparing for Google Play
status: preparing-release
repo: https://github.com/vidanstojic/Screen-Manager
icon: ../../assets/projects/focus-flow-icon.png
gallery:
  - src: ../../assets/projects/focus-flow-home.png
    alt: Home screen with two sections, Screen Manager and Smart Alarms
    caption: "Home: screen time and alarms in one app."
  - src: ../../assets/projects/focus-flow-overview.png
    alt: Screen Manager overview with screen time today, an hourly chart, the most used apps and active protections
    caption: "Overview: today's screen time by hour and the most used apps."
  - src: ../../assets/projects/focus-flow-stats.png
    alt: Screen time statistics with day, week and month tabs, an hourly bar chart and a list of apps
    caption: "Statistics by day, week and month. Tap a bar to see that hour."
  - src: ../../assets/projects/focus-flow-limits.png
    alt: Limits screen with daily limits, session limits and schedules such as night focus and work hours
    caption: "Daily limits, session limits and schedules."
  - src: ../../assets/projects/focus-flow-shorts.png
    alt: Shorts and Reels daily budget, morning lock after waking up and an emergency pause for all limits
    caption: "Shorts and Reels blocker, morning lock and emergency pause."
  - src: ../../assets/projects/focus-flow-alarm.png
    alt: New alarm screen with tone, volume, a gradually louder start, vibration and snooze settings
    caption: "Smart alarm that starts quietly and gets louder."
  - src: ../../assets/projects/focus-flow-mission.png
    alt: Alarm settings with a wake-up mission (math, typing or steps), wake-up detox and a check that you are really up
    caption: "Wake-up missions, app blocking after waking and an \"are you up\" check."
  - src: ../../assets/projects/focus-flow-dataflow.svg
    alt: Data flow from Android usage events through session reconstruction and hourly rollups to the rules engine and the block screen
    caption: From raw Android events to a blocking decision. Orange parts are plain Kotlin, tested without an emulator.
featured: true
order: 1
---

## Measuring screen time

Reconstructed app sessions from `UsageStatsManager` events and stored hourly totals in Room. A session from 10:50 to 11:10 contributes ten minutes to each hour. The same calculation handles sessions that cross a sync boundary or a daylight saving time change.

Separated the rules engine from Android so I could test schedules, daily limits and session caps with JUnit. The foreground service reads the same totals as the charts and displays a blocking screen when a rule applies.

## Detecting short videos

YouTube displays the word “Shorts” even when the viewer is watching a regular video. I replaced text matching with a check for the player’s view ID and required the player to cover at least 60% of the screen.

Moved accessibility scans off the main thread and limited them to one every 750 ms while a relevant rule is active. I also integrated a smart alarm that keeps selected apps locked during the morning routine.

[Architecture](/projects/focus-flow/architecture/) · [Changelog](/projects/focus-flow/changelog/) · [Privacy](/projects/focus-flow/privacy/)
