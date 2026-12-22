export const id = 310;
export const ids = [310];
export const modules = {
  41708: (II, LI, eI) => {
    eI.d(LI, {
      e: () => lI,
      i: () => tI,
      j: () => qI,
      m: () => RI,
      q: () => QI,
      u: () => rI,
      w: () => xI
    });
    var AI = eI(896),
      XI = eI(121),
      aI = eI(813),
      KI = eI(946),
      SI = eI(5798),
      fI = eI(6685),
      GI = eI(1182),
      uI = eI(1595),
      yI = eI(6691),
      TI = eI(3058),
      HI = eI(6699),
      vI = eI(41717),
      cI = eI(41723),
      JI = eI(41729);
    const BI = 1048576,
      hI = 1024 * BI,
      pI = 400 * BI,
      zI = 147456,
      dI = .5,
      CI = 2048,
      wI = 1.5 * hI,
      mI = 768 * BI,
      UI = 560 * BI;

    function sI(II, LI) {
      const {
        os: eI,
        deviceMemory: AI
      } = II;
      if (II.oldIosLowMem) return {
        footprintBytes: UI,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === eI) switch ((0, KI.i)(II)) {
        case "ipad_m":
          return {
            footprintBytes: FI(vI.c, LI), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: mI, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: wI, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: mI, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof AI && Number.isFinite(AI) && AI > 0 ? {
        footprintBytes: AI * hI * dI,
        basis: `memory-${AI}`,
        namesLimit: !0
      } : "android" === eI ? {
        footprintBytes: mI,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: FI(vI.k, LI),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function WI(II) {
      var LI;
      return pI + (0, cI.j)(null !== (LI = II.jsFloor) && void 0 !== LI ? LI : null) - cI.g
    }

    function FI(II) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI) + II * zI
    }

    function lI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZI(),
        LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI.siteUsed;
      if ("android" !== II.os || "mobileAndroid" === LI) return !0;
      const {
        footprintBytes: eI,
        basis: AI
      } = sI(II, WI(II));
      return "android" === AI || eI > 2 * hI
    }

    function nI(II, LI) {
      const eI = Math.min(II, FI(vI.c, LI));
      return LI + Math.max(0, eI - LI) / 2
    }

    function DI(II, LI, eI) {
      var XI, aI, KI, fI, GI;
      let uI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const TI = WI(II);
      let {
        footprintBytes: cI,
        basis: JI,
        namesLimit: BI
      } = sI(II, TI);
      eI && (cI = nI(cI, TI), JI += "+killed", BI = !0), null !== LI && FI(LI, TI) < cI && (cI = FI(LI, TI), JI += "+learned", BI = !0), JI += (0, HI.D)(null !== (XI = II.x32) && void 0 !== XI ? XI : null) + (0, yI.l)(null !== (aI = II.lowRam) && void 0 !== aI ? aI : null) + (0, SI.d)(null !== (KI = II.jsFloor) && void 0 !== KI ? KI : null), "fix" === II.x32 && FI(CI, TI) < cI && (cI = FI(CI, TI), BI = !0), uI && (cI = nI(cI, TI), JI += "+refused", BI = !0);
      const hI = function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI;
          const eI = Math.floor((II - LI) / zI);
          return Math.min(vI.c, Math.max(vI.h, eI))
        }(cI, TI),
        dI = BI && hI < vI.c ? Math.min(hI, vI.g) : hI,
        wI = (0, vI.q)(dI);
      return {
        footprintBytes: cI,
        shedFootprintBytes: BI ? Math.max(cI, FI(dI, TI)) : null,
        chunkCap: dI,
        maxHorizDistance: null !== (fI = null === wI || void 0 === wI ? void 0 : wI.horizontal) && void 0 !== fI ? fI : AI.i.maxChunkHorizAddDistance,
        maxVertDistance: null !== (GI = null === wI || void 0 === wI ? void 0 : wI.vertical) && void 0 !== GI ? GI : AI.i.maxChunkVertAddDistance,
        basis: JI
      }
    }
    let OI = null,
      MI = null,
      NI = null;

    function ZI() {
      var II, LI, eI;
      return OI ??= {
        os: (0, XI.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, KI.m)(),
        oldIosLowMem: (0, TI.k)()
      }, {
        ...OI,
        x32: null !== (II = (0, HI.B)()) && void 0 !== II ? II : void 0,
        lowRam: null !== (LI = (0, yI.h)()) && void 0 !== LI ? LI : void 0,
        jsFloor: null !== (eI = (0, SI.b)()) && void 0 !== eI ? eI : void 0
      }
    }

    function jI() {
      return DI(ZI(), (0, fI.h)(), (0, GI.M)("wasm").length > 0, xI())
    }

    function QI() {
      return NI ??= (0, JI.n)(DI(ZI(), null, !1, xI()).chunkCap), NI
    }
    const iI = "wasmMemoryRecord",
      VI = {
        halvedAt: null,
        reloadSpent: !1
      };

    function EI() {
      let II = null;
      try {
        var LI;
        II = JSON.parse(null !== (LI = (0, uI.q)((0, uI.y)(), iI)) && void 0 !== LI ? LI : "null")
      } catch {
        return VI
      }
      if ("object" !== typeof II || null === II) return VI;
      const {
        halvedAt: eI,
        reloadSpent: AI
      } = II;
      return {
        halvedAt: "number" === typeof eI && Number.isFinite(eI) ? eI : null,
        reloadSpent: !0 === AI
      }
    }

    function xI() {
      return null !== EI().halvedAt
    }

    function YI(II) {
      const LI = (0, uI.y)(),
        eI = JSON.stringify(II);
      try {
        null === LI || void 0 === LI || LI.setItem(iI, eI)
      } catch {
        return !1
      }
      return (0, uI.q)(LI, iI) === eI
    }

    function rI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const eI = EI();
      return null === eI.halvedAt ? YI({
        halvedAt: II,
        reloadSpent: LI
      }) ? (NI = null, MI = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : eI.reloadSpent ? "spent" : YI({
        ...eI,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function RI() {
      return MI ??= jI(), MI
    }

    function qI() {
      var II;
      return (null !== (II = MI) && void 0 !== II ? II : jI()).basis
    }

    function tI(II, LI) {
      return II.setChunkCap(LI.chunkCap)
    }
  },
  41723: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      g: () => KI,
      j: () => uI,
      l: () => GI
    });
    var AI = eI(41442);
    const XI = 216 * AI.g,
      aI = 92 * AI.c,
      KI = 64 * AI.g,
      SI = 136 * AI.g,
      fI = 16 * AI.g;

    function GI() {
      var II, LI;
      return null !== (II = null === (LI = performance.memory) || void 0 === LI ? void 0 : LI.Bp) && void 0 !== II ? II : null
    }

    function uI(II) {
      return "floor" === II ? SI : KI
    }
    class yI {
      constructor(II, LI) {
        this.budgetBytes = II, this.reads = LI, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(II) {
        var LI, eI;
        const AI = this.reads.storedChunks(),
          KI = this.reads.gpuBytes(),
          SI = Math.max(null !== (LI = this.reads.jsHeapBytes()) && void 0 !== LI ? LI : 0, this.reads.jsHeapFloorBytes),
          fI = XI + II + SI + KI + AI * aI;
        this.estimate = {
          wasmBytes: II,
          jsHeapBytes: SI,
          gpuBytes: KI,
          storedChunks: AI,
          totalBytes: fI
        }, this.peak = Math.max(null !== (eI = this.peak) && void 0 !== eI ? eI : 0, fI)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: II,
          budgetBytes: LI,
          shedAt: eI
        } = this;
        return !(null === II || null === LI || II.totalBytes < LI || null !== eI && II.totalBytes < eI + fI) && (this.shedAt = II.totalBytes, !0)
      }
      describe() {
        const {
          estimate: II,
          budgetBytes: LI
        } = this;
        return null === II ? null : `estimate ${(0,AI.i)(II.totalBytes)} MiB of budget ${null===LI?"none":(0,AI.i)(LI)}: wasm ${(0,AI.i)(II.wasmBytes)} js ${(0,AI.i)(II.jsHeapBytes)} gpu ${(0,AI.i)(II.gpuBytes)} chunks ${II.storedChunks}`
      }
      snapshot() {
        const {
          estimate: II,
          budgetBytes: LI
        } = this;
        return {
          ...null === II ? {} : {
            footprintMiB: Number((0, AI.i)(II.totalBytes)),
            footprintJsMiB: Number((0, AI.i)(II.jsHeapBytes)),
            gpuMiB: Number((0, AI.i)(II.gpuBytes)),
            storedChunks: II.storedChunks
          },
          footprintBudgetMiB: null === LI ? -1 : Number((0, AI.i)(LI))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);