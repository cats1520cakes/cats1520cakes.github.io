---
layout: academic
permalink: /
title: "Academic Homepage"
excerpt: "Haoqi He (赫浩锜) studies language model post-training, agent safety, and quantum-classical optimization."
redirect_from:
  - /about/
  - /about.html
---

<section id="about">
  <h1>About Me</h1>
  <p>I work on <strong>LLM post-training</strong> and <strong>agent safety</strong> at {{ site.author.employer }}. I study how agents learn from imperfect feedback and when they should verify tool outputs.</p>
  <p>Previously, I worked on AI safety at ByteDance. I earned my B.Eng. in Cybersecurity from Sun Yat-sen University, where I studied quantum-classical methods for trustworthy machine learning.</p>
</section>

<section id="news">
  <h2>News</h2>
  <ul class="dates">
    <li><time datetime="2026-07">Jul 2026</time><span>I joined {{ site.author.employer }}.</span></li>
    <li><time datetime="2026-03">Mar 2026</time><span><a href="{{ site.baseurl }}/publication/2025-hiq-lip">HiQ-Lip</a> appeared in the proceedings of <strong>AAAI 2026</strong>.</span></li>
    <li><time datetime="2025-11">Nov 2025</time><span>Our paper on privacy for coding agents, <a href="{{ site.baseurl }}/publication/2025-eccc">ECCC</a>, appeared at <strong>WiNLP 2025</strong>.</span></li>
    <li><time datetime="2025-04">Apr 2025</time><span><a href="{{ site.baseurl }}/publication/2025-04-15-q-detection">Q-Detection</a> was accepted at <strong>IJCAI 2025</strong>.</span></li>
  </ul>
</section>

<section id="publications">
  <div class="section-heading">
    <h2>Selected Publications</h2>
    <a href="{{ site.baseurl }}/publications/">All publications <span aria-hidden="true">→</span></a>
  </div>
  {% assign selected = site.publications | where: "selected", true | sort: "date" | reverse %}
  {% for paper in selected %}
    {% include paper.html paper=paper featured=true %}
  {% endfor %}
</section>

<section id="experience">
  <h2>Experience &amp; Education</h2>
  <ul class="history">
    <li>
      <h3>{{ site.author.employer }}</h3><span>Jul 2026 – Present</span>
      <p>Researcher in LLM post-training and agent safety</p>
    </li>
    <li>
      <h3>ByteDance</h3><span>Sep 2025 – Jun 2026</span>
      <p>AI safety research on agent evaluation and adversarial failure modes</p>
    </li>
    <li>
      <h3>Sun Yat-sen University</h3><span>2022 – Jun 2026</span>
      <p>B.Eng. in Cybersecurity</p>
    </li>
  </ul>
</section>

<section id="projects">
  <h2>Research Projects</h2>
  <dl>
    <dt>FrontierRiskWorld <small>Ongoing</small></dt>
    <dd>I study when an agent can rely on a risk estimate and when it should run a tool to verify the result.</dd>
    <dt>REPCORE <small>Ongoing</small></dt>
    <dd>Research on post-training and the safety of language model agents.</dd>
    <dt>Data-Poisoning Detection <small>2023–2024</small></dt>
    <dd>With support from Sun Yat-sen University, we developed <a href="{{ site.baseurl }}/publication/2025-04-15-q-detection">Q-Detection</a> and filed a patent (CN119782803A).</dd>
    <dt>AI-X Acceleration <small>2024–2025</small></dt>
    <dd>With support from Qboson, we studied <a href="{{ site.baseurl }}/publication/2025-hiq-lip">Lipschitz estimation</a> and <a href="{{ site.baseurl }}/publication/2025-probabilistic-qsvm">support vector machine training</a> on Ising machines and filed an invention patent.</dd>
  </dl>
</section>

<section id="awards">
  <h2>Honors &amp; Awards</h2>
  <ul class="dates">
    <li><time datetime="2024">2024</time><span>National First Prize, Asia-Pacific Mathematical Contest in Modeling (APMCM)</span></li>
    <li><time datetime="2023">2023</time><span>Second Prize, National College Mathematics Competition</span></li>
    <li><time datetime="2023">2023</time><span>Third Prize, SYSU CTF Beginner Competition</span></li>
    <li><time datetime="2022">2022</time><span>National Encouragement Scholarship</span></li>
    <li><time datetime="2022">2022</time><span>SYSU Academic Progress Scholarship</span></li>
  </ul>
</section>
