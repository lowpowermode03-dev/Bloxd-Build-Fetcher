export const id = 200;
export const ids = [200];
export const modules = {
  44330: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Th,
      installListedShaderPack: () => Wh
    });
    var xh = Bh(10820),
      Vh = Bh(8616),
      kh = Bh(1473),
      Oh = Bh(10883),
      vh = Bh(8612),
      Zh = Bh(6292),
      Rh = Bh(6304),
      nh = Bh(10913),
      oh = Bh(10905);
    async function Wh(hh) {
      const bh = await (0, Oh.loadPageShaderPackCompiler)();
      if (null === bh) return {
        kind: "failed",
        reason: "compiler"
      };
      const Bh = await Th(hh, bh);
      return "failed" === Bh.kind ? Bh : await (0, nh.saveShaderPack)(Bh.stored, bh) ? ((0, Zh.g)(), (0, Rh.noteShaderPackPresetV2Changed)(), Bh) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Th(hh, bh) {
      const Bh = await async function(hh) {
        let {
          packId: bh,
          sourceHash: Bh
        } = hh;
        try {
          const hh = await fetch(`${kh.clientSideServerUrls.s3Url}/${(0,xh.G)(bh,Bh)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!hh.ok) return console.error(`Failed to download shader pack ${bh} (${hh.status})`), null;
          const Vh = await hh.json();
          return "object" !== typeof Vh || null === Vh ? (console.error(`Shader pack ${bh}'s source isn't an object`), null) : Vh
        } catch (Vh) {
          return console.error(`Failed to download shader pack ${bh}`, Vh), null
        }
      }(hh);
      if (null === Bh) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Oh,
        keepCircleShadows: Zh
      } = Bh;
      if (!(0, vh.k)(Oh)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Rh = (0, Vh.s)(Bh.files);
      if ("string" === typeof Rh) return console.error(`A listed shader pack breaks the pack rules: ${Rh}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Wh = await (0, oh.i)(bh, Rh);
      if (!1 === (null === Wh || void 0 === Wh ? void 0 : Wh.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Th = {
        manifest: (0, xh.l)(hh, {
          apiVersion: Oh,
          keepCircleShadows: Zh
        }),
        files: Rh
      };
      return {
        kind: "loaded",
        stored: (0, nh.toStoredShaderPack)(Th, Wh, {
          packId: hh.packId,
          sourceHash: hh.sourceHash
        })
      }
    }
  },
  55191: (hh, bh, Bh) => {
    Bh.d(bh, {
      followListingUpdates: () => Hh
    });
    var xh = Bh(119),
      Vh = Bh(19),
      kh = Bh(1965),
      Oh = Bh(1391),
      vh = Bh(10883),
      Zh = Bh(8612),
      Rh = Bh(6292),
      nh = Bh(44330),
      oh = Bh(10913),
      Wh = Bh(10922);
    const Th = ["apiVersion", "invalid", "errors"];
    async function Hh(hh, bh) {
      const Bh = await Oh.userContextManager.getCurrentUserContext(),
        Hh = await kh.c.getShaderPackVersions(Bh, [bh.packId]),
        th = function(hh, bh, Bh) {
          var xh;
          if (void 0 === Bh || "unlisted" === Bh.status) return {
            kind: "none"
          };
          if ("banned" === Bh.status) return {
            kind: "remove"
          };
          if (!(0, Zh.k)(Bh.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: Vh,
            name: kh,
            ownerName: Oh,
            description: vh
          } = Bh;
          return Vh !== bh.sourceHash && Vh !== bh.rejectedSourceHash ? {
            kind: "update",
            sourceHash: Vh,
            name: kh,
            ownerName: Oh,
            description: vh
          } : kh !== hh.manifest.name || Oh !== hh.manifest.author || (vh || null) !== (null !== (xh = hh.manifest.description) && void 0 !== xh ? xh : null) ? {
            kind: "rename",
            name: kh,
            ownerName: Oh,
            description: vh
          } : {
            kind: "none"
          }
        }(hh, bh, (0, xh.c)(Hh, bh.packId));
      if ("update" === th.kind && "landingPage" !== Vh.d.get("gameState")) return !1;
      const fh = "update" === th.kind || "rename" === th.kind,
        Xh = fh ? await (0, vh.loadPageShaderPackCompiler)() : null;
      if (fh && null === Xh) return console.warn(`Didn't follow shader pack ${bh.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Kh = await async function(hh, bh, Bh, xh) {
        switch (Bh.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...hh, manifest: {
                ...hh.manifest,
                name: Bh.name,
                author: Bh.ownerName,
                description: Bh.description || null
              }
            };
          case "update": {
            if (null === xh) return;
            const {
              sourceHash: Vh,
              name: kh,
              ownerName: Oh,
              description: vh
            } = Bh, Zh = await (0, nh.b)({
              packId: bh.packId,
              sourceHash: Vh,
              name: kh,
              ownerName: Oh,
              description: vh
            }, xh);
            if ("loaded" === Zh.kind && null !== Zh.stored.validation) return Zh.stored;
            const Rh = "failed" === Zh.kind ? Zh.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${bh.packId}: ${Rh}`), "failed" === Zh.kind && Th.includes(Zh.reason) ? {
              ...hh,
              listing: {
                ...bh,
                rejectedSourceHash: Vh
              }
            } : void 0
          }
        }
      }(hh, bh, th, Xh);
      return void 0 === Kh || (await (0, oh.replaceShaderPack)(hh, Kh, Xh) ? (null !== Kh && Kh.files === hh.files || (0, Rh.g)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Wh.e)()) === JSON.stringify(hh)))
    }
  },
  10905: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      h: () => Th,
      i: () => oh
    });
    var xh = Bh(6306),
      Vh = Bh(10911),
      kh = Bh(10913),
      Oh = Bh(10894),
      vh = Bh(765);
    const Zh = 100,
      Rh = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
        xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
      return xh ? {
        forWarnings: xh,
        errors: Bh,
        warnings: []
      } : {
        forWarnings: xh,
        errors: hh.errors,
        warnings: Bh
      }
    }

    function oh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
      return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
    }
    async function Wh(hh, bh, Bh, Vh) {
      if (bh.errors.length > 0) return Hh(hh, bh.errors, bh);
      const kh = await
      function(hh) {
        return (0, vh.e)(hh, "validate the shader pack")
      }(Vh);
      if (!kh) return null;
      if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
      const Oh = await async function(hh) {
        try {
          return await hh.requestDevice()
        } catch (bh) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", bh), null
        }
      }(kh);
      if (!Oh) return null;
      let Zh = !1;
      Oh.lost.then((() => {
        Zh = !0
      }));
      try {
        const Bh = await Promise.all(bh.validationModules.map((bh => async function(hh, bh, Bh) {
          bh.pushErrorScope("validation");
          const xh = bh.createShaderModule({
              code: Bh.code
            }),
            Vh = bh.popErrorScope(),
            {
              messages: kh
            } = await xh.getCompilationInfo(),
            Oh = kh.filter((hh => "error" === hh.type)).map((bh => hh.mapValidationMessage(Bh, bh))),
            vh = await Vh;
          vh && 0 === Oh.length && Oh.push({
            file: null,
            line: 0,
            message: vh.message,
            variants: [Bh.key]
          });
          return Oh
        }(hh, Oh, bh))));
        return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
      } catch (Rh) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Rh), null
      } finally {
        Oh.destroy()
      }
    }
    async function Th(hh, bh) {
      var Bh, xh;
      let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
      if (!(0, kh.shaderPackNeedsCheck)(hh, bh) || (0, kh.isOtherApiVersion)(hh) || null !== (Bh = hh.validation) && void 0 !== Bh && Bh.failedInGame) return hh;
      const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
      if (!Rh) return hh;
      const nh = !1 === (null === (xh = hh.validation) || void 0 === xh ? void 0 : xh.ok) && !hh.validation.fromRecheck,
        oh = {
          ...hh,
          validation: nh ? Rh : {
            ...Rh,
            fromRecheck: !0
          }
        };
      return await (0, kh.replaceShaderPack)(hh, oh, bh) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), oh
    }

    function Hh(hh, bh, Bh) {
      return {
        headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
        ok: 0 === bh.length,
        errors: bh.slice(0, Zh),
        moreErrors: Math.max(0, bh.length - Zh),
        offInStrict: Bh.offInStrict,
        warnings: Bh.warnings
      }
    }
  },
  10820: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => Wh,
      F: () => nh,
      G: () => lh,
      I: () => oh,
      L: () => Rh,
      d: () => th,
      e: () => Xh,
      f: () => fh,
      g: () => Th,
      j: () => wh,
      l: () => Hh,
      m: () => ih,
      n: () => Zh,
      o: () => Vh,
      r: () => Ch,
      t: () => kh,
      v: () => vh,
      x: () => Oh,
      z: () => xh
    });
    const xh = ["forest", "desert", "water", "night", "cave"];
    const Vh = {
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
      kh = ["popular", "updated", "newest"],
      Oh = 3,
      vh = 32,
      Zh = 300;

    function Rh(hh, bh) {
      return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
    }
    const nh = 64,
      oh = 512,
      Wh = 18e5;

    function Th(hh) {
      const bh = hh,
        Bh = null === bh || void 0 === bh ? void 0 : bh.files;
      return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof Bh && null !== Bh && Object.values(Bh).every((hh => "string" === typeof hh))
    }

    function Hh(hh, bh) {
      return {
        apiVersion: bh.apiVersion,
        name: hh.name,
        author: hh.ownerName,
        description: hh.description || null,
        keepCircleShadows: !0 === bh.keepCircleShadows
      }
    }
    const th = "Bloxdhub",
      fh = "https://bloxdhub.com/shaders";

    function Xh(hh) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
    }
    const Kh = "Screenshot generation failed.",
      mh = "Its screenshots couldn't be generated:";

    function wh(hh) {
      var bh;
      return hh === Kh || null !== (bh = null === hh || void 0 === hh ? void 0 : hh.startsWith(mh)) && void 0 !== bh && bh
    }

    function lh(hh, bh) {
      return `shaderPacks/${hh}/${bh}.json`
    }

    function Ch(hh, bh, Bh, xh) {
      return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
    }

    function ih(hh, bh, Bh, xh) {
      return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);