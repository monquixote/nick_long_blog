---
title: 'The Race on Arrakis'
layout: post
date: 2026-12-13T00:05:00+00:00
category: Music
tags:
  - Weekly Beats
  - Three.js
  - Drum and Bass
  - Synths
description: 'Combining an all-synthesised 175 BPM Dune 3 drum and bass track with a Dune-themed Wipeout visualiser in Three.js'
---

![](./hero.jpg)

Having sworn only last week that I wasn't planning to update this blog very often, here I am six days later with another post. In my defence, I did say the odd project link might pop up.

There were two new Dune 3s this month the film, and an update to one of my favourite synths, Dune 3 by Synapse Audio. With only two more weeks left to go on [Weekly Beats](https://weeklybeats.com/nicklong), I wanted to celebrate both in one go.

## The Track: All-Synthesised 175 BPM DnB

As well as Weekly Beats, there's also a competition running on Elektronauts to create a drum and bass track using only synthesised sounds no acoustic drum samples or breaks. I decided to combine the two and build a 175 BPM DnB track powered mostly by **Dune 3**, alongside **Kick 3**, a **Roland 808**, **Bitwig**'s built-in drum synths, **Sublab**, and **Repro-1** for that nasty 16th-note arp.

Structurally the tune is pretty simple: it's the exact same chords all the way through, with the rate the chords cycle changing across different sections. Something about that driving harmonic loop immediately reminded me of an old PlayStation One racer like *Wipeout* (and *F-Zero*), so for the video I thought I'd mash the two themes together and build a Dune-themed *Wipeout* level in **Three.js** with Antigravity.

## Building a Dune-Themed Wipeout Level in Three.js

![](./dawn.jpg)

Because the track opens with a synth build before the beat drops and drops back into a breakdown later on the visualiser couldn't just run flat out for three and a half minutes. It starts calm in a hazy Arrakis dawn with the anti-grav speeder hovering on a dune ridge while an ornithopter patrols overhead, coils behind the holographic start gate on the pre-drop stabs, and blasts into full throttle once the drums hit. Later, the breakdown lifts the craft into a high-altitude twilight glide beneath the twin suns before diving back down into the final overdrive sprint toward the Solar Citadel.

Like [Stampy Robot](https://github.com/monquixote/stampy-robot), everything is 100% deterministic against the 154-bar, 175 BPM timeline so scrubbing live in the browser matches the offline 1080p60 BT.709 MP4 export frame for frame:

## Watch the Video

<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 1.5rem 0; border-radius: 8px;">
  <iframe
    src="https://www.youtube.com/embed/t_i_zy-oRQA"
    title="Monquixote — The Race on Arrakis"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  ></iframe>
</div>

## Links

- [Watch on YouTube](https://www.youtube.com/watch?v=t_i_zy-oRQA)
- [Try the live interactive visualiser](https://monquixote.github.io/the-race-on-arrakis/)
- [Source code on GitHub](https://github.com/monquixote/the-race-on-arrakis)
- [Weekly Beats YouTube playlist](https://www.youtube.com/watch?v=Oak2J0pydgs&list=PLEd6JJgtNGkKgbZHe0lRkfdU2_uYthKzS)
