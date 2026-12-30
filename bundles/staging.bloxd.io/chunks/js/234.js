export const id = 234;
export const ids = [234];
export const modules = {
  13851: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      e: () => Bm
    });
    var dm = Um(906),
      xm = Um(2271);
    class Am {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(mm) || this.marks.set(mm, Hm)
      }
      markAnswer(mm, Hm) {
        this.mark("ahead" === mm ? "phase_ahead_answered" : "phase_own_answered", Hm.at);
        const Um = "ahead" === mm ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Hm.askedAt || this.asks.has(Um) || this.asks.set(Um, {
          sentAtMs: Hm.askedAt,
          readAtMs: Hm.at
        })
      }
      arrivals() {
        return dm.hb.flatMap((mm => {
          const Hm = this.asks.get(mm),
            Um = void 0 === Hm ? void 0 : (0, xm.g)(Hm.sentAtMs, Hm.readAtMs);
          return void 0 === Um ? [] : [
            [mm, Um]
          ]
        }))
      }
      marked() {
        return dm.hb.flatMap((mm => {
          var Hm;
          const Um = null !== (Hm = this.marks.get(mm)) && void 0 !== Hm ? Hm : Dm.marks.get(mm);
          return void 0 === Um ? [] : [
            [mm, Um]
          ]
        }))
      }
    }
    const Dm = new Am;

    function Bm(mm) {
      Dm.mark(mm)
    }
  },
  13842: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      importClientLoad: () => am,
      loadWasmPlay: () => sm,
      loadWasmPlayAhead: () => pm,
      loadWasmPreviews: () => Mm
    });
    var dm = Um(6745),
      xm = Um(3705),
      Am = Um(3166),
      Dm = Um(7843),
      Bm = Um(5891),
      Pm = Um(7872),
      Lm = Um(13851),
      Fm = Um(6530),
      hm = Um(17);
    let bm = null;

    function am() {
      return Promise.all([Um.e(106), Um.e(122), Um.e(308), Um.e(152), Um.e(172), Um.e(123), Um.e(316), Um.e(305), Um.e(205), Um.e(315), Um.e(84)]).then((() => Um(44817)))
    }

    function km() {
      return Promise.all([Um.e(103), Um.e(106), Um.e(122), Um.e(308), Um.e(166), Um.e(152), Um.e(172), Um.e(123), Um.e(316), Um.e(305), Um.e(312), Um.e(290), Um.e(205), Um.e(349), Um.e(335), Um.e(311), Um.e(322), Um.e(315), Um.e(126), Um.e(91)]).then((() => Um(44875)))
    }

    function Rm() {
      Promise.all([Um.e(102), Um.e(104), Um.e(103), Um.e(105), Um.e(101), Um.e(122), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(335), Um.e(124), Um.e(307), Um.e(126), Um.e(65)]).then((() => Um(45124))).catch((() => {}))
    }
    let lm = null,
      Im = !1;

    function Nm() {
      Um.e(351).then((() => Um(45182))).then((mm => {
        mm.loadIconPack()
      }), (mm => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", mm)
      }))
    }

    function sm() {
      return Dm.b.cancelDownloadForJoin(), (0, Bm.c)(), (0, xm.f)(), (0, Pm.e)(), (0, Am.i)(), lm = null, (0, Fm.j)() && (0, Am.C)(Nm), (0, Fm.i)() && (Im || (Im = !0, hm.l.subscribe("gameJoined", (() => {
        lm = null
      })), hm.l.subscribe("gamePlayable", (() => {
        lm = performance.now()
      }))), Um.e(54).then((() => Um(45186))).then((mm => {
        let {
          startJsHeapCutReport: Hm
        } = mm;
        Hm(lm)
      })).catch((mm => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", mm)
      }))), Rm(), am().then((mm => {
        let {
          startJoinLoad: Hm
        } = mm;
        Hm()
      }), (() => {})), bm ??= km().then((mm => ((0, Lm.e)("phase_chunk"), mm.startWasmPlay(), (0, Lm.e)("phase_start"), mm.followPageUiPack((mm => {
        dm.e.showGamePack(mm)
      })), mm)), (mm => {
        throw bm = null, mm
      })), bm
    }

    function pm() {
      return Rm(), Um.e(161).then((() => Um(45191))).catch((() => {})), km().then((() => {
        (0, Lm.e)("phase_chunk")
      }))
    }

    function Mm() {
      return km().then((mm => {
        mm.startWasmPreviews(), mm.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);