export const id = 203;
export const ids = [202, 203, 207];
export const modules = {
  10411: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      forgetOwnShaderPack: () => OV,
      forgetShaderPackActiveHint: () => UV,
      isOtherApiVersion: () => BV,
      isShaderPackActive: () => pV,
      loadOwnShaderPack: () => oV,
      pageShaderPackValidationVersion: () => mV,
      reconcileStoredShaderPackHint: () => CV,
      removeShaderPack: () => TV,
      removeShaderPackIf: () => cV,
      replaceShaderPack: () => tV,
      restoreOwnShaderPack: () => wV,
      saveShaderPack: () => gV,
      shaderPackNeedsCheck: () => DV,
      storedPackOutcome: () => aV,
      storedShaderPackFiles: () => jV,
      switchShaderPack: () => YV,
      toStoredShaderPack: () => LV
    });
    var kV = FV(8124),
      iV = FV(8120),
      lV = FV(36),
      fV = FV(5868),
      KV = FV(1114),
      yV = FV(5822),
      IV = FV(10419),
      dV = FV(10393);
    const XV = "shaderPackOwn";
    let MV = null;

    function LV(VV, GV, FV) {
      return {
        manifest: VV.manifest,
        files: (0, kV.v)(VV.files),
        validation: GV,
        ...FV && {
          listing: FV
        }
      }
    }

    function jV(VV) {
      return Object.keys(VV.files).map((GV => ({
        path: GV,
        source: VV.files[GV]
      })))
    }
    let RV = Promise.resolve();

    function eV(VV) {
      const GV = RV.then(VV);
      return RV = GV.catch((() => {})), GV
    }

    function gV(VV, GV) {
      return eV((async () => {
        const FV = await qV(VV, GV);
        return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
      }))
    }

    function YV(VV, GV) {
      return eV((async () => {
        const FV = await (0, IV.i)(!0);
        return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
      }))
    }

    function wV(VV) {
      return eV((async () => {
        var GV;
        const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
        return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
      }))
    }
    async function oV() {
      var VV;
      return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
    }

    function OV() {
      return eV((async () => {
        await lV.g.removeItem(XV)
      }))
    }

    function tV(VV, GV, FV) {
      return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
    }
    async function qV(VV, GV) {
      const FV = await lV.g.setItem(IV.e, VV);
      return FV && JV(VV, GV), FV
    }
    async function AV() {
      await lV.g.removeItem(IV.e), (0, KV.i)(null)
    }

    function TV() {
      return eV(AV)
    }

    function cV(VV) {
      return eV((async () => {
        const GV = await (0, IV.i)(!0);
        return !(null === GV || !VV(GV)) && (await AV(), !0)
      }))
    }

    function pV(VV, GV) {
      return "active" === aV(VV, GV).kind
    }

    function aV(VV, GV) {
      var FV;
      if (null === VV) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, fV.p)(VV)) return {
        kind: "active"
      };
      if (BV(VV)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === GV) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kV = DV(VV, GV);
      return !kV && VV.validation.ok ? {
        kind: "active"
      } : void 0 !== VV.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kV ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function BV(VV) {
      return !(0, iV.h)(VV.manifest.apiVersion)
    }

    function mV(VV) {
      return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
    }

    function DV(VV, GV) {
      var FV;
      return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
    }

    function CV(VV) {
      return eV((async () => {
        const GV = await (0, IV.i)(!0);
        (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
      }))
    }

    function UV() {
      return eV((async () => {
        (0, KV.i)(null)
      }))
    }

    function JV(VV, GV) {
      null !== VV && pV(VV, GV) && !(0, yV.shaderPackPresetTestStopsForcing)(VV) ? (0, KV.i)(null !== (0, fV.s)(VV) ? "builtIn" : "active") : (0, KV.i)(null)
    }
  },
  10393: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      shaderPackTextures: () => KV
    });
    var kV = FV(8124);
    let iV = null,
      lV = null;

    function fV() {
      return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: GV,
          textureNameToIndex: FV,
          textureAnimationData: lV
        } = VV;
        return iV ??= (0, kV.o)(FV, lV, GV), iV
      })), lV
    }

    function KV() {
      if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return iV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);