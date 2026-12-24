
const ENERGY = {
  max: 100,
  current: 100,
  restorePerSecond: 1,

  spend() {
    if (this.current <= 0) return false;

    this.current--;
    this.update();
    return true;
  },

  update() {
    const text = document.getElementById("energy-text");
    const fill = document.getElementById("energy-fill");

    text.textContent = this.current + " / " + this.max;
    fill.style.width = (this.current / this.max * 100) + "%";
  },

  restore() {
    if (this.current < this.max) {
      this.current = Math.min(
        this.max,
        this.current + this.restorePerSecond
      );
      this.update();
    }
  },

  start() {
    this.update();
    setInterval(() => this.restore(), 1000);
  }
};

ENERGY.start();
