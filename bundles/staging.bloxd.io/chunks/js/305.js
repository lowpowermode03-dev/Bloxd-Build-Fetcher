export const id = 305;
export const ids = [305];
export const modules = {
  42094: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw,
      g: () => ow
    });
    const sw = 1024,
      Kw = 1024 * sw;

    function ow(ww) {
      return (ww / Kw).toFixed(1)
    }
  },
  42354: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Uw,
      f: () => Zw,
      g: () => Fw,
      i: () => Gw,
      j: () => rw,
      l: () => ew,
      o: () => Rw
    });
    var sw = xw(952),
      Kw = xw(106),
      ow = xw(879),
      vw = xw(1019),
      Ow = xw(6495),
      Ww = xw(7471),
      Sw = xw(1254),
      Cw = xw(1708),
      Hw = xw(7475),
      bw = xw(3325),
      mw = xw(7486),
      Dw = xw(42360),
      Yw = xw(42362),
      tw = xw(42365);
    const Mw = 1048576,
      nw = 1024 * Mw,
      Vw = 400 * Mw,
      Iw = 147456,
      Nw = .5,
      Pw = 2048,
      yw = 1.5 * nw,
      Ew = 768 * Mw,
      fw = 560 * Mw;

    function Jw(ww, dw) {
      const {
        os: xw,
        deviceMemory: sw
      } = ww;
      if (ww.oldIosLowMem) return {
        footprintBytes: fw,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === xw) switch ((0, vw.e)(ww)) {
        case "ipad_m":
          return {
            footprintBytes: Tw(Dw.c, dw), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Ew, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: yw, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Ew, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof sw && Number.isFinite(sw) && sw > 0 ? {
        footprintBytes: sw * nw * Nw,
        basis: `memory-${sw}`,
        namesLimit: !0
      } : "android" === xw ? {
        footprintBytes: Ew,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: Tw(Dw.o, dw),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function pw(ww) {
      var dw;
      return Vw + (0, Yw.g)(null !== (dw = ww.jsFloor) && void 0 !== dw ? dw : null) - Yw.d
    }

    function Tw(ww) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vw) + ww * Iw
    }

    function Uw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qw(),
        dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow.siteUsed;
      if ("android" !== ww.os || "mobileAndroid" === dw) return !0;
      const {
        footprintBytes: xw,
        basis: sw
      } = Jw(ww, pw(ww));
      return "android" === sw || xw > 2 * nw
    }

    function iw(ww, dw) {
      const xw = Math.min(ww, Tw(Dw.c, dw));
      return dw + Math.max(0, xw - dw) / 2
    }

    function aw(ww, dw, xw) {
      var Kw, ow, vw, Ww, Sw;
      let Cw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const bw = pw(ww);
      let {
        footprintBytes: Yw,
        basis: tw,
        namesLimit: Mw
      } = Jw(ww, bw);
      xw && (Yw = iw(Yw, bw), tw += "+killed", Mw = !0), null !== dw && Tw(dw, bw) < Yw && (Yw = Tw(dw, bw), tw += "+learned", Mw = !0), tw += (0, mw.B)(null !== (Kw = ww.x32) && void 0 !== Kw ? Kw : null) + (0, Hw.h)(null !== (ow = ww.lowRam) && void 0 !== ow ? ow : null) + (0, Ow.c)(null !== (vw = ww.jsFloor) && void 0 !== vw ? vw : null), "fix" === ww.x32 && Tw(Pw, bw) < Yw && (Yw = Tw(Pw, bw), Mw = !0), Cw && (Yw = iw(Yw, bw), tw += "+refused", Mw = !0);
      const nw = function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vw;
          const xw = Math.floor((ww - dw) / Iw);
          return Math.min(Dw.c, Math.max(Dw.k, xw))
        }(Yw, bw),
        Nw = Mw && nw < Dw.c ? Math.min(nw, Dw.g) : nw,
        yw = (0, Dw.t)(Nw);
      return {
        footprintBytes: Yw,
        shedFootprintBytes: Mw ? Math.max(Yw, Tw(Nw, bw)) : null,
        chunkCap: Nw,
        maxHorizDistance: null !== (Ww = null === yw || void 0 === yw ? void 0 : yw.horizontal) && void 0 !== Ww ? Ww : sw.f.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Sw = null === yw || void 0 === yw ? void 0 : yw.vertical) && void 0 !== Sw ? Sw : sw.f.maxChunkVertAddDistance,
        basis: tw
      }
    }
    let Aw = null,
      jw = null,
      hw = null;

    function qw() {
      var ww, dw, xw;
      return Aw ??= {
        os: (0, Kw.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, vw.h)(),
        oldIosLowMem: (0, bw.h)()
      }, {
        ...Aw,
        x32: null !== (ww = (0, mw.y)()) && void 0 !== ww ? ww : void 0,
        lowRam: null !== (dw = (0, Hw.g)()) && void 0 !== dw ? dw : void 0,
        jsFloor: null !== (xw = (0, Ow.b)()) && void 0 !== xw ? xw : void 0
      }
    }

    function uw() {
      return aw(qw(), (0, Ww.f)(), (0, Sw.eb)("wasm").length > 0, Rw())
    }

    function rw() {
      return hw ??= (0, tw.h)(aw(qw(), null, !1, Rw()).chunkCap), hw
    }
    const lw = "wasmMemoryRecord",
      kw = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Qw() {
      let ww = null;
      try {
        var dw;
        ww = JSON.parse(null !== (dw = (0, Cw.q)((0, Cw.A)(), lw)) && void 0 !== dw ? dw : "null")
      } catch {
        return kw
      }
      if ("object" !== typeof ww || null === ww) return kw;
      const {
        halvedAt: xw,
        reloadSpent: sw
      } = ww;
      return {
        halvedAt: "number" === typeof xw && Number.isFinite(xw) ? xw : null,
        reloadSpent: !0 === sw
      }
    }

    function Rw() {
      return null !== Qw().halvedAt
    }

    function zw(ww) {
      const dw = (0, Cw.A)(),
        xw = JSON.stringify(ww);
      try {
        null === dw || void 0 === dw || dw.setItem(lw, xw)
      } catch {
        return !1
      }
      return (0, Cw.q)(dw, lw) === xw
    }

    function ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const xw = Qw();
      return null === xw.halvedAt ? zw({
        halvedAt: ww,
        reloadSpent: dw
      }) ? (hw = null, jw = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : xw.reloadSpent ? "spent" : zw({
        ...xw,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Gw() {
      return jw ??= uw(), jw
    }

    function Fw() {
      var ww;
      return (null !== (ww = jw) && void 0 !== ww ? ww : uw()).basis
    }

    function Zw(ww, dw) {
      return ww.setChunkCap(dw.chunkCap)
    }
  },
  42362: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw,
      d: () => vw,
      g: () => Cw,
      k: () => Sw
    });
    var sw = xw(42094);
    const Kw = 216 * sw.e,
      ow = 92 * sw.b,
      vw = 64 * sw.e,
      Ow = 136 * sw.e,
      Ww = 16 * sw.e;

    function Sw() {
      var ww, dw;
      return null !== (ww = null === (dw = performance.memory) || void 0 === dw ? void 0 : dw.YV) && void 0 !== ww ? ww : null
    }

    function Cw(ww) {
      return "floor" === ww ? Ow : vw
    }
    class Hw {
      constructor(ww, dw) {
        this.budgetBytes = ww, this.reads = dw, this.estimate = null, this.shedAt = null
      }
      read(ww) {
        var dw;
        const xw = this.reads.storedChunks(),
          sw = this.reads.gpuBytes(),
          vw = Math.max(null !== (dw = this.reads.jsHeapBytes()) && void 0 !== dw ? dw : 0, this.reads.jsHeapFloorBytes),
          Ow = Kw + ww + vw + sw + xw * ow;
        this.estimate = {
          wasmBytes: ww,
          jsHeapBytes: vw,
          gpuBytes: sw,
          storedChunks: xw,
          totalBytes: Ow
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ww,
          budgetBytes: dw,
          shedAt: xw
        } = this;
        return !(null === ww || null === dw || ww.totalBytes < dw || null !== xw && ww.totalBytes < xw + Ww) && (this.shedAt = ww.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ww,
          budgetBytes: dw
        } = this;
        return null === ww ? null : `estimate ${(0,sw.g)(ww.totalBytes)} MiB of budget ${null===dw?"none":(0,sw.g)(dw)}: wasm ${(0,sw.g)(ww.wasmBytes)} js ${(0,sw.g)(ww.jsHeapBytes)} gpu ${(0,sw.g)(ww.gpuBytes)} chunks ${ww.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ww,
          budgetBytes: dw
        } = this;
        return {
          ...null === ww ? {} : {
            footprintMiB: Number((0, sw.g)(ww.totalBytes)),
            footprintJsMiB: Number((0, sw.g)(ww.jsHeapBytes)),
            gpuMiB: Number((0, sw.g)(ww.gpuBytes)),
            storedChunks: ww.storedChunks
          },
          footprintBudgetMiB: null === dw ? -1 : Number((0, sw.g)(dw))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);