---
layout: page
title: "Cognition dans les interactions humain–IA"
description: "Charge cognitive, méta-cognition et Cognitive Network Science"
permalink: /fr/projets/cognition/
lang: fr
alt: /projects/cognition/
importance: 4
toc:
  sidebar: left
---

## Le problème

Un agent aligné sur la durée doit tenir compte de ce que vit l'humain pendant l'échange : effort mental, compréhension,
stratégie. Ce travail répond aux questions **RQ3** (modéliser l'état cognitif de l'utilisateur) et **RQ4** (relier
alignement et cognition) de ma thèse.

## Réseaux cognitifs temporels

Nous modélisons une conversation humain–IA comme un **réseau temporel multiplex**. À chaque tour, on estime la **charge
cognitive** et la **méta-cognition** de l'utilisateur, ainsi que des mesures de réseau (type de nœud, centralité). Un
**modèle de Markov caché** infère ensuite une séquence d'états (stratégique, expert, adaptatif) qui décrit le profil de
l'utilisateur. Ce travail a été publié à Complex Networks 2025 puis étendu dans la revue *Social Network Analysis and
Mining* (Springer, 2026).


<figure>
  <img src="/assets/img/research/charge-cognitive.png" alt="Cognition dans les interactions humain–IA" loading="lazy">
  <figcaption>Charge cognitive et méta-cognition au fil d'une conversation, et séquence d'états inférée (SNAM 2026, CC BY 4.0).</figcaption>
</figure>

## Cognitive Network Science pour les systèmes humain–IA

Une **revue systématique** selon PRISMA (KES 2026, Dublin) cartographie l'usage de la théorie des graphes pour étudier
la cognition humaine dans les systèmes humain–IA. Elle dégage cinq thèmes : fondements théoriques, audit des LLM,
intelligence collective, IA sociale et émotionnelle, éducation et créativité.

## Publications liées

{% include publist.liquid keys="hal-05698276,hal-05592104,hal-05888999" %}

<a class="more-link" href="/fr/projets/">← Tous les projets</a>
