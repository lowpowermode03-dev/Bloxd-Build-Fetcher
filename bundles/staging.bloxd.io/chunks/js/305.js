export const id = 305;
export const ids = [305];
export const modules = {
  42027: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      e: () => aK,
      h: () => AK
    });
    const pK = 1024,
      aK = 1024 * pK;

    function AK(KK) {
      return (KK / aK).toFixed(1)
    }
  },
  42260: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => CK,
      e: () => GK,
      f: () => TK,
      g: () => mK,
      h: () => oK,
      l: () => SK,
      n: () => yK
    });
    var pK = iK(866),
      aK = iK(96),
      AK = iK(775),
      XK = iK(923),
      VK = iK(6549),
      rK = iK(7538),
      QK = iK(1190),
      WK = iK(1635),
      UK = iK(7540),
      vK = iK(3299),
      sK = iK(7553),
      jK = iK(42266),
      tK = iK(42274),
      RK = iK(42279);
    const cK = 1048576,
      PK = 1024 * cK,
      uK = 400 * cK,
      YK = 147456,
      qK = .5,
      gK = 2048,
      IK = 1.5 * PK,
      LK = 768 * cK,
      HK = 560 * cK;

    function hK(KK, wK) {
      const {
        os: iK,
        deviceMemory: pK
      } = KK;
      if (KK.oldIosLowMem) return {
        footprintBytes: HK,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === iK) switch ((0, XK.h)(KK)) {
        case "ipad_m":
          return {
            footprintBytes: bK(jK.e, wK), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: LK, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: IK, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: LK, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof pK && Number.isFinite(pK) && pK > 0 ? {
        footprintBytes: pK * PK * qK,
        basis: `memory-${pK}`,
        namesLimit: !0
      } : "android" === iK ? {
        footprintBytes: LK,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: bK(jK.m, wK),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function NK(KK) {
      var wK;
      return uK + (0, tK.i)(null !== (wK = KK.jsFloor) && void 0 !== wK ? wK : null) - tK.g
    }

    function bK(KK) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uK) + KK * YK
    }

    function CK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fK(),
        wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AK.siteUsed;
      if ("android" !== KK.os || "mobileAndroid" === wK) return !0;
      const {
        footprintBytes: iK,
        basis: pK
      } = hK(KK, NK(KK));
      return "android" === pK || iK > 2 * PK
    }

    function DK(KK, wK) {
      const iK = Math.min(KK, bK(jK.e, wK));
      return wK + Math.max(0, iK - wK) / 2
    }

    function JK(KK, wK, iK) {
      var aK, AK, XK, rK, QK;
      let WK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const vK = NK(KK);
      let {
        footprintBytes: tK,
        basis: RK,
        namesLimit: cK
      } = hK(KK, vK);
      iK && (tK = DK(tK, vK), RK += "+killed", cK = !0), null !== wK && bK(wK, vK) < tK && (tK = bK(wK, vK), RK += "+learned", cK = !0), RK += (0, sK.C)(null !== (aK = KK.x32) && void 0 !== aK ? aK : null) + (0, UK.h)(null !== (AK = KK.lowRam) && void 0 !== AK ? AK : null) + (0, VK.d)(null !== (XK = KK.jsFloor) && void 0 !== XK ? XK : null), "fix" === KK.x32 && bK(gK, vK) < tK && (tK = bK(gK, vK), cK = !0), WK && (tK = DK(tK, vK), RK += "+refused", cK = !0);
      const PK = function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uK;
          const iK = Math.floor((KK - wK) / YK);
          return Math.min(jK.e, Math.max(jK.j, iK))
        }(tK, vK),
        qK = cK && PK < jK.e ? Math.min(PK, jK.f) : PK,
        IK = (0, jK.q)(qK);
      return {
        footprintBytes: tK,
        shedFootprintBytes: cK ? Math.max(tK, bK(qK, vK)) : null,
        chunkCap: qK,
        maxHorizDistance: null !== (rK = null === IK || void 0 === IK ? void 0 : IK.horizontal) && void 0 !== rK ? rK : pK.k.maxChunkHorizAddDistance,
        maxVertDistance: null !== (QK = null === IK || void 0 === IK ? void 0 : IK.vertical) && void 0 !== QK ? QK : pK.k.maxChunkVertAddDistance,
        basis: RK
      }
    }
    let MK = null,
      OK = null,
      dK = null;

    function fK() {
      var KK, wK, iK;
      return MK ??= {
        os: (0, aK.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, XK.j)(),
        oldIosLowMem: (0, vK.j)()
      }, {
        ...MK,
        x32: null !== (KK = (0, sK.y)()) && void 0 !== KK ? KK : void 0,
        lowRam: null !== (wK = (0, UK.g)()) && void 0 !== wK ? wK : void 0,
        jsFloor: null !== (iK = (0, VK.b)()) && void 0 !== iK ? iK : void 0
      }
    }

    function eK() {
      return JK(fK(), (0, rK.g)(), (0, QK.V)("wasm").length > 0, yK())
    }

    function oK() {
      return dK ??= (0, RK.f)(JK(fK(), null, !1, yK()).chunkCap), dK
    }
    const FK = "wasmMemoryRecord",
      ZK = {
        halvedAt: null,
        reloadSpent: !1
      };

    function xK() {
      let KK = null;
      try {
        var wK;
        KK = JSON.parse(null !== (wK = (0, WK.m)((0, WK.w)(), FK)) && void 0 !== wK ? wK : "null")
      } catch {
        return ZK
      }
      if ("object" !== typeof KK || null === KK) return ZK;
      const {
        halvedAt: iK,
        reloadSpent: pK
      } = KK;
      return {
        halvedAt: "number" === typeof iK && Number.isFinite(iK) ? iK : null,
        reloadSpent: !0 === pK
      }
    }

    function yK() {
      return null !== xK().halvedAt
    }

    function zK(KK) {
      const wK = (0, WK.w)(),
        iK = JSON.stringify(KK);
      try {
        null === wK || void 0 === wK || wK.setItem(FK, iK)
      } catch {
        return !1
      }
      return (0, WK.m)(wK, FK) === iK
    }

    function SK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const iK = xK();
      return null === iK.halvedAt ? zK({
        halvedAt: KK,
        reloadSpent: wK
      }) ? (dK = null, OK = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : iK.reloadSpent ? "spent" : zK({
        ...iK,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function mK() {
      return OK ??= eK(), OK
    }

    function TK() {
      var KK;
      return (null !== (KK = OK) && void 0 !== KK ? KK : eK()).basis
    }

    function GK(KK, wK) {
      return KK.setChunkCap(wK.chunkCap)
    }
  },
  42274: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => UK,
      g: () => XK,
      i: () => WK,
      j: () => QK
    });
    var pK = iK(42027);
    const aK = 216 * pK.e,
      AK = 92 * pK.d,
      XK = 64 * pK.e,
      VK = 136 * pK.e,
      rK = 16 * pK.e;

    function QK() {
      var KK, wK;
      return null !== (KK = null === (wK = performance.memory) || void 0 === wK ? void 0 : wK.oq) && void 0 !== KK ? KK : null
    }

    function WK(KK) {
      return "floor" === KK ? VK : XK
    }
    class UK {
      constructor(KK, wK) {
        this.budgetBytes = KK, this.reads = wK, this.estimate = null, this.shedAt = null
      }
      read(KK) {
        var wK;
        const iK = this.reads.storedChunks(),
          pK = this.reads.gpuBytes(),
          XK = Math.max(null !== (wK = this.reads.jsHeapBytes()) && void 0 !== wK ? wK : 0, this.reads.jsHeapFloorBytes),
          VK = aK + KK + XK + pK + iK * AK;
        this.estimate = {
          wasmBytes: KK,
          jsHeapBytes: XK,
          gpuBytes: pK,
          storedChunks: iK,
          totalBytes: VK
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: KK,
          budgetBytes: wK,
          shedAt: iK
        } = this;
        return !(null === KK || null === wK || KK.totalBytes < wK || null !== iK && KK.totalBytes < iK + rK) && (this.shedAt = KK.totalBytes, !0)
      }
      describe() {
        const {
          estimate: KK,
          budgetBytes: wK
        } = this;
        return null === KK ? null : `estimate ${(0,pK.h)(KK.totalBytes)} MiB of budget ${null===wK?"none":(0,pK.h)(wK)}: wasm ${(0,pK.h)(KK.wasmBytes)} js ${(0,pK.h)(KK.jsHeapBytes)} gpu ${(0,pK.h)(KK.gpuBytes)} chunks ${KK.storedChunks}`
      }
      snapshot() {
        const {
          estimate: KK,
          budgetBytes: wK
        } = this;
        return {
          ...null === KK ? {} : {
            footprintMiB: Number((0, pK.h)(KK.totalBytes)),
            footprintJsMiB: Number((0, pK.h)(KK.jsHeapBytes)),
            gpuMiB: Number((0, pK.h)(KK.gpuBytes)),
            storedChunks: KK.storedChunks
          },
          footprintBudgetMiB: null === wK ? -1 : Number((0, pK.h)(wK))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);