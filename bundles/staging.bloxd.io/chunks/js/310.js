export const id = 310;
export const ids = [310];
export const modules = {
  41778: (tt, rt, Bt) => {
    function kt() {
      return Bt(41784)
    }

    function St() {
      return Bt(41788)
    }

    function Nt(tt) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
    }
    Bt.d(rt, {
      e: () => Nt,
      h: () => kt,
      l: () => St
    })
  },
  41784: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41788: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);