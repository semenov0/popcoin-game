
const ENERGY = {
  max: 100,
  current: 100,
  restorePerSecond: 1,

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem("popcoin_energy"));

      if (saved) {
        this.max = saved.max || 100;
        this.current = saved.current ?? 100;
        this.restorePerSecond = saved.restorePerSecond || 1;

        const elapsed = Math.max(
          0,
          Math.floor((Date.now() - saved.time) / 1000)
        );

        this.current = Math.min(
          this.max,
          this.current + elapsed * this.restorePerSecond
        );
      }
    } catch (error) {
      console.log("Не удалось загрузить энергию");
    }
  },

  save() {
    localStorage.setItem("popcoin_energy", JSON.stringify({
      max: this.max,
      current: this.current,
      restorePerSecond: this.restorePerSecond,
      time: Date.now()
    }));
  },

  spend() {
    if (this.current <= 0) return false;

    this.current--;
    this.update();
    this.save();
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

    this.save();
  },

  start() {
    this.load();
    this.update();
    setInterval(() => this.restore(), 1000);
  }
};

ENERGY.start();
