export const id = 228;
export const ids = [228];
export const modules = {
  13111: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      f: () => Hk
    });
    var Qk = Gk(902),
      hk = Gk(2182);
    class ck {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(kk) || this.marks.set(kk, mk)
      }
      markAnswer(kk, mk) {
        this.mark("ahead" === kk ? "phase_ahead_answered" : "phase_own_answered", mk.at);
        const Gk = "ahead" === kk ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === mk.askedAt || this.asks.has(Gk) || this.asks.set(Gk, {
          sentAtMs: mk.askedAt,
          readAtMs: mk.at
        })
      }
      arrivals() {
        return Qk.P.flatMap((kk => {
          const mk = this.asks.get(kk),
            Gk = void 0 === mk ? void 0 : (0, hk.e)(mk.sentAtMs, mk.readAtMs);
          return void 0 === Gk ? [] : [
            [kk, Gk]
          ]
        }))
      }
      marked() {
        return Qk.P.flatMap((kk => {
          var mk;
          const Gk = null !== (mk = this.marks.get(kk)) && void 0 !== mk ? mk : xk.marks.get(kk);
          return void 0 === Gk ? [] : [
            [kk, Gk]
          ]
        }))
      }
    }
    const xk = new ck;

    function Hk(kk) {
      xk.mark(kk)
    }
  },
  13108: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      importClientLoad: () => nk,
      loadWasmPlay: () => pk,
      loadWasmPlayAhead: () => qk,
      loadWasmPreviews: () => Ck
    });
    var Qk = Gk(6143),
      hk = Gk(3252),
      ck = Gk(3003),
      xk = Gk(7193),
      Hk = Gk(5240),
      Jk = Gk(7225),
      dk = Gk(13111),
      Zk = Gk(5969),
      jk = Gk(27);
    let Mk = null;

    function nk() {
      return Promise.all([Gk.e(104), Gk.e(119), Gk.e(303), Gk.e(203), Gk.e(168), Gk.e(286), Gk.e(310), Gk.e(200), Gk.e(309), Gk.e(82)]).then((() => Gk(44057)))
    }

    function ek() {
      return Promise.all([Gk.e(101), Gk.e(104), Gk.e(119), Gk.e(162), Gk.e(303), Gk.e(203), Gk.e(168), Gk.e(286), Gk.e(310), Gk.e(285), Gk.e(200), Gk.e(345), Gk.e(331), Gk.e(306), Gk.e(317), Gk.e(309), Gk.e(346), Gk.e(121), Gk.e(89)]).then((() => Gk(44103)))
    }

    function Xk() {
      Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(119), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(331), Gk.e(311), Gk.e(302), Gk.e(121), Gk.e(63)]).then((() => Gk(44313))).catch((() => {}))
    }
    let Uk = null,
      gk = !1;

    function lk() {
      Gk.e(348).then((() => Gk(44373))).then((kk => {
        kk.loadIconPack()
      }), (kk => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", kk)
      }))
    }

    function pk() {
      return xk.e.cancelDownloadForJoin(), (0, Hk.d)(), (0, hk.e)(), (0, Jk.d)(), (0, ck.l)(), Uk = null, (0, Zk.k)() && (0, ck.w)(lk), (0, Zk.g)() && (gk || (gk = !0, jk.l.subscribe("gameJoined", (() => {
        Uk = null
      })), jk.l.subscribe("gamePlayable", (() => {
        Uk = performance.now()
      }))), Gk.e(52).then((() => Gk(44375))).then((kk => {
        let {
          startJsHeapCutReport: mk
        } = kk;
        mk(Uk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", kk)
      }))), Xk(), nk().then((kk => {
        let {
          startJoinLoad: mk
        } = kk;
        mk()
      }), (() => {})), Mk ??= ek().then((kk => ((0, dk.f)("phase_chunk"), kk.startWasmPlay(), (0, dk.f)("phase_start"), kk.followPageUiPack((kk => {
        Qk.b.showGamePack(kk)
      })), kk)), (kk => {
        throw Mk = null, kk
      })), Mk
    }

    function qk() {
      return Xk(), Gk.e(157).then((() => Gk(44377))).catch((() => {})), ek().then((() => {
        (0, dk.f)("phase_chunk")
      }))
    }

    function Ck() {
      return ek().then((kk => {
        kk.startWasmPreviews(), kk.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);