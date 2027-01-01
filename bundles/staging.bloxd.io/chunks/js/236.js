export const id = 236;
export const ids = [236];
export const modules = {
  14052: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => yC
    });
    var IC = zC(984),
      wC = zC(2300);
    class cC {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(CC) || this.marks.set(CC, FC)
      }
      markAnswer(CC, FC) {
        this.mark("ahead" === CC ? "phase_ahead_answered" : "phase_own_answered", FC.at);
        const zC = "ahead" === CC ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === FC.askedAt || this.asks.has(zC) || this.asks.set(zC, {
          sentAtMs: FC.askedAt,
          readAtMs: FC.at
        })
      }
      arrivals() {
        return IC.jb.flatMap((CC => {
          const FC = this.asks.get(CC),
            zC = void 0 === FC ? void 0 : (0, wC.d)(FC.sentAtMs, FC.readAtMs);
          return void 0 === zC ? [] : [
            [CC, zC]
          ]
        }))
      }
      marked() {
        return IC.jb.flatMap((CC => {
          var FC;
          const zC = null !== (FC = this.marks.get(CC)) && void 0 !== FC ? FC : gC.marks.get(CC);
          return void 0 === zC ? [] : [
            [CC, zC]
          ]
        }))
      }
    }
    const gC = new cC;

    function yC(CC) {
      gC.mark(CC)
    }
  },
  14047: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      importClientLoad: () => MC,
      loadWasmPlay: () => UC,
      loadWasmPlayAhead: () => SC,
      loadWasmPreviews: () => PC
    });
    var IC = zC(6956),
      wC = zC(3785),
      cC = zC(3230),
      gC = zC(8009),
      yC = zC(6104),
      kC = zC(8027),
      GC = zC(14052),
      vC = zC(6734),
      pC = zC(37);
    let nC = null;

    function MC() {
      return Promise.all([zC.e(107), zC.e(123), zC.e(311), zC.e(153), zC.e(173), zC.e(124), zC.e(319), zC.e(308), zC.e(207), zC.e(318), zC.e(84)]).then((() => zC(44766)))
    }

    function NC() {
      return Promise.all([zC.e(104), zC.e(107), zC.e(123), zC.e(311), zC.e(166), zC.e(153), zC.e(173), zC.e(124), zC.e(319), zC.e(315), zC.e(308), zC.e(293), zC.e(207), zC.e(353), zC.e(339), zC.e(314), zC.e(325), zC.e(318), zC.e(127), zC.e(91)]).then((() => zC(44822)))
    }

    function iC() {
      Promise.all([zC.e(103), zC.e(102), zC.e(105), zC.e(104), zC.e(106), zC.e(101), zC.e(123), zC.e(315), zC.e(351), zC.e(352), zC.e(113), zC.e(339), zC.e(125), zC.e(310), zC.e(127), zC.e(65)]).then((() => zC(45075))).catch((() => {}))
    }
    let tC = null,
      JC = !1;

    function fC() {
      zC.e(355).then((() => zC(45141))).then((CC => {
        CC.loadIconPack()
      }), (CC => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", CC)
      }))
    }

    function UC() {
      return gC.e.cancelDownloadForJoin(), (0, yC.c)(), (0, wC.f)(), (0, kC.g)(), (0, cC.k)(), tC = null, (0, vC.f)() && (0, cC.u)(fC), (0, vC.e)() && (JC || (JC = !0, pC.k.subscribe("gameJoined", (() => {
        tC = null
      })), pC.k.subscribe("gamePlayable", (() => {
        tC = performance.now()
      }))), zC.e(54).then((() => zC(45145))).then((CC => {
        let {
          startJsHeapCutReport: FC
        } = CC;
        FC(tC)
      })).catch((CC => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", CC)
      }))), iC(), MC().then((CC => {
        let {
          startJoinLoad: FC
        } = CC;
        FC()
      }), (() => {})), nC ??= NC().then((CC => ((0, GC.d)("phase_chunk"), CC.startWasmPlay(), (0, GC.d)("phase_start"), CC.followPageUiPack((CC => {
        IC.c.showGamePack(CC)
      })), CC)), (CC => {
        throw nC = null, CC
      })), nC
    }

    function SC() {
      return iC(), zC.e(162).then((() => zC(45152))).catch((() => {})), NC().then((() => {
        (0, GC.d)("phase_chunk")
      }))
    }

    function PC() {
      return NC().then((CC => {
        CC.startWasmPreviews(), CC.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);