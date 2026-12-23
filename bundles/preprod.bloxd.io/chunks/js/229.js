export const id = 229;
export const ids = [229];
export const modules = {
  13144: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      d: () => KV
    });
    var kV = FV(940),
      iV = FV(2295);
    class lV {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(VV) || this.marks.set(VV, GV)
      }
      markAnswer(VV, GV) {
        this.mark("ahead" === VV ? "phase_ahead_answered" : "phase_own_answered", GV.at);
        const FV = "ahead" === VV ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === GV.askedAt || this.asks.has(FV) || this.asks.set(FV, {
          sentAtMs: GV.askedAt,
          readAtMs: GV.at
        })
      }
      arrivals() {
        return kV.W.flatMap((VV => {
          const GV = this.asks.get(VV),
            FV = void 0 === GV ? void 0 : (0, iV.c)(GV.sentAtMs, GV.readAtMs);
          return void 0 === FV ? [] : [
            [VV, FV]
          ]
        }))
      }
      marked() {
        return kV.W.flatMap((VV => {
          var GV;
          const FV = null !== (GV = this.marks.get(VV)) && void 0 !== GV ? GV : fV.marks.get(VV);
          return void 0 === FV ? [] : [
            [VV, FV]
          ]
        }))
      }
    }
    const fV = new lV;

    function KV(VV) {
      fV.mark(VV)
    }
  },
  13140: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      importClientLoad: () => LV,
      loadWasmPlay: () => wV,
      loadWasmPlayAhead: () => oV,
      loadWasmPreviews: () => OV
    });
    var kV = FV(6143),
      iV = FV(3270),
      lV = FV(3036),
      fV = FV(7234),
      KV = FV(5241),
      yV = FV(7282),
      IV = FV(13144),
      dV = FV(5951),
      XV = FV(27);
    let MV = null;

    function LV() {
      return Promise.all([FV.e(104), FV.e(119), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(201), FV.e(308), FV.e(82)]).then((() => FV(44034)))
    }

    function jV() {
      return Promise.all([FV.e(101), FV.e(104), FV.e(119), FV.e(164), FV.e(302), FV.e(204), FV.e(170), FV.e(286), FV.e(309), FV.e(285), FV.e(201), FV.e(344), FV.e(330), FV.e(305), FV.e(316), FV.e(308), FV.e(345), FV.e(121), FV.e(89)]).then((() => FV(44096)))
    }

    function RV() {
      Promise.all([FV.e(100), FV.e(102), FV.e(101), FV.e(103), FV.e(99), FV.e(119), FV.e(342), FV.e(343), FV.e(109), FV.e(330), FV.e(310), FV.e(301), FV.e(121), FV.e(63)]).then((() => FV(44289))).catch((() => {}))
    }
    let eV = null,
      gV = !1;

    function YV() {
      FV.e(347).then((() => FV(44347))).then((VV => {
        VV.loadIconPack()
      }), (VV => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", VV)
      }))
    }

    function wV() {
      return fV.b.cancelDownloadForJoin(), (0, KV.e)(), (0, iV.i)(), (0, yV.f)(), (0, lV.j)(), eV = null, (0, dV.q)() && (0, lV.r)(YV), (0, dV.m)() && (gV || (gV = !0, XV.i.subscribe("gameJoined", (() => {
        eV = null
      })), XV.i.subscribe("gamePlayable", (() => {
        eV = performance.now()
      }))), FV.e(52).then((() => FV(44351))).then((VV => {
        let {
          startJsHeapCutReport: GV
        } = VV;
        GV(eV)
      })).catch((VV => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", VV)
      }))), RV(), LV().then((VV => {
        let {
          startJoinLoad: GV
        } = VV;
        GV()
      }), (() => {})), MV ??= jV().then((VV => ((0, IV.d)("phase_chunk"), VV.startWasmPlay(), (0, IV.d)("phase_start"), VV.followPageUiPack((VV => {
        kV.e.showGamePack(VV)
      })), VV)), (VV => {
        throw MV = null, VV
      })), MV
    }

    function oV() {
      return RV(), FV.e(159).then((() => FV(44358))).catch((() => {})), jV().then((() => {
        (0, IV.d)("phase_chunk")
      }))
    }

    function OV() {
      return jV().then((VV => {
        VV.startWasmPreviews(), VV.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);