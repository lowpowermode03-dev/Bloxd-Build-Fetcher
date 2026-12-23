export const id = 139;
export const ids = [139];
export const modules = {
  43874: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => LV,
      installListedShaderPack: () => MV
    });
    var kV = FV(7961),
      iV = FV(8124),
      lV = FV(1572),
      fV = FV(10375),
      KV = FV(8120),
      yV = FV(5846),
      IV = FV(5860),
      dV = FV(10411),
      XV = FV(10405);
    async function MV(VV) {
      const GV = await (0, fV.loadPageShaderPackCompiler)();
      if (null === GV) return {
        kind: "failed",
        reason: "compiler"
      };
      const FV = await LV(VV, GV);
      return "failed" === FV.kind ? FV : await (0, dV.saveShaderPack)(FV.stored, GV) ? ((0, yV.f)(), (0, IV.noteShaderPackPresetV2Changed)(), FV) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function LV(VV, GV) {
      const FV = await async function(VV) {
        let {
          packId: GV,
          sourceHash: FV
        } = VV;
        try {
          const VV = await fetch(`${lV.clientSideServerUrls.s3Url}/${(0,kV.U)(GV,FV)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!VV.ok) return console.error(`Failed to download shader pack ${GV} (${VV.status})`), null;
          const iV = await VV.json();
          return "object" !== typeof iV || null === iV ? (console.error(`Shader pack ${GV}'s source isn't an object`), null) : iV
        } catch (iV) {
          return console.error(`Failed to download shader pack ${GV}`, iV), null
        }
      }(VV);
      if (null === FV) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: fV,
        keepCircleShadows: yV
      } = FV;
      if (!(0, KV.h)(fV)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const IV = (0, iV.u)(FV.files);
      if ("string" === typeof IV) return console.error(`A listed shader pack breaks the pack rules: ${IV}`), {
        kind: "failed",
        reason: "invalid"
      };
      const MV = await (0, XV.h)(GV, IV);
      if (!1 === (null === MV || void 0 === MV ? void 0 : MV.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const LV = {
        manifest: (0, kV.r)(VV, {
          apiVersion: fV,
          keepCircleShadows: yV
        }),
        files: IV
      };
      return {
        kind: "loaded",
        stored: (0, dV.toStoredShaderPack)(LV, MV, {
          packId: VV.packId,
          sourceHash: VV.sourceHash
        })
      }
    }
  },
  54410: (VV, GV, FV) => {
    FV.d(GV, {
      followListingUpdates: () => jV
    });
    var kV = FV(162),
      iV = FV(21),
      lV = FV(2019),
      fV = FV(1475),
      KV = FV(10375),
      yV = FV(8120),
      IV = FV(5846),
      dV = FV(43874),
      XV = FV(10411),
      MV = FV(10419);
    const LV = ["apiVersion", "invalid", "errors"];
    async function jV(VV, GV) {
      const FV = await fV.userContextManager.getCurrentUserContext(),
        jV = await lV.e.getShaderPackVersions(FV, [GV.packId]),
        RV = function(VV, GV, FV) {
          var kV;
          if (void 0 === FV || "unlisted" === FV.status) return {
            kind: "none"
          };
          if ("banned" === FV.status) return {
            kind: "remove"
          };
          if (!(0, yV.h)(FV.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: iV,
            name: lV,
            ownerName: fV,
            description: KV
          } = FV;
          return iV !== GV.sourceHash && iV !== GV.rejectedSourceHash ? {
            kind: "update",
            sourceHash: iV,
            name: lV,
            ownerName: fV,
            description: KV
          } : lV !== VV.manifest.name || fV !== VV.manifest.author || (KV || null) !== (null !== (kV = VV.manifest.description) && void 0 !== kV ? kV : null) ? {
            kind: "rename",
            name: lV,
            ownerName: fV,
            description: KV
          } : {
            kind: "none"
          }
        }(VV, GV, (0, kV.d)(jV, GV.packId));
      if ("update" === RV.kind && "landingPage" !== iV.e.get("gameState")) return !1;
      const eV = "update" === RV.kind || "rename" === RV.kind,
        gV = eV ? await (0, KV.loadPageShaderPackCompiler)() : null;
      if (eV && null === gV) return console.warn(`Didn't follow shader pack ${GV.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const YV = await async function(VV, GV, FV, kV) {
        switch (FV.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...VV, manifest: {
                ...VV.manifest,
                name: FV.name,
                author: FV.ownerName,
                description: FV.description || null
              }
            };
          case "update": {
            if (null === kV) return;
            const {
              sourceHash: iV,
              name: lV,
              ownerName: fV,
              description: KV
            } = FV, yV = await (0, dV.d)({
              packId: GV.packId,
              sourceHash: iV,
              name: lV,
              ownerName: fV,
              description: KV
            }, kV);
            if ("loaded" === yV.kind && null !== yV.stored.validation) return yV.stored;
            const IV = "failed" === yV.kind ? yV.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${GV.packId}: ${IV}`), "failed" === yV.kind && LV.includes(yV.reason) ? {
              ...VV,
              listing: {
                ...GV,
                rejectedSourceHash: iV
              }
            } : void 0
          }
        }
      }(VV, GV, RV, gV);
      return void 0 === YV || (await (0, XV.replaceShaderPack)(VV, YV, gV) ? (null !== YV && YV.files === VV.files || (0, IV.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, MV.i)()) === JSON.stringify(VV)))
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