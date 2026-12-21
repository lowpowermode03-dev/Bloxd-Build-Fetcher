export const id = 136;
export const ids = [136, 192];
export const modules = {
  43482: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => LE,
      installListedShaderPack: () => cE
    });
    var uE = XE(7934),
      OE = XE(5769),
      pE = XE(1547),
      lE = XE(10098),
      UE = XE(5766),
      DE = XE(5758),
      qE = XE(5801),
      CE = XE(10127),
      IE = XE(10115);
    async function cE(EE) {
      const mE = await (0, lE.loadPageShaderPackCompiler)();
      if (null === mE) return {
        kind: "failed",
        reason: "compiler"
      };
      const XE = await LE(EE, mE);
      return "failed" === XE.kind ? XE : await (0, CE.saveShaderPack)(XE.stored, mE) ? ((0, DE.i)(), (0, qE.noteShaderPackPresetV2Changed)(), XE) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function LE(EE, mE) {
      const XE = await async function(EE) {
        let {
          packId: mE,
          sourceHash: XE
        } = EE;
        try {
          const EE = await fetch(`${pE.clientSideServerUrls.s3Url}/${(0,uE.N)(mE,XE)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!EE.ok) return console.error(`Failed to download shader pack ${mE} (${EE.status})`), null;
          const OE = await EE.json();
          return "object" !== typeof OE || null === OE ? (console.error(`Shader pack ${mE}'s source isn't an object`), null) : OE
        } catch (OE) {
          return console.error(`Failed to download shader pack ${mE}`, OE), null
        }
      }(EE);
      if (null === XE) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: lE,
        keepCircleShadows: DE
      } = XE;
      if (!(0, UE.f)(lE)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const qE = (0, OE.t)(XE.files);
      if ("string" === typeof qE) return console.error(`A listed shader pack breaks the pack rules: ${qE}`), {
        kind: "failed",
        reason: "invalid"
      };
      const cE = await (0, IE.m)(mE, qE);
      if (!1 === (null === cE || void 0 === cE ? void 0 : cE.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const LE = {
        manifest: (0, uE.j)(EE, {
          apiVersion: lE,
          keepCircleShadows: DE
        }),
        files: qE
      };
      return {
        kind: "loaded",
        stored: (0, CE.toStoredShaderPack)(LE, cE, {
          packId: EE.packId,
          sourceHash: EE.sourceHash
        })
      }
    }
  },
  53946: (EE, mE, XE) => {
    XE.d(mE, {
      followListingUpdates: () => ME
    });
    var uE = XE(170),
      OE = XE(25),
      pE = XE(2032),
      lE = XE(1448),
      UE = XE(10098),
      DE = XE(5766),
      qE = XE(5758),
      CE = XE(43482),
      IE = XE(10127),
      cE = XE(5777);
    const LE = ["apiVersion", "invalid", "errors"];
    async function ME(EE, mE) {
      const XE = await lE.userContextManager.getCurrentUserContext(),
        ME = await pE.b.getShaderPackVersions(XE, [mE.packId]),
        eE = function(EE, mE, XE) {
          var uE;
          if (void 0 === XE || "unlisted" === XE.status) return {
            kind: "none"
          };
          if ("banned" === XE.status) return {
            kind: "remove"
          };
          if (!(0, DE.f)(XE.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: OE,
            name: pE,
            ownerName: lE,
            description: UE
          } = XE;
          return OE !== mE.sourceHash && OE !== mE.rejectedSourceHash ? {
            kind: "update",
            sourceHash: OE,
            name: pE,
            ownerName: lE,
            description: UE
          } : pE !== EE.manifest.name || lE !== EE.manifest.author || (UE || null) !== (null !== (uE = EE.manifest.description) && void 0 !== uE ? uE : null) ? {
            kind: "rename",
            name: pE,
            ownerName: lE,
            description: UE
          } : {
            kind: "none"
          }
        }(EE, mE, (0, uE.e)(ME, mE.packId));
      if ("update" === eE.kind && "landingPage" !== OE.e.get("gameState")) return !1;
      const AE = "update" === eE.kind || "rename" === eE.kind,
        PE = AE ? await (0, UE.loadPageShaderPackCompiler)() : null;
      if (AE && null === PE) return console.warn(`Didn't follow shader pack ${mE.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const oE = await async function(EE, mE, XE, uE) {
        switch (XE.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...EE, manifest: {
                ...EE.manifest,
                name: XE.name,
                author: XE.ownerName,
                description: XE.description || null
              }
            };
          case "update": {
            if (null === uE) return;
            const {
              sourceHash: OE,
              name: pE,
              ownerName: lE,
              description: UE
            } = XE, DE = await (0, CE.b)({
              packId: mE.packId,
              sourceHash: OE,
              name: pE,
              ownerName: lE,
              description: UE
            }, uE);
            if ("loaded" === DE.kind && null !== DE.stored.validation) return DE.stored;
            const qE = "failed" === DE.kind ? DE.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${mE.packId}: ${qE}`), "failed" === DE.kind && LE.includes(DE.reason) ? {
              ...EE,
              listing: {
                ...mE,
                rejectedSourceHash: OE
              }
            } : void 0
          }
        }
      }(EE, mE, eE, PE);
      return void 0 === oE || (await (0, IE.replaceShaderPack)(EE, oE, PE) ? (null !== oE && oE.files === EE.files || (0, qE.i)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, cE.e)()) === JSON.stringify(EE)))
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