export const id = 236;
export const ids = [236];
export const modules = {
  14041: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      f: () => HU
    });
    var EU = aU(945),
      cU = aU(2336);
    class XU {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(UU) || this.marks.set(UU, pU)
      }
      markAnswer(UU, pU) {
        this.mark("ahead" === UU ? "phase_ahead_answered" : "phase_own_answered", pU.at);
        const aU = "ahead" === UU ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === pU.askedAt || this.asks.has(aU) || this.asks.set(aU, {
          sentAtMs: pU.askedAt,
          readAtMs: pU.at
        })
      }
      arrivals() {
        return EU.mb.flatMap((UU => {
          const pU = this.asks.get(UU),
            aU = void 0 === pU ? void 0 : (0, cU.d)(pU.sentAtMs, pU.readAtMs);
          return void 0 === aU ? [] : [
            [UU, aU]
          ]
        }))
      }
      marked() {
        return EU.mb.flatMap((UU => {
          var pU;
          const aU = null !== (pU = this.marks.get(UU)) && void 0 !== pU ? pU : dU.marks.get(UU);
          return void 0 === aU ? [] : [
            [UU, aU]
          ]
        }))
      }
    }
    const dU = new XU;

    function HU(UU) {
      dU.mark(UU)
    }
  },
  14034: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      importClientLoad: () => nU,
      loadWasmPlay: () => rU,
      loadWasmPlayAhead: () => TU,
      loadWasmPreviews: () => fU
    });
    var EU = aU(6952),
      cU = aU(3756),
      XU = aU(3241),
      dU = aU(8e3),
      HU = aU(6115),
      sU = aU(8034),
      hU = aU(14041),
      DU = aU(6728),
      vU = aU(31);
    let AU = null;

    function nU() {
      return Promise.all([aU.e(107), aU.e(123), aU.e(311), aU.e(153), aU.e(173), aU.e(124), aU.e(319), aU.e(308), aU.e(207), aU.e(318), aU.e(84)]).then((() => aU(45012)))
    }

    function MU() {
      return Promise.all([aU.e(104), aU.e(107), aU.e(123), aU.e(311), aU.e(166), aU.e(153), aU.e(173), aU.e(124), aU.e(319), aU.e(315), aU.e(308), aU.e(293), aU.e(207), aU.e(353), aU.e(339), aU.e(314), aU.e(325), aU.e(318), aU.e(127), aU.e(91)]).then((() => aU(45073)))
    }

    function KU() {
      Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(123), aU.e(315), aU.e(351), aU.e(352), aU.e(113), aU.e(339), aU.e(125), aU.e(310), aU.e(127), aU.e(65)]).then((() => aU(45317))).catch((() => {}))
    }
    let VU = null,
      bU = !1;

    function CU() {
      aU.e(355).then((() => aU(45379))).then((UU => {
        UU.loadIconPack()
      }), (UU => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", UU)
      }))
    }

    function rU() {
      return dU.b.cancelDownloadForJoin(), (0, HU.c)(), (0, cU.g)(), (0, sU.h)(), (0, XU.l)(), VU = null, (0, DU.k)() && (0, XU.z)(CU), (0, DU.h)() && (bU || (bU = !0, vU.n.subscribe("gameJoined", (() => {
        VU = null
      })), vU.n.subscribe("gamePlayable", (() => {
        VU = performance.now()
      }))), aU.e(54).then((() => aU(45386))).then((UU => {
        let {
          startJsHeapCutReport: pU
        } = UU;
        pU(VU)
      })).catch((UU => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", UU)
      }))), KU(), nU().then((UU => {
        let {
          startJoinLoad: pU
        } = UU;
        pU()
      }), (() => {})), AU ??= MU().then((UU => ((0, hU.f)("phase_chunk"), UU.startWasmPlay(), (0, hU.f)("phase_start"), UU.followPageUiPack((UU => {
        EU.d.showGamePack(UU)
      })), UU)), (UU => {
        throw AU = null, UU
      })), AU
    }

    function TU() {
      return KU(), aU.e(162).then((() => aU(45390))).catch((() => {})), MU().then((() => {
        (0, hU.f)("phase_chunk")
      }))
    }

    function fU() {
      return MU().then((UU => {
        UU.startWasmPreviews(), UU.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);