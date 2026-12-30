export const id = 167;
export const ids = [167, 168, 207];
export const modules = {
  8816: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD.j,
      e: () => mD,
      i: () => cD.t
    });
    var cD = aD(8818);
    const mD = [!1, !0].flatMap((DD => ["terrain", "liquid", "model", "sky"].map((ED => ({
      strict: DD,
      program: ED
    })))))
  },
  42967: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      ShaderPackPage: () => SD,
      harnessShaderPackMode: () => VD,
      setHarnessUrlShaderPack: () => jD,
      shaderPackPage: () => FD
    });
    var cD = aD(104),
      mD = (aD(6484), aD(6507)),
      kD = aD(6490),
      TD = (aD(8816), aD(6482)),
      vD = aD(1080),
      nD = aD(11129),
      sD = aD(6470),
      ID = aD(6503);
    aD(11104);
    const uD = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      yD = {
        status: "none"
      };
    class SD {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, TD.f)(cD.featureFlags.settings.canUseShaderPacks) && !(0, ID.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), CD().then((DD => {
            DD && (0, vD.i)(null)
          })), this.stored;
          this.prefetchHint() && !(0, vD.h)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, TD.d)(cD.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const DD = await this.load();
        return "active" === DD.status ? DD.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, kD.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((DD => "active" === DD.status && (0, sD.shaderPackPresetTestDroppedHere)(DD.pack) ? yD : DD))
      }
      hasNone() {
        var DD;
        return "none" === (null === (DD = this.resolved) || void 0 === DD ? void 0 : DD.status)
      }
      presetLabel(DD) {
        var ED, aD;
        return DD && "active" === (null === (ED = this.resolved) || void 0 === ED ? void 0 : ED.status) ? null !== (aD = this.resolved.pack.preset) && void 0 !== aD ? aD : "custom" : "none"
      }
      block(DD) {
        this.resolved = {
          status: "blocked",
          messageKey: DD,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const DD = this.read().catch((DD => (console.error("Failed to load the shader pack", DD), yD))).then((ED => (this.pagePack === DD && (this.resolved = ED), ED)));
          this.pagePack = DD
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([aD.e(107), aD.e(203), aD.e(204), aD.e(210)]).then((() => aD(55448))).then((DD => (DD.prefetchCompiler(), DD))), this.compiling
      }
      async readStored() {
        const DD = await CD();
        if (!DD) return DD;
        const ED = null !== (0, mD.o)(DD);
        void 0 === DD.preset || ED || aD.e(343).then((() => aD(44678))).catch((() => {}));
        return (ED ? aD.e(211).then((() => aD(11122))).then((DD => {
          let {
            reconcileStoredShaderPackHint: ED
          } = DD;
          return () => ED(null)
        })) : this.compiler().then((DD => DD.reconcileHint))).then((async DD => (await this.pagePack, DD()))).catch((DD => {
          console.error("Failed to correct the shader pack hint", DD)
        })), DD
      }
      async read() {
        const DD = await this.preload();
        if (!DD) return (0, ID.shaderPackPresetV2LowHere)() ? uD : null !== null ? null : yD;
        const ED = (0, mD.o)(DD);
        if (null === ED) return (await this.compiler()).compilePagePack(DD);
        if (!await (0, mD.r)(DD)) return yD;
        const {
          name: aD
        } = DD.manifest;
        return {
          status: "active",
          pack: {
            name: aD,
            builtIn: ED,
            ...DD.preset && {
              preset: DD.preset,
              presetCopy: DD
            }
          }
        }
      }
    }
    async function CD() {
      if (!(0, TD.g)(cD.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const DD = await (0, nD.g)(!0);
        return DD || (0, vD.i)("none"), await (0, ID.startShaderPackPresetV2)(DD), DD
      } catch (DD) {
        return console.error("Failed to read the stored shader pack", DD), (0, vD.i)(null), null
      }
    }
    const FD = new SD;

    function jD(DD, ED) {}

    function VD() {
      return null
    }
  },
  11129: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      g: () => kD
    });
    var cD = aD(44);
    const mD = "shaderPack";
    async function kD() {
      var DD;
      let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (DD = await cD.d.getItem(mD, ED)) && void 0 !== DD ? DD : null
    }
  },
  11104: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      shaderPackTextures: () => vD
    });
    var cD = aD(8818);
    let mD = null,
      kD = null;

    function TD() {
      return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ED,
          textureNameToIndex: aD,
          textureAnimationData: kD
        } = DD;
        return mD ??= (0, cD.n)(aD, kD, ED), mD
      })), kD
    }

    function vD() {
      if (null === mD) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return mD
    }
  },
  8818: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => ID,
      D: () => yD,
      d: () => vD,
      f: () => TD,
      j: () => cD,
      n: () => FD,
      p: () => uD,
      t: () => mD,
      w: () => kD,
      y: () => sD
    });
    const cD = 5;

    function mD(DD) {
      return DD === cD
    }

    function kD(DD) {
      return [...DD.features]
    }
    const TD = 262144,
      vD = 256,
      nD = 256;

    function sD(DD) {
      if ("object" !== typeof DD || null === DD || Array.isArray(DD)) return "The pack has no files.";
      const ED = [];
      for (const [aD, cD] of Object.entries(DD)) {
        if ("string" !== typeof cD) return `${aD} isn't text.`;
        ED.push({
          path: aD,
          source: cD
        })
      }
      return ED.sort(((DD, ED) => uD(DD.path, ED.path))),
        function(DD) {
          if (0 === DD.length) return "The pack has no .wgsl files.";
          if (DD.length > vD) return `The pack has more than ${vD} .wgsl files.`;
          const ED = new Set;
          for (const {
              path: aD
            }
            of DD) {
            const DD = SD(aD);
            if (null !== DD) return DD;
            if (ED.has(aD)) return `The pack has two files at ${aD}.`;
            ED.add(aD)
          }
          return yD(DD) > TD ? `The pack's .wgsl files are over ${TD/1024} KB in total.` : null
        }(ED) ?? ED
    }

    function ID(DD) {
      const ED = {};
      for (const aD of DD) ED[aD.path] = aD.source;
      return ED
    }

    function uD(DD, ED) {
      return DD < ED ? -1 : DD > ED ? 1 : 0
    }

    function yD(DD) {
      const ED = new TextEncoder;
      let aD = 0;
      for (const {
          source: cD
        }
        of DD) aD += ED.encode(cD).byteLength;
      return aD
    }

    function SD(DD) {
      if (!DD.toLowerCase().endsWith(".wgsl")) return `${DD} isn't a .wgsl file.`;
      if (DD.length > nD) return `A file path is over ${nD} characters.`;
      if (DD.includes("\\") || /[\u0000-\u001f]/.test(DD)) return `${DD} isn't a valid file path.`;
      return DD.split("/").some((DD => "" === DD || "." === DD || ".." === DD)) ? `${DD} isn't a valid file path.` : null
    }
    const CD = /^(.*)\[rot\[([1-4])$/;

    function FD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const cD = new Map;
      ED.forEach(((DD, ED) => {
        let {
          numAnimStates: aD,
          animStartIdx: mD
        } = DD;
        for (let kD = 1; kD < aD; kD++) cD.set(mD + kD - 1, ED)
      }));
      const mD = Object.entries(DD),
        kD = new Map;
      for (const [FD, jD] of mD) {
        const DD = CD.exec(FD);
        "1" === DD?.[2] && kD.set(DD[1], jD + 1)
      }
      const TD = DD => {
          const ED = CD.exec(DD);
          return ED && kD.has(ED[1]) ? {
            root: ED[1],
            rotation: Number(ED[2]) - 1
          } : null
        },
        vD = new Set(mD.map((DD => {
          let [ED] = DD;
          return TD(ED)?.root ?? ED
        }))),
        nD = (DD, aD) => {
          const cD = DD.replace(/_?0$/, "");
          return (ED[aD]?.numAnimStates ?? 0) > 1 && !vD.has(cD) ? cD : DD
        },
        sD = new Map;
      for (const [CD, FD] of mD) sD.set(FD, nD(TD(CD)?.root ?? CD, FD));
      const ID = mD.reduce(((DD, ED) => {
          let [, aD] = ED;
          return Math.max(DD, aD + 1)
        }), 0),
        uD = Array.from({
          length: ID
        }, ((DD, ED) => ({
          id: ED + 1,
          rotation: 0
        }))),
        yD = new Map,
        SD = new Map;
      for (const [CD, FD] of mD) {
        const DD = TD(CD),
          ED = cD.get(FD);
        if (void 0 !== ED) {
          const aD = sD.get(ED);
          SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "frame"
          }), DD && !SD.has(DD.root) && SD.set(DD.root, {
            name: DD.root,
            texture: aD,
            kind: "frame"
          });
          continue
        }
        const aD = sD.get(FD),
          mD = DD?.root ?? CD;
        if (aD !== mD && SD.set(mD, {
            name: mD,
            texture: aD,
            kind: "frame"
          }), DD) {
          const ED = kD.get(DD.root);
          uD[FD] = {
            id: ED,
            rotation: DD.rotation
          }, yD.set(aD, ED), SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "rotation"
          })
        } else yD.set(aD, FD + 1)
      }
      for (const CD of yD.keys()) SD.delete(CD);
      for (const [CD, FD] of aD) {
        const DD = yD.get(FD);
        void 0 === DD || yD.has(CD) || (yD.set(CD, DD), SD.delete(CD))
      }
      return {
        named: [...yD].sort(((DD, ED) => {
          let [aD] = DD, [cD] = ED;
          return aD < cD ? -1 : aD > cD ? 1 : 0
        })).map((DD => {
          let [ED, aD] = DD;
          return {
            name: ED,
            id: aD
          }
        })),
        aliases: [...SD.values()],
        layers: uD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);