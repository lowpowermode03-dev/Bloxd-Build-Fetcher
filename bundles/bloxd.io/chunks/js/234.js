export const id = 234;
export const ids = [234];
export const modules = {
  13967: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      h: () => VK
    });
    var pK = iK(857),
      aK = iK(2288);
    class AK {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(KK) || this.marks.set(KK, wK)
      }
      markAnswer(KK, wK) {
        this.mark("ahead" === KK ? "phase_ahead_answered" : "phase_own_answered", wK.at);
        const iK = "ahead" === KK ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === wK.askedAt || this.asks.has(iK) || this.asks.set(iK, {
          sentAtMs: wK.askedAt,
          readAtMs: wK.at
        })
      }
      arrivals() {
        return pK.pb.flatMap((KK => {
          const wK = this.asks.get(KK),
            iK = void 0 === wK ? void 0 : (0, aK.f)(wK.sentAtMs, wK.readAtMs);
          return void 0 === iK ? [] : [
            [KK, iK]
          ]
        }))
      }
      marked() {
        return pK.pb.flatMap((KK => {
          var wK;
          const iK = null !== (wK = this.marks.get(KK)) && void 0 !== wK ? wK : XK.marks.get(KK);
          return void 0 === iK ? [] : [
            [KK, iK]
          ]
        }))
      }
    }
    const XK = new AK;

    function VK(KK) {
      XK.mark(KK)
    }
  },
  13959: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      importClientLoad: () => sK,
      loadWasmPlay: () => uK,
      loadWasmPlayAhead: () => YK,
      loadWasmPreviews: () => qK
    });
    var pK = iK(6776),
      aK = iK(3705),
      AK = iK(3178),
      XK = iK(7898),
      VK = iK(5956),
      rK = iK(7927),
      QK = iK(13967),
      WK = iK(6566),
      UK = iK(29);
    let vK = null;

    function sK() {
      return Promise.all([iK.e(106), iK.e(122), iK.e(308), iK.e(152), iK.e(172), iK.e(123), iK.e(316), iK.e(305), iK.e(205), iK.e(315), iK.e(84)]).then((() => iK(44496)))
    }

    function jK() {
      return Promise.all([iK.e(103), iK.e(106), iK.e(122), iK.e(308), iK.e(166), iK.e(152), iK.e(172), iK.e(123), iK.e(316), iK.e(305), iK.e(312), iK.e(290), iK.e(205), iK.e(349), iK.e(335), iK.e(311), iK.e(322), iK.e(315), iK.e(126), iK.e(91)]).then((() => iK(44565)))
    }

    function tK() {
      Promise.all([iK.e(102), iK.e(104), iK.e(103), iK.e(105), iK.e(101), iK.e(122), iK.e(347), iK.e(348), iK.e(312), iK.e(111), iK.e(335), iK.e(124), iK.e(307), iK.e(126), iK.e(65)]).then((() => iK(44820))).catch((() => {}))
    }
    let RK = null,
      cK = !1;

    function PK() {
      iK.e(351).then((() => iK(44871))).then((KK => {
        KK.loadIconPack()
      }), (KK => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", KK)
      }))
    }

    function uK() {
      return XK.c.cancelDownloadForJoin(), (0, VK.e)(), (0, aK.f)(), (0, rK.e)(), (0, AK.i)(), RK = null, (0, WK.i)() && (0, AK.v)(PK), (0, WK.g)() && (cK || (cK = !0, UK.m.subscribe("gameJoined", (() => {
        RK = null
      })), UK.m.subscribe("gamePlayable", (() => {
        RK = performance.now()
      }))), iK.e(54).then((() => iK(44876))).then((KK => {
        let {
          startJsHeapCutReport: wK
        } = KK;
        wK(RK)
      })).catch((KK => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", KK)
      }))), tK(), sK().then((KK => {
        let {
          startJoinLoad: wK
        } = KK;
        wK()
      }), (() => {})), vK ??= jK().then((KK => ((0, QK.h)("phase_chunk"), KK.startWasmPlay(), (0, QK.h)("phase_start"), KK.followPageUiPack((KK => {
        pK.c.showGamePack(KK)
      })), KK)), (KK => {
        throw vK = null, KK
      })), vK
    }

    function YK() {
      return tK(), iK.e(161).then((() => iK(44878))).catch((() => {})), jK().then((() => {
        (0, QK.h)("phase_chunk")
      }))
    }

    function qK() {
      return jK().then((KK => {
        KK.startWasmPreviews(), KK.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);