---
layout: page
title: research
search_title: Research
permalink: /research/
description: Multi-agent conversational assistants, memory, emotion and human–AI alignment
lang: en
alt: /fr/recherche/
nav: true
nav_order: 1
toc:
  sidebar: left
---

My work sits at the intersection of **large language models (LLMs)**, **multi-agent systems** and **knowledge
representation**. My PhD, *Development of autonomous and empathetic multimodal agents*, is supervised by
[Christophe Cruz](https://christophe-cruz.fr/) (70%) and co-supervised by Hocine Cherifi (30%). It started in April 2025
within the [LAMAE](/projects/lamae/) joint laboratory (ICB × DAVI The Humanizers, ANR-24-LCV1-0008-01). Before the PhD, I
worked for three years with the same team on knowledge graphs and LLMs.

<div class="problem reveal">
<b>Problem.</b> Today's AI assistants are powerful, but they often lack a stable memory, are poorly personalised and
rarely adapt to the user's emotions.<br>
<b>Goal.</b> Design a multi-agent architecture that simulates digital humans that are <i>autonomous</i>,
<i>empathetic</i> and <i>aligned</i> with human values.
</div>

## Research questions {#questions}

<div class="rq-grid">
  <div class="rq reveal" id="rq1">
    <span class="rq-id">RQ1</span>
    <h4>Orchestrating and understanding the need</h4>
    <p>How can a multi-agent architecture coordinate specialised agents to autonomously understand, refine and reformulate a user's needs?</p>
    <div class="rq-pubs"><b>Work:</b> CoA-Text2OWL (FRCCS 2025, KES 2025, RJCIA 2025, EGC 2026) · Propose-then-Judge (2026) · PARIS (2026) · WACAI 2026</div>
  </div>
  <div class="rq reveal" id="rq2">
    <span class="rq-id">RQ2</span>
    <h4>Remembering over time</h4>
    <p>How can an agent maintain a coherent, non-redundant and personalised long-term memory across sessions?</p>
    <div class="rq-pubs"><b>Work:</b> LAMAE-Mem (ISCS 2026) · WACAI 2026 · LAMAE-MemGraph (ongoing)</div>
  </div>
  <div class="rq reveal" id="rq3">
    <span class="rq-id">RQ3</span>
    <h4>Adapting to the user's state</h4>
    <p>How can the user's emotional and cognitive state be modelled and integrated into a multi-agent system to produce adapted, affectively aligned responses?</p>
    <div class="rq-pubs"><b>Work:</b> LAMAE-Mem (emotion-aware memory, ISCS 2026) · WACAI 2026 · cognitive load and meta-cognition (CNA 2025, SNAM 2026) · LAMAE-Affect (ongoing)</div>
  </div>
  <div class="rq reveal" id="rq4">
    <span class="rq-id">RQ4</span>
    <h4>Staying aligned and controllable</h4>
    <p>Which architectures ensure lasting alignment with human values over long horizons, following the RICE principles (robustness, interpretability, controllability, ethics)?</p>
    <div class="rq-pubs"><b>Work:</b> Meta-cognition (CNA 2025, SNAM 2026) · Cognitive Network Science (KES 2026) · calibrated decisions and abstention (Propose-then-Judge, 2026)</div>
  </div>
</div>

The systematic review *Toward Human-Aligned, Modular, and Emotion-Aware Multi-Agent Systems* covers all four questions.
Following PRISMA, about 187 systems were screened and 34 were retained, then analysed along four dimensions
(orchestration, memory, emotion, alignment). No existing system combines all four, which is exactly what LAMAE aims to do.

### Publications and research questions

<div class="table-wrap">
<table class="matrix">
<thead><tr><th>Publication</th><th>Venue, date</th><th>RQ1</th><th>RQ2</th><th>RQ3</th><th>RQ4</th></tr></thead>
<tbody>
<tr><td>CoA-Text2OWL (multi-agent architecture)</td><td>FRCCS 2025 Bordeaux · KES 2025 Osaka</td><td class="c">●</td><td></td><td></td><td></td></tr>
<tr><td>CoA-Text2OWL, short version</td><td>PFIA / RJCIA 2025, Dijon</td><td class="c">●</td><td></td><td></td><td></td></tr>
<tr><td>Meta-cognition in human–AI conversations</td><td>CNA 2025, Binghamton (USA)</td><td></td><td></td><td class="c">●</td><td class="c">●</td></tr>
<tr><td>CoA-Text2OWL, French version</td><td>EGC 2026, Anglet</td><td class="c">●</td><td></td><td></td><td></td></tr>
<tr><td>LAMAE-Mem: three-tier memory</td><td>ISCS 2026, La Rochelle</td><td></td><td class="c">●</td><td class="c">●</td><td></td></tr>
<tr><td>Temporal cognitive networks (journal)</td><td>SNAM 2026 (Springer)</td><td></td><td></td><td class="c">●</td><td class="c">●</td></tr>
<tr><td>Cognitive Network Science for Human-AI Systems</td><td>KES 2026, Dublin</td><td></td><td></td><td></td><td class="c">●</td></tr>
<tr><td>Multimodal, autonomous and empathetic conversational agent</td><td>WACAI 2026, Paris</td><td class="c">●</td><td class="c">●</td><td class="c">●</td><td></td></tr>
<tr><td>Propose, then judge (multilingual slot filling)</td><td>Preprint 2026</td><td class="c">●</td><td></td><td></td><td class="c">●</td></tr>
<tr><td>PARIS (multi-agent systematic reviews)</td><td>Preprint 2026</td><td class="c">●</td><td></td><td></td><td></td></tr>
<tr><td>PRISMA systematic review (34 systems)</td><td>Preprint 2026</td><td class="c">●</td><td class="c">●</td><td class="c">●</td><td class="c">●</td></tr>
</tbody>
</table>
</div>

## Topic 1 — Conversational multi-agent systems {#topic-agents}

<div class="axis-tags"><span>RQ1</span><span>RQ3</span><span>Orchestration</span><span>LLM</span></div>

A single, monolithic assistant struggles with long and complex dialogues. LAMAE splits each turn into a chain of
specialised reasoning steps: an **intent agent** (goal, slots, constraints), a **topic-shift agent**, an **emotion
agent**, a **memory agent** and a **research agent** (web, databases, APIs), coordinated by an **orchestrator** that
plans, routes and aggregates. The LLM proposes and explicit rules decide, which keeps the dialogue policy controllable
and traceable. The prototype has a FastAPI backend, a Streamlit interface and Web/WhatsApp integration, with a first use
case in tourism.

<figure>
  <img src="/assets/img/research/lamae-architecture.jpg" alt="LAMAE multi-agent architecture" loading="lazy">
  <figcaption>LAMAE multi-agent architecture: multimodal preprocessing, specialised agents and a central orchestrator.</figcaption>
</figure>

**Related publications**

{% include publist.liquid axis="agents" %}

## Topic 2 — Long-term memory for agents {#topic-memory}

<div class="axis-tags"><span>RQ2</span><span>RQ3</span><span>ChromaDB</span><span>Fact graphs</span></div>

LLMs are limited by their context window and have no structured persistent memory. **LAMAE-Mem** organises memory in
three tiers: *short-term* (latest messages), *episodic* (session summaries) and *long-term* (facts about the user). Each
new fact is compared with stored facts through vector search and an LLM semantic comparator, which decides to **add** it,
**update** (reinforce) an existing fact, **delete** the old one or **leave it unchanged**. This avoids duplicates and
contradictions ("I love pizza", then "I am allergic to pizza"). The follow-up, **LAMAE-MemGraph**, structures these
facts as a fact–entity graph.

<figure>
  <img src="/assets/img/research/lamae-mem.jpg" alt="LAMAE-Mem" loading="lazy">
  <figcaption>LAMAE-Mem: fact extraction, three-tier memory, update decision and retrieval for the agents (ISCS 2026).</figcaption>
</figure>

**Related publications**

{% include publist.liquid axis="memory" %}

## Topic 3 — Dialogue understanding {#topic-dialogue}

<div class="axis-tags"><span>RQ1</span><span>RQ4</span><span>Intents</span><span>Slots</span><span>Multilingual</span></div>

Understanding the need means detecting the intent, filling slots (city, date, budget…) and following topic shifts.
**LAMAE-Intent** handles intents and slots in a domain-agnostic way, with a continuation versus fresh-detection mechanism.
A hybrid detector classifies **topic shifts** into five categories (none, gradual, abrupt, return, meta). In *Propose,
then judge*, cheap extractors propose candidate values, and a small calibrated model (under 0.5B parameters) chooses,
abstains or asks the user. It is compared with 27–180B LLM judges across 46 languages.

<figure>
  <img src="/assets/img/research/propose-judge.jpg" alt="Propose, then judge" loading="lazy">
  <figcaption>Propose, then judge: propose values, judge with a calibrated model, then decide (act, ignore, ask).</figcaption>
</figure>

**Related publications**

{% include publist.liquid axis="dialogue" %}

## Topic 4 — Empathy, cognition and human–AI alignment {#topic-human}

<div class="axis-tags"><span>RQ3</span><span>RQ4</span><span>Temporal networks</span><span>Meta-cognition</span></div>

Keeping an agent aligned over time requires understanding what happens on the human side of the interaction. We model
human–AI conversations as **temporal cognitive networks**: cognitive load and meta-cognition are estimated turn by turn,
and profiles (strategic, expert, adaptive) are inferred with a hidden Markov model. A PRISMA systematic review of
**Cognitive Network Science** organises the field into five themes: foundations, LLM auditing, collective
intelligence, social and emotional AI, and education and creativity.

<figure>
  <img src="/assets/img/research/charge-cognitive.png" alt="Cognitive load and meta-cognition" loading="lazy">
  <figcaption>Cognitive load and meta-cognition dynamics in a human–AI conversation (SNAM 2026, CC BY 4.0).</figcaption>
</figure>

**Related publications**

{% include publist.liquid axis="human" %}

## Topic 5 — Knowledge graphs and LLMs {#topic-kg}

<div class="axis-tags"><span>Foundations</span><span>Text-to-KG</span><span>KG-to-Text</span><span>Ontologies</span></div>

Before the PhD (2022–2025), I studied how LLMs can **build** knowledge graphs from text and **generate** text from graphs,
to make conversational agents more reliable. We compared fine-tuning with zero- and few-shot prompting, using a
multi-metric evaluation of hallucination, omission and graph similarity. This work received the **Best Paper Award at
TEXT2KG 2024**. **CoA-Text2OWL** extends it to OWL ontology learning with a chain of agents: worker agents process text
chunks and a manager agent assembles the final ontology.

<figure>
  <img src="/assets/img/research/agents-coa.png" alt="CoA-Text2OWL" loading="lazy">
  <figcaption>CoA-Text2OWL: a chain of agents for ontology learning (FRCCS 2025, KES 2025).</figcaption>
</figure>

<details class="related" markdown="0"><summary>Related publications (15)</summary>
{% include publist.liquid axis="kg" %}
</details>
