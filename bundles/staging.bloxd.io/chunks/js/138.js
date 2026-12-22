export const id = 138;
export const ids = [138];
export const modules = {
  43836: (II, LI, eI) => {
    eI.d(LI, {
      d: () => HI,
      installListedShaderPack: () => TI
    });
    var AI = eI(7750),
      XI = eI(7931),
      aI = eI(1451),
      KI = eI(10102),
      SI = eI(7926),
      fI = eI(5704),
      GI = eI(5715),
      uI = eI(10144),
      yI = eI(10136);
    async function TI(II) {
      const LI = await (0, KI.loadPageShaderPackCompiler)();
      if (null === LI) return {
        kind: "failed",
        reason: "compiler"
      };
      const eI = await HI(II, LI);
      return "failed" === eI.kind ? eI : await (0, uI.saveShaderPack)(eI.stored, LI) ? ((0, fI.d)(), (0, GI.noteShaderPackPresetV2Changed)(), eI) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function HI(II, LI) {
      const eI = await async function(II) {
        let {
          packId: LI,
          sourceHash: eI
        } = II;
        try {
          const II = await fetch(`${aI.clientSideServerUrls.s3Url}/${(0,AI.R)(LI,eI)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!II.ok) return console.error(`Failed to download shader pack ${LI} (${II.status})`), null;
          const XI = await II.json();
          return "object" !== typeof XI || null === XI ? (console.error(`Shader pack ${LI}'s source isn't an object`), null) : XI
        } catch (XI) {
          return console.error(`Failed to download shader pack ${LI}`, XI), null
        }
      }(II);
      if (null === eI) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: KI,
        keepCircleShadows: fI
      } = eI;
      if (!(0, SI.i)(KI)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const GI = (0, XI.m)(eI.files);
      if ("string" === typeof GI) return console.error(`A listed shader pack breaks the pack rules: ${GI}`), {
        kind: "failed",
        reason: "invalid"
      };
      const TI = await (0, yI.i)(LI, GI);
      if (!1 === (null === TI || void 0 === TI ? void 0 : TI.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const HI = {
        manifest: (0, AI.p)(II, {
          apiVersion: KI,
          keepCircleShadows: fI
        }),
        files: GI
      };
      return {
        kind: "loaded",
        stored: (0, uI.toStoredShaderPack)(HI, TI, {
          packId: II.packId,
          sourceHash: II.sourceHash
        })
      }
    }
  },
  54629: (II, LI, eI) => {
    eI.d(LI, {
      followListingUpdates: () => vI
    });
    var AI = eI(162),
      XI = eI(26),
      aI = eI(1905),
      KI = eI(1374),
      SI = eI(10102),
      fI = eI(7926),
      GI = eI(5704),
      uI = eI(43836),
      yI = eI(10144),
      TI = eI(10150);
    const HI = ["apiVersion", "invalid", "errors"];
    async function vI(II, LI) {
      const eI = await KI.userContextManager.getCurrentUserContext(),
        vI = await aI.b.getShaderPackVersions(eI, [LI.packId]),
        cI = function(II, LI, eI) {
          var AI;
          if (void 0 === eI || "unlisted" === eI.status) return {
            kind: "none"
          };
          if ("banned" === eI.status) return {
            kind: "remove"
          };
          if (!(0, fI.i)(eI.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: XI,
            name: aI,
            ownerName: KI,
            description: SI
          } = eI;
          return XI !== LI.sourceHash && XI !== LI.rejectedSourceHash ? {
            kind: "update",
            sourceHash: XI,
            name: aI,
            ownerName: KI,
            description: SI
          } : aI !== II.manifest.name || KI !== II.manifest.author || (SI || null) !== (null !== (AI = II.manifest.description) && void 0 !== AI ? AI : null) ? {
            kind: "rename",
            name: aI,
            ownerName: KI,
            description: SI
          } : {
            kind: "none"
          }
        }(II, LI, (0, AI.b)(vI, LI.packId));
      if ("update" === cI.kind && "landingPage" !== XI.e.get("gameState")) return !1;
      const JI = "update" === cI.kind || "rename" === cI.kind,
        BI = JI ? await (0, SI.loadPageShaderPackCompiler)() : null;
      if (JI && null === BI) return console.warn(`Didn't follow shader pack ${LI.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const hI = await async function(II, LI, eI, AI) {
        switch (eI.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...II, manifest: {
                ...II.manifest,
                name: eI.name,
                author: eI.ownerName,
                description: eI.description || null
              }
            };
          case "update": {
            if (null === AI) return;
            const {
              sourceHash: XI,
              name: aI,
              ownerName: KI,
              description: SI
            } = eI, fI = await (0, uI.d)({
              packId: LI.packId,
              sourceHash: XI,
              name: aI,
              ownerName: KI,
              description: SI
            }, AI);
            if ("loaded" === fI.kind && null !== fI.stored.validation) return fI.stored;
            const GI = "failed" === fI.kind ? fI.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${LI.packId}: ${GI}`), "failed" === fI.kind && HI.includes(fI.reason) ? {
              ...II,
              listing: {
                ...LI,
                rejectedSourceHash: XI
              }
            } : void 0
          }
        }
      }(II, LI, cI, BI);
      return void 0 === hI || (await (0, yI.replaceShaderPack)(II, hI, BI) ? (null !== hI && hI.files === II.files || (0, GI.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, TI.g)()) === JSON.stringify(II)))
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