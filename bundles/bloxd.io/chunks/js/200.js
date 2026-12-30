export const id = 200;
export const ids = [200];
export const modules = {
  44351: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => sK,
      installListedShaderPack: () => vK
    });
    var pK = iK(11163),
      aK = iK(8877),
      AK = iK(1505),
      XK = iK(11204),
      VK = iK(8871),
      rK = iK(6465),
      QK = iK(6471),
      WK = iK(11236),
      UK = iK(11225);
    async function vK(KK) {
      const wK = await (0, XK.loadPageShaderPackCompiler)();
      if (null === wK) return {
        kind: "failed",
        reason: "compiler"
      };
      const iK = await sK(KK, wK);
      return "failed" === iK.kind ? iK : await (0, WK.saveShaderPack)(iK.stored, wK) ? ((0, rK.h)(), (0, QK.noteShaderPackPresetV2Changed)(), iK) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function sK(KK, wK) {
      const iK = await async function(KK) {
        let {
          packId: wK,
          sourceHash: iK
        } = KK;
        try {
          const KK = await fetch(`${AK.clientSideServerUrls.s3Url}/${(0,pK.N)(wK,iK)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!KK.ok) return console.error(`Failed to download shader pack ${wK} (${KK.status})`), null;
          const aK = await KK.json();
          return "object" !== typeof aK || null === aK ? (console.error(`Shader pack ${wK}'s source isn't an object`), null) : aK
        } catch (aK) {
          return console.error(`Failed to download shader pack ${wK}`, aK), null
        }
      }(KK);
      if (null === iK) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: XK,
        keepCircleShadows: rK
      } = iK;
      if (!(0, VK.h)(XK)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const QK = (0, aK.t)(iK.files);
      if ("string" === typeof QK) return console.error(`A listed shader pack breaks the pack rules: ${QK}`), {
        kind: "failed",
        reason: "invalid"
      };
      const vK = await (0, UK.h)(wK, QK);
      if (!1 === (null === vK || void 0 === vK ? void 0 : vK.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const sK = {
        manifest: (0, pK.p)(KK, {
          apiVersion: XK,
          keepCircleShadows: rK
        }),
        files: QK
      };
      return {
        kind: "loaded",
        stored: (0, WK.toStoredShaderPack)(sK, vK, {
          packId: KK.packId,
          sourceHash: KK.sourceHash
        })
      }
    }
  },
  55216: (KK, wK, iK) => {
    iK.d(wK, {
      followListingUpdates: () => jK
    });
    var pK = iK(137),
      aK = iK(26),
      AK = iK(2018),
      XK = iK(1403),
      VK = iK(11204),
      rK = iK(8871),
      QK = iK(6465),
      WK = iK(44351),
      UK = iK(11236),
      vK = iK(11239);
    const sK = ["apiVersion", "invalid", "errors"];
    async function jK(KK, wK) {
      const iK = await XK.userContextManager.getCurrentUserContext(),
        jK = await AK.e.getShaderPackVersions(iK, [wK.packId]),
        tK = function(KK, wK, iK) {
          var pK;
          if (void 0 === iK || "unlisted" === iK.status) return {
            kind: "none"
          };
          if ("banned" === iK.status) return {
            kind: "remove"
          };
          if (!(0, rK.h)(iK.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: aK,
            name: AK,
            ownerName: XK,
            description: VK
          } = iK;
          return aK !== wK.sourceHash && aK !== wK.rejectedSourceHash ? {
            kind: "update",
            sourceHash: aK,
            name: AK,
            ownerName: XK,
            description: VK
          } : AK !== KK.manifest.name || XK !== KK.manifest.author || (VK || null) !== (null !== (pK = KK.manifest.description) && void 0 !== pK ? pK : null) ? {
            kind: "rename",
            name: AK,
            ownerName: XK,
            description: VK
          } : {
            kind: "none"
          }
        }(KK, wK, (0, pK.b)(jK, wK.packId));
      if ("update" === tK.kind && "landingPage" !== aK.e.get("gameState")) return !1;
      const RK = "update" === tK.kind || "rename" === tK.kind,
        cK = RK ? await (0, VK.loadPageShaderPackCompiler)() : null;
      if (RK && null === cK) return console.warn(`Didn't follow shader pack ${wK.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const PK = await async function(KK, wK, iK, pK) {
        switch (iK.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...KK, manifest: {
                ...KK.manifest,
                name: iK.name,
                author: iK.ownerName,
                description: iK.description || null
              }
            };
          case "update": {
            if (null === pK) return;
            const {
              sourceHash: aK,
              name: AK,
              ownerName: XK,
              description: VK
            } = iK, rK = await (0, WK.e)({
              packId: wK.packId,
              sourceHash: aK,
              name: AK,
              ownerName: XK,
              description: VK
            }, pK);
            if ("loaded" === rK.kind && null !== rK.stored.validation) return rK.stored;
            const QK = "failed" === rK.kind ? rK.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${wK.packId}: ${QK}`), "failed" === rK.kind && sK.includes(rK.reason) ? {
              ...KK,
              listing: {
                ...wK,
                rejectedSourceHash: aK
              }
            } : void 0
          }
        }
      }(KK, wK, tK, cK);
      return void 0 === PK || (await (0, UK.replaceShaderPack)(KK, PK, cK) ? (null !== PK && PK.files === KK.files || (0, QK.h)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, vK.g)()) === JSON.stringify(KK)))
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