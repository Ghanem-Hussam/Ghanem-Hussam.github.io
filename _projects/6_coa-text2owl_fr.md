---
layout: page
title: "CoA-Text2OWL"
description: "Apprentissage d'ontologies OWL avec une chaîne d'agents LLM"
permalink: /fr/projets/coa-text2owl/
lang: fr
alt: /projects/coa-text2owl/
importance: 6
toc:
  sidebar: left
---

## Le problème

Construire une ontologie à partir de documents longs dépasse la fenêtre de contexte des LLM, et un seul passage donne
des ontologies incomplètes ou incohérentes.

## L'approche

**CoA-Text2OWL** applique le principe de la *chaîne d'agents* (Chain-of-Agents) à l'apprentissage d'ontologies :

1. Le document est découpé en morceaux d'environ 120 mots.
2. Une **chaîne d'agents travailleurs** traite les morceaux un à un. Chaque agent enrichit une *unité de communication*
   transmise au suivant (classes, propriétés, relations).
3. Un **agent manager** consolide le tout et produit l'ontologie finale au format OWL (Turtle).

C'est mon premier travail multi-agents, et la base de l'orchestration de LAMAE (RQ1). Il a été présenté à FRCCS 2025
(Bordeaux), à RJCIA 2025 (PFIA, Dijon) et en français à EGC 2026 (Anglet), et publié à KES 2025 (Osaka).

<figure>
  <img src="/assets/img/research/agents-coa.png" alt="CoA-Text2OWL" loading="lazy">
  <figcaption>CoA-Text2OWL : découpage du texte, chaîne d'agents travailleurs, agent manager et sérialisation de l'ontologie.</figcaption>
</figure>


## Publications liées

{% include publist.liquid keys="hal-05304062,hal-05889000,hal-05901602,hal-05900672" %}

<a class="more-link" href="/fr/projets/">← Tous les projets</a>
