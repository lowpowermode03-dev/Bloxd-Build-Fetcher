export const id = 305;
export const ids = [305];
export const modules = {
  41996: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      c: () => Vh,
      f: () => kh
    });
    const xh = 1024,
      Vh = 1024 * xh;

    function kh(hh) {
      return (hh / Vh).toFixed(1)
    }
  },
  42262: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Ih,
      g: () => rh,
      h: () => Ph,
      j: () => yh,
      n: () => qh,
      r: () => Gh,
      v: () => jh
    });
    var xh = Bh(889),
      Vh = Bh(87),
      kh = Bh(810),
      Oh = Bh(944),
      vh = Bh(6393),
      Zh = Bh(7336),
      Rh = Bh(1181),
      nh = Bh(1609),
      oh = Bh(7345),
      Wh = Bh(3171),
      Th = Bh(7359),
      Hh = Bh(42270),
      th = Bh(42279),
      fh = Bh(42285);
    const Xh = 1048576,
      Kh = 1024 * Xh,
      mh = 400 * Xh,
      wh = 147456,
      lh = .5,
      Ch = 2048,
      ih = 1.5 * Kh,
      Yh = 768 * Xh,
      Qh = 560 * Xh;

    function Lh(hh, bh) {
      const {
        os: Bh,
        deviceMemory: xh
      } = hh;
      if (hh.oldIosLowMem) return {
        footprintBytes: Qh,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Bh) switch ((0, Oh.g)(hh)) {
        case "ipad_m":
          return {
            footprintBytes: dh(Hh.e, bh), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: Yh, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: ih, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: Yh, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof xh && Number.isFinite(xh) && xh > 0 ? {
        footprintBytes: xh * Kh * lh,
        basis: `memory-${xh}`,
        namesLimit: !0
      } : "android" === Bh ? {
        footprintBytes: Yh,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: dh(Hh.p, bh),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function ph(hh) {
      var bh;
      return mh + (0, th.f)(null !== (bh = hh.jsFloor) && void 0 !== bh ? bh : null) - th.d
    }

    function dh(hh) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mh) + hh * wh
    }

    function Ih() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fh(),
        bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.siteUsed;
      if ("android" !== hh.os || "mobileAndroid" === bh) return !0;
      const {
        footprintBytes: Bh,
        basis: xh
      } = Lh(hh, ph(hh));
      return "android" === xh || Bh > 2 * Kh
    }

    function Jh(hh, bh) {
      const Bh = Math.min(hh, dh(Hh.e, bh));
      return bh + Math.max(0, Bh - bh) / 2
    }

    function Sh(hh, bh, Bh) {
      var Vh, kh, Oh, Zh, Rh;
      let nh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Wh = ph(hh);
      let {
        footprintBytes: th,
        basis: fh,
        namesLimit: Xh
      } = Lh(hh, Wh);
      Bh && (th = Jh(th, Wh), fh += "+killed", Xh = !0), null !== bh && dh(bh, Wh) < th && (th = dh(bh, Wh), fh += "+learned", Xh = !0), fh += (0, Th.x)(null !== (Vh = hh.x32) && void 0 !== Vh ? Vh : null) + (0, oh.i)(null !== (kh = hh.lowRam) && void 0 !== kh ? kh : null) + (0, vh.d)(null !== (Oh = hh.jsFloor) && void 0 !== Oh ? Oh : null), "fix" === hh.x32 && dh(Ch, Wh) < th && (th = dh(Ch, Wh), Xh = !0), nh && (th = Jh(th, Wh), fh += "+refused", Xh = !0);
      const Kh = function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mh;
          const Bh = Math.floor((hh - bh) / wh);
          return Math.min(Hh.e, Math.max(Hh.l, Bh))
        }(th, Wh),
        lh = Xh && Kh < Hh.e ? Math.min(Kh, Hh.h) : Kh,
        ih = (0, Hh.r)(lh);
      return {
        footprintBytes: th,
        shedFootprintBytes: Xh ? Math.max(th, dh(lh, Wh)) : null,
        chunkCap: lh,
        maxHorizDistance: null !== (Zh = null === ih || void 0 === ih ? void 0 : ih.horizontal) && void 0 !== Zh ? Zh : xh.l.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Rh = null === ih || void 0 === ih ? void 0 : ih.vertical) && void 0 !== Rh ? Rh : xh.l.maxChunkVertAddDistance,
        basis: fh
      }
    }
    let ah = null,
      Nh = null,
      gh = null;

    function Fh() {
      var hh, bh, Bh;
      return ah ??= {
        os: (0, Vh.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Oh.i)(),
        oldIosLowMem: (0, Wh.j)()
      }, {
        ...ah,
        x32: null !== (hh = (0, Th.u)()) && void 0 !== hh ? hh : void 0,
        lowRam: null !== (bh = (0, oh.g)()) && void 0 !== bh ? bh : void 0,
        jsFloor: null !== (Bh = (0, vh.b)()) && void 0 !== Bh ? Bh : void 0
      }
    }

    function sh() {
      return Sh(Fh(), (0, Zh.g)(), (0, Rh.V)("wasm").length > 0, jh())
    }

    function qh() {
      return gh ??= (0, fh.k)(Sh(Fh(), null, !1, jh()).chunkCap), gh
    }
    const zh = "wasmMemoryRecord",
      ch = {
        halvedAt: null,
        reloadSpent: !1
      };

    function Dh() {
      let hh = null;
      try {
        var bh;
        hh = JSON.parse(null !== (bh = (0, nh.p)((0, nh.x)(), zh)) && void 0 !== bh ? bh : "null")
      } catch {
        return ch
      }
      if ("object" !== typeof hh || null === hh) return ch;
      const {
        halvedAt: Bh,
        reloadSpent: xh
      } = hh;
      return {
        halvedAt: "number" === typeof Bh && Number.isFinite(Bh) ? Bh : null,
        reloadSpent: !0 === xh
      }
    }

    function jh() {
      return null !== Dh().halvedAt
    }

    function eh(hh) {
      const bh = (0, nh.x)(),
        Bh = JSON.stringify(hh);
      try {
        null === bh || void 0 === bh || bh.setItem(zh, Bh)
      } catch {
        return !1
      }
      return (0, nh.p)(bh, zh) === Bh
    }

    function Gh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Bh = Dh();
      return null === Bh.halvedAt ? eh({
        halvedAt: hh,
        reloadSpent: bh
      }) ? (gh = null, Nh = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Bh.reloadSpent ? "spent" : eh({
        ...Bh,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function yh() {
      return Nh ??= sh(), Nh
    }

    function Ph() {
      var hh;
      return (null !== (hh = Nh) && void 0 !== hh ? hh : sh()).basis
    }

    function rh(hh, bh) {
      return hh.setChunkCap(bh.chunkCap)
    }
  },
  42279: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      d: () => Oh,
      f: () => nh,
      h: () => Rh
    });
    var xh = Bh(41996);
    const Vh = 216 * xh.c,
      kh = 92 * xh.b,
      Oh = 64 * xh.c,
      vh = 136 * xh.c,
      Zh = 16 * xh.c;

    function Rh() {
      var hh, bh;
      return null !== (hh = null === (bh = performance.memory) || void 0 === bh ? void 0 : bh.Iw) && void 0 !== hh ? hh : null
    }

    function nh(hh) {
      return "floor" === hh ? vh : Oh
    }
    class oh {
      constructor(hh, bh) {
        this.budgetBytes = hh, this.reads = bh, this.estimate = null, this.shedAt = null
      }
      read(hh) {
        var bh;
        const Bh = this.reads.storedChunks(),
          xh = this.reads.gpuBytes(),
          Oh = Math.max(null !== (bh = this.reads.jsHeapBytes()) && void 0 !== bh ? bh : 0, this.reads.jsHeapFloorBytes),
          vh = Vh + hh + Oh + xh + Bh * kh;
        this.estimate = {
          wasmBytes: hh,
          jsHeapBytes: Oh,
          gpuBytes: xh,
          storedChunks: Bh,
          totalBytes: vh
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: hh,
          budgetBytes: bh,
          shedAt: Bh
        } = this;
        return !(null === hh || null === bh || hh.totalBytes < bh || null !== Bh && hh.totalBytes < Bh + Zh) && (this.shedAt = hh.totalBytes, !0)
      }
      describe() {
        const {
          estimate: hh,
          budgetBytes: bh
        } = this;
        return null === hh ? null : `estimate ${(0,xh.f)(hh.totalBytes)} MiB of budget ${null===bh?"none":(0,xh.f)(bh)}: wasm ${(0,xh.f)(hh.wasmBytes)} js ${(0,xh.f)(hh.jsHeapBytes)} gpu ${(0,xh.f)(hh.gpuBytes)} chunks ${hh.storedChunks}`
      }
      snapshot() {
        const {
          estimate: hh,
          budgetBytes: bh
        } = this;
        return {
          ...null === hh ? {} : {
            footprintMiB: Number((0, xh.f)(hh.totalBytes)),
            footprintJsMiB: Number((0, xh.f)(hh.jsHeapBytes)),
            gpuMiB: Number((0, xh.f)(hh.gpuBytes)),
            storedChunks: hh.storedChunks
          },
          footprintBudgetMiB: null === bh ? -1 : Number((0, xh.f)(bh))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);