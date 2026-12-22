export const id = 228;
export const ids = [228];
export const modules = {
  12928: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      f: () => SI
    });
    var AI = eI(894),
      XI = eI(2166);
    class aI {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(II) || this.marks.set(II, LI)
      }
      markAnswer(II, LI) {
        this.mark("ahead" === II ? "phase_ahead_answered" : "phase_own_answered", LI.at);
        const eI = "ahead" === II ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === LI.askedAt || this.asks.has(eI) || this.asks.set(eI, {
          sentAtMs: LI.askedAt,
          readAtMs: LI.at
        })
      }
      arrivals() {
        return AI.X.flatMap((II => {
          const LI = this.asks.get(II),
            eI = void 0 === LI ? void 0 : (0, XI.i)(LI.sentAtMs, LI.readAtMs);
          return void 0 === eI ? [] : [
            [II, eI]
          ]
        }))
      }
      marked() {
        return AI.X.flatMap((II => {
          var LI;
          const eI = null !== (LI = this.marks.get(II)) && void 0 !== LI ? LI : KI.marks.get(II);
          return void 0 === eI ? [] : [
            [II, eI]
          ]
        }))
      }
    }
    const KI = new aI;

    function SI(II) {
      KI.mark(II)
    }
  },
  12922: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      importClientLoad: () => HI,
      loadWasmPlay: () => pI,
      loadWasmPlayAhead: () => zI,
      loadWasmPreviews: () => dI
    });
    var AI = eI(5982),
      XI = eI(3152),
      aI = eI(2958),
      KI = eI(7041),
      SI = eI(5083),
      fI = eI(7080),
      GI = eI(12928),
      uI = eI(5806),
      yI = eI(29);
    let TI = null;

    function HI() {
      return Promise.all([eI.e(104), eI.e(119), eI.e(303), eI.e(203), eI.e(168), eI.e(286), eI.e(310), eI.e(200), eI.e(309), eI.e(82)]).then((() => eI(43991)))
    }

    function vI() {
      return Promise.all([eI.e(101), eI.e(104), eI.e(119), eI.e(162), eI.e(303), eI.e(203), eI.e(168), eI.e(286), eI.e(310), eI.e(285), eI.e(200), eI.e(345), eI.e(331), eI.e(306), eI.e(317), eI.e(309), eI.e(346), eI.e(121), eI.e(89)]).then((() => eI(44041)))
    }

    function cI() {
      Promise.all([eI.e(100), eI.e(102), eI.e(101), eI.e(103), eI.e(99), eI.e(119), eI.e(343), eI.e(344), eI.e(109), eI.e(331), eI.e(311), eI.e(302), eI.e(121), eI.e(63)]).then((() => eI(44269))).catch((() => {}))
    }
    let JI = null,
      BI = !1;

    function hI() {
      eI.e(348).then((() => eI(44315))).then((II => {
        II.loadIconPack()
      }), (II => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", II)
      }))
    }

    function pI() {
      return KI.d.cancelDownloadForJoin(), (0, SI.b)(), (0, XI.e)(), (0, fI.c)(), (0, aI.g)(), JI = null, (0, uI.k)() && (0, aI.u)(hI), (0, uI.g)() && (BI || (BI = !0, yI.i.subscribe("gameJoined", (() => {
        JI = null
      })), yI.i.subscribe("gamePlayable", (() => {
        JI = performance.now()
      }))), eI.e(52).then((() => eI(44324))).then((II => {
        let {
          startJsHeapCutReport: LI
        } = II;
        LI(JI)
      })).catch((II => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", II)
      }))), cI(), HI().then((II => {
        let {
          startJoinLoad: LI
        } = II;
        LI()
      }), (() => {})), TI ??= vI().then((II => ((0, GI.f)("phase_chunk"), II.startWasmPlay(), (0, GI.f)("phase_start"), II.followPageUiPack((II => {
        AI.b.showGamePack(II)
      })), II)), (II => {
        throw TI = null, II
      })), TI
    }

    function zI() {
      return cI(), eI.e(157).then((() => eI(44331))).catch((() => {})), vI().then((() => {
        (0, GI.f)("phase_chunk")
      }))
    }

    function dI() {
      return vI().then((II => {
        II.startWasmPreviews(), II.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);