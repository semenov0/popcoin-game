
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

  tap() {
    if (!ENERGY.spend()) {
      document.getElementById("energy-note").textContent =
        "⚡ Нет энергии! Подожди восстановления.";
      return;
    }

    this.score += this.clickPower;
    this.update();

    const popcorn = document.getElementById("popcorn");

    popcorn.classList.remove("bump");
    void popcorn.offsetWidth;
    popcorn.classList.add("bump");

    const popup = document.createElement("div");
    popup.className = "tap-popup";
    popup.textContent = "+" + this.clickPower + " POP";
    popcorn.parentElement.appendChild(popup);

    setTimeout(() => popup.remove(), 700);
  },

  start() {
    document.getElementById("popcorn")
      .addEventListener("click", () => this.tap());

    this.update();
    SHOP.render();
  }
};

GAME.start();
