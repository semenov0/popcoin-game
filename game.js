
const GAME = {
  score: Number(localStorage.getItem("popcoin_score")) || 0,
  clickPower: 1,

  update() {
    document.getElementById("score").textContent =
      this.score.toLocaleString("ru-RU");

    localStorage.setItem("popcoin_score", this.score);

    LEVELS.update(this.score);
    ENERGY.update();
  },

  showEffects() {
    const popcorn = document.getElementById("popcorn");
    const layer = document.getElementById("effects-layer");

    const rect = popcorn.getBoundingClientRect();
    const area = layer.getBoundingClientRect();

    const x = rect.left + rect.width / 2 - area.left;
    const y = rect.top + rect.height / 2 - area.top;

    // Всплывающие монеты
    const popup = document.createElement("div");
    popup.className = "tap-popup";
    popup.textContent = "+" + this.clickPower + " POP";
    popup.style.left = x + "px";
    popup.style.top = y + "px";
    layer.appendChild(popup);

    setTimeout(() => popup.remove(), 900);

    // Золотая вспышка
    const flash = document.createElement("div");
    flash.className = "pop-flash";
    flash.style.left = x + "px";
    flash.style.top = y + "px";
    layer.appendChild(flash);

    setTimeout(() => flash.remove(), 500);

    // Взрыв зёрен и искр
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

      particle.style.setProperty(
        "--dx",
        Math.cos(angle) * distance + "px"
      );

      particle.style.setProperty(
        "--dy",
        Math.sin(angle) * distance + "px"
      );

      particle.style.setProperty(
        "--size",
        (13 + Math.random() * 13) + "px"
      );

      particle.style.setProperty(
        "--delay",
        (Math.random() * 100) + "ms"
      );

      layer.appendChild(particle);
      setTimeout(() => particle.remove(), 1100);
    }
  },

  tap() {
    if (!ENERGY.spend()) {
      document.getElementById("energy-note").textContent =
        "⚡ Нет энергии! Подожди восстановления.";
      return;
    }

    document.getElementById("energy-note").textContent =
      "Энергия восстанавливается автоматически";

    this.score += this.clickPower;
    this.update();

    const popcorn = document.getElementById("popcorn");

    popcorn.classList.remove("bump");
    void popcorn.offsetWidth;
    popcorn.classList.add("bump");

    this.showEffects();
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
    document.getElementById("popcorn")
      .addEventListener("click", () => this.tap());

    document.querySelectorAll(".nav-button").forEach(button => {
      button.addEventListener("click", () => {
        this.switchScreen(button.dataset.screen);
      });
    });

    this.update();
    SHOP.render();
  }
};

GAME.start();
