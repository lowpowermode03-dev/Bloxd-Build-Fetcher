export const id = 189;
export const ids = [189];
export const modules = {
  10224: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    var kV = FV(10231);

    function iV() {
      return (0, kV.i)("Leave current game and play recording?")
    }
  },
  10215: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      c: () => jV,
      g: () => LV,
      k: () => RV
    });
    var kV = FV(76),
      iV = FV(2645),
      lV = FV(10221),
      fV = FV(169);
    const KV = "Someone";
    class yV {
      constructor(VV, GV) {
        this.found = VV, this.scope = GV, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = VV.me, this.myTeam = null === VV.me ? void 0 : VV.teams.get(VV.me), this.subject = VV.ownRecording || "me" === GV ? VV.me : null
      }
      shows(VV) {
        const {
          me: GV,
          myTeam: FV
        } = this, kV = "me" === this.scope;
        switch (VV.kind) {
          case "kill":
            return !kV || VV.killer === GV || VV.victim === GV;
          case "death":
            return !kV || VV.victim === GV;
          case "bed":
            return !kV || VV.breaker === GV || VV.team === FV;
          case "feed":
            return !kV || VV.actor === GV || VV.targetId === GV;
          case "armour":
            return !kV && !this.found.ownRecording || VV.player === GV;
          case "upgrade":
            return !kV && !this.found.ownRecording || VV.team === FV
        }
      }
      marker(VV) {
        const {
          subject: GV
        } = this, FV = null === GV ? void 0 : this.myTeam;
        switch (VV.kind) {
          case "kill": {
            const FV = VV.streak > 0 ? ` \xb7 ${VV.streak} kill streak` : "",
              kV = `${VV.finalKill?"Final kill: ":""}${this.name(VV.killer)} eliminated ${this.name(VV.victim,"you")}${FV}`;
            if (VV.victim === GV) return {
              PX: VV.PX,
              icon: "skull",
              tone: "bad",
              label: kV
            };
            const iV = VV.finalKill ? "star" : VV.streak > 0 ? "fire" : "swords";
            return {
              PX: VV.PX,
              icon: iV,
              tone: VV.killer === GV ? "good" : "neutral",
              label: kV
            }
          }
          case "death":
            return {
              PX: VV.PX, icon: "skull", tone: VV.victim === GV ? "bad" : "neutral", label: `${this.name(VV.victim)} died`
            };
          case "bed": {
            var kV;
            const iV = null === VV.breaker ? null !== (kV = VV.breakerName) && void 0 !== kV ? kV : "Something" : this.name(VV.breaker),
              lV = VV.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,fV.w)(VV.team)} bed`,
              KV = VV.team === FV ? "bad" : VV.breaker === GV && null !== GV ? "good" : "neutral";
            return {
              PX: VV.PX,
              icon: "hammer",
              tone: KV,
              label: `${iV} broke ${lV}`
            }
          }
          case "feed": {
            const GV = null === VV.targetId ? VV.targetName : this.name(VV.targetId, "you"),
              FV = null === GV ? "" : ` \u2192 ${GV}`,
              kV = "" === VV.withItem ? "" : ` (${VV.withItem})`;
            return {
              PX: VV.PX,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(VV.actor)}${FV}${kV}`
            }
          }
          case "armour":
            return {
              PX: VV.PX, icon: "shield", tone: VV.player === GV ? "good" : "neutral", label: `${this.name(VV.player)} got ${VV.material} armour`
            };
          case "upgrade": {
            const GV = VV.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,fV.w)(VV.team)} team`;
            return {
              PX: VV.PX,
              icon: "angles-up",
              tone: VV.team === FV ? "good" : "neutral",
              label: `${GV} upgraded armour to ${VV.tier}`
            }
          }
        }
      }
      name(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return VV === this.me && this.found.ownRecording ? GV : this.found.names.get(VV) || KV
      }
    }
    var IV = FV(1692);
    const dV = new class {
      constructor(VV, GV, FV) {
        this.scan = VV, this.replayId = GV, this.playbackMark = FV, this.listeners = new IV.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(VV, GV) {
        var FV, kV;
        const iV = ++this.opens;
        this.opening.add(iV), this.crop = null;
        const lV = this.startScan(VV, iV);
        try {
          await GV()
        } catch (IV) {
          var fV;
          throw this.opening.delete(iV), null === (fV = this.scanning.get(iV)) || void 0 === fV || fV.abort(), this.showSettled(), IV
        }
        this.opening.delete(iV);
        const KV = this.replayId(),
          yV = this.playbackMark();
        null !== KV && iV > (null !== (FV = null === (kV = this.settled) || void 0 === kV ? void 0 : kV.open) && void 0 !== FV ? FV : this.shownOpen) && (this.settled = {
          open: iV,
          replayId: KV,
          scan: lV,
          openedMark: yV
        }), this.showSettled()
      }
      noteCrop(VV, GV, FV) {
        var kV;
        const iV = (null === (kV = this.shown) || void 0 === kV ? void 0 : kV.replayId) === VV ? this.shown : null;
        this.crop = iV && {
          fromId: VV,
          scan: iV.scan,
          crops: [...iV.crops, {
            start: GV,
            end: FV
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(VV) {
        const {
          crop: GV
        } = this;
        null !== GV && null !== VV && VV !== GV.fromId && (this.crop = null, this.show(VV, GV.scan, GV.crops, null))
      }
      momentsFor(VV) {
        return null !== this.shown && this.shown.replayId === VV ? this.shown.moments : null
      }
      scopeFor(VV) {
        return null !== this.shown && this.shown.replayId === VV ? this.shown.scan.scope : null
      }
      openedMarkFor(VV) {
        return null !== this.shown && this.shown.replayId === VV ? this.shown.openedMark : null
      }
      chooseScope(VV, GV) {
        var FV;
        (null === (FV = this.shown) || void 0 === FV ? void 0 : FV.replayId) === VV && (this.shown.scan.scope = GV, this.changed())
      }
      subscribe(VV) {
        return this.listeners.add(VV)
      }
      startScan(VV, GV) {
        const FV = {
            found: null,
            scope: null
          },
          kV = new AbortController;
        return this.scanning.set(GV, kV), this.scan(VV, kV.signal).then((VV => {
          var GV;
          FV.found = VV, (null === (GV = this.shown) || void 0 === GV ? void 0 : GV.scan) === FV && this.show(this.shown.replayId, FV, this.shown.crops, this.shown.openedMark)
        }), (VV => {
          console.error(VV)
        })).finally((() => {
          this.scanning.delete(GV)
        })), FV
      }
      showSettled() {
        const {
          settled: VV
        } = this;
        if (null !== VV && ![...this.opening].some((GV => GV > VV.open)) && (this.settled = null, this.replayId() === VV.replayId)) {
          for (const [GV, FV] of this.scanning) GV < VV.open && FV.abort();
          this.shownOpen = VV.open, this.show(VV.replayId, VV.scan, [], VV.openedMark)
        }
      }
      show(VV, GV, FV, kV) {
        const iV = GV.found && FV.reduce(((VV, GV) => function(VV, GV, FV) {
          const kV = VV.moments.filter((VV => VV.PX >= GV && VV.PX <= FV)).map((VV => ({
            ...VV,
            PX: VV.PX - GV
          })));
          return {
            ...VV,
            moments: kV
          }
        }(VV, GV.start, GV.end)), GV.found);
        this.shown = {
          replayId: VV,
          scan: GV,
          crops: FV,
          moments: iV,
          openedMark: kV
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((VV => {
          VV()
        }))
      }
    }((async function(VV, GV) {
      var kV;
      if (VV.byteLength > (null !== (kV = (0, lV.d)().maxBytes) && void 0 !== kV ? kV : 1 / 0)) return null;
      const iV = VV.slice(),
        fV = await FV.e(299).then((() => FV(43863)));
      if (GV.aborted) return null;
      const KV = new fV.default;
      return new Promise(((VV, FV) => {
        GV.addEventListener("abort", (() => {
          KV.terminate(), VV(null)
        })), KV.onmessage = GV => {
          KV.terminate(), VV(GV.data)
        }, KV.onerror = VV => {
          KV.terminate(), FV(new Error(`Reading the replay's moments failed: ${VV.message}`))
        }, KV.postMessage(iV, [iV.buffer])
      }))
    }), (() => {
      var VV, GV;
      return null !== (VV = null === (GV = iV.gameBridge.latest("replay")) || void 0 === GV ? void 0 : GV.id) && void 0 !== VV ? VV : null
    }), (() => {
      var VV, GV;
      return null !== (VV = null === (GV = iV.gameBridge.latest("replayEdits")) || void 0 === GV ? void 0 : GV.playbackMark) && void 0 !== VV ? VV : null
    }));
    let XV = !1;

    function MV() {
      return XV
    }
    async function LV(VV, GV) {
      const FV = XV;
      XV = void 0 !== GV.matchKey;
      try {
        await dV.open(VV, (() => (0, lV.d)().open(VV, GV)))
      } catch (kV) {
        throw XV = FV, kV
      }
    }

    function jV(VV, GV, FV) {
      dV.noteCrop(VV, GV, FV)
    }

    function RV(VV) {
      const [, GV] = (0, kV.useReducer)((VV => VV + 1), 0);
      (0, kV.useEffect)((() => (GV(), dV.subscribe(GV))), []), (0, kV.useEffect)((() => {
        dV.noteReplayId(VV)
      }), [VV]);
      const FV = dV.momentsFor(VV),
        iV = dV.openedMarkFor(VV),
        lV = dV.scopeFor(VV),
        fV = null === FV || null === FV.me ? "all" : null !== lV && void 0 !== lV ? lV : FV.ownRecording ? "me" : "all",
        IV = (0, kV.useMemo)((() => null === FV ? [] : function(VV, GV) {
          const FV = new yV(VV, null === VV.me ? "all" : GV);
          return VV.moments.filter((VV => FV.shows(VV))).map((VV => FV.marker(VV)))
        }(FV, fV)), [FV, fV]),
        XV = (0, kV.useCallback)((GV => {
          null !== VV && dV.chooseScope(VV, GV)
        }), [VV]);
      return (0, kV.useMemo)((() => {
        if (null === FV || 0 === FV.moments.length) return null;
        const VV = null === FV.me ? null : FV.ownRecording ? "Me" : FV.names.get(FV.me) || KV,
          GV = FV.ownRecording ? null : iV;
        return {
          markers: IV,
          followed: VV,
          scope: fV,
          onScopeChange: XV,
          gameMark: GV
        }
      }), [FV, IV, XV, iV, fV])
    }
  },
  10200: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => oV,
      e: () => jV,
      g: () => RV,
      i: () => eV
    });
    var kV = FV(2645),
      iV = FV(2674),
      lV = FV(10203),
      fV = FV(10210),
      KV = FV(6640),
      yV = FV(10215),
      IV = FV(10224),
      dV = FV(10234),
      XV = FV(2208);
    let MV = !1;
    const LV = new Set;

    function jV(VV) {
      return LV.has(VV)
    }
    async function RV(VV, GV) {
      const FV = await (0, lV.e)(VV).catch((GV => {
        throw GV instanceof Error && GV.message === fV.b.matchNotKept.text && LV.add(VV), GV
      }));
      if ("start" === GV.from) return void await wV(FV, {
        fromStart: !0
      });
      const kV = GV.followEntityId;
      await wV(null === kV ? FV : {
        bytes: FV.bytes,
        source: {
          ...FV.source,
          followEntityId: kV
        }
      }, {
        fromStart: !1
      })
    }
    async function eV(VV, GV) {
      if (!MV && gV(VV)) {
        MV = !0;
        try {
          if (!await (0, IV.b)() || !gV(VV)) return;
          const kV = await (0, lV.e)(VV).catch((GV => {
            var FV;
            GV instanceof Error && GV.message === fV.b.matchNotKept.text && (LV.add(VV), (null === (FV = iV.b.values.matchReplay) || void 0 === FV ? void 0 : FV.key) === VV && iV.b.apply({
              matchReplay: null
            }));
            throw GV
          }));
          if (!gV(VV)) return;
          (0, XV.g)();
          const {
            pathname: KV,
            search: yV
          } = window.location;
          KV.startsWith("/play/") && (0, dV.h)(KV + yV);
          try {
            await wV({
              bytes: kV.bytes,
              source: {
                ...kV.source,
                followEntityId: GV
              }
            }, {
              fromStart: !1
            })
          } catch (FV) {
            throw YV() && (0, dV.h)("/"), FV
          }
        } finally {
          MV = !1
        }
      }
    }

    function gV(VV) {
      var GV;
      return (null === (GV = iV.b.values.matchReplay) || void 0 === GV ? void 0 : GV.key) === VV && YV() && !(0, KV.g)()
    }

    function YV() {
      const {
        websocketUrl: VV,
        replay: GV
      } = kV.gameBridge.latest("connectedGame");
      return null !== VV && !GV
    }
    async function wV(VV, GV) {
      let {
        fromStart: FV
      } = GV;
      await OV({
        bytes: VV.bytes,
        source: FV ? {
          ...VV.source,
          fromStart: FV
        } : VV.source
      }), kV.gameBridge.send("setReplayPlaying", !0)
    }
    async function oV(VV) {
      await OV(VV);
      const {
        fromStart: GV,
        followEntityId: FV,
        matchKey: iV
      } = VV.source;
      !0 !== GV && null === (null !== FV && void 0 !== FV ? FV : null) && void 0 === iV || kV.gameBridge.send("setReplayPlaying", !0)
    }
    async function OV(VV) {
      let {
        bytes: GV,
        source: FV
      } = VV;
      (0, KV.j)(!0), await (0, yV.g)(GV, FV), !0 === FV.fromStart && kV.gameBridge.send("playReplayFromStart", null)
    }
  },
  10203: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => jV,
      h: () => LV,
      i: () => MV,
      m: () => dV,
      p: () => XV
    });
    var kV = FV(10212),
      iV = FV(453),
      lV = FV(2019),
      fV = FV(130),
      KV = FV(1475),
      yV = FV(10210);
    const IV = "~potg";

    function dV(VV, GV) {
      return "start" === GV.from ? VV : null !== GV.followEntityId && kV.d.test(GV.followEntityId) ? `${VV}${IV}~${GV.followEntityId}` : `${VV}${IV}`
    }

    function XV() {
      const VV = fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM);
      return null === VV ? null : (fV.currentUrl.removeSearchParam(fV.MATCH_REPLAY_PARAM), function(VV) {
        const GV = VV.indexOf(IV),
          FV = GV < 0 ? VV : VV.slice(0, GV);
        if (!(0, kV.i)(FV)) return null;
        if (GV < 0) return {
          key: FV,
          start: {
            from: "start"
          }
        };
        const iV = VV.slice(GV + IV.length);
        return "" === iV || iV.startsWith("~") ? {
          key: FV,
          start: {
            from: "playOfTheGame",
            followEntityId: kV.d.test(iV.slice(1)) ? iV.slice(1) : null
          }
        } : null
      }(VV))
    }

    function MV() {
      return fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM)
    }

    function LV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
      if (null === GV) return VV;
      const FV = new URL(VV, window.location.origin);
      return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
    }
    async function jV(VV) {
      (0, yV.g)(yV.b.matchDownloading);
      try {
        return {
          bytes: await lV.e.getMatchReplay(await KV.userContextManager.getCurrentUserContext(), VV),
          source: {
            fileName: VV.slice(VV.lastIndexOf("/") + 1),
            matchKey: VV
          }
        }
      } catch (GV) {
        const VV = GV instanceof iV.e && 435 === GV.httpCode && (0, kV.g)(GV.responseBody) ? yV.b.matchNotKept : yV.b.matchDownloadFailed;
        throw new Error(VV.text, {
          cause: GV
        })
      } finally {
        (0, yV.e)(yV.b.matchDownloading)
      }
    }
  },
  10234: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      f: () => lV,
      h: () => iV
    });
    let kV = "/";

    function iV(VV) {
      kV = VV
    }

    function lV() {
      return kV
    }
    let fV = !1;
    async function KV(VV, GV) {
      if (!fV) {
        fV = !0;
        try {
          const [{
            reloadBloxd: kV
          }, {
            NotificationProvider: iV
          }] = await Promise.all([Promise.resolve().then((() => FV(2423))), Promise.resolve().then((() => FV(1863)))]);
          if (!VV || !0 === await iV.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void kV(GV)
        } catch (kV) {
          console.error("Leaving the replay failed", kV)
        }
        fV = !1
      }
    }
  },
  10231: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      i: () => fV
    });
    var kV = FV(2645),
      iV = FV(1863);
    async function lV(VV) {
      return !0 === await iV.NotificationProvider.showPromptPopup({
        title: VV,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function fV(VV) {
      return null === kV.gameBridge.latest("connectedGame").websocketUrl || lV(VV)
    }
  },
  10212: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      e: () => fV,
      g: () => iV,
      i: () => MV
    });
    const kV = {
      reason: "matchNotKept"
    };

    function iV(VV) {
      return "object" === typeof VV && null !== VV && VV.reason === kV.reason
    }
    const lV = "replays/m/",
      fV = 7776e6,
      KV = "A-Za-z0-9_",
      yV = new RegExp(`^${lV.replace(/\//g,"\\/")}\\d{8}\\/[${KV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function IV(VV) {
      return "string" === typeof VV && yV.test(VV)
    }
    const dV = /^[0-9A-Za-z_-]{1,24}$/;
    const XV = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${yV.source})|(${XV.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function MV(VV) {
      return IV(VV) || function(VV) {
        return "string" === typeof VV && XV.test(VV)
      }(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);