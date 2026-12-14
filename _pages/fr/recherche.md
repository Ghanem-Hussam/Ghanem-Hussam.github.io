---
layout: page
title: recherche
search_title: Recherche
permalink: /fr/recherche/
description: Agents conversationnels multi-agents, mémoire, émotion et alignement humain–IA
lang: fr
alt: /research/
nav: true
nav_order: 1
toc:
  sidebar: left
---

Mes travaux se situent à l'intersection des **grands modèles de langage (LLM)**, des **systèmes multi-agents** et de la
**représentation des connaissances**. Ma thèse, *Développement d'agents multimodaux autonomes et empathiques*, est
dirigée par [Christophe Cruz](https://christophe-cruz.fr/) (70 %) et co-encadrée par Hocine Cherifi (30 %). Elle a démarré
en avril 2025 au sein du laboratoire commun [LAMAE](/fr/projets/lamae/) (ICB × DAVI The Humanizers, ANR-24-LCV1-0008-01).
Avant la thèse, j'ai travaillé trois ans sur les graphes de connaissances et les LLM avec la même équipe.

<div class="problem reveal">
<b>Problématique.</b> Les assistants IA actuels sont performants, mais ils restent souvent sans mémoire stable, peu
personnalisés et peu capables d'adaptation émotionnelle.<br>
<b>Objectif.</b> Concevoir une architecture multi-agents capable de simuler des humains digitaux à la fois
<i>autonomes</i>, <i>empathiques</i> et <i>alignés</i> sur les valeurs humaines.
</div>

## Questions de recherche {#questions}

<div class="rq-grid">
  <div class="rq reveal" id="rq1">
    <span class="rq-id">RQ1</span>
    <h4>Orchestrer et comprendre le besoin</h4>
    <p>Comment une architecture multi-agents peut-elle coordonner des agents spécialisés pour comprendre, affiner et reformuler de manière autonome les besoins d'un utilisateur ?</p>
    <div class="rq-pubs"><b>Travaux :</b> CoA-Text2OWL (FRCCS 2025, KES 2025, RJCIA 2025, EGC 2026) · Propose-then-Judge (2026) · PARIS (2026) · WACAI 2026</div>
  </div>
  <div class="rq reveal" id="rq2">
    <span class="rq-id">RQ2</span>
    <h4>Mémoriser dans le temps</h4>
    <p>Comment un agent peut-il maintenir une mémoire à long terme cohérente, non redondante et personnalisée entre les sessions ?</p>
    <div class="rq-pubs"><b>Travaux :</b> LAMAE-Mem (ISCS 2026) · WACAI 2026 · LAMAE-MemGraph (en cours)</div>
  </div>
  <div class="rq reveal" id="rq3">
    <span class="rq-id">RQ3</span>
    <h4>S'adapter à l'état de l'utilisateur</h4>
    <p>Comment modéliser l'état émotionnel et cognitif de l'utilisateur et l'intégrer dans un système multi-agents pour produire des réponses adaptées et affectivement alignées ?</p>
    <div class="rq-pubs"><b>Travaux :</b> LAMAE-Mem (mémoire sensible aux émotions, ISCS 2026) · WACAI 2026 · charge cognitive et méta-cognition (CNA 2025, SNAM 2026) · LAMAE-Affect (en cours)</div>
  </div>
  <div class="rq reveal" id="rq4">
    <span class="rq-id">RQ4</span>
    <h4>Rester aligné et contrôlable</h4>
    <p>Quelles architectures garantissent un alignement durable avec les valeurs humaines sur des horizons longs, selon les principes RICE (robustesse, interprétabilité, contrôlabilité, éthique) ?</p>
    <div class="rq-pubs"><b>Travaux :</b> Méta-cognition (CNA 2025, SNAM 2026) · Cognitive Network Science (KES 2026) · décisions calibrées et abstention (Propose-then-Judge, 2026)</div>
  </div>
</div>

La revue systématique *Toward Human-Aligned, Modular, and Emotion-Aware Multi-Agent Systems* couvre les quatre questions :
selon la méthode PRISMA, environ 187 systèmes ont été examinés et 34 retenus, puis analysés selon quatre dimensions
(orchestration, mémoire, émotion, alignement). Aucun système existant ne combine les quatre, et c'est précisément
l'objectif de LAMAE.

### Publications et questions de recherche

<div class="table-wrap">
<table class="matrix">
<thead><tr><th>Publication</th><th>Lieu, date</th><th>RQ1</th><th>RQ2</th><th>RQ3</th><th>RQ4</th></tr></thead>
<tbody>
<tr><td>CoA-Text2OWL (architecture multi-agents)</td><td>FRCCS 2025 Bordeaux · KES 2025 Osaka</td><td class="c">●</td><td></td><td></td><td></td></tr>
<tr><td>CoA-Text2OWL, version courte</td><td>PFIA / RJCIA 2025, Dijon</td><td class="c">●</td><td></td><td></td><td></td></tr>
<tr><td>Méta-cognition dans les conversations humain–IA</td><td>CNA 2025, Binghamton (USA)</td><td></td><td></td><td class="c">●</td><td class="c">●</td></tr>
<tr><td>CoA-Text2OWL, version française</td><td>EGC 2026, Anglet</td><td class="c">●</td><td></td><td></td><td></td></tr>
<tr><td>LAMAE-Mem : mémoire à trois niveaux</td><td>ISCS 2026, La Rochelle</td><td></td><td class="c">●</td><td class="c">●</td><td></td></tr>
<tr><td>Réseaux temporels cognitifs (revue)</td><td>SNAM 2026 (Springer)</td><td></td><td></td><td class="c">●</td><td class="c">●</td></tr>
<tr><td>Cognitive Network Science for Human-AI Systems</td><td>KES 2026, Dublin</td><td></td><td></td><td></td><td class="c">●</td></tr>
<tr><td>Agent conversationnel multimodal, autonome et empathique</td><td>WACAI 2026, Paris</td><td class="c">●</td><td class="c">●</td><td class="c">●</td><td></td></tr>
<tr><td>Propose, then judge (remplissage de slots multilingue)</td><td>Prépublication 2026</td><td class="c">●</td><td></td><td></td><td class="c">●</td></tr>
<tr><td>PARIS (revues systématiques multi-agents)</td><td>Prépublication 2026</td><td class="c">●</td><td></td><td></td><td></td></tr>
<tr><td>Revue systématique PRISMA (34 systèmes)</td><td>Prépublication 2026</td><td class="c">●</td><td class="c">●</td><td class="c">●</td><td class="c">●</td></tr>
</tbody>
</table>
</div>

## Axe 1 — Systèmes multi-agents conversationnels {#axe-agents}

<div class="axis-tags"><span>RQ1</span><span>RQ3</span><span>Orchestration</span><span>LLM</span></div>

Un assistant unique, monolithique, gère mal les dialogues longs et complexes. LAMAE décompose chaque tour de parole en
une chaîne de raisonnements spécialisés : un **agent d'intention** (but, slots, contraintes), un **agent de bifurcation**
(changements et retours de sujet), un **agent émotion**, un **agent mémoire** et un **agent de recherche** (web, bases,
API), coordonnés par un **orchestrateur** qui planifie, route et agrège. Le LLM propose, et des règles explicites
décident, ce qui rend la politique de dialogue contrôlable et traçable. Le prototype comprend un backend FastAPI, une
interface Streamlit et une intégration Web/WhatsApp, avec un premier cas d'usage en tourisme.

<figure>
  <img src="/assets/img/research/lamae-architecture.jpg" alt="Architecture multi-agents LAMAE" loading="lazy">
  <figcaption>Architecture multi-agents de LAMAE : prétraitement multimodal, agents spécialisés et orchestrateur central.</figcaption>
</figure>

**Publications associées**

{% include publist.liquid axis="agents" %}

## Axe 2 — Mémoire à long terme des agents {#axe-memoire}

<div class="axis-tags"><span>RQ2</span><span>RQ3</span><span>ChromaDB</span><span>Graphes de faits</span></div>

Les LLM sont limités par leur fenêtre de contexte et n'ont pas de mémoire persistante structurée. **LAMAE-Mem** organise
la mémoire en trois niveaux : *court terme* (derniers messages), *épisodique* (résumés de sessions) et *long terme*
(faits sur l'utilisateur). Chaque nouveau fait est comparé aux faits existants par recherche vectorielle et par un
comparateur sémantique à base de LLM, qui décide de l'**ajouter**, de le **mettre à jour** (renforcement), de
**supprimer** l'ancien ou de **ne rien changer**. Cela évite les doublons et les contradictions (« j'adore la pizza »
puis « je suis allergique à la pizza »). La suite, **LAMAE-MemGraph**, structure ces faits en graphe faits–entités.

<figure>
  <img src="/assets/img/research/lamae-mem.jpg" alt="LAMAE-Mem" loading="lazy">
  <figcaption>LAMAE-Mem : extraction de faits, mémoire à trois niveaux, décision de mise à jour et récupération pour les agents (ISCS 2026).</figcaption>
</figure>

**Publications associées**

{% include publist.liquid axis="memory" %}

## Axe 3 — Compréhension du dialogue {#axe-dialogue}

<div class="axis-tags"><span>RQ1</span><span>RQ4</span><span>Intentions</span><span>Slots</span><span>Multilingue</span></div>

Comprendre le besoin, c'est détecter l'intention, remplir les slots (ville, date, budget…) et suivre les changements de
sujet. **LAMAE-Intent** traite l'intention et les slots indépendamment du domaine, avec un mécanisme de continuation ou
de détection fraîche. Un détecteur hybride classe les **bifurcations** en cinq catégories (aucune, graduelle, abrupte,
retour, méta). Avec *Propose, then judge*, des extracteurs peu coûteux proposent des valeurs candidates, et un petit modèle
calibré (moins de 0,5 milliard de paramètres) choisit, s'abstient ou demande à l'utilisateur. Il est comparé, sur
46 langues, à des LLM juges de 27 à 180 milliards de paramètres.

<figure>
  <img src="/assets/img/research/propose-judge.jpg" alt="Propose, then judge" loading="lazy">
  <figcaption>Propose, then judge : proposer des valeurs, juger avec un modèle calibré, puis décider (agir, ignorer, demander).</figcaption>
</figure>

**Publications associées**

{% include publist.liquid axis="dialogue" %}

## Axe 4 — Empathie, cognition et alignement humain–IA {#axe-humain}

<div class="axis-tags"><span>RQ3</span><span>RQ4</span><span>Réseaux temporels</span><span>Méta-cognition</span></div>

Pour qu'un agent reste aligné sur la durée, il faut comprendre ce qui se passe chez l'humain pendant l'interaction. Nous
modélisons les conversations humain–IA comme des **réseaux cognitifs temporels** : la charge cognitive et la
méta-cognition sont estimées tour par tour, puis des profils (stratégique, expert, adaptatif) sont inférés par un modèle
de Markov caché. Une revue systématique selon PRISMA sur la **Cognitive Network Science** organise le domaine en cinq
thèmes : fondements, audit des LLM, intelligence collective, IA sociale et émotionnelle, éducation et créativité.

<figure>
  <img src="/assets/img/research/charge-cognitive.png" alt="Charge cognitive et méta-cognition" loading="lazy">
  <figcaption>Dynamique de la charge cognitive et de la méta-cognition dans une conversation humain–IA (SNAM 2026, CC BY 4.0).</figcaption>
</figure>

**Publications associées**

{% include publist.liquid axis="human" %}

## Axe 5 — Graphes de connaissances et LLM {#axe-graphes}

<div class="axis-tags"><span>Fondations</span><span>Text-to-KG</span><span>KG-to-Text</span><span>Ontologies</span></div>

Avant la thèse (2022–2025), j'ai étudié comment les LLM peuvent **construire** des graphes de connaissances à partir de
textes et **générer** du texte à partir de graphes, pour des agents conversationnels plus fiables. Nous avons comparé le
fine-tuning et le prompting (zéro et peu d'exemples) avec une évaluation multi-métrique qui mesure les hallucinations,
les omissions et la similarité de graphes. Ce travail a reçu le **Best Paper Award à TEXT2KG 2024**. **CoA-Text2OWL**
étend ces travaux à l'apprentissage d'ontologies OWL avec une chaîne d'agents : des agents travailleurs traitent des
morceaux de texte, et un agent manager assemble l'ontologie finale.

<figure>
  <img src="/assets/img/research/agents-coa.png" alt="CoA-Text2OWL" loading="lazy">
  <figcaption>CoA-Text2OWL : une chaîne d'agents pour l'apprentissage d'ontologies (FRCCS 2025, KES 2025).</figcaption>
</figure>

<details class="related" markdown="0"><summary>Publications associées (15)</summary>
{% include publist.liquid axis="kg" %}
</details>
