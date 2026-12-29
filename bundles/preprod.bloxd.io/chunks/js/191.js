export const id = 191;
export const ids = [191];
export const modules = {
  10719: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(10722);

    function Vh() {
      return (0, xh.d)("Leave current game and play recording?")
    }
  },
  10715: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => oh,
      F: () => vh,
      d: () => Vh,
      e: () => xh,
      f: () => kh,
      g: () => Oh,
      i: () => Rh,
      l: () => nh,
      m: () => Wh,
      q: () => Hh,
      u: () => th,
      w: () => Th,
      x: () => Zh,
      y: () => fh
    });
    const xh = [1, 2, 4, 8, 16, 32, 64],
      Vh = 5;

    function kh(hh, bh) {
      return Math.max(0, Math.min(hh, bh))
    }

    function Oh(hh) {
      const bh = hh.maxTick + 1,
        Bh = Math.max(1, Math.ceil(bh / hh.zoomLevel)),
        xh = Math.floor(Bh / 2);
      let Vh = hh.centerTick - xh;
      Vh = Math.max(0, Math.min(Vh, hh.maxTick - Bh + 1));
      return {
        viewStart: Vh,
        viewEnd: Math.min(hh.maxTick, Vh + Bh - 1)
      }
    }

    function vh(hh, bh, Bh) {
      return Bh <= bh ? 0 : (hh - bh) / (Bh - bh) * 100
    }

    function Zh(hh, bh, Bh) {
      const xh = Bh - bh;
      return Math.round(bh + hh / 100 * xh)
    }

    function Rh(hh, bh) {
      const Bh = Math.floor(hh / bh / 60),
        xh = Math.floor(hh / bh % 60),
        Vh = hh % bh;
      return `${Bh.toString().padStart(2,"0")}:${xh.toString().padStart(2,"0")}:${Vh.toString().padStart(2,"0")}`
    }

    function nh(hh) {
      return Number.isInteger(hh) || xh.includes(hh) ? `${Math.round(hh)}\xd7` : `${hh.toFixed(1)}\xd7`
    }

    function oh(hh, bh) {
      const Bh = xh.indexOf(hh);
      if (-1 !== Bh) return "in" === bh ? xh[Math.min(Bh + 1, xh.length - 1)] : xh[Math.max(Bh - 1, 0)];
      if ("in" === bh) {
        for (const bh of xh)
          if (bh >= hh) return bh;
        return hh
      }
      for (let Vh = xh.length - 1; Vh >= 0; Vh--)
        if (xh[Vh] <= hh) return xh[Vh];
      return xh[0]
    }

    function Wh(hh, bh) {
      const Bh = bh.getBoundingClientRect();
      if (Bh.width <= 0) return 0;
      const xh = (hh - Bh.left) / Bh.width * 100;
      return Math.max(0, Math.min(100, xh))
    }

    function Th(hh, bh) {
      return bh <= 0 ? 0 : hh / bh * 100
    }

    function Hh(hh, bh, Bh) {
      const xh = [];
      let Vh = Math.ceil(hh / Bh) * Bh;
      for (; Vh <= bh;) xh.push(Vh), Vh += Bh;
      return xh
    }

    function th(hh, bh) {
      return null !== hh && null !== bh && hh.inTick === bh.inTick && hh.outTick === bh.outTick
    }

    function fh(hh, bh, Bh, xh) {
      const Vh = null !== Bh && (hh < Bh.inTick || hh > Bh.outTick),
        kh = th(Bh, xh);
      return {
        pW: Math.max(0, hh - 3 * bh),
        clearMark: Vh && kh,
        pastMark: Vh && !kh
      }
    }
  },
  10698: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Hh,
      g: () => fh,
      h: () => th,
      l: () => Xh
    });
    var xh = Bh(52),
      Vh = Bh(2639),
      kh = Bh(10701),
      Oh = Bh(10706),
      vh = Bh(133);
    const Zh = "Someone";
    class Rh {
      constructor(hh, bh) {
        this.found = hh, this.scope = bh, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = hh.me, this.myTeam = null === hh.me ? void 0 : hh.teams.get(hh.me), this.subject = hh.ownRecording || "me" === bh ? hh.me : null
      }
      shows(hh) {
        const {
          me: bh,
          myTeam: Bh
        } = this, xh = "me" === this.scope;
        switch (hh.kind) {
          case "kill":
            return !xh || hh.killer === bh || hh.victim === bh;
          case "death":
            return !xh || hh.victim === bh;
          case "bed":
            return !xh || hh.breaker === bh || hh.team === Bh;
          case "feed":
            return !xh || hh.actor === bh || hh.targetId === bh;
          case "armour":
            return !xh && !this.found.ownRecording || hh.player === bh;
          case "upgrade":
            return !xh && !this.found.ownRecording || hh.team === Bh
        }
      }
      marker(hh) {
        const {
          subject: bh
        } = this, Bh = null === bh ? void 0 : this.myTeam;
        switch (hh.kind) {
          case "kill": {
            const Bh = hh.streak > 0 ? ` \xb7 ${hh.streak} kill streak` : "",
              xh = `${hh.finalKill?"Final kill: ":""}${this.name(hh.killer)} eliminated ${this.name(hh.victim,"you")}${Bh}`;
            if (hh.victim === bh) return {
              pW: hh.pW,
              icon: "skull",
              tone: "bad",
              label: xh
            };
            const Vh = hh.finalKill ? "star" : hh.streak > 0 ? "fire" : "swords";
            return {
              pW: hh.pW,
              icon: Vh,
              tone: hh.killer === bh ? "good" : "neutral",
              label: xh
            }
          }
          case "death":
            return {
              pW: hh.pW, icon: "skull", tone: hh.victim === bh ? "bad" : "neutral", label: `${this.name(hh.victim)} died`
            };
          case "bed": {
            var xh;
            const Vh = null === hh.breaker ? null !== (xh = hh.breakerName) && void 0 !== xh ? xh : "Something" : this.name(hh.breaker),
              kh = hh.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,vh.w)(hh.team)} bed`,
              Oh = hh.team === Bh ? "bad" : hh.breaker === bh && null !== bh ? "good" : "neutral";
            return {
              pW: hh.pW,
              icon: "hammer",
              tone: Oh,
              label: `${Vh} broke ${kh}`
            }
          }
          case "feed": {
            const bh = null === hh.targetId ? hh.targetName : this.name(hh.targetId, "you"),
              Bh = null === bh ? "" : ` \u2192 ${bh}`,
              xh = "" === hh.withItem ? "" : ` (${hh.withItem})`;
            return {
              pW: hh.pW,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(hh.actor)}${Bh}${xh}`
            }
          }
          case "armour":
            return {
              pW: hh.pW, icon: "shield", tone: hh.player === bh ? "good" : "neutral", label: `${this.name(hh.player)} got ${hh.material} armour`
            };
          case "upgrade": {
            const bh = hh.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,vh.w)(hh.team)} team`;
            return {
              pW: hh.pW,
              icon: "angles-up",
              tone: hh.team === Bh ? "good" : "neutral",
              label: `${bh} upgraded armour to ${hh.tier}`
            }
          }
        }
      }
      name(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return hh === this.me && this.found.ownRecording ? bh : this.found.names.get(hh) || Zh
      }
    }
    var nh = Bh(1587);
    var oh = Bh(10715);
    const Wh = new class {
      constructor(hh, bh, Bh) {
        this.scan = hh, this.replayId = bh, this.playbackMark = Bh, this.listeners = new nh.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(hh, bh) {
        var Bh, xh;
        let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kh = ++this.opens;
        this.opening.add(kh), this.crop = null;
        const Oh = this.startScan(hh, kh, Vh);
        try {
          await bh()
        } catch (nh) {
          var vh;
          throw this.opening.delete(kh), null === (vh = this.scanning.get(kh)) || void 0 === vh || vh.abort(), this.showSettled(), nh
        }
        this.opening.delete(kh);
        const Zh = this.replayId(),
          Rh = this.playbackMark();
        null !== Zh && kh > (null !== (Bh = null === (xh = this.settled) || void 0 === xh ? void 0 : xh.open) && void 0 !== Bh ? Bh : this.shownOpen) && (this.settled = {
          open: kh,
          replayId: Zh,
          scan: Oh,
          openedMark: Rh
        }), this.showSettled()
      }
      noteCrop(hh, bh, Bh) {
        var xh;
        const Vh = (null === (xh = this.shown) || void 0 === xh ? void 0 : xh.replayId) === hh ? this.shown : null;
        this.crop = Vh && {
          fromId: hh,
          scan: Vh.scan,
          crops: [...Vh.crops, {
            start: bh,
            end: Bh
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(hh) {
        const {
          crop: bh
        } = this;
        null !== bh && null !== hh && hh !== bh.fromId && (this.crop = null, this.show(hh, bh.scan, bh.crops, null))
      }
      momentsFor(hh) {
        return null !== this.shown && this.shown.replayId === hh ? this.shown.moments : null
      }
      scopeFor(hh) {
        return null !== this.shown && this.shown.replayId === hh ? this.shown.scan.scope : null
      }
      openedMarkFor(hh) {
        return null !== this.shown && this.shown.replayId === hh ? this.shown.openedMark : null
      }
      followedFor(hh) {
        var bh;
        if (null === this.shown || this.shown.replayId !== hh) return null;
        const {
          crops: Bh,
          scan: xh
        } = this.shown;
        return 0 === Bh.length || !0 === (null === (bh = xh.followed) || void 0 === bh ? void 0 : bh.whole) ? xh.followed : null
      }
      chooseScope(hh, bh) {
        var Bh;
        (null === (Bh = this.shown) || void 0 === Bh ? void 0 : Bh.replayId) === hh && (this.shown.scan.scope = bh, this.changed())
      }
      subscribe(hh) {
        return this.listeners.add(hh)
      }
      startScan(hh, bh, Bh) {
        const xh = {
            found: null,
            scope: null,
            followed: Bh
          },
          Vh = new AbortController;
        return this.scanning.set(bh, Vh), this.scan(hh, Vh.signal).then((hh => {
          var bh;
          xh.found = hh, (null === (bh = this.shown) || void 0 === bh ? void 0 : bh.scan) === xh && this.show(this.shown.replayId, xh, this.shown.crops, this.shown.openedMark)
        }), (hh => {
          console.error(hh)
        })).finally((() => {
          this.scanning.delete(bh)
        })), xh
      }
      showSettled() {
        const {
          settled: hh
        } = this;
        if (null !== hh && ![...this.opening].some((bh => bh > hh.open)) && (this.settled = null, this.replayId() === hh.replayId)) {
          for (const [bh, Bh] of this.scanning) bh < hh.open && Bh.abort();
          this.shownOpen = hh.open, this.show(hh.replayId, hh.scan, [], hh.openedMark)
        }
      }
      show(hh, bh, Bh, xh) {
        const Vh = bh.found && Bh.reduce(((hh, bh) => function(hh, bh, Bh) {
          const xh = hh.moments.filter((hh => hh.pW >= bh && hh.pW <= Bh)).map((hh => ({
            ...hh,
            pW: hh.pW - bh
          })));
          return {
            ...hh,
            moments: xh
          }
        }(hh, bh.start, bh.end)), bh.found);
        this.shown = {
          replayId: hh,
          scan: bh,
          crops: Bh,
          moments: Vh,
          openedMark: xh
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((hh => {
          hh()
        }))
      }
    }((async function(hh, bh) {
      var xh;
      if (hh.byteLength > (null !== (xh = (0, kh.d)().maxBytes) && void 0 !== xh ? xh : 1 / 0)) return null;
      const Vh = hh.slice(),
        Oh = await Bh.e(303).then((() => Bh(44315)));
      if (bh.aborted) return null;
      const vh = new Oh.default;
      return new Promise(((hh, Bh) => {
        bh.addEventListener("abort", (() => {
          vh.terminate(), hh(null)
        })), vh.onmessage = bh => {
          vh.terminate(), hh(bh.data)
        }, vh.onerror = hh => {
          vh.terminate(), Bh(new Error(`Reading the replay's moments failed: ${hh.message}`))
        }, vh.postMessage(Vh, [Vh.buffer])
      }))
    }), (() => {
      var hh, bh;
      return null !== (hh = null === (bh = Vh.gameBridge.latest("replay")) || void 0 === bh ? void 0 : bh.id) && void 0 !== hh ? hh : null
    }), (() => {
      var hh, bh;
      return null !== (hh = null === (bh = Vh.gameBridge.latest("replayEdits")) || void 0 === bh ? void 0 : bh.playbackMark) && void 0 !== hh ? hh : null
    }));
    let Th = !1;

    function Hh() {
      return Th
    }
    async function th(hh, bh) {
      const Bh = Th;
      Th = void 0 !== bh.matchKey;
      try {
        await Wh.open(hh, (() => (0, kh.d)().open(hh, bh)), (0, Oh.c)(hh, bh))
      } catch (xh) {
        throw Th = Bh, xh
      }
    }

    function fh(hh, bh, Bh) {
      Wh.noteCrop(hh, bh, Bh)
    }

    function Xh(hh, bh) {
      const [, Bh] = (0, xh.useReducer)((hh => hh + 1), 0);
      (0, xh.useEffect)((() => (Bh(), Wh.subscribe(Bh))), []), (0, xh.useEffect)((() => {
        Wh.noteReplayId(hh)
      }), [hh]);
      const Vh = Wh.momentsFor(hh),
        kh = Wh.openedMarkFor(hh),
        Oh = Wh.followedFor(hh),
        vh = (0, xh.useMemo)((() => null === Vh ? null : function(hh, bh, Bh, xh) {
          return null !== bh && hh.names.has(bh.Lx) && (bh.whole || null === xh || (0, oh.u)(Bh, xh)) ? {
            ...hh,
            me: bh.Lx
          } : hh
        }(Vh, Oh, bh, kh)), [Vh, Oh, bh, kh]),
        nh = Wh.scopeFor(hh),
        Th = null === vh || null === vh.me ? "all" : null !== nh && void 0 !== nh ? nh : vh.ownRecording ? "me" : "all",
        Hh = (0, xh.useMemo)((() => null === vh ? [] : function(hh, bh) {
          const Bh = new Rh(hh, null === hh.me ? "all" : bh);
          return hh.moments.filter((hh => Bh.shows(hh))).map((hh => Bh.marker(hh)))
        }(vh, Th)), [vh, Th]),
        th = (0, xh.useCallback)((bh => {
          null !== hh && Wh.chooseScope(hh, bh)
        }), [hh]);
      return (0, xh.useMemo)((() => {
        if (null === vh || 0 === vh.moments.length) return null;
        const hh = null === vh.me ? null : vh.ownRecording ? "Me" : vh.names.get(vh.me) || Zh,
          bh = vh.ownRecording ? null : kh;
        return {
          markers: Hh,
          followed: hh,
          scope: Th,
          onScopeChange: th,
          gameMark: bh
        }
      }), [vh, Hh, th, kh, Th])
    }
  },
  10680: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => wh,
      e: () => Hh,
      h: () => th,
      j: () => fh
    });
    var xh = Bh(2639),
      Vh = Bh(2678),
      kh = Bh(10686),
      Oh = Bh(10688),
      vh = Bh(7089),
      Zh = Bh(10698),
      Rh = Bh(10719),
      nh = Bh(10731),
      oh = Bh(2129);
    let Wh = !1;
    const Th = new Set;

    function Hh(hh) {
      return Th.has(hh)
    }
    async function th(hh, bh) {
      const Bh = await (0, kh.c)(hh).catch((bh => {
          throw bh instanceof Error && bh.message === Oh.d.matchNotKept.text && Th.add(hh), bh
        })),
        {
          followEntityId: xh
        } = bh;
      await mh(null === xh ? Bh : {
        bytes: Bh.bytes,
        source: {
          ...Bh.source,
          followEntityId: xh
        }
      }, {
        fromStart: "start" === bh.from
      })
    }
    async function fh(hh, bh) {
      if (!Wh && Xh(hh)) {
        Wh = !0;
        try {
          if (!await (0, Rh.c)() || !Xh(hh)) return;
          const xh = await (0, kh.c)(hh).catch((bh => {
            var Bh;
            bh instanceof Error && bh.message === Oh.d.matchNotKept.text && (Th.add(hh), (null === (Bh = Vh.c.values.matchReplay) || void 0 === Bh ? void 0 : Bh.key) === hh && Vh.c.apply({
              matchReplay: null
            }));
            throw bh
          }));
          if (!Xh(hh)) return;
          (0, oh.k)();
          const {
            pathname: vh,
            search: Zh
          } = window.location;
          vh.startsWith("/play/") && (0, nh.k)(vh + Zh);
          try {
            await mh({
              bytes: xh.bytes,
              source: {
                ...xh.source,
                followEntityId: bh
              }
            }, {
              fromStart: !1
            })
          } catch (Bh) {
            throw Kh() && (0, nh.k)("/"), Bh
          }
        } finally {
          Wh = !1
        }
      }
    }

    function Xh(hh) {
      var bh;
      return (null === (bh = Vh.c.values.matchReplay) || void 0 === bh ? void 0 : bh.key) === hh && Kh() && !(0, vh.d)()
    }

    function Kh() {
      const {
        websocketUrl: hh,
        replay: bh
      } = xh.gameBridge.latest("connectedGame");
      return null !== hh && !bh
    }
    async function mh(hh, bh) {
      let {
        fromStart: Bh
      } = bh;
      await lh({
        bytes: hh.bytes,
        source: Bh ? {
          ...hh.source,
          fromStart: Bh
        } : hh.source
      }), xh.gameBridge.send("setReplayPlaying", !0)
    }
    async function wh(hh) {
      await lh(hh);
      const {
        fromStart: bh,
        followEntityId: Bh,
        matchKey: Vh
      } = hh.source;
      !0 !== bh && null === (null !== Bh && void 0 !== Bh ? Bh : null) && void 0 === Vh || xh.gameBridge.send("setReplayPlaying", !0)
    }
    async function lh(hh) {
      let {
        bytes: bh,
        source: Bh
      } = hh;
      (0, vh.g)(!0), await (0, Zh.h)(bh, Bh), !0 === Bh.fromStart && xh.gameBridge.send("playReplayFromStart", null)
    }
  },
  10686: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      e: () => Hh,
      h: () => Th,
      l: () => oh,
      o: () => Wh
    });
    var xh = Bh(10690),
      Vh = Bh(395),
      kh = Bh(1965),
      Oh = Bh(93),
      vh = Bh(1391),
      Zh = Bh(10688);
    const Rh = "~potg",
      nh = "~start";

    function oh(hh, bh) {
      const {
        from: Bh,
        followEntityId: Vh
      } = bh, kh = null !== Vh && xh.e.test(Vh) ? `~${Vh}` : "";
      return "start" === Bh ? "" === kh ? hh : `${hh}${nh}${kh}` : `${hh}${Rh}${kh}`
    }

    function Wh() {
      const hh = Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM);
      return null === hh ? null : (Oh.currentUrl.removeSearchParam(Oh.MATCH_REPLAY_PARAM), function(hh) {
        const bh = hh.includes(nh),
          Bh = bh ? nh : Rh,
          Vh = hh.indexOf(Bh),
          kh = Vh < 0 ? hh : hh.slice(0, Vh);
        if (!(0, xh.k)(kh)) return null;
        if (Vh < 0) return {
          key: kh,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const Oh = hh.slice(Vh + Bh.length);
        return "" === Oh || Oh.startsWith("~") ? {
          key: kh,
          start: {
            from: bh ? "start" : "playOfTheGame",
            followEntityId: xh.e.test(Oh.slice(1)) ? Oh.slice(1) : null
          }
        } : null
      }(hh))
    }

    function Th() {
      return Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM)
    }

    function Hh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th();
      if (null === bh) return hh;
      const Bh = new URL(hh, window.location.origin);
      return Bh.searchParams.set(Oh.MATCH_REPLAY_PARAM, bh), Bh.pathname + Bh.search + Bh.hash
    }
    async function th(hh) {
      (0, Zh.j)(Zh.d.matchDownloading);
      try {
        return {
          bytes: await kh.c.getMatchReplay(await vh.userContextManager.getCurrentUserContext(), hh),
          source: {
            fileName: hh.slice(hh.lastIndexOf("/") + 1),
            matchKey: hh
          }
        }
      } catch (bh) {
        const hh = bh instanceof Vh.d && 435 === bh.httpCode && (0, xh.j)(bh.responseBody) ? Zh.d.matchNotKept : Zh.d.matchDownloadFailed;
        throw new Error(hh.text, {
          cause: bh
        })
      } finally {
        (0, Zh.h)(Zh.d.matchDownloading)
      }
    }
  },
  10706: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      f: () => vh
    });
    var xh = Bh(10690);
    const Vh = (new TextEncoder).encode("BLXFOLLO"),
      kh = "w",
      Oh = "m";

    function vh(hh, bh) {
      if (null === bh || !xh.e.test(bh.Lx)) return hh;
      const Bh = (new TextEncoder).encode(`${bh.whole?kh:Oh}${bh.Lx}`),
        vh = new Uint8Array(hh.length + Bh.length + 1 + Vh.length);
      return vh.set(hh), vh.set(Bh, hh.length), vh[hh.length + Bh.length] = Bh.length, vh.set(Vh, hh.length + Bh.length + 1), vh
    }

    function Zh(hh, bh) {
      var Bh;
      const vh = null !== (Bh = bh.followEntityId) && void 0 !== Bh ? Bh : null;
      return null !== vh ? {
        Lx: vh,
        whole: !0 === bh.fromStart
      } : void 0 === bh.matchKey ? function(hh) {
        const bh = hh.length - Vh.length - 1,
          Bh = Vh.every(((Bh, xh) => hh[bh + 1 + xh] === Bh));
        if (bh < 0 || !Bh || hh[bh] > bh) return null;
        const vh = (new TextDecoder).decode(hh.subarray(bh - hh[bh], bh)),
          Zh = vh.slice(1);
        return vh[0] !== kh && vh[0] !== Oh || !xh.e.test(Zh) ? null : {
          Lx: Zh,
          whole: vh[0] === kh
        }
      }(hh) : null
    }
  },
  10731: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      h: () => kh,
      k: () => Vh
    });
    let xh = "/";

    function Vh(hh) {
      xh = hh
    }

    function kh() {
      return xh
    }
    let Oh = !1;
    async function vh(hh, bh) {
      if (!Oh) {
        Oh = !0;
        try {
          const [{
            reloadBloxd: xh
          }, {
            NotificationProvider: Vh
          }] = await Promise.all([Promise.resolve().then((() => Bh(2374))), Promise.resolve().then((() => Bh(1804)))]);
          if (!hh || !0 === await Vh.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void xh(bh)
        } catch (xh) {
          console.error("Leaving the replay failed", xh)
        }
        Oh = !1
      }
    }
  },
  10722: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      d: () => Oh
    });
    var xh = Bh(2639),
      Vh = Bh(1804);
    async function kh(hh) {
      return !0 === await Vh.NotificationProvider.showPromptPopup({
        title: hh,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Oh(hh) {
      return null === xh.gameBridge.latest("connectedGame").websocketUrl || kh(hh)
    }
  },
  10690: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      g: () => Oh,
      j: () => Vh,
      k: () => Wh
    });
    const xh = {
      reason: "matchNotKept"
    };

    function Vh(hh) {
      return "object" === typeof hh && null !== hh && hh.reason === xh.reason
    }
    const kh = "replays/m/",
      Oh = 7776e6,
      vh = "A-Za-z0-9_",
      Zh = new RegExp(`^${kh.replace(/\//g,"\\/")}\\d{8}\\/[${vh}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Rh(hh) {
      return "string" === typeof hh && Zh.test(hh)
    }
    const nh = /^[0-9A-Za-z_-]{1,24}$/;
    const oh = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Zh.source})|(${oh.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function Wh(hh) {
      return Rh(hh) || function(hh) {
        return "string" === typeof hh && oh.test(hh)
      }(hh)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);