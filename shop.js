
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

  applyPlayer(player) {
    if (!player) return;

    this.upgrades.find(x => x.id === "power").level =
      Number(player.power_level) || 0;

    this.upgrades.find(x => x.id === "battery").level =
      Number(player.battery_level) || 0;

    this.upgrades.find(x => x.id === "recharge").level =
      Number(player.recharge_level) || 0;

    GAME.clickPower = Number(player.click_power) || 1;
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
      button.disabled = GAME.loading;

      button.addEventListener("click", () => this.buy(item.id));

      element.append(info, button);
      container.appendChild(element);
    });
  },

  async buy(id) {
    const item = this.upgrades.find(x => x.id === id);
    if (!item || GAME.loading) return;

    try {
      const result = await POPCOIN_API.buy(id);

      GAME.applyPlayer(result.player);
      this.render();
    } catch (error) {
      alert(
        error.message === "Not enough POP"
          ? "Недостаточно POP для покупки!"
          : error.message
      );
    }
  }
};
