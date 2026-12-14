---
layout: page
title: "LAMAE-Mem and LAMAE-MemGraph"
description: "A three-tier, then graph-based, memory for LLM agents that remember"
permalink: /projects/memory/
lang: en
alt: /fr/projets/memory/
importance: 2
toc:
  sidebar: left
---

## The problem

An LLM forgets everything between sessions: its "memory" is limited to the context window. Common solutions stack
messages or summaries, which creates **duplicates**, **contradictions** ("I love pizza", then "I am allergic to pizza")
and fragile personalisation. This is research question **RQ2** of my PhD: how can an agent keep a coherent,
non-redundant and personalised long-term memory?

## Approach

**LAMAE-Mem** organises memory in three tiers:

- **Short-term**: the latest messages of the current conversation.
- **Episodic**: each session is summarised and stored with its metadata, then retrieved by similarity.
- **Long-term**: facts about the user (preferences, constraints, situation), stored in a vector database (ChromaDB)
  with a confidence level, a timestamp and a reinforcement counter.

At the end of a session, an LLM extracts candidate facts. Each one is compared with stored facts by **vector search**,
then by a **semantic comparator** (identity, refinement, contradiction, complement). An explicit decision follows:
**add**, **update or reinforce**, **delete the old fact** or **leave unchanged**. The agents (intent, planning, response,
emotion) then query the episodic and long-term memories. Each fact also keeps the **emotional context** in which it was
expressed (RQ3).


<figure>
  <img src="/assets/img/research/lamae-mem.jpg" alt="LAMAE-Mem and LAMAE-MemGraph" loading="lazy">
  <figcaption>LAMAE-Mem: fact extraction, three-tier memory, update decision and retrieval (ISCS 2026).</figcaption>
</figure>

## Next: LAMAE-MemGraph

**LAMAE-MemGraph** structures facts as a **fact–entity graph**: entities (people, places, activities) link facts
together. Graph-based retrieval can answer questions that combine several memories and track how they change over time.
An extended paper is in preparation.

## Related publications

{% include publist.liquid keys="hal-05888997,hal-05887307,hal-05888993" %}

<a class="more-link" href="/projects/">← All projects</a>
