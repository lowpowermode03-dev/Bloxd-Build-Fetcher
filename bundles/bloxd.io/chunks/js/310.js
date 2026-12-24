export const id = 310;
export const ids = [310];
export const modules = {
  41730: (ii, ui, Ui) => {
    function ei() {
      return Ui(41735)
    }

    function Ri() {
      return Ui(41741)
    }

    function Wi(ii) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ii)
    }
    Ui.d(ui, {
      b: () => Wi,
      c: () => ei,
      e: () => Ri
    })
  },
  41735: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41741: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);