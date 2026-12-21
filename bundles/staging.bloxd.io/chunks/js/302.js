export const id = 302;
export const ids = [302];
export const modules = {
  41229: (EE, mE, XE) => {
    function uE() {
      return XE(41234)
    }

    function OE() {
      return XE(41240)
    }

    function pE(EE) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(EE)
    }
    XE.d(mE, {
      b: () => pE,
      f: () => uE,
      j: () => OE
    })
  },
  41234: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41240: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);