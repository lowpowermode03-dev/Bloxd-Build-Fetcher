export const id = 202;
export const ids = [202];
export const modules = {
  55460: (DD, ED, aD) => {
    aD.d(ED, {
      startHarnessShaderPack: () => uD
    });
    var cD = aD(11027),
      mD = aD(8818),
      kD = aD(6521),
      TD = aD(11084),
      vD = aD(8816),
      nD = aD(42967),
      sD = aD(11104),
      ID = aD(11109);
    async function uD(DD, ED) {
      const {
        stored: aD,
        info: uD
      } = await async function(DD, ED) {
        const aD = await async function(DD) {
          const ED = await fetch(DD);
          if (!ED.ok) throw new Error(`Couldn't fetch the shader pack at ${DD}: HTTP ${ED.status}`);
          const aD = await ED.json();
          if (!(0, cD.h)(aD)) throw new Error(`The shader pack at ${DD} isn't a shader pack listing source`);
          return aD
        }(DD);
        if (!(0, vD.i)(aD.apiVersion)) throw new Error(`The pack is for shader pack API version ${aD.apiVersion}; this build runs version ${vD.c}`);
        const nD = {
            manifest: {
              apiVersion: aD.apiVersion,
              name: aD.name,
              author: aD.author,
              description: null,
              keepCircleShadows: !0 === aD.keepCircleShadows
            },
            files: aD.files,
            validation: null
          },
          uD = {
            url: DD,
            name: aD.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          yD = (0, mD.y)(aD.files);
        if ("string" === typeof yD) return uD.errors = [{
          file: null,
          line: 0,
          message: yD
        }], {
          stored: nD,
          info: uD
        };
        const SD = await (0, TD.loadPageShaderPackCompiler)();
        if (!SD) throw new Error("The shader pack compiler couldn't load");
        const CD = await (0, ID.g)(SD, yD);
        if (!CD) throw new Error("No WebGPU device could validate the shader pack");
        if (uD.errors = [...CD.errors], CD.ok) {
          const DD = SD.gR(yD, (0, sD.shaderPackTextures)());
          uD.features = (0, mD.w)(DD), uD.runsInMode = (0, kD.q)(DD.variants, ED), uD.programsInMode = kD.e.filter((aD => (0, kD.q)(DD.variants.filter((DD => DD.key.program === aD)), ED)))
        }
        return {
          stored: {
            ...nD,
            validation: CD
          },
          info: uD
        }
      }(DD, ED), [yD] = uD.errors;
      if (yD) {
        const DD = null === yD.file ? "" : `${yD.file}:${yD.line}: `,
          ED = uD.errors.length > 1 ? ` (${uD.errors.length-1} more)` : "";
        return {
          info: uD,
          problem: `The shader pack doesn't compile: ${DD}${yD.message}${ED}`
        }
      }
      return uD.runsInMode ? ((0, nD.setHarnessUrlShaderPack)(aD, ED), {
        info: uD,
        problem: null
      }) : {
        info: uD,
        problem: `The shader pack runs nothing in ${ED} mode`
      }
    }
  },
  11109: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => SD,
      g: () => uD
    });
    var cD = aD(6507),
      mD = aD(11115),
      kD = aD(11122),
      TD = aD(11104),
      vD = aD(765);
    const nD = 100,
      sD = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.warnings) && void 0 !== ED ? ED : [],
        cD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && sD.some((ED => DD.message.includes(ED))) && aD.some((ED => ED.file === DD.file && ED.line === DD.line))));
      return cD ? {
        forWarnings: cD,
        errors: aD,
        warnings: []
      } : {
        forWarnings: cD,
        errors: DD.errors,
        warnings: aD
      }
    }

    function uD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vD.t)();
      return yD(DD, DD.gR(ED, (0, TD.shaderPackTextures)()), aD, cD)
    }
    async function yD(DD, ED, aD, mD) {
      if (ED.errors.length > 0) return CD(DD, ED.errors, ED);
      const kD = await
      function(DD) {
        return (0, vD.e)(DD, "validate the shader pack")
      }(mD);
      if (!kD) return null;
      if (void 0 !== aD && (0, cD.x)(aD)) return CD(DD, [], ED);
      const TD = await async function(DD) {
        try {
          return await DD.requestDevice()
        } catch (ED) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ED), null
        }
      }(kD);
      if (!TD) return null;
      let nD = !1;
      TD.lost.then((() => {
        nD = !0
      }));
      try {
        const aD = await Promise.all(ED.validationModules.map((ED => async function(DD, ED, aD) {
          ED.pushErrorScope("validation");
          const cD = ED.createShaderModule({
              code: aD.code
            }),
            mD = ED.popErrorScope(),
            {
              messages: kD
            } = await cD.getCompilationInfo(),
            TD = kD.filter((DD => "error" === DD.type)).map((ED => DD.mapValidationMessage(aD, ED))),
            vD = await mD;
          vD && 0 === TD.length && TD.push({
            file: null,
            line: 0,
            message: vD.message,
            variants: [aD.key]
          });
          return TD
        }(DD, TD, ED))));
        return nD ? null : CD(DD, DD.BX(aD.flat()), ED)
      } catch (sD) {
        return console.error("Couldn't validate the shader pack on WebGPU.", sD), null
      } finally {
        TD.destroy()
      }
    }
    async function SD(DD, ED) {
      var aD, cD;
      let nD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ED.gR((0, kD.storedShaderPackFiles)(DD), (0, TD.shaderPackTextures)());
      if (!(0, kD.shaderPackNeedsCheck)(DD, ED) || (0, kD.isOtherApiVersion)(DD) || null !== (aD = DD.validation) && void 0 !== aD && aD.failedInGame) return DD;
      const sD = await yD(ED, nD(), (0, mD.shippedPresetOf)(DD), (0, vD.t)());
      if (!sD) return DD;
      const ID = !1 === (null === (cD = DD.validation) || void 0 === cD ? void 0 : cD.ok) && !DD.validation.fromRecheck,
        uD = {
          ...DD,
          validation: ID ? sD : {
            ...sD,
            fromRecheck: !0
          }
        };
      return await (0, kD.replaceShaderPack)(DD, uD, ED) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), uD
    }

    function CD(DD, ED, aD) {
      return {
        headerVersion: (0, kD.pageShaderPackValidationVersion)(DD),
        ok: 0 === ED.length,
        errors: ED.slice(0, nD),
        moreErrors: Math.max(0, ED.length - nD),
        offInStrict: aD.offInStrict,
        warnings: aD.warnings
      }
    }
  },
  11027: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => TD,
      D: () => cD,
      F: () => yD,
      J: () => ID,
      K: () => wD,
      L: () => uD,
      P: () => sD,
      c: () => FD,
      d: () => VD,
      f: () => jD,
      h: () => SD,
      i: () => WD,
      m: () => CD,
      o: () => AD,
      p: () => nD,
      r: () => mD,
      u: () => MD,
      v: () => kD,
      w: () => vD
    });
    const cD = ["forest", "desert", "water", "night", "cave"];
    const mD = {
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
      kD = ["popular", "updated", "newest"],
      TD = 3,
      vD = 32,
      nD = 300;

    function sD(DD, ED) {
      return DD.slice(0, ED).replace(/[\uD800-\uDBFF]$/, "")
    }
    const ID = 64,
      uD = 512,
      yD = 18e5;

    function SD(DD) {
      const ED = DD,
        aD = null === ED || void 0 === ED ? void 0 : ED.files;
      return "number" === typeof(null === ED || void 0 === ED ? void 0 : ED.apiVersion) && "string" === typeof ED.name && (null === ED.author || "string" === typeof ED.author) && (void 0 === ED.keepCircleShadows || "boolean" === typeof ED.keepCircleShadows) && "object" === typeof aD && null !== aD && Object.values(aD).every((DD => "string" === typeof DD))
    }

    function CD(DD, ED) {
      return {
        apiVersion: ED.apiVersion,
        name: DD.name,
        author: DD.ownerName,
        description: DD.description || null,
        keepCircleShadows: !0 === ED.keepCircleShadows
      }
    }
    const FD = "Bloxdhub",
      jD = "https://bloxdhub.com/shaders";

    function VD(DD) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
    }
    const eD = "Screenshot generation failed.",
      bD = "Its screenshots couldn't be generated:";

    function WD(DD) {
      var ED;
      return DD === eD || null !== (ED = null === DD || void 0 === DD ? void 0 : DD.startsWith(bD)) && void 0 !== ED && ED
    }

    function wD(DD, ED) {
      return `shaderPacks/${DD}/${ED}.json`
    }

    function MD(DD, ED, aD, cD) {
      return null === ED.renderId ? AD(DD, ED.baselineVersion, aD, cD) : `${DD}/${function(DD,ED,aD,cD){return`shaderPacks/${DD}/${ED}/${aD}-${cD}.webp`}(ED.packId,ED.renderId,aD,cD)}`
    }

    function AD(DD, ED, aD, cD) {
      return `${DD}/${function(DD,ED,aD){return`shaderPacks/baseline/${DD}/${ED}-${aD}.webp`}(ED,aD,cD)}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);