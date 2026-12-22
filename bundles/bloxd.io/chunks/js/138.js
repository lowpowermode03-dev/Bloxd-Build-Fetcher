export const id = 138;
export const ids = [138];
export const modules = {
  43920: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => nk,
      installListedShaderPack: () => Mk
    });
    var Qk = Gk(7872),
      hk = Gk(8058),
      ck = Gk(1439),
      xk = Gk(10349),
      Hk = Gk(8050),
      Jk = Gk(5865),
      dk = Gk(5869),
      Zk = Gk(10383),
      jk = Gk(10378);
    async function Mk(kk) {
      const mk = await (0, xk.loadPageShaderPackCompiler)();
      if (null === mk) return {
        kind: "failed",
        reason: "compiler"
      };
      const Gk = await nk(kk, mk);
      return "failed" === Gk.kind ? Gk : await (0, Zk.saveShaderPack)(Gk.stored, mk) ? ((0, Jk.d)(), (0, dk.noteShaderPackPresetV2Changed)(), Gk) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function nk(kk, mk) {
      const Gk = await async function(kk) {
        let {
          packId: mk,
          sourceHash: Gk
        } = kk;
        try {
          const kk = await fetch(`${ck.clientSideServerUrls.s3Url}/${(0,Qk.X)(mk,Gk)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!kk.ok) return console.error(`Failed to download shader pack ${mk} (${kk.status})`), null;
          const hk = await kk.json();
          return "object" !== typeof hk || null === hk ? (console.error(`Shader pack ${mk}'s source isn't an object`), null) : hk
        } catch (hk) {
          return console.error(`Failed to download shader pack ${mk}`, hk), null
        }
      }(kk);
      if (null === Gk) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: xk,
        keepCircleShadows: Jk
      } = Gk;
      if (!(0, Hk.i)(xk)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const dk = (0, hk.v)(Gk.files);
      if ("string" === typeof dk) return console.error(`A listed shader pack breaks the pack rules: ${dk}`), {
        kind: "failed",
        reason: "invalid"
      };
      const Mk = await (0, jk.i)(mk, dk);
      if (!1 === (null === Mk || void 0 === Mk ? void 0 : Mk.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const nk = {
        manifest: (0, Qk.r)(kk, {
          apiVersion: xk,
          keepCircleShadows: Jk
        }),
        files: dk
      };
      return {
        kind: "loaded",
        stored: (0, Zk.toStoredShaderPack)(nk, Mk, {
          packId: kk.packId,
          sourceHash: kk.sourceHash
        })
      }
    }
  },
  54542: (kk, mk, Gk) => {
    Gk.d(mk, {
      followListingUpdates: () => ek
    });
    var Qk = Gk(151),
      hk = Gk(19),
      ck = Gk(1958),
      xk = Gk(1362),
      Hk = Gk(10349),
      Jk = Gk(8050),
      dk = Gk(5865),
      Zk = Gk(43920),
      jk = Gk(10383),
      Mk = Gk(10389);
    const nk = ["apiVersion", "invalid", "errors"];
    async function ek(kk, mk) {
      const Gk = await xk.userContextManager.getCurrentUserContext(),
        ek = await ck.b.getShaderPackVersions(Gk, [mk.packId]),
        Xk = function(kk, mk, Gk) {
          var Qk;
          if (void 0 === Gk || "unlisted" === Gk.status) return {
            kind: "none"
          };
          if ("banned" === Gk.status) return {
            kind: "remove"
          };
          if (!(0, Jk.i)(Gk.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: hk,
            name: ck,
            ownerName: xk,
            description: Hk
          } = Gk;
          return hk !== mk.sourceHash && hk !== mk.rejectedSourceHash ? {
            kind: "update",
            sourceHash: hk,
            name: ck,
            ownerName: xk,
            description: Hk
          } : ck !== kk.manifest.name || xk !== kk.manifest.author || (Hk || null) !== (null !== (Qk = kk.manifest.description) && void 0 !== Qk ? Qk : null) ? {
            kind: "rename",
            name: ck,
            ownerName: xk,
            description: Hk
          } : {
            kind: "none"
          }
        }(kk, mk, (0, Qk.e)(ek, mk.packId));
      if ("update" === Xk.kind && "landingPage" !== hk.b.get("gameState")) return !1;
      const Uk = "update" === Xk.kind || "rename" === Xk.kind,
        gk = Uk ? await (0, Hk.loadPageShaderPackCompiler)() : null;
      if (Uk && null === gk) return console.warn(`Didn't follow shader pack ${mk.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const lk = await async function(kk, mk, Gk, Qk) {
        switch (Gk.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...kk, manifest: {
                ...kk.manifest,
                name: Gk.name,
                author: Gk.ownerName,
                description: Gk.description || null
              }
            };
          case "update": {
            if (null === Qk) return;
            const {
              sourceHash: hk,
              name: ck,
              ownerName: xk,
              description: Hk
            } = Gk, Jk = await (0, Zk.e)({
              packId: mk.packId,
              sourceHash: hk,
              name: ck,
              ownerName: xk,
              description: Hk
            }, Qk);
            if ("loaded" === Jk.kind && null !== Jk.stored.validation) return Jk.stored;
            const dk = "failed" === Jk.kind ? Jk.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${mk.packId}: ${dk}`), "failed" === Jk.kind && nk.includes(Jk.reason) ? {
              ...kk,
              listing: {
                ...mk,
                rejectedSourceHash: hk
              }
            } : void 0
          }
        }
      }(kk, mk, Xk, gk);
      return void 0 === lk || (await (0, jk.replaceShaderPack)(kk, lk, gk) ? (null !== lk && lk.files === kk.files || (0, dk.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, Mk.g)()) === JSON.stringify(kk)))
    }
  },
  10378: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => nk,
      i: () => jk
    });
    var Qk = Gk(5878),
      hk = Gk(10381),
      ck = Gk(10383),
      xk = Gk(10371),
      Hk = Gk(787);
    const Jk = 100,
      dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
        Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
      return Qk ? {
        forWarnings: Qk,
        errors: Gk,
        warnings: []
      } : {
        forWarnings: Qk,
        errors: kk.errors,
        warnings: Gk
      }
    }

    function jk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
      return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
    }
    async function Mk(kk, mk, Gk, hk) {
      if (mk.errors.length > 0) return ek(kk, mk.errors, mk);
      const ck = await
      function(kk) {
        return (0, Hk.c)(kk, "validate the shader pack")
      }(hk);
      if (!ck) return null;
      if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
      const xk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (mk) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mk), null
        }
      }(ck);
      if (!xk) return null;
      let Jk = !1;
      xk.lost.then((() => {
        Jk = !0
      }));
      try {
        const Gk = await Promise.all(mk.validationModules.map((mk => async function(kk, mk, Gk) {
          mk.pushErrorScope("validation");
          const Qk = mk.createShaderModule({
              code: Gk.code
            }),
            hk = mk.popErrorScope(),
            {
              messages: ck
            } = await Qk.getCompilationInfo(),
            xk = ck.filter((kk => "error" === kk.type)).map((mk => kk.mapValidationMessage(Gk, mk))),
            Hk = await hk;
          Hk && 0 === xk.length && xk.push({
            file: null,
            line: 0,
            message: Hk.message,
            variants: [Gk.key]
          });
          return xk
        }(kk, xk, mk))));
        return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
      } catch (dk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", dk), null
      } finally {
        xk.destroy()
      }
    }
    async function nk(kk, mk) {
      var Gk, Qk;
      let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
      if (!(0, ck.shaderPackNeedsCheck)(kk, mk) || (0, ck.isOtherApiVersion)(kk) || null !== (Gk = kk.validation) && void 0 !== Gk && Gk.failedInGame) return kk;
      const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
      if (!dk) return kk;
      const Zk = !1 === (null === (Qk = kk.validation) || void 0 === Qk ? void 0 : Qk.ok) && !kk.validation.fromRecheck,
        jk = {
          ...kk,
          validation: Zk ? dk : {
            ...dk,
            fromRecheck: !0
          }
        };
      return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
    }

    function ek(kk, mk, Gk) {
      return {
        headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
        ok: 0 === mk.length,
        errors: mk.slice(0, Jk),
        moreErrors: Math.max(0, mk.length - Jk),
        offInStrict: Gk.offInStrict,
        warnings: Gk.warnings
      }
    }
  },
  7872: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => hk,
      E: () => Rk,
      H: () => ck,
      K: () => Hk,
      O: () => xk,
      Q: () => Qk,
      S: () => Mk,
      T: () => Zk,
      X: () => Ck,
      Y: () => jk,
      _: () => dk,
      e: () => Xk,
      f: () => gk,
      h: () => Uk,
      l: () => nk,
      o: () => qk,
      r: () => ek,
      s: () => Pk,
      w: () => Jk
    });
    const Qk = ["forest", "desert", "water", "night", "cave"];
    const hk = {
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
      ck = ["popular", "updated", "newest"],
      xk = 3,
      Hk = 32,
      Jk = 300;

    function dk(kk, mk) {
      return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Zk = 64,
      jk = 512,
      Mk = 18e5;

    function nk(kk) {
      const mk = kk,
        Gk = null === mk || void 0 === mk ? void 0 : mk.files;
      return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof Gk && null !== Gk && Object.values(Gk).every((kk => "string" === typeof kk))
    }

    function ek(kk, mk) {
      return {
        apiVersion: mk.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === mk.keepCircleShadows
      }
    }
    const Xk = "Bloxdhub",
      Uk = "https://bloxdhub.com/shaders";

    function gk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const lk = "Screenshot generation failed.",
      pk = "Its screenshots couldn't be generated:";

    function qk(kk) {
      var mk;
      return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
    }

    function Ck(kk, mk) {
      return `shaderPacks/${kk}/${mk}.json`
    }

    function Rk(kk, mk, Gk, Qk) {
      return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
    }

    function Pk(kk, mk, Gk, Qk) {
      return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);