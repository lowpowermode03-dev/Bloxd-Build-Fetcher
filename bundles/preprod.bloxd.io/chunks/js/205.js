export const id = 205;
export const ids = [204, 205, 209];
export const modules = {
  10652: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      forgetOwnShaderPack: () => Oi,
      forgetShaderPackActiveHint: () => fi,
      isOtherApiVersion: () => ni,
      isShaderPackActive: () => ki,
      loadOwnShaderPack: () => si,
      pageShaderPackValidationVersion: () => Vi,
      reconcileStoredShaderPackHint: () => Ei,
      removeShaderPack: () => gi,
      removeShaderPackIf: () => ri,
      replaceShaderPack: () => ti,
      restoreOwnShaderPack: () => di,
      saveShaderPack: () => zi,
      shaderPackNeedsCheck: () => Hi,
      storedPackOutcome: () => ji,
      storedShaderPackFiles: () => Zi,
      switchShaderPack: () => Yi,
      toStoredShaderPack: () => Di
    });
    var ei = Ui(8383),
      Ri = Ui(8378),
      Wi = Ui(45),
      mi = Ui(6174),
      li = Ui(1085),
      Gi = Ui(6131),
      Ii = Ui(10660),
      vi = Ui(10630);
    const Si = "shaderPackOwn";
    let Pi = null;

    function Di(ii, ui, Ui) {
      return {
        manifest: ii.manifest,
        files: (0, ei.z)(ii.files),
        validation: ui,
        ...Ui && {
          listing: Ui
        }
      }
    }

    function Zi(ii) {
      return Object.keys(ii.files).map((ui => ({
        path: ui,
        source: ii.files[ui]
      })))
    }
    let Xi = Promise.resolve();

    function Qi(ii) {
      const ui = Xi.then(ii);
      return Xi = ui.catch((() => {})), ui
    }

    function zi(ii, ui) {
      return Qi((async () => {
        const Ui = await Ti(ii, ui);
        return Ui && void 0 === ii.preset && await Wi.g.removeItem(Si), Ui
      }))
    }

    function Yi(ii, ui) {
      return Qi((async () => {
        const Ui = await (0, Ii.g)(!0);
        return !(null !== Ui && void 0 === Ui.preset && !await Wi.g.setItem(Si, Ui)) && (null === ii ? (await qi(), !0) : Ti(ii, ui))
      }))
    }

    function di(ii) {
      return Qi((async () => {
        var ui;
        const Ui = null !== (ui = await Wi.g.getItem(Si)) && void 0 !== ui ? ui : null;
        return null !== Ui && await Ti(Ui, ii) ? (await Wi.g.removeItem(Si), Ui) : null
      }))
    }
    async function si() {
      var ii;
      return null !== (ii = await Wi.g.getItem(Si)) && void 0 !== ii ? ii : null
    }

    function Oi() {
      return Qi((async () => {
        await Wi.g.removeItem(Si)
      }))
    }

    function ti(ii, ui, Ui) {
      return Qi((async () => JSON.stringify(await (0, Ii.g)()) === JSON.stringify(ii) && (null === ui ? (await qi(), !0) : Ti(ui, Ui))))
    }
    async function Ti(ii, ui) {
      const Ui = await Wi.g.setItem(Ii.d, ii);
      return Ui && Ni(ii, ui), Ui
    }
    async function qi() {
      await Wi.g.removeItem(Ii.d), (0, li.j)(null)
    }

    function gi() {
      return Qi(qi)
    }

    function ri(ii) {
      return Qi((async () => {
        const ui = await (0, Ii.g)(!0);
        return !(null === ui || !ii(ui)) && (await qi(), !0)
      }))
    }

    function ki(ii, ui) {
      return "active" === ji(ii, ui).kind
    }

    function ji(ii, ui) {
      var Ui;
      if (null === ii) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, mi.k)(ii)) return {
        kind: "active"
      };
      if (ni(ii)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Ui = ii.validation) || void 0 === Ui ? void 0 : Ui.ok) && (ii.validation.failedInGame || !ii.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === ui) return {
        kind: "none",
        reason: "noCompiler"
      };
      const ei = Hi(ii, ui);
      return !ei && ii.validation.ok ? {
        kind: "active"
      } : void 0 !== ii.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: ei ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function ni(ii) {
      return !(0, Ri.i)(ii.manifest.apiVersion)
    }

    function Vi(ii) {
      return Pi ??= ii.Py((0, vi.shaderPackTextures)()), Pi
    }

    function Hi(ii, ui) {
      var Ui;
      return (null === (Ui = ii.validation) || void 0 === Ui ? void 0 : Ui.headerVersion) !== Vi(ui)
    }

    function Ei(ii) {
      return Qi((async () => {
        const ui = await (0, Ii.g)(!0);
        (null !== ii || null !== ui && null !== (0, mi.n)(ui)) && Ni(ui, ii)
      }))
    }

    function fi() {
      return Qi((async () => {
        (0, li.j)(null)
      }))
    }

    function Ni(ii, ui) {
      null !== ii && ki(ii, ui) && !(0, Gi.shaderPackPresetTestStopsForcing)(ii) ? (0, li.j)(null !== (0, mi.n)(ii) ? "builtIn" : "active") : (0, li.j)(null)
    }
  },
  10630: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      shaderPackTextures: () => li
    });
    var ei = Ui(8383);
    let Ri = null,
      Wi = null;

    function mi() {
      return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ui,
          textureNameToIndex: Ui,
          textureAnimationData: Wi
        } = ii;
        return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
      })), Wi
    }

    function li() {
      if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Ri
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);