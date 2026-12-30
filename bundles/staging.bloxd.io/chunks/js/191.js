export const id = 191;
export const ids = [191];
export const modules = {
  10916: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(10924);

    function xm() {
      return (0, dm.g)("Leave current game and play recording?")
    }
  },
  10911: (mm, Hm, Um) => {
    Um.d(Hm, {
      D: () => Bm,
      b: () => xm,
      e: () => dm,
      h: () => Am,
      k: () => Dm,
      l: () => Lm,
      m: () => Fm,
      o: () => bm,
      s: () => km,
      u: () => Rm,
      v: () => am,
      w: () => Pm,
      y: () => lm,
      z: () => hm
    });
    const dm = [1, 2, 4, 8, 16, 32, 64],
      xm = 5;

    function Am(mm, Hm) {
      return Math.max(0, Math.min(mm, Hm))
    }

    function Dm(mm) {
      const Hm = mm.maxTick + 1,
        Um = Math.max(1, Math.ceil(Hm / mm.zoomLevel)),
        dm = Math.floor(Um / 2);
      let xm = mm.centerTick - dm;
      xm = Math.max(0, Math.min(xm, mm.maxTick - Um + 1));
      return {
        viewStart: xm,
        viewEnd: Math.min(mm.maxTick, xm + Um - 1)
      }
    }

    function Bm(mm, Hm, Um) {
      return Um <= Hm ? 0 : (mm - Hm) / (Um - Hm) * 100
    }

    function Pm(mm, Hm, Um) {
      const dm = Um - Hm;
      return Math.round(Hm + mm / 100 * dm)
    }

    function Lm(mm, Hm) {
      const Um = Math.floor(mm / Hm / 60),
        dm = Math.floor(mm / Hm % 60),
        xm = mm % Hm;
      return `${Um.toString().padStart(2,"0")}:${dm.toString().padStart(2,"0")}:${xm.toString().padStart(2,"0")}`
    }

    function Fm(mm) {
      return Number.isInteger(mm) || dm.includes(mm) ? `${Math.round(mm)}\xd7` : `${mm.toFixed(1)}\xd7`
    }

    function hm(mm, Hm) {
      const Um = dm.indexOf(mm);
      if (-1 !== Um) return "in" === Hm ? dm[Math.min(Um + 1, dm.length - 1)] : dm[Math.max(Um - 1, 0)];
      if ("in" === Hm) {
        for (const Hm of dm)
          if (Hm >= mm) return Hm;
        return mm
      }
      for (let xm = dm.length - 1; xm >= 0; xm--)
        if (dm[xm] <= mm) return dm[xm];
      return dm[0]
    }

    function bm(mm, Hm) {
      const Um = Hm.getBoundingClientRect();
      if (Um.width <= 0) return 0;
      const dm = (mm - Um.left) / Um.width * 100;
      return Math.max(0, Math.min(100, dm))
    }

    function am(mm, Hm) {
      return Hm <= 0 ? 0 : mm / Hm * 100
    }

    function km(mm, Hm, Um) {
      const dm = [];
      let xm = Math.ceil(mm / Um) * Um;
      for (; xm <= Hm;) dm.push(xm), xm += Um;
      return dm
    }

    function Rm(mm, Hm) {
      return null !== mm && null !== Hm && mm.inTick === Hm.inTick && mm.outTick === Hm.outTick
    }

    function lm(mm, Hm, Um, dm) {
      const xm = null !== Um && (mm < Um.inTick || mm > Um.outTick),
        Am = Rm(Um, dm);
      return {
        Rb: Math.max(0, mm - 3 * Hm),
        clearMark: xm && Am,
        pastMark: xm && !Am
      }
    }
  },
  10896: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => km,
      d: () => lm,
      e: () => Rm,
      f: () => Im
    });
    var dm = Um(50),
      xm = Um(2704),
      Am = Um(10905),
      Dm = Um(10909),
      Bm = Um(151);
    const Pm = "Someone";
    class Lm {
      constructor(mm, Hm) {
        this.found = mm, this.scope = Hm, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = mm.me, this.myTeam = null === mm.me ? void 0 : mm.teams.get(mm.me), this.subject = mm.ownRecording || "me" === Hm ? mm.me : null
      }
      shows(mm) {
        const {
          me: Hm,
          myTeam: Um
        } = this, dm = "me" === this.scope;
        switch (mm.kind) {
          case "kill":
            return !dm || mm.killer === Hm || mm.victim === Hm;
          case "death":
            return !dm || mm.victim === Hm;
          case "bed":
            return !dm || mm.breaker === Hm || mm.team === Um;
          case "feed":
            return !dm || mm.actor === Hm || mm.targetId === Hm;
          case "armour":
            return !dm && !this.found.ownRecording || mm.player === Hm;
          case "upgrade":
            return !dm && !this.found.ownRecording || mm.team === Um
        }
      }
      marker(mm) {
        const {
          subject: Hm
        } = this, Um = null === Hm ? void 0 : this.myTeam;
        switch (mm.kind) {
          case "kill": {
            const Um = mm.streak > 0 ? ` \xb7 ${mm.streak} kill streak` : "",
              dm = `${mm.finalKill?"Final kill: ":""}${this.name(mm.killer)} eliminated ${this.name(mm.victim,"you")}${Um}`;
            if (mm.victim === Hm) return {
              Rb: mm.Rb,
              icon: "skull",
              tone: "bad",
              label: dm
            };
            const xm = mm.finalKill ? "star" : mm.streak > 0 ? "fire" : "swords";
            return {
              Rb: mm.Rb,
              icon: xm,
              tone: mm.killer === Hm ? "good" : "neutral",
              label: dm
            }
          }
          case "death":
            return {
              Rb: mm.Rb, icon: "skull", tone: mm.victim === Hm ? "bad" : "neutral", label: `${this.name(mm.victim)} died`
            };
          case "bed": {
            var dm;
            const xm = null === mm.breaker ? null !== (dm = mm.breakerName) && void 0 !== dm ? dm : "Something" : this.name(mm.breaker),
              Am = mm.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Bm.w)(mm.team)} bed`,
              Dm = mm.team === Um ? "bad" : mm.breaker === Hm && null !== Hm ? "good" : "neutral";
            return {
              Rb: mm.Rb,
              icon: "hammer",
              tone: Dm,
              label: `${xm} broke ${Am}`
            }
          }
          case "feed": {
            const Hm = null === mm.targetId ? mm.targetName : this.name(mm.targetId, "you"),
              Um = null === Hm ? "" : ` \u2192 ${Hm}`,
              dm = "" === mm.withItem ? "" : ` (${mm.withItem})`;
            return {
              Rb: mm.Rb,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(mm.actor)}${Um}${dm}`
            }
          }
          case "armour":
            return {
              Rb: mm.Rb, icon: "shield", tone: mm.player === Hm ? "good" : "neutral", label: `${this.name(mm.player)} got ${mm.material} armour`
            };
          case "upgrade": {
            const Hm = mm.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Bm.w)(mm.team)} team`;
            return {
              Rb: mm.Rb,
              icon: "angles-up",
              tone: mm.team === Um ? "good" : "neutral",
              label: `${Hm} upgraded armour to ${mm.tier}`
            }
          }
        }
      }
      name(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return mm === this.me && this.found.ownRecording ? Hm : this.found.names.get(mm) || Pm
      }
    }
    var Fm = Um(1597);
    var hm = Um(10911);
    const bm = new class {
      constructor(mm, Hm, Um) {
        this.scan = mm, this.replayId = Hm, this.playbackMark = Um, this.listeners = new Fm.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(mm, Hm) {
        var Um, dm;
        let xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Am = ++this.opens;
        this.opening.add(Am), this.crop = null;
        const Dm = this.startScan(mm, Am, xm);
        try {
          await Hm()
        } catch (Fm) {
          var Bm;
          throw this.opening.delete(Am), null === (Bm = this.scanning.get(Am)) || void 0 === Bm || Bm.abort(), this.showSettled(), Fm
        }
        this.opening.delete(Am);
        const Pm = this.replayId(),
          Lm = this.playbackMark();
        null !== Pm && Am > (null !== (Um = null === (dm = this.settled) || void 0 === dm ? void 0 : dm.open) && void 0 !== Um ? Um : this.shownOpen) && (this.settled = {
          open: Am,
          replayId: Pm,
          scan: Dm,
          openedMark: Lm
        }), this.showSettled()
      }
      noteCrop(mm, Hm, Um) {
        var dm;
        const xm = (null === (dm = this.shown) || void 0 === dm ? void 0 : dm.replayId) === mm ? this.shown : null;
        this.crop = xm && {
          fromId: mm,
          scan: xm.scan,
          crops: [...xm.crops, {
            start: Hm,
            end: Um
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(mm) {
        const {
          crop: Hm
        } = this;
        null !== Hm && null !== mm && mm !== Hm.fromId && (this.crop = null, this.show(mm, Hm.scan, Hm.crops, null))
      }
      momentsFor(mm) {
        return null !== this.shown && this.shown.replayId === mm ? this.shown.moments : null
      }
      scopeFor(mm) {
        return null !== this.shown && this.shown.replayId === mm ? this.shown.scan.scope : null
      }
      openedMarkFor(mm) {
        return null !== this.shown && this.shown.replayId === mm ? this.shown.openedMark : null
      }
      followedFor(mm) {
        var Hm;
        if (null === this.shown || this.shown.replayId !== mm) return null;
        const {
          crops: Um,
          scan: dm
        } = this.shown;
        return 0 === Um.length || !0 === (null === (Hm = dm.followed) || void 0 === Hm ? void 0 : Hm.whole) ? dm.followed : null
      }
      chooseScope(mm, Hm) {
        var Um;
        (null === (Um = this.shown) || void 0 === Um ? void 0 : Um.replayId) === mm && (this.shown.scan.scope = Hm, this.changed())
      }
      subscribe(mm) {
        return this.listeners.add(mm)
      }
      startScan(mm, Hm, Um) {
        const dm = {
            found: null,
            scope: null,
            followed: Um
          },
          xm = new AbortController;
        return this.scanning.set(Hm, xm), this.scan(mm, xm.signal).then((mm => {
          var Hm;
          dm.found = mm, (null === (Hm = this.shown) || void 0 === Hm ? void 0 : Hm.scan) === dm && this.show(this.shown.replayId, dm, this.shown.crops, this.shown.openedMark)
        }), (mm => {
          console.error(mm)
        })).finally((() => {
          this.scanning.delete(Hm)
        })), dm
      }
      showSettled() {
        const {
          settled: mm
        } = this;
        if (null !== mm && ![...this.opening].some((Hm => Hm > mm.open)) && (this.settled = null, this.replayId() === mm.replayId)) {
          for (const [Hm, Um] of this.scanning) Hm < mm.open && Um.abort();
          this.shownOpen = mm.open, this.show(mm.replayId, mm.scan, [], mm.openedMark)
        }
      }
      show(mm, Hm, Um, dm) {
        const xm = Hm.found && Um.reduce(((mm, Hm) => function(mm, Hm, Um) {
          const dm = mm.moments.filter((mm => mm.Rb >= Hm && mm.Rb <= Um)).map((mm => ({
            ...mm,
            Rb: mm.Rb - Hm
          })));
          return {
            ...mm,
            moments: dm
          }
        }(mm, Hm.start, Hm.end)), Hm.found);
        this.shown = {
          replayId: mm,
          scan: Hm,
          crops: Um,
          moments: xm,
          openedMark: dm
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((mm => {
          mm()
        }))
      }
    }((async function(mm, Hm) {
      var dm;
      if (mm.byteLength > (null !== (dm = (0, Am.b)().maxBytes) && void 0 !== dm ? dm : 1 / 0)) return null;
      const xm = mm.slice(),
        Dm = await Um.e(303).then((() => Um(44658)));
      if (Hm.aborted) return null;
      const Bm = new Dm.default;
      return new Promise(((mm, Um) => {
        Hm.addEventListener("abort", (() => {
          Bm.terminate(), mm(null)
        })), Bm.onmessage = Hm => {
          Bm.terminate(), mm(Hm.data)
        }, Bm.onerror = mm => {
          Bm.terminate(), Um(new Error(`Reading the replay's moments failed: ${mm.message}`))
        }, Bm.postMessage(xm, [xm.buffer])
      }))
    }), (() => {
      var mm, Hm;
      return null !== (mm = null === (Hm = xm.gameBridge.latest("replay")) || void 0 === Hm ? void 0 : Hm.id) && void 0 !== mm ? mm : null
    }), (() => {
      var mm, Hm;
      return null !== (mm = null === (Hm = xm.gameBridge.latest("replayEdits")) || void 0 === Hm ? void 0 : Hm.playbackMark) && void 0 !== mm ? mm : null
    }));
    let am = !1;

    function km() {
      return am
    }
    async function Rm(mm, Hm) {
      const Um = am;
      am = void 0 !== Hm.matchKey;
      try {
        await bm.open(mm, (() => (0, Am.b)().open(mm, Hm)), (0, Dm.d)(mm, Hm))
      } catch (dm) {
        throw am = Um, dm
      }
    }

    function lm(mm, Hm, Um) {
      bm.noteCrop(mm, Hm, Um)
    }

    function Im(mm, Hm) {
      const [, Um] = (0, dm.useReducer)((mm => mm + 1), 0);
      (0, dm.useEffect)((() => (Um(), bm.subscribe(Um))), []), (0, dm.useEffect)((() => {
        bm.noteReplayId(mm)
      }), [mm]);
      const xm = bm.momentsFor(mm),
        Am = bm.openedMarkFor(mm),
        Dm = bm.followedFor(mm),
        Bm = (0, dm.useMemo)((() => null === xm ? null : function(mm, Hm, Um, dm) {
          return null !== Hm && mm.names.has(Hm.Kd) && (Hm.whole || null === dm || (0, hm.u)(Um, dm)) ? {
            ...mm,
            me: Hm.Kd
          } : mm
        }(xm, Dm, Hm, Am)), [xm, Dm, Hm, Am]),
        Fm = bm.scopeFor(mm),
        am = null === Bm || null === Bm.me ? "all" : null !== Fm && void 0 !== Fm ? Fm : Bm.ownRecording ? "me" : "all",
        km = (0, dm.useMemo)((() => null === Bm ? [] : function(mm, Hm) {
          const Um = new Lm(mm, null === mm.me ? "all" : Hm);
          return mm.moments.filter((mm => Um.shows(mm))).map((mm => Um.marker(mm)))
        }(Bm, am)), [Bm, am]),
        Rm = (0, dm.useCallback)((Hm => {
          null !== mm && bm.chooseScope(mm, Hm)
        }), [mm]);
      return (0, dm.useMemo)((() => {
        if (null === Bm || 0 === Bm.moments.length) return null;
        const mm = null === Bm.me ? null : Bm.ownRecording ? "Me" : Bm.names.get(Bm.me) || Pm,
          Hm = Bm.ownRecording ? null : Am;
        return {
          markers: km,
          followed: mm,
          scope: am,
          onScopeChange: Rm,
          gameMark: Hm
        }
      }), [Bm, km, Rm, Am, am])
    }
  },
  10872: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => pm,
      f: () => km,
      h: () => Rm,
      i: () => lm
    });
    var dm = Um(2704),
      xm = Um(2727),
      Am = Um(10877),
      Dm = Um(10885),
      Bm = Um(7214),
      Pm = Um(10896),
      Lm = Um(10916),
      Fm = Um(10930),
      hm = Um(2179);
    let bm = !1;
    const am = new Set;

    function km(mm) {
      return am.has(mm)
    }
    async function Rm(mm, Hm) {
      const Um = await (0, Am.c)(mm).catch((Hm => {
          throw Hm instanceof Error && Hm.message === Dm.c.matchNotKept.text && am.add(mm), Hm
        })),
        {
          followEntityId: dm
        } = Hm;
      await sm(null === dm ? Um : {
        bytes: Um.bytes,
        source: {
          ...Um.source,
          followEntityId: dm
        }
      }, {
        fromStart: "start" === Hm.from
      })
    }
    async function lm(mm, Hm) {
      if (!bm && Im(mm)) {
        bm = !0;
        try {
          if (!await (0, Lm.c)() || !Im(mm)) return;
          const dm = await (0, Am.c)(mm).catch((Hm => {
            var Um;
            Hm instanceof Error && Hm.message === Dm.c.matchNotKept.text && (am.add(mm), (null === (Um = xm.c.values.matchReplay) || void 0 === Um ? void 0 : Um.key) === mm && xm.c.apply({
              matchReplay: null
            }));
            throw Hm
          }));
          if (!Im(mm)) return;
          (0, hm.d)();
          const {
            pathname: Bm,
            search: Pm
          } = window.location;
          Bm.startsWith("/play/") && (0, Fm.l)(Bm + Pm);
          try {
            await sm({
              bytes: dm.bytes,
              source: {
                ...dm.source,
                followEntityId: Hm
              }
            }, {
              fromStart: !1
            })
          } catch (Um) {
            throw Nm() && (0, Fm.l)("/"), Um
          }
        } finally {
          bm = !1
        }
      }
    }

    function Im(mm) {
      var Hm;
      return (null === (Hm = xm.c.values.matchReplay) || void 0 === Hm ? void 0 : Hm.key) === mm && Nm() && !(0, Bm.f)()
    }

    function Nm() {
      const {
        websocketUrl: mm,
        replay: Hm
      } = dm.gameBridge.latest("connectedGame");
      return null !== mm && !Hm
    }
    async function sm(mm, Hm) {
      let {
        fromStart: Um
      } = Hm;
      await Mm({
        bytes: mm.bytes,
        source: Um ? {
          ...mm.source,
          fromStart: Um
        } : mm.source
      }), dm.gameBridge.send("setReplayPlaying", !0)
    }
    async function pm(mm) {
      await Mm(mm);
      const {
        fromStart: Hm,
        followEntityId: Um,
        matchKey: xm
      } = mm.source;
      !0 !== Hm && null === (null !== Um && void 0 !== Um ? Um : null) && void 0 === xm || dm.gameBridge.send("setReplayPlaying", !0)
    }
    async function Mm(mm) {
      let {
        bytes: Hm,
        source: Um
      } = mm;
      (0, Bm.h)(!0), await (0, Pm.e)(Hm, Um), !0 === Um.fromStart && dm.gameBridge.send("playReplayFromStart", null)
    }
  },
  10877: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      e: () => km,
      i: () => am,
      m: () => hm,
      q: () => bm
    });
    var dm = Um(10888),
      xm = Um(454),
      Am = Um(1988),
      Dm = Um(106),
      Bm = Um(1385),
      Pm = Um(10885);
    const Lm = "~potg",
      Fm = "~start";

    function hm(mm, Hm) {
      const {
        from: Um,
        followEntityId: xm
      } = Hm, Am = null !== xm && dm.d.test(xm) ? `~${xm}` : "";
      return "start" === Um ? "" === Am ? mm : `${mm}${Fm}${Am}` : `${mm}${Lm}${Am}`
    }

    function bm() {
      const mm = Dm.currentUrl.getSearchParam(Dm.MATCH_REPLAY_PARAM);
      return null === mm ? null : (Dm.currentUrl.removeSearchParam(Dm.MATCH_REPLAY_PARAM), function(mm) {
        const Hm = mm.includes(Fm),
          Um = Hm ? Fm : Lm,
          xm = mm.indexOf(Um),
          Am = xm < 0 ? mm : mm.slice(0, xm);
        if (!(0, dm.m)(Am)) return null;
        if (xm < 0) return {
          key: Am,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const Dm = mm.slice(xm + Um.length);
        return "" === Dm || Dm.startsWith("~") ? {
          key: Am,
          start: {
            from: Hm ? "start" : "playOfTheGame",
            followEntityId: dm.d.test(Dm.slice(1)) ? Dm.slice(1) : null
          }
        } : null
      }(mm))
    }

    function am() {
      return Dm.currentUrl.getSearchParam(Dm.MATCH_REPLAY_PARAM)
    }

    function km(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : am();
      if (null === Hm) return mm;
      const Um = new URL(mm, window.location.origin);
      return Um.searchParams.set(Dm.MATCH_REPLAY_PARAM, Hm), Um.pathname + Um.search + Um.hash
    }
    async function Rm(mm) {
      (0, Pm.j)(Pm.c.matchDownloading);
      try {
        return {
          bytes: await Am.d.getMatchReplay(await Bm.userContextManager.getCurrentUserContext(), mm),
          source: {
            fileName: mm.slice(mm.lastIndexOf("/") + 1),
            matchKey: mm
          }
        }
      } catch (Hm) {
        const mm = Hm instanceof xm.b && 435 === Hm.httpCode && (0, dm.i)(Hm.responseBody) ? Pm.c.matchNotKept : Pm.c.matchDownloadFailed;
        throw new Error(mm.text, {
          cause: Hm
        })
      } finally {
        (0, Pm.g)(Pm.c.matchDownloading)
      }
    }
  },
  10909: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      e: () => Bm
    });
    var dm = Um(10888);
    const xm = (new TextEncoder).encode("BLXFOLLO"),
      Am = "w",
      Dm = "m";

    function Bm(mm, Hm) {
      if (null === Hm || !dm.d.test(Hm.Kd)) return mm;
      const Um = (new TextEncoder).encode(`${Hm.whole?Am:Dm}${Hm.Kd}`),
        Bm = new Uint8Array(mm.length + Um.length + 1 + xm.length);
      return Bm.set(mm), Bm.set(Um, mm.length), Bm[mm.length + Um.length] = Um.length, Bm.set(xm, mm.length + Um.length + 1), Bm
    }

    function Pm(mm, Hm) {
      var Um;
      const Bm = null !== (Um = Hm.followEntityId) && void 0 !== Um ? Um : null;
      return null !== Bm ? {
        Kd: Bm,
        whole: !0 === Hm.fromStart
      } : void 0 === Hm.matchKey ? function(mm) {
        const Hm = mm.length - xm.length - 1,
          Um = xm.every(((Um, dm) => mm[Hm + 1 + dm] === Um));
        if (Hm < 0 || !Um || mm[Hm] > Hm) return null;
        const Bm = (new TextDecoder).decode(mm.subarray(Hm - mm[Hm], Hm)),
          Pm = Bm.slice(1);
        return Bm[0] !== Am && Bm[0] !== Dm || !dm.d.test(Pm) ? null : {
          Kd: Pm,
          whole: Bm[0] === Am
        }
      }(mm) : null
    }
  },
  10930: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Am,
      l: () => xm
    });
    let dm = "/";

    function xm(mm) {
      dm = mm
    }

    function Am() {
      return dm
    }
    let Dm = !1;
    async function Bm(mm, Hm) {
      if (!Dm) {
        Dm = !0;
        try {
          const [{
            reloadBloxd: dm
          }, {
            NotificationProvider: xm
          }] = await Promise.all([Promise.resolve().then((() => Um(2438))), Promise.resolve().then((() => Um(1814)))]);
          if (!mm || !0 === await xm.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void dm(Hm)
        } catch (dm) {
          console.error("Leaving the replay failed", dm)
        }
        Dm = !1
      }
    }
  },
  10924: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      g: () => Dm
    });
    var dm = Um(2704),
      xm = Um(1814);
    async function Am(mm) {
      return !0 === await xm.NotificationProvider.showPromptPopup({
        title: mm,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Dm(mm) {
      return null === dm.gameBridge.latest("connectedGame").websocketUrl || Am(mm)
    }
  },
  10888: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      h: () => Dm,
      i: () => xm,
      m: () => bm
    });
    const dm = {
      reason: "matchNotKept"
    };

    function xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === dm.reason
    }
    const Am = "replays/m/",
      Dm = 7776e6,
      Bm = "A-Za-z0-9_",
      Pm = new RegExp(`^${Am.replace(/\//g,"\\/")}\\d{8}\\/[${Bm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Lm(mm) {
      return "string" === typeof mm && Pm.test(mm)
    }
    const Fm = /^[0-9A-Za-z_-]{1,24}$/;
    const hm = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Pm.source})|(${hm.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bm(mm) {
      return Lm(mm) || function(mm) {
        return "string" === typeof mm && hm.test(mm)
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);