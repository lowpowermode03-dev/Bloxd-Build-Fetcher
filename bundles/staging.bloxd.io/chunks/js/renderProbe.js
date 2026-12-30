export const id = 69;
export const ids = [69];
export const modules = {
  56114: (KK, wK, iK) => {
    iK.d(wK, {
      startRenderProbe: () => UK
    });
    var pK = iK(432),
      aK = iK(7529),
      AK = iK(2373),
      XK = iK(7649);
    const VK = 1e3,
      rK = 36e5,
      QK = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function WK(KK, wK, iK) {
      var aK, AK;
      return `${KK}; ${iK?`os ${iK.os}, gpu ${null!==(aK=iK.gpuFamily)&&void 0!==aK?aK:"unknown"} ${null!==(AK=iK.gpuModel)&&void 0!==AK?AK:"unknown"}`:"device unknown"}, version ${pK.b}; ${wK}`
    }

    function UK(KK) {
      var wK;
      const iK = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.backend) && void 0 !== wK ? wK : "none";
      if ("webgl" !== iK) {
        const KK = (0, XK.f)();
        for (const {
            field: wK
          }
          of QK) delete KK[wK];
        return void(0, AK.l)("renderprobe", `decode and particle probes not run: the renderer is ${iK}, and they read WebGL2's draws`)
      }
      const pK = (0, XK.f)();
      for (const {
          field: UK,
          name: vK
        }
        of QK)(0, XK.h)(pK, UK, ["1", "pending"], rK, VK).then((KK => {
        void 0 !== KK && (0, AK.l)("renderprobe", WK(vK, KK, (0, aK.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);