export const id = 166;
export const ids = [166, 167, 204];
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
  42198: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      ShaderPackPage: () => Di,
      harnessShaderPackMode: () => zi,
      setHarnessUrlShaderPack: () => Qi,
      shaderPackPage: () => Xi
    });
    var ei = Ui(121),
      Ri = (Ui(6149), Ui(6174)),
      Wi = Ui(6157),
      mi = (Ui(8378), Ui(6140)),
      li = Ui(1085),
      Gi = Ui(10660),
      Ii = Ui(6131),
      vi = Ui(6167);
    Ui(10630);
    const Si = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      Pi = {
        status: "none"
      };
    class Di {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, mi.f)(ei.featureFlags.settings.canUseShaderPacks) && !(0, vi.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Zi().then((ii => {
            ii && (0, li.j)(null)
          })), this.stored;
          this.prefetchHint() && !(0, li.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, mi.e)(ei.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const ii = await this.load();
        return "active" === ii.status ? ii.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, Wi.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((ii => "active" === ii.status && (0, Ii.shaderPackPresetTestDroppedHere)(ii.pack) ? Pi : ii))
      }
      hasNone() {
        var ii;
        return "none" === (null === (ii = this.resolved) || void 0 === ii ? void 0 : ii.status)
      }
      presetLabel(ii) {
        var ui, Ui;
        return ii && "active" === (null === (ui = this.resolved) || void 0 === ui ? void 0 : ui.status) ? null !== (Ui = this.resolved.pack.preset) && void 0 !== Ui ? Ui : "custom" : "none"
      }
      block(ii) {
        this.resolved = {
          status: "blocked",
          messageKey: ii,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const ii = this.read().catch((ii => (console.error("Failed to load the shader pack", ii), Pi))).then((ui => (this.pagePack === ii && (this.resolved = ui), ui)));
          this.pagePack = ii
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(208)]).then((() => Ui(54673))).then((ii => (ii.prefetchCompiler(), ii))), this.compiling
      }
      async readStored() {
        const ii = await Zi();
        if (!ii) return ii;
        const ui = null !== (0, Ri.n)(ii);
        void 0 === ii.preset || ui || Ui.e(338).then((() => Ui(43861))).catch((() => {}));
        return (ui ? Ui.e(209).then((() => Ui(10652))).then((ii => {
          let {
            reconcileStoredShaderPackHint: ui
          } = ii;
          return () => ui(null)
        })) : this.compiler().then((ii => ii.reconcileHint))).then((async ii => (await this.pagePack, ii()))).catch((ii => {
          console.error("Failed to correct the shader pack hint", ii)
        })), ii
      }
      async read() {
        const ii = await this.preload();
        if (!ii) return (0, vi.shaderPackPresetV2LowHere)() ? Si : null !== null ? null : Pi;
        const ui = (0, Ri.n)(ii);
        if (null === ui) return (await this.compiler()).compilePagePack(ii);
        if (!await (0, Ri.r)(ii)) return Pi;
        const {
          name: Ui
        } = ii.manifest;
        return {
          status: "active",
          pack: {
            name: Ui,
            builtIn: ui,
            ...ii.preset && {
              preset: ii.preset,
              presetCopy: ii
            }
          }
        }
      }
    }
    async function Zi() {
      if (!(0, mi.g)(ei.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const ii = await (0, Gi.g)(!0);
        return ii || (0, li.j)("none"), await (0, vi.startShaderPackPresetV2)(ii), ii
      } catch (ii) {
        return console.error("Failed to read the stored shader pack", ii), (0, li.j)(null), null
      }
    }
    const Xi = new Di;

    function Qi(ii, ui) {}

    function zi() {
      return null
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