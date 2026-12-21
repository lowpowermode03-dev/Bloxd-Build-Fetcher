export const id = 303;
export const ids = [303];
export const modules = {
  41325: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => iE,
      f: () => kE,
      j: () => YE,
      l: () => VE,
      o: () => xE,
      p: () => nE,
      s: () => GE
    });
    var uE = XE(939),
      OE = XE(129),
      pE = XE(848),
      lE = XE(992),
      UE = XE(5960),
      DE = XE(6865),
      qE = XE(1244),
      CE = XE(1676),
      IE = XE(6873),
      cE = XE(3109),
      LE = XE(6887),
      ME = XE(41332),
      eE = XE(41334),
      AE = XE(41340);
    const PE = 1048576,
      oE = 1024 * PE,
      JE = 400 * PE,
      TE = 147456,
      yE = .5,
      bE = 2048,
      HE = 1.5 * oE,
      hE = 768 * PE,
      jE = 560 * PE;

    function zE(EE, mE) {
      const {
        os: XE,
        deviceMemory: uE
      } = EE;
      if (EE.oldIosLowMem) return {
        footprintBytes: jE,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === XE) switch ((0, lE.e)(EE)) {
        case "ipad_m":
          return {
            footprintBytes: SE(ME.d, mE), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: hE, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: HE, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: hE, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof uE && Number.isFinite(uE) && uE > 0 ? {
        footprintBytes: uE * oE * yE,
        basis: `memory-${uE}`,
        namesLimit: !0
      } : "android" === XE ? {
        footprintBytes: hE,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: SE(ME.l, mE),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function QE(EE) {
      var mE;
      return JE + (0, eE.l)(null !== (mE = EE.jsFloor) && void 0 !== mE ? mE : null) - eE.i
    }

    function SE(EE) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE) + EE * TE
    }

    function iE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gE(),
        mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.siteUsed;
      if ("android" !== EE.os || "mobileAndroid" === mE) return !0;
      const {
        footprintBytes: XE,
        basis: uE
      } = zE(EE, QE(EE));
      return "android" === uE || XE > 2 * oE
    }

    function sE(EE, mE) {
      const XE = Math.min(EE, SE(ME.d, mE));
      return mE + Math.max(0, XE - mE) / 2
    }

    function RE(EE, mE, XE) {
      var OE, pE, lE, DE, qE;
      let CE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const cE = QE(EE);
      let {
        footprintBytes: eE,
        basis: AE,
        namesLimit: PE
      } = zE(EE, cE);
      XE && (eE = sE(eE, cE), AE += "+killed", PE = !0), null !== mE && SE(mE, cE) < eE && (eE = SE(mE, cE), AE += "+learned", PE = !0), AE += (0, LE.A)(null !== (OE = EE.x32) && void 0 !== OE ? OE : null) + (0, IE.i)(null !== (pE = EE.lowRam) && void 0 !== pE ? pE : null) + (0, UE.h)(null !== (lE = EE.jsFloor) && void 0 !== lE ? lE : null), "fix" === EE.x32 && SE(bE, cE) < eE && (eE = SE(bE, cE), PE = !0), CE && (eE = sE(eE, cE), AE += "+refused", PE = !0);
      const oE = function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE;
          const XE = Math.floor((EE - mE) / TE);
          return Math.min(ME.d, Math.max(ME.i, XE))
        }(eE, cE),
        yE = PE && oE < ME.d ? Math.min(oE, ME.g) : oE,
        HE = (0, ME.r)(yE);
      return {
        footprintBytes: eE,
        shedFootprintBytes: PE ? Math.max(eE, SE(yE, cE)) : null,
        chunkCap: yE,
        maxHorizDistance: null !== (DE = null === HE || void 0 === HE ? void 0 : HE.horizontal) && void 0 !== DE ? DE : uE.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (qE = null === HE || void 0 === HE ? void 0 : HE.vertical) && void 0 !== qE ? qE : uE.f.maxChunkVertAddDistance,
        basis: AE
      }
    }
    let BE = null,
      fE = null,
      KE = null;

    function gE() {
      var EE, mE, XE;
      return BE ??= {
        os: (0, OE.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, lE.g)(),
        oldIosLowMem: (0, cE.g)()
      }, {
        ...BE,
        x32: null !== (EE = (0, LE.z)()) && void 0 !== EE ? EE : void 0,
        lowRam: null !== (mE = (0, IE.f)()) && void 0 !== mE ? mE : void 0,
        jsFloor: null !== (XE = (0, UE.d)()) && void 0 !== XE ? XE : void 0
      }
    }

    function WE() {
      return RE(gE(), (0, DE.h)(), (0, qE.S)("wasm").length > 0, GE())
    }

    function xE() {
      return KE ??= (0, AE.j)(RE(gE(), null, !1, GE()).chunkCap), KE
    }
    const NE = "wasmMemoryRecord",
      FE = {
        halvedAt: null,
        reloadSpent: !1
      };

    function wE() {
      let EE = null;
      try {
        var mE;
        EE = JSON.parse(null !== (mE = (0, CE.t)((0, CE.B)(), NE)) && void 0 !== mE ? mE : "null")
      } catch {
        return FE
      }
      if ("object" !== typeof EE || null === EE) return FE;
      const {
        halvedAt: XE,
        reloadSpent: uE
      } = EE;
      return {
        halvedAt: "number" === typeof XE && Number.isFinite(XE) ? XE : null,
        reloadSpent: !0 === uE
      }
    }

    function GE() {
      return null !== wE().halvedAt
    }

    function vE(EE) {
      const mE = (0, CE.B)(),
        XE = JSON.stringify(EE);
      try {
        null === mE || void 0 === mE || mE.setItem(NE, XE)
      } catch {
        return !1
      }
      return (0, CE.t)(mE, NE) === XE
    }

    function nE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const XE = wE();
      return null === XE.halvedAt ? vE({
        halvedAt: EE,
        reloadSpent: mE
      }) ? (KE = null, fE = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : XE.reloadSpent ? "spent" : vE({
        ...XE,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function VE() {
      return fE ??= WE(), fE
    }

    function YE() {
      var EE;
      return (null !== (EE = fE) && void 0 !== EE ? EE : WE()).basis
    }

    function kE(EE, mE) {
      return EE.setChunkCap(mE.chunkCap)
    }
  },
  41334: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      i: () => lE,
      l: () => CE,
      p: () => qE
    });
    var uE = XE(41090);
    const OE = 216 * uE.f,
      pE = 92 * uE.e,
      lE = 64 * uE.f,
      UE = 136 * uE.f,
      DE = 16 * uE.f;

    function qE() {
      var EE, mE;
      return null !== (EE = null === (mE = performance.memory) || void 0 === mE ? void 0 : mE.Uy) && void 0 !== EE ? EE : null
    }

    function CE(EE) {
      return "floor" === EE ? UE : lE
    }
    class IE {
      constructor(EE, mE) {
        this.budgetBytes = EE, this.reads = mE, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(EE) {
        var mE, XE;
        const uE = this.reads.storedChunks(),
          lE = this.reads.gpuBytes(),
          UE = Math.max(null !== (mE = this.reads.jsHeapBytes()) && void 0 !== mE ? mE : 0, this.reads.jsHeapFloorBytes),
          DE = OE + EE + UE + lE + uE * pE;
        this.estimate = {
          wasmBytes: EE,
          jsHeapBytes: UE,
          gpuBytes: lE,
          storedChunks: uE,
          totalBytes: DE
        }, this.peak = Math.max(null !== (XE = this.peak) && void 0 !== XE ? XE : 0, DE)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: EE,
          budgetBytes: mE,
          shedAt: XE
        } = this;
        return !(null === EE || null === mE || EE.totalBytes < mE || null !== XE && EE.totalBytes < XE + DE) && (this.shedAt = EE.totalBytes, !0)
      }
      describe() {
        const {
          estimate: EE,
          budgetBytes: mE
        } = this;
        return null === EE ? null : `estimate ${(0,uE.h)(EE.totalBytes)} MiB of budget ${null===mE?"none":(0,uE.h)(mE)}: wasm ${(0,uE.h)(EE.wasmBytes)} js ${(0,uE.h)(EE.jsHeapBytes)} gpu ${(0,uE.h)(EE.gpuBytes)} chunks ${EE.storedChunks}`
      }
      snapshot() {
        const {
          estimate: EE,
          budgetBytes: mE
        } = this;
        return {
          ...null === EE ? {} : {
            footprintMiB: Number((0, uE.h)(EE.totalBytes)),
            footprintJsMiB: Number((0, uE.h)(EE.jsHeapBytes)),
            gpuMiB: Number((0, uE.h)(EE.gpuBytes)),
            storedChunks: EE.storedChunks
          },
          footprintBudgetMiB: null === mE ? -1 : Number((0, uE.h)(mE))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);