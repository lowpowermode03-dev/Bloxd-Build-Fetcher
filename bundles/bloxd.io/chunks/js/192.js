export const id = 192;
export const ids = [192];
export const modules = {
  11057: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(11064);

    function cU() {
      return (0, EU.d)("Leave current game and play recording?")
    }
  },
  11053: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => MU,
      D: () => KU,
      G: () => nU,
      I: () => sU,
      M: () => VU,
      P: () => vU,
      S: () => HU,
      e: () => cU,
      i: () => EU,
      l: () => XU,
      p: () => dU,
      s: () => hU,
      w: () => DU,
      y: () => AU
    });
    const EU = [1, 2, 4, 8, 16, 32, 64],
      cU = 5;

    function XU(UU, pU) {
      return Math.max(0, Math.min(UU, pU))
    }

    function dU(UU) {
      const pU = UU.maxTick + 1,
        aU = Math.max(1, Math.ceil(pU / UU.zoomLevel)),
        EU = Math.floor(aU / 2);
      let cU = UU.centerTick - EU;
      cU = Math.max(0, Math.min(cU, UU.maxTick - aU + 1));
      return {
        viewStart: cU,
        viewEnd: Math.min(UU.maxTick, cU + aU - 1)
      }
    }

    function HU(UU, pU, aU) {
      return aU <= pU ? 0 : (UU - pU) / (aU - pU) * 100
    }

    function sU(UU, pU, aU) {
      const EU = aU - pU;
      return Math.round(pU + UU / 100 * EU)
    }

    function hU(UU, pU) {
      const aU = Math.floor(UU / pU / 60),
        EU = Math.floor(UU / pU % 60),
        cU = UU % pU;
      return `${aU.toString().padStart(2,"0")}:${EU.toString().padStart(2,"0")}:${cU.toString().padStart(2,"0")}`
    }

    function DU(UU) {
      return Number.isInteger(UU) || EU.includes(UU) ? `${Math.round(UU)}\xd7` : `${UU.toFixed(1)}\xd7`
    }

    function vU(UU, pU) {
      const aU = EU.indexOf(UU);
      if (-1 !== aU) return "in" === pU ? EU[Math.min(aU + 1, EU.length - 1)] : EU[Math.max(aU - 1, 0)];
      if ("in" === pU) {
        for (const pU of EU)
          if (pU >= UU) return pU;
        return UU
      }
      for (let cU = EU.length - 1; cU >= 0; cU--)
        if (EU[cU] <= UU) return EU[cU];
      return EU[0]
    }

    function AU(UU, pU) {
      const aU = pU.getBoundingClientRect();
      if (aU.width <= 0) return 0;
      const EU = (UU - aU.left) / aU.width * 100;
      return Math.max(0, Math.min(100, EU))
    }

    function nU(UU, pU) {
      return pU <= 0 ? 0 : UU / pU * 100
    }

    function MU(UU, pU, aU) {
      const EU = [];
      let cU = Math.ceil(UU / aU) * aU;
      for (; cU <= pU;) EU.push(cU), cU += aU;
      return EU
    }

    function KU(UU, pU) {
      return null !== UU && null !== pU && UU.inTick === pU.inTick && UU.outTick === pU.outTick
    }

    function VU(UU, pU, aU, EU) {
      const cU = null !== aU && (UU < aU.inTick || UU > aU.outTick),
        XU = KU(aU, EU);
      return {
        rA: Math.max(0, UU - 3 * pU),
        clearMark: cU && XU,
        pastMark: cU && !XU
      }
    }
  },
  11042: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      c: () => CU,
      g: () => bU,
      h: () => TU
    });
    var EU = aU(76),
      cU = aU(2760),
      XU = aU(11045),
      dU = aU(11048),
      HU = aU(153);
    const sU = "Someone";
    class hU {
      constructor(UU, pU) {
        this.found = UU, this.scope = pU, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = UU.me, this.myTeam = null === UU.me ? void 0 : UU.teams.get(UU.me), this.subject = UU.ownRecording || "me" === pU ? UU.me : null
      }
      shows(UU) {
        const {
          me: pU,
          myTeam: aU
        } = this, EU = "me" === this.scope;
        switch (UU.kind) {
          case "kill":
            return !EU || UU.killer === pU || UU.victim === pU;
          case "death":
            return !EU || UU.victim === pU;
          case "bed":
            return !EU || UU.breaker === pU || UU.team === aU;
          case "feed":
            return !EU || UU.actor === pU || UU.targetId === pU;
          case "armour":
            return !EU && !this.found.ownRecording || UU.player === pU;
          case "upgrade":
            return !EU && !this.found.ownRecording || UU.team === aU
        }
      }
      marker(UU) {
        const {
          subject: pU
        } = this, aU = null === pU ? void 0 : this.myTeam;
        switch (UU.kind) {
          case "kill": {
            const aU = UU.streak > 0 ? ` \xb7 ${UU.streak} kill streak` : "",
              EU = `${UU.finalKill?"Final kill: ":""}${this.name(UU.killer)} eliminated ${this.name(UU.victim,"you")}${aU}`;
            if (UU.victim === pU) return {
              rA: UU.rA,
              icon: "skull",
              tone: "bad",
              label: EU
            };
            const cU = UU.finalKill ? "star" : UU.streak > 0 ? "fire" : "swords";
            return {
              rA: UU.rA,
              icon: cU,
              tone: UU.killer === pU ? "good" : "neutral",
              label: EU
            }
          }
          case "death":
            return {
              rA: UU.rA, icon: "skull", tone: UU.victim === pU ? "bad" : "neutral", label: `${this.name(UU.victim)} died`
            };
          case "bed": {
            var EU;
            const cU = null === UU.breaker ? null !== (EU = UU.breakerName) && void 0 !== EU ? EU : "Something" : this.name(UU.breaker),
              XU = UU.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,HU.A)(UU.team)} bed`,
              dU = UU.team === aU ? "bad" : UU.breaker === pU && null !== pU ? "good" : "neutral";
            return {
              rA: UU.rA,
              icon: "hammer",
              tone: dU,
              label: `${cU} broke ${XU}`
            }
          }
          case "feed": {
            const pU = null === UU.targetId ? UU.targetName : this.name(UU.targetId, "you"),
              aU = null === pU ? "" : ` \u2192 ${pU}`,
              EU = "" === UU.withItem ? "" : ` (${UU.withItem})`;
            return {
              rA: UU.rA,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(UU.actor)}${aU}${EU}`
            }
          }
          case "armour":
            return {
              rA: UU.rA, icon: "shield", tone: UU.player === pU ? "good" : "neutral", label: `${this.name(UU.player)} got ${UU.material} armour`
            };
          case "upgrade": {
            const pU = UU.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,HU.A)(UU.team)} team`;
            return {
              rA: UU.rA,
              icon: "angles-up",
              tone: UU.team === aU ? "good" : "neutral",
              label: `${pU} upgraded armour to ${UU.tier}`
            }
          }
        }
      }
      name(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return UU === this.me && this.found.ownRecording ? pU : this.found.names.get(UU) || sU
      }
    }

    function DU(UU, pU) {
      const aU = new hU(UU, null === UU.me ? "all" : pU);
      return UU.moments.filter((UU => aU.shows(UU))).map((UU => aU.marker(UU)))
    }

    function vU(UU, pU, aU) {
      const EU = UU.moments.filter((UU => UU.rA >= pU && UU.rA <= aU)).map((UU => ({
        ...UU,
        rA: UU.rA - pU
      })));
      return {
        ...UU,
        moments: EU
      }
    }
    var AU = aU(1709);
    var nU = aU(11053);
    const MU = new class {
      constructor(UU, pU, aU) {
        this.scan = UU, this.replayId = pU, this.playbackMark = aU, this.listeners = new AU.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(UU, pU) {
        var aU, EU;
        let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const XU = ++this.opens;
        this.opening.add(XU), this.crop = null;
        const dU = this.startScan(UU, XU, cU);
        try {
          await pU()
        } catch (DU) {
          var HU;
          throw this.opening.delete(XU), null === (HU = this.scanning.get(XU)) || void 0 === HU || HU.abort(), this.showSettled(), DU
        }
        this.opening.delete(XU);
        const sU = this.replayId(),
          hU = this.playbackMark();
        null !== sU && XU > (null !== (aU = null === (EU = this.settled) || void 0 === EU ? void 0 : EU.open) && void 0 !== aU ? aU : this.shownOpen) && (this.settled = {
          open: XU,
          replayId: sU,
          scan: dU,
          openedMark: hU
        }), this.showSettled()
      }
      noteCrop(UU, pU, aU) {
        var EU;
        const cU = (null === (EU = this.shown) || void 0 === EU ? void 0 : EU.replayId) === UU ? this.shown : null;
        this.crop = cU && {
          fromId: UU,
          scan: cU.scan,
          crops: [...cU.crops, {
            start: pU,
            end: aU
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(UU) {
        const {
          crop: pU
        } = this;
        null !== pU && null !== UU && UU !== pU.fromId && (this.crop = null, this.show(UU, pU.scan, pU.crops, null))
      }
      momentsFor(UU) {
        return null !== this.shown && this.shown.replayId === UU ? this.shown.moments : null
      }
      scopeFor(UU) {
        return null !== this.shown && this.shown.replayId === UU ? this.shown.scan.scope : null
      }
      openedMarkFor(UU) {
        return null !== this.shown && this.shown.replayId === UU ? this.shown.openedMark : null
      }
      followedFor(UU) {
        var pU;
        if (null === this.shown || this.shown.replayId !== UU) return null;
        const {
          crops: aU,
          scan: EU
        } = this.shown;
        return 0 === aU.length || !0 === (null === (pU = EU.followed) || void 0 === pU ? void 0 : pU.whole) ? EU.followed : null
      }
      chooseScope(UU, pU) {
        var aU;
        (null === (aU = this.shown) || void 0 === aU ? void 0 : aU.replayId) === UU && (this.shown.scan.scope = pU, this.changed())
      }
      subscribe(UU) {
        return this.listeners.add(UU)
      }
      startScan(UU, pU, aU) {
        const EU = {
            found: null,
            scope: null,
            followed: aU
          },
          cU = new AbortController;
        return this.scanning.set(pU, cU), this.scan(UU, cU.signal).then((UU => {
          var pU;
          EU.found = UU, (null === (pU = this.shown) || void 0 === pU ? void 0 : pU.scan) === EU && this.show(this.shown.replayId, EU, this.shown.crops, this.shown.openedMark)
        }), (UU => {
          console.error(UU)
        })).finally((() => {
          this.scanning.delete(pU)
        })), EU
      }
      showSettled() {
        const {
          settled: UU
        } = this;
        if (null !== UU && ![...this.opening].some((pU => pU > UU.open)) && (this.settled = null, this.replayId() === UU.replayId)) {
          for (const [pU, aU] of this.scanning) pU < UU.open && aU.abort();
          this.shownOpen = UU.open, this.show(UU.replayId, UU.scan, [], UU.openedMark)
        }
      }
      show(UU, pU, aU, EU) {
        const cU = pU.found && aU.reduce(((UU, pU) => vU(UU, pU.start, pU.end)), pU.found);
        this.shown = {
          replayId: UU,
          scan: pU,
          crops: aU,
          moments: cU,
          openedMark: EU
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((UU => {
          UU()
        }))
      }
    }((async function(UU, pU) {
      var EU;
      if (UU.byteLength > (null !== (EU = (0, XU.b)().maxBytes) && void 0 !== EU ? EU : 1 / 0)) return null;
      const cU = UU.slice(),
        dU = await aU.e(306).then((() => aU(44842)));
      if (pU.aborted) return null;
      const HU = new dU.default;
      return new Promise(((UU, aU) => {
        pU.addEventListener("abort", (() => {
          HU.terminate(), UU(null)
        })), HU.onmessage = pU => {
          HU.terminate(), UU(pU.data)
        }, HU.onerror = UU => {
          HU.terminate(), aU(new Error(`Reading the replay's moments failed: ${UU.message}`))
        }, HU.postMessage(cU, [cU.buffer])
      }))
    }), (() => {
      var UU, pU;
      return null !== (UU = null === (pU = cU.gameBridge.latest("replay")) || void 0 === pU ? void 0 : pU.id) && void 0 !== UU ? UU : null
    }), (() => {
      var UU, pU;
      return null !== (UU = null === (pU = cU.gameBridge.latest("replayEdits")) || void 0 === pU ? void 0 : pU.playbackMark) && void 0 !== UU ? UU : null
    }));
    let KU = !1;

    function VU() {
      return KU
    }
    async function bU(UU, pU) {
      const aU = KU;
      KU = void 0 !== pU.matchKey;
      try {
        await MU.open(UU, (() => (0, XU.b)().open(UU, pU)), (0, dU.c)(UU, pU))
      } catch (EU) {
        throw KU = aU, EU
      }
    }

    function CU(UU, pU, aU) {
      MU.noteCrop(UU, pU, aU)
    }

    function rU(UU, pU, aU, EU) {
      return null !== pU && UU.names.has(pU.Uc) && (pU.whole || null === EU || (0, nU.D)(aU, EU)) ? {
        ...UU,
        me: pU.Uc
      } : UU
    }

    function TU(UU, pU) {
      const [, aU] = (0, EU.useReducer)((UU => UU + 1), 0);
      (0, EU.useEffect)((() => (aU(), MU.subscribe(aU))), []), (0, EU.useEffect)((() => {
        MU.noteReplayId(UU)
      }), [UU]);
      const cU = MU.momentsFor(UU),
        XU = MU.openedMarkFor(UU),
        dU = MU.followedFor(UU),
        HU = (0, EU.useMemo)((() => null === cU ? null : rU(cU, dU, pU, XU)), [cU, dU, pU, XU]),
        hU = MU.scopeFor(UU),
        vU = null === HU || null === HU.me ? "all" : null !== hU && void 0 !== hU ? hU : HU.ownRecording ? "me" : "all",
        AU = (0, EU.useMemo)((() => null === HU ? [] : DU(HU, vU)), [HU, vU]),
        nU = (0, EU.useCallback)((pU => {
          null !== UU && MU.chooseScope(UU, pU)
        }), [UU]);
      return (0, EU.useMemo)((() => {
        if (null === HU || 0 === HU.moments.length) return null;
        const UU = null === HU.me ? null : HU.ownRecording ? "Me" : HU.names.get(HU.me) || sU,
          pU = HU.ownRecording ? null : XU;
        return {
          markers: AU,
          followed: UU,
          scope: vU,
          onScopeChange: nU,
          gameMark: pU
        }
      }), [HU, AU, nU, XU, vU])
    }
  },
  11017: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => CU,
      e: () => TU,
      i: () => MU,
      l: () => KU,
      o: () => VU
    });
    var EU = aU(2760),
      cU = aU(2791),
      XU = aU(11024),
      dU = aU(11029),
      HU = aU(7397),
      sU = aU(11042),
      hU = aU(11057),
      DU = aU(11066),
      vU = aU(2231);
    let AU = !1;
    const nU = new Set;

    function MU(UU) {
      return nU.has(UU)
    }
    async function KU(UU, pU) {
      const aU = await (0, XU.b)(UU).catch((pU => {
          throw pU instanceof Error && pU.message === dU.b.matchNotKept.text && nU.add(UU), pU
        })),
        {
          followEntityId: EU
        } = pU;
      await rU(null === EU ? aU : {
        bytes: aU.bytes,
        source: {
          ...aU.source,
          followEntityId: EU
        }
      }, {
        fromStart: "start" === pU.from
      })
    }
    async function VU(UU, pU) {
      if (!AU && bU(UU)) {
        AU = !0;
        try {
          if (!await (0, hU.d)() || !bU(UU)) return;
          const EU = await (0, XU.b)(UU).catch((pU => {
            var aU;
            pU instanceof Error && pU.message === dU.b.matchNotKept.text && (nU.add(UU), (null === (aU = cU.e.values.matchReplay) || void 0 === aU ? void 0 : aU.key) === UU && cU.e.apply({
              matchReplay: null
            }));
            throw pU
          }));
          if (!bU(UU)) return;
          (0, vU.l)();
          const {
            pathname: HU,
            search: sU
          } = window.location;
          HU.startsWith("/play/") && (0, DU.j)(HU + sU);
          try {
            await rU({
              bytes: EU.bytes,
              source: {
                ...EU.source,
                followEntityId: pU
              }
            }, {
              fromStart: !1
            })
          } catch (aU) {
            throw CU() && (0, DU.j)("/"), aU
          }
        } finally {
          AU = !1
        }
      }
    }

    function bU(UU) {
      var pU;
      return (null === (pU = cU.e.values.matchReplay) || void 0 === pU ? void 0 : pU.key) === UU && CU() && !(0, HU.d)()
    }

    function CU() {
      const {
        websocketUrl: UU,
        replay: pU
      } = EU.gameBridge.latest("connectedGame");
      return null !== UU && !pU
    }
    async function rU(UU, pU) {
      let {
        fromStart: aU
      } = pU;
      await fU({
        bytes: UU.bytes,
        source: aU ? {
          ...UU.source,
          fromStart: aU
        } : UU.source
      }), EU.gameBridge.send("setReplayPlaying", !0)
    }
    async function TU(UU) {
      await fU(UU);
      const {
        fromStart: pU,
        followEntityId: aU,
        matchKey: cU
      } = UU.source;
      !0 !== pU && null === (null !== aU && void 0 !== aU ? aU : null) && void 0 === cU || EU.gameBridge.send("setReplayPlaying", !0)
    }
    async function fU(UU) {
      let {
        bytes: pU,
        source: aU
      } = UU;
      (0, HU.j)(!0), await (0, sU.g)(pU, aU), !0 === aU.fromStart && EU.gameBridge.send("playReplayFromStart", null)
    }
  },
  11024: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      e: () => KU,
      h: () => MU,
      k: () => vU,
      n: () => nU
    });
    var EU = aU(11034),
      cU = aU(434),
      XU = aU(2056),
      dU = aU(116),
      HU = aU(1484),
      sU = aU(11029);
    const hU = "~potg",
      DU = "~start";

    function vU(UU, pU) {
      const {
        from: aU,
        followEntityId: cU
      } = pU, XU = null !== cU && EU.c.test(cU) ? `~${cU}` : "";
      return "start" === aU ? "" === XU ? UU : `${UU}${DU}${XU}` : `${UU}${hU}${XU}`
    }

    function AU(UU) {
      const pU = UU.includes(DU),
        aU = pU ? DU : hU,
        cU = UU.indexOf(aU),
        XU = cU < 0 ? UU : UU.slice(0, cU);
      if (!(0, EU.o)(XU)) return null;
      if (cU < 0) return {
        key: XU,
        start: {
          from: "start",
          followEntityId: null
        }
      };
      const dU = UU.slice(cU + aU.length);
      if ("" !== dU && !dU.startsWith("~")) return null;
      return {
        key: XU,
        start: {
          from: pU ? "start" : "playOfTheGame",
          followEntityId: EU.c.test(dU.slice(1)) ? dU.slice(1) : null
        }
      }
    }

    function nU() {
      const UU = dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM);
      return null === UU ? null : (dU.currentUrl.removeSearchParam(dU.MATCH_REPLAY_PARAM), AU(UU))
    }

    function MU() {
      return dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM)
    }

    function KU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU();
      if (null === pU) return UU;
      const aU = new URL(UU, window.location.origin);
      return aU.searchParams.set(dU.MATCH_REPLAY_PARAM, pU), aU.pathname + aU.search + aU.hash
    }
    async function VU(UU) {
      (0, sU.g)(sU.b.matchDownloading);
      try {
        return {
          bytes: await XU.e.getMatchReplay(await HU.userContextManager.getCurrentUserContext(), UU),
          source: {
            fileName: UU.slice(UU.lastIndexOf("/") + 1),
            matchKey: UU
          }
        }
      } catch (pU) {
        const UU = pU instanceof cU.c && 435 === pU.httpCode && (0, EU.k)(pU.responseBody) ? sU.b.matchNotKept : sU.b.matchDownloadFailed;
        throw new Error(UU.text, {
          cause: pU
        })
      } finally {
        (0, sU.e)(sU.b.matchDownloading)
      }
    }
  },
  11066: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      g: () => XU,
      j: () => cU
    });
    let EU = "/";

    function cU(UU) {
      EU = UU
    }

    function XU() {
      return EU
    }
    let dU = !1;
    async function HU(UU, pU) {
      if (!dU) {
        dU = !0;
        try {
          const [{
            reloadBloxd: EU
          }, {
            NotificationProvider: cU
          }] = await Promise.all([Promise.resolve().then((() => aU(2485))), Promise.resolve().then((() => aU(1897)))]);
          if (!UU || !0 === await cU.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void EU(pU)
        } catch (EU) {
          console.error("Leaving the replay failed", EU)
        }
        dU = !1
      }
    }
  },
  11064: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => dU
    });
    var EU = aU(2760),
      cU = aU(1897);
    async function XU(UU) {
      return !0 === await cU.NotificationProvider.showPromptPopup({
        title: UU,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function dU(UU) {
      return null === EU.gameBridge.latest("connectedGame").websocketUrl || XU(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);