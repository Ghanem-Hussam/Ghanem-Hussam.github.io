---
layout: page
title: LAMAE
search_title: LAMAE — Joint Laboratory for Multimodal and Empathetic Agents
description: Joint laboratory for multimodal and empathetic agents (ICB × DAVI The Humanizers)
permalink: /projects/lamae/
lang: en
alt: /fr/projets/lamae/
importance: 1
toc:
  sidebar: left
---

<div class="link-row">
  <a class="btn-main" href="https://www.lamae.net" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> www.lamae.net</a>
  <a class="btn-ghost" href="https://www.linkedin.com/in/laboratoire-lamae/" target="_blank" rel="noopener"><i class="fa-brands fa-linkedin"></i> LAMAE on LinkedIn</a>
  <a class="btn-ghost" href="https://christophe-cruz.fr/projets/lamae/" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Christophe Cruz's page</a>
</div>

<div class="facts">
  <div><b>Type</b><span>Public–private joint laboratory (ANR LabCom)</span></div>
  <div><b>Partners</b><span>ICB (CNRS, UBE, UTBM) × DAVI The Humanizers</span></div>
  <div><b>Reference</b><span>ANR-24-LCV1-0008-01</span></div>
  <div><b>Duration</b><span>54 months · Oct 2024 – Mar 2029</span></div>
  <div><b>Official launch</b><span>1 July 2025, ESEO Dijon</span></div>
  <div><b>My role</b><span>PhD student, project 1 (HDA)</span></div>
</div>

## Overview

**LAMAE** (*Laboratoire commun d'Agents Multimodaux et Empathiques*, joint laboratory for multimodal and empathetic
agents) brings together the Laboratoire Interdisciplinaire Carnot de Bourgogne (**ICB**, UMR 6303: CNRS, Université
Bourgogne Europe, UTBM) and **DAVI The Humanizers**, a company specialised in digital humans (avatars) and affective AI.
Funded by the French National Research Agency (ANR) joint-laboratory programme, LAMAE was officially launched on 1 July
2025 at ESEO Dijon, at a kick-off steering committee that I helped organise.

The goal is to build **multimodal, autonomous and empathetic conversational agents** that perceive, understand and adapt
to each person, for human-centred uses such as tourism, health, training and customer relations.

## Scientific vision

### Why empathy in AI?

Empathy has a **cognitive** component (understanding the other person's state), an **affective** component (being
sensitive to it) and a **motivational** component (wanting to help). LAMAE does not try to "simulate" empathy. It aims to
reproduce its **functional effects** in the interaction: better understanding, adjusted answers and support over time.

### The 4M model

<div class="pillars">
  <div class="reveal"><b>Multi-agent</b><span>Specialised agents (intent, memory, emotion, topic, research) coordinated by an orchestrator.</span></div>
  <div class="reveal"><b>Multi-Graph-RAG</b><span>Knowledge graphs and retrieval-augmented generation for reliable, traceable answers.</span></div>
  <div class="reveal"><b>Multi-modality</b><span>Text, voice and images, up to a 3D avatar, for natural interaction.</span></div>
  <div class="reveal"><b>Multi-profile</b><span>Adaptation to each user through memory and personalisation.</span></div>
</div>

### An ethical framework: RICE

LAMAE agents follow four principles: **R**obustness, **I**nterpretability, **C**ontrollability and **E**thics. In my
architecture, they translate into a simple rule: *the LLM proposes, explicit rules decide*. Dialogue decisions therefore
remain verifiable and controllable.

## Team

<div class="table-wrap">
<table class="kv">
<tr><th>Management</th><td>Christophe Cruz (director, CNRS / ICB) · Yannick Gérard (deputy director, DAVI)</td></tr>
<tr><th>Steering committee</th><td>Christophe Cruz, Hocine Cherifi (ICB) · Yannick Gérard, Sébastien Biaudet (DAVI)</td></tr>
<tr><th>Associated members</th><td>Maria Alice Bertolim Nicoleau (ESEO) · Prof. Gabriel Laurent (CHU Dijon)</td></tr>
<tr><th>PhD students</th><td><b>Hussam Ghanem</b> (project 1, ICB / DAVI) · Samir Jabbar (project 2, ICB / ESEO / CHU Dijon)</td></tr>
</table>
</div>

## My PhD: an adaptive and empathetic digital human

My project, **Adaptive and Empathetic Digital Human (HDA)**, targets a multi-agent digital human that is adaptive,
empathetic and aligned with human values. It addresses three challenges: **human–AI alignment**, **agent memory**, and
**symbolic and neuro-symbolic reasoning**. It answers the [four research questions](/research/#questions) of my PhD:
understanding the need, remembering over time, adapting to the user's state and staying aligned.

<figure>
  <img src="/assets/img/research/lamae-architecture.jpg" alt="LAMAE architecture" loading="lazy">
  <figcaption>The LAMAE multi-agent architecture.</figcaption>
</figure>

### What I built

<div class="pillars">
  <div class="reveal"><b>Orchestrator</b><span>Coordinates specialised agents to handle complex requests, with multi-user isolation and context persistence.</span></div>
  <div class="reveal"><b>LAMAE-Mem</b><span>Short-term, episodic and long-term memory with fact updating (add, update, delete).</span></div>
  <div class="reveal"><b>LAMAE-Intent</b><span>Intent understanding and reformulation, domain-agnostic slot filling and topic-shift detection.</span></div>
  <div class="reveal"><b>LAMAE-Affect</b><span>Detects the user's emotional state at each turn to adjust tone and content.</span></div>
</div>

The **software prototype** is operational: FastAPI backend, Streamlit interface, OpenAI-compatible API, Web and WhatsApp
integration, and external tools through the MCP protocol. The first use case simulates a **tourist office**: the
assistant asks the right questions, suggests visits and restaurants, and remembers what the person likes or dislikes.
With DAVI, LAMAE is being integrated into an **interactive kiosk with a 3D avatar**.

### Supervision and coordination

- Supervised 2 interns (2025) on the tourism use case.
- Co-supervised 3 interns (2026) on an n8n workflow connected to WhatsApp.
- Co-supervising an internship (since May 2026) on integrating LAMAE into the 3D-avatar kiosk.
- Co-organised the official LAMAE launch (July 2025); monthly meetings with DAVI.

## Roadmap

<div class="timeline">
  <div class="tl-item reveal"><span class="tl-date">Phase 1 · year 1</span><h4>Multimodal AI building blocks</h4><p>Use scenarios, first building blocks (intent, memory, emotion) and a demonstration environment.</p></div>
  <div class="tl-item now reveal"><span class="tl-date">Phase 2 · years 2–3</span><h4>Empathetic 4M agents</h4><p>Integration of 4M-HDA agents, explainability and neuro-symbolic reasoning; evaluation with real LLMs.</p></div>
  <div class="tl-item reveal"><span class="tl-date">Phase 3</span><h4>User feedback and transfer</h4><p>User feedback, publications and transfer to DAVI's products.</p></div>
</div>

## Related publications

{% include publist.liquid keys="hal-05887307,hal-05888997,hal-05888993,hal-05850913,hal-05852182,hal-05698276,hal-05888999,hal-05592104" %}

## Links

<div class="table-wrap">
<table class="kv">
<tr><th>Website</th><td><a href="https://www.lamae.net" target="_blank" rel="noopener">www.lamae.net</a></td></tr>
<tr><th>LinkedIn</th><td><a href="https://www.linkedin.com/in/laboratoire-lamae/" target="_blank" rel="noopener">linkedin.com/in/laboratoire-lamae</a></td></tr>
<tr><th>ANR reference</th><td>ANR-24-LCV1-0008-01</td></tr>
<tr><th>Partners</th><td><a href="https://icb.u-bourgogne.fr/" target="_blank" rel="noopener">ICB laboratory</a> · DAVI The Humanizers</td></tr>
</table>
</div>
