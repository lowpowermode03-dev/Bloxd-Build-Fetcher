export const id = 139;
export const ids = [139];
export const modules = {
  54549: (FF, LF, yF) => {
    yF.d(LF, {
      startHarnessShaderPack: () => rF
    });
    var EF = yF(7857),
      VF = yF(8022),
      UF = yF(5871),
      ZF = yF(10297),
      pF = yF(8013),
      uF = yF(42202),
      HF = yF(10313),
      NF = yF(10322);
    async function rF(FF, LF) {
      const {
        stored: yF,
        info: rF
      } = await async function(FF, LF) {
        const yF = await async function(FF) {
          const LF = await fetch(FF);
          if (!LF.ok) throw new Error(`Couldn't fetch the shader pack at ${FF}: HTTP ${LF.status}`);
          const yF = await LF.json();
          if (!(0, EF.l)(yF)) throw new Error(`The shader pack at ${FF} isn't a shader pack listing source`);
          return yF
        }(FF);
        if (!(0, pF.m)(yF.apiVersion)) throw new Error(`The pack is for shader pack API version ${yF.apiVersion}; this build runs version ${pF.e}`);
        const uF = {
            manifest: {
              apiVersion: yF.apiVersion,
              name: yF.name,
              author: yF.author,
              description: null,
              keepCircleShadows: !0 === yF.keepCircleShadows
            },
            files: yF.files,
            validation: null
          },
          rF = {
            url: FF,
            name: yF.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          AF = (0, VF.v)(yF.files);
        if ("string" === typeof AF) return rF.errors = [{
          file: null,
          line: 0,
          message: AF
        }], {
          stored: uF,
          info: rF
        };
        const CF = await (0, ZF.loadPageShaderPackCompiler)();
        if (!CF) throw new Error("The shader pack compiler couldn't load");
        const JF = await (0, NF.h)(CF, AF);
        if (!JF) throw new Error("No WebGPU device could validate the shader pack");
        if (rF.errors = [...JF.errors], JF.ok) {
          const FF = CF.mY(AF, (0, HF.shaderPackTextures)());
          rF.features = (0, VF.u)(FF), rF.runsInMode = (0, UF.q)(FF.variants, LF), rF.programsInMode = UF.d.filter((yF => (0, UF.q)(FF.variants.filter((FF => FF.key.program === yF)), LF)))
        }
        return {
          stored: {
            ...uF,
            validation: JF
          },
          info: rF
        }
      }(FF, LF), [AF] = rF.errors;
      if (AF) {
        const FF = null === AF.file ? "" : `${AF.file}:${AF.line}: `,
          LF = rF.errors.length > 1 ? ` (${rF.errors.length-1} more)` : "";
        return {
          info: rF,
          problem: `The shader pack doesn't compile: ${FF}${AF.message}${LF}`
        }
      }
      return rF.runsInMode ? ((0, uF.setHarnessUrlShaderPack)(yF, LF), {
        info: rF,
        problem: null
      }) : {
        info: rF,
        problem: `The shader pack runs nothing in ${LF} mode`
      }
    }
  },
  10322: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      f: () => CF,
      h: () => rF
    });
    var EF = yF(5856),
      VF = yF(10326),
      UF = yF(10329),
      ZF = yF(10313),
      pF = yF(740);
    const uF = 100,
      HF = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.warnings) && void 0 !== LF ? LF : [],
        EF = FF.errors.length > 0 && 0 === FF.moreErrors && FF.errors.every((FF => null !== FF.file && HF.some((LF => FF.message.includes(LF))) && yF.some((LF => LF.file === FF.file && LF.line === FF.line))));
      return EF ? {
        forWarnings: EF,
        errors: yF,
        warnings: []
      } : {
        forWarnings: EF,
        errors: FF.errors,
        warnings: yF
      }
    }

    function rF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pF.y)();
      return AF(FF, FF.mY(LF, (0, ZF.shaderPackTextures)()), yF, EF)
    }
    async function AF(FF, LF, yF, VF) {
      if (LF.errors.length > 0) return JF(FF, LF.errors, LF);
      const UF = await
      function(FF) {
        return (0, pF.d)(FF, "validate the shader pack")
      }(VF);
      if (!UF) return null;
      if (void 0 !== yF && (0, EF.s)(yF)) return JF(FF, [], LF);
      const ZF = await async function(FF) {
        try {
          return await FF.requestDevice()
        } catch (LF) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", LF), null
        }
      }(UF);
      if (!ZF) return null;
      let uF = !1;
      ZF.lost.then((() => {
        uF = !0
      }));
      try {
        const yF = await Promise.all(LF.validationModules.map((LF => async function(FF, LF, yF) {
          LF.pushErrorScope("validation");
          const EF = LF.createShaderModule({
              code: yF.code
            }),
            VF = LF.popErrorScope(),
            {
              messages: UF
            } = await EF.getCompilationInfo(),
            ZF = UF.filter((FF => "error" === FF.type)).map((LF => FF.mapValidationMessage(yF, LF))),
            pF = await VF;
          pF && 0 === ZF.length && ZF.push({
            file: null,
            line: 0,
            message: pF.message,
            variants: [yF.key]
          });
          return ZF
        }(FF, ZF, LF))));
        return uF ? null : JF(FF, FF.TY(yF.flat()), LF)
      } catch (HF) {
        return console.error("Couldn't validate the shader pack on WebGPU.", HF), null
      } finally {
        ZF.destroy()
      }
    }
    async function CF(FF, LF) {
      var yF, EF;
      let uF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LF.mY((0, UF.storedShaderPackFiles)(FF), (0, ZF.shaderPackTextures)());
      if (!(0, UF.shaderPackNeedsCheck)(FF, LF) || (0, UF.isOtherApiVersion)(FF) || null !== (yF = FF.validation) && void 0 !== yF && yF.failedInGame) return FF;
      const HF = await AF(LF, uF(), (0, VF.shippedPresetOf)(FF), (0, pF.y)());
      if (!HF) return FF;
      const NF = !1 === (null === (EF = FF.validation) || void 0 === EF ? void 0 : EF.ok) && !FF.validation.fromRecheck,
        rF = {
          ...FF,
          validation: NF ? HF : {
            ...HF,
            fromRecheck: !0
          }
        };
      return await (0, UF.replaceShaderPack)(FF, rF, LF) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), rF
    }

    function JF(FF, LF, yF) {
      return {
        headerVersion: (0, UF.pageShaderPackValidationVersion)(FF),
        ok: 0 === LF.length,
        errors: LF.slice(0, uF),
        moreErrors: Math.max(0, LF.length - uF),
        offInStrict: yF.offInStrict,
        warnings: yF.warnings
      }
    }
  },
  7857: (FF, LF, yF) => {
    yF.d(LF, {
      D: () => aF,
      F: () => UF,
      I: () => pF,
      K: () => ZF,
      L: () => EF,
      P: () => AF,
      R: () => NF,
      T: () => wF,
      V: () => rF,
      X: () => HF,
      e: () => GF,
      f: () => bF,
      h: () => eF,
      l: () => CF,
      m: () => MF,
      q: () => JF,
      u: () => RF,
      v: () => uF,
      z: () => VF
    });
    const EF = ["forest", "desert", "water", "night", "cave"];
    const VF = {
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
      UF = ["popular", "updated", "newest"],
      ZF = 3,
      pF = 32,
      uF = 300;

    function HF(FF, LF) {
      return FF.slice(0, LF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const NF = 64,
      rF = 512,
      AF = 18e5;

    function CF(FF) {
      const LF = FF,
        yF = null === LF || void 0 === LF ? void 0 : LF.files;
      return "number" === typeof(null === LF || void 0 === LF ? void 0 : LF.apiVersion) && "string" === typeof LF.name && (null === LF.author || "string" === typeof LF.author) && (void 0 === LF.keepCircleShadows || "boolean" === typeof LF.keepCircleShadows) && "object" === typeof yF && null !== yF && Object.values(yF).every((FF => "string" === typeof FF))
    }

    function JF(FF, LF) {
      return {
        apiVersion: LF.apiVersion,
        name: FF.name,
        author: FF.ownerName,
        description: FF.description || null,
        keepCircleShadows: !0 === LF.keepCircleShadows
      }
    }
    const GF = "Bloxdhub",
      eF = "https://bloxdhub.com/shaders";

    function bF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const vF = "Screenshot generation failed.",
      QF = "Its screenshots couldn't be generated:";

    function MF(FF) {
      var LF;
      return FF === vF || null !== (LF = null === FF || void 0 === FF ? void 0 : FF.startsWith(QF)) && void 0 !== LF && LF
    }

    function wF(FF, LF) {
      return `shaderPacks/${FF}/${LF}.json`
    }

    function aF(FF, LF, yF, EF) {
      return null === LF.renderId ? RF(FF, LF.baselineVersion, yF, EF) : `${FF}/${function(FF,LF,yF,EF){return`shaderPacks/${FF}/${LF}/${yF}-${EF}.webp`}(LF.packId,LF.renderId,yF,EF)}`
    }

    function RF(FF, LF, yF, EF) {
      return `${FF}/${function(FF,LF,yF){return`shaderPacks/baseline/${FF}/${LF}-${yF}.webp`}(LF,yF,EF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);