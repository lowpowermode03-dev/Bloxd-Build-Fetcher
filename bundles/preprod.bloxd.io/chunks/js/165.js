export const id = 165;
export const ids = [165, 168, 207];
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
  44316: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Fm,
      installListedShaderPack: () => em
    });
    var am = Qm(11011),
      Xm = Qm(8762),
      Om = Qm(1485),
      nm = Qm(11064),
      gm = Qm(8753),
      Ym = Qm(6493),
      cm = Qm(6511),
      Km = Qm(11093),
      ym = Qm(11082);
    async function em(mm) {
      const xm = await (0, nm.loadPageShaderPackCompiler)();
      if (null === xm) return {
        kind: "failed",
        reason: "compiler"
      };
      const Qm = await Fm(mm, xm);
      return "failed" === Qm.kind ? Qm : await (0, Km.saveShaderPack)(Qm.stored, xm) ? ((0, Ym.e)(), (0, cm.noteShaderPackPresetV2Changed)(), Qm) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Fm(mm, xm) {
      const Qm = await async function(mm) {
        let {
          packId: xm,
          sourceHash: Qm
        } = mm;
        try {
          const mm = await fetch(`${Om.clientSideServerUrls.s3Url}/${(0,am.T)(xm,Qm)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!mm.ok) return console.error(`Failed to download shader pack ${xm} (${mm.status})`), null;
          const Xm = await mm.json();
          return "object" !== typeof Xm || null === Xm ? (console.error(`Shader pack ${xm}'s source isn't an object`), null) : Xm
        } catch (Xm) {
          return console.error(`Failed to download shader pack ${xm}`, Xm), null
        }
      }(mm);
      if (null === Qm) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: nm,
        keepCircleShadows: Ym
      } = Qm;
      if (!(0, gm.j)(nm)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const cm = (0, Xm.r)(Qm.files);
      if ("string" === typeof cm) return console.error(`A listed shader pack breaks the pack rules: ${cm}`), {
        kind: "failed",
        reason: "invalid"
      };
      const em = await (0, ym.g)(xm, cm);
      if (!1 === (null === em || void 0 === em ? void 0 : em.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Fm = {
        manifest: (0, am.o)(mm, {
          apiVersion: nm,
          keepCircleShadows: Ym
        }),
        files: cm
      };
      return {
        kind: "loaded",
        stored: (0, Km.toStoredShaderPack)(Fm, em, {
          packId: mm.packId,
          sourceHash: mm.sourceHash
        })
      }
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
  11082: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      e: () => Fm,
      g: () => ym
    });
    var am = Qm(6520),
      Xm = Qm(11086),
      Om = Qm(11093),
      nm = Qm(11074),
      gm = Qm(774);
    const Ym = 100,
      cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
        am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
      return am ? {
        forWarnings: am,
        errors: Qm,
        warnings: []
      } : {
        forWarnings: am,
        errors: mm.errors,
        warnings: Qm
      }
    }

    function ym(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
      return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
    }
    async function em(mm, xm, Qm, Xm) {
      if (xm.errors.length > 0) return bm(mm, xm.errors, xm);
      const Om = await
      function(mm) {
        return (0, gm.c)(mm, "validate the shader pack")
      }(Xm);
      if (!Om) return null;
      if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
      const nm = await async function(mm) {
        try {
          return await mm.requestDevice()
        } catch (xm) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
        }
      }(Om);
      if (!nm) return null;
      let Ym = !1;
      nm.lost.then((() => {
        Ym = !0
      }));
      try {
        const Qm = await Promise.all(xm.validationModules.map((xm => async function(mm, xm, Qm) {
          xm.pushErrorScope("validation");
          const am = xm.createShaderModule({
              code: Qm.code
            }),
            Xm = xm.popErrorScope(),
            {
              messages: Om
            } = await am.getCompilationInfo(),
            nm = Om.filter((mm => "error" === mm.type)).map((xm => mm.mapValidationMessage(Qm, xm))),
            gm = await Xm;
          gm && 0 === nm.length && nm.push({
            file: null,
            line: 0,
            message: gm.message,
            variants: [Qm.key]
          });
          return nm
        }(mm, nm, xm))));
        return Ym ? null : bm(mm, mm.qB(Qm.flat()), xm)
      } catch (cm) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cm), null
      } finally {
        nm.destroy()
      }
    }
    async function Fm(mm, xm) {
      var Qm, am;
      let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
      if (!(0, Om.shaderPackNeedsCheck)(mm, xm) || (0, Om.isOtherApiVersion)(mm) || null !== (Qm = mm.validation) && void 0 !== Qm && Qm.failedInGame) return mm;
      const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
      if (!cm) return mm;
      const Km = !1 === (null === (am = mm.validation) || void 0 === am ? void 0 : am.ok) && !mm.validation.fromRecheck,
        ym = {
          ...mm,
          validation: Km ? cm : {
            ...cm,
            fromRecheck: !0
          }
        };
      return await (0, Om.replaceShaderPack)(mm, ym, xm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ym
    }

    function bm(mm, xm, Qm) {
      return {
        headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
        ok: 0 === xm.length,
        errors: xm.slice(0, Ym),
        moreErrors: Math.max(0, xm.length - Ym),
        offInStrict: Qm.offInStrict,
        warnings: Qm.warnings
      }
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