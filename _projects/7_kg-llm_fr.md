---
layout: page
title: "LLM et graphes de connaissances"
description: "Construire des graphes à partir de textes, et générer du texte à partir de graphes (avant la thèse)"
permalink: /fr/projets/kg-llm/
lang: fr
alt: /projects/kg-llm/
importance: 7
toc:
  sidebar: left
---

<div class="callout reveal"><i class="fa-solid fa-trophy"></i><div><b>Best Paper Award — TEXT2KG 2024 (ESWC)</b><span>Fine-Tuning vs. Prompting: Evaluating the Knowledge Graph Construction with LLMs.</span></div></div>

## Contexte

De 2022 à 2025, j'étais ingénieur R&D à l'ICB, en lien avec DAVI The Humanizers, dans le cadre du projet **DL4Graph**
(France Relance). Le but était de rendre les agents conversationnels plus fiables en les appuyant sur des **graphes de
connaissances**. Les calculs ont été réalisés sur Google Cloud (Vertex AI) grâce aux crédits du programme OCRE.

## Du graphe au texte (KG-to-Text)

Nous avons comparé des architectures de génération de texte à partir de graphes (modèles encodeur-décodeur et LLM) pour
produire des réponses naturelles et fidèles dans un agent conversationnel. L'étude couvre trois familles d'approches :
la **linéarisation** avec des modèles seq2seq (T5, CycleGT non supervisé, plan-and-pretrain avec un planificateur R-GCN),
la linéarisation **avec préservation de la structure** (JointGT), et les **réseaux de neurones sur graphes** et *graph
transformers*. L'évaluation porte sur WebNLG (2017, 2020) et DART, avec des métriques n-grammes (BLEU, ROUGE) et des
métriques à base de modèles (BERTScore). Ces travaux ont été présentés à FRCCS 2023, Complex Networks 2023 et EGC 2024.

## Du texte au graphe (Text-to-KG)

Nous avons évalué la **construction de graphes de connaissances** par des LLM, en comparant le **fine-tuning** au
**prompting** (zéro et peu d'exemples). Les modèles Llama 2 (7B, 13B), Mistral 7B et Mixtral 8x7B ont été affinés avec
LoRA, et comparés à des LLM interrogés par prompting (dont Llama 3 avec 10 exemples), sur des données issues de WebNLG et KELM. Nous avons
proposé une **évaluation multi-métrique** qui mesure les hallucinations, les omissions et la similarité de graphes (par
appariement de graphes), et exploré le **GraphRAG** (LangChain, Neo4j). Ces travaux ont été publiés à FRCCS 2024, TEXT2KG 2024 (Best
Paper), Complex Networks 2024, KGSWC 2024 et EGC 2025, puis étendus dans *Frontiers in Big Data* (2025).

## Autres contributions

- **Défi TextMine'25** (EGC 2025) : extraction de relations dans des rapports de renseignement, par fine-tuning et par prompting (Gemini).
- **Ontologies OWL** construites avec des LLM et éditées sous Protégé, qui ont préparé le travail sur CoA-Text2OWL.
- **Revue sur le RAG** avec les LLM (Procedia Computer Science, 2024).

## Publications liées

{% include publist.liquid keys="hal-04862235,hal-05889004,hal-04928685,hal-04862153,hal-04862214,hal-04930507,hal-04862284,hal-05889019,hal-04146881,hal-04928614,hal-05557574" %}

<a class="more-link" href="/fr/projets/">← Tous les projets</a>
