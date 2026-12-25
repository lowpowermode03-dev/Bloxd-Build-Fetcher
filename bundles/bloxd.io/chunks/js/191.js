export const id = 191;
export const ids = [191];
export const modules = {
  10465: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(10469);

    function St() {
      return (0, kt.g)("Leave current game and play recording?")
    }
  },
  10456: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => xt,
      E: () => Lt,
      d: () => St,
      f: () => kt,
      g: () => Nt,
      j: () => gt,
      k: () => Dt,
      l: () => dt,
      p: () => nt,
      t: () => Mt,
      v: () => it,
      w: () => Ut,
      x: () => Yt,
      z: () => Wt
    });
    const kt = [1, 2, 4, 8, 16, 32, 64],
      St = 5;

    function Nt(tt, rt) {
      return Math.max(0, Math.min(tt, rt))
    }

    function gt(tt) {
      const rt = tt.maxTick + 1,
        Bt = Math.max(1, Math.ceil(rt / tt.zoomLevel)),
        kt = Math.floor(Bt / 2);
      let St = tt.centerTick - kt;
      St = Math.max(0, Math.min(St, tt.maxTick - Bt + 1));
      return {
        viewStart: St,
        viewEnd: Math.min(tt.maxTick, St + Bt - 1)
      }
    }

    function Lt(tt, rt, Bt) {
      return Bt <= rt ? 0 : (tt - rt) / (Bt - rt) * 100
    }

    function Yt(tt, rt, Bt) {
      const kt = Bt - rt;
      return Math.round(rt + tt / 100 * kt)
    }

    function Dt(tt, rt) {
      const Bt = Math.floor(tt / rt / 60),
        kt = Math.floor(tt / rt % 60),
        St = tt % rt;
      return `${Bt.toString().padStart(2,"0")}:${kt.toString().padStart(2,"0")}:${St.toString().padStart(2,"0")}`
    }

    function dt(tt) {
      return Number.isInteger(tt) || kt.includes(tt) ? `${Math.round(tt)}\xd7` : `${tt.toFixed(1)}\xd7`
    }

    function xt(tt, rt) {
      const Bt = kt.indexOf(tt);
      if (-1 !== Bt) return "in" === rt ? kt[Math.min(Bt + 1, kt.length - 1)] : kt[Math.max(Bt - 1, 0)];
      if ("in" === rt) {
        for (const rt of kt)
          if (rt >= tt) return rt;
        return tt
      }
      for (let St = kt.length - 1; St >= 0; St--)
        if (kt[St] <= tt) return kt[St];
      return kt[0]
    }

    function nt(tt, rt) {
      const Bt = rt.getBoundingClientRect();
      if (Bt.width <= 0) return 0;
      const kt = (tt - Bt.left) / Bt.width * 100;
      return Math.max(0, Math.min(100, kt))
    }

    function Ut(tt, rt) {
      return rt <= 0 ? 0 : tt / rt * 100
    }

    function Mt(tt, rt, Bt) {
      const kt = [];
      let St = Math.ceil(tt / Bt) * Bt;
      for (; St <= rt;) kt.push(St), St += Bt;
      return kt
    }

    function it(tt, rt) {
      return null !== tt && null !== rt && tt.inTick === rt.inTick && tt.outTick === rt.outTick
    }

    function Wt(tt, rt, Bt, kt) {
      const St = null !== Bt && (tt < Bt.inTick || tt > Bt.outTick),
        Nt = it(Bt, kt);
      return {
        kn: Math.max(0, tt - 3 * rt),
        clearMark: St && Nt,
        pastMark: St && !Nt
      }
    }
  },
  10444: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Ut,
      f: () => it,
      j: () => Mt,
      l: () => Wt
    });
    var kt = Bt(69),
      St = Bt(2571),
      Nt = Bt(10447),
      gt = Bt(155);
    const Lt = "Someone";
    class Yt {
      constructor(tt, rt) {
        this.found = tt, this.scope = rt, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = tt.me, this.myTeam = null === tt.me ? void 0 : tt.teams.get(tt.me), this.subject = tt.ownRecording || "me" === rt ? tt.me : null
      }
      shows(tt) {
        const {
          me: rt,
          myTeam: Bt
        } = this, kt = "me" === this.scope;
        switch (tt.kind) {
          case "kill":
            return !kt || tt.killer === rt || tt.victim === rt;
          case "death":
            return !kt || tt.victim === rt;
          case "bed":
            return !kt || tt.breaker === rt || tt.team === Bt;
          case "feed":
            return !kt || tt.actor === rt || tt.targetId === rt;
          case "armour":
            return !kt && !this.found.ownRecording || tt.player === rt;
          case "upgrade":
            return !kt && !this.found.ownRecording || tt.team === Bt
        }
      }
      marker(tt) {
        const {
          subject: rt
        } = this, Bt = null === rt ? void 0 : this.myTeam;
        switch (tt.kind) {
          case "kill": {
            const Bt = tt.streak > 0 ? ` \xb7 ${tt.streak} kill streak` : "",
              kt = `${tt.finalKill?"Final kill: ":""}${this.name(tt.killer)} eliminated ${this.name(tt.victim,"you")}${Bt}`;
            if (tt.victim === rt) return {
              kn: tt.kn,
              icon: "skull",
              tone: "bad",
              label: kt
            };
            const St = tt.finalKill ? "star" : tt.streak > 0 ? "fire" : "swords";
            return {
              kn: tt.kn,
              icon: St,
              tone: tt.killer === rt ? "good" : "neutral",
              label: kt
            }
          }
          case "death":
            return {
              kn: tt.kn, icon: "skull", tone: tt.victim === rt ? "bad" : "neutral", label: `${this.name(tt.victim)} died`
            };
          case "bed": {
            var kt;
            const St = null === tt.breaker ? null !== (kt = tt.breakerName) && void 0 !== kt ? kt : "Something" : this.name(tt.breaker),
              Nt = tt.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,gt.z)(tt.team)} bed`,
              Lt = tt.team === Bt ? "bad" : tt.breaker === rt && null !== rt ? "good" : "neutral";
            return {
              kn: tt.kn,
              icon: "hammer",
              tone: Lt,
              label: `${St} broke ${Nt}`
            }
          }
          case "feed": {
            const rt = null === tt.targetId ? tt.targetName : this.name(tt.targetId, "you"),
              Bt = null === rt ? "" : ` \u2192 ${rt}`,
              kt = "" === tt.withItem ? "" : ` (${tt.withItem})`;
            return {
              kn: tt.kn,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(tt.actor)}${Bt}${kt}`
            }
          }
          case "armour":
            return {
              kn: tt.kn, icon: "shield", tone: tt.player === rt ? "good" : "neutral", label: `${this.name(tt.player)} got ${tt.material} armour`
            };
          case "upgrade": {
            const rt = tt.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,gt.z)(tt.team)} team`;
            return {
              kn: tt.kn,
              icon: "angles-up",
              tone: tt.team === Bt ? "good" : "neutral",
              label: `${rt} upgraded armour to ${tt.tier}`
            }
          }
        }
      }
      name(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return tt === this.me && this.found.ownRecording ? rt : this.found.names.get(tt) || Lt
      }
    }
    var Dt = Bt(1588);
    var dt = Bt(10456);
    const xt = new class {
      constructor(tt, rt, Bt) {
        this.scan = tt, this.replayId = rt, this.playbackMark = Bt, this.listeners = new Dt.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(tt, rt) {
        var Bt, kt;
        let St = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Nt = ++this.opens;
        this.opening.add(Nt), this.crop = null;
        const gt = this.startScan(tt, Nt, St);
        try {
          await rt()
        } catch (dt) {
          var Lt;
          throw this.opening.delete(Nt), null === (Lt = this.scanning.get(Nt)) || void 0 === Lt || Lt.abort(), this.showSettled(), dt
        }
        this.opening.delete(Nt);
        const Yt = this.replayId(),
          Dt = this.playbackMark();
        null !== Yt && Nt > (null !== (Bt = null === (kt = this.settled) || void 0 === kt ? void 0 : kt.open) && void 0 !== Bt ? Bt : this.shownOpen) && (this.settled = {
          open: Nt,
          replayId: Yt,
          scan: gt,
          openedMark: Dt
        }), this.showSettled()
      }
      noteCrop(tt, rt, Bt) {
        var kt;
        const St = (null === (kt = this.shown) || void 0 === kt ? void 0 : kt.replayId) === tt ? this.shown : null;
        this.crop = St && {
          fromId: tt,
          scan: St.scan,
          crops: [...St.crops, {
            start: rt,
            end: Bt
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(tt) {
        const {
          crop: rt
        } = this;
        null !== rt && null !== tt && tt !== rt.fromId && (this.crop = null, this.show(tt, rt.scan, rt.crops, null))
      }
      momentsFor(tt) {
        return null !== this.shown && this.shown.replayId === tt ? this.shown.moments : null
      }
      scopeFor(tt) {
        return null !== this.shown && this.shown.replayId === tt ? this.shown.scan.scope : null
      }
      openedMarkFor(tt) {
        return null !== this.shown && this.shown.replayId === tt ? this.shown.openedMark : null
      }
      followedFor(tt) {
        var rt;
        if (null === this.shown || this.shown.replayId !== tt) return null;
        const {
          crops: Bt,
          scan: kt
        } = this.shown;
        return 0 === Bt.length || !0 === (null === (rt = kt.followed) || void 0 === rt ? void 0 : rt.whole) ? kt.followed : null
      }
      chooseScope(tt, rt) {
        var Bt;
        (null === (Bt = this.shown) || void 0 === Bt ? void 0 : Bt.replayId) === tt && (this.shown.scan.scope = rt, this.changed())
      }
      subscribe(tt) {
        return this.listeners.add(tt)
      }
      startScan(tt, rt, Bt) {
        const kt = {
            found: null,
            scope: null,
            followed: Bt
          },
          St = new AbortController;
        return this.scanning.set(rt, St), this.scan(tt, St.signal).then((tt => {
          var rt;
          kt.found = tt, (null === (rt = this.shown) || void 0 === rt ? void 0 : rt.scan) === kt && this.show(this.shown.replayId, kt, this.shown.crops, this.shown.openedMark)
        }), (tt => {
          console.error(tt)
        })).finally((() => {
          this.scanning.delete(rt)
        })), kt
      }
      showSettled() {
        const {
          settled: tt
        } = this;
        if (null !== tt && ![...this.opening].some((rt => rt > tt.open)) && (this.settled = null, this.replayId() === tt.replayId)) {
          for (const [rt, Bt] of this.scanning) rt < tt.open && Bt.abort();
          this.shownOpen = tt.open, this.show(tt.replayId, tt.scan, [], tt.openedMark)
        }
      }
      show(tt, rt, Bt, kt) {
        const St = rt.found && Bt.reduce(((tt, rt) => function(tt, rt, Bt) {
          const kt = tt.moments.filter((tt => tt.kn >= rt && tt.kn <= Bt)).map((tt => ({
            ...tt,
            kn: tt.kn - rt
          })));
          return {
            ...tt,
            moments: kt
          }
        }(tt, rt.start, rt.end)), rt.found);
        this.shown = {
          replayId: tt,
          scan: rt,
          crops: Bt,
          moments: St,
          openedMark: kt
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((tt => {
          tt()
        }))
      }
    }((async function(tt, rt) {
      var kt;
      if (tt.byteLength > (null !== (kt = (0, Nt.d)().maxBytes) && void 0 !== kt ? kt : 1 / 0)) return null;
      const St = tt.slice(),
        gt = await Bt.e(300).then((() => Bt(43891)));
      if (rt.aborted) return null;
      const Lt = new gt.default;
      return new Promise(((tt, Bt) => {
        rt.addEventListener("abort", (() => {
          Lt.terminate(), tt(null)
        })), Lt.onmessage = rt => {
          Lt.terminate(), tt(rt.data)
        }, Lt.onerror = tt => {
          Lt.terminate(), Bt(new Error(`Reading the replay's moments failed: ${tt.message}`))
        }, Lt.postMessage(St, [St.buffer])
      }))
    }), (() => {
      var tt, rt;
      return null !== (tt = null === (rt = St.gameBridge.latest("replay")) || void 0 === rt ? void 0 : rt.id) && void 0 !== tt ? tt : null
    }), (() => {
      var tt, rt;
      return null !== (tt = null === (rt = St.gameBridge.latest("replayEdits")) || void 0 === rt ? void 0 : rt.playbackMark) && void 0 !== tt ? tt : null
    }));
    let nt = !1;

    function Ut() {
      return nt
    }
    async function Mt(tt, rt) {
      var Bt;
      const kt = nt;
      nt = void 0 !== rt.matchKey;
      const St = null !== (Bt = rt.followEntityId) && void 0 !== Bt ? Bt : null;
      try {
        await xt.open(tt, (() => (0, Nt.d)().open(tt, rt)), null === St ? null : {
          Fk: St,
          whole: !0 === rt.fromStart
        })
      } catch (gt) {
        throw nt = kt, gt
      }
    }

    function it(tt, rt, Bt) {
      xt.noteCrop(tt, rt, Bt)
    }

    function Wt(tt, rt) {
      const [, Bt] = (0, kt.useReducer)((tt => tt + 1), 0);
      (0, kt.useEffect)((() => (Bt(), xt.subscribe(Bt))), []), (0, kt.useEffect)((() => {
        xt.noteReplayId(tt)
      }), [tt]);
      const St = xt.momentsFor(tt),
        Nt = xt.openedMarkFor(tt),
        gt = xt.followedFor(tt),
        Dt = (0, kt.useMemo)((() => null === St ? null : function(tt, rt, Bt, kt) {
          return null !== rt && tt.names.has(rt.Fk) && (rt.whole || null === kt || (0, dt.v)(Bt, kt)) ? {
            ...tt,
            me: rt.Fk
          } : tt
        }(St, gt, rt, Nt)), [St, gt, rt, Nt]),
        nt = xt.scopeFor(tt),
        Ut = null === Dt || null === Dt.me ? "all" : null !== nt && void 0 !== nt ? nt : Dt.ownRecording ? "me" : "all",
        Mt = (0, kt.useMemo)((() => null === Dt ? [] : function(tt, rt) {
          const Bt = new Yt(tt, null === tt.me ? "all" : rt);
          return tt.moments.filter((tt => Bt.shows(tt))).map((tt => Bt.marker(tt)))
        }(Dt, Ut)), [Dt, Ut]),
        it = (0, kt.useCallback)((rt => {
          null !== tt && xt.chooseScope(tt, rt)
        }), [tt]);
      return (0, kt.useMemo)((() => {
        if (null === Dt || 0 === Dt.moments.length) return null;
        const tt = null === Dt.me ? null : Dt.ownRecording ? "Me" : Dt.names.get(Dt.me) || Lt,
          rt = Dt.ownRecording ? null : Nt;
        return {
          markers: Mt,
          followed: tt,
          scope: Ut,
          onScopeChange: it,
          gameMark: rt
        }
      }), [Dt, Mt, it, Nt, Ut])
    }
  },
  10418: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Xt,
      e: () => Mt,
      f: () => it,
      h: () => Wt
    });
    var kt = Bt(2571),
      St = Bt(2600),
      Nt = Bt(10426),
      gt = Bt(10429),
      Lt = Bt(6732),
      Yt = Bt(10444),
      Dt = Bt(10465),
      dt = Bt(10473),
      xt = Bt(2127);
    let nt = !1;
    const Ut = new Set;

    function Mt(tt) {
      return Ut.has(tt)
    }
    async function it(tt, rt) {
      const Bt = await (0, Nt.b)(tt).catch((rt => {
          throw rt instanceof Error && rt.message === gt.c.matchNotKept.text && Ut.add(tt), rt
        })),
        {
          followEntityId: kt
        } = rt;
      await Zt(null === kt ? Bt : {
        bytes: Bt.bytes,
        source: {
          ...Bt.source,
          followEntityId: kt
        }
      }, {
        fromStart: "start" === rt.from
      })
    }
    async function Wt(tt, rt) {
      if (!nt && ft(tt)) {
        nt = !0;
        try {
          if (!await (0, Dt.b)() || !ft(tt)) return;
          const kt = await (0, Nt.b)(tt).catch((rt => {
            var Bt;
            rt instanceof Error && rt.message === gt.c.matchNotKept.text && (Ut.add(tt), (null === (Bt = St.c.values.matchReplay) || void 0 === Bt ? void 0 : Bt.key) === tt && St.c.apply({
              matchReplay: null
            }));
            throw rt
          }));
          if (!ft(tt)) return;
          (0, xt.f)();
          const {
            pathname: Lt,
            search: Yt
          } = window.location;
          Lt.startsWith("/play/") && (0, dt.g)(Lt + Yt);
          try {
            await Zt({
              bytes: kt.bytes,
              source: {
                ...kt.source,
                followEntityId: rt
              }
            }, {
              fromStart: !1
            })
          } catch (Bt) {
            throw Kt() && (0, dt.g)("/"), Bt
          }
        } finally {
          nt = !1
        }
      }
    }

    function ft(tt) {
      var rt;
      return (null === (rt = St.c.values.matchReplay) || void 0 === rt ? void 0 : rt.key) === tt && Kt() && !(0, Lt.e)()
    }

    function Kt() {
      const {
        websocketUrl: tt,
        replay: rt
      } = kt.gameBridge.latest("connectedGame");
      return null !== tt && !rt
    }
    async function Zt(tt, rt) {
      let {
        fromStart: Bt
      } = rt;
      await Qt({
        bytes: tt.bytes,
        source: Bt ? {
          ...tt.source,
          fromStart: Bt
        } : tt.source
      }), kt.gameBridge.send("setReplayPlaying", !0)
    }
    async function Xt(tt) {
      await Qt(tt);
      const {
        fromStart: rt,
        followEntityId: Bt,
        matchKey: St
      } = tt.source;
      !0 !== rt && null === (null !== Bt && void 0 !== Bt ? Bt : null) && void 0 === St || kt.gameBridge.send("setReplayPlaying", !0)
    }
    async function Qt(tt) {
      let {
        bytes: rt,
        source: Bt
      } = tt;
      (0, Lt.h)(!0), await (0, Yt.j)(rt, Bt), !0 === Bt.fromStart && kt.gameBridge.send("playReplayFromStart", null)
    }
  },
  10426: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      f: () => Mt,
      j: () => Ut,
      l: () => xt,
      o: () => nt
    });
    var kt = Bt(10437),
      St = Bt(459),
      Nt = Bt(1960),
      gt = Bt(122),
      Lt = Bt(1375),
      Yt = Bt(10429);
    const Dt = "~potg",
      dt = "~start";

    function xt(tt, rt) {
      const {
        from: Bt,
        followEntityId: St
      } = rt, Nt = null !== St && kt.b.test(St) ? `~${St}` : "";
      return "start" === Bt ? "" === Nt ? tt : `${tt}${dt}${Nt}` : `${tt}${Dt}${Nt}`
    }

    function nt() {
      const tt = gt.currentUrl.getSearchParam(gt.MATCH_REPLAY_PARAM);
      return null === tt ? null : (gt.currentUrl.removeSearchParam(gt.MATCH_REPLAY_PARAM), function(tt) {
        const rt = tt.includes(dt),
          Bt = rt ? dt : Dt,
          St = tt.indexOf(Bt),
          Nt = St < 0 ? tt : tt.slice(0, St);
        if (!(0, kt.g)(Nt)) return null;
        if (St < 0) return {
          key: Nt,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const gt = tt.slice(St + Bt.length);
        return "" === gt || gt.startsWith("~") ? {
          key: Nt,
          start: {
            from: rt ? "start" : "playOfTheGame",
            followEntityId: kt.b.test(gt.slice(1)) ? gt.slice(1) : null
          }
        } : null
      }(tt))
    }

    function Ut() {
      return gt.currentUrl.getSearchParam(gt.MATCH_REPLAY_PARAM)
    }

    function Mt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ut();
      if (null === rt) return tt;
      const Bt = new URL(tt, window.location.origin);
      return Bt.searchParams.set(gt.MATCH_REPLAY_PARAM, rt), Bt.pathname + Bt.search + Bt.hash
    }
    async function it(tt) {
      (0, Yt.h)(Yt.c.matchDownloading);
      try {
        return {
          bytes: await Nt.e.getMatchReplay(await Lt.userContextManager.getCurrentUserContext(), tt),
          source: {
            fileName: tt.slice(tt.lastIndexOf("/") + 1),
            matchKey: tt
          }
        }
      } catch (rt) {
        const tt = rt instanceof St.c && 435 === rt.httpCode && (0, kt.f)(rt.responseBody) ? Yt.c.matchNotKept : Yt.c.matchDownloadFailed;
        throw new Error(tt.text, {
          cause: rt
        })
      } finally {
        (0, Yt.f)(Yt.c.matchDownloading)
      }
    }
  },
  10473: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      e: () => Nt,
      g: () => St
    });
    let kt = "/";

    function St(tt) {
      kt = tt
    }

    function Nt() {
      return kt
    }
    let gt = !1;
    async function Lt(tt, rt) {
      if (!gt) {
        gt = !0;
        try {
          const [{
            reloadBloxd: kt
          }, {
            NotificationProvider: St
          }] = await Promise.all([Promise.resolve().then((() => Bt(2320))), Promise.resolve().then((() => Bt(1781)))]);
          if (!tt || !0 === await St.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void kt(rt)
        } catch (kt) {
          console.error("Leaving the replay failed", kt)
        }
        gt = !1
      }
    }
  },
  10469: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      g: () => gt
    });
    var kt = Bt(2571),
      St = Bt(1781);
    async function Nt(tt) {
      return !0 === await St.NotificationProvider.showPromptPopup({
        title: tt,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function gt(tt) {
      return null === kt.gameBridge.latest("connectedGame").websocketUrl || Nt(tt)
    }
  },
  10437: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      e: () => gt,
      f: () => St,
      g: () => nt
    });
    const kt = {
      reason: "matchNotKept"
    };

    function St(tt) {
      return "object" === typeof tt && null !== tt && tt.reason === kt.reason
    }
    const Nt = "replays/m/",
      gt = 7776e6,
      Lt = "A-Za-z0-9_",
      Yt = new RegExp(`^${Nt.replace(/\//g,"\\/")}\\d{8}\\/[${Lt}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Dt(tt) {
      return "string" === typeof tt && Yt.test(tt)
    }
    const dt = /^[0-9A-Za-z_-]{1,24}$/;
    const xt = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Yt.source})|(${xt.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function nt(tt) {
      return Dt(tt) || function(tt) {
        return "string" === typeof tt && xt.test(tt)
      }(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);