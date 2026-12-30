export const id = 192;
export const ids = [192];
export const modules = {
  10935: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    var cD = aD(10937);

    function mD() {
      return (0, cD.e)("Leave current game and play recording?")
    }
  },
  10928: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => SD,
      E: () => nD,
      I: () => jD,
      M: () => uD,
      Q: () => vD,
      e: () => mD,
      h: () => cD,
      i: () => kD,
      m: () => TD,
      p: () => sD,
      s: () => ID,
      v: () => yD,
      x: () => CD,
      z: () => FD
    });
    const cD = [1, 2, 4, 8, 16, 32, 64],
      mD = 5;

    function kD(DD, ED) {
      return Math.max(0, Math.min(DD, ED))
    }

    function TD(DD) {
      const ED = DD.maxTick + 1,
        aD = Math.max(1, Math.ceil(ED / DD.zoomLevel)),
        cD = Math.floor(aD / 2);
      let mD = DD.centerTick - cD;
      mD = Math.max(0, Math.min(mD, DD.maxTick - aD + 1));
      return {
        viewStart: mD,
        viewEnd: Math.min(DD.maxTick, mD + aD - 1)
      }
    }

    function vD(DD, ED, aD) {
      return aD <= ED ? 0 : (DD - ED) / (aD - ED) * 100
    }

    function nD(DD, ED, aD) {
      const cD = aD - ED;
      return Math.round(ED + DD / 100 * cD)
    }

    function sD(DD, ED) {
      const aD = Math.floor(DD / ED / 60),
        cD = Math.floor(DD / ED % 60),
        mD = DD % ED;
      return `${aD.toString().padStart(2,"0")}:${cD.toString().padStart(2,"0")}:${mD.toString().padStart(2,"0")}`
    }

    function ID(DD) {
      return Number.isInteger(DD) || cD.includes(DD) ? `${Math.round(DD)}\xd7` : `${DD.toFixed(1)}\xd7`
    }

    function uD(DD, ED) {
      const aD = cD.indexOf(DD);
      if (-1 !== aD) return "in" === ED ? cD[Math.min(aD + 1, cD.length - 1)] : cD[Math.max(aD - 1, 0)];
      if ("in" === ED) {
        for (const ED of cD)
          if (ED >= DD) return ED;
        return DD
      }
      for (let mD = cD.length - 1; mD >= 0; mD--)
        if (cD[mD] <= DD) return cD[mD];
      return cD[0]
    }

    function yD(DD, ED) {
      const aD = ED.getBoundingClientRect();
      if (aD.width <= 0) return 0;
      const cD = (DD - aD.left) / aD.width * 100;
      return Math.max(0, Math.min(100, cD))
    }

    function SD(DD, ED) {
      return ED <= 0 ? 0 : DD / ED * 100
    }

    function CD(DD, ED, aD) {
      const cD = [];
      let mD = Math.ceil(DD / aD) * aD;
      for (; mD <= ED;) cD.push(mD), mD += aD;
      return cD
    }

    function FD(DD, ED) {
      return null !== DD && null !== ED && DD.inTick === ED.inTick && DD.outTick === ED.outTick
    }

    function jD(DD, ED, aD, cD) {
      const mD = null !== aD && (DD < aD.inTick || DD > aD.outTick),
        kD = FD(aD, cD);
      return {
        My: Math.max(0, DD - 3 * ED),
        clearMark: mD && kD,
        pastMark: mD && !kD
      }
    }
  },
  10913: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => CD,
      h: () => jD,
      j: () => FD,
      k: () => VD
    });
    var cD = aD(70),
      mD = aD(2772),
      kD = aD(10917),
      TD = aD(10919),
      vD = aD(148);
    const nD = "Someone";
    class sD {
      constructor(DD, ED) {
        this.found = DD, this.scope = ED, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = DD.me, this.myTeam = null === DD.me ? void 0 : DD.teams.get(DD.me), this.subject = DD.ownRecording || "me" === ED ? DD.me : null
      }
      shows(DD) {
        const {
          me: ED,
          myTeam: aD
        } = this, cD = "me" === this.scope;
        switch (DD.kind) {
          case "kill":
            return !cD || DD.killer === ED || DD.victim === ED;
          case "death":
            return !cD || DD.victim === ED;
          case "bed":
            return !cD || DD.breaker === ED || DD.team === aD;
          case "feed":
            return !cD || DD.actor === ED || DD.targetId === ED;
          case "armour":
            return !cD && !this.found.ownRecording || DD.player === ED;
          case "upgrade":
            return !cD && !this.found.ownRecording || DD.team === aD
        }
      }
      marker(DD) {
        const {
          subject: ED
        } = this, aD = null === ED ? void 0 : this.myTeam;
        switch (DD.kind) {
          case "kill": {
            const aD = DD.streak > 0 ? ` \xb7 ${DD.streak} kill streak` : "",
              cD = `${DD.finalKill?"Final kill: ":""}${this.name(DD.killer)} eliminated ${this.name(DD.victim,"you")}${aD}`;
            if (DD.victim === ED) return {
              My: DD.My,
              icon: "skull",
              tone: "bad",
              label: cD
            };
            const mD = DD.finalKill ? "star" : DD.streak > 0 ? "fire" : "swords";
            return {
              My: DD.My,
              icon: mD,
              tone: DD.killer === ED ? "good" : "neutral",
              label: cD
            }
          }
          case "death":
            return {
              My: DD.My, icon: "skull", tone: DD.victim === ED ? "bad" : "neutral", label: `${this.name(DD.victim)} died`
            };
          case "bed": {
            var cD;
            const mD = null === DD.breaker ? null !== (cD = DD.breakerName) && void 0 !== cD ? cD : "Something" : this.name(DD.breaker),
              kD = DD.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,vD.C)(DD.team)} bed`,
              TD = DD.team === aD ? "bad" : DD.breaker === ED && null !== ED ? "good" : "neutral";
            return {
              My: DD.My,
              icon: "hammer",
              tone: TD,
              label: `${mD} broke ${kD}`
            }
          }
          case "feed": {
            const ED = null === DD.targetId ? DD.targetName : this.name(DD.targetId, "you"),
              aD = null === ED ? "" : ` \u2192 ${ED}`,
              cD = "" === DD.withItem ? "" : ` (${DD.withItem})`;
            return {
              My: DD.My,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(DD.actor)}${aD}${cD}`
            }
          }
          case "armour":
            return {
              My: DD.My, icon: "shield", tone: DD.player === ED ? "good" : "neutral", label: `${this.name(DD.player)} got ${DD.material} armour`
            };
          case "upgrade": {
            const ED = DD.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,vD.C)(DD.team)} team`;
            return {
              My: DD.My,
              icon: "angles-up",
              tone: DD.team === aD ? "good" : "neutral",
              label: `${ED} upgraded armour to ${DD.tier}`
            }
          }
        }
      }
      name(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return DD === this.me && this.found.ownRecording ? ED : this.found.names.get(DD) || nD
      }
    }
    var ID = aD(1647);
    var uD = aD(10928);
    const yD = new class {
      constructor(DD, ED, aD) {
        this.scan = DD, this.replayId = ED, this.playbackMark = aD, this.listeners = new ID.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(DD, ED) {
        var aD, cD;
        let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kD = ++this.opens;
        this.opening.add(kD), this.crop = null;
        const TD = this.startScan(DD, kD, mD);
        try {
          await ED()
        } catch (ID) {
          var vD;
          throw this.opening.delete(kD), null === (vD = this.scanning.get(kD)) || void 0 === vD || vD.abort(), this.showSettled(), ID
        }
        this.opening.delete(kD);
        const nD = this.replayId(),
          sD = this.playbackMark();
        null !== nD && kD > (null !== (aD = null === (cD = this.settled) || void 0 === cD ? void 0 : cD.open) && void 0 !== aD ? aD : this.shownOpen) && (this.settled = {
          open: kD,
          replayId: nD,
          scan: TD,
          openedMark: sD
        }), this.showSettled()
      }
      noteCrop(DD, ED, aD) {
        var cD;
        const mD = (null === (cD = this.shown) || void 0 === cD ? void 0 : cD.replayId) === DD ? this.shown : null;
        this.crop = mD && {
          fromId: DD,
          scan: mD.scan,
          crops: [...mD.crops, {
            start: ED,
            end: aD
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(DD) {
        const {
          crop: ED
        } = this;
        null !== ED && null !== DD && DD !== ED.fromId && (this.crop = null, this.show(DD, ED.scan, ED.crops, null))
      }
      momentsFor(DD) {
        return null !== this.shown && this.shown.replayId === DD ? this.shown.moments : null
      }
      scopeFor(DD) {
        return null !== this.shown && this.shown.replayId === DD ? this.shown.scan.scope : null
      }
      openedMarkFor(DD) {
        return null !== this.shown && this.shown.replayId === DD ? this.shown.openedMark : null
      }
      followedFor(DD) {
        var ED;
        if (null === this.shown || this.shown.replayId !== DD) return null;
        const {
          crops: aD,
          scan: cD
        } = this.shown;
        return 0 === aD.length || !0 === (null === (ED = cD.followed) || void 0 === ED ? void 0 : ED.whole) ? cD.followed : null
      }
      chooseScope(DD, ED) {
        var aD;
        (null === (aD = this.shown) || void 0 === aD ? void 0 : aD.replayId) === DD && (this.shown.scan.scope = ED, this.changed())
      }
      subscribe(DD) {
        return this.listeners.add(DD)
      }
      startScan(DD, ED, aD) {
        const cD = {
            found: null,
            scope: null,
            followed: aD
          },
          mD = new AbortController;
        return this.scanning.set(ED, mD), this.scan(DD, mD.signal).then((DD => {
          var ED;
          cD.found = DD, (null === (ED = this.shown) || void 0 === ED ? void 0 : ED.scan) === cD && this.show(this.shown.replayId, cD, this.shown.crops, this.shown.openedMark)
        }), (DD => {
          console.error(DD)
        })).finally((() => {
          this.scanning.delete(ED)
        })), cD
      }
      showSettled() {
        const {
          settled: DD
        } = this;
        if (null !== DD && ![...this.opening].some((ED => ED > DD.open)) && (this.settled = null, this.replayId() === DD.replayId)) {
          for (const [ED, aD] of this.scanning) ED < DD.open && aD.abort();
          this.shownOpen = DD.open, this.show(DD.replayId, DD.scan, [], DD.openedMark)
        }
      }
      show(DD, ED, aD, cD) {
        const mD = ED.found && aD.reduce(((DD, ED) => function(DD, ED, aD) {
          const cD = DD.moments.filter((DD => DD.My >= ED && DD.My <= aD)).map((DD => ({
            ...DD,
            My: DD.My - ED
          })));
          return {
            ...DD,
            moments: cD
          }
        }(DD, ED.start, ED.end)), ED.found);
        this.shown = {
          replayId: DD,
          scan: ED,
          crops: aD,
          moments: mD,
          openedMark: cD
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((DD => {
          DD()
        }))
      }
    }((async function(DD, ED) {
      var cD;
      if (DD.byteLength > (null !== (cD = (0, kD.e)().maxBytes) && void 0 !== cD ? cD : 1 / 0)) return null;
      const mD = DD.slice(),
        TD = await aD.e(305).then((() => aD(44667)));
      if (ED.aborted) return null;
      const vD = new TD.default;
      return new Promise(((DD, aD) => {
        ED.addEventListener("abort", (() => {
          vD.terminate(), DD(null)
        })), vD.onmessage = ED => {
          vD.terminate(), DD(ED.data)
        }, vD.onerror = DD => {
          vD.terminate(), aD(new Error(`Reading the replay's moments failed: ${DD.message}`))
        }, vD.postMessage(mD, [mD.buffer])
      }))
    }), (() => {
      var DD, ED;
      return null !== (DD = null === (ED = mD.gameBridge.latest("replay")) || void 0 === ED ? void 0 : ED.id) && void 0 !== DD ? DD : null
    }), (() => {
      var DD, ED;
      return null !== (DD = null === (ED = mD.gameBridge.latest("replayEdits")) || void 0 === ED ? void 0 : ED.playbackMark) && void 0 !== DD ? DD : null
    }));
    let SD = !1;

    function CD() {
      return SD
    }
    async function FD(DD, ED) {
      const aD = SD;
      SD = void 0 !== ED.matchKey;
      try {
        await yD.open(DD, (() => (0, kD.e)().open(DD, ED)), (0, TD.b)(DD, ED))
      } catch (cD) {
        throw SD = aD, cD
      }
    }

    function jD(DD, ED, aD) {
      yD.noteCrop(DD, ED, aD)
    }

    function VD(DD, ED) {
      const [, aD] = (0, cD.useReducer)((DD => DD + 1), 0);
      (0, cD.useEffect)((() => (aD(), yD.subscribe(aD))), []), (0, cD.useEffect)((() => {
        yD.noteReplayId(DD)
      }), [DD]);
      const mD = yD.momentsFor(DD),
        kD = yD.openedMarkFor(DD),
        TD = yD.followedFor(DD),
        vD = (0, cD.useMemo)((() => null === mD ? null : function(DD, ED, aD, cD) {
          return null !== ED && DD.names.has(ED.ND) && (ED.whole || null === cD || (0, uD.z)(aD, cD)) ? {
            ...DD,
            me: ED.ND
          } : DD
        }(mD, TD, ED, kD)), [mD, TD, ED, kD]),
        ID = yD.scopeFor(DD),
        SD = null === vD || null === vD.me ? "all" : null !== ID && void 0 !== ID ? ID : vD.ownRecording ? "me" : "all",
        CD = (0, cD.useMemo)((() => null === vD ? [] : function(DD, ED) {
          const aD = new sD(DD, null === DD.me ? "all" : ED);
          return DD.moments.filter((DD => aD.shows(DD))).map((DD => aD.marker(DD)))
        }(vD, SD)), [vD, SD]),
        FD = (0, cD.useCallback)((ED => {
          null !== DD && yD.chooseScope(DD, ED)
        }), [DD]);
      return (0, cD.useMemo)((() => {
        if (null === vD || 0 === vD.moments.length) return null;
        const DD = null === vD.me ? null : vD.ownRecording ? "Me" : vD.names.get(vD.me) || nD,
          ED = vD.ownRecording ? null : kD;
        return {
          markers: CD,
          followed: DD,
          scope: SD,
          onScopeChange: FD,
          gameMark: ED
        }
      }), [vD, CD, FD, kD, SD])
    }
  },
  10897: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => eD,
      g: () => WD,
      k: () => CD,
      m: () => FD,
      o: () => jD
    });
    var cD = aD(2772),
      mD = aD(2797),
      kD = aD(10901),
      TD = aD(10903),
      vD = aD(7316),
      nD = aD(10913),
      sD = aD(10935),
      ID = aD(10939),
      uD = aD(2238);
    let yD = !1;
    const SD = new Set;

    function CD(DD) {
      return SD.has(DD)
    }
    async function FD(DD, ED) {
      const aD = await (0, kD.b)(DD).catch((ED => {
          throw ED instanceof Error && ED.message === TD.b.matchNotKept.text && SD.add(DD), ED
        })),
        {
          followEntityId: cD
        } = ED;
      await bD(null === cD ? aD : {
        bytes: aD.bytes,
        source: {
          ...aD.source,
          followEntityId: cD
        }
      }, {
        fromStart: "start" === ED.from
      })
    }
    async function jD(DD, ED) {
      if (!yD && VD(DD)) {
        yD = !0;
        try {
          if (!await (0, sD.b)() || !VD(DD)) return;
          const cD = await (0, kD.b)(DD).catch((ED => {
            var aD;
            ED instanceof Error && ED.message === TD.b.matchNotKept.text && (SD.add(DD), (null === (aD = mD.e.values.matchReplay) || void 0 === aD ? void 0 : aD.key) === DD && mD.e.apply({
              matchReplay: null
            }));
            throw ED
          }));
          if (!VD(DD)) return;
          (0, uD.k)();
          const {
            pathname: vD,
            search: nD
          } = window.location;
          vD.startsWith("/play/") && (0, ID.j)(vD + nD);
          try {
            await bD({
              bytes: cD.bytes,
              source: {
                ...cD.source,
                followEntityId: ED
              }
            }, {
              fromStart: !1
            })
          } catch (aD) {
            throw eD() && (0, ID.j)("/"), aD
          }
        } finally {
          yD = !1
        }
      }
    }

    function VD(DD) {
      var ED;
      return (null === (ED = mD.e.values.matchReplay) || void 0 === ED ? void 0 : ED.key) === DD && eD() && !(0, vD.g)()
    }

    function eD() {
      const {
        websocketUrl: DD,
        replay: ED
      } = cD.gameBridge.latest("connectedGame");
      return null !== DD && !ED
    }
    async function bD(DD, ED) {
      let {
        fromStart: aD
      } = ED;
      await wD({
        bytes: DD.bytes,
        source: aD ? {
          ...DD.source,
          fromStart: aD
        } : DD.source
      }), cD.gameBridge.send("setReplayPlaying", !0)
    }
    async function WD(DD) {
      await wD(DD);
      const {
        fromStart: ED,
        followEntityId: aD,
        matchKey: mD
      } = DD.source;
      !0 !== ED && null === (null !== aD && void 0 !== aD ? aD : null) && void 0 === mD || cD.gameBridge.send("setReplayPlaying", !0)
    }
    async function wD(DD) {
      let {
        bytes: ED,
        source: aD
      } = DD;
      (0, vD.m)(!0), await (0, nD.j)(ED, aD), !0 === aD.fromStart && cD.gameBridge.send("playReplayFromStart", null)
    }
  },
  10901: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      c: () => CD,
      g: () => SD,
      i: () => uD,
      m: () => yD
    });
    var cD = aD(10905),
      mD = aD(412),
      kD = aD(2062),
      TD = aD(117),
      vD = aD(1456),
      nD = aD(10903);
    const sD = "~potg",
      ID = "~start";

    function uD(DD, ED) {
      const {
        from: aD,
        followEntityId: mD
      } = ED, kD = null !== mD && cD.d.test(mD) ? `~${mD}` : "";
      return "start" === aD ? "" === kD ? DD : `${DD}${ID}${kD}` : `${DD}${sD}${kD}`
    }

    function yD() {
      const DD = TD.currentUrl.getSearchParam(TD.MATCH_REPLAY_PARAM);
      return null === DD ? null : (TD.currentUrl.removeSearchParam(TD.MATCH_REPLAY_PARAM), function(DD) {
        const ED = DD.includes(ID),
          aD = ED ? ID : sD,
          mD = DD.indexOf(aD),
          kD = mD < 0 ? DD : DD.slice(0, mD);
        if (!(0, cD.o)(kD)) return null;
        if (mD < 0) return {
          key: kD,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const TD = DD.slice(mD + aD.length);
        return "" === TD || TD.startsWith("~") ? {
          key: kD,
          start: {
            from: ED ? "start" : "playOfTheGame",
            followEntityId: cD.d.test(TD.slice(1)) ? TD.slice(1) : null
          }
        } : null
      }(DD))
    }

    function SD() {
      return TD.currentUrl.getSearchParam(TD.MATCH_REPLAY_PARAM)
    }

    function CD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SD();
      if (null === ED) return DD;
      const aD = new URL(DD, window.location.origin);
      return aD.searchParams.set(TD.MATCH_REPLAY_PARAM, ED), aD.pathname + aD.search + aD.hash
    }
    async function FD(DD) {
      (0, nD.i)(nD.b.matchDownloading);
      try {
        return {
          bytes: await kD.b.getMatchReplay(await vD.userContextManager.getCurrentUserContext(), DD),
          source: {
            fileName: DD.slice(DD.lastIndexOf("/") + 1),
            matchKey: DD
          }
        }
      } catch (ED) {
        const DD = ED instanceof mD.e && 435 === ED.httpCode && (0, cD.k)(ED.responseBody) ? nD.b.matchNotKept : nD.b.matchDownloadFailed;
        throw new Error(DD.text, {
          cause: ED
        })
      } finally {
        (0, nD.f)(nD.b.matchDownloading)
      }
    }
  },
  10919: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      f: () => vD
    });
    var cD = aD(10905);
    const mD = (new TextEncoder).encode("BLXFOLLO"),
      kD = "w",
      TD = "m";

    function vD(DD, ED) {
      if (null === ED || !cD.d.test(ED.ND)) return DD;
      const aD = (new TextEncoder).encode(`${ED.whole?kD:TD}${ED.ND}`),
        vD = new Uint8Array(DD.length + aD.length + 1 + mD.length);
      return vD.set(DD), vD.set(aD, DD.length), vD[DD.length + aD.length] = aD.length, vD.set(mD, DD.length + aD.length + 1), vD
    }

    function nD(DD, ED) {
      var aD;
      const vD = null !== (aD = ED.followEntityId) && void 0 !== aD ? aD : null;
      return null !== vD ? {
        ND: vD,
        whole: !0 === ED.fromStart
      } : void 0 === ED.matchKey ? function(DD) {
        const ED = DD.length - mD.length - 1,
          aD = mD.every(((aD, cD) => DD[ED + 1 + cD] === aD));
        if (ED < 0 || !aD || DD[ED] > ED) return null;
        const vD = (new TextDecoder).decode(DD.subarray(ED - DD[ED], ED)),
          nD = vD.slice(1);
        return vD[0] !== kD && vD[0] !== TD || !cD.d.test(nD) ? null : {
          ND: nD,
          whole: vD[0] === kD
        }
      }(DD) : null
    }
  },
  10939: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      f: () => kD,
      j: () => mD
    });
    let cD = "/";

    function mD(DD) {
      cD = DD
    }

    function kD() {
      return cD
    }
    let TD = !1;
    async function vD(DD, ED) {
      if (!TD) {
        TD = !0;
        try {
          const [{
            reloadBloxd: cD
          }, {
            NotificationProvider: mD
          }] = await Promise.all([Promise.resolve().then((() => aD(2478))), Promise.resolve().then((() => aD(1870)))]);
          if (!DD || !0 === await mD.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void cD(ED)
        } catch (cD) {
          console.error("Leaving the replay failed", cD)
        }
        TD = !1
      }
    }
  },
  10937: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      e: () => TD
    });
    var cD = aD(2772),
      mD = aD(1870);
    async function kD(DD) {
      return !0 === await mD.NotificationProvider.showPromptPopup({
        title: DD,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function TD(DD) {
      return null === cD.gameBridge.latest("connectedGame").websocketUrl || kD(DD)
    }
  },
  10905: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      g: () => TD,
      k: () => mD,
      o: () => yD
    });
    const cD = {
      reason: "matchNotKept"
    };

    function mD(DD) {
      return "object" === typeof DD && null !== DD && DD.reason === cD.reason
    }
    const kD = "replays/m/",
      TD = 7776e6,
      vD = "A-Za-z0-9_",
      nD = new RegExp(`^${kD.replace(/\//g,"\\/")}\\d{8}\\/[${vD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function sD(DD) {
      return "string" === typeof DD && nD.test(DD)
    }
    const ID = /^[0-9A-Za-z_-]{1,24}$/;
    const uD = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${nD.source})|(${uD.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function yD(DD) {
      return sD(DD) || function(DD) {
        return "string" === typeof DD && uD.test(DD)
      }(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);