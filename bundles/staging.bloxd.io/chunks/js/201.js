export const id = 201;
export const ids = [201];
export const modules = {
  44683: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => SD,
      installListedShaderPack: () => yD
    });
    var cD = aD(11027),
      mD = aD(8818),
      kD = aD(1530),
      TD = aD(11084),
      vD = aD(8816),
      nD = aD(6490),
      sD = aD(6503),
      ID = aD(11122),
      uD = aD(11109);
    async function yD(DD) {
      const ED = await (0, TD.loadPageShaderPackCompiler)();
      if (null === ED) return {
        kind: "failed",
        reason: "compiler"
      };
      const aD = await SD(DD, ED);
      return "failed" === aD.kind ? aD : await (0, ID.saveShaderPack)(aD.stored, ED) ? ((0, nD.f)(), (0, sD.noteShaderPackPresetV2Changed)(), aD) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function SD(DD, ED) {
      const aD = await async function(DD) {
        let {
          packId: ED,
          sourceHash: aD
        } = DD;
        try {
          const DD = await fetch(`${kD.clientSideServerUrls.s3Url}/${(0,cD.K)(ED,aD)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!DD.ok) return console.error(`Failed to download shader pack ${ED} (${DD.status})`), null;
          const mD = await DD.json();
          return "object" !== typeof mD || null === mD ? (console.error(`Shader pack ${ED}'s source isn't an object`), null) : mD
        } catch (mD) {
          return console.error(`Failed to download shader pack ${ED}`, mD), null
        }
      }(DD);
      if (null === aD) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: TD,
        keepCircleShadows: nD
      } = aD;
      if (!(0, vD.i)(TD)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const sD = (0, mD.y)(aD.files);
      if ("string" === typeof sD) return console.error(`A listed shader pack breaks the pack rules: ${sD}`), {
        kind: "failed",
        reason: "invalid"
      };
      const yD = await (0, uD.g)(ED, sD);
      if (!1 === (null === yD || void 0 === yD ? void 0 : yD.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const SD = {
        manifest: (0, cD.m)(DD, {
          apiVersion: TD,
          keepCircleShadows: nD
        }),
        files: sD
      };
      return {
        kind: "loaded",
        stored: (0, ID.toStoredShaderPack)(SD, yD, {
          packId: DD.packId,
          sourceHash: DD.sourceHash
        })
      }
    }
  },
  55468: (DD, ED, aD) => {
    aD.d(ED, {
      followListingUpdates: () => CD
    });
    var cD = aD(140),
      mD = aD(25),
      kD = aD(2062),
      TD = aD(1456),
      vD = aD(11084),
      nD = aD(8816),
      sD = aD(6490),
      ID = aD(44683),
      uD = aD(11122),
      yD = aD(11129);
    const SD = ["apiVersion", "invalid", "errors"];
    async function CD(DD, ED) {
      const aD = await TD.userContextManager.getCurrentUserContext(),
        CD = await kD.b.getShaderPackVersions(aD, [ED.packId]),
        FD = function(DD, ED, aD) {
          var cD;
          if (void 0 === aD || "unlisted" === aD.status) return {
            kind: "none"
          };
          if ("banned" === aD.status) return {
            kind: "remove"
          };
          if (!(0, nD.i)(aD.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: mD,
            name: kD,
            ownerName: TD,
            description: vD
          } = aD;
          return mD !== ED.sourceHash && mD !== ED.rejectedSourceHash ? {
            kind: "update",
            sourceHash: mD,
            name: kD,
            ownerName: TD,
            description: vD
          } : kD !== DD.manifest.name || TD !== DD.manifest.author || (vD || null) !== (null !== (cD = DD.manifest.description) && void 0 !== cD ? cD : null) ? {
            kind: "rename",
            name: kD,
            ownerName: TD,
            description: vD
          } : {
            kind: "none"
          }
        }(DD, ED, (0, cD.b)(CD, ED.packId));
      if ("update" === FD.kind && "landingPage" !== mD.d.get("gameState")) return !1;
      const jD = "update" === FD.kind || "rename" === FD.kind,
        VD = jD ? await (0, vD.loadPageShaderPackCompiler)() : null;
      if (jD && null === VD) return console.warn(`Didn't follow shader pack ${ED.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const eD = await async function(DD, ED, aD, cD) {
        switch (aD.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...DD, manifest: {
                ...DD.manifest,
                name: aD.name,
                author: aD.ownerName,
                description: aD.description || null
              }
            };
          case "update": {
            if (null === cD) return;
            const {
              sourceHash: mD,
              name: kD,
              ownerName: TD,
              description: vD
            } = aD, nD = await (0, ID.d)({
              packId: ED.packId,
              sourceHash: mD,
              name: kD,
              ownerName: TD,
              description: vD
            }, cD);
            if ("loaded" === nD.kind && null !== nD.stored.validation) return nD.stored;
            const sD = "failed" === nD.kind ? nD.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${ED.packId}: ${sD}`), "failed" === nD.kind && SD.includes(nD.reason) ? {
              ...DD,
              listing: {
                ...ED,
                rejectedSourceHash: mD
              }
            } : void 0
          }
        }
      }(DD, ED, FD, VD);
      return void 0 === eD || (await (0, uD.replaceShaderPack)(DD, eD, VD) ? (null !== eD && eD.files === DD.files || (0, sD.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, yD.g)()) === JSON.stringify(DD)))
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