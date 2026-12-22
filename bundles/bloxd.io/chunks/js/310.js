export const id = 310;
export const ids = [310];
export const modules = {
  41806: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => kF,
      d: () => jF,
      f: () => OF,
      g: () => lF,
      k: () => mF,
      l: () => SF,
      p: () => oF
    });
    var EF = yF(870),
      VF = yF(104),
      UF = yF(784),
      ZF = yF(922),
      pF = yF(5937),
      uF = yF(6821),
      HF = yF(1149),
      NF = yF(1626),
      rF = yF(6824),
      AF = yF(3133),
      CF = yF(6834),
      JF = yF(41814),
      GF = yF(41821),
      eF = yF(41823);
    const bF = 1048576,
      vF = 1024 * bF,
      QF = 400 * bF,
      MF = 147456,
      wF = .5,
      aF = 2048,
      RF = 1.5 * vF,
      qF = 768 * bF,
      gF = 560 * bF;

    function fF(FF, LF) {
      const {
        os: yF,
        deviceMemory: EF
      } = FF;
      if (FF.oldIosLowMem) return {
        footprintBytes: gF,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === yF) switch ((0, ZF.e)(FF)) {
        case "ipad_m":
          return {
            footprintBytes: XF(JF.d, LF), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: qF, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: RF, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: qF, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof EF && Number.isFinite(EF) && EF > 0 ? {
        footprintBytes: EF * vF * wF,
        basis: `memory-${EF}`,
        namesLimit: !0
      } : "android" === yF ? {
        footprintBytes: qF,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: XF(JF.n, LF),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function tF(FF) {
      var LF;
      return QF + (0, GF.d)(null !== (LF = FF.jsFloor) && void 0 !== LF ? LF : null) - GF.c
    }

    function XF(FF) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QF) + FF * MF
    }

    function kF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KF(),
        LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF.siteUsed;
      if ("android" !== FF.os || "mobileAndroid" === LF) return !0;
      const {
        footprintBytes: yF,
        basis: EF
      } = fF(FF, tF(FF));
      return "android" === EF || yF > 2 * vF
    }

    function PF(FF, LF) {
      const yF = Math.min(FF, XF(JF.d, LF));
      return LF + Math.max(0, yF - LF) / 2
    }

    function nF(FF, LF, yF) {
      var VF, UF, ZF, uF, HF;
      let NF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const AF = tF(FF);
      let {
        footprintBytes: GF,
        basis: eF,
        namesLimit: bF
      } = fF(FF, AF);
      yF && (GF = PF(GF, AF), eF += "+killed", bF = !0), null !== LF && XF(LF, AF) < GF && (GF = XF(LF, AF), eF += "+learned", bF = !0), eF += (0, CF.H)(null !== (VF = FF.x32) && void 0 !== VF ? VF : null) + (0, rF.i)(null !== (UF = FF.lowRam) && void 0 !== UF ? UF : null) + (0, pF.f)(null !== (ZF = FF.jsFloor) && void 0 !== ZF ? ZF : null), "fix" === FF.x32 && XF(aF, AF) < GF && (GF = XF(aF, AF), bF = !0), NF && (GF = PF(GF, AF), eF += "+refused", bF = !0);
      const vF = function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QF;
          const yF = Math.floor((FF - LF) / MF);
          return Math.min(JF.d, Math.max(JF.j, yF))
        }(GF, AF),
        wF = bF && vF < JF.d ? Math.min(vF, JF.g) : vF,
        RF = (0, JF.u)(wF);
      return {
        footprintBytes: GF,
        shedFootprintBytes: bF ? Math.max(GF, XF(wF, AF)) : null,
        chunkCap: wF,
        maxHorizDistance: null !== (uF = null === RF || void 0 === RF ? void 0 : RF.horizontal) && void 0 !== uF ? uF : EF.g.maxChunkHorizAddDistance,
        maxVertDistance: null !== (HF = null === RF || void 0 === RF ? void 0 : RF.vertical) && void 0 !== HF ? HF : EF.g.maxChunkVertAddDistance,
        basis: eF
      }
    }
    let IF = null,
      DF = null,
      WF = null;

    function KF() {
      var FF, LF, yF;
      return IF ??= {
        os: (0, VF.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, ZF.f)(),
        oldIosLowMem: (0, AF.g)()
      }, {
        ...IF,
        x32: null !== (FF = (0, CF.E)()) && void 0 !== FF ? FF : void 0,
        lowRam: null !== (LF = (0, rF.g)()) && void 0 !== LF ? LF : void 0,
        jsFloor: null !== (yF = (0, pF.e)()) && void 0 !== yF ? yF : void 0
      }
    }

    function cF() {
      return nF(KF(), (0, uF.f)(), (0, HF.ib)("wasm").length > 0, oF())
    }

    function mF() {
      return WF ??= (0, eF.l)(nF(KF(), null, !1, oF()).chunkCap), WF
    }
    const hF = "wasmMemoryRecord",
      zF = {
        halvedAt: null,
        reloadSpent: !1
      };

    function BF() {
      let FF = null;
      try {
        var LF;
        FF = JSON.parse(null !== (LF = (0, NF.k)((0, NF.p)(), hF)) && void 0 !== LF ? LF : "null")
      } catch {
        return zF
      }
      if ("object" !== typeof FF || null === FF) return zF;
      const {
        halvedAt: yF,
        reloadSpent: EF
      } = FF;
      return {
        halvedAt: "number" === typeof yF && Number.isFinite(yF) ? yF : null,
        reloadSpent: !0 === EF
      }
    }

    function oF() {
      return null !== BF().halvedAt
    }

    function sF(FF) {
      const LF = (0, NF.p)(),
        yF = JSON.stringify(FF);
      try {
        null === LF || void 0 === LF || LF.setItem(hF, yF)
      } catch {
        return !1
      }
      return (0, NF.k)(LF, hF) === yF
    }

    function SF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const yF = BF();
      return null === yF.halvedAt ? sF({
        halvedAt: FF,
        reloadSpent: LF
      }) ? (WF = null, DF = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : yF.reloadSpent ? "spent" : sF({
        ...yF,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function lF() {
      return DF ??= cF(), DF
    }

    function OF() {
      var FF;
      return (null !== (FF = DF) && void 0 !== FF ? FF : cF()).basis
    }

    function jF(FF, LF) {
      return FF.setChunkCap(LF.chunkCap)
    }
  },
  41821: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      c: () => ZF,
      d: () => NF,
      f: () => HF
    });
    var EF = yF(41556);
    const VF = 216 * EF.c,
      UF = 92 * EF.b,
      ZF = 64 * EF.c,
      pF = 136 * EF.c,
      uF = 16 * EF.c;

    function HF() {
      var FF, LF;
      return null !== (FF = null === (LF = performance.memory) || void 0 === LF ? void 0 : LF.iG) && void 0 !== FF ? FF : null
    }

    function NF(FF) {
      return "floor" === FF ? pF : ZF
    }
    class rF {
      constructor(FF, LF) {
        this.budgetBytes = FF, this.reads = LF, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(FF) {
        var LF, yF;
        const EF = this.reads.storedChunks(),
          ZF = this.reads.gpuBytes(),
          pF = Math.max(null !== (LF = this.reads.jsHeapBytes()) && void 0 !== LF ? LF : 0, this.reads.jsHeapFloorBytes),
          uF = VF + FF + pF + ZF + EF * UF;
        this.estimate = {
          wasmBytes: FF,
          jsHeapBytes: pF,
          gpuBytes: ZF,
          storedChunks: EF,
          totalBytes: uF
        }, this.peak = Math.max(null !== (yF = this.peak) && void 0 !== yF ? yF : 0, uF)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: FF,
          budgetBytes: LF,
          shedAt: yF
        } = this;
        return !(null === FF || null === LF || FF.totalBytes < LF || null !== yF && FF.totalBytes < yF + uF) && (this.shedAt = FF.totalBytes, !0)
      }
      describe() {
        const {
          estimate: FF,
          budgetBytes: LF
        } = this;
        return null === FF ? null : `estimate ${(0,EF.e)(FF.totalBytes)} MiB of budget ${null===LF?"none":(0,EF.e)(LF)}: wasm ${(0,EF.e)(FF.wasmBytes)} js ${(0,EF.e)(FF.jsHeapBytes)} gpu ${(0,EF.e)(FF.gpuBytes)} chunks ${FF.storedChunks}`
      }
      snapshot() {
        const {
          estimate: FF,
          budgetBytes: LF
        } = this;
        return {
          ...null === FF ? {} : {
            footprintMiB: Number((0, EF.e)(FF.totalBytes)),
            footprintJsMiB: Number((0, EF.e)(FF.jsHeapBytes)),
            gpuMiB: Number((0, EF.e)(FF.gpuBytes)),
            storedChunks: FF.storedChunks
          },
          footprintBudgetMiB: null === LF ? -1 : Number((0, EF.e)(LF))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);