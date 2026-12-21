export const id = 218;
export const ids = [218];
export const modules = {
  12890: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      f: () => UE
    });
    var uE = XE(937),
      OE = XE(2273);
    class pE {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(EE) || this.marks.set(EE, mE)
      }
      markAnswer(EE, mE) {
        this.mark("ahead" === EE ? "phase_ahead_answered" : "phase_own_answered", mE.at);
        const XE = "ahead" === EE ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === mE.askedAt || this.asks.has(XE) || this.asks.set(XE, {
          sentAtMs: mE.askedAt,
          readAtMs: mE.at
        })
      }
      arrivals() {
        return uE.V.flatMap((EE => {
          const mE = this.asks.get(EE),
            XE = void 0 === mE ? void 0 : (0, OE.g)(mE.sentAtMs, mE.readAtMs);
          return void 0 === XE ? [] : [
            [EE, XE]
          ]
        }))
      }
      marked() {
        return uE.V.flatMap((EE => {
          var mE;
          const XE = null !== (mE = this.marks.get(EE)) && void 0 !== mE ? mE : lE.marks.get(EE);
          return void 0 === XE ? [] : [
            [EE, XE]
          ]
        }))
      }
    }
    const lE = new pE;

    function UE(EE) {
      lE.mark(EE)
    }
  },
  12882: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      importClientLoad: () => LE,
      loadWasmPlay: () => JE,
      loadWasmPlayAhead: () => TE,
      loadWasmPreviews: () => yE
    });
    var uE = XE(6181),
      OE = XE(3233),
      pE = XE(2996),
      lE = XE(7222),
      UE = XE(5207),
      DE = XE(7263),
      qE = XE(12890),
      CE = XE(5976),
      IE = XE(33);
    let cE = null;

    function LE() {
      return Promise.all([XE.e(104), XE.e(119), XE.e(296), XE.e(189), XE.e(162), XE.e(280), XE.e(303), XE.e(188), XE.e(302), XE.e(82)]).then((() => XE(43604)))
    }

    function ME() {
      return Promise.all([XE.e(101), XE.e(104), XE.e(119), XE.e(296), XE.e(189), XE.e(162), XE.e(280), XE.e(303), XE.e(279), XE.e(188), XE.e(340), XE.e(325), XE.e(299), XE.e(339), XE.e(310), XE.e(302), XE.e(122), XE.e(341), XE.e(89)]).then((() => XE(43679)))
    }

    function eE() {
      Promise.all([XE.e(100), XE.e(102), XE.e(101), XE.e(103), XE.e(99), XE.e(119), XE.e(337), XE.e(338), XE.e(109), XE.e(325), XE.e(304), XE.e(295), XE.e(122), XE.e(63)]).then((() => XE(43872))).catch((() => {}))
    }
    let AE = null,
      PE = !1;

    function oE() {
      XE.e(343).then((() => XE(43925))).then((EE => {
        EE.loadIconPack()
      }), (EE => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", EE)
      }))
    }

    function JE() {
      return lE.c.cancelDownloadForJoin(), (0, UE.d)(), (0, OE.i)(), (0, DE.f)(), (0, pE.h)(), AE = null, (0, CE.i)() && (0, pE.q)(oE), (0, CE.h)() && (PE || (PE = !0, IE.n.subscribe("gameJoined", (() => {
        AE = null
      })), IE.n.subscribe("gamePlayable", (() => {
        AE = performance.now()
      }))), XE.e(52).then((() => XE(43927))).then((EE => {
        let {
          startJsHeapCutReport: mE
        } = EE;
        mE(AE)
      })).catch((EE => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", EE)
      }))), eE(), LE().then((EE => {
        let {
          startJoinLoad: mE
        } = EE;
        mE()
      }), (() => {})), cE ??= ME().then((EE => ((0, qE.f)("phase_chunk"), EE.startWasmPlay(), (0, qE.f)("phase_start"), EE.followPageUiPack((EE => {
        uE.c.showGamePack(EE)
      })), EE)), (EE => {
        throw cE = null, EE
      })), cE
    }

    function TE() {
      return eE(), XE.e(156).then((() => XE(43936))).catch((() => {})), ME().then((() => {
        (0, qE.f)("phase_chunk")
      }))
    }

    function yE() {
      return ME().then((EE => {
        EE.startWasmPreviews(), EE.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);