export const id = 208;
export const ids = [207, 208, 211];
export const modules = {
  11122: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      forgetOwnShaderPack: () => wD,
      forgetShaderPackActiveHint: () => BD,
      isOtherApiVersion: () => HD,
      isShaderPackActive: () => tD,
      loadOwnShaderPack: () => WD,
      pageShaderPackValidationVersion: () => QD,
      reconcileStoredShaderPackHint: () => qD,
      removeShaderPack: () => ND,
      removeShaderPackIf: () => GD,
      replaceShaderPack: () => MD,
      restoreOwnShaderPack: () => bD,
      saveShaderPack: () => VD,
      shaderPackNeedsCheck: () => rD,
      storedPackOutcome: () => KD,
      storedShaderPackFiles: () => CD,
      switchShaderPack: () => eD,
      toStoredShaderPack: () => SD
    });
    var cD = aD(8818),
      mD = aD(8816),
      kD = aD(44),
      TD = aD(6507),
      vD = aD(1080),
      nD = aD(6470),
      sD = aD(11129),
      ID = aD(11104);
    const uD = "shaderPackOwn";
    let yD = null;

    function SD(DD, ED, aD) {
      return {
        manifest: DD.manifest,
        files: (0, cD.B)(DD.files),
        validation: ED,
        ...aD && {
          listing: aD
        }
      }
    }

    function CD(DD) {
      return Object.keys(DD.files).map((ED => ({
        path: ED,
        source: DD.files[ED]
      })))
    }
    let FD = Promise.resolve();

    function jD(DD) {
      const ED = FD.then(DD);
      return FD = ED.catch((() => {})), ED
    }

    function VD(DD, ED) {
      return jD((async () => {
        const aD = await AD(DD, ED);
        return aD && void 0 === DD.preset && await kD.d.removeItem(uD), aD
      }))
    }

    function eD(DD, ED) {
      return jD((async () => {
        const aD = await (0, sD.g)(!0);
        return !(null !== aD && void 0 === aD.preset && !await kD.d.setItem(uD, aD)) && (null === DD ? (await PD(), !0) : AD(DD, ED))
      }))
    }

    function bD(DD) {
      return jD((async () => {
        var ED;
        const aD = null !== (ED = await kD.d.getItem(uD)) && void 0 !== ED ? ED : null;
        return null !== aD && await AD(aD, DD) ? (await kD.d.removeItem(uD), aD) : null
      }))
    }
    async function WD() {
      var DD;
      return null !== (DD = await kD.d.getItem(uD)) && void 0 !== DD ? DD : null
    }

    function wD() {
      return jD((async () => {
        await kD.d.removeItem(uD)
      }))
    }

    function MD(DD, ED, aD) {
      return jD((async () => JSON.stringify(await (0, sD.g)()) === JSON.stringify(DD) && (null === ED ? (await PD(), !0) : AD(ED, aD))))
    }
    async function AD(DD, ED) {
      const aD = await kD.d.setItem(sD.d, DD);
      return aD && JD(DD, ED), aD
    }
    async function PD() {
      await kD.d.removeItem(sD.d), (0, vD.i)(null)
    }

    function ND() {
      return jD(PD)
    }

    function GD(DD) {
      return jD((async () => {
        const ED = await (0, sD.g)(!0);
        return !(null === ED || !DD(ED)) && (await PD(), !0)
      }))
    }

    function tD(DD, ED) {
      return "active" === KD(DD, ED).kind
    }

    function KD(DD, ED) {
      var aD;
      if (null === DD) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, TD.n)(DD)) return {
        kind: "active"
      };
      if (HD(DD)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (aD = DD.validation) || void 0 === aD ? void 0 : aD.ok) && (DD.validation.failedInGame || !DD.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ED) return {
        kind: "none",
        reason: "noCompiler"
      };
      const cD = rD(DD, ED);
      return !cD && DD.validation.ok ? {
        kind: "active"
      } : void 0 !== DD.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: cD ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function HD(DD) {
      return !(0, mD.i)(DD.manifest.apiVersion)
    }

    function QD(DD) {
      return yD ??= DD.Aq((0, ID.shaderPackTextures)()), yD
    }

    function rD(DD, ED) {
      var aD;
      return (null === (aD = DD.validation) || void 0 === aD ? void 0 : aD.headerVersion) !== QD(ED)
    }

    function qD(DD) {
      return jD((async () => {
        const ED = await (0, sD.g)(!0);
        (null !== DD || null !== ED && null !== (0, TD.o)(ED)) && JD(ED, DD)
      }))
    }

    function BD() {
      return jD((async () => {
        (0, vD.i)(null)
      }))
    }

    function JD(DD, ED) {
      null !== DD && tD(DD, ED) && !(0, nD.shaderPackPresetTestStopsForcing)(DD) ? (0, vD.i)(null !== (0, TD.o)(DD) ? "builtIn" : "active") : (0, vD.i)(null)
    }
  },
  11104: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      shaderPackTextures: () => vD
    });
    var cD = aD(8818);
    let mD = null,
      kD = null;

    function TD() {
      return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ED,
          textureNameToIndex: aD,
          textureAnimationData: kD
        } = DD;
        return mD ??= (0, cD.n)(aD, kD, ED), mD
      })), kD
    }

    function vD() {
      if (null === mD) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return mD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);