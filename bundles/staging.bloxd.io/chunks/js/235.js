export const id = 235;
export const ids = [235];
export const modules = {
  13874: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      h: () => vD
    });
    var cD = aD(875),
      mD = aD(2326);
    class kD {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(DD) || this.marks.set(DD, ED)
      }
      markAnswer(DD, ED) {
        this.mark("ahead" === DD ? "phase_ahead_answered" : "phase_own_answered", ED.at);
        const aD = "ahead" === DD ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ED.askedAt || this.asks.has(aD) || this.asks.set(aD, {
          sentAtMs: ED.askedAt,
          readAtMs: ED.at
        })
      }
      arrivals() {
        return cD.ub.flatMap((DD => {
          const ED = this.asks.get(DD),
            aD = void 0 === ED ? void 0 : (0, mD.h)(ED.sentAtMs, ED.readAtMs);
          return void 0 === aD ? [] : [
            [DD, aD]
          ]
        }))
      }
      marked() {
        return cD.ub.flatMap((DD => {
          var ED;
          const aD = null !== (ED = this.marks.get(DD)) && void 0 !== ED ? ED : TD.marks.get(DD);
          return void 0 === aD ? [] : [
            [DD, aD]
          ]
        }))
      }
    }
    const TD = new kD;

    function vD(DD) {
      TD.mark(DD)
    }
  },
  13866: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      importClientLoad: () => SD,
      loadWasmPlay: () => bD,
      loadWasmPlayAhead: () => WD,
      loadWasmPreviews: () => wD
    });
    var cD = aD(6820),
      mD = aD(3737),
      kD = aD(3186),
      TD = aD(7880),
      vD = aD(6015),
      nD = aD(7911),
      sD = aD(13874),
      ID = aD(6603),
      uD = aD(28);
    let yD = null;

    function SD() {
      return Promise.all([aD.e(107), aD.e(123), aD.e(310), aD.e(153), aD.e(173), aD.e(124), aD.e(318), aD.e(307), aD.e(206), aD.e(317), aD.e(84)]).then((() => aD(44858)))
    }

    function CD() {
      return Promise.all([aD.e(104), aD.e(107), aD.e(123), aD.e(310), aD.e(167), aD.e(153), aD.e(173), aD.e(124), aD.e(318), aD.e(314), aD.e(307), aD.e(292), aD.e(206), aD.e(351), aD.e(337), aD.e(313), aD.e(324), aD.e(317), aD.e(127), aD.e(91)]).then((() => aD(44924)))
    }

    function FD() {
      Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(123), aD.e(314), aD.e(349), aD.e(350), aD.e(112), aD.e(337), aD.e(125), aD.e(309), aD.e(127), aD.e(65)]).then((() => aD(45164))).catch((() => {}))
    }
    let jD = null,
      VD = !1;

    function eD() {
      aD.e(353).then((() => aD(45219))).then((DD => {
        DD.loadIconPack()
      }), (DD => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", DD)
      }))
    }

    function bD() {
      return TD.c.cancelDownloadForJoin(), (0, vD.d)(), (0, mD.e)(), (0, nD.g)(), (0, kD.j)(), jD = null, (0, ID.h)() && (0, kD.p)(eD), (0, ID.g)() && (VD || (VD = !0, uD.l.subscribe("gameJoined", (() => {
        jD = null
      })), uD.l.subscribe("gamePlayable", (() => {
        jD = performance.now()
      }))), aD.e(54).then((() => aD(45222))).then((DD => {
        let {
          startJsHeapCutReport: ED
        } = DD;
        ED(jD)
      })).catch((DD => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", DD)
      }))), FD(), SD().then((DD => {
        let {
          startJoinLoad: ED
        } = DD;
        ED()
      }), (() => {})), yD ??= CD().then((DD => ((0, sD.h)("phase_chunk"), DD.startWasmPlay(), (0, sD.h)("phase_start"), DD.followPageUiPack((DD => {
        cD.b.showGamePack(DD)
      })), DD)), (DD => {
        throw yD = null, DD
      })), yD
    }

    function WD() {
      return FD(), aD.e(162).then((() => aD(45230))).catch((() => {})), CD().then((() => {
        (0, sD.h)("phase_chunk")
      }))
    }

    function wD() {
      return CD().then((DD => {
        DD.startWasmPreviews(), DD.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);