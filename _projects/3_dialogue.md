---
layout: page
title: "LAMAE-Intent and Propose-then-Judge"
description: "Understanding intents, filling slots and following topic shifts"
permalink: /projects/dialogue/
lang: en
alt: /fr/projets/dialogue/
importance: 3
toc:
  sidebar: left
---

## The problem

To help someone, an assistant must understand **what they want** (the intent), **under which constraints** (slots:
city, date, budget…) and **when they change topic**. LLMs do this through free generation, but they may invent values,
are expensive and are poorly calibrated. This is research question **RQ1** of my PhD: how can the need be refined and
reformulated autonomously?

## LAMAE-Intent

LAMAE-Intent detects intents and fills slots **independently of the domain**: the same agent works for tourism, health
or training. At each turn, a mechanism decides whether to **continue** the current intent or run a **fresh detection**.
A hybrid detector (rules and LLM) classifies dialogue **topic shifts** into five categories: none, gradual, abrupt,
return to an earlier topic, and meta.


<figure>
  <img src="/assets/img/research/propose-judge.jpg" alt="LAMAE-Intent and Propose-then-Judge" loading="lazy">
  <figcaption>Propose, then judge: propose, judge with a calibrated model, then act, ignore or ask.</figcaption>
</figure>

## Propose, then judge

Instead of asking a large LLM to generate a slot value, *Propose, then judge* separates two steps:

1. **Propose**: cheap extractors (lexicon, GLiNER, ontology, dialogue history) propose candidate values. A "not
   specified" option is always present, so the judge can abstain and can never invent a value.
2. **Judge**: a small calibrated model (under 0.5B parameters, non-autoregressive, a single forward pass) chooses among
   the options. A risk threshold then decides to **act**, **ignore** or **ask the user**.

By letting the system abstain and ask instead of inventing, this approach also contributes to **RQ4** (robustness and
controllability). The approach is compared with 27–180B LLM judges across 46 languages, using risk–coverage curves.

## Related publications

{% include publist.liquid keys="hal-05850913,hal-05887307" %}

<a class="more-link" href="/projects/">← All projects</a>
