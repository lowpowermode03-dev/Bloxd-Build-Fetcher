export const id = 140;
export const ids = [140];
export const modules = {
  54408: (VV, GV, FV) => {
    FV.d(GV, {
      startHarnessShaderPack: () => XV
    });
    var kV = FV(7961),
      iV = FV(8124),
      lV = FV(5888),
      fV = FV(10375),
      KV = FV(8120),
      yV = FV(42096),
      IV = FV(10393),
      dV = FV(10405);
    async function XV(VV, GV) {
      const {
        stored: FV,
        info: XV
      } = await async function(VV, GV) {
        const FV = await async function(VV) {
          const GV = await fetch(VV);
          if (!GV.ok) throw new Error(`Couldn't fetch the shader pack at ${VV}: HTTP ${GV.status}`);
          const FV = await GV.json();
          if (!(0, kV.n)(FV)) throw new Error(`The shader pack at ${VV} isn't a shader pack listing source`);
          return FV
        }(VV);
        if (!(0, KV.h)(FV.apiVersion)) throw new Error(`The pack is for shader pack API version ${FV.apiVersion}; this build runs version ${KV.b}`);
        const yV = {
            manifest: {
              apiVersion: FV.apiVersion,
              name: FV.name,
              author: FV.author,
              description: null,
              keepCircleShadows: !0 === FV.keepCircleShadows
            },
            files: FV.files,
            validation: null
          },
          XV = {
            url: VV,
            name: FV.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          MV = (0, iV.u)(FV.files);
        if ("string" === typeof MV) return XV.errors = [{
          file: null,
          line: 0,
          message: MV
        }], {
          stored: yV,
          info: XV
        };
        const LV = await (0, fV.loadPageShaderPackCompiler)();
        if (!LV) throw new Error("The shader pack compiler couldn't load");
        const jV = await (0, dV.h)(LV, MV);
        if (!jV) throw new Error("No WebGPU device could validate the shader pack");
        if (XV.errors = [...jV.errors], jV.ok) {
          const VV = LV.eW(MV, (0, IV.shaderPackTextures)());
          XV.features = (0, iV.t)(VV), XV.runsInMode = (0, lV.s)(VV.variants, GV), XV.programsInMode = lV.d.filter((FV => (0, lV.s)(VV.variants.filter((VV => VV.key.program === FV)), GV)))
        }
        return {
          stored: {
            ...yV,
            validation: jV
          },
          info: XV
        }
      }(VV, GV), [MV] = XV.errors;
      if (MV) {
        const VV = null === MV.file ? "" : `${MV.file}:${MV.line}: `,
          GV = XV.errors.length > 1 ? ` (${XV.errors.length-1} more)` : "";
        return {
          info: XV,
          problem: `The shader pack doesn't compile: ${VV}${MV.message}${GV}`
        }
      }
      return XV.runsInMode ? ((0, yV.setHarnessUrlShaderPack)(FV, GV), {
        info: XV,
        problem: null
      }) : {
        info: XV,
        problem: `The shader pack runs nothing in ${GV} mode`
      }
    }
  },
  10405: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      e: () => LV,
      h: () => XV
    });
    var kV = FV(5868),
      iV = FV(10409),
      lV = FV(10411),
      fV = FV(10393),
      KV = FV(817);
    const yV = 100,
      IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
        kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
      return kV ? {
        forWarnings: kV,
        errors: FV,
        warnings: []
      } : {
        forWarnings: kV,
        errors: VV.errors,
        warnings: FV
      }
    }

    function XV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
      return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
    }
    async function MV(VV, GV, FV, iV) {
      if (GV.errors.length > 0) return jV(VV, GV.errors, GV);
      const lV = await
      function(VV) {
        return (0, KV.b)(VV, "validate the shader pack")
      }(iV);
      if (!lV) return null;
      if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
      const fV = await async function(VV) {
        try {
          return await VV.requestDevice()
        } catch (GV) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", GV), null
        }
      }(lV);
      if (!fV) return null;
      let yV = !1;
      fV.lost.then((() => {
        yV = !0
      }));
      try {
        const FV = await Promise.all(GV.validationModules.map((GV => async function(VV, GV, FV) {
          GV.pushErrorScope("validation");
          const kV = GV.createShaderModule({
              code: FV.code
            }),
            iV = GV.popErrorScope(),
            {
              messages: lV
            } = await kV.getCompilationInfo(),
            fV = lV.filter((VV => "error" === VV.type)).map((GV => VV.mapValidationMessage(FV, GV))),
            KV = await iV;
          KV && 0 === fV.length && fV.push({
            file: null,
            line: 0,
            message: KV.message,
            variants: [FV.key]
          });
          return fV
        }(VV, fV, GV))));
        return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
      } catch (IV) {
        return console.error("Couldn't validate the shader pack on WebGPU.", IV), null
      } finally {
        fV.destroy()
      }
    }
    async function LV(VV, GV) {
      var FV, kV;
      let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
      if (!(0, lV.shaderPackNeedsCheck)(VV, GV) || (0, lV.isOtherApiVersion)(VV) || null !== (FV = VV.validation) && void 0 !== FV && FV.failedInGame) return VV;
      const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
      if (!IV) return VV;
      const dV = !1 === (null === (kV = VV.validation) || void 0 === kV ? void 0 : kV.ok) && !VV.validation.fromRecheck,
        XV = {
          ...VV,
          validation: dV ? IV : {
            ...IV,
            fromRecheck: !0
          }
        };
      return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
    }

    function jV(VV, GV, FV) {
      return {
        headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
        ok: 0 === GV.length,
        errors: GV.slice(0, yV),
        moreErrors: Math.max(0, GV.length - yV),
        offInStrict: FV.offInStrict,
        warnings: FV.warnings
      }
    }
  },
  7961: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => iV,
      E: () => tV,
      H: () => lV,
      J: () => KV,
      K: () => fV,
      O: () => kV,
      S: () => MV,
      T: () => dV,
      U: () => OV,
      V: () => XV,
      Y: () => IV,
      e: () => RV,
      i: () => gV,
      l: () => eV,
      n: () => LV,
      q: () => oV,
      r: () => jV,
      v: () => qV,
      y: () => yV
    });
    const kV = ["forest", "desert", "water", "night", "cave"];
    const iV = {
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
      lV = ["popular", "updated", "newest"],
      fV = 3,
      KV = 32,
      yV = 300;

    function IV(VV, GV) {
      return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
    }
    const dV = 64,
      XV = 512,
      MV = 18e5;

    function LV(VV) {
      const GV = VV,
        FV = null === GV || void 0 === GV ? void 0 : GV.files;
      return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof FV && null !== FV && Object.values(FV).every((VV => "string" === typeof VV))
    }

    function jV(VV, GV) {
      return {
        apiVersion: GV.apiVersion,
        name: VV.name,
        author: VV.ownerName,
        description: VV.description || null,
        keepCircleShadows: !0 === GV.keepCircleShadows
      }
    }
    const RV = "Bloxdhub",
      eV = "https://bloxdhub.com/shaders";

    function gV(VV) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
    }
    const YV = "Screenshot generation failed.",
      wV = "Its screenshots couldn't be generated:";

    function oV(VV) {
      var GV;
      return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
    }

    function OV(VV, GV) {
      return `shaderPacks/${VV}/${GV}.json`
    }

    function tV(VV, GV, FV, kV) {
      return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
    }

    function qV(VV, GV, FV, kV) {
      return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);