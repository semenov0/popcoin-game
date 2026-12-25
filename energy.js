
const ENERGY = {
  max: 100,
  current: 100,
  restorePerSecond: 1,
  lastSyncAt: Math.floor(Date.now() / 1000),
  timer: null,

  update() {
    const text = document.getElementById("energy-text");
    const fill = document.getElementById("energy-fill");

    if (!text || !fill) return;

    text.textContent = Math.floor(this.current) + " / " + this.max;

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

    this.lastSyncAt =
      Number(player.energy_updated_at) ||
      Math.floor(Date.now() / 1000);

    this.update();
  },

  startVisualTimer() {
    if (this.timer) clearInterval(this.timer);

    this.timer = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const elapsed = Math.max(0, now - this.lastSyncAt);

      this.updateDisplay(elapsed);
    }, 1000);
  },

  updateDisplay(elapsed) {
    const displayedEnergy = Math.min(
      this.max,
      this.current + elapsed * this.restorePerSecond
    );

    const text = document.getElementById("energy-text");
    const fill = document.getElementById("energy-fill");

    if (!text || !fill) return;

    text.textContent =
      Math.floor(displayedEnergy) + " / " + this.max;

    fill.style.width =
      (displayedEnergy / this.max * 100) + "%";
  }
};

ENERGY.startVisualTimer();
