export const id = 202;
export const ids = [202];
export const modules = {
  44635: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => MC,
      installListedShaderPack: () => nC
    });
    var IC = zC(11280),
      wC = zC(8952),
      cC = zC(1558),
      gC = zC(11343),
      yC = zC(8946),
      kC = zC(6608),
      GC = zC(6619),
      vC = zC(11392),
      pC = zC(11376);
    async function nC(CC) {
      const FC = await (0, gC.loadPageShaderPackCompiler)();
      if (null === FC) return {
        kind: "failed",
        reason: "compiler"
      };
      const zC = await MC(CC, FC);
      return "failed" === zC.kind ? zC : await (0, vC.saveShaderPack)(zC.stored, FC) ? ((0, kC.e)(), (0, GC.noteShaderPackPresetV2Changed)(), zC) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function MC(CC, FC) {
      const zC = await NC(CC);
      if (null === zC) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: cC,
        keepCircleShadows: gC
      } = zC;
      if (!(0, yC.k)(cC)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const kC = (0, wC.s)(zC.files);
      if ("string" === typeof kC) return console.error(`A listed shader pack breaks the pack rules: ${kC}`), {
        kind: "failed",
        reason: "invalid"
      };
      const GC = await (0, pC.h)(FC, kC);
      if (!1 === (null === GC || void 0 === GC ? void 0 : GC.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const nC = {
        manifest: (0, IC.p)(CC, {
          apiVersion: cC,
          keepCircleShadows: gC
        }),
        files: kC
      };
      return {
        kind: "loaded",
        stored: (0, vC.toStoredShaderPack)(nC, GC, {
          packId: CC.packId,
          sourceHash: CC.sourceHash
        })
      }
    }
    async function NC(CC) {
      let {
        packId: FC,
        sourceHash: zC
      } = CC;
      try {
        const CC = await fetch(`${cC.clientSideServerUrls.s3Url}/${(0,IC.Q)(FC,zC)}`, {
          headers: {
            Accept: "application/json"
          }
        });
        if (!CC.ok) return console.error(`Failed to download shader pack ${FC} (${CC.status})`), null;
        const wC = await CC.json();
        return "object" !== typeof wC || null === wC ? (console.error(`Shader pack ${FC}'s source isn't an object`), null) : wC
      } catch (wC) {
        return console.error(`Failed to download shader pack ${FC}`, wC), null
      }
    }
  },
  55293: (CC, FC, zC) => {
    zC.d(FC, {
      followListingUpdates: () => iC
    });
    var IC = zC(156),
      wC = zC(29),
      cC = zC(2052),
      gC = zC(1479),
      yC = zC(11343),
      kC = zC(8946),
      GC = zC(6608),
      vC = zC(44635),
      pC = zC(11392),
      nC = zC(11401);
    const MC = ["apiVersion", "invalid", "errors"];

    function NC(CC, FC, zC) {
      var IC;
      if (void 0 === zC || "unlisted" === zC.status) return {
        kind: "none"
      };
      if ("banned" === zC.status) return {
        kind: "remove"
      };
      if (!(0, kC.k)(zC.apiVersion)) return {
        kind: "none"
      };
      const {
        sourceHash: wC,
        name: cC,
        ownerName: gC,
        description: yC
      } = zC;
      return wC !== FC.sourceHash && wC !== FC.rejectedSourceHash ? {
        kind: "update",
        sourceHash: wC,
        name: cC,
        ownerName: gC,
        description: yC
      } : cC !== CC.manifest.name || gC !== CC.manifest.author || (yC || null) !== (null !== (IC = CC.manifest.description) && void 0 !== IC ? IC : null) ? {
        kind: "rename",
        name: cC,
        ownerName: gC,
        description: yC
      } : {
        kind: "none"
      }
    }
    async function iC(CC, FC) {
      const zC = await gC.userContextManager.getCurrentUserContext(),
        kC = await cC.d.getShaderPackVersions(zC, [FC.packId]),
        vC = NC(CC, FC, (0, IC.b)(kC, FC.packId));
      if ("update" === vC.kind && "landingPage" !== wC.b.get("gameState")) return !1;
      const MC = "update" === vC.kind || "rename" === vC.kind,
        iC = MC ? await (0, yC.loadPageShaderPackCompiler)() : null;
      if (MC && null === iC) return console.warn(`Didn't follow shader pack ${FC.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const JC = await tC(CC, FC, vC, iC);
      return void 0 === JC || (await (0, pC.replaceShaderPack)(CC, JC, iC) ? (null !== JC && JC.files === CC.files || (0, GC.e)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, nC.e)()) === JSON.stringify(CC)))
    }
    async function tC(CC, FC, zC, IC) {
      switch (zC.kind) {
        case "none":
          return;
        case "remove":
          return null;
        case "rename":
          return {
            ...CC, manifest: {
              ...CC.manifest,
              name: zC.name,
              author: zC.ownerName,
              description: zC.description || null
            }
          };
        case "update": {
          if (null === IC) return;
          const {
            sourceHash: wC,
            name: cC,
            ownerName: gC,
            description: yC
          } = zC, kC = await (0, vC.b)({
            packId: FC.packId,
            sourceHash: wC,
            name: cC,
            ownerName: gC,
            description: yC
          }, IC);
          if ("loaded" === kC.kind && null !== kC.stored.validation) return kC.stored;
          const GC = "failed" === kC.kind ? kC.reason : "no WebGPU device could check it";
          return console.warn(`Didn't update shader pack ${FC.packId}: ${GC}`), "failed" === kC.kind && MC.includes(kC.reason) ? {
            ...CC,
            listing: {
              ...FC,
              rejectedSourceHash: wC
            }
          } : void 0
        }
      }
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