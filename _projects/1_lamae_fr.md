---
layout: page
title: LAMAE
search_title: LAMAE — Laboratoire commun d'Agents Multimodaux et Empathiques
description: Laboratoire commun d'Agents Multimodaux et Empathiques (ICB × DAVI The Humanizers)
permalink: /fr/projets/lamae/
lang: fr
alt: /projects/lamae/
importance: 1
toc:
  sidebar: left
---

<div class="link-row">
  <a class="btn-main" href="https://www.lamae.net" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> www.lamae.net</a>
  <a class="btn-ghost" href="https://www.linkedin.com/in/laboratoire-lamae/" target="_blank" rel="noopener"><i class="fa-brands fa-linkedin"></i> LAMAE sur LinkedIn</a>
  <a class="btn-ghost" href="https://christophe-cruz.fr/projets/lamae/" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Page de Christophe Cruz</a>
</div>

<div class="facts">
  <div><b>Type</b><span>Laboratoire commun public–privé (LabCom ANR)</span></div>
  <div><b>Partenaires</b><span>ICB (CNRS, UBE, UTBM) × DAVI The Humanizers</span></div>
  <div><b>Référence</b><span>ANR-24-LCV1-0008-01</span></div>
  <div><b>Durée</b><span>54 mois · oct. 2024 – mars 2029</span></div>
  <div><b>Lancement officiel</b><span>1<sup>er</sup> juillet 2025, ESEO Dijon</span></div>
  <div><b>Mon rôle</b><span>Doctorant, projet 1 (HDA)</span></div>
</div>

## Présentation

**LAMAE** (*Laboratoire commun d'Agents Multimodaux et Empathiques*) réunit le Laboratoire Interdisciplinaire Carnot de
Bourgogne (**ICB**, UMR 6303 : CNRS, Université Bourgogne Europe, UTBM) et l'entreprise **DAVI The Humanizers**,
spécialiste des humains digitaux (avatars) et de l'IA affective. Financé par l'Agence nationale de la recherche dans le
cadre des laboratoires communs, LAMAE a été officiellement lancé le 1<sup>er</sup> juillet 2025 à l'ESEO Dijon, lors du
comité de pilotage de lancement que j'ai contribué à organiser.

L'ambition est de concevoir des **agents conversationnels multimodaux, autonomes et empathiques**, capables de percevoir,
de comprendre et de s'adapter à chaque personne, pour des usages à forte dimension humaine : tourisme, santé, formation et
relation client.

## Vision scientifique

### Pourquoi l'empathie dans l'IA ?

L'empathie comporte une composante **cognitive** (comprendre l'état de l'autre), une composante **affective** (y être
sensible) et une composante **motivationnelle** (vouloir aider). LAMAE ne cherche pas à « simuler » l'empathie, mais à
reproduire ses **effets fonctionnels** dans l'interaction : une meilleure compréhension, des réponses ajustées et un
accompagnement dans la durée.

### Le modèle 4M

<div class="pillars">
  <div class="reveal"><b>Multi-agents</b><span>Des agents spécialisés (intention, mémoire, émotion, sujet, recherche) coordonnés par un orchestrateur.</span></div>
  <div class="reveal"><b>Multi-Graph-RAG</b><span>Des graphes de connaissances et une génération augmentée par la recherche pour des réponses fiables et traçables.</span></div>
  <div class="reveal"><b>Multi-modalité</b><span>Texte, voix et image, jusqu'à l'avatar 3D, pour une interaction naturelle.</span></div>
  <div class="reveal"><b>Multi-profil</b><span>Une adaptation à chaque utilisateur grâce à la mémoire et à la personnalisation.</span></div>
</div>

### Un cadre éthique : RICE

Les agents de LAMAE sont conçus selon quatre principes : **R**obustesse, **I**nterprétabilité, **C**ontrôlabilité et
**É**thique. Dans mon architecture, ces principes se traduisent par une règle simple : *le LLM propose, des règles
explicites décident*. Les décisions de dialogue restent ainsi vérifiables et contrôlables.

## Équipe

<div class="table-wrap">
<table class="kv">
<tr><th>Direction</th><td>Christophe Cruz (directeur, CNRS / ICB) · Yannick Gérard (directeur adjoint, DAVI)</td></tr>
<tr><th>Comité de pilotage</th><td>Christophe Cruz, Hocine Cherifi (ICB) · Yannick Gérard, Sébastien Biaudet (DAVI)</td></tr>
<tr><th>Membres associés</th><td>Maria Alice Bertolim Nicoleau (ESEO) · Pr Gabriel Laurent (CHU Dijon)</td></tr>
<tr><th>Doctorants</th><td><b>Hussam Ghanem</b> (projet 1, ICB / DAVI) · Samir Jabbar (projet 2, ICB / ESEO / CHU Dijon)</td></tr>
</table>
</div>

## Ma thèse : un humain digital adaptatif et empathique

Mon projet, **Humain Digital Adaptatif et Empathique (HDA)**, vise un humain digital multi-agents, adaptatif et
empathique, aligné sur les valeurs humaines. Il porte sur trois verrous : l'**alignement humain–IA**, la **mémoire des
agents**, et le **raisonnement symbolique et neuro-symbolique**. Il répond aux [quatre questions de recherche](/fr/recherche/#questions)
de ma thèse : comprendre le besoin, mémoriser dans le temps, s'adapter à l'état de l'utilisateur et rester aligné.

<figure>
  <img src="/assets/img/research/lamae-architecture.jpg" alt="Architecture LAMAE" loading="lazy">
  <figcaption>L'architecture multi-agents de LAMAE.</figcaption>
</figure>

### Ce que j'ai construit

<div class="pillars">
  <div class="reveal"><b>Orchestrateur</b><span>Coordonne les agents spécialisés pour traiter une demande complexe ; isolation multi-utilisateurs et persistance du contexte.</span></div>
  <div class="reveal"><b>LAMAE-Mem</b><span>Mémoire à court terme, épisodique et à long terme, avec mise à jour des faits (ajout, mise à jour, suppression).</span></div>
  <div class="reveal"><b>LAMAE-Intent</b><span>Compréhension et reformulation de l'intention, remplissage de slots indépendant du domaine, détection des bifurcations.</span></div>
  <div class="reveal"><b>LAMAE-Affect</b><span>Compréhension de l'état émotionnel de l'utilisateur à chaque tour, pour ajuster le ton et le contenu.</span></div>
</div>

Le **prototype logiciel** est opérationnel : backend FastAPI, interface Streamlit, API compatible OpenAI, intégration Web
et WhatsApp, et connexion d'outils externes via le protocole MCP. Le premier cas d'usage simule un **office de tourisme** :
l'assistant pose les bonnes questions, propose des visites et des restaurants, et retient ce que la personne aime ou
n'aime pas. Avec DAVI, LAMAE est en cours d'intégration dans une **borne interactive avec un avatar 3D**.

### Encadrement et animation

- Encadrement de 2 stagiaires (2025) sur le cas d'usage tourisme.
- Co-encadrement de 3 stagiaires (2026) sur un workflow n8n connecté à WhatsApp.
- Co-encadrement d'un stage (depuis mai 2026) sur l'intégration de LAMAE dans la borne à avatar 3D.
- Co-organisation du lancement officiel de LAMAE (juillet 2025) et réunions mensuelles avec DAVI.

## Feuille de route

<div class="timeline">
  <div class="tl-item reveal"><span class="tl-date">Phase 1 · année 1</span><h4>Briques d'IA multimodale</h4><p>Scénarios d'usage, premières briques (intention, mémoire, émotion) et environnement de démonstration.</p></div>
  <div class="tl-item now reveal"><span class="tl-date">Phase 2 · années 2–3</span><h4>Agents 4M empathiques</h4><p>Intégration des agents 4M-HDA, de l'explicabilité et du raisonnement neuro-symbolique ; évaluation avec de vrais LLM.</p></div>
  <div class="tl-item reveal"><span class="tl-date">Phase 3</span><h4>Retours d'usage et valorisation</h4><p>Retours des utilisateurs, publications et transfert vers les produits de DAVI.</p></div>
</div>

## Publications liées

{% include publist.liquid keys="hal-05887307,hal-05888997,hal-05888993,hal-05850913,hal-05852182,hal-05698276,hal-05888999,hal-05592104" %}

## Liens

<div class="table-wrap">
<table class="kv">
<tr><th>Site web</th><td><a href="https://www.lamae.net" target="_blank" rel="noopener">www.lamae.net</a></td></tr>
<tr><th>LinkedIn</th><td><a href="https://www.linkedin.com/in/laboratoire-lamae/" target="_blank" rel="noopener">linkedin.com/in/laboratoire-lamae</a></td></tr>
<tr><th>Référence ANR</th><td>ANR-24-LCV1-0008-01</td></tr>
<tr><th>Partenaires</th><td><a href="https://icb.u-bourgogne.fr/" target="_blank" rel="noopener">Laboratoire ICB</a> · DAVI The Humanizers</td></tr>
</table>
</div>
