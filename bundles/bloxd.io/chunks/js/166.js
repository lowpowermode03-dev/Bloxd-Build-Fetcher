export const id = 166;
export const ids = [166, 167, 206];
export const modules = {
  8811: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm.j,
      g: () => xm,
      i: () => dm.v
    });
    var dm = Um(8818);
    const xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((Hm => ({
      strict: mm,
      program: Hm
    })))))
  },
  43023: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      ShaderPackPage: () => am,
      harnessShaderPackMode: () => Im,
      setHarnessUrlShaderPack: () => lm,
      shaderPackPage: () => Rm
    });
    var dm = Um(92),
      xm = (Um(6413), Um(6435)),
      Am = Um(6419),
      Dm = (Um(8811), Um(6409)),
      Bm = Um(1072),
      Pm = Um(11114),
      Lm = Um(6392),
      Fm = Um(6431);
    Um(11078);
    const hm = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      bm = {
        status: "none"
      };
    class am {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, Dm.i)(dm.featureFlags.settings.canUseShaderPacks) && !(0, Fm.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), km().then((mm => {
            mm && (0, Bm.h)(null)
          })), this.stored;
          this.prefetchHint() && !(0, Bm.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, Dm.f)(dm.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const mm = await this.load();
        return "active" === mm.status ? mm.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, Am.b)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((mm => "active" === mm.status && (0, Lm.shaderPackPresetTestDroppedHere)(mm.pack) ? bm : mm))
      }
      hasNone() {
        var mm;
        return "none" === (null === (mm = this.resolved) || void 0 === mm ? void 0 : mm.status)
      }
      presetLabel(mm) {
        var Hm, Um;
        return mm && "active" === (null === (Hm = this.resolved) || void 0 === Hm ? void 0 : Hm.status) ? null !== (Um = this.resolved.pack.preset) && void 0 !== Um ? Um : "custom" : "none"
      }
      block(mm) {
        this.resolved = {
          status: "blocked",
          messageKey: mm,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const mm = this.read().catch((mm => (console.error("Failed to load the shader pack", mm), bm))).then((Hm => (this.pagePack === mm && (this.resolved = Hm), Hm)));
          this.pagePack = mm
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([Um.e(106), Um.e(202), Um.e(203), Um.e(209)]).then((() => Um(55296))).then((mm => (mm.prefetchCompiler(), mm))), this.compiling
      }
      async readStored() {
        const mm = await km();
        if (!mm) return mm;
        const Hm = null !== (0, xm.i)(mm);
        void 0 === mm.preset || Hm || Um.e(341).then((() => Um(44667))).catch((() => {}));
        return (Hm ? Um.e(210).then((() => Um(11107))).then((mm => {
          let {
            reconcileStoredShaderPackHint: Hm
          } = mm;
          return () => Hm(null)
        })) : this.compiler().then((mm => mm.reconcileHint))).then((async mm => (await this.pagePack, mm()))).catch((mm => {
          console.error("Failed to correct the shader pack hint", mm)
        })), mm
      }
      async read() {
        const mm = await this.preload();
        if (!mm) return (0, Fm.shaderPackPresetV2LowHere)() ? hm : null !== null ? null : bm;
        const Hm = (0, xm.i)(mm);
        if (null === Hm) return (await this.compiler()).compilePagePack(mm);
        if (!await (0, xm.k)(mm)) return bm;
        const {
          name: Um
        } = mm.manifest;
        return {
          status: "active",
          pack: {
            name: Um,
            builtIn: Hm,
            ...mm.preset && {
              preset: mm.preset,
              presetCopy: mm
            }
          }
        }
      }
    }
    async function km() {
      if (!(0, Dm.l)(dm.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const mm = await (0, Pm.f)(!0);
        return mm || (0, Bm.h)("none"), await (0, Fm.startShaderPackPresetV2)(mm), mm
      } catch (mm) {
        return console.error("Failed to read the stored shader pack", mm), (0, Bm.h)(null), null
      }
    }
    const Rm = new am;

    function lm(mm, Hm) {}

    function Im() {
      return null
    }
  },
  11114: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => Am
    });
    var dm = Um(25);
    const xm = "shaderPack";
    async function Am() {
      var mm;
      let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (mm = await dm.e.getItem(xm, Hm)) && void 0 !== mm ? mm : null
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
  },
  8818: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Fm,
      E: () => bm,
      c: () => Bm,
      g: () => Dm,
      j: () => dm,
      n: () => Rm,
      r: () => hm,
      v: () => xm,
      w: () => Am,
      y: () => Lm
    });
    const dm = 5;

    function xm(mm) {
      return mm === dm
    }

    function Am(mm) {
      return [...mm.features]
    }
    const Dm = 262144,
      Bm = 256,
      Pm = 256;

    function Lm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
      const Hm = [];
      for (const [Um, dm] of Object.entries(mm)) {
        if ("string" !== typeof dm) return `${Um} isn't text.`;
        Hm.push({
          path: Um,
          source: dm
        })
      }
      return Hm.sort(((mm, Hm) => hm(mm.path, Hm.path))),
        function(mm) {
          if (0 === mm.length) return "The pack has no .wgsl files.";
          if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
          const Hm = new Set;
          for (const {
              path: Um
            }
            of mm) {
            const mm = am(Um);
            if (null !== mm) return mm;
            if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
            Hm.add(Um)
          }
          return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
        }(Hm) ?? Hm
    }

    function Fm(mm) {
      const Hm = {};
      for (const Um of mm) Hm[Um.path] = Um.source;
      return Hm
    }

    function hm(mm, Hm) {
      return mm < Hm ? -1 : mm > Hm ? 1 : 0
    }

    function bm(mm) {
      const Hm = new TextEncoder;
      let Um = 0;
      for (const {
          source: dm
        }
        of mm) Um += Hm.encode(dm).byteLength;
      return Um
    }

    function am(mm) {
      if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
      if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
      if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
      return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
    }
    const km = /^(.*)\[rot\[([1-4])$/;

    function Rm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const dm = new Map;
      Hm.forEach(((mm, Hm) => {
        let {
          numAnimStates: Um,
          animStartIdx: xm
        } = mm;
        for (let Am = 1; Am < Um; Am++) dm.set(xm + Am - 1, Hm)
      }));
      const xm = Object.entries(mm),
        Am = new Map;
      for (const [Rm, lm] of xm) {
        const mm = km.exec(Rm);
        "1" === mm?.[2] && Am.set(mm[1], lm + 1)
      }
      const Dm = mm => {
          const Hm = km.exec(mm);
          return Hm && Am.has(Hm[1]) ? {
            root: Hm[1],
            rotation: Number(Hm[2]) - 1
          } : null
        },
        Bm = new Set(xm.map((mm => {
          let [Hm] = mm;
          return Dm(Hm)?.root ?? Hm
        }))),
        Pm = (mm, Um) => {
          const dm = mm.replace(/_?0$/, "");
          return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
        },
        Lm = new Map;
      for (const [km, Rm] of xm) Lm.set(Rm, Pm(Dm(km)?.root ?? km, Rm));
      const Fm = xm.reduce(((mm, Hm) => {
          let [, Um] = Hm;
          return Math.max(mm, Um + 1)
        }), 0),
        hm = Array.from({
          length: Fm
        }, ((mm, Hm) => ({
          id: Hm + 1,
          rotation: 0
        }))),
        bm = new Map,
        am = new Map;
      for (const [km, Rm] of xm) {
        const mm = Dm(km),
          Hm = dm.get(Rm);
        if (void 0 !== Hm) {
          const Um = Lm.get(Hm);
          am.set(km, {
            name: km,
            texture: Um,
            kind: "frame"
          }), mm && !am.has(mm.root) && am.set(mm.root, {
            name: mm.root,
            texture: Um,
            kind: "frame"
          });
          continue
        }
        const Um = Lm.get(Rm),
          xm = mm?.root ?? km;
        if (Um !== xm && am.set(xm, {
            name: xm,
            texture: Um,
            kind: "frame"
          }), mm) {
          const Hm = Am.get(mm.root);
          hm[Rm] = {
            id: Hm,
            rotation: mm.rotation
          }, bm.set(Um, Hm), am.set(km, {
            name: km,
            texture: Um,
            kind: "rotation"
          })
        } else bm.set(Um, Rm + 1)
      }
      for (const km of bm.keys()) am.delete(km);
      for (const [km, Rm] of Um) {
        const mm = bm.get(Rm);
        void 0 === mm || bm.has(km) || (bm.set(km, mm), am.delete(km))
      }
      return {
        named: [...bm].sort(((mm, Hm) => {
          let [Um] = mm, [dm] = Hm;
          return Um < dm ? -1 : Um > dm ? 1 : 0
        })).map((mm => {
          let [Hm, Um] = mm;
          return {
            name: Hm,
            id: Um
          }
        })),
        aliases: [...am.values()],
        layers: hm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);