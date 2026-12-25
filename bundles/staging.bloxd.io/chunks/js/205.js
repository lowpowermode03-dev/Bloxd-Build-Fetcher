export const id = 205;
export const ids = [204, 205, 209];
export const modules = {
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
  },
  10638: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      shaderPackTextures: () => Lt
    });
    var kt = Bt(8334);
    let St = null,
      Nt = null;

    function gt() {
      return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: rt,
          textureNameToIndex: Bt,
          textureAnimationData: Nt
        } = tt;
        return St ??= (0, kt.h)(Bt, Nt, rt), St
      })), Nt
    }

    function Lt() {
      if (null === St) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return St
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);