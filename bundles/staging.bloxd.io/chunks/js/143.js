export const id = 143;
export const ids = [143];
export const modules = {
  43869: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Di,
      installListedShaderPack: () => Pi
    });
    var ei = Ui(8217),
      Ri = Ui(8383),
      Wi = Ui(1478),
      mi = Ui(10607),
      li = Ui(8378),
      Gi = Ui(6157),
      Ii = Ui(6167),
      vi = Ui(10652),
      Si = Ui(10641);
    async function Pi(ii) {
      const ui = await (0, mi.loadPageShaderPackCompiler)();
      if (null === ui) return {
        kind: "failed",
        reason: "compiler"
      };
      const Ui = await Di(ii, ui);
      return "failed" === Ui.kind ? Ui : await (0, vi.saveShaderPack)(Ui.stored, ui) ? ((0, Gi.f)(), (0, Ii.noteShaderPackPresetV2Changed)(), Ui) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Di(ii, ui) {
      const Ui = await async function(ii) {
        let {
          packId: ui,
          sourceHash: Ui
        } = ii;
        try {
          const ii = await fetch(`${Wi.clientSideServerUrls.s3Url}/${(0,ei.Y)(ui,Ui)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ii.ok) return console.error(`Failed to download shader pack ${ui} (${ii.status})`), null;
          const Ri = await ii.json();
          return "object" !== typeof Ri || null === Ri ? (console.error(`Shader pack ${ui}'s source isn't an object`), null) : Ri
        } catch (Ri) {
          return console.error(`Failed to download shader pack ${ui}`, Ri), null
        }
      }(ii);
      if (null === Ui) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: mi,
        keepCircleShadows: Gi
      } = Ui;
      if (!(0, li.i)(mi)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Ii = (0, Ri.w)(Ui.files);
      if ("string" === typeof Ii) return console.error(`A listed shader pack breaks the pack rules: ${Ii}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Pi = await (0, Si.i)(ui, Ii);
      if (!1 === (null === Pi || void 0 === Pi ? void 0 : Pi.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Di = {
        manifest: (0, ei.s)(ii, {
          apiVersion: mi,
          keepCircleShadows: Gi
        }),
        files: Ii
      };
      return {
        kind: "loaded",
        stored: (0, vi.toStoredShaderPack)(Di, Pi, {
          packId: ii.packId,
          sourceHash: ii.sourceHash
        })
      }
    }
  },
  54692: (ii, ui, Ui) => {
    Ui.d(ui, {
      followListingUpdates: () => Zi
    });
    var ei = Ui(159),
      Ri = Ui(22),
      Wi = Ui(1996),
      mi = Ui(1399),
      li = Ui(10607),
      Gi = Ui(8378),
      Ii = Ui(6157),
      vi = Ui(43869),
      Si = Ui(10652),
      Pi = Ui(10660);
    const Di = ["apiVersion", "invalid", "errors"];
    async function Zi(ii, ui) {
      const Ui = await mi.userContextManager.getCurrentUserContext(),
        Zi = await Wi.d.getShaderPackVersions(Ui, [ui.packId]),
        Xi = function(ii, ui, Ui) {
          var ei;
          if (void 0 === Ui || "unlisted" === Ui.status) return {
            kind: "none"
          };
          if ("banned" === Ui.status) return {
            kind: "remove"
          };
          if (!(0, Gi.i)(Ui.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Ri,
            name: Wi,
            ownerName: mi,
            description: li
          } = Ui;
          return Ri !== ui.sourceHash && Ri !== ui.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Ri,
            name: Wi,
            ownerName: mi,
            description: li
          } : Wi !== ii.manifest.name || mi !== ii.manifest.author || (li || null) !== (null !== (ei = ii.manifest.description) && void 0 !== ei ? ei : null) ? {
            kind: "rename",
            name: Wi,
            ownerName: mi,
            description: li
          } : {
            kind: "none"
          }
        }(ii, ui, (0, ei.e)(Zi, ui.packId));
      if ("update" === Xi.kind && "landingPage" !== Ri.c.get("gameState")) return !1;
      const Qi = "update" === Xi.kind || "rename" === Xi.kind,
        zi = Qi ? await (0, li.loadPageShaderPackCompiler)() : null;
      if (Qi && null === zi) return console.warn(`Didn't follow shader pack ${ui.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Yi = await async function(ii, ui, Ui, ei) {
        switch (Ui.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ii, manifest: {
                ...ii.manifest,
                name: Ui.name,
                author: Ui.ownerName,
                description: Ui.description || null
              }
            };
          case "update": {
            if (null === ei) return;
            const {
              sourceHash: Ri,
              name: Wi,
              ownerName: mi,
              description: li
            } = Ui, Gi = await (0, vi.d)({
              packId: ui.packId,
              sourceHash: Ri,
              name: Wi,
              ownerName: mi,
              description: li
            }, ei);
            if ("loaded" === Gi.kind && null !== Gi.stored.validation) return Gi.stored;
            const Ii = "failed" === Gi.kind ? Gi.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${ui.packId}: ${Ii}`), "failed" === Gi.kind && Di.includes(Gi.reason) ? {
              ...ii,
              listing: {
                ...ui,
                rejectedSourceHash: Ri
              }
            } : void 0
          }
        }
      }(ii, ui, Xi, zi);
      return void 0 === Yi || (await (0, Si.replaceShaderPack)(ii, Yi, zi) ? (null !== Yi && Yi.files === ii.files || (0, Ii.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Pi.g)()) === JSON.stringify(ii)))
    }
  },
  10641: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi,
      g: () => Di,
      i: () => Si
    });
    var ei = Ui(6174),
      Ri = Ui(10646),
      Wi = Ui(10652),
      mi = Ui(10630),
      li = Ui(792);
    const Gi = 100,
      Ii = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
        ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
      return ei ? {
        forWarnings: ei,
        errors: Ui,
        warnings: []
      } : {
        forWarnings: ei,
        errors: ii.errors,
        warnings: Ui
      }
    }

    function Si(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
      return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
    }
    async function Pi(ii, ui, Ui, Ri) {
      if (ui.errors.length > 0) return Zi(ii, ui.errors, ui);
      const Wi = await
      function(ii) {
        return (0, li.d)(ii, "validate the shader pack")
      }(Ri);
      if (!Wi) return null;
      if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
      const mi = await async function(ii) {
        try {
          return await ii.requestDevice()
        } catch (ui) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ui), null
        }
      }(Wi);
      if (!mi) return null;
      let Gi = !1;
      mi.lost.then((() => {
        Gi = !0
      }));
      try {
        const Ui = await Promise.all(ui.validationModules.map((ui => async function(ii, ui, Ui) {
          ui.pushErrorScope("validation");
          const ei = ui.createShaderModule({
              code: Ui.code
            }),
            Ri = ui.popErrorScope(),
            {
              messages: Wi
            } = await ei.getCompilationInfo(),
            mi = Wi.filter((ii => "error" === ii.type)).map((ui => ii.mapValidationMessage(Ui, ui))),
            li = await Ri;
          li && 0 === mi.length && mi.push({
            file: null,
            line: 0,
            message: li.message,
            variants: [Ui.key]
          });
          return mi
        }(ii, mi, ui))));
        return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
      } catch (Ii) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Ii), null
      } finally {
        mi.destroy()
      }
    }
    async function Di(ii, ui) {
      var Ui, ei;
      let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
      if (!(0, Wi.shaderPackNeedsCheck)(ii, ui) || (0, Wi.isOtherApiVersion)(ii) || null !== (Ui = ii.validation) && void 0 !== Ui && Ui.failedInGame) return ii;
      const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
      if (!Ii) return ii;
      const vi = !1 === (null === (ei = ii.validation) || void 0 === ei ? void 0 : ei.ok) && !ii.validation.fromRecheck,
        Si = {
          ...ii,
          validation: vi ? Ii : {
            ...Ii,
            fromRecheck: !0
          }
        };
      return await (0, Wi.replaceShaderPack)(ii, Si, ui) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Si
    }

    function Zi(ii, ui, Ui) {
      return {
        headerVersion: (0, Wi.pageShaderPackValidationVersion)(ii),
        ok: 0 === ui.length,
        errors: ui.slice(0, Gi),
        moreErrors: Math.max(0, ui.length - Gi),
        offInStrict: Ui.offInStrict,
        warnings: Ui.warnings
      }
    }
  },
  8217: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Ri,
      G: () => ti,
      K: () => Wi,
      L: () => li,
      N: () => mi,
      Q: () => ei,
      S: () => Pi,
      U: () => vi,
      Y: () => Oi,
      Z: () => Si,
      _: () => Ii,
      c: () => Xi,
      g: () => zi,
      k: () => Qi,
      o: () => Di,
      p: () => si,
      s: () => Zi,
      v: () => Ti,
      z: () => Gi
    });
    const ei = ["forest", "desert", "water", "night", "cave"];
    const Ri = {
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
      Wi = ["popular", "updated", "newest"],
      mi = 3,
      li = 32,
      Gi = 300;

    function Ii(ii, ui) {
      return ii.slice(0, ui).replace(/[\uD800-\uDBFF]$/, "")
    }
    const vi = 64,
      Si = 512,
      Pi = 18e5;

    function Di(ii) {
      const ui = ii,
        Ui = null === ui || void 0 === ui ? void 0 : ui.files;
      return "number" === typeof(null === ui || void 0 === ui ? void 0 : ui.apiVersion) && "string" === typeof ui.name && (null === ui.author || "string" === typeof ui.author) && (void 0 === ui.keepCircleShadows || "boolean" === typeof ui.keepCircleShadows) && "object" === typeof Ui && null !== Ui && Object.values(Ui).every((ii => "string" === typeof ii))
    }

    function Zi(ii, ui) {
      return {
        apiVersion: ui.apiVersion,
        name: ii.name,
        author: ii.ownerName,
        description: ii.description || null,
        keepCircleShadows: !0 === ui.keepCircleShadows
      }
    }
    const Xi = "Bloxdhub",
      Qi = "https://bloxdhub.com/shaders";

    function zi(ii) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ii)}`
    }
    const Yi = "Screenshot generation failed.",
      di = "Its screenshots couldn't be generated:";

    function si(ii) {
      var ui;
      return ii === Yi || null !== (ui = null === ii || void 0 === ii ? void 0 : ii.startsWith(di)) && void 0 !== ui && ui
    }

    function Oi(ii, ui) {
      return `shaderPacks/${ii}/${ui}.json`
    }

    function ti(ii, ui, Ui, ei) {
      return null === ui.renderId ? Ti(ii, ui.baselineVersion, Ui, ei) : `${ii}/${function(ii,ui,Ui,ei){return`shaderPacks/${ii}/${ui}/${Ui}-${ei}.webp`}(ui.packId,ui.renderId,Ui,ei)}`
    }

    function Ti(ii, ui, Ui, ei) {
      return `${ii}/${function(ii,ui,Ui){return`shaderPacks/baseline/${ii}/${ui}-${Ui}.webp`}(ui,Ui,ei)}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);