
const ENERGY = {
  max: 100,
  current: 100,
  restorePerSecond: 1,

  update() {
    const text = document.getElementById("energy-text");
    const fill = document.getElementById("energy-fill");

    if (!text || !fill) return;

    text.textContent = this.current + " / " + this.max;
    fill.style.width =
      (this.current / this.max * 100) + "%";
  },

  applyPlayer(player) {
    if (!player) return;

    this.max =
      100 + Number(player.battery_level || 0) * 50;

    this.current = Number(player.energy ?? 100);

    this.restorePerSecond =
      1 + Number(player.recharge_level || 0);

    this.update();
  }
};
