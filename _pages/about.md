---
permalink: /
title: false
author_profile: true
homepage: true
redirect_from:
  - /about/
  - /about.html
---

## <i class="fas fa-fw fa-user home-section__icon" aria-hidden="true"></i> Information
{: #information .home-section tabindex="-1" }

I am **Jiahao Zhao**. I received my bachelor’s degree from the [Gaoling School of Artificial Intelligence](https://ai.ruc.edu.cn/), **Renmin University of China**, where I studied from **2022 to 2026**. I began my **Ph.D. studies at the same school in 2026** and expect to graduate in **2031**. I work at the [IIR Lab](https://ruc-iir-lab.github.io/), advised by [Prof. Jun Xu](https://ruc-iir-lab.github.io/team/junxu_en). My senior labmate [Zhongxiang Sun](https://jeryi-sun.github.io/) has been patiently guiding my research. My research interests span **Information Retrieval** and **LLM Post-Training**.
{: .home-intro }

<p class="home-contact"><span>Email</span><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></p>

## <i class="fas fa-fw fa-newspaper home-section__icon" aria-hidden="true"></i> News
{: #news .home-section tabindex="-1" }

<ul class="news-list">
  <li><time datetime="2026-11-28">Nov 28, 2026</time><span>We released <a href="https://robots-last-exam.com/" target="_blank" rel="noopener noreferrer">Robots’ Last Exam</a>: realistic challenges for physical intelligence.</span></li>
  <li><time datetime="2026-10-19">Oct 19, 2026</time><span><a href="https://www.minimax.io/blog/minimax-m31f" target="_blank" rel="noopener noreferrer">MiniMax M3.1 Flash</a> was released. I contributed RL for business-simulation tasks, including YC-Bench and CEO-Bench, as well as Toolathlon SFT data.</span></li>
  <li><time datetime="2026-07-01">Jul 1, 2026</time><span>I graduated from Renmin University of China with my bachelor’s degree!</span></li>
  <li><time datetime="2026-04-03">Apr 3, 2026</time><span>Our paper <a href="https://arxiv.org/abs/2602.07035" target="_blank" rel="noopener noreferrer">DLLM-Searcher</a> was accepted to <strong>SIGIR 2026</strong>.</span></li>
</ul>

## <i class="fas fa-fw fa-file-lines home-section__icon" aria-hidden="true"></i> Publication
{: #publication .home-section tabindex="-1" }

{% assign homepage_publications = site.publications | sort: "date" | reverse %}
{% include publication-list.html publications=homepage_publications hide_title=true %}

## <i class="fas fa-fw fa-briefcase home-section__icon" aria-hidden="true"></i> Experience
{: #experience .home-section tabindex="-1" }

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

## <i class="fas fa-fw fa-trophy home-section__icon" aria-hidden="true"></i> Awards
{: #awards .home-section tabindex="-1" }

- **Sa Shixuan Elite Scholarship — Special Prize**, Renmin University of China, 2026 (**¥20,000**)
- **Micro Trading Scholarship — Special Prize**, Renmin University of China, 2026 (**¥10,000**)
- **Outstanding Winner + COMAP Scholarship**, MCM 2024 (Rank 4 / 18,525 teams, $10,000)
- **National Scholarship**, Renmin University of China, 2024–2025 (**¥10,000**)
- **National Scholarship**, Renmin University of China, 2023–2024 (**¥10,000**)

## <i class="fas fa-fw fa-microphone home-section__icon" aria-hidden="true"></i> Talks
{: #talks .home-section tabindex="-1" }

{% assign homepage_talks = site.talks | sort: "date" | reverse %}
{% for talk in homepage_talks %}
<article class="talk-card">
  <p class="talk-card__meta"><time datetime="{{ talk.date | date: '%Y-%m-%d' }}">{{ talk.date | date: '%b %d, %Y' }}</time> · {{ talk.venue }}</p>
  <h3 class="talk-card__title"><a href="{{ talk.event_url }}" target="_blank" rel="noopener noreferrer">{{ talk.title }}</a></h3>
  {% if talk.subtitle %}<p>{{ talk.subtitle }}</p>{% endif %}
  <p>{{ talk.description }}</p>
  <a class="publication-card__link" href="{{ talk.event_url }}" target="_blank" rel="noopener noreferrer"><i class="fas fa-play" aria-hidden="true"></i>Event &amp; Recording</a>
</article>
{% endfor %}

## <i class="fas fa-fw fa-code home-section__icon" aria-hidden="true"></i> Projects
{: #projects .home-section tabindex="-1" }

<article class="project-card project-card--featured">
  <a href="https://robots-last-exam.com/" target="_blank" rel="noopener noreferrer" aria-label="Robots’ Last Exam website"><img src="{{ '/images/robots-last-exam.png' | relative_url }}" alt="A robot working at a café counter in Robots’ Last Exam" class="project-cover" width="1076" height="710" loading="lazy"></a>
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
