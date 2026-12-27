export const id = 232;
export const ids = [232];
export const modules = {
  13593: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => yZ
    });
    var aZ = QZ(904),
      sZ = QZ(2206);
    class GZ {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ZZ) || this.marks.set(ZZ, fZ)
      }
      markAnswer(ZZ, fZ) {
        this.mark("ahead" === ZZ ? "phase_ahead_answered" : "phase_own_answered", fZ.at);
        const QZ = "ahead" === ZZ ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === fZ.askedAt || this.asks.has(QZ) || this.asks.set(QZ, {
          sentAtMs: fZ.askedAt,
          readAtMs: fZ.at
        })
      }
      arrivals() {
        return aZ.lb.flatMap((ZZ => {
          const fZ = this.asks.get(ZZ),
            QZ = void 0 === fZ ? void 0 : (0, sZ.g)(fZ.sentAtMs, fZ.readAtMs);
          return void 0 === QZ ? [] : [
            [ZZ, QZ]
          ]
        }))
      }
      marked() {
        return aZ.lb.flatMap((ZZ => {
          var fZ;
          const QZ = null !== (fZ = this.marks.get(ZZ)) && void 0 !== fZ ? fZ : pZ.marks.get(ZZ);
          return void 0 === QZ ? [] : [
            [ZZ, QZ]
          ]
        }))
      }
    }
    const pZ = new GZ;

    function yZ(ZZ) {
      pZ.mark(ZZ)
    }
  },
  13584: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      importClientLoad: () => KZ,
      loadWasmPlay: () => oZ,
      loadWasmPlayAhead: () => nZ,
      loadWasmPreviews: () => JZ
    });
    var aZ = QZ(6557),
      sZ = QZ(3301),
      GZ = QZ(3064),
      pZ = QZ(7627),
      yZ = QZ(5619),
      rZ = QZ(7665),
      NZ = QZ(13593),
      gZ = QZ(6349),
      IZ = QZ(23);
    let CZ = null;

    function KZ() {
      return Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(204), QZ.e(311), QZ.e(83)]).then((() => QZ(44548)))
    }

    function vZ() {
      return Promise.all([QZ.e(102), QZ.e(105), QZ.e(121), QZ.e(165), QZ.e(304), QZ.e(151), QZ.e(171), QZ.e(122), QZ.e(312), QZ.e(313), QZ.e(308), QZ.e(288), QZ.e(204), QZ.e(346), QZ.e(332), QZ.e(307), QZ.e(319), QZ.e(311), QZ.e(125), QZ.e(90)]).then((() => QZ(44599)))
    }

    function uZ() {
      Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(308), QZ.e(110), QZ.e(332), QZ.e(123), QZ.e(303), QZ.e(125), QZ.e(64)]).then((() => QZ(44851))).catch((() => {}))
    }
    let qZ = null,
      zZ = !1;

    function hZ() {
      QZ.e(348).then((() => QZ(44908))).then((ZZ => {
        ZZ.loadIconPack()
      }), (ZZ => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ZZ)
      }))
    }

    function oZ() {
      return pZ.c.cancelDownloadForJoin(), (0, yZ.c)(), (0, sZ.f)(), (0, rZ.f)(), (0, GZ.o)(), qZ = null, (0, gZ.m)() && (0, GZ.B)(hZ), (0, gZ.k)() && (zZ || (zZ = !0, IZ.l.subscribe("gameJoined", (() => {
        qZ = null
      })), IZ.l.subscribe("gamePlayable", (() => {
        qZ = performance.now()
      }))), QZ.e(53).then((() => QZ(44911))).then((ZZ => {
        let {
          startJsHeapCutReport: fZ
        } = ZZ;
        fZ(qZ)
      })).catch((ZZ => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ZZ)
      }))), uZ(), KZ().then((ZZ => {
        let {
          startJoinLoad: fZ
        } = ZZ;
        fZ()
      }), (() => {})), CZ ??= vZ().then((ZZ => ((0, NZ.d)("phase_chunk"), ZZ.startWasmPlay(), (0, NZ.d)("phase_start"), ZZ.followPageUiPack((ZZ => {
        aZ.e.showGamePack(ZZ)
      })), ZZ)), (ZZ => {
        throw CZ = null, ZZ
      })), CZ
    }

    function nZ() {
      return uZ(), QZ.e(160).then((() => QZ(44920))).catch((() => {})), vZ().then((() => {
        (0, NZ.d)("phase_chunk")
      }))
    }

    function JZ() {
      return vZ().then((ZZ => {
        ZZ.startWasmPreviews(), ZZ.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);