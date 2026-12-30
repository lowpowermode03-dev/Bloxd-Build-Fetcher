export const id = 202;
export const ids = [202];
export const modules = {
  55013: (mm, xm, Qm) => {
    Qm.d(xm, {
      startHarnessShaderPack: () => ym
    });
    var am = Qm(11011),
      Xm = Qm(8762),
      Om = Qm(6538),
      nm = Qm(11064),
      gm = Qm(8753),
      Ym = Qm(42585),
      cm = Qm(11074),
      Km = Qm(11082);
    async function ym(mm, xm) {
      const {
        stored: Qm,
        info: ym
      } = await async function(mm, xm) {
        const Qm = await async function(mm) {
          const xm = await fetch(mm);
          if (!xm.ok) throw new Error(`Couldn't fetch the shader pack at ${mm}: HTTP ${xm.status}`);
          const Qm = await xm.json();
          if (!(0, am.i)(Qm)) throw new Error(`The shader pack at ${mm} isn't a shader pack listing source`);
          return Qm
        }(mm);
        if (!(0, gm.j)(Qm.apiVersion)) throw new Error(`The pack is for shader pack API version ${Qm.apiVersion}; this build runs version ${gm.d}`);
        const Ym = {
            manifest: {
              apiVersion: Qm.apiVersion,
              name: Qm.name,
              author: Qm.author,
              description: null,
              keepCircleShadows: !0 === Qm.keepCircleShadows
            },
            files: Qm.files,
            validation: null
          },
          ym = {
            url: mm,
            name: Qm.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          em = (0, Xm.r)(Qm.files);
        if ("string" === typeof em) return ym.errors = [{
          file: null,
          line: 0,
          message: em
        }], {
          stored: Ym,
          info: ym
        };
        const Fm = await (0, nm.loadPageShaderPackCompiler)();
        if (!Fm) throw new Error("The shader pack compiler couldn't load");
        const bm = await (0, Km.g)(Fm, em);
        if (!bm) throw new Error("No WebGPU device could validate the shader pack");
        if (ym.errors = [...bm.errors], bm.ok) {
          const mm = Fm.jB(em, (0, cm.shaderPackTextures)());
          ym.features = (0, Xm.q)(mm), ym.runsInMode = (0, Om.p)(mm.variants, xm), ym.programsInMode = Om.d.filter((Qm => (0, Om.p)(mm.variants.filter((mm => mm.key.program === Qm)), xm)))
        }
        return {
          stored: {
            ...Ym,
            validation: bm
          },
          info: ym
        }
      }(mm, xm), [em] = ym.errors;
      if (em) {
        const mm = null === em.file ? "" : `${em.file}:${em.line}: `,
          xm = ym.errors.length > 1 ? ` (${ym.errors.length-1} more)` : "";
        return {
          info: ym,
          problem: `The shader pack doesn't compile: ${mm}${em.message}${xm}`
        }
      }
      return ym.runsInMode ? ((0, Ym.setHarnessUrlShaderPack)(Qm, xm), {
        info: ym,
        problem: null
      }) : {
        info: ym,
        problem: `The shader pack runs nothing in ${xm} mode`
      }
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
  11011: (mm, xm, Qm) => {
    Qm.d(xm, {
      D: () => Om,
      H: () => gm,
      J: () => nm,
      K: () => am,
      N: () => em,
      R: () => Km,
      T: () => Am,
      W: () => ym,
      Z: () => cm,
      b: () => Vm,
      f: () => um,
      g: () => Dm,
      i: () => Fm,
      k: () => Jm,
      o: () => bm,
      r: () => km,
      t: () => Ym,
      w: () => Xm,
      z: () => Zm
    });
    const am = ["forest", "desert", "water", "night", "cave"];
    const Xm = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      Om = ["popular", "updated", "newest"],
      nm = 3,
      gm = 32,
      Ym = 300;

    function cm(mm, xm) {
      return mm.slice(0, xm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Km = 64,
      ym = 512,
      em = 18e5;

    function Fm(mm) {
      const xm = mm,
        Qm = null === xm || void 0 === xm ? void 0 : xm.files;
      return "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.apiVersion) && "string" === typeof xm.name && (null === xm.author || "string" === typeof xm.author) && (void 0 === xm.keepCircleShadows || "boolean" === typeof xm.keepCircleShadows) && "object" === typeof Qm && null !== Qm && Object.values(Qm).every((mm => "string" === typeof mm))
    }

    function bm(mm, xm) {
      return {
        apiVersion: xm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === xm.keepCircleShadows
      }
    }
    const Vm = "Bloxdhub",
      Dm = "https://bloxdhub.com/shaders";

    function um(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Pm = "Screenshot generation failed.",
      tm = "Its screenshots couldn't be generated:";

    function Jm(mm) {
      var xm;
      return mm === Pm || null !== (xm = null === mm || void 0 === mm ? void 0 : mm.startsWith(tm)) && void 0 !== xm && xm
    }

    function Am(mm, xm) {
      return `shaderPacks/${mm}/${xm}.json`
    }

    function Zm(mm, xm, Qm, am) {
      return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
    }

    function km(mm, xm, Qm, am) {
      return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);