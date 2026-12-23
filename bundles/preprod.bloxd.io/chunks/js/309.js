export const id = 309;
export const ids = [309];
export const modules = {
  41710: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => BV,
      d: () => sV,
      h: () => xV,
      k: () => nV,
      l: () => rV,
      m: () => HV,
      q: () => SV
    });
    var kV = FV(948),
      iV = FV(116),
      lV = FV(862),
      fV = FV(997),
      KV = FV(5941),
      yV = FV(6871),
      IV = FV(1255),
      dV = FV(1717),
      XV = FV(6876),
      MV = FV(3151),
      LV = FV(6887),
      jV = FV(41714),
      RV = FV(41716),
      eV = FV(41724);
    const gV = 1048576,
      YV = 1024 * gV,
      wV = 400 * gV,
      oV = 147456,
      OV = .5,
      tV = 2048,
      qV = 1.5 * YV,
      AV = 768 * gV,
      TV = 560 * gV;

    function cV(VV, GV) {
      const {
        os: FV,
        deviceMemory: kV
      } = VV;
      if (VV.oldIosLowMem) return {
        footprintBytes: TV,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === FV) switch ((0, fV.g)(VV)) {
        case "ipad_m":
          return {
            footprintBytes: aV(jV.b, GV), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: AV, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: qV, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: AV, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof kV && Number.isFinite(kV) && kV > 0 ? {
        footprintBytes: kV * YV * OV,
        basis: `memory-${kV}`,
        namesLimit: !0
      } : "android" === FV ? {
        footprintBytes: AV,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: aV(jV.h, GV),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function pV(VV) {
      var GV;
      return wV + (0, RV.k)(null !== (GV = VV.jsFloor) && void 0 !== GV ? GV : null) - RV.g
    }

    function aV(VV) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wV) + VV * oV
    }

    function BV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EV(),
        GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.siteUsed;
      if ("android" !== VV.os || "mobileAndroid" === GV) return !0;
      const {
        footprintBytes: FV,
        basis: kV
      } = cV(VV, pV(VV));
      return "android" === kV || FV > 2 * YV
    }

    function mV(VV, GV) {
      const FV = Math.min(VV, aV(jV.b, GV));
      return GV + Math.max(0, FV - GV) / 2
    }

    function DV(VV, GV, FV) {
      var iV, lV, fV, yV, IV;
      let dV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const MV = pV(VV);
      let {
        footprintBytes: RV,
        basis: eV,
        namesLimit: gV
      } = cV(VV, MV);
      FV && (RV = mV(RV, MV), eV += "+killed", gV = !0), null !== GV && aV(GV, MV) < RV && (RV = aV(GV, MV), eV += "+learned", gV = !0), eV += (0, LV.G)(null !== (iV = VV.x32) && void 0 !== iV ? iV : null) + (0, XV.i)(null !== (lV = VV.lowRam) && void 0 !== lV ? lV : null) + (0, KV.f)(null !== (fV = VV.jsFloor) && void 0 !== fV ? fV : null), "fix" === VV.x32 && aV(tV, MV) < RV && (RV = aV(tV, MV), gV = !0), dV && (RV = mV(RV, MV), eV += "+refused", gV = !0);
      const YV = function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wV;
          const FV = Math.floor((VV - GV) / oV);
          return Math.min(jV.b, Math.max(jV.g, FV))
        }(RV, MV),
        OV = gV && YV < jV.b ? Math.min(YV, jV.e) : YV,
        qV = (0, jV.n)(OV);
      return {
        footprintBytes: RV,
        shedFootprintBytes: gV ? Math.max(RV, aV(OV, MV)) : null,
        chunkCap: OV,
        maxHorizDistance: null !== (yV = null === qV || void 0 === qV ? void 0 : qV.horizontal) && void 0 !== yV ? yV : kV.h.maxChunkHorizAddDistance,
        maxVertDistance: null !== (IV = null === qV || void 0 === qV ? void 0 : qV.vertical) && void 0 !== IV ? IV : kV.h.maxChunkVertAddDistance,
        basis: eV
      }
    }
    let CV = null,
      UV = null,
      JV = null;

    function EV() {
      var VV, GV, FV;
      return CV ??= {
        os: (0, iV.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, fV.j)(),
        oldIosLowMem: (0, MV.h)()
      }, {
        ...CV,
        x32: null !== (VV = (0, LV.D)()) && void 0 !== VV ? VV : void 0,
        lowRam: null !== (GV = (0, XV.f)()) && void 0 !== GV ? GV : void 0,
        jsFloor: null !== (FV = (0, KV.c)()) && void 0 !== FV ? FV : void 0
      }
    }

    function uV() {
      return DV(EV(), (0, yV.c)(), (0, IV.T)("wasm").length > 0, SV())
    }

    function rV() {
      return JV ??= (0, eV.l)(DV(EV(), null, !1, SV()).chunkCap), JV
    }
    const ZV = "wasmMemoryRecord",
      WV = {
        halvedAt: null,
        reloadSpent: !1
      };

    function vV() {
      let VV = null;
      try {
        var GV;
        VV = JSON.parse(null !== (GV = (0, dV.n)((0, dV.v)(), ZV)) && void 0 !== GV ? GV : "null")
      } catch {
        return WV
      }
      if ("object" !== typeof VV || null === VV) return WV;
      const {
        halvedAt: FV,
        reloadSpent: kV
      } = VV;
      return {
        halvedAt: "number" === typeof FV && Number.isFinite(FV) ? FV : null,
        reloadSpent: !0 === kV
      }
    }

    function SV() {
      return null !== vV().halvedAt
    }

    function PV(VV) {
      const GV = (0, dV.v)(),
        FV = JSON.stringify(VV);
      try {
        null === GV || void 0 === GV || GV.setItem(ZV, FV)
      } catch {
        return !1
      }
      return (0, dV.n)(GV, ZV) === FV
    }

    function HV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const FV = vV();
      return null === FV.halvedAt ? PV({
        halvedAt: VV,
        reloadSpent: GV
      }) ? (JV = null, UV = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : FV.reloadSpent ? "spent" : PV({
        ...FV,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function nV() {
      return UV ??= uV(), UV
    }

    function xV() {
      var VV;
      return (null !== (VV = UV) && void 0 !== VV ? VV : uV()).basis
    }

    function sV(VV, GV) {
      return VV.setChunkCap(GV.chunkCap)
    }
  },
  41716: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => XV,
      g: () => fV,
      k: () => dV,
      m: () => IV
    });
    var kV = FV(41457);
    const iV = 216 * kV.c,
      lV = 92 * kV.b,
      fV = 64 * kV.c,
      KV = 136 * kV.c,
      yV = 16 * kV.c;

    function IV() {
      var VV, GV;
      return null !== (VV = null === (GV = performance.memory) || void 0 === GV ? void 0 : GV.bY) && void 0 !== VV ? VV : null
    }

    function dV(VV) {
      return "floor" === VV ? KV : fV
    }
    class XV {
      constructor(VV, GV) {
        this.budgetBytes = VV, this.reads = GV, this.estimate = null, this.shedAt = null
      }
      read(VV) {
        var GV;
        const FV = this.reads.storedChunks(),
          kV = this.reads.gpuBytes(),
          fV = Math.max(null !== (GV = this.reads.jsHeapBytes()) && void 0 !== GV ? GV : 0, this.reads.jsHeapFloorBytes),
          KV = iV + VV + fV + kV + FV * lV;
        this.estimate = {
          wasmBytes: VV,
          jsHeapBytes: fV,
          gpuBytes: kV,
          storedChunks: FV,
          totalBytes: KV
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: VV,
          budgetBytes: GV,
          shedAt: FV
        } = this;
        return !(null === VV || null === GV || VV.totalBytes < GV || null !== FV && VV.totalBytes < FV + yV) && (this.shedAt = VV.totalBytes, !0)
      }
      describe() {
        const {
          estimate: VV,
          budgetBytes: GV
        } = this;
        return null === VV ? null : `estimate ${(0,kV.d)(VV.totalBytes)} MiB of budget ${null===GV?"none":(0,kV.d)(GV)}: wasm ${(0,kV.d)(VV.wasmBytes)} js ${(0,kV.d)(VV.jsHeapBytes)} gpu ${(0,kV.d)(VV.gpuBytes)} chunks ${VV.storedChunks}`
      }
      snapshot() {
        const {
          estimate: VV,
          budgetBytes: GV
        } = this;
        return {
          ...null === VV ? {} : {
            footprintMiB: Number((0, kV.d)(VV.totalBytes)),
            footprintJsMiB: Number((0, kV.d)(VV.jsHeapBytes)),
            gpuMiB: Number((0, kV.d)(VV.gpuBytes)),
            storedChunks: VV.storedChunks
          },
          footprintBudgetMiB: null === GV ? -1 : Number((0, kV.d)(GV))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);