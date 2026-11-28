---
permalink: /
author_profile: true
homepage: true
redirect_from:
  - /about/
  - /about.html
---

<h1 class="main-heading">Hi! I'm bubble. Welcome to my Homepage!</h1>

## Information
{: #information .home-section tabindex="-1" }

I am **Jiahao Zhao**, an undergraduate (2022–2026) at [Gaoling School of Artificial Intelligence](https://ai.ruc.edu.cn/), **Renmin University of China**. My research interests span **Information Retrieval** and **LLM Post-Training**.

I work at [IIR-Lab](http://www.thuir.cn/) at Renmin University of China. Previously, I interned at [ByteDance Seed](https://seed.bytedance.com/en/) as an AI Search Algorithm Intern.

📮 Feel free to reach out: [{{ site.author.email }}](mailto:{{ site.author.email }}) · [Google Scholar]({{ site.author.googlescholar }})

### Experience

<div class="experience-container">
  <div class="experience-card">
    <img src="{{ '/images/bytedance.png' | relative_url }}" alt="ByteDance logo" class="experience-logo" width="60" height="60">
    <div><strong>ByteDance Seed</strong><br>Seed-Application-AI-Search Intern</div>
  </div>
  <div class="experience-card">
    <img src="{{ '/images/minimax.png' | relative_url }}" alt="MiniMax logo" class="experience-logo" width="60" height="60">
    <div><strong>MiniMax</strong><br>General Model Post-Training Intern</div>
  </div>
</div>

### Awards

- **Outstanding Winner + COMAP Scholarship**, MCM 2024 (Rank 4 / 18,525 teams, $10,000)
- **National Scholarship**, Renmin University of China, 2024–2025
- **National Scholarship**, Renmin University of China, 2023–2024

## News
{: #news .home-section tabindex="-1" }

<ul class="news-list">
  <li><time datetime="2026-11">Nov 2026</time><span>New paper: <a href="https://arxiv.org/abs/2611.01560" target="_blank" rel="noopener noreferrer">Democratizing Robot-Use Agents: A Unified Harness with Open Models</a>.</span></li>
  <li><time datetime="2026-04">Apr 2026</time><span>New paper: <a href="https://arxiv.org/abs/2604.08690" target="_blank" rel="noopener noreferrer">Skip-Connected Policy Optimization for Implicit Advantage</a>.</span></li>
  <li><time datetime="2026-03-12">Mar 2026</time><span>Gave a <a href="https://event.baai.ac.cn/activities/1014" target="_blank" rel="noopener noreferrer">BAAI TALK on DLLM-Searcher</a> and parallel reasoning–action for efficient search agents.</span></li>
</ul>

## Publication
{: #publication .home-section tabindex="-1" }

{% assign homepage_publications = site.publications | sort: "date" | reverse %}
{% include publication-list.html publications=homepage_publications hide_title=true %}

## Talks
{: #talks .home-section tabindex="-1" }

{% assign homepage_talks = site.talks | sort: "date" | reverse %}
{% for talk in homepage_talks %}
<article class="talk-card">
  <p class="talk-card__meta"><time datetime="{{ talk.date | date: '%Y-%m-%d' }}">{{ talk.date | date: '%b %d, %Y' }}</time> · {{ talk.venue }}</p>
  <h3 class="talk-card__title"><a href="{{ talk.event_url }}" target="_blank" rel="noopener noreferrer">{{ talk.title }}</a></h3>
  <p>{{ talk.subtitle }}</p>
  <p>{{ talk.description }}</p>
  <a class="publication-card__link" href="{{ talk.event_url }}" target="_blank" rel="noopener noreferrer"><i class="fas fa-play" aria-hidden="true"></i>Event &amp; Recording</a>
</article>
{% endfor %}

## Projects
{: #projects .home-section tabindex="-1" }

<article class="project-card">
  <a class="project-mark" href="https://robots-last-exam.com/" target="_blank" rel="noopener noreferrer" aria-label="Robots’ Last Exam website">RLE<span>Robots’ Last Exam</span></a>
  <div class="project-card__content">
    <h3><a href="https://robots-last-exam.com/" target="_blank" rel="noopener noreferrer">Robots’ Last Exam</a></h3>
    <p>Realistic challenges for physical intelligence, with interactive environments and long-horizon tasks grounded in real workplace procedures.</p>
    <a class="publication-card__link" href="https://robots-last-exam.com/" target="_blank" rel="noopener noreferrer"><i class="fas fa-link" aria-hidden="true"></i>Website</a>
  </div>
</article>

<article class="project-card">
  <a href="https://github.com/mannaandpoem/OpenManus" target="_blank" rel="noopener noreferrer" aria-label="OpenManus on GitHub"><img src="{{ '/images/openmanus.png' | relative_url }}" alt="OpenManus logo" class="project-logo" width="110" height="78" loading="lazy"></a>
  <div class="project-card__content">
    <h3><a href="https://github.com/mannaandpoem/OpenManus" target="_blank" rel="noopener noreferrer">OpenManus · Contributor</a></h3>
    <p>Contributed to OpenManus, an open-source general-purpose agent framework.</p>
    <a class="publication-card__link" href="https://github.com/mannaandpoem/OpenManus" target="_blank" rel="noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
  </div>
</article>
