export const id = 311;
export const ids = [311];
export const modules = {
  42213: (ZZ, fZ, QZ) => {
    function aZ() {
      return QZ(42221)
    }

    function sZ() {
      return QZ(42230)
    }

    function GZ(ZZ) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
    }
    QZ.d(fZ, {
      c: () => GZ,
      g: () => aZ,
      h: () => sZ
    })
  },
  42221: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42230: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);