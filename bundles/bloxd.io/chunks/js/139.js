export const id = 139;
export const ids = [139];
export const modules = {
  54622: (II, LI, eI) => {
    eI.d(LI, {
      startHarnessShaderPack: () => yI
    });
    var AI = eI(7750),
      XI = eI(7931),
      aI = eI(5735),
      KI = eI(10102),
      SI = eI(7926),
      fI = eI(42080),
      GI = eI(10120),
      uI = eI(10136);
    async function yI(II, LI) {
      const {
        stored: eI,
        info: yI
      } = await async function(II, LI) {
        const eI = await async function(II) {
          const LI = await fetch(II);
          if (!LI.ok) throw new Error(`Couldn't fetch the shader pack at ${II}: HTTP ${LI.status}`);
          const eI = await LI.json();
          if (!(0, AI.i)(eI)) throw new Error(`The shader pack at ${II} isn't a shader pack listing source`);
          return eI
        }(II);
        if (!(0, SI.i)(eI.apiVersion)) throw new Error(`The pack is for shader pack API version ${eI.apiVersion}; this build runs version ${SI.b}`);
        const fI = {
            manifest: {
              apiVersion: eI.apiVersion,
              name: eI.name,
              author: eI.author,
              description: null,
              keepCircleShadows: !0 === eI.keepCircleShadows
            },
            files: eI.files,
            validation: null
          },
          yI = {
            url: II,
            name: eI.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          TI = (0, XI.m)(eI.files);
        if ("string" === typeof TI) return yI.errors = [{
          file: null,
          line: 0,
          message: TI
        }], {
          stored: fI,
          info: yI
        };
        const HI = await (0, KI.loadPageShaderPackCompiler)();
        if (!HI) throw new Error("The shader pack compiler couldn't load");
        const vI = await (0, uI.i)(HI, TI);
        if (!vI) throw new Error("No WebGPU device could validate the shader pack");
        if (yI.errors = [...vI.errors], vI.ok) {
          const II = HI.Bx(TI, (0, GI.shaderPackTextures)());
          yI.features = (0, XI.l)(II), yI.runsInMode = (0, aI.p)(II.variants, LI), yI.programsInMode = aI.d.filter((eI => (0, aI.p)(II.variants.filter((II => II.key.program === eI)), LI)))
        }
        return {
          stored: {
            ...fI,
            validation: vI
          },
          info: yI
        }
      }(II, LI), [TI] = yI.errors;
      if (TI) {
        const II = null === TI.file ? "" : `${TI.file}:${TI.line}: `,
          LI = yI.errors.length > 1 ? ` (${yI.errors.length-1} more)` : "";
        return {
          info: yI,
          problem: `The shader pack doesn't compile: ${II}${TI.message}${LI}`
        }
      }
      return yI.runsInMode ? ((0, fI.setHarnessUrlShaderPack)(eI, LI), {
        info: yI,
        problem: null
      }) : {
        info: yI,
        problem: `The shader pack runs nothing in ${LI} mode`
      }
    }
  },
  10136: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      e: () => HI,
      i: () => yI
    });
    var AI = eI(5717),
      XI = eI(10140),
      aI = eI(10144),
      KI = eI(10120),
      SI = eI(769);
    const fI = 100,
      GI = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
        AI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && GI.some((LI => II.message.includes(LI))) && eI.some((LI => LI.file === II.file && LI.line === II.line))));
      return AI ? {
        forWarnings: AI,
        errors: eI,
        warnings: []
      } : {
        forWarnings: AI,
        errors: II.errors,
        warnings: eI
      }
    }

    function yI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
      return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
    }
    async function TI(II, LI, eI, XI) {
      if (LI.errors.length > 0) return vI(II, LI.errors, LI);
      const aI = await
      function(II) {
        return (0, SI.b)(II, "validate the shader pack")
      }(XI);
      if (!aI) return null;
      if (void 0 !== eI && (0, AI.z)(eI)) return vI(II, [], LI);
      const KI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (LI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", LI), null
        }
      }(aI);
      if (!KI) return null;
      let fI = !1;
      KI.lost.then((() => {
        fI = !0
      }));
      try {
        const eI = await Promise.all(LI.validationModules.map((LI => async function(II, LI, eI) {
          LI.pushErrorScope("validation");
          const AI = LI.createShaderModule({
              code: eI.code
            }),
            XI = LI.popErrorScope(),
            {
              messages: aI
            } = await AI.getCompilationInfo(),
            KI = aI.filter((II => "error" === II.type)).map((LI => II.mapValidationMessage(eI, LI))),
            SI = await XI;
          SI && 0 === KI.length && KI.push({
            file: null,
            line: 0,
            message: SI.message,
            variants: [eI.key]
          });
          return KI
        }(II, KI, LI))));
        return fI ? null : vI(II, II.Cx(eI.flat()), LI)
      } catch (GI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", GI), null
      } finally {
        KI.destroy()
      }
    }
    async function HI(II, LI) {
      var eI, AI;
      let fI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LI.Bx((0, aI.storedShaderPackFiles)(II), (0, KI.shaderPackTextures)());
      if (!(0, aI.shaderPackNeedsCheck)(II, LI) || (0, aI.isOtherApiVersion)(II) || null !== (eI = II.validation) && void 0 !== eI && eI.failedInGame) return II;
      const GI = await TI(LI, fI(), (0, XI.shippedPresetOf)(II), (0, SI.u)());
      if (!GI) return II;
      const uI = !1 === (null === (AI = II.validation) || void 0 === AI ? void 0 : AI.ok) && !II.validation.fromRecheck,
        yI = {
          ...II,
          validation: uI ? GI : {
            ...GI,
            fromRecheck: !0
          }
        };
      return await (0, aI.replaceShaderPack)(II, yI, LI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), yI
    }

    function vI(II, LI, eI) {
      return {
        headerVersion: (0, aI.pageShaderPackValidationVersion)(II),
        ok: 0 === LI.length,
        errors: LI.slice(0, fI),
        moreErrors: Math.max(0, LI.length - fI),
        offInStrict: eI.offInStrict,
        warnings: eI.warnings
      }
    }
  },
  7750: (II, LI, eI) => {
    eI.d(LI, {
      D: () => CI,
      F: () => aI,
      H: () => SI,
      I: () => KI,
      M: () => AI,
      O: () => TI,
      P: () => uI,
      R: () => dI,
      S: () => yI,
      V: () => GI,
      d: () => cI,
      f: () => BI,
      g: () => JI,
      i: () => HI,
      l: () => zI,
      p: () => vI,
      s: () => wI,
      v: () => fI,
      z: () => XI
    });
    const AI = ["forest", "desert", "water", "night", "cave"];
    const XI = {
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
      aI = ["popular", "updated", "newest"],
      KI = 3,
      SI = 32,
      fI = 300;

    function GI(II, LI) {
      return II.slice(0, LI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const uI = 64,
      yI = 512,
      TI = 18e5;

    function HI(II) {
      const LI = II,
        eI = null === LI || void 0 === LI ? void 0 : LI.files;
      return "number" === typeof(null === LI || void 0 === LI ? void 0 : LI.apiVersion) && "string" === typeof LI.name && (null === LI.author || "string" === typeof LI.author) && (void 0 === LI.keepCircleShadows || "boolean" === typeof LI.keepCircleShadows) && "object" === typeof eI && null !== eI && Object.values(eI).every((II => "string" === typeof II))
    }

    function vI(II, LI) {
      return {
        apiVersion: LI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === LI.keepCircleShadows
      }
    }
    const cI = "Bloxdhub",
      JI = "https://bloxdhub.com/shaders";

    function BI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const hI = "Screenshot generation failed.",
      pI = "Its screenshots couldn't be generated:";

    function zI(II) {
      var LI;
      return II === hI || null !== (LI = null === II || void 0 === II ? void 0 : II.startsWith(pI)) && void 0 !== LI && LI
    }

    function dI(II, LI) {
      return `shaderPacks/${II}/${LI}.json`
    }

    function CI(II, LI, eI, AI) {
      return null === LI.renderId ? wI(II, LI.baselineVersion, eI, AI) : `${II}/${function(II,LI,eI,AI){return`shaderPacks/${II}/${LI}/${eI}-${AI}.webp`}(LI.packId,LI.renderId,eI,AI)}`
    }

    function wI(II, LI, eI, AI) {
      return `${II}/${function(II,LI,eI){return`shaderPacks/baseline/${II}/${LI}-${eI}.webp`}(LI,eI,AI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);