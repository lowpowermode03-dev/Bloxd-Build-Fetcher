export const id = 234;
export const ids = [234];
export const modules = {
  13719: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      d: () => vh
    });
    var xh = Bh(886),
      Vh = Bh(2208);
    class kh {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(hh) || this.marks.set(hh, bh)
      }
      markAnswer(hh, bh) {
        this.mark("ahead" === hh ? "phase_ahead_answered" : "phase_own_answered", bh.at);
        const Bh = "ahead" === hh ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === bh.askedAt || this.asks.has(Bh) || this.asks.set(Bh, {
          sentAtMs: bh.askedAt,
          readAtMs: bh.at
        })
      }
      arrivals() {
        return xh.qb.flatMap((hh => {
          const bh = this.asks.get(hh),
            Bh = void 0 === bh ? void 0 : (0, Vh.c)(bh.sentAtMs, bh.readAtMs);
          return void 0 === Bh ? [] : [
            [hh, Bh]
          ]
        }))
      }
      marked() {
        return xh.qb.flatMap((hh => {
          var bh;
          const Bh = null !== (bh = this.marks.get(hh)) && void 0 !== bh ? bh : Oh.marks.get(hh);
          return void 0 === Bh ? [] : [
            [hh, Bh]
          ]
        }))
      }
    }
    const Oh = new kh;

    function vh(hh) {
      Oh.mark(hh)
    }
  },
  13710: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      importClientLoad: () => Th,
      loadWasmPlay: () => mh,
      loadWasmPlayAhead: () => wh,
      loadWasmPreviews: () => lh
    });
    var xh = Bh(6654),
      Vh = Bh(3607),
      kh = Bh(3052),
      Oh = Bh(7672),
      vh = Bh(5793),
      Zh = Bh(7696),
      Rh = Bh(13719),
      nh = Bh(6408),
      oh = Bh(23);
    let Wh = null;

    function Th() {
      return Promise.all([Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(172), Bh.e(123), Bh.e(316), Bh.e(305), Bh.e(205), Bh.e(315), Bh.e(84)]).then((() => Bh(44473)))
    }

    function Hh() {
      return Promise.all([Bh.e(103), Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(166), Bh.e(152), Bh.e(172), Bh.e(123), Bh.e(316), Bh.e(305), Bh.e(312), Bh.e(290), Bh.e(205), Bh.e(349), Bh.e(335), Bh.e(311), Bh.e(322), Bh.e(315), Bh.e(126), Bh.e(91)]).then((() => Bh(44531)))
    }

    function th() {
      Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(122), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(335), Bh.e(124), Bh.e(307), Bh.e(126), Bh.e(65)]).then((() => Bh(44797))).catch((() => {}))
    }
    let fh = null,
      Xh = !1;

    function Kh() {
      Bh.e(351).then((() => Bh(44847))).then((hh => {
        hh.loadIconPack()
      }), (hh => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", hh)
      }))
    }

    function mh() {
      return Oh.c.cancelDownloadForJoin(), (0, vh.e)(), (0, Vh.e)(), (0, Zh.h)(), (0, kh.h)(), fh = null, (0, nh.j)() && (0, kh.q)(Kh), (0, nh.g)() && (Xh || (Xh = !0, oh.i.subscribe("gameJoined", (() => {
        fh = null
      })), oh.i.subscribe("gamePlayable", (() => {
        fh = performance.now()
      }))), Bh.e(54).then((() => Bh(44854))).then((hh => {
        let {
          startJsHeapCutReport: bh
        } = hh;
        bh(fh)
      })).catch((hh => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", hh)
      }))), th(), Th().then((hh => {
        let {
          startJoinLoad: bh
        } = hh;
        bh()
      }), (() => {})), Wh ??= Hh().then((hh => ((0, Rh.d)("phase_chunk"), hh.startWasmPlay(), (0, Rh.d)("phase_start"), hh.followPageUiPack((hh => {
        xh.c.showGamePack(hh)
      })), hh)), (hh => {
        throw Wh = null, hh
      })), Wh
    }

    function wh() {
      return th(), Bh.e(161).then((() => Bh(44861))).catch((() => {})), Hh().then((() => {
        (0, Rh.d)("phase_chunk")
      }))
    }

    function lh() {
      return Hh().then((hh => {
        hh.startWasmPreviews(), hh.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);