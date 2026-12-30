export const id = 234;
export const ids = [234];
export const modules = {
  13726: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => Ow
    });
    var sw = xw(946),
      Kw = xw(2402);
    class ow {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ww) || this.marks.set(ww, dw)
      }
      markAnswer(ww, dw) {
        this.mark("ahead" === ww ? "phase_ahead_answered" : "phase_own_answered", dw.at);
        const xw = "ahead" === ww ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === dw.askedAt || this.asks.has(xw) || this.asks.set(xw, {
          sentAtMs: dw.askedAt,
          readAtMs: dw.at
        })
      }
      arrivals() {
        return sw.sb.flatMap((ww => {
          const dw = this.asks.get(ww),
            xw = void 0 === dw ? void 0 : (0, Kw.f)(dw.sentAtMs, dw.readAtMs);
          return void 0 === xw ? [] : [
            [ww, xw]
          ]
        }))
      }
      marked() {
        return sw.sb.flatMap((ww => {
          var dw;
          const xw = null !== (dw = this.marks.get(ww)) && void 0 !== dw ? dw : vw.marks.get(ww);
          return void 0 === xw ? [] : [
            [ww, xw]
          ]
        }))
      }
    }
    const vw = new ow;

    function Ow(ww) {
      vw.mark(ww)
    }
  },
  13719: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      importClientLoad: () => mw,
      loadWasmPlay: () => Vw,
      loadWasmPlayAhead: () => Iw,
      loadWasmPreviews: () => Nw
    });
    var sw = xw(6703),
      Kw = xw(3735),
      ow = xw(3236),
      vw = xw(7820),
      Ow = xw(5902),
      Ww = xw(7855),
      Sw = xw(13726),
      Cw = xw(6508),
      Hw = xw(17);
    let bw = null;

    function mw() {
      return Promise.all([xw.e(106), xw.e(122), xw.e(308), xw.e(152), xw.e(172), xw.e(123), xw.e(316), xw.e(305), xw.e(205), xw.e(315), xw.e(84)]).then((() => xw(44536)))
    }

    function Dw() {
      return Promise.all([xw.e(103), xw.e(106), xw.e(122), xw.e(308), xw.e(166), xw.e(152), xw.e(172), xw.e(123), xw.e(316), xw.e(305), xw.e(312), xw.e(290), xw.e(205), xw.e(349), xw.e(335), xw.e(311), xw.e(322), xw.e(315), xw.e(126), xw.e(91)]).then((() => xw(44596)))
    }

    function Yw() {
      Promise.all([xw.e(102), xw.e(104), xw.e(103), xw.e(105), xw.e(101), xw.e(122), xw.e(347), xw.e(348), xw.e(312), xw.e(111), xw.e(335), xw.e(124), xw.e(307), xw.e(126), xw.e(65)]).then((() => xw(44845))).catch((() => {}))
    }
    let tw = null,
      Mw = !1;

    function nw() {
      xw.e(351).then((() => xw(44905))).then((ww => {
        ww.loadIconPack()
      }), (ww => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ww)
      }))
    }

    function Vw() {
      return vw.e.cancelDownloadForJoin(), (0, Ow.c)(), (0, Kw.f)(), (0, Ww.g)(), (0, ow.h)(), tw = null, (0, Cw.o)() && (0, ow.q)(nw), (0, Cw.k)() && (Mw || (Mw = !0, Hw.m.subscribe("gameJoined", (() => {
        tw = null
      })), Hw.m.subscribe("gamePlayable", (() => {
        tw = performance.now()
      }))), xw.e(54).then((() => xw(44912))).then((ww => {
        let {
          startJsHeapCutReport: dw
        } = ww;
        dw(tw)
      })).catch((ww => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ww)
      }))), Yw(), mw().then((ww => {
        let {
          startJoinLoad: dw
        } = ww;
        dw()
      }), (() => {})), bw ??= Dw().then((ww => ((0, Sw.e)("phase_chunk"), ww.startWasmPlay(), (0, Sw.e)("phase_start"), ww.followPageUiPack((ww => {
        sw.b.showGamePack(ww)
      })), ww)), (ww => {
        throw bw = null, ww
      })), bw
    }

    function Iw() {
      return Yw(), xw.e(161).then((() => xw(44920))).catch((() => {})), Dw().then((() => {
        (0, Sw.e)("phase_chunk")
      }))
    }

    function Nw() {
      return Dw().then((ww => {
        ww.startWasmPreviews(), ww.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);