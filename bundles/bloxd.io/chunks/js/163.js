export const id = 163;
export const ids = [163, 165, 202, 203, 207];
export const modules = {
  8120: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV.l,
      f: () => iV,
      h: () => kV.q
    });
    var kV = FV(8124);
    const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
      strict: VV,
      program: GV
    })))))
  },
  10411: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      forgetOwnShaderPack: () => OV,
      forgetShaderPackActiveHint: () => UV,
      isOtherApiVersion: () => BV,
      isShaderPackActive: () => pV,
      loadOwnShaderPack: () => oV,
      pageShaderPackValidationVersion: () => mV,
      reconcileStoredShaderPackHint: () => CV,
      removeShaderPack: () => TV,
      removeShaderPackIf: () => cV,
      replaceShaderPack: () => tV,
      restoreOwnShaderPack: () => wV,
      saveShaderPack: () => gV,
      shaderPackNeedsCheck: () => DV,
      storedPackOutcome: () => aV,
      storedShaderPackFiles: () => jV,
      switchShaderPack: () => YV,
      toStoredShaderPack: () => LV
    });
    var kV = FV(8124),
      iV = FV(8120),
      lV = FV(36),
      fV = FV(5868),
      KV = FV(1114),
      yV = FV(5822),
      IV = FV(10419),
      dV = FV(10393);
    const XV = "shaderPackOwn";
    let MV = null;

    function LV(VV, GV, FV) {
      return {
        manifest: VV.manifest,
        files: (0, kV.v)(VV.files),
        validation: GV,
        ...FV && {
          listing: FV
        }
      }
    }

    function jV(VV) {
      return Object.keys(VV.files).map((GV => ({
        path: GV,
        source: VV.files[GV]
      })))
    }
    let RV = Promise.resolve();

    function eV(VV) {
      const GV = RV.then(VV);
      return RV = GV.catch((() => {})), GV
    }

    function gV(VV, GV) {
      return eV((async () => {
        const FV = await qV(VV, GV);
        return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
      }))
    }

    function YV(VV, GV) {
      return eV((async () => {
        const FV = await (0, IV.i)(!0);
        return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
      }))
    }

    function wV(VV) {
      return eV((async () => {
        var GV;
        const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
        return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
      }))
    }
    async function oV() {
      var VV;
      return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
    }

    function OV() {
      return eV((async () => {
        await lV.g.removeItem(XV)
      }))
    }

    function tV(VV, GV, FV) {
      return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
    }
    async function qV(VV, GV) {
      const FV = await lV.g.setItem(IV.e, VV);
      return FV && JV(VV, GV), FV
    }
    async function AV() {
      await lV.g.removeItem(IV.e), (0, KV.i)(null)
    }

    function TV() {
      return eV(AV)
    }

    function cV(VV) {
      return eV((async () => {
        const GV = await (0, IV.i)(!0);
        return !(null === GV || !VV(GV)) && (await AV(), !0)
      }))
    }

    function pV(VV, GV) {
      return "active" === aV(VV, GV).kind
    }

    function aV(VV, GV) {
      var FV;
      if (null === VV) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, fV.p)(VV)) return {
        kind: "active"
      };
      if (BV(VV)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === GV) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kV = DV(VV, GV);
      return !kV && VV.validation.ok ? {
        kind: "active"
      } : void 0 !== VV.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kV ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function BV(VV) {
      return !(0, iV.h)(VV.manifest.apiVersion)
    }

    function mV(VV) {
      return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
    }

    function DV(VV, GV) {
      var FV;
      return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
    }

    function CV(VV) {
      return eV((async () => {
        const GV = await (0, IV.i)(!0);
        (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
      }))
    }

    function UV() {
      return eV((async () => {
        (0, KV.i)(null)
      }))
    }

    function JV(VV, GV) {
      null !== VV && pV(VV, GV) && !(0, yV.shaderPackPresetTestStopsForcing)(VV) ? (0, KV.i)(null !== (0, fV.s)(VV) ? "builtIn" : "active") : (0, KV.i)(null)
    }
  },
  10419: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => lV
    });
    var kV = FV(36);
    const iV = "shaderPack";
    async function lV() {
      var VV;
      let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
    }
  },
  10393: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      shaderPackTextures: () => KV
    });
    var kV = FV(8124);
    let iV = null,
      lV = null;

    function fV() {
      return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: GV,
          textureNameToIndex: FV,
          textureAnimationData: lV
        } = VV;
        return iV ??= (0, kV.o)(FV, lV, GV), iV
      })), lV
    }

    function KV() {
      if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return iV
    }
  },
  8124: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => fV,
      l: () => kV,
      o: () => RV,
      p: () => XV,
      q: () => iV,
      t: () => lV,
      u: () => IV,
      v: () => dV,
      y: () => MV
    });
    const kV = 5;

    function iV(VV) {
      return VV === kV
    }

    function lV(VV) {
      return [...VV.features]
    }
    const fV = 262144,
      KV = 256,
      yV = 256;

    function IV(VV) {
      if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
      const GV = [];
      for (const [FV, kV] of Object.entries(VV)) {
        if ("string" !== typeof kV) return `${FV} isn't text.`;
        GV.push({
          path: FV,
          source: kV
        })
      }
      return GV.sort(((VV, GV) => XV(VV.path, GV.path))),
        function(VV) {
          if (0 === VV.length) return "The pack has no .wgsl files.";
          if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
          const GV = new Set;
          for (const {
              path: FV
            }
            of VV) {
            const VV = LV(FV);
            if (null !== VV) return VV;
            if (GV.has(FV)) return `The pack has two files at ${FV}.`;
            GV.add(FV)
          }
          return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
        }(GV) ?? GV
    }

    function dV(VV) {
      const GV = {};
      for (const FV of VV) GV[FV.path] = FV.source;
      return GV
    }

    function XV(VV, GV) {
      return VV < GV ? -1 : VV > GV ? 1 : 0
    }

    function MV(VV) {
      const GV = new TextEncoder;
      let FV = 0;
      for (const {
          source: kV
        }
        of VV) FV += GV.encode(kV).byteLength;
      return FV
    }

    function LV(VV) {
      if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
      if (VV.length > yV) return `A file path is over ${yV} characters.`;
      if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
      return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
    }
    const jV = /^(.*)\[rot\[([1-4])$/;

    function RV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kV = new Map;
      GV.forEach(((VV, GV) => {
        let {
          numAnimStates: FV,
          animStartIdx: iV
        } = VV;
        for (let lV = 1; lV < FV; lV++) kV.set(iV + lV - 1, GV)
      }));
      const iV = Object.entries(VV),
        lV = new Map;
      for (const [RV, eV] of iV) {
        const VV = jV.exec(RV);
        "1" === VV?.[2] && lV.set(VV[1], eV + 1)
      }
      const fV = VV => {
          const GV = jV.exec(VV);
          return GV && lV.has(GV[1]) ? {
            root: GV[1],
            rotation: Number(GV[2]) - 1
          } : null
        },
        KV = new Set(iV.map((VV => {
          let [GV] = VV;
          return fV(GV)?.root ?? GV
        }))),
        yV = (VV, FV) => {
          const kV = VV.replace(/_?0$/, "");
          return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
        },
        IV = new Map;
      for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
      const dV = iV.reduce(((VV, GV) => {
          let [, FV] = GV;
          return Math.max(VV, FV + 1)
        }), 0),
        XV = Array.from({
          length: dV
        }, ((VV, GV) => ({
          id: GV + 1,
          rotation: 0
        }))),
        MV = new Map,
        LV = new Map;
      for (const [jV, RV] of iV) {
        const VV = fV(jV),
          GV = kV.get(RV);
        if (void 0 !== GV) {
          const FV = IV.get(GV);
          LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "frame"
          }), VV && !LV.has(VV.root) && LV.set(VV.root, {
            name: VV.root,
            texture: FV,
            kind: "frame"
          });
          continue
        }
        const FV = IV.get(RV),
          iV = VV?.root ?? jV;
        if (FV !== iV && LV.set(iV, {
            name: iV,
            texture: FV,
            kind: "frame"
          }), VV) {
          const GV = lV.get(VV.root);
          XV[RV] = {
            id: GV,
            rotation: VV.rotation
          }, MV.set(FV, GV), LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "rotation"
          })
        } else MV.set(FV, RV + 1)
      }
      for (const jV of MV.keys()) LV.delete(jV);
      for (const [jV, RV] of FV) {
        const VV = MV.get(RV);
        void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
      }
      return {
        named: [...MV].sort(((VV, GV) => {
          let [FV] = VV, [kV] = GV;
          return FV < kV ? -1 : FV > kV ? 1 : 0
        })).map((VV => {
          let [GV, FV] = VV;
          return {
            name: GV,
            id: FV
          }
        })),
        aliases: [...LV.values()],
        layers: XV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);