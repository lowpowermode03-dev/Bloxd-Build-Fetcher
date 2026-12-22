export const id = 310;
export const ids = [310];
export const modules = {
  41680: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Sk,
      d: () => yk,
      h: () => Ak,
      k: () => zk,
      l: () => Kk,
      o: () => Vk,
      s: () => Nk
    });
    var Qk = Gk(906),
      hk = Gk(110),
      ck = Gk(822),
      xk = Gk(952),
      Hk = Gk(5954),
      Jk = Gk(6814),
      dk = Gk(1155),
      Zk = Gk(1569),
      jk = Gk(6816),
      Mk = Gk(3121),
      nk = Gk(6829),
      ek = Gk(41686),
      Xk = Gk(41694),
      Uk = Gk(41696);
    const gk = 1048576,
      lk = 1024 * gk,
      pk = 400 * gk,
      qk = 147456,
      Ck = .5,
      Rk = 2048,
      Pk = 1.5 * lk,
      Lk = 768 * gk,
      ik = 560 * gk;

    function Ik(kk, mk) {
      const {
        os: Gk,
        deviceMemory: Qk
      } = kk;
      if (kk.oldIosLowMem) return {
        footprintBytes: ik,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Gk) switch ((0, xk.f)(kk)) {
        case "ipad_m":
          return {
            footprintBytes: vk(ek.d, mk), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Lk, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Pk, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Lk, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Qk && Number.isFinite(Qk) && Qk > 0 ? {
        footprintBytes: Qk * lk * Ck,
        basis: `memory-${Qk}`,
        namesLimit: !0
      } : "android" === Gk ? {
        footprintBytes: Lk,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: vk(ek.m, mk),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Tk(kk) {
      var mk;
      return pk + (0, Xk.h)(null !== (mk = kk.jsFloor) && void 0 !== mk ? mk : null) - Xk.e
    }

    function vk(kk) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pk) + kk * qk
    }

    function Sk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yk(),
        mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.siteUsed;
      if ("android" !== kk.os || "mobileAndroid" === mk) return !0;
      const {
        footprintBytes: Gk,
        basis: Qk
      } = Ik(kk, Tk(kk));
      return "android" === Qk || Gk > 2 * lk
    }

    function uk(kk, mk) {
      const Gk = Math.min(kk, vk(ek.d, mk));
      return mk + Math.max(0, Gk - mk) / 2
    }

    function Dk(kk, mk, Gk) {
      var hk, ck, xk, Jk, dk;
      let Zk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Mk = Tk(kk);
      let {
        footprintBytes: Xk,
        basis: Uk,
        namesLimit: gk
      } = Ik(kk, Mk);
      Gk && (Xk = uk(Xk, Mk), Uk += "+killed", gk = !0), null !== mk && vk(mk, Mk) < Xk && (Xk = vk(mk, Mk), Uk += "+learned", gk = !0), Uk += (0, nk.t)(null !== (hk = kk.x32) && void 0 !== hk ? hk : null) + (0, jk.g)(null !== (ck = kk.lowRam) && void 0 !== ck ? ck : null) + (0, Hk.f)(null !== (xk = kk.jsFloor) && void 0 !== xk ? xk : null), "fix" === kk.x32 && vk(Rk, Mk) < Xk && (Xk = vk(Rk, Mk), gk = !0), Zk && (Xk = uk(Xk, Mk), Uk += "+refused", gk = !0);
      const lk = function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pk;
          const Gk = Math.floor((kk - mk) / qk);
          return Math.min(ek.d, Math.max(ek.j, Gk))
        }(Xk, Mk),
        Ck = gk && lk < ek.d ? Math.min(lk, ek.g) : lk,
        Pk = (0, ek.r)(Ck);
      return {
        footprintBytes: Xk,
        shedFootprintBytes: gk ? Math.max(Xk, vk(Ck, Mk)) : null,
        chunkCap: Ck,
        maxHorizDistance: null !== (Jk = null === Pk || void 0 === Pk ? void 0 : Pk.horizontal) && void 0 !== Jk ? Jk : Qk.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (dk = null === Pk || void 0 === Pk ? void 0 : Pk.vertical) && void 0 !== dk ? dk : Qk.f.maxChunkVertAddDistance,
        basis: Uk
      }
    }
    let ak = null,
      wk = null,
      Ek = null;

    function Yk() {
      var kk, mk, Gk;
      return ak ??= {
        os: (0, hk.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, xk.g)(),
        oldIosLowMem: (0, Mk.g)()
      }, {
        ...ak,
        x32: null !== (kk = (0, nk.r)()) && void 0 !== kk ? kk : void 0,
        lowRam: null !== (mk = (0, jk.e)()) && void 0 !== mk ? mk : void 0,
        jsFloor: null !== (Gk = (0, Hk.e)()) && void 0 !== Gk ? Gk : void 0
      }
    }

    function Ok() {
      return Dk(Yk(), (0, Jk.g)(), (0, dk.S)("wasm").length > 0, Nk())
    }

    function Kk() {
      return Ek ??= (0, Uk.m)(Dk(Yk(), null, !1, Nk()).chunkCap), Ek
    }
    const bk = "wasmMemoryRecord",
      tk = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Bk() {
      let kk = null;
      try {
        var mk;
        kk = JSON.parse(null !== (mk = (0, Zk.l)((0, Zk.r)(), bk)) && void 0 !== mk ? mk : "null")
      } catch {
        return tk
      }
      if ("object" !== typeof kk || null === kk) return tk;
      const {
        halvedAt: Gk,
        reloadSpent: Qk
      } = kk;
      return {
        halvedAt: "number" === typeof Gk && Number.isFinite(Gk) ? Gk : null,
        reloadSpent: !0 === Qk
      }
    }

    function Nk() {
      return null !== Bk().halvedAt
    }

    function Wk(kk) {
      const mk = (0, Zk.r)(),
        Gk = JSON.stringify(kk);
      try {
        null === mk || void 0 === mk || mk.setItem(bk, Gk)
      } catch {
        return !1
      }
      return (0, Zk.l)(mk, bk) === Gk
    }

    function Vk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Gk = Bk();
      return null === Gk.halvedAt ? Wk({
        halvedAt: kk,
        reloadSpent: mk
      }) ? (Ek = null, wk = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Gk.reloadSpent ? "spent" : Wk({
        ...Gk,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function zk() {
      return wk ??= Ok(), wk
    }

    function Ak() {
      var kk;
      return (null !== (kk = wk) && void 0 !== kk ? kk : Ok()).basis
    }

    function yk(kk, mk) {
      return kk.setChunkCap(mk.chunkCap)
    }
  },
  41694: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      e: () => xk,
      h: () => Zk,
      j: () => dk
    });
    var Qk = Gk(41412);
    const hk = 216 * Qk.f,
      ck = 92 * Qk.d,
      xk = 64 * Qk.f,
      Hk = 136 * Qk.f,
      Jk = 16 * Qk.f;

    function dk() {
      var kk, mk;
      return null !== (kk = null === (mk = performance.memory) || void 0 === mk ? void 0 : mk.mC) && void 0 !== kk ? kk : null
    }

    function Zk(kk) {
      return "floor" === kk ? Hk : xk
    }
    class jk {
      constructor(kk, mk) {
        this.budgetBytes = kk, this.reads = mk, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(kk) {
        var mk, Gk;
        const Qk = this.reads.storedChunks(),
          xk = this.reads.gpuBytes(),
          Hk = Math.max(null !== (mk = this.reads.jsHeapBytes()) && void 0 !== mk ? mk : 0, this.reads.jsHeapFloorBytes),
          Jk = hk + kk + Hk + xk + Qk * ck;
        this.estimate = {
          wasmBytes: kk,
          jsHeapBytes: Hk,
          gpuBytes: xk,
          storedChunks: Qk,
          totalBytes: Jk
        }, this.peak = Math.max(null !== (Gk = this.peak) && void 0 !== Gk ? Gk : 0, Jk)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: kk,
          budgetBytes: mk,
          shedAt: Gk
        } = this;
        return !(null === kk || null === mk || kk.totalBytes < mk || null !== Gk && kk.totalBytes < Gk + Jk) && (this.shedAt = kk.totalBytes, !0)
      }
      describe() {
        const {
          estimate: kk,
          budgetBytes: mk
        } = this;
        return null === kk ? null : `estimate ${(0,Qk.h)(kk.totalBytes)} MiB of budget ${null===mk?"none":(0,Qk.h)(mk)}: wasm ${(0,Qk.h)(kk.wasmBytes)} js ${(0,Qk.h)(kk.jsHeapBytes)} gpu ${(0,Qk.h)(kk.gpuBytes)} chunks ${kk.storedChunks}`
      }
      snapshot() {
        const {
          estimate: kk,
          budgetBytes: mk
        } = this;
        return {
          ...null === kk ? {} : {
            footprintMiB: Number((0, Qk.h)(kk.totalBytes)),
            footprintJsMiB: Number((0, Qk.h)(kk.jsHeapBytes)),
            gpuMiB: Number((0, Qk.h)(kk.gpuBytes)),
            storedChunks: kk.storedChunks
          },
          footprintBudgetMiB: null === mk ? -1 : Number((0, Qk.h)(mk))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);