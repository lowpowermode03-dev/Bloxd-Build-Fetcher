export const id = 135;
export const ids = [135];
export const modules = {
  38499: (EE, mE, XE) => {
    XE.d(mE, {
      startHarnessShaderPack: () => IE
    });
    var uE = XE(7934),
      OE = XE(5769),
      pE = XE(5755),
      lE = XE(10098),
      UE = XE(5766),
      DE = XE(5726),
      qE = XE(5810),
      CE = XE(10115);
    async function IE(EE, mE) {
      const {
        stored: XE,
        info: IE
      } = await async function(EE, mE) {
        const XE = await async function(EE) {
          const mE = await fetch(EE);
          if (!mE.ok) throw new Error(`Couldn't fetch the shader pack at ${EE}: HTTP ${mE.status}`);
          const XE = await mE.json();
          if (!(0, uE.h)(XE)) throw new Error(`The shader pack at ${EE} isn't a shader pack listing source`);
          return XE
        }(EE);
        if (!(0, UE.f)(XE.apiVersion)) throw new Error(`The pack is for shader pack API version ${XE.apiVersion}; this build runs version ${UE.d}`);
        const DE = {
            manifest: {
              apiVersion: XE.apiVersion,
              name: XE.name,
              author: XE.author,
              description: null,
              keepCircleShadows: !0 === XE.keepCircleShadows
            },
            files: XE.files,
            validation: null
          },
          IE = {
            url: EE,
            name: XE.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          cE = (0, OE.t)(XE.files);
        if ("string" === typeof cE) return IE.errors = [{
          file: null,
          line: 0,
          message: cE
        }], {
          stored: DE,
          info: IE
        };
        const LE = await (0, lE.loadPageShaderPackCompiler)();
        if (!LE) throw new Error("The shader pack compiler couldn't load");
        const ME = await (0, CE.m)(LE, cE);
        if (!ME) throw new Error("No WebGPU device could validate the shader pack");
        if (IE.errors = [...ME.errors], ME.ok) {
          const EE = LE.WG(cE, (0, qE.shaderPackTextures)());
          IE.features = (0, OE.r)(EE), IE.runsInMode = (0, pE.h)(EE.variants, mE), IE.programsInMode = pE.b.filter((XE => (0, pE.h)(EE.variants.filter((EE => EE.key.program === XE)), mE)))
        }
        return {
          stored: {
            ...DE,
            validation: ME
          },
          info: IE
        }
      }(EE, mE), [cE] = IE.errors;
      if (cE) {
        const EE = null === cE.file ? "" : `${cE.file}:${cE.line}: `,
          mE = IE.errors.length > 1 ? ` (${IE.errors.length-1} more)` : "";
        return {
          info: IE,
          problem: `The shader pack doesn't compile: ${EE}${cE.message}${mE}`
        }
      }
      return IE.runsInMode ? ((0, DE.setHarnessUrlShaderPack)(XE, mE), {
        info: IE,
        problem: null
      }) : {
        info: IE,
        problem: `The shader pack runs nothing in ${mE} mode`
      }
    }
  },
  10115: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      i: () => LE,
      m: () => IE
    });
    var uE = XE(5741),
      OE = XE(10120),
      pE = XE(10127),
      lE = XE(5810),
      UE = XE(803);
    const DE = 100,
      qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function CE(EE) {
      var mE;
      const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
        uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
      return uE ? {
        forWarnings: uE,
        errors: XE,
        warnings: []
      } : {
        forWarnings: uE,
        errors: EE.errors,
        warnings: XE
      }
    }

    function IE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
      return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
    }
    async function cE(EE, mE, XE, OE) {
      if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
      const pE = await
      function(EE) {
        return (0, UE.e)(EE, "validate the shader pack")
      }(OE);
      if (!pE) return null;
      if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
      const lE = await async function(EE) {
        try {
          return await EE.requestDevice()
        } catch (mE) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mE), null
        }
      }(pE);
      if (!lE) return null;
      let DE = !1;
      lE.lost.then((() => {
        DE = !0
      }));
      try {
        const XE = await Promise.all(mE.validationModules.map((mE => async function(EE, mE, XE) {
          mE.pushErrorScope("validation");
          const uE = mE.createShaderModule({
              code: XE.code
            }),
            OE = mE.popErrorScope(),
            {
              messages: pE
            } = await uE.getCompilationInfo(),
            lE = pE.filter((EE => "error" === EE.type)).map((mE => EE.mapValidationMessage(XE, mE))),
            UE = await OE;
          UE && 0 === lE.length && lE.push({
            file: null,
            line: 0,
            message: UE.message,
            variants: [XE.key]
          });
          return lE
        }(EE, lE, mE))));
        return DE ? null : ME(EE, EE.xG(XE.flat()), mE)
      } catch (qE) {
        return console.error("Couldn't validate the shader pack on WebGPU.", qE), null
      } finally {
        lE.destroy()
      }
    }
    async function LE(EE, mE) {
      var XE, uE;
      let DE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mE.WG((0, pE.storedShaderPackFiles)(EE), (0, lE.shaderPackTextures)());
      if (!(0, pE.shaderPackNeedsCheck)(EE, mE) || (0, pE.isOtherApiVersion)(EE) || null !== (XE = EE.validation) && void 0 !== XE && XE.failedInGame) return EE;
      const qE = await cE(mE, DE(), (0, OE.shippedPresetOf)(EE), (0, UE.w)());
      if (!qE) return EE;
      const CE = !1 === (null === (uE = EE.validation) || void 0 === uE ? void 0 : uE.ok) && !EE.validation.fromRecheck,
        IE = {
          ...EE,
          validation: CE ? qE : {
            ...qE,
            fromRecheck: !0
          }
        };
      return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
    }

    function ME(EE, mE, XE) {
      return {
        headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
        ok: 0 === mE.length,
        errors: mE.slice(0, DE),
        moreErrors: Math.max(0, mE.length - DE),
        offInStrict: XE.offInStrict,
        warnings: XE.warnings
      }
    }
  },
  7934: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => lE,
      E: () => uE,
      H: () => cE,
      J: () => CE,
      N: () => yE,
      Q: () => IE,
      R: () => qE,
      c: () => eE,
      e: () => PE,
      f: () => AE,
      h: () => LE,
      i: () => TE,
      j: () => ME,
      l: () => HE,
      n: () => DE,
      r: () => OE,
      u: () => bE,
      w: () => pE,
      z: () => UE
    });
    const uE = ["forest", "desert", "water", "night", "cave"];
    const OE = {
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
      pE = ["popular", "updated", "newest"],
      lE = 3,
      UE = 32,
      DE = 300;

    function qE(EE, mE) {
      return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
    }
    const CE = 64,
      IE = 512,
      cE = 18e5;

    function LE(EE) {
      const mE = EE,
        XE = null === mE || void 0 === mE ? void 0 : mE.files;
      return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof XE && null !== XE && Object.values(XE).every((EE => "string" === typeof EE))
    }

    function ME(EE, mE) {
      return {
        apiVersion: mE.apiVersion,
        name: EE.name,
        author: EE.ownerName,
        description: EE.description || null,
        keepCircleShadows: !0 === mE.keepCircleShadows
      }
    }
    const eE = "Bloxdhub",
      AE = "https://bloxdhub.com/shaders";

    function PE(EE) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
    }
    const oE = "Screenshot generation failed.",
      JE = "Its screenshots couldn't be generated:";

    function TE(EE) {
      var mE;
      return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
    }

    function yE(EE, mE) {
      return `shaderPacks/${EE}/${mE}.json`
    }

    function bE(EE, mE, XE, uE) {
      return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
    }

    function HE(EE, mE, XE, uE) {
      return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);