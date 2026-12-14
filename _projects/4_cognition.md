---
layout: page
title: "Cognition in human–AI interaction"
description: "Cognitive load, meta-cognition and Cognitive Network Science"
permalink: /projects/cognition/
lang: en
alt: /fr/projets/cognition/
importance: 4
toc:
  sidebar: left
---

## The problem

An agent that stays aligned over time must account for what the human experiences during the exchange: mental effort,
understanding, strategy. This work addresses research questions **RQ3** (modelling the user's cognitive state) and **RQ4** (linking
alignment and cognition) of my PhD.

## Temporal cognitive networks

We model a human–AI conversation as a **temporal multiplex network**. At each turn, we estimate the user's **cognitive
load** and **meta-cognition**, together with network measures (node type, centrality). A **hidden Markov model** then
infers a sequence of states (strategic, expert, adaptive) that describes the user's profile. This work was published at
Complex Networks 2025 and extended in *Social Network Analysis and Mining* (Springer, 2026).


<figure>
  <img src="/assets/img/research/charge-cognitive.png" alt="Cognition in human–AI interaction" loading="lazy">
  <figcaption>Cognitive load and meta-cognition over a conversation, with the inferred state sequence (SNAM 2026, CC BY 4.0).</figcaption>
</figure>

## Cognitive Network Science for human–AI systems

A **PRISMA systematic review** (KES 2026, Dublin) maps how graph theory is used to study human cognition in human–AI
systems. It identifies five themes: theoretical foundations, LLM auditing, collective intelligence, social and emotional
AI, and education and creativity.

## Related publications

{% include publist.liquid keys="hal-05698276,hal-05592104,hal-05888999" %}

<a class="more-link" href="/projects/">← All projects</a>
