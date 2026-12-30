export const id = 200;
export const ids = [200];
export const modules = {
  44380: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => mw,
      installListedShaderPack: () => bw
    });
    var sw = xw(10936),
      Kw = xw(8748),
      ow = xw(1584),
      vw = xw(10986),
      Ow = xw(8742),
      Ww = xw(6407),
      Sw = xw(6419),
      Cw = xw(11021),
      Hw = xw(11009);
    async function bw(ww) {
      const dw = await (0, vw.loadPageShaderPackCompiler)();
      if (null === dw) return {
        kind: "failed",
        reason: "compiler"
      };
      const xw = await mw(ww, dw);
      return "failed" === xw.kind ? xw : await (0, Cw.saveShaderPack)(xw.stored, dw) ? ((0, Ww.c)(), (0, Sw.noteShaderPackPresetV2Changed)(), xw) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function mw(ww, dw) {
      const xw = await async function(ww) {
        let {
          packId: dw,
          sourceHash: xw
        } = ww;
        try {
          const ww = await fetch(`${ow.clientSideServerUrls.s3Url}/${(0,sw.P)(dw,xw)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!ww.ok) return console.error(`Failed to download shader pack ${dw} (${ww.status})`), null;
          const Kw = await ww.json();
          return "object" !== typeof Kw || null === Kw ? (console.error(`Shader pack ${dw}'s source isn't an object`), null) : Kw
        } catch (Kw) {
          return console.error(`Failed to download shader pack ${dw}`, Kw), null
        }
      }(ww);
      if (null === xw) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: vw,
        keepCircleShadows: Ww
      } = xw;
      if (!(0, Ow.l)(vw)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Sw = (0, Kw.u)(xw.files);
      if ("string" === typeof Sw) return console.error(`A listed shader pack breaks the pack rules: ${Sw}`), {
        kind: "failed",
        reason: "invalid"
      };
      const bw = await (0, Hw.j)(dw, Sw);
      if (!1 === (null === bw || void 0 === bw ? void 0 : bw.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const mw = {
        manifest: (0, sw.l)(ww, {
          apiVersion: vw,
          keepCircleShadows: Ww
        }),
        files: Sw
      };
      return {
        kind: "loaded",
        stored: (0, Cw.toStoredShaderPack)(mw, bw, {
          packId: ww.packId,
          sourceHash: ww.sourceHash
        })
      }
    }
  },
  55084: (ww, dw, xw) => {
    xw.d(dw, {
      followListingUpdates: () => Dw
    });
    var sw = xw(149),
      Kw = xw(14),
      ow = xw(2100),
      vw = xw(1481),
      Ow = xw(10986),
      Ww = xw(8742),
      Sw = xw(6407),
      Cw = xw(44380),
      Hw = xw(11021),
      bw = xw(11024);
    const mw = ["apiVersion", "invalid", "errors"];
    async function Dw(ww, dw) {
      const xw = await vw.userContextManager.getCurrentUserContext(),
        Dw = await ow.d.getShaderPackVersions(xw, [dw.packId]),
        Yw = function(ww, dw, xw) {
          var sw;
          if (void 0 === xw || "unlisted" === xw.status) return {
            kind: "none"
          };
          if ("banned" === xw.status) return {
            kind: "remove"
          };
          if (!(0, Ww.l)(xw.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Kw,
            name: ow,
            ownerName: vw,
            description: Ow
          } = xw;
          return Kw !== dw.sourceHash && Kw !== dw.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Kw,
            name: ow,
            ownerName: vw,
            description: Ow
          } : ow !== ww.manifest.name || vw !== ww.manifest.author || (Ow || null) !== (null !== (sw = ww.manifest.description) && void 0 !== sw ? sw : null) ? {
            kind: "rename",
            name: ow,
            ownerName: vw,
            description: Ow
          } : {
            kind: "none"
          }
        }(ww, dw, (0, sw.e)(Dw, dw.packId));
      if ("update" === Yw.kind && "landingPage" !== Kw.c.get("gameState")) return !1;
      const tw = "update" === Yw.kind || "rename" === Yw.kind,
        Mw = tw ? await (0, Ow.loadPageShaderPackCompiler)() : null;
      if (tw && null === Mw) return console.warn(`Didn't follow shader pack ${dw.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const nw = await async function(ww, dw, xw, sw) {
        switch (xw.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...ww, manifest: {
                ...ww.manifest,
                name: xw.name,
                author: xw.ownerName,
                description: xw.description || null
              }
            };
          case "update": {
            if (null === sw) return;
            const {
              sourceHash: Kw,
              name: ow,
              ownerName: vw,
              description: Ow
            } = xw, Ww = await (0, Cw.c)({
              packId: dw.packId,
              sourceHash: Kw,
              name: ow,
              ownerName: vw,
              description: Ow
            }, sw);
            if ("loaded" === Ww.kind && null !== Ww.stored.validation) return Ww.stored;
            const Sw = "failed" === Ww.kind ? Ww.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${dw.packId}: ${Sw}`), "failed" === Ww.kind && mw.includes(Ww.reason) ? {
              ...ww,
              listing: {
                ...dw,
                rejectedSourceHash: Kw
              }
            } : void 0
          }
        }
      }(ww, dw, Yw, Mw);
      return void 0 === nw || (await (0, Hw.replaceShaderPack)(ww, nw, Mw) ? (null !== nw && nw.files === ww.files || (0, Sw.c)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, bw.e)()) === JSON.stringify(ww)))
    }
  },
  11009: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      f: () => mw,
      j: () => Hw
    });
    var sw = xw(6421),
      Kw = xw(11018),
      ow = xw(11021),
      vw = xw(11e3),
      Ow = xw(842);
    const Ww = 100,
      Sw = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.warnings) && void 0 !== dw ? dw : [],
        sw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Sw.some((dw => ww.message.includes(dw))) && xw.some((dw => dw.file === ww.file && dw.line === ww.line))));
      return sw ? {
        forWarnings: sw,
        errors: xw,
        warnings: []
      } : {
        forWarnings: sw,
        errors: ww.errors,
        warnings: xw
      }
    }

    function Hw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ow.t)();
      return bw(ww, ww.mG(dw, (0, vw.shaderPackTextures)()), xw, sw)
    }
    async function bw(ww, dw, xw, Kw) {
      if (dw.errors.length > 0) return Dw(ww, dw.errors, dw);
      const ow = await
      function(ww) {
        return (0, Ow.b)(ww, "validate the shader pack")
      }(Kw);
      if (!ow) return null;
      if (void 0 !== xw && (0, sw.v)(xw)) return Dw(ww, [], dw);
      const vw = await async function(ww) {
        try {
          return await ww.requestDevice()
        } catch (dw) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", dw), null
        }
      }(ow);
      if (!vw) return null;
      let Ww = !1;
      vw.lost.then((() => {
        Ww = !0
      }));
      try {
        const xw = await Promise.all(dw.validationModules.map((dw => async function(ww, dw, xw) {
          dw.pushErrorScope("validation");
          const sw = dw.createShaderModule({
              code: xw.code
            }),
            Kw = dw.popErrorScope(),
            {
              messages: ow
            } = await sw.getCompilationInfo(),
            vw = ow.filter((ww => "error" === ww.type)).map((dw => ww.mapValidationMessage(xw, dw))),
            Ow = await Kw;
          Ow && 0 === vw.length && vw.push({
            file: null,
            line: 0,
            message: Ow.message,
            variants: [xw.key]
          });
          return vw
        }(ww, vw, dw))));
        return Ww ? null : Dw(ww, ww.YG(xw.flat()), dw)
      } catch (Sw) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Sw), null
      } finally {
        vw.destroy()
      }
    }
    async function mw(ww, dw) {
      var xw, sw;
      let Ww = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => dw.mG((0, ow.storedShaderPackFiles)(ww), (0, vw.shaderPackTextures)());
      if (!(0, ow.shaderPackNeedsCheck)(ww, dw) || (0, ow.isOtherApiVersion)(ww) || null !== (xw = ww.validation) && void 0 !== xw && xw.failedInGame) return ww;
      const Sw = await bw(dw, Ww(), (0, Kw.shippedPresetOf)(ww), (0, Ow.t)());
      if (!Sw) return ww;
      const Cw = !1 === (null === (sw = ww.validation) || void 0 === sw ? void 0 : sw.ok) && !ww.validation.fromRecheck,
        Hw = {
          ...ww,
          validation: Cw ? Sw : {
            ...Sw,
            fromRecheck: !0
          }
        };
      return await (0, ow.replaceShaderPack)(ww, Hw, dw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Hw
    }

    function Dw(ww, dw, xw) {
      return {
        headerVersion: (0, ow.pageShaderPackValidationVersion)(ww),
        ok: 0 === dw.length,
        errors: dw.slice(0, Ww),
        moreErrors: Math.max(0, dw.length - Ww),
        offInStrict: xw.offInStrict,
        warnings: xw.warnings
      }
    }
  },
  10936: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => Ow,
      F: () => vw,
      G: () => sw,
      I: () => bw,
      M: () => Cw,
      P: () => Nw,
      T: () => Hw,
      W: () => Sw,
      d: () => Yw,
      e: () => Mw,
      h: () => tw,
      i: () => mw,
      j: () => Iw,
      l: () => Dw,
      o: () => yw,
      s: () => Ww,
      v: () => Kw,
      y: () => Pw,
      z: () => ow
    });
    const sw = ["forest", "desert", "water", "night", "cave"];
    const Kw = {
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
      ow = ["popular", "updated", "newest"],
      vw = 3,
      Ow = 32,
      Ww = 300;

    function Sw(ww, dw) {
      return ww.slice(0, dw).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Cw = 64,
      Hw = 512,
      bw = 18e5;

    function mw(ww) {
      const dw = ww,
        xw = null === dw || void 0 === dw ? void 0 : dw.files;
      return "number" === typeof(null === dw || void 0 === dw ? void 0 : dw.apiVersion) && "string" === typeof dw.name && (null === dw.author || "string" === typeof dw.author) && (void 0 === dw.keepCircleShadows || "boolean" === typeof dw.keepCircleShadows) && "object" === typeof xw && null !== xw && Object.values(xw).every((ww => "string" === typeof ww))
    }

    function Dw(ww, dw) {
      return {
        apiVersion: dw.apiVersion,
        name: ww.name,
        author: ww.ownerName,
        description: ww.description || null,
        keepCircleShadows: !0 === dw.keepCircleShadows
      }
    }
    const Yw = "Bloxdhub",
      tw = "https://bloxdhub.com/shaders";

    function Mw(ww) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
    }
    const nw = "Screenshot generation failed.",
      Vw = "Its screenshots couldn't be generated:";

    function Iw(ww) {
      var dw;
      return ww === nw || null !== (dw = null === ww || void 0 === ww ? void 0 : ww.startsWith(Vw)) && void 0 !== dw && dw
    }

    function Nw(ww, dw) {
      return `shaderPacks/${ww}/${dw}.json`
    }

    function Pw(ww, dw, xw, sw) {
      return null === dw.renderId ? yw(ww, dw.baselineVersion, xw, sw) : `${ww}/${function(ww,dw,xw,sw){return`shaderPacks/${ww}/${dw}/${xw}-${sw}.webp`}(dw.packId,dw.renderId,xw,sw)}`
    }

    function yw(ww, dw, xw, sw) {
      return `${ww}/${function(ww,dw,xw){return`shaderPacks/baseline/${ww}/${dw}-${xw}.webp`}(dw,xw,sw)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);