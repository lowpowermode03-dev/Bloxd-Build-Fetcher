export const id = 309;
export const ids = [309];
export const modules = {
  41596: (kk, mk, Gk) => {
    function Qk() {
      return Gk(41605)
    }

    function hk() {
      return Gk(41611)
    }

    function ck(kk) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
    }
    Gk.d(mk, {
      e: () => ck,
      i: () => Qk,
      m: () => hk
    })
  },
  41605: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41611: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);