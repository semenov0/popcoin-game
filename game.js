
const GAME = {
  score: 0,
  clickPower: 1,
  loading: true,
  lastBonus: null,

  update() {
    document.getElementById("score").textContent =
      this.score.toLocaleString("ru-RU");

    if (typeof LEVELS !== "undefined") {
      LEVELS.update(this.score);
    }

    ENERGY.update();
  },

  applyPlayer(player) {
    if (!player) return;

    this.score = Number(player.score) || 0;
    this.clickPower = Number(player.click_power) || 1;
    this.lastBonus = player.last_bonus || null;

    ENERGY.applyPlayer(player);

    if (typeof SHOP !== "undefined") {
      SHOP.applyPlayer(player);
    }

    this.update();

    if (typeof BONUS !== "undefined") {
      BONUS.updateButton(this.lastBonus);
    }
  },

  async load() {
    try {
      const result = await POPCOIN_API.load();

      if (result.player) {
        this.applyPlayer(result.player);
      } else {
        this.applyPlayer({
          score: 0,
          click_power: 1,
          energy: 100,
          battery_level: 0,
          recharge_level: 0,
          power_level: 0,
          last_bonus: null
        });
      }
    } catch (error) {
      alert("Не удалось загрузить игру: " + error.message);
    } finally {
      this.loading = false;

      if (typeof BONUS !== "undefined") {
        BONUS.updateButton(this.lastBonus);
      }

      if (typeof SHOP !== "undefined") {
        SHOP.render();
      }
    }
  },

  async tap() {
    if (this.loading) return;

    try {
      const result = await POPCOIN_API.tap();

      this.applyPlayer(result.player);
      this.showEffects();

      const popcorn = document.getElementById("popcorn");
      popcorn.classList.remove("bump");
      void popcorn.offsetWidth;
      popcorn.classList.add("bump");

    } catch (error) {
      document.getElementById("energy-note").textContent =
        error.message === "No energy"
          ? "⚡ Нет энергии! Подожди восстановления."
          : error.message;
    }
  },

  showEffects() {
    const popcorn = document.getElementById("popcorn");
    const layer = document.getElementById("effects-layer");

    const rect = popcorn.getBoundingClientRect();
    const area = layer.getBoundingClientRect();

    const x = rect.left + rect.width / 2 - area.left;
    const y = rect.top + rect.height / 2 - area.top;

    const popup = document.createElement("div");
    popup.className = "tap-popup";
    popup.textContent = "+" + this.clickPower + " POP";
    popup.style.left = x + "px";
    popup.style.top = y + "px";
    layer.appendChild(popup);

    setTimeout(() => popup.remove(), 900);

    const particles = ["🌽", "🍿", "✨", "🟡", "🌟"];

    for (let i = 0; i < 28; i++) {
      const particle = document.createElement("span");
      particle.className = "popcorn-particle";

      particle.textContent =
        particles[Math.floor(Math.random() * particles.length)];

      const angle = Math.random() * Math.PI * 2;
      const distance = 75 + Math.random() * 105;

      particle.style.left = x + "px";
      particle.style.top = y + "px";

      particle.style.setProperty("--dx", Math.cos(angle) * distance + "px");
      particle.style.setProperty("--dy", Math.sin(angle) * distance + "px");
      particle.style.setProperty("--size", (13 + Math.random() * 13) + "px");
      particle.style.setProperty("--delay", (Math.random() * 100) + "ms");

      layer.appendChild(particle);
      setTimeout(() => particle.remove(), 1100);
    }
  },

  switchScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
      screen.classList.toggle("active", screen.id === screenId);
    });

    document.querySelectorAll(".nav-button").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.screen === screenId
      );
    });

    if (screenId === "shop-screen") {
      SHOP.render();
    }
  },

  start() {
    const tg = window.Telegram?.WebApp;

    tg?.ready();
    tg?.expand();

    document.getElementById("popcorn")
      .addEventListener("click", () => this.tap());

    document.querySelectorAll(".nav-button").forEach(button => {
      button.addEventListener("click", () => {
        this.switchScreen(button.dataset.screen);
      });
    });

    this.load();
  }
};

GAME.start();
