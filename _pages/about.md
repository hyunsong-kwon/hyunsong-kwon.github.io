---
layout: page
title: About
permalink: /
nav: False
nav_order: 1
cv_pdf: /assets/pdf/CV_Hyunsong_Kwon.pdf
cv_format: rendercv # options: rendercv, jsonresume
---

<style>
  /* One-page sections: separate with large titles + generous whitespace (no divider lines) */
  .onepage-section { scroll-margin-top: 90px; }
  .onepage-section + .onepage-section { margin-top: 8.5rem; }

  /* Big, consistent section titles (PUBLICATIONS heading + CV post-title) */
  .onepage-section h2.section-heading,
  #cv-view .post-header .post-title {
    font-size: 2rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--global-text-color);
    margin-bottom: 1.5rem;
    padding-left: 0.65rem;
    border-left: 5px solid #005eb8;
    line-height: 1.1;
  }

  /* CV render outputs the page title ("About") — relabel it to "CV" while keeping the PDF icon */
  #cv-view .post-header .post-title { font-size: 0; border-left: 0; padding-left: 0; }
  #cv-view .post-header .post-title::before {
    content: "CV";
    font-size: 2rem;
    letter-spacing: 0.04em;
    padding-left: 0.65rem;
    border-left: 5px solid #005eb8;
  }
  #cv-view .post-header .post-title a.float-right { font-size: 2.6rem; }

  /* CV education: location was removed, but the gem still renders an empty
     location row with a stray map-pin icon — hide it. */
  #cv-view p.location { display: none; }

  /* Remove the divider line above the first bibliography year (sits right
     under the PUBLICATIONS heading); keep the between-years separators. */
  #publications-view .publications h2.bibliography:first-of-type {
    border-top: 0;
    padding-top: 0;
    margin-top: 0.5rem;
  }

  /* On the home page the "About" nav item is permanently .active (permalink: /),
     which the theme colors blue. Reset it to the default text color so the
     scrollspy alone controls the blue highlight — consistent with the others. */
  #navbar .navbar-nav .nav-item.active > .nav-link {
    color: var(--global-text-color);
    font-weight: 400;
  }

  /* Scrollspy: highlight the nav link for the section currently in view */
  #navbar a.nav-link.onepage-active {
    color: #005eb8 !important;
    font-weight: 700;
  }

  /* Dark mode: only the accent BARS turn #90caf9; section title text keeps the
     default theme color. */
  html[data-theme="dark"] .onepage-section h2.section-heading {
    border-left-color: #90caf9;
  }
  html[data-theme="dark"] #cv-view .post-header .post-title::before {
    border-left-color: #90caf9;
  }
  /* Dark mode: the top-left nav links (About, Publications, CV) turn #90caf9. */
  html[data-theme="dark"] #navbar a.nav-link,
  html[data-theme="dark"] #navbar .navbar-nav .nav-item.active > .nav-link {
    color: #90caf9;
  }
  html[data-theme="dark"] #navbar a.nav-link.onepage-active {
    color: #90caf9 !important;
  }

  /* Make the research-areas phrase in the About blurb a touch bolder. */
  #about-view .about-text p strong { font-weight: 800; }
</style>

<!-- ===================== ABOUT ===================== -->
<section id="about-view" class="onepage-section">

<div class="custom-hero">
  <p class="hero-eyebrow"> Digital Garments | Visual Computing | Robotics </p>
  <h1 class="hero-name">HYUN-SONG KWON</h1>
  <p class="hero-subtitle">Ph.D. Student from KAIST.</p>
</div>

<hr class="hero-divider" />

<div class="about-section">
  <div class="about-text">
  
    <h2 class="section-heading">ABOUT</h2>
    
      <p>Hello 😃</p>
    <p>
    I am a Ph.D. student in the Lifelike Avatar &amp; Agent Laboratory at KAIST, advised by Prof. Sung-Hee Lee.
    My research sits at the intersection of <strong>Visual Computing (Computer Vision & Graphics), Digital Garments, and Robotic Manipulation</strong> — specifically, how we represent and understand garments computationally, and how that understanding can help robots handle the complex, deformable objects we wear every day.<br>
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

</section>

<!-- ===================== PUBLICATIONS ===================== -->
<section id="publications-view" class="onepage-section">
  <h2 class="section-heading">PUBLICATIONS</h2>

  <div class="publications">
{% bibliography %}
  </div>
</section>

<!-- ===================== CV ===================== -->
<section id="cv-view" class="onepage-section">
{% al_folio_cv_render %}
</section>

<!-- ===================== One-page nav scrolling ===================== -->
<script>
  (function () {
    // Point the CCTV paper's DOI button straight at the journal page
    // (the layout hardcodes a doi.org/ prefix; this gives the direct link).
    document
      .querySelectorAll('a[href="https://doi.org/10.9798/KOSHAM.2020.20.2.113"]')
      .forEach(function (a) {
        a.setAttribute(
          "href",
          "https://www.j-kosham.or.kr/journal/view.php?doi=10.9798/KOSHAM.2020.20.2.113"
        );
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener");
      });

    // Only activate the in-page scrolling behavior on the home page.
    var onHome = (location.pathname === "/" || location.pathname === "");
    if (!onHome) return;

    // Map nav destinations -> in-page section ids.
    var map = [
      { match: "/publications", id: "publications-view" },
      { match: "/cv", id: "cv-view" }
    ];

    function sectionForHref(href) {
      if (!href) return null;
      // Exact home link -> top (About).
      try {
        var path = new URL(href, location.origin).pathname.replace(/\/+$/, "/");
      } catch (e) {
        return null;
      }
      if (path === "/" || path === "") return "about-view";
      for (var i = 0; i < map.length; i++) {
        if (path.indexOf(map[i].match) === 0) return map[i].id;
      }
      return null;
    }

    var sectionIds = ["about-view", "publications-view", "cv-view"];
    var idToLink = {};

    document.querySelectorAll("#navbar a.nav-link").forEach(function (a) {
      var id = sectionForHref(a.getAttribute("href"));
      if (!id) return;
      idToLink[id] = a;
      a.addEventListener("click", function (e) {
        var el = document.getElementById(id);
        if (!el) return; // fall back to normal navigation
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        // Collapse the mobile menu if open.
        var menu = document.getElementById("navbarNav");
        if (menu && menu.classList.contains("show")) {
          menu.classList.remove("show");
        }
        history.replaceState(null, "", "/#" + id);
      });
    });

    // Scrollspy: highlight the nav link for whichever section is currently in view.
    function topOf(el) {
      return el.getBoundingClientRect().top + window.scrollY;
    }
    function setActive(activeId) {
      sectionIds.forEach(function (id) {
        if (idToLink[id]) {
          idToLink[id].classList.toggle("onepage-active", id === activeId);
        }
      });
    }
    function onScroll() {
      var probe = window.scrollY + 150; // a little below the sticky navbar
      var current = sectionIds[0];
      sectionIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && topOf(el) <= probe) current = id;
      });
      // Near the very bottom, force the last section active.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sectionIds[sectionIds.length - 1];
      }
      setActive(current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  })();
</script>
