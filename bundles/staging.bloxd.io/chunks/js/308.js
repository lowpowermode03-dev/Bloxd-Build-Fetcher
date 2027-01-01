export const id = 308;
export const ids = [308];
export const modules = {
  42280: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      d: () => wC,
      g: () => cC
    });
    const IC = 1024,
      wC = 1024 * IC;

    function cC(CC) {
      return (CC / wC).toFixed(1)
    }
  },
  42531: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => xC,
      i: () => jC,
      j: () => sC,
      l: () => eC,
      n: () => hC,
      r: () => lC,
      u: () => mC
    });
    var IC = zC(990),
      wC = zC(119),
      cC = zC(921),
      gC = zC(1037),
      yC = zC(6720),
      kC = zC(7706),
      GC = zC(1310),
      vC = zC(1719),
      pC = zC(7712),
      nC = zC(3357),
      MC = zC(7717),
      NC = zC(42540),
      iC = zC(42549),
      tC = zC(42551);
    const JC = 1048576,
      fC = 1024 * JC,
      UC = 400 * JC,
      SC = 147456,
      PC = .5,
      WC = 1.5 * fC,
      VC = 768 * JC,
      aC = 560 * JC;

    function HC(CC, FC) {
      const {
        os: zC,
        deviceMemory: IC
      } = CC;
      if (CC.oldIosLowMem) return {
        footprintBytes: aC,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === zC) switch ((0, gC.g)(CC)) {
        case "ipad_m":
          return {
            footprintBytes: OC(NC.c, FC), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: VC, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: WC, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: VC, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof IC && Number.isFinite(IC) && IC > 0 ? {
        footprintBytes: IC * fC * PC,
        basis: `memory-${IC}`,
        namesLimit: !0
      } : "android" === zC ? {
        footprintBytes: VC,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: OC(NC.k, FC),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function RC(CC) {
      var FC;
      return UC + (0, iC.g)(null !== (FC = CC.jsFloor) && void 0 !== FC ? FC : null) - iC.e
    }

    function OC(CC) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UC) + CC * SC
    }

    function bC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UC;
      const zC = Math.floor((CC - FC) / SC);
      return Math.min(NC.c, Math.max(NC.g, zC))
    }

    function xC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qC(),
        FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cC.siteUsed;
      if ("android" !== CC.os || "mobileAndroid" === FC) return !0;
      const {
        footprintBytes: zC,
        basis: IC
      } = HC(CC, RC(CC));
      return "android" === IC || zC > 2 * fC
    }

    function ZC(CC, FC) {
      const zC = Math.min(CC, OC(NC.c, FC));
      return FC + Math.max(0, zC - FC) / 2
    }

    function EC(CC, FC, zC) {
      var wC, cC, gC, kC;
      let GC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const vC = RC(CC);
      let {
        footprintBytes: nC,
        basis: iC,
        namesLimit: tC
      } = HC(CC, vC);
      zC && (nC = ZC(nC, vC), iC += "+killed", tC = !0), null !== FC && OC(FC, vC) < nC && (nC = OC(FC, vC), iC += "+learned", tC = !0), iC += (CC.x32 ? `+${MC.e}` : "") + (0, pC.h)(null !== (wC = CC.lowRam) && void 0 !== wC ? wC : null) + (0, yC.f)(null !== (cC = CC.jsFloor) && void 0 !== cC ? cC : null), GC && (nC = ZC(nC, vC), iC += "+refused", tC = !0);
      const JC = bC(nC, vC),
        fC = tC && JC < NC.c ? Math.min(JC, NC.d) : JC,
        UC = (0, NC.p)(fC);
      return {
        footprintBytes: nC,
        shedFootprintBytes: tC ? Math.max(nC, OC(fC, vC)) : null,
        chunkCap: fC,
        maxHorizDistance: null !== (gC = null === UC || void 0 === UC ? void 0 : UC.horizontal) && void 0 !== gC ? gC : IC.j.maxChunkHorizAddDistance,
        maxVertDistance: null !== (kC = null === UC || void 0 === UC ? void 0 : UC.vertical) && void 0 !== kC ? kC : IC.j.maxChunkVertAddDistance,
        basis: iC
      }
    }
    let QC = null,
      DC = null,
      uC = null;

    function qC() {
      var CC, FC;
      return QC ??= {
        os: (0, wC.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, gC.h)(),
        oldIosLowMem: (0, nC.f)()
      }, {
        ...QC,
        x32: (0, MC.t)(),
        lowRam: null !== (CC = (0, pC.d)()) && void 0 !== CC ? CC : void 0,
        jsFloor: null !== (FC = (0, yC.e)()) && void 0 !== FC ? FC : void 0
      }
    }

    function dC() {
      return EC(qC(), (0, kC.h)(), (0, GC.X)("wasm").length > 0, mC())
    }

    function hC() {
      return uC ??= (0, tC.m)(EC(qC(), null, !1, mC()).chunkCap), uC
    }
    const TC = "wasmMemoryRecord",
      BC = {
        halvedAt: null,
        reloadSpent: !1
      };

    function XC() {
      let CC = null;
      try {
        var FC;
        CC = JSON.parse(null !== (FC = (0, vC.o)((0, vC.w)(), TC)) && void 0 !== FC ? FC : "null")
      } catch {
        return BC
      }
      if ("object" !== typeof CC || null === CC) return BC;
      const {
        halvedAt: zC,
        reloadSpent: IC
      } = CC;
      return {
        halvedAt: "number" === typeof zC && Number.isFinite(zC) ? zC : null,
        reloadSpent: !0 === IC
      }
    }

    function mC() {
      return null !== XC().halvedAt
    }

    function LC(CC) {
      const FC = (0, vC.w)(),
        zC = JSON.stringify(CC);
      try {
        null === FC || void 0 === FC || FC.setItem(TC, zC)
      } catch {
        return !1
      }
      return (0, vC.o)(FC, TC) === zC
    }

    function lC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const zC = XC();
      return null === zC.halvedAt ? LC({
        halvedAt: CC,
        reloadSpent: FC
      }) ? (uC = null, DC = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : zC.reloadSpent ? "spent" : LC({
        ...zC,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function eC() {
      return DC ??= dC(), DC
    }

    function sC() {
      var CC;
      return (null !== (CC = DC) && void 0 !== CC ? CC : dC()).basis
    }

    function jC(CC, FC) {
      return CC.setChunkCap(FC.chunkCap)
    }
  },
  42549: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => pC,
      e: () => gC,
      g: () => vC,
      k: () => GC
    });
    var IC = zC(42280);
    const wC = 216 * IC.d,
      cC = 92 * IC.b,
      gC = 64 * IC.d,
      yC = 136 * IC.d,
      kC = 16 * IC.d;

    function GC() {
      var CC, FC;
      return null !== (CC = null === (FC = performance.memory) || void 0 === FC ? void 0 : FC.rU) && void 0 !== CC ? CC : null
    }

    function vC(CC) {
      return "floor" === CC ? yC : gC
    }
    class pC {
      constructor(CC, FC) {
        this.budgetBytes = CC, this.reads = FC, this.estimate = null, this.shedAt = null
      }
      read(CC) {
        var FC;
        const zC = this.reads.storedChunks(),
          IC = this.reads.gpuBytes(),
          gC = Math.max(null !== (FC = this.reads.jsHeapBytes()) && void 0 !== FC ? FC : 0, this.reads.jsHeapFloorBytes),
          yC = wC + CC + gC + IC + zC * cC;
        this.estimate = {
          wasmBytes: CC,
          jsHeapBytes: gC,
          gpuBytes: IC,
          storedChunks: zC,
          totalBytes: yC
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: CC,
          budgetBytes: FC,
          shedAt: zC
        } = this;
        return !(null === CC || null === FC || CC.totalBytes < FC || null !== zC && CC.totalBytes < zC + kC) && (this.shedAt = CC.totalBytes, !0)
      }
      describe() {
        const {
          estimate: CC,
          budgetBytes: FC
        } = this;
        return null === CC ? null : `estimate ${(0,IC.g)(CC.totalBytes)} MiB of budget ${null===FC?"none":(0,IC.g)(FC)}: wasm ${(0,IC.g)(CC.wasmBytes)} js ${(0,IC.g)(CC.jsHeapBytes)} gpu ${(0,IC.g)(CC.gpuBytes)} chunks ${CC.storedChunks}`
      }
      snapshot() {
        const {
          estimate: CC,
          budgetBytes: FC
        } = this;
        return {
          ...null === CC ? {} : {
            footprintMiB: Number((0, IC.g)(CC.totalBytes)),
            footprintJsMiB: Number((0, IC.g)(CC.jsHeapBytes)),
            gpuMiB: Number((0, IC.g)(CC.gpuBytes)),
            storedChunks: CC.storedChunks
          },
          footprintBudgetMiB: null === FC ? -1 : Number((0, IC.g)(FC))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);