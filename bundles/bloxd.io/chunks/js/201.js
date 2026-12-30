export const id = 201;
export const ids = [201];
export const modules = {
  55213: (KK, wK, iK) => {
    iK.d(wK, {
      startHarnessShaderPack: () => UK
    });
    var pK = iK(11163),
      aK = iK(8877),
      AK = iK(6489),
      XK = iK(11204),
      VK = iK(8871),
      rK = iK(42657),
      QK = iK(11216),
      WK = iK(11225);
    async function UK(KK, wK) {
      const {
        stored: iK,
        info: UK
      } = await async function(KK, wK) {
        const iK = await async function(KK) {
          const wK = await fetch(KK);
          if (!wK.ok) throw new Error(`Couldn't fetch the shader pack at ${KK}: HTTP ${wK.status}`);
          const iK = await wK.json();
          if (!(0, pK.k)(iK)) throw new Error(`The shader pack at ${KK} isn't a shader pack listing source`);
          return iK
        }(KK);
        if (!(0, VK.h)(iK.apiVersion)) throw new Error(`The pack is for shader pack API version ${iK.apiVersion}; this build runs version ${VK.d}`);
        const rK = {
            manifest: {
              apiVersion: iK.apiVersion,
              name: iK.name,
              author: iK.author,
              description: null,
              keepCircleShadows: !0 === iK.keepCircleShadows
            },
            files: iK.files,
            validation: null
          },
          UK = {
            url: KK,
            name: iK.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          vK = (0, aK.t)(iK.files);
        if ("string" === typeof vK) return UK.errors = [{
          file: null,
          line: 0,
          message: vK
        }], {
          stored: rK,
          info: UK
        };
        const sK = await (0, XK.loadPageShaderPackCompiler)();
        if (!sK) throw new Error("The shader pack compiler couldn't load");
        const jK = await (0, WK.h)(sK, vK);
        if (!jK) throw new Error("No WebGPU device could validate the shader pack");
        if (UK.errors = [...jK.errors], jK.ok) {
          const KK = sK.Tm(vK, (0, QK.shaderPackTextures)());
          UK.features = (0, aK.q)(KK), UK.runsInMode = (0, AK.l)(KK.variants, wK), UK.programsInMode = AK.b.filter((iK => (0, AK.l)(KK.variants.filter((KK => KK.key.program === iK)), wK)))
        }
        return {
          stored: {
            ...rK,
            validation: jK
          },
          info: UK
        }
      }(KK, wK), [vK] = UK.errors;
      if (vK) {
        const KK = null === vK.file ? "" : `${vK.file}:${vK.line}: `,
          wK = UK.errors.length > 1 ? ` (${UK.errors.length-1} more)` : "";
        return {
          info: UK,
          problem: `The shader pack doesn't compile: ${KK}${vK.message}${wK}`
        }
      }
      return UK.runsInMode ? ((0, rK.setHarnessUrlShaderPack)(iK, wK), {
        info: UK,
        problem: null
      }) : {
        info: UK,
        problem: `The shader pack runs nothing in ${wK} mode`
      }
    }
  },
  11225: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      f: () => sK,
      h: () => UK
    });
    var pK = iK(6479),
      aK = iK(11228),
      AK = iK(11236),
      XK = iK(11216),
      VK = iK(739);
    const rK = 100,
      QK = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.warnings) && void 0 !== wK ? wK : [],
        pK = KK.errors.length > 0 && 0 === KK.moreErrors && KK.errors.every((KK => null !== KK.file && QK.some((wK => KK.message.includes(wK))) && iK.some((wK => wK.file === KK.file && wK.line === KK.line))));
      return pK ? {
        forWarnings: pK,
        errors: iK,
        warnings: []
      } : {
        forWarnings: pK,
        errors: KK.errors,
        warnings: iK
      }
    }

    function UK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, VK.y)();
      return vK(KK, KK.Tm(wK, (0, XK.shaderPackTextures)()), iK, pK)
    }
    async function vK(KK, wK, iK, aK) {
      if (wK.errors.length > 0) return jK(KK, wK.errors, wK);
      const AK = await
      function(KK) {
        return (0, VK.b)(KK, "validate the shader pack")
      }(aK);
      if (!AK) return null;
      if (void 0 !== iK && (0, pK.s)(iK)) return jK(KK, [], wK);
      const XK = await async function(KK) {
        try {
          return await KK.requestDevice()
        } catch (wK) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", wK), null
        }
      }(AK);
      if (!XK) return null;
      let rK = !1;
      XK.lost.then((() => {
        rK = !0
      }));
      try {
        const iK = await Promise.all(wK.validationModules.map((wK => async function(KK, wK, iK) {
          wK.pushErrorScope("validation");
          const pK = wK.createShaderModule({
              code: iK.code
            }),
            aK = wK.popErrorScope(),
            {
              messages: AK
            } = await pK.getCompilationInfo(),
            XK = AK.filter((KK => "error" === KK.type)).map((wK => KK.mapValidationMessage(iK, wK))),
            VK = await aK;
          VK && 0 === XK.length && XK.push({
            file: null,
            line: 0,
            message: VK.message,
            variants: [iK.key]
          });
          return XK
        }(KK, XK, wK))));
        return rK ? null : jK(KK, KK.XT(iK.flat()), wK)
      } catch (QK) {
        return console.error("Couldn't validate the shader pack on WebGPU.", QK), null
      } finally {
        XK.destroy()
      }
    }
    async function sK(KK, wK) {
      var iK, pK;
      let rK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wK.Tm((0, AK.storedShaderPackFiles)(KK), (0, XK.shaderPackTextures)());
      if (!(0, AK.shaderPackNeedsCheck)(KK, wK) || (0, AK.isOtherApiVersion)(KK) || null !== (iK = KK.validation) && void 0 !== iK && iK.failedInGame) return KK;
      const QK = await vK(wK, rK(), (0, aK.shippedPresetOf)(KK), (0, VK.y)());
      if (!QK) return KK;
      const WK = !1 === (null === (pK = KK.validation) || void 0 === pK ? void 0 : pK.ok) && !KK.validation.fromRecheck,
        UK = {
          ...KK,
          validation: WK ? QK : {
            ...QK,
            fromRecheck: !0
          }
        };
      return await (0, AK.replaceShaderPack)(KK, UK, wK) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), UK
    }

    function jK(KK, wK, iK) {
      return {
        headerVersion: (0, AK.pageShaderPackValidationVersion)(KK),
        ok: 0 === wK.length,
        errors: wK.slice(0, rK),
        moreErrors: Math.max(0, wK.length - rK),
        offInStrict: iK.offInStrict,
        warnings: iK.warnings
      }
    }
  },
  11163: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => VK,
      D: () => XK,
      G: () => pK,
      I: () => vK,
      M: () => WK,
      N: () => qK,
      Q: () => UK,
      S: () => QK,
      c: () => tK,
      g: () => cK,
      j: () => RK,
      k: () => sK,
      n: () => YK,
      p: () => jK,
      q: () => IK,
      r: () => rK,
      t: () => aK,
      u: () => gK,
      y: () => AK
    });
    const pK = ["forest", "desert", "water", "night", "cave"];
    const aK = {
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
      AK = ["popular", "updated", "newest"],
      XK = 3,
      VK = 32,
      rK = 300;

    function QK(KK, wK) {
      return KK.slice(0, wK).replace(/[\uD800-\uDBFF]$/, "")
    }
    const WK = 64,
      UK = 512,
      vK = 18e5;

    function sK(KK) {
      const wK = KK,
        iK = null === wK || void 0 === wK ? void 0 : wK.files;
      return "number" === typeof(null === wK || void 0 === wK ? void 0 : wK.apiVersion) && "string" === typeof wK.name && (null === wK.author || "string" === typeof wK.author) && (void 0 === wK.keepCircleShadows || "boolean" === typeof wK.keepCircleShadows) && "object" === typeof iK && null !== iK && Object.values(iK).every((KK => "string" === typeof KK))
    }

    function jK(KK, wK) {
      return {
        apiVersion: wK.apiVersion,
        name: KK.name,
        author: KK.ownerName,
        description: KK.description || null,
        keepCircleShadows: !0 === wK.keepCircleShadows
      }
    }
    const tK = "Bloxdhub",
      RK = "https://bloxdhub.com/shaders";

    function cK(KK) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(KK)}`
    }
    const PK = "Screenshot generation failed.",
      uK = "Its screenshots couldn't be generated:";

    function YK(KK) {
      var wK;
      return KK === PK || null !== (wK = null === KK || void 0 === KK ? void 0 : KK.startsWith(uK)) && void 0 !== wK && wK
    }

    function qK(KK, wK) {
      return `shaderPacks/${KK}/${wK}.json`
    }

    function gK(KK, wK, iK, pK) {
      return null === wK.renderId ? IK(KK, wK.baselineVersion, iK, pK) : `${KK}/${function(KK,wK,iK,pK){return`shaderPacks/${KK}/${wK}/${iK}-${pK}.webp`}(wK.packId,wK.renderId,iK,pK)}`
    }

    function IK(KK, wK, iK, pK) {
      return `${KK}/${function(KK,wK,iK){return`shaderPacks/baseline/${KK}/${wK}-${iK}.webp`}(wK,iK,pK)}`
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);