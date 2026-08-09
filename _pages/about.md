---
permalink: /
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---
<style>
    .experience-card {
        display: flex;
        align-items: center;
        background: #f9f9f9;
        border-radius: 12px;
        padding: 16px;
        margin-bottom: 0px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.05);
        transition: transform 0.3s, box-shadow 0.3s;
    }
    .experience-card:hover {
        box-shadow: 0 8px 16px rgba(0,0,0,0.1);
    }
    .experience-logo {
        width: 60px;
        height: 60px;
        margin-right: 20px;
        border-radius: 8px;
        object-fit: contain;
    }
    .experience-info {
        font-family: "Segoe UI", sans-serif;
    }
    .experience-info strong {
        font-size: 1.1em;
    }
    .experience-info a {
        text-decoration: none;
        color: #5b8dd9;
    }
    .experience-container {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
    }
    .experience-card {
        box-sizing: border-box;
    }
    .project-card {
        display: flex;
        align-items: center;
        padding: 3px;
        border: 1.5px solid #ddd;
        border-radius: 8px;
        background: #fff;
        box-sizing: border-box;
        margin-bottom: 20px;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        color: #5f6368;
    }
    .project-card:hover {
        box-shadow: 0 8px 16px rgba(0,0,0,0.1);
    }
    .project-logo {
        width: 110px;
        height: 78px;
        margin-right: 18px;
        border-radius: 8px;
        object-fit: contain;
        flex: 0 0 auto;
    }
</style>

<html>
<head>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap');
        body {
            background-color: #FFFFFF;
            font-family: 'Arial Rounded MT Bold', 'Verdana', sans-serif;
            font-size: 15px;
        }
        .main-heading {
            font-family: 'Permanent Marker', cursive;
            text-align: center;
            color: #5b8dd9;
        }
        div.markdown-body a, a {
            text-decoration: none !important;
            color: #5b8dd9;
            transition: all 0.3s ease;
        }
        div.markdown-body a:hover, a:hover {
            color: #2255aa;
            text-decoration: underline;
        }
    </style>
</head>
<body>
<h1 class="main-heading">Hi! I'm bubble. Welcome to my Homepage!</h1>
</body>
</html>

I am JiahaoZhao, an undergraduate (2022–2026) at [Gaoling School of Artificial Intelligence](http://ai.ruc.edu.cn/), **Renmin University of China**. My research interests span **Information Retrieval**, **LLM Post-Training**.

I work at [IIR-Lab](http://www.thuir.cn/) at Renmin University of China. Previously, I interned at [ByteDance Seed](https://seed.bytedance.com/en/) as an AI Search Algorithm Intern.

📮 Feel free to reach out: [zhaojiahao2202@ruc.edu.cn](mailto:zhaojiahao2202@ruc.edu.cn) · [Google Scholar]()

<!-- News
---------------
- *[Paragon]() is accepted at **RecSys 2025** as **Spotlight Oral Presentation** 🔥*
- *[R1-Searcher++]() is accepted at **EMNLP 2025** 🔥*
- *Won **Outstanding Winner + COMAP Scholarship** (4/18525, $10,000) at MCM 2024 🏆*
- *Awarded **National Scholarship** for 2023–2024 and 2024–2025 🏅* -->


{% assign homepage_publications = site.publications | sort: "date" | reverse %}

{% include publication-list.html publications=homepage_publications %}

Projects
--------
<div class="project-card">
  <div style="display: flex; align-items: center; padding: 10px;">
    <img src="images/openmanus.png" alt="OpenManus" class="project-logo">
    <div>
        <strong>OpenManus' Contributor</strong><br>
        Contributed to OpenManus, an open-source general-purpose agent framework. The project has garnered <strong>55k+ GitHub stars</strong>.<br>
        <a href="https://github.com/mannaandpoem/OpenManus"><em>[GitHub ⭐ 55k]</em></a>
    </div>
  </div>
</div>

Experience
--------------
<div class="experience-container">

  <div class="experience-card">
      <img src="images/IIRLAB.png" alt="IIR logo" class="experience-logo">
      <div class="experience-info">
          <strong>A member of IIR-Lab, Renmin University of China</strong><br>
      </div>
  </div>

  <div class="experience-card">
      <img src="images/bytedance.png" alt="ByteDance logo" class="experience-logo">
      <div class="experience-info">
          <strong>ByteDance Seed</strong><br>
          2024 - 2025<br>
          AI Search Algorithm Intern at <a href="https://seed.bytedance.com/en/"><em>豆包大模型</em></a>
      </div>
  </div>

  <div class="experience-card">
      <img src="images/minimax.png" alt="MiniMax logo" class="experience-logo">
      <div class="experience-info">
          <strong>MiniMax</strong><br>
          General Model Post-Training Intern
      </div>
  </div>

  <div class="experience-card">
      <img src="images/THU.png" alt="Tsinghua logo" class="experience-logo">
      <div class="experience-info">
          <strong>Tsinghua University</strong><br>
          2024.10 - 2025.4<br>
          Research Intern at <a href="http://www.thuir.cn/"><em>THUIR Lab</em></a>
      </div>
  </div>

</div>

Awards
--------
- **Outstanding Winner + COMAP Scholarship**, MCM 2024 (Rank 4 / 18,525 teams, $10,000)
- **National Scholarship**, Renmin University of China, 2024–2025
- **National Scholarship**, Renmin University of China, 2023–2024
---
