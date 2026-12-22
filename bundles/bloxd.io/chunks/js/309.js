export const id = 309;
export const ids = [309];
export const modules = {
  41715: (FF, LF, yF) => {
    function EF() {
      return yF(41718)
    }

    function VF() {
      return yF(41721)
    }

    function UF(FF) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(FF)
    }
    yF.d(LF, {
      d: () => UF,
      e: () => EF,
      h: () => VF
    })
  },
  41718: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41721: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);