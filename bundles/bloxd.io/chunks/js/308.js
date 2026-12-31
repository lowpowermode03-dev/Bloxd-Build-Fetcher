export const id = 308;
export const ids = [308];
export const modules = {
  42514: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      i: () => XU
    });
    const EU = 1024,
      cU = 1024 * EU;

    function XU(UU) {
      return (UU / cU).toFixed(1)
    }
  },
  42784: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => ZU,
      g: () => kU,
      j: () => yU,
      l: () => JU,
      p: () => GU,
      q: () => tU,
      r: () => eU
    });
    var EU = aU(951),
      cU = aU(106),
      XU = aU(871),
      dU = aU(1002),
      HU = aU(6715),
      sU = aU(7653),
      hU = aU(1265),
      DU = aU(1729),
      vU = aU(7661),
      AU = aU(3351),
      nU = aU(7669),
      MU = aU(42790),
      KU = aU(42798),
      VU = aU(42805);
    const bU = 1048576,
      CU = 1024 * bU,
      rU = 400 * bU,
      TU = 147456,
      fU = .5,
      WU = 1.5 * CU,
      qU = 768 * bU,
      lU = 560 * bU;

    function RU(UU, pU) {
      const {
        os: aU,
        deviceMemory: EU
      } = UU;
      if (UU.oldIosLowMem) return {
        footprintBytes: lU,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === aU) switch ((0, dU.c)(UU)) {
        case "ipad_m":
          return {
            footprintBytes: PU(MU.d, pU), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: qU, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: WU, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: qU, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof EU && Number.isFinite(EU) && EU > 0 ? {
        footprintBytes: EU * CU * fU,
        basis: `memory-${EU}`,
        namesLimit: !0
      } : "android" === aU ? {
        footprintBytes: qU,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: PU(MU.l, pU),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function FU(UU) {
      var pU;
      return rU + (0, KU.i)(null !== (pU = UU.jsFloor) && void 0 !== pU ? pU : null) - KU.h
    }

    function PU(UU) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rU) + UU * TU
    }

    function IU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rU;
      const aU = Math.floor((UU - pU) / TU);
      return Math.min(MU.d, Math.max(MU.j, aU))
    }

    function ZU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NU(),
        pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XU.siteUsed;
      if ("android" !== UU.os || "mobileAndroid" === pU) return !0;
      const {
        footprintBytes: aU,
        basis: EU
      } = RU(UU, FU(UU));
      return "android" === EU || aU > 2 * CU
    }

    function xU(UU, pU) {
      const aU = Math.min(UU, PU(MU.d, pU));
      return pU + Math.max(0, aU - pU) / 2
    }

    function zU(UU, pU, aU) {
      var cU, XU, dU, sU;
      let hU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const DU = FU(UU);
      let {
        footprintBytes: AU,
        basis: KU,
        namesLimit: VU
      } = RU(UU, DU);
      aU && (AU = xU(AU, DU), KU += "+killed", VU = !0), null !== pU && PU(pU, DU) < AU && (AU = PU(pU, DU), KU += "+learned", VU = !0), KU += (UU.x32 ? `+${nU.e}` : "") + (0, vU.h)(null !== (cU = UU.lowRam) && void 0 !== cU ? cU : null) + (0, HU.h)(null !== (XU = UU.jsFloor) && void 0 !== XU ? XU : null), hU && (AU = xU(AU, DU), KU += "+refused", VU = !0);
      const bU = IU(AU, DU),
        CU = VU && bU < MU.d ? Math.min(bU, MU.f) : bU,
        rU = (0, MU.n)(CU);
      return {
        footprintBytes: AU,
        shedFootprintBytes: VU ? Math.max(AU, PU(CU, DU)) : null,
        chunkCap: CU,
        maxHorizDistance: null !== (dU = null === rU || void 0 === rU ? void 0 : rU.horizontal) && void 0 !== dU ? dU : EU.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (sU = null === rU || void 0 === rU ? void 0 : rU.vertical) && void 0 !== sU ? sU : EU.f.maxChunkVertAddDistance,
        basis: KU
      }
    }
    let BU = null,
      uU = null,
      YU = null;

    function NU() {
      var UU, pU;
      return BU ??= {
        os: (0, cU.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, dU.g)(),
        oldIosLowMem: (0, AU.j)()
      }, {
        ...BU,
        x32: (0, nU.r)(),
        lowRam: null !== (UU = (0, vU.g)()) && void 0 !== UU ? UU : void 0,
        jsFloor: null !== (pU = (0, HU.d)()) && void 0 !== pU ? pU : void 0
      }
    }

    function LU() {
      return zU(NU(), (0, sU.e)(), (0, hU.V)("wasm").length > 0, eU())
    }

    function GU() {
      return YU ??= (0, VU.k)(zU(NU(), null, !1, eU()).chunkCap), YU
    }
    const SU = "wasmMemoryRecord",
      iU = {
        halvedAt: null,
        reloadSpent: !1
      };

    function jU() {
      let UU = null;
      try {
        var pU;
        UU = JSON.parse(null !== (pU = (0, DU.n)((0, DU.u)(), SU)) && void 0 !== pU ? pU : "null")
      } catch {
        return iU
      }
      if ("object" !== typeof UU || null === UU) return iU;
      const {
        halvedAt: aU,
        reloadSpent: EU
      } = UU;
      return {
        halvedAt: "number" === typeof aU && Number.isFinite(aU) ? aU : null,
        reloadSpent: !0 === EU
      }
    }

    function eU() {
      return null !== jU().halvedAt
    }

    function QU(UU) {
      const pU = (0, DU.u)(),
        aU = JSON.stringify(UU);
      try {
        null === pU || void 0 === pU || pU.setItem(SU, aU)
      } catch {
        return !1
      }
      return (0, DU.n)(pU, SU) === aU
    }

    function tU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aU = jU();
      return null === aU.halvedAt ? QU({
        halvedAt: UU,
        reloadSpent: pU
      }) ? (YU = null, uU = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : aU.reloadSpent ? "spent" : QU({
        ...aU,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function JU() {
      return uU ??= LU(), uU
    }

    function yU() {
      var UU;
      return (null !== (UU = uU) && void 0 !== UU ? UU : LU()).basis
    }

    function kU(UU, pU) {
      return UU.setChunkCap(pU.chunkCap)
    }
  },
  42798: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      h: () => dU,
      i: () => DU,
      k: () => hU
    });
    var EU = aU(42514);
    const cU = 216 * EU.e,
      XU = 92 * EU.b,
      dU = 64 * EU.e,
      HU = 136 * EU.e,
      sU = 16 * EU.e;

    function hU() {
      var UU, pU;
      return null !== (UU = null === (pU = performance.memory) || void 0 === pU ? void 0 : pU.pC) && void 0 !== UU ? UU : null
    }

    function DU(UU) {
      return "floor" === UU ? HU : dU
    }
    class vU {
      constructor(UU, pU) {
        this.budgetBytes = UU, this.reads = pU, this.estimate = null, this.shedAt = null
      }
      read(UU) {
        var pU;
        const aU = this.reads.storedChunks(),
          EU = this.reads.gpuBytes(),
          dU = Math.max(null !== (pU = this.reads.jsHeapBytes()) && void 0 !== pU ? pU : 0, this.reads.jsHeapFloorBytes),
          HU = cU + UU + dU + EU + aU * XU;
        this.estimate = {
          wasmBytes: UU,
          jsHeapBytes: dU,
          gpuBytes: EU,
          storedChunks: aU,
          totalBytes: HU
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: UU,
          budgetBytes: pU,
          shedAt: aU
        } = this;
        return !(null === UU || null === pU || UU.totalBytes < pU || null !== aU && UU.totalBytes < aU + sU) && (this.shedAt = UU.totalBytes, !0)
      }
      describe() {
        const {
          estimate: UU,
          budgetBytes: pU
        } = this;
        return null === UU ? null : `estimate ${(0,EU.i)(UU.totalBytes)} MiB of budget ${null===pU?"none":(0,EU.i)(pU)}: wasm ${(0,EU.i)(UU.wasmBytes)} js ${(0,EU.i)(UU.jsHeapBytes)} gpu ${(0,EU.i)(UU.gpuBytes)} chunks ${UU.storedChunks}`
      }
      snapshot() {
        const {
          estimate: UU,
          budgetBytes: pU
        } = this;
        return {
          ...null === UU ? {} : {
            footprintMiB: Number((0, EU.i)(UU.totalBytes)),
            footprintJsMiB: Number((0, EU.i)(UU.jsHeapBytes)),
            gpuMiB: Number((0, EU.i)(UU.gpuBytes)),
            storedChunks: UU.storedChunks
          },
          footprintBudgetMiB: null === pU ? -1 : Number((0, EU.i)(pU))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);