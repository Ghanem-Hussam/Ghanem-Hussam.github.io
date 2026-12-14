---
layout: page
title: "LLMs and knowledge graphs"
description: "Building graphs from text and generating text from graphs (before the PhD)"
permalink: /projects/kg-llm/
lang: en
alt: /fr/projets/kg-llm/
importance: 7
toc:
  sidebar: left
---

<div class="callout reveal"><i class="fa-solid fa-trophy"></i><div><b>Best Paper Award — TEXT2KG 2024 (ESWC)</b><span>Fine-Tuning vs. Prompting: Evaluating the Knowledge Graph Construction with LLMs.</span></div></div>

## Context

From 2022 to 2025, I was an R&D engineer at ICB, working with DAVI The Humanizers in the **DL4Graph** project (France
Relance). The goal was to make conversational agents more reliable by grounding them in **knowledge graphs**. Experiments
ran on Google Cloud (Vertex AI) with OCRE programme credits.

## From graph to text (KG-to-Text)

We compared graph-to-text generation architectures (encoder-decoder models and LLMs) to produce natural and faithful
answers in a conversational agent. The study covers three families of approaches: **linearisation** with seq2seq models
(T5, unsupervised CycleGT, plan-and-pretrain with an R-GCN planner), **structure-preserving** linearisation (JointGT),
and **graph neural networks** and graph transformers. Evaluation used WebNLG (2017, 2020) and DART, with n-gram metrics
(BLEU, ROUGE) and model-based metrics (BERTScore). This work was presented at FRCCS 2023, Complex Networks 2023 and EGC 2024.

## From text to graph (Text-to-KG)

We evaluated **knowledge graph construction** with LLMs, comparing **fine-tuning** with zero- and few-shot
**prompting**. Llama 2 (7B, 13B), Mistral 7B and Mixtral 8x7B were fine-tuned with LoRA and compared with
prompted LLMs (including Llama 3 with 10 examples), on data derived from WebNLG and KELM. We proposed a **multi-metric evaluation** of hallucination, omission
and graph similarity (through graph matching), and explored **GraphRAG** (LangChain, Neo4j). This work was
published at FRCCS 2024, TEXT2KG 2024 (Best Paper), Complex Networks 2024, KGSWC 2024 and EGC 2025, and extended in
*Frontiers in Big Data* (2025).

## Other contributions

- **TextMine'25 challenge** (EGC 2025): relation extraction from intelligence reports, with fine-tuning and prompting (Gemini).
- **OWL ontologies** built with LLMs and edited in Protégé, which prepared the work on CoA-Text2OWL.
- **Survey on RAG** with LLMs (Procedia Computer Science, 2024).

## Related publications

{% include publist.liquid keys="hal-04862235,hal-05889004,hal-04928685,hal-04862153,hal-04862214,hal-04930507,hal-04862284,hal-05889019,hal-04146881,hal-04928614,hal-05557574" %}

<a class="more-link" href="/projects/">← All projects</a>
