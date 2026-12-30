export const id = 166;
export const ids = [166, 167, 206];
export const modules = {
  8871: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK.e,
      e: () => aK,
      h: () => pK.m
    });
    var pK = iK(8877);
    const aK = [!1, !0].flatMap((KK => ["terrain", "liquid", "model", "sky"].map((wK => ({
      strict: KK,
      program: wK
    })))))
  },
  42657: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      ShaderPackPage: () => sK,
      harnessShaderPackMode: () => cK,
      setHarnessUrlShaderPack: () => RK,
      shaderPackPage: () => tK
    });
    var pK = iK(96),
      aK = (iK(6456), iK(6479)),
      AK = iK(6465),
      XK = (iK(8871), iK(6452)),
      VK = iK(1055),
      rK = iK(11239),
      QK = iK(6438),
      WK = iK(6471);
    iK(11216);
    const UK = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      vK = {
        status: "none"
      };
    class sK {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, XK.h)(pK.featureFlags.settings.canUseShaderPacks) && !(0, WK.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), jK().then((KK => {
            KK && (0, VK.i)(null)
          })), this.stored;
          this.prefetchHint() && !(0, VK.h)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, XK.f)(pK.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const KK = await this.load();
        return "active" === KK.status ? KK.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, AK.e)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((KK => "active" === KK.status && (0, QK.shaderPackPresetTestDroppedHere)(KK.pack) ? vK : KK))
      }
      hasNone() {
        var KK;
        return "none" === (null === (KK = this.resolved) || void 0 === KK ? void 0 : KK.status)
      }
      presetLabel(KK) {
        var wK, iK;
        return KK && "active" === (null === (wK = this.resolved) || void 0 === wK ? void 0 : wK.status) ? null !== (iK = this.resolved.pack.preset) && void 0 !== iK ? iK : "custom" : "none"
      }
      block(KK) {
        this.resolved = {
          status: "blocked",
          messageKey: KK,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const KK = this.read().catch((KK => (console.error("Failed to load the shader pack", KK), vK))).then((wK => (this.pagePack === KK && (this.resolved = wK), wK)));
          this.pagePack = KK
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([iK.e(106), iK.e(202), iK.e(203), iK.e(209)]).then((() => iK(55200))).then((KK => (KK.prefetchCompiler(), KK))), this.compiling
      }
      async readStored() {
        const KK = await jK();
        if (!KK) return KK;
        const wK = null !== (0, aK.k)(KK);
        void 0 === KK.preset || wK || iK.e(341).then((() => iK(44345))).catch((() => {}));
        return (wK ? iK.e(210).then((() => iK(11236))).then((KK => {
          let {
            reconcileStoredShaderPackHint: wK
          } = KK;
          return () => wK(null)
        })) : this.compiler().then((KK => KK.reconcileHint))).then((async KK => (await this.pagePack, KK()))).catch((KK => {
          console.error("Failed to correct the shader pack hint", KK)
        })), KK
      }
      async read() {
        const KK = await this.preload();
        if (!KK) return (0, WK.shaderPackPresetV2LowHere)() ? UK : null !== null ? null : vK;
        const wK = (0, aK.k)(KK);
        if (null === wK) return (await this.compiler()).compilePagePack(KK);
        if (!await (0, aK.n)(KK)) return vK;
        const {
          name: iK
        } = KK.manifest;
        return {
          status: "active",
          pack: {
            name: iK,
            builtIn: wK,
            ...KK.preset && {
              preset: KK.preset,
              presetCopy: KK
            }
          }
        }
      }
    }
    async function jK() {
      if (!(0, XK.i)(pK.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const KK = await (0, rK.g)(!0);
        return KK || (0, VK.i)("none"), await (0, WK.startShaderPackPresetV2)(KK), KK
      } catch (KK) {
        return console.error("Failed to read the stored shader pack", KK), (0, VK.i)(null), null
      }
    }
    const tK = new sK;

    function RK(KK, wK) {}

    function cK() {
      return null
    }
  },
  11239: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => AK
    });
    var pK = iK(36);
    const aK = "shaderPack";
    async function AK() {
      var KK;
      let wK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (KK = await pK.c.getItem(aK, wK)) && void 0 !== KK ? KK : null
    }
  },
  11216: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      shaderPackTextures: () => VK
    });
    var pK = iK(8877);
    let aK = null,
      AK = null;

    function XK() {
      return AK ??= Promise.all([iK.e(102), iK.e(178)]).then((() => iK(44337))).then((KK => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: wK,
          textureNameToIndex: iK,
          textureAnimationData: AK
        } = KK;
        return aK ??= (0, pK.h)(iK, AK, wK), aK
      })), AK
    }

    function VK() {
      if (null === aK) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aK
    }
  },
  8877: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => vK,
      c: () => VK,
      d: () => XK,
      e: () => pK,
      h: () => tK,
      i: () => UK,
      m: () => aK,
      q: () => AK,
      t: () => QK,
      x: () => WK
    });
    const pK = 5;

    function aK(KK) {
      return KK === pK
    }

    function AK(KK) {
      return [...KK.features]
    }
    const XK = 262144,
      VK = 256,
      rK = 256;

    function QK(KK) {
      if ("object" !== typeof KK || null === KK || Array.isArray(KK)) return "The pack has no files.";
      const wK = [];
      for (const [iK, pK] of Object.entries(KK)) {
        if ("string" !== typeof pK) return `${iK} isn't text.`;
        wK.push({
          path: iK,
          source: pK
        })
      }
      return wK.sort(((KK, wK) => UK(KK.path, wK.path))),
        function(KK) {
          if (0 === KK.length) return "The pack has no .wgsl files.";
          if (KK.length > VK) return `The pack has more than ${VK} .wgsl files.`;
          const wK = new Set;
          for (const {
              path: iK
            }
            of KK) {
            const KK = sK(iK);
            if (null !== KK) return KK;
            if (wK.has(iK)) return `The pack has two files at ${iK}.`;
            wK.add(iK)
          }
          return vK(KK) > XK ? `The pack's .wgsl files are over ${XK/1024} KB in total.` : null
        }(wK) ?? wK
    }

    function WK(KK) {
      const wK = {};
      for (const iK of KK) wK[iK.path] = iK.source;
      return wK
    }

    function UK(KK, wK) {
      return KK < wK ? -1 : KK > wK ? 1 : 0
    }

    function vK(KK) {
      const wK = new TextEncoder;
      let iK = 0;
      for (const {
          source: pK
        }
        of KK) iK += wK.encode(pK).byteLength;
      return iK
    }

    function sK(KK) {
      if (!KK.toLowerCase().endsWith(".wgsl")) return `${KK} isn't a .wgsl file.`;
      if (KK.length > rK) return `A file path is over ${rK} characters.`;
      if (KK.includes("\\") || /[\u0000-\u001f]/.test(KK)) return `${KK} isn't a valid file path.`;
      return KK.split("/").some((KK => "" === KK || "." === KK || ".." === KK)) ? `${KK} isn't a valid file path.` : null
    }
    const jK = /^(.*)\[rot\[([1-4])$/;

    function tK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const pK = new Map;
      wK.forEach(((KK, wK) => {
        let {
          numAnimStates: iK,
          animStartIdx: aK
        } = KK;
        for (let AK = 1; AK < iK; AK++) pK.set(aK + AK - 1, wK)
      }));
      const aK = Object.entries(KK),
        AK = new Map;
      for (const [tK, RK] of aK) {
        const KK = jK.exec(tK);
        "1" === KK?.[2] && AK.set(KK[1], RK + 1)
      }
      const XK = KK => {
          const wK = jK.exec(KK);
          return wK && AK.has(wK[1]) ? {
            root: wK[1],
            rotation: Number(wK[2]) - 1
          } : null
        },
        VK = new Set(aK.map((KK => {
          let [wK] = KK;
          return XK(wK)?.root ?? wK
        }))),
        rK = (KK, iK) => {
          const pK = KK.replace(/_?0$/, "");
          return (wK[iK]?.numAnimStates ?? 0) > 1 && !VK.has(pK) ? pK : KK
        },
        QK = new Map;
      for (const [jK, tK] of aK) QK.set(tK, rK(XK(jK)?.root ?? jK, tK));
      const WK = aK.reduce(((KK, wK) => {
          let [, iK] = wK;
          return Math.max(KK, iK + 1)
        }), 0),
        UK = Array.from({
          length: WK
        }, ((KK, wK) => ({
          id: wK + 1,
          rotation: 0
        }))),
        vK = new Map,
        sK = new Map;
      for (const [jK, tK] of aK) {
        const KK = XK(jK),
          wK = pK.get(tK);
        if (void 0 !== wK) {
          const iK = QK.get(wK);
          sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "frame"
          }), KK && !sK.has(KK.root) && sK.set(KK.root, {
            name: KK.root,
            texture: iK,
            kind: "frame"
          });
          continue
        }
        const iK = QK.get(tK),
          aK = KK?.root ?? jK;
        if (iK !== aK && sK.set(aK, {
            name: aK,
            texture: iK,
            kind: "frame"
          }), KK) {
          const wK = AK.get(KK.root);
          UK[tK] = {
            id: wK,
            rotation: KK.rotation
          }, vK.set(iK, wK), sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "rotation"
          })
        } else vK.set(iK, tK + 1)
      }
      for (const jK of vK.keys()) sK.delete(jK);
      for (const [jK, tK] of iK) {
        const KK = vK.get(tK);
        void 0 === KK || vK.has(jK) || (vK.set(jK, KK), sK.delete(jK))
      }
      return {
        named: [...vK].sort(((KK, wK) => {
          let [iK] = KK, [pK] = wK;
          return iK < pK ? -1 : iK > pK ? 1 : 0
        })).map((KK => {
          let [wK, iK] = KK;
          return {
            name: wK,
            id: iK
          }
        })),
        aliases: [...sK.values()],
        layers: UK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);