export const id = 166;
export const ids = [166, 168, 207, 208, 211];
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
  11093: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      forgetOwnShaderPack: () => Am,
      forgetShaderPackActiveHint: () => Um,
      isOtherApiVersion: () => sm,
      isShaderPackActive: () => rm,
      loadOwnShaderPack: () => Jm,
      pageShaderPackValidationVersion: () => Gm,
      reconcileStoredShaderPackHint: () => hm,
      removeShaderPack: () => Sm,
      removeShaderPackIf: () => Tm,
      replaceShaderPack: () => Zm,
      restoreOwnShaderPack: () => tm,
      saveShaderPack: () => um,
      shaderPackNeedsCheck: () => fm,
      storedPackOutcome: () => dm,
      storedShaderPackFiles: () => bm,
      switchShaderPack: () => Pm,
      toStoredShaderPack: () => Fm
    });
    var am = Qm(8762),
      Xm = Qm(8753),
      Om = Qm(32),
      nm = Qm(6520),
      gm = Qm(1067),
      Ym = Qm(6464),
      cm = Qm(11097),
      Km = Qm(11074);
    const ym = "shaderPackOwn";
    let em = null;

    function Fm(mm, xm, Qm) {
      return {
        manifest: mm.manifest,
        files: (0, am.v)(mm.files),
        validation: xm,
        ...Qm && {
          listing: Qm
        }
      }
    }

    function bm(mm) {
      return Object.keys(mm.files).map((xm => ({
        path: xm,
        source: mm.files[xm]
      })))
    }
    let Vm = Promise.resolve();

    function Dm(mm) {
      const xm = Vm.then(mm);
      return Vm = xm.catch((() => {})), xm
    }

    function um(mm, xm) {
      return Dm((async () => {
        const Qm = await km(mm, xm);
        return Qm && void 0 === mm.preset && await Om.e.removeItem(ym), Qm
      }))
    }

    function Pm(mm, xm) {
      return Dm((async () => {
        const Qm = await (0, cm.d)(!0);
        return !(null !== Qm && void 0 === Qm.preset && !await Om.e.setItem(ym, Qm)) && (null === mm ? (await om(), !0) : km(mm, xm))
      }))
    }

    function tm(mm) {
      return Dm((async () => {
        var xm;
        const Qm = null !== (xm = await Om.e.getItem(ym)) && void 0 !== xm ? xm : null;
        return null !== Qm && await km(Qm, mm) ? (await Om.e.removeItem(ym), Qm) : null
      }))
    }
    async function Jm() {
      var mm;
      return null !== (mm = await Om.e.getItem(ym)) && void 0 !== mm ? mm : null
    }

    function Am() {
      return Dm((async () => {
        await Om.e.removeItem(ym)
      }))
    }

    function Zm(mm, xm, Qm) {
      return Dm((async () => JSON.stringify(await (0, cm.d)()) === JSON.stringify(mm) && (null === xm ? (await om(), !0) : km(xm, Qm))))
    }
    async function km(mm, xm) {
      const Qm = await Om.e.setItem(cm.b, mm);
      return Qm && Nm(mm, xm), Qm
    }
    async function om() {
      await Om.e.removeItem(cm.b), (0, gm.k)(null)
    }

    function Sm() {
      return Dm(om)
    }

    function Tm(mm) {
      return Dm((async () => {
        const xm = await (0, cm.d)(!0);
        return !(null === xm || !mm(xm)) && (await om(), !0)
      }))
    }

    function rm(mm, xm) {
      return "active" === dm(mm, xm).kind
    }

    function dm(mm, xm) {
      var Qm;
      if (null === mm) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, nm.j)(mm)) return {
        kind: "active"
      };
      if (sm(mm)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === xm) return {
        kind: "none",
        reason: "noCompiler"
      };
      const am = fm(mm, xm);
      return !am && mm.validation.ok ? {
        kind: "active"
      } : void 0 !== mm.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: am ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function sm(mm) {
      return !(0, Xm.j)(mm.manifest.apiVersion)
    }

    function Gm(mm) {
      return em ??= mm.oN((0, Km.shaderPackTextures)()), em
    }

    function fm(mm, xm) {
      var Qm;
      return (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.headerVersion) !== Gm(xm)
    }

    function hm(mm) {
      return Dm((async () => {
        const xm = await (0, cm.d)(!0);
        (null !== mm || null !== xm && null !== (0, nm.n)(xm)) && Nm(xm, mm)
      }))
    }

    function Um() {
      return Dm((async () => {
        (0, gm.k)(null)
      }))
    }

    function Nm(mm, xm) {
      null !== mm && rm(mm, xm) && !(0, Ym.shaderPackPresetTestStopsForcing)(mm) ? (0, gm.k)(null !== (0, nm.n)(mm) ? "builtIn" : "active") : (0, gm.k)(null)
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