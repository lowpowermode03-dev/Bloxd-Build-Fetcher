export const id = 305;
export const ids = [305];
export const modules = {
  42335: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      e: () => xm,
      h: () => Am
    });
    const dm = 1024,
      xm = 1024 * dm;

    function Am(mm) {
      return (mm / xm).toFixed(1)
    }
  },
  42589: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Zm,
      f: () => fm,
      h: () => Om,
      l: () => Wm,
      n: () => em,
      r: () => Vm,
      t: () => ym
    });
    var dm = Um(911),
      xm = Um(92),
      Am = Um(843),
      Dm = Um(945),
      Bm = Um(6519),
      Pm = Um(7477),
      Lm = Um(1191),
      Fm = Um(1616),
      hm = Um(7479),
      bm = Um(3289),
      am = Um(7494),
      km = Um(42595),
      Rm = Um(42602),
      lm = Um(42611);
    const Im = 1048576,
      Nm = 1024 * Im,
      sm = 400 * Im,
      pm = 147456,
      Mm = .5,
      Km = 2048,
      Qm = 1.5 * Nm,
      qm = 768 * Im,
      cm = 560 * Im;

    function Xm(mm, Hm) {
      const {
        os: Um,
        deviceMemory: dm
      } = mm;
      if (mm.oldIosLowMem) return {
        footprintBytes: cm,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Um) switch ((0, Dm.c)(mm)) {
        case "ipad_m":
          return {
            footprintBytes: jm(km.c, Hm), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: qm, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Qm, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: qm, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof dm && Number.isFinite(dm) && dm > 0 ? {
        footprintBytes: dm * Nm * Mm,
        basis: `memory-${dm}`,
        namesLimit: !0
      } : "android" === Um ? {
        footprintBytes: qm,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: jm(km.f, Hm),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function tm(mm) {
      var Hm;
      return sm + (0, Rm.g)(null !== (Hm = mm.jsFloor) && void 0 !== Hm ? Hm : null) - Rm.d
    }

    function jm(mm) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sm) + mm * pm
    }

    function Zm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : um(),
        Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.siteUsed;
      if ("android" !== mm.os || "mobileAndroid" === Hm) return !0;
      const {
        footprintBytes: Um,
        basis: dm
      } = Xm(mm, tm(mm));
      return "android" === dm || Um > 2 * Nm
    }

    function Cm(mm, Hm) {
      const Um = Math.min(mm, jm(km.c, Hm));
      return Hm + Math.max(0, Um - Hm) / 2
    }

    function nm(mm, Hm, Um) {
      var xm, Am, Dm, Pm, Lm;
      let Fm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const bm = tm(mm);
      let {
        footprintBytes: Rm,
        basis: lm,
        namesLimit: Im
      } = Xm(mm, bm);
      Um && (Rm = Cm(Rm, bm), lm += "+killed", Im = !0), null !== Hm && jm(Hm, bm) < Rm && (Rm = jm(Hm, bm), lm += "+learned", Im = !0), lm += (0, am.y)(null !== (xm = mm.x32) && void 0 !== xm ? xm : null) + (0, hm.i)(null !== (Am = mm.lowRam) && void 0 !== Am ? Am : null) + (0, Bm.f)(null !== (Dm = mm.jsFloor) && void 0 !== Dm ? Dm : null), "fix" === mm.x32 && jm(Km, bm) < Rm && (Rm = jm(Km, bm), Im = !0), Fm && (Rm = Cm(Rm, bm), lm += "+refused", Im = !0);
      const Nm = function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sm;
          const Um = Math.floor((mm - Hm) / pm);
          return Math.min(km.c, Math.max(km.e, Um))
        }(Rm, bm),
        Mm = Im && Nm < km.c ? Math.min(Nm, km.d) : Nm,
        Qm = (0, km.k)(Mm);
      return {
        footprintBytes: Rm,
        shedFootprintBytes: Im ? Math.max(Rm, jm(Mm, bm)) : null,
        chunkCap: Mm,
        maxHorizDistance: null !== (Pm = null === Qm || void 0 === Qm ? void 0 : Qm.horizontal) && void 0 !== Pm ? Pm : dm.h.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Lm = null === Qm || void 0 === Qm ? void 0 : Qm.vertical) && void 0 !== Lm ? Lm : dm.h.maxChunkVertAddDistance,
        basis: lm
      }
    }
    let om = null,
      zm = null,
      Jm = null;

    function um() {
      var mm, Hm, Um;
      return om ??= {
        os: (0, xm.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Dm.d)(),
        oldIosLowMem: (0, bm.e)()
      }, {
        ...om,
        x32: null !== (mm = (0, am.x)()) && void 0 !== mm ? mm : void 0,
        lowRam: null !== (Hm = (0, hm.g)()) && void 0 !== Hm ? Hm : void 0,
        jsFloor: null !== (Um = (0, Bm.b)()) && void 0 !== Um ? Um : void 0
      }
    }

    function Tm() {
      return nm(um(), (0, Pm.g)(), (0, Lm._)("wasm").length > 0, ym())
    }

    function em() {
      return Jm ??= (0, lm.h)(nm(um(), null, !1, ym()).chunkCap), Jm
    }
    const Sm = "wasmMemoryRecord",
      rm = {
        halvedAt: null,
        reloadSpent: !1
      };

    function gm() {
      let mm = null;
      try {
        var Hm;
        mm = JSON.parse(null !== (Hm = (0, Fm.o)((0, Fm.A)(), Sm)) && void 0 !== Hm ? Hm : "null")
      } catch {
        return rm
      }
      if ("object" !== typeof mm || null === mm) return rm;
      const {
        halvedAt: Um,
        reloadSpent: dm
      } = mm;
      return {
        halvedAt: "number" === typeof Um && Number.isFinite(Um) ? Um : null,
        reloadSpent: !0 === dm
      }
    }

    function ym() {
      return null !== gm().halvedAt
    }

    function Em(mm) {
      const Hm = (0, Fm.A)(),
        Um = JSON.stringify(mm);
      try {
        null === Hm || void 0 === Hm || Hm.setItem(Sm, Um)
      } catch {
        return !1
      }
      return (0, Fm.o)(Hm, Sm) === Um
    }

    function Vm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Um = gm();
      return null === Um.halvedAt ? Em({
        halvedAt: mm,
        reloadSpent: Hm
      }) ? (Jm = null, zm = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Um.reloadSpent ? "spent" : Em({
        ...Um,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Wm() {
      return zm ??= Tm(), zm
    }

    function Om() {
      var mm;
      return (null !== (mm = zm) && void 0 !== mm ? mm : Tm()).basis
    }

    function fm(mm, Hm) {
      return mm.setChunkCap(Hm.chunkCap)
    }
  },
  42602: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm,
      d: () => Dm,
      g: () => Fm,
      i: () => Lm
    });
    var dm = Um(42335);
    const xm = 216 * dm.e,
      Am = 92 * dm.b,
      Dm = 64 * dm.e,
      Bm = 136 * dm.e,
      Pm = 16 * dm.e;

    function Lm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = performance.memory) || void 0 === Hm ? void 0 : Hm.hN) && void 0 !== mm ? mm : null
    }

    function Fm(mm) {
      return "floor" === mm ? Bm : Dm
    }
    class hm {
      constructor(mm, Hm) {
        this.budgetBytes = mm, this.reads = Hm, this.estimate = null, this.shedAt = null
      }
      read(mm) {
        var Hm;
        const Um = this.reads.storedChunks(),
          dm = this.reads.gpuBytes(),
          Dm = Math.max(null !== (Hm = this.reads.jsHeapBytes()) && void 0 !== Hm ? Hm : 0, this.reads.jsHeapFloorBytes),
          Bm = xm + mm + Dm + dm + Um * Am;
        this.estimate = {
          wasmBytes: mm,
          jsHeapBytes: Dm,
          gpuBytes: dm,
          storedChunks: Um,
          totalBytes: Bm
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: mm,
          budgetBytes: Hm,
          shedAt: Um
        } = this;
        return !(null === mm || null === Hm || mm.totalBytes < Hm || null !== Um && mm.totalBytes < Um + Pm) && (this.shedAt = mm.totalBytes, !0)
      }
      describe() {
        const {
          estimate: mm,
          budgetBytes: Hm
        } = this;
        return null === mm ? null : `estimate ${(0,dm.h)(mm.totalBytes)} MiB of budget ${null===Hm?"none":(0,dm.h)(Hm)}: wasm ${(0,dm.h)(mm.wasmBytes)} js ${(0,dm.h)(mm.jsHeapBytes)} gpu ${(0,dm.h)(mm.gpuBytes)} chunks ${mm.storedChunks}`
      }
      snapshot() {
        const {
          estimate: mm,
          budgetBytes: Hm
        } = this;
        return {
          ...null === mm ? {} : {
            footprintMiB: Number((0, dm.h)(mm.totalBytes)),
            footprintJsMiB: Number((0, dm.h)(mm.jsHeapBytes)),
            gpuMiB: Number((0, dm.h)(mm.gpuBytes)),
            storedChunks: mm.storedChunks
          },
          footprintBudgetMiB: null === Hm ? -1 : Number((0, dm.h)(Hm))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);