
const POPCOIN_API = {
  url: "https://popcoin-api.semenovilya0.workers.dev",

  async request(path, data = {}) {
    const tg = window.Telegram?.WebApp;
    const initData = tg?.initData;

    if (!initData) {
      throw new Error("Открой игру через Telegram");
    }

    const response = await fetch(this.url + path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...data,
        initData
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Ошибка сервера");
    }

    return result;
  },

  load() {
    return this.request("/player/load");
  },

  tap() {
    return this.request("/player/tap");
  },

  buy(item) {
    return this.request("/player/buy", { item });
  },

  bonus() {
    return this.request("/player/bonus");
  }
};

window.POPCOIN_API = POPCOIN_API;
