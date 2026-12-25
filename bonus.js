
const BONUS = {
  reward: 100,

  today() {
    return new Date().toISOString().slice(0, 10);
  },

  async claim() {
    if (GAME.loading) return;

    const button = document.getElementById("bonus-button");
    button.disabled = true;

    try {
      const result = await POPCOIN_API.bonus();

      GAME.applyPlayer(result.player);

      alert("🎉 Поздравляем! +100 POP");
    } catch (error) {
      alert(
        error.message === "Bonus already claimed"
          ? "🎁 Ты уже забрал сегодняшний бонус!"
          : error.message
      );
    } finally {
      this.updateButton();
    }
  },

  updateButton(lastBonus) {
    const button = document.getElementById("bonus-button");

    if (lastBonus === undefined) {
      button.disabled = GAME.loading;
      return;
    }

    const claimed = lastBonus === this.today();

    button.disabled = claimed || GAME.loading;
    button.textContent = claimed
      ? "УЖЕ ПОЛУЧЕНО"
      : "ЗАБРАТЬ +100";
  },

  start() {
    document.getElementById("bonus-button")
      .addEventListener("click", () => this.claim());
  }
};

BONUS.start();
