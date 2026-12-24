export const id = 165;
export const ids = [165, 167, 204, 205, 209];
export const modules = {
  8378: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei.h,
      e: () => Ri,
      i: () => ei.p
    });
    var ei = Ui(8383);
    const Ri = [!1, !0].flatMap((ii => ["terrain", "liquid", "model", "sky"].map((ui => ({
      strict: ii,
      program: ui
    })))))
  },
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
  10660: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => Wi
    });
    var ei = Ui(45);
    const Ri = "shaderPack";
    async function Wi() {
      var ii;
      let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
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
  },
  8383: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Pi,
      c: () => li,
      e: () => mi,
      h: () => ei,
      j: () => Xi,
      n: () => Si,
      p: () => Ri,
      s: () => Wi,
      w: () => Ii,
      z: () => vi
    });
    const ei = 5;

    function Ri(ii) {
      return ii === ei
    }

    function Wi(ii) {
      return [...ii.features]
    }
    const mi = 262144,
      li = 256,
      Gi = 256;

    function Ii(ii) {
      if ("object" !== typeof ii || null === ii || Array.isArray(ii)) return "The pack has no files.";
      const ui = [];
      for (const [Ui, ei] of Object.entries(ii)) {
        if ("string" !== typeof ei) return `${Ui} isn't text.`;
        ui.push({
          path: Ui,
          source: ei
        })
      }
      return ui.sort(((ii, ui) => Si(ii.path, ui.path))),
        function(ii) {
          if (0 === ii.length) return "The pack has no .wgsl files.";
          if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
          const ui = new Set;
          for (const {
              path: Ui
            }
            of ii) {
            const ii = Di(Ui);
            if (null !== ii) return ii;
            if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
            ui.add(Ui)
          }
          return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
        }(ui) ?? ui
    }

    function vi(ii) {
      const ui = {};
      for (const Ui of ii) ui[Ui.path] = Ui.source;
      return ui
    }

    function Si(ii, ui) {
      return ii < ui ? -1 : ii > ui ? 1 : 0
    }

    function Pi(ii) {
      const ui = new TextEncoder;
      let Ui = 0;
      for (const {
          source: ei
        }
        of ii) Ui += ui.encode(ei).byteLength;
      return Ui
    }

    function Di(ii) {
      if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
      if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
      if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
      return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
    }
    const Zi = /^(.*)\[rot\[([1-4])$/;

    function Xi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const ei = new Map;
      ui.forEach(((ii, ui) => {
        let {
          numAnimStates: Ui,
          animStartIdx: Ri
        } = ii;
        for (let Wi = 1; Wi < Ui; Wi++) ei.set(Ri + Wi - 1, ui)
      }));
      const Ri = Object.entries(ii),
        Wi = new Map;
      for (const [Xi, Qi] of Ri) {
        const ii = Zi.exec(Xi);
        "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
      }
      const mi = ii => {
          const ui = Zi.exec(ii);
          return ui && Wi.has(ui[1]) ? {
            root: ui[1],
            rotation: Number(ui[2]) - 1
          } : null
        },
        li = new Set(Ri.map((ii => {
          let [ui] = ii;
          return mi(ui)?.root ?? ui
        }))),
        Gi = (ii, Ui) => {
          const ei = ii.replace(/_?0$/, "");
          return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
        },
        Ii = new Map;
      for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
      const vi = Ri.reduce(((ii, ui) => {
          let [, Ui] = ui;
          return Math.max(ii, Ui + 1)
        }), 0),
        Si = Array.from({
          length: vi
        }, ((ii, ui) => ({
          id: ui + 1,
          rotation: 0
        }))),
        Pi = new Map,
        Di = new Map;
      for (const [Zi, Xi] of Ri) {
        const ii = mi(Zi),
          ui = ei.get(Xi);
        if (void 0 !== ui) {
          const Ui = Ii.get(ui);
          Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "frame"
          }), ii && !Di.has(ii.root) && Di.set(ii.root, {
            name: ii.root,
            texture: Ui,
            kind: "frame"
          });
          continue
        }
        const Ui = Ii.get(Xi),
          Ri = ii?.root ?? Zi;
        if (Ui !== Ri && Di.set(Ri, {
            name: Ri,
            texture: Ui,
            kind: "frame"
          }), ii) {
          const ui = Wi.get(ii.root);
          Si[Xi] = {
            id: ui,
            rotation: ii.rotation
          }, Pi.set(Ui, ui), Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "rotation"
          })
        } else Pi.set(Ui, Xi + 1)
      }
      for (const Zi of Pi.keys()) Di.delete(Zi);
      for (const [Zi, Xi] of Ui) {
        const ii = Pi.get(Xi);
        void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
      }
      return {
        named: [...Pi].sort(((ii, ui) => {
          let [Ui] = ii, [ei] = ui;
          return Ui < ei ? -1 : Ui > ei ? 1 : 0
        })).map((ii => {
          let [ui, Ui] = ii;
          return {
            name: ui,
            id: Ui
          }
        })),
        aliases: [...Di.values()],
        layers: Si
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);