export const id = 166;
export const ids = [166, 167, 208];
export const modules = {
  8946: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC.k,
      h: () => wC,
      k: () => IC.p
    });
    var IC = zC(8952);
    const wC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model", "sky"].map((FC => ({
      strict: CC,
      program: FC
    })))))
  },
  42955: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      ShaderPackPage: () => MC,
      harnessShaderPackMode: () => JC,
      setHarnessUrlShaderPack: () => tC,
      shaderPackPage: () => iC
    });
    var IC = zC(119),
      wC = (zC(6603), zC(6623)),
      cC = zC(6608),
      gC = (zC(8946), zC(6599)),
      yC = zC(1173),
      kC = zC(11401),
      GC = zC(6584),
      vC = zC(6619);
    zC(11363);
    const pC = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      nC = {
        status: "none"
      };
    class MC {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, gC.e)(IC.featureFlags.settings.canUseShaderPacks) && !(0, vC.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), NC().then((CC => {
            CC && (0, yC.i)(null)
          })), this.stored;
          this.prefetchHint() && !(0, yC.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, gC.c)(IC.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const CC = await this.load();
        return "active" === CC.status ? CC.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, cC.b)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((CC => "active" === CC.status && (0, GC.shaderPackPresetTestDroppedHere)(CC.pack) ? nC : CC))
      }
      hasNone() {
        var CC;
        return "none" === (null === (CC = this.resolved) || void 0 === CC ? void 0 : CC.status)
      }
      presetLabel(CC) {
        var FC, zC;
        return CC && "active" === (null === (FC = this.resolved) || void 0 === FC ? void 0 : FC.status) ? null !== (zC = this.resolved.pack.preset) && void 0 !== zC ? zC : "custom" : "none"
      }
      block(CC) {
        this.resolved = {
          status: "blocked",
          messageKey: CC,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const CC = this.read().catch((CC => (console.error("Failed to load the shader pack", CC), nC))).then((FC => (this.pagePack === CC && (this.resolved = FC), FC)));
          this.pagePack = CC
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([zC.e(107), zC.e(204), zC.e(205), zC.e(211)]).then((() => zC(55268))).then((CC => (CC.prefetchCompiler(), CC))), this.compiling
      }
      async readStored() {
        const CC = await NC();
        if (!CC) return CC;
        const FC = null !== (0, wC.o)(CC);
        void 0 === CC.preset || FC || zC.e(345).then((() => zC(44633))).catch((() => {}));
        return (FC ? zC.e(212).then((() => zC(11392))).then((CC => {
          let {
            reconcileStoredShaderPackHint: FC
          } = CC;
          return () => FC(null)
        })) : this.compiler().then((CC => CC.reconcileHint))).then((async CC => (await this.pagePack, CC()))).catch((CC => {
          console.error("Failed to correct the shader pack hint", CC)
        })), CC
      }
      async read() {
        const CC = await this.preload();
        if (!CC) return (0, vC.shaderPackPresetV2LowHere)() ? pC : null !== null ? null : nC;
        const FC = (0, wC.o)(CC);
        if (null === FC) return (await this.compiler()).compilePagePack(CC);
        if (!await (0, wC.r)(CC)) return nC;
        const {
          name: zC
        } = CC.manifest;
        return {
          status: "active",
          pack: {
            name: zC,
            builtIn: FC,
            ...CC.preset && {
              preset: CC.preset,
              presetCopy: CC
            }
          }
        }
      }
    }
    async function NC() {
      if (!(0, gC.g)(IC.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const CC = await (0, kC.e)(!0);
        return CC || (0, yC.i)("none"), await (0, vC.startShaderPackPresetV2)(CC), CC
      } catch (CC) {
        return console.error("Failed to read the stored shader pack", CC), (0, yC.i)(null), null
      }
    }
    const iC = new MC;

    function tC(CC, FC) {}

    function JC() {
      return null
    }
  },
  11401: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      e: () => cC
    });
    var IC = zC(53);
    const wC = "shaderPack";
    async function cC() {
      var CC;
      let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await IC.h.getItem(wC, FC)) && void 0 !== CC ? CC : null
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
  },
  8952: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC,
      k: () => IC,
      l: () => tC,
      n: () => nC,
      p: () => wC,
      q: () => cC,
      s: () => vC,
      w: () => pC,
      y: () => MC
    });
    const IC = 5;

    function wC(CC) {
      return CC === IC
    }

    function cC(CC) {
      return [...CC.features]
    }
    const gC = 262144,
      yC = 256,
      kC = 256;

    function GC(CC) {
      if (0 === CC.length) return "The pack has no .wgsl files.";
      if (CC.length > yC) return `The pack has more than ${yC} .wgsl files.`;
      const FC = new Set;
      for (const {
          path: zC
        }
        of CC) {
        const CC = NC(zC);
        if (null !== CC) return CC;
        if (FC.has(zC)) return `The pack has two files at ${zC}.`;
        FC.add(zC)
      }
      return MC(CC) > gC ? `The pack's .wgsl files are over ${gC/1024} KB in total.` : null
    }

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const FC = [];
      for (const [zC, IC] of Object.entries(CC)) {
        if ("string" !== typeof IC) return `${zC} isn't text.`;
        FC.push({
          path: zC,
          source: IC
        })
      }
      return FC.sort(((CC, FC) => nC(CC.path, FC.path))), GC(FC) ?? FC
    }

    function pC(CC) {
      const FC = {};
      for (const zC of CC) FC[zC.path] = zC.source;
      return FC
    }

    function nC(CC, FC) {
      return CC < FC ? -1 : CC > FC ? 1 : 0
    }

    function MC(CC) {
      const FC = new TextEncoder;
      let zC = 0;
      for (const {
          source: IC
        }
        of CC) zC += FC.encode(IC).byteLength;
      return zC
    }

    function NC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > kC) return `A file path is over ${kC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const iC = /^(.*)\[rot\[([1-4])$/;

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const IC = new Map;
      FC.forEach(((CC, FC) => {
        let {
          numAnimStates: zC,
          animStartIdx: wC
        } = CC;
        for (let cC = 1; cC < zC; cC++) IC.set(wC + cC - 1, FC)
      }));
      const wC = Object.entries(CC),
        cC = new Map;
      for (const [NC, tC] of wC) {
        const CC = iC.exec(NC);
        "1" === CC?.[2] && cC.set(CC[1], tC + 1)
      }
      const gC = CC => {
          const FC = iC.exec(CC);
          return FC && cC.has(FC[1]) ? {
            root: FC[1],
            rotation: Number(FC[2]) - 1
          } : null
        },
        yC = new Set(wC.map((CC => {
          let [FC] = CC;
          return gC(FC)?.root ?? FC
        }))),
        kC = (CC, zC) => {
          const IC = CC.replace(/_?0$/, "");
          return (FC[zC]?.numAnimStates ?? 0) > 1 && !yC.has(IC) ? IC : CC
        },
        GC = new Map;
      for (const [NC, iC] of wC) GC.set(iC, kC(gC(NC)?.root ?? NC, iC));
      const vC = wC.reduce(((CC, FC) => {
          let [, zC] = FC;
          return Math.max(CC, zC + 1)
        }), 0),
        pC = Array.from({
          length: vC
        }, ((CC, FC) => ({
          id: FC + 1,
          rotation: 0
        }))),
        nC = new Map,
        MC = new Map;
      for (const [NC, iC] of wC) {
        const CC = gC(NC),
          FC = IC.get(iC);
        if (void 0 !== FC) {
          const zC = GC.get(FC);
          MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "frame"
          }), CC && !MC.has(CC.root) && MC.set(CC.root, {
            name: CC.root,
            texture: zC,
            kind: "frame"
          });
          continue
        }
        const zC = GC.get(iC),
          wC = CC?.root ?? NC;
        if (zC !== wC && MC.set(wC, {
            name: wC,
            texture: zC,
            kind: "frame"
          }), CC) {
          const FC = cC.get(CC.root);
          pC[iC] = {
            id: FC,
            rotation: CC.rotation
          }, nC.set(zC, FC), MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "rotation"
          })
        } else nC.set(zC, iC + 1)
      }
      for (const NC of nC.keys()) MC.delete(NC);
      for (const [NC, iC] of zC) {
        const CC = nC.get(iC);
        void 0 === CC || nC.has(NC) || (nC.set(NC, CC), MC.delete(NC))
      }
      return {
        named: [...nC].sort(((CC, FC) => {
          let [zC] = CC, [IC] = FC;
          return zC < IC ? -1 : zC > IC ? 1 : 0
        })).map((CC => {
          let [FC, zC] = CC;
          return {
            name: FC,
            id: zC
          }
        })),
        aliases: [...MC.values()],
        layers: pC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);