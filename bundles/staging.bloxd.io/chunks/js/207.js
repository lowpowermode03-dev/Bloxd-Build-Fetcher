export const id = 207;
export const ids = [206, 207, 210];
export const modules = {
  11236: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      forgetOwnShaderPack: () => qK,
      forgetShaderPackActiveHint: () => OK,
      isOtherApiVersion: () => CK,
      isShaderPackActive: () => NK,
      loadOwnShaderPack: () => YK,
      pageShaderPackValidationVersion: () => DK,
      reconcileStoredShaderPackHint: () => MK,
      removeShaderPack: () => HK,
      removeShaderPackIf: () => hK,
      replaceShaderPack: () => gK,
      restoreOwnShaderPack: () => uK,
      saveShaderPack: () => cK,
      shaderPackNeedsCheck: () => JK,
      storedPackOutcome: () => bK,
      storedShaderPackFiles: () => jK,
      switchShaderPack: () => PK,
      toStoredShaderPack: () => sK
    });
    var pK = iK(8877),
      aK = iK(8871),
      AK = iK(36),
      XK = iK(6479),
      VK = iK(1055),
      rK = iK(6438),
      QK = iK(11239),
      WK = iK(11216);
    const UK = "shaderPackOwn";
    let vK = null;

    function sK(KK, wK, iK) {
      return {
        manifest: KK.manifest,
        files: (0, pK.x)(KK.files),
        validation: wK,
        ...iK && {
          listing: iK
        }
      }
    }

    function jK(KK) {
      return Object.keys(KK.files).map((wK => ({
        path: wK,
        source: KK.files[wK]
      })))
    }
    let tK = Promise.resolve();

    function RK(KK) {
      const wK = tK.then(KK);
      return tK = wK.catch((() => {})), wK
    }

    function cK(KK, wK) {
      return RK((async () => {
        const iK = await IK(KK, wK);
        return iK && void 0 === KK.preset && await AK.c.removeItem(UK), iK
      }))
    }

    function PK(KK, wK) {
      return RK((async () => {
        const iK = await (0, QK.g)(!0);
        return !(null !== iK && void 0 === iK.preset && !await AK.c.setItem(UK, iK)) && (null === KK ? (await LK(), !0) : IK(KK, wK))
      }))
    }

    function uK(KK) {
      return RK((async () => {
        var wK;
        const iK = null !== (wK = await AK.c.getItem(UK)) && void 0 !== wK ? wK : null;
        return null !== iK && await IK(iK, KK) ? (await AK.c.removeItem(UK), iK) : null
      }))
    }
    async function YK() {
      var KK;
      return null !== (KK = await AK.c.getItem(UK)) && void 0 !== KK ? KK : null
    }

    function qK() {
      return RK((async () => {
        await AK.c.removeItem(UK)
      }))
    }

    function gK(KK, wK, iK) {
      return RK((async () => JSON.stringify(await (0, QK.g)()) === JSON.stringify(KK) && (null === wK ? (await LK(), !0) : IK(wK, iK))))
    }
    async function IK(KK, wK) {
      const iK = await AK.c.setItem(QK.e, KK);
      return iK && dK(KK, wK), iK
    }
    async function LK() {
      await AK.c.removeItem(QK.e), (0, VK.i)(null)
    }

    function HK() {
      return RK(LK)
    }

    function hK(KK) {
      return RK((async () => {
        const wK = await (0, QK.g)(!0);
        return !(null === wK || !KK(wK)) && (await LK(), !0)
      }))
    }

    function NK(KK, wK) {
      return "active" === bK(KK, wK).kind
    }

    function bK(KK, wK) {
      var iK;
      if (null === KK) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, XK.i)(KK)) return {
        kind: "active"
      };
      if (CK(KK)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (iK = KK.validation) || void 0 === iK ? void 0 : iK.ok) && (KK.validation.failedInGame || !KK.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === wK) return {
        kind: "none",
        reason: "noCompiler"
      };
      const pK = JK(KK, wK);
      return !pK && KK.validation.ok ? {
        kind: "active"
      } : void 0 !== KK.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: pK ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function CK(KK) {
      return !(0, aK.h)(KK.manifest.apiVersion)
    }

    function DK(KK) {
      return vK ??= KK.rM((0, WK.shaderPackTextures)()), vK
    }

    function JK(KK, wK) {
      var iK;
      return (null === (iK = KK.validation) || void 0 === iK ? void 0 : iK.headerVersion) !== DK(wK)
    }

    function MK(KK) {
      return RK((async () => {
        const wK = await (0, QK.g)(!0);
        (null !== KK || null !== wK && null !== (0, XK.k)(wK)) && dK(wK, KK)
      }))
    }

    function OK() {
      return RK((async () => {
        (0, VK.i)(null)
      }))
    }

    function dK(KK, wK) {
      null !== KK && NK(KK, wK) && !(0, rK.shaderPackPresetTestStopsForcing)(KK) ? (0, VK.i)(null !== (0, XK.k)(KK) ? "builtIn" : "active") : (0, VK.i)(null)
    }
  },
  11216: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      shaderPackTextures: () => VK
    });
    var pK = iK(8877);
    let aK = null,
      AK = null;

    function XK() {
      return AK ??= Promise.all([iK.e(102), iK.e(178)]).then((() => iK(44337))).then((KK => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: wK,
          textureNameToIndex: iK,
          textureAnimationData: AK
        } = KK;
        return aK ??= (0, pK.h)(iK, AK, wK), aK
      })), AK
    }

    function VK() {
      if (null === aK) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);