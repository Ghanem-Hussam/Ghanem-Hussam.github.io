---
layout: page
title: publications
search_title: Publications
permalink: /fr/publications/
description: Articles de revue, conférences et prépublications, de 2023 à aujourd'hui
lang: fr
alt: /publications/
nav: true
nav_order: 2
toc:
  sidebar: left
---

<div class="stats wide">
  <div class="stat"><span class="count" data-target="23">23</span><span class="label">références au total</span></div>
  <div class="stat"><span class="count" data-target="3">3</span><span class="label">revues internationales</span></div>
  <div class="stat"><span class="count" data-target="11">11</span><span class="label">conférences internationales</span></div>
  <div class="stat"><span class="count" data-target="6">6</span><span class="label">conférences nationales</span></div>
  <div class="stat"><span class="count" data-target="3">3</span><span class="label">prépublications</span></div>
</div>

<div class="link-row">
  <a class="btn-main" href="https://cv.hal.science/hussam-ghanem" target="_blank" rel="noopener"><i class="ai ai-hal"></i> Profil HAL</a>
  <a class="btn-ghost" href="https://scholar.google.com/citations?user=zD3LAnUAAAAJ" target="_blank" rel="noopener"><i class="ai ai-google-scholar"></i> Google Scholar</a>
  <a class="btn-ghost" href="https://orcid.org/0009-0002-2652-5748" target="_blank" rel="noopener"><i class="ai ai-orcid"></i> ORCID</a>
</div>

Les étiquettes **RQ1 à RQ4** renvoient aux [questions de recherche](/fr/recherche/#questions) de ma thèse.

## Distinctions

<div class="highlights">
  <div class="callout reveal"><i class="fa-solid fa-trophy"></i><div><b>Best Paper Award — TEXT2KG 2024</b><span>Atelier TEXT2KG, ESWC 2024 (Hersonissos, Grèce) : <i>Fine-Tuning vs. Prompting: Evaluating the Knowledge Graph Construction with LLMs</i>, H. Ghanem et C. Cruz.</span></div></div>
  <div class="callout reveal"><i class="fa-solid fa-award"></i><div><b>Nominé pour le meilleur article — WACAI 2026</b><span>Workshop Affects, Compagnons Artificiels et Interactions (Paris) : <i>Un agent conversationnel multimodal, autonome et empathique avec mémoire hiérarchique et sensibilité affective</i>.</span></div></div>
</div>

## Publications par année

{% include pubchart.liquid %}

## Publications phares

{% include publist.liquid featured=true %}

## Toutes les publications

<div class="pub-filters">
  <input type="search" placeholder="Filtrer par titre, auteur, conférence, année…" aria-label="Filtrer les publications">
  <button class="chip on" data-type="all">Toutes</button>
  <button class="chip" data-type="journal">Revues</button>
  <button class="chip" data-type="intconf">Conf. internationales</button>
  <button class="chip" data-type="natconf">Conf. nationales</button>
  <button class="chip" data-type="preprint">Prépublications</button>
</div>
<p class="pub-count" data-tpl="{n} publication(s) affichée(s)"></p>

<div id="all-pubs">
{% include publist.liquid years=true %}
</div>
