export const id = 191;
export const ids = [191];
export const modules = {
  10461: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    var ei = Ui(10469);

    function Ri() {
      return (0, ei.g)("Leave current game and play recording?")
    }
  },
  10458: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Qi,
      G: () => Si,
      K: () => li,
      b: () => Ri,
      e: () => ei,
      f: () => Wi,
      i: () => mi,
      j: () => Ii,
      k: () => vi,
      o: () => Pi,
      r: () => Zi,
      v: () => Xi,
      w: () => Di,
      z: () => Gi
    });
    const ei = [1, 2, 4, 8, 16, 32, 64],
      Ri = 5;

    function Wi(ii, ui) {
      return Math.max(0, Math.min(ii, ui))
    }

    function mi(ii) {
      const ui = ii.maxTick + 1,
        Ui = Math.max(1, Math.ceil(ui / ii.zoomLevel)),
        ei = Math.floor(Ui / 2);
      let Ri = ii.centerTick - ei;
      Ri = Math.max(0, Math.min(Ri, ii.maxTick - Ui + 1));
      return {
        viewStart: Ri,
        viewEnd: Math.min(ii.maxTick, Ri + Ui - 1)
      }
    }

    function li(ii, ui, Ui) {
      return Ui <= ui ? 0 : (ii - ui) / (Ui - ui) * 100
    }

    function Gi(ii, ui, Ui) {
      const ei = Ui - ui;
      return Math.round(ui + ii / 100 * ei)
    }

    function Ii(ii, ui) {
      const Ui = Math.floor(ii / ui / 60),
        ei = Math.floor(ii / ui % 60),
        Ri = ii % ui;
      return `${Ui.toString().padStart(2,"0")}:${ei.toString().padStart(2,"0")}:${Ri.toString().padStart(2,"0")}`
    }

    function vi(ii) {
      return Number.isInteger(ii) || ei.includes(ii) ? `${Math.round(ii)}\xd7` : `${ii.toFixed(1)}\xd7`
    }

    function Si(ii, ui) {
      const Ui = ei.indexOf(ii);
      if (-1 !== Ui) return "in" === ui ? ei[Math.min(Ui + 1, ei.length - 1)] : ei[Math.max(Ui - 1, 0)];
      if ("in" === ui) {
        for (const ui of ei)
          if (ui >= ii) return ui;
        return ii
      }
      for (let Ri = ei.length - 1; Ri >= 0; Ri--)
        if (ei[Ri] <= ii) return ei[Ri];
      return ei[0]
    }

    function Pi(ii, ui) {
      const Ui = ui.getBoundingClientRect();
      if (Ui.width <= 0) return 0;
      const ei = (ii - Ui.left) / Ui.width * 100;
      return Math.max(0, Math.min(100, ei))
    }

    function Di(ii, ui) {
      return ui <= 0 ? 0 : ii / ui * 100
    }

    function Zi(ii, ui, Ui) {
      const ei = [];
      let Ri = Math.ceil(ii / Ui) * Ui;
      for (; Ri <= ui;) ei.push(Ri), Ri += Ui;
      return ei
    }

    function Xi(ii, ui) {
      return null !== ii && null !== ui && ii.inTick === ui.inTick && ii.outTick === ui.outTick
    }

    function Qi(ii, ui, Ui, ei) {
      const Ri = null !== Ui && (ii < Ui.inTick || ii > Ui.outTick),
        Wi = Xi(Ui, ei);
      return {
        xS: Math.max(0, ii - 3 * ui),
        clearMark: Ri && Wi,
        pastMark: Ri && !Wi
      }
    }
  },
  10445: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Di,
      g: () => Xi,
      i: () => Zi,
      j: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(2616),
      Wi = Ui(10450),
      mi = Ui(171);
    const li = "Someone";
    class Gi {
      constructor(ii, ui) {
        this.found = ii, this.scope = ui, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ii.me, this.myTeam = null === ii.me ? void 0 : ii.teams.get(ii.me), this.subject = ii.ownRecording || "me" === ui ? ii.me : null
      }
      shows(ii) {
        const {
          me: ui,
          myTeam: Ui
        } = this, ei = "me" === this.scope;
        switch (ii.kind) {
          case "kill":
            return !ei || ii.killer === ui || ii.victim === ui;
          case "death":
            return !ei || ii.victim === ui;
          case "bed":
            return !ei || ii.breaker === ui || ii.team === Ui;
          case "feed":
            return !ei || ii.actor === ui || ii.targetId === ui;
          case "armour":
            return !ei && !this.found.ownRecording || ii.player === ui;
          case "upgrade":
            return !ei && !this.found.ownRecording || ii.team === Ui
        }
      }
      marker(ii) {
        const {
          subject: ui
        } = this, Ui = null === ui ? void 0 : this.myTeam;
        switch (ii.kind) {
          case "kill": {
            const Ui = ii.streak > 0 ? ` \xb7 ${ii.streak} kill streak` : "",
              ei = `${ii.finalKill?"Final kill: ":""}${this.name(ii.killer)} eliminated ${this.name(ii.victim,"you")}${Ui}`;
            if (ii.victim === ui) return {
              xS: ii.xS,
              icon: "skull",
              tone: "bad",
              label: ei
            };
            const Ri = ii.finalKill ? "star" : ii.streak > 0 ? "fire" : "swords";
            return {
              xS: ii.xS,
              icon: Ri,
              tone: ii.killer === ui ? "good" : "neutral",
              label: ei
            }
          }
          case "death":
            return {
              xS: ii.xS, icon: "skull", tone: ii.victim === ui ? "bad" : "neutral", label: `${this.name(ii.victim)} died`
            };
          case "bed": {
            var ei;
            const Ri = null === ii.breaker ? null !== (ei = ii.breakerName) && void 0 !== ei ? ei : "Something" : this.name(ii.breaker),
              Wi = ii.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,mi.B)(ii.team)} bed`,
              li = ii.team === Ui ? "bad" : ii.breaker === ui && null !== ui ? "good" : "neutral";
            return {
              xS: ii.xS,
              icon: "hammer",
              tone: li,
              label: `${Ri} broke ${Wi}`
            }
          }
          case "feed": {
            const ui = null === ii.targetId ? ii.targetName : this.name(ii.targetId, "you"),
              Ui = null === ui ? "" : ` \u2192 ${ui}`,
              ei = "" === ii.withItem ? "" : ` (${ii.withItem})`;
            return {
              xS: ii.xS,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ii.actor)}${Ui}${ei}`
            }
          }
          case "armour":
            return {
              xS: ii.xS, icon: "shield", tone: ii.player === ui ? "good" : "neutral", label: `${this.name(ii.player)} got ${ii.material} armour`
            };
          case "upgrade": {
            const ui = ii.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,mi.B)(ii.team)} team`;
            return {
              xS: ii.xS,
              icon: "angles-up",
              tone: ii.team === Ui ? "good" : "neutral",
              label: `${ui} upgraded armour to ${ii.tier}`
            }
          }
        }
      }
      name(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ii === this.me && this.found.ownRecording ? ui : this.found.names.get(ii) || li
      }
    }
    var Ii = Ui(1605);
    var vi = Ui(10458);
    const Si = new class {
      constructor(ii, ui, Ui) {
        this.scan = ii, this.replayId = ui, this.playbackMark = Ui, this.listeners = new Ii.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ii, ui) {
        var Ui, ei;
        let Ri = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Wi = ++this.opens;
        this.opening.add(Wi), this.crop = null;
        const mi = this.startScan(ii, Wi, Ri);
        try {
          await ui()
        } catch (vi) {
          var li;
          throw this.opening.delete(Wi), null === (li = this.scanning.get(Wi)) || void 0 === li || li.abort(), this.showSettled(), vi
        }
        this.opening.delete(Wi);
        const Gi = this.replayId(),
          Ii = this.playbackMark();
        null !== Gi && Wi > (null !== (Ui = null === (ei = this.settled) || void 0 === ei ? void 0 : ei.open) && void 0 !== Ui ? Ui : this.shownOpen) && (this.settled = {
          open: Wi,
          replayId: Gi,
          scan: mi,
          openedMark: Ii
        }), this.showSettled()
      }
      noteCrop(ii, ui, Ui) {
        var ei;
        const Ri = (null === (ei = this.shown) || void 0 === ei ? void 0 : ei.replayId) === ii ? this.shown : null;
        this.crop = Ri && {
          fromId: ii,
          scan: Ri.scan,
          crops: [...Ri.crops, {
            start: ui,
            end: Ui
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ii) {
        const {
          crop: ui
        } = this;
        null !== ui && null !== ii && ii !== ui.fromId && (this.crop = null, this.show(ii, ui.scan, ui.crops, null))
      }
      momentsFor(ii) {
        return null !== this.shown && this.shown.replayId === ii ? this.shown.moments : null
      }
      scopeFor(ii) {
        return null !== this.shown && this.shown.replayId === ii ? this.shown.scan.scope : null
      }
      openedMarkFor(ii) {
        return null !== this.shown && this.shown.replayId === ii ? this.shown.openedMark : null
      }
      followedFor(ii) {
        var ui;
        if (null === this.shown || this.shown.replayId !== ii) return null;
        const {
          crops: Ui,
          scan: ei
        } = this.shown;
        return 0 === Ui.length || !0 === (null === (ui = ei.followed) || void 0 === ui ? void 0 : ui.whole) ? ei.followed : null
      }
      chooseScope(ii, ui) {
        var Ui;
        (null === (Ui = this.shown) || void 0 === Ui ? void 0 : Ui.replayId) === ii && (this.shown.scan.scope = ui, this.changed())
      }
      subscribe(ii) {
        return this.listeners.add(ii)
      }
      startScan(ii, ui, Ui) {
        const ei = {
            found: null,
            scope: null,
            followed: Ui
          },
          Ri = new AbortController;
        return this.scanning.set(ui, Ri), this.scan(ii, Ri.signal).then((ii => {
          var ui;
          ei.found = ii, (null === (ui = this.shown) || void 0 === ui ? void 0 : ui.scan) === ei && this.show(this.shown.replayId, ei, this.shown.crops, this.shown.openedMark)
        }), (ii => {
          console.error(ii)
        })).finally((() => {
          this.scanning.delete(ui)
        })), ei
      }
      showSettled() {
        const {
          settled: ii
        } = this;
        if (null !== ii && ![...this.opening].some((ui => ui > ii.open)) && (this.settled = null, this.replayId() === ii.replayId)) {
          for (const [ui, Ui] of this.scanning) ui < ii.open && Ui.abort();
          this.shownOpen = ii.open, this.show(ii.replayId, ii.scan, [], ii.openedMark)
        }
      }
      show(ii, ui, Ui, ei) {
        const Ri = ui.found && Ui.reduce(((ii, ui) => function(ii, ui, Ui) {
          const ei = ii.moments.filter((ii => ii.xS >= ui && ii.xS <= Ui)).map((ii => ({
            ...ii,
            xS: ii.xS - ui
          })));
          return {
            ...ii,
            moments: ei
          }
        }(ii, ui.start, ui.end)), ui.found);
        this.shown = {
          replayId: ii,
          scan: ui,
          crops: Ui,
          moments: Ri,
          openedMark: ei
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ii => {
          ii()
        }))
      }
    }((async function(ii, ui) {
      var ei;
      if (ii.byteLength > (null !== (ei = (0, Wi.d)().maxBytes) && void 0 !== ei ? ei : 1 / 0)) return null;
      const Ri = ii.slice(),
        mi = await Ui.e(300).then((() => Ui(43845)));
      if (ui.aborted) return null;
      const li = new mi.default;
      return new Promise(((ii, Ui) => {
        ui.addEventListener("abort", (() => {
          li.terminate(), ii(null)
        })), li.onmessage = ui => {
          li.terminate(), ii(ui.data)
        }, li.onerror = ii => {
          li.terminate(), Ui(new Error(`Reading the replay's moments failed: ${ii.message}`))
        }, li.postMessage(Ri, [Ri.buffer])
      }))
    }), (() => {
      var ii, ui;
      return null !== (ii = null === (ui = Ri.gameBridge.latest("replay")) || void 0 === ui ? void 0 : ui.id) && void 0 !== ii ? ii : null
    }), (() => {
      var ii, ui;
      return null !== (ii = null === (ui = Ri.gameBridge.latest("replayEdits")) || void 0 === ui ? void 0 : ui.playbackMark) && void 0 !== ii ? ii : null
    }));
    let Pi = !1;

    function Di() {
      return Pi
    }
    async function Zi(ii, ui) {
      var Ui;
      const ei = Pi;
      Pi = void 0 !== ui.matchKey;
      const Ri = null !== (Ui = ui.followEntityId) && void 0 !== Ui ? Ui : null;
      try {
        await Si.open(ii, (() => (0, Wi.d)().open(ii, ui)), null === Ri ? null : {
          ke: Ri,
          whole: !0 === ui.fromStart
        })
      } catch (mi) {
        throw Pi = ei, mi
      }
    }

    function Xi(ii, ui, Ui) {
      Si.noteCrop(ii, ui, Ui)
    }

    function Qi(ii, ui) {
      const [, Ui] = (0, ei.useReducer)((ii => ii + 1), 0);
      (0, ei.useEffect)((() => (Ui(), Si.subscribe(Ui))), []), (0, ei.useEffect)((() => {
        Si.noteReplayId(ii)
      }), [ii]);
      const Ri = Si.momentsFor(ii),
        Wi = Si.openedMarkFor(ii),
        mi = Si.followedFor(ii),
        Ii = (0, ei.useMemo)((() => null === Ri ? null : function(ii, ui, Ui, ei) {
          return null !== ui && ii.names.has(ui.ke) && (ui.whole || null === ei || (0, vi.v)(Ui, ei)) ? {
            ...ii,
            me: ui.ke
          } : ii
        }(Ri, mi, ui, Wi)), [Ri, mi, ui, Wi]),
        Pi = Si.scopeFor(ii),
        Di = null === Ii || null === Ii.me ? "all" : null !== Pi && void 0 !== Pi ? Pi : Ii.ownRecording ? "me" : "all",
        Zi = (0, ei.useMemo)((() => null === Ii ? [] : function(ii, ui) {
          const Ui = new Gi(ii, null === ii.me ? "all" : ui);
          return ii.moments.filter((ii => Ui.shows(ii))).map((ii => Ui.marker(ii)))
        }(Ii, Di)), [Ii, Di]),
        Xi = (0, ei.useCallback)((ui => {
          null !== ii && Si.chooseScope(ii, ui)
        }), [ii]);
      return (0, ei.useMemo)((() => {
        if (null === Ii || 0 === Ii.moments.length) return null;
        const ii = null === Ii.me ? null : Ii.ownRecording ? "Me" : Ii.names.get(Ii.me) || li,
          ui = Ii.ownRecording ? null : Wi;
        return {
          markers: Zi,
          followed: ii,
          scope: Di,
          onScopeChange: Xi,
          gameMark: ui
        }
      }), [Ii, Zi, Xi, Wi, Di])
    }
  },
  10422: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => si,
      e: () => Zi,
      i: () => Xi,
      m: () => Qi
    });
    var ei = Ui(2616),
      Ri = Ui(2633),
      Wi = Ui(10430),
      mi = Ui(10435),
      li = Ui(6901),
      Gi = Ui(10445),
      Ii = Ui(10461),
      vi = Ui(10475),
      Si = Ui(2190);
    let Pi = !1;
    const Di = new Set;

    function Zi(ii) {
      return Di.has(ii)
    }
    async function Xi(ii, ui) {
      const Ui = await (0, Wi.e)(ii).catch((ui => {
          throw ui instanceof Error && ui.message === mi.c.matchNotKept.text && Di.add(ii), ui
        })),
        {
          followEntityId: ei
        } = ui;
      await di(null === ei ? Ui : {
        bytes: Ui.bytes,
        source: {
          ...Ui.source,
          followEntityId: ei
        }
      }, {
        fromStart: "start" === ui.from
      })
    }
    async function Qi(ii, ui) {
      if (!Pi && zi(ii)) {
        Pi = !0;
        try {
          if (!await (0, Ii.e)() || !zi(ii)) return;
          const ei = await (0, Wi.e)(ii).catch((ui => {
            var Ui;
            ui instanceof Error && ui.message === mi.c.matchNotKept.text && (Di.add(ii), (null === (Ui = Ri.e.values.matchReplay) || void 0 === Ui ? void 0 : Ui.key) === ii && Ri.e.apply({
              matchReplay: null
            }));
            throw ui
          }));
          if (!zi(ii)) return;
          (0, Si.e)();
          const {
            pathname: li,
            search: Gi
          } = window.location;
          li.startsWith("/play/") && (0, vi.i)(li + Gi);
          try {
            await di({
              bytes: ei.bytes,
              source: {
                ...ei.source,
                followEntityId: ui
              }
            }, {
              fromStart: !1
            })
          } catch (Ui) {
            throw Yi() && (0, vi.i)("/"), Ui
          }
        } finally {
          Pi = !1
        }
      }
    }

    function zi(ii) {
      var ui;
      return (null === (ui = Ri.e.values.matchReplay) || void 0 === ui ? void 0 : ui.key) === ii && Yi() && !(0, li.f)()
    }

    function Yi() {
      const {
        websocketUrl: ii,
        replay: ui
      } = ei.gameBridge.latest("connectedGame");
      return null !== ii && !ui
    }
    async function di(ii, ui) {
      let {
        fromStart: Ui
      } = ui;
      await Oi({
        bytes: ii.bytes,
        source: Ui ? {
          ...ii.source,
          fromStart: Ui
        } : ii.source
      }), ei.gameBridge.send("setReplayPlaying", !0)
    }
    async function si(ii) {
      await Oi(ii);
      const {
        fromStart: ui,
        followEntityId: Ui,
        matchKey: Ri
      } = ii.source;
      !0 !== ui && null === (null !== Ui && void 0 !== Ui ? Ui : null) && void 0 === Ri || ei.gameBridge.send("setReplayPlaying", !0)
    }
    async function Oi(ii) {
      let {
        bytes: ui,
        source: Ui
      } = ii;
      (0, li.i)(!0), await (0, Gi.i)(ui, Ui), !0 === Ui.fromStart && ei.gameBridge.send("playReplayFromStart", null)
    }
  },
  10430: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      h: () => Zi,
      k: () => Di,
      o: () => Si,
      q: () => Pi
    });
    var ei = Ui(10443),
      Ri = Ui(433),
      Wi = Ui(1996),
      mi = Ui(135),
      li = Ui(1399),
      Gi = Ui(10435);
    const Ii = "~potg",
      vi = "~start";

    function Si(ii, ui) {
      const {
        from: Ui,
        followEntityId: Ri
      } = ui, Wi = null !== Ri && ei.e.test(Ri) ? `~${Ri}` : "";
      return "start" === Ui ? "" === Wi ? ii : `${ii}${vi}${Wi}` : `${ii}${Ii}${Wi}`
    }

    function Pi() {
      const ii = mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM);
      return null === ii ? null : (mi.currentUrl.removeSearchParam(mi.MATCH_REPLAY_PARAM), function(ii) {
        const ui = ii.includes(vi),
          Ui = ui ? vi : Ii,
          Ri = ii.indexOf(Ui),
          Wi = Ri < 0 ? ii : ii.slice(0, Ri);
        if (!(0, ei.m)(Wi)) return null;
        if (Ri < 0) return {
          key: Wi,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const mi = ii.slice(Ri + Ui.length);
        return "" === mi || mi.startsWith("~") ? {
          key: Wi,
          start: {
            from: ui ? "start" : "playOfTheGame",
            followEntityId: ei.e.test(mi.slice(1)) ? mi.slice(1) : null
          }
        } : null
      }(ii))
    }

    function Di() {
      return mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM)
    }

    function Zi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di();
      if (null === ui) return ii;
      const Ui = new URL(ii, window.location.origin);
      return Ui.searchParams.set(mi.MATCH_REPLAY_PARAM, ui), Ui.pathname + Ui.search + Ui.hash
    }
    async function Xi(ii) {
      (0, Gi.h)(Gi.c.matchDownloading);
      try {
        return {
          bytes: await Wi.d.getMatchReplay(await li.userContextManager.getCurrentUserContext(), ii),
          source: {
            fileName: ii.slice(ii.lastIndexOf("/") + 1),
            matchKey: ii
          }
        }
      } catch (ui) {
        const ii = ui instanceof Ri.d && 435 === ui.httpCode && (0, ei.k)(ui.responseBody) ? Gi.c.matchNotKept : Gi.c.matchDownloadFailed;
        throw new Error(ii.text, {
          cause: ui
        })
      } finally {
        (0, Gi.d)(Gi.c.matchDownloading)
      }
    }
  },
  10475: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      e: () => Wi,
      i: () => Ri
    });
    let ei = "/";

    function Ri(ii) {
      ei = ii
    }

    function Wi() {
      return ei
    }
    let mi = !1;
    async function li(ii, ui) {
      if (!mi) {
        mi = !0;
        try {
          const [{
            reloadBloxd: ei
          }, {
            NotificationProvider: Ri
          }] = await Promise.all([Promise.resolve().then((() => Ui(2365))), Promise.resolve().then((() => Ui(1803)))]);
          if (!ii || !0 === await Ri.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void ei(ui)
        } catch (ei) {
          console.error("Leaving the replay failed", ei)
        }
        mi = !1
      }
    }
  },
  10469: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      g: () => mi
    });
    var ei = Ui(2616),
      Ri = Ui(1803);
    async function Wi(ii) {
      return !0 === await Ri.NotificationProvider.showPromptPopup({
        title: ii,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function mi(ii) {
      return null === ei.gameBridge.latest("connectedGame").websocketUrl || Wi(ii)
    }
  },
  10443: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      i: () => mi,
      k: () => Ri,
      m: () => Pi
    });
    const ei = {
      reason: "matchNotKept"
    };

    function Ri(ii) {
      return "object" === typeof ii && null !== ii && ii.reason === ei.reason
    }
    const Wi = "replays/m/",
      mi = 7776e6,
      li = "A-Za-z0-9_",
      Gi = new RegExp(`^${Wi.replace(/\//g,"\\/")}\\d{8}\\/[${li}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Ii(ii) {
      return "string" === typeof ii && Gi.test(ii)
    }
    const vi = /^[0-9A-Za-z_-]{1,24}$/;
    const Si = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Gi.source})|(${Si.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Pi(ii) {
      return Ii(ii) || function(ii) {
        return "string" === typeof ii && Si.test(ii)
      }(ii)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);