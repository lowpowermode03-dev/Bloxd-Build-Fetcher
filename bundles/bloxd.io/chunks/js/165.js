export const id = 165;
export const ids = [165, 167, 206, 207, 210];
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
  11107: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      forgetOwnShaderPack: () => Mm,
      forgetShaderPackActiveHint: () => zm,
      isOtherApiVersion: () => Zm,
      isShaderPackActive: () => tm,
      loadOwnShaderPack: () => pm,
      pageShaderPackValidationVersion: () => Cm,
      reconcileStoredShaderPackHint: () => om,
      removeShaderPack: () => cm,
      removeShaderPackIf: () => Xm,
      replaceShaderPack: () => Km,
      restoreOwnShaderPack: () => sm,
      saveShaderPack: () => Im,
      shaderPackNeedsCheck: () => nm,
      storedPackOutcome: () => jm,
      storedShaderPackFiles: () => km,
      switchShaderPack: () => Nm,
      toStoredShaderPack: () => am
    });
    var dm = Um(8818),
      xm = Um(8811),
      Am = Um(25),
      Dm = Um(6435),
      Bm = Um(1072),
      Pm = Um(6392),
      Lm = Um(11114),
      Fm = Um(11078);
    const hm = "shaderPackOwn";
    let bm = null;

    function am(mm, Hm, Um) {
      return {
        manifest: mm.manifest,
        files: (0, dm.A)(mm.files),
        validation: Hm,
        ...Um && {
          listing: Um
        }
      }
    }

    function km(mm) {
      return Object.keys(mm.files).map((Hm => ({
        path: Hm,
        source: mm.files[Hm]
      })))
    }
    let Rm = Promise.resolve();

    function lm(mm) {
      const Hm = Rm.then(mm);
      return Rm = Hm.catch((() => {})), Hm
    }

    function Im(mm, Hm) {
      return lm((async () => {
        const Um = await Qm(mm, Hm);
        return Um && void 0 === mm.preset && await Am.e.removeItem(hm), Um
      }))
    }

    function Nm(mm, Hm) {
      return lm((async () => {
        const Um = await (0, Lm.f)(!0);
        return !(null !== Um && void 0 === Um.preset && !await Am.e.setItem(hm, Um)) && (null === mm ? (await qm(), !0) : Qm(mm, Hm))
      }))
    }

    function sm(mm) {
      return lm((async () => {
        var Hm;
        const Um = null !== (Hm = await Am.e.getItem(hm)) && void 0 !== Hm ? Hm : null;
        return null !== Um && await Qm(Um, mm) ? (await Am.e.removeItem(hm), Um) : null
      }))
    }
    async function pm() {
      var mm;
      return null !== (mm = await Am.e.getItem(hm)) && void 0 !== mm ? mm : null
    }

    function Mm() {
      return lm((async () => {
        await Am.e.removeItem(hm)
      }))
    }

    function Km(mm, Hm, Um) {
      return lm((async () => JSON.stringify(await (0, Lm.f)()) === JSON.stringify(mm) && (null === Hm ? (await qm(), !0) : Qm(Hm, Um))))
    }
    async function Qm(mm, Hm) {
      const Um = await Am.e.setItem(Lm.e, mm);
      return Um && Jm(mm, Hm), Um
    }
    async function qm() {
      await Am.e.removeItem(Lm.e), (0, Bm.h)(null)
    }

    function cm() {
      return lm(qm)
    }

    function Xm(mm) {
      return lm((async () => {
        const Hm = await (0, Lm.f)(!0);
        return !(null === Hm || !mm(Hm)) && (await qm(), !0)
      }))
    }

    function tm(mm, Hm) {
      return "active" === jm(mm, Hm).kind
    }

    function jm(mm, Hm) {
      var Um;
      if (null === mm) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Dm.e)(mm)) return {
        kind: "active"
      };
      if (Zm(mm)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Um = mm.validation) || void 0 === Um ? void 0 : Um.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === Hm) return {
        kind: "none",
        reason: "noCompiler"
      };
      const dm = nm(mm, Hm);
      return !dm && mm.validation.ok ? {
        kind: "active"
      } : void 0 !== mm.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: dm ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function Zm(mm) {
      return !(0, xm.i)(mm.manifest.apiVersion)
    }

    function Cm(mm) {
      return bm ??= mm.jT((0, Fm.shaderPackTextures)()), bm
    }

    function nm(mm, Hm) {
      var Um;
      return (null === (Um = mm.validation) || void 0 === Um ? void 0 : Um.headerVersion) !== Cm(Hm)
    }

    function om(mm) {
      return lm((async () => {
        const Hm = await (0, Lm.f)(!0);
        (null !== mm || null !== Hm && null !== (0, Dm.i)(Hm)) && Jm(Hm, mm)
      }))
    }

    function zm() {
      return lm((async () => {
        (0, Bm.h)(null)
      }))
    }

    function Jm(mm, Hm) {
      null !== mm && tm(mm, Hm) && !(0, Pm.shaderPackPresetTestStopsForcing)(mm) ? (0, Bm.h)(null !== (0, Dm.i)(mm) ? "builtIn" : "active") : (0, Bm.h)(null)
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