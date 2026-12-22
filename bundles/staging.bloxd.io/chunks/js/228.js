export const id = 228;
export const ids = [228];
export const modules = {
  13101: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      g: () => pF
    });
    var EF = yF(865),
      VF = yF(2248);
    class UF {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(FF) || this.marks.set(FF, LF)
      }
      markAnswer(FF, LF) {
        this.mark("ahead" === FF ? "phase_ahead_answered" : "phase_own_answered", LF.at);
        const yF = "ahead" === FF ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === LF.askedAt || this.asks.has(yF) || this.asks.set(yF, {
          sentAtMs: LF.askedAt,
          readAtMs: LF.at
        })
      }
      arrivals() {
        return EF.Y.flatMap((FF => {
          const LF = this.asks.get(FF),
            yF = void 0 === LF ? void 0 : (0, VF.f)(LF.sentAtMs, LF.readAtMs);
          return void 0 === yF ? [] : [
            [FF, yF]
          ]
        }))
      }
      marked() {
        return EF.Y.flatMap((FF => {
          var LF;
          const yF = null !== (LF = this.marks.get(FF)) && void 0 !== LF ? LF : ZF.marks.get(FF);
          return void 0 === yF ? [] : [
            [FF, yF]
          ]
        }))
      }
    }
    const ZF = new UF;

    function pF(FF) {
      ZF.mark(FF)
    }
  },
  13093: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      importClientLoad: () => CF,
      loadWasmPlay: () => QF,
      loadWasmPlayAhead: () => MF,
      loadWasmPreviews: () => wF
    });
    var EF = yF(6148),
      VF = yF(3245),
      UF = yF(3014),
      ZF = yF(7180),
      pF = yF(5181),
      uF = yF(7217),
      HF = yF(13101),
      NF = yF(5953),
      rF = yF(22);
    let AF = null;

    function CF() {
      return Promise.all([yF.e(104), yF.e(119), yF.e(303), yF.e(203), yF.e(168), yF.e(286), yF.e(310), yF.e(200), yF.e(309), yF.e(82)]).then((() => yF(44129)))
    }

    function JF() {
      return Promise.all([yF.e(101), yF.e(104), yF.e(119), yF.e(162), yF.e(303), yF.e(203), yF.e(168), yF.e(286), yF.e(310), yF.e(285), yF.e(200), yF.e(345), yF.e(331), yF.e(306), yF.e(317), yF.e(309), yF.e(346), yF.e(121), yF.e(89)]).then((() => yF(44186)))
    }

    function GF() {
      Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(119), yF.e(343), yF.e(344), yF.e(109), yF.e(331), yF.e(311), yF.e(302), yF.e(121), yF.e(63)]).then((() => yF(44397))).catch((() => {}))
    }
    let eF = null,
      bF = !1;

    function vF() {
      yF.e(348).then((() => yF(44461))).then((FF => {
        FF.loadIconPack()
      }), (FF => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", FF)
      }))
    }

    function QF() {
      return ZF.e.cancelDownloadForJoin(), (0, pF.c)(), (0, VF.d)(), (0, uF.e)(), (0, UF.l)(), eF = null, (0, NF.m)() && (0, UF.v)(vF), (0, NF.j)() && (bF || (bF = !0, rF.j.subscribe("gameJoined", (() => {
        eF = null
      })), rF.j.subscribe("gamePlayable", (() => {
        eF = performance.now()
      }))), yF.e(52).then((() => yF(44469))).then((FF => {
        let {
          startJsHeapCutReport: LF
        } = FF;
        LF(eF)
      })).catch((FF => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", FF)
      }))), GF(), CF().then((FF => {
        let {
          startJoinLoad: LF
        } = FF;
        LF()
      }), (() => {})), AF ??= JF().then((FF => ((0, HF.g)("phase_chunk"), FF.startWasmPlay(), (0, HF.g)("phase_start"), FF.followPageUiPack((FF => {
        EF.d.showGamePack(FF)
      })), FF)), (FF => {
        throw AF = null, FF
      })), AF
    }

    function MF() {
      return GF(), yF.e(157).then((() => yF(44473))).catch((() => {})), JF().then((() => {
        (0, HF.g)("phase_chunk")
      }))
    }

    function wF() {
      return JF().then((FF => {
        FF.startWasmPreviews(), FF.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);