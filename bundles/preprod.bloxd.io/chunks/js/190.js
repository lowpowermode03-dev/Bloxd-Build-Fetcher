export const id = 190;
export const ids = [190];
export const modules = {
  10684: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    var aZ = QZ(10690);

    function sZ() {
      return (0, aZ.h)("Leave current game and play recording?")
    }
  },
  10677: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => rZ,
      E: () => qZ,
      F: () => IZ,
      G: () => yZ,
      e: () => sZ,
      f: () => aZ,
      h: () => GZ,
      j: () => pZ,
      k: () => NZ,
      l: () => gZ,
      o: () => CZ,
      s: () => vZ,
      w: () => uZ,
      z: () => KZ
    });
    const aZ = [1, 2, 4, 8, 16, 32, 64],
      sZ = 5;

    function GZ(ZZ, fZ) {
      return Math.max(0, Math.min(ZZ, fZ))
    }

    function pZ(ZZ) {
      const fZ = ZZ.maxTick + 1,
        QZ = Math.max(1, Math.ceil(fZ / ZZ.zoomLevel)),
        aZ = Math.floor(QZ / 2);
      let sZ = ZZ.centerTick - aZ;
      sZ = Math.max(0, Math.min(sZ, ZZ.maxTick - QZ + 1));
      return {
        viewStart: sZ,
        viewEnd: Math.min(ZZ.maxTick, sZ + QZ - 1)
      }
    }

    function yZ(ZZ, fZ, QZ) {
      return QZ <= fZ ? 0 : (ZZ - fZ) / (QZ - fZ) * 100
    }

    function rZ(ZZ, fZ, QZ) {
      const aZ = QZ - fZ;
      return Math.round(fZ + ZZ / 100 * aZ)
    }

    function NZ(ZZ, fZ) {
      const QZ = Math.floor(ZZ / fZ / 60),
        aZ = Math.floor(ZZ / fZ % 60),
        sZ = ZZ % fZ;
      return `${QZ.toString().padStart(2,"0")}:${aZ.toString().padStart(2,"0")}:${sZ.toString().padStart(2,"0")}`
    }

    function gZ(ZZ) {
      return Number.isInteger(ZZ) || aZ.includes(ZZ) ? `${Math.round(ZZ)}\xd7` : `${ZZ.toFixed(1)}\xd7`
    }

    function IZ(ZZ, fZ) {
      const QZ = aZ.indexOf(ZZ);
      if (-1 !== QZ) return "in" === fZ ? aZ[Math.min(QZ + 1, aZ.length - 1)] : aZ[Math.max(QZ - 1, 0)];
      if ("in" === fZ) {
        for (const fZ of aZ)
          if (fZ >= ZZ) return fZ;
        return ZZ
      }
      for (let sZ = aZ.length - 1; sZ >= 0; sZ--)
        if (aZ[sZ] <= ZZ) return aZ[sZ];
      return aZ[0]
    }

    function CZ(ZZ, fZ) {
      const QZ = fZ.getBoundingClientRect();
      if (QZ.width <= 0) return 0;
      const aZ = (ZZ - QZ.left) / QZ.width * 100;
      return Math.max(0, Math.min(100, aZ))
    }

    function KZ(ZZ, fZ) {
      return fZ <= 0 ? 0 : ZZ / fZ * 100
    }

    function vZ(ZZ, fZ, QZ) {
      const aZ = [];
      let sZ = Math.ceil(ZZ / QZ) * QZ;
      for (; sZ <= fZ;) aZ.push(sZ), sZ += QZ;
      return aZ
    }

    function uZ(ZZ, fZ) {
      return null !== ZZ && null !== fZ && ZZ.inTick === fZ.inTick && ZZ.outTick === fZ.outTick
    }

    function qZ(ZZ, fZ, QZ, aZ) {
      const sZ = null !== QZ && (ZZ < QZ.inTick || ZZ > QZ.outTick),
        GZ = uZ(QZ, aZ);
      return {
        oC: Math.max(0, ZZ - 3 * fZ),
        clearMark: sZ && GZ,
        pastMark: sZ && !GZ
      }
    }
  },
  10663: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => vZ,
      e: () => qZ,
      h: () => uZ,
      k: () => zZ
    });
    var aZ = QZ(74),
      sZ = QZ(2637),
      GZ = QZ(10671),
      pZ = QZ(10673),
      yZ = QZ(167);
    const rZ = "Someone";
    class NZ {
      constructor(ZZ, fZ) {
        this.found = ZZ, this.scope = fZ, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ZZ.me, this.myTeam = null === ZZ.me ? void 0 : ZZ.teams.get(ZZ.me), this.subject = ZZ.ownRecording || "me" === fZ ? ZZ.me : null
      }
      shows(ZZ) {
        const {
          me: fZ,
          myTeam: QZ
        } = this, aZ = "me" === this.scope;
        switch (ZZ.kind) {
          case "kill":
            return !aZ || ZZ.killer === fZ || ZZ.victim === fZ;
          case "death":
            return !aZ || ZZ.victim === fZ;
          case "bed":
            return !aZ || ZZ.breaker === fZ || ZZ.team === QZ;
          case "feed":
            return !aZ || ZZ.actor === fZ || ZZ.targetId === fZ;
          case "armour":
            return !aZ && !this.found.ownRecording || ZZ.player === fZ;
          case "upgrade":
            return !aZ && !this.found.ownRecording || ZZ.team === QZ
        }
      }
      marker(ZZ) {
        const {
          subject: fZ
        } = this, QZ = null === fZ ? void 0 : this.myTeam;
        switch (ZZ.kind) {
          case "kill": {
            const QZ = ZZ.streak > 0 ? ` \xb7 ${ZZ.streak} kill streak` : "",
              aZ = `${ZZ.finalKill?"Final kill: ":""}${this.name(ZZ.killer)} eliminated ${this.name(ZZ.victim,"you")}${QZ}`;
            if (ZZ.victim === fZ) return {
              oC: ZZ.oC,
              icon: "skull",
              tone: "bad",
              label: aZ
            };
            const sZ = ZZ.finalKill ? "star" : ZZ.streak > 0 ? "fire" : "swords";
            return {
              oC: ZZ.oC,
              icon: sZ,
              tone: ZZ.killer === fZ ? "good" : "neutral",
              label: aZ
            }
          }
          case "death":
            return {
              oC: ZZ.oC, icon: "skull", tone: ZZ.victim === fZ ? "bad" : "neutral", label: `${this.name(ZZ.victim)} died`
            };
          case "bed": {
            var aZ;
            const sZ = null === ZZ.breaker ? null !== (aZ = ZZ.breakerName) && void 0 !== aZ ? aZ : "Something" : this.name(ZZ.breaker),
              GZ = ZZ.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,yZ.A)(ZZ.team)} bed`,
              pZ = ZZ.team === QZ ? "bad" : ZZ.breaker === fZ && null !== fZ ? "good" : "neutral";
            return {
              oC: ZZ.oC,
              icon: "hammer",
              tone: pZ,
              label: `${sZ} broke ${GZ}`
            }
          }
          case "feed": {
            const fZ = null === ZZ.targetId ? ZZ.targetName : this.name(ZZ.targetId, "you"),
              QZ = null === fZ ? "" : ` \u2192 ${fZ}`,
              aZ = "" === ZZ.withItem ? "" : ` (${ZZ.withItem})`;
            return {
              oC: ZZ.oC,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ZZ.actor)}${QZ}${aZ}`
            }
          }
          case "armour":
            return {
              oC: ZZ.oC, icon: "shield", tone: ZZ.player === fZ ? "good" : "neutral", label: `${this.name(ZZ.player)} got ${ZZ.material} armour`
            };
          case "upgrade": {
            const fZ = ZZ.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,yZ.A)(ZZ.team)} team`;
            return {
              oC: ZZ.oC,
              icon: "angles-up",
              tone: ZZ.team === QZ ? "good" : "neutral",
              label: `${fZ} upgraded armour to ${ZZ.tier}`
            }
          }
        }
      }
      name(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ZZ === this.me && this.found.ownRecording ? fZ : this.found.names.get(ZZ) || rZ
      }
    }
    var gZ = QZ(1610);
    var IZ = QZ(10677);
    const CZ = new class {
      constructor(ZZ, fZ, QZ) {
        this.scan = ZZ, this.replayId = fZ, this.playbackMark = QZ, this.listeners = new gZ.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ZZ, fZ) {
        var QZ, aZ;
        let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const GZ = ++this.opens;
        this.opening.add(GZ), this.crop = null;
        const pZ = this.startScan(ZZ, GZ, sZ);
        try {
          await fZ()
        } catch (gZ) {
          var yZ;
          throw this.opening.delete(GZ), null === (yZ = this.scanning.get(GZ)) || void 0 === yZ || yZ.abort(), this.showSettled(), gZ
        }
        this.opening.delete(GZ);
        const rZ = this.replayId(),
          NZ = this.playbackMark();
        null !== rZ && GZ > (null !== (QZ = null === (aZ = this.settled) || void 0 === aZ ? void 0 : aZ.open) && void 0 !== QZ ? QZ : this.shownOpen) && (this.settled = {
          open: GZ,
          replayId: rZ,
          scan: pZ,
          openedMark: NZ
        }), this.showSettled()
      }
      noteCrop(ZZ, fZ, QZ) {
        var aZ;
        const sZ = (null === (aZ = this.shown) || void 0 === aZ ? void 0 : aZ.replayId) === ZZ ? this.shown : null;
        this.crop = sZ && {
          fromId: ZZ,
          scan: sZ.scan,
          crops: [...sZ.crops, {
            start: fZ,
            end: QZ
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ZZ) {
        const {
          crop: fZ
        } = this;
        null !== fZ && null !== ZZ && ZZ !== fZ.fromId && (this.crop = null, this.show(ZZ, fZ.scan, fZ.crops, null))
      }
      momentsFor(ZZ) {
        return null !== this.shown && this.shown.replayId === ZZ ? this.shown.moments : null
      }
      scopeFor(ZZ) {
        return null !== this.shown && this.shown.replayId === ZZ ? this.shown.scan.scope : null
      }
      openedMarkFor(ZZ) {
        return null !== this.shown && this.shown.replayId === ZZ ? this.shown.openedMark : null
      }
      followedFor(ZZ) {
        var fZ;
        if (null === this.shown || this.shown.replayId !== ZZ) return null;
        const {
          crops: QZ,
          scan: aZ
        } = this.shown;
        return 0 === QZ.length || !0 === (null === (fZ = aZ.followed) || void 0 === fZ ? void 0 : fZ.whole) ? aZ.followed : null
      }
      chooseScope(ZZ, fZ) {
        var QZ;
        (null === (QZ = this.shown) || void 0 === QZ ? void 0 : QZ.replayId) === ZZ && (this.shown.scan.scope = fZ, this.changed())
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ)
      }
      startScan(ZZ, fZ, QZ) {
        const aZ = {
            found: null,
            scope: null,
            followed: QZ
          },
          sZ = new AbortController;
        return this.scanning.set(fZ, sZ), this.scan(ZZ, sZ.signal).then((ZZ => {
          var fZ;
          aZ.found = ZZ, (null === (fZ = this.shown) || void 0 === fZ ? void 0 : fZ.scan) === aZ && this.show(this.shown.replayId, aZ, this.shown.crops, this.shown.openedMark)
        }), (ZZ => {
          console.error(ZZ)
        })).finally((() => {
          this.scanning.delete(fZ)
        })), aZ
      }
      showSettled() {
        const {
          settled: ZZ
        } = this;
        if (null !== ZZ && ![...this.opening].some((fZ => fZ > ZZ.open)) && (this.settled = null, this.replayId() === ZZ.replayId)) {
          for (const [fZ, QZ] of this.scanning) fZ < ZZ.open && QZ.abort();
          this.shownOpen = ZZ.open, this.show(ZZ.replayId, ZZ.scan, [], ZZ.openedMark)
        }
      }
      show(ZZ, fZ, QZ, aZ) {
        const sZ = fZ.found && QZ.reduce(((ZZ, fZ) => function(ZZ, fZ, QZ) {
          const aZ = ZZ.moments.filter((ZZ => ZZ.oC >= fZ && ZZ.oC <= QZ)).map((ZZ => ({
            ...ZZ,
            oC: ZZ.oC - fZ
          })));
          return {
            ...ZZ,
            moments: aZ
          }
        }(ZZ, fZ.start, fZ.end)), fZ.found);
        this.shown = {
          replayId: ZZ,
          scan: fZ,
          crops: QZ,
          moments: sZ,
          openedMark: aZ
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ZZ => {
          ZZ()
        }))
      }
    }((async function(ZZ, fZ) {
      var aZ;
      if (ZZ.byteLength > (null !== (aZ = (0, GZ.b)().maxBytes) && void 0 !== aZ ? aZ : 1 / 0)) return null;
      const sZ = ZZ.slice(),
        pZ = await QZ.e(301).then((() => QZ(44389)));
      if (fZ.aborted) return null;
      const yZ = new pZ.default;
      return new Promise(((ZZ, QZ) => {
        fZ.addEventListener("abort", (() => {
          yZ.terminate(), ZZ(null)
        })), yZ.onmessage = fZ => {
          yZ.terminate(), ZZ(fZ.data)
        }, yZ.onerror = ZZ => {
          yZ.terminate(), QZ(new Error(`Reading the replay's moments failed: ${ZZ.message}`))
        }, yZ.postMessage(sZ, [sZ.buffer])
      }))
    }), (() => {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = sZ.gameBridge.latest("replay")) || void 0 === fZ ? void 0 : fZ.id) && void 0 !== ZZ ? ZZ : null
    }), (() => {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = sZ.gameBridge.latest("replayEdits")) || void 0 === fZ ? void 0 : fZ.playbackMark) && void 0 !== ZZ ? ZZ : null
    }));
    let KZ = !1;

    function vZ() {
      return KZ
    }
    async function uZ(ZZ, fZ) {
      const QZ = KZ;
      KZ = void 0 !== fZ.matchKey;
      try {
        await CZ.open(ZZ, (() => (0, GZ.b)().open(ZZ, fZ)), (0, pZ.b)(ZZ, fZ))
      } catch (aZ) {
        throw KZ = QZ, aZ
      }
    }

    function qZ(ZZ, fZ, QZ) {
      CZ.noteCrop(ZZ, fZ, QZ)
    }

    function zZ(ZZ, fZ) {
      const [, QZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0);
      (0, aZ.useEffect)((() => (QZ(), CZ.subscribe(QZ))), []), (0, aZ.useEffect)((() => {
        CZ.noteReplayId(ZZ)
      }), [ZZ]);
      const sZ = CZ.momentsFor(ZZ),
        GZ = CZ.openedMarkFor(ZZ),
        pZ = CZ.followedFor(ZZ),
        yZ = (0, aZ.useMemo)((() => null === sZ ? null : function(ZZ, fZ, QZ, aZ) {
          return null !== fZ && ZZ.names.has(fZ.pG) && (fZ.whole || null === aZ || (0, IZ.w)(QZ, aZ)) ? {
            ...ZZ,
            me: fZ.pG
          } : ZZ
        }(sZ, pZ, fZ, GZ)), [sZ, pZ, fZ, GZ]),
        gZ = CZ.scopeFor(ZZ),
        KZ = null === yZ || null === yZ.me ? "all" : null !== gZ && void 0 !== gZ ? gZ : yZ.ownRecording ? "me" : "all",
        vZ = (0, aZ.useMemo)((() => null === yZ ? [] : function(ZZ, fZ) {
          const QZ = new NZ(ZZ, null === ZZ.me ? "all" : fZ);
          return ZZ.moments.filter((ZZ => QZ.shows(ZZ))).map((ZZ => QZ.marker(ZZ)))
        }(yZ, KZ)), [yZ, KZ]),
        uZ = (0, aZ.useCallback)((fZ => {
          null !== ZZ && CZ.chooseScope(ZZ, fZ)
        }), [ZZ]);
      return (0, aZ.useMemo)((() => {
        if (null === yZ || 0 === yZ.moments.length) return null;
        const ZZ = null === yZ.me ? null : yZ.ownRecording ? "Me" : yZ.names.get(yZ.me) || rZ,
          fZ = yZ.ownRecording ? null : GZ;
        return {
          markers: vZ,
          followed: ZZ,
          scope: KZ,
          onScopeChange: uZ,
          gameMark: fZ
        }
      }), [yZ, vZ, uZ, GZ, KZ])
    }
  },
  10643: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => nZ,
      f: () => vZ,
      i: () => uZ,
      m: () => qZ
    });
    var aZ = QZ(2637),
      sZ = QZ(2671),
      GZ = QZ(10645),
      pZ = QZ(10648),
      yZ = QZ(7055),
      rZ = QZ(10663),
      NZ = QZ(10684),
      gZ = QZ(10698),
      IZ = QZ(2126);
    let CZ = !1;
    const KZ = new Set;

    function vZ(ZZ) {
      return KZ.has(ZZ)
    }
    async function uZ(ZZ, fZ) {
      const QZ = await (0, GZ.e)(ZZ).catch((fZ => {
          throw fZ instanceof Error && fZ.message === pZ.e.matchNotKept.text && KZ.add(ZZ), fZ
        })),
        {
          followEntityId: aZ
        } = fZ;
      await oZ(null === aZ ? QZ : {
        bytes: QZ.bytes,
        source: {
          ...QZ.source,
          followEntityId: aZ
        }
      }, {
        fromStart: "start" === fZ.from
      })
    }
    async function qZ(ZZ, fZ) {
      if (!CZ && zZ(ZZ)) {
        CZ = !0;
        try {
          if (!await (0, NZ.e)() || !zZ(ZZ)) return;
          const aZ = await (0, GZ.e)(ZZ).catch((fZ => {
            var QZ;
            fZ instanceof Error && fZ.message === pZ.e.matchNotKept.text && (KZ.add(ZZ), (null === (QZ = sZ.c.values.matchReplay) || void 0 === QZ ? void 0 : QZ.key) === ZZ && sZ.c.apply({
              matchReplay: null
            }));
            throw fZ
          }));
          if (!zZ(ZZ)) return;
          (0, IZ.g)();
          const {
            pathname: yZ,
            search: rZ
          } = window.location;
          yZ.startsWith("/play/") && (0, gZ.g)(yZ + rZ);
          try {
            await oZ({
              bytes: aZ.bytes,
              source: {
                ...aZ.source,
                followEntityId: fZ
              }
            }, {
              fromStart: !1
            })
          } catch (QZ) {
            throw hZ() && (0, gZ.g)("/"), QZ
          }
        } finally {
          CZ = !1
        }
      }
    }

    function zZ(ZZ) {
      var fZ;
      return (null === (fZ = sZ.c.values.matchReplay) || void 0 === fZ ? void 0 : fZ.key) === ZZ && hZ() && !(0, yZ.f)()
    }

    function hZ() {
      const {
        websocketUrl: ZZ,
        replay: fZ
      } = aZ.gameBridge.latest("connectedGame");
      return null !== ZZ && !fZ
    }
    async function oZ(ZZ, fZ) {
      let {
        fromStart: QZ
      } = fZ;
      await JZ({
        bytes: ZZ.bytes,
        source: QZ ? {
          ...ZZ.source,
          fromStart: QZ
        } : ZZ.source
      }), aZ.gameBridge.send("setReplayPlaying", !0)
    }
    async function nZ(ZZ) {
      await JZ(ZZ);
      const {
        fromStart: fZ,
        followEntityId: QZ,
        matchKey: sZ
      } = ZZ.source;
      !0 !== fZ && null === (null !== QZ && void 0 !== QZ ? QZ : null) && void 0 === sZ || aZ.gameBridge.send("setReplayPlaying", !0)
    }
    async function JZ(ZZ) {
      let {
        bytes: fZ,
        source: QZ
      } = ZZ;
      (0, yZ.j)(!0), await (0, rZ.h)(fZ, QZ), !0 === QZ.fromStart && aZ.gameBridge.send("playReplayFromStart", null)
    }
  },
  10645: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => uZ,
      i: () => vZ,
      k: () => KZ,
      m: () => IZ,
      n: () => CZ
    });
    var aZ = QZ(10654),
      sZ = QZ(459),
      GZ = QZ(1957),
      pZ = QZ(128),
      yZ = QZ(1428),
      rZ = QZ(10648);
    const NZ = "~potg",
      gZ = "~start";

    function IZ(ZZ, fZ) {
      const {
        from: QZ,
        followEntityId: sZ
      } = fZ, GZ = null !== sZ && aZ.d.test(sZ) ? `~${sZ}` : "";
      return "start" === QZ ? "" === GZ ? ZZ : `${ZZ}${gZ}${GZ}` : `${ZZ}${NZ}${GZ}`
    }

    function CZ() {
      const ZZ = pZ.currentUrl.getSearchParam(pZ.MATCH_REPLAY_PARAM);
      return null === ZZ ? null : (pZ.currentUrl.removeSearchParam(pZ.MATCH_REPLAY_PARAM), function(ZZ) {
        const fZ = ZZ.includes(gZ),
          QZ = fZ ? gZ : NZ,
          sZ = ZZ.indexOf(QZ),
          GZ = sZ < 0 ? ZZ : ZZ.slice(0, sZ);
        if (!(0, aZ.k)(GZ)) return null;
        if (sZ < 0) return {
          key: GZ,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const pZ = ZZ.slice(sZ + QZ.length);
        return "" === pZ || pZ.startsWith("~") ? {
          key: GZ,
          start: {
            from: fZ ? "start" : "playOfTheGame",
            followEntityId: aZ.d.test(pZ.slice(1)) ? pZ.slice(1) : null
          }
        } : null
      }(ZZ))
    }

    function KZ() {
      return pZ.currentUrl.getSearchParam(pZ.MATCH_REPLAY_PARAM)
    }

    function vZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KZ();
      if (null === fZ) return ZZ;
      const QZ = new URL(ZZ, window.location.origin);
      return QZ.searchParams.set(pZ.MATCH_REPLAY_PARAM, fZ), QZ.pathname + QZ.search + QZ.hash
    }
    async function uZ(ZZ) {
      (0, rZ.l)(rZ.e.matchDownloading);
      try {
        return {
          bytes: await GZ.c.getMatchReplay(await yZ.userContextManager.getCurrentUserContext(), ZZ),
          source: {
            fileName: ZZ.slice(ZZ.lastIndexOf("/") + 1),
            matchKey: ZZ
          }
        }
      } catch (fZ) {
        const ZZ = fZ instanceof sZ.e && 435 === fZ.httpCode && (0, aZ.j)(fZ.responseBody) ? rZ.e.matchNotKept : rZ.e.matchDownloadFailed;
        throw new Error(ZZ.text, {
          cause: fZ
        })
      } finally {
        (0, rZ.i)(rZ.e.matchDownloading)
      }
    }
  },
  10673: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => yZ
    });
    var aZ = QZ(10654);
    const sZ = (new TextEncoder).encode("BLXFOLLO"),
      GZ = "w",
      pZ = "m";

    function yZ(ZZ, fZ) {
      if (null === fZ || !aZ.d.test(fZ.pG)) return ZZ;
      const QZ = (new TextEncoder).encode(`${fZ.whole?GZ:pZ}${fZ.pG}`),
        yZ = new Uint8Array(ZZ.length + QZ.length + 1 + sZ.length);
      return yZ.set(ZZ), yZ.set(QZ, ZZ.length), yZ[ZZ.length + QZ.length] = QZ.length, yZ.set(sZ, ZZ.length + QZ.length + 1), yZ
    }

    function rZ(ZZ, fZ) {
      var QZ;
      const yZ = null !== (QZ = fZ.followEntityId) && void 0 !== QZ ? QZ : null;
      return null !== yZ ? {
        pG: yZ,
        whole: !0 === fZ.fromStart
      } : void 0 === fZ.matchKey ? function(ZZ) {
        const fZ = ZZ.length - sZ.length - 1,
          QZ = sZ.every(((QZ, aZ) => ZZ[fZ + 1 + aZ] === QZ));
        if (fZ < 0 || !QZ || ZZ[fZ] > fZ) return null;
        const yZ = (new TextDecoder).decode(ZZ.subarray(fZ - ZZ[fZ], fZ)),
          rZ = yZ.slice(1);
        return yZ[0] !== GZ && yZ[0] !== pZ || !aZ.d.test(rZ) ? null : {
          pG: rZ,
          whole: yZ[0] === GZ
        }
      }(ZZ) : null
    }
  },
  10698: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      c: () => GZ,
      g: () => sZ
    });
    let aZ = "/";

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ() {
      return aZ
    }
    let pZ = !1;
    async function yZ(ZZ, fZ) {
      if (!pZ) {
        pZ = !0;
        try {
          const [{
            reloadBloxd: aZ
          }, {
            NotificationProvider: sZ
          }] = await Promise.all([Promise.resolve().then((() => QZ(2333))), Promise.resolve().then((() => QZ(1782)))]);
          if (!ZZ || !0 === await sZ.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void aZ(fZ)
        } catch (aZ) {
          console.error("Leaving the replay failed", aZ)
        }
        pZ = !1
      }
    }
  },
  10690: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => pZ
    });
    var aZ = QZ(2637),
      sZ = QZ(1782);
    async function GZ(ZZ) {
      return !0 === await sZ.NotificationProvider.showPromptPopup({
        title: ZZ,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function pZ(ZZ) {
      return null === aZ.gameBridge.latest("connectedGame").websocketUrl || GZ(ZZ)
    }
  },
  10654: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      f: () => pZ,
      j: () => sZ,
      k: () => CZ
    });
    const aZ = {
      reason: "matchNotKept"
    };

    function sZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && ZZ.reason === aZ.reason
    }
    const GZ = "replays/m/",
      pZ = 7776e6,
      yZ = "A-Za-z0-9_",
      rZ = new RegExp(`^${GZ.replace(/\//g,"\\/")}\\d{8}\\/[${yZ}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function NZ(ZZ) {
      return "string" === typeof ZZ && rZ.test(ZZ)
    }
    const gZ = /^[0-9A-Za-z_-]{1,24}$/;
    const IZ = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rZ.source})|(${IZ.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function CZ(ZZ) {
      return NZ(ZZ) || function(ZZ) {
        return "string" === typeof ZZ && IZ.test(ZZ)
      }(ZZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);