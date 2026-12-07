        const presenceEl = document.getElementById("presence");
        const TYPES = ["Playing", "Streaming", "Listening to", "Watching", "", "Competing in"];

        const cards = new Map();

        function fillCard(card, a) {
          card.replaceChildren();
          const art = document.createElement("div");
          art.className = "rpc-art";
          if (a.largeImage && a.largeImage.startsWith("https://")) {
            const img = document.createElement("img");
            img.src = a.largeImage;
            img.alt = "largeImage";
            art.appendChild(img);
            if (a.smallImage && a.smallImage.startsWith("https://")) {
              const img = document.createElement("img");
              img.className = "rpc-small";
              img.src = a.smallImage;
              img.alt = "smallImage";
              art.appendChild(img);
            }
            card.appendChild(art);
          }
          const text = document.createElement("div");
          const add = (cls, t) => {
            if (!t) return;
            const d = document.createElement("div");
            d.className = cls;
            d.textContent = t;
            text.appendChild(d);
          };
          add("rpc-name", `${TYPES[a.type] ?? ""} ${a.name}`.trim());
          add("rpc-line rpc-line--details", a.details);
          add("rpc-line rpc-line--state", a.state);
          add("rpc-line rpc-line--album", a.album);
          card.appendChild(text);
        }

        function renderPresence(activities) {
          const seen = new Set();

          activities.forEach((a, i) => {
            const key = `${a.type}|${a.name}`;
            seen.add(key);
            const existing = cards.get(key);

            if (existing) {
              fillCard(existing, a);
            } else {
              const card = document.createElement("div");
              card.className = "rpc";
              card.style.animationDelay = `${0.1 + i * 0.1}s`;
              fillCard(card, a);
              presenceEl.appendChild(card);
              cards.set(key, card);
            }
          });

          for (const [key, card] of cards) {
            if (!seen.has(key)) {
              cards.delete(key);
              card.style.animationDelay = "0s";
              card.classList.add("rpc-out");
              card.addEventListener("animationend", () => card.remove(), { once: true });
            }
          }
        }

        async function loadPresence() {
          if (document.hidden) return;
          try {
            const res = await fetch(
              "https://instructively-hushful-cinda.ngrok-free.dev/api/my-presence",
              {
                headers: {
                  "ngrok-skip-browser-warning": "true",
                  "x-requested-with": "TheLunarArchive-Dashboard",
                },
              },
            );
            if (!res.ok) throw new Error(res.status);
            const { activities } = await res.json();
            renderPresence(activities);
          } catch (e) {
            renderPresence([]);
          }
        }

        loadPresence();
        setInterval(loadPresence, 10000);