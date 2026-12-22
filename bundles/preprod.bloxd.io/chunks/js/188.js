export const id = 188;
export const ids = [188];
export const modules = {
  10190: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    var Qk = Gk(10197);

    function hk() {
      return (0, Qk.f)("Leave current game and play recording?")
    }
  },
  10179: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      e: () => ek,
      f: () => nk,
      i: () => Xk
    });
    var Qk = Gk(68),
      hk = Gk(2579),
      ck = Gk(10185),
      xk = Gk(450);
    const Hk = "Someone";
    class Jk {
      constructor(kk, mk) {
        this.found = kk, this.scope = mk, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = kk.me, this.myTeam = null === kk.me ? void 0 : kk.teams.get(kk.me), this.subject = kk.ownRecording || "me" === mk ? kk.me : null
      }
      shows(kk) {
        const {
          me: mk,
          myTeam: Gk
        } = this, Qk = "me" === this.scope;
        switch (kk.kind) {
          case "kill":
            return !Qk || kk.killer === mk || kk.victim === mk;
          case "death":
            return !Qk || kk.victim === mk;
          case "bed":
            return !Qk || kk.breaker === mk || kk.team === Gk;
          case "feed":
            return !Qk || kk.actor === mk || kk.targetId === mk;
          case "armour":
            return !Qk && !this.found.ownRecording || kk.player === mk;
          case "upgrade":
            return !Qk && !this.found.ownRecording || kk.team === Gk
        }
      }
      marker(kk) {
        const {
          subject: mk
        } = this, Gk = null === mk ? void 0 : this.myTeam;
        switch (kk.kind) {
          case "kill": {
            const Gk = kk.streak > 0 ? ` \xb7 ${kk.streak} kill streak` : "",
              Qk = `${kk.finalKill?"Final kill: ":""}${this.name(kk.killer)} eliminated ${this.name(kk.victim,"you")}${Gk}`;
            if (kk.victim === mk) return {
              kM: kk.kM,
              icon: "skull",
              tone: "bad",
              label: Qk
            };
            const hk = kk.finalKill ? "star" : kk.streak > 0 ? "fire" : "swords";
            return {
              kM: kk.kM,
              icon: hk,
              tone: kk.killer === mk ? "good" : "neutral",
              label: Qk
            }
          }
          case "death":
            return {
              kM: kk.kM, icon: "skull", tone: kk.victim === mk ? "bad" : "neutral", label: `${this.name(kk.victim)} died`
            };
          case "bed": {
            var Qk;
            const hk = null === kk.breaker ? null !== (Qk = kk.breakerName) && void 0 !== Qk ? Qk : "Something" : this.name(kk.breaker),
              ck = kk.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,xk.z)(kk.team)} bed`,
              Hk = kk.team === Gk ? "bad" : kk.breaker === mk && null !== mk ? "good" : "neutral";
            return {
              kM: kk.kM,
              icon: "hammer",
              tone: Hk,
              label: `${hk} broke ${ck}`
            }
          }
          case "feed": {
            const mk = null === kk.targetId ? kk.targetName : this.name(kk.targetId, "you"),
              Gk = null === mk ? "" : ` \u2192 ${mk}`,
              Qk = "" === kk.withItem ? "" : ` (${kk.withItem})`;
            return {
              kM: kk.kM,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(kk.actor)}${Gk}${Qk}`
            }
          }
          case "armour":
            return {
              kM: kk.kM, icon: "shield", tone: kk.player === mk ? "good" : "neutral", label: `${this.name(kk.player)} got ${kk.material} armour`
            };
          case "upgrade": {
            const mk = kk.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,xk.z)(kk.team)} team`;
            return {
              kM: kk.kM,
              icon: "angles-up",
              tone: kk.team === Gk ? "good" : "neutral",
              label: `${mk} upgraded armour to ${kk.tier}`
            }
          }
        }
      }
      name(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return kk === this.me && this.found.ownRecording ? mk : this.found.names.get(kk) || Hk
      }
    }
    var dk = Gk(1544);
    const Zk = new class {
      constructor(kk, mk, Gk) {
        this.scan = kk, this.replayId = mk, this.playbackMark = Gk, this.listeners = new dk.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(kk, mk) {
        var Gk, Qk;
        const hk = ++this.opens;
        this.opening.add(hk), this.crop = null;
        const ck = this.startScan(kk, hk);
        try {
          await mk()
        } catch (dk) {
          var xk;
          throw this.opening.delete(hk), null === (xk = this.scanning.get(hk)) || void 0 === xk || xk.abort(), this.showSettled(), dk
        }
        this.opening.delete(hk);
        const Hk = this.replayId(),
          Jk = this.playbackMark();
        null !== Hk && hk > (null !== (Gk = null === (Qk = this.settled) || void 0 === Qk ? void 0 : Qk.open) && void 0 !== Gk ? Gk : this.shownOpen) && (this.settled = {
          open: hk,
          replayId: Hk,
          scan: ck,
          openedMark: Jk
        }), this.showSettled()
      }
      noteCrop(kk, mk, Gk) {
        var Qk;
        const hk = (null === (Qk = this.shown) || void 0 === Qk ? void 0 : Qk.replayId) === kk ? this.shown : null;
        this.crop = hk && {
          fromId: kk,
          scan: hk.scan,
          crops: [...hk.crops, {
            start: mk,
            end: Gk
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(kk) {
        const {
          crop: mk
        } = this;
        null !== mk && null !== kk && kk !== mk.fromId && (this.crop = null, this.show(kk, mk.scan, mk.crops, null))
      }
      momentsFor(kk) {
        return null !== this.shown && this.shown.replayId === kk ? this.shown.moments : null
      }
      scopeFor(kk) {
        return null !== this.shown && this.shown.replayId === kk ? this.shown.scan.scope : null
      }
      openedMarkFor(kk) {
        return null !== this.shown && this.shown.replayId === kk ? this.shown.openedMark : null
      }
      chooseScope(kk, mk) {
        var Gk;
        (null === (Gk = this.shown) || void 0 === Gk ? void 0 : Gk.replayId) === kk && (this.shown.scan.scope = mk, this.changed())
      }
      subscribe(kk) {
        return this.listeners.add(kk)
      }
      startScan(kk, mk) {
        const Gk = {
            found: null,
            scope: null
          },
          Qk = new AbortController;
        return this.scanning.set(mk, Qk), this.scan(kk, Qk.signal).then((kk => {
          var mk;
          Gk.found = kk, (null === (mk = this.shown) || void 0 === mk ? void 0 : mk.scan) === Gk && this.show(this.shown.replayId, Gk, this.shown.crops, this.shown.openedMark)
        }), (kk => {
          console.error(kk)
        })).finally((() => {
          this.scanning.delete(mk)
        })), Gk
      }
      showSettled() {
        const {
          settled: kk
        } = this;
        if (null !== kk && ![...this.opening].some((mk => mk > kk.open)) && (this.settled = null, this.replayId() === kk.replayId)) {
          for (const [mk, Gk] of this.scanning) mk < kk.open && Gk.abort();
          this.shownOpen = kk.open, this.show(kk.replayId, kk.scan, [], kk.openedMark)
        }
      }
      show(kk, mk, Gk, Qk) {
        const hk = mk.found && Gk.reduce(((kk, mk) => function(kk, mk, Gk) {
          const Qk = kk.moments.filter((kk => kk.kM >= mk && kk.kM <= Gk)).map((kk => ({
            ...kk,
            kM: kk.kM - mk
          })));
          return {
            ...kk,
            moments: Qk
          }
        }(kk, mk.start, mk.end)), mk.found);
        this.shown = {
          replayId: kk,
          scan: mk,
          crops: Gk,
          moments: hk,
          openedMark: Qk
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((kk => {
          kk()
        }))
      }
    }((async function(kk, mk) {
      var Qk;
      if (kk.byteLength > (null !== (Qk = (0, ck.e)().maxBytes) && void 0 !== Qk ? Qk : 1 / 0)) return null;
      const hk = kk.slice(),
        xk = await Gk.e(300).then((() => Gk(43902)));
      if (mk.aborted) return null;
      const Hk = new xk.default;
      return new Promise(((kk, Gk) => {
        mk.addEventListener("abort", (() => {
          Hk.terminate(), kk(null)
        })), Hk.onmessage = mk => {
          Hk.terminate(), kk(mk.data)
        }, Hk.onerror = kk => {
          Hk.terminate(), Gk(new Error(`Reading the replay's moments failed: ${kk.message}`))
        }, Hk.postMessage(hk, [hk.buffer])
      }))
    }), (() => {
      var kk, mk;
      return null !== (kk = null === (mk = hk.gameBridge.latest("replay")) || void 0 === mk ? void 0 : mk.id) && void 0 !== kk ? kk : null
    }), (() => {
      var kk, mk;
      return null !== (kk = null === (mk = hk.gameBridge.latest("replayEdits")) || void 0 === mk ? void 0 : mk.playbackMark) && void 0 !== kk ? kk : null
    }));
    let jk = !1;

    function Mk() {
      return jk
    }
    async function nk(kk, mk) {
      const Gk = jk;
      jk = void 0 !== mk.matchKey;
      try {
        await Zk.open(kk, (() => (0, ck.e)().open(kk, mk)))
      } catch (Qk) {
        throw jk = Gk, Qk
      }
    }

    function ek(kk, mk, Gk) {
      Zk.noteCrop(kk, mk, Gk)
    }

    function Xk(kk) {
      const [, mk] = (0, Qk.useReducer)((kk => kk + 1), 0);
      (0, Qk.useEffect)((() => (mk(), Zk.subscribe(mk))), []), (0, Qk.useEffect)((() => {
        Zk.noteReplayId(kk)
      }), [kk]);
      const Gk = Zk.momentsFor(kk),
        hk = Zk.openedMarkFor(kk),
        ck = Zk.scopeFor(kk),
        xk = null === Gk || null === Gk.me ? "all" : null !== ck && void 0 !== ck ? ck : Gk.ownRecording ? "me" : "all",
        dk = (0, Qk.useMemo)((() => null === Gk ? [] : function(kk, mk) {
          const Gk = new Jk(kk, null === kk.me ? "all" : mk);
          return kk.moments.filter((kk => Gk.shows(kk))).map((kk => Gk.marker(kk)))
        }(Gk, xk)), [Gk, xk]),
        jk = (0, Qk.useCallback)((mk => {
          null !== kk && Zk.chooseScope(kk, mk)
        }), [kk]);
      return (0, Qk.useMemo)((() => {
        if (null === Gk || 0 === Gk.moments.length) return null;
        const kk = null === Gk.me ? null : Gk.ownRecording ? "Me" : Gk.names.get(Gk.me) || Hk,
          mk = Gk.ownRecording ? null : hk;
        return {
          markers: dk,
          followed: kk,
          scope: xk,
          onScopeChange: jk,
          gameMark: mk
        }
      }), [Gk, dk, jk, hk, xk])
    }
  },
  10161: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => qk,
      i: () => ek,
      m: () => Xk,
      n: () => Uk
    });
    var Qk = Gk(2579),
      hk = Gk(2600),
      ck = Gk(10163),
      xk = Gk(10170),
      Hk = Gk(6585),
      Jk = Gk(10179),
      dk = Gk(10190),
      Zk = Gk(10204),
      jk = Gk(2113);
    let Mk = !1;
    const nk = new Set;

    function ek(kk) {
      return nk.has(kk)
    }
    async function Xk(kk, mk) {
      const Gk = await (0, ck.b)(kk).catch((mk => {
        throw mk instanceof Error && mk.message === xk.c.matchNotKept.text && nk.add(kk), mk
      }));
      if ("start" === mk.from) return void await pk(Gk, {
        fromStart: !0
      });
      const Qk = mk.followEntityId;
      await pk(null === Qk ? Gk : {
        bytes: Gk.bytes,
        source: {
          ...Gk.source,
          followEntityId: Qk
        }
      }, {
        fromStart: !1
      })
    }
    async function Uk(kk, mk) {
      if (!Mk && gk(kk)) {
        Mk = !0;
        try {
          if (!await (0, dk.b)() || !gk(kk)) return;
          const Qk = await (0, ck.b)(kk).catch((mk => {
            var Gk;
            mk instanceof Error && mk.message === xk.c.matchNotKept.text && (nk.add(kk), (null === (Gk = hk.c.values.matchReplay) || void 0 === Gk ? void 0 : Gk.key) === kk && hk.c.apply({
              matchReplay: null
            }));
            throw mk
          }));
          if (!gk(kk)) return;
          (0, jk.h)();
          const {
            pathname: Hk,
            search: Jk
          } = window.location;
          Hk.startsWith("/play/") && (0, Zk.g)(Hk + Jk);
          try {
            await pk({
              bytes: Qk.bytes,
              source: {
                ...Qk.source,
                followEntityId: mk
              }
            }, {
              fromStart: !1
            })
          } catch (Gk) {
            throw lk() && (0, Zk.g)("/"), Gk
          }
        } finally {
          Mk = !1
        }
      }
    }

    function gk(kk) {
      var mk;
      return (null === (mk = hk.c.values.matchReplay) || void 0 === mk ? void 0 : mk.key) === kk && lk() && !(0, Hk.d)()
    }

    function lk() {
      const {
        websocketUrl: kk,
        replay: mk
      } = Qk.gameBridge.latest("connectedGame");
      return null !== kk && !mk
    }
    async function pk(kk, mk) {
      let {
        fromStart: Gk
      } = mk;
      await Ck({
        bytes: kk.bytes,
        source: Gk ? {
          ...kk.source,
          fromStart: Gk
        } : kk.source
      }), Qk.gameBridge.send("setReplayPlaying", !0)
    }
    async function qk(kk) {
      await Ck(kk);
      const {
        fromStart: mk,
        followEntityId: Gk,
        matchKey: hk
      } = kk.source;
      !0 !== mk && null === (null !== Gk && void 0 !== Gk ? Gk : null) && void 0 === hk || Qk.gameBridge.send("setReplayPlaying", !0)
    }
    async function Ck(kk) {
      let {
        bytes: mk,
        source: Gk
      } = kk;
      (0, Hk.g)(!0), await (0, Jk.f)(mk, Gk), !0 === Gk.fromStart && Qk.gameBridge.send("playReplayFromStart", null)
    }
  },
  10163: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ek,
      e: () => nk,
      i: () => Mk,
      m: () => Zk,
      n: () => jk
    });
    var Qk = Gk(10177),
      hk = Gk(730),
      ck = Gk(1958),
      xk = Gk(119),
      Hk = Gk(1362),
      Jk = Gk(10170);
    const dk = "~potg";

    function Zk(kk, mk) {
      return "start" === mk.from ? kk : null !== mk.followEntityId && Qk.b.test(mk.followEntityId) ? `${kk}${dk}~${mk.followEntityId}` : `${kk}${dk}`
    }

    function jk() {
      const kk = xk.currentUrl.getSearchParam(xk.MATCH_REPLAY_PARAM);
      return null === kk ? null : (xk.currentUrl.removeSearchParam(xk.MATCH_REPLAY_PARAM), function(kk) {
        const mk = kk.indexOf(dk),
          Gk = mk < 0 ? kk : kk.slice(0, mk);
        if (!(0, Qk.k)(Gk)) return null;
        if (mk < 0) return {
          key: Gk,
          start: {
            from: "start"
          }
        };
        const hk = kk.slice(mk + dk.length);
        return "" === hk || hk.startsWith("~") ? {
          key: Gk,
          start: {
            from: "playOfTheGame",
            followEntityId: Qk.b.test(hk.slice(1)) ? hk.slice(1) : null
          }
        } : null
      }(kk))
    }

    function Mk() {
      return xk.currentUrl.getSearchParam(xk.MATCH_REPLAY_PARAM)
    }

    function nk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk();
      if (null === mk) return kk;
      const Gk = new URL(kk, window.location.origin);
      return Gk.searchParams.set(xk.MATCH_REPLAY_PARAM, mk), Gk.pathname + Gk.search + Gk.hash
    }
    async function ek(kk) {
      (0, Jk.k)(Jk.c.matchDownloading);
      try {
        return {
          bytes: await ck.b.getMatchReplay(await Hk.userContextManager.getCurrentUserContext(), kk),
          source: {
            fileName: kk.slice(kk.lastIndexOf("/") + 1),
            matchKey: kk
          }
        }
      } catch (mk) {
        const kk = mk instanceof hk.b && 435 === mk.httpCode && (0, Qk.i)(mk.responseBody) ? Jk.c.matchNotKept : Jk.c.matchDownloadFailed;
        throw new Error(kk.text, {
          cause: mk
        })
      } finally {
        (0, Jk.g)(Jk.c.matchDownloading)
      }
    }
  },
  10204: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      e: () => ck,
      g: () => hk
    });
    let Qk = "/";

    function hk(kk) {
      Qk = kk
    }

    function ck() {
      return Qk
    }
    let xk = !1;
    async function Hk(kk, mk) {
      if (!xk) {
        xk = !0;
        try {
          const [{
            reloadBloxd: Qk
          }, {
            NotificationProvider: hk
          }] = await Promise.all([Promise.resolve().then((() => Gk(2300))), Promise.resolve().then((() => Gk(1757)))]);
          if (!kk || !0 === await hk.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Qk(mk)
        } catch (Qk) {
          console.error("Leaving the replay failed", Qk)
        }
        xk = !1
      }
    }
  },
  10197: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      f: () => xk
    });
    var Qk = Gk(2579),
      hk = Gk(1757);
    async function ck(kk) {
      return !0 === await hk.NotificationProvider.showPromptPopup({
        title: kk,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function xk(kk) {
      return null === Qk.gameBridge.latest("connectedGame").websocketUrl || ck(kk)
    }
  },
  10177: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      f: () => xk,
      i: () => hk,
      k: () => Mk
    });
    const Qk = {
      reason: "matchNotKept"
    };

    function hk(kk) {
      return "object" === typeof kk && null !== kk && kk.reason === Qk.reason
    }
    const ck = "replays/m/",
      xk = 7776e6,
      Hk = "A-Za-z0-9_",
      Jk = new RegExp(`^${ck.replace(/\//g,"\\/")}\\d{8}\\/[${Hk}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function dk(kk) {
      return "string" === typeof kk && Jk.test(kk)
    }
    const Zk = /^[0-9A-Za-z_-]{1,24}$/;
    const jk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Jk.source})|(${jk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Mk(kk) {
      return dk(kk) || function(kk) {
        return "string" === typeof kk && jk.test(kk)
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);