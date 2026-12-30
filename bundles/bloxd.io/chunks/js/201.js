export const id = 201;
export const ids = [201];
export const modules = {
  44316: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Fm,
      installListedShaderPack: () => em
    });
    var am = Qm(11011),
      Xm = Qm(8762),
      Om = Qm(1485),
      nm = Qm(11064),
      gm = Qm(8753),
      Ym = Qm(6493),
      cm = Qm(6511),
      Km = Qm(11093),
      ym = Qm(11082);
    async function em(mm) {
      const xm = await (0, nm.loadPageShaderPackCompiler)();
      if (null === xm) return {
        kind: "failed",
        reason: "compiler"
      };
      const Qm = await Fm(mm, xm);
      return "failed" === Qm.kind ? Qm : await (0, Km.saveShaderPack)(Qm.stored, xm) ? ((0, Ym.e)(), (0, cm.noteShaderPackPresetV2Changed)(), Qm) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Fm(mm, xm) {
      const Qm = await async function(mm) {
        let {
          packId: xm,
          sourceHash: Qm
        } = mm;
        try {
          const mm = await fetch(`${Om.clientSideServerUrls.s3Url}/${(0,am.T)(xm,Qm)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!mm.ok) return console.error(`Failed to download shader pack ${xm} (${mm.status})`), null;
          const Xm = await mm.json();
          return "object" !== typeof Xm || null === Xm ? (console.error(`Shader pack ${xm}'s source isn't an object`), null) : Xm
        } catch (Xm) {
          return console.error(`Failed to download shader pack ${xm}`, Xm), null
        }
      }(mm);
      if (null === Qm) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: nm,
        keepCircleShadows: Ym
      } = Qm;
      if (!(0, gm.j)(nm)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const cm = (0, Xm.r)(Qm.files);
      if ("string" === typeof cm) return console.error(`A listed shader pack breaks the pack rules: ${cm}`), {
        kind: "failed",
        reason: "invalid"
      };
      const em = await (0, ym.g)(xm, cm);
      if (!1 === (null === em || void 0 === em ? void 0 : em.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Fm = {
        manifest: (0, am.o)(mm, {
          apiVersion: nm,
          keepCircleShadows: Ym
        }),
        files: cm
      };
      return {
        kind: "loaded",
        stored: (0, Km.toStoredShaderPack)(Fm, em, {
          packId: mm.packId,
          sourceHash: mm.sourceHash
        })
      }
    }
  },
  55021: (mm, xm, Qm) => {
    Qm.d(xm, {
      followListingUpdates: () => bm
    });
    var am = Qm(123),
      Xm = Qm(16),
      Om = Qm(1994),
      nm = Qm(1397),
      gm = Qm(11064),
      Ym = Qm(8753),
      cm = Qm(6493),
      Km = Qm(44316),
      ym = Qm(11093),
      em = Qm(11097);
    const Fm = ["apiVersion", "invalid", "errors"];
    async function bm(mm, xm) {
      const Qm = await nm.userContextManager.getCurrentUserContext(),
        bm = await Om.b.getShaderPackVersions(Qm, [xm.packId]),
        Vm = function(mm, xm, Qm) {
          var am;
          if (void 0 === Qm || "unlisted" === Qm.status) return {
            kind: "none"
          };
          if ("banned" === Qm.status) return {
            kind: "remove"
          };
          if (!(0, Ym.j)(Qm.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Xm,
            name: Om,
            ownerName: nm,
            description: gm
          } = Qm;
          return Xm !== xm.sourceHash && Xm !== xm.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Xm,
            name: Om,
            ownerName: nm,
            description: gm
          } : Om !== mm.manifest.name || nm !== mm.manifest.author || (gm || null) !== (null !== (am = mm.manifest.description) && void 0 !== am ? am : null) ? {
            kind: "rename",
            name: Om,
            ownerName: nm,
            description: gm
          } : {
            kind: "none"
          }
        }(mm, xm, (0, am.b)(bm, xm.packId));
      if ("update" === Vm.kind && "landingPage" !== Xm.e.get("gameState")) return !1;
      const Dm = "update" === Vm.kind || "rename" === Vm.kind,
        um = Dm ? await (0, gm.loadPageShaderPackCompiler)() : null;
      if (Dm && null === um) return console.warn(`Didn't follow shader pack ${xm.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Pm = await async function(mm, xm, Qm, am) {
        switch (Qm.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...mm, manifest: {
                ...mm.manifest,
                name: Qm.name,
                author: Qm.ownerName,
                description: Qm.description || null
              }
            };
          case "update": {
            if (null === am) return;
            const {
              sourceHash: Xm,
              name: Om,
              ownerName: nm,
              description: gm
            } = Qm, Ym = await (0, Km.d)({
              packId: xm.packId,
              sourceHash: Xm,
              name: Om,
              ownerName: nm,
              description: gm
            }, am);
            if ("loaded" === Ym.kind && null !== Ym.stored.validation) return Ym.stored;
            const cm = "failed" === Ym.kind ? Ym.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${xm.packId}: ${cm}`), "failed" === Ym.kind && Fm.includes(Ym.reason) ? {
              ...mm,
              listing: {
                ...xm,
                rejectedSourceHash: Xm
              }
            } : void 0
          }
        }
      }(mm, xm, Vm, um);
      return void 0 === Pm || (await (0, ym.replaceShaderPack)(mm, Pm, um) ? (null !== Pm && Pm.files === mm.files || (0, cm.e)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, em.d)()) === JSON.stringify(mm)))
    }
  },
  11082: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      e: () => Fm,
      g: () => ym
    });
    var am = Qm(6520),
      Xm = Qm(11086),
      Om = Qm(11093),
      nm = Qm(11074),
      gm = Qm(774);
    const Ym = 100,
      cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Km(mm) {
      var xm;
      const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
        am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
      return am ? {
        forWarnings: am,
        errors: Qm,
        warnings: []
      } : {
        forWarnings: am,
        errors: mm.errors,
        warnings: Qm
      }
    }

    function ym(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
      return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
    }
    async function em(mm, xm, Qm, Xm) {
      if (xm.errors.length > 0) return bm(mm, xm.errors, xm);
      const Om = await
      function(mm) {
        return (0, gm.c)(mm, "validate the shader pack")
      }(Xm);
      if (!Om) return null;
      if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
      const nm = await async function(mm) {
        try {
          return await mm.requestDevice()
        } catch (xm) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
        }
      }(Om);
      if (!nm) return null;
      let Ym = !1;
      nm.lost.then((() => {
        Ym = !0
      }));
      try {
        const Qm = await Promise.all(xm.validationModules.map((xm => async function(mm, xm, Qm) {
          xm.pushErrorScope("validation");
          const am = xm.createShaderModule({
              code: Qm.code
            }),
            Xm = xm.popErrorScope(),
            {
              messages: Om
            } = await am.getCompilationInfo(),
            nm = Om.filter((mm => "error" === mm.type)).map((xm => mm.mapValidationMessage(Qm, xm))),
            gm = await Xm;
          gm && 0 === nm.length && nm.push({
            file: null,
            line: 0,
            message: gm.message,
            variants: [Qm.key]
          });
          return nm
        }(mm, nm, xm))));
        return Ym ? null : bm(mm, mm.qB(Qm.flat()), xm)
      } catch (cm) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cm), null
      } finally {
        nm.destroy()
      }
    }
    async function Fm(mm, xm) {
      var Qm, am;
      let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
      if (!(0, Om.shaderPackNeedsCheck)(mm, xm) || (0, Om.isOtherApiVersion)(mm) || null !== (Qm = mm.validation) && void 0 !== Qm && Qm.failedInGame) return mm;
      const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
      if (!cm) return mm;
      const Km = !1 === (null === (am = mm.validation) || void 0 === am ? void 0 : am.ok) && !mm.validation.fromRecheck,
        ym = {
          ...mm,
          validation: Km ? cm : {
            ...cm,
            fromRecheck: !0
          }
        };
      return await (0, Om.replaceShaderPack)(mm, ym, xm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ym
    }

    function bm(mm, xm, Qm) {
      return {
        headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
        ok: 0 === xm.length,
        errors: xm.slice(0, Ym),
        moreErrors: Math.max(0, xm.length - Ym),
        offInStrict: Qm.offInStrict,
        warnings: Qm.warnings
      }
    }
  },
  11011: (mm, xm, Qm) => {
    Qm.d(xm, {
      D: () => Om,
      H: () => gm,
      J: () => nm,
      K: () => am,
      N: () => em,
      R: () => Km,
      T: () => Am,
      W: () => ym,
      Z: () => cm,
      b: () => Vm,
      f: () => um,
      g: () => Dm,
      i: () => Fm,
      k: () => Jm,
      o: () => bm,
      r: () => km,
      t: () => Ym,
      w: () => Xm,
      z: () => Zm
    });
    const am = ["forest", "desert", "water", "night", "cave"];
    const Xm = {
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
      Om = ["popular", "updated", "newest"],
      nm = 3,
      gm = 32,
      Ym = 300;

    function cm(mm, xm) {
      return mm.slice(0, xm).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Km = 64,
      ym = 512,
      em = 18e5;

    function Fm(mm) {
      const xm = mm,
        Qm = null === xm || void 0 === xm ? void 0 : xm.files;
      return "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.apiVersion) && "string" === typeof xm.name && (null === xm.author || "string" === typeof xm.author) && (void 0 === xm.keepCircleShadows || "boolean" === typeof xm.keepCircleShadows) && "object" === typeof Qm && null !== Qm && Object.values(Qm).every((mm => "string" === typeof mm))
    }

    function bm(mm, xm) {
      return {
        apiVersion: xm.apiVersion,
        name: mm.name,
        author: mm.ownerName,
        description: mm.description || null,
        keepCircleShadows: !0 === xm.keepCircleShadows
      }
    }
    const Vm = "Bloxdhub",
      Dm = "https://bloxdhub.com/shaders";

    function um(mm) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
    }
    const Pm = "Screenshot generation failed.",
      tm = "Its screenshots couldn't be generated:";

    function Jm(mm) {
      var xm;
      return mm === Pm || null !== (xm = null === mm || void 0 === mm ? void 0 : mm.startsWith(tm)) && void 0 !== xm && xm
    }

    function Am(mm, xm) {
      return `shaderPacks/${mm}/${xm}.json`
    }

    function Zm(mm, xm, Qm, am) {
      return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
    }

    function km(mm, xm, Qm, am) {
      return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);