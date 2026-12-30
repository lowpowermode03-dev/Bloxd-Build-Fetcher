export const id = 191;
export const ids = [191];
export const modules = {
  11029: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(11036);

    function aK() {
      return (0, pK.e)("Leave current game and play recording?")
    }
  },
  11020: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => tK,
      G: () => sK,
      I: () => rK,
      J: () => RK,
      K: () => UK,
      M: () => VK,
      e: () => aK,
      h: () => pK,
      l: () => AK,
      m: () => XK,
      p: () => QK,
      t: () => WK,
      v: () => vK,
      z: () => jK
    });
    const pK = [1, 2, 4, 8, 16, 32, 64],
      aK = 5;

    function AK(KK, wK) {
      return Math.max(0, Math.min(KK, wK))
    }

    function XK(KK) {
      const wK = KK.maxTick + 1,
        iK = Math.max(1, Math.ceil(wK / KK.zoomLevel)),
        pK = Math.floor(iK / 2);
      let aK = KK.centerTick - pK;
      aK = Math.max(0, Math.min(aK, KK.maxTick - iK + 1));
      return {
        viewStart: aK,
        viewEnd: Math.min(KK.maxTick, aK + iK - 1)
      }
    }

    function VK(KK, wK, iK) {
      return iK <= wK ? 0 : (KK - wK) / (iK - wK) * 100
    }

    function rK(KK, wK, iK) {
      const pK = iK - wK;
      return Math.round(wK + KK / 100 * pK)
    }

    function QK(KK, wK) {
      const iK = Math.floor(KK / wK / 60),
        pK = Math.floor(KK / wK % 60),
        aK = KK % wK;
      return `${iK.toString().padStart(2,"0")}:${pK.toString().padStart(2,"0")}:${aK.toString().padStart(2,"0")}`
    }

    function WK(KK) {
      return Number.isInteger(KK) || pK.includes(KK) ? `${Math.round(KK)}\xd7` : `${KK.toFixed(1)}\xd7`
    }

    function UK(KK, wK) {
      const iK = pK.indexOf(KK);
      if (-1 !== iK) return "in" === wK ? pK[Math.min(iK + 1, pK.length - 1)] : pK[Math.max(iK - 1, 0)];
      if ("in" === wK) {
        for (const wK of pK)
          if (wK >= KK) return wK;
        return KK
      }
      for (let aK = pK.length - 1; aK >= 0; aK--)
        if (pK[aK] <= KK) return pK[aK];
      return pK[0]
    }

    function vK(KK, wK) {
      const iK = wK.getBoundingClientRect();
      if (iK.width <= 0) return 0;
      const pK = (KK - iK.left) / iK.width * 100;
      return Math.max(0, Math.min(100, pK))
    }

    function sK(KK, wK) {
      return wK <= 0 ? 0 : KK / wK * 100
    }

    function jK(KK, wK, iK) {
      const pK = [];
      let aK = Math.ceil(KK / iK) * iK;
      for (; aK <= wK;) pK.push(aK), aK += iK;
      return pK
    }

    function tK(KK, wK) {
      return null !== KK && null !== wK && KK.inTick === wK.inTick && KK.outTick === wK.outTick
    }

    function RK(KK, wK, iK, pK) {
      const aK = null !== iK && (KK < iK.inTick || KK > iK.outTick),
        AK = tK(iK, pK);
      return {
        wv: Math.max(0, KK - 3 * wK),
        clearMark: aK && AK,
        pastMark: aK && !AK
      }
    }
  },
  11007: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => jK,
      c: () => RK,
      f: () => tK,
      h: () => cK
    });
    var pK = iK(59),
      aK = iK(2742),
      AK = iK(11011),
      XK = iK(11017),
      VK = iK(146);
    const rK = "Someone";
    class QK {
      constructor(KK, wK) {
        this.found = KK, this.scope = wK, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = KK.me, this.myTeam = null === KK.me ? void 0 : KK.teams.get(KK.me), this.subject = KK.ownRecording || "me" === wK ? KK.me : null
      }
      shows(KK) {
        const {
          me: wK,
          myTeam: iK
        } = this, pK = "me" === this.scope;
        switch (KK.kind) {
          case "kill":
            return !pK || KK.killer === wK || KK.victim === wK;
          case "death":
            return !pK || KK.victim === wK;
          case "bed":
            return !pK || KK.breaker === wK || KK.team === iK;
          case "feed":
            return !pK || KK.actor === wK || KK.targetId === wK;
          case "armour":
            return !pK && !this.found.ownRecording || KK.player === wK;
          case "upgrade":
            return !pK && !this.found.ownRecording || KK.team === iK
        }
      }
      marker(KK) {
        const {
          subject: wK
        } = this, iK = null === wK ? void 0 : this.myTeam;
        switch (KK.kind) {
          case "kill": {
            const iK = KK.streak > 0 ? ` \xb7 ${KK.streak} kill streak` : "",
              pK = `${KK.finalKill?"Final kill: ":""}${this.name(KK.killer)} eliminated ${this.name(KK.victim,"you")}${iK}`;
            if (KK.victim === wK) return {
              wv: KK.wv,
              icon: "skull",
              tone: "bad",
              label: pK
            };
            const aK = KK.finalKill ? "star" : KK.streak > 0 ? "fire" : "swords";
            return {
              wv: KK.wv,
              icon: aK,
              tone: KK.killer === wK ? "good" : "neutral",
              label: pK
            }
          }
          case "death":
            return {
              wv: KK.wv, icon: "skull", tone: KK.victim === wK ? "bad" : "neutral", label: `${this.name(KK.victim)} died`
            };
          case "bed": {
            var pK;
            const aK = null === KK.breaker ? null !== (pK = KK.breakerName) && void 0 !== pK ? pK : "Something" : this.name(KK.breaker),
              AK = KK.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,VK.y)(KK.team)} bed`,
              XK = KK.team === iK ? "bad" : KK.breaker === wK && null !== wK ? "good" : "neutral";
            return {
              wv: KK.wv,
              icon: "hammer",
              tone: XK,
              label: `${aK} broke ${AK}`
            }
          }
          case "feed": {
            const wK = null === KK.targetId ? KK.targetName : this.name(KK.targetId, "you"),
              iK = null === wK ? "" : ` \u2192 ${wK}`,
              pK = "" === KK.withItem ? "" : ` (${KK.withItem})`;
            return {
              wv: KK.wv,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(KK.actor)}${iK}${pK}`
            }
          }
          case "armour":
            return {
              wv: KK.wv, icon: "shield", tone: KK.player === wK ? "good" : "neutral", label: `${this.name(KK.player)} got ${KK.material} armour`
            };
          case "upgrade": {
            const wK = KK.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,VK.y)(KK.team)} team`;
            return {
              wv: KK.wv,
              icon: "angles-up",
              tone: KK.team === iK ? "good" : "neutral",
              label: `${wK} upgraded armour to ${KK.tier}`
            }
          }
        }
      }
      name(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return KK === this.me && this.found.ownRecording ? wK : this.found.names.get(KK) || rK
      }
    }
    var WK = iK(1612);
    var UK = iK(11020);
    const vK = new class {
      constructor(KK, wK, iK) {
        this.scan = KK, this.replayId = wK, this.playbackMark = iK, this.listeners = new WK.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(KK, wK) {
        var iK, pK;
        let aK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const AK = ++this.opens;
        this.opening.add(AK), this.crop = null;
        const XK = this.startScan(KK, AK, aK);
        try {
          await wK()
        } catch (WK) {
          var VK;
          throw this.opening.delete(AK), null === (VK = this.scanning.get(AK)) || void 0 === VK || VK.abort(), this.showSettled(), WK
        }
        this.opening.delete(AK);
        const rK = this.replayId(),
          QK = this.playbackMark();
        null !== rK && AK > (null !== (iK = null === (pK = this.settled) || void 0 === pK ? void 0 : pK.open) && void 0 !== iK ? iK : this.shownOpen) && (this.settled = {
          open: AK,
          replayId: rK,
          scan: XK,
          openedMark: QK
        }), this.showSettled()
      }
      noteCrop(KK, wK, iK) {
        var pK;
        const aK = (null === (pK = this.shown) || void 0 === pK ? void 0 : pK.replayId) === KK ? this.shown : null;
        this.crop = aK && {
          fromId: KK,
          scan: aK.scan,
          crops: [...aK.crops, {
            start: wK,
            end: iK
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(KK) {
        const {
          crop: wK
        } = this;
        null !== wK && null !== KK && KK !== wK.fromId && (this.crop = null, this.show(KK, wK.scan, wK.crops, null))
      }
      momentsFor(KK) {
        return null !== this.shown && this.shown.replayId === KK ? this.shown.moments : null
      }
      scopeFor(KK) {
        return null !== this.shown && this.shown.replayId === KK ? this.shown.scan.scope : null
      }
      openedMarkFor(KK) {
        return null !== this.shown && this.shown.replayId === KK ? this.shown.openedMark : null
      }
      followedFor(KK) {
        var wK;
        if (null === this.shown || this.shown.replayId !== KK) return null;
        const {
          crops: iK,
          scan: pK
        } = this.shown;
        return 0 === iK.length || !0 === (null === (wK = pK.followed) || void 0 === wK ? void 0 : wK.whole) ? pK.followed : null
      }
      chooseScope(KK, wK) {
        var iK;
        (null === (iK = this.shown) || void 0 === iK ? void 0 : iK.replayId) === KK && (this.shown.scan.scope = wK, this.changed())
      }
      subscribe(KK) {
        return this.listeners.add(KK)
      }
      startScan(KK, wK, iK) {
        const pK = {
            found: null,
            scope: null,
            followed: iK
          },
          aK = new AbortController;
        return this.scanning.set(wK, aK), this.scan(KK, aK.signal).then((KK => {
          var wK;
          pK.found = KK, (null === (wK = this.shown) || void 0 === wK ? void 0 : wK.scan) === pK && this.show(this.shown.replayId, pK, this.shown.crops, this.shown.openedMark)
        }), (KK => {
          console.error(KK)
        })).finally((() => {
          this.scanning.delete(wK)
        })), pK
      }
      showSettled() {
        const {
          settled: KK
        } = this;
        if (null !== KK && ![...this.opening].some((wK => wK > KK.open)) && (this.settled = null, this.replayId() === KK.replayId)) {
          for (const [wK, iK] of this.scanning) wK < KK.open && iK.abort();
          this.shownOpen = KK.open, this.show(KK.replayId, KK.scan, [], KK.openedMark)
        }
      }
      show(KK, wK, iK, pK) {
        const aK = wK.found && iK.reduce(((KK, wK) => function(KK, wK, iK) {
          const pK = KK.moments.filter((KK => KK.wv >= wK && KK.wv <= iK)).map((KK => ({
            ...KK,
            wv: KK.wv - wK
          })));
          return {
            ...KK,
            moments: pK
          }
        }(KK, wK.start, wK.end)), wK.found);
        this.shown = {
          replayId: KK,
          scan: wK,
          crops: iK,
          moments: aK,
          openedMark: pK
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((KK => {
          KK()
        }))
      }
    }((async function(KK, wK) {
      var pK;
      if (KK.byteLength > (null !== (pK = (0, AK.b)().maxBytes) && void 0 !== pK ? pK : 1 / 0)) return null;
      const aK = KK.slice(),
        XK = await iK.e(303).then((() => iK(44334)));
      if (wK.aborted) return null;
      const VK = new XK.default;
      return new Promise(((KK, iK) => {
        wK.addEventListener("abort", (() => {
          VK.terminate(), KK(null)
        })), VK.onmessage = wK => {
          VK.terminate(), KK(wK.data)
        }, VK.onerror = KK => {
          VK.terminate(), iK(new Error(`Reading the replay's moments failed: ${KK.message}`))
        }, VK.postMessage(aK, [aK.buffer])
      }))
    }), (() => {
      var KK, wK;
      return null !== (KK = null === (wK = aK.gameBridge.latest("replay")) || void 0 === wK ? void 0 : wK.id) && void 0 !== KK ? KK : null
    }), (() => {
      var KK, wK;
      return null !== (KK = null === (wK = aK.gameBridge.latest("replayEdits")) || void 0 === wK ? void 0 : wK.playbackMark) && void 0 !== KK ? KK : null
    }));
    let sK = !1;

    function jK() {
      return sK
    }
    async function tK(KK, wK) {
      const iK = sK;
      sK = void 0 !== wK.matchKey;
      try {
        await vK.open(KK, (() => (0, AK.b)().open(KK, wK)), (0, XK.b)(KK, wK))
      } catch (pK) {
        throw sK = iK, pK
      }
    }

    function RK(KK, wK, iK) {
      vK.noteCrop(KK, wK, iK)
    }

    function cK(KK, wK) {
      const [, iK] = (0, pK.useReducer)((KK => KK + 1), 0);
      (0, pK.useEffect)((() => (iK(), vK.subscribe(iK))), []), (0, pK.useEffect)((() => {
        vK.noteReplayId(KK)
      }), [KK]);
      const aK = vK.momentsFor(KK),
        AK = vK.openedMarkFor(KK),
        XK = vK.followedFor(KK),
        VK = (0, pK.useMemo)((() => null === aK ? null : function(KK, wK, iK, pK) {
          return null !== wK && KK.names.has(wK.Lp) && (wK.whole || null === pK || (0, UK.C)(iK, pK)) ? {
            ...KK,
            me: wK.Lp
          } : KK
        }(aK, XK, wK, AK)), [aK, XK, wK, AK]),
        WK = vK.scopeFor(KK),
        sK = null === VK || null === VK.me ? "all" : null !== WK && void 0 !== WK ? WK : VK.ownRecording ? "me" : "all",
        jK = (0, pK.useMemo)((() => null === VK ? [] : function(KK, wK) {
          const iK = new QK(KK, null === KK.me ? "all" : wK);
          return KK.moments.filter((KK => iK.shows(KK))).map((KK => iK.marker(KK)))
        }(VK, sK)), [VK, sK]),
        tK = (0, pK.useCallback)((wK => {
          null !== KK && vK.chooseScope(KK, wK)
        }), [KK]);
      return (0, pK.useMemo)((() => {
        if (null === VK || 0 === VK.moments.length) return null;
        const KK = null === VK.me ? null : VK.ownRecording ? "Me" : VK.names.get(VK.me) || rK,
          wK = VK.ownRecording ? null : AK;
        return {
          markers: jK,
          followed: KK,
          scope: sK,
          onScopeChange: tK,
          gameMark: wK
        }
      }), [VK, jK, tK, AK, sK])
    }
  },
  10985: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => YK,
      g: () => jK,
      k: () => tK,
      l: () => RK
    });
    var pK = iK(2742),
      aK = iK(2765),
      AK = iK(10993),
      XK = iK(11001),
      VK = iK(7251),
      rK = iK(11007),
      QK = iK(11029),
      WK = iK(11045),
      UK = iK(2190);
    let vK = !1;
    const sK = new Set;

    function jK(KK) {
      return sK.has(KK)
    }
    async function tK(KK, wK) {
      const iK = await (0, AK.b)(KK).catch((wK => {
          throw wK instanceof Error && wK.message === XK.d.matchNotKept.text && sK.add(KK), wK
        })),
        {
          followEntityId: pK
        } = wK;
      await uK(null === pK ? iK : {
        bytes: iK.bytes,
        source: {
          ...iK.source,
          followEntityId: pK
        }
      }, {
        fromStart: "start" === wK.from
      })
    }
    async function RK(KK, wK) {
      if (!vK && cK(KK)) {
        vK = !0;
        try {
          if (!await (0, QK.c)() || !cK(KK)) return;
          const pK = await (0, AK.b)(KK).catch((wK => {
            var iK;
            wK instanceof Error && wK.message === XK.d.matchNotKept.text && (sK.add(KK), (null === (iK = aK.e.values.matchReplay) || void 0 === iK ? void 0 : iK.key) === KK && aK.e.apply({
              matchReplay: null
            }));
            throw wK
          }));
          if (!cK(KK)) return;
          (0, UK.g)();
          const {
            pathname: VK,
            search: rK
          } = window.location;
          VK.startsWith("/play/") && (0, WK.g)(VK + rK);
          try {
            await uK({
              bytes: pK.bytes,
              source: {
                ...pK.source,
                followEntityId: wK
              }
            }, {
              fromStart: !1
            })
          } catch (iK) {
            throw PK() && (0, WK.g)("/"), iK
          }
        } finally {
          vK = !1
        }
      }
    }

    function cK(KK) {
      var wK;
      return (null === (wK = aK.e.values.matchReplay) || void 0 === wK ? void 0 : wK.key) === KK && PK() && !(0, VK.e)()
    }

    function PK() {
      const {
        websocketUrl: KK,
        replay: wK
      } = pK.gameBridge.latest("connectedGame");
      return null !== KK && !wK
    }
    async function uK(KK, wK) {
      let {
        fromStart: iK
      } = wK;
      await qK({
        bytes: KK.bytes,
        source: iK ? {
          ...KK.source,
          fromStart: iK
        } : KK.source
      }), pK.gameBridge.send("setReplayPlaying", !0)
    }
    async function YK(KK) {
      await qK(KK);
      const {
        fromStart: wK,
        followEntityId: iK,
        matchKey: aK
      } = KK.source;
      !0 !== wK && null === (null !== iK && void 0 !== iK ? iK : null) && void 0 === aK || pK.gameBridge.send("setReplayPlaying", !0)
    }
    async function qK(KK) {
      let {
        bytes: wK,
        source: iK
      } = KK;
      (0, VK.h)(!0), await (0, rK.f)(wK, iK), !0 === iK.fromStart && pK.gameBridge.send("playReplayFromStart", null)
    }
  },
  10993: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => tK,
      d: () => jK,
      f: () => sK,
      h: () => UK,
      i: () => vK
    });
    var pK = iK(11004),
      aK = iK(414),
      AK = iK(2018),
      XK = iK(102),
      VK = iK(1403),
      rK = iK(11001);
    const QK = "~potg",
      WK = "~start";

    function UK(KK, wK) {
      const {
        from: iK,
        followEntityId: aK
      } = wK, AK = null !== aK && pK.d.test(aK) ? `~${aK}` : "";
      return "start" === iK ? "" === AK ? KK : `${KK}${WK}${AK}` : `${KK}${QK}${AK}`
    }

    function vK() {
      const KK = XK.currentUrl.getSearchParam(XK.MATCH_REPLAY_PARAM);
      return null === KK ? null : (XK.currentUrl.removeSearchParam(XK.MATCH_REPLAY_PARAM), function(KK) {
        const wK = KK.includes(WK),
          iK = wK ? WK : QK,
          aK = KK.indexOf(iK),
          AK = aK < 0 ? KK : KK.slice(0, aK);
        if (!(0, pK.i)(AK)) return null;
        if (aK < 0) return {
          key: AK,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const XK = KK.slice(aK + iK.length);
        return "" === XK || XK.startsWith("~") ? {
          key: AK,
          start: {
            from: wK ? "start" : "playOfTheGame",
            followEntityId: pK.d.test(XK.slice(1)) ? XK.slice(1) : null
          }
        } : null
      }(KK))
    }

    function sK() {
      return XK.currentUrl.getSearchParam(XK.MATCH_REPLAY_PARAM)
    }

    function jK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sK();
      if (null === wK) return KK;
      const iK = new URL(KK, window.location.origin);
      return iK.searchParams.set(XK.MATCH_REPLAY_PARAM, wK), iK.pathname + iK.search + iK.hash
    }
    async function tK(KK) {
      (0, rK.f)(rK.d.matchDownloading);
      try {
        return {
          bytes: await AK.e.getMatchReplay(await VK.userContextManager.getCurrentUserContext(), KK),
          source: {
            fileName: KK.slice(KK.lastIndexOf("/") + 1),
            matchKey: KK
          }
        }
      } catch (wK) {
        const KK = wK instanceof aK.b && 435 === wK.httpCode && (0, pK.g)(wK.responseBody) ? rK.d.matchNotKept : rK.d.matchDownloadFailed;
        throw new Error(KK.text, {
          cause: wK
        })
      } finally {
        (0, rK.e)(rK.d.matchDownloading)
      }
    }
  },
  11017: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      f: () => VK
    });
    var pK = iK(11004);
    const aK = (new TextEncoder).encode("BLXFOLLO"),
      AK = "w",
      XK = "m";

    function VK(KK, wK) {
      if (null === wK || !pK.d.test(wK.Lp)) return KK;
      const iK = (new TextEncoder).encode(`${wK.whole?AK:XK}${wK.Lp}`),
        VK = new Uint8Array(KK.length + iK.length + 1 + aK.length);
      return VK.set(KK), VK.set(iK, KK.length), VK[KK.length + iK.length] = iK.length, VK.set(aK, KK.length + iK.length + 1), VK
    }

    function rK(KK, wK) {
      var iK;
      const VK = null !== (iK = wK.followEntityId) && void 0 !== iK ? iK : null;
      return null !== VK ? {
        Lp: VK,
        whole: !0 === wK.fromStart
      } : void 0 === wK.matchKey ? function(KK) {
        const wK = KK.length - aK.length - 1,
          iK = aK.every(((iK, pK) => KK[wK + 1 + pK] === iK));
        if (wK < 0 || !iK || KK[wK] > wK) return null;
        const VK = (new TextDecoder).decode(KK.subarray(wK - KK[wK], wK)),
          rK = VK.slice(1);
        return VK[0] !== AK && VK[0] !== XK || !pK.d.test(rK) ? null : {
          Lp: rK,
          whole: VK[0] === AK
        }
      }(KK) : null
    }
  },
  11045: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => AK,
      g: () => aK
    });
    let pK = "/";

    function aK(KK) {
      pK = KK
    }

    function AK() {
      return pK
    }
    let XK = !1;
    async function VK(KK, wK) {
      if (!XK) {
        XK = !0;
        try {
          const [{
            reloadBloxd: pK
          }, {
            NotificationProvider: aK
          }] = await Promise.all([Promise.resolve().then((() => iK(2477))), Promise.resolve().then((() => iK(1854)))]);
          if (!KK || !0 === await aK.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void pK(wK)
        } catch (pK) {
          console.error("Leaving the replay failed", pK)
        }
        XK = !1
      }
    }
  },
  11036: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      e: () => XK
    });
    var pK = iK(2742),
      aK = iK(1854);
    async function AK(KK) {
      return !0 === await aK.NotificationProvider.showPromptPopup({
        title: KK,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function XK(KK) {
      return null === pK.gameBridge.latest("connectedGame").websocketUrl || AK(KK)
    }
  },
  11004: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      f: () => XK,
      g: () => aK,
      i: () => vK
    });
    const pK = {
      reason: "matchNotKept"
    };

    function aK(KK) {
      return "object" === typeof KK && null !== KK && KK.reason === pK.reason
    }
    const AK = "replays/m/",
      XK = 7776e6,
      VK = "A-Za-z0-9_",
      rK = new RegExp(`^${AK.replace(/\//g,"\\/")}\\d{8}\\/[${VK}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function QK(KK) {
      return "string" === typeof KK && rK.test(KK)
    }
    const WK = /^[0-9A-Za-z_-]{1,24}$/;
    const UK = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${rK.source})|(${UK.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function vK(KK) {
      return QK(KK) || function(KK) {
        return "string" === typeof KK && UK.test(KK)
      }(KK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);