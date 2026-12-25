export const id = 312;
export const ids = [312];
export const modules = {
  41861: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => mt,
      e: () => vt,
      h: () => Ht,
      i: () => et,
      k: () => ut,
      m: () => ot,
      n: () => zt
    });
    var kt = Bt(931),
      St = Bt(112),
      Nt = Bt(855),
      gt = Bt(976),
      Lt = Bt(6106),
      Yt = Bt(6967),
      Dt = Bt(1178),
      dt = Bt(1601),
      xt = Bt(6969),
      nt = Bt(3097),
      Ut = Bt(6977),
      Mt = Bt(41863),
      it = Bt(41872),
      Wt = Bt(41880);
    const ft = 1048576,
      Kt = 1024 * ft,
      Zt = 400 * ft,
      Xt = 147456,
      Qt = .5,
      wt = 2048,
      ht = 1.5 * Kt,
      Ot = 768 * ft,
      jt = 560 * ft;

    function Pt(tt, rt) {
      const {
        os: Bt,
        deviceMemory: kt
      } = tt;
      if (tt.oldIosLowMem) return {
        footprintBytes: jt,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Bt) switch ((0, gt.c)(tt)) {
        case "ipad_m":
          return {
            footprintBytes: bt(Mt.b, rt), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Ot, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: ht, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Ot, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof kt && Number.isFinite(kt) && kt > 0 ? {
        footprintBytes: kt * Kt * Qt,
        basis: `memory-${kt}`,
        namesLimit: !0
      } : "android" === Bt ? {
        footprintBytes: Ot,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: bt(Mt.j, rt),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function ct(tt) {
      var rt;
      return Zt + (0, it.l)(null !== (rt = tt.jsFloor) && void 0 !== rt ? rt : null) - it.i
    }

    function bt(tt) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zt) + tt * Xt
    }

    function mt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vt(),
        rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt.siteUsed;
      if ("android" !== tt.os || "mobileAndroid" === rt) return !0;
      const {
        footprintBytes: Bt,
        basis: kt
      } = Pt(tt, ct(tt));
      return "android" === kt || Bt > 2 * Kt
    }

    function yt(tt, rt) {
      const Bt = Math.min(tt, bt(Mt.b, rt));
      return rt + Math.max(0, Bt - rt) / 2
    }

    function Ft(tt, rt, Bt) {
      var St, Nt, gt, Yt, Dt;
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const nt = ct(tt);
      let {
        footprintBytes: it,
        basis: Wt,
        namesLimit: ft
      } = Pt(tt, nt);
      Bt && (it = yt(it, nt), Wt += "+killed", ft = !0), null !== rt && bt(rt, nt) < it && (it = bt(rt, nt), Wt += "+learned", ft = !0), Wt += (0, Ut.C)(null !== (St = tt.x32) && void 0 !== St ? St : null) + (0, xt.k)(null !== (Nt = tt.lowRam) && void 0 !== Nt ? Nt : null) + (0, Lt.f)(null !== (gt = tt.jsFloor) && void 0 !== gt ? gt : null), "fix" === tt.x32 && bt(wt, nt) < it && (it = bt(wt, nt), ft = !0), dt && (it = yt(it, nt), Wt += "+refused", ft = !0);
      const Kt = function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zt;
          const Bt = Math.floor((tt - rt) / Xt);
          return Math.min(Mt.b, Math.max(Mt.h, Bt))
        }(it, nt),
        Qt = ft && Kt < Mt.b ? Math.min(Kt, Mt.e) : Kt,
        ht = (0, Mt.n)(Qt);
      return {
        footprintBytes: it,
        shedFootprintBytes: ft ? Math.max(it, bt(Qt, nt)) : null,
        chunkCap: Qt,
        maxHorizDistance: null !== (Yt = null === ht || void 0 === ht ? void 0 : ht.horizontal) && void 0 !== Yt ? Yt : kt.h.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Dt = null === ht || void 0 === ht ? void 0 : ht.vertical) && void 0 !== Dt ? Dt : kt.h.maxChunkVertAddDistance,
        basis: Wt
      }
    }
    let pt = null,
      st = null,
      Ct = null;

    function Vt() {
      var tt, rt, Bt;
      return pt ??= {
        os: (0, St.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, gt.d)(),
        oldIosLowMem: (0, nt.e)()
      }, {
        ...pt,
        x32: null !== (tt = (0, Ut.A)()) && void 0 !== tt ? tt : void 0,
        lowRam: null !== (rt = (0, xt.h)()) && void 0 !== rt ? rt : void 0,
        jsFloor: null !== (Bt = (0, Lt.e)()) && void 0 !== Bt ? Bt : void 0
      }
    }

    function Tt() {
      return Ft(Vt(), (0, Yt.g)(), (0, Dt.Y)("wasm").length > 0, zt())
    }

    function ut() {
      return Ct ??= (0, Wt.j)(Ft(Vt(), null, !1, zt()).chunkCap), Ct
    }
    const Jt = "wasmMemoryRecord",
      At = {
        halvedAt: null,
        reloadSpent: !1
      };

    function qt() {
      let tt = null;
      try {
        var rt;
        tt = JSON.parse(null !== (rt = (0, dt.p)((0, dt.v)(), Jt)) && void 0 !== rt ? rt : "null")
      } catch {
        return At
      }
      if ("object" !== typeof tt || null === tt) return At;
      const {
        halvedAt: Bt,
        reloadSpent: kt
      } = tt;
      return {
        halvedAt: "number" === typeof Bt && Number.isFinite(Bt) ? Bt : null,
        reloadSpent: !0 === kt
      }
    }

    function zt() {
      return null !== qt().halvedAt
    }

    function lt(tt) {
      const rt = (0, dt.v)(),
        Bt = JSON.stringify(tt);
      try {
        null === rt || void 0 === rt || rt.setItem(Jt, Bt)
      } catch {
        return !1
      }
      return (0, dt.p)(rt, Jt) === Bt
    }

    function ot() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Bt = qt();
      return null === Bt.halvedAt ? lt({
        halvedAt: tt,
        reloadSpent: rt
      }) ? (Ct = null, st = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Bt.reloadSpent ? "spent" : lt({
        ...Bt,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function et() {
      return st ??= Tt(), st
    }

    function Ht() {
      var tt;
      return (null !== (tt = st) && void 0 !== tt ? tt : Tt()).basis
    }

    function vt(tt, rt) {
      return tt.setChunkCap(rt.chunkCap)
    }
  },
  41872: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      i: () => gt,
      l: () => dt,
      m: () => Dt
    });
    var kt = Bt(41610);
    const St = 216 * kt.f,
      Nt = 92 * kt.e,
      gt = 64 * kt.f,
      Lt = 136 * kt.f,
      Yt = 16 * kt.f;

    function Dt() {
      var tt, rt;
      return null !== (tt = null === (rt = performance.memory) || void 0 === rt ? void 0 : rt.bK) && void 0 !== tt ? tt : null
    }

    function dt(tt) {
      return "floor" === tt ? Lt : gt
    }
    class xt {
      constructor(tt, rt) {
        this.budgetBytes = tt, this.reads = rt, this.estimate = null, this.shedAt = null
      }
      read(tt) {
        var rt;
        const Bt = this.reads.storedChunks(),
          kt = this.reads.gpuBytes(),
          gt = Math.max(null !== (rt = this.reads.jsHeapBytes()) && void 0 !== rt ? rt : 0, this.reads.jsHeapFloorBytes),
          Lt = St + tt + gt + kt + Bt * Nt;
        this.estimate = {
          wasmBytes: tt,
          jsHeapBytes: gt,
          gpuBytes: kt,
          storedChunks: Bt,
          totalBytes: Lt
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: tt,
          budgetBytes: rt,
          shedAt: Bt
        } = this;
        return !(null === tt || null === rt || tt.totalBytes < rt || null !== Bt && tt.totalBytes < Bt + Yt) && (this.shedAt = tt.totalBytes, !0)
      }
      describe() {
        const {
          estimate: tt,
          budgetBytes: rt
        } = this;
        return null === tt ? null : `estimate ${(0,kt.g)(tt.totalBytes)} MiB of budget ${null===rt?"none":(0,kt.g)(rt)}: wasm ${(0,kt.g)(tt.wasmBytes)} js ${(0,kt.g)(tt.jsHeapBytes)} gpu ${(0,kt.g)(tt.gpuBytes)} chunks ${tt.storedChunks}`
      }
      snapshot() {
        const {
          estimate: tt,
          budgetBytes: rt
        } = this;
        return {
          ...null === tt ? {} : {
            footprintMiB: Number((0, kt.g)(tt.totalBytes)),
            footprintJsMiB: Number((0, kt.g)(tt.jsHeapBytes)),
            gpuMiB: Number((0, kt.g)(tt.gpuBytes)),
            storedChunks: tt.storedChunks
          },
          footprintBudgetMiB: null === rt ? -1 : Number((0, kt.g)(rt))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);