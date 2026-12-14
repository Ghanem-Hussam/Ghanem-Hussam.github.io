---
layout: page
title: "LAMAE-Mem et LAMAE-MemGraph"
description: "Une mémoire à trois niveaux, puis en graphe, pour des agents LLM qui se souviennent"
permalink: /fr/projets/memory/
lang: fr
alt: /projects/memory/
importance: 2
toc:
  sidebar: left
---

## Le problème

Un LLM oublie tout d'une session à l'autre : sa « mémoire » se limite à la fenêtre de contexte. Les solutions courantes
empilent les messages ou les résumés, ce qui crée des **doublons**, des **contradictions** (« j'adore la pizza » puis
« je suis allergique à la pizza ») et une personnalisation fragile. C'est la question de recherche **RQ2** de ma thèse :
comment maintenir une mémoire à long terme cohérente, non redondante et personnalisée ?

## L'approche

**LAMAE-Mem** organise la mémoire en trois niveaux :

- **Court terme** : les derniers messages de la conversation en cours.
- **Épisodique** : chaque session est résumée et conservée avec ses métadonnées, puis retrouvée par similarité.
- **Long terme** : des faits sur l'utilisateur (préférences, contraintes, situation), stockés dans une base vectorielle
  (ChromaDB) avec un niveau de confiance, une date et un compteur de renforcement.

À la fin d'une session, un LLM extrait des faits candidats. Chacun est comparé aux faits existants par **recherche
vectorielle**, puis par un **comparateur sémantique** (identité, raffinement, contradiction, complément). Une décision
explicite suit : **ajouter**, **mettre à jour ou renforcer**, **supprimer l'ancien fait** ou **ne rien changer**. Les agents
(intention, planification, réponse, émotion) interrogent ensuite la mémoire épisodique et la mémoire à long terme.
Chaque fait porte aussi le **contexte émotionnel** dans lequel il a été exprimé (RQ3).


<figure>
  <img src="/assets/img/research/lamae-mem.jpg" alt="LAMAE-Mem et LAMAE-MemGraph" loading="lazy">
  <figcaption>LAMAE-Mem : extraction de faits, mémoire à trois niveaux, décision de mise à jour et récupération (ISCS 2026).</figcaption>
</figure>

## La suite : LAMAE-MemGraph

**LAMAE-MemGraph** structure les faits en **graphe faits–entités** : les entités (personnes, lieux, activités) relient
les faits entre eux. La récupération par le graphe permet de répondre à des questions qui demandent de combiner plusieurs
souvenirs, et de mieux suivre leur évolution dans le temps. Un article avancé est en préparation.

## Publications liées

{% include publist.liquid keys="hal-05888997,hal-05887307,hal-05888993" %}

<a class="more-link" href="/fr/projets/">← Tous les projets</a>
