export const id = 231;
export const ids = [231];
export const modules = {
  13444: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      f: () => li
    });
    var ei = Ui(910),
      Ri = Ui(2260);
    class Wi {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ii) || this.marks.set(ii, ui)
      }
      markAnswer(ii, ui) {
        this.mark("ahead" === ii ? "phase_ahead_answered" : "phase_own_answered", ui.at);
        const Ui = "ahead" === ii ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ui.askedAt || this.asks.has(Ui) || this.asks.set(Ui, {
          sentAtMs: ui.askedAt,
          readAtMs: ui.at
        })
      }
      arrivals() {
        return ei.eb.flatMap((ii => {
          const ui = this.asks.get(ii),
            Ui = void 0 === ui ? void 0 : (0, Ri.f)(ui.sentAtMs, ui.readAtMs);
          return void 0 === Ui ? [] : [
            [ii, Ui]
          ]
        }))
      }
      marked() {
        return ei.eb.flatMap((ii => {
          var ui;
          const Ui = null !== (ui = this.marks.get(ii)) && void 0 !== ui ? ui : mi.marks.get(ii);
          return void 0 === Ui ? [] : [
            [ii, Ui]
          ]
        }))
      }
    }
    const mi = new Wi;

    function li(ii) {
      mi.mark(ii)
    }
  },
  13439: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      importClientLoad: () => Di,
      loadWasmPlay: () => di,
      loadWasmPlayAhead: () => si,
      loadWasmPreviews: () => Oi
    });
    var ei = Ui(6464),
      Ri = Ui(3252),
      Wi = Ui(3045),
      mi = Ui(7473),
      li = Ui(5526),
      Gi = Ui(7513),
      Ii = Ui(13444),
      vi = Ui(6264),
      Si = Ui(31);
    let Pi = null;

    function Di() {
      return Promise.all([Ui.e(105), Ui.e(121), Ui.e(303), Ui.e(206), Ui.e(172), Ui.e(123), Ui.e(311), Ui.e(312), Ui.e(203), Ui.e(310), Ui.e(83)]).then((() => Ui(44004)))
    }

    function Zi() {
      return Promise.all([Ui.e(102), Ui.e(105), Ui.e(166), Ui.e(121), Ui.e(303), Ui.e(206), Ui.e(172), Ui.e(123), Ui.e(311), Ui.e(312), Ui.e(307), Ui.e(287), Ui.e(203), Ui.e(346), Ui.e(332), Ui.e(306), Ui.e(318), Ui.e(310), Ui.e(347), Ui.e(125), Ui.e(90)]).then((() => Ui(44063)))
    }

    function Xi() {
      Promise.all([Ui.e(101), Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(121), Ui.e(344), Ui.e(345), Ui.e(307), Ui.e(110), Ui.e(332), Ui.e(124), Ui.e(302), Ui.e(125), Ui.e(64)]).then((() => Ui(44272))).catch((() => {}))
    }
    let Qi = null,
      zi = !1;

    function Yi() {
      Ui.e(349).then((() => Ui(44327))).then((ii => {
        ii.loadIconPack()
      }), (ii => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ii)
      }))
    }

    function di() {
      return mi.c.cancelDownloadForJoin(), (0, li.e)(), (0, Ri.f)(), (0, Gi.g)(), (0, Wi.k)(), Qi = null, (0, vi.o)() && (0, Wi.y)(Yi), (0, vi.l)() && (zi || (zi = !0, Si.h.subscribe("gameJoined", (() => {
        Qi = null
      })), Si.h.subscribe("gamePlayable", (() => {
        Qi = performance.now()
      }))), Ui.e(53).then((() => Ui(44329))).then((ii => {
        let {
          startJsHeapCutReport: ui
        } = ii;
        ui(Qi)
      })).catch((ii => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ii)
      }))), Xi(), Di().then((ii => {
        let {
          startJoinLoad: ui
        } = ii;
        ui()
      }), (() => {})), Pi ??= Zi().then((ii => ((0, Ii.f)("phase_chunk"), ii.startWasmPlay(), (0, Ii.f)("phase_start"), ii.followPageUiPack((ii => {
        ei.b.showGamePack(ii)
      })), ii)), (ii => {
        throw Pi = null, ii
      })), Pi
    }

    function si() {
      return Xi(), Ui.e(161).then((() => Ui(44338))).catch((() => {})), Zi().then((() => {
        (0, Ii.f)("phase_chunk")
      }))
    }

    function Oi() {
      return Zi().then((ii => {
        ii.startWasmPreviews(), ii.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);