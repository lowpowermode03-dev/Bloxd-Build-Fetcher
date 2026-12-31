export const id = 202;
export const ids = [202];
export const modules = {
  44857: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => nU,
      installListedShaderPack: () => AU
    });
    var EU = aU(11153),
      cU = aU(8907),
      XU = aU(1577),
      dU = aU(11217),
      HU = aU(8898),
      sU = aU(6604),
      hU = aU(6617),
      DU = aU(11263),
      vU = aU(11252);
    async function AU(UU) {
      const pU = await (0, dU.loadPageShaderPackCompiler)();
      if (null === pU) return {
        kind: "failed",
        reason: "compiler"
      };
      const aU = await nU(UU, pU);
      return "failed" === aU.kind ? aU : await (0, DU.saveShaderPack)(aU.stored, pU) ? ((0, sU.d)(), (0, hU.noteShaderPackPresetV2Changed)(), aU) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function nU(UU, pU) {
      const aU = await MU(UU);
      if (null === aU) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: XU,
        keepCircleShadows: dU
      } = aU;
      if (!(0, HU.j)(XU)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const sU = (0, cU.u)(aU.files);
      if ("string" === typeof sU) return console.error(`A listed shader pack breaks the pack rules: ${sU}`), {
        kind: "failed",
        reason: "invalid"
      };
      const hU = await (0, vU.g)(pU, sU);
      if (!1 === (null === hU || void 0 === hU ? void 0 : hU.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const AU = {
        manifest: (0, EU.t)(UU, {
          apiVersion: XU,
          keepCircleShadows: dU
        }),
        files: sU
      };
      return {
        kind: "loaded",
        stored: (0, DU.toStoredShaderPack)(AU, hU, {
          packId: UU.packId,
          sourceHash: UU.sourceHash
        })
      }
    }
    async function MU(UU) {
      let {
        packId: pU,
        sourceHash: aU
      } = UU;
      try {
        const UU = await fetch(`${XU.clientSideServerUrls.s3Url}/${(0,EU.Q)(pU,aU)}`, {
          headers: {
            Accept: "application/json"
          }
        });
        if (!UU.ok) return console.error(`Failed to download shader pack ${pU} (${UU.status})`), null;
        const cU = await UU.json();
        return "object" !== typeof cU || null === cU ? (console.error(`Shader pack ${pU}'s source isn't an object`), null) : cU
      } catch (cU) {
        return console.error(`Failed to download shader pack ${pU}`, cU), null
      }
    }
  },
  55649: (UU, pU, aU) => {
    aU.d(pU, {
      followListingUpdates: () => KU
    });
    var EU = aU(139),
      cU = aU(28),
      XU = aU(2056),
      dU = aU(1484),
      HU = aU(11217),
      sU = aU(8898),
      hU = aU(6604),
      DU = aU(44857),
      vU = aU(11263),
      AU = aU(11270);
    const nU = ["apiVersion", "invalid", "errors"];

    function MU(UU, pU, aU) {
      var EU;
      if (void 0 === aU || "unlisted" === aU.status) return {
        kind: "none"
      };
      if ("banned" === aU.status) return {
        kind: "remove"
      };
      if (!(0, sU.j)(aU.apiVersion)) return {
        kind: "none"
      };
      const {
        sourceHash: cU,
        name: XU,
        ownerName: dU,
        description: HU
      } = aU;
      return cU !== pU.sourceHash && cU !== pU.rejectedSourceHash ? {
        kind: "update",
        sourceHash: cU,
        name: XU,
        ownerName: dU,
        description: HU
      } : XU !== UU.manifest.name || dU !== UU.manifest.author || (HU || null) !== (null !== (EU = UU.manifest.description) && void 0 !== EU ? EU : null) ? {
        kind: "rename",
        name: XU,
        ownerName: dU,
        description: HU
      } : {
        kind: "none"
      }
    }
    async function KU(UU, pU) {
      const aU = await dU.userContextManager.getCurrentUserContext(),
        sU = await XU.e.getShaderPackVersions(aU, [pU.packId]),
        DU = MU(UU, pU, (0, EU.c)(sU, pU.packId));
      if ("update" === DU.kind && "landingPage" !== cU.e.get("gameState")) return !1;
      const nU = "update" === DU.kind || "rename" === DU.kind,
        KU = nU ? await (0, HU.loadPageShaderPackCompiler)() : null;
      if (nU && null === KU) return console.warn(`Didn't follow shader pack ${pU.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const bU = await VU(UU, pU, DU, KU);
      return void 0 === bU || (await (0, vU.replaceShaderPack)(UU, bU, KU) ? (null !== bU && bU.files === UU.files || (0, hU.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, AU.e)()) === JSON.stringify(UU)))
    }
    async function VU(UU, pU, aU, EU) {
      switch (aU.kind) {
        case "none":
          return;
        case "remove":
          return null;
        case "rename":
          return {
            ...UU, manifest: {
              ...UU.manifest,
              name: aU.name,
              author: aU.ownerName,
              description: aU.description || null
            }
          };
        case "update": {
          if (null === EU) return;
          const {
            sourceHash: cU,
            name: XU,
            ownerName: dU,
            description: HU
          } = aU, sU = await (0, DU.e)({
            packId: pU.packId,
            sourceHash: cU,
            name: XU,
            ownerName: dU,
            description: HU
          }, EU);
          if ("loaded" === sU.kind && null !== sU.stored.validation) return sU.stored;
          const hU = "failed" === sU.kind ? sU.reason : "no WebGPU device could check it";
          return console.warn(`Didn't update shader pack ${pU.packId}: ${hU}`), "failed" === sU.kind && nU.includes(sU.reason) ? {
            ...UU,
            listing: {
              ...pU,
              rejectedSourceHash: cU
            }
          } : void 0
        }
      }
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