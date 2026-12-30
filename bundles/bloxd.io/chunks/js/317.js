export const id = 317;
export const ids = [317];
export const modules = {
  42099: (mm, xm, Qm) => {
    function am() {
      return Qm(42103)
    }

    function Xm() {
      return Qm(42112)
    }

    function Om(mm) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
    }
    Qm.d(xm, {
      d: () => Om,
      h: () => am,
      i: () => Xm
    })
  },
  42103: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42112: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);