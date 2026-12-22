export const id = 138;
export const ids = [138];
export const modules = {
  43999: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => CF,
      installListedShaderPack: () => AF
    });
    var EF = yF(7857),
      VF = yF(8022),
      UF = yF(1484),
      ZF = yF(10297),
      pF = yF(8013),
      uF = yF(5835),
      HF = yF(5848),
      NF = yF(10329),
      rF = yF(10322);
    async function AF(FF) {
      const LF = await (0, ZF.loadPageShaderPackCompiler)();
      if (null === LF) return {
        kind: "failed",
        reason: "compiler"
      };
      const yF = await CF(FF, LF);
      return "failed" === yF.kind ? yF : await (0, NF.saveShaderPack)(yF.stored, LF) ? ((0, uF.h)(), (0, HF.noteShaderPackPresetV2Changed)(), yF) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function CF(FF, LF) {
      const yF = await async function(FF) {
        let {
          packId: LF,
          sourceHash: yF
        } = FF;
        try {
          const FF = await fetch(`${UF.clientSideServerUrls.s3Url}/${(0,EF.T)(LF,yF)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!FF.ok) return console.error(`Failed to download shader pack ${LF} (${FF.status})`), null;
          const VF = await FF.json();
          return "object" !== typeof VF || null === VF ? (console.error(`Shader pack ${LF}'s source isn't an object`), null) : VF
        } catch (VF) {
          return console.error(`Failed to download shader pack ${LF}`, VF), null
        }
      }(FF);
      if (null === yF) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: ZF,
        keepCircleShadows: uF
      } = yF;
      if (!(0, pF.m)(ZF)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const HF = (0, VF.v)(yF.files);
      if ("string" === typeof HF) return console.error(`A listed shader pack breaks the pack rules: ${HF}`), {
        kind: "failed",
        reason: "invalid"
      };
      const AF = await (0, rF.h)(LF, HF);
      if (!1 === (null === AF || void 0 === AF ? void 0 : AF.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const CF = {
        manifest: (0, EF.q)(FF, {
          apiVersion: ZF,
          keepCircleShadows: uF
        }),
        files: HF
      };
      return {
        kind: "loaded",
        stored: (0, NF.toStoredShaderPack)(CF, AF, {
          packId: FF.packId,
          sourceHash: FF.sourceHash
        })
      }
    }
  },
  54552: (FF, LF, yF) => {
    yF.d(LF, {
      followListingUpdates: () => JF
    });
    var EF = yF(144),
      VF = yF(15),
      UF = yF(1984),
      ZF = yF(1379),
      pF = yF(10297),
      uF = yF(8013),
      HF = yF(5835),
      NF = yF(43999),
      rF = yF(10329),
      AF = yF(10338);
    const CF = ["apiVersion", "invalid", "errors"];
    async function JF(FF, LF) {
      const yF = await ZF.userContextManager.getCurrentUserContext(),
        JF = await UF.b.getShaderPackVersions(yF, [LF.packId]),
        GF = function(FF, LF, yF) {
          var EF;
          if (void 0 === yF || "unlisted" === yF.status) return {
            kind: "none"
          };
          if ("banned" === yF.status) return {
            kind: "remove"
          };
          if (!(0, uF.m)(yF.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: VF,
            name: UF,
            ownerName: ZF,
            description: pF
          } = yF;
          return VF !== LF.sourceHash && VF !== LF.rejectedSourceHash ? {
            kind: "update",
            sourceHash: VF,
            name: UF,
            ownerName: ZF,
            description: pF
          } : UF !== FF.manifest.name || ZF !== FF.manifest.author || (pF || null) !== (null !== (EF = FF.manifest.description) && void 0 !== EF ? EF : null) ? {
            kind: "rename",
            name: UF,
            ownerName: ZF,
            description: pF
          } : {
            kind: "none"
          }
        }(FF, LF, (0, EF.b)(JF, LF.packId));
      if ("update" === GF.kind && "landingPage" !== VF.b.get("gameState")) return !1;
      const eF = "update" === GF.kind || "rename" === GF.kind,
        bF = eF ? await (0, pF.loadPageShaderPackCompiler)() : null;
      if (eF && null === bF) return console.warn(`Didn't follow shader pack ${LF.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const vF = await async function(FF, LF, yF, EF) {
        switch (yF.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...FF, manifest: {
                ...FF.manifest,
                name: yF.name,
                author: yF.ownerName,
                description: yF.description || null
              }
            };
          case "update": {
            if (null === EF) return;
            const {
              sourceHash: VF,
              name: UF,
              ownerName: ZF,
              description: pF
            } = yF, uF = await (0, NF.e)({
              packId: LF.packId,
              sourceHash: VF,
              name: UF,
              ownerName: ZF,
              description: pF
            }, EF);
            if ("loaded" === uF.kind && null !== uF.stored.validation) return uF.stored;
            const HF = "failed" === uF.kind ? uF.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${LF.packId}: ${HF}`), "failed" === uF.kind && CF.includes(uF.reason) ? {
              ...FF,
              listing: {
                ...LF,
                rejectedSourceHash: VF
              }
            } : void 0
          }
        }
      }(FF, LF, GF, bF);
      return void 0 === vF || (await (0, rF.replaceShaderPack)(FF, vF, bF) ? (null !== vF && vF.files === FF.files || (0, HF.h)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, AF.h)()) === JSON.stringify(FF)))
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