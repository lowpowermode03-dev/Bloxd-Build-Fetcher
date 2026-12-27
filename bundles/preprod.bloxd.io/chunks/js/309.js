export const id = 309;
export const ids = [309];
export const modules = {
  42114: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      rasterNametag: () => pZ
    });
    var aZ = QZ(42120),
      sZ = QZ(42129),
      GZ = QZ(42205);
    async function pZ(ZZ) {
      var fZ;
      await GZ.l.load();
      const QZ = {
          name: ZZ.name,
          info: null,
          colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
          ranks: ZZ.ranks,
          effects: [],
          health: null,
          lg: null,
          hideNameSeed: null,
          player: !ZZ.isYou && void 0 === ZZ.relation
        },
        pZ = document.createElement("canvas");
      pZ.getContext("2d", {
        willReadFrequently: !0
      });
      const [yZ, rZ] = (0, sZ.b)((0, sZ.f)(aZ.c.Nametag, QZ), pZ, !0);
      return 0 === yZ || 0 === rZ ? null : {
        src: pZ.toDataURL("image/png"),
        width: yZ,
        height: rZ
      }
    }
  },
  42131: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ, QZ) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ZZ, fZ).getContext("2d", QZ);
      const aZ = document.createElement("canvas");
      return aZ.width = ZZ, aZ.height = fZ, aZ.getContext("2d", QZ)
    }

    function sZ(ZZ, fZ) {
      return ZZ.getContext("2d", fZ)
    }
    QZ.d(fZ, {
      c: () => sZ,
      d: () => aZ
    })
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);