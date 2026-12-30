export const id = 167;
export const ids = [167, 168, 207];
export const modules = {
  8753: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am.j,
      f: () => Xm,
      j: () => am.o
    });
    var am = Qm(8762);
    const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
      strict: mm,
      program: xm
    })))))
  },
  42585: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      ShaderPackPage: () => Fm,
      harnessShaderPackMode: () => um,
      setHarnessUrlShaderPack: () => Dm,
      shaderPackPage: () => Vm
    });
    var am = Qm(89),
      Xm = (Qm(6485), Qm(6520)),
      Om = Qm(6493),
      nm = (Qm(8753), Qm(6476)),
      gm = Qm(1067),
      Ym = Qm(11097),
      cm = Qm(6464),
      Km = Qm(6511);
    Qm(11074);
    const ym = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      em = {
        status: "none"
      };
    class Fm {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, nm.e)(am.featureFlags.settings.canUseShaderPacks) && !(0, Km.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), bm().then((mm => {
            mm && (0, gm.k)(null)
          })), this.stored;
          this.prefetchHint() && !(0, gm.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, nm.d)(am.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const mm = await this.load();
        return "active" === mm.status ? mm.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, Om.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((mm => "active" === mm.status && (0, cm.shaderPackPresetTestDroppedHere)(mm.pack) ? em : mm))
      }
      hasNone() {
        var mm;
        return "none" === (null === (mm = this.resolved) || void 0 === mm ? void 0 : mm.status)
      }
      presetLabel(mm) {
        var xm, Qm;
        return mm && "active" === (null === (xm = this.resolved) || void 0 === xm ? void 0 : xm.status) ? null !== (Qm = this.resolved.pack.preset) && void 0 !== Qm ? Qm : "custom" : "none"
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
          const mm = this.read().catch((mm => (console.error("Failed to load the shader pack", mm), em))).then((xm => (this.pagePack === mm && (this.resolved = xm), xm)));
          this.pagePack = mm
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([Qm.e(107), Qm.e(203), Qm.e(204), Qm.e(210)]).then((() => Qm(55e3))).then((mm => (mm.prefetchCompiler(), mm))), this.compiling
      }
      async readStored() {
        const mm = await bm();
        if (!mm) return mm;
        const xm = null !== (0, Xm.n)(mm);
        void 0 === mm.preset || xm || Qm.e(343).then((() => Qm(44308))).catch((() => {}));
        return (xm ? Qm.e(211).then((() => Qm(11093))).then((mm => {
          let {
            reconcileStoredShaderPackHint: xm
          } = mm;
          return () => xm(null)
        })) : this.compiler().then((mm => mm.reconcileHint))).then((async mm => (await this.pagePack, mm()))).catch((mm => {
          console.error("Failed to correct the shader pack hint", mm)
        })), mm
      }
      async read() {
        const mm = await this.preload();
        if (!mm) return (0, Km.shaderPackPresetV2LowHere)() ? ym : null !== null ? null : em;
        const xm = (0, Xm.n)(mm);
        if (null === xm) return (await this.compiler()).compilePagePack(mm);
        if (!await (0, Xm.r)(mm)) return em;
        const {
          name: Qm
        } = mm.manifest;
        return {
          status: "active",
          pack: {
            name: Qm,
            builtIn: xm,
            ...mm.preset && {
              preset: mm.preset,
              presetCopy: mm
            }
          }
        }
      }
    }
    async function bm() {
      if (!(0, nm.h)(am.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const mm = await (0, Ym.d)(!0);
        return mm || (0, gm.k)("none"), await (0, Km.startShaderPackPresetV2)(mm), mm
      } catch (mm) {
        return console.error("Failed to read the stored shader pack", mm), (0, gm.k)(null), null
      }
    }
    const Vm = new Fm;

    function Dm(mm, xm) {}

    function um() {
      return null
    }
  },
  11097: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      d: () => Om
    });
    var am = Qm(32);
    const Xm = "shaderPack";
    async function Om() {
      var mm;
      let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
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
  },
  8762: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      h: () => nm,
      j: () => am,
      l: () => Vm,
      n: () => ym,
      o: () => Xm,
      q: () => Om,
      r: () => cm,
      v: () => Km,
      x: () => em
    });
    const am = 5;

    function Xm(mm) {
      return mm === am
    }

    function Om(mm) {
      return [...mm.features]
    }
    const nm = 262144,
      gm = 256,
      Ym = 256;

    function cm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
      const xm = [];
      for (const [Qm, am] of Object.entries(mm)) {
        if ("string" !== typeof am) return `${Qm} isn't text.`;
        xm.push({
          path: Qm,
          source: am
        })
      }
      return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
        function(mm) {
          if (0 === mm.length) return "The pack has no .wgsl files.";
          if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
          const xm = new Set;
          for (const {
              path: Qm
            }
            of mm) {
            const mm = Fm(Qm);
            if (null !== mm) return mm;
            if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
            xm.add(Qm)
          }
          return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
        }(xm) ?? xm
    }

    function Km(mm) {
      const xm = {};
      for (const Qm of mm) xm[Qm.path] = Qm.source;
      return xm
    }

    function ym(mm, xm) {
      return mm < xm ? -1 : mm > xm ? 1 : 0
    }

    function em(mm) {
      const xm = new TextEncoder;
      let Qm = 0;
      for (const {
          source: am
        }
        of mm) Qm += xm.encode(am).byteLength;
      return Qm
    }

    function Fm(mm) {
      if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
      if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
      if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
      return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
    }
    const bm = /^(.*)\[rot\[([1-4])$/;

    function Vm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const am = new Map;
      xm.forEach(((mm, xm) => {
        let {
          numAnimStates: Qm,
          animStartIdx: Xm
        } = mm;
        for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
      }));
      const Xm = Object.entries(mm),
        Om = new Map;
      for (const [Vm, Dm] of Xm) {
        const mm = bm.exec(Vm);
        "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
      }
      const nm = mm => {
          const xm = bm.exec(mm);
          return xm && Om.has(xm[1]) ? {
            root: xm[1],
            rotation: Number(xm[2]) - 1
          } : null
        },
        gm = new Set(Xm.map((mm => {
          let [xm] = mm;
          return nm(xm)?.root ?? xm
        }))),
        Ym = (mm, Qm) => {
          const am = mm.replace(/_?0$/, "");
          return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
        },
        cm = new Map;
      for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
      const Km = Xm.reduce(((mm, xm) => {
          let [, Qm] = xm;
          return Math.max(mm, Qm + 1)
        }), 0),
        ym = Array.from({
          length: Km
        }, ((mm, xm) => ({
          id: xm + 1,
          rotation: 0
        }))),
        em = new Map,
        Fm = new Map;
      for (const [bm, Vm] of Xm) {
        const mm = nm(bm),
          xm = am.get(Vm);
        if (void 0 !== xm) {
          const Qm = cm.get(xm);
          Fm.set(bm, {
            name: bm,
            texture: Qm,
            kind: "frame"
          }), mm && !Fm.has(mm.root) && Fm.set(mm.root, {
            name: mm.root,
            texture: Qm,
            kind: "frame"
          });
          continue
        }
        const Qm = cm.get(Vm),
          Xm = mm?.root ?? bm;
        if (Qm !== Xm && Fm.set(Xm, {
            name: Xm,
            texture: Qm,
            kind: "frame"
          }), mm) {
          const xm = Om.get(mm.root);
          ym[Vm] = {
            id: xm,
            rotation: mm.rotation
          }, em.set(Qm, xm), Fm.set(bm, {
            name: bm,
            texture: Qm,
            kind: "rotation"
          })
        } else em.set(Qm, Vm + 1)
      }
      for (const bm of em.keys()) Fm.delete(bm);
      for (const [bm, Vm] of Qm) {
        const mm = em.get(Vm);
        void 0 === mm || em.has(bm) || (em.set(bm, mm), Fm.delete(bm))
      }
      return {
        named: [...em].sort(((mm, xm) => {
          let [Qm] = mm, [am] = xm;
          return Qm < am ? -1 : Qm > am ? 1 : 0
        })).map((mm => {
          let [xm, Qm] = mm;
          return {
            name: xm,
            id: Qm
          }
        })),
        aliases: [...Fm.values()],
        layers: ym
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);