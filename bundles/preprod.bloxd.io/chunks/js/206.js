export const id = 206;
export const ids = [205, 206, 209];
export const modules = {
  10893: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      forgetOwnShaderPack: () => JZ,
      forgetShaderPackActiveHint: () => tZ,
      isOtherApiVersion: () => MZ,
      isShaderPackActive: () => LZ,
      loadOwnShaderPack: () => nZ,
      pageShaderPackValidationVersion: () => XZ,
      reconcileStoredShaderPackHint: () => EZ,
      removeShaderPack: () => WZ,
      removeShaderPackIf: () => SZ,
      replaceShaderPack: () => cZ,
      restoreOwnShaderPack: () => oZ,
      saveShaderPack: () => zZ,
      shaderPackNeedsCheck: () => dZ,
      storedPackOutcome: () => eZ,
      storedShaderPackFiles: () => vZ,
      switchShaderPack: () => hZ,
      toStoredShaderPack: () => KZ
    });
    var aZ = QZ(8604),
      sZ = QZ(8598),
      GZ = QZ(34),
      pZ = QZ(6268),
      yZ = QZ(1093),
      rZ = QZ(6233),
      NZ = QZ(10897),
      gZ = QZ(10859);
    const IZ = "shaderPackOwn";
    let CZ = null;

    function KZ(ZZ, fZ, QZ) {
      return {
        manifest: ZZ.manifest,
        files: (0, aZ.y)(ZZ.files),
        validation: fZ,
        ...QZ && {
          listing: QZ
        }
      }
    }

    function vZ(ZZ) {
      return Object.keys(ZZ.files).map((fZ => ({
        path: fZ,
        source: ZZ.files[fZ]
      })))
    }
    let uZ = Promise.resolve();

    function qZ(ZZ) {
      const fZ = uZ.then(ZZ);
      return uZ = fZ.catch((() => {})), fZ
    }

    function zZ(ZZ, fZ) {
      return qZ((async () => {
        const QZ = await bZ(ZZ, fZ);
        return QZ && void 0 === ZZ.preset && await GZ.g.removeItem(IZ), QZ
      }))
    }

    function hZ(ZZ, fZ) {
      return qZ((async () => {
        const QZ = await (0, NZ.c)(!0);
        return !(null !== QZ && void 0 === QZ.preset && !await GZ.g.setItem(IZ, QZ)) && (null === ZZ ? (await AZ(), !0) : bZ(ZZ, fZ))
      }))
    }

    function oZ(ZZ) {
      return qZ((async () => {
        var fZ;
        const QZ = null !== (fZ = await GZ.g.getItem(IZ)) && void 0 !== fZ ? fZ : null;
        return null !== QZ && await bZ(QZ, ZZ) ? (await GZ.g.removeItem(IZ), QZ) : null
      }))
    }
    async function nZ() {
      var ZZ;
      return null !== (ZZ = await GZ.g.getItem(IZ)) && void 0 !== ZZ ? ZZ : null
    }

    function JZ() {
      return qZ((async () => {
        await GZ.g.removeItem(IZ)
      }))
    }

    function cZ(ZZ, fZ, QZ) {
      return qZ((async () => JSON.stringify(await (0, NZ.c)()) === JSON.stringify(ZZ) && (null === fZ ? (await AZ(), !0) : bZ(fZ, QZ))))
    }
    async function bZ(ZZ, fZ) {
      const QZ = await GZ.g.setItem(NZ.b, ZZ);
      return QZ && iZ(ZZ, fZ), QZ
    }
    async function AZ() {
      await GZ.g.removeItem(NZ.b), (0, yZ.h)(null)
    }

    function WZ() {
      return qZ(AZ)
    }

    function SZ(ZZ) {
      return qZ((async () => {
        const fZ = await (0, NZ.c)(!0);
        return !(null === fZ || !ZZ(fZ)) && (await AZ(), !0)
      }))
    }

    function LZ(ZZ, fZ) {
      return "active" === eZ(ZZ, fZ).kind
    }

    function eZ(ZZ, fZ) {
      var QZ;
      if (null === ZZ) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, pZ.j)(ZZ)) return {
        kind: "active"
      };
      if (MZ(ZZ)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.ok) && (ZZ.validation.failedInGame || !ZZ.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === fZ) return {
        kind: "none",
        reason: "noCompiler"
      };
      const aZ = dZ(ZZ, fZ);
      return !aZ && ZZ.validation.ok ? {
        kind: "active"
      } : void 0 !== ZZ.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: aZ ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function MZ(ZZ) {
      return !(0, sZ.k)(ZZ.manifest.apiVersion)
    }

    function XZ(ZZ) {
      return CZ ??= ZZ.GV((0, gZ.shaderPackTextures)()), CZ
    }

    function dZ(ZZ, fZ) {
      var QZ;
      return (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.headerVersion) !== XZ(fZ)
    }

    function EZ(ZZ) {
      return qZ((async () => {
        const fZ = await (0, NZ.c)(!0);
        (null !== ZZ || null !== fZ && null !== (0, pZ.k)(fZ)) && iZ(fZ, ZZ)
      }))
    }

    function tZ() {
      return qZ((async () => {
        (0, yZ.h)(null)
      }))
    }

    function iZ(ZZ, fZ) {
      null !== ZZ && LZ(ZZ, fZ) && !(0, rZ.shaderPackPresetTestStopsForcing)(ZZ) ? (0, yZ.h)(null !== (0, pZ.k)(ZZ) ? "builtIn" : "active") : (0, yZ.h)(null)
    }
  },
  10859: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      shaderPackTextures: () => yZ
    });
    var aZ = QZ(8604);
    let sZ = null,
      GZ = null;

    function pZ() {
      return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: fZ,
          textureNameToIndex: QZ,
          textureAnimationData: GZ
        } = ZZ;
        return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
      })), GZ
    }

    function yZ() {
      if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return sZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);