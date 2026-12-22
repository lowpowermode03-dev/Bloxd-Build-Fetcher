export const id = 188;
export const ids = [188];
export const modules = {
  9964: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    var AI = eI(9968);

    function XI() {
      return (0, AI.g)("Leave current game and play recording?")
    }
  },
  9956: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI,
      f: () => vI,
      j: () => HI,
      l: () => cI
    });
    var AI = eI(73),
      XI = eI(2532),
      aI = eI(9960),
      KI = eI(441);
    const SI = "Someone";
    class fI {
      constructor(II, LI) {
        this.found = II, this.scope = LI, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = II.me, this.myTeam = null === II.me ? void 0 : II.teams.get(II.me), this.subject = II.ownRecording || "me" === LI ? II.me : null
      }
      shows(II) {
        const {
          me: LI,
          myTeam: eI
        } = this, AI = "me" === this.scope;
        switch (II.kind) {
          case "kill":
            return !AI || II.killer === LI || II.victim === LI;
          case "death":
            return !AI || II.victim === LI;
          case "bed":
            return !AI || II.breaker === LI || II.team === eI;
          case "feed":
            return !AI || II.actor === LI || II.targetId === LI;
          case "armour":
            return !AI && !this.found.ownRecording || II.player === LI;
          case "upgrade":
            return !AI && !this.found.ownRecording || II.team === eI
        }
      }
      marker(II) {
        const {
          subject: LI
        } = this, eI = null === LI ? void 0 : this.myTeam;
        switch (II.kind) {
          case "kill": {
            const eI = II.streak > 0 ? ` \xb7 ${II.streak} kill streak` : "",
              AI = `${II.finalKill?"Final kill: ":""}${this.name(II.killer)} eliminated ${this.name(II.victim,"you")}${eI}`;
            if (II.victim === LI) return {
              gy: II.gy,
              icon: "skull",
              tone: "bad",
              label: AI
            };
            const XI = II.finalKill ? "star" : II.streak > 0 ? "fire" : "swords";
            return {
              gy: II.gy,
              icon: XI,
              tone: II.killer === LI ? "good" : "neutral",
              label: AI
            }
          }
          case "death":
            return {
              gy: II.gy, icon: "skull", tone: II.victim === LI ? "bad" : "neutral", label: `${this.name(II.victim)} died`
            };
          case "bed": {
            var AI;
            const XI = null === II.breaker ? null !== (AI = II.breakerName) && void 0 !== AI ? AI : "Something" : this.name(II.breaker),
              aI = II.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,KI.F)(II.team)} bed`,
              SI = II.team === eI ? "bad" : II.breaker === LI && null !== LI ? "good" : "neutral";
            return {
              gy: II.gy,
              icon: "hammer",
              tone: SI,
              label: `${XI} broke ${aI}`
            }
          }
          case "feed": {
            const LI = null === II.targetId ? II.targetName : this.name(II.targetId, "you"),
              eI = null === LI ? "" : ` \u2192 ${LI}`,
              AI = "" === II.withItem ? "" : ` (${II.withItem})`;
            return {
              gy: II.gy,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(II.actor)}${eI}${AI}`
            }
          }
          case "armour":
            return {
              gy: II.gy, icon: "shield", tone: II.player === LI ? "good" : "neutral", label: `${this.name(II.player)} got ${II.material} armour`
            };
          case "upgrade": {
            const LI = II.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,KI.F)(II.team)} team`;
            return {
              gy: II.gy,
              icon: "angles-up",
              tone: II.team === eI ? "good" : "neutral",
              label: `${LI} upgraded armour to ${II.tier}`
            }
          }
        }
      }
      name(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return II === this.me && this.found.ownRecording ? LI : this.found.names.get(II) || SI
      }
    }
    var GI = eI(1570);
    const uI = new class {
      constructor(II, LI, eI) {
        this.scan = II, this.replayId = LI, this.playbackMark = eI, this.listeners = new GI.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(II, LI) {
        var eI, AI;
        const XI = ++this.opens;
        this.opening.add(XI), this.crop = null;
        const aI = this.startScan(II, XI);
        try {
          await LI()
        } catch (GI) {
          var KI;
          throw this.opening.delete(XI), null === (KI = this.scanning.get(XI)) || void 0 === KI || KI.abort(), this.showSettled(), GI
        }
        this.opening.delete(XI);
        const SI = this.replayId(),
          fI = this.playbackMark();
        null !== SI && XI > (null !== (eI = null === (AI = this.settled) || void 0 === AI ? void 0 : AI.open) && void 0 !== eI ? eI : this.shownOpen) && (this.settled = {
          open: XI,
          replayId: SI,
          scan: aI,
          openedMark: fI
        }), this.showSettled()
      }
      noteCrop(II, LI, eI) {
        var AI;
        const XI = (null === (AI = this.shown) || void 0 === AI ? void 0 : AI.replayId) === II ? this.shown : null;
        this.crop = XI && {
          fromId: II,
          scan: XI.scan,
          crops: [...XI.crops, {
            start: LI,
            end: eI
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(II) {
        const {
          crop: LI
        } = this;
        null !== LI && null !== II && II !== LI.fromId && (this.crop = null, this.show(II, LI.scan, LI.crops, null))
      }
      momentsFor(II) {
        return null !== this.shown && this.shown.replayId === II ? this.shown.moments : null
      }
      scopeFor(II) {
        return null !== this.shown && this.shown.replayId === II ? this.shown.scan.scope : null
      }
      openedMarkFor(II) {
        return null !== this.shown && this.shown.replayId === II ? this.shown.openedMark : null
      }
      chooseScope(II, LI) {
        var eI;
        (null === (eI = this.shown) || void 0 === eI ? void 0 : eI.replayId) === II && (this.shown.scan.scope = LI, this.changed())
      }
      subscribe(II) {
        return this.listeners.add(II)
      }
      startScan(II, LI) {
        const eI = {
            found: null,
            scope: null
          },
          AI = new AbortController;
        return this.scanning.set(LI, AI), this.scan(II, AI.signal).then((II => {
          var LI;
          eI.found = II, (null === (LI = this.shown) || void 0 === LI ? void 0 : LI.scan) === eI && this.show(this.shown.replayId, eI, this.shown.crops, this.shown.openedMark)
        }), (II => {
          console.error(II)
        })).finally((() => {
          this.scanning.delete(LI)
        })), eI
      }
      showSettled() {
        const {
          settled: II
        } = this;
        if (null !== II && ![...this.opening].some((LI => LI > II.open)) && (this.settled = null, this.replayId() === II.replayId)) {
          for (const [LI, eI] of this.scanning) LI < II.open && eI.abort();
          this.shownOpen = II.open, this.show(II.replayId, II.scan, [], II.openedMark)
        }
      }
      show(II, LI, eI, AI) {
        const XI = LI.found && eI.reduce(((II, LI) => function(II, LI, eI) {
          const AI = II.moments.filter((II => II.gy >= LI && II.gy <= eI)).map((II => ({
            ...II,
            gy: II.gy - LI
          })));
          return {
            ...II,
            moments: AI
          }
        }(II, LI.start, LI.end)), LI.found);
        this.shown = {
          replayId: II,
          scan: LI,
          crops: eI,
          moments: XI,
          openedMark: AI
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((II => {
          II()
        }))
      }
    }((async function(II, LI) {
      var AI;
      if (II.byteLength > (null !== (AI = (0, aI.b)().maxBytes) && void 0 !== AI ? AI : 1 / 0)) return null;
      const XI = II.slice(),
        KI = await eI.e(300).then((() => eI(43816)));
      if (LI.aborted) return null;
      const SI = new KI.default;
      return new Promise(((II, eI) => {
        LI.addEventListener("abort", (() => {
          SI.terminate(), II(null)
        })), SI.onmessage = LI => {
          SI.terminate(), II(LI.data)
        }, SI.onerror = II => {
          SI.terminate(), eI(new Error(`Reading the replay's moments failed: ${II.message}`))
        }, SI.postMessage(XI, [XI.buffer])
      }))
    }), (() => {
      var II, LI;
      return null !== (II = null === (LI = XI.gameBridge.latest("replay")) || void 0 === LI ? void 0 : LI.id) && void 0 !== II ? II : null
    }), (() => {
      var II, LI;
      return null !== (II = null === (LI = XI.gameBridge.latest("replayEdits")) || void 0 === LI ? void 0 : LI.playbackMark) && void 0 !== II ? II : null
    }));
    let yI = !1;

    function TI() {
      return yI
    }
    async function HI(II, LI) {
      const eI = yI;
      yI = void 0 !== LI.matchKey;
      try {
        await uI.open(II, (() => (0, aI.b)().open(II, LI)))
      } catch (AI) {
        throw yI = eI, AI
      }
    }

    function vI(II, LI, eI) {
      uI.noteCrop(II, LI, eI)
    }

    function cI(II) {
      const [, LI] = (0, AI.useReducer)((II => II + 1), 0);
      (0, AI.useEffect)((() => (LI(), uI.subscribe(LI))), []), (0, AI.useEffect)((() => {
        uI.noteReplayId(II)
      }), [II]);
      const eI = uI.momentsFor(II),
        XI = uI.openedMarkFor(II),
        aI = uI.scopeFor(II),
        KI = null === eI || null === eI.me ? "all" : null !== aI && void 0 !== aI ? aI : eI.ownRecording ? "me" : "all",
        GI = (0, AI.useMemo)((() => null === eI ? [] : function(II, LI) {
          const eI = new fI(II, null === II.me ? "all" : LI);
          return II.moments.filter((II => eI.shows(II))).map((II => eI.marker(II)))
        }(eI, KI)), [eI, KI]),
        yI = (0, AI.useCallback)((LI => {
          null !== II && uI.chooseScope(II, LI)
        }), [II]);
      return (0, AI.useMemo)((() => {
        if (null === eI || 0 === eI.moments.length) return null;
        const II = null === eI.me ? null : eI.ownRecording ? "Me" : eI.names.get(eI.me) || SI,
          LI = eI.ownRecording ? null : XI;
        return {
          markers: GI,
          followed: II,
          scope: KI,
          onScopeChange: yI,
          gameMark: LI
        }
      }), [eI, GI, yI, XI, KI])
    }
  },
  9928: (II, LI, eI) => {
    eI.d(LI, {
      b: () => zI,
      f: () => vI,
      j: () => cI,
      m: () => JI
    });
    var AI = eI(2532),
      XI = eI(2562),
      aI = eI(9930),
      KI = eI(9938),
      SI = eI(6448),
      fI = eI(9956),
      GI = eI(9964),
      uI = eI(9971),
      yI = eI(2089);
    let TI = !1;
    const HI = new Set;

    function vI(II) {
      return HI.has(II)
    }
    async function cI(II, LI) {
      const eI = await (0, aI.e)(II).catch((LI => {
        throw LI instanceof Error && LI.message === KI.b.matchNotKept.text && HI.add(II), LI
      }));
      if ("start" === LI.from) return void await pI(eI, {
        fromStart: !0
      });
      const AI = LI.followEntityId;
      await pI(null === AI ? eI : {
        bytes: eI.bytes,
        source: {
          ...eI.source,
          followEntityId: AI
        }
      }, {
        fromStart: !1
      })
    }
    async function JI(II, LI) {
      if (!TI && BI(II)) {
        TI = !0;
        try {
          if (!await (0, GI.d)() || !BI(II)) return;
          const AI = await (0, aI.e)(II).catch((LI => {
            var eI;
            LI instanceof Error && LI.message === KI.b.matchNotKept.text && (HI.add(II), (null === (eI = XI.c.values.matchReplay) || void 0 === eI ? void 0 : eI.key) === II && XI.c.apply({
              matchReplay: null
            }));
            throw LI
          }));
          if (!BI(II)) return;
          (0, yI.l)();
          const {
            pathname: SI,
            search: fI
          } = window.location;
          SI.startsWith("/play/") && (0, uI.j)(SI + fI);
          try {
            await pI({
              bytes: AI.bytes,
              source: {
                ...AI.source,
                followEntityId: LI
              }
            }, {
              fromStart: !1
            })
          } catch (eI) {
            throw hI() && (0, uI.j)("/"), eI
          }
        } finally {
          TI = !1
        }
      }
    }

    function BI(II) {
      var LI;
      return (null === (LI = XI.c.values.matchReplay) || void 0 === LI ? void 0 : LI.key) === II && hI() && !(0, SI.e)()
    }

    function hI() {
      const {
        websocketUrl: II,
        replay: LI
      } = AI.gameBridge.latest("connectedGame");
      return null !== II && !LI
    }
    async function pI(II, LI) {
      let {
        fromStart: eI
      } = LI;
      await dI({
        bytes: II.bytes,
        source: eI ? {
          ...II.source,
          fromStart: eI
        } : II.source
      }), AI.gameBridge.send("setReplayPlaying", !0)
    }
    async function zI(II) {
      await dI(II);
      const {
        fromStart: LI,
        followEntityId: eI,
        matchKey: XI
      } = II.source;
      !0 !== LI && null === (null !== eI && void 0 !== eI ? eI : null) && void 0 === XI || AI.gameBridge.send("setReplayPlaying", !0)
    }
    async function dI(II) {
      let {
        bytes: LI,
        source: eI
      } = II;
      (0, SI.g)(!0), await (0, fI.j)(LI, eI), !0 === eI.fromStart && AI.gameBridge.send("playReplayFromStart", null)
    }
  },
  9930: (II, LI, eI) => {
    eI.d(LI, {
      e: () => vI,
      f: () => HI,
      g: () => TI,
      h: () => uI,
      i: () => yI
    });
    var AI = eI(9947),
      XI = eI(707),
      aI = eI(1905),
      KI = eI(131),
      SI = eI(1374),
      fI = eI(9938);
    const GI = "~potg";

    function uI(II, LI) {
      return "start" === LI.from ? II : null !== LI.followEntityId && AI.c.test(LI.followEntityId) ? `${II}${GI}~${LI.followEntityId}` : `${II}${GI}`
    }

    function yI() {
      const II = KI.currentUrl.getSearchParam(KI.MATCH_REPLAY_PARAM);
      return null === II ? null : (KI.currentUrl.removeSearchParam(KI.MATCH_REPLAY_PARAM), function(II) {
        const LI = II.indexOf(GI),
          eI = LI < 0 ? II : II.slice(0, LI);
        if (!(0, AI.k)(eI)) return null;
        if (LI < 0) return {
          key: eI,
          start: {
            from: "start"
          }
        };
        const XI = II.slice(LI + GI.length);
        return "" === XI || XI.startsWith("~") ? {
          key: eI,
          start: {
            from: "playOfTheGame",
            followEntityId: AI.c.test(XI.slice(1)) ? XI.slice(1) : null
          }
        } : null
      }(II))
    }

    function TI() {
      return KI.currentUrl.getSearchParam(KI.MATCH_REPLAY_PARAM)
    }

    function HI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI();
      if (null === LI) return II;
      const eI = new URL(II, window.location.origin);
      return eI.searchParams.set(KI.MATCH_REPLAY_PARAM, LI), eI.pathname + eI.search + eI.hash
    }
    async function vI(II) {
      (0, fI.f)(fI.b.matchDownloading);
      try {
        return {
          bytes: await aI.b.getMatchReplay(await SI.userContextManager.getCurrentUserContext(), II),
          source: {
            fileName: II.slice(II.lastIndexOf("/") + 1),
            matchKey: II
          }
        }
      } catch (LI) {
        const II = LI instanceof XI.d && 435 === LI.httpCode && (0, AI.i)(LI.responseBody) ? fI.b.matchNotKept : fI.b.matchDownloadFailed;
        throw new Error(II.text, {
          cause: LI
        })
      } finally {
        (0, fI.e)(fI.b.matchDownloading)
      }
    }
  },
  9971: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      f: () => aI,
      j: () => XI
    });
    let AI = "/";

    function XI(II) {
      AI = II
    }

    function aI() {
      return AI
    }
    let KI = !1;
    async function SI(II, LI) {
      if (!KI) {
        KI = !0;
        try {
          const [{
            reloadBloxd: AI
          }, {
            NotificationProvider: XI
          }] = await Promise.all([Promise.resolve().then((() => eI(2294))), Promise.resolve().then((() => eI(1736)))]);
          if (!II || !0 === await XI.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void AI(LI)
        } catch (AI) {
          console.error("Leaving the replay failed", AI)
        }
        KI = !1
      }
    }
  },
  9968: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => KI
    });
    var AI = eI(2532),
      XI = eI(1736);
    async function aI(II) {
      return !0 === await XI.NotificationProvider.showPromptPopup({
        title: II,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function KI(II) {
      return null === AI.gameBridge.latest("connectedGame").websocketUrl || aI(II)
    }
  },
  9947: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI,
      e: () => KI,
      i: () => XI,
      k: () => TI
    });
    const AI = {
      reason: "matchNotKept"
    };

    function XI(II) {
      return "object" === typeof II && null !== II && II.reason === AI.reason
    }
    const aI = "replays/m/",
      KI = 7776e6,
      SI = "A-Za-z0-9_",
      fI = new RegExp(`^${aI.replace(/\//g,"\\/")}\\d{8}\\/[${SI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function GI(II) {
      return "string" === typeof II && fI.test(II)
    }
    const uI = /^[0-9A-Za-z_-]{1,24}$/;
    const yI = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${fI.source})|(${yI.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function TI(II) {
      return GI(II) || function(II) {
        return "string" === typeof II && yI.test(II)
      }(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);