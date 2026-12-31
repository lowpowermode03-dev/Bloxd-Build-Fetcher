export const id = 203;
export const ids = [203];
export const modules = {
  55644: (UU, pU, aU) => {
    aU.d(pU, {
      startHarnessShaderPack: () => vU
    });
    var EU = aU(11153),
      cU = aU(8907),
      XU = aU(6637),
      dU = aU(11217),
      HU = aU(8898),
      sU = aU(43220),
      hU = aU(11237),
      DU = aU(11252);
    async function vU(UU, pU) {
      const {
        stored: aU,
        info: EU
      } = await AU(UU, pU), [cU] = EU.errors;
      if (cU) {
        const UU = null === cU.file ? "" : `${cU.file}:${cU.line}: `,
          pU = EU.errors.length > 1 ? ` (${EU.errors.length-1} more)` : "";
        return {
          info: EU,
          problem: `The shader pack doesn't compile: ${UU}${cU.message}${pU}`
        }
      }
      return EU.runsInMode ? ((0, sU.setHarnessUrlShaderPack)(aU, pU), {
        info: EU,
        problem: null
      }) : {
        info: EU,
        problem: `The shader pack runs nothing in ${pU} mode`
      }
    }
    async function AU(UU, pU) {
      const aU = await nU(UU);
      if (!(0, HU.j)(aU.apiVersion)) throw new Error(`The pack is for shader pack API version ${aU.apiVersion}; this build runs version ${HU.c}`);
      const EU = {
          manifest: {
            apiVersion: aU.apiVersion,
            name: aU.name,
            author: aU.author,
            description: null,
            keepCircleShadows: !0 === aU.keepCircleShadows
          },
          files: aU.files,
          validation: null
        },
        sU = {
          url: UU,
          name: aU.name,
          features: [],
          errors: [],
          runsInMode: !1,
          programsInMode: []
        },
        vU = (0, cU.u)(aU.files);
      if ("string" === typeof vU) return sU.errors = [{
        file: null,
        line: 0,
        message: vU
      }], {
        stored: EU,
        info: sU
      };
      const AU = await (0, dU.loadPageShaderPackCompiler)();
      if (!AU) throw new Error("The shader pack compiler couldn't load");
      const MU = await (0, DU.g)(AU, vU);
      if (!MU) throw new Error("No WebGPU device could validate the shader pack");
      if (sU.errors = [...MU.errors], MU.ok) {
        const UU = AU.yN(vU, (0, hU.shaderPackTextures)());
        sU.features = (0, cU.q)(UU), sU.runsInMode = (0, XU.p)(UU.variants, pU), sU.programsInMode = XU.d.filter((aU => (0, XU.p)(UU.variants.filter((UU => UU.key.program === aU)), pU)))
      }
      return {
        stored: {
          ...EU,
          validation: MU
        },
        info: sU
      }
    }
    async function nU(UU) {
      const pU = await fetch(UU);
      if (!pU.ok) throw new Error(`Couldn't fetch the shader pack at ${UU}: HTTP ${pU.status}`);
      const aU = await pU.json();
      if (!(0, EU.n)(aU)) throw new Error(`The shader pack at ${UU} isn't a shader pack listing source`);
      return aU
    }
  },
  11252: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      e: () => nU,
      g: () => vU
    });
    var EU = aU(6620),
      cU = aU(11259),
      XU = aU(11263),
      dU = aU(11237),
      HU = aU(829);
    const sU = 100,
      hU = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.warnings) && void 0 !== pU ? pU : [],
        EU = UU.errors.length > 0 && 0 === UU.moreErrors && UU.errors.every((UU => null !== UU.file && hU.some((pU => UU.message.includes(pU))) && aU.some((pU => pU.file === UU.file && pU.line === UU.line))));
      return EU ? {
        forWarnings: EU,
        errors: aU,
        warnings: []
      } : {
        forWarnings: EU,
        errors: UU.errors,
        warnings: aU
      }
    }

    function vU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HU.E)();
      return AU(UU, UU.yN(pU, (0, dU.shaderPackTextures)()), aU, EU)
    }
    async function AU(UU, pU, aU, cU) {
      if (pU.errors.length > 0) return MU(UU, pU.errors, pU);
      const XU = await KU(cU);
      if (!XU) return null;
      if (void 0 !== aU && (0, EU.s)(aU)) return MU(UU, [], pU);
      const dU = await VU(XU);
      if (!dU) return null;
      let HU = !1;
      dU.lost.then((() => {
        HU = !0
      }));
      try {
        const aU = await Promise.all(pU.validationModules.map((pU => bU(UU, dU, pU))));
        return HU ? null : MU(UU, UU.kN(aU.flat()), pU)
      } catch (sU) {
        return console.error("Couldn't validate the shader pack on WebGPU.", sU), null
      } finally {
        dU.destroy()
      }
    }
    async function nU(UU, pU) {
      var aU, EU;
      let sU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => pU.yN((0, XU.storedShaderPackFiles)(UU), (0, dU.shaderPackTextures)());
      if (!(0, XU.shaderPackNeedsCheck)(UU, pU) || (0, XU.isOtherApiVersion)(UU) || null !== (aU = UU.validation) && void 0 !== aU && aU.failedInGame) return UU;
      const hU = await AU(pU, sU(), (0, cU.shippedPresetOf)(UU), (0, HU.E)());
      if (!hU) return UU;
      const DU = !1 === (null === (EU = UU.validation) || void 0 === EU ? void 0 : EU.ok) && !UU.validation.fromRecheck,
        vU = {
          ...UU,
          validation: DU ? hU : {
            ...hU,
            fromRecheck: !0
          }
        };
      return await (0, XU.replaceShaderPack)(UU, vU, pU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), vU
    }

    function MU(UU, pU, aU) {
      return {
        headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
        ok: 0 === pU.length,
        errors: pU.slice(0, sU),
        moreErrors: Math.max(0, pU.length - sU),
        offInStrict: aU.offInStrict,
        warnings: aU.warnings
      }
    }

    function KU(UU) {
      return (0, HU.d)(UU, "validate the shader pack")
    }
    async function VU(UU) {
      try {
        return await UU.requestDevice()
      } catch (pU) {
        return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
      }
    }
    async function bU(UU, pU, aU) {
      pU.pushErrorScope("validation");
      const EU = pU.createShaderModule({
          code: aU.code
        }),
        cU = pU.popErrorScope(),
        {
          messages: XU
        } = await EU.getCompilationInfo(),
        dU = XU.filter((UU => "error" === UU.type)).map((pU => UU.mapValidationMessage(aU, pU))),
        HU = await cU;
      return HU && 0 === dU.length && dU.push({
        file: null,
        line: 0,
        message: HU.message,
        variants: [aU.key]
      }), dU
    }
  },
  11153: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => cU,
      C: () => lU,
      E: () => XU,
      H: () => HU,
      J: () => dU,
      K: () => EU,
      O: () => AU,
      P: () => DU,
      Q: () => fU,
      U: () => vU,
      W: () => hU,
      e: () => KU,
      h: () => bU,
      l: () => VU,
      n: () => nU,
      p: () => TU,
      t: () => MU,
      u: () => RU,
      y: () => sU
    });
    const EU = ["forest", "desert", "water", "night", "cave"];
    const cU = {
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
      XU = ["popular", "updated", "newest"],
      dU = 3,
      HU = 32,
      sU = 300;

    function hU(UU, pU) {
      return UU.slice(0, pU).replace(/[\uD800-\uDBFF]$/, "")
    }
    const DU = 64,
      vU = 512,
      AU = 18e5;

    function nU(UU) {
      const pU = UU,
        aU = null === pU || void 0 === pU ? void 0 : pU.files;
      return "number" === typeof(null === pU || void 0 === pU ? void 0 : pU.apiVersion) && "string" === typeof pU.name && (null === pU.author || "string" === typeof pU.author) && (void 0 === pU.keepCircleShadows || "boolean" === typeof pU.keepCircleShadows) && "object" === typeof aU && null !== aU && Object.values(aU).every((UU => "string" === typeof UU))
    }

    function MU(UU, pU) {
      return {
        apiVersion: pU.apiVersion,
        name: UU.name,
        author: UU.ownerName,
        description: UU.description || null,
        keepCircleShadows: !0 === pU.keepCircleShadows
      }
    }
    const KU = "Bloxdhub",
      VU = "https://bloxdhub.com/shaders";

    function bU(UU) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
    }
    const CU = "Screenshot generation failed.",
      rU = "Its screenshots couldn't be generated:";

    function TU(UU) {
      var pU;
      return UU === CU || null !== (pU = null === UU || void 0 === UU ? void 0 : UU.startsWith(rU)) && void 0 !== pU && pU
    }

    function fU(UU, pU) {
      return `shaderPacks/${UU}/${pU}.json`
    }

    function WU(UU, pU, aU, EU) {
      return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
    }

    function qU(UU, pU, aU) {
      return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
    }

    function lU(UU, pU, aU, EU) {
      return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
    }

    function RU(UU, pU, aU, EU) {
      return `${UU}/${qU(pU,aU,EU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);