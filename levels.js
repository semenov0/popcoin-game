
const LEVELS = {
  xpPerLevel: 100,

  getLevel(score) {
    return Math.floor(score / this.xpPerLevel) + 1;
  },

  getProgress(score) {
    return score % this.xpPerLevel;
  },

  update(score) {
    const level = this.getLevel(score);
    const progress = this.getProgress(score);

    document.getElementById("level").textContent = level;
    document.getElementById("xp-fill").style.width =
      progress + "%";

    document.getElementById("xp-text").textContent =
      progress + " / 100 XP";
  }
};
