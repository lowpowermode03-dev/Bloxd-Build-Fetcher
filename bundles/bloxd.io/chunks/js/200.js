export const id = 200;
export const ids = [200, 209];
export const modules = {
  10649: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      SHADER_PACK_PRESETS: () => Yt,
      isShaderPackPreset: () => Dt,
      loadShaderPackPreset: () => xt,
      shippedPresetOf: () => dt,
      toStoredPreset: () => nt,
      turnOffFailedPreset: () => Mt,
      withCurrentPreset: () => Ut
    });
    var kt = Bt(10610),
      St = Bt(10652),
      Nt = Bt(10657),
      gt = Bt(1203),
      Lt = Bt(6035);
    const Yt = ["low", "high", "ultra"];

    function Dt(tt) {
      return Yt.includes(tt)
    }

    function dt(tt) {
      return Dt(tt.preset) ? tt.preset : void 0
    }
    async function xt(tt) {
      const {
        PRESET_SOURCES: rt
      } = await Bt.e(338).then((() => Bt(43902)));
      return (0, kt.h)(rt[tt])
    }

    function nt(tt, rt, Bt) {
      return {
        ...(0, St.toStoredShaderPack)(tt, rt),
        preset: Bt
      }
    }
    async function Ut(tt, rt) {
      if (!Dt(tt.preset)) return tt;
      const Bt = await it(tt.preset);
      return null === Bt || Wt(tt, Bt) && !(0, Lt.w)(tt.validation) ? tt : await (0, St.replaceShaderPack)(tt, Bt, rt) ? Bt : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), tt)
    }
    async function Mt(tt) {
      var rt, Bt;
      if (!Dt(tt.preset)) return;
      const kt = null !== (0, Lt.q)(tt),
        Yt = kt ? await it(tt.preset) : null,
        dt = await (0, Nt.g)(!0);
      if ((null === dt || void 0 === dt ? void 0 : dt.preset) !== tt.preset) return;
      if (!kt && (!0 !== (null === (rt = dt.validation) || void 0 === rt ? void 0 : rt.ok) || !Wt(dt, tt))) return;
      const xt = null !== Yt && void 0 !== Yt ? Yt : dt,
        nt = {
          clientBuild: (0, gt.f)()
        };
      await (0, St.replaceShaderPack)(dt, {
        ...xt,
        validation: {
          ...null !== (Bt = dt.validation) && void 0 !== Bt ? Bt : Lt.d,
          ok: !1,
          failedInGame: nt
        }
      }, null)
    }
    async function it(tt) {
      try {
        return nt(await xt(tt), null, tt)
      } catch (rt) {
        return console.error(`Failed to load shader pack preset ${tt}`, rt), null
      }
    }

    function Wt(tt, rt) {
      const Bt = Object.keys(tt.files);
      return JSON.stringify(tt.manifest) === JSON.stringify(rt.manifest) && Bt.length === Object.keys(rt.files).length && Bt.every((Bt => Object.hasOwn(rt.files, Bt) && tt.files[Bt] === rt.files[Bt]))
    }
  },
  10610: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      h: () => dt
    });
    var kt = Bt(8334),
      St = Bt(8330),
      Nt = Bt(6309);
    const gt = 33554432,
      Lt = 1024,
      Yt = 65536;
    async function Dt(tt) {
      const rt = (0, Nt.q)(tt);
      if (rt) {
        if (rt.size > gt) throw new Nt.e("shaderPack:loadZipTooBig", {
          megabytes: String(gt / 1048576)
        });
        return async function(tt) {
          return xt((0, Nt.h)(tt, Lt).map((rt => ({
            path: rt.path,
            read: Bt => (0, Nt.n)(tt, rt, Bt)
          }))))
        }(new Uint8Array(await rt.arrayBuffer()))
      }
      return xt(tt.map((tt => ({
        path: (0, Nt.k)(tt),
        read: rt => async function(tt, rt) {
          return tt.size > rt ? null : new Uint8Array(await tt.arrayBuffer())
        }(tt, rt)
      }))))
    }
    async function dt(tt) {
      return xt(Object.keys(tt).map((rt => {
        const Bt = (new TextEncoder).encode(tt[rt]);
        return {
          path: rt,
          read: async tt => Bt.byteLength > tt ? null : Bt
        }
      })))
    }
    async function xt(tt) {
      const rt = function(tt) {
          const rt = tt.length > 0 ? tt[0].path.indexOf("/") : -1;
          if (-1 === rt) return tt;
          const Bt = tt[0].path.slice(0, rt + 1);
          if (!tt.every((tt => tt.path.startsWith(Bt)))) return tt;
          return tt.map((tt => ({
            ...tt,
            path: tt.path.slice(Bt.length)
          })))
        }(tt.filter((tt => !(0, Nt.g)(tt.path)))),
        Bt = rt.filter((tt => "pack.json" === tt.path.toLowerCase()));
      if (0 === Bt.length) throw new Nt.e("shaderPack:loadNoManifest");
      if (Bt.length > 1) throw new Nt.e("shaderPack:loadDuplicateManifest");
      const gt = Bt[0],
        Lt = await gt.read(Yt);
      if (null === Lt) throw new Nt.e("shaderPack:loadManifestTooBig", {
        kilobytes: String(Yt / 1024)
      });
      const Dt = function(tt) {
          let rt;
          try {
            rt = JSON.parse(tt)
          } catch (Dt) {
            throw new Nt.e("shaderPack:loadManifestNotJson", {
              error: Dt.message
            }, {
              cause: Dt
            })
          }
          if ("object" !== typeof rt || null === rt || Array.isArray(rt)) throw new Nt.e("shaderPack:loadManifestNotObject");
          const {
            apiVersion: Bt,
            name: kt,
            author: gt,
            description: Lt,
            keepCircleShadows: Yt
          } = rt;
          if (void 0 === Bt) throw new Nt.e("shaderPack:loadNoApiVersion", {
            version: String(St.b)
          });
          if (!(0, St.i)(Bt)) throw new Nt.e("shaderPack:loadWrongApiVersion", {
            packVersion: JSON.stringify(Bt),
            version: String(St.b)
          });
          if ("string" !== typeof kt || "" === kt.trim()) throw new Nt.e("shaderPack:loadNoName");
          if (void 0 !== gt && null !== gt && "string" !== typeof gt) throw new Nt.e("shaderPack:loadAuthorNotString");
          if (void 0 !== Lt && null !== Lt && "string" !== typeof Lt) throw new Nt.e("shaderPack:loadDescriptionNotString");
          if (void 0 !== Yt && "boolean" !== typeof Yt) throw new Nt.e("shaderPack:loadKeepCircleShadowsNotBoolean");
          return {
            apiVersion: Bt,
            name: kt,
            author: "string" === typeof gt ? gt : null,
            description: "string" === typeof Lt && "" !== Lt.trim() ? Lt : null,
            keepCircleShadows: !0 === Yt
          }
        }(nt(Lt, gt.path)),
        dt = rt.filter((tt => tt.path.toLowerCase().endsWith(".wgsl"))).sort(((tt, rt) => (0, kt.k)(tt.path, rt.path)));
      if (0 === dt.length) throw new Nt.e("shaderPack:loadNoWgsl");
      if (dt.length > kt.c) throw new Nt.e("shaderPack:loadTooManyWgsl", {
        count: String(kt.c)
      });
      const xt = dt.find(((tt, rt) => rt > 0 && tt.path === dt[rt - 1].path));
      if (xt) throw new Nt.e("shaderPack:loadDuplicatePath", {
        path: xt.path
      });
      const Ut = [];
      let Mt = kt.e;
      for (const St of dt) {
        const tt = await St.read(Mt);
        if (null === tt) throw new Nt.e("shaderPack:loadSourceTooBig", {
          kilobytes: String(kt.e / 1024)
        });
        Mt -= tt.byteLength, Ut.push({
          path: St.path,
          source: nt(tt, St.path)
        })
      }
      return {
        manifest: Dt,
        files: Ut
      }
    }

    function nt(tt, rt) {
      try {
        return new TextDecoder("utf-8", {
          fatal: !0
        }).decode(tt)
      } catch (Bt) {
        throw new Nt.e("shaderPack:loadNotUtf8", {
          path: rt
        }, {
          cause: Bt
        })
      }
    }
  },
  10652: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      forgetOwnShaderPack: () => Qt,
      forgetShaderPackActiveHint: () => st,
      isOtherApiVersion: () => mt,
      isShaderPackActive: () => ct,
      loadOwnShaderPack: () => Xt,
      pageShaderPackValidationVersion: () => yt,
      reconcileStoredShaderPackHint: () => pt,
      removeShaderPack: () => jt,
      removeShaderPackIf: () => Pt,
      replaceShaderPack: () => wt,
      restoreOwnShaderPack: () => Zt,
      saveShaderPack: () => ft,
      shaderPackNeedsCheck: () => Ft,
      storedPackOutcome: () => bt,
      storedShaderPackFiles: () => Mt,
      switchShaderPack: () => Kt,
      toStoredShaderPack: () => Ut
    });
    var kt = Bt(8334),
      St = Bt(8330),
      Nt = Bt(31),
      gt = Bt(6035),
      Lt = Bt(1073),
      Yt = Bt(5990),
      Dt = Bt(10657),
      dt = Bt(10638);
    const xt = "shaderPackOwn";
    let nt = null;

    function Ut(tt, rt, Bt) {
      return {
        manifest: tt.manifest,
        files: (0, kt.p)(tt.files),
        validation: rt,
        ...Bt && {
          listing: Bt
        }
      }
    }

    function Mt(tt) {
      return Object.keys(tt.files).map((rt => ({
        path: rt,
        source: tt.files[rt]
      })))
    }
    let it = Promise.resolve();

    function Wt(tt) {
      const rt = it.then(tt);
      return it = rt.catch((() => {})), rt
    }

    function ft(tt, rt) {
      return Wt((async () => {
        const Bt = await ht(tt, rt);
        return Bt && void 0 === tt.preset && await Nt.e.removeItem(xt), Bt
      }))
    }

    function Kt(tt, rt) {
      return Wt((async () => {
        const Bt = await (0, Dt.g)(!0);
        return !(null !== Bt && void 0 === Bt.preset && !await Nt.e.setItem(xt, Bt)) && (null === tt ? (await Ot(), !0) : ht(tt, rt))
      }))
    }

    function Zt(tt) {
      return Wt((async () => {
        var rt;
        const Bt = null !== (rt = await Nt.e.getItem(xt)) && void 0 !== rt ? rt : null;
        return null !== Bt && await ht(Bt, tt) ? (await Nt.e.removeItem(xt), Bt) : null
      }))
    }
    async function Xt() {
      var tt;
      return null !== (tt = await Nt.e.getItem(xt)) && void 0 !== tt ? tt : null
    }

    function Qt() {
      return Wt((async () => {
        await Nt.e.removeItem(xt)
      }))
    }

    function wt(tt, rt, Bt) {
      return Wt((async () => JSON.stringify(await (0, Dt.g)()) === JSON.stringify(tt) && (null === rt ? (await Ot(), !0) : ht(rt, Bt))))
    }
    async function ht(tt, rt) {
      const Bt = await Nt.e.setItem(Dt.c, tt);
      return Bt && Ct(tt, rt), Bt
    }
    async function Ot() {
      await Nt.e.removeItem(Dt.c), (0, Lt.f)(null)
    }

    function jt() {
      return Wt(Ot)
    }

    function Pt(tt) {
      return Wt((async () => {
        const rt = await (0, Dt.g)(!0);
        return !(null === rt || !tt(rt)) && (await Ot(), !0)
      }))
    }

    function ct(tt, rt) {
      return "active" === bt(tt, rt).kind
    }

    function bt(tt, rt) {
      var Bt;
      if (null === tt) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, gt.m)(tt)) return {
        kind: "active"
      };
      if (mt(tt)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (Bt = tt.validation) || void 0 === Bt ? void 0 : Bt.ok) && (tt.validation.failedInGame || !tt.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === rt) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kt = Ft(tt, rt);
      return !kt && tt.validation.ok ? {
        kind: "active"
      } : void 0 !== tt.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kt ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function mt(tt) {
      return !(0, St.i)(tt.manifest.apiVersion)
    }

    function yt(tt) {
      return nt ??= tt.YV((0, dt.shaderPackTextures)()), nt
    }

    function Ft(tt, rt) {
      var Bt;
      return (null === (Bt = tt.validation) || void 0 === Bt ? void 0 : Bt.headerVersion) !== yt(rt)
    }

    function pt(tt) {
      return Wt((async () => {
        const rt = await (0, Dt.g)(!0);
        (null !== tt || null !== rt && null !== (0, gt.q)(rt)) && Ct(rt, tt)
      }))
    }

    function st() {
      return Wt((async () => {
        (0, Lt.f)(null)
      }))
    }

    function Ct(tt, rt) {
      null !== tt && ct(tt, rt) && !(0, Yt.shaderPackPresetTestStopsForcing)(tt) ? (0, Lt.f)(null !== (0, gt.q)(tt) ? "builtIn" : "active") : (0, Lt.f)(null)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);