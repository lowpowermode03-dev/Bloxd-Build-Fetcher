export const id = 208;
export const ids = [207, 208, 211];
export const modules = {
  11093: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      forgetOwnShaderPack: () => Am,
      forgetShaderPackActiveHint: () => Um,
      isOtherApiVersion: () => sm,
      isShaderPackActive: () => rm,
      loadOwnShaderPack: () => Jm,
      pageShaderPackValidationVersion: () => Gm,
      reconcileStoredShaderPackHint: () => hm,
      removeShaderPack: () => Sm,
      removeShaderPackIf: () => Tm,
      replaceShaderPack: () => Zm,
      restoreOwnShaderPack: () => tm,
      saveShaderPack: () => um,
      shaderPackNeedsCheck: () => fm,
      storedPackOutcome: () => dm,
      storedShaderPackFiles: () => bm,
      switchShaderPack: () => Pm,
      toStoredShaderPack: () => Fm
    });
    var am = Qm(8762),
      Xm = Qm(8753),
      Om = Qm(32),
      nm = Qm(6520),
      gm = Qm(1067),
      Ym = Qm(6464),
      cm = Qm(11097),
      Km = Qm(11074);
    const ym = "shaderPackOwn";
    let em = null;

    function Fm(mm, xm, Qm) {
      return {
        manifest: mm.manifest,
        files: (0, am.v)(mm.files),
        validation: xm,
        ...Qm && {
          listing: Qm
        }
      }
    }

    function bm(mm) {
      return Object.keys(mm.files).map((xm => ({
        path: xm,
        source: mm.files[xm]
      })))
    }
    let Vm = Promise.resolve();

    function Dm(mm) {
      const xm = Vm.then(mm);
      return Vm = xm.catch((() => {})), xm
    }

    function um(mm, xm) {
      return Dm((async () => {
        const Qm = await km(mm, xm);
        return Qm && void 0 === mm.preset && await Om.e.removeItem(ym), Qm
      }))
    }

    function Pm(mm, xm) {
      return Dm((async () => {
        const Qm = await (0, cm.d)(!0);
        return !(null !== Qm && void 0 === Qm.preset && !await Om.e.setItem(ym, Qm)) && (null === mm ? (await om(), !0) : km(mm, xm))
      }))
    }

    function tm(mm) {
      return Dm((async () => {
        var xm;
        const Qm = null !== (xm = await Om.e.getItem(ym)) && void 0 !== xm ? xm : null;
        return null !== Qm && await km(Qm, mm) ? (await Om.e.removeItem(ym), Qm) : null
      }))
    }
    async function Jm() {
      var mm;
      return null !== (mm = await Om.e.getItem(ym)) && void 0 !== mm ? mm : null
    }

    function Am() {
      return Dm((async () => {
        await Om.e.removeItem(ym)
      }))
    }

    function Zm(mm, xm, Qm) {
      return Dm((async () => JSON.stringify(await (0, cm.d)()) === JSON.stringify(mm) && (null === xm ? (await om(), !0) : km(xm, Qm))))
    }
    async function km(mm, xm) {
      const Qm = await Om.e.setItem(cm.b, mm);
      return Qm && Nm(mm, xm), Qm
    }
    async function om() {
      await Om.e.removeItem(cm.b), (0, gm.k)(null)
    }

    function Sm() {
      return Dm(om)
    }

    function Tm(mm) {
      return Dm((async () => {
        const xm = await (0, cm.d)(!0);
        return !(null === xm || !mm(xm)) && (await om(), !0)
      }))
    }

    function rm(mm, xm) {
      return "active" === dm(mm, xm).kind
    }

    function dm(mm, xm) {
      var Qm;
      if (null === mm) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, nm.j)(mm)) return {
        kind: "active"
      };
      if (sm(mm)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === xm) return {
        kind: "none",
        reason: "noCompiler"
      };
      const am = fm(mm, xm);
      return !am && mm.validation.ok ? {
        kind: "active"
      } : void 0 !== mm.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: am ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function sm(mm) {
      return !(0, Xm.j)(mm.manifest.apiVersion)
    }

    function Gm(mm) {
      return em ??= mm.oN((0, Km.shaderPackTextures)()), em
    }

    function fm(mm, xm) {
      var Qm;
      return (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.headerVersion) !== Gm(xm)
    }

    function hm(mm) {
      return Dm((async () => {
        const xm = await (0, cm.d)(!0);
        (null !== mm || null !== xm && null !== (0, nm.n)(xm)) && Nm(xm, mm)
      }))
    }

    function Um() {
      return Dm((async () => {
        (0, gm.k)(null)
      }))
    }

    function Nm(mm, xm) {
      null !== mm && rm(mm, xm) && !(0, Ym.shaderPackPresetTestStopsForcing)(mm) ? (0, gm.k)(null !== (0, nm.n)(mm) ? "builtIn" : "active") : (0, gm.k)(null)
    }
  },
  11074: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      shaderPackTextures: () => gm
    });
    var am = Qm(8762);
    let Xm = null,
      Om = null;

    function nm() {
      return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: xm,
          textureNameToIndex: Qm,
          textureAnimationData: Om
        } = mm;
        return Xm ??= (0, am.l)(Qm, Om, xm), Xm
      })), Om
    }

    function gm() {
      if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Xm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);