export const id = 203;
export const ids = [203];
export const modules = {
  55284: (CC, FC, zC) => {
    zC.d(FC, {
      startHarnessShaderPack: () => pC
    });
    var IC = zC(11280),
      wC = zC(8952),
      cC = zC(6638),
      gC = zC(11343),
      yC = zC(8946),
      kC = zC(42955),
      GC = zC(11363),
      vC = zC(11376);
    async function pC(CC, FC) {
      const {
        stored: zC,
        info: IC
      } = await nC(CC, FC), [wC] = IC.errors;
      if (wC) {
        const CC = null === wC.file ? "" : `${wC.file}:${wC.line}: `,
          FC = IC.errors.length > 1 ? ` (${IC.errors.length-1} more)` : "";
        return {
          info: IC,
          problem: `The shader pack doesn't compile: ${CC}${wC.message}${FC}`
        }
      }
      return IC.runsInMode ? ((0, kC.setHarnessUrlShaderPack)(zC, FC), {
        info: IC,
        problem: null
      }) : {
        info: IC,
        problem: `The shader pack runs nothing in ${FC} mode`
      }
    }
    async function nC(CC, FC) {
      const zC = await MC(CC);
      if (!(0, yC.k)(zC.apiVersion)) throw new Error(`The pack is for shader pack API version ${zC.apiVersion}; this build runs version ${yC.d}`);
      const IC = {
          manifest: {
            apiVersion: zC.apiVersion,
            name: zC.name,
            author: zC.author,
            description: null,
            keepCircleShadows: !0 === zC.keepCircleShadows
          },
          files: zC.files,
          validation: null
        },
        kC = {
          url: CC,
          name: zC.name,
          features: [],
          errors: [],
          runsInMode: !1,
          programsInMode: []
        },
        pC = (0, wC.s)(zC.files);
      if ("string" === typeof pC) return kC.errors = [{
        file: null,
        line: 0,
        message: pC
      }], {
        stored: IC,
        info: kC
      };
      const nC = await (0, gC.loadPageShaderPackCompiler)();
      if (!nC) throw new Error("The shader pack compiler couldn't load");
      const NC = await (0, vC.h)(nC, pC);
      if (!NC) throw new Error("No WebGPU device could validate the shader pack");
      if (kC.errors = [...NC.errors], NC.ok) {
        const CC = nC.qB(pC, (0, GC.shaderPackTextures)());
        kC.features = (0, wC.q)(CC), kC.runsInMode = (0, cC.p)(CC.variants, FC), kC.programsInMode = cC.b.filter((zC => (0, cC.p)(CC.variants.filter((CC => CC.key.program === zC)), FC)))
      }
      return {
        stored: {
          ...IC,
          validation: NC
        },
        info: kC
      }
    }
    async function MC(CC) {
      const FC = await fetch(CC);
      if (!FC.ok) throw new Error(`Couldn't fetch the shader pack at ${CC}: HTTP ${FC.status}`);
      const zC = await FC.json();
      if (!(0, IC.j)(zC)) throw new Error(`The shader pack at ${CC} isn't a shader pack listing source`);
      return zC
    }
  },
  11376: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      g: () => MC,
      h: () => pC
    });
    var IC = zC(6623),
      wC = zC(11384),
      cC = zC(11392),
      gC = zC(11363),
      yC = zC(871);
    const kC = 100,
      GC = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function vC(CC) {
      var FC;
      const zC = null !== (FC = CC.warnings) && void 0 !== FC ? FC : [],
        IC = CC.errors.length > 0 && 0 === CC.moreErrors && CC.errors.every((CC => null !== CC.file && GC.some((FC => CC.message.includes(FC))) && zC.some((FC => FC.file === CC.file && FC.line === CC.line))));
      return IC ? {
        forWarnings: IC,
        errors: zC,
        warnings: []
      } : {
        forWarnings: IC,
        errors: CC.errors,
        warnings: zC
      }
    }

    function pC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yC.O)();
      return nC(CC, CC.qB(FC, (0, gC.shaderPackTextures)()), zC, IC)
    }
    async function nC(CC, FC, zC, wC) {
      if (FC.errors.length > 0) return NC(CC, FC.errors, FC);
      const cC = await iC(wC);
      if (!cC) return null;
      if (void 0 !== zC && (0, IC.v)(zC)) return NC(CC, [], FC);
      const gC = await tC(cC);
      if (!gC) return null;
      let yC = !1;
      gC.lost.then((() => {
        yC = !0
      }));
      try {
        const zC = await Promise.all(FC.validationModules.map((FC => JC(CC, gC, FC))));
        return yC ? null : NC(CC, CC.jB(zC.flat()), FC)
      } catch (kC) {
        return console.error("Couldn't validate the shader pack on WebGPU.", kC), null
      } finally {
        gC.destroy()
      }
    }
    async function MC(CC, FC) {
      var zC, IC;
      let kC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => FC.qB((0, cC.storedShaderPackFiles)(CC), (0, gC.shaderPackTextures)());
      if (!(0, cC.shaderPackNeedsCheck)(CC, FC) || (0, cC.isOtherApiVersion)(CC) || null !== (zC = CC.validation) && void 0 !== zC && zC.failedInGame) return CC;
      const GC = await nC(FC, kC(), (0, wC.shippedPresetOf)(CC), (0, yC.O)());
      if (!GC) return CC;
      const vC = !1 === (null === (IC = CC.validation) || void 0 === IC ? void 0 : IC.ok) && !CC.validation.fromRecheck,
        pC = {
          ...CC,
          validation: vC ? GC : {
            ...GC,
            fromRecheck: !0
          }
        };
      return await (0, cC.replaceShaderPack)(CC, pC, FC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), pC
    }

    function NC(CC, FC, zC) {
      return {
        headerVersion: (0, cC.pageShaderPackValidationVersion)(CC),
        ok: 0 === FC.length,
        errors: FC.slice(0, kC),
        moreErrors: Math.max(0, FC.length - kC),
        offInStrict: zC.offInStrict,
        warnings: zC.warnings
      }
    }

    function iC(CC) {
      return (0, yC.e)(CC, "validate the shader pack")
    }
    async function tC(CC) {
      try {
        return await CC.requestDevice()
      } catch (FC) {
        return console.error("Couldn't get a WebGPU device to validate the shader pack.", FC), null
      }
    }
    async function JC(CC, FC, zC) {
      FC.pushErrorScope("validation");
      const IC = FC.createShaderModule({
          code: zC.code
        }),
        wC = FC.popErrorScope(),
        {
          messages: cC
        } = await IC.getCompilationInfo(),
        gC = cC.filter((CC => "error" === CC.type)).map((FC => CC.mapValidationMessage(zC, FC))),
        yC = await wC;
      return yC && 0 === gC.length && gC.push({
        file: null,
        line: 0,
        message: yC.message,
        variants: [zC.key]
      }), gC
    }
  },
  11280: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => aC,
      B: () => cC,
      C: () => yC,
      F: () => gC,
      I: () => IC,
      M: () => nC,
      O: () => vC,
      Q: () => PC,
      S: () => pC,
      T: () => GC,
      d: () => iC,
      g: () => JC,
      h: () => tC,
      j: () => MC,
      n: () => SC,
      p: () => NC,
      s: () => HC,
      w: () => kC,
      y: () => wC
    });
    const IC = ["forest", "desert", "water", "night", "cave"];
    const wC = {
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
      cC = ["popular", "updated", "newest"],
      gC = 3,
      yC = 32,
      kC = 300;

    function GC(CC, FC) {
      return CC.slice(0, FC).replace(/[\uD800-\uDBFF]$/, "")
    }
    const vC = 64,
      pC = 512,
      nC = 18e5;

    function MC(CC) {
      const FC = CC,
        zC = null === FC || void 0 === FC ? void 0 : FC.files;
      return "number" === typeof(null === FC || void 0 === FC ? void 0 : FC.apiVersion) && "string" === typeof FC.name && (null === FC.author || "string" === typeof FC.author) && (void 0 === FC.keepCircleShadows || "boolean" === typeof FC.keepCircleShadows) && "object" === typeof zC && null !== zC && Object.values(zC).every((CC => "string" === typeof CC))
    }

    function NC(CC, FC) {
      return {
        apiVersion: FC.apiVersion,
        name: CC.name,
        author: CC.ownerName,
        description: CC.description || null,
        keepCircleShadows: !0 === FC.keepCircleShadows
      }
    }
    const iC = "Bloxdhub",
      tC = "https://bloxdhub.com/shaders";

    function JC(CC) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(CC)}`
    }
    const fC = "Screenshot generation failed.",
      UC = "Its screenshots couldn't be generated:";

    function SC(CC) {
      var FC;
      return CC === fC || null !== (FC = null === CC || void 0 === CC ? void 0 : CC.startsWith(UC)) && void 0 !== FC && FC
    }

    function PC(CC, FC) {
      return `shaderPacks/${CC}/${FC}.json`
    }

    function WC(CC, FC, zC, IC) {
      return `shaderPacks/${CC}/${FC}/${zC}-${IC}.webp`
    }

    function VC(CC, FC, zC) {
      return `shaderPacks/baseline/${CC}/${FC}-${zC}.webp`
    }

    function aC(CC, FC, zC, IC) {
      return null === FC.renderId ? HC(CC, FC.baselineVersion, zC, IC) : `${CC}/${WC(FC.packId,FC.renderId,zC,IC)}`
    }

    function HC(CC, FC, zC, IC) {
      return `${CC}/${VC(FC,zC,IC)}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);