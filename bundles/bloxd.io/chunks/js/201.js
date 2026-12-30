export const id = 201;
export const ids = [201];
export const modules = {
  55313: (mm, Hm, Um) => {
    Um.d(Hm, {
      startHarnessShaderPack: () => hm
    });
    var dm = Um(11013),
      xm = Um(8818),
      Am = Um(6449),
      Dm = Um(11061),
      Bm = Um(8811),
      Pm = Um(43023),
      Lm = Um(11078),
      Fm = Um(11093);
    async function hm(mm, Hm) {
      const {
        stored: Um,
        info: hm
      } = await async function(mm, Hm) {
        const Um = await async function(mm) {
          const Hm = await fetch(mm);
          if (!Hm.ok) throw new Error(`Couldn't fetch the shader pack at ${mm}: HTTP ${Hm.status}`);
          const Um = await Hm.json();
          if (!(0, dm.k)(Um)) throw new Error(`The shader pack at ${mm} isn't a shader pack listing source`);
          return Um
        }(mm);
        if (!(0, Bm.i)(Um.apiVersion)) throw new Error(`The pack is for shader pack API version ${Um.apiVersion}; this build runs version ${Bm.d}`);
        const Pm = {
            manifest: {
              apiVersion: Um.apiVersion,
              name: Um.name,
              author: Um.author,
              description: null,
              keepCircleShadows: !0 === Um.keepCircleShadows
            },
            files: Um.files,
            validation: null
          },
          hm = {
            url: mm,
            name: Um.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          bm = (0, xm.y)(Um.files);
        if ("string" === typeof bm) return hm.errors = [{
          file: null,
          line: 0,
          message: bm
        }], {
          stored: Pm,
          info: hm
        };
        const am = await (0, Dm.loadPageShaderPackCompiler)();
        if (!am) throw new Error("The shader pack compiler couldn't load");
        const km = await (0, Fm.i)(am, bm);
        if (!km) throw new Error("No WebGPU device could validate the shader pack");
        if (hm.errors = [...km.errors], km.ok) {
          const mm = am.GV(bm, (0, Lm.shaderPackTextures)());
          hm.features = (0, xm.w)(mm), hm.runsInMode = (0, Am.t)(mm.variants, Hm), hm.programsInMode = Am.b.filter((Um => (0, Am.t)(mm.variants.filter((mm => mm.key.program === Um)), Hm)))
        }
        return {
          stored: {
            ...Pm,
            validation: km
          },
          info: hm
        }
      }(mm, Hm), [bm] = hm.errors;
      if (bm) {
        const mm = null === bm.file ? "" : `${bm.file}:${bm.line}: `,
          Hm = hm.errors.length > 1 ? ` (${hm.errors.length-1} more)` : "";
        return {
          info: hm,
          problem: `The shader pack doesn't compile: ${mm}${bm.message}${Hm}`
        }
      }
      return hm.runsInMode ? ((0, Pm.setHarnessUrlShaderPack)(Um, Hm), {
        info: hm,
        problem: null
      }) : {
        info: hm,
        problem: `The shader pack runs nothing in ${Hm} mode`
      }
    }
  },
  11093: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      f: () => am,
      i: () => hm
    });
    var dm = Um(6435),
      xm = Um(11102),
      Am = Um(11107),
      Dm = Um(11078),
      Bm = Um(807);
    const Pm = 100,
      Lm = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.warnings) && void 0 !== Hm ? Hm : [],
        dm = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && Lm.some((Hm => mm.message.includes(Hm))) && Um.some((Hm => Hm.file === mm.file && Hm.line === mm.line))));
      return dm ? {
        forWarnings: dm,
        errors: Um,
        warnings: []
      } : {
        forWarnings: dm,
        errors: mm.errors,
        warnings: Um
      }
    }

    function hm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.y)();
      return bm(mm, mm.GV(Hm, (0, Dm.shaderPackTextures)()), Um, dm)
    }
    async function bm(mm, Hm, Um, xm) {
      if (Hm.errors.length > 0) return km(mm, Hm.errors, Hm);
      const Am = await
      function(mm) {
        return (0, Bm.b)(mm, "validate the shader pack")
      }(xm);
      if (!Am) return null;
      if (void 0 !== Um && (0, dm.s)(Um)) return km(mm, [], Hm);
      const Dm = await async function(mm) {
        try {
          return await mm.requestDevice()
        } catch (Hm) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hm), null
        }
      }(Am);
      if (!Dm) return null;
      let Pm = !1;
      Dm.lost.then((() => {
        Pm = !0
      }));
      try {
        const Um = await Promise.all(Hm.validationModules.map((Hm => async function(mm, Hm, Um) {
          Hm.pushErrorScope("validation");
          const dm = Hm.createShaderModule({
              code: Um.code
            }),
            xm = Hm.popErrorScope(),
            {
              messages: Am
            } = await dm.getCompilationInfo(),
            Dm = Am.filter((mm => "error" === mm.type)).map((Hm => mm.mapValidationMessage(Um, Hm))),
            Bm = await xm;
          Bm && 0 === Dm.length && Dm.push({
            file: null,
            line: 0,
            message: Bm.message,
            variants: [Um.key]
          });
          return Dm
        }(mm, Dm, Hm))));
        return Pm ? null : km(mm, mm.YV(Um.flat()), Hm)
      } catch (Lm) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Lm), null
      } finally {
        Dm.destroy()
      }
    }
    async function am(mm, Hm) {
      var Um, dm;
      let Pm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Hm.GV((0, Am.storedShaderPackFiles)(mm), (0, Dm.shaderPackTextures)());
      if (!(0, Am.shaderPackNeedsCheck)(mm, Hm) || (0, Am.isOtherApiVersion)(mm) || null !== (Um = mm.validation) && void 0 !== Um && Um.failedInGame) return mm;
      const Lm = await bm(Hm, Pm(), (0, xm.shippedPresetOf)(mm), (0, Bm.y)());
      if (!Lm) return mm;
      const Fm = !1 === (null === (dm = mm.validation) || void 0 === dm ? void 0 : dm.ok) && !mm.validation.fromRecheck,
        hm = {
          ...mm,
          validation: Fm ? Lm : {
            ...Lm,
            fromRecheck: !0
          }
        };
      return await (0, Am.replaceShaderPack)(mm, hm, Hm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hm
    }

    function km(mm, Hm, Um) {
      return {
        headerVersion: (0, Am.pageShaderPackValidationVersion)(mm),
        ok: 0 === Hm.length,
        errors: Hm.slice(0, Pm),
        moreErrors: Math.max(0, Hm.length - Pm),
        offInStrict: Um.offInStrict,
        warnings: Um.warnings
      }
    }
  },
  11013: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => xm,
      C: () => Km,
      E: () => Am,
      G: () => Bm,
      H: () => Dm,
      K: () => dm,
      L: () => bm,
      M: () => Fm,
      Q: () => Mm,
      R: () => hm,
      U: () => Lm,
      e: () => Rm,
      f: () => Im,
      i: () => lm,
      k: () => am,
      o: () => pm,
      q: () => km,
      u: () => Qm,
      x: () => Pm
    });
    const dm = ["forest", "desert", "water", "night", "cave"];
    const xm = {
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
      Am = ["popular", "updated", "newest"],
      Dm = 3,
      Bm = 32,
      Pm = 300;

    function Lm(mm, Hm) {
      return mm.slice(0, Hm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Fm = 64,
      hm = 512,
      bm = 18e5;

    function am(mm) {
      const Hm = mm,
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.files;
      return "number" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.apiVersion) && "string" === typeof Hm.name && (null === Hm.author || "string" === typeof Hm.author) && (void 0 === Hm.keepCircleShadows || "boolean" === typeof Hm.keepCircleShadows) && "object" === typeof Um && null !== Um && Object.values(Um).every((mm => "string" === typeof mm))
    }

    function km(mm, Hm) {
      return {
        apiVersion: Hm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === Hm.keepCircleShadows
      }
    }
    const Rm = "Bloxdhub",
      lm = "https://bloxdhub.com/shaders";

    function Im(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Nm = "Screenshot generation failed.",
      sm = "Its screenshots couldn't be generated:";

    function pm(mm) {
      var Hm;
      return mm === Nm || null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.startsWith(sm)) && void 0 !== Hm && Hm
    }

    function Mm(mm, Hm) {
      return `shaderPacks/${mm}/${Hm}.json`
    }

    function Km(mm, Hm, Um, dm) {
      return null === Hm.renderId ? Qm(mm, Hm.baselineVersion, Um, dm) : `${mm}/${function(mm,Hm,Um,dm){return`shaderPacks/${mm}/${Hm}/${Um}-${dm}.webp`}(Hm.packId,Hm.renderId,Um,dm)}`
    }

    function Qm(mm, Hm, Um, dm) {
      return `${mm}/${function(mm,Hm,Um){return`shaderPacks/baseline/${mm}/${Hm}-${Um}.webp`}(Hm,Um,dm)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);