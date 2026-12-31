export const id = 332;
export const ids = [332];
export const modules = {
  45085: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      reportLowDroppedToClassic: () => nU,
      reportShaderPackCouldntRun: () => vU,
      reportShaderPackFailedInGame: () => AU,
      reportShaderPackSession: () => MU
    });
    var EU = aU(434),
      cU = aU(945),
      XU = aU(2044),
      dU = aU(2526),
      HU = aU(2056),
      sU = aU(43231),
      hU = aU(1274),
      DU = aU(43220);

    function vU(UU) {
      (0, dU.reportClientError)("matchmake_failed", UU, EU.l[EU.l.SHADER_PACK])
    }

    function AU() {
      vU("shaderPack:failedToCompile"), DU.shaderPackPage.loadActivePreset().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: pU
          } = await aU.e(204).then((() => aU(11259)));
          await pU(UU.presetCopy)
        } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: UU
          } = await Promise.resolve().then((() => aU(6617)));
          UU()
        }
      })).catch((UU => {
        console.error("Failed to turn off the shader pack preset", UU)
      }))
    }

    function nU() {
      vU("shaderPack:lowDroppedToClassic"), DU.shaderPackPage.loadActivePreset().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: pU
          } = await aU.e(204).then((() => aU(11259)));
          await pU(UU.presetCopy)
        } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: UU
          } = await Promise.resolve().then((() => aU(6617)));
          UU()
        }
      })).catch((UU => {
        console.error("Failed to turn off the Low WebGL2 dropped", UU)
      }))
    }
    async function MU(UU, pU) {
      var aU;
      const EU = null === (aU = await DU.shaderPackPage.preload()) || void 0 === aU ? void 0 : aU.listing,
        dU = (0, sU.e)();
      EU && null !== dU && await HU.e.reportShaderPackSession(UU, {
        packId: EU.packId,
        sourceHash: EU.sourceHash,
        game: (0, XU.f)(pU, cU.P, "other"),
        playSessionId: dU,
        visitSessionId: (0, hU.l)()
      })
    }
  },
  43231: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => VU,
      f: () => DU,
      g: () => bU,
      k: () => AU
    });
    var EU = aU(153),
      cU = aU(1177),
      XU = aU(1282),
      dU = aU(43);
    const HU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      sU = "playSessionGameNameWithVariation",
      hU = "wasMatchmakePlayer";

    function DU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
      (0, XU.i)(UU, HU)
    }

    function vU(UU, pU, aU) {
      const cU = (0, EU.Mb)(UU),
        XU = (0, EU.Mb)(pU),
        dU = (0, EU.Gb)(UU),
        HU = (0, EU.Gb)(pU);
      return !(cU !== XU || !aU) || cU === XU && dU === HU
    }

    function AU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).setItem(hU, !0)
    }

    function nU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).removeItem(hU)
    }

    function MU() {
      return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j).getItem(hU)
    }

    function KU(UU) {
      const pU = UU.getItem(sU);
      return "string" !== typeof pU ? null : pU
    }

    function VU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dU.j;
      return (0, XU.e)(UU, HU)
    }

    function bU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.j;
      const aU = (0, XU.e)(pU, HU),
        EU = KU(pU),
        hU = MU(pU);
      let DU;
      return DU = null !== aU && null !== EU && (0, XU.f)(pU, HU) && vU(EU, UU, hU) ? aU : (0, cU.d)(), (0, XU.j)(pU, HU, DU), pU.setItem(sU, UU), nU(pU), DU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);