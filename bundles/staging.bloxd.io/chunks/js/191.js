export const id = 191;
export const ids = [191];
export const modules = {
  10829: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    var sw = xw(10837);

    function Kw() {
      return (0, sw.e)("Leave current game and play recording?")
    }
  },
  10827: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => mw,
      E: () => Ww,
      I: () => tw,
      L: () => Hw,
      N: () => Ow,
      c: () => Kw,
      f: () => sw,
      i: () => ow,
      k: () => vw,
      l: () => Sw,
      p: () => Cw,
      t: () => bw,
      x: () => Dw,
      z: () => Yw
    });
    const sw = [1, 2, 4, 8, 16, 32, 64],
      Kw = 5;

    function ow(ww, dw) {
      return Math.max(0, Math.min(ww, dw))
    }

    function vw(ww) {
      const dw = ww.maxTick + 1,
        xw = Math.max(1, Math.ceil(dw / ww.zoomLevel)),
        sw = Math.floor(xw / 2);
      let Kw = ww.centerTick - sw;
      Kw = Math.max(0, Math.min(Kw, ww.maxTick - xw + 1));
      return {
        viewStart: Kw,
        viewEnd: Math.min(ww.maxTick, Kw + xw - 1)
      }
    }

    function Ow(ww, dw, xw) {
      return xw <= dw ? 0 : (ww - dw) / (xw - dw) * 100
    }

    function Ww(ww, dw, xw) {
      const sw = xw - dw;
      return Math.round(dw + ww / 100 * sw)
    }

    function Sw(ww, dw) {
      const xw = Math.floor(ww / dw / 60),
        sw = Math.floor(ww / dw % 60),
        Kw = ww % dw;
      return `${xw.toString().padStart(2,"0")}:${sw.toString().padStart(2,"0")}:${Kw.toString().padStart(2,"0")}`
    }

    function Cw(ww) {
      return Number.isInteger(ww) || sw.includes(ww) ? `${Math.round(ww)}\xd7` : `${ww.toFixed(1)}\xd7`
    }

    function Hw(ww, dw) {
      const xw = sw.indexOf(ww);
      if (-1 !== xw) return "in" === dw ? sw[Math.min(xw + 1, sw.length - 1)] : sw[Math.max(xw - 1, 0)];
      if ("in" === dw) {
        for (const dw of sw)
          if (dw >= ww) return dw;
        return ww
      }
      for (let Kw = sw.length - 1; Kw >= 0; Kw--)
        if (sw[Kw] <= ww) return sw[Kw];
      return sw[0]
    }

    function bw(ww, dw) {
      const xw = dw.getBoundingClientRect();
      if (xw.width <= 0) return 0;
      const sw = (ww - xw.left) / xw.width * 100;
      return Math.max(0, Math.min(100, sw))
    }

    function mw(ww, dw) {
      return dw <= 0 ? 0 : ww / dw * 100
    }

    function Dw(ww, dw, xw) {
      const sw = [];
      let Kw = Math.ceil(ww / xw) * xw;
      for (; Kw <= dw;) sw.push(Kw), Kw += xw;
      return sw
    }

    function Yw(ww, dw) {
      return null !== ww && null !== dw && ww.inTick === dw.inTick && ww.outTick === dw.outTick
    }

    function tw(ww, dw, xw, sw) {
      const Kw = null !== xw && (ww < xw.inTick || ww > xw.outTick),
        ow = Yw(xw, sw);
      return {
        rb: Math.max(0, ww - 3 * dw),
        clearMark: Kw && ow,
        pastMark: Kw && !ow
      }
    }
  },
  10806: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Dw,
      h: () => tw,
      i: () => Yw,
      m: () => Mw
    });
    var sw = xw(66),
      Kw = xw(2826),
      ow = xw(10813),
      vw = xw(10818),
      Ow = xw(161);
    const Ww = "Someone";
    class Sw {
      constructor(ww, dw) {
        this.found = ww, this.scope = dw, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ww.me, this.myTeam = null === ww.me ? void 0 : ww.teams.get(ww.me), this.subject = ww.ownRecording || "me" === dw ? ww.me : null
      }
      shows(ww) {
        const {
          me: dw,
          myTeam: xw
        } = this, sw = "me" === this.scope;
        switch (ww.kind) {
          case "kill":
            return !sw || ww.killer === dw || ww.victim === dw;
          case "death":
            return !sw || ww.victim === dw;
          case "bed":
            return !sw || ww.breaker === dw || ww.team === xw;
          case "feed":
            return !sw || ww.actor === dw || ww.targetId === dw;
          case "armour":
            return !sw && !this.found.ownRecording || ww.player === dw;
          case "upgrade":
            return !sw && !this.found.ownRecording || ww.team === xw
        }
      }
      marker(ww) {
        const {
          subject: dw
        } = this, xw = null === dw ? void 0 : this.myTeam;
        switch (ww.kind) {
          case "kill": {
            const xw = ww.streak > 0 ? ` \xb7 ${ww.streak} kill streak` : "",
              sw = `${ww.finalKill?"Final kill: ":""}${this.name(ww.killer)} eliminated ${this.name(ww.victim,"you")}${xw}`;
            if (ww.victim === dw) return {
              rb: ww.rb,
              icon: "skull",
              tone: "bad",
              label: sw
            };
            const Kw = ww.finalKill ? "star" : ww.streak > 0 ? "fire" : "swords";
            return {
              rb: ww.rb,
              icon: Kw,
              tone: ww.killer === dw ? "good" : "neutral",
              label: sw
            }
          }
          case "death":
            return {
              rb: ww.rb, icon: "skull", tone: ww.victim === dw ? "bad" : "neutral", label: `${this.name(ww.victim)} died`
            };
          case "bed": {
            var sw;
            const Kw = null === ww.breaker ? null !== (sw = ww.breakerName) && void 0 !== sw ? sw : "Something" : this.name(ww.breaker),
              ow = ww.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Ow.B)(ww.team)} bed`,
              vw = ww.team === xw ? "bad" : ww.breaker === dw && null !== dw ? "good" : "neutral";
            return {
              rb: ww.rb,
              icon: "hammer",
              tone: vw,
              label: `${Kw} broke ${ow}`
            }
          }
          case "feed": {
            const dw = null === ww.targetId ? ww.targetName : this.name(ww.targetId, "you"),
              xw = null === dw ? "" : ` \u2192 ${dw}`,
              sw = "" === ww.withItem ? "" : ` (${ww.withItem})`;
            return {
              rb: ww.rb,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ww.actor)}${xw}${sw}`
            }
          }
          case "armour":
            return {
              rb: ww.rb, icon: "shield", tone: ww.player === dw ? "good" : "neutral", label: `${this.name(ww.player)} got ${ww.material} armour`
            };
          case "upgrade": {
            const dw = ww.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Ow.B)(ww.team)} team`;
            return {
              rb: ww.rb,
              icon: "angles-up",
              tone: ww.team === xw ? "good" : "neutral",
              label: `${dw} upgraded armour to ${ww.tier}`
            }
          }
        }
      }
      name(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ww === this.me && this.found.ownRecording ? dw : this.found.names.get(ww) || Ww
      }
    }
    var Cw = xw(1691);
    var Hw = xw(10827);
    const bw = new class {
      constructor(ww, dw, xw) {
        this.scan = ww, this.replayId = dw, this.playbackMark = xw, this.listeners = new Cw.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ww, dw) {
        var xw, sw;
        let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const ow = ++this.opens;
        this.opening.add(ow), this.crop = null;
        const vw = this.startScan(ww, ow, Kw);
        try {
          await dw()
        } catch (Cw) {
          var Ow;
          throw this.opening.delete(ow), null === (Ow = this.scanning.get(ow)) || void 0 === Ow || Ow.abort(), this.showSettled(), Cw
        }
        this.opening.delete(ow);
        const Ww = this.replayId(),
          Sw = this.playbackMark();
        null !== Ww && ow > (null !== (xw = null === (sw = this.settled) || void 0 === sw ? void 0 : sw.open) && void 0 !== xw ? xw : this.shownOpen) && (this.settled = {
          open: ow,
          replayId: Ww,
          scan: vw,
          openedMark: Sw
        }), this.showSettled()
      }
      noteCrop(ww, dw, xw) {
        var sw;
        const Kw = (null === (sw = this.shown) || void 0 === sw ? void 0 : sw.replayId) === ww ? this.shown : null;
        this.crop = Kw && {
          fromId: ww,
          scan: Kw.scan,
          crops: [...Kw.crops, {
            start: dw,
            end: xw
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ww) {
        const {
          crop: dw
        } = this;
        null !== dw && null !== ww && ww !== dw.fromId && (this.crop = null, this.show(ww, dw.scan, dw.crops, null))
      }
      momentsFor(ww) {
        return null !== this.shown && this.shown.replayId === ww ? this.shown.moments : null
      }
      scopeFor(ww) {
        return null !== this.shown && this.shown.replayId === ww ? this.shown.scan.scope : null
      }
      openedMarkFor(ww) {
        return null !== this.shown && this.shown.replayId === ww ? this.shown.openedMark : null
      }
      followedFor(ww) {
        var dw;
        if (null === this.shown || this.shown.replayId !== ww) return null;
        const {
          crops: xw,
          scan: sw
        } = this.shown;
        return 0 === xw.length || !0 === (null === (dw = sw.followed) || void 0 === dw ? void 0 : dw.whole) ? sw.followed : null
      }
      chooseScope(ww, dw) {
        var xw;
        (null === (xw = this.shown) || void 0 === xw ? void 0 : xw.replayId) === ww && (this.shown.scan.scope = dw, this.changed())
      }
      subscribe(ww) {
        return this.listeners.add(ww)
      }
      startScan(ww, dw, xw) {
        const sw = {
            found: null,
            scope: null,
            followed: xw
          },
          Kw = new AbortController;
        return this.scanning.set(dw, Kw), this.scan(ww, Kw.signal).then((ww => {
          var dw;
          sw.found = ww, (null === (dw = this.shown) || void 0 === dw ? void 0 : dw.scan) === sw && this.show(this.shown.replayId, sw, this.shown.crops, this.shown.openedMark)
        }), (ww => {
          console.error(ww)
        })).finally((() => {
          this.scanning.delete(dw)
        })), sw
      }
      showSettled() {
        const {
          settled: ww
        } = this;
        if (null !== ww && ![...this.opening].some((dw => dw > ww.open)) && (this.settled = null, this.replayId() === ww.replayId)) {
          for (const [dw, xw] of this.scanning) dw < ww.open && xw.abort();
          this.shownOpen = ww.open, this.show(ww.replayId, ww.scan, [], ww.openedMark)
        }
      }
      show(ww, dw, xw, sw) {
        const Kw = dw.found && xw.reduce(((ww, dw) => function(ww, dw, xw) {
          const sw = ww.moments.filter((ww => ww.rb >= dw && ww.rb <= xw)).map((ww => ({
            ...ww,
            rb: ww.rb - dw
          })));
          return {
            ...ww,
            moments: sw
          }
        }(ww, dw.start, dw.end)), dw.found);
        this.shown = {
          replayId: ww,
          scan: dw,
          crops: xw,
          moments: Kw,
          openedMark: sw
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ww => {
          ww()
        }))
      }
    }((async function(ww, dw) {
      var sw;
      if (ww.byteLength > (null !== (sw = (0, ow.d)().maxBytes) && void 0 !== sw ? sw : 1 / 0)) return null;
      const Kw = ww.slice(),
        vw = await xw.e(303).then((() => xw(44366)));
      if (dw.aborted) return null;
      const Ow = new vw.default;
      return new Promise(((ww, xw) => {
        dw.addEventListener("abort", (() => {
          Ow.terminate(), ww(null)
        })), Ow.onmessage = dw => {
          Ow.terminate(), ww(dw.data)
        }, Ow.onerror = ww => {
          Ow.terminate(), xw(new Error(`Reading the replay's moments failed: ${ww.message}`))
        }, Ow.postMessage(Kw, [Kw.buffer])
      }))
    }), (() => {
      var ww, dw;
      return null !== (ww = null === (dw = Kw.gameBridge.latest("replay")) || void 0 === dw ? void 0 : dw.id) && void 0 !== ww ? ww : null
    }), (() => {
      var ww, dw;
      return null !== (ww = null === (dw = Kw.gameBridge.latest("replayEdits")) || void 0 === dw ? void 0 : dw.playbackMark) && void 0 !== ww ? ww : null
    }));
    let mw = !1;

    function Dw() {
      return mw
    }
    async function Yw(ww, dw) {
      const xw = mw;
      mw = void 0 !== dw.matchKey;
      try {
        await bw.open(ww, (() => (0, ow.d)().open(ww, dw)), (0, vw.c)(ww, dw))
      } catch (sw) {
        throw mw = xw, sw
      }
    }

    function tw(ww, dw, xw) {
      bw.noteCrop(ww, dw, xw)
    }

    function Mw(ww, dw) {
      const [, xw] = (0, sw.useReducer)((ww => ww + 1), 0);
      (0, sw.useEffect)((() => (xw(), bw.subscribe(xw))), []), (0, sw.useEffect)((() => {
        bw.noteReplayId(ww)
      }), [ww]);
      const Kw = bw.momentsFor(ww),
        ow = bw.openedMarkFor(ww),
        vw = bw.followedFor(ww),
        Ow = (0, sw.useMemo)((() => null === Kw ? null : function(ww, dw, xw, sw) {
          return null !== dw && ww.names.has(dw.Rs) && (dw.whole || null === sw || (0, Hw.z)(xw, sw)) ? {
            ...ww,
            me: dw.Rs
          } : ww
        }(Kw, vw, dw, ow)), [Kw, vw, dw, ow]),
        Cw = bw.scopeFor(ww),
        mw = null === Ow || null === Ow.me ? "all" : null !== Cw && void 0 !== Cw ? Cw : Ow.ownRecording ? "me" : "all",
        Dw = (0, sw.useMemo)((() => null === Ow ? [] : function(ww, dw) {
          const xw = new Sw(ww, null === ww.me ? "all" : dw);
          return ww.moments.filter((ww => xw.shows(ww))).map((ww => xw.marker(ww)))
        }(Ow, mw)), [Ow, mw]),
        Yw = (0, sw.useCallback)((dw => {
          null !== ww && bw.chooseScope(ww, dw)
        }), [ww]);
      return (0, sw.useMemo)((() => {
        if (null === Ow || 0 === Ow.moments.length) return null;
        const ww = null === Ow.me ? null : Ow.ownRecording ? "Me" : Ow.names.get(Ow.me) || Ww,
          dw = Ow.ownRecording ? null : ow;
        return {
          markers: Dw,
          followed: ww,
          scope: mw,
          onScopeChange: Yw,
          gameMark: dw
        }
      }), [Ow, Dw, Yw, ow, mw])
    }
  },
  10788: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Iw,
      f: () => Dw,
      i: () => Yw,
      m: () => tw
    });
    var sw = xw(2826),
      Kw = xw(2849),
      ow = xw(10790),
      vw = xw(10795),
      Ow = xw(7196),
      Ww = xw(10806),
      Sw = xw(10829),
      Cw = xw(10839),
      Hw = xw(2303);
    let bw = !1;
    const mw = new Set;

    function Dw(ww) {
      return mw.has(ww)
    }
    async function Yw(ww, dw) {
      const xw = await (0, ow.b)(ww).catch((dw => {
          throw dw instanceof Error && dw.message === vw.c.matchNotKept.text && mw.add(ww), dw
        })),
        {
          followEntityId: sw
        } = dw;
      await Vw(null === sw ? xw : {
        bytes: xw.bytes,
        source: {
          ...xw.source,
          followEntityId: sw
        }
      }, {
        fromStart: "start" === dw.from
      })
    }
    async function tw(ww, dw) {
      if (!bw && Mw(ww)) {
        bw = !0;
        try {
          if (!await (0, Sw.e)() || !Mw(ww)) return;
          const sw = await (0, ow.b)(ww).catch((dw => {
            var xw;
            dw instanceof Error && dw.message === vw.c.matchNotKept.text && (mw.add(ww), (null === (xw = Kw.c.values.matchReplay) || void 0 === xw ? void 0 : xw.key) === ww && Kw.c.apply({
              matchReplay: null
            }));
            throw dw
          }));
          if (!Mw(ww)) return;
          (0, Hw.i)();
          const {
            pathname: Ow,
            search: Ww
          } = window.location;
          Ow.startsWith("/play/") && (0, Cw.g)(Ow + Ww);
          try {
            await Vw({
              bytes: sw.bytes,
              source: {
                ...sw.source,
                followEntityId: dw
              }
            }, {
              fromStart: !1
            })
          } catch (xw) {
            throw nw() && (0, Cw.g)("/"), xw
          }
        } finally {
          bw = !1
        }
      }
    }

    function Mw(ww) {
      var dw;
      return (null === (dw = Kw.c.values.matchReplay) || void 0 === dw ? void 0 : dw.key) === ww && nw() && !(0, Ow.g)()
    }

    function nw() {
      const {
        websocketUrl: ww,
        replay: dw
      } = sw.gameBridge.latest("connectedGame");
      return null !== ww && !dw
    }
    async function Vw(ww, dw) {
      let {
        fromStart: xw
      } = dw;
      await Nw({
        bytes: ww.bytes,
        source: xw ? {
          ...ww.source,
          fromStart: xw
        } : ww.source
      }), sw.gameBridge.send("setReplayPlaying", !0)
    }
    async function Iw(ww) {
      await Nw(ww);
      const {
        fromStart: dw,
        followEntityId: xw,
        matchKey: Kw
      } = ww.source;
      !0 !== dw && null === (null !== xw && void 0 !== xw ? xw : null) && void 0 === Kw || sw.gameBridge.send("setReplayPlaying", !0)
    }
    async function Nw(ww) {
      let {
        bytes: dw,
        source: xw
      } = ww;
      (0, Ow.i)(!0), await (0, Ww.i)(dw, xw), !0 === xw.fromStart && sw.gameBridge.send("playReplayFromStart", null)
    }
  },
  10790: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      c: () => Dw,
      g: () => mw,
      i: () => Hw,
      m: () => bw
    });
    var sw = xw(10802),
      Kw = xw(456),
      ow = xw(2100),
      vw = xw(113),
      Ow = xw(1481),
      Ww = xw(10795);
    const Sw = "~potg",
      Cw = "~start";

    function Hw(ww, dw) {
      const {
        from: xw,
        followEntityId: Kw
      } = dw, ow = null !== Kw && sw.b.test(Kw) ? `~${Kw}` : "";
      return "start" === xw ? "" === ow ? ww : `${ww}${Cw}${ow}` : `${ww}${Sw}${ow}`
    }

    function bw() {
      const ww = vw.currentUrl.getSearchParam(vw.MATCH_REPLAY_PARAM);
      return null === ww ? null : (vw.currentUrl.removeSearchParam(vw.MATCH_REPLAY_PARAM), function(ww) {
        const dw = ww.includes(Cw),
          xw = dw ? Cw : Sw,
          Kw = ww.indexOf(xw),
          ow = Kw < 0 ? ww : ww.slice(0, Kw);
        if (!(0, sw.m)(ow)) return null;
        if (Kw < 0) return {
          key: ow,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const vw = ww.slice(Kw + xw.length);
        return "" === vw || vw.startsWith("~") ? {
          key: ow,
          start: {
            from: dw ? "start" : "playOfTheGame",
            followEntityId: sw.b.test(vw.slice(1)) ? vw.slice(1) : null
          }
        } : null
      }(ww))
    }

    function mw() {
      return vw.currentUrl.getSearchParam(vw.MATCH_REPLAY_PARAM)
    }

    function Dw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mw();
      if (null === dw) return ww;
      const xw = new URL(ww, window.location.origin);
      return xw.searchParams.set(vw.MATCH_REPLAY_PARAM, dw), xw.pathname + xw.search + xw.hash
    }
    async function Yw(ww) {
      (0, Ww.e)(Ww.c.matchDownloading);
      try {
        return {
          bytes: await ow.d.getMatchReplay(await Ow.userContextManager.getCurrentUserContext(), ww),
          source: {
            fileName: ww.slice(ww.lastIndexOf("/") + 1),
            matchKey: ww
          }
        }
      } catch (dw) {
        const ww = dw instanceof Kw.d && 435 === dw.httpCode && (0, sw.i)(dw.responseBody) ? Ww.c.matchNotKept : Ww.c.matchDownloadFailed;
        throw new Error(ww.text, {
          cause: dw
        })
      } finally {
        (0, Ww.d)(Ww.c.matchDownloading)
      }
    }
  },
  10818: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      d: () => Ow
    });
    var sw = xw(10802);
    const Kw = (new TextEncoder).encode("BLXFOLLO"),
      ow = "w",
      vw = "m";

    function Ow(ww, dw) {
      if (null === dw || !sw.b.test(dw.Rs)) return ww;
      const xw = (new TextEncoder).encode(`${dw.whole?ow:vw}${dw.Rs}`),
        Ow = new Uint8Array(ww.length + xw.length + 1 + Kw.length);
      return Ow.set(ww), Ow.set(xw, ww.length), Ow[ww.length + xw.length] = xw.length, Ow.set(Kw, ww.length + xw.length + 1), Ow
    }

    function Ww(ww, dw) {
      var xw;
      const Ow = null !== (xw = dw.followEntityId) && void 0 !== xw ? xw : null;
      return null !== Ow ? {
        Rs: Ow,
        whole: !0 === dw.fromStart
      } : void 0 === dw.matchKey ? function(ww) {
        const dw = ww.length - Kw.length - 1,
          xw = Kw.every(((xw, sw) => ww[dw + 1 + sw] === xw));
        if (dw < 0 || !xw || ww[dw] > dw) return null;
        const Ow = (new TextDecoder).decode(ww.subarray(dw - ww[dw], dw)),
          Ww = Ow.slice(1);
        return Ow[0] !== ow && Ow[0] !== vw || !sw.b.test(Ww) ? null : {
          Rs: Ww,
          whole: Ow[0] === ow
        }
      }(ww) : null
    }
  },
  10839: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      f: () => ow,
      g: () => Kw
    });
    let sw = "/";

    function Kw(ww) {
      sw = ww
    }

    function ow() {
      return sw
    }
    let vw = !1;
    async function Ow(ww, dw) {
      if (!vw) {
        vw = !0;
        try {
          const [{
            reloadBloxd: sw
          }, {
            NotificationProvider: Kw
          }] = await Promise.all([Promise.resolve().then((() => xw(2579))), Promise.resolve().then((() => xw(1897)))]);
          if (!ww || !0 === await Kw.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void sw(dw)
        } catch (sw) {
          console.error("Leaving the replay failed", sw)
        }
        vw = !1
      }
    }
  },
  10837: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      e: () => vw
    });
    var sw = xw(2826),
      Kw = xw(1897);
    async function ow(ww) {
      return !0 === await Kw.NotificationProvider.showPromptPopup({
        title: ww,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function vw(ww) {
      return null === sw.gameBridge.latest("connectedGame").websocketUrl || ow(ww)
    }
  },
  10802: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      f: () => vw,
      i: () => Kw,
      m: () => bw
    });
    const sw = {
      reason: "matchNotKept"
    };

    function Kw(ww) {
      return "object" === typeof ww && null !== ww && ww.reason === sw.reason
    }
    const ow = "replays/m/",
      vw = 7776e6,
      Ow = "A-Za-z0-9_",
      Ww = new RegExp(`^${ow.replace(/\//g,"\\/")}\\d{8}\\/[${Ow}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Sw(ww) {
      return "string" === typeof ww && Ww.test(ww)
    }
    const Cw = /^[0-9A-Za-z_-]{1,24}$/;
    const Hw = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Ww.source})|(${Hw.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function bw(ww) {
      return Sw(ww) || function(ww) {
        return "string" === typeof ww && Hw.test(ww)
      }(ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);