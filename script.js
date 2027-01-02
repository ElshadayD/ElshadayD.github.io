
      const $ = (i) => document.getElementById(i),
        r = document.documentElement,
        n = $("nav");
      r.classList.add("js");
      function theme(t) {
        r.dataset.theme = t;
        $("theme").textContent = t == "dark" ? "☀️" : "🌙";
      }
      let t = "light";
      try {
        t = localStorage.getItem("theme-v4") || t;
      } catch (e) {}
      theme(t);
      $("theme").onclick = () => {
        const x = r.dataset.theme == "dark" ? "light" : "dark";
        theme(x);
        try {
          localStorage.setItem("theme-v4", x);
        } catch (e) {}
      };
      $("menu").onclick = () =>
        $("menu").setAttribute("aria-expanded", n.classList.toggle("open"));
      const head = document.querySelector("header");
      const fit = () => {
        if (!n.classList.contains("open"))
          r.style.setProperty("--head", head.offsetHeight + "px");
      };
      addEventListener("resize", fit);
      fit();
      const page = document.querySelector("main>section").id;
      n.querySelectorAll("a").forEach((a) =>
        a.classList.toggle("on", a.dataset.page == page),
      );
      n.onclick = (e) => {
        if (e.target.closest("a")) {
          n.classList.remove("open");
          $("menu").setAttribute("aria-expanded", false);
        }
      };

      const g = document.querySelector("#projects .grid");
      if (g) {
      // Normalize each card's action area before measuring the carousel.
      g.querySelectorAll(":scope > .card").forEach((card) => {
        const repo = [...card.children].find(
          (el) => el.tagName === "A" && !el.classList.contains("btn"),
        );
        const model = [...card.children].find((el) => el.classList.contains("go"));
        if (!repo && !model) return;
        const actions = document.createElement("div");
        actions.className = "project-actions";
        if (repo) {
          repo.classList.add("repo-action");
          actions.append(repo);
        } else {
          const spacer = document.createElement("span");
          spacer.className = "action-placeholder";
          spacer.textContent = "Explore repository";
          actions.append(spacer);
        }
        if (model) {
          actions.append(model);
        } else {
          const spacer = document.createElement("span");
          spacer.className = "action-placeholder";
          spacer.textContent = "Use model";
          actions.append(spacer);
        }
        card.append(actions);
      });
      const carousel = document.createElement("div");
      carousel.className = "project-carousel";
      const prev = document.createElement("button");
      prev.className = "carousel-arrow prev";
      prev.type = "button";
      prev.setAttribute("aria-label", "Show previous project");
      prev.textContent = "‹";
      const next = document.createElement("button");
      next.className = "carousel-arrow next";
      next.type = "button";
      next.setAttribute("aria-label", "Show next project");
      next.textContent = "›";
      const count = document.createElement("div");
      count.className = "project-count";
      count.setAttribute("aria-live", "polite");
      g.parentNode.insertBefore(carousel, g);
      carousel.append(prev, g, next);
      carousel.after(count);

      const cards = () => [...g.querySelectorAll(".card:not([hidden])")];
      const metrics = () => {
        const first = cards()[0];
        if (!first) return { step: 1, visible: 1, max: 0 };
        const gap = parseFloat(getComputedStyle(g).columnGap) || 0;
        const step = first.getBoundingClientRect().width + gap;
        const visible = Math.max(1, Math.floor((g.clientWidth + gap + 1) / step));
        return { step, visible, max: Math.max(0, cards().length - visible) };
      };
      const updateProjectArrows = () => {
        const { step, visible, max } = metrics();
        const index = Math.min(max, Math.max(0, Math.round(g.scrollLeft / step)));
        prev.disabled = index <= 0;
        next.disabled = index >= max;
        const total = cards().length;
        count.textContent = total
          ? `${index + 1}–${Math.min(total, index + visible)} of ${total} projects`
          : "No projects to show";
      };
      const move = (direction) => {
        const { step, max } = metrics();
        const index = Math.min(max, Math.max(0, Math.round(g.scrollLeft / step)));
        g.scrollTo({ left: (index + direction) * step, behavior: "smooth" });
      };
      prev.addEventListener("click", () => move(-1));
      next.addEventListener("click", () => move(1));
      g.addEventListener("scroll", updateProjectArrows, { passive: true });
      window.addEventListener("resize", updateProjectArrows);
      if ("ResizeObserver" in window) new ResizeObserver(updateProjectArrows).observe(g);
      requestAnimationFrame(updateProjectArrows);

      }

      const q = (s) => document.querySelector(s);
      if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
        const w = [
            "AI Researcher",
            "Natural Language Processing",
            "Speech Recognition",
            "Machine Learning for African Languages",
          ],
          o = q("#typed");
        let i = 0,
          c = 0,
          d = 1;
        o && (function type() {
          c += d;
          o.textContent = w[i].slice(0, c);
          let ms = d > 0 ? 70 : 35;
          if (c == w[i].length) {
            d = -1;
            ms = 1800;
          } else if (!c) {
            d = 1;
            i = (i + 1) % w.length;
          }
          setTimeout(type, ms);
        })();
        const cv = document.body.appendChild(document.createElement("canvas")),
          x = cv.getContext("2d"),
          size = () => {
            cv.width = innerWidth;
            cv.height = innerHeight;
          };
        size();
        addEventListener("resize", size);
        const P = Array.from({ length: 50 }, () => [
          Math.random() * innerWidth,
          Math.random() * innerHeight,
          Math.random() - 0.5,
          Math.random() - 0.5,
        ]);
        (function draw() {
          x.clearRect(0, 0, cv.width, cv.height);
          x.fillStyle = x.strokeStyle = "#5fae8d";
          P.forEach((a, j) => {
            a[0] = (a[0] + a[2] * 0.4 + cv.width) % cv.width;
            a[1] = (a[1] + a[3] * 0.4 + cv.height) % cv.height;
            x.globalAlpha = 0.5;
            x.fillRect(a[0], a[1], 2, 2);
            P.slice(j + 1).forEach((b) => {
              const l = Math.hypot(a[0] - b[0], a[1] - b[1]);
              if (l < 120) {
                x.globalAlpha = (1 - l / 120) * 0.3;
                x.beginPath();
                x.moveTo(a[0], a[1]);
                x.lineTo(b[0], b[1]);
                x.stroke();
              }
            });
          });
          requestAnimationFrame(draw);
        })();
      }



      const INFO = {
        DubStudio: [
          "DubStudio is an Amharic voice studio that turns an English video into an Amharic dubbed version and shows both side by side.",
          [
            "Prepares the audio from the video",
            "Transcribes the English speech",
            "Translates the text into Amharic",
            "Generates an Amharic voice",
            "Matches the timing to the original",
            "Creates the final dubbed video",
          ],
        ],
        "Pseudo Labeler": [
          "Pseudo Labeler turns YouTube videos into speech-recognition datasets in any language. It collects videos, extracts clean audio, cuts short clips at natural pauses, transcribes them with Whisper, lets you correct the text, and exports training-ready packages. A FastAPI backend runs the pipeline in the background while a React interface guides each step.",
          [
            "Collect videos from a YouTube channel, playlist or single link",
            "Extract 16 kHz mono audio and cut 2–30 s clips at natural pauses",
            "Transcribe with any Whisper model: built-in, from Hugging Face, or uploaded from your computer",
            "Edit transcripts with waveform playback and auto-saving corrections",
            "Detect and remove silent clips, and validate everything before export",
            "Export CSV, JSON, JSONL, TXT, WAV + manifest, or Hugging Face datasets",
            "Accounts with private projects you can create, duplicate, reset or delete",
          ],
        ],
        SimCLR: [
          "Tests whether a ResNet-50 pretrained with SimCLR on everyday images (CIFAR-100) can classify chest X-rays. The repository also includes a demo app that predicts normal or pneumonia and shows a heatmap. It is a research demo, not for clinical use.",
          [
            "Fine-tuning the last block on X-rays: 84.29% test accuracy, pneumonia recall 0.99, normal recall 0.58",
            "Linear evaluation on X-rays: 80.45% test accuracy",
            "Linear evaluation on cats and dogs, for comparison: 80.93% test accuracy",
          ],
        ],
        "Multilingual ASR": [
          "Ongoing research on training speech recognition models for seven Ethiopian languages with limited computing resources, comparing multilingual and sequential fine-tuning.",
          [],
        ],
        "Amharic Entity Intelligence & Relationship Discovery": [
          "This app goes beyond tagging names in Amharic text. It shows who and what appears in a set of documents, where, and how they are connected. It runs on my Amharic-NER model from Hugging Face, with a FastAPI backend and a React frontend. It is a research demo, so results should be checked.",
          [
            "Finds people, organizations, locations and dates",
            "Collects every mention across documents, with counts, confidence and context",
            "Links entities that appear in the same document and ranks the strongest links",
            "Shows an interactive graph you can drag and filter by type",
            "Highlights entities in each document and finds similar documents",
            "Summarizes top entities, types, locations and mentions per document",
            "Exports to CSV, JSON and GraphML (for Gephi, yEd or Cytoscape)",
          ],
        ],
      };
      const pd = document.body.appendChild(document.createElement("dialog"));
      pd.id = "info";
      pd.innerHTML =
        '<form method="dialog"><button>✕ Close</button></form><h3></h3><p></p><ul></ul><a class="l" target="_blank" rel="noopener">View repository</a><div class="gallery"></div>';
      document.querySelectorAll("#projects .card").forEach((c) => {
        const t = c.querySelector("h3").textContent,
          k = Object.keys(INFO).find((k) => t.includes(k));
        if (!k) return;
        c.tabIndex = 0;
        c.classList.add("open-card");
        c.setAttribute("aria-haspopup", "dialog");
        const open = () => {
          const [s, l] = INFO[k],
            a = c.querySelector("a"),
            o = pd.querySelector("a");
          pd.querySelector("h3").textContent = t;
          pd.querySelector("p").textContent = s;
          pd.querySelector("ul").replaceChildren(
            ...l.map((x) =>
              Object.assign(document.createElement("li"), { textContent: x }),
            ),
          );
          o.hidden = !a;
          if (a) o.href = a.href;
          const gl = pd.querySelector(".gallery"),
            tp = c.querySelector(".shots");
          gl.replaceChildren(...(tp ? [tp.content.cloneNode(true)] : []));
          const cov = gl.querySelector("[data-cover]");
          if (cov) cov.src = c.querySelector(".cover").src;
          pd.classList.toggle("wide", !!tp);
          pd.showModal();
          pd.scrollTop = 0;
        };
        c.onclick = (e) => {
          if (!e.target.closest("a")) open();
        };
        c.onkeydown = (e) => {
          if (e.target == c && (e.key == "Enter" || e.key == " ")) {
            e.preventDefault();
            open();
          }
        };
      });
      pd.onclick = (e) => {
        if (e.target == pd) pd.close();
      };
      addEventListener("hashchange", () => pd.close());
    