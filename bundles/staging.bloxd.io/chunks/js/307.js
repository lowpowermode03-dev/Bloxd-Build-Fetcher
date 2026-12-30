export const id = 307;
export const ids = [307];
export const modules = {
  42308: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => mD,
      g: () => kD
    });
    const cD = 1024,
      mD = 1024 * cD;

    function kD(DD) {
      return (DD / mD).toFixed(1)
    }
  },
  42564: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => KD,
      f: () => YD,
      h: () => hD,
      j: () => lD,
      k: () => XD,
      o: () => fD,
      q: () => iD
    });
    var cD = aD(879),
      mD = aD(104),
      kD = aD(806),
      TD = aD(938),
      vD = aD(6593),
      nD = aD(7590),
      sD = aD(1250),
      ID = aD(1671),
      uD = aD(7594),
      yD = aD(3301),
      SD = aD(7599),
      CD = aD(42569),
      FD = aD(42572),
      jD = aD(42580);
    const VD = 1048576,
      eD = 1024 * VD,
      bD = 400 * VD,
      WD = 147456,
      wD = .5,
      MD = 1.5 * eD,
      AD = 768 * VD,
      PD = 560 * VD;

    function ND(DD, ED) {
      const {
        os: aD,
        deviceMemory: cD
      } = DD;
      if (DD.oldIosLowMem) return {
        footprintBytes: PD,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === aD) switch ((0, TD.e)(DD)) {
        case "ipad_m":
          return {
            footprintBytes: tD(CD.d, ED), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: AD, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: MD, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: AD, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof cD && Number.isFinite(cD) && cD > 0 ? {
        footprintBytes: cD * eD * wD,
        basis: `memory-${cD}`,
        namesLimit: !0
      } : "android" === aD ? {
        footprintBytes: AD,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: tD(CD.l, ED),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function GD(DD) {
      var ED;
      return bD + (0, FD.g)(null !== (ED = DD.jsFloor) && void 0 !== ED ? ED : null) - FD.f
    }

    function tD(DD) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bD) + DD * WD
    }

    function KD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JD(),
        ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.siteUsed;
      if ("android" !== DD.os || "mobileAndroid" === ED) return !0;
      const {
        footprintBytes: aD,
        basis: cD
      } = ND(DD, GD(DD));
      return "android" === cD || aD > 2 * eD
    }

    function HD(DD, ED) {
      const aD = Math.min(DD, tD(CD.d, ED));
      return ED + Math.max(0, aD - ED) / 2
    }

    function QD(DD, ED, aD) {
      var mD, kD, TD, nD;
      let sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ID = GD(DD);
      let {
        footprintBytes: yD,
        basis: FD,
        namesLimit: jD
      } = ND(DD, ID);
      aD && (yD = HD(yD, ID), FD += "+killed", jD = !0), null !== ED && tD(ED, ID) < yD && (yD = tD(ED, ID), FD += "+learned", jD = !0), FD += (DD.x32 ? `+${SD.e}` : "") + (0, uD.f)(null !== (mD = DD.lowRam) && void 0 !== mD ? mD : null) + (0, vD.f)(null !== (kD = DD.jsFloor) && void 0 !== kD ? kD : null), sD && (yD = HD(yD, ID), FD += "+refused", jD = !0);
      const VD = function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bD;
          const aD = Math.floor((DD - ED) / WD);
          return Math.min(CD.d, Math.max(CD.h, aD))
        }(yD, ID),
        eD = jD && VD < CD.d ? Math.min(VD, CD.g) : VD,
        wD = (0, CD.n)(eD);
      return {
        footprintBytes: yD,
        shedFootprintBytes: jD ? Math.max(yD, tD(eD, ID)) : null,
        chunkCap: eD,
        maxHorizDistance: null !== (TD = null === wD || void 0 === wD ? void 0 : wD.horizontal) && void 0 !== TD ? TD : cD.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (nD = null === wD || void 0 === wD ? void 0 : wD.vertical) && void 0 !== nD ? nD : cD.f.maxChunkVertAddDistance,
        basis: FD
      }
    }
    let rD = null,
      qD = null,
      BD = null;

    function JD() {
      var DD, ED;
      return rD ??= {
        os: (0, mD.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, TD.f)(),
        oldIosLowMem: (0, yD.j)()
      }, {
        ...rD,
        x32: (0, SD.r)(),
        lowRam: null !== (DD = (0, uD.d)()) && void 0 !== DD ? DD : void 0,
        jsFloor: null !== (ED = (0, vD.b)()) && void 0 !== ED ? ED : void 0
      }
    }

    function RD() {
      return QD(JD(), (0, nD.f)(), (0, sD.Y)("wasm").length > 0, iD())
    }

    function XD() {
      return BD ??= (0, jD.j)(QD(JD(), null, !1, iD()).chunkCap), BD
    }
    const oD = "wasmMemoryRecord",
      LD = {
        halvedAt: null,
        reloadSpent: !1
      };

    function xD() {
      let DD = null;
      try {
        var ED;
        DD = JSON.parse(null !== (ED = (0, ID.t)((0, ID.w)(), oD)) && void 0 !== ED ? ED : "null")
      } catch {
        return LD
      }
      if ("object" !== typeof DD || null === DD) return LD;
      const {
        halvedAt: aD,
        reloadSpent: cD
      } = DD;
      return {
        halvedAt: "number" === typeof aD && Number.isFinite(aD) ? aD : null,
        reloadSpent: !0 === cD
      }
    }

    function iD() {
      return null !== xD().halvedAt
    }

    function zD(DD) {
      const ED = (0, ID.w)(),
        aD = JSON.stringify(DD);
      try {
        null === ED || void 0 === ED || ED.setItem(oD, aD)
      } catch {
        return !1
      }
      return (0, ID.t)(ED, oD) === aD
    }

    function fD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const aD = xD();
      return null === aD.halvedAt ? zD({
        halvedAt: DD,
        reloadSpent: ED
      }) ? (BD = null, qD = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : aD.reloadSpent ? "spent" : zD({
        ...aD,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function lD() {
      return qD ??= RD(), qD
    }

    function hD() {
      var DD;
      return (null !== (DD = qD) && void 0 !== DD ? DD : RD()).basis
    }

    function YD(DD, ED) {
      return DD.setChunkCap(ED.chunkCap)
    }
  },
  42572: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD,
      f: () => TD,
      g: () => ID,
      j: () => sD
    });
    var cD = aD(42308);
    const mD = 216 * cD.e,
      kD = 92 * cD.b,
      TD = 64 * cD.e,
      vD = 136 * cD.e,
      nD = 16 * cD.e;

    function sD() {
      var DD, ED;
      return null !== (DD = null === (ED = performance.memory) || void 0 === ED ? void 0 : ED.vW) && void 0 !== DD ? DD : null
    }

    function ID(DD) {
      return "floor" === DD ? vD : TD
    }
    class uD {
      constructor(DD, ED) {
        this.budgetBytes = DD, this.reads = ED, this.estimate = null, this.shedAt = null
      }
      read(DD) {
        var ED;
        const aD = this.reads.storedChunks(),
          cD = this.reads.gpuBytes(),
          TD = Math.max(null !== (ED = this.reads.jsHeapBytes()) && void 0 !== ED ? ED : 0, this.reads.jsHeapFloorBytes),
          vD = mD + DD + TD + cD + aD * kD;
        this.estimate = {
          wasmBytes: DD,
          jsHeapBytes: TD,
          gpuBytes: cD,
          storedChunks: aD,
          totalBytes: vD
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: DD,
          budgetBytes: ED,
          shedAt: aD
        } = this;
        return !(null === DD || null === ED || DD.totalBytes < ED || null !== aD && DD.totalBytes < aD + nD) && (this.shedAt = DD.totalBytes, !0)
      }
      describe() {
        const {
          estimate: DD,
          budgetBytes: ED
        } = this;
        return null === DD ? null : `estimate ${(0,cD.g)(DD.totalBytes)} MiB of budget ${null===ED?"none":(0,cD.g)(ED)}: wasm ${(0,cD.g)(DD.wasmBytes)} js ${(0,cD.g)(DD.jsHeapBytes)} gpu ${(0,cD.g)(DD.gpuBytes)} chunks ${DD.storedChunks}`
      }
      snapshot() {
        const {
          estimate: DD,
          budgetBytes: ED
        } = this;
        return {
          ...null === DD ? {} : {
            footprintMiB: Number((0, cD.g)(DD.totalBytes)),
            footprintJsMiB: Number((0, cD.g)(DD.jsHeapBytes)),
            gpuMiB: Number((0, cD.g)(DD.gpuBytes)),
            storedChunks: DD.storedChunks
          },
          footprintBudgetMiB: null === ED ? -1 : Number((0, cD.g)(ED))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);