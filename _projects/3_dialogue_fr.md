---
layout: page
title: "LAMAE-Intent et Propose-then-Judge"
description: "Comprendre l'intention, remplir les slots et suivre les changements de sujet"
permalink: /fr/projets/dialogue/
lang: fr
alt: /projects/dialogue/
importance: 3
toc:
  sidebar: left
---

## Le problème

Pour aider quelqu'un, un assistant doit comprendre **ce qu'il veut** (l'intention), **avec quelles contraintes** (les
slots : ville, date, budget…) et **quand il change de sujet**. Les LLM font cela en génération libre, mais ils peuvent
inventer des valeurs, coûtent cher et sont mal calibrés. C'est la question **RQ1** de ma thèse : comment affiner et
reformuler le besoin de manière autonome ?

## LAMAE-Intent

LAMAE-Intent détecte l'intention et complète les slots **sans dépendre du domaine** : le même agent fonctionne pour le
tourisme, la santé ou la formation. Un mécanisme décide à chaque tour s'il faut **continuer** l'intention en cours ou
faire une **détection fraîche**. Un détecteur hybride (règles et LLM) classe les **bifurcations** du dialogue en cinq
catégories : aucune, graduelle, abrupte, retour à un sujet antérieur, et méta.


<figure>
  <img src="/assets/img/research/propose-judge.jpg" alt="LAMAE-Intent et Propose-then-Judge" loading="lazy">
  <figcaption>Propose, then judge : proposer, juger avec un modèle calibré, puis agir, ignorer ou demander.</figcaption>
</figure>

## Propose, then judge

Plutôt que de demander à un grand LLM de générer la valeur d'un slot, *Propose, then judge* sépare deux étapes :

1. **Proposer** : des extracteurs peu coûteux (lexique, GLiNER, ontologie, historique du dialogue) proposent des valeurs
   candidates. L'option « non spécifié » est toujours présente, donc le juge peut s'abstenir et ne peut jamais inventer.
2. **Juger** : un petit modèle calibré (moins de 0,5 milliard de paramètres, non autorégressif, une seule passe)
   choisit parmi les options. Un seuil de risque décide alors d'**agir**, d'**ignorer** ou de **demander à
   l'utilisateur**.

En donnant au système le droit de s'abstenir et de demander plutôt que d'inventer, cette approche contribue aussi à la
question **RQ4** (robustesse et contrôlabilité). L'approche est comparée à des LLM juges de 27 à 180 milliards de paramètres sur 46 langues, avec des courbes
risque–couverture.

## Publications liées

{% include publist.liquid keys="hal-05850913,hal-05887307" %}

<a class="more-link" href="/fr/projets/">← Tous les projets</a>
