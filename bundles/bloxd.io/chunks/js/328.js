export const id = 328;
export const ids = [328];
export const modules = {
  44576: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      reportLowDroppedToClassic: () => sK,
      reportShaderPackCouldntRun: () => UK,
      reportShaderPackFailedInGame: () => vK,
      reportShaderPackSession: () => jK
    });
    var pK = iK(414),
      aK = iK(857),
      AK = iK(2011),
      XK = iK(2512),
      VK = iK(2018),
      rK = iK(42668),
      QK = iK(1193),
      WK = iK(42657);

    function UK(KK) {
      (0, XK.reportClientError)("matchmake_failed", KK, pK.m[pK.m.SHADER_PACK])
    }

    function vK() {
      UK("shaderPack:failedToCompile"), WK.shaderPackPage.loadActivePreset().then((async KK => {
        if (null !== KK && void 0 !== KK && KK.presetCopy) {
          const {
            turnOffFailedPreset: wK
          } = await iK.e(202).then((() => iK(11228)));
          await wK(KK.presetCopy)
        } else if (null !== KK && void 0 !== KK && KK.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: KK
          } = await Promise.resolve().then((() => iK(6471)));
          KK()
        }
      })).catch((KK => {
        console.error("Failed to turn off the shader pack preset", KK)
      }))
    }

    function sK() {
      UK("shaderPack:lowDroppedToClassic"), WK.shaderPackPage.loadActivePreset().then((async KK => {
        if (null !== KK && void 0 !== KK && KK.presetCopy) {
          const {
            turnOffFailedPreset: wK
          } = await iK.e(202).then((() => iK(11228)));
          await wK(KK.presetCopy)
        } else if (null !== KK && void 0 !== KK && KK.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: KK
          } = await Promise.resolve().then((() => iK(6471)));
          KK()
        }
      })).catch((KK => {
        console.error("Failed to turn off the Low WebGL2 dropped", KK)
      }))
    }
    async function jK(KK, wK) {
      var iK;
      const pK = null === (iK = await WK.shaderPackPage.preload()) || void 0 === iK ? void 0 : iK.listing,
        XK = (0, rK.b)();
      pK && null !== XK && await VK.e.reportShaderPackSession(KK, {
        packId: pK.packId,
        sourceHash: pK.sourceHash,
        game: (0, AK.g)(wK, aK.I, "other"),
        playSessionId: XK,
        visitSessionId: (0, QK.m)()
      })
    }
  },
  42668: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      f: () => WK,
      g: () => sK,
      h: () => UK
    });
    var pK = iK(146),
      aK = iK(1105),
      AK = iK(1197),
      XK = iK(36);
    const VK = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rK = "playSessionGameNameWithVariation",
      QK = "wasMatchmakePlayer";

    function WK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g;
      (0, AK.j)(KK, VK)
    }

    function UK() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).setItem(QK, !0)
    }

    function vK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g;
      return (0, AK.c)(KK, VK)
    }

    function sK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XK.g;
      const iK = (0, AK.c)(wK, VK),
        WK = function(KK) {
          const wK = KK.getItem(rK);
          return "string" !== typeof wK ? null : wK
        }(wK),
        UK = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).getItem(QK)
        }(wK);
      let vK;
      return vK = null !== iK && null !== WK && (0, AK.f)(wK, VK) && function(KK, wK, iK) {
          const aK = (0, pK.yb)(KK),
            AK = (0, pK.yb)(wK),
            XK = (0, pK.tb)(KK),
            VK = (0, pK.tb)(wK);
          return !(aK !== AK || !iK) || aK === AK && XK === VK
        }(WK, KK, UK) ? iK : (0, aK.d)(), (0, AK.n)(wK, VK, vK), wK.setItem(rK, KK),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XK.g).removeItem(QK)
        }(wK), vK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);