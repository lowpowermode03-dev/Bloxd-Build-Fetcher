export const id = 192;
export const ids = [192];
export const modules = {
  11162: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC
    });
    var IC = zC(11166);

    function wC() {
      return (0, IC.f)("Leave current game and play recording?")
    }
  },
  11154: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => NC,
      C: () => iC,
      D: () => MC,
      E: () => kC,
      F: () => tC,
      J: () => pC,
      N: () => yC,
      e: () => wC,
      h: () => IC,
      k: () => cC,
      o: () => gC,
      s: () => GC,
      v: () => vC,
      y: () => nC
    });
    const IC = [1, 2, 4, 8, 16, 32, 64],
      wC = 5;

    function cC(CC, FC) {
      return Math.max(0, Math.min(CC, FC))
    }

    function gC(CC) {
      const FC = CC.maxTick + 1,
        zC = Math.max(1, Math.ceil(FC / CC.zoomLevel)),
        IC = Math.floor(zC / 2);
      let wC = CC.centerTick - IC;
      wC = Math.max(0, Math.min(wC, CC.maxTick - zC + 1));
      return {
        viewStart: wC,
        viewEnd: Math.min(CC.maxTick, wC + zC - 1)
      }
    }

    function yC(CC, FC, zC) {
      return zC <= FC ? 0 : (CC - FC) / (zC - FC) * 100
    }

    function kC(CC, FC, zC) {
      const IC = zC - FC;
      return Math.round(FC + CC / 100 * IC)
    }

    function GC(CC, FC) {
      const zC = Math.floor(CC / FC / 60),
        IC = Math.floor(CC / FC % 60),
        wC = CC % FC;
      return `${zC.toString().padStart(2,"0")}:${IC.toString().padStart(2,"0")}:${wC.toString().padStart(2,"0")}`
    }

    function vC(CC) {
      return Number.isInteger(CC) || IC.includes(CC) ? `${Math.round(CC)}\xd7` : `${CC.toFixed(1)}\xd7`
    }

    function pC(CC, FC) {
      const zC = IC.indexOf(CC);
      if (-1 !== zC) return "in" === FC ? IC[Math.min(zC + 1, IC.length - 1)] : IC[Math.max(zC - 1, 0)];
      if ("in" === FC) {
        for (const FC of IC)
          if (FC >= CC) return FC;
        return CC
      }
      for (let wC = IC.length - 1; wC >= 0; wC--)
        if (IC[wC] <= CC) return IC[wC];
      return IC[0]
    }

    function nC(CC, FC) {
      const zC = FC.getBoundingClientRect();
      if (zC.width <= 0) return 0;
      const IC = (CC - zC.left) / zC.width * 100;
      return Math.max(0, Math.min(100, IC))
    }

    function MC(CC, FC) {
      return FC <= 0 ? 0 : CC / FC * 100
    }

    function NC(CC, FC, zC) {
      const IC = [];
      let wC = Math.ceil(CC / zC) * zC;
      for (; wC <= FC;) IC.push(wC), wC += zC;
      return IC
    }

    function iC(CC, FC) {
      return null !== CC && null !== FC && CC.inTick === FC.inTick && CC.outTick === FC.outTick
    }

    function tC(CC, FC, zC, IC) {
      const wC = null !== zC && (CC < zC.inTick || CC > zC.outTick),
        cC = iC(zC, IC);
      return {
        tn: Math.max(0, CC - 3 * FC),
        clearMark: wC && cC,
        pastMark: wC && !cC
      }
    }
  },
  11135: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tC,
      g: () => fC,
      j: () => JC,
      k: () => SC
    });
    var IC = zC(81),
      wC = zC(2744),
      cC = zC(11144),
      gC = zC(11150),
      yC = zC(169);
    const kC = "Someone";
    class GC {
      constructor(CC, FC) {
        this.found = CC, this.scope = FC, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = CC.me, this.myTeam = null === CC.me ? void 0 : CC.teams.get(CC.me), this.subject = CC.ownRecording || "me" === FC ? CC.me : null
      }
      shows(CC) {
        const {
          me: FC,
          myTeam: zC
        } = this, IC = "me" === this.scope;
        switch (CC.kind) {
          case "kill":
            return !IC || CC.killer === FC || CC.victim === FC;
          case "death":
            return !IC || CC.victim === FC;
          case "bed":
            return !IC || CC.breaker === FC || CC.team === zC;
          case "feed":
            return !IC || CC.actor === FC || CC.targetId === FC;
          case "armour":
            return !IC && !this.found.ownRecording || CC.player === FC;
          case "upgrade":
            return !IC && !this.found.ownRecording || CC.team === zC
        }
      }
      marker(CC) {
        const {
          subject: FC
        } = this, zC = null === FC ? void 0 : this.myTeam;
        switch (CC.kind) {
          case "kill": {
            const zC = CC.streak > 0 ? ` \xb7 ${CC.streak} kill streak` : "",
              IC = `${CC.finalKill?"Final kill: ":""}${this.name(CC.killer)} eliminated ${this.name(CC.victim,"you")}${zC}`;
            if (CC.victim === FC) return {
              tn: CC.tn,
              icon: "skull",
              tone: "bad",
              label: IC
            };
            const wC = CC.finalKill ? "star" : CC.streak > 0 ? "fire" : "swords";
            return {
              tn: CC.tn,
              icon: wC,
              tone: CC.killer === FC ? "good" : "neutral",
              label: IC
            }
          }
          case "death":
            return {
              tn: CC.tn, icon: "skull", tone: CC.victim === FC ? "bad" : "neutral", label: `${this.name(CC.victim)} died`
            };
          case "bed": {
            var IC;
            const wC = null === CC.breaker ? null !== (IC = CC.breakerName) && void 0 !== IC ? IC : "Something" : this.name(CC.breaker),
              cC = CC.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,yC.C)(CC.team)} bed`,
              gC = CC.team === zC ? "bad" : CC.breaker === FC && null !== FC ? "good" : "neutral";
            return {
              tn: CC.tn,
              icon: "hammer",
              tone: gC,
              label: `${wC} broke ${cC}`
            }
          }
          case "feed": {
            const FC = null === CC.targetId ? CC.targetName : this.name(CC.targetId, "you"),
              zC = null === FC ? "" : ` \u2192 ${FC}`,
              IC = "" === CC.withItem ? "" : ` (${CC.withItem})`;
            return {
              tn: CC.tn,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(CC.actor)}${zC}${IC}`
            }
          }
          case "armour":
            return {
              tn: CC.tn, icon: "shield", tone: CC.player === FC ? "good" : "neutral", label: `${this.name(CC.player)} got ${CC.material} armour`
            };
          case "upgrade": {
            const FC = CC.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,yC.C)(CC.team)} team`;
            return {
              tn: CC.tn,
              icon: "angles-up",
              tone: CC.team === zC ? "good" : "neutral",
              label: `${FC} upgraded armour to ${CC.tier}`
            }
          }
        }
      }
      name(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return CC === this.me && this.found.ownRecording ? FC : this.found.names.get(CC) || kC
      }
    }

    function vC(CC, FC) {
      const zC = new GC(CC, null === CC.me ? "all" : FC);
      return CC.moments.filter((CC => zC.shows(CC))).map((CC => zC.marker(CC)))
    }

    function pC(CC, FC, zC) {
      const IC = CC.moments.filter((CC => CC.tn >= FC && CC.tn <= zC)).map((CC => ({
        ...CC,
        tn: CC.tn - FC
      })));
      return {
        ...CC,
        moments: IC
      }
    }
    var nC = zC(1697);
    var MC = zC(11154);
    const NC = new class {
      constructor(CC, FC, zC) {
        this.scan = CC, this.replayId = FC, this.playbackMark = zC, this.listeners = new nC.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(CC, FC) {
        var zC, IC;
        let wC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const cC = ++this.opens;
        this.opening.add(cC), this.crop = null;
        const gC = this.startScan(CC, cC, wC);
        try {
          await FC()
        } catch (vC) {
          var yC;
          throw this.opening.delete(cC), null === (yC = this.scanning.get(cC)) || void 0 === yC || yC.abort(), this.showSettled(), vC
        }
        this.opening.delete(cC);
        const kC = this.replayId(),
          GC = this.playbackMark();
        null !== kC && cC > (null !== (zC = null === (IC = this.settled) || void 0 === IC ? void 0 : IC.open) && void 0 !== zC ? zC : this.shownOpen) && (this.settled = {
          open: cC,
          replayId: kC,
          scan: gC,
          openedMark: GC
        }), this.showSettled()
      }
      noteCrop(CC, FC, zC) {
        var IC;
        const wC = (null === (IC = this.shown) || void 0 === IC ? void 0 : IC.replayId) === CC ? this.shown : null;
        this.crop = wC && {
          fromId: CC,
          scan: wC.scan,
          crops: [...wC.crops, {
            start: FC,
            end: zC
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(CC) {
        const {
          crop: FC
        } = this;
        null !== FC && null !== CC && CC !== FC.fromId && (this.crop = null, this.show(CC, FC.scan, FC.crops, null))
      }
      momentsFor(CC) {
        return null !== this.shown && this.shown.replayId === CC ? this.shown.moments : null
      }
      scopeFor(CC) {
        return null !== this.shown && this.shown.replayId === CC ? this.shown.scan.scope : null
      }
      openedMarkFor(CC) {
        return null !== this.shown && this.shown.replayId === CC ? this.shown.openedMark : null
      }
      followedFor(CC) {
        var FC;
        if (null === this.shown || this.shown.replayId !== CC) return null;
        const {
          crops: zC,
          scan: IC
        } = this.shown;
        return 0 === zC.length || !0 === (null === (FC = IC.followed) || void 0 === FC ? void 0 : FC.whole) ? IC.followed : null
      }
      chooseScope(CC, FC) {
        var zC;
        (null === (zC = this.shown) || void 0 === zC ? void 0 : zC.replayId) === CC && (this.shown.scan.scope = FC, this.changed())
      }
      subscribe(CC) {
        return this.listeners.add(CC)
      }
      startScan(CC, FC, zC) {
        const IC = {
            found: null,
            scope: null,
            followed: zC
          },
          wC = new AbortController;
        return this.scanning.set(FC, wC), this.scan(CC, wC.signal).then((CC => {
          var FC;
          IC.found = CC, (null === (FC = this.shown) || void 0 === FC ? void 0 : FC.scan) === IC && this.show(this.shown.replayId, IC, this.shown.crops, this.shown.openedMark)
        }), (CC => {
          console.error(CC)
        })).finally((() => {
          this.scanning.delete(FC)
        })), IC
      }
      showSettled() {
        const {
          settled: CC
        } = this;
        if (null !== CC && ![...this.opening].some((FC => FC > CC.open)) && (this.settled = null, this.replayId() === CC.replayId)) {
          for (const [FC, zC] of this.scanning) FC < CC.open && zC.abort();
          this.shownOpen = CC.open, this.show(CC.replayId, CC.scan, [], CC.openedMark)
        }
      }
      show(CC, FC, zC, IC) {
        const wC = FC.found && zC.reduce(((CC, FC) => pC(CC, FC.start, FC.end)), FC.found);
        this.shown = {
          replayId: CC,
          scan: FC,
          crops: zC,
          moments: wC,
          openedMark: IC
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((CC => {
          CC()
        }))
      }
    }((async function(CC, FC) {
      var IC;
      if (CC.byteLength > (null !== (IC = (0, cC.e)().maxBytes) && void 0 !== IC ? IC : 1 / 0)) return null;
      const wC = CC.slice(),
        gC = await zC.e(306).then((() => zC(44628)));
      if (FC.aborted) return null;
      const yC = new gC.default;
      return new Promise(((CC, zC) => {
        FC.addEventListener("abort", (() => {
          yC.terminate(), CC(null)
        })), yC.onmessage = FC => {
          yC.terminate(), CC(FC.data)
        }, yC.onerror = CC => {
          yC.terminate(), zC(new Error(`Reading the replay's moments failed: ${CC.message}`))
        }, yC.postMessage(wC, [wC.buffer])
      }))
    }), (() => {
      var CC, FC;
      return null !== (CC = null === (FC = wC.gameBridge.latest("replay")) || void 0 === FC ? void 0 : FC.id) && void 0 !== CC ? CC : null
    }), (() => {
      var CC, FC;
      return null !== (CC = null === (FC = wC.gameBridge.latest("replayEdits")) || void 0 === FC ? void 0 : FC.playbackMark) && void 0 !== CC ? CC : null
    }));
    let iC = !1;

    function tC() {
      return iC
    }
    async function JC(CC, FC) {
      const zC = iC;
      iC = void 0 !== FC.matchKey;
      try {
        await NC.open(CC, (() => (0, cC.e)().open(CC, FC)), (0, gC.d)(CC, FC))
      } catch (IC) {
        throw iC = zC, IC
      }
    }

    function fC(CC, FC, zC) {
      NC.noteCrop(CC, FC, zC)
    }

    function UC(CC, FC, zC, IC) {
      return null !== FC && CC.names.has(FC.Fw) && (FC.whole || null === IC || (0, MC.C)(zC, IC)) ? {
        ...CC,
        me: FC.Fw
      } : CC
    }

    function SC(CC, FC) {
      const [, zC] = (0, IC.useReducer)((CC => CC + 1), 0);
      (0, IC.useEffect)((() => (zC(), NC.subscribe(zC))), []), (0, IC.useEffect)((() => {
        NC.noteReplayId(CC)
      }), [CC]);
      const wC = NC.momentsFor(CC),
        cC = NC.openedMarkFor(CC),
        gC = NC.followedFor(CC),
        yC = (0, IC.useMemo)((() => null === wC ? null : UC(wC, gC, FC, cC)), [wC, gC, FC, cC]),
        GC = NC.scopeFor(CC),
        pC = null === yC || null === yC.me ? "all" : null !== GC && void 0 !== GC ? GC : yC.ownRecording ? "me" : "all",
        nC = (0, IC.useMemo)((() => null === yC ? [] : vC(yC, pC)), [yC, pC]),
        MC = (0, IC.useCallback)((FC => {
          null !== CC && NC.chooseScope(CC, FC)
        }), [CC]);
      return (0, IC.useMemo)((() => {
        if (null === yC || 0 === yC.moments.length) return null;
        const CC = null === yC.me ? null : yC.ownRecording ? "Me" : yC.names.get(yC.me) || kC,
          FC = yC.ownRecording ? null : cC;
        return {
          markers: nC,
          followed: CC,
          scope: pC,
          onScopeChange: MC,
          gameMark: FC
        }
      }), [yC, nC, MC, cC, pC])
    }
  },
  11113: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => fC,
      h: () => SC,
      i: () => NC,
      l: () => iC,
      o: () => tC
    });
    var IC = zC(2744),
      wC = zC(2778),
      cC = zC(11122),
      gC = zC(11124),
      yC = zC(7404),
      kC = zC(11135),
      GC = zC(11162),
      vC = zC(11172),
      pC = zC(2229);
    let nC = !1;
    const MC = new Set;

    function NC(CC) {
      return MC.has(CC)
    }
    async function iC(CC, FC) {
      const zC = await (0, cC.c)(CC).catch((FC => {
          throw FC instanceof Error && FC.message === gC.d.matchNotKept.text && MC.add(CC), FC
        })),
        {
          followEntityId: IC
        } = FC;
      await UC(null === IC ? zC : {
        bytes: zC.bytes,
        source: {
          ...zC.source,
          followEntityId: IC
        }
      }, {
        fromStart: "start" === FC.from
      })
    }
    async function tC(CC, FC) {
      if (!nC && JC(CC)) {
        nC = !0;
        try {
          if (!await (0, GC.e)() || !JC(CC)) return;
          const IC = await (0, cC.c)(CC).catch((FC => {
            var zC;
            FC instanceof Error && FC.message === gC.d.matchNotKept.text && (MC.add(CC), (null === (zC = wC.d.values.matchReplay) || void 0 === zC ? void 0 : zC.key) === CC && wC.d.apply({
              matchReplay: null
            }));
            throw FC
          }));
          if (!JC(CC)) return;
          (0, pC.i)();
          const {
            pathname: yC,
            search: kC
          } = window.location;
          yC.startsWith("/play/") && (0, vC.i)(yC + kC);
          try {
            await UC({
              bytes: IC.bytes,
              source: {
                ...IC.source,
                followEntityId: FC
              }
            }, {
              fromStart: !1
            })
          } catch (zC) {
            throw fC() && (0, vC.i)("/"), zC
          }
        } finally {
          nC = !1
        }
      }
    }

    function JC(CC) {
      var FC;
      return (null === (FC = wC.d.values.matchReplay) || void 0 === FC ? void 0 : FC.key) === CC && fC() && !(0, yC.h)()
    }

    function fC() {
      const {
        websocketUrl: CC,
        replay: FC
      } = IC.gameBridge.latest("connectedGame");
      return null !== CC && !FC
    }
    async function UC(CC, FC) {
      let {
        fromStart: zC
      } = FC;
      await PC({
        bytes: CC.bytes,
        source: zC ? {
          ...CC.source,
          fromStart: zC
        } : CC.source
      }), IC.gameBridge.send("setReplayPlaying", !0)
    }
    async function SC(CC) {
      await PC(CC);
      const {
        fromStart: FC,
        followEntityId: zC,
        matchKey: wC
      } = CC.source;
      !0 !== FC && null === (null !== zC && void 0 !== zC ? zC : null) && void 0 === wC || IC.gameBridge.send("setReplayPlaying", !0)
    }
    async function PC(CC) {
      let {
        bytes: FC,
        source: zC
      } = CC;
      (0, yC.k)(!0), await (0, kC.j)(FC, zC), !0 === zC.fromStart && IC.gameBridge.send("playReplayFromStart", null)
    }
  },
  11122: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      e: () => iC,
      h: () => NC,
      j: () => pC,
      m: () => MC
    });
    var IC = zC(11126),
      wC = zC(453),
      cC = zC(2052),
      gC = zC(125),
      yC = zC(1479),
      kC = zC(11124);
    const GC = "~potg",
      vC = "~start";

    function pC(CC, FC) {
      const {
        from: zC,
        followEntityId: wC
      } = FC, cC = null !== wC && IC.d.test(wC) ? `~${wC}` : "";
      return "start" === zC ? "" === cC ? CC : `${CC}${vC}${cC}` : `${CC}${GC}${cC}`
    }

    function nC(CC) {
      const FC = CC.includes(vC),
        zC = FC ? vC : GC,
        wC = CC.indexOf(zC),
        cC = wC < 0 ? CC : CC.slice(0, wC);
      if (!(0, IC.n)(cC)) return null;
      if (wC < 0) return {
        key: cC,
        start: {
          from: "start",
          followEntityId: null
        }
      };
      const gC = CC.slice(wC + zC.length);
      if ("" !== gC && !gC.startsWith("~")) return null;
      return {
        key: cC,
        start: {
          from: FC ? "start" : "playOfTheGame",
          followEntityId: IC.d.test(gC.slice(1)) ? gC.slice(1) : null
        }
      }
    }

    function MC() {
      const CC = gC.currentUrl.getSearchParam(gC.MATCH_REPLAY_PARAM);
      return null === CC ? null : (gC.currentUrl.removeSearchParam(gC.MATCH_REPLAY_PARAM), nC(CC))
    }

    function NC() {
      return gC.currentUrl.getSearchParam(gC.MATCH_REPLAY_PARAM)
    }

    function iC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NC();
      if (null === FC) return CC;
      const zC = new URL(CC, window.location.origin);
      return zC.searchParams.set(gC.MATCH_REPLAY_PARAM, FC), zC.pathname + zC.search + zC.hash
    }
    async function tC(CC) {
      (0, kC.h)(kC.d.matchDownloading);
      try {
        return {
          bytes: await cC.d.getMatchReplay(await yC.userContextManager.getCurrentUserContext(), CC),
          source: {
            fileName: CC.slice(CC.lastIndexOf("/") + 1),
            matchKey: CC
          }
        }
      } catch (FC) {
        const CC = FC instanceof wC.b && 435 === FC.httpCode && (0, IC.j)(FC.responseBody) ? kC.d.matchNotKept : kC.d.matchDownloadFailed;
        throw new Error(CC.text, {
          cause: FC
        })
      } finally {
        (0, kC.f)(kC.d.matchDownloading)
      }
    }
  },
  11172: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      g: () => cC,
      i: () => wC
    });
    let IC = "/";

    function wC(CC) {
      IC = CC
    }

    function cC() {
      return IC
    }
    let gC = !1;
    async function yC(CC, FC) {
      if (!gC) {
        gC = !0;
        try {
          const [{
            reloadBloxd: IC
          }, {
            NotificationProvider: wC
          }] = await Promise.all([Promise.resolve().then((() => zC(2470))), Promise.resolve().then((() => zC(1874)))]);
          if (!CC || !0 === await wC.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void IC(FC)
        } catch (IC) {
          console.error("Leaving the replay failed", IC)
        }
        gC = !1
      }
    }
  },
  11166: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      f: () => gC
    });
    var IC = zC(2744),
      wC = zC(1874);
    async function cC(CC) {
      return !0 === await wC.NotificationProvider.showPromptPopup({
        title: CC,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function gC(CC) {
      return null === IC.gameBridge.latest("connectedGame").websocketUrl || cC(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);