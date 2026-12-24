
const BONUS = {
  reward: 100,

  today() {
    return new Date().toLocaleDateString("en-CA");
  },

  claim() {
    const lastClaim = localStorage.getItem("popcoin_last_bonus");

    if (lastClaim === this.today()) {
      alert("🎁 Ты уже забрал сегодняшний бонус!");
      return;
    }

    GAME.score += this.reward;

    localStorage.setItem("popcoin_last_bonus", this.today());

    GAME.update();
    this.updateButton();

    alert("🎉 Поздравляем! +100 POP");
  },

  updateButton() {
    const button = document.getElementById("bonus-button");
    const claimed = localStorage.getItem("popcoin_last_bonus") === this.today();

    button.disabled = claimed;
    button.textContent = claimed ? "УЖЕ ПОЛУЧЕНО" : "ЗАБРАТЬ +100";
  },

  start() {
    document.getElementById("bonus-button")
      .addEventListener("click", () => this.claim());

    this.updateButton();
  }
};

BONUS.start();
