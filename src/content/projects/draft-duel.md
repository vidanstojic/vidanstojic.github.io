---
title: Draft Duel
summary: "Developed a two-player auction game in Kotlin Multiplatform. Each player spends up to 20 points to draft five cards with hidden ratings."
layer: mobile
stack: [Kotlin Multiplatform, Compose Multiplatform, Coroutines, kotlinx.serialization, Python]
team: Solo
context: Personal project, in closed testing on Google Play
status: preparing-release
repo: https://github.com/vidanstojic/Draft-Duel
icon: ../../assets/projects/draft-duel-icon.png
gallery:
  - src: ../../assets/projects/draft-duel-home.png
    alt: Home screen with a green card table and four modes - find opponent, play vs bot, same device and play a friend
    caption: Home screen. Every mode is a quick 1v1 duel.
  - src: ../../assets/projects/draft-duel-themes.png
    alt: New match screen with theme tiles for movies and food, rule presets and a card pool by league
    caption: Four themes, each with its own table surface and card pack.
  - src: ../../assets/projects/draft-duel-rules.png
    alt: Custom rules with points per player, cards per match, equal split, hand-over cost and turn time
    caption: Custom rules. Bots are tuned for the Default and Classic presets.
  - src: ../../assets/projects/draft-duel-leagues.png
    alt: Card pool chosen by category, with England, France, Germany, Italy and Spain at 30 cards each
    caption: Football cards come from five leagues, 30 players each.
  - src: ../../assets/projects/draft-duel-states.svg
    alt: Match engine states - draw card, bidding, choosing, awarded, discarded and finished
    caption: The match engine, one card at a time. Every arrow is a pure state transition.
featured: true
order: 5
---

## Match design

Implemented bidding, budget checks and scoring in a single Kotlin function. Given a match state and an action, it computes the next state. The interface, bots and automated tests all use the same function.

Shared the screens across Android and iOS with Compose Multiplatform. I kept audio, vibration and storage specific to each platform and used Python to generate the card packs.

## Balancing the auction

Early matches rewarded buying as many cheap cards as possible. I limited each team to five slots, so a low bid still costs the player a chance to draft a stronger card later.

Designed six bots that estimate value from pack statistics and the budget left per slot. Across 1,000 simulations per pairing, the player who opened the bidding won about 48% of matches. The Android version entered closed testing on Google Play.

Two people can play on one device. The online modes currently use bots for testing.

[Architecture](/projects/draft-duel/architecture/) · [Bot strategies](/projects/draft-duel/bots/) · [Changelog](/projects/draft-duel/changelog/) · [Privacy](/projects/draft-duel/privacy/)
