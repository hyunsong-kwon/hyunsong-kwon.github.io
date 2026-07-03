---
layout: page
title: about
permalink: /
nav: False
nav_order: 1
---
 
<div class="custom-hero">
  <p class="hero-eyebrow"> Digital Garments | Visual Computing | Robotics </p>
  <h1 class="hero-name">HYUN-SONG KWON</h1>
  <p class="hero-subtitle">Ph.D. Student from KAIST.</p>
</div>

<hr class="hero-divider" />

<div class="about-section">
  <div class="about-text">
  
    <h2>ABOUT</h2>
    
      <p>Hello 😃</p>
    <p>
    I am a Ph.D. student in the Lifelike Avatar &amp; Agent Laboratory at KAIST, advised by Prof. Sung-Hee Lee.<br>
    My research sits at the intersection of Visual Computing (Computer Vision & Graphics), Digital Garments, and Robotic Manipulation — specifically, how we represent and understand garments computationally, and how that understanding can help robots handle the complex, deformable objects we wear every day.<br>
    Always happy to connect with others working on garments, robotics, or 3D vision — feel free to reach out!
    </p>    
    

  <div class="contact-icons">
    <a href="mailto:hyunsong.kwon@kaist.ac.kr" target="_blank" aria-label="Email">
      <i class="fa-regular fa-envelope"></i>
    </a>
    <a href="https://www.linkedin.com/in/hyun-song-kwon-a60522268/" target="_blank" aria-label="LinkedIn">
      <i class="fa-brands fa-linkedin"></i>
    </a>
    <a href="https://scholar.google.com/citations?user=OLeN5IwAAAAJ&hl=en" target="_blank" aria-label="Google Scholar">
      <i class="ai ai-google-scholar-square"></i>
    </a>
  </div>

  </div>
  <div class="about-photo">
    <img src="/assets/img/my_pic.jpeg" alt="Hyun-Song Kwon" />
  </div>
</div>

{% if site.news.size > 0 %}
<div class="news-section">
  <h2>NEWS</h2>
  <div class="news-list">
    {% assign sorted_news = site.news | sort: 'date' | reverse %}
    {% for item in sorted_news limit:5 %}
    <div class="news-item">
      <div class="news-date">{{ item.date | date: "%b %-d, %Y" }}</div>
      <div class="news-content">{{ item.content }}</div>
    </div>
    {% endfor %}
  </div>
</div>
{% endif %}

