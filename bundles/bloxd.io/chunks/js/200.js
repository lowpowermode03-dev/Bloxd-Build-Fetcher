export const id = 200;
export const ids = [200];
export const modules = {
  44675: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => am,
      installListedShaderPack: () => bm
    });
    var dm = Um(11013),
      xm = Um(8818),
      Am = Um(1478),
      Dm = Um(11061),
      Bm = Um(8811),
      Pm = Um(6419),
      Lm = Um(6431),
      Fm = Um(11107),
      hm = Um(11093);
    async function bm(mm) {
      const Hm = await (0, Dm.loadPageShaderPackCompiler)();
      if (null === Hm) return {
        kind: "failed",
        reason: "compiler"
      };
      const Um = await am(mm, Hm);
      return "failed" === Um.kind ? Um : await (0, Fm.saveShaderPack)(Um.stored, Hm) ? ((0, Pm.c)(), (0, Lm.noteShaderPackPresetV2Changed)(), Um) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function am(mm, Hm) {
      const Um = await async function(mm) {
        let {
          packId: Hm,
          sourceHash: Um
        } = mm;
        try {
          const mm = await fetch(`${Am.clientSideServerUrls.s3Url}/${(0,dm.Q)(Hm,Um)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!mm.ok) return console.error(`Failed to download shader pack ${Hm} (${mm.status})`), null;
          const xm = await mm.json();
          return "object" !== typeof xm || null === xm ? (console.error(`Shader pack ${Hm}'s source isn't an object`), null) : xm
        } catch (xm) {
          return console.error(`Failed to download shader pack ${Hm}`, xm), null
        }
      }(mm);
      if (null === Um) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Dm,
        keepCircleShadows: Pm
      } = Um;
      if (!(0, Bm.i)(Dm)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Lm = (0, xm.y)(Um.files);
      if ("string" === typeof Lm) return console.error(`A listed shader pack breaks the pack rules: ${Lm}`), {
        kind: "failed",
        reason: "invalid"
      };
      const bm = await (0, hm.i)(Hm, Lm);
      if (!1 === (null === bm || void 0 === bm ? void 0 : bm.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const am = {
        manifest: (0, dm.q)(mm, {
          apiVersion: Dm,
          keepCircleShadows: Pm
        }),
        files: Lm
      };
      return {
        kind: "loaded",
        stored: (0, Fm.toStoredShaderPack)(am, bm, {
          packId: mm.packId,
          sourceHash: mm.sourceHash
        })
      }
    }
  },
  55315: (mm, Hm, Um) => {
    Um.d(Hm, {
      followListingUpdates: () => km
    });
    var dm = Um(135),
      xm = Um(14),
      Am = Um(1988),
      Dm = Um(1385),
      Bm = Um(11061),
      Pm = Um(8811),
      Lm = Um(6419),
      Fm = Um(44675),
      hm = Um(11107),
      bm = Um(11114);
    const am = ["apiVersion", "invalid", "errors"];
    async function km(mm, Hm) {
      const Um = await Dm.userContextManager.getCurrentUserContext(),
        km = await Am.d.getShaderPackVersions(Um, [Hm.packId]),
        Rm = function(mm, Hm, Um) {
          var dm;
          if (void 0 === Um || "unlisted" === Um.status) return {
            kind: "none"
          };
          if ("banned" === Um.status) return {
            kind: "remove"
          };
          if (!(0, Pm.i)(Um.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: xm,
            name: Am,
            ownerName: Dm,
            description: Bm
          } = Um;
          return xm !== Hm.sourceHash && xm !== Hm.rejectedSourceHash ? {
            kind: "update",
            sourceHash: xm,
            name: Am,
            ownerName: Dm,
            description: Bm
          } : Am !== mm.manifest.name || Dm !== mm.manifest.author || (Bm || null) !== (null !== (dm = mm.manifest.description) && void 0 !== dm ? dm : null) ? {
            kind: "rename",
            name: Am,
            ownerName: Dm,
            description: Bm
          } : {
            kind: "none"
          }
        }(mm, Hm, (0, dm.c)(km, Hm.packId));
      if ("update" === Rm.kind && "landingPage" !== xm.d.get("gameState")) return !1;
      const lm = "update" === Rm.kind || "rename" === Rm.kind,
        Im = lm ? await (0, Bm.loadPageShaderPackCompiler)() : null;
      if (lm && null === Im) return console.warn(`Didn't follow shader pack ${Hm.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Nm = await async function(mm, Hm, Um, dm) {
        switch (Um.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...mm, manifest: {
                ...mm.manifest,
                name: Um.name,
                author: Um.ownerName,
                description: Um.description || null
              }
            };
          case "update": {
            if (null === dm) return;
            const {
              sourceHash: xm,
              name: Am,
              ownerName: Dm,
              description: Bm
            } = Um, Pm = await (0, Fm.e)({
              packId: Hm.packId,
              sourceHash: xm,
              name: Am,
              ownerName: Dm,
              description: Bm
            }, dm);
            if ("loaded" === Pm.kind && null !== Pm.stored.validation) return Pm.stored;
            const Lm = "failed" === Pm.kind ? Pm.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${Hm.packId}: ${Lm}`), "failed" === Pm.kind && am.includes(Pm.reason) ? {
              ...mm,
              listing: {
                ...Hm,
                rejectedSourceHash: xm
              }
            } : void 0
          }
        }
      }(mm, Hm, Rm, Im);
      return void 0 === Nm || (await (0, hm.replaceShaderPack)(mm, Nm, Im) ? (null !== Nm && Nm.files === mm.files || (0, Lm.c)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, bm.f)()) === JSON.stringify(mm)))
    }
  },
  11093: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Fm,
      f: () => am,
      i: () => hm
    });
    var dm = Um(6435),
      xm = Um(11102),
      Am = Um(11107),
      Dm = Um(11078),
      Bm = Um(807);
    const Pm = 100,
      Lm = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.warnings) && void 0 !== Hm ? Hm : [],
        dm = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && Lm.some((Hm => mm.message.includes(Hm))) && Um.some((Hm => Hm.file === mm.file && Hm.line === mm.line))));
      return dm ? {
        forWarnings: dm,
        errors: Um,
        warnings: []
      } : {
        forWarnings: dm,
        errors: mm.errors,
        warnings: Um
      }
    }

    function hm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.y)();
      return bm(mm, mm.GV(Hm, (0, Dm.shaderPackTextures)()), Um, dm)
    }
    async function bm(mm, Hm, Um, xm) {
      if (Hm.errors.length > 0) return km(mm, Hm.errors, Hm);
      const Am = await
      function(mm) {
        return (0, Bm.b)(mm, "validate the shader pack")
      }(xm);
      if (!Am) return null;
      if (void 0 !== Um && (0, dm.s)(Um)) return km(mm, [], Hm);
      const Dm = await async function(mm) {
        try {
          return await mm.requestDevice()
        } catch (Hm) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hm), null
        }
      }(Am);
      if (!Dm) return null;
      let Pm = !1;
      Dm.lost.then((() => {
        Pm = !0
      }));
      try {
        const Um = await Promise.all(Hm.validationModules.map((Hm => async function(mm, Hm, Um) {
          Hm.pushErrorScope("validation");
          const dm = Hm.createShaderModule({
              code: Um.code
            }),
            xm = Hm.popErrorScope(),
            {
              messages: Am
            } = await dm.getCompilationInfo(),
            Dm = Am.filter((mm => "error" === mm.type)).map((Hm => mm.mapValidationMessage(Um, Hm))),
            Bm = await xm;
          Bm && 0 === Dm.length && Dm.push({
            file: null,
            line: 0,
            message: Bm.message,
            variants: [Um.key]
          });
          return Dm
        }(mm, Dm, Hm))));
        return Pm ? null : km(mm, mm.YV(Um.flat()), Hm)
      } catch (Lm) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Lm), null
      } finally {
        Dm.destroy()
      }
    }
    async function am(mm, Hm) {
      var Um, dm;
      let Pm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Hm.GV((0, Am.storedShaderPackFiles)(mm), (0, Dm.shaderPackTextures)());
      if (!(0, Am.shaderPackNeedsCheck)(mm, Hm) || (0, Am.isOtherApiVersion)(mm) || null !== (Um = mm.validation) && void 0 !== Um && Um.failedInGame) return mm;
      const Lm = await bm(Hm, Pm(), (0, xm.shippedPresetOf)(mm), (0, Bm.y)());
      if (!Lm) return mm;
      const Fm = !1 === (null === (dm = mm.validation) || void 0 === dm ? void 0 : dm.ok) && !mm.validation.fromRecheck,
        hm = {
          ...mm,
          validation: Fm ? Lm : {
            ...Lm,
            fromRecheck: !0
          }
        };
      return await (0, Am.replaceShaderPack)(mm, hm, Hm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hm
    }

    function km(mm, Hm, Um) {
      return {
        headerVersion: (0, Am.pageShaderPackValidationVersion)(mm),
        ok: 0 === Hm.length,
        errors: Hm.slice(0, Pm),
        moreErrors: Math.max(0, Hm.length - Pm),
        offInStrict: Um.offInStrict,
        warnings: Um.warnings
      }
    }
  },
  11013: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => xm,
      C: () => Km,
      E: () => Am,
      G: () => Bm,
      H: () => Dm,
      K: () => dm,
      L: () => bm,
      M: () => Fm,
      Q: () => Mm,
      R: () => hm,
      U: () => Lm,
      e: () => Rm,
      f: () => Im,
      i: () => lm,
      k: () => am,
      o: () => pm,
      q: () => km,
      u: () => Qm,
      x: () => Pm
    });
    const dm = ["forest", "desert", "water", "night", "cave"];
    const xm = {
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
      Am = ["popular", "updated", "newest"],
      Dm = 3,
      Bm = 32,
      Pm = 300;

    function Lm(mm, Hm) {
      return mm.slice(0, Hm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Fm = 64,
      hm = 512,
      bm = 18e5;

    function am(mm) {
      const Hm = mm,
        Um = null === Hm || void 0 === Hm ? void 0 : Hm.files;
      return "number" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.apiVersion) && "string" === typeof Hm.name && (null === Hm.author || "string" === typeof Hm.author) && (void 0 === Hm.keepCircleShadows || "boolean" === typeof Hm.keepCircleShadows) && "object" === typeof Um && null !== Um && Object.values(Um).every((mm => "string" === typeof mm))
    }

    function km(mm, Hm) {
      return {
        apiVersion: Hm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === Hm.keepCircleShadows
      }
    }
    const Rm = "Bloxdhub",
      lm = "https://bloxdhub.com/shaders";

    function Im(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Nm = "Screenshot generation failed.",
      sm = "Its screenshots couldn't be generated:";

    function pm(mm) {
      var Hm;
      return mm === Nm || null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.startsWith(sm)) && void 0 !== Hm && Hm
    }

    function Mm(mm, Hm) {
      return `shaderPacks/${mm}/${Hm}.json`
    }

    function Km(mm, Hm, Um, dm) {
      return null === Hm.renderId ? Qm(mm, Hm.baselineVersion, Um, dm) : `${mm}/${function(mm,Hm,Um,dm){return`shaderPacks/${mm}/${Hm}/${Um}-${dm}.webp`}(Hm.packId,Hm.renderId,Um,dm)}`
    }

    function Qm(mm, Hm, Um, dm) {
      return `${mm}/${function(mm,Hm,Um){return`shaderPacks/baseline/${mm}/${Hm}-${Um}.webp`}(Hm,Um,dm)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);