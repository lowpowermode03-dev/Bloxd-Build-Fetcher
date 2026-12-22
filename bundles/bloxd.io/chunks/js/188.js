export const id = 188;
export const ids = [188];
export const modules = {
  10149: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF
    });
    var EF = yF(10154);

    function VF() {
      return (0, EF.c)("Leave current game and play recording?")
    }
  },
  10140: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF,
      h: () => JF,
      l: () => CF,
      n: () => GF
    });
    var EF = yF(70),
      VF = yF(2639),
      UF = yF(10144),
      ZF = yF(439);
    const pF = "Someone";
    class uF {
      constructor(FF, LF) {
        this.found = FF, this.scope = LF, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = FF.me, this.myTeam = null === FF.me ? void 0 : FF.teams.get(FF.me), this.subject = FF.ownRecording || "me" === LF ? FF.me : null
      }
      shows(FF) {
        const {
          me: LF,
          myTeam: yF
        } = this, EF = "me" === this.scope;
        switch (FF.kind) {
          case "kill":
            return !EF || FF.killer === LF || FF.victim === LF;
          case "death":
            return !EF || FF.victim === LF;
          case "bed":
            return !EF || FF.breaker === LF || FF.team === yF;
          case "feed":
            return !EF || FF.actor === LF || FF.targetId === LF;
          case "armour":
            return !EF && !this.found.ownRecording || FF.player === LF;
          case "upgrade":
            return !EF && !this.found.ownRecording || FF.team === yF
        }
      }
      marker(FF) {
        const {
          subject: LF
        } = this, yF = null === LF ? void 0 : this.myTeam;
        switch (FF.kind) {
          case "kill": {
            const yF = FF.streak > 0 ? ` \xb7 ${FF.streak} kill streak` : "",
              EF = `${FF.finalKill?"Final kill: ":""}${this.name(FF.killer)} eliminated ${this.name(FF.victim,"you")}${yF}`;
            if (FF.victim === LF) return {
              Kr: FF.Kr,
              icon: "skull",
              tone: "bad",
              label: EF
            };
            const VF = FF.finalKill ? "star" : FF.streak > 0 ? "fire" : "swords";
            return {
              Kr: FF.Kr,
              icon: VF,
              tone: FF.killer === LF ? "good" : "neutral",
              label: EF
            }
          }
          case "death":
            return {
              Kr: FF.Kr, icon: "skull", tone: FF.victim === LF ? "bad" : "neutral", label: `${this.name(FF.victim)} died`
            };
          case "bed": {
            var EF;
            const VF = null === FF.breaker ? null !== (EF = FF.breakerName) && void 0 !== EF ? EF : "Something" : this.name(FF.breaker),
              UF = FF.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,ZF.z)(FF.team)} bed`,
              pF = FF.team === yF ? "bad" : FF.breaker === LF && null !== LF ? "good" : "neutral";
            return {
              Kr: FF.Kr,
              icon: "hammer",
              tone: pF,
              label: `${VF} broke ${UF}`
            }
          }
          case "feed": {
            const LF = null === FF.targetId ? FF.targetName : this.name(FF.targetId, "you"),
              yF = null === LF ? "" : ` \u2192 ${LF}`,
              EF = "" === FF.withItem ? "" : ` (${FF.withItem})`;
            return {
              Kr: FF.Kr,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(FF.actor)}${yF}${EF}`
            }
          }
          case "armour":
            return {
              Kr: FF.Kr, icon: "shield", tone: FF.player === LF ? "good" : "neutral", label: `${this.name(FF.player)} got ${FF.material} armour`
            };
          case "upgrade": {
            const LF = FF.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,ZF.z)(FF.team)} team`;
            return {
              Kr: FF.Kr,
              icon: "angles-up",
              tone: FF.team === yF ? "good" : "neutral",
              label: `${LF} upgraded armour to ${FF.tier}`
            }
          }
        }
      }
      name(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return FF === this.me && this.found.ownRecording ? LF : this.found.names.get(FF) || pF
      }
    }
    var HF = yF(1600);
    const NF = new class {
      constructor(FF, LF, yF) {
        this.scan = FF, this.replayId = LF, this.playbackMark = yF, this.listeners = new HF.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(FF, LF) {
        var yF, EF;
        const VF = ++this.opens;
        this.opening.add(VF), this.crop = null;
        const UF = this.startScan(FF, VF);
        try {
          await LF()
        } catch (HF) {
          var ZF;
          throw this.opening.delete(VF), null === (ZF = this.scanning.get(VF)) || void 0 === ZF || ZF.abort(), this.showSettled(), HF
        }
        this.opening.delete(VF);
        const pF = this.replayId(),
          uF = this.playbackMark();
        null !== pF && VF > (null !== (yF = null === (EF = this.settled) || void 0 === EF ? void 0 : EF.open) && void 0 !== yF ? yF : this.shownOpen) && (this.settled = {
          open: VF,
          replayId: pF,
          scan: UF,
          openedMark: uF
        }), this.showSettled()
      }
      noteCrop(FF, LF, yF) {
        var EF;
        const VF = (null === (EF = this.shown) || void 0 === EF ? void 0 : EF.replayId) === FF ? this.shown : null;
        this.crop = VF && {
          fromId: FF,
          scan: VF.scan,
          crops: [...VF.crops, {
            start: LF,
            end: yF
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(FF) {
        const {
          crop: LF
        } = this;
        null !== LF && null !== FF && FF !== LF.fromId && (this.crop = null, this.show(FF, LF.scan, LF.crops, null))
      }
      momentsFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.moments : null
      }
      scopeFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.scan.scope : null
      }
      openedMarkFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.openedMark : null
      }
      chooseScope(FF, LF) {
        var yF;
        (null === (yF = this.shown) || void 0 === yF ? void 0 : yF.replayId) === FF && (this.shown.scan.scope = LF, this.changed())
      }
      subscribe(FF) {
        return this.listeners.add(FF)
      }
      startScan(FF, LF) {
        const yF = {
            found: null,
            scope: null
          },
          EF = new AbortController;
        return this.scanning.set(LF, EF), this.scan(FF, EF.signal).then((FF => {
          var LF;
          yF.found = FF, (null === (LF = this.shown) || void 0 === LF ? void 0 : LF.scan) === yF && this.show(this.shown.replayId, yF, this.shown.crops, this.shown.openedMark)
        }), (FF => {
          console.error(FF)
        })).finally((() => {
          this.scanning.delete(LF)
        })), yF
      }
      showSettled() {
        const {
          settled: FF
        } = this;
        if (null !== FF && ![...this.opening].some((LF => LF > FF.open)) && (this.settled = null, this.replayId() === FF.replayId)) {
          for (const [LF, yF] of this.scanning) LF < FF.open && yF.abort();
          this.shownOpen = FF.open, this.show(FF.replayId, FF.scan, [], FF.openedMark)
        }
      }
      show(FF, LF, yF, EF) {
        const VF = LF.found && yF.reduce(((FF, LF) => function(FF, LF, yF) {
          const EF = FF.moments.filter((FF => FF.Kr >= LF && FF.Kr <= yF)).map((FF => ({
            ...FF,
            Kr: FF.Kr - LF
          })));
          return {
            ...FF,
            moments: EF
          }
        }(FF, LF.start, LF.end)), LF.found);
        this.shown = {
          replayId: FF,
          scan: LF,
          crops: yF,
          moments: VF,
          openedMark: EF
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((FF => {
          FF()
        }))
      }
    }((async function(FF, LF) {
      var EF;
      if (FF.byteLength > (null !== (EF = (0, UF.b)().maxBytes) && void 0 !== EF ? EF : 1 / 0)) return null;
      const VF = FF.slice(),
        ZF = await yF.e(300).then((() => yF(43981)));
      if (LF.aborted) return null;
      const pF = new ZF.default;
      return new Promise(((FF, yF) => {
        LF.addEventListener("abort", (() => {
          pF.terminate(), FF(null)
        })), pF.onmessage = LF => {
          pF.terminate(), FF(LF.data)
        }, pF.onerror = FF => {
          pF.terminate(), yF(new Error(`Reading the replay's moments failed: ${FF.message}`))
        }, pF.postMessage(VF, [VF.buffer])
      }))
    }), (() => {
      var FF, LF;
      return null !== (FF = null === (LF = VF.gameBridge.latest("replay")) || void 0 === LF ? void 0 : LF.id) && void 0 !== FF ? FF : null
    }), (() => {
      var FF, LF;
      return null !== (FF = null === (LF = VF.gameBridge.latest("replayEdits")) || void 0 === LF ? void 0 : LF.playbackMark) && void 0 !== FF ? FF : null
    }));
    let rF = !1;

    function AF() {
      return rF
    }
    async function CF(FF, LF) {
      const yF = rF;
      rF = void 0 !== LF.matchKey;
      try {
        await NF.open(FF, (() => (0, UF.b)().open(FF, LF)))
      } catch (EF) {
        throw rF = yF, EF
      }
    }

    function JF(FF, LF, yF) {
      NF.noteCrop(FF, LF, yF)
    }

    function GF(FF) {
      const [, LF] = (0, EF.useReducer)((FF => FF + 1), 0);
      (0, EF.useEffect)((() => (LF(), NF.subscribe(LF))), []), (0, EF.useEffect)((() => {
        NF.noteReplayId(FF)
      }), [FF]);
      const yF = NF.momentsFor(FF),
        VF = NF.openedMarkFor(FF),
        UF = NF.scopeFor(FF),
        ZF = null === yF || null === yF.me ? "all" : null !== UF && void 0 !== UF ? UF : yF.ownRecording ? "me" : "all",
        HF = (0, EF.useMemo)((() => null === yF ? [] : function(FF, LF) {
          const yF = new uF(FF, null === FF.me ? "all" : LF);
          return FF.moments.filter((FF => yF.shows(FF))).map((FF => yF.marker(FF)))
        }(yF, ZF)), [yF, ZF]),
        rF = (0, EF.useCallback)((LF => {
          null !== FF && NF.chooseScope(FF, LF)
        }), [FF]);
      return (0, EF.useMemo)((() => {
        if (null === yF || 0 === yF.moments.length) return null;
        const FF = null === yF.me ? null : yF.ownRecording ? "Me" : yF.names.get(yF.me) || pF,
          LF = yF.ownRecording ? null : VF;
        return {
          markers: HF,
          followed: FF,
          scope: ZF,
          onScopeChange: rF,
          gameMark: LF
        }
      }), [yF, HF, rF, VF, ZF])
    }
  },
  10120: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => MF,
      c: () => JF,
      d: () => GF,
      h: () => eF
    });
    var EF = yF(2639),
      VF = yF(2669),
      UF = yF(10128),
      ZF = yF(10131),
      pF = yF(6571),
      uF = yF(10140),
      HF = yF(10149),
      NF = yF(10157),
      rF = yF(2172);
    let AF = !1;
    const CF = new Set;

    function JF(FF) {
      return CF.has(FF)
    }
    async function GF(FF, LF) {
      const yF = await (0, UF.e)(FF).catch((LF => {
        throw LF instanceof Error && LF.message === ZF.b.matchNotKept.text && CF.add(FF), LF
      }));
      if ("start" === LF.from) return void await QF(yF, {
        fromStart: !0
      });
      const EF = LF.followEntityId;
      await QF(null === EF ? yF : {
        bytes: yF.bytes,
        source: {
          ...yF.source,
          followEntityId: EF
        }
      }, {
        fromStart: !1
      })
    }
    async function eF(FF, LF) {
      if (!AF && bF(FF)) {
        AF = !0;
        try {
          if (!await (0, HF.e)() || !bF(FF)) return;
          const EF = await (0, UF.e)(FF).catch((LF => {
            var yF;
            LF instanceof Error && LF.message === ZF.b.matchNotKept.text && (CF.add(FF), (null === (yF = VF.c.values.matchReplay) || void 0 === yF ? void 0 : yF.key) === FF && VF.c.apply({
              matchReplay: null
            }));
            throw LF
          }));
          if (!bF(FF)) return;
          (0, rF.f)();
          const {
            pathname: pF,
            search: uF
          } = window.location;
          pF.startsWith("/play/") && (0, NF.g)(pF + uF);
          try {
            await QF({
              bytes: EF.bytes,
              source: {
                ...EF.source,
                followEntityId: LF
              }
            }, {
              fromStart: !1
            })
          } catch (yF) {
            throw vF() && (0, NF.g)("/"), yF
          }
        } finally {
          AF = !1
        }
      }
    }

    function bF(FF) {
      var LF;
      return (null === (LF = VF.c.values.matchReplay) || void 0 === LF ? void 0 : LF.key) === FF && vF() && !(0, pF.f)()
    }

    function vF() {
      const {
        websocketUrl: FF,
        replay: LF
      } = EF.gameBridge.latest("connectedGame");
      return null !== FF && !LF
    }
    async function QF(FF, LF) {
      let {
        fromStart: yF
      } = LF;
      await wF({
        bytes: FF.bytes,
        source: yF ? {
          ...FF.source,
          fromStart: yF
        } : FF.source
      }), EF.gameBridge.send("setReplayPlaying", !0)
    }
    async function MF(FF) {
      await wF(FF);
      const {
        fromStart: LF,
        followEntityId: yF,
        matchKey: VF
      } = FF.source;
      !0 !== LF && null === (null !== yF && void 0 !== yF ? yF : null) && void 0 === VF || EF.gameBridge.send("setReplayPlaying", !0)
    }
    async function wF(FF) {
      let {
        bytes: LF,
        source: yF
      } = FF;
      (0, pF.h)(!0), await (0, uF.l)(LF, yF), !0 === yF.fromStart && EF.gameBridge.send("playReplayFromStart", null)
    }
  },
  10128: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => JF,
      g: () => CF,
      k: () => AF,
      m: () => NF,
      o: () => rF
    });
    var EF = yF(10135),
      VF = yF(683),
      UF = yF(1984),
      ZF = yF(113),
      pF = yF(1379),
      uF = yF(10131);
    const HF = "~potg";

    function NF(FF, LF) {
      return "start" === LF.from ? FF : null !== LF.followEntityId && EF.e.test(LF.followEntityId) ? `${FF}${HF}~${LF.followEntityId}` : `${FF}${HF}`
    }

    function rF() {
      const FF = ZF.currentUrl.getSearchParam(ZF.MATCH_REPLAY_PARAM);
      return null === FF ? null : (ZF.currentUrl.removeSearchParam(ZF.MATCH_REPLAY_PARAM), function(FF) {
        const LF = FF.indexOf(HF),
          yF = LF < 0 ? FF : FF.slice(0, LF);
        if (!(0, EF.l)(yF)) return null;
        if (LF < 0) return {
          key: yF,
          start: {
            from: "start"
          }
        };
        const VF = FF.slice(LF + HF.length);
        return "" === VF || VF.startsWith("~") ? {
          key: yF,
          start: {
            from: "playOfTheGame",
            followEntityId: EF.e.test(VF.slice(1)) ? VF.slice(1) : null
          }
        } : null
      }(FF))
    }

    function AF() {
      return ZF.currentUrl.getSearchParam(ZF.MATCH_REPLAY_PARAM)
    }

    function CF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF();
      if (null === LF) return FF;
      const yF = new URL(FF, window.location.origin);
      return yF.searchParams.set(ZF.MATCH_REPLAY_PARAM, LF), yF.pathname + yF.search + yF.hash
    }
    async function JF(FF) {
      (0, uF.g)(uF.b.matchDownloading);
      try {
        return {
          bytes: await UF.b.getMatchReplay(await pF.userContextManager.getCurrentUserContext(), FF),
          source: {
            fileName: FF.slice(FF.lastIndexOf("/") + 1),
            matchKey: FF
          }
        }
      } catch (LF) {
        const FF = LF instanceof VF.d && 435 === LF.httpCode && (0, EF.k)(LF.responseBody) ? uF.b.matchNotKept : uF.b.matchDownloadFailed;
        throw new Error(FF.text, {
          cause: LF
        })
      } finally {
        (0, uF.e)(uF.b.matchDownloading)
      }
    }
  },
  10157: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      f: () => UF,
      g: () => VF
    });
    let EF = "/";

    function VF(FF) {
      EF = FF
    }

    function UF() {
      return EF
    }
    let ZF = !1;
    async function pF(FF, LF) {
      if (!ZF) {
        ZF = !0;
        try {
          const [{
            reloadBloxd: EF
          }, {
            NotificationProvider: VF
          }] = await Promise.all([Promise.resolve().then((() => yF(2378))), Promise.resolve().then((() => yF(1789)))]);
          if (!FF || !0 === await VF.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void EF(LF)
        } catch (EF) {
          console.error("Leaving the replay failed", EF)
        }
        ZF = !1
      }
    }
  },
  10154: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      c: () => ZF
    });
    var EF = yF(2639),
      VF = yF(1789);
    async function UF(FF) {
      return !0 === await VF.NotificationProvider.showPromptPopup({
        title: FF,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function ZF(FF) {
      return null === EF.gameBridge.latest("connectedGame").websocketUrl || UF(FF)
    }
  },
  10135: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      g: () => ZF,
      k: () => VF,
      l: () => AF
    });
    const EF = {
      reason: "matchNotKept"
    };

    function VF(FF) {
      return "object" === typeof FF && null !== FF && FF.reason === EF.reason
    }
    const UF = "replays/m/",
      ZF = 7776e6,
      pF = "A-Za-z0-9_",
      uF = new RegExp(`^${UF.replace(/\//g,"\\/")}\\d{8}\\/[${pF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function HF(FF) {
      return "string" === typeof FF && uF.test(FF)
    }
    const NF = /^[0-9A-Za-z_-]{1,24}$/;
    const rF = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${uF.source})|(${rF.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function AF(FF) {
      return HF(FF) || function(FF) {
        return "string" === typeof FF && rF.test(FF)
      }(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);