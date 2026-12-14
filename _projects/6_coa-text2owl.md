---
layout: page
title: "CoA-Text2OWL"
description: "OWL ontology learning with a chain of LLM agents"
permalink: /projects/coa-text2owl/
lang: en
alt: /fr/projets/coa-text2owl/
importance: 6
toc:
  sidebar: left
---

## The problem

Building an ontology from long documents exceeds the context window of LLMs, and a single pass yields incomplete or
inconsistent ontologies.

## Approach

**CoA-Text2OWL** applies the *Chain-of-Agents* principle to ontology learning:

1. The document is split into chunks of about 120 words.
2. A **chain of worker agents** processes the chunks one by one. Each agent enriches a *communication unit* passed to
   the next one (classes, properties, relations).
3. A **manager agent** consolidates everything and outputs the final ontology in OWL (Turtle).

This was my first multi-agent work and the basis for LAMAE's orchestration (RQ1). It was presented at FRCCS 2025
(Bordeaux), RJCIA 2025 (PFIA, Dijon) and, in French, EGC 2026 (Anglet), and published at KES 2025 (Osaka).

<figure>
  <img src="/assets/img/research/agents-coa.png" alt="CoA-Text2OWL" loading="lazy">
  <figcaption>CoA-Text2OWL: text chunking, a chain of worker agents, a manager agent and ontology serialisation.</figcaption>
</figure>


## Related publications

{% include publist.liquid keys="hal-05304062,hal-05889000,hal-05901602,hal-05900672" %}

<a class="more-link" href="/projects/">← All projects</a>
