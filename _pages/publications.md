---
layout: page
title: publications
search_title: Publications
permalink: /publications/
description: Journal articles, conference papers and preprints, from 2023 to today
lang: en
alt: /fr/publications/
nav: true
nav_order: 2
toc:
  sidebar: left
---

<div class="stats wide">
  <div class="stat"><span class="count" data-target="23">23</span><span class="label">references in total</span></div>
  <div class="stat"><span class="count" data-target="3">3</span><span class="label">international journals</span></div>
  <div class="stat"><span class="count" data-target="11">11</span><span class="label">international conferences</span></div>
  <div class="stat"><span class="count" data-target="6">6</span><span class="label">national conferences</span></div>
  <div class="stat"><span class="count" data-target="3">3</span><span class="label">preprints</span></div>
</div>

<div class="link-row">
  <a class="btn-main" href="https://cv.hal.science/hussam-ghanem" target="_blank" rel="noopener"><i class="ai ai-hal"></i> HAL profile</a>
  <a class="btn-ghost" href="https://scholar.google.com/citations?user=zD3LAnUAAAAJ" target="_blank" rel="noopener"><i class="ai ai-google-scholar"></i> Google Scholar</a>
  <a class="btn-ghost" href="https://orcid.org/0009-0002-2652-5748" target="_blank" rel="noopener"><i class="ai ai-orcid"></i> ORCID</a>
</div>

The **RQ1–RQ4** tags link to the [research questions](/research/#questions) of my PhD.

## Awards

<div class="highlights">
  <div class="callout reveal"><i class="fa-solid fa-trophy"></i><div><b>Best Paper Award — TEXT2KG 2024</b><span>TEXT2KG workshop, ESWC 2024 (Hersonissos, Greece): <i>Fine-Tuning vs. Prompting: Evaluating the Knowledge Graph Construction with LLMs</i>, H. Ghanem and C. Cruz.</span></div></div>
  <div class="callout reveal"><i class="fa-solid fa-award"></i><div><b>Best paper nominee — WACAI 2026</b><span>Workshop on Affects, Artificial Companions and Interactions (Paris): <i>a multimodal, autonomous and empathetic conversational agent with hierarchical memory and affective sensitivity</i>.</span></div></div>
</div>

## Publications per year

{% include pubchart.liquid %}

## Selected publications

{% include publist.liquid featured=true %}

## All publications

<div class="pub-filters">
  <input type="search" placeholder="Filter by title, author, venue, year…" aria-label="Filter publications">
  <button class="chip on" data-type="all">All</button>
  <button class="chip" data-type="journal">Journals</button>
  <button class="chip" data-type="intconf">Int. conferences</button>
  <button class="chip" data-type="natconf">National conferences</button>
  <button class="chip" data-type="preprint">Preprints</button>
</div>
<p class="pub-count" data-tpl="{n} publication(s) shown"></p>

<div id="all-pubs">
{% include publist.liquid years=true %}
</div>
