export const id = 143;
export const ids = [143];
export const modules = {
  43911: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Ut,
      installListedShaderPack: () => nt
    });
    var kt = Bt(8179),
      St = Bt(8334),
      Nt = Bt(1465),
      gt = Bt(10617),
      Lt = Bt(8330),
      Yt = Bt(6014),
      Dt = Bt(6027),
      dt = Bt(10652),
      xt = Bt(10647);
    async function nt(tt) {
      const rt = await (0, gt.loadPageShaderPackCompiler)();
      if (null === rt) return {
        kind: "failed",
        reason: "compiler"
      };
      const Bt = await Ut(tt, rt);
      return "failed" === Bt.kind ? Bt : await (0, dt.saveShaderPack)(Bt.stored, rt) ? ((0, Yt.d)(), (0, Dt.noteShaderPackPresetV2Changed)(), Bt) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function Ut(tt, rt) {
      const Bt = await async function(tt) {
        let {
          packId: rt,
          sourceHash: Bt
        } = tt;
        try {
          const tt = await fetch(`${Nt.clientSideServerUrls.s3Url}/${(0,kt.R)(rt,Bt)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!tt.ok) return console.error(`Failed to download shader pack ${rt} (${tt.status})`), null;
          const St = await tt.json();
          return "object" !== typeof St || null === St ? (console.error(`Shader pack ${rt}'s source isn't an object`), null) : St
        } catch (St) {
          return console.error(`Failed to download shader pack ${rt}`, St), null
        }
      }(tt);
      if (null === Bt) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: gt,
        keepCircleShadows: Yt
      } = Bt;
      if (!(0, Lt.i)(gt)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const Dt = (0, St.o)(Bt.files);
      if ("string" === typeof Dt) return console.error(`A listed shader pack breaks the pack rules: ${Dt}`), {
        kind: "failed",
        reason: "invalid"
      };
      const nt = await (0, xt.i)(rt, Dt);
      if (!1 === (null === nt || void 0 === nt ? void 0 : nt.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const Ut = {
        manifest: (0, kt.l)(tt, {
          apiVersion: gt,
          keepCircleShadows: Yt
        }),
        files: Dt
      };
      return {
        kind: "loaded",
        stored: (0, dt.toStoredShaderPack)(Ut, nt, {
          packId: tt.packId,
          sourceHash: tt.sourceHash
        })
      }
    }
  },
  54544: (tt, rt, Bt) => {
    Bt.d(rt, {
      followListingUpdates: () => Mt
    });
    var kt = Bt(147),
      St = Bt(13),
      Nt = Bt(1960),
      gt = Bt(1375),
      Lt = Bt(10617),
      Yt = Bt(8330),
      Dt = Bt(6014),
      dt = Bt(43911),
      xt = Bt(10652),
      nt = Bt(10657);
    const Ut = ["apiVersion", "invalid", "errors"];
    async function Mt(tt, rt) {
      const Bt = await gt.userContextManager.getCurrentUserContext(),
        Mt = await Nt.e.getShaderPackVersions(Bt, [rt.packId]),
        it = function(tt, rt, Bt) {
          var kt;
          if (void 0 === Bt || "unlisted" === Bt.status) return {
            kind: "none"
          };
          if ("banned" === Bt.status) return {
            kind: "remove"
          };
          if (!(0, Yt.i)(Bt.apiVersion)) return {
            kind: "none"
          };
          const {
            sourceHash: St,
            name: Nt,
            ownerName: gt,
            description: Lt
          } = Bt;
          return St !== rt.sourceHash && St !== rt.rejectedSourceHash ? {
            kind: "update",
            sourceHash: St,
            name: Nt,
            ownerName: gt,
            description: Lt
          } : Nt !== tt.manifest.name || gt !== tt.manifest.author || (Lt || null) !== (null !== (kt = tt.manifest.description) && void 0 !== kt ? kt : null) ? {
            kind: "rename",
            name: Nt,
            ownerName: gt,
            description: Lt
          } : {
            kind: "none"
          }
        }(tt, rt, (0, kt.c)(Mt, rt.packId));
      if ("update" === it.kind && "landingPage" !== St.e.get("gameState")) return !1;
      const Wt = "update" === it.kind || "rename" === it.kind,
        ft = Wt ? await (0, Lt.loadPageShaderPackCompiler)() : null;
      if (Wt && null === ft) return console.warn(`Didn't follow shader pack ${rt.packId}'s listing: the shader pack compiler couldn't load`), !0;
      const Kt = await async function(tt, rt, Bt, kt) {
        switch (Bt.kind) {
          case "none":
            return;
          case "remove":
            return null;
          case "rename":
            return {
              ...tt, manifest: {
                ...tt.manifest,
                name: Bt.name,
                author: Bt.ownerName,
                description: Bt.description || null
              }
            };
          case "update": {
            if (null === kt) return;
            const {
              sourceHash: St,
              name: Nt,
              ownerName: gt,
              description: Lt
            } = Bt, Yt = await (0, dt.d)({
              packId: rt.packId,
              sourceHash: St,
              name: Nt,
              ownerName: gt,
              description: Lt
            }, kt);
            if ("loaded" === Yt.kind && null !== Yt.stored.validation) return Yt.stored;
            const Dt = "failed" === Yt.kind ? Yt.reason : "no WebGPU device could check it";
            return console.warn(`Didn't update shader pack ${rt.packId}: ${Dt}`), "failed" === Yt.kind && Ut.includes(Yt.reason) ? {
              ...tt,
              listing: {
                ...rt,
                rejectedSourceHash: St
              }
            } : void 0
          }
        }
      }(tt, rt, it, ft);
      return void 0 === Kt || (await (0, xt.replaceShaderPack)(tt, Kt, ft) ? (null !== Kt && Kt.files === tt.files || (0, Dt.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, nt.g)()) === JSON.stringify(tt)))
    }
  },
  10647: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      f: () => Ut,
      i: () => xt
    });
    var kt = Bt(6035),
      St = Bt(10649),
      Nt = Bt(10652),
      gt = Bt(10638),
      Lt = Bt(814);
    const Yt = 100,
      Dt = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function dt(tt) {
      var rt;
      const Bt = null !== (rt = tt.warnings) && void 0 !== rt ? rt : [],
        kt = tt.errors.length > 0 && 0 === tt.moreErrors && tt.errors.every((tt => null !== tt.file && Dt.some((rt => tt.message.includes(rt))) && Bt.some((rt => rt.file === tt.file && rt.line === tt.line))));
      return kt ? {
        forWarnings: kt,
        errors: Bt,
        warnings: []
      } : {
        forWarnings: kt,
        errors: tt.errors,
        warnings: Bt
      }
    }

    function xt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Lt.y)();
      return nt(tt, tt.RJ(rt, (0, gt.shaderPackTextures)()), Bt, kt)
    }
    async function nt(tt, rt, Bt, St) {
      if (rt.errors.length > 0) return Mt(tt, rt.errors, rt);
      const Nt = await
      function(tt) {
        return (0, Lt.e)(tt, "validate the shader pack")
      }(St);
      if (!Nt) return null;
      if (void 0 !== Bt && (0, kt.z)(Bt)) return Mt(tt, [], rt);
      const gt = await async function(tt) {
        try {
          return await tt.requestDevice()
        } catch (rt) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", rt), null
        }
      }(Nt);
      if (!gt) return null;
      let Yt = !1;
      gt.lost.then((() => {
        Yt = !0
      }));
      try {
        const Bt = await Promise.all(rt.validationModules.map((rt => async function(tt, rt, Bt) {
          rt.pushErrorScope("validation");
          const kt = rt.createShaderModule({
              code: Bt.code
            }),
            St = rt.popErrorScope(),
            {
              messages: Nt
            } = await kt.getCompilationInfo(),
            gt = Nt.filter((tt => "error" === tt.type)).map((rt => tt.mapValidationMessage(Bt, rt))),
            Lt = await St;
          Lt && 0 === gt.length && gt.push({
            file: null,
            line: 0,
            message: Lt.message,
            variants: [Bt.key]
          });
          return gt
        }(tt, gt, rt))));
        return Yt ? null : Mt(tt, tt.Yq(Bt.flat()), rt)
      } catch (Dt) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Dt), null
      } finally {
        gt.destroy()
      }
    }
    async function Ut(tt, rt) {
      var Bt, kt;
      let Yt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => rt.RJ((0, Nt.storedShaderPackFiles)(tt), (0, gt.shaderPackTextures)());
      if (!(0, Nt.shaderPackNeedsCheck)(tt, rt) || (0, Nt.isOtherApiVersion)(tt) || null !== (Bt = tt.validation) && void 0 !== Bt && Bt.failedInGame) return tt;
      const Dt = await nt(rt, Yt(), (0, St.shippedPresetOf)(tt), (0, Lt.y)());
      if (!Dt) return tt;
      const dt = !1 === (null === (kt = tt.validation) || void 0 === kt ? void 0 : kt.ok) && !tt.validation.fromRecheck,
        xt = {
          ...tt,
          validation: dt ? Dt : {
            ...Dt,
            fromRecheck: !0
          }
        };
      return await (0, Nt.replaceShaderPack)(tt, xt, rt) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xt
    }

    function Mt(tt, rt, Bt) {
      return {
        headerVersion: (0, Nt.pageShaderPackValidationVersion)(tt),
        ok: 0 === rt.length,
        errors: rt.slice(0, Yt),
        moreErrors: Math.max(0, rt.length - Yt),
        offInStrict: Bt.offInStrict,
        warnings: Bt.warnings
      }
    }
  },
  8179: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Nt,
      F: () => Lt,
      J: () => gt,
      M: () => kt,
      P: () => nt,
      Q: () => dt,
      R: () => Qt,
      T: () => xt,
      V: () => Dt,
      b: () => it,
      e: () => ft,
      h: () => Wt,
      i: () => Ut,
      k: () => Xt,
      l: () => Mt,
      p: () => ht,
      s: () => Yt,
      w: () => St,
      z: () => wt
    });
    const kt = ["forest", "desert", "water", "night", "cave"];
    const St = {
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
      Nt = ["popular", "updated", "newest"],
      gt = 3,
      Lt = 32,
      Yt = 300;

    function Dt(tt, rt) {
      return tt.slice(0, rt).replace(/[\uD800-\uDBFF]$/, "")
    }
    const dt = 64,
      xt = 512,
      nt = 18e5;

    function Ut(tt) {
      const rt = tt,
        Bt = null === rt || void 0 === rt ? void 0 : rt.files;
      return "number" === typeof(null === rt || void 0 === rt ? void 0 : rt.apiVersion) && "string" === typeof rt.name && (null === rt.author || "string" === typeof rt.author) && (void 0 === rt.keepCircleShadows || "boolean" === typeof rt.keepCircleShadows) && "object" === typeof Bt && null !== Bt && Object.values(Bt).every((tt => "string" === typeof tt))
    }

    function Mt(tt, rt) {
      return {
        apiVersion: rt.apiVersion,
        name: tt.name,
        author: tt.ownerName,
        description: tt.description || null,
        keepCircleShadows: !0 === rt.keepCircleShadows
      }
    }
    const it = "Bloxdhub",
      Wt = "https://bloxdhub.com/shaders";

    function ft(tt) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
    }
    const Kt = "Screenshot generation failed.",
      Zt = "Its screenshots couldn't be generated:";

    function Xt(tt) {
      var rt;
      return tt === Kt || null !== (rt = null === tt || void 0 === tt ? void 0 : tt.startsWith(Zt)) && void 0 !== rt && rt
    }

    function Qt(tt, rt) {
      return `shaderPacks/${tt}/${rt}.json`
    }

    function wt(tt, rt, Bt, kt) {
      return null === rt.renderId ? ht(tt, rt.baselineVersion, Bt, kt) : `${tt}/${function(tt,rt,Bt,kt){return`shaderPacks/${tt}/${rt}/${Bt}-${kt}.webp`}(rt.packId,rt.renderId,Bt,kt)}`
    }

    function ht(tt, rt, Bt, kt) {
      return `${tt}/${function(tt,rt,Bt){return`shaderPacks/baseline/${tt}/${rt}-${Bt}.webp`}(rt,Bt,kt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);