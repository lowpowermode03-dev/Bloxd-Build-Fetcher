export const id = 192;
export const ids = [192];
export const modules = {
  10902: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(10909);

    function Xm() {
      return (0, am.e)("Leave current game and play recording?")
    }
  },
  10900: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Dm,
      F: () => ym,
      H: () => gm,
      c: () => Xm,
      e: () => am,
      f: () => Om,
      j: () => nm,
      l: () => cm,
      m: () => Km,
      o: () => em,
      r: () => bm,
      u: () => Vm,
      v: () => Fm,
      y: () => Ym
    });
    const am = [1, 2, 4, 8, 16, 32, 64],
      Xm = 5;

    function Om(mm, xm) {
      return Math.max(0, Math.min(mm, xm))
    }

    function nm(mm) {
      const xm = mm.maxTick + 1,
        Qm = Math.max(1, Math.ceil(xm / mm.zoomLevel)),
        am = Math.floor(Qm / 2);
      let Xm = mm.centerTick - am;
      Xm = Math.max(0, Math.min(Xm, mm.maxTick - Qm + 1));
      return {
        viewStart: Xm,
        viewEnd: Math.min(mm.maxTick, Xm + Qm - 1)
      }
    }

    function gm(mm, xm, Qm) {
      return Qm <= xm ? 0 : (mm - xm) / (Qm - xm) * 100
    }

    function Ym(mm, xm, Qm) {
      const am = Qm - xm;
      return Math.round(xm + mm / 100 * am)
    }

    function cm(mm, xm) {
      const Qm = Math.floor(mm / xm / 60),
        am = Math.floor(mm / xm % 60),
        Xm = mm % xm;
      return `${Qm.toString().padStart(2,"0")}:${am.toString().padStart(2,"0")}:${Xm.toString().padStart(2,"0")}`
    }

    function Km(mm) {
      return Number.isInteger(mm) || am.includes(mm) ? `${Math.round(mm)}\xd7` : `${mm.toFixed(1)}\xd7`
    }

    function ym(mm, xm) {
      const Qm = am.indexOf(mm);
      if (-1 !== Qm) return "in" === xm ? am[Math.min(Qm + 1, am.length - 1)] : am[Math.max(Qm - 1, 0)];
      if ("in" === xm) {
        for (const xm of am)
          if (xm >= mm) return xm;
        return mm
      }
      for (let Xm = am.length - 1; Xm >= 0; Xm--)
        if (am[Xm] <= mm) return am[Xm];
      return am[0]
    }

    function em(mm, xm) {
      const Qm = xm.getBoundingClientRect();
      if (Qm.width <= 0) return 0;
      const am = (mm - Qm.left) / Qm.width * 100;
      return Math.max(0, Math.min(100, am))
    }

    function Fm(mm, xm) {
      return xm <= 0 ? 0 : mm / xm * 100
    }

    function bm(mm, xm, Qm) {
      const am = [];
      let Xm = Math.ceil(mm / Qm) * Qm;
      for (; Xm <= xm;) am.push(Xm), Xm += Qm;
      return am
    }

    function Vm(mm, xm) {
      return null !== mm && null !== xm && mm.inTick === xm.inTick && mm.outTick === xm.outTick
    }

    function Dm(mm, xm, Qm, am) {
      const Xm = null !== Qm && (mm < Qm.inTick || mm > Qm.outTick),
        Om = Vm(Qm, am);
      return {
        Py: Math.max(0, mm - 3 * xm),
        clearMark: Xm && Om,
        pastMark: Xm && !Om
      }
    }
  },
  10874: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => bm,
      c: () => Dm,
      d: () => Vm,
      f: () => um
    });
    var am = Qm(54),
      Xm = Qm(2695),
      Om = Qm(10882),
      nm = Qm(10891),
      gm = Qm(135);
    const Ym = "Someone";
    class cm {
      constructor(mm, xm) {
        this.found = mm, this.scope = xm, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = mm.me, this.myTeam = null === mm.me ? void 0 : mm.teams.get(mm.me), this.subject = mm.ownRecording || "me" === xm ? mm.me : null
      }
      shows(mm) {
        const {
          me: xm,
          myTeam: Qm
        } = this, am = "me" === this.scope;
        switch (mm.kind) {
          case "kill":
            return !am || mm.killer === xm || mm.victim === xm;
          case "death":
            return !am || mm.victim === xm;
          case "bed":
            return !am || mm.breaker === xm || mm.team === Qm;
          case "feed":
            return !am || mm.actor === xm || mm.targetId === xm;
          case "armour":
            return !am && !this.found.ownRecording || mm.player === xm;
          case "upgrade":
            return !am && !this.found.ownRecording || mm.team === Qm
        }
      }
      marker(mm) {
        const {
          subject: xm
        } = this, Qm = null === xm ? void 0 : this.myTeam;
        switch (mm.kind) {
          case "kill": {
            const Qm = mm.streak > 0 ? ` \xb7 ${mm.streak} kill streak` : "",
              am = `${mm.finalKill?"Final kill: ":""}${this.name(mm.killer)} eliminated ${this.name(mm.victim,"you")}${Qm}`;
            if (mm.victim === xm) return {
              Py: mm.Py,
              icon: "skull",
              tone: "bad",
              label: am
            };
            const Xm = mm.finalKill ? "star" : mm.streak > 0 ? "fire" : "swords";
            return {
              Py: mm.Py,
              icon: Xm,
              tone: mm.killer === xm ? "good" : "neutral",
              label: am
            }
          }
          case "death":
            return {
              Py: mm.Py, icon: "skull", tone: mm.victim === xm ? "bad" : "neutral", label: `${this.name(mm.victim)} died`
            };
          case "bed": {
            var am;
            const Xm = null === mm.breaker ? null !== (am = mm.breakerName) && void 0 !== am ? am : "Something" : this.name(mm.breaker),
              Om = mm.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,gm.v)(mm.team)} bed`,
              nm = mm.team === Qm ? "bad" : mm.breaker === xm && null !== xm ? "good" : "neutral";
            return {
              Py: mm.Py,
              icon: "hammer",
              tone: nm,
              label: `${Xm} broke ${Om}`
            }
          }
          case "feed": {
            const xm = null === mm.targetId ? mm.targetName : this.name(mm.targetId, "you"),
              Qm = null === xm ? "" : ` \u2192 ${xm}`,
              am = "" === mm.withItem ? "" : ` (${mm.withItem})`;
            return {
              Py: mm.Py,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(mm.actor)}${Qm}${am}`
            }
          }
          case "armour":
            return {
              Py: mm.Py, icon: "shield", tone: mm.player === xm ? "good" : "neutral", label: `${this.name(mm.player)} got ${mm.material} armour`
            };
          case "upgrade": {
            const xm = mm.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,gm.v)(mm.team)} team`;
            return {
              Py: mm.Py,
              icon: "angles-up",
              tone: mm.team === Qm ? "good" : "neutral",
              label: `${xm} upgraded armour to ${mm.tier}`
            }
          }
        }
      }
      name(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return mm === this.me && this.found.ownRecording ? xm : this.found.names.get(mm) || Ym
      }
    }
    var Km = Qm(1586);
    var ym = Qm(10900);
    const em = new class {
      constructor(mm, xm, Qm) {
        this.scan = mm, this.replayId = xm, this.playbackMark = Qm, this.listeners = new Km.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(mm, xm) {
        var Qm, am;
        let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Om = ++this.opens;
        this.opening.add(Om), this.crop = null;
        const nm = this.startScan(mm, Om, Xm);
        try {
          await xm()
        } catch (Km) {
          var gm;
          throw this.opening.delete(Om), null === (gm = this.scanning.get(Om)) || void 0 === gm || gm.abort(), this.showSettled(), Km
        }
        this.opening.delete(Om);
        const Ym = this.replayId(),
          cm = this.playbackMark();
        null !== Ym && Om > (null !== (Qm = null === (am = this.settled) || void 0 === am ? void 0 : am.open) && void 0 !== Qm ? Qm : this.shownOpen) && (this.settled = {
          open: Om,
          replayId: Ym,
          scan: nm,
          openedMark: cm
        }), this.showSettled()
      }
      noteCrop(mm, xm, Qm) {
        var am;
        const Xm = (null === (am = this.shown) || void 0 === am ? void 0 : am.replayId) === mm ? this.shown : null;
        this.crop = Xm && {
          fromId: mm,
          scan: Xm.scan,
          crops: [...Xm.crops, {
            start: xm,
            end: Qm
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(mm) {
        const {
          crop: xm
        } = this;
        null !== xm && null !== mm && mm !== xm.fromId && (this.crop = null, this.show(mm, xm.scan, xm.crops, null))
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
        var xm;
        if (null === this.shown || this.shown.replayId !== mm) return null;
        const {
          crops: Qm,
          scan: am
        } = this.shown;
        return 0 === Qm.length || !0 === (null === (xm = am.followed) || void 0 === xm ? void 0 : xm.whole) ? am.followed : null
      }
      chooseScope(mm, xm) {
        var Qm;
        (null === (Qm = this.shown) || void 0 === Qm ? void 0 : Qm.replayId) === mm && (this.shown.scan.scope = xm, this.changed())
      }
      subscribe(mm) {
        return this.listeners.add(mm)
      }
      startScan(mm, xm, Qm) {
        const am = {
            found: null,
            scope: null,
            followed: Qm
          },
          Xm = new AbortController;
        return this.scanning.set(xm, Xm), this.scan(mm, Xm.signal).then((mm => {
          var xm;
          am.found = mm, (null === (xm = this.shown) || void 0 === xm ? void 0 : xm.scan) === am && this.show(this.shown.replayId, am, this.shown.crops, this.shown.openedMark)
        }), (mm => {
          console.error(mm)
        })).finally((() => {
          this.scanning.delete(xm)
        })), am
      }
      showSettled() {
        const {
          settled: mm
        } = this;
        if (null !== mm && ![...this.opening].some((xm => xm > mm.open)) && (this.settled = null, this.replayId() === mm.replayId)) {
          for (const [xm, Qm] of this.scanning) xm < mm.open && Qm.abort();
          this.shownOpen = mm.open, this.show(mm.replayId, mm.scan, [], mm.openedMark)
        }
      }
      show(mm, xm, Qm, am) {
        const Xm = xm.found && Qm.reduce(((mm, xm) => function(mm, xm, Qm) {
          const am = mm.moments.filter((mm => mm.Py >= xm && mm.Py <= Qm)).map((mm => ({
            ...mm,
            Py: mm.Py - xm
          })));
          return {
            ...mm,
            moments: am
          }
        }(mm, xm.start, xm.end)), xm.found);
        this.shown = {
          replayId: mm,
          scan: xm,
          crops: Qm,
          moments: Xm,
          openedMark: am
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((mm => {
          mm()
        }))
      }
    }((async function(mm, xm) {
      var am;
      if (mm.byteLength > (null !== (am = (0, Om.d)().maxBytes) && void 0 !== am ? am : 1 / 0)) return null;
      const Xm = mm.slice(),
        nm = await Qm.e(305).then((() => Qm(44297)));
      if (xm.aborted) return null;
      const gm = new nm.default;
      return new Promise(((mm, Qm) => {
        xm.addEventListener("abort", (() => {
          gm.terminate(), mm(null)
        })), gm.onmessage = xm => {
          gm.terminate(), mm(xm.data)
        }, gm.onerror = mm => {
          gm.terminate(), Qm(new Error(`Reading the replay's moments failed: ${mm.message}`))
        }, gm.postMessage(Xm, [Xm.buffer])
      }))
    }), (() => {
      var mm, xm;
      return null !== (mm = null === (xm = Xm.gameBridge.latest("replay")) || void 0 === xm ? void 0 : xm.id) && void 0 !== mm ? mm : null
    }), (() => {
      var mm, xm;
      return null !== (mm = null === (xm = Xm.gameBridge.latest("replayEdits")) || void 0 === xm ? void 0 : xm.playbackMark) && void 0 !== mm ? mm : null
    }));
    let Fm = !1;

    function bm() {
      return Fm
    }
    async function Vm(mm, xm) {
      const Qm = Fm;
      Fm = void 0 !== xm.matchKey;
      try {
        await em.open(mm, (() => (0, Om.d)().open(mm, xm)), (0, nm.b)(mm, xm))
      } catch (am) {
        throw Fm = Qm, am
      }
    }

    function Dm(mm, xm, Qm) {
      em.noteCrop(mm, xm, Qm)
    }

    function um(mm, xm) {
      const [, Qm] = (0, am.useReducer)((mm => mm + 1), 0);
      (0, am.useEffect)((() => (Qm(), em.subscribe(Qm))), []), (0, am.useEffect)((() => {
        em.noteReplayId(mm)
      }), [mm]);
      const Xm = em.momentsFor(mm),
        Om = em.openedMarkFor(mm),
        nm = em.followedFor(mm),
        gm = (0, am.useMemo)((() => null === Xm ? null : function(mm, xm, Qm, am) {
          return null !== xm && mm.names.has(xm.Tm) && (xm.whole || null === am || (0, ym.u)(Qm, am)) ? {
            ...mm,
            me: xm.Tm
          } : mm
        }(Xm, nm, xm, Om)), [Xm, nm, xm, Om]),
        Km = em.scopeFor(mm),
        Fm = null === gm || null === gm.me ? "all" : null !== Km && void 0 !== Km ? Km : gm.ownRecording ? "me" : "all",
        bm = (0, am.useMemo)((() => null === gm ? [] : function(mm, xm) {
          const Qm = new cm(mm, null === mm.me ? "all" : xm);
          return mm.moments.filter((mm => Qm.shows(mm))).map((mm => Qm.marker(mm)))
        }(gm, Fm)), [gm, Fm]),
        Vm = (0, am.useCallback)((xm => {
          null !== mm && em.chooseScope(mm, xm)
        }), [mm]);
      return (0, am.useMemo)((() => {
        if (null === gm || 0 === gm.moments.length) return null;
        const mm = null === gm.me ? null : gm.ownRecording ? "Me" : gm.names.get(gm.me) || Ym,
          xm = gm.ownRecording ? null : Om;
        return {
          markers: bm,
          followed: mm,
          scope: Fm,
          onScopeChange: Vm,
          gameMark: xm
        }
      }), [gm, bm, Vm, Om, Fm])
    }
  },
  10855: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Pm,
      e: () => Jm,
      g: () => bm,
      i: () => Vm,
      j: () => Dm
    });
    var am = Qm(2695),
      Xm = Qm(2724),
      Om = Qm(10860),
      nm = Qm(10867),
      gm = Qm(7234),
      Ym = Qm(10874),
      cm = Qm(10902),
      Km = Qm(10917),
      ym = Qm(2162);
    let em = !1;
    const Fm = new Set;

    function bm(mm) {
      return Fm.has(mm)
    }
    async function Vm(mm, xm) {
      const Qm = await (0, Om.d)(mm).catch((xm => {
          throw xm instanceof Error && xm.message === nm.d.matchNotKept.text && Fm.add(mm), xm
        })),
        {
          followEntityId: am
        } = xm;
      await tm(null === am ? Qm : {
        bytes: Qm.bytes,
        source: {
          ...Qm.source,
          followEntityId: am
        }
      }, {
        fromStart: "start" === xm.from
      })
    }
    async function Dm(mm, xm) {
      if (!em && um(mm)) {
        em = !0;
        try {
          if (!await (0, cm.e)() || !um(mm)) return;
          const am = await (0, Om.d)(mm).catch((xm => {
            var Qm;
            xm instanceof Error && xm.message === nm.d.matchNotKept.text && (Fm.add(mm), (null === (Qm = Xm.d.values.matchReplay) || void 0 === Qm ? void 0 : Qm.key) === mm && Xm.d.apply({
              matchReplay: null
            }));
            throw xm
          }));
          if (!um(mm)) return;
          (0, ym.k)();
          const {
            pathname: gm,
            search: Ym
          } = window.location;
          gm.startsWith("/play/") && (0, Km.j)(gm + Ym);
          try {
            await tm({
              bytes: am.bytes,
              source: {
                ...am.source,
                followEntityId: xm
              }
            }, {
              fromStart: !1
            })
          } catch (Qm) {
            throw Pm() && (0, Km.j)("/"), Qm
          }
        } finally {
          em = !1
        }
      }
    }

    function um(mm) {
      var xm;
      return (null === (xm = Xm.d.values.matchReplay) || void 0 === xm ? void 0 : xm.key) === mm && Pm() && !(0, gm.e)()
    }

    function Pm() {
      const {
        websocketUrl: mm,
        replay: xm
      } = am.gameBridge.latest("connectedGame");
      return null !== mm && !xm
    }
    async function tm(mm, xm) {
      let {
        fromStart: Qm
      } = xm;
      await Am({
        bytes: mm.bytes,
        source: Qm ? {
          ...mm.source,
          fromStart: Qm
        } : mm.source
      }), am.gameBridge.send("setReplayPlaying", !0)
    }
    async function Jm(mm) {
      await Am(mm);
      const {
        fromStart: xm,
        followEntityId: Qm,
        matchKey: Xm
      } = mm.source;
      !0 !== xm && null === (null !== Qm && void 0 !== Qm ? Qm : null) && void 0 === Xm || am.gameBridge.send("setReplayPlaying", !0)
    }
    async function Am(mm) {
      let {
        bytes: xm,
        source: Qm
      } = mm;
      (0, gm.h)(!0), await (0, Ym.d)(xm, Qm), !0 === Qm.fromStart && am.gameBridge.send("playReplayFromStart", null)
    }
  },
  10860: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      h: () => bm,
      k: () => Fm,
      n: () => ym,
      p: () => em
    });
    var am = Qm(10870),
      Xm = Qm(433),
      Om = Qm(1994),
      nm = Qm(102),
      gm = Qm(1397),
      Ym = Qm(10867);
    const cm = "~potg",
      Km = "~start";

    function ym(mm, xm) {
      const {
        from: Qm,
        followEntityId: Xm
      } = xm, Om = null !== Xm && am.e.test(Xm) ? `~${Xm}` : "";
      return "start" === Qm ? "" === Om ? mm : `${mm}${Km}${Om}` : `${mm}${cm}${Om}`
    }

    function em() {
      const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
      return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
        const xm = mm.includes(Km),
          Qm = xm ? Km : cm,
          Xm = mm.indexOf(Qm),
          Om = Xm < 0 ? mm : mm.slice(0, Xm);
        if (!(0, am.j)(Om)) return null;
        if (Xm < 0) return {
          key: Om,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const nm = mm.slice(Xm + Qm.length);
        return "" === nm || nm.startsWith("~") ? {
          key: Om,
          start: {
            from: xm ? "start" : "playOfTheGame",
            followEntityId: am.e.test(nm.slice(1)) ? nm.slice(1) : null
          }
        } : null
      }(mm))
    }

    function Fm() {
      return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
    }

    function bm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
      if (null === xm) return mm;
      const Qm = new URL(mm, window.location.origin);
      return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
    }
    async function Vm(mm) {
      (0, Ym.l)(Ym.d.matchDownloading);
      try {
        return {
          bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
          source: {
            fileName: mm.slice(mm.lastIndexOf("/") + 1),
            matchKey: mm
          }
        }
      } catch (xm) {
        const mm = xm instanceof Xm.d && 435 === xm.httpCode && (0, am.h)(xm.responseBody) ? Ym.d.matchNotKept : Ym.d.matchDownloadFailed;
        throw new Error(mm.text, {
          cause: xm
        })
      } finally {
        (0, Ym.h)(Ym.d.matchDownloading)
      }
    }
  },
  10891: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      f: () => gm
    });
    var am = Qm(10870);
    const Xm = (new TextEncoder).encode("BLXFOLLO"),
      Om = "w",
      nm = "m";

    function gm(mm, xm) {
      if (null === xm || !am.e.test(xm.Tm)) return mm;
      const Qm = (new TextEncoder).encode(`${xm.whole?Om:nm}${xm.Tm}`),
        gm = new Uint8Array(mm.length + Qm.length + 1 + Xm.length);
      return gm.set(mm), gm.set(Qm, mm.length), gm[mm.length + Qm.length] = Qm.length, gm.set(Xm, mm.length + Qm.length + 1), gm
    }

    function Ym(mm, xm) {
      var Qm;
      const gm = null !== (Qm = xm.followEntityId) && void 0 !== Qm ? Qm : null;
      return null !== gm ? {
        Tm: gm,
        whole: !0 === xm.fromStart
      } : void 0 === xm.matchKey ? function(mm) {
        const xm = mm.length - Xm.length - 1,
          Qm = Xm.every(((Qm, am) => mm[xm + 1 + am] === Qm));
        if (xm < 0 || !Qm || mm[xm] > xm) return null;
        const gm = (new TextDecoder).decode(mm.subarray(xm - mm[xm], xm)),
          Ym = gm.slice(1);
        return gm[0] !== Om && gm[0] !== nm || !am.e.test(Ym) ? null : {
          Tm: Ym,
          whole: gm[0] === Om
        }
      }(mm) : null
    }
  },
  10917: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => Om,
      j: () => Xm
    });
    let am = "/";

    function Xm(mm) {
      am = mm
    }

    function Om() {
      return am
    }
    let nm = !1;
    async function gm(mm, xm) {
      if (!nm) {
        nm = !0;
        try {
          const [{
            reloadBloxd: am
          }, {
            NotificationProvider: Xm
          }] = await Promise.all([Promise.resolve().then((() => Qm(2403))), Promise.resolve().then((() => Qm(1805)))]);
          if (!mm || !0 === await Xm.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void am(xm)
        } catch (am) {
          console.error("Leaving the replay failed", am)
        }
        nm = !1
      }
    }
  },
  10909: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      e: () => nm
    });
    var am = Qm(2695),
      Xm = Qm(1805);
    async function Om(mm) {
      return !0 === await Xm.NotificationProvider.showPromptPopup({
        title: mm,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function nm(mm) {
      return null === am.gameBridge.latest("connectedGame").websocketUrl || Om(mm)
    }
  },
  10870: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      g: () => nm,
      h: () => Xm,
      j: () => em
    });
    const am = {
      reason: "matchNotKept"
    };

    function Xm(mm) {
      return "object" === typeof mm && null !== mm && mm.reason === am.reason
    }
    const Om = "replays/m/",
      nm = 7776e6,
      gm = "A-Za-z0-9_",
      Ym = new RegExp(`^${Om.replace(/\//g,"\\/")}\\d{8}\\/[${gm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function cm(mm) {
      return "string" === typeof mm && Ym.test(mm)
    }
    const Km = /^[0-9A-Za-z_-]{1,24}$/;
    const ym = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ym.source})|(${ym.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function em(mm) {
      return cm(mm) || function(mm) {
        return "string" === typeof mm && ym.test(mm)
      }(mm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);