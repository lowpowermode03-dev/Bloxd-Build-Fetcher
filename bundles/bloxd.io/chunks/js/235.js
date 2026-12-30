export const id = 235;
export const ids = [235];
export const modules = {
  13733: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      f: () => gm
    });
    var am = Qm(896),
      Xm = Qm(2255);
    class Om {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(mm) || this.marks.set(mm, xm)
      }
      markAnswer(mm, xm) {
        this.mark("ahead" === mm ? "phase_ahead_answered" : "phase_own_answered", xm.at);
        const Qm = "ahead" === mm ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === xm.askedAt || this.asks.has(Qm) || this.asks.set(Qm, {
          sentAtMs: xm.askedAt,
          readAtMs: xm.at
        })
      }
      arrivals() {
        return am.pb.flatMap((mm => {
          const xm = this.asks.get(mm),
            Qm = void 0 === xm ? void 0 : (0, Xm.f)(xm.sentAtMs, xm.readAtMs);
          return void 0 === Qm ? [] : [
            [mm, Qm]
          ]
        }))
      }
      marked() {
        return am.pb.flatMap((mm => {
          var xm;
          const Qm = null !== (xm = this.marks.get(mm)) && void 0 !== xm ? xm : nm.marks.get(mm);
          return void 0 === Qm ? [] : [
            [mm, Qm]
          ]
        }))
      }
    }
    const nm = new Om;

    function gm(mm) {
      nm.mark(mm)
    }
  },
  13729: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      importClientLoad: () => Fm,
      loadWasmPlay: () => tm,
      loadWasmPlayAhead: () => Jm,
      loadWasmPreviews: () => Am
    });
    var am = Qm(6803),
      Xm = Qm(3720),
      Om = Qm(3132),
      nm = Qm(7852),
      gm = Qm(6055),
      Ym = Qm(7876),
      cm = Qm(13733),
      Km = Qm(6610),
      ym = Qm(23);
    let em = null;

    function Fm() {
      return Promise.all([Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(173), Qm.e(124), Qm.e(318), Qm.e(307), Qm.e(206), Qm.e(317), Qm.e(84)]).then((() => Qm(44473)))
    }

    function bm() {
      return Promise.all([Qm.e(104), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(167), Qm.e(153), Qm.e(173), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(307), Qm.e(292), Qm.e(206), Qm.e(351), Qm.e(337), Qm.e(313), Qm.e(324), Qm.e(317), Qm.e(127), Qm.e(91)]).then((() => Qm(44515)))
    }

    function Vm() {
      Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(123), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(337), Qm.e(125), Qm.e(309), Qm.e(127), Qm.e(65)]).then((() => Qm(44744))).catch((() => {}))
    }
    let Dm = null,
      um = !1;

    function Pm() {
      Qm.e(353).then((() => Qm(44795))).then((mm => {
        mm.loadIconPack()
      }), (mm => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", mm)
      }))
    }

    function tm() {
      return nm.e.cancelDownloadForJoin(), (0, gm.b)(), (0, Xm.e)(), (0, Ym.f)(), (0, Om.h)(), Dm = null, (0, Km.l)() && (0, Om.v)(Pm), (0, Km.h)() && (um || (um = !0, ym.k.subscribe("gameJoined", (() => {
        Dm = null
      })), ym.k.subscribe("gamePlayable", (() => {
        Dm = performance.now()
      }))), Qm.e(54).then((() => Qm(44797))).then((mm => {
        let {
          startJsHeapCutReport: xm
        } = mm;
        xm(Dm)
      })).catch((mm => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", mm)
      }))), Vm(), Fm().then((mm => {
        let {
          startJoinLoad: xm
        } = mm;
        xm()
      }), (() => {})), em ??= bm().then((mm => ((0, cm.f)("phase_chunk"), mm.startWasmPlay(), (0, cm.f)("phase_start"), mm.followPageUiPack((mm => {
        am.b.showGamePack(mm)
      })), mm)), (mm => {
        throw em = null, mm
      })), em
    }

    function Jm() {
      return Vm(), Qm.e(162).then((() => Qm(44803))).catch((() => {})), bm().then((() => {
        (0, cm.f)("phase_chunk")
      }))
    }

    function Am() {
      return bm().then((mm => {
        mm.startWasmPreviews(), mm.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);