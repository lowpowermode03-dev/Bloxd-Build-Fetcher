export const id = 209;
export const ids = [208, 209, 212];
export const modules = {
  11392: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      forgetOwnShaderPack: () => PC,
      forgetShaderPackActiveHint: () => DC,
      isOtherApiVersion: () => xC,
      isShaderPackActive: () => OC,
      loadOwnShaderPack: () => SC,
      pageShaderPackValidationVersion: () => ZC,
      reconcileStoredShaderPackHint: () => QC,
      removeShaderPack: () => HC,
      removeShaderPackIf: () => RC,
      replaceShaderPack: () => WC,
      restoreOwnShaderPack: () => UC,
      saveShaderPack: () => JC,
      shaderPackNeedsCheck: () => EC,
      storedPackOutcome: () => bC,
      storedShaderPackFiles: () => NC,
      switchShaderPack: () => fC,
      toStoredShaderPack: () => MC
    });
    var IC = zC(8952),
      wC = zC(8946),
      cC = zC(53),
      gC = zC(6623),
      yC = zC(1173),
      kC = zC(6584),
      GC = zC(11401),
      vC = zC(11363);
    const pC = "shaderPackOwn";
    let nC = null;

    function MC(CC, FC, zC) {
      return {
        manifest: CC.manifest,
        files: (0, IC.w)(CC.files),
        validation: FC,
        ...zC && {
          listing: zC
        }
      }
    }

    function NC(CC) {
      return Object.keys(CC.files).map((FC => ({
        path: FC,
        source: CC.files[FC]
      })))
    }
    let iC = Promise.resolve();

    function tC(CC) {
      const FC = iC.then(CC);
      return iC = FC.catch((() => {})), FC
    }

    function JC(CC, FC) {
      return tC((async () => {
        const zC = await VC(CC, FC);
        return zC && void 0 === CC.preset && await cC.h.removeItem(pC), zC
      }))
    }

    function fC(CC, FC) {
      return tC((async () => {
        const zC = await (0, GC.e)(!0);
        return !(null !== zC && void 0 === zC.preset && !await cC.h.setItem(pC, zC)) && (null === CC ? (await aC(), !0) : VC(CC, FC))
      }))
    }

    function UC(CC) {
      return tC((async () => {
        var FC;
        const zC = null !== (FC = await cC.h.getItem(pC)) && void 0 !== FC ? FC : null;
        return null !== zC && await VC(zC, CC) ? (await cC.h.removeItem(pC), zC) : null
      }))
    }
    async function SC() {
      var CC;
      return null !== (CC = await cC.h.getItem(pC)) && void 0 !== CC ? CC : null
    }

    function PC() {
      return tC((async () => {
        await cC.h.removeItem(pC)
      }))
    }

    function WC(CC, FC, zC) {
      return tC((async () => JSON.stringify(await (0, GC.e)()) === JSON.stringify(CC) && (null === FC ? (await aC(), !0) : VC(FC, zC))))
    }
    async function VC(CC, FC) {
      const zC = await cC.h.setItem(GC.c, CC);
      return zC && uC(CC, FC), zC
    }
    async function aC() {
      await cC.h.removeItem(GC.c), (0, yC.i)(null)
    }

    function HC() {
      return tC(aC)
    }

    function RC(CC) {
      return tC((async () => {
        const FC = await (0, GC.e)(!0);
        return !(null === FC || !CC(FC)) && (await aC(), !0)
      }))
    }

    function OC(CC, FC) {
      return "active" === bC(CC, FC).kind
    }

    function bC(CC, FC) {
      var zC;
      if (null === CC) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, gC.k)(CC)) return {
        kind: "active"
      };
      if (xC(CC)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (zC = CC.validation) || void 0 === zC ? void 0 : zC.ok) && (CC.validation.failedInGame || !CC.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === FC) return {
        kind: "none",
        reason: "noCompiler"
      };
      const IC = EC(CC, FC);
      return !IC && CC.validation.ok ? {
        kind: "active"
      } : void 0 !== CC.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: IC ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function xC(CC) {
      return !(0, wC.k)(CC.manifest.apiVersion)
    }

    function ZC(CC) {
      return nC ??= CC.JQ((0, vC.shaderPackTextures)()), nC
    }

    function EC(CC, FC) {
      var zC;
      return (null === (zC = CC.validation) || void 0 === zC ? void 0 : zC.headerVersion) !== ZC(FC)
    }

    function QC(CC) {
      return tC((async () => {
        const FC = await (0, GC.e)(!0);
        (null !== CC || null !== FC && null !== (0, gC.o)(FC)) && uC(FC, CC)
      }))
    }

    function DC() {
      return tC((async () => {
        (0, yC.i)(null)
      }))
    }

    function uC(CC, FC) {
      null !== CC && OC(CC, FC) && !(0, kC.shaderPackPresetTestStopsForcing)(CC) ? (0, yC.i)(null !== (0, gC.o)(CC) ? "builtIn" : "active") : (0, yC.i)(null)
    }
  },
  11363: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      shaderPackTextures: () => yC
    });
    var IC = zC(8952);
    let wC = null,
      cC = null;

    function gC() {
      return cC ??= Promise.all([zC.e(103), zC.e(102), zC.e(179)]).then((() => zC(44631))).then((CC => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: FC,
          textureNameToIndex: zC,
          textureAnimationData: cC
        } = CC;
        return wC ??= (0, IC.l)(zC, cC, FC), wC
      })), cC
    }

    function yC() {
      if (null === wC) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return wC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);