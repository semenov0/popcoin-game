
const SHOP = {
  upgrades: [
    {
      id: "power",
      name: "💪 Сильный хлопок",
      description: "+1 POP за каждое нажатие",
      price: 100,
      level: 0
    },
    {
      id: "battery",
      name: "⚡ Большая батарея",
      description: "+50 к максимальной энергии",
      price: 200,
      level: 0
    },
    {
      id: "recharge",
      name: "🔋 Быстрая зарядка",
      description: "+1 энергия в секунду",
      price: 300,
      level: 0
    }
  ],

  load() {
    try {
      const saved = JSON.parse(
        localStorage.getItem("popcoin_upgrades")
      );

      if (saved) {
        this.upgrades.forEach(item => {
          item.level = Math.max(0, Number(saved[item.id]) || 0);
        });
      }
    } catch (error) {
      console.log("Не удалось загрузить улучшения");
    }

    GAME.clickPower =
      1 + this.upgrades.find(x => x.id === "power").level;

    ENERGY.max =
      100 + this.upgrades.find(x => x.id === "battery").level * 50;

    ENERGY.restorePerSecond =
      1 + this.upgrades.find(x => x.id === "recharge").level;

    ENERGY.current = Math.min(ENERGY.current, ENERGY.max);

    ENERGY.update();
    ENERGY.save();
  },

  save() {
    const data = {};

    this.upgrades.forEach(item => {
      data[item.id] = item.level;
    });

    localStorage.setItem("popcoin_upgrades", JSON.stringify(data));
  },

  render() {
    const container = document.getElementById("shop-items");
    container.innerHTML = "";

    this.upgrades.forEach(item => {
      const element = document.createElement("div");
      element.className = "shop-item";

      const info = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = item.name + " · Ур. " + item.level;

      const description = document.createElement("p");
      description.textContent = item.description;

      info.append(name, description);

      const button = document.createElement("button");
      button.textContent = item.price + " POP";
      button.addEventListener("click", () => this.buy(item.id));

      element.append(info, button);
      container.appendChild(element);
    });
  },

  buy(id) {
    const item = this.upgrades.find(x => x.id === id);

    if (!item || GAME.score < item.price) return;

    GAME.score -= item.price;
    item.level++;

    if (id === "power") {
      GAME.clickPower++;
    }

    if (id === "battery") {
      ENERGY.max += 50;
      ENERGY.current += 50;
    }

    if (id === "recharge") {
      ENERGY.restorePerSecond++;
    }

    this.save();
    ENERGY.update();
    ENERGY.save();

    GAME.update();
    this.render();
  }
};
