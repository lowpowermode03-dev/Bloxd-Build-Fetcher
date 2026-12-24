export const id = 312;
export const ids = [312];
export const modules = {
  41820: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ni,
      i: () => wi,
      k: () => Ji,
      o: () => bi,
      r: () => ci,
      v: () => Mi,
      w: () => ai
    });
    var ei = Ui(914),
      Ri = Ui(121),
      Wi = Ui(829),
      mi = Ui(978),
      li = Ui(6252),
      Gi = Ui(7145),
      Ii = Ui(1194),
      vi = Ui(1620),
      Si = Ui(7152),
      Pi = Ui(3144),
      Di = Ui(7160),
      Zi = Ui(41828),
      Xi = Ui(41834),
      Qi = Ui(41840);
    const zi = 1048576,
      Yi = 1024 * zi,
      di = 400 * zi,
      si = 147456,
      Oi = .5,
      ti = 2048,
      Ti = 1.5 * Yi,
      qi = 768 * zi,
      gi = 560 * zi;

    function ri(ii, ui) {
      const {
        os: Ui,
        deviceMemory: ei
      } = ii;
      if (ii.oldIosLowMem) return {
        footprintBytes: gi,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Ui) switch ((0, mi.h)(ii)) {
        case "ipad_m":
          return {
            footprintBytes: ji(Zi.e, ui), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: qi, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Ti, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: qi, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof ei && Number.isFinite(ei) && ei > 0 ? {
        footprintBytes: ei * Yi * Oi,
        basis: `memory-${ei}`,
        namesLimit: !0
      } : "android" === Ui ? {
        footprintBytes: qi,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: ji(Zi.l, ui),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function ki(ii) {
      var ui;
      return di + (0, Xi.g)(null !== (ui = ii.jsFloor) && void 0 !== ui ? ui : null) - Xi.d
    }

    function ji(ii) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : di) + ii * si
    }

    function ni() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yi(),
        ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.siteUsed;
      if ("android" !== ii.os || "mobileAndroid" === ui) return !0;
      const {
        footprintBytes: Ui,
        basis: ei
      } = ri(ii, ki(ii));
      return "android" === ei || Ui > 2 * Yi
    }

    function Vi(ii, ui) {
      const Ui = Math.min(ii, ji(Zi.e, ui));
      return ui + Math.max(0, Ui - ui) / 2
    }

    function Hi(ii, ui, Ui) {
      var Ri, Wi, mi, Gi, Ii;
      let vi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Pi = ki(ii);
      let {
        footprintBytes: Xi,
        basis: Qi,
        namesLimit: zi
      } = ri(ii, Pi);
      Ui && (Xi = Vi(Xi, Pi), Qi += "+killed", zi = !0), null !== ui && ji(ui, Pi) < Xi && (Xi = ji(ui, Pi), Qi += "+learned", zi = !0), Qi += (0, Di.w)(null !== (Ri = ii.x32) && void 0 !== Ri ? Ri : null) + (0, Si.j)(null !== (Wi = ii.lowRam) && void 0 !== Wi ? Wi : null) + (0, li.c)(null !== (mi = ii.jsFloor) && void 0 !== mi ? mi : null), "fix" === ii.x32 && ji(ti, Pi) < Xi && (Xi = ji(ti, Pi), zi = !0), vi && (Xi = Vi(Xi, Pi), Qi += "+refused", zi = !0);
      const Yi = function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : di;
          const Ui = Math.floor((ii - ui) / si);
          return Math.min(Zi.e, Math.max(Zi.h, Ui))
        }(Xi, Pi),
        Oi = zi && Yi < Zi.e ? Math.min(Yi, Zi.g) : Yi,
        Ti = (0, Zi.p)(Oi);
      return {
        footprintBytes: Xi,
        shedFootprintBytes: zi ? Math.max(Xi, ji(Oi, Pi)) : null,
        chunkCap: Oi,
        maxHorizDistance: null !== (Gi = null === Ti || void 0 === Ti ? void 0 : Ti.horizontal) && void 0 !== Gi ? Gi : ei.e.maxChunkHorizAddDistance,
        maxVertDistance: null !== (Ii = null === Ti || void 0 === Ti ? void 0 : Ti.vertical) && void 0 !== Ii ? Ii : ei.e.maxChunkVertAddDistance,
        basis: Qi
      }
    }
    let Ei = null,
      fi = null,
      Ni = null;

    function yi() {
      var ii, ui, Ui;
      return Ei ??= {
        os: (0, Ri.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, mi.l)(),
        oldIosLowMem: (0, Pi.i)()
      }, {
        ...Ei,
        x32: null !== (ii = (0, Di.v)()) && void 0 !== ii ? ii : void 0,
        lowRam: null !== (ui = (0, Si.f)()) && void 0 !== ui ? ui : void 0,
        jsFloor: null !== (Ui = (0, li.b)()) && void 0 !== Ui ? Ui : void 0
      }
    }

    function Ki() {
      return Hi(yi(), (0, Gi.f)(), (0, Ii.R)("wasm").length > 0, ai())
    }

    function ci() {
      return Ni ??= (0, Qi.k)(Hi(yi(), null, !1, ai()).chunkCap), Ni
    }
    const oi = "wasmMemoryRecord",
      Fi = {
        halvedAt: null,
        reloadSpent: !1
      };

    function xi() {
      let ii = null;
      try {
        var ui;
        ii = JSON.parse(null !== (ui = (0, vi.l)((0, vi.s)(), oi)) && void 0 !== ui ? ui : "null")
      } catch {
        return Fi
      }
      if ("object" !== typeof ii || null === ii) return Fi;
      const {
        halvedAt: Ui,
        reloadSpent: ei
      } = ii;
      return {
        halvedAt: "number" === typeof Ui && Number.isFinite(Ui) ? Ui : null,
        reloadSpent: !0 === ei
      }
    }

    function ai() {
      return null !== xi().halvedAt
    }

    function Ai(ii) {
      const ui = (0, vi.s)(),
        Ui = JSON.stringify(ii);
      try {
        null === ui || void 0 === ui || ui.setItem(oi, Ui)
      } catch {
        return !1
      }
      return (0, vi.l)(ui, oi) === Ui
    }

    function Mi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ui = xi();
      return null === Ui.halvedAt ? Ai({
        halvedAt: ii,
        reloadSpent: ui
      }) ? (Ni = null, fi = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Ui.reloadSpent ? "spent" : Ai({
        ...Ui,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function bi() {
      return fi ??= Ki(), fi
    }

    function Ji() {
      var ii;
      return (null !== (ii = fi) && void 0 !== ii ? ii : Ki()).basis
    }

    function wi(ii, ui) {
      return ii.setChunkCap(ui.chunkCap)
    }
  },
  41834: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si,
      d: () => mi,
      g: () => vi,
      j: () => Ii
    });
    var ei = Ui(41550);
    const Ri = 216 * ei.h,
      Wi = 92 * ei.d,
      mi = 64 * ei.h,
      li = 136 * ei.h,
      Gi = 16 * ei.h;

    function Ii() {
      var ii, ui;
      return null !== (ii = null === (ui = performance.memory) || void 0 === ui ? void 0 : ui.ZY) && void 0 !== ii ? ii : null
    }

    function vi(ii) {
      return "floor" === ii ? li : mi
    }
    class Si {
      constructor(ii, ui) {
        this.budgetBytes = ii, this.reads = ui, this.estimate = null, this.shedAt = null
      }
      read(ii) {
        var ui;
        const Ui = this.reads.storedChunks(),
          ei = this.reads.gpuBytes(),
          mi = Math.max(null !== (ui = this.reads.jsHeapBytes()) && void 0 !== ui ? ui : 0, this.reads.jsHeapFloorBytes),
          li = Ri + ii + mi + ei + Ui * Wi;
        this.estimate = {
          wasmBytes: ii,
          jsHeapBytes: mi,
          gpuBytes: ei,
          storedChunks: Ui,
          totalBytes: li
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ii,
          budgetBytes: ui,
          shedAt: Ui
        } = this;
        return !(null === ii || null === ui || ii.totalBytes < ui || null !== Ui && ii.totalBytes < Ui + Gi) && (this.shedAt = ii.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ii,
          budgetBytes: ui
        } = this;
        return null === ii ? null : `estimate ${(0,ei.k)(ii.totalBytes)} MiB of budget ${null===ui?"none":(0,ei.k)(ui)}: wasm ${(0,ei.k)(ii.wasmBytes)} js ${(0,ei.k)(ii.jsHeapBytes)} gpu ${(0,ei.k)(ii.gpuBytes)} chunks ${ii.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ii,
          budgetBytes: ui
        } = this;
        return {
          ...null === ii ? {} : {
            footprintMiB: Number((0, ei.k)(ii.totalBytes)),
            footprintJsMiB: Number((0, ei.k)(ii.jsHeapBytes)),
            gpuMiB: Number((0, ei.k)(ii.gpuBytes)),
            storedChunks: ii.storedChunks
          },
          footprintBudgetMiB: null === ui ? -1 : Number((0, ei.k)(ui))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);