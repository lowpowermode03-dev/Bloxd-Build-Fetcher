export const id = 233;
export const ids = [232, 233];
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
  13604: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ,
      f: () => GZ,
      i: () => yZ,
      m: () => pZ,
      o: () => rZ
    });
    let aZ = null,
      sZ = 0;

    function GZ(ZZ, fZ) {
      return `${fZ}\n${null!==ZZ&&void 0!==ZZ?ZZ:""}`
    }

    function pZ(ZZ) {
      null === ZZ && sZ++, aZ = ZZ
    }

    function yZ() {
      return sZ
    }

    function rZ(ZZ) {
      const fZ = aZ;
      return aZ = null, null !== fZ && fZ.key === ZZ ? fZ.settled : null
    }

    function NZ(ZZ, fZ, QZ, aZ) {
      let sZ = !1;
      const GZ = () => {
        null !== fZ && !sZ && aZ() && (sZ = !0, fZ())
      };
      null !== fZ && setTimeout(GZ, 0), ZZ.then((ZZ => {
        GZ(), QZ(ZZ)
      }))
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
  },
  13601: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ,
      d: () => gZ
    });
    var aZ = QZ(459),
      sZ = QZ(2379),
      GZ = QZ(6675),
      pZ = QZ(7143),
      yZ = QZ(2325);
    const rZ = new WeakSet;

    function NZ(ZZ) {
      return !0 !== ZZ.GZ && !(0, yZ.d)(ZZ.error)
    }

    function gZ(ZZ) {
      const fZ = ZZ.asError(),
        {
          debugResult: QZ
        } = fZ;
      if (rZ.has(QZ) || !NZ(QZ)) return;
      rZ.add(QZ), console.log("Failed to join lobby:", fZ.message);
      const yZ = "timedOut" === QZ.gameServerUnreachable;
      (0, sZ.reportClientError)("matchmake_failed", fZ.message, yZ ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : aZ.n[fZ.code]);
      const {
        error: gZ
      } = QZ;
      if (gZ instanceof GZ.k && "default" !== gZ.packSource) {
        const ZZ = (0, pZ.g)("js", "game" === gZ.packSource ? "game" : "page", (0, pZ.h)(gZ));
        (0, sZ.reportClientError)("texture_pack", gZ, ZZ)
      }
    }
  },
  13607: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => CZ,
      g: () => rZ,
      i: () => NZ,
      l: () => IZ,
      p: () => KZ
    });
    var aZ = QZ(459),
      sZ = QZ(1552),
      GZ = QZ(2374);
    const pZ = 5e3;

    function yZ(ZZ) {
      return ZZ.code !== aZ.n.REQUEST_TO_MATCHMAKING || !0 === ZZ.debugResult.GZ ? null : void 0 !== ZZ.debugResult.error ? (0, GZ.b)(ZZ.debugResult.error) ? "unreachable" : null : ZZ.message === aZ.o || ZZ.message === aZ.k ? "noServer" : null
    }

    function rZ(ZZ, fZ) {
      return sZ.d.errorWithCode(ZZ, aZ.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== fZ && Number.isFinite(fZ) ? {
          retryAfterMs: fZ
        } : {}
      })
    }

    function NZ(ZZ) {
      return sZ.d.errorWithCode(String(ZZ), aZ.n.REQUEST_TO_MATCHMAKING, {
        error: ZZ,
        severity: "medium"
      })
    }
    const gZ = new WeakSet;

    function IZ(ZZ) {
      gZ.add(ZZ)
    }
    class CZ {
      constructor(ZZ, fZ) {
        this.joinSignal = ZZ, this.onWaiting = fZ, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, gZ.has(ZZ) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const QZ = function(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const aZ = Math.min(Math.max(ZZ * 2 ** fZ, 2e3), 15e3);
            return Math.round(aZ * (.75 + .5 * QZ()))
          }(ZZ, null === fZ ? this.restartWaits : this.transientWaits),
          aZ = performance.now();
        let sZ;
        return null === fZ ? (this.deadline ??= aZ + 18e4, sZ = this.deadline) : (this.transientDeadline ??= fZ + 6e4, sZ = this.transientDeadline), aZ + QZ > sZ ? "over" : (null === fZ ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ZZ, fZ) {
            if (fZ.aborted) return Promise.resolve(!1);
            return new Promise((QZ => {
              const aZ = () => {
                  clearTimeout(sZ), QZ(!1)
                },
                sZ = setTimeout((() => {
                  fZ.removeEventListener("abort", aZ), QZ(!0)
                }), ZZ);
              fZ.addEventListener("abort", aZ, {
                once: !0
              })
            }))
          }(QZ, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function KZ(ZZ, fZ, QZ) {
      let aZ = ZZ,
        GZ = !1;
      for (;;) {
        var rZ;
        if (!aZ.result.isError()) return QZ.placed(), aZ;
        const ZZ = aZ.result.asError(),
          {
            retryAfterMs: NZ,
            ...gZ
          } = ZZ.debugResult,
          IZ = void 0 === NZ ? yZ(ZZ) : null;
        if (void 0 === NZ && null === IZ) return aZ;
        const CZ = await QZ.waitToAskAgain(null !== NZ && void 0 !== NZ ? NZ : pZ, null === IZ ? null : null !== (rZ = aZ.askedAt) && void 0 !== rZ ? rZ : aZ.at);
        if ("left" === CZ) return null;
        if ("over" === CZ) {
          if (null !== IZ && !GZ) return aZ;
          return {
            result: sZ.d.errorWithCode(ZZ.message, ZZ.code, {
              ...gZ,
              serverWaitEnded: !0
            }),
            at: aZ.at,
            askedAt: aZ.askedAt
          }
        }
        GZ ||= null !== IZ, aZ = await fZ("unreachable" === IZ)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);