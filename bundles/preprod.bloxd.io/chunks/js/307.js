export const id = 307;
export const ids = [307];
export const modules = {
  41929: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Xm,
      l: () => Om
    });
    const am = 1024,
      Xm = 1024 * am;

    function Om(mm) {
      return (mm / Xm).toFixed(1)
    }
  },
  42204: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => dm,
      g: () => qm,
      j: () => jm,
      m: () => Wm,
      o: () => Im,
      p: () => im,
      s: () => lm
    });
    var am = Qm(898),
      Xm = Qm(89),
      Om = Qm(822),
      nm = Qm(950),
      gm = Qm(6602),
      Ym = Qm(7523),
      cm = Qm(1186),
      Km = Qm(1610),
      ym = Qm(7526),
      em = Qm(3265),
      Fm = Qm(7528),
      bm = Qm(42212),
      Vm = Qm(42219),
      Dm = Qm(42221);
    const um = 1048576,
      Pm = 1024 * um,
      tm = 400 * um,
      Jm = 147456,
      Am = .5,
      Zm = 1.5 * Pm,
      km = 768 * um,
      om = 560 * um;

    function Sm(mm, xm) {
      const {
        os: Qm,
        deviceMemory: am
      } = mm;
      if (mm.oldIosLowMem) return {
        footprintBytes: om,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Qm) switch ((0, nm.e)(mm)) {
        case "ipad_m":
          return {
            footprintBytes: rm(bm.e, xm), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: km, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Zm, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: km, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof am && Number.isFinite(am) && am > 0 ? {
        footprintBytes: am * Pm * Am,
        basis: `memory-${am}`,
        namesLimit: !0
      } : "android" === Qm ? {
        footprintBytes: km,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: rm(bm.j, xm),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function Tm(mm) {
      var xm;
      return tm + (0, Vm.g)(null !== (xm = mm.jsFloor) && void 0 !== xm ? xm : null) - Vm.f
    }

    function rm(mm) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tm) + mm * Jm
    }

    function dm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nm(),
        xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.siteUsed;
      if ("android" !== mm.os || "mobileAndroid" === xm) return !0;
      const {
        footprintBytes: Qm,
        basis: am
      } = Sm(mm, Tm(mm));
      return "android" === am || Qm > 2 * Pm
    }

    function sm(mm, xm) {
      const Qm = Math.min(mm, rm(bm.e, xm));
      return xm + Math.max(0, Qm - xm) / 2
    }

    function Gm(mm, xm, Qm) {
      var Xm, Om, nm, Ym;
      let cm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Km = Tm(mm);
      let {
        footprintBytes: em,
        basis: Vm,
        namesLimit: Dm
      } = Sm(mm, Km);
      Qm && (em = sm(em, Km), Vm += "+killed", Dm = !0), null !== xm && rm(xm, Km) < em && (em = rm(xm, Km), Vm += "+learned", Dm = !0), Vm += (mm.x32 ? `+${Fm.c}` : "") + (0, ym.h)(null !== (Xm = mm.lowRam) && void 0 !== Xm ? Xm : null) + (0, gm.e)(null !== (Om = mm.jsFloor) && void 0 !== Om ? Om : null), cm && (em = sm(em, Km), Vm += "+refused", Dm = !0);
      const um = function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tm;
          const Qm = Math.floor((mm - xm) / Jm);
          return Math.min(bm.e, Math.max(bm.i, Qm))
        }(em, Km),
        Pm = Dm && um < bm.e ? Math.min(um, bm.f) : um,
        Am = (0, bm.q)(Pm);
      return {
        footprintBytes: em,
        shedFootprintBytes: Dm ? Math.max(em, rm(Pm, Km)) : null,
        chunkCap: Pm,
        maxHorizDistance: null !== (nm = null === Am || void 0 === Am ? void 0 : Am.horizontal) && void 0 !== nm ? nm : am.g.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Ym = null === Am || void 0 === Am ? void 0 : Am.vertical) && void 0 !== Ym ? Ym : am.g.maxChunkVertAddDistance,
        basis: Vm
      }
    }
    let fm = null,
      hm = null,
      Um = null;

    function Nm() {
      var mm, xm;
      return fm ??= {
        os: (0, Xm.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, nm.f)(),
        oldIosLowMem: (0, em.i)()
      }, {
        ...fm,
        x32: (0, Fm.m)(),
        lowRam: null !== (mm = (0, ym.d)()) && void 0 !== mm ? mm : void 0,
        jsFloor: null !== (xm = (0, gm.b)()) && void 0 !== xm ? xm : void 0
      }
    }

    function wm() {
      return Gm(Nm(), (0, Ym.h)(), (0, cm.X)("wasm").length > 0, lm())
    }

    function Im() {
      return Um ??= (0, Dm.g)(Gm(Nm(), null, !1, lm()).chunkCap), Um
    }
    const Em = "wasmMemoryRecord",
      Bm = {
        halvedAt: null,
        reloadSpent: !1
      };

    function pm() {
      let mm = null;
      try {
        var xm;
        mm = JSON.parse(null !== (xm = (0, Km.o)((0, Km.u)(), Em)) && void 0 !== xm ? xm : "null")
      } catch {
        return Bm
      }
      if ("object" !== typeof mm || null === mm) return Bm;
      const {
        halvedAt: Qm,
        reloadSpent: am
      } = mm;
      return {
        halvedAt: "number" === typeof Qm && Number.isFinite(Qm) ? Qm : null,
        reloadSpent: !0 === am
      }
    }

    function lm() {
      return null !== pm().halvedAt
    }

    function Mm(mm) {
      const xm = (0, Km.u)(),
        Qm = JSON.stringify(mm);
      try {
        null === xm || void 0 === xm || xm.setItem(Em, Qm)
      } catch {
        return !1
      }
      return (0, Km.o)(xm, Em) === Qm
    }

    function im() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Qm = pm();
      return null === Qm.halvedAt ? Mm({
        halvedAt: mm,
        reloadSpent: xm
      }) ? (Um = null, hm = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Qm.reloadSpent ? "spent" : Mm({
        ...Qm,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Wm() {
      return hm ??= wm(), hm
    }

    function jm() {
      var mm;
      return (null !== (mm = hm) && void 0 !== mm ? mm : wm()).basis
    }

    function qm(mm, xm) {
      return mm.setChunkCap(xm.chunkCap)
    }
  },
  42219: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => ym,
      f: () => nm,
      g: () => Km,
      k: () => cm
    });
    var am = Qm(41929);
    const Xm = 216 * am.h,
      Om = 92 * am.d,
      nm = 64 * am.h,
      gm = 136 * am.h,
      Ym = 16 * am.h;

    function cm() {
      var mm, xm;
      return null !== (mm = null === (xm = performance.memory) || void 0 === xm ? void 0 : xm.iD) && void 0 !== mm ? mm : null
    }

    function Km(mm) {
      return "floor" === mm ? gm : nm
    }
    class ym {
      constructor(mm, xm) {
        this.budgetBytes = mm, this.reads = xm, this.estimate = null, this.shedAt = null
      }
      read(mm) {
        var xm;
        const Qm = this.reads.storedChunks(),
          am = this.reads.gpuBytes(),
          nm = Math.max(null !== (xm = this.reads.jsHeapBytes()) && void 0 !== xm ? xm : 0, this.reads.jsHeapFloorBytes),
          gm = Xm + mm + nm + am + Qm * Om;
        this.estimate = {
          wasmBytes: mm,
          jsHeapBytes: nm,
          gpuBytes: am,
          storedChunks: Qm,
          totalBytes: gm
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: mm,
          budgetBytes: xm,
          shedAt: Qm
        } = this;
        return !(null === mm || null === xm || mm.totalBytes < xm || null !== Qm && mm.totalBytes < Qm + Ym) && (this.shedAt = mm.totalBytes, !0)
      }
      describe() {
        const {
          estimate: mm,
          budgetBytes: xm
        } = this;
        return null === mm ? null : `estimate ${(0,am.l)(mm.totalBytes)} MiB of budget ${null===xm?"none":(0,am.l)(xm)}: wasm ${(0,am.l)(mm.wasmBytes)} js ${(0,am.l)(mm.jsHeapBytes)} gpu ${(0,am.l)(mm.gpuBytes)} chunks ${mm.storedChunks}`
      }
      snapshot() {
        const {
          estimate: mm,
          budgetBytes: xm
        } = this;
        return {
          ...null === mm ? {} : {
            footprintMiB: Number((0, am.l)(mm.totalBytes)),
            footprintJsMiB: Number((0, am.l)(mm.jsHeapBytes)),
            gpuMiB: Number((0, am.l)(mm.gpuBytes)),
            storedChunks: mm.storedChunks
          },
          footprintBudgetMiB: null === xm ? -1 : Number((0, am.l)(xm))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);