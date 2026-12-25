export const id = 231;
export const ids = [231];
export const modules = {
  13369: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      i: () => Lt
    });
    var kt = Bt(928),
      St = Bt(2211);
    class Nt {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(tt) || this.marks.set(tt, rt)
      }
      markAnswer(tt, rt) {
        this.mark("ahead" === tt ? "phase_ahead_answered" : "phase_own_answered", rt.at);
        const Bt = "ahead" === tt ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === rt.askedAt || this.asks.has(Bt) || this.asks.set(Bt, {
          sentAtMs: rt.askedAt,
          readAtMs: rt.at
        })
      }
      arrivals() {
        return kt.Z.flatMap((tt => {
          const rt = this.asks.get(tt),
            Bt = void 0 === rt ? void 0 : (0, St.e)(rt.sentAtMs, rt.readAtMs);
          return void 0 === Bt ? [] : [
            [tt, Bt]
          ]
        }))
      }
      marked() {
        return kt.Z.flatMap((tt => {
          var rt;
          const Bt = null !== (rt = this.marks.get(tt)) && void 0 !== rt ? rt : gt.marks.get(tt);
          return void 0 === Bt ? [] : [
            [tt, Bt]
          ]
        }))
      }
    }
    const gt = new Nt;

    function Lt(tt) {
      gt.mark(tt)
    }
  },
  13360: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      importClientLoad: () => Ut,
      loadWasmPlay: () => Zt,
      loadWasmPlayAhead: () => Xt,
      loadWasmPreviews: () => Qt
    });
    var kt = Bt(6299),
      St = Bt(3199),
      Nt = Bt(2998),
      gt = Bt(7359),
      Lt = Bt(5407),
      Yt = Bt(7400),
      Dt = Bt(13369),
      dt = Bt(6111),
      xt = Bt(19);
    let nt = null;

    function Ut() {
      return Promise.all([Bt.e(105), Bt.e(121), Bt.e(303), Bt.e(206), Bt.e(172), Bt.e(123), Bt.e(311), Bt.e(312), Bt.e(203), Bt.e(310), Bt.e(83)]).then((() => Bt(44073)))
    }

    function Mt() {
      return Promise.all([Bt.e(102), Bt.e(105), Bt.e(166), Bt.e(121), Bt.e(303), Bt.e(206), Bt.e(172), Bt.e(123), Bt.e(311), Bt.e(312), Bt.e(307), Bt.e(287), Bt.e(203), Bt.e(346), Bt.e(332), Bt.e(306), Bt.e(318), Bt.e(310), Bt.e(347), Bt.e(125), Bt.e(90)]).then((() => Bt(44119)))
    }

    function it() {
      Promise.all([Bt.e(101), Bt.e(103), Bt.e(102), Bt.e(104), Bt.e(100), Bt.e(121), Bt.e(344), Bt.e(345), Bt.e(307), Bt.e(110), Bt.e(332), Bt.e(124), Bt.e(302), Bt.e(125), Bt.e(64)]).then((() => Bt(44347))).catch((() => {}))
    }
    let Wt = null,
      ft = !1;

    function Kt() {
      Bt.e(349).then((() => Bt(44378))).then((tt => {
        tt.loadIconPack()
      }), (tt => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", tt)
      }))
    }

    function Zt() {
      return gt.e.cancelDownloadForJoin(), (0, Lt.b)(), (0, St.f)(), (0, Yt.d)(), (0, Nt.l)(), Wt = null, (0, dt.l)() && (0, Nt.y)(Kt), (0, dt.i)() && (ft || (ft = !0, xt.g.subscribe("gameJoined", (() => {
        Wt = null
      })), xt.g.subscribe("gamePlayable", (() => {
        Wt = performance.now()
      }))), Bt.e(53).then((() => Bt(44387))).then((tt => {
        let {
          startJsHeapCutReport: rt
        } = tt;
        rt(Wt)
      })).catch((tt => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", tt)
      }))), it(), Ut().then((tt => {
        let {
          startJoinLoad: rt
        } = tt;
        rt()
      }), (() => {})), nt ??= Mt().then((tt => ((0, Dt.i)("phase_chunk"), tt.startWasmPlay(), (0, Dt.i)("phase_start"), tt.followPageUiPack((tt => {
        kt.b.showGamePack(tt)
      })), tt)), (tt => {
        throw nt = null, tt
      })), nt
    }

    function Xt() {
      return it(), Bt.e(161).then((() => Bt(44392))).catch((() => {})), Mt().then((() => {
        (0, Dt.i)("phase_chunk")
      }))
    }

    function Qt() {
      return Mt().then((tt => {
        tt.startWasmPreviews(), tt.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);