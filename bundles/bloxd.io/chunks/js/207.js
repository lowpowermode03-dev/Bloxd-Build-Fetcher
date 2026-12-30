export const id = 207;
export const ids = [206, 207, 210];
export const modules = {
  11107: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      forgetOwnShaderPack: () => Mm,
      forgetShaderPackActiveHint: () => zm,
      isOtherApiVersion: () => Zm,
      isShaderPackActive: () => tm,
      loadOwnShaderPack: () => pm,
      pageShaderPackValidationVersion: () => Cm,
      reconcileStoredShaderPackHint: () => om,
      removeShaderPack: () => cm,
      removeShaderPackIf: () => Xm,
      replaceShaderPack: () => Km,
      restoreOwnShaderPack: () => sm,
      saveShaderPack: () => Im,
      shaderPackNeedsCheck: () => nm,
      storedPackOutcome: () => jm,
      storedShaderPackFiles: () => km,
      switchShaderPack: () => Nm,
      toStoredShaderPack: () => am
    });
    var dm = Um(8818),
      xm = Um(8811),
      Am = Um(25),
      Dm = Um(6435),
      Bm = Um(1072),
      Pm = Um(6392),
      Lm = Um(11114),
      Fm = Um(11078);
    const hm = "shaderPackOwn";
    let bm = null;

    function am(mm, Hm, Um) {
      return {
        manifest: mm.manifest,
        files: (0, dm.A)(mm.files),
        validation: Hm,
        ...Um && {
          listing: Um
        }
      }
    }

    function km(mm) {
      return Object.keys(mm.files).map((Hm => ({
        path: Hm,
        source: mm.files[Hm]
      })))
    }
    let Rm = Promise.resolve();

    function lm(mm) {
      const Hm = Rm.then(mm);
      return Rm = Hm.catch((() => {})), Hm
    }

    function Im(mm, Hm) {
      return lm((async () => {
        const Um = await Qm(mm, Hm);
        return Um && void 0 === mm.preset && await Am.e.removeItem(hm), Um
      }))
    }

    function Nm(mm, Hm) {
      return lm((async () => {
        const Um = await (0, Lm.f)(!0);
        return !(null !== Um && void 0 === Um.preset && !await Am.e.setItem(hm, Um)) && (null === mm ? (await qm(), !0) : Qm(mm, Hm))
      }))
    }

    function sm(mm) {
      return lm((async () => {
        var Hm;
        const Um = null !== (Hm = await Am.e.getItem(hm)) && void 0 !== Hm ? Hm : null;
        return null !== Um && await Qm(Um, mm) ? (await Am.e.removeItem(hm), Um) : null
      }))
    }
    async function pm() {
      var mm;
      return null !== (mm = await Am.e.getItem(hm)) && void 0 !== mm ? mm : null
    }

    function Mm() {
      return lm((async () => {
        await Am.e.removeItem(hm)
      }))
    }

    function Km(mm, Hm, Um) {
      return lm((async () => JSON.stringify(await (0, Lm.f)()) === JSON.stringify(mm) && (null === Hm ? (await qm(), !0) : Qm(Hm, Um))))
    }
    async function Qm(mm, Hm) {
      const Um = await Am.e.setItem(Lm.e, mm);
      return Um && Jm(mm, Hm), Um
    }
    async function qm() {
      await Am.e.removeItem(Lm.e), (0, Bm.h)(null)
    }

    function cm() {
      return lm(qm)
    }

    function Xm(mm) {
      return lm((async () => {
        const Hm = await (0, Lm.f)(!0);
        return !(null === Hm || !mm(Hm)) && (await qm(), !0)
      }))
    }

    function tm(mm, Hm) {
      return "active" === jm(mm, Hm).kind
    }

    function jm(mm, Hm) {
      var Um;
      if (null === mm) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Dm.e)(mm)) return {
        kind: "active"
      };
      if (Zm(mm)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Um = mm.validation) || void 0 === Um ? void 0 : Um.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Hm) return {
        kind: "none",
        reason: "noCompiler"
      };
      const dm = nm(mm, Hm);
      return !dm && mm.validation.ok ? {
        kind: "active"
      } : void 0 !== mm.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: dm ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Zm(mm) {
      return !(0, xm.i)(mm.manifest.apiVersion)
    }

    function Cm(mm) {
      return bm ??= mm.jT((0, Fm.shaderPackTextures)()), bm
    }

    function nm(mm, Hm) {
      var Um;
      return (null === (Um = mm.validation) || void 0 === Um ? void 0 : Um.headerVersion) !== Cm(Hm)
    }

    function om(mm) {
      return lm((async () => {
        const Hm = await (0, Lm.f)(!0);
        (null !== mm || null !== Hm && null !== (0, Dm.i)(Hm)) && Jm(Hm, mm)
      }))
    }

    function zm() {
      return lm((async () => {
        (0, Bm.h)(null)
      }))
    }

    function Jm(mm, Hm) {
      null !== mm && tm(mm, Hm) && !(0, Pm.shaderPackPresetTestStopsForcing)(mm) ? (0, Bm.h)(null !== (0, Dm.i)(mm) ? "builtIn" : "active") : (0, Bm.h)(null)
    }
  },
  11078: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      shaderPackTextures: () => Bm
    });
    var dm = Um(8818);
    let xm = null,
      Am = null;

    function Dm() {
      return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Hm,
          textureNameToIndex: Um,
          textureAnimationData: Am
        } = mm;
        return xm ??= (0, dm.n)(Um, Am, Hm), xm
      })), Am
    }

    function Bm() {
      if (null === xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return xm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);