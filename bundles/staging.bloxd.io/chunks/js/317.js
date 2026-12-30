export const id = 317;
export const ids = [317];
export const modules = {
  42479: (DD, ED, aD) => {
    function cD() {
      return aD(42483)
    }

    function mD() {
      return aD(42487)
    }

    function kD(DD) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(DD)
    }
    aD.d(ED, {
      d: () => kD,
      e: () => cD,
      h: () => mD
    })
  },
  42483: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42487: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);