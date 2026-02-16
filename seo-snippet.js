// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.odddoctrine.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.odddoctrine.com","title_tag":"Video Production Vancouver & Storytelling | OddDOCTRINE","meta_description":"Vancouver video production company crafting unique storytelling solutions, demo reels, music videos and corporates with a stylish, contemporary approach."},{"page_url":"https://www.odddoctrine.com/about","title_tag":"Unique Storytelling Vancouver Production | OddDOCTRINE","meta_description":"Vancouver-based filmmakers blending acting, directing and film production experience to deliver compelling, original storytelling for screen projects."},{"page_url":"https://www.odddoctrine.com/demo-reels","title_tag":"Acting Demo Reels & Custom Demo Reel | OddDOCTRINE","meta_description":"Standout acting demo reels tailored to your strengths. Custom demo reel writing, filming and video editing services to showcase your authentic on-camera work."},{"page_url":"https://www.odddoctrine.com/corporates","title_tag":"Film Production Vancouver & Corporates | OddDOCTRINE","meta_description":"Corporate film production in Vancouver. Professional video services for brands, events and foundations, from concept to edit with cinematic storytelling."},{"page_url":"https://www.odddoctrine.com/testimonials","title_tag":"Professional Video Services Reviews | OddDOCTRINE","meta_description":"Testimonials from actors and brands who trust OddDOCTRINE for professional video services, demo reels and film production in Vancouver."},{"page_url":"https://www.odddoctrine.com/contact","title_tag":"Vancouver Video Company Contact | OddDOCTRINE","meta_description":"Contact our Vancouver video company for acting demo reels, corporate videos and creative video production and editing services."}],"keywords":["Video Production Vancouver","Storytelling Solutions","Acting Demo Reels","Film Production Vancouver","Video Editing Services","Custom Demo Reel","Vancouver Video Company","Creative Video Agency","Professional Video Services","Unique Storytelling Vancouver"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "VideoProduction",
  "@id": "https://www.odddoctrine.com/#organization",
  "name": "OddDOCTRINE",
  "url": "https://www.odddoctrine.com/",
  "description": "OddDOCTRINE is a Vancouver-based video production company that offers unique and contemporary solutions for all of your storytelling needs. Our stylish and distinct approach to content creation ensures that your project stands out from the crowd. We believe that storytelling is an essential part of any successful video production and we strive to create the best possible narrative for our clients.",
  "logo": {
    "@type": "ImageObject",
    "url": "https://static.wixstatic.com/media/19d97d_d2746149fed646e997cfb66cb2edb683%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/19d97d_d2746149fed646e997cfb66cb2edb683%7Emv2.jpg"
  },
  "image": [
    "https://static.wixstatic.com/media/19d97d_882cf96f14bd402fb8eacc733fb8e3fff000.jpg/v1/fill/w_978,h_549,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/19d97d_882cf96f14bd402fb8eacc733fb8e3fff000.jpg",
    "https://static.wixstatic.com/media/613676_6462b3ae850d4417aadf0c86fa480ac3~mv2.png/v1/fill/w_1920,h_1080,al_c/613676_6462b3ae850d4417aadf0c86fa480ac3~mv2.png"
  ],
  "areaServed": {
    "@type": "Place",
    "name": "Vancouver"
  },
  "sameAs": [
    "https://www.facebook.com/OddDoctrine",
    "https://www.instagram.com/odddoctrine/"
  ],
  "foundingYear": "2020",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "matt@odddoctrine.com"
    },
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "marnie@odddoctrine.com"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "OddDOCTRINE Video Production Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Actor Demo Reel Production",
          "url": "https://www.odddoctrine.com/demo-reels",
          "description": "Personalized actor demo reels including consultation, custom written scenes, on-location filming, and full post-production with editing, color grading, and sound mixing."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Corporate Video Production",
          "url": "https://www.odddoctrine.com/corporates",
          "description": "Corporate and branded video production for companies and organizations, including commercials, branded content, and documentary-style projects."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
