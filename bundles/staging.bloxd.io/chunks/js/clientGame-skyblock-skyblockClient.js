export const id = 33;
export const ids = [33, 69];
export const modules = {
  65985: (ii, ui, Ui) => {
    var ei = {
      "./combat_1.png": 65988,
      "./dungeon_crumbling_crypt.png": 65991,
      "./dungeon_frozen_hollow.png": 65995,
      "./dungeon_wildwood_grove.png": 66e3,
      "./dungeons.png": 66004,
      "./farming_1.png": 66011,
      "./fishing_1.png": 66017,
      "./hub.png": 66020,
      "./island.png": 66022,
      "./mining_1.png": 66028,
      "./mining_1_bridge.png": 66036,
      "./mining_1_gallery.png": 66042,
      "./mining_1_hollow.png": 66048,
      "./mining_1_village.png": 66056
    };

    function Ri(ii) {
      var ui = Wi(ii);
      return Ui(ui)
    }

    function Wi(ii) {
      if (!Ui.o(ei, ii)) {
        var ui = new Error("Cannot find module '" + ii + "'");
        throw ui.code = "MODULE_NOT_FOUND", ui
      }
      return ei[ii]
    }
    Ri.keys = function() {
      return Object.keys(ei)
    }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 65985
  },
  8162: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi,
      d: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(1470),
      li = Ui(8168),
      Gi = Ui(2579),
      Ii = Ui(4538),
      vi = Ui(8176),
      Si = Ui(1366);
    const Pi = new WeakMap;
    let Di = 0;

    function Zi(ii) {
      let ui = Pi.get(ii);
      return void 0 === ui && (ui = Di++, Pi.set(ii, ui)), ui
    }

    function Xi(ii) {
      let {
        piece: ui
      } = ii;
      return "space" === ui.kind ? (0, Si.jsx)(Si.Fragment, {
        children: ui.text
      }) : (0, Si.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${ui.delayMs}ms`
        },
        children: (0, Si.jsx)(li.c, {
          text: "icon" === ui.kind ? `[[${ui.icon}]]` : ui.text
        })
      })
    }

    function Qi(ii) {
      let {
        display: ui
      } = ii;
      const {
        selectedLanguage: Ui
      } = (0, mi.H)(), ei = (0, Wi.useMemo)((() => (0, vi.b)((0, vi.c)(ui).plan.pieces)), [ui, Ui.code]);
      return (0, Si.jsxs)("div", {
        className: Ri()("Dialogue", {
          DialogueAnimateIn: !1 !== ui.animateIn
        }),
        children: [ui.speakerName && (0, Si.jsx)(Gi.b, {
          text: ui.speakerName,
          className: "DialogueSpeaker"
        }), (0, Si.jsx)("p", {
          className: "DialogueLine",
          children: ei.map(((ii, ui) => 1 === ii.length && "space" === ii[0].kind ? ii[0].text : (0, Si.jsx)("span", {
            className: "DialogueGlue",
            children: ii.map(((ii, ui) => (0, Si.jsx)(Xi, {
              piece: ii
            }, ui)))
          }, ui)))
        })]
      })
    }
    const zi = (0, Wi.memo)((function() {
      const ii = (0, Ii.o)("dialogue");
      return (0, Si.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ii && (0, Si.jsx)(Qi, {
          display: ii
        }, Zi(ii))
      })
    }))
  },
  8168: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li
    });
    var ei = Ui(80),
      Ri = Ui(476),
      Wi = Ui(2778),
      mi = Ui(1366);

    function li(ii) {
      let {
        text: ui
      } = ii;
      const Ui = [];
      let li = "";
      return (0, Ri.Qc)(ui).forEach(((ii, ui) => {
        if ("string" === typeof ii || !(0, Wi.e)(ii.icon)) return void(li += "string" === typeof ii ? ii : ii.icon);
        const Ri = Math.max(0, li.trimEnd().search(/\S{1,12}$/));
        Ui.push((0, mi.jsxs)(ei.Fragment, {
          children: [li.slice(0, Ri), (0, mi.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [li.slice(Ri), (0, mi.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ii.icon,
              children: (0, mi.jsx)(Wi.c, {
                itemName: ii.icon,
                amount: 0
              })
            })]
          })]
        }, ui)), li = ""
      })), Ui.push(li), (0, mi.jsx)(mi.Fragment, {
        children: Ui
      })
    }
  },
  65684: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    class ei {
      constructor(ii, ui, Ui) {
        this.dS = ii, this.beforeOpen = ui, this.afterClose = Ui, this.open = !1, this.JD = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.JD && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(ii) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ii)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.JD = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.JD || (this.snapshot = this.buildSnapshot(), this.dS(this.snapshot))
      }
    }
  },
  65307: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      SkyblockEntityFacing: () => li,
      needsSkyblockEntityFacing: () => mi
    });
    var ei = Ui(451),
      Ri = Ui(3983),
      Wi = Ui(54316);

    function mi(ii, ui) {
      if (ii.metaInfo === ei.e || "Iron Guardian" === ii.type || "Gold Guardian" === ii.type) return !0;
      if ("Pig" === ii.type) return "sitting" === ii.pose;
      if ("Person" !== ii.meshKind || void 0 === ii.meshOpts) return !1;
      let Ui = null === ui || void 0 === ui ? void 0 : ui.get(ii.meshOpts);
      if (void 0 === Ui) {
        var Wi, mi;
        const ei = (0, Ri.f)(ii);
        Ui = !1, "pig_napoleon" === (null === ei || void 0 === ei || null === (Wi = ei.opts.textures) || void 0 === Wi ? void 0 : Wi.head) ? Ui = !0 : "npc_pig_head" === (null === ei || void 0 === ei || null === (mi = ei.opts.textures) || void 0 === mi ? void 0 : mi.head) && (Ui = "sitting" === ei.opts.pose || "sitting"), ui && (ui.size >= 256 && ui.clear(), ui.set(ii.meshOpts, Ui))
      }
      return "sitting" === Ui ? "sitting" === ii.pose : Ui
    }(0, Wi.e)("skyblock", ((ii, ui) => {
      ui.setFacingTolerance(mi(ii) ? 0 : null)
    }));
    class li {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ii, this.alsoVisit = ui, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ii => {
          var ui;
          const Ui = this.api.getEntityInfo(ii);
          Ui && (mi(Ui, this.meshFacingCache) && (this.api.setFacingTolerance(ii, 0), this.nextFacing.add(ii)), null === (ui = this.alsoVisit) || void 0 === ui || ui.call(this, ii, Ui))
        }
      }
      xS() {
        const {
          api: ii
        } = this, ui = this.nextFacing;
        ii.forEachEntity(this.visit);
        for (const Ui of this.facing) ui.has(Ui) || ii.setFacingTolerance(Ui, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ui
      }
      dispose() {
        for (const ii of this.facing) this.api.setFacingTolerance(ii, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  65980: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => yl
    });
    var ei = Ui(45332);
    const Ri = "island";
    var Wi = Ui(65967);

    function mi(ii, ui, Ui) {
      const ei = "local" === ui,
        mi = ii.background,
        Gi = ui => mi ? (0, Wi.c)(ui[0] - ii.mapOrigin[0], ui[2] - ii.mapOrigin[2], mi.bounds) : [50, 50],
        Ii = (ii.insideDungeon ? [] : ii.landmarks).map((ii => {
          var ui, ei;
          return {
            id: ii.id,
            name: Ui(ii.visited && ii.nameKey ? null !== (ui = ii.mapLabelKey) && void 0 !== ui ? ui : ii.nameKey : "skyblockGame:mapUnknown"),
            icon: ii.visited && null !== (ei = ii.icon) && void 0 !== ei ? ei : "unknown",
            visited: ii.visited,
            current: !1,
            position: Gi(ii.position),
            travelKind: "landmark",
            travelId: ii.id
          }
        })),
        vi = ii.zones.map((ui => {
          var ei;
          return {
            id: ui.id,
            name: Ui(ui.visited && ui.nameKey ? ui.nameKey : "skyblockGame:mapUnknown"),
            icon: ui.visited && null !== (ei = ui.icon) && void 0 !== ei ? ei : "unknown",
            visited: ui.visited,
            current: ui.id === ii.zoneId,
            position: ui.position,
            thumbnail: ui.visited ? ui.id : void 0,
            travelKind: "zone",
            travelId: ui.id
          }
        })),
        Si = ii.insideDungeon || !mi ? [] : ii.portals.map((ii => {
          var ui;
          return {
            id: ii.id,
            name: Ui(null !== (ui = ii.nameKey) && void 0 !== ui ? ui : "skyblockGame:mapUnknown"),
            icon: ii.visited ? "dungeons" === ii.destination ? "portal_orange" : "portal" : "unknown",
            visited: ii.visited,
            current: !1,
            position: Gi(ii.position),
            colour: ii.colour,
            travelKind: "zone",
            travelId: ii.destination
          }
        })),
        Pi = ei ? Ii : vi,
        Di = Pi.filter((ii => ii.visited)).length,
        Zi = mi ? (mi.bounds.mapMaxX - mi.bounds.mapMinX) / (mi.bounds.mapMaxZ - mi.bounds.mapMinZ) : 2,
        Xi = mi ? JSON.stringify([mi.bounds, ii.mapOrigin]) : "";
      return {
        local: ei,
        points: Pi,
        portals: ei ? Si : [],
        progress: Pi.length ? Ui("skyblockGame:mapDiscovered", {
          current: String(Di),
          total: String(Pi.length)
        }) : null,
        percent: Pi.length ? 100 * Di / Pi.length : 0,
        canTravel: [...Pi, ...ei ? Si : []].some((ii => ii.visited && !ii.current)),
        noLandmarks: ei && !ii.insideDungeon && 0 === Ii.length,
        background: mi ? {
          imageKey: mi.imageKey,
          fallbackImageKey: ii.zoneId,
          geometryKey: Xi,
          label: Ui(mi.labelKey),
          colour: mi.backgroundColour,
          ratio: Zi
        } : null,
        connections: li(ii.zones),
        minimap: mi ? {
          imageKey: mi.imageKey,
          fallbackImageKey: ii.zoneId,
          geometryKey: Xi,
          label: Ui(mi.labelKey),
          colour: mi.backgroundColour,
          caption: Ui(ii.zoneId === Ri ? "skyblockGame:zoneIsland" : mi.labelKey),
          width: (mi.bounds.mapMaxX - mi.bounds.mapMinX) / mi.minimapSpan * 100 + "%",
          height: (mi.bounds.mapMaxZ - mi.bounds.mapMinZ) / mi.minimapSpan * 100 + "%",
          markers: [...Ii, ...Si]
        } : null
      }
    }

    function li(ii) {
      const ui = new Set;
      return ii.flatMap((Ui => Ui.connections.flatMap((ei => {
        const Ri = ii.find((ii => ii.id === ei)),
          Wi = [Ui.id, ei].sort().join("|");
        return !Ri || ui.has(Wi) ? [] : (ui.add(Wi), [{
          id: `${Ui.id}-${ei}`,
          start: Ui.position,
          end: Ri.position,
          explored: Ui.visited && Ri.visited
        }])
      }))))
    }
    var Gi = Ui(65684);
    class Ii extends Gi.c {}
    const vi = "skyblockMapView";
    class Si extends Ii {
      constructor(ii, ui, Ui) {
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ii, Ri, Wi), this.requestTravel = ui, this.translate = Ui, this.now = mi, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = ii => {
          this.tab = ii, this.feedbackKey = "", this.emit()
        }, this.travel = (ii, ui) => {
          if (!this.map || this.pending || this.JD) return;
          const Ui = ("zone" === ii ? this.map.zones : this.map.landmarks).find((ii => ii.id === ui));
          if (Ui) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Ui && !Ui.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Ui.visited)
              if ("zone" === ii && ui === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Ui = ++this.nextRequestId;
                this.pending = {
                  requestId: Ui,
                  expiresAt: this.now() + ei.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ii,
                  mapTravelTargetId: ui,
                  mapTravelRequestId: Ui
                })
              }
            else this.feedbackKey = "skyblockGame:mapVisitFirst";
            this.emit()
          }
        }
      }
      getEntities() {
        return this.entities
      }
      setTranslator(ii) {
        this.translate = ii, this.emit()
      }
      oS(ii) {
        var ui;
        if (!this.JD)
          if ("entities" !== ii.kind)
            if ("open" !== ii.kind) {
              var Ui, ei;
              if ("snapshot" === ii.kind)(null === (Ui = ii.snapshot) || void 0 === Ui ? void 0 : Ui.zoneId) !== (null === (ei = this.map) || void 0 === ei ? void 0 : ei.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ii.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ii.kind) {
                var Ri;
                ii.requestId === (null === (Ri = this.pending) || void 0 === Ri ? void 0 : Ri.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ii.requestId === (null === (ui = this.pending) || void 0 === ui ? void 0 : ui.requestId)) {
                var Wi;
                this.pending = null, this.feedbackKey = null !== (Wi = ii.errorKey) && void 0 !== Wi ? Wi : "", null === ii.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ii.entities
      }
      xS() {
        this.pending && this.now() >= this.pending.expiresAt && (this.pending = null, this.feedbackKey = "skyblockGame:mapTravelTimeout", this.emit())
      }
      dispose() {
        this.map = null, this.pending = null, super.dispose()
      }
      isEnabled() {
        return null !== this.map
      }
      buildSnapshot() {
        return {
          presentation: this.map ? mi(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Pi = Ui(171);
    const Di = 67.5 * Math.PI / 180;

    function Zi(ii, ui) {
      const Ui = Math.abs(ii);
      if (Ui > Di || ui.trackHalfWidth <= 0) return null;
      const ei = ui.trackHalfWidth,
        Ri = ui.screenHalfWidth / (ui.tanHalfFovX * Math.max(.5, Math.cos(ui.pitch))),
        Wi = Math.min(Math.atan(.6 * ei / Ri), .75 * Di),
        mi = Ri * Math.tan(Wi);
      let li;
      if (Ui <= Wi) li = Ri * Math.tan(Ui);
      else {
        const ii = Di - Wi,
          ui = Math.max(0, Ri * ii / (Math.cos(Wi) ** 2 * (ei - mi)) - 1),
          Gi = (Ui - Wi) / ii;
        li = mi + (ei - mi) * (1 + ui) * Gi / (1 + ui * Gi)
      }
      return 50 + Math.sign(ii) * li * 50 / ei
    }
    class Xi {
      constructor(ii, ui) {
        this.map = ii, this.visited = ui, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = ui ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ii = this.map.getSnapshot().map;
        return !ii || ii.insideDungeon ? [] : ii.landmarks.filter((ii => ii.visited === this.visited)).map((ii => {
          var ui, Ui;
          return {
            id: `landmark:${ii.id}`,
            position: ii.position,
            icon: null !== (ui = ii.icon) && void 0 !== ui ? ui : "unknown",
            nameKey: null !== (Ui = ii.nameKey) && void 0 !== Ui ? Ui : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Qi {
      constructor(ii, ui, Ui, ei) {
        this.map = ii, this.kind = ui, this.position = Ui, this.alive = ei, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = ui, this.range = "enemy" === ui ? 48 : 64, this.limit = 12
      }
      bY(ii) {
        if ("enemy" !== this.kind || this.alive(ii.ke)) return this.position(ii.ke)
      }
      getPoints() {
        const ii = [];
        for (const ei of this.map.getEntities()) {
          if (ei.kind !== this.kind || "enemy" === this.kind && !this.alive(ei.compassEntityId)) continue;
          const Ri = this.position(ei.compassEntityId);
          var ui, Ui;
          if (Ri) ii.push({
            id: `${this.kind}:${ei.compassEntityId}`,
            ke: ei.compassEntityId,
            kind: this.kind,
            icon: null !== (ui = ei.icon) && void 0 !== ui ? ui : ei.npcSkin ? `npc_${ei.npcSkin}` : this.kind,
            displayName: ei.displayName,
            position: Ri,
            nameKey: null !== (Ui = ei.nameKey) && void 0 !== Ui ? Ui : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ii
      }
    }
    class zi {
      constructor(ii) {
        this.map = ii, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ii = this.map.getSnapshot().map;
        return !ii || ii.insideDungeon ? [] : ii.portals.map((ii => {
          var ui;
          return {
            id: "portal:" + ii.id,
            kind: "portal",
            position: ii.position,
            nameKey: null !== (ui = ii.nameKey) && void 0 !== ui ? ui : "skyblockGame:compassUnvisitedZone",
            icon: ii.visited ? "dungeons" === ii.destination ? "portal_orange" : "portal" : "unknown",
            colour: ii.colour
          }
        }))
      }
    }
    class Yi {
      constructor(ii) {
        this.target = ii, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const ii = this.target();
        return ii ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: ii.position,
          nameKey: ii.nameKey
        }] : []
      }
    }

    function di(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii.position;
      const Ri = ei[0] - ui[0],
        Wi = ei[2] - ui[2];
      return {
        ...ii,
        position: ei,
        offset: Pi.c.computeShortestRotation(Ui, (0, Pi.zb)([Ri, 0, Wi])),
        distance: Math.hypot(Ri, ei[1] - ui[1], Wi)
      }
    }
    let si;

    function Oi(ii, ui) {
      var Ui;
      return (null === (Ui = si) || void 0 === Ui ? void 0 : Ui.locale) !== ui && (si = {
        locale: ui,
        near: new Intl.NumberFormat(ui, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(ui, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ii < 10 ? si.near : si.far).format(ii)
    }
    class ti {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ii) {
        return this.providers.set(ii.id, ii), this.refreshAt = 0, () => {
          this.providers.get(ii.id) === ii && (this.providers.delete(ii.id), this.refreshAt = 0)
        }
      }
      frame(ii, ui, Ui) {
        if (Ui >= this.refreshAt) {
          this.refreshAt = Ui + 200, this.candidates = [];
          for (const ui of this.providers.values()) {
            if (!ui.enabled) continue;
            const Ui = ui.getPoints().map((ui => {
              const Ui = ui.position;
              return {
                point: ui,
                distance: Math.hypot(Ui[0] - ii[0], Ui[1] - ii[1], Ui[2] - ii[2])
              }
            })).filter((ii => ii.distance <= ui.range)).sort(((ii, ui) => ii.distance - ui.distance)).slice(0, ui.limit);
            for (const {
                point: ii
              }
              of Ui) this.candidates.push({
              provider: ui,
              point: ii
            })
          }
        }
        const ei = [];
        for (const {
            point: Ri,
            provider: Wi
          }
          of this.candidates) {
          if (!Wi.enabled) continue;
          const Ui = Wi.bY ? Wi.bY(Ri) : Ri.position;
          if (Ui) {
            const Wi = di(Ri, ii, ui, Ui);
            Math.abs(Wi.offset) <= Di && ei.push(Wi)
          }
        }
        return ei
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Ti = Ui(4575),
      qi = Ui(80);
    const gi = [{
        dailyRewardCoins: 1e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 3e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 4e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 5500,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 7e3,
        dailyRewardItems: []
      }, {
        dailyRewardCoins: 9e3,
        dailyRewardItems: [{
          dailyRewardItemName: "Gold Bar",
          dailyRewardItemAmount: 2
        }]
      }, {
        dailyRewardCoins: 25e3,
        dailyRewardItems: [{
          dailyRewardItemName: "Gold Bar",
          dailyRewardItemAmount: 3
        }, {
          dailyRewardItemName: "Diamond",
          dailyRewardItemAmount: 1
        }]
      }],
      ri = gi.length;

    function ki(ii) {
      return ii >= ri ? 1 : ii + 1
    }
    const ji = "skyblockQuests",
      ni = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Vi = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Hi(ii) {
      let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Ui = Math.max(0, Math.floor(ii)),
        ei = Math.floor(Ui % 1e3 / 100),
        Ri = Math.floor(Ui / 1e3),
        Wi = Ri % 60,
        mi = Math.floor(Ri / 60),
        li = mi % 60,
        Gi = Math.floor(mi / 60),
        Ii = ii => ii < 10 ? `0${ii}` : String(ii),
        vi = ui ? `.${ei}` : "";
      return Gi > 0 ? `${Gi}:${Ii(li)}:${Ii(Wi)}${vi}` : `${li}:${Ii(Wi)}${vi}`
    }
    const Ei = "skyblockDevQuests",
      fi = "none",
      Ni = {
        hub: {
          farming_1: {
            min: [4, 16, 90],
            max: [4, 18, 91],
            unlockedBlock: "Yellow Portal"
          },
          mining_1: {
            min: [95, 16, 2],
            max: [97, 18, 2],
            unlockedBlock: "Cyan Portal"
          },
          combat_1: {
            min: [207, 36, 49],
            max: [208, 38, 49],
            unlockedBlock: "Red Portal"
          },
          fishing_1: {
            min: [6, 20, 149],
            max: [6, 22, 150],
            unlockedBlock: "Blue Portal"
          }
        },
        combat_1: {
          tower_roof: {
            min: [202, 69, 151],
            max: [203, 71, 151],
            unlockedBlock: "Red Portal",
            lockedBlock: "Grey Portal"
          },
          tower_exit: {
            min: [202, 80, 133],
            max: [203, 82, 133],
            unlockedBlock: "Red Portal",
            lockedBlock: "Grey Portal"
          }
        }
      },
      yi = "Compressed Messy Stone",
      Ki = {
        "Grass Block": "Useless Soil",
        "Pine Grass Block": "Useless Soil",
        "Jungle Grass Block": "Useless Soil",
        "Dry Grass Block": "Useless Soil",
        "Overgrown Grass Block": "Useless Soil",
        "Overgrown Pine Grass Block": "Useless Soil",
        "Overgrown Jungle Grass Block": "Useless Soil",
        "Overgrown Dry Grass Block": "Useless Soil",
        Dirt: "Messy Dirt",
        Sand: "Sandstone",
        Gravel: "Smooth Andesite"
      },
      ci = ["Stone", "Diorite", "Andesite", "Granite"],
      oi = new Set(ci),
      Fi = (Object.keys(Ki), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const xi = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function ai(ii, ui) {
      const Ui = Math.floor(5 * ii / (2 * ui + 1));
      return Math.min(4, Math.max(0, Ui))
    }
    var Ai = Ui(780);
    var Mi = Ui(13656);
    var bi = Ui(65253),
      Ji = Ui(4573),
      wi = Ui(31),
      Bi = Ui(13405);
    const Li = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Ci = 1e3;

    function iu(ii) {
      return Math.max(0, ii)
    }

    function uu(ii) {
      return 1 + .01 * iu(ii)
    }

    function Uu(ii) {
      return 1 + .005 * iu(ii)
    }

    function eu(ii) {
      return 1 + .005 * iu(ii)
    }

    function Ru(ii) {
      return .01 * iu(ii)
    }

    function Wu(ii) {
      return 150 / (150 + iu(ii))
    }

    function mu(ii) {
      return 1 + .002 * iu(ii)
    }

    function lu(ii) {
      return Math.round(10 * ii) / 10
    }

    function Gu(ii, ui) {
      switch (ii) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: lu(100 * (Uu(ui) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: lu(100 * (uu(ui) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: lu(100 * (eu(ui) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: lu(100 * Ru(ui))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: lu(100 * (1 - Wu(ui)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: lu(100 * (mu(ui) - 1))
          }
      }
    }

    function Iu(ii) {
      return "farming" === ii ? 200 : 100
    }

    function vu(ii, ui) {
      if (!Number.isSafeInteger(ii) || ii < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Ui = Iu(ui),
        ei = ii => function(ii, ui) {
          return Iu(ii) * ui * (ui + 1) / 2
        }(ui, ii);
      let Ri = Math.min(Ci, Math.floor((Math.sqrt(8 * ii / Ui + 1) - 1) / 2));
      return Ri < Ci && ei(Ri + 1) <= ii ? Ri++ : ei(Ri) > ii && Ri--, {
        totalXp: ii,
        level: Ri,
        xpIntoLevel: ii - ei(Ri),
        xpForNextLevel: Ri === Ci ? null : Ui * (Ri + 1)
      }
    }
    const Su = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Pu(ii) {
      return Su.has(ii)
    }
    const Du = new Set(Pi.pb);

    function Zu(ii) {
      return Du.has(ii)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Xu = {
        "Maple Log": 10,
        "Pine Log": 10,
        "Plum Log": 10,
        "Cedar Log": 10,
        "Aspen Log": 10,
        "Jungle Log": 10,
        "Palm Log": 10,
        "Pear Log": 10,
        "Cherry Log": 10,
        "Spectral Log": 10,
        "Mango Log": 10
      },
      Qu = {
        Stone: 2,
        Diorite: 18,
        Granite: 18,
        Andesite: 18,
        "Coal Ore": 10,
        "Iron Ore": 15,
        "Gold Ore": 20,
        "Diamond Ore": 30,
        "Moonstone Ore": 40,
        "Block of Coal": 15,
        "Block of Gold": 30
      },
      zu = {
        ...Qu,
        ...Object.fromEntries(Object.entries(Fi).map((ii => {
          let [ui, Ui] = ii;
          return [ui, 9 * Qu[Ui]]
        })))
      },
      Yu = {
        Watermelon: 10,
        Melon: 10,
        "Wheat|FreshlyGrown": 10,
        "Rice|FreshlyGrown": 10,
        "Corn Plant|FreshlyGrown": 10,
        "Chili Pepper Plant|FreshlyGrown": 10,
        "Chili Pepper Plant|Lava|FreshlyGrown": 10,
        "Tomato Plant|FreshlyGrown": 10,
        "Tomato Plant|Top|FreshlyGrown": 10,
        "Carrot Plant|FreshlyGrown": 10,
        "Potato Plant|FreshlyGrown": 10,
        "Sugar Cane Plant|FreshlyGrown": 10,
        "Sugar Cane Plant|Top|FreshlyGrown": 10,
        "Coffee Plant|FreshlyGrown": 10,
        "Lettuce Plant|FreshlyGrown": 10,
        "Cauliflower Plant|FreshlyGrown": 10,
        "Parsnip Plant|FreshlyGrown": 10,
        "Red Cabbage Plant|FreshlyGrown": 10,
        "Beetroot Plant|FreshlyGrown": 10
      },
      du = {
        Wheatfish: 25,
        Darter: 25,
        "Sunset Minnow": 25,
        "Root Flounder": 25,
        "Greenfin Loach": 25,
        "Red Strongfish": 30,
        "Green Strongfish": 30,
        "Boomerang Fish": 30,
        Seahorse: 30,
        "Spined Stickleback": 30,
        "Moon Strongfish": 40,
        "Boulder Bass": 40,
        "Grass Snapper": 40,
        "Crystalized Wheatfish": 55,
        "Moonstone Pupfish": 55,
        "Reedglass Minnow": 35,
        "Mangrove Herring": 35,
        "Mudline Perch": 35,
        "Coastal Mullet": 35,
        "Reef Sardine": 35,
        "Root Perch": 40,
        "Aether Minnow": 40,
        "Driftwood Catfish": 45,
        "Tri-Pointed Needlefish": 70,
        "Threadfin Bream": 40,
        "Mudbelly Tilapia": 40,
        "Rotslab Eel": 40,
        "Polarflash Electron": 45,
        Hatchetfish: 45,
        "Mireback Carp": 50,
        "Blackwater Bream": 50,
        "Stone Grouper": 55,
        "Shadeback Ray": 60,
        "Glacial Silverfish": 60,
        "Moonlit Boomerang Fish": 90,
        "Murkborne Ray": 90,
        "Bamboo Catfish": 50,
        "Mossback Arapaima": 60,
        "Murk Stingray": 65,
        "Channel Sawfish": 70,
        "Boned Sturgeon": 75,
        Oarfish: 90,
        Snakehead: 160,
        "Eldertide Leviathan": 250,
        Pithead: 50,
        "Electric Eel": 60,
        "Shadow Darter": 60,
        "Abyss Carp": 65,
        "Nomai Moray": 75,
        "Silver Dragonfish": 80,
        "Giant Moray": 100,
        Coelacanth: 250,
        "Frost Herring": 60,
        "Permafrost Halibut": 70,
        "Glacial Lanternfish": 80,
        "Frozen Grenadier": 85,
        "Blackfin Icefish": 100,
        Moonfish: 120,
        "Alpha Moon Strongfish": 140,
        "Deepwater Lanternfish": 300,
        "Pearlescent Moonfish": 300,
        "Game Dev Fish": 50
      };
    const su = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Ou = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function tu(ii) {
      return `rgb(${Ou[ii].join(", ")})`
    }

    function Tu(ii, ui, Ui) {
      if (!Ui) return ii(ui);
      const ei = {};
      for (const [Ri, Wi] of Object.entries(Ui)) ei[Ri] = "string" === typeof Wi ? Wi : ii(Wi.translationKey);
      return ii(ui, ei)
    }
    class qu {
      constructor(ii, ui) {
        this.now = ii, this.getJournal = ui, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(ii) {
        const ui = hu(ii);
        if (ui) this.pending.push(ii);
        else {
          const ui = this.pending.findIndex(hu);
          this.pending.splice(-1 === ui ? this.pending.length : ui, 0, ii)
        }
        return (null === this.current || null !== this.followUp && !ui) && (this.advance(), !0)
      }
      setHeld(ii) {
        return this.held = ii, !ii && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      xS() {
        const ii = this.getJournal(),
          ui = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === ui ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === ui || void 0 === ui ? void 0 : ui.kind) && ii && ii.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === ui || void 0 === ui ? void 0 : ui.kind)) {
          const ii = this.findFollowUp(this.current);
          if ("step" !== (null === ii || void 0 === ii ? void 0 : ii.kind) || ii.questId !== ui.questId || ii.step.id !== ui.step.id) return this.showFollowUp(ii, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ii, ui, Ui) {
        var ei, Ri, Wi, mi;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ii, Ui);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ii);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ii, ui);
        const {
          questCompletionKind: li,
          questCompletionNameKey: Gi
        } = this.current, Ii = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, vi = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Si = "step" === (null === (ei = this.followUp) || void 0 === ei ? void 0 : ei.kind) ? this.followUp : null, Pi = "explore" === (null === (Ri = this.followUp) || void 0 === Ri ? void 0 : Ri.kind);
        let Di;
        return Di = Pi ? ii("skyblockGame:questExploreTitle") : null !== Si ? "quest" === li ? ii("skyblockGame:questNextQuestTitle", {
          quest: ii(Si.questNameKey)
        }) : ii("skyblockGame:questNextStepTitle") : ii("started" === li ? "skyblockGame:questStartedTitle" : "quest" === li ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? li : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Di,
          name: Pi ? ui("skyblockGame:questExploreName") : null !== Si ? Tu(ui, Si.step.nameKey, Si.step.nameParams) : Tu(ui, Gi, Ii),
          description: Pi ? ui("skyblockGame:questExploreDescription") : null === Si ? null : Tu(ui, Si.step.descriptionKey, Si.step.descriptionParams),
          reward: null === this.followUp && vi > 0 ? ui("skyblockGame:questCoinRewardSuffix", {
            amount: vi.toLocaleString(Ui)
          }) : null,
          iconItem: null !== (Wi = null === Si || void 0 === Si ? void 0 : Si.step.questIconItem) && void 0 !== Wi ? Wi : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Si && (null === (mi = this.getJournal()) || void 0 === mi ? void 0 : mi.trackedQuestId) === Si.questId ? Si.step.nameKey : null
        }
      }
      getSkillLevelView(ii, ui, Ui) {
        let {
          skill: ei,
          beforeLevel: Ri,
          level: Wi
        } = ii;
        const mi = Gu(ei, Ri),
          li = Gu(ei, Wi);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: ui(`skyblockGame:${ei}`),
          name: ui("skyblockGame:skillLevelUp", {
            to: Wi.toLocaleString(Ui)
          }),
          description: mi.percent === li.percent ? null : ui(`${li.translationKey}Change`, {
            before: mi.percent.toLocaleString(Ui),
            after: li.percent.toLocaleString(Ui)
          }),
          reward: null,
          iconItem: su[ei],
          accent: tu(ei),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ii, ui) {
        let {
          landmarkNameKey: Ui
        } = ii;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: ui("skyblockGame:landmarkDiscovered"),
          name: ui(Ui),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ii, ui, Ui) {
        let {
          titleKey: ei,
          textKey: Ri,
          params: Wi = {},
          nameKeys: mi = {},
          iconItem: li = null
        } = ii;
        const Gi = {
          ...Wi
        };
        for (const [Ii, vi] of Object.entries(mi)) Gi[Ii] = ui(vi);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: ui(ei),
          name: Ui(Ri, Gi),
          description: null,
          reward: null,
          iconItem: li,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var ii;
        if (null !== this.followUp) return 5600;
        switch (null === (ii = this.current) || void 0 === ii ? void 0 : ii.questCompletionKind) {
          case "quest":
            return 4800;
          case "started":
            return 4e3;
          case "skillLevel":
            return 3e3;
          case "landmark":
            return 3500;
          case "npcNote":
            return 8e3;
          default:
            return 2400
        }
      }
      showFollowUp(ii, ui) {
        null === ii || this.held ? this.advance() : (this.followUp = ii, this.token++, this.shownAt = this.now(), this.expiresAt = null !== ui && void 0 !== ui ? ui : this.shownAt + this.durationMs())
      }
      findFollowUp(ii) {
        var ui;
        const Ui = this.getJournal();
        if (!Ui || this.hasPendingQuestPopup() || hu(ii)) return null;
        const ei = "started" === ii.questCompletionKind ? Ui.active.some((ui => ui.id === ii.questCompletionQuestId)) : "quest" === ii.questCompletionKind ? Ui.completed.some((ui => ui.id === ii.questCompletionQuestId)) : [...Ui.active, ...Ui.completed].some((ui => ui.id === ii.questCompletionQuestId && ui.subquests.some((ui => ui.id === ii.questCompletionStepId && "completed" === ui.status))));
        if (!ei) return null;
        if ("quest" === ii.questCompletionKind && 0 === Ui.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Ri = Ui.active.find((ii => ii.id === Ui.trackedQuestId)),
          Wi = null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.subquests.find((ii => "ready" === ii.status))) && void 0 !== ui ? ui : null === Ri || void 0 === Ri ? void 0 : Ri.subquests.find((ii => "active" === ii.status));
        return Wi ? {
          kind: "step",
          questId: Ri.id,
          questNameKey: Ri.nameKey,
          step: Wi
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ii => !hu(ii)))
      }
      advance() {
        var ii;
        this.current = this.held ? null : null !== (ii = this.pending.shift()) && void 0 !== ii ? ii : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function hu(ii) {
      return gu(ii.questCompletionKind)
    }

    function gu(ii) {
      return "skillLevel" === ii || "landmark" === ii || "npcNote" === ii
    }
    var ru = Ui(65732),
      ku = Ui(65781),
      ju = Ui(65490),
      nu = Ui(3999);
    const Vu = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Hu(ii) {
      const ui = new nu.k(ii);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Vu.map((ii => {
          let {
            lobes: Ui,
            amount: ei
          } = ii;
          return {
            lobes: Ui[Math.floor(ui.next() * Ui.length)],
            amount: ei[0] + ui.next() * (ei[1] - ei[0]),
            phase: 2 * ui.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Eu(ii) {
      let {
        radius: ui,
        squareness: Ui,
        wobbles: ei,
        samples: Ri
      } = ii;
      const Wi = [];
      for (let mi = 0; mi < Ri; mi++) {
        const ii = 2 * Math.PI * mi / Ri,
          li = Math.cos(ii),
          Gi = Math.sin(ii),
          Ii = ui * (Math.abs(li) ** Ui + Math.abs(Gi) ** Ui) ** (-1 / Ui) * ei.reduce(((ui, Ui) => {
            let {
              lobes: ei,
              amount: Ri,
              phase: Wi
            } = Ui;
            return ui + Ri * Math.sin(ei * ii + Wi)
          }), 1);
        Wi.push(`${(50+Ii*li).toFixed(2)} ${(50+Ii*Gi).toFixed(2)}`)
      }
      return `M${Wi.join("L")}Z`
    }
    var fu = Ui(4800);
    const Nu = `${Ui(6929).s}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class yu {
      constructor() {
        this.compassSpacing = 1, this.compassSize = {
          trackHalfWidth: 0,
          screenHalfWidth: 0
        }, this.compass = null, this.terrain = null, this.searchAreaPath = {
          seed: "",
          d: ""
        }, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markerIcon = null, this.waypointMarkerSize = {
          width: 0,
          height: 0
        }, this.waypointInset = {
          x: 8,
          top: 8,
          bottom: 8
        }, this.viewport = {
          width: 0,
          height: 0
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.JD = !1, this.mountCompass = ii => {
          var ui;
          if (null === (ui = this.stopLayout) || void 0 === ui || ui.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ii || this.JD) return;
          const Ui = ii.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ii,
            track: Ui,
            label: ii.querySelector(".SkyblockCompassLabel")
          }, Ui.replaceChildren();
          for (let Ri = 0; Ri < 4; Ri++) {
            const ii = document.createElement("span");
            ii.className = "SkyblockCompassCardinal", Ui.appendChild(ii), this.cardinals.push(ii)
          }
          const ei = (0, ju.d)(Nu, [ii], this.layout);
          this.stopLayout = () => {
            ei(), Ui.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ii => {
          this.terrain = this.JD ? null : ii, this.render(this.frame)
        }, this.mountMinimapSearchArea = ii => {
          this.mountSearchArea("minimap", ii)
        }, this.mountMapSearchArea = ii => {
          this.mountSearchArea("map", ii)
        }, this.mountPlayer = ii => {
          this.player = this.JD ? null : ii, this.render(this.frame)
        }, this.mountWaypoint = ii => {
          var ui, Ui;
          if (null === (ui = this.stopWaypoint) || void 0 === ui || ui.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ii || this.JD) return;
          const ei = ii.querySelector(".SkyblockQuestWaypointMarker");
          ei.replaceChildren((0, ku.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ii,
            marker: ei,
            clip: ii.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ii.querySelector(".SkyblockQuestWaypointText"),
            label: ii.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ii.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ii.querySelector(".SkyblockQuestWaypointHint")
          };
          const Ri = () => {
              this.waypointMarkerSize = {
                width: ei.offsetWidth,
                height: ei.offsetHeight
              }, this.waypointInset = {
                x: ei.offsetWidth / 2 + 8,
                top: ei.offsetHeight + 8,
                bottom: 8
              }
            },
            Wi = new ResizeObserver((() => {
              Ri(), this.render(this.frame)
            }));
          Wi.observe(ei, {
            box: "border-box"
          });
          const mi = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", mi), null === (Ui = window.visualViewport) || void 0 === Ui || Ui.addEventListener("resize", mi), this.stopWaypoint = () => {
            var ii;
            Wi.disconnect(), window.removeEventListener("resize", mi), null === (ii = window.visualViewport) || void 0 === ii || ii.removeEventListener("resize", mi)
          }, mi(), Ri(), this.render(this.frame)
        }, this.mountWaypointOrigin = ii => {
          var ui;
          if (null === (ui = this.stopWaypointOrigin) || void 0 === ui || ui.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ii && !this.JD ? Number(ii.dataset.notificationToken) : null, ii && !this.JD && !(0, fu.e)()) {
            const ui = {
              nameKey: ii.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = ui;
            const Ui = () => {
                const Ui = ii.getBoundingClientRect();
                ui.x = (Ui.left + Ui.width / 2) / window.innerWidth * 100, ui.y = (Ui.top + Ui.height / 2) / window.innerHeight * 100
              },
              ei = new ResizeObserver(Ui);
            ei.observe(ii.parentElement), ei.observe(ii), window.addEventListener("resize", Ui), this.stopWaypointOrigin = () => {
              ei.disconnect(), window.removeEventListener("resize", Ui)
            }, Ui()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ii = this.compass.root,
            ui = getComputedStyle(ii),
            Ui = getComputedStyle(document.documentElement),
            ei = parseFloat(Ui.fontSize),
            Ri = parseFloat(ui.getPropertyValue("--compass-icon-size")) * ei,
            Wi = "1" === ui.getPropertyValue("--compass-fit-top").trim(),
            mi = Wi ? 1 : 8,
            li = Array.from(document.querySelectorAll(Nu), (ii => {
              var ui;
              return (null !== (ui = ii.querySelector(".MiddleTextTop")) && void 0 !== ui ? ui : ii).getBoundingClientRect()
            })).filter((ii => ii.width > 0 && ii.height > 0));
          let Gi = (parseFloat(Ui.getPropertyValue("--notchTop")) || 0) + mi,
            Ii = "";
          if (Wi) {
            const ui = window.innerWidth / 2,
              Ui = ii.getBoundingClientRect().height,
              Wi = [Gi, ...li.map((ii => Math.max(Gi, ii.bottom + mi)))].sort(((ii, ui) => ii - ui));
            for (const ii of Wi) {
              let Wi = ui - 8;
              for (const ei of li) ei.bottom + mi <= ii || ei.top >= ii + Ui + mi || (Wi = Math.min(Wi, ei.right <= ui ? ui - ei.right - 8 : ei.left - ui - 8));
              const vi = 2 * Wi - Ri;
              if (vi >= 16 * ei) {
                Ii = `${vi}px`, Gi = ii;
                break
              }
            }
          }
          ii.style.maxWidth !== Ii && (ii.style.maxWidth = Ii);
          const vi = ii.getBoundingClientRect(),
            Si = this.compassSize.trackHalfWidth;
          if (vi.width > 0) {
            const ii = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ii.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Ri / ii.width
          }
          if (!Ii)
            for (const Pi of li) Pi.right > vi.left - 8 && Pi.left < vi.right + 8 && (Gi = Math.max(Gi, Pi.bottom + mi));
          ii.style.top = `${Gi}px`, this.compassSize.trackHalfWidth !== Si && this.render(this.frame)
        }
      }
      mountSearchArea(ii, ui) {
        this.searchAreas[ii] = this.JD ? null : ui, this.render(this.frame)
      }
      render(ii) {
        if (this.JD) return;
        if (this.frame = ii, this.compass && (Ku(this.compass.root, !ii), ii)) {
          const ui = this.compassSize.trackHalfWidth / 50;
          ii.compass.cardinals.forEach(((ii, Ui) => {
            const ei = this.cardinals[Ui];
            ei.textContent !== ii.name && (ei.textContent = ii.name), Ku(ei, ii.hidden), ei.style.translate = ii.left * ui + "px"
          }));
          const Ui = new Set;
          ii.compass.markers.forEach(((ei, Ri) => {
            var Wi;
            Ui.add(ei.id);
            let mi = this.markers.get(ei.id);
            mi || (mi = document.createElement("span"), mi.className = "SkyblockCompassMarker", this.markers.set(ei.id, mi), this.compass.track.appendChild(mi)), mi.dataset.icon !== ei.icon && (mi.dataset.icon = ei.icon, mi.replaceChildren((0, ku.b)(ei.icon))), mi.style.color = null !== (Wi = ei.colour) && void 0 !== Wi ? Wi : "", mi.style.translate = ei.left * ui + "px", mi.style.zIndex = String(ii.compass.markers.length - Ri), mi.title !== ei.name && (mi.title = ei.name)
          }));
          for (const [ii, ei] of this.markers) Ui.has(ii) || (ei.remove(), this.markers.delete(ii));
          this.compass.label.textContent !== ii.compass.label && (this.compass.label.textContent = ii.compass.label)
        }
        this.terrain && (Ku(this.terrain, !(null !== ii && void 0 !== ii && ii.minimap)), null !== ii && void 0 !== ii && ii.minimap && (this.terrain.style.transform = ii.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ii.minimap.iconRotation)));
        const ui = null === ii || void 0 === ii ? void 0 : ii.searchArea;
        for (const Ui of [this.searchAreas.minimap, this.searchAreas.map])
          if (Ui && (Ku(Ui, !ui), ui)) {
            if (this.searchAreaPath.seed !== ui.shapeSeed && (this.searchAreaPath = {
                seed: ui.shapeSeed,
                d: Eu(Hu(ui.shapeSeed))
              }), Ui.dataset.shapeSeed !== ui.shapeSeed) {
              Ui.dataset.shapeSeed = ui.shapeSeed;
              for (const ii of Ui.querySelectorAll("path")) ii.setAttribute("d", this.searchAreaPath.d)
            }
            Ui.style.left = `${ui.left}%`, Ui.style.top = `${ui.top}%`, Ui.style.width = `${ui.width}%`, Ui.style.height = `${ui.height}%`
          } if (this.player && (Ku(this.player, !(null !== ii && void 0 !== ii && ii.player) || ii.player.hidden), null !== ii && void 0 !== ii && ii.player && (this.player.style.left = `${ii.player.left}%`, this.player.style.top = `${ii.player.top}%`, this.player.style.setProperty("--map-player-rotation", ii.player.rotation))), this.waypoint) {
          const {
            root: ui,
            marker: Ui,
            clip: ei,
            text: Ri,
            label: Wi,
            distance: mi,
            hint: li
          } = this.waypoint, Gi = !(null !== ii && void 0 !== ii && ii.waypoint) || null !== ii.waypoint.popupToken && ii.waypoint.popupToken !== this.waypointOriginToken;
          Ku(ui, Gi);
          let Ii = 1;
          const vi = this.waypointLaunch;
          if (!Gi && vi && ii.waypoint.nameKey === vi.nameKey) {
            const ii = performance.now();
            vi.startedAt ??= ii, Ii = Math.min(1, Math.max(0, (ii - vi.startedAt - 450) / 1e3)), Ui.style.opacity = String(Math.min(1, (ii - vi.startedAt) / 150)), 1 === Ii && (this.waypointLaunch = null)
          } else Ui.style.opacity = "", vi && null !== vi.startedAt && (this.waypointLaunch = null);
          if (ui.classList.toggle("Launching", Ii < 1), null !== ii && void 0 !== ii && ii.waypoint) {
            const ui = this.waypointInset,
              Gi = "quest_talk" === ii.waypoint.markerIcon ? function(ii, ui, Ui) {
                if (!ii.text || null === ii.blockHeight || 0 === ii.nearness) return ii;
                const ei = ii.blockHeight / 100 * Ui.height,
                  Ri = -ii.nearness * (cu * ei + ui.width / 2),
                  Wi = ii.nearness * (ou * ei + ui.height / 2);
                return {
                  ...ii,
                  text: {
                    x: ii.text.x + Ri / Ui.width * 100,
                    y: ii.text.y + Wi / Ui.height * 100
                  }
                }
              }(ii.waypoint, this.waypointMarkerSize, this.viewport) : ii.waypoint,
              Si = (0, ru.c)(Gi, ui, this.viewport),
              Pi = Ii * Ii * (3 - 2 * Ii),
              Di = Ii < 1 ? vi.x + (Si.x - vi.x) * Pi : Si.x,
              Zi = Ii < 1 ? vi.y + (Si.y - vi.y) * Pi : Si.y;
            Ui.style.translate = `${Di}vw ${Zi}vh`, ei.style.clipPath = `inset(${ui.top}px ${ui.x}px ${ui.bottom}px)`, Ku(Ri, Ii < 1 || !ii.waypoint.text), Ri.style.opacity = String(1 - ii.waypoint.nearness), ii.waypoint.text && (Ri.style.translate = `${ii.waypoint.text.x}vw ${ii.waypoint.text.y}vh`), Wi.textContent !== ii.waypoint.name && (Wi.textContent = ii.waypoint.name), this.markerIcon !== ii.waypoint.markerIcon && (this.markerIcon = ii.waypoint.markerIcon, Ui.replaceChildren((0, ku.b)(this.markerIcon))), mi.textContent !== ii.waypoint.distance && (mi.textContent = ii.waypoint.distance), Ku(li, null === ii.waypoint.hint), null !== ii.waypoint.hint && li.textContent !== ii.waypoint.hint && (li.textContent = ii.waypoint.hint)
          }
        }
      }
      dispose() {
        var ii, ui;
        this.mountWaypointOrigin(null), this.render(null), null === (ii = this.stopLayout) || void 0 === ii || ii.call(this), this.stopLayout = null, null === (ui = this.stopWaypoint) || void 0 === ui || ui.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.JD = !0
      }
    }

    function Ku(ii, ui) {
      ii.hidden !== ui && (ii.hidden = ui)
    }
    const cu = .55,
      ou = .6;
    var Fu = Ui(65962);
    const xu = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class au {
      constructor(ii, ui, Ui, ei) {
        this.map = ii, this.quests = ui, this.compass = Ui, this.display = new yu, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.JD = !1, this.snapshot = null, this.texts = new Map, this.translate = ei
      }
      setTranslator(ii, ui) {
        this.translate = ii, this.locale = ui, this.metresFormat = new Intl.NumberFormat(ui), this.texts.clear()
      }
      translateCached(ii, ui) {
        const Ui = void 0 === ui ? ii : `${ii} ${ui}`;
        let ei = this.texts.get(Ui);
        return void 0 === ei && (this.texts.size >= 500 && this.texts.clear(), ei = this.translate(ii, void 0 === ui ? void 0 : {
          distance: ui
        }), this.texts.set(Ui, ei)), ei
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ii, ui, Ui) {
        if (this.JD) return;
        if (!ii) return this.snapshot = null, void this.display.render(null);
        const ei = this.map.getSnapshot().map,
          Ri = Ui.cameraHeading,
          mi = {
            ...this.display.compassSize,
            tanHalfFovX: Ui.tanHalfFovX,
            pitch: Ui.cameraPitch
          },
          li = [];
        if (ei)
          for (const Wi of this.compass.frame(ii, Ri, ui)) {
            const ii = Zi(Wi.offset, mi);
            null !== ii && li.push({
              ...Wi,
              left: ii
            })
          }
        const Gi = function(ii, ui) {
            const Ui = [],
              ei = ii => "quest" === ii.kind ? ii.distance - 1 : ii.distance,
              Ri = [...ii].sort(((ii, ui) => ei(ii) - ei(ui) || ii.id.localeCompare(ui.id)));
            for (const Wi of Ri) {
              let ii = !1;
              if ("quest" !== Wi.kind)
                for (const ei of Ui)
                  if (Math.abs(ei.left - Wi.left) < ui) {
                    ii = !0;
                    break
                  } ii || Ui.push(Wi)
            }
            return Ui
          }(li, this.display.compassSpacing),
          Ii = function(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Ui = null;
            for (const ei of ii) Math.abs(ei.offset) <= ui && (!Ui || ei.distance < Ui.distance || ei.distance === Ui.distance && Math.abs(ei.offset) < Math.abs(Ui.offset)) && (Ui = ei);
            return Ui
          }(Gi),
          vi = ii => {
            var ui;
            return null !== (ui = ii.displayName) && void 0 !== ui ? ui : this.translateCached(ii.nameKey)
          },
          Si = {
            compass: {
              markers: Gi.map((ii => ({
                id: ii.id,
                icon: ii.icon,
                colour: ii.colour,
                name: vi(ii),
                left: ii.left
              }))),
              cardinals: Fu.c.map((ii => {
                let {
                  name: ui,
                  bearing: Ui
                } = ii;
                const ei = Zi(Pi.c.computeShortestRotation(Ri, Ui), mi);
                return {
                  name: ui,
                  left: null !== ei && void 0 !== ei ? ei : 0,
                  hidden: null === ei
                }
              })),
              label: Ii ? `${vi(Ii)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Oi(Ii.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== ei && void 0 !== ei && ei.background) {
          const ui = ii[0] - ei.mapOrigin[0],
            Ui = ii[2] - ei.mapOrigin[2],
            {
              rotation: mi,
              transform: li
            } = (0, Wi.f)(ui, Ui, Ri, ei.background.bounds);
          Si.minimap = {
            transform: li,
            iconRotation: -mi + "rad"
          };
          const [Gi, Ii] = (0, Wi.c)(ui, Ui, ei.background.bounds);
          Si.player = {
            left: Gi,
            top: Ii,
            hidden: Gi < 0 || Ii < 0 || Gi > 100 || Ii > 100,
            rotation: -mi + "rad"
          }
        }
        const {
          waypoint: Di
        } = this.quests.getSnapshot();
        if ("search" === (null === Di || void 0 === Di ? void 0 : Di.questMarkerIcon) && null !== ei && void 0 !== ei && ei.background) {
          const {
            bounds: ii
          } = ei.background, [ui, Ui] = (0, Wi.c)(Di.position[0] - ei.mapOrigin[0], Di.position[2] - ei.mapOrigin[2], ii);
          Si.searchArea = {
            left: ui,
            top: Ui,
            width: 6400 / (ii.mapMaxX - ii.mapMinX),
            height: 6400 / (ii.mapMaxZ - ii.mapMinZ),
            shapeSeed: Di.nameKey
          }
        }
        const Xi = this.quests.getNotificationSnapshot(),
          Qi = "completion" === (null === Xi || void 0 === Xi ? void 0 : Xi.phase) && !gu(Xi.kind);
        if (Di && !Qi) {
          const ui = Math.hypot(...Di.position.map(((ui, Ui) => ui - ii[Ui]))),
            ei = Math.round(ui),
            Ri = "talk" === Di.questMarkerIcon ? Math.min(1, Math.max(0, (10 - ui) / 5)) : 0,
            Wi = Ui.projectWorldPosToViewport(Di.position),
            mi = Wi && Ui.projectWorldPosToViewport([Di.position[0], Di.position[1] - 1, Di.position[2]]);
          Si.waypoint = {
            ...Ui.projectWorldPosToScreenPos(Di.position),
            text: Wi,
            nearness: Ri * Ri * (3 - 2 * Ri),
            blockHeight: Wi && mi ? mi.y - Wi.y : null,
            name: this.translateCached(Di.nameKey),
            nameKey: Di.nameKey,
            markerIcon: Di.questMarkerIcon ? xu[Di.questMarkerIcon] : "quest",
            popupToken: (null === Xi || void 0 === Xi ? void 0 : Xi.waypointNameKey) === Di.nameKey ? Xi.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(ei)),
            hint: "search" === Di.questMarkerIcon && Math.hypot(Di.position[0] - ii[0], Di.position[2] - ii[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Si, this.display.render(Si)
      }
      dispose() {
        this.JD = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Au = "skyblockSkillsView";
    class Mu extends Ii {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ui = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii => ii,
          ei = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Ri = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ii => ii;
        super(ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = ui, this.translate = Ui, this.locale = ei, this.itemName = Ri, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ii => {
          this.selected = ii, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(ii, ui, Ui) {
        this.translate = ii, ui !== this.locale && (this.numberFormat = new Intl.NumberFormat(ui)), this.locale = ui, this.itemName = Ui, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ii) {
        let ui = this.skillText.get(ii);
        return ui || (ui = {
          label: this.translate(`skyblockGame:${ii}`),
          description: this.translate(`skyblockGame:${ii}Description`)
        }, this.skillText.set(ii, ui)), ui
      }
      sources(ii) {
        if ("mining" === ii || "fishing" === ii) return this.buildSources(ii);
        let ui = this.sourceText.get(ii);
        return ui || (ui = this.buildSources(ii), this.sourceText.set(ii, ui)), ui
      }
      buildSources(ii) {
        const ui = this.translate;
        return "exploration" === ii ? [ui("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), ui("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ii ? [ui("skyblockGame:logSource", {
          xp: this.number(Xu["Maple Log"])
        })] : "combat" === ii ? [ui("skyblockGame:creatureKillSource"), ui("skyblockGame:noEnvironmentalXp")] : "farming" === ii ? [ui("skyblockGame:cropSource", {
          xp: this.number(Yu["Wheat|FreshlyGrown"])
        }), ui("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), ui("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ii ? zu : du).map((ii => {
          let [Ui, ei] = ii;
          return ui("skyblockGame:itemXpSource", {
            item: this.itemName(Ui),
            xp: this.number(ei)
          })
        }))
      }
      number(ii) {
        return this.numberFormat.format(ii)
      }
      benefit(ii, ui) {
        const Ui = Gu(ii, ui);
        return this.translate(Ui.translationKey, {
          bonus: this.number(Ui.percent)
        })
      }
      oS(ii) {
        if (!this.JD) {
          if ("snapshot" === ii.kind) this.progress = ii.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ii.kind && this.progress) {
            const {
              award: ui
            } = ii;
            this.progress = {
              ...this.progress,
              [ui.skill]: ui.after
            };
            for (const [ii, ei] of this.pending) ei.skill === ui.skill && this.pending.delete(ii);
            const Ui = ui.after.level > ui.before.level;
            this.recordGain(ui.skill, ui.amount, Ui ? ++this.nextLevelUpToken : null), Ui && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: ui.skill,
              beforeLevel: ui.before.level,
              level: ui.after.level
            })
          } else {
            if ("rejectBlock" === ii.kind) return void this.rejectBlock(ii.position);
            if ("open" === ii.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ii, ui, Ui) {
        if (!this.progress || this.JD || Ui) return;
        const ei = function(ii, ui) {
          const Ui = ii.split("|")[0];
          return "Air" === ui || ui === `Barkless ${ii}` ? Object.hasOwn(Xu, Ui) ? {
            skill: "foraging",
            amount: Xu[Ui]
          } : "Air" !== ui ? null : Object.hasOwn(zu, ii) ? {
            skill: "mining",
            amount: zu[ii]
          } : Pu(ii) ? {
            skill: "farming",
            amount: 10
          } : Zu(ii) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Yu, ii) ? {
            skill: "farming",
            amount: Yu[ii]
          } : Object.hasOwn(Ki, ii) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(ui, "Air");
        if (!ei) return;
        const Ri = ii.join(",");
        if (this.pending.has(Ri)) return;
        const Wi = this.predictedProgress(ei.skill).totalXp + ei.amount;
        Number.isSafeInteger(Wi) && (this.pending.set(Ri, {
          ...ei,
          expires: this.now() + 2e3
        }), this.recordGain(ei.skill, 0), this.emit())
      }
      rejectBlock(ii) {
        this.pending.delete(ii.join(",")) && this.emit()
      }
      xS() {
        if (this.JD) return;
        let ii = !1;
        for (const [ui, Ui] of this.pending) Ui.expires <= this.now() && (this.pending.delete(ui), ii = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ii = !0), ii && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ii, ui) {
        var Ui, ei;
        let Ri = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Wi = (null === (Ui = this.recent) || void 0 === Ui ? void 0 : Ui.skill) === ii && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          mi = (null === (ei = this.recent) || void 0 === ei ? void 0 : ei.skill) === ii && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ii,
          confirmed: Wi + ui,
          expires: this.now() + 3e3,
          levelUpToken: null !== Ri && void 0 !== Ri ? Ri : mi
        }
      }
      pendingXp(ii) {
        let ui = 0;
        for (const Ui of this.pending.values()) Ui.skill === ii && (ui += Ui.amount);
        return ui
      }
      predictedProgress(ii) {
        const ui = this.progress[ii],
          Ui = this.pendingXp(ii);
        return Ui ? vu(ui.totalXp + Ui, ii) : ui
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ii, ui, Ui;
        const ei = this.progress ? Li.map((ii => {
            const ui = this.predictedProgress(ii);
            return {
              ...this.text(ii),
              icon: su[ii],
              benefit: this.benefit(ii, ui.level),
              sources: this.sources(ii),
              id: ii,
              selected: ii === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(ui.level)
              }),
              xp: null === ui.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(ui.xpIntoLevel),
                target: this.number(ui.xpForNextLevel)
              }),
              percent: null === ui.xpForNextLevel ? 100 : Math.min(100, ui.xpIntoLevel / ui.xpForNextLevel * 100)
            }
          })) : [],
          Ri = ei.find((ii => {
            var ui;
            return ii.id === (null === (ui = this.recent) || void 0 === ui ? void 0 : ui.skill)
          })),
          Wi = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: ei,
          detail: null !== (ii = ei.find((ii => ii.selected))) && void 0 !== ii ? ii : null,
          overallLevel: this.progress ? Li.reduce(((ii, ui) => ii + this.predictedProgress(ui).level), 0) : null,
          hud: Ri && Wi > 0 ? {
            skill: Ri,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Wi)
            }),
            levelUpToken: null !== (ui = null === (Ui = this.recent) || void 0 === Ui ? void 0 : Ui.levelUpToken) && void 0 !== ui ? ui : null,
            colour: tu(Ri.id)
          } : null
        }
      }
    }
    const bu = Math.max(1600, 600, 950) + 400,
      Ju = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      wu = "skyblockQuestsView",
      Bu = "skyblockQuestNotificationView";
    class pu extends Ii {
      constructor(ii, ui, Ui) {
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          li = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ii, Ri, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = ui, this.translate = Ui, this.now = Wi, this.locale = mi, this.publishNotification = li, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
          enabled: !1,
          open: !1,
          active: [],
          completed: [],
          completedExpanded: !1,
          detail: null,
          tracked: null,
          trackedStepPulse: 0,
          waypoint: null,
          compassTarget: null
        }, this.getNotificationSnapshot = () => this.notificationSnapshot, this.showTracked = () => {
          var ii, ui;
          this.selected = null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.trackedQuestId) && void 0 !== ii ? ii : null, this.show()
        }, this.select = ii => {
          this.selected = ii, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ii = this.snapshot.detail;
          !this.JD && null !== ii && void 0 !== ii && ii.canTrack && (this.trackReplyDeadline = this.now() + ei.d, this.requestTracking(ii.id), this.emit())
        }, this.viewDialogue = () => {
          const ii = this.snapshot.detail;
          var ui;
          ii && (null === (ui = this.onViewDialogue) || void 0 === ui || ui.call(this, ii.id))
        }, this.notifications = new qu(Wi, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ii, ui;
        return null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.trackedQuestId) && void 0 !== ii ? ii : null
      }
      notify(ii) {
        !this.JD && this.notifications.enqueue(ii) && this.emitNotification()
      }
      setNotificationsHeld(ii) {
        (this.notifications.setHeld(ii) || ii) && this.emitNotification()
      }
      xS() {
        var ii, ui;
        if (this.JD) return;
        this.notifications.xS() && this.emitNotification();
        let Ui = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Ui = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Ui = !0);
        const ei = Lu(this.authoritative);
        null !== ei && void 0 !== ei && null !== (ii = ei.questClock) && void 0 !== ii && ii.running && this.clockText(ei) !== (null === (ui = this.snapshot.tracked) || void 0 === ui ? void 0 : ui.clock) && (Ui = !0), Ui && this.emit()
      }
      setTranslator(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ii, this.locale = ui, this.emitNotification(), this.emit()
      }
      oS(ii) {
        if (!this.JD)
          if ("completion" === ii.kind) this.notify(ii.questCompletion);
          else if ("landmark" === ii.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ii.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ii.kind) {
          var ui, Ui, ei;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ii.npcNoteTitleKey,
            textKey: ii.npcNoteTextKey,
            params: null !== (ui = ii.npcNoteParams) && void 0 !== ui ? ui : {},
            nameKeys: null !== (Ui = ii.npcNoteNameKeys) && void 0 !== Ui ? Ui : {},
            iconItem: null !== (ei = ii.npcNoteIconItem) && void 0 !== ei ? ei : null
          })
        } else if ("open" === ii.kind) this.show();
        else if ("guidance" === ii.kind) this.waypoint = ii.waypoint, this.compassTarget = ii.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ii.kind) {
          this.authoritative = ii.snapshot, this.notifications.xS() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const ui = this.trackedStepPulse;
          this.updateTrackedStepPulse(ii.snapshot), this.emit(), this.trackedStepPulse > ui && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.JD || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ii;
        return null !== (ii = this.translateWithIcons) && void 0 !== ii ? ii : this.translate
      }
      clockText(ii) {
        const ui = ii.questClock;
        if (!ui) return null;
        const Ui = ui.elapsedMs + (ui.running ? this.now() - this.receivedAt : 0);
        return void 0 === ui.countdownFromMs ? Hi(Ui, !1) : Hi(1e3 * Math.ceil(Math.max(0, ui.countdownFromMs - Ui) / 1e3), !1)
      }
      updateTrackedStepPulse(ii) {
        var ui, Ui, ei;
        const Ri = Lu(ii);
        if (!Ri) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Wi = ii => Ri.subquests.filter((ui => ii(ui.status))).map((ii => ii.id)),
          mi = Wi((ii => "completed" === ii || "skipped" === ii)),
          li = Wi((ii => "locked" !== ii)),
          Gi = (null === (ui = this.trackedSteps) || void 0 === ui ? void 0 : ui.questId) === Ri.id && Ri.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Gi) {
          const ii = mi.filter((ii => !Gi.finished.has(ii))),
            ui = Wi((ii => "active" === ii || "ready" === ii)).filter((ii => !Gi.unlocked.has(ii)));
          ii.length > 0 && this.trackedStepPulse++, (ii.length > 0 || ui.length > 0) && (this.trackedChange = {
            finished: new Set(ii),
            unlocked: new Set(ui),
            expiresAt: this.now() + bu
          })
        } else {
          var Ii;
          this.trackedStepPulse = (null === (Ii = this.trackedSteps) || void 0 === Ii ? void 0 : Ii.questId) === Ri.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Ri.id,
          progress: Ri.progress,
          finished: new Set([...null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.finished) && void 0 !== Ui ? Ui : [], ...mi]),
          unlocked: new Set([...null !== (ei = null === Gi || void 0 === Gi ? void 0 : Gi.unlocked) && void 0 !== ei ? ei : [], ...li])
        }
      }
      entry(ii, ui) {
        var Ui, ei;
        const Ri = ii.id === (null === (Ui = this.authoritative) || void 0 === Ui ? void 0 : Ui.trackedQuestId),
          Wi = null !== this.trackReplyDeadline,
          mi = this.questTextTranslator(),
          li = ii.subquests.map((ui => {
            var Ui, ei, Wi, li, Gi, Ii;
            const vi = null !== (Ui = ui.handInNpcName) && void 0 !== Ui ? Ui : ii.giverName,
              Si = this.translate("skyblockGame:progress", {
                current: ui.progress.toLocaleString(this.locale),
                target: ui.target.toLocaleString(this.locale)
              }),
              Pi = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: vi ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [ui.status],
              Di = "active" === ui.status || "ready" === ui.status;
            return {
              id: ui.id,
              name: Tu(mi, ui.nameKey, ui.nameParams),
              description: Tu(mi, ui.descriptionKey, ui.descriptionParams),
              progress: Si,
              status: ui.status,
              statusLabel: Pi ? this.translate(Pi, {
                npc: vi
              }) : Si,
              iconItem: Di && null !== (ei = ui.questIconItem) && void 0 !== ei ? ei : null,
              barPercent: "active" === ui.status && ui.showsProgressBar ? Math.min(100, 100 * ui.progress / ui.target) : null,
              justFinished: Ri && null !== (Wi = null === (li = this.trackedChange) || void 0 === li ? void 0 : li.finished.has(ui.id)) && void 0 !== Wi && Wi,
              justUnlocked: Ri && null !== (Gi = null === (Ii = this.trackedChange) || void 0 === Ii ? void 0 : Ii.unlocked.has(ui.id)) && void 0 !== Gi && Gi
            }
          }));
        return {
          id: ii.id,
          name: Tu(mi, ii.nameKey, ii.nameParams),
          description: Tu(mi, ii.descriptionKey, ii.descriptionParams),
          progress: ui ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ii.progress.toLocaleString(this.locale),
            target: ii.target.toLocaleString(this.locale)
          }),
          completed: ui,
          tracked: Ri,
          selected: ii.id === this.selected,
          canTrack: !ui && !Ri && !Wi,
          trackLabel: this.translate(Ri ? "skyblockGame:trackingQuest" : Wi ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ii.id,
          subquests: li,
          focusStep: null !== (ei = li.find((ii => null !== ii.barPercent))) && void 0 !== ei ? ei : null,
          clock: this.clockText(ii)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii;
        const vi = [...null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.active) && void 0 !== ii ? ii : [], ...null !== (Ui = null === (ei = this.authoritative) || void 0 === ei ? void 0 : ei.completed) && void 0 !== Ui ? Ui : []];
        var Si, Pi, Di, Zi;
        vi.some((ii => ii.id === this.selected)) || (this.selected = null !== (Si = null !== (Pi = null === (Di = this.authoritative) || void 0 === Di ? void 0 : Di.trackedQuestId) && void 0 !== Pi ? Pi : null === (Zi = vi[0]) || void 0 === Zi ? void 0 : Zi.id) && void 0 !== Si ? Si : null);
        const Xi = null !== (Ri = null === (Wi = this.authoritative) || void 0 === Wi ? void 0 : Wi.active.map((ii => this.entry(ii, !1)))) && void 0 !== Ri ? Ri : [];
        Xi.sort(((ii, ui) => Number(ui.tracked) - Number(ii.tracked)));
        const Qi = null !== (mi = null === (li = this.authoritative) || void 0 === li ? void 0 : li.completed.map((ii => this.entry(ii, !0)))) && void 0 !== mi ? mi : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Xi,
          completed: Qi,
          completedExpanded: this.completedExpanded,
          detail: null !== (Gi = [...Xi, ...Qi].find((ii => ii.selected))) && void 0 !== Gi ? Gi : null,
          tracked: null !== (Ii = Xi.find((ii => ii.tracked))) && void 0 !== Ii ? Ii : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function Lu(ii) {
      var ui;
      return null !== (ui = null === ii || void 0 === ii ? void 0 : ii.active.find((ui => ui.id === ii.trackedQuestId))) && void 0 !== ui ? ui : null
    }
    const Cu = "skyblockDungeonsView";
    class iU extends Ii {
      constructor(ii, ui) {
        let Ui = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          ei = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = ui, this.locale = Ui, this.requestEnter = ei, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = ii => {
          this.selected = ii, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const ii = this.pickerEntry(),
            ui = null === ii || void 0 === ii ? void 0 : ii.difficulties[this.pageIndex];
          void 0 !== ui && null !== ui.unlockedBoss && (this.close(), this.requestEnter(ii.id, ui.difficulty))
        }
      }
      setTranslator(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ii, this.locale = ui, this.emit()
      }
      oS(ii) {
        var ui, Ui;
        if (!this.JD) return "open" === ii.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ii.kind ? "snapshot" === ii.kind && (this.authoritative = ii.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (ui = null === (Ui = this.pickerEntry()) || void 0 === Ui ? void 0 : Ui.difficulties.length) && void 0 !== ui ? ui : 1) - 1)), null === ii.snapshot && this.open ? this.close() : this.emit()) : this.choose(ii.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ii) {
        var ui;
        const Ui = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.dungeons.find((ui => ui.id === ii));
        void 0 !== Ui ? this.open && this.pickerDungeonId === ii || (this.pickerDungeonId = ii, this.pageIndex = Math.max(0, Ui.difficulties.findLastIndex((ii => null !== ii.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ii}`)
      }
      turnTo(ii) {
        var ui, Ui;
        const ei = null !== (ui = null === (Ui = this.pickerEntry()) || void 0 === Ui ? void 0 : Ui.difficulties.length) && void 0 !== ui ? ui : 0;
        ii < 0 || ii >= ei || ii === this.pageIndex || (this.pageIndex = ii, this.emit())
      }
      pickerEntry() {
        var ii, ui;
        return null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.dungeons.find((ii => ii.id === this.pickerDungeonId))) && void 0 !== ii ? ii : null
      }
      difficulty(ii) {
        const ui = ii.completions > 0,
          Ui = null === ii.bestMs ? null : Hi(ii.bestMs);
        return {
          difficulty: ii.difficulty,
          label: this.translate(ni[ii.difficulty]),
          colour: Vi[ii.difficulty],
          beaten: ui,
          bestTime: Ui,
          completions: ii.completions,
          summary: ui ? [null === Ui ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Ui
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ii.completions.toLocaleString(this.locale)
          })].filter((ii => null !== ii)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ii) {
        const ui = ii.difficulties.map((ii => this.difficulty(ii))),
          Ui = ui.filter((ii => ii.beaten)).length;
        return {
          id: ii.id,
          name: this.translate(ii.nameKey),
          selected: ii.id === this.selected,
          beatenSummary: `${Ui} / ${ui.length}`,
          difficulties: ui
        }
      }
      picker() {
        const ii = this.pickerEntry();
        if (null === ii || 0 === ii.difficulties.length) return null;
        const ui = ii.difficulties.map(((ui, Ui) => {
          var ei, Ri, Wi, mi;
          const li = ui.unlockedBoss,
            Gi = null === li ? this.lockedHint(ii, Ui) : null;
          return {
            ...this.difficulty(ui),
            unlocked: null !== li,
            bossName: null === li ? null : this.translate(li.bossNameKey),
            bossMobType: null !== (ei = null === li || void 0 === li ? void 0 : li.bossMobType) && void 0 !== ei ? ei : null,
            bossMobVariation: null !== (Ri = null === li || void 0 === li ? void 0 : li.bossMobVariation) && void 0 !== Ri ? Ri : null,
            lockedHint: null !== (Wi = null === Gi || void 0 === Gi ? void 0 : Gi.text) && void 0 !== Wi ? Wi : null,
            lockedHintHighlight: null !== (mi = null === Gi || void 0 === Gi ? void 0 : Gi.highlight) && void 0 !== mi ? mi : null,
            current: Ui === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ii.nameKey),
          pages: ui,
          page: ui[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < ui.length - 1
        }
      }
      lockedHint(ii, ui) {
        var Ui, ei, Ri;
        if (0 === ui && "number" === typeof ii.combatLevelLock) {
          const ui = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ii.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: ui,
            colour: tu("combat"),
            icon: su.combat
          })
        }
        const Wi = null !== (Ui = null === (ei = this.authoritative) || void 0 === ei ? void 0 : ei.dungeons) && void 0 !== Ui ? Ui : [],
          mi = ui > 0 ? ii : null !== (Ri = Wi[Wi.indexOf(ii) - 1]) && void 0 !== Ri ? Ri : null,
          li = ui > 0 ? ii.difficulties[ui - 1] : null === mi || void 0 === mi ? void 0 : mi.difficulties[0];
        if (null === mi || void 0 === li) return null;
        const Gi = this.translate(mi.nameKey);
        if (null === li.unlockedBoss) return mi === ii ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, li.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Gi
        }, li.difficulty);
        const Ii = this.translate(li.unlockedBoss.bossNameKey);
        return mi === ii ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Ii
        }, li.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Ii,
            dungeon: Gi
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ii, ui, Ui) {
        return this.hintHighlighting(ii, ui, "difficulty", {
          name: this.translate(ni[Ui]),
          colour: Vi[Ui],
          icon: null
        })
      }
      hintHighlighting(ii, ui, Ui, ei) {
        let {
          name: Ri,
          colour: Wi,
          icon: mi
        } = ei;
        const li = this.translate(ii, {
          ...ui,
          [Ui]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ii, {
            ...ui,
            [Ui]: Ri
          }),
          highlight: 2 === li.length ? {
            before: li[0],
            name: Ri,
            after: li[1],
            colour: Wi,
            icon: mi
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ii, ui, Ui;
        const ei = null !== (ii = null === (ui = this.authoritative) || void 0 === ui ? void 0 : ui.dungeons) && void 0 !== ii ? ii : [];
        var Ri, Wi;
        ei.some((ii => ii.id === this.selected)) || (this.selected = null !== (Ri = null === (Wi = ei[0]) || void 0 === Wi ? void 0 : Wi.id) && void 0 !== Ri ? Ri : null);
        const mi = ei.map((ii => this.entry(ii)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: mi,
          detail: null !== (Ui = mi.find((ii => ii.selected))) && void 0 !== Ui ? Ui : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const uU = ["mining", "farming", "foraging", "fishing", "combat"],
      UU = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      eU = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function RU() {
      for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
      return ui.map(((ii, ui) => ({
        amount: ii,
        coins: UU[ui],
        xp: eU[ui]
      })))
    }
    const WU = RU(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      mU = RU(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      lU = RU(50, 100, 250, 500, 1e3, 2500, 5e3),
      GU = RU(25, 50, 100, 250, 500, 1e3),
      IU = RU(10, 25, 50, 100, 250, 500, 1e3),
      vU = RU(1, 5, 10, 25, 50);

    function SU(ii, ui) {
      return {
        id: ii,
        category: "fishing",
        item: ui,
        drops: [ui],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IU
      }
    }
    const PU = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: mU
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: lU
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: lU
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: GU
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: GU
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: mU
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: WU
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: WU
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: WU
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: lU
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: mU
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: mU
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: mU
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: lU
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: lU
      }, SU("wheatfish", "Wheatfish"), SU("darter", "Darter"), SU("sunset_minnow", "Sunset Minnow"), SU("root_flounder", "Root Flounder"), SU("greenfin_loach", "Greenfin Loach"), SU("red_strongfish", "Red Strongfish"), SU("green_strongfish", "Green Strongfish"), SU("boomerang_fish", "Boomerang Fish"), SU("seahorse", "Seahorse"), SU("spined_stickleback", "Spined Stickleback"), SU("moon_strongfish", "Moon Strongfish"), SU("boulder_bass", "Boulder Bass"), SU("grass_snapper", "Grass Snapper"), SU("crystal_wheatfish", "Crystalized Wheatfish", vU), SU("moonstone_pupfish", "Moonstone Pupfish", vU), SU("reedglass_minnow", "Reedglass Minnow"), SU("mangrove_herring", "Mangrove Herring"), SU("mudline_perch", "Mudline Perch"), SU("coastal_mullet", "Coastal Mullet"), SU("reef_sardine", "Reef Sardine"), SU("root_perch", "Root Perch"), SU("driftwood_catfish", "Driftwood Catfish"), SU("aether_minnow", "Aether Minnow"), SU("needlefish", "Tri-Pointed Needlefish"), SU("threadfin_bream", "Threadfin Bream"), SU("mudbelly_tilapia", "Mudbelly Tilapia"), SU("rotslab_eel", "Rotslab Eel"), SU("polarflash_electron", "Polarflash Electron"), SU("mireback_carp", "Mireback Carp"), SU("blackwater_bream", "Blackwater Bream"), SU("stone_grouper", "Stone Grouper"), SU("shadeback_ray", "Shadeback Ray"), SU("glacial_silverfish", "Glacial Silverfish"), SU("hatchetfish", "Hatchetfish"), SU("moonlit_boomerang", "Moonlit Boomerang Fish"), SU("murkborne_ray", "Murkborne Ray"), SU("bamboo_catfish", "Bamboo Catfish"), SU("mossback_arapaima", "Mossback Arapaima"), SU("murk_stingray", "Murk Stingray"), SU("channel_sawfish", "Channel Sawfish"), SU("boned_sturgeon", "Boned Sturgeon"), SU("oarfish", "Oarfish"), SU("snakehead", "Snakehead", vU), SU("eldertide_leviathan", "Eldertide Leviathan", vU), SU("pithead", "Pithead"), SU("electric_eel", "Electric Eel"), SU("shadow_darter", "Shadow Darter"), SU("abyss_carp", "Abyss Carp"), SU("nomai_moray", "Nomai Moray"), SU("silver_dragonfish", "Silver Dragonfish"), SU("giant_moray", "Giant Moray"), SU("coelacanth", "Coelacanth", vU), SU("frost_herring", "Frost Herring"), SU("permafrost_halibut", "Permafrost Halibut"), SU("glacial_lanternfish", "Glacial Lanternfish"), SU("frozen_grenadier", "Frozen Grenadier"), SU("blackfin_icefish", "Blackfin Icefish"), SU("moonfish", "Moonfish"), SU("alpha_strongfish", "Alpha Moon Strongfish"), SU("deep_lanternfish", "Deepwater Lanternfish", vU), SU("pearlescent_moonfish", "Pearlescent Moonfish", vU), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: mU
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: GU
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: GU
      }],
      DU = (new Map(PU.map((ii => [ii.id, ii]))), new Map),
      ZU = new Map;
    for (const Kl of PU) {
      for (const [ii, ui] of Object.entries(null !== (XU = Kl.blocks) && void 0 !== XU ? XU : {})) {
        var XU;
        DU.set(ii, {
          collection: Kl,
          amount: ui
        })
      }
      for (const ii of null !== (QU = Kl.drops) && void 0 !== QU ? QU : []) {
        var QU;
        ZU.set(ii, Kl)
      }
    }

    function zU(ii, ui) {
      let Ui = 0;
      for (; Ui < ii.tiers.length && ui >= ii.tiers[Ui].amount;) Ui++;
      return Ui
    }
    const YU = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function dU(ii) {
      return YU[ii - 1]
    }
    const sU = "skyblockCollectionsView";
    class OU extends Ii {
      constructor(ii, ui) {
        let Ui = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          ei = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ii => ii;
        super(ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = ui, this.locale = Ui, this.itemName = ei, this.counts = null, this.category = "mining", this.selected = PU[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = ii => {
          this.category = ii, this.selected = this.inCategory(ii)[0].id, this.emit()
        }, this.select = ii => {
          this.selected = ii, this.emit()
        }
      }
      setTranslator(ii, ui, Ui) {
        this.translate = ii, this.locale = ui, this.itemName = Ui, this.emit()
      }
      oS(ii) {
        if (!this.JD)
          if ("collOpen" !== ii.kind) {
            (ii.collFull || null === this.counts) && (this.counts = new Map);
            for (const [ui, Ui] of ii.collCounts) this.counts.set(ui, Ui);
            this.emit()
          } else this.show()
      }
      dispose() {
        this.counts = null, super.dispose()
      }
      isEnabled() {
        return null !== this.counts
      }
      buildSnapshot() {
        var ii;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const ui = this.inCategory(this.category).map((ii => this.collectionView(ii))),
          Ui = PU.reduce(((ii, ui) => ii + this.tierOf(ui)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: uU.map((ii => this.categoryView(ii))),
          collections: ui,
          detail: null !== (ii = ui.find((ii => ii.selected))) && void 0 !== ii ? ii : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Ui)
          })
        }
      }
      categoryView(ii) {
        const ui = this.inCategory(ii),
          Ui = ui.reduce(((ii, ui) => ii + this.tierOf(ui)), 0),
          ei = ui.reduce(((ii, ui) => ii + ui.tiers.length), 0);
        return {
          id: ii,
          label: this.translate(`skyblockGame:${ii}`),
          icon: su[ii],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Ui),
            target: this.number(ei)
          }),
          selected: ii === this.category
        }
      }
      collectionView(ii) {
        var ui, Ui;
        const ei = null !== (ui = this.counts.get(ii.id)) && void 0 !== ui ? ui : 0,
          Ri = zU(ii, ei),
          Wi = null !== (Ui = ii.tiers[Ri]) && void 0 !== Ui ? Ui : null,
          mi = 0 === Ri ? 0 : ii.tiers[Ri - 1].amount;
        return {
          id: ii.id,
          name: this.itemName(ii.item),
          icon: ii.item,
          selected: ii.id === this.selected,
          locked: 0 === ei,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(ei)
          }),
          tier: 0 === Ri ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Ri),
          percent: null === Wi ? 100 : Math.min(100, (ei - mi) / (Wi.amount - mi) * 100),
          progress: null === Wi ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(ei),
            target: this.number(Wi.amount)
          }),
          nextReward: null === Wi ? null : this.reward(ii, Wi.coins, Wi.xp)
        }
      }
      reward(ii, ui, Ui) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(ui),
          xp: this.number(Ui),
          skill: this.translate(`skyblockGame:${ii.category}`)
        })
      }
      tierLabel(ii) {
        return this.translate("skyblockGame:collectionTier", {
          tier: dU(ii)
        })
      }
      tierOf(ii) {
        var ui;
        return zU(ii, null !== (ui = this.counts.get(ii.id)) && void 0 !== ui ? ui : 0)
      }
      inCategory(ii) {
        return PU.filter((ui => ui.category === ii))
      }
      number(ii) {
        return ii.toLocaleString(this.locale)
      }
    }
    const tU = "skyblockPortalTransitView",
      TU = "skyblockPortalArrival";
    class qU {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.dS = ii, this.storage = ui, this.now = Ui, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      oS(ii) {
        const ui = {
          zoneNameKey: ii.transitZoneNameKey,
          variation: ii.transitZoneVariation,
          colour: ii.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(TU, ui), this.show("departure", ui.zoneNameKey, ui.colour, ii.transitDurationMs, ii.transitDurationMs + 1500, (() => {
          this.storage.removeItem(TU)
        }))
      }
      resumeArrival(ii) {
        const ui = this.storage.getItem(TU);
        this.storage.removeItem(TU), null === ui || ui.variation !== ii || this.now() - ui.departedAt > 3e4 || this.show("arrival", ui.zoneNameKey, ui.colour, 3200, 2e4)
      }
      finishArrival(ii) {
        var ui;
        "arrival" === (null === (ui = this.view) || void 0 === ui ? void 0 : ui.phase) && this.view.token === ii && (this.clearTimer(), this.view = null, this.dS(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ii, ui, Ui, ei, Ri, Wi) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ii,
          zoneNameKey: ui,
          colour: Ui,
          durationMs: ei
        }, this.dS(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.dS(null), null === Wi || void 0 === Wi || Wi()
        }), Ri)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const hU = "skyblockDailyRewardView",
      gU = "skyblockDailyRewardCoin";
    class rU {
      constructor(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          mi = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          li = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Gi = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.dS = ii, this.isBusy = ui, this.holdQuestPopups = Ui, this.onHeldCoinsChanged = ei, this.onCoinLanded = Ri, this.onStarted = Wi, this.onFinished = mi, this.onItemLanded = li, this.now = Gi, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ii, ui;
        return null !== (ii = null === (ui = this.playing) || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null
      }
      getHeldCoins() {
        var ii, ui;
        let Ui = 0;
        for (const ei of this.held) Ui += ei.coins;
        return Ui - (null !== (ii = null === (ui = this.playing) || void 0 === ui ? void 0 : ui.released) && void 0 !== ii ? ii : 0)
      }
      oS(ii) {
        "dailyRewardClaimed" !== ii.kind ? (this.queue.push(ii), this.xS()) : this.held.push({
          coins: ii.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      xS() {
        const ii = this.now();
        if (null === this.playing) return this.releaseUnshown(ii), void this.startNext(ii);
        const ui = this.playing,
          Ui = ii - ui.startedAt,
          ei = ui.view.flyingCoins,
          Ri = function(ii, ui) {
            let Ui = 0;
            for (; Ui < ui && jU(Ui, ui) <= ii;) Ui++;
            return Ui
          }(Ui, ei);
        if (Ri !== ui.landed) {
          for (let ii = Ri - ui.landed > 2 ? Ri - 1 : ui.landed; ii < Ri; ii++) this.onCoinLanded(ii, ei);
          ui.landed = Ri, ui.released = Math.round(ui.view.coins * Ri / ei), this.onHeldCoinsChanged()
        }
        for (; ui.itemsLanded < ui.view.items.length && 2e3 + 160 * ui.itemsLanded + 630 <= Ui;) this.onItemLanded(ui.itemsLanded), ui.itemsLanded++;
        Ui >= ui.view.durationMs && (this.finish(), this.startNext(ii))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.dS(null)
      }
      startNext(ii) {
        if (0 === this.queue.length || this.isBusy()) return;
        const ui = this.queue.shift();
        this.token++;
        const Ui = {
          token: this.token,
          day: ui.dailyRewardDay,
          coins: ui.dailyRewardCoins,
          items: ui.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: ui.dailyRewardDay === ri ? 24 : 14
        };
        this.playing = {
          view: Ui,
          startedAt: ii,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.dS(Ui), this.onStarted(Ui)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.dS(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ii) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const ui = this.held.length;
        this.held = this.held.filter((ui => ii - ui.receivedAt < 6e4)), this.held.length !== ui && this.onHeldCoinsChanged()
      }
    }

    function kU(ii, ui) {
      return 450 + 715 * ii / (ui - 1)
    }

    function jU(ii, ui) {
      return kU(ii, ui) + 650
    }
    const nU = "skyblockMailboxView";
    class VU {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.dS = ii, this.isBusy = ui, this.onStarted = Ui, this.now = ei, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ii => ii
      }
      getSnapshot() {
        var ii, ui;
        return null !== (ii = null === (ui = this.playing) || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null
      }
      setItemName(ii) {
        this.itemName = ii
      }
      oS(ii) {
        this.waiting.push(...ii.mailLetters), this.xS()
      }
      xS() {
        const ii = this.now();
        null !== this.playing && ii - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.dS(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ii)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.dS(null)
      }
      start(ii) {
        const ui = this.waiting.slice(0, 3);
        this.token++;
        const Ui = {
          token: this.token,
          letters: ui.map((ii => this.toView(ii))),
          more: this.waiting.length - ui.length,
          durationMs: 4500 + 700 * ui.length
        };
        this.waiting = [], this.playing = {
          view: Ui,
          startedAt: ii
        }, this.dS(Ui), this.onStarted(Ui)
      }
      toView(ii) {
        return {
          coins: ii.mailCoins,
          items: ii.mailItems.map((ii => {
            var ui;
            return {
              itemName: ii.mailItemName,
              amount: ii.mailItemAmount,
              label: null !== (ui = ii.mailItemLabel) && void 0 !== ui ? ui : this.itemName(ii.mailItemName)
            }
          })),
          reasonKey: ii.mailReasonKey,
          reasonParams: ii.mailReasonParams
        }
      }
    }
    const HU = "skyblockQuestGraphView",
      EU = "skyblockDevQuestJump";

    function fU(ii) {
      if (0 === ii.length) return "";
      const ui = [`M ${ii[0].x} ${ii[0].y}`];
      for (let ei = 1; ei < ii.length - 1; ei++) {
        const Ui = ii[ei + 1];
        ui.push(`Q ${ii[ei].x} ${ii[ei].y} ${(ii[ei].x+Ui.x)/2} ${(ii[ei].y+Ui.y)/2}`)
      }
      const Ui = ii[ii.length - 1];
      return ui.push(`L ${Ui.x} ${Ui.y}`), ui.join(" ")
    }

    function NU(ii, ui) {
      return ii < ui ? `${ii}|${ui}` : `${ui}|${ii}`
    }
    class yU extends Ii {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          mi = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          li = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ii, Ui, ei), this.translate = ui, this.requestJump = Ri, this.requestArrive = Wi, this.storage = mi, this.now = li, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = ii => {
          ii !== this.hoveredId && (this.hoveredId = ii, this.emit())
        }, this.jump = ii => {
          this.close(), this.requestJump(ii)
        }
      }
      oS(ii) {
        if (!this.JD)
          if ("graph" !== ii.kind) {
            if ("jumping" === ii.kind) {
              const ui = {
                questId: ii.graphQuestId,
                variation: ii.graphVariation,
                completes: ii.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(EU, ui)
            }
          } else {
            const ui = ++this.graphCount;
            Ui.e(168).then((() => Ui(9761))).then((Ui => {
              let {
                default: ei
              } = Ui;
              this.JD || ui !== this.graphCount || (this.layout = function(ii, ui, Ui) {
                var ei, Ri;
                const Wi = new ii.graphlib.Graph;
                Wi.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Wi.setDefaultEdgeLabel((() => ({})));
                const mi = new Set;
                for (const vi of ui) mi.add(vi.graphQuestId), Wi.setNode(vi.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const li = Ui.filter((ii => mi.has(ii.graphFromId) && mi.has(ii.graphToId) && ii.graphFromId !== ii.graphToId)),
                  Gi = new Map;
                for (const vi of [...li].sort(((ii, ui) => Number("awaits" === ii.graphEdgeKind) - Number("awaits" === ui.graphEdgeKind)))) {
                  const ii = NU(vi.graphFromId, vi.graphToId);
                  Gi.has(ii) || (Gi.set(ii, vi), Wi.setEdge(vi.graphFromId, vi.graphToId))
                }
                ii.layout(Wi);
                const Ii = Wi.graph();
                return {
                  width: Math.ceil(null !== (ei = Ii.width) && void 0 !== ei ? ei : 0),
                  height: Math.ceil(null !== (Ri = Ii.height) && void 0 !== Ri ? Ri : 0),
                  nodes: ui.map((ii => {
                    var ui, Ui;
                    const ei = Wi.node(ii.graphQuestId);
                    return {
                      node: ii,
                      left: (null !== (ui = ei.x) && void 0 !== ui ? ui : 0) - 95,
                      top: (null !== (Ui = ei.y) && void 0 !== Ui ? Ui : 0) - 26
                    }
                  })),
                  edges: li.map((ii => {
                    var ui;
                    const Ui = Gi.get(NU(ii.graphFromId, ii.graphToId)),
                      ei = null !== (ui = Wi.edge(Ui.graphFromId, Ui.graphToId).points) && void 0 !== ui ? ui : [];
                    return {
                      edge: ii,
                      key: `${ii.graphFromId}|${ii.graphToId}|${ii.graphEdgeKind}`,
                      path: fU(Ui.graphFromId === ii.graphFromId ? ei : [...ei].reverse())
                    }
                  })),
                  plans: new Map(ui.map((ii => [ii.graphQuestId, new Set([ii.graphQuestId, ...ii.graphPlanIds])])))
                }
              }(ei, ii.graphNodes, ii.graphEdges), this.show())
            })).catch((ii => {
              console.error("The quest graph could not be laid out", ii)
            }))
          }
      }
      resumeJump(ii) {
        const ui = this.storage.getItem(EU);
        this.storage.removeItem(EU), null === ui || ui.variation !== ii || this.now() - ui.departedAt > 6e4 || this.requestArrive(ui.questId, ui.completes)
      }
      setTranslator(ii) {
        this.translate = ii, this.emit()
      }
      dispose() {
        this.layout = null, this.hoveredId = null, super.dispose()
      }
      onClosed() {
        this.hoveredId = null
      }
      isEnabled() {
        return null !== this.layout
      }
      getPlan() {
        var ii, ui;
        return null !== (ii = null === this.hoveredId || null === (ui = this.layout) || void 0 === ui ? void 0 : ui.plans.get(this.hoveredId)) && void 0 !== ii ? ii : new Set
      }
      buildSnapshot() {
        const ii = this.layout;
        if (null === ii) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const ui = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ii.width,
          height: ii.height,
          nodes: ii.nodes.map((ii => {
            let {
              node: Ui,
              left: ei,
              top: Ri
            } = ii;
            return {
              id: Ui.graphQuestId,
              name: this.translate(Ui.graphNameKey),
              detail: null === Ui.graphGiverName ? Ui.graphZoneId : `${Ui.graphGiverName} \xb7 ${Ui.graphZoneId}`,
              state: Ui.graphState,
              left: ei,
              top: Ri,
              inPlan: ui.has(Ui.graphQuestId),
              hovered: Ui.graphQuestId === this.hoveredId
            }
          })),
          edges: ii.edges.map((ii => {
            let {
              edge: Ui,
              key: ei,
              path: Ri
            } = ii;
            return {
              key: ei,
              kind: Ui.graphEdgeKind,
              path: Ri,
              inPlan: ui.has(Ui.graphFromId) && ui.has(Ui.graphToId)
            }
          })),
          planning: ui.size > 0
        }
      }
    }
    var KU = Ui(10152);
    const cU = 250,
      oU = 2150,
      FU = -2.8,
      xU = 2.2,
      aU = -27,
      AU = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      MU = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      bU = Math.round(50 + 1e3 * (MU.delay + MU.period / 2)),
      JU = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      wU = Array.from({
        length: 26
      }, ((ii, ui) => {
        const Ui = 2.39996 * ui,
          ei = .5 + .618034 * ui % 1 * .23,
          Ri = ui % 3 !== 2;
        return {
          rune: Ri ? JU[7 * ui % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Ui)*ei).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Ui)*ei).toFixed(3)})`,
            "--spin": 40 * (ui % 5 - 2) + "deg",
            "--size": (Ri ? 1 + ui % 4 * .2 : .3 + ui % 2 * .15) + "rem",
            "--duration": `${(1.8+7*ui%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*ui%3).toFixed(2)}s`
          }
        }
      }));

    function BU(ii, ui) {
      return Array.from({
        length: 30 + 3 * ii + (ui ? 10 : 0)
      }, ((ii, ui) => {
        const Ui = ui < 4,
          ei = Ui ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Ri = Ui ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Wi = Ui ? 2.2 : .6 + Math.random(),
          mi = Ui ? .3 : Math.random() < .5 ? .16 : .24,
          li = Ui ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": ei,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Ri.toFixed(2)}rem`,
          "--length": `${Wi.toFixed(2)}rem`,
          "--width": `${mi}rem`,
          "--duration": `${Math.round(li)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function pU(ii) {
      let {
        zeta: ui,
        period: Ui
      } = ii;
      const ei = 2 * Math.PI / Ui;
      return {
        w: ei,
        decay: ui * ei / Math.sqrt(1 - ui * ui)
      }
    }
    let LU = !1;

    function CU() {
      if (LU) return;
      LU = !0;
      const ii = document.createElement("style");
      ii.textContent = function() {
        const ii = pU(AU),
          ui = pU(MU),
          Ui = ui => Math.exp(-ii.decay * ui) * Math.sin(ii.w * ui),
          ei = Ui(Math.atan(ii.w / ii.decay) / ii.w),
          Ri = .25,
          Wi = 2.15,
          mi = Math.round(215),
          li = [];
        for (let Gi = 0; Gi <= mi; Gi++) {
          const ii = Gi / mi * Wi;
          let Ii = Math.sin(Math.min(ii, Ri) / Ri * Math.PI / 2) ** 2,
            vi = 0,
            Si = 1,
            Pi = 1 - .2 * Ii,
            Di = 1;
          if (ii >= Ri) {
            const mi = ii - Ri,
              li = Math.max(0, mi - .05);
            Ii = Math.exp(-li / .05), vi = Ui(li + AU.lead * (1 - Math.exp(-li / AU.rush))) / ei;
            const Gi = li - MU.delay,
              Zi = Gi <= 0 ? 0 : 1 - Math.exp(-ui.decay * Gi) * (Math.cos(ui.w * Gi) + ui.decay / ui.w * Math.sin(ui.w * Gi)),
              Xi = Math.max(0, (ii - 1.77) / (Wi - 1.77));
            Si = (1 + (MU.to - 1) * Zi) * (1 + .08 * Xi), Pi = 1.1 + 1.5 * Math.exp(-mi / .07) + .3 * Math.exp(-(((1e3 * mi - bU) / 100) ** 2)) + .8 * Xi, Di = 1 - Xi ** 1.5
          }
          const Zi = .15 * Ii + FU * vi,
            Xi = -.1 * Ii + xU * vi,
            Qi = 3 * Ii + aU * vi;
          li.push(`${(Gi/mi*100).toFixed(3)}% { opacity: ${Di.toFixed(3)}; transform: translate(${Zi.toFixed(3)}rem, ${Xi.toFixed(3)}rem) rotate(${Qi.toFixed(2)}deg) scale(${Si.toFixed(3)}); filter: brightness(${Pi.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${li.join(" ")} }`
      }(), document.head.append(ii)
    }
    const ie = "skyblockForgeView",
      ue = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Ue extends Ii {
      constructor(ii, ui, Ui, Ri, Wi) {
        super(ii, Ui, Ri), this.translate = ui, this.requestForge = Wi, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ii, ui) => {
          var Ui, ei;
          null !== this.forging || (null !== (Ui = this.owned[(0, KU.o)(ui, ii)]) && void 0 !== Ui ? Ui : 0) <= 0 || (this.selected[ii] = this.selected[ii] === ui ? null : ui, this.status = null, null === (ei = this.onPartSelected) || void 0 === ei || ei.call(this), this.emit())
        }, this.forge = ii => {
          var ui, Ui;
          const Ri = this.selectedParts();
          if (null === Ri || this.awaitingReply || null !== this.forging || !this.open) return;
          const Wi = (0, KU.n)(Ri);
          if (null === Wi || Wi.coalCost > this.coal) return;
          const mi = this.preview(Wi),
            li = null !== (ui = null === (Ui = this.onForgeStarted) || void 0 === Ui ? void 0 : Ui.call(this, mi.tier, mi.named, ii)) && void 0 !== ui ? ui : () => {};
          if (this.dropArrival(), ii) {
            const ii = {
              id: ++this.forgeId,
              preview: mi,
              timers: [],
              stopSounds: li,
              landed: !1,
              reply: null
            };
            ii.timers.push(setTimeout((() => {
              ii.landed = !0, null !== ii.reply && (this.apply(ii.reply), ii.reply = null, this.emit())
            }), cU), setTimeout((() => {
              this.finishForge(ii)
            }), oU)), this.forging = ii
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), ei.d), this.emit(), this.requestForge(Ri)
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        var ui;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ii.forgeMessageKind) return this.dropForge(), this.apply(ii), this.status = null, this.show(), void(null === (ui = this.onOpened) || void 0 === ui || ui.call(this));
        const Ui = this.forging;
        if (null !== Ui && null !== ii.forgeRefusalKey) this.dropForge();
        else if (null !== Ui && !Ui.landed) return void(Ui.reply = ii);
        this.apply(ii), this.emit()
      }
      apply(ii) {
        if (this.owned = ii.forgeOwnedParts, this.coal = ii.forgeCoalOwned, this.keepSelectionOwned("open" === ii.forgeMessageKind), null !== ii.forgeForgedSwordId) {
          var ui;
          const Ui = (0, KU.n)(ii.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.displayName) && void 0 !== ui ? ui : ""
            }
          }
        } else null !== ii.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: ii.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(ii) {
        this.translate = ii, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(ii) {
        var ui;
        this.forging = null;
        const Ui = this.selectedParts(),
          ei = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ii.id,
          sameSword: null !== Ui && (null === (ui = (0, KU.n)(Ui)) || void 0 === ui ? void 0 : ui.displayName) === ii.preview.name,
          timer: ei
        }, this.emit()
      }
      dropForge() {
        const ii = this.forging;
        if (null !== ii) {
          this.forging = null;
          for (const ui of ii.timers) clearTimeout(ui);
          ii.stopSounds(), null !== ii.reply && this.apply(ii.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var ii, ui, Ui;
        const ei = this.selectedParts(),
          Ri = null === ei ? null : (0, KU.n)(ei),
          Wi = null !== (ii = null === (ui = this.forging) || void 0 === ui ? void 0 : ui.preview) && void 0 !== ii ? ii : null === Ri ? null : this.preview(Ri);
        return {
          enabled: this.received,
          open: this.open,
          slots: KU.k.map((ii => ({
            kind: ii,
            label: this.translate(ue[ii]),
            parts: this.partsFor(ii)
          }))),
          coalOwned: this.coal,
          preview: Wi,
          unformedSword: KU.i[null !== (Ui = this.selected.Blade) && void 0 !== Ui ? Ui : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ii => ii > 0)),
          canForge: null !== Wi && !Wi.coalShort && !this.awaitingReply && null === this.forging,
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          forging: null === this.forging ? null : {
            id: this.forging.id,
            preview: this.forging.preview
          },
          arriving: null === this.arriving ? null : {
            id: this.arriving.id,
            sameSword: this.arriving.sameSword
          }
        }
      }
      preview(ii) {
        return {
          name: ii.displayName,
          lore: ii.lore,
          baseSword: ii.baseSword,
          enchantmentTier: ii.enchantmentTier,
          tier: Number(ii.enchantmentTier.slice(-1)),
          named: ii.named,
          stats: this.stats(ii),
          effects: ii.effects,
          coalCost: ii.coalCost,
          coalShort: null === this.forging && ii.coalCost > this.coal
        }
      }
      partsFor(ii) {
        const ui = [];
        for (const ei of KU.e) {
          var Ui;
          const Ri = (0, KU.o)(ei, ii),
            Wi = null !== (Ui = this.owned[Ri]) && void 0 !== Ui ? Ui : 0;
          Wi > 0 && ui.push({
            material: ei,
            itemName: Ri,
            owned: Wi,
            selected: this.selected[ii] === ei,
            placeholder: !1
          })
        }
        if (0 === ui.length) {
          const Ui = KU.e[0];
          ui.push({
            material: Ui,
            itemName: (0, KU.o)(Ui, ii),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return ui
      }
      stats(ii) {
        const ui = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${ii.powerMultiplier.toFixed(2)}`,
          better: ii.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${ii.damageMultiplier.toFixed(2)}`,
          better: ii.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/ii.cooldownMultiplier).toFixed(2)}`,
          better: ii.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${ii.knockbackMultiplier.toFixed(2)}`,
          better: ii.knockbackMultiplier > 1
        }];
        return ii.reachBonus > 0 && ui.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ii.reachBonus.toFixed(1)}`,
          better: !0
        }), ii.damageReduction > 0 && ui.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ii.damageReduction)}%`,
          better: !0
        }), ui
      }
      selectedParts() {
        const {
          Blade: ii,
          Guard: ui,
          Handle: Ui
        } = this.selected;
        return null === ii || null === ui || null === Ui ? null : {
          blade: ii,
          guard: ui,
          handle: Ui
        }
      }
      keepSelectionOwned(ii) {
        for (const Ui of KU.k) {
          var ui;
          const ei = this.selected[Ui];
          if (null !== ei && (null !== (ui = this.owned[(0, KU.o)(ei, Ui)]) && void 0 !== ui ? ui : 0) > 0) continue;
          if (!ii) {
            this.selected[Ui] = null;
            continue
          }
          const Ri = [...KU.e].reverse().find((ii => {
            var ui;
            return (null !== (ui = this.owned[(0, KU.o)(ii, Ui)]) && void 0 !== ui ? ui : 0) > 0
          }));
          this.selected[Ui] = null !== Ri && void 0 !== Ri ? Ri : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const ee = "skyblockSmugglerView",
      Re = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class We extends Ii {
      constructor(ii, ui, Ui, Ri, Wi) {
        super(ii, Ui, Ri), this.translate = ui, this.requestBuy = Wi, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ii => ii, this.onBought = null, this.buy = ii => {
          const ui = this.deals[ii];
          void 0 !== ui && !this.awaitingReply && this.open && !this.soldOut.has(ii) && this.canAfford(ui) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), ei.d), this.emit(), this.requestBuy(this.day, ii))
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        if (this.received = !0, this.day = ii.smugglerDay, this.deals = ii.smugglerDeals, this.rivets = ii.smugglerRivetsOwned, this.crests = ii.smugglerCrestsOwned, this.soldOut = new Set(ii.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ii.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ii.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ii.smugglerBoughtSlot, null !== ii.smugglerBoughtSlot) {
          var ui, Ui;
          const ei = this.deals[ii.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === ei ? "" : this.dealName(ei),
              amount: String(null !== (ui = null === ei || void 0 === ei ? void 0 : ei.smugglerDealAmount) && void 0 !== ui ? ui : 0)
            }
          }, this.boughtCount++, null === (Ui = this.onBought) || void 0 === Ui || Ui.call(this)
        } else null !== ii.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ii.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ii, ui, Ui) {
        this.translate = ii, void 0 !== Ui && (this.itemName = Ui), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ii) {
        if (null !== ii.smugglerDealUniqueName) return ii.smugglerDealUniqueName;
        const ui = Re[ii.smugglerDealItem];
        return void 0 === ui ? this.itemName(ii.smugglerDealItem) : this.translate(ui)
      }
      canAfford(ii) {
        return ii.smugglerDealRivets <= this.rivets && ii.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((ii, ui) => ({
            slot: ui,
            itemName: ii.smugglerDealItem,
            displayName: this.dealName(ii),
            enchantmentTier: ii.smugglerDealEnchantmentTier,
            amount: ii.smugglerDealAmount,
            rivets: ii.smugglerDealRivets,
            crests: ii.smugglerDealCrests,
            soldOut: this.soldOut.has(ui),
            justBought: this.boughtSlot === ui
          }))),
          rivetsOwned: this.rivets,
          crestsOwned: this.crests,
          rotatesAtMs: this.rotatesAtMs,
          pending: this.awaitingReply,
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          boughtCount: this.boughtCount
        }
      }
      dispose() {
        this.received = !1, this.clearReplyTimeout(), super.dispose()
      }
    }
    const me = "skyblockPassageView",
      le = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Ge(ii, ui) {
      return ii(le[ui])
    }

    function Ie(ii, ui, Ui, ei) {
      const Ri = Math.ceil((Ui - ei) / 864e5),
        Wi = Ge(ii, ui);
      return Ri > 1 ? ii("skyblockGame:passageNextDays", {
        phase: Wi,
        days: String(Ri)
      }) : ii("skyblockGame:passageNextSoon", {
        phase: Wi
      })
    }
    class ve extends Ii {
      constructor(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ii, Ui, ei), this.translate = ui, this.now = Ri, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ii => ii, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        this.message = ii, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ii, ui, Ui) {
        this.translate = ii, void 0 !== Ui && (this.itemName = Ui), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(ii) {
        return {
          itemName: ii.passageFish,
          displayName: this.itemName(ii.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(ii.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const ii = this.message;
        return null === ii ? {
          enabled: !1,
          open: !1,
          phase: "new",
          phaseName: "",
          visitors: [],
          resting: null,
          nextPhase: "waxing",
          next: ""
        } : {
          enabled: !0,
          open: this.open,
          phase: ii.passagePhase,
          phaseName: Ge(this.translate, ii.passagePhase),
          visitors: ii.passageVisitors.map((ii => this.describe(ii))),
          resting: this.describe(ii.passageResting),
          nextPhase: ii.passageNextPhase,
          next: Ie(this.translate, ii.passageNextPhase, ii.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Se = "skyblockKeepersChairView";
    class Pe extends Ii {
      constructor(ii, ui, Ui, Ri, Wi) {
        let mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ii, Ui, Ri), this.translate = ui, this.requestAim = Wi, this.now = mi, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ii => ii, this.aim = ii => {
          !this.awaitingReply && this.open && this.atChair && ii !== this.favoured && (null === ii || this.islands.some((ui => ui.keepersChairIslandId === ii && ui.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), ei.d), this.emit(), this.requestAim(ii))
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        var ui, Ui;
        this.received = !0;
        const ei = this.favoured,
          Ri = this.atChair;
        var Wi;
        return this.islands = ii.keepersChairIslands, this.favoured = ii.keepersChairFavoured, this.passage = null !== (ui = ii.keepersChairPassage) && void 0 !== ui ? ui : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Ui = ii.keepersChairAtChair) || void 0 === Ui || Ui, "place" === ii.keepersChairMessageKind ? (!Ri && this.atChair && "refused" === (null === (Wi = this.status) || void 0 === Wi ? void 0 : Wi.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ii.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ii.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ii.keepersChairRefusalKey,
          island: null
        } : this.favoured !== ei && (this.status = null === this.favoured ? {
          tone: "aimed",
          key: "skyblockGame:keepersChairRestedStatus",
          island: null
        } : {
          tone: "aimed",
          key: "skyblockGame:keepersChairAimedStatus",
          island: this.favoured
        }, this.aimedCount++), this.emit()) : this.emit()))
      }
      isAtChair() {
        return this.atChair
      }
      receivePassage(ii) {
        this.received && (this.passage = ii, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(ii, ui, Ui) {
        this.translate = ii, void 0 !== Ui && (this.itemName = Ui), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.aimedCount = 0
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      islandName(ii) {
        const ui = this.islands.find((ui => ui.keepersChairIslandId === ii));
        return void 0 === ui ? ii : this.translate(ui.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ii = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          ui = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ii => {
            const ui = ii.keepersChairFeaturedFish;
            return {
              id: ii.keepersChairIslandId,
              name: this.translate(ii.keepersChairIslandNameKey),
              relit: ii.keepersChairIslandRelit,
              featuredFish: null === ui ? null : {
                itemName: ui,
                displayName: this.itemName(ui)
              },
              favoured: ii.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === ii ? null : {
            tone: ii.tone,
            text: this.translate(ii.key, null === ii.island ? void 0 : {
              island: this.islandName(ii.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === ui ? null : {
            phase: ui.keepersChairPassagePhase,
            phaseName: Ge(this.translate, ui.keepersChairPassagePhase),
            nextPhase: ui.keepersChairPassageNextPhase,
            next: Ie(this.translate, ui.keepersChairPassageNextPhase, ui.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const De = "skyblockReachLogView",
      Ze = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Xe = "Caught Fish",
      Qe = [1, 2, 4];

    function ze(ii, ui) {
      return ii.map((ii => ({
        ...ii,
        reachLogPageFish: ii.reachLogPageFish.map((ii => ({
          ...ii,
          reachLogFishFresh: ui(ii)
        })))
      })))
    }
    class Ye extends Ii {
      constructor(ii, ui, Ui, Ri, Wi) {
        super(ii, Ui, Ri), this.translate = ui, this.requestOpen = Wi, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ii => ii, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), ei.d), this.emit(), this.requestOpen()))
        }, this.selectPage = ii => {
          this.pages.some((ui => ui.reachLogIslandId === ii)) && (this.selected = ii, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        if (this.received = !0, "status" === ii.reachLogMessageKind) return !0 === ii.reachLogNews && this.markNews(), this.serverFresh = ii.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const ui = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ii.reachLogMessageKind)
          if (this.pageViews = null, this.pages = ze(ii.reachLogPages, (ii => ii.reachLogFishFresh || this.heldFresh.has(ii.reachLogFishItem))), this.letGoShown = ii.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, ui) this.showPages();
          else {
            for (const ii of this.pages)
              for (const ui of ii.reachLogPageFish) ui.reachLogFishFresh && this.heldFresh.add(ui.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ii, ui, Ui) {
        this.translate = ii, this.pageViews = null, void 0 !== Ui && (this.itemName = Ui), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = ze(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ii, ui, Ui, ei;
        const Ri = this.pages.find((ii => ii.reachLogPageFish.some((ii => ii.reachLogFishFresh))));
        if (void 0 !== Ri) return Ri.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ii => ii.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ii = null !== (ui = null === (Ui = this.pages.filter((ii => ii.reachLogIslandAwake)).at(-1)) || void 0 === Ui ? void 0 : Ui.reachLogIslandId) && void 0 !== ui ? ui : null === (ei = this.pages[0]) || void 0 === ei ? void 0 : ei.reachLogIslandId) && void 0 !== ii ? ii : null
      }
      markNews() {
        this.newsToken++, this.news = !0, this.clearNewsTimeout(), this.newsTimeout = setTimeout((() => {
          this.newsTimeout = null, this.news = !1, this.emit()
        }), 1200)
      }
      clearNewsTimeout() {
        null !== this.newsTimeout && (clearTimeout(this.newsTimeout), this.newsTimeout = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          pending: this.awaitingReply,
          freshCount: this.serverFresh + this.heldFresh.size,
          news: this.news,
          newsToken: this.newsToken,
          selected: this.selected,
          letGoShown: this.letGoShown,
          pages: this.pageViews ??= this.buildPages()
        }
      }
      buildPages() {
        return this.pages.map((ii => {
          var ui;
          return {
            id: ii.reachLogIslandId,
            name: this.translate(ii.reachLogIslandNameKey),
            awake: ii.reachLogIslandAwake,
            gold: ii.reachLogPageGold,
            caught: ii.reachLogPageFish.filter((ii => ii.reachLogFishCaught && !ii.reachLogFishVisitor)).length,
            total: ii.reachLogPageFish.filter((ii => !ii.reachLogFishVisitor)).length,
            fish: ii.reachLogPageFish.map((ii => {
              const ui = ii.reachLogFishBestKg;
              return {
                itemName: ii.reachLogFishItem,
                name: ii.reachLogFishCaught ? this.itemName(ii.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ii.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ii.reachLogFishChance))
                }),
                best: ii.reachLogFishCaught ? null === ui ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: ui.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ii.reachLogFishMarks,
                ribbons: Qe.map((ui => 0 !== (ii.reachLogFishRibbons & ui))),
                glimmer: 0 !== (8 & ii.reachLogFishRibbons),
                halo: 0 !== (32 & ii.reachLogFishRibbons),
                fresh: ii.reachLogFishFresh,
                visitor: ii.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (ui = ii.reachLogPageReturner) && void 0 !== ui ? ui : null)
          }
        }))
      }
      buildReturner(ii) {
        return null === ii ? null : {
          itemName: ii.reachLogReturnerFishItem,
          line: this.translate(ii.reachLogReturnerLineKey, {
            name: this.translate(ii.reachLogReturnerNameKey),
            trinket: this.translate(ii.reachLogReturnerTrinketKey)
          }),
          back: ii.reachLogReturnerBack
        }
      }
      receivePassagePhase(ii) {
        null !== this.passagePhase && this.passagePhase !== ii && (this.pagesCurrent = !1), this.passagePhase = ii
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const de = "skyblockLampLightView";
    class se {
      constructor(ii, ui, Ui) {
        this.dS = ii, this.translate = ui, this.requestCommand = Ui, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.JD = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ii => {
          ii ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ii => {
          this.send("buy", ii)
        }, this.socket = ii => {
          this.send("socket", null !== ii && void 0 !== ii ? ii : fi)
        }, this.wearTint = ii => {
          this.send("tint", null !== ii && void 0 !== ii ? ii : fi)
        }, this.setSituation = ii => {
          this.situation = ii, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        if (this.message = ii, null !== ii.lampLightShop && (this.shop = ii.lampLightShop), "open" === ii.lampLightKind && (this.refusalKey = null), "reply" === ii.lampLightKind) {
          var ui, Ui;
          const Wi = ii.lampLightReplyTag,
            mi = null !== Wi && Wi === (null === (ui = this.pendingOff) || void 0 === ui ? void 0 : ui.tag);
          var ei, Ri;
          if (mi ? this.settleOff() : null !== Wi && Wi === (null === (Ui = this.pending) || void 0 === Ui ? void 0 : Ui.tag) && this.settleReply(), this.refusalKey = ii.lampLightRefusalKey, null !== ii.lampLightBought && !mi) this.sparkle = {
            id: ii.lampLightBought,
            count: (null !== (ei = null === (Ri = this.sparkle) || void 0 === Ri ? void 0 : Ri.count) && void 0 !== ei ? ei : 0) + 1
          }
        }
        ii.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ii.lampLightKind && (this.lastGained = ii.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ii) {
        ii !== this.atChair && (this.atChair = ii, ii && (this.refusalKey = null), this.emit())
      }
      setTranslator(ii, ui) {
        this.translate = ii, this.locale = null !== ui && void 0 !== ui ? ui : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.JD = !0
      }
      send(ii, ui) {
        var Ui;
        null === this.pending && "ready" === (null === (Ui = this.message) || void 0 === Ui ? void 0 : Ui.lampLightStatus) && this.atChair && (this.pending = this.request(ii, ui, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ii, ui, Ui) {
        const Ri = ++this.lastTag,
          Wi = setTimeout((() => {
            Ui(), this.emit()
          }), ei.d);
        return this.requestCommand({
          lampLightVerb: ii,
          lampLightChoice: ui,
          lampLightCommandTag: Ri
        }), {
          tag: Ri,
          timeout: Wi
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.JD || (this.snapshot = this.buildSnapshot(), this.dS(this.snapshot))
      }
      formatLight(ii) {
        return Math.floor(ii).toLocaleString(this.locale)
      }
      formatPercent(ii) {
        const ui = 100 * ii;
        return ui >= 10 ? Math.round(ui).toLocaleString(this.locale) : ui.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ii, ui) {
        if ("bite" === ii) return this.translate("skyblockGame:lampLightBite", {
          seconds: (ui.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ii) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(ui.lampLightRareChance)
        });
        if ("notice" === ii) return null === ui.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(ui.lampLightNoticeChance)
        });
        const Ui = "meter" === ii ? ui.lampLightMeterCatches : ui.lampLightBloomCatches;
        return null === Ui ? null : this.translate("meter" === ii ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Ui))
        })
      }
      oddsLines(ii, ui) {
        const Ui = (ii, ui) => {
            var Ui;
            return null !== (Ui = {
              bite: ui.lampLightBiteMs,
              rare: ui.lampLightRareChance,
              meter: ui.lampLightMeterCatches,
              bloom: ui.lampLightBloomCatches,
              notice: ui.lampLightNoticeChance
            } [ii]) && void 0 !== Ui ? Ui : 0
          },
          ei = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Ri = [];
        for (const Wi of ["bite", "rare", "meter", "bloom", "notice"]) {
          const mi = this.formatOdds(Wi, ii),
            li = this.formatOdds(Wi, ui);
          if (null === mi || null === li || "bite" !== Wi && "rare" !== Wi && mi === li) continue;
          const Gi = Ui(Wi, ui) - Ui(Wi, ii),
            Ii = ei[Wi] ? Gi < 0 : Gi > 0;
          Ri.push({
            label: Wi,
            before: mi,
            after: li,
            tone: mi === li ? "same" : Ii ? "better" : "worse"
          })
        }
        return Ri
      }
      charmView(ii, ui, Ui) {
        const ei = ii.lampLightCharmId.charAt(0).toUpperCase() + ii.lampLightCharmId.slice(1),
          Ri = "bloom" === this.situation;
        return {
          id: ii.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${ei}`),
          effect: this.translate(`skyblockGame:lampLightCharm${ei}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ii.lampLightCharmCost)
          }),
          owned: ii.lampLightCharmOwned,
          affordable: Ui >= ii.lampLightCharmCost,
          socketed: ui.lampLightSocketed === ii.lampLightCharmId,
          lines: this.oddsLines(Ri ? ui.lampLightBareBloom : ui.lampLightBareOpen, Ri ? ii.lampLightCharmBloom : ii.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ii, ui, Ui, ei;
        const Ri = this.message,
          Wi = "ready" === (null === Ri || void 0 === Ri ? void 0 : Ri.lampLightStatus) ? this.shop : null,
          mi = null !== (ii = null === Ri || void 0 === Ri ? void 0 : Ri.lampLightBalance) && void 0 !== ii ? ii : 0,
          li = this.atChair,
          Gi = "loading" === (null === Ri || void 0 === Ri ? void 0 : Ri.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Ri || void 0 === Ri ? void 0 : Ri.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Ii = "ready" !== (null === Ri || void 0 === Ri ? void 0 : Ri.lampLightStatus) || li ? null !== (ui = this.refusalKey) && void 0 !== ui ? ui : Gi : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Ri && "locked" !== Ri.lampLightStatus,
          status: null !== (Ui = null === Ri || void 0 === Ri ? void 0 : Ri.lampLightStatus) && void 0 !== Ui ? Ui : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(mi)
          }),
          releasing: null !== (ei = null === Ri || void 0 === Ri ? void 0 : Ri.lampLightReleasing) && void 0 !== ei && ei,
          gained: null === Ri || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Ri || void 0 === Ri ? void 0 : Ri.lampLightStatus) && li && null === this.pending,
          situation: this.situation,
          shop: null === Wi ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Wi.lampLightOddsRod,
              island: this.translate(Wi.lampLightIslandNameKey)
            }),
            heldRod: null !== Wi.lampLightHeldRod,
            charms: Wi.lampLightCharms.map((ii => this.charmView(ii, Wi, mi))),
            tints: Wi.lampLightTints.map((ii => {
              const ui = ii.lampLightTintId,
                [Ui, ei, Ri] = ii.lampLightTintColour;
              return {
                id: ui,
                name: this.translate(`skyblockGame:lampLightTint${ui.charAt(0).toUpperCase()}${ui.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ii.lampLightTintCost)
                }),
                owned: ii.lampLightTintOwned,
                affordable: mi >= ii.lampLightTintCost,
                wearing: Wi.lampLightTint === ui,
                colour: `rgb(${Ui}, ${ei}, ${Ri})`
              }
            })),
            wearingIslandColours: null === Wi.lampLightTint
          },
          notice: null === Ii ? null : this.translate(Ii),
          sparkle: this.sparkle
        }
      }
    }
    const Oe = "skyblockMagmawardView";
    class te {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.dS = ii, this.now = ui, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = xi.map((() => 0)), this.wornAt = xi.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      oS(ii) {
        var ui, Ui;
        const ei = xi.map(((ui, Ui) => !0 === ii.magmawardPiecesWorn[Ui]));
        if (!ei.includes(!0)) return this.snapshot = null, void this.dS(null);
        const Ri = this.now(),
          Wi = this.snapshot;
        null === Wi && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const mi = ii.magmawardFuelCarried,
          li = !ei.includes(!1);
        let Gi = null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.pulse) && void 0 !== ui ? ui : null,
          Ii = null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.flare) && void 0 !== Ui ? Ui : null;
        ii.magmawardFuelBurned ? (Gi = "burn", Ii = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Ri, this.flareAt = Ri) : null !== Wi && mi > Wi.fuel && (Gi = "gain", this.pulseToken++, this.pulseAt = Ri), li && null !== Wi && !Wi.fullSet && (Ii = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Ri, this.setLitAt = Ri);
        const vi = xi.map(((ii, ui) => (ei[ui] && null !== Wi && !Wi.pieces[ui].worn && (this.wornTokens[ui]++, this.wornAt[ui] = Ri), {
          itemName: ii,
          worn: ei[ui],
          wornToken: this.wornTokens[ui],
          justWorn: ei[ui] && this.isPlaying(this.wornAt[ui], Ri)
        })));
        this.snapshot = {
          pieces: vi,
          wornCount: ei.filter(Boolean).length,
          fullSet: li,
          fuel: mi,
          fuelState: mi <= 0 ? "empty" : mi <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Ri) ? Gi : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Ri) ? Ii : null,
          flareToken: this.flareToken,
          setLit: li && this.isPlaying(this.setLitAt, Ri),
          setLitToken: this.setLitToken
        }, this.dS(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.dS(null)
      }
      isPlaying(ii, ui) {
        return ui - ii < 1200
      }
    }
    const Te = "skyblockGlowtideView";
    class qe {
      constructor(ii) {
        this.dS = ii, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ii => {
          this.arrow = ii, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      oS(ii) {
        this.bloom = ii.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.dS(null))
      }
      afterRender(ii, ui) {
        const Ui = this.bloom;
        if (null === Ui || null === ii) return;
        const ei = Ui.glowtideBloomX - ii[0],
          Ri = Ui.glowtideBloomZ - ii[2],
          Wi = Math.hypot(ei, Ri),
          mi = this.snapshot,
          li = null !== mi && void 0 !== mi && mi.inRange ? 1 : 0,
          Gi = Wi <= 12.5 + li && ii[1] - Ui.glowtideBloomY <= 10 + li;
        !Gi || null !== mi && void 0 !== mi && mi.inRange || this.inRangeToken++;
        const Ii = {
          colour: Ui.glowtideBloomColour,
          inRange: Gi,
          distance: Math.round(Wi),
          inRangeToken: this.inRangeToken
        };
        (null === mi || Ii.colour !== mi.colour || Ii.inRange !== mi.inRange || !Gi && Ii.distance !== mi.distance) && (this.snapshot = Ii, this.dS(Ii));
        const vi = Pi.c.computeShortestRotation(ui, (0, Pi.zb)([ei, 0, Ri]));
        null === this.arrow || Math.abs(vi - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${vi}rad)`, this.arrowTurn = vi)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.dS(null)
      }
    }
    const he = "skyblockGlowMeterView";
    class ge {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.dS = ii, this.now = ui, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      oS(ii) {
        const ui = this.now(),
          {
            glowMeterFill: Ui,
            glowMeterCapacity: ei
          } = ii,
          Ri = Ui >= ei,
          Wi = this.snapshot;
        null !== Wi && (Ri && !Wi.full && (this.fullToken++, this.fullAt = ui), Wi.full && !Ri ? (this.burstToken++, this.burstAt = ui) : Ui > Wi.fill && (this.gainToken++, this.gainAt = ui)), this.snapshot = {
          fill: Ui,
          capacity: ei,
          ratio: Math.min(1, Math.max(0, Ui / ei)),
          full: Ri,
          rares: ii.glowMeterRares,
          ready: Ri && this.isPlaying(this.fullAt, ui),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, ui),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, ui),
          gainToken: this.gainToken
        }, this.dS(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.dS(null)
      }
      isPlaying(ii, ui) {
        return ui - ii < 2e3
      }
    }
    const re = "skyblockHushWaitView";
    class ke {
      constructor(ii) {
        this.dS = ii, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      oS(ii) {
        let {
          hushWaitMs: ui,
          hushWaitTotalMs: Ui,
          hushWaitLines: ei
        } = ii;
        if (this.clearTimers(), this.token++, 0 === ei.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (ui <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: ei[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Ri = Math.max(null !== Ui && void 0 !== Ui ? Ui : ui, ui),
          Wi = Ri - ui,
          mi = ii => Ri * ii / ei.length,
          li = ii => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Ri,
              elapsedMs: Wi,
              line: ei[ii],
              lineIndex: ii
            })
          };
        let Gi = 0;
        for (; Gi + 1 < ei.length && mi(Gi + 1) <= Wi;) Gi++;
        li(Gi);
        for (let Ii = Gi + 1; Ii < ei.length; Ii++) this.later(mi(Ii) - Wi, (() => {
          li(Ii)
        }));
        this.later(ui, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ii) {
        this.snapshot = ii, this.dS(ii)
      }
      later(ii, ui) {
        this.timers.push(setTimeout(ui, ii))
      }
      clearTimers() {
        for (const ii of this.timers) clearTimeout(ii);
        this.timers = []
      }
    }
    const je = "skyblockTideChartsView",
      ne = 36e5,
      Ve = 864e5;

    function He(ii, ui, Ui) {
      const [ei, Ri, Wi, mi] = ii.tideChartArea, li = Math.floor(ui), Gi = Math.floor(Ui);
      return li >= ei && li <= Wi && Gi >= Ri && Gi <= mi
    }

    function Ee(ii, ui, Ui) {
      const [ei, Ri, Wi, mi] = ii.tideChartWater;
      return function(ii, ui, Ui, ei, Ri, Wi) {
        const mi = 4 - ai(Math.floor(Ri) - (ii - Ui), Ui);
        return 5 * ai(Math.floor(Wi) - (ui - ei), ei) + mi
      }(ei, Ri, Wi, mi, ui, Ui)
    }

    function fe(ii, ui, Ui) {
      const ei = ii.tideCharts;
      for (let Ri = 0; Ri < ei.length; Ri++)
        if (He(ei[Ri], ui, Ui)) return ei[Ri];
      return null
    }

    function Ne(ii, ui, Ui) {
      const ei = Math.max(0, ui - Ui);
      return ei > Ve ? ii("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(ei / Ve))
      }) : ei > ne ? ii("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(ei / ne))
      }) : ii("skyblockGame:tideChartsTurnSoon")
    }
    class ye extends Ii {
      constructor(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ii, Ui, ei), this.translate = ui, this.now = Ri, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.wD = ii => {
          this.picked = ii, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        const ui = this.message;
        if (null !== ui)
          for (const ei of ii.tideCharts) {
            var Ui;
            const ii = ui.tideCharts.find((ii => ii.tideChartIsland === ei.tideChartIsland)),
              Ri = ei.tideChartLit & ~(null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.tideChartLit) && void 0 !== Ui ? Ui : 0);
            void 0 !== ii && 0 !== Ri && (this.pulse = {
              island: ei.tideChartIsland,
              cells: Ri,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ii, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ii, ui) {
        var Ui;
        const ei = null === this.message || Number.isNaN(ii) ? null : fe(this.message, ii, ui),
          Ri = null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.tideChartIsland) && void 0 !== Ui ? Ui : null,
          Wi = null === ei ? -1 : function(ii, ui, Ui) {
            const [ei, Ri, Wi, mi] = ii.tideChartWater;
            return function(ii, ui, Ui, ei, Ri, Wi, mi) {
              return ((Ri - ii) / (Ui + mi)) ** 2 + ((Wi - ui) / (ei + mi)) ** 2 <= 1
            }(ei, Ri, Wi, mi, ui, Ui, 2) ? Ee(ii, ui, Ui) : -1
          }(ei, ii, ui);
        return (Ri !== this.hereIsland || Wi !== this.hereCell) && (this.hereIsland = Ri, this.hereCell = Wi, null !== Ri && (this.lastIsland = Ri), !0)
      }
      afterRender(ii) {
        if (null === this.message) return;
        this.lastX = null === ii ? Number.NaN : ii[0], this.lastZ = null === ii ? Number.NaN : ii[2];
        const ui = this.locate(this.lastX, this.lastZ),
          Ui = this.expirePulses();
        (ui || Ui || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ii = this.now();
        return !(!this.open || ii - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ii, Ne(this.translate, this.message.tideChartTurnsInMs, ii - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ii, ui) {
        const Ui = null === this.message ? null : fe(this.message, ii, ui);
        if (null === Ui) return;
        const ei = Ee(Ui, ii, ui);
        0 === (Ui.tideChartPreBlank & 1 << ei) && (this.cast = {
          island: Ui.tideChartIsland,
          cell: ei,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ii = this.now();
        let ui = !1;
        return 0 !== this.pulse.cells && ii - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, ui = !0), null !== this.cast && ii - this.cast.atMs >= 1500 && (this.cast = null, ui = !0), ui
      }
      setTranslator(ii) {
        this.translate = ii, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(ii, ui) {
        var Ui;
        return null !== (Ui = ii.tideCharts.find((ii => ii.tideChartIsland === ui))) && void 0 !== Ui ? Ui : null
      }
      describe(ii) {
        var ui, Ui, ei;
        const Ri = ii.tideChartIsland,
          Wi = [];
        for (let Di = 0; Di < 25; Di++) {
          const ui = 1 << Di;
          0 !== (ii.tideChartLit & ui) ? Wi.push("lit") : 0 !== (ii.tideChartClear & ui) ? Wi.push("clear") : 0 !== (ii.tideChartPreBlank & ui) ? Wi.push("shore") : Wi.push("water")
        }
        const mi = function(ii) {
            let ui = 0;
            for (let Ui = ii >>> 0; 0 !== Ui; Ui &= Ui - 1) ui++;
            return ui
          }(ii.tideChartLit),
          li = ii.tideChartInkCount,
          Gi = this.translate(ii.tideChartIslandNameKey),
          Ii = this.translate("skyblockGame:tideChartsLit", {
            lit: String(mi),
            ink: String(li)
          }),
          vi = null === ii.tideChartPictureNameKey ? null : this.translate(ii.tideChartPictureNameKey),
          Si = this.hereIsland === Ri && -1 !== this.hereCell ? this.hereCell : null,
          Pi = [`${Gi}: ${Ii}.`];
        if (null !== vi && Pi.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: vi
          })), null !== Si) {
          const ii = Math.floor(Si / 5) + 1,
            ui = Si % 5 + 1;
          Pi.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ii),
            column: String(ui)
          }))
        }
        return {
          island: Ri,
          islandName: Gi,
          cells: Wi,
          hereCell: Si,
          lit: mi,
          ink: li,
          litText: Ii,
          pictureName: vi,
          gridLabel: Pi.join(" "),
          pulseCells: this.pulse.island === Ri ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (ui = this.cast) || void 0 === ui ? void 0 : ui.island) === Ri ? this.cast.cell : null,
          castToken: null !== (Ui = null === (ei = this.cast) || void 0 === ei ? void 0 : ei.token) && void 0 !== Ui ? Ui : 0
        }
      }
      buildSnapshot() {
        var ii, ui, Ui;
        const ei = this.message;
        if (null === ei || 0 === ei.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Ri = this.findChart(ei, this.hereIsland),
          Wi = null !== (ii = null !== (ui = null !== (Ui = this.findChart(ei, this.open ? this.picked : null)) && void 0 !== Ui ? Ui : Ri) && void 0 !== ui ? ui : this.findChart(ei, this.lastIsland)) && void 0 !== ii ? ii : ei.tideCharts[0],
          mi = null === Ri ? null : this.describe(Ri);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: mi,
          card: Wi === Ri ? mi : this.describe(Wi),
          turnsText: Ne(this.translate, ei.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(ei.tideChartBookCount)
          }),
          tabs: ei.tideCharts.map((ii => ({
            island: ii.tideChartIsland,
            name: this.translate(ii.tideChartIslandNameKey),
            selected: ii.tideChartIsland === Wi.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Ke = "skyblockRegularsView",
      ce = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      oe = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Fe(ii, ui) {
      return "given" === ii ? ui.given : "owed" === ii ? ui.owed : ui.goal
    }
    class xe extends Ii {
      constructor(ii, ui, Ui, ei) {
        super(ii, Ui, ei), this.translate = ui, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ii => ii, this.openIsland = ii => {
          this.selected = ii, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ii => {
          this.selected = ii, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        this.message = ii, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ii = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ii
      }
      setTranslator(ii, ui, Ui) {
        this.translate = ii, void 0 !== Ui && (this.itemName = Ui), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ii, ui, Ui) {
        return {
          text: this.translate(Fe(ii, ui), Ui),
          given: "given" === ii
        }
      }
      describeRegular(ii, ui) {
        const Ui = this.translate,
          ei = null !== ii.regularKg,
          Ri = ii.regularMeetings,
          Wi = ei ? 0 === Ri ? Ui("skyblockGame:regularsNotMet") : 1 === Ri ? Ui("skyblockGame:regularsMeetingsOne") : Ui("skyblockGame:regularsMeetings", {
            count: Ri
          }) : "";
        return {
          id: ii.regularId,
          name: Ui(ii.regularNameKey),
          line: Ui(ii.regularLineKey),
          itemName: ii.regularFishItem,
          fishName: this.itemName(ii.regularFishItem),
          tagged: ei,
          size: null === ii.regularKg ? Ui("skyblockGame:regularsNotTagged") : Ui("skyblockGame:regularsSize", {
            kg: ii.regularKg.toFixed(1)
          }),
          meetings: Wi,
          chance: Ui("skyblockGame:regularsChance", {
            count: ii.regularOneInCasts
          }),
          resting: ii.regularRestingToday,
          gifts: [{
            text: Ui("skyblockGame:regularsGiftFlare"),
            given: Ri >= 3
          }, this.describeGift(ii.regularTintGift, ce, {
            tint: Ui(ii.regularTintNameKey)
          })],
          history: [...ii.regularHistory].reverse().map((ii => {
            const ei = ii.regularMeetingKg.toFixed(1),
              Ri = ui - ii.regularMeetingDay;
            return Ri <= 0 ? Ui("skyblockGame:regularsToday", {
              kg: ei
            }) : Ui("skyblockGame:regularsDaysAgo", {
              days: Ri,
              kg: ei
            })
          }))
        }
      }
      describeIsland(ii, ui) {
        return {
          id: ii.regularsIslandId,
          name: this.translate(ii.regularsIslandNameKey),
          charm: this.describeGift(ii.regularsCharmGift, oe, {
            charm: this.translate(ii.regularsCharmNameKey)
          }),
          regulars: ii.regularsList.map((ii => this.describeRegular(ii, ui)))
        }
      }
      buildSnapshot() {
        var ii, ui, Ui, ei;
        const Ri = this.message;
        if (null === Ri) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Wi = Ri.regularsIslands.map((ii => this.describeIsland(ii, Ri.regularsToday))),
          mi = null !== (ii = null !== (ui = null === (Ui = Wi.find((ii => ii.id === this.selected))) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null === (ei = Wi[0]) || void 0 === ei ? void 0 : ei.id) && void 0 !== ii ? ii : "";
        return {
          enabled: !0,
          open: this.open,
          selected: mi,
          islands: Wi
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const ae = "skyblockHiddenWatersView";
    class Ae {
      constructor(ii) {
        this.dS = ii, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      oS(ii) {
        this.snapshot = function(ii) {
          const [ui, Ui] = ii.hiddenWatersMapSize, ei = (ii, ei) => ({
            left: 1 - ii / ui,
            top: ei / Ui
          }), Ri = new Map;
          for (const [mi, li] of ii.hiddenWatersGlimpses) {
            var Wi;
            const ii = null !== (Wi = Ri.get(mi)) && void 0 !== Wi ? Wi : [];
            ii.push(li), Ri.set(mi, ii)
          }
          return {
            found: ii.hiddenWatersFound,
            total: ii.hiddenWatersTotal,
            aspect: Ui / ui,
            pins: ii.hiddenWatersPins.map((ii => {
              let [ui, Ui] = ii;
              return ei(ui, Ui)
            })),
            islands: ii.hiddenWatersIslands.map((ii => {
              let [Ri, Wi, mi, li] = ii;
              const {
                left: Gi,
                top: Ii
              } = ei(mi + 1, Wi);
              return {
                left: Gi,
                top: Ii,
                width: (mi + 1 - Ri) / ui,
                height: (li + 1 - Wi) / Ui
              }
            })),
            glimpses: Ri
          }
        }(ii), this.dS(this.snapshot)
      }
    }
    const Me = "skyblockDialogueView";
    class be extends Ii {
      constructor(ii, ui, Ui, ei, Ri) {
        super(ii, Ui, ei), this.translate = ui, this.requestDialogue = Ri, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = ii => {
          this.selection = {
            kind: "quest",
            questId: ii
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = ii => {
          this.selection = {
            kind: "character",
            npcId: ii
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      oS(ii) {
        this.received = !0, this.scripts = ii.questDialogueScripts, this.speakers = new Map(ii.questDialogueSpeakers.map((ii => [ii.dialogueSpeakerId, ii]))), this.emit()
      }
      setTranslator(ii) {
        this.translate = ii, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var ii;
        const ui = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...ui,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Ui = this.selection;
        if ("quest" === Ui.kind) {
          const ii = this.scripts.find((ii => ii.dialogueQuestId === Ui.questId));
          return {
            ...ui,
            characters: [],
            questFocus: Ui.questId,
            conversations: ii ? [this.conversation(ii)] : []
          }
        }
        const ei = [];
        for (let Wi = this.scripts.length - 1; Wi >= 0; Wi--) {
          const ii = this.scripts[Wi].dialogueLines;
          for (let ui = ii.length - 1; ui >= 0; ui--) ei.includes(ii[ui].dialogueSpeakerId) || ei.push(ii[ui].dialogueSpeakerId)
        }
        const Ri = null !== Ui.npcId && ei.includes(Ui.npcId) ? Ui.npcId : null !== (ii = ei[0]) && void 0 !== ii ? ii : null;
        return {
          ...ui,
          characters: ei.map((ii => {
            var ui, Ui;
            return {
              id: ii,
              styling: null !== (ui = null === (Ui = this.speakers.get(ii)) || void 0 === Ui ? void 0 : Ui.dialogueSpeakerStyling) && void 0 !== ui ? ui : ii,
              selected: ii === Ri
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ii => ii.dialogueLines.some((ii => ii.dialogueSpeakerId === Ri)))).map((ii => this.conversation(ii))).reverse()
        }
      }
      conversation(ii) {
        let ui = null;
        return {
          questId: ii.dialogueQuestId,
          questName: this.translate(ii.dialogueQuestNameKey),
          completed: ii.dialogueQuestCompleted,
          lines: ii.dialogueLines.map(((ii, Ui) => {
            var ei;
            const Ri = ii.dialogueSpeakerId === ui || null === (ei = this.speakers.get(ii.dialogueSpeakerId)) || void 0 === ei ? void 0 : ei.dialogueSpeakerStyling;
            return ui = ii.dialogueSpeakerId, {
              key: Ui,
              display: {
                line: {
                  translationKey: ii.dialogueLineKey,
                  params: this.params(ii.dialogueLineParams)
                },
                speakerName: Ri,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ii) {
        if (void 0 !== ii) return Object.fromEntries(Object.entries(ii).map((ii => {
          let [ui, Ui] = ii;
          return [ui, "string" === typeof Ui ? Ui : this.translate(Ui.translationKey)]
        })))
      }
    }
    var Je = Ui(424),
      we = Ui(1545),
      Be = Ui(121);
    const pe = "skyblockAutographsView";

    function Le(ii) {
      const ui = Je.m[ii];
      return {
        label: ui.chatTag.map((ii => ii.str)).join(""),
        icon: ui.icon,
        colour: ui.mainRGB
      }
    }
    class Ce extends Ii {
      constructor(ii) {
        let ui = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = ui, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      oS(ii) {
        this.signatures = ii.autographSignatures, ii.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = ui, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ii;
        const ui = null !== (ii = this.signatures) && void 0 !== ii ? ii : [],
          Ui = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          ei = [...ui].sort(((ii, ui) => Number(null !== ui.autographRank) - Number(null !== ii.autographRank) || ui.autographSignedAtMs - ii.autographSignedAtMs)).map((ii => ({
            key: `${ii.autographSignedAtMs}|${ii.autographSignerName}`,
            name: (0, we.e)(ii.autographSignerName, !Be.featureFlags.canSeeRealPlayerNames),
            rank: null === ii.autographRank ? null : Le(ii.autographRank),
            signedOn: Ui.format(ii.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: ei,
          total: ei.length,
          rankTotal: ei.filter((ii => null !== ii.rank)).length
        }
      }
    }
    const iR = "skyblockHudView",
      uR = () => {},
      UR = {
        getItem: () => null,
        setItem: uR,
        removeItem: uR
      };
    class eR {
      constructor(ii) {
        let {
          translate: ui,
          translateWithIcons: Ui,
          setMenuOpen: ei = uR,
          dismissMenu: Ri = () => {
            ei(!1)
          },
          publishSkills: Wi = uR,
          publishQuests: mi = uR,
          publishQuestNotification: li = uR,
          publishDungeons: Gi = uR,
          publishCollections: Ii = uR,
          publishMap: vi = uR,
          publishHud: Pi = uR,
          publishPortalTransit: Di = uR,
          publishDailyReward: Zi = uR,
          publishMailbox: Xi = uR,
          publishQuestGraph: Qi = uR,
          publishForge: zi = uR,
          publishSmuggler: Yi = uR,
          publishKeepersChair: di = uR,
          publishReachLog: si = uR,
          publishLampLight: Oi = uR,
          publishMagmaward: Ti = uR,
          publishGlowtide: qi = uR,
          publishGlowMeter: gi = uR,
          publishHushWait: ri = uR,
          publishPassage: ki = uR,
          publishTideCharts: ji = uR,
          publishRegulars: ni = uR,
          publishHiddenWaters: Vi = uR,
          publishDialogue: Hi = uR,
          publishAutographs: Ei = uR,
          isLoadingScreenUp: fi = () => !1,
          onDailyRewardCoinLanded: Ni = uR,
          onDailyRewardStarted: yi = uR,
          onDailyRewardFinished: Ki = uR,
          onDailyRewardItemLanded: ci = uR,
          onMailboxStarted: oi = uR,
          journeyStorage: Fi = UR,
          requestTracking: xi = uR,
          requestTravel: ai = uR,
          requestDungeonEnter: Ai = uR,
          requestQuestJump: Mi = uR,
          requestQuestArrive: bi = uR,
          requestForge: Ji = uR,
          requestSmuggle: wi = uR,
          requestKeepersChairAim: Bi = uR,
          requestReachLogOpen: Li = uR,
          requestLampLight: Ci = uR,
          requestDialogue: iu = uR
        } = ii;
        this.navigation = void 0, this.map = void 0, this.compass = new ti, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ii => ii, this.close = () => {
          for (const ii of this.panels) ii.close()
        }, this.setMenuOpen = ei, this.publishHud = Pi, this.portalTransit = new qU(Di, Fi), this.magmaward = new te(Ti), this.glowtide = new qe(qi), this.glowMeter = new ge(gi), this.hushWait = new ke(ri), this.dailyReward = new rU(Zi, (() => fi() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ii => {
          this.quests.setNotificationsHeld(ii)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Ni, yi, Ki, ci);
        const uu = ii => {
          this.panels.some((ii => ii.isOpen())) || (ii ? Ri() : this.setMenuOpen(!1))
        };
        this.skills = new Mu(Wi, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), ui, void 0, void 0, uu), this.quests = new pu(mi, xi, ui, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, uu, li), this.dungeons = new iU(Gi, ui, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, uu, Ai), this.collections = new OU(Ii, ui, (() => {
          this.beforePanelOpen(this.collections)
        }), uu), this.map = new Si(vi, ai, ui, (() => {
          this.beforePanelOpen(this.map)
        }), uu), this.questGraph = new yU(Qi, ui, (() => {
          this.beforePanelOpen(this.questGraph)
        }), uu, Mi, bi, Fi), this.forge = new Ue(zi, ui, (() => {
          this.beforePanelOpen(this.forge)
        }), uu, Ji), this.smuggler = new We(Yi, ui, (() => {
          this.beforePanelOpen(this.smuggler)
        }), uu, wi), this.lampLight = new se(Oi, ui, Ci), this.keepersChair = new Pe(di, ui, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ii => {
          this.lampLight.onChairClosed(), uu(ii)
        }), Bi), this.reachLog = new Ye(si, ui, (() => {
          this.beforePanelOpen(this.reachLog)
        }), uu, Li), this.passage = new ve(ki, ui, (() => {
          this.beforePanelOpen(this.passage)
        }), uu), this.tideCharts = new ye(ji, ui, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), uu), this.regulars = new xe(ni, ui, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ii => {
          this.regulars.takeReturnToReachLog() && !ii && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), uu(ii)
        })), this.hiddenWaters = new Ae(Vi), this.dialogue = new be(Hi, ui, (() => {
          this.beforePanelOpen(this.dialogue)
        }), uu, iu), this.autographs = new Ce(Ei, (() => {
          this.beforePanelOpen(this.autographs)
        }), uu), this.mailbox = new VU(Xi, (() => fi() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), oi), this.quests.translateWithIcons = null !== Ui && void 0 !== Ui ? Ui : null, this.skills.onLevelUp = ii => {
          this.quests.notify(ii)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new au(this.map, this.quests, this.compass, ui)
      }
      getHudSnapshot() {
        const ii = this.hudSnapshot,
          ui = this.dailyReward.getHeldCoins();
        return null === ii || ui <= 0 || !("hudPurseCoins" in ii) ? ii : {
          ...ii,
          hudPurseCoins: Math.max(0, ii.hudPurseCoins - ui)
        }
      }
      receiveHud(ii) {
        this.hudSnapshot = ii, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ii) {
        this.setMenuOpen(!0);
        const ui = ii === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ii;
        for (const Ui of this.panels) Ui === ii || ui && Ui === this.reachLog || Ui.close();
        this.openingPanel = null
      }
      setTranslator(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ui => this.resolveItemName(ui, ii);
        this.quests.translateWithIcons = null !== Ui && void 0 !== Ui ? Ui : null, this.navigation.setTranslator(ii, ui), this.lampLight.setTranslator(ii, ui), this.mailbox.setItemName(ei);
        for (const Ri of this.panels) Ri.setTranslator(ii, ui, ei)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ii of this.panels) ii.dispose()
      }
    }
    var RR = Ui(1320),
      WR = Ui.n(RR),
      mR = Ui(22),
      lR = Ui(42352),
      GR = Ui(6713),
      IR = Ui(2778),
      vR = Ui(2579),
      SR = Ui(10232),
      PR = Ui(1470),
      DR = Ui(1928),
      ZR = Ui(1366);

    function XR(ii) {
      let {
        controller: ui,
        minimap: Ui,
        children: ei
      } = ii;
      const Ri = (0, DR.i)(iR, ui.getHudSnapshot()),
        [Wi, mi] = (0, qi.useState)(ui.skills.getSnapshot().overallLevel);
      (0, DR.h)(Au, (ii => {
        mi(ii.overallLevel)
      }));
      const li = (0, qi.useRef)(null);
      (0, DR.h)(gU, (ii => {
        ! function(ii, ui) {
          if (null === ii || "function" !== typeof ii.animate) return;
          const Ui = ui ? 1.35 : 1.15;
          ii.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Ui})`
          }, {
            transform: "scale(1)"
          }], {
            duration: ui ? 320 : 160,
            easing: "ease-out"
          }), ii.classList.toggle("Receiving", !ui), ui && (ii.classList.remove("Shine"), ii.offsetWidth, ii.classList.add("Shine"))
        }(li.current, ii)
      }));
      const {
        t: Gi
      } = (0, PR.H)(), {
        isTouchScreen: Ii
      } = (0, mR.j)(["isTouchScreen"]), [vi, Si] = (0, qi.useState)(null);
      return (0, GR.s)(vi, ".SkyblockRightHud"), null !== Ri || Ui ? (0, ZR.jsx)(lR.g, {
        placement: "topRight",
        children: (0, ZR.jsxs)("div", {
          className: WR()("SkyblockRightHud", {
            TouchScreen: Ii
          }),
          children: [Ui, null !== Ri && (0, ZR.jsxs)("div", {
            ref: Si,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Ri ? (0, ZR.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Ri.hudHelpText
            }) : (0, ZR.jsxs)(ZR.Fragment, {
              children: [(0, ZR.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, ZR.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, ZR.jsx)("strong", {
                    style: {
                      color: Pi.v.cyanUiText
                    },
                    children: Gi(Ri.hudZoneNameKey)
                  }), null !== Wi && (0, ZR.jsx)("span", {
                    style: {
                      color: Pi.v.goldUiText
                    },
                    children: Gi("skyblockGame:level", {
                      level: (0, SR.e)(Wi)
                    })
                  })]
                }), (0, ZR.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: li,
                  children: [(0, ZR.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, ZR.jsx)(IR.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, SR.e)(Ri.hudPurseCoins)]
                })]
              }), Ri.hudClockText.length > 0 && (0, ZR.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, ZR.jsx)(vR.b, {
                  text: Ri.hudClockText
                })
              })]
            }), ei, "hudZoneNameKey" in Ri && (0, ZR.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var QR = Ui(65777);

    function zR(ii) {
      let {
        controller: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)();
      return (0, ZR.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: ui.display.mountPlayer,
        title: Ui("skyblockGame:mapYouAreHere"),
        children: (0, ZR.jsx)(QR.b, {
          icon: "player"
        })
      })
    }
    const YR = Ui(65985),
      dR = Object.fromEntries(YR.keys().map((ii => [ii.replace(/^\.\/(.*)\.png$/, "$1"), YR(ii)])));

    function sR(ii, ui) {
      var Ui;
      return null !== (Ui = dR[ii]) && void 0 !== Ui ? Ui : dR[ui]
    }

    function OR(ii) {
      let {
        imageKey: ui,
        fallbackImageKey: Ui,
        geometryKey: ei,
        alt: Ri,
        className: Wi
      } = ii;
      const [mi, li] = (0, qi.useState)((() => function(ii, ui) {
        return [{
          id: 0,
          imageKey: ii,
          geometryKey: ui,
          phase: "shown"
        }]
      }(ui, ei))), Gi = function(ii, ui, Ui) {
        const ei = ii[ii.length - 1];
        if (ei.imageKey === ui && ei.geometryKey === Ui) return ii;
        const Ri = {
          id: ei.id + 1,
          imageKey: ui,
          geometryKey: Ui,
          phase: "entering"
        };
        return ei.geometryKey === Ui ? [{
          ...ei,
          phase: "leaving"
        }, Ri] : [Ri]
      }(mi, ui, ei);
      return Gi !== mi && li(Gi), (0, ZR.jsx)(ZR.Fragment, {
        children: Gi.map((ii => (0, ZR.jsx)("img", {
          className: WR()("SkyblockMapTerrainImage", Wi, {
            Entering: "entering" === ii.phase,
            Leaving: "leaving" === ii.phase
          }),
          src: sR(ii.imageKey, Ui),
          alt: "leaving" === ii.phase ? "" : Ri,
          onAnimationEnd: () => {
            li((ui => function(ii, ui) {
              return ii.flatMap((ii => ii.id !== ui ? [ii] : "leaving" === ii.phase ? [] : [{
                ...ii,
                phase: "shown"
              }]))
            }(ui, ii.id)))
          }
        }, ii.id)))
      })
    }
    var tR = Ui(7291),
      TR = Ui(1939);

    function qR(ii) {
      if ("Tab" !== ii.key) return;
      const ui = Array.from(ii.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Ui = ui.indexOf(document.activeElement);
      var ei;
      if (ii.shiftKey && Ui <= 0) ii.preventDefault(), null === (ei = ui.at(-1)) || void 0 === ei || ei.focus();
      else if (!ii.shiftKey && (-1 === Ui || Ui === ui.length - 1)) {
        var Ri;
        ii.preventDefault(), null === (Ri = ui[0]) || void 0 === Ri || Ri.focus()
      }
    }

    function hR() {
      const ii = (0, qi.useRef)(null);
      return (0, qi.useCallback)((ui => {
        var Ui;
        ui ? (ii.current = document.activeElement, ui.focus()) : null === (Ui = ii.current) || void 0 === Ui || Ui.focus()
      }), [])
    }

    function gR(ii) {
      let {
        percent: ui,
        label: Ui,
        levelUpToken: ei,
        colour: Ri
      } = ii;
      return (0, ZR.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Ui,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ui,
        "aria-valuetext": Ui,
        children: [(0, ZR.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${ui/100})`
          }
        }), null !== ei && void 0 !== ei && (0, ZR.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Ri
          }
        }, ei)]
      })
    }

    function rR(ii) {
      let {
        mount: ui
      } = ii;
      return (0, ZR.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: ui,
        hidden: !0,
        children: (0, ZR.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, ZR.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, ZR.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function kR(ii, ui, Ui, ei) {
      (0, qi.useLayoutEffect)((() => {
        const Ri = ii.current;
        if (!Ui || null === ui || void 0 === ui || !ui.local || !Ri) return;
        const Wi = Array.from(Ri.querySelectorAll(".SkyblockMapNode")),
          mi = [...ui.points, ...ui.portals],
          li = () => {
            const ii = Ri.clientWidth,
              Ui = Ri.clientHeight,
              li = Wi.map(((Ri, Wi) => {
                const li = mi[Wi];
                return {
                  id: li.id,
                  portal: Wi >= ui.points.length,
                  x: li.position[0] * ii / 100,
                  y: li.position[1] * Ui / 100,
                  width: Ri.offsetWidth / ei,
                  height: Ri.offsetHeight / ei
                }
              })),
              Gi = new Map(mi.map(((ii, ui) => [ii.id, Wi[ui]])));
            for (const ui of function(ii, ui, Ui) {
                const ei = [],
                  Ri = [...ii].sort(((ii, ui) => Number(ui.portal) - Number(ii.portal) || ii.id.localeCompare(ui.id)));
                for (const Wi of Ri) {
                  const ii = ii => Math.max(Wi.width / 2, Math.min(ui - Wi.width / 2, ii)),
                    Ri = ii => Math.max(Wi.height / 2, Math.min(Ui - Wi.height / 2, ii)),
                    mi = [ii(Wi.x)],
                    li = [Ri(Wi.y)];
                  for (const ui of ei) mi.push(ii(ui.x - (ui.width + Wi.width) / 2 - 4), ii(ui.x + (ui.width + Wi.width) / 2 + 4)), li.push(Ri(ui.y - (ui.height + Wi.height) / 2 - 4), Ri(ui.y + (ui.height + Wi.height) / 2 + 4));
                  let Gi = {
                      ...Wi,
                      x: mi[0],
                      y: li[0]
                    },
                    Ii = 1 / 0,
                    vi = 1 / 0;
                  for (const ui of new Set(mi))
                    for (const ii of new Set(li)) {
                      let Ui = 0;
                      for (const mi of ei) Ui += Math.max(0, (Wi.width + mi.width) / 2 + 4 - Math.abs(ui - mi.x)) * Math.max(0, (Wi.height + mi.height) / 2 + 4 - Math.abs(ii - mi.y));
                      const Ri = (ui - Wi.x) ** 2 + (ii - Wi.y) ** 2;
                      (Ui < Ii || Ui === Ii && Ri < vi) && (Gi = {
                        ...Wi,
                        x: ui,
                        y: ii
                      }, Ii = Ui, vi = Ri)
                    }
                  ei.push(Gi)
                }
                return ei
              }(li, ii, Ui)) {
              const ii = Gi.get(ui.id);
              ii.style.left = `${ui.x}px`, ii.style.top = `${ui.y}px`
            }
          };
        li();
        const Gi = new ResizeObserver(li);
        Gi.observe(Ri);
        for (const ii of Wi) Gi.observe(ii);
        return () => {
          Gi.disconnect()
        }
      }), [ii, ui, Ui, ei])
    }
    var jR = Ui(65769),
      nR = Ui(65762);

    function VR(ii) {
      var ui, Ui, ei, Ri;
      let {
        controller: Wi,
        navigation: mi
      } = ii;
      const li = (0, DR.i)(vi, Wi.getSnapshot()),
        {
          t: Gi
        } = (0, PR.H)(),
        Ii = hR(),
        Si = li.presentation,
        Pi = (0, qi.useRef)(null),
        Di = (0, qi.useRef)(null),
        Zi = Boolean(li.open && (null === Si || void 0 === Si ? void 0 : Si.local) && Si.background),
        Xi = (0, jR.e)(Pi, Zi, `${li.open}|${li.tab}|${null===Si||void 0===Si||null===(ui=Si.background)||void 0===ui?void 0:ui.geometryKey}`, null !== (Ui = null === Si || void 0 === Si || null === (ei = Si.background) || void 0 === ei ? void 0 : ei.ratio) && void 0 !== Ui ? Ui : 2);
      if (kR(Di, Si, li.open, Xi.view.zoom), !Si || !li.open) return null;
      const Qi = Si.local ? Si.background : null,
        zi = {
          "--map-ratio": String(null !== (Ri = null === Qi || void 0 === Qi ? void 0 : Qi.ratio) && void 0 !== Ri ? Ri : 2),
          backgroundColor: null === Qi || void 0 === Qi ? void 0 : Qi.colour
        },
        Yi = {
          "--map-zoom": String(Xi.view.zoom),
          transform: `translate(${100*Xi.view.x}%, ${100*Xi.view.y}%) scale(${Xi.view.zoom})`
        };
      return (0, ZR.jsx)(tR.d, {
        show: li.open,
        close: Wi.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Ii,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZR.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Gi("skyblockGame:map")
              }), Si.minimap && (0, ZR.jsx)("p", {
                children: Si.minimap.caption
              })]
            }), (0, ZR.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ii => (0, ZR.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ii === li.tab ? "true" : void 0,
                className: WR()({
                  Selected: ii === li.tab
                }),
                "aria-pressed": ii === li.tab,
                onClick: () => {
                  Wi.selectTab(ii)
                },
                children: Gi("local" === ii ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ii)))
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              onClick: Wi.dismiss
            })]
          }), (0, ZR.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, ZR.jsxs)("div", {
              ref: Pi,
              className: WR()("SkyblockMapCanvas", {
                Local: Si.local,
                Overview: !Si.local,
                Zoomed: Xi.view.zoom > 1
              }),
              style: zi,
              children: [(0, ZR.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Zi ? Yi : void 0,
                children: (0, ZR.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Di,
                  children: [Qi && (0, ZR.jsx)(OR, {
                    className: "SkyblockMapTerrain",
                    imageKey: Qi.imageKey,
                    fallbackImageKey: Qi.fallbackImageKey,
                    geometryKey: Qi.geometryKey,
                    alt: Qi.label
                  }), Si.local && (0, ZR.jsx)(rR, {
                    mount: mi.display.mountMapSearchArea
                  }), !Si.local && (0, ZR.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Si.connections.map((ii => (0, ZR.jsx)("line", {
                      className: WR()({
                        Explored: ii.explored
                      }),
                      x1: ii.start[0],
                      y1: ii.start[1],
                      x2: ii.end[0],
                      y2: ii.end[1]
                    }, ii.id)))
                  }), Si.points.map((ii => {
                    const ui = !Si.local && ii.thumbnail ? dR[ii.thumbnail] : void 0;
                    return (0, ZR.jsxs)("div", {
                      className: WR()("SkyblockMapNode", {
                        Current: ii.current
                      }),
                      style: {
                        left: `${ii.position[0]}%`,
                        top: `${ii.position[1]}%`
                      },
                      children: [(0, ZR.jsxs)(TR.e, {
                        className: WR()("SkyblockMapPin", {
                          Unknown: !ii.visited,
                          Current: ii.current
                        }),
                        disabled: li.pending,
                        onClick: () => {
                          Wi.travel(ii.travelKind, ii.travelId)
                        },
                        children: [ui && (0, ZR.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: ui,
                          alt: ""
                        }), !ui && (0, ZR.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, ZR.jsx)(QR.b, {
                            icon: ii.icon
                          })
                        }), (0, ZR.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ii.name
                        })]
                      }), ii.current && (0, ZR.jsx)("span", {
                        className: WR()("SkyblockMapHereBadge", {
                          Above: ii.position[1] > 50
                        }),
                        children: Gi("skyblockGame:mapYouAreHere")
                      })]
                    }, ii.id)
                  })), Si.portals.map((ii => (0, ZR.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ii.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ii.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, ZR.jsxs)(TR.e, {
                      className: "SkyblockMapPin",
                      disabled: li.pending,
                      onClick: () => {
                        Wi.travel(ii.travelKind, ii.travelId)
                      },
                      children: [(0, ZR.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ii.colour
                        },
                        "aria-hidden": "true",
                        children: (0, ZR.jsx)(QR.b, {
                          icon: ii.icon
                        })
                      }), (0, ZR.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ii.name
                      })]
                    })
                  }, ii.id))), Si.local && (0, ZR.jsx)(zR, {
                    controller: mi
                  })]
                })
              }), Zi && (0, ZR.jsx)(nR.b, {
                zoom: Xi,
                zoomInLabel: Gi("skyblockGame:mapZoomIn"),
                zoomOutLabel: Gi("skyblockGame:mapZoomOut")
              }), (0, ZR.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: li.feedback
              })]
            })
          }), (0, ZR.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Si.progress && (0, ZR.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, ZR.jsx)("span", {
                children: Si.progress
              }), (0, ZR.jsx)(gR, {
                percent: Si.percent,
                label: Si.progress
              })]
            }), Si.noLandmarks && (0, ZR.jsx)("span", {
              children: Gi("skyblockGame:mapNoLandmarks")
            }), Si.canTravel && (0, ZR.jsx)("span", {
              className: "SkyblockMapHint",
              children: Gi("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function HR(ii) {
      let {
        view: ui,
        controller: Ui,
        navigation: ei
      } = ii;
      const {
        t: Ri
      } = (0, PR.H)(), {
        isTouchScreen: Wi
      } = (0, mR.j)(["isTouchScreen"]);
      return (0, ZR.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Ri("skyblockGame:mapLocal"),
        children: [Wi && (0, ZR.jsx)(TR.e, {
          className: "SkyblockMinimapOpen",
          onClick: Ui.showLocal,
          children: Ri("skyblockGame:map")
        }), (0, ZR.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: ui.colour
          },
          children: [(0, ZR.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: ei.display.mountTerrain,
            style: {
              width: ui.width,
              height: ui.height
            },
            children: [(0, ZR.jsx)(OR, {
              imageKey: ui.imageKey,
              fallbackImageKey: ui.fallbackImageKey,
              geometryKey: ui.geometryKey,
              alt: ui.label
            }), (0, ZR.jsx)(rR, {
              mount: ei.display.mountMinimapSearchArea
            }), ui.markers.map((ii => (0, ZR.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ii.position[0]}%`,
                top: `${ii.position[1]}%`,
                color: ii.colour
              },
              title: ii.name,
              children: (0, ZR.jsx)(QR.b, {
                icon: ii.icon
              })
            }, ii.id)))]
          }), (0, ZR.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Ri("skyblockGame:mapYouAreHere"),
            children: (0, ZR.jsx)(QR.b, {
              icon: "player"
            })
          })]
        }), (0, ZR.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: ui.caption
        })]
      })
    }

    function ER(ii) {
      let {
        controller: ui
      } = ii;
      return (0, ZR.jsxs)("div", {
        className: "SkyblockCompass",
        ref: ui.display.mountCompass,
        children: [(0, ZR.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, ZR.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, ZR.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function fR(ii) {
      let {
        controller: ui,
        surface: Ui
      } = ii;
      const {
        t: ei
      } = (0, PR.H)(), Ri = (0, DR.i)(Au, ui.getSnapshot()), Wi = hR();
      return Ri.enabled ? (0, ZR.jsxs)(ZR.Fragment, {
        children: ["hud" === Ui && (0, ZR.jsx)(lR.g, {
          placement: "statBars",
          children: Ri.hud && (0, ZR.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Ri.hud.colour
            },
            children: [(0, ZR.jsx)(gR, {
              percent: Ri.hud.skill.percent,
              label: Ri.hud.skill.xp,
              levelUpToken: Ri.hud.levelUpToken,
              colour: Ri.hud.colour
            }), (0, ZR.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, ZR.jsxs)("span", {
                children: [Ri.hud.skill.label, " \xb7 ", Ri.hud.skill.level]
              }), (0, ZR.jsx)("span", {
                children: Ri.hud.gain
              })]
            })]
          })
        }), "hud" === Ui && (0, ZR.jsx)(lR.g, {
          children: Ri.hud && (0, ZR.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, ZR.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, ZR.jsx)("strong", {
                children: Ri.hud.skill.label
              }), (0, ZR.jsx)("span", {
                children: Ri.hud.gain
              })]
            }), (0, ZR.jsx)(gR, {
              percent: Ri.hud.skill.percent,
              label: Ri.hud.skill.xp,
              levelUpToken: Ri.hud.levelUpToken,
              colour: Ri.hud.colour
            }), (0, ZR.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, ZR.jsx)("span", {
                children: Ri.hud.skill.level
              }), (0, ZR.jsx)("span", {
                children: Ri.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Ui && (0, ZR.jsx)(tR.d, {
          show: Ri.open,
          close: ui.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ZR.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Wi,
            onKeyDown: qR,
            children: [(0, ZR.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ZR.jsxs)("div", {
                children: [(0, ZR.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: ei("skyblockGame:skills")
                }), (0, ZR.jsx)("p", {
                  children: ei("skyblockGame:skillsIntro")
                })]
              }), (0, ZR.jsx)(TR.h, {
                padIgnore: !0,
                onClick: ui.dismiss
              })]
            }), (0, ZR.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, ZR.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Ri.skills.map((ii => (0, ZR.jsxs)(TR.e, {
                  className: WR()("SkyblockSkillCard", {
                    Selected: ii.selected
                  }),
                  ariaPressed: ii.selected,
                  onClick: () => {
                    ui.select(ii.id)
                  },
                  children: [(0, ZR.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, ZR.jsx)(IR.c, {
                      itemName: ii.icon,
                      amount: 0
                    })
                  }), (0, ZR.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, ZR.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, ZR.jsx)("strong", {
                        children: ii.label
                      }), (0, ZR.jsx)("span", {
                        children: ii.level
                      })]
                    }), (0, ZR.jsx)(gR, {
                      percent: ii.percent,
                      label: `${ii.label}: ${ii.xp}`
                    }), (0, ZR.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ii.xp
                    })]
                  })]
                }, ii.id)))
              }), Ri.detail && (0, ZR.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, ZR.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, ZR.jsx)(IR.c, {
                    itemName: Ri.detail.icon,
                    amount: 0
                  })
                }), (0, ZR.jsx)("h3", {
                  children: Ri.detail.label
                }), (0, ZR.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Ri.detail.level
                }), (0, ZR.jsx)("p", {
                  children: Ri.detail.description
                }), (0, ZR.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, ZR.jsx)("strong", {
                    children: ei("skyblockGame:currentBenefit")
                  }), (0, ZR.jsx)("span", {
                    children: Ri.detail.benefit
                  })]
                }), (0, ZR.jsx)(gR, {
                  percent: Ri.detail.percent,
                  label: Ri.detail.xp
                }), (0, ZR.jsx)("p", {
                  children: Ri.detail.xp
                }), (0, ZR.jsx)("h4", {
                  children: ei("skyblockGame:earnXp")
                }), (0, ZR.jsx)("ul", {
                  children: Ri.detail.sources.map((ii => (0, ZR.jsx)("li", {
                    children: ii
                  }, ii)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var NR = Ui(1815),
      yR = Ui(8168),
      KR = Ui(476);

    function cR(ii) {
      let {
        item: ui
      } = ii;
      return (0, ZR.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, ZR.jsx)(IR.c, {
          itemName: ui,
          amount: 0
        })
      })
    }

    function oR(ii) {
      let {
        name: ui,
        percent: Ui,
        progress: ei
      } = ii;
      return (0, ZR.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, ZR.jsx)(gR, {
          percent: Ui,
          label: `${(0,KR.Yb)(ui)}: ${ei}`
        }), (0, ZR.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: ei
        })]
      })
    }

    function FR(ii) {
      let {
        subquests: ui,
        showDescriptions: Ui = !1
      } = ii;
      return (0, ZR.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: ui.map((ii => {
          const ui = Ui && "completed" === ii.status,
            ei = (0, ZR.jsxs)("li", {
              className: WR()("SkyblockQuestStep", ii.status, {
                JustFinished: ii.justFinished,
                JustUnlocked: ii.justUnlocked
              }),
              tabIndex: ui ? 0 : void 0,
              children: [null !== ii.iconItem && (0, ZR.jsx)(cR, {
                item: ii.iconItem
              }), null === ii.iconItem && (0, ZR.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ii.status ? "\u2713" : "skipped" === ii.status ? "\u2212" : "\u25cb"
              }), (0, ZR.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, ZR.jsx)("strong", {
                  children: (0, ZR.jsx)(yR.c, {
                    text: ii.name
                  })
                }), Ui && !ui && (0, ZR.jsx)("span", {
                  children: (0, ZR.jsx)(yR.c, {
                    text: ii.description
                  })
                }), null !== ii.barPercent && (0, ZR.jsx)(oR, {
                  name: ii.name,
                  percent: ii.barPercent,
                  progress: ii.progress
                }), null === ii.barPercent && !ui && (0, ZR.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ii.statusLabel
                })]
              })]
            }, ii.id);
          return ui ? (0, ZR.jsx)(NR.i, {
            delayShow: 200,
            tooltipInner: (0, ZR.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, ZR.jsx)("span", {
                children: (0, ZR.jsx)(yR.c, {
                  text: ii.description
                })
              }), (0, ZR.jsx)("strong", {
                children: ii.statusLabel
              })]
            }),
            children: ei
          }, ii.id) : ei
        }))
      })
    }

    function xR(ii) {
      let {
        quest: ui,
        select: Ui
      } = ii;
      const {
        t: ei
      } = (0, PR.H)(), Ri = ui.focusStep;
      return (0, ZR.jsxs)(TR.e, {
        className: WR()("SkyblockQuestCard", {
          Selected: ui.selected,
          Tracked: ui.tracked
        }),
        onClick: () => {
          Ui(ui.id)
        },
        children: [(0, ZR.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, ZR.jsx)("strong", {
            children: (0, ZR.jsx)(yR.c, {
              text: ui.name
            })
          }), ui.tracked && (0, ZR.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: ei("skyblockGame:currentQuest")
          })]
        }), Ri && (0, ZR.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Ri.iconItem && (0, ZR.jsx)(cR, {
            item: Ri.iconItem
          }), (0, ZR.jsx)(oR, {
            name: Ri.name,
            percent: Ri.barPercent,
            progress: Ri.progress
          })]
        }), (0, ZR.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: ui.progress
        })]
      })
    }

    function aR(ii) {
      let {
        controller: ui,
        surface: Ui
      } = ii;
      const ei = (0, DR.i)(wu, ui.getSnapshot()),
        {
          t: Ri
        } = (0, PR.H)(),
        Wi = hR();
      return ei.enabled ? (0, ZR.jsxs)(ZR.Fragment, {
        children: ["hud" === Ui && (0, ZR.jsx)(ZR.Fragment, {
          children: ei.tracked && (0, ZR.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Ju,
            children: (0, ZR.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [ei.trackedStepPulse > 0 && (0, ZR.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, ei.trackedStepPulse), (0, ZR.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Ri("skyblockGame:currentQuest")
              }), (0, ZR.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, ZR.jsx)("strong", {
                  children: (0, ZR.jsx)(yR.c, {
                    text: ei.tracked.name
                  })
                }), null !== ei.tracked.clock && (0, ZR.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: ei.tracked.clock
                })]
              }), (0, ZR.jsx)(FR, {
                subquests: ei.tracked.subquests
              })]
            })
          })
        }), "menu" === Ui && (0, ZR.jsx)(tR.d, {
          show: ei.open,
          close: ui.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ZR.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Wi,
            onKeyDown: qR,
            children: [(0, ZR.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ZR.jsx)("div", {
                children: (0, ZR.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Ri("skyblockGame:quests")
                })
              }), (0, ZR.jsx)(TR.h, {
                padIgnore: !0,
                onClick: ui.dismiss
              })]
            }), (0, ZR.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, ZR.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, ZR.jsx)("h3", {
                  children: Ri("skyblockGame:current")
                }), 0 === ei.active.length && (0, ZR.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Ri("skyblockGame:noActiveQuests")
                }), ei.active.map((ii => (0, ZR.jsx)(xR, {
                  quest: ii,
                  select: ui.select
                }, ii.id))), (0, ZR.jsx)("h3", {
                  children: (0, ZR.jsxs)("button", {
                    type: "button",
                    className: WR()("SkyblockQuestSectionToggle", {
                      Expanded: ei.completedExpanded
                    }),
                    "aria-expanded": ei.completedExpanded,
                    onClick: ui.toggleCompleted,
                    children: [(0, ZR.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Ri("skyblockGame:completed"), (0, ZR.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: ei.completed.length
                    })]
                  })
                }), ei.completedExpanded && 0 === ei.completed.length && (0, ZR.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Ri("skyblockGame:noCompletedQuests")
                }), ei.completedExpanded && ei.completed.map((ii => (0, ZR.jsx)(xR, {
                  quest: ii,
                  select: ui.select
                }, ii.id)))]
              }), ei.detail && (0, ZR.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [ei.detail.completed && (0, ZR.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Ri("skyblockGame:completedQuest")
                }), (0, ZR.jsx)("h3", {
                  children: (0, ZR.jsx)(yR.c, {
                    text: ei.detail.name
                  })
                }), (0, ZR.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, ZR.jsx)(yR.c, {
                    text: ei.detail.description
                  })
                }), (0, ZR.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [ei.detail.progress, null !== ei.detail.clock && (0, ZR.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: ei.detail.clock
                  })]
                }), (0, ZR.jsx)(FR, {
                  subquests: ei.detail.subquests,
                  showDescriptions: !0
                }), ei.detail.tracked && (0, ZR.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: ei.detail.trackLabel
                }), !ei.detail.completed && !ei.detail.tracked && (0, ZR.jsx)(TR.j, {
                  onClick: ui.trackSelected,
                  disabled: !ei.detail.canTrack,
                  children: ei.detail.trackLabel
                }), ei.detail.canViewDialogue && (0, ZR.jsx)(TR.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: ui.viewDialogue,
                  children: Ri("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var AR = Ui(1845),
      MR = Ui(4815);

    function bR(ii, ui, Ui, ei, Ri) {
      const Wi = ii => "linear" === Ri ? ii : {
          Fe: Ri,
          point: ii
        },
        mi = {};
      for (const [li, Gi] of ei)
        for (const [ui, Ui] of Object.entries(ii(li, Gi, Wi))) mi[ui] ??= {
          timeline: []
        }, mi[ui].timeline.push(Ui);
      return {
        Ne: ui,
        loop: Ui,
        Ke: mi
      }
    }
    const JR = .547,
      wR = .022,
      BR = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      pR = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function LR(ii, ui, Ui) {
      const {
        drop: ei = 0,
        shift: Ri = 0,
        torso: Wi = 0,
        nod: mi = 0,
        tilt: li = 0,
        legs: Gi = [0, 0],
        arms: Ii = 0,
        spread: vi = 0
      } = ui, Si = JR * Math.cos(Wi) - wR * Math.sin(Wi), Pi = JR * Math.sin(Wi) + wR * Math.cos(Wi), Di = Ui([0, -ei, Ri]);
      return {
        LowerBody: {
          timeFraction: ii,
          position: Di,
          rotation: Ui([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ii,
          position: Di,
          rotation: Ui([Wi, 0, li])
        },
        HeadMesh: {
          timeFraction: ii,
          position: Ui([0, Si - JR - ei, Pi - wR + Ri]),
          rotation: Ui([Wi + mi, 0, li])
        },
        LegLeftMesh: {
          timeFraction: ii,
          rotation: Ui([Gi[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ii,
          rotation: Ui([Gi[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ii,
          rotation: Ui([Ii, 0, vi])
        },
        ArmRightMesh: {
          timeFraction: ii,
          rotation: Ui([Ii, 0, -vi])
        }
      }
    }

    function CR(ii, ui, Ui) {
      return bR(LR, ii, ui, Ui, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function iW(ii) {
      return "number" === typeof ii ? [ii, ii] : ii
    }

    function uW(ii, ui, Ui) {
      const {
        rise: ei = 0,
        shift: Ri = 0,
        torso: Wi = 0,
        twist: mi = 0,
        tilt: li = 0,
        nod: Gi = 0,
        cock: Ii = 0,
        arms: vi = 0,
        spread: Si = 0
      } = ui, [Pi, Di] = iW(vi), [Zi, Xi] = iW(Si);
      return {
        TorsoNode: {
          timeFraction: ii,
          position: Ui([0, ei, Ri]),
          rotation: Ui([Wi, mi, li])
        },
        HeadMesh: {
          timeFraction: ii,
          rotation: Ui([Gi, 0, Ii])
        },
        ArmLeftMesh: {
          timeFraction: ii,
          rotation: Ui([Pi, 0, Zi])
        },
        ArmRightMesh: {
          timeFraction: ii,
          rotation: Ui([Di, 0, -Xi])
        }
      }
    }
    const UW = [1.0625, -1, 0];

    function eW(ii) {
      return "number" === typeof ii ? [ii, ii] : ii
    }

    function RW(ii, ui, Ui) {
      const {
        drop: ei = 0,
        shift: Ri = 0,
        torso: Wi = 0,
        tilt: mi = 0,
        nod: li = 0,
        cock: Gi = 0,
        legs: Ii = [0, 0],
        arms: vi = 0,
        spread: Si = 0
      } = ui, [Pi, Di] = eW(vi), [Zi, Xi] = eW(Si), Qi = -Wi, zi = -mi, [Yi, di, si] = function(ii, ui) {
        const [Ui, ei, Ri] = [-UW[0], UW[1], -UW[2]], Wi = Ui * Math.cos(ui) - ei * Math.sin(ui), mi = Ui * Math.sin(ui) + ei * Math.cos(ui);
        return [Wi - Ui, -(mi * Math.cos(ii) - Ri * Math.sin(ii) - ei), mi * Math.sin(ii) + Ri * Math.cos(ii) - Ri]
      }(Qi, zi), Oi = Ui([0, -ei, Ri]);
      return {
        TorsoNode: {
          timeFraction: ii,
          position: Ui([Yi, di - ei, si + Ri]),
          rotation: Ui([Qi, 0, zi])
        },
        HeadMesh: {
          timeFraction: ii,
          rotation: Ui([-li, 0, -Gi])
        },
        ArmLeftMesh: {
          timeFraction: ii,
          rotation: Ui([-Pi, 0, -Zi])
        },
        ArmRightMesh: {
          timeFraction: ii,
          rotation: Ui([-Di, 0, Xi])
        },
        LegLeftMesh: {
          timeFraction: ii,
          position: Oi,
          rotation: Ui([-Ii[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ii,
          position: Oi,
          rotation: Ui([-Ii[1], 0, 0])
        }
      }
    }
    var WW = Ui(42159),
      mW = Ui(65499),
      lW = Ui(42154);

    function GW(ii, ui, Ui) {
      var ei, Ri;
      const Wi = function() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ii + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ii) * Ui
        },
        [mi, li] = null !== (ei = ii.legs) && void 0 !== ei ? ei : [0, 0],
        [Gi, Ii] = null !== (Ri = ui.legs) && void 0 !== Ri ? Ri : [0, 0];
      return {
        drop: Wi(ii.drop, ui.drop),
        shift: Wi(ii.shift, ui.shift),
        torso: Wi(ii.torso, ui.torso),
        nod: Wi(ii.nod, ui.nod),
        tilt: Wi(ii.tilt, ui.tilt),
        legs: [Wi(mi, Gi), Wi(li, Ii)],
        arms: Wi(ii.arms, ui.arms),
        spread: Wi(ii.spread, ui.spread)
      }
    }
    const IW = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      vW = CR(4400, !0, [
        [0, IW],
        [.16, {
          ...IW,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, IW],
        [.44, {
          ...IW,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, GW(IW, BR, .7)],
        [.66, GW(IW, BR, .78)],
        [.74, GW(IW, pR, .65)],
        [.86, {
          ...IW,
          drop: .14
        }],
        [1, IW]
      ], "catmull-rom-spline"),
      SW = {
        ...IW,
        drop: .14,
        torso: .3,
        spread: .4
      },
      PW = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      DW = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      ZW = {
        caveGolem: vW,
        magmaGolem: CR(3600, !0, [
          [0, SW],
          [.12, {
            ...SW,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...SW,
            tilt: -.08
          }],
          [.4, {
            ...SW,
            tilt: .06,
            drop: .11
          }],
          [.52, GW(SW, BR, .9)],
          [.62, GW(SW, pR, .8)],
          [.7, GW(SW, pR, .45)],
          [.78, GW(SW, pR, .85)],
          [.9, {
            ...SW,
            drop: .17
          }],
          [1, SW]
        ], "catmull-rom-spline"),
        frostWraith: function(ii, ui, Ui) {
          return bR(uW, ii, ui, Ui, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, PW],
          [.14, {
            ...PW,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...PW,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...PW,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...PW,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...PW,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...PW,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...PW,
            rise: .16,
            tilt: -.04
          }],
          [1, PW]
        ], "catmull-rom-spline"),
        tikiTerror: function(ii, ui, Ui) {
          return bR(RW, ii, ui, Ui, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, DW],
          [.16, {
            ...DW,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, DW],
          [.44, {
            ...DW,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.56, {
            drop: -.03,
            torso: -.28,
            nod: -.48,
            legs: [-.12, .12],
            arms: -1.45,
            spread: 1.1
          }],
          [.64, {
            drop: -.03,
            torso: -.32,
            tilt: .05,
            nod: -.52,
            legs: [-.12, .12],
            arms: -1.5,
            spread: 1.2
          }],
          [.72, {
            drop: -.03,
            torso: -.28,
            tilt: -.05,
            nod: -.48,
            legs: [-.12, .12],
            arms: -1.45,
            spread: 1.1
          }],
          [.86, {
            ...DW,
            drop: .1
          }],
          [1, DW]
        ], "catmull-rom-spline")
      },
      XW = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      QW = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      zW = Object.fromEntries(Object.entries(ZW).map((ii => {
        let [ui, Ui] = ii;
        return [ui, (0, lW.d)((0, WW.d)(Ui), ui)]
      })));

    function YW(ii) {
      const ui = function(ii) {
        var ui;
        const Ui = (0, mW.e)(ii).poseRig;
        return null !== (ui = QW[ii]) && void 0 !== ui ? ui : void 0 === Ui ? null : XW[Ui]
      }(ii);
      return null === ui ? null : zW[ui]
    }

    function dW(ii) {
      return {
        "--difficulty-colour": ii
      }
    }
    const sW = (0, qi.lazy)((() => (0, MR.d)(Ui.e(291).then((() => Ui(68065))), (ii => ii.MobPreview))));

    function OW(ii) {
      var ui, Ui, ei;
      let {
        picker: Ri,
        controller: Wi
      } = ii;
      const {
        t: mi
      } = (0, PR.H)(), li = hR(), {
        page: Gi
      } = Ri;
      return (0, ZR.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: li,
        onKeyDown: ii => {
          "ArrowLeft" === ii.key ? (ii.preventDefault(), ii.stopPropagation(), Wi.previous()) : "ArrowRight" === ii.key ? (ii.preventDefault(), ii.stopPropagation(), Wi.next()) : qR(ii)
        },
        style: dW(Gi.colour),
        children: [(0, ZR.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, ZR.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Ri.dungeonName
          }), (0, ZR.jsx)(TR.h, {
            padIgnore: !0,
            onClick: Wi.dismiss
          })]
        }), (0, ZR.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, ZR.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, ZR.jsx)(TR.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Ri.canPrevious,
              onClick: Wi.previous,
              children: (0, ZR.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ZR.jsx)(AR.e, {
                  name: "angle-up"
                })
              })
            }), (0, ZR.jsxs)("div", {
              className: WR()("SkyblockBossPickerBoss", {
                Locked: !Gi.unlocked
              }),
              children: [null !== Gi.bossMobType && (0, ZR.jsx)(qi.Suspense, {
                fallback: (0, ZR.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, ZR.jsx)(sW, {
                  className: "SkyblockBossPickerModel",
                  mobType: Gi.bossMobType,
                  variation: Gi.bossMobVariation,
                  animation: null !== (ui = YW(Gi.bossMobType)) && void 0 !== ui ? ui : void 0
                })
              }), null === Gi.bossMobType && (0, ZR.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, ZR.jsx)(TR.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Ri.canNext,
              onClick: Wi.next,
              children: (0, ZR.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ZR.jsx)(AR.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, ZR.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Gi.beaten && (0, ZR.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Gi.label]
            }), (0, ZR.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Ui = Gi.bossName) && void 0 !== Ui ? Ui : "???"
            }), (0, ZR.jsxs)("span", {
              className: WR()("SkyblockBossPickerRecord", {
                Locked: null !== Gi.lockedHint
              }),
              children: [null !== Gi.lockedHintHighlight && (0, ZR.jsxs)(ZR.Fragment, {
                children: [Gi.lockedHintHighlight.before, (0, ZR.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: dW(Gi.lockedHintHighlight.colour),
                  children: [null !== Gi.lockedHintHighlight.icon && (0, ZR.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, ZR.jsx)(IR.c, {
                      itemName: Gi.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Gi.lockedHintHighlight.name]
                }), Gi.lockedHintHighlight.after]
              }), null === Gi.lockedHintHighlight && (null !== (ei = Gi.lockedHint) && void 0 !== ei ? ei : Gi.summary)]
            })]
          }), (0, ZR.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Ri.pages.map((ii => (0, ZR.jsx)("span", {
              className: WR()("SkyblockBossPickerDot", {
                Current: ii.current,
                Locked: !ii.unlocked
              }),
              style: dW(ii.colour)
            }, ii.difficulty)))
          }), (0, ZR.jsx)(TR.p, {
            className: "SkyblockBossPickerFight",
            disabled: !Gi.unlocked,
            onClick: Wi.enter,
            children: mi("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function tW(ii) {
      let {
        dungeon: ui,
        select: Ui
      } = ii;
      return (0, ZR.jsxs)(TR.e, {
        className: WR()("SkyblockDungeonCard", {
          Selected: ui.selected
        }),
        onClick: () => {
          Ui(ui.id)
        },
        children: [(0, ZR.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, ZR.jsx)("strong", {
            children: ui.name
          }), (0, ZR.jsx)("span", {
            children: ui.beatenSummary
          })]
        }), (0, ZR.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: ui.difficulties.map((ii => (0, ZR.jsxs)("span", {
            className: WR()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ii.beaten
            }),
            style: dW(ii.colour),
            title: ii.summary,
            children: [ii.beaten && (0, ZR.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ii.label]
          }, ii.difficulty)))
        })]
      })
    }

    function TW(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(Cu, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)(),
        Ri = hR();
      return Ui.enabled ? (0, ZR.jsxs)(tR.d, {
        show: Ui.open,
        close: ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Ui.picker && (0, ZR.jsx)(OW, {
          picker: Ui.picker,
          controller: ui
        }), !Ui.picker && (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Ri,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: ei("skyblockGame:dungeons")
              }), (0, ZR.jsx)("p", {
                children: ei("skyblockGame:dungeonsIntro")
              })]
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              onClick: ui.dismiss
            })]
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, ZR.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Ui.dungeons.map((ii => (0, ZR.jsx)(tW, {
                dungeon: ii,
                select: ui.select
              }, ii.id)))
            }), Ui.detail && (0, ZR.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, ZR.jsx)("h3", {
                children: Ui.detail.name
              }), (0, ZR.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Ui.detail.difficulties.map((ii => (0, ZR.jsxs)("li", {
                  className: WR()("SkyblockDungeonRecord", {
                    Beaten: ii.beaten
                  }),
                  children: [(0, ZR.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: dW(ii.colour),
                    children: [ii.beaten && (0, ZR.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ii.label]
                  }), (0, ZR.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: ii.summary
                  })]
                }, ii.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function qW(ii) {
      let {
        collection: ui,
        select: Ui
      } = ii;
      return (0, ZR.jsxs)(TR.e, {
        className: WR()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: ui.selected,
          Locked: ui.locked
        }),
        ariaPressed: ui.selected,
        onClick: () => {
          Ui(ui.id)
        },
        children: [(0, ZR.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, ZR.jsx)(IR.c, {
            itemName: ui.icon,
            amount: 0
          })
        }), (0, ZR.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, ZR.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, ZR.jsx)("strong", {
              children: ui.name
            }), (0, ZR.jsx)("span", {
              children: ui.tier
            })]
          }), (0, ZR.jsx)(gR, {
            percent: ui.percent,
            label: `${ui.name}: ${ui.progress}`
          }), (0, ZR.jsx)("span", {
            className: "SkyblockSkillXp",
            children: ui.progress
          })]
        })]
      })
    }

    function hW(ii) {
      let {
        collection: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)();
      return (0, ZR.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, ZR.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, ZR.jsx)(IR.c, {
            itemName: ui.icon,
            amount: 0
          })
        }), (0, ZR.jsx)("h3", {
          children: ui.name
        }), (0, ZR.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: ui.tier
        }), (0, ZR.jsx)("p", {
          children: ui.locked ? Ui("skyblockGame:collectionLocked") : ui.count
        }), null !== ui.nextReward && (0, ZR.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, ZR.jsx)("strong", {
            children: Ui("skyblockGame:collectionNextReward")
          }), (0, ZR.jsx)("span", {
            children: ui.nextReward
          })]
        }), (0, ZR.jsx)(gR, {
          percent: ui.percent,
          label: ui.progress
        }), (0, ZR.jsx)("p", {
          children: ui.progress
        })]
      })
    }

    function gW(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(sU, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)(),
        Ri = hR();
      return Ui.enabled ? (0, ZR.jsx)(tR.d, {
        show: Ui.open,
        close: ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Ri,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: ei("skyblockGame:collections")
              }), (0, ZR.jsxs)("p", {
                children: [ei("skyblockGame:collectionsIntro"), " ", Ui.tiersUnlocked]
              })]
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              onClick: ui.dismiss
            })]
          }), (0, ZR.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Ui.categories.map((ii => (0, ZR.jsxs)(TR.e, {
              className: WR()("SkyblockCollectionCategory", {
                Selected: ii.selected
              }),
              ariaPressed: ii.selected,
              padTabSelected: ii.selected,
              onClick: () => {
                ui.selectCategory(ii.id)
              },
              children: [(0, ZR.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, ZR.jsx)(IR.c, {
                  itemName: ii.icon,
                  amount: 0
                })
              }), (0, ZR.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, ZR.jsx)("strong", {
                  children: ii.label
                }), (0, ZR.jsx)("span", {
                  children: ii.tiers
                })]
              })]
            }, ii.id)))
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, ZR.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Ui.collections.map((ii => (0, ZR.jsx)(qW, {
                collection: ii,
                select: ui.select
              }, ii.id)))
            }), Ui.detail && (0, ZR.jsx)(hW, {
              collection: Ui.detail
            })]
          })]
        })
      }) : null
    }
    const rW = ["completed", "active", "available", "locked"],
      kW = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function jW(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(HU, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)(),
        Ri = hR();
      return Ui.enabled ? (0, ZR.jsx)(tR.d, {
        show: Ui.open,
        close: ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Ri,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: ei("skyblockDevQuests:title")
              }), (0, ZR.jsx)("p", {
                children: ei("skyblockDevQuests:intro")
              })]
            }), (0, ZR.jsx)(TR.h, {
              onClick: ui.dismiss
            })]
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [rW.map((ii => (0, ZR.jsx)("span", {
              className: WR()("SkyblockQuestGraphLegendState", ii),
              children: ei(`skyblockDevQuests:state_${ii}`)
            }, ii))), kW.map((ii => (0, ZR.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, ZR.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, ZR.jsx)("line", {
                  className: WR()("SkyblockQuestGraphEdge", ii),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), ei(`skyblockDevQuests:edge_${ii}`)]
            }, ii)))]
          }), (0, ZR.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, ZR.jsxs)("div", {
              className: WR()("SkyblockQuestGraphCanvas", {
                Planning: Ui.planning
              }),
              style: {
                width: Ui.width,
                height: Ui.height
              },
              children: [(0, ZR.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Ui.width,
                height: Ui.height,
                "aria-hidden": "true",
                children: [(0, ZR.jsx)("defs", {
                  children: (0, ZR.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, ZR.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Ui.edges.map((ii => (0, ZR.jsx)("path", {
                  className: WR()("SkyblockQuestGraphEdge", ii.kind, {
                    InPlan: ii.inPlan
                  }),
                  d: ii.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ii.key)))]
              }), Ui.nodes.map((ii => (0, ZR.jsxs)("button", {
                type: "button",
                className: WR()("SkyblockQuestGraphNode", ii.state, {
                  InPlan: ii.inPlan,
                  Hovered: ii.hovered
                }),
                style: {
                  left: ii.left,
                  top: ii.top,
                  width: 190,
                  height: 52
                },
                title: ii.id,
                onMouseEnter: () => {
                  ui.hover(ii.id)
                },
                onMouseLeave: () => {
                  ui.hover(null)
                },
                onFocus: () => {
                  ui.hover(ii.id)
                },
                onBlur: () => {
                  ui.hover(null)
                },
                onClick: () => {
                  ui.jump(ii.id)
                },
                children: [(0, ZR.jsx)("strong", {
                  children: ii.name
                }), (0, ZR.jsx)("span", {
                  children: ii.detail
                })]
              }, ii.id)))]
            })
          })]
        })
      }) : null
    }
    const nW = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      VW = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${bU}ms`,
        "--forge-duration": "2150ms"
      },
      HW = Array.from({
        length: 18
      }, ((ii, ui) => ({
        "--ember-left": `${(4+92*(.618034*ui%1)).toFixed(1)}%`,
        "--ember-size": 3 + ui % 3 * 2 + "px",
        "--ember-drift": 14 * (ui % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*ui%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*ui%8).toFixed(2)}s`
      })));

    function EW(ii) {
      if (ii.style.removeProperty("--part-size"), null === ii.parentElement || "wrap" === getComputedStyle(ii.parentElement).flexWrap) return;
      const ui = [...ii.children],
        Ui = getComputedStyle(ii),
        ei = parseFloat(Ui.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Ri = (ii.clientHeight - parseFloat(Ui.rowGap) * (ui.length - 1)) / ui.length,
        Wi = ui.map((ii => {
          const ui = getComputedStyle(ii),
            Ui = ii.querySelector("h3"),
            Wi = ii.querySelector(".SkyblockForgeParts");
          if (null === Ui || null === Wi) return ei;
          const mi = Ri - parseFloat(ui.paddingTop) - parseFloat(ui.paddingBottom) - Ui.offsetHeight - parseFloat(getComputedStyle(Ui).marginBottom),
            li = parseFloat(getComputedStyle(Wi).columnGap),
            Gi = Wi.children.length;
          let Ii = 0;
          for (let ei = 1; ei <= Gi; ei++) {
            const ii = Math.ceil(Gi / ei);
            Ii = Math.max(Ii, Math.min((Wi.clientWidth - li * (ei - 1)) / ei, (mi - li * (ii - 1)) / ii))
          }
          return Ii
        }));
      ii.style.setProperty("--part-size", `${Math.floor(Math.max(ei,Math.min(...Wi)))}px`)
    }

    function fW(ii) {
      var ui, Ui, ei, Ri, Wi;
      let {
        controller: mi
      } = ii;
      const li = (0, DR.i)(ie, mi.getSnapshot()),
        {
          t: Gi
        } = (0, PR.H)(),
        Ii = hR(),
        vi = function() {
          const ii = (0, qi.useRef)(null),
            ui = (0, qi.useRef)(null);
          return (0, qi.useLayoutEffect)((() => {
            null !== ii.current && EW(ii.current)
          })), (0, qi.useCallback)((Ui => {
            var ei;
            null === (ei = ui.current) || void 0 === ei || ei.disconnect(), ui.current = null, ii.current = Ui, null !== Ui && (ui.current = new ResizeObserver((() => {
              EW(Ui)
            })), ui.current.observe(Ui))
          }), [])
        }(),
        Si = function(ii) {
          const ui = (0, qi.useRef)(null);
          return (0, qi.useLayoutEffect)((() => {
            const ii = ui.current;
            if (null !== ii) {
              ii.style.removeProperty("font-size");
              for (let ui = 1.7; ui > 1.1 && ii.scrollWidth > ii.clientWidth; ui -= .1) ii.style.fontSize = ui - .1 + "rem"
            }
          }), [ii]), (0, qi.useCallback)((ii => {
            ui.current = ii
          }), [])
        }(null === (ui = li.preview) || void 0 === ui ? void 0 : ui.name),
        Di = (0, qi.useRef)(null),
        Zi = (0, qi.useRef)({}),
        Xi = li.forging,
        Qi = null !== (Ui = null === Xi || void 0 === Xi ? void 0 : Xi.preview.tier) && void 0 !== Ui ? Ui : 0,
        zi = null !== (ei = null === Xi || void 0 === Xi ? void 0 : Xi.preview.named) && void 0 !== ei && ei,
        Yi = (0, qi.useMemo)((() => {
          return null === Xi ? null : {
            flames: (ii = Qi, ui = zi, Array.from({
              length: 26 + 6 * ii + (ui ? 20 : 0)
            }, ((ii, ui) => {
              const Ui = ui < 6,
                ei = Math.random() * Math.PI * 2,
                Ri = Ui ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Wi = Math.cos(ei) * Ri,
                mi = Math.sin(ei) * Ri - 2 - 3 * Math.random(),
                li = Math.random(),
                [Gi, Ii, vi] = Ui ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : li < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : li < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [li < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Gi,
                "--x0": `${(.15*Wi).toFixed(2)}rem`,
                "--y0": `${(.15*mi).toFixed(2)}rem`,
                "--x": `${Wi.toFixed(2)}rem`,
                "--y": `${mi.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Ii.toFixed(2)}rem`,
                "--duration": `${Math.round(vi)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: BU(Qi, zi)
          };
          var ii, ui
        }), [null === Xi || void 0 === Xi ? void 0 : Xi.id]);
      if (!li.enabled) return null;
      const di = li.preview,
        si = li.arriving,
        Oi = null !== si && !si.sameSword,
        ti = null !== di && (0, ZR.jsx)(IR.c, {
          itemName: di.baseSword,
          amount: 0,
          enchantmentTier: di.enchantmentTier
        });
      return (0, ZR.jsx)(tR.d, {
        show: li.open,
        close: mi.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Ii,
          onKeyDown: qR,
          children: [(0, ZR.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: HW.map(((ii, ui) => (0, ZR.jsx)("span", {
              style: ii
            }, ui)))
          }), (0, ZR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Gi("skyblockGame:forgeTitle")
              }), (0, ZR.jsx)("p", {
                children: Gi("skyblockGame:forgeIntro")
              })]
            }), (0, ZR.jsx)(TR.h, {
              onClick: mi.dismiss
            })]
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, ZR.jsx)("div", {
              ref: vi,
              className: WR()("SkyblockForgeSlots", {
                Locked: null !== Xi
              }),
              children: li.slots.map((ii => (0, ZR.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, ZR.jsx)("h3", {
                  children: ii.label
                }), (0, ZR.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ii.parts.map((ui => (0, ZR.jsx)("button", {
                    type: "button",
                    className: WR()("SkyblockForgePart", {
                      Selected: ui.selected,
                      Missing: ui.placeholder
                    }),
                    disabled: ui.placeholder,
                    title: ui.placeholder ? Gi("skyblockGame:forgePickParts") : ui.itemName,
                    "aria-pressed": ui.selected,
                    onClick: () => {
                      mi.select(ii.kind, ui.material)
                    },
                    children: (0, ZR.jsx)(IR.c, {
                      itemName: ui.itemName,
                      amount: ui.owned
                    })
                  }, ui.material)))
                })]
              }, ii.kind)))
            }), (0, ZR.jsxs)("div", {
              className: WR()("SkyblockForgeAnvil", {
                Named: null === di || void 0 === di ? void 0 : di.named
              }),
              style: {
                "--tier": null === di ? "transparent" : Pi.hb[di.enchantmentTier]
              },
              children: [(0, ZR.jsxs)("div", {
                className: WR()("SkyblockForgeAltar", {
                  Forging: null !== Xi
                }),
                style: null === Xi ? void 0 : VW,
                children: [(0, ZR.jsxs)("div", {
                  className: WR()("SkyblockForgeMount", {
                    Arrive: null !== si
                  }),
                  children: [null === di && (0, ZR.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, ZR.jsx)(IR.c, {
                      itemName: li.unformedSword,
                      amount: 0
                    })
                  }), null !== di && (0, ZR.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== di && null === Xi && (0, ZR.jsx)("div", {
                    ref: Di,
                    className: "SkyblockForgeFloat",
                    children: (0, ZR.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: ti
                    })
                  }), null !== di && (0, ZR.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: wU.map(((ii, ui) => (0, ZR.jsx)("span", {
                      className: WR()({
                        Rune: "" !== ii.rune
                      }),
                      style: ii.style,
                      children: ii.rune
                    }, ui)))
                  }), null !== Xi && null !== Yi && (0, ZR.jsxs)(ZR.Fragment, {
                    children: [(0, ZR.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, ZR.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Yi.flames.map(((ii, ui) => (0, ZR.jsx)("span", {
                        style: ii
                      }, ui)))
                    }), (0, ZR.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Zi.current,
                      children: (0, ZR.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: ti
                      })
                    }), (0, ZR.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, ZR.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Qi >= 4 || zi) && (0, ZR.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, ZR.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Yi.sparks.map(((ii, ui) => (0, ZR.jsx)("span", {
                        style: ii
                      }, ui)))
                    }), (0, ZR.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, ZR.jsx)("p", {
                  className: WR()("SkyblockForgeStatus", null === (Ri = li.status) || void 0 === Ri ? void 0 : Ri.tone),
                  children: null === (Wi = li.status) || void 0 === Wi ? void 0 : Wi.text
                })]
              }), null === di && (0, ZR.jsx)("p", {
                className: WR()("SkyblockForgeName Waiting", {
                  ArriveText: Oi
                }),
                children: Gi(li.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== di && (0, ZR.jsx)("h3", {
                ref: Si,
                className: WR()("SkyblockForgeName", {
                  ArriveText: Oi
                }),
                title: di.name,
                children: di.name
              }), (null === di || void 0 === di ? void 0 : di.named) && (0, ZR.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Gi("skyblockGame:forgeSecret")
              }), (0, ZR.jsxs)(TR.p, {
                className: "SkyblockForgeButton",
                disabled: !li.canForge,
                title: null === di ? void 0 : Gi("skyblockGame:forgeCoalOwned", {
                  owned: String(li.coalOwned)
                }),
                onClick: () => {
                  Zi.current = function(ii) {
                    const ui = null === ii ? "none" : getComputedStyle(ii).transform,
                      Ui = new DOMMatrixReadOnly("none" === ui ? void 0 : ui);
                    return {
                      "--settle-y": `${Ui.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Ui.b,Ui.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Di.current), CU(), mi.forge(!(0, fu.e)())
                },
                children: [Gi("skyblockGame:forgeButton"), null !== di && (0, ZR.jsxs)("span", {
                  className: WR()("SkyblockForgeCost", {
                    Short: di.coalShort
                  }),
                  children: [(0, ZR.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, ZR.jsx)(IR.c, {
                      itemName: KU.b,
                      amount: 0
                    })
                  }), di.coalCost]
                })]
              })]
            }), (0, ZR.jsxs)("div", {
              className: WR()("SkyblockForgeDetails", {
                Named: null === di || void 0 === di ? void 0 : di.named
              }),
              children: [(0, ZR.jsx)("p", {
                className: WR()("SkyblockForgeLore", {
                  ArriveText: Oi
                }),
                title: null === di || void 0 === di ? void 0 : di.lore,
                children: null === di || void 0 === di ? void 0 : di.lore
              }), (0, ZR.jsxs)("dl", {
                className: WR()("SkyblockForgeStats", {
                  ArriveText: Oi
                }),
                children: [null === di && nW.map((ii => (0, ZR.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, ZR.jsx)("dt", {
                    children: Gi(ii)
                  }), (0, ZR.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ii))), null === di || void 0 === di ? void 0 : di.stats.map((ii => (0, ZR.jsxs)("div", {
                  className: WR()("SkyblockForgeStat", {
                    Better: ii.better
                  }),
                  children: [(0, ZR.jsx)("dt", {
                    children: ii.label
                  }), (0, ZR.jsx)("dd", {
                    children: ii.value
                  })]
                }, ii.label)))]
              }), (0, ZR.jsx)("ul", {
                className: WR()("SkyblockForgeEffects", {
                  ArriveText: Oi
                }),
                children: null === di || void 0 === di ? void 0 : di.effects.map((ii => (0, ZR.jsx)("li", {
                  children: ii
                }, ii)))
              })]
            })]
          })]
        })
      })
    }
    var NW = Ui(65813);

    function yW(ii) {
      let {
        itemName: ui,
        amount: Ui,
        owned: ei
      } = ii;
      return (0, ZR.jsxs)("span", {
        className: WR()("SmugglerPackPrice", {
          Short: Ui > ei
        }),
        children: [(0, ZR.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, ZR.jsx)(IR.c, {
            itemName: ui,
            amount: 0
          })
        }), (0, ZR.jsx)("span", {
          children: (0, SR.e)(Ui)
        })]
      })
    }

    function KW(ii, ui) {
      return ui.justBought ? ii.justBought : ui.soldOut ? ii.soldOut : ii.buy
    }

    function cW(ii) {
      let {
        keys: ui,
        deal: Ui,
        pending: ei,
        boughtCount: Ri,
        onBuy: Wi
      } = ii;
      const {
        t: mi
      } = (0, PR.H)(), li = function(ii) {
        return ii.prices.every((ii => {
          let {
            amount: ui,
            owned: Ui
          } = ii;
          return ui <= Ui
        }))
      }(Ui);
      return (0, ZR.jsxs)("div", {
        className: WR()("SmugglerPackPocket", {
          Bought: Ui.justBought,
          Unaffordable: !li,
          SoldOut: Ui.soldOut && !Ui.justBought
        }),
        children: [(0, ZR.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, ZR.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, ZR.jsx)(IR.c, {
            itemName: Ui.itemName,
            amount: 0,
            enchantmentTier: Ui.enchantmentTier
          }), Ui.amount > 1 && (0, ZR.jsx)("span", {
            className: "SmugglerPackAmount",
            children: mi(ui.amount, {
              amount: Ui.amount
            })
          })]
        }), (0, ZR.jsx)("h3", {
          children: Ui.displayName
        }), (0, ZR.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, ZR.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Ui.prices.map((ii => (0, ZR.jsx)(yW, {
              ...ii
            }, ii.itemName)))
          }), (0, ZR.jsx)(TR.e, {
            className: "SmugglerPackBuy",
            disabled: Ui.soldOut || !li || ei,
            onClick: () => {
              Wi(Ui.slot)
            },
            children: mi(KW(ui, Ui))
          })]
        })]
      }, Ui.justBought ? Ri : 0)
    }

    function oW(ii) {
      let {
        keys: ui,
        open: Ui,
        onDismiss: ei,
        wallet: Ri,
        deals: Wi,
        rotatesAtMs: mi,
        status: li,
        pending: Gi,
        boughtCount: Ii,
        onBuy: vi,
        panelRef: Si,
        onKeyDown: Pi
      } = ii;
      const {
        t: Di
      } = (0, PR.H)(), Zi = (0, NW.d)(ui, mi, Ui);
      return (0, ZR.jsx)(tR.d, {
        show: Ui,
        close: ei,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Si,
          onKeyDown: Pi,
          children: [(0, ZR.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, ZR.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, ZR.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Di(ui.title)
              }), (0, ZR.jsx)("p", {
                children: Di(ui.intro)
              })]
            }), (0, ZR.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, ZR.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Ri.map((ii => {
                  let {
                    itemName: ui,
                    amount: Ui
                  } = ii;
                  return (0, ZR.jsx)(yW, {
                    itemName: ui,
                    amount: Ui,
                    owned: Ui
                  }, ui)
                }))
              }), (0, ZR.jsx)(TR.h, {
                onClick: ei
              })]
            })]
          }), (0, ZR.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Wi.map((ii => (0, ZR.jsx)(cW, {
              keys: ui,
              deal: ii,
              pending: Gi,
              boughtCount: Ii,
              onBuy: vi
            }, ii.slot)))
          }), (0, ZR.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, ZR.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Zi
            }), null !== li && (0, ZR.jsx)("span", {
              className: WR()("SmugglerPackStatus", li.tone),
              children: li.text
            })]
          })]
        })
      })
    }
    const FW = "Doom Rivet",
      xW = "Doom Crest",
      aW = {
        title: "skyblockGame:smugglerTitle",
        intro: "skyblockGame:smugglerIntro",
        buy: "skyblockGame:smugglerBuy",
        justBought: "skyblockGame:smugglerJustBought",
        soldOut: "skyblockGame:smugglerSoldOut",
        amount: "skyblockGame:smugglerAmount",
        rotatesSoon: "skyblockGame:smugglerRotatesSoon",
        rotatesMinutes: "skyblockGame:smugglerRotatesMinutes",
        rotatesHours: "skyblockGame:smugglerRotatesHours"
      };

    function AW(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(ee, ui.getSnapshot()),
        ei = hR();
      return Ui.enabled ? (0, ZR.jsx)(oW, {
        keys: aW,
        open: Ui.open,
        onDismiss: ui.dismiss,
        wallet: [{
          itemName: FW,
          amount: Ui.rivetsOwned
        }, {
          itemName: xW,
          amount: Ui.crestsOwned
        }],
        deals: Ui.deals.map((ii => ({
          ...ii,
          prices: [{
            itemName: FW,
            amount: ii.rivets,
            owned: Ui.rivetsOwned
          }, {
            itemName: xW,
            amount: ii.crests,
            owned: Ui.crestsOwned
          }].filter((ii => {
            let {
              amount: ui
            } = ii;
            return ui > 0
          }))
        }))),
        rotatesAtMs: Ui.rotatesAtMs,
        status: Ui.status,
        pending: Ui.pending,
        boughtCount: Ui.boughtCount,
        onBuy: ui.buy,
        panelRef: ei,
        onKeyDown: qR
      }) : null
    }

    function MW(ii) {
      let {
        phase: ui,
        className: Ui
      } = ii;
      return (0, ZR.jsx)("span", {
        className: WR()("SkyblockMoon", `Moon-${ui}`, Ui),
        "aria-hidden": "true"
      })
    }

    function bW(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(me, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)();
      return Ui.enabled ? (0, ZR.jsx)(lR.g, {
        placement: "statBars",
        children: (0, ZR.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: WR()("SkyblockPassageChip", Ui.open && "Open"),
          "aria-label": ei("skyblockGame:passageChipLabel", {
            phase: Ui.phaseName
          }),
          title: ei("skyblockGame:passageChipLabel", {
            phase: Ui.phaseName
          }),
          onMouseDown: ii => {
            ii.preventDefault()
          },
          onClick: ui.toggle,
          children: (0, ZR.jsx)(MW, {
            phase: Ui.phase
          }, Ui.phase)
        })
      }) : null
    }

    function JW(ii) {
      let {
        fish: ui
      } = ii;
      return (0, ZR.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, ZR.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, ZR.jsx)(IR.c, {
            itemName: ui.itemName,
            amount: 0
          })
        }), (0, ZR.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: ui.displayName
          }), (0, ZR.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: ui.where
          })]
        })]
      })
    }

    function wW(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(me, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)(),
        Ri = hR();
      return Ui.enabled ? (0, ZR.jsx)(tR.d, {
        show: Ui.open,
        close: ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Ri,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, ZR.jsx)(MW, {
              phase: Ui.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: ei("skyblockGame:passageTitle")
              }), (0, ZR.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Ui.phaseName
              })]
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              onClick: ui.dismiss
            })]
          }), (0, ZR.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: ei("skyblockGame:passageIntro")
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, ZR.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, ZR.jsx)("h3", {
                children: ei("skyblockGame:passageVisiting")
              }), (0, ZR.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Ui.visitors.map((ii => (0, ZR.jsx)(JW, {
                  fish: ii
                }, ii.itemName)))
              })]
            }), (0, ZR.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Ui.resting && (0, ZR.jsxs)(ZR.Fragment, {
                children: [(0, ZR.jsx)("h3", {
                  children: ei("skyblockGame:passageResting")
                }), (0, ZR.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, ZR.jsx)(JW, {
                    fish: Ui.resting
                  })
                })]
              }), (0, ZR.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, ZR.jsx)(MW, {
                  phase: Ui.nextPhase
                }), (0, ZR.jsx)("span", {
                  children: Ui.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function BW() {
      return (0, ZR.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ii => (0, ZR.jsx)("i", {
          style: {
            "--sparkle-index": ii
          }
        }, ii)))
      })
    }

    function pW(ii) {
      var ui;
      let {
        charm: Ui,
        view: ei,
        controller: Ri
      } = ii;
      const {
        t: Wi
      } = (0, PR.H)(), mi = ei.shop, li = (null === (ui = ei.sparkle) || void 0 === ui ? void 0 : ui.id) === Ui.id;
      return (0, ZR.jsxs)("li", {
        className: WR()("SkyblockLampLightCharm", Ui.owned && "Owned", Ui.socketed && "Socketed"),
        children: [li && (0, ZR.jsx)(BW, {}, ei.sparkle.count), (0, ZR.jsx)("h4", {
          children: Ui.name
        }), (0, ZR.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Ui.effect
        }), (0, ZR.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Ui.lines.map((ii => (0, ZR.jsxs)("li", {
            className: WR()("SkyblockLampLightOddsLine", "better" === ii.tone ? "Better" : "worse" === ii.tone ? "Worse" : "Same"),
            children: [(0, ZR.jsx)("span", {
              className: "Before",
              children: ii.before
            }), (0, ZR.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, ZR.jsx)("span", {
              className: "After",
              children: ii.after
            })]
          }, ii.label)))
        }), (0, ZR.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Ui.owned ? Ui.socketed ? (0, ZR.jsxs)(ZR.Fragment, {
            children: [(0, ZR.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Wi("skyblockGame:lampLightSocketed")
            }), (0, ZR.jsx)(TR.U, {
              disabled: !ei.canCommand,
              ariaLabel: Wi("skyblockGame:lampLightRemoveLabel", {
                charm: Ui.name
              }),
              onClick: () => {
                Ri.socket(null)
              },
              children: Wi("skyblockGame:lampLightRemove")
            })]
          }) : (0, ZR.jsx)(TR.e, {
            disabled: !ei.canCommand || !mi.heldRod,
            ariaLabel: Wi("skyblockGame:lampLightSocketLabel", {
              charm: Ui.name
            }),
            onClick: () => {
              Ri.socket(Ui.id)
            },
            children: Wi("skyblockGame:lampLightSocket")
          }) : (0, ZR.jsx)(TR.e, {
            disabled: !ei.canCommand || !Ui.affordable,
            ariaLabel: Wi("skyblockGame:lampLightBuyLabel", {
              item: Ui.name,
              cost: Ui.cost
            }),
            onClick: () => {
              Ri.buy(Ui.id)
            },
            children: Ui.cost
          })
        })]
      })
    }

    function LW(ii) {
      var ui;
      let {
        tint: Ui,
        view: ei,
        controller: Ri
      } = ii;
      const {
        t: Wi
      } = (0, PR.H)();
      return (0, ZR.jsxs)("li", {
        className: WR()("SkyblockLampLightTint", Ui.wearing && "Wearing"),
        style: {
          "--tint-colour": Ui.colour
        },
        children: [(null === (ui = ei.sparkle) || void 0 === ui ? void 0 : ui.id) === Ui.id && (0, ZR.jsx)(BW, {}, ei.sparkle.count), (0, ZR.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, ZR.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Ui.name
        }), Ui.wearing ? (0, ZR.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Wi("skyblockGame:lampLightWearing")
        }) : (0, ZR.jsx)(TR.e, {
          disabled: !ei.canCommand || !Ui.owned && !Ui.affordable,
          ariaLabel: Ui.owned ? Wi("skyblockGame:lampLightWearLabel", {
            tint: Ui.name
          }) : Wi("skyblockGame:lampLightBuyLabel", {
            item: Ui.name,
            cost: Ui.cost
          }),
          onClick: () => {
            Ui.owned ? Ri.wearTint(Ui.id) : Ri.buy(Ui.id)
          },
          children: Ui.owned ? Wi("skyblockGame:lampLightWear") : Ui.cost
        })]
      })
    }

    function CW(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(de, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)(),
        Ri = Ui.shop;
      return (0, ZR.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, ZR.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Ui.balance
          }), (0, ZR.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Ui.releasing,
            className: WR()("SkyblockLampLightSwitch", Ui.releasing && "On"),
            disabled: Ui.releasing ? "ready" !== Ui.status : !Ui.canCommand,
            onClick: () => {
              ui.setRelease(!Ui.releasing)
            },
            children: [(0, ZR.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, ZR.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), ei("skyblockGame:lampLightRelease")]
          }), (0, ZR.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: ei("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Ui.notice && (0, ZR.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Ui.notice
        }), null !== Ri && (0, ZR.jsxs)(ZR.Fragment, {
          children: [(0, ZR.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, ZR.jsx)("h3", {
              children: ei("skyblockGame:lampLightCharms")
            }), (0, ZR.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Ri.oddsFor
            }), (0, ZR.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ii => (0, ZR.jsx)("button", {
                type: "button",
                "aria-pressed": Ui.situation === ii,
                className: WR()("SkyblockLampLightSituation", Ui.situation === ii && "Selected"),
                onClick: () => {
                  ui.setSituation(ii)
                },
                children: ei("open" === ii ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ii)))
            })]
          }), !Ri.heldRod && (0, ZR.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: ei("skyblockGame:lampLightHoldRod")
          }), (0, ZR.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Ri.charms.map((ii => (0, ZR.jsx)(pW, {
              charm: ii,
              view: Ui,
              controller: ui
            }, ii.id)))
          }), (0, ZR.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, ZR.jsx)("h3", {
              children: ei("skyblockGame:lampLightTints")
            })
          }), (0, ZR.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, ZR.jsxs)("li", {
              className: WR()("SkyblockLampLightTint", "Islands", Ri.wearingIslandColours && "Wearing"),
              children: [(0, ZR.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, ZR.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: ei("skyblockGame:lampLightIslandColours")
              }), Ri.wearingIslandColours ? (0, ZR.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: ei("skyblockGame:lampLightWearing")
              }) : (0, ZR.jsx)(TR.e, {
                disabled: !Ui.canCommand,
                ariaLabel: ei("skyblockGame:lampLightWearLabel", {
                  tint: ei("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  ui.wearTint(null)
                },
                children: ei("skyblockGame:lampLightWear")
              })]
            }), Ri.tints.map((ii => (0, ZR.jsx)(LW, {
              tint: ii,
              view: Ui,
              controller: ui
            }, ii.id)))]
          })]
        })]
      })
    }

    function im(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(de, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)();
      return Ui.releasing ? (0, ZR.jsx)(lR.g, {
        children: (0, ZR.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            ui.setRelease(!1)
          },
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, ZR.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [ei("skyblockGame:lampLightReleasing"), " \xb7 ", Ui.balance]
          }), (0, ZR.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: ei("skyblockGame:lampLightKeepCatches")
          }), null !== Ui.gained && (0, ZR.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Ui.gained.text
          }, Ui.gained.count)]
        })
      }) : null
    }

    function um(ii) {
      let {
        island: ui,
        view: Ui,
        aim: ei
      } = ii;
      const {
        t: Ri
      } = (0, PR.H)(), Wi = ui.featuredFish;
      return (0, ZR.jsxs)("li", {
        className: WR()("SkyblockKeepersChairIsland", `Island-${ui.id}`, ui.favoured && "Aimed", !ui.relit && "Dark"),
        children: [(0, ZR.jsx)("h3", {
          children: ui.name
        }), ui.relit && null !== Wi ? (0, ZR.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Ri("skyblockGame:keepersChairTideNotice")
          }), (0, ZR.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, ZR.jsx)(IR.c, {
              itemName: Wi.itemName,
              amount: 0
            })
          }), (0, ZR.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Wi.displayName
          })]
        }) : (0, ZR.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, ZR.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Ri("skyblockGame:keepersChairDark")
          })
        }), ui.relit && (ui.favoured ? (0, ZR.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Ri("skyblockGame:keepersChairAimed")
        }) : (0, ZR.jsx)(TR.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !Ui.canAim,
          ariaLabel: Ri("skyblockGame:keepersChairAimLabel", {
            island: ui.name
          }),
          onClick: () => {
            ei(ui.id)
          },
          children: Ri("skyblockGame:keepersChairAim")
        }))]
      }, ui.favoured ? Ui.aimedCount : 0)
    }

    function Um(ii) {
      let {
        controller: ui,
        lampLight: Ui
      } = ii;
      const ei = (0, DR.i)(Se, ui.getSnapshot()),
        Ri = (0, DR.i)(de, Ui.getSnapshot()),
        [Wi, mi] = (0, qi.useState)("lamp"),
        {
          t: li
        } = (0, PR.H)(),
        Gi = hR();
      if (!ei.enabled) return null;
      const Ii = "light" === Wi && Ri.enabled;
      return (0, ZR.jsx)(tR.d, {
        show: ei.open,
        close: ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: WR()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Ii && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Gi,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: li("skyblockGame:keepersChairTitle")
              }), (0, ZR.jsx)("p", {
                children: li(Ii ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              ariaLabel: li("skyblockGame:keepersChairClose"),
              onClick: ui.dismiss
            })]
          }), Ri.enabled && (0, ZR.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ii => (0, ZR.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ii === Ii,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ii === Ii ? "true" : void 0,
              className: WR()("SkyblockKeepersChairTab", "light" === ii === Ii && "Selected"),
              onClick: () => {
                mi(ii)
              },
              children: [li("lamp" === ii ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ii && (0, ZR.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Ri.balance
              })]
            }, ii)))
          }), (0, ZR.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: Ii ? (0, ZR.jsx)(CW, {
              controller: Ui
            }) : (0, ZR.jsx)(em, {
              view: ei,
              controller: ui
            })
          })]
        })
      })
    }

    function em(ii) {
      let {
        view: ui,
        controller: Ui
      } = ii;
      const {
        t: ei
      } = (0, PR.H)();
      return (0, ZR.jsxs)(ZR.Fragment, {
        children: [(0, ZR.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: ui.islands.map((ii => (0, ZR.jsx)(um, {
            island: ii,
            view: ui,
            aim: Ui.aim
          }, ii.id)))
        }), null !== ui.almanac && (0, ZR.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: ei("skyblockGame:passageTitle")
          }), (0, ZR.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, ZR.jsx)(MW, {
              phase: ui.almanac.phase
            }), ui.almanac.phaseName]
          }), (0, ZR.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, ZR.jsx)(MW, {
              phase: ui.almanac.nextPhase
            }), ui.almanac.next]
          })]
        }), (0, ZR.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: ei("skyblockGame:keepersChairFavour")
          }), ui.aimed && (0, ZR.jsx)(TR.U, {
            className: "SkyblockKeepersChairRest",
            disabled: !ui.canAim,
            onClick: () => {
              Ui.aim(null)
            },
            children: ei("skyblockGame:keepersChairRest")
          })]
        }), null !== ui.status && (0, ZR.jsx)("p", {
          className: WR()("SkyblockKeepersChairStatus", "refused" === ui.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: ui.status.text
        })]
      })
    }

    function Rm(ii) {
      let {
        controller: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)(), ei = (0, DR.i)(De, ui.getSnapshot());
      if (!ei.enabled) return null;
      const Ri = ei.freshCount > 0 ? Ui("skyblockGame:reachLogOpenNews", {
        count: ei.freshCount
      }) : Ui("skyblockGame:reachLogOpen");
      return (0, ZR.jsx)(lR.g, {
        placement: "statBars",
        children: (0, ZR.jsxs)("button", {
          type: "button",
          className: WR()("SkyblockReachLogButton", ei.freshCount > 0 && "HasNews", ei.pending && "Pending"),
          "aria-label": Ri,
          title: Ri,
          onClick: ui.ask,
          children: [ei.news && (0, ZR.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${ei.newsToken}`), (0, ZR.jsx)("span", {
            className: WR()("SkyblockReachLogIcon", ei.news && "Jump"),
            "aria-hidden": "true",
            children: (0, ZR.jsx)(IR.c, {
              itemName: Xe,
              amount: 0
            })
          }, `icon:${ei.newsToken}`), ei.freshCount > 0 && (0, ZR.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: ei.freshCount
          })]
        })
      })
    }

    function Wm(ii) {
      let {
        gift: ui
      } = ii;
      return (0, ZR.jsx)("li", {
        className: WR()("SkyblockRegularsGift", ui.given && "Given"),
        children: ui.text
      })
    }

    function mm(ii) {
      let {
        regular: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)();
      return (0, ZR.jsxs)("li", {
        className: WR()("SkyblockRegularsCard", ui.tagged ? "Tagged" : "Untagged", ui.resting && "Resting"),
        children: [(0, ZR.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: ui.fishName,
            children: (0, ZR.jsx)(IR.c, {
              itemName: ui.itemName,
              amount: 0
            })
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, ZR.jsx)("h3", {
              children: ui.name
            }), (0, ZR.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: ui.fishName
            })]
          })]
        }), (0, ZR.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: ui.line
        }), (0, ZR.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: ui.size
          }), ui.tagged && (0, ZR.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: ui.resting ? Ui("skyblockGame:regularsResting") : ui.meetings
          })]
        }), (0, ZR.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: ui.chance
        }), (0, ZR.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: ui.gifts.map((ii => (0, ZR.jsx)(Wm, {
            gift: ii
          }, ii.text)))
        }), ui.history.length > 0 && (0, ZR.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: ui.history.map(((ii, ui) => (0, ZR.jsx)("li", {
            children: ii
          }, ui)))
        })]
      })
    }

    function lm(ii) {
      let {
        controller: ui,
        island: Ui
      } = ii;
      const {
        t: ei
      } = (0, PR.H)(), Ri = (0, DR.i)(Ke, ui.getSnapshot()), Wi = Ri.islands.find((ii => ii.id === Ui));
      if (!Ri.enabled || void 0 === Wi) return null;
      const mi = ei("skyblockGame:regularsOpen");
      return (0, ZR.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": mi,
        title: mi,
        onClick: () => {
          ui.openIsland(Ui)
        },
        children: [(0, ZR.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: ei("skyblockGame:regularsTitle")
        }), Wi.regulars.map((ii => (0, ZR.jsx)("span", {
          className: WR()("SkyblockRegularsStripIcon", ii.tagged && "Tagged"),
          title: ii.name,
          children: (0, ZR.jsx)(IR.c, {
            itemName: ii.itemName,
            amount: 0
          })
        }, ii.id)))]
      })
    }

    function Gm(ii) {
      var ui;
      let {
        controller: Ui
      } = ii;
      const ei = (0, DR.i)(Ke, Ui.getSnapshot()),
        {
          t: Ri
        } = (0, PR.H)(),
        Wi = hR();
      if (!ei.enabled) return null;
      const mi = null !== (ui = ei.islands.find((ii => ii.id === ei.selected))) && void 0 !== ui ? ui : null;
      return (0, ZR.jsx)(tR.d, {
        show: ei.open,
        close: Ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Wi,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Ri("skyblockGame:regularsTitle")
              }), (0, ZR.jsx)("p", {
                children: Ri("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              onClick: Ui.dismiss
            })]
          }), (0, ZR.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ei.islands.map((ii => {
              const ui = ii.id === ei.selected;
              return (0, ZR.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ui,
                "data-pad-tab": !0,
                "data-pad-selected": ui ? "true" : void 0,
                className: WR()("SkyblockReachLogTab", `Island-${ii.id}`, ui && "Selected", ii.charm.given && "GoldPage"),
                onClick: () => {
                  Ui.selectIsland(ii.id)
                },
                children: (0, ZR.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ii.name
                })
              }, ii.id)
            }))
          }), (0, ZR.jsxs)("div", {
            className: WR()("SkyblockRegularsPage", null !== mi && `Island-${mi.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, ZR.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Ri("skyblockGame:regularsHow")
            }), null !== mi && (0, ZR.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: mi.regulars.map((ii => (0, ZR.jsx)(mm, {
                regular: ii
              }, ii.id)))
            })]
          }), null !== mi && (0, ZR.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, ZR.jsx)("span", {
              className: WR()("SkyblockRegularsCharm", mi.charm.given && "Given"),
              children: mi.charm.text
            })
          })]
        })
      })
    }
    const Im = [{
        "--left": "12%",
        "--tilt": "14deg",
        "--duration": "11s",
        "--delay": "-3s"
      }, {
        "--left": "62%",
        "--tilt": "-10deg",
        "--duration": "14s",
        "--delay": "-9s"
      }],
      Sm = Array.from({
        length: 6
      }, ((ii, ui) => ({
        "--x": `${(88*(.618034*ui%1)).toFixed(1)}%`,
        "--y": `${(10+37*ui%70).toFixed(1)}%`,
        "--size": 7 + ui % 3 * 3 + "rem",
        "--drift-x": 3 * (ui % 3 - 1) + "rem",
        "--drift-y": 2 * (ui % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + ui % 4 * 3 + "s",
        "--delay": 2.5 * -ui + "s"
      }))),
      Pm = Array.from({
        length: 14
      }, ((ii, ui) => ({
        "--left": `${(3+94*((.618034*ui+.3)%1)).toFixed(1)}%`,
        "--size": 4 + ui % 4 * 2 + "px",
        "--sway": ui % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*ui%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*ui%12).toFixed(2)}s`
      }))),
      Dm = (0, qi.memo)((function(ii) {
        let {
          island: ui
        } = ii;
        return (0, ZR.jsxs)("div", {
          className: WR()("SkyblockReachLogDepths", null !== ui && `Island-${ui}`),
          "aria-hidden": "true",
          children: [Im.map(((ii, ui) => (0, ZR.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ii
          }, `shaft${ui}`))), Sm.map(((ii, ui) => (0, ZR.jsx)("span", {
            className: WR()("SkyblockReachLogMote", ui % 2 === 1 && "Violet"),
            style: ii
          }, `mote${ui}`))), Pm.map(((ii, ui) => (0, ZR.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ii
          }, `bubble${ui}`)))]
        })
      })),
      Zm = 100;

    function Xm(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)();
      if (null === ui || 0 === ui.total) return null;
      const ei = Zm * ui.aspect,
        Ri = Ui("skyblockGame:hiddenWatersCount", {
          found: ui.found,
          total: ui.total
        });
      return (0, ZR.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Ui("skyblockGame:hiddenWatersTitle")}: ${Ri}`,
        children: [(0, ZR.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${ei}`,
          "aria-hidden": "true",
          children: [ui.islands.map(((ii, ui) => (0, ZR.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ii.left + ii.width / 2) * Zm,
            cy: (ii.top + ii.height / 2) * ei,
            rx: ii.width / 2 * Zm,
            ry: ii.height / 2 * ei
          }, ui))), ui.pins.map(((ii, ui) => (0, ZR.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ii.left * Zm,
            cy: ii.top * ei,
            r: 13
          }, ui)))]
        }), (0, ZR.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Ui("skyblockGame:hiddenWatersTitle")
          }), (0, ZR.jsx)("span", {
            className: ui.found === ui.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Ri
          })]
        })]
      })
    }

    function Qm(ii) {
      let {
        view: ui,
        island: Ui
      } = ii;
      const {
        t: ei
      } = (0, PR.H)(), Ri = null === ui || void 0 === ui ? void 0 : ui.glimpses.get(Ui);
      return void 0 === Ri || 0 === Ri.length ? null : (0, ZR.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, ZR.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: ei("skyblockGame:hiddenWatersGlimpsed")
        }), (0, ZR.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Ri.map((ii => (0, ZR.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, ZR.jsx)(IR.c, {
              itemName: ii,
              amount: 0
            })
          }, ii)))
        })]
      })
    }
    const zm = ["Bronze", "Silver", "Gold"],
      Ym = [{
        className: "Bloom",
        titleKey: "skyblockGame:reachLogRibbonBloomTitle",
        legendKey: "skyblockGame:reachLogLegendBloom"
      }, {
        className: "Chart",
        titleKey: "skyblockGame:reachLogRibbonChartTitle",
        legendKey: "skyblockGame:reachLogLegendChart"
      }, {
        className: "LetGo",
        titleKey: "skyblockGame:reachLogRibbonLetGoTitle",
        legendKey: "skyblockGame:reachLogLegendLetGo"
      }],
      dm = Ym.slice(0, 2);

    function sm(ii) {
      return ii ? Ym : dm
    }

    function Om(ii) {
      let {
        fish: ui,
        letGoShown: Ui
      } = ii;
      const {
        t: ei
      } = (0, PR.H)();
      return (0, ZR.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [zm.map(((ii, Ui) => {
          const Ri = Ui < ui.marks;
          return (0, ZR.jsx)("span", {
            className: WR()("SkyblockReachLogPip", ii, Ri && "Earned", Ri && ui.fresh && Ui === ui.marks - 1 && "Newest"),
            title: ei(Ze[Ui])
          }, ii)
        })), (0, ZR.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), sm(Ui).map(((ii, Ui) => (0, ZR.jsx)("span", {
          className: WR()("SkyblockReachLogRibbon", ii.className, !0 === ui.ribbons[Ui] && "Earned"),
          title: ei(ii.titleKey)
        }, ii.className)))]
      })
    }

    function tm(ii) {
      let {
        letGoShown: ui,
        haloShown: Ui
      } = ii;
      const {
        t: ei
      } = (0, PR.H)();
      return (0, ZR.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, ZR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: ei("skyblockGame:reachLogMarks"),
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), ei("skyblockGame:reachLogLegendMarks")]
        }), sm(ui).map((ii => (0, ZR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: ei(ii.titleKey),
          children: [(0, ZR.jsx)("span", {
            className: WR()("SkyblockReachLogRibbon", ii.className, "Earned")
          }), ei(ii.legendKey)]
        }, ii.className))), (0, ZR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: ei("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), ei("skyblockGame:reachLogLegendGlimmer")]
        }), Ui && (0, ZR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: ei("skyblockGame:reachLogHaloTitle"),
          children: [(0, ZR.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), ei("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Tm(ii) {
      let {
        returner: ui
      } = ii;
      return (0, ZR.jsxs)("div", {
        className: WR()("SkyblockReachLogReturner", ui.back && "Back"),
        children: [(0, ZR.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, ZR.jsx)(IR.c, {
            itemName: ui.itemName,
            amount: 0
          })
        }), (0, ZR.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: ui.line
        })]
      })
    }

    function qm(ii) {
      let {
        fish: ui,
        letGoShown: Ui
      } = ii;
      const {
        t: ei
      } = (0, PR.H)();
      return (0, ZR.jsxs)("li", {
        className: WR()("SkyblockReachLogCard", ui.caught ? "Caught" : "Unknown", ui.marks >= 3 && "GoldCard", ui.fresh && "Fresh", ui.visitor && "Visitor"),
        children: [ui.visitor && (0, ZR.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: ei("skyblockGame:reachLogVisitor")
        }), ui.fresh && Array.from({
          length: 4
        }, ((ii, ui) => (0, ZR.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, ui))), (0, ZR.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [ui.halo && (0, ZR.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: ei("skyblockGame:reachLogHaloTitle")
          }), (0, ZR.jsx)(IR.c, {
            itemName: ui.itemName,
            amount: 0
          }), ui.glimmer && (0, ZR.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: ei("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, ZR.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: ui.name
        }), (0, ZR.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: ui.chance
        }), (0, ZR.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: ui.best
        }), (0, ZR.jsx)(Om, {
          fish: ui,
          letGoShown: Ui
        })]
      })
    }

    function hm(ii) {
      let {
        page: ui,
        letGoShown: Ui,
        hiddenWaters: ei
      } = ii;
      const {
        t: Ri
      } = (0, PR.H)();
      return ui.awake ? (0, ZR.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: ui.fish.map((ii => (0, ZR.jsx)(qm, {
          fish: ii,
          letGoShown: Ui
        }, ii.itemName)))
      }) : (0, ZR.jsxs)(ZR.Fragment, {
        children: [(0, ZR.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Ri("skyblockGame:reachLogAsleep")
        }), (0, ZR.jsx)(Qm, {
          view: ei,
          island: ui.id
        })]
      })
    }

    function gm(ii) {
      var ui, Ui;
      let {
        controller: ei,
        regulars: Ri,
        hiddenWaters: Wi
      } = ii;
      const mi = (0, DR.i)(De, ei.getSnapshot()),
        li = function(ii) {
          return (0, DR.i)(ae, ii.getSnapshot())
        }(Wi),
        Gi = (0, DR.i)(Ke, Ri.getSnapshot()),
        {
          t: Ii
        } = (0, PR.H)(),
        vi = hR();
      if (!mi.enabled) return null;
      const Si = null !== (ui = mi.pages.find((ii => ii.id === mi.selected))) && void 0 !== ui ? ui : null;
      return (0, ZR.jsx)(tR.d, {
        show: mi.open,
        close: ei.dismiss,
        togglePointerLock: !1,
        className: WR()("SkyblockSkillsOverlay", Gi.open && "SkyblockReachLogUnderLedger"),
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: vi,
          onKeyDown: qR,
          children: [(0, ZR.jsx)(Dm, {
            island: null !== (Ui = null === Si || void 0 === Si ? void 0 : Si.id) && void 0 !== Ui ? Ui : null
          }), (0, ZR.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Ii("skyblockGame:reachLogTitle")
              }), (0, ZR.jsx)("p", {
                children: Ii("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, ZR.jsx)(Xm, {
              view: li
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              onClick: ei.dismiss
            })]
          }), (0, ZR.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: mi.pages.map((ii => {
              const ui = ii.id === mi.selected,
                Ui = ii.fish.some((ii => ii.fresh));
              return (0, ZR.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ui,
                "data-pad-tab": !0,
                "data-pad-selected": ui ? "true" : void 0,
                className: WR()("SkyblockReachLogTab", `Island-${ii.id}`, ui && "Selected", !ii.awake && "Asleep", ii.gold && "GoldPage", Ui && "HasNews"),
                onClick: () => {
                  ei.selectPage(ii.id)
                },
                children: [(0, ZR.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ii.name
                }), ii.awake && (0, ZR.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Ii("skyblockGame:reachLogCaughtCount", {
                    caught: ii.caught,
                    total: ii.total
                  })
                })]
              }, ii.id)
            }))
          }), (0, ZR.jsxs)("div", {
            className: WR()("SkyblockReachLogPage", null !== Si && `Island-${Si.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== Si && (0, ZR.jsx)(hm, {
              page: Si,
              letGoShown: mi.letGoShown,
              hiddenWaters: li
            }), !0 === (null === Si || void 0 === Si ? void 0 : Si.awake) && null !== Si.returner && (0, ZR.jsx)(Tm, {
              returner: Si.returner
            }), !0 === (null === Si || void 0 === Si ? void 0 : Si.awake) && (0, ZR.jsx)(lm, {
              controller: Ri,
              island: Si.id
            })]
          }), (0, ZR.jsx)("footer", {
            className: WR()("SkyblockReachLogFooter", null !== Si && `Island-${Si.id}`, !0 === (null === Si || void 0 === Si ? void 0 : Si.gold) && "GoldPage"),
            children: !0 === (null === Si || void 0 === Si ? void 0 : Si.gold) ? (0, ZR.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Ii("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, ZR.jsxs)(ZR.Fragment, {
              children: [(0, ZR.jsx)(tm, {
                letGoShown: mi.letGoShown,
                haloShown: !0 === (null === Si || void 0 === Si ? void 0 : Si.fish.some((ii => ii.halo)))
              }), (0, ZR.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Ii("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var rm = Ui(8162);

    function km(ii) {
      let {
        conversation: ui,
        completedLabel: Ui
      } = ii;
      return (0, ZR.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, ZR.jsxs)("header", {
          children: [(0, ZR.jsx)("h3", {
            children: ui.questName
          }), ui.completed && (0, ZR.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Ui
          })]
        }), ui.lines.map((ii => (0, ZR.jsx)(rm.c, {
          display: ii.display
        }, ii.key)))]
      })
    }

    function jm(ii) {
      let {
        controller: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)(), ei = (0, DR.i)(Me, ui.getSnapshot()), Ri = hR();
      if (!ei.enabled) return null;
      const Wi = !ei.loading && 0 === ei.conversations.length;
      return (0, ZR.jsx)(tR.d, {
        show: ei.open,
        close: ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Ri,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Ui("skyblockDialogue:title")
              }), (0, ZR.jsx)("p", {
                children: Ui("skyblockDialogue:intro")
              })]
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              onClick: ui.dismiss
            })]
          }), (0, ZR.jsxs)("div", {
            className: WR()("SkyblockDialogueBody", {
              SingleColumn: null !== ei.questFocus || 0 === ei.characters.length
            }),
            children: [null === ei.questFocus && ei.characters.length > 0 && (0, ZR.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: ei.characters.map((ii => (0, ZR.jsx)(TR.e, {
                className: WR()("SkyblockDialogueCharacter", {
                  Selected: ii.selected
                }),
                onClick: () => {
                  ui.selectCharacter(ii.id)
                },
                children: (0, ZR.jsx)(vR.b, {
                  text: ii.styling
                })
              }, ii.id)))
            }), (0, ZR.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== ei.questFocus && (0, ZR.jsx)(TR.e, {
                className: "SkyblockDialogueBack",
                onClick: ui.showCharacters,
                children: Ui("skyblockDialogue:allCharacters")
              }), ei.loading && (0, ZR.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Ui("skyblockDialogue:loading")
              }), Wi && (0, ZR.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Ui(null === ei.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), ei.conversations.map((ii => (0, ZR.jsx)(km, {
                conversation: ii,
                completedLabel: ei.completedLabel
              }, ii.questId)))]
            })]
          })]
        })
      })
    }

    function nm(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(pe, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)(),
        Ri = hR();
      return Ui.enabled ? (0, ZR.jsx)(tR.d, {
        show: Ui.open,
        close: ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Ri,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: ei("skyblockGame:autographBook")
              }), (0, ZR.jsx)("p", {
                children: ei("skyblockGame:autographBookIntro")
              })]
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              onClick: ui.dismiss
            })]
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, ZR.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, ZR.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, ZR.jsx)("strong", {
                  children: Ui.total
                }), (0, ZR.jsx)("span", {
                  children: ei("skyblockGame:autographTotal")
                })]
              }), (0, ZR.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, ZR.jsx)("strong", {
                  children: Ui.rankTotal
                }), (0, ZR.jsx)("span", {
                  children: ei("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Ui.entries.length ? (0, ZR.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: ei("skyblockGame:autographBookEmpty")
            }) : (0, ZR.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Ui.entries.map((ii => (0, ZR.jsxs)("li", {
                className: WR()("SkyblockAutograph", {
                  Ranked: null !== ii.rank
                }),
                style: null === ii.rank ? void 0 : {
                  color: ii.rank.colour
                },
                children: [null !== ii.rank && (0, ZR.jsx)(AR.e, {
                  className: "SkyblockAutographRankIcon",
                  name: ii.rank.icon,
                  kit: (0, AR.i)(ii.rank.icon)
                }), (0, ZR.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, ZR.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ii.name
                  }), (0, ZR.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ii.rank && (0, ZR.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ii.rank.label
                    }), (0, ZR.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: ii.signedOn
                    })]
                  })]
                })]
              }, ii.key)))
            })]
          })]
        })
      }) : null
    }
    const Vm = (0, qi.memo)((function(ii) {
        let {
          controller: ui
        } = ii;
        return (0, ZR.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: ui.display.mountWaypoint,
          children: [(0, ZR.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, ZR.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, ZR.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, ZR.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, ZR.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, ZR.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Hm = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Em(ii) {
      return "next" === ii.phase ? "\u2192" : Hm[ii.kind]
    }
    const fm = (0, qi.memo)((function(ii) {
      let {
        controller: ui,
        display: Ui
      } = ii;
      const ei = (0, DR.i)(Bu, ui.getNotificationSnapshot()),
        [Ri, Wi] = (0, qi.useState)(!1);
      return (0, DR.h)("qteStateUpdated", (ii => {
        Wi(ii.isActive)
      })), (0, ZR.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Ri ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [ei && (0, ZR.jsxs)("div", {
          className: `SkyblockQuestNotification ${ei.kind} ${ei.phase}`,
          style: {
            "--quest-notification-duration": `${ei.durationMs}ms`,
            ...ei.accent && {
              "--quest-notification-accent": ei.accent
            }
          },
          children: [(0, ZR.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (ei.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, ZR.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Em(ei)
            }), ei.iconItem && (0, ZR.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, ZR.jsx)(IR.c, {
                itemName: ei.iconItem,
                amount: 0
              })
            })]
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, ZR.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: ei.title
            }), (0, ZR.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, ZR.jsx)(yR.c, {
                text: ei.name
              })
            }), ei.description && (0, ZR.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, ZR.jsx)(yR.c, {
                text: ei.description
              })
            }), ei.reward && (0, ZR.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, ZR.jsx)(yR.c, {
                text: ei.reward
              })
            })]
          })]
        }, ei.token), (null === ei || void 0 === ei ? void 0 : ei.waypointNameKey) && (0, ZR.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": ei.waypointNameKey,
          "data-notification-token": ei.token,
          ref: Ui.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${ei.token}`)]
      })
    }));

    function Nm(ii) {
      const ui = parseInt(ii.replace("#", ""), 16);
      return `${ui>>16&255}, ${ui>>8&255}, ${255&ui}`
    }
    const ym = (0, qi.memo)((function(ii) {
      let {
        controller: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)(), ei = (0, DR.i)(tU, ui.getSnapshot());
      if (!ei) return null;
      const Ri = "arrival" === ei.phase;
      return (0, ZR.jsxs)("div", {
        className: WR()("SkyblockPortalTransit", {
          Departure: !Ri,
          Arrival: Ri
        }),
        style: {
          "--portal-rgb": Nm(ei.colour),
          "--portal-duration": `${ei.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ZR.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, ZR.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            ui.finishArrival(ei.token)
          }
        }), (0, ZR.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, ZR.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Ri && (0, ZR.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Ui("skyblockGame:portalTransitHeading")
          }), (0, ZR.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Ui(ei.zoneNameKey)
          })]
        })]
      }, ei.token)
    }));

    function Km() {
      const ii = document.querySelector(".SkyblockHudCoins"),
        ui = null === ii || void 0 === ii ? void 0 : ii.getBoundingClientRect();
      return ui && ui.width > 0 ? {
        x: ui.left + Math.min(ui.width, 24) / 2,
        y: ui.top + ui.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function cm(ii) {
      return {
        x: ii.left + ii.width / 2,
        y: ii.top + ii.height / 2
      }
    }

    function om() {
      var ii;
      const ui = null === (ii = document.querySelector(".HotBar")) || void 0 === ii ? void 0 : ii.getBoundingClientRect();
      return ui && ui.width > 0 ? cm(ui) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Fm(ii) {
      let {
        items: ui,
        origins: Ui,
        target: ei
      } = ii;
      return (0, ZR.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: ui.map(((ii, ui) => {
          const Ri = Ui[ui];
          return (0, ZR.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Ri.x}px`,
              top: `${Ri.y}px`,
              "--item-dx": ei.x - Ri.x + "px",
              "--item-dy": ei.y - Ri.y + "px",
              "--item-delay": 2e3 + 160 * ui + "ms",
              "--item-flight": "700ms"
            },
            children: (0, ZR.jsx)(IR.c, {
              itemName: ii.dailyRewardItemName,
              amount: 0
            })
          }, ii.dailyRewardItemName)
        }))
      })
    }

    function xm(ii, ui) {
      const Ui = -Math.PI / 2 + 1.25 * (ii / (ui - 1) * 2 - 1),
        ei = 70 + ii % 3 * 22;
      return {
        x: Math.cos(Ui) * ei,
        y: Math.sin(Ui) * ei * .7
      }
    }

    function am(ii) {
      let {
        origin: ui,
        target: Ui,
        count: ei
      } = ii;
      const Ri = [];
      for (let Wi = 0; Wi < ei; Wi++) {
        const ii = xm(Wi, ei);
        Ri.push((0, ZR.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${ui.x}px`,
            top: `${ui.y}px`,
            "--coin-bx": `${ii.x}px`,
            "--coin-by": `${ii.y}px`,
            "--coin-dx": Ui.x - ui.x + "px",
            "--coin-dy": Ui.y - ui.y + "px",
            "--coin-delay": `${kU(Wi,ei)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, ZR.jsx)(IR.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Wi))
      }
      return (0, ZR.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Ri
      })
    }

    function Am(ii) {
      let {
        day: ui
      } = ii;
      const Ui = gi[ui - 1];
      return (0, ZR.jsxs)(ZR.Fragment, {
        children: [(0, ZR.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ZR.jsx)(IR.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, SR.e)(Ui.dailyRewardCoins)]
        }), Ui.dailyRewardItems.map((ii => (0, ZR.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ZR.jsx)(IR.c, {
            itemName: ii.dailyRewardItemName,
            amount: 0
          }), "\xd7", ii.dailyRewardItemAmount]
        }, ii.dailyRewardItemName)))]
      })
    }

    function Mm(ii) {
      let {
        day: ui
      } = ii;
      const Ui = ki(ui);
      return (0, ZR.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: gi.map(((ii, ei) => {
          const Ri = ei + 1;
          return (0, ZR.jsxs)("li", {
            className: WR()("SkyblockDailyRewardTile", {
              Claimed: Ri < ui && Ri !== Ui,
              Today: Ri === ui,
              Tomorrow: Ri === Ui,
              Jackpot: Ri === ri
            }),
            children: [(0, ZR.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Ri
            }), (0, ZR.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, ZR.jsx)(IR.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, SR.e)(ii.dailyRewardCoins)]
            }), ii.dailyRewardItems.map((ii => (0, ZR.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, ZR.jsx)(IR.c, {
                itemName: ii.dailyRewardItemName,
                amount: 0
              }), "\xd7", ii.dailyRewardItemAmount]
            }, ii.dailyRewardItemName)))]
          }, Ri)
        }))
      })
    }

    function bm(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)(), ei = (0, qi.useRef)(null), Ri = (0, qi.useRef)(null), [Wi, mi] = (0, qi.useState)(null);
      (0, qi.useLayoutEffect)((() => {
        var ii;
        const ui = null === (ii = ei.current) || void 0 === ii ? void 0 : ii.getBoundingClientRect();
        if (ui) {
          var Ui, Wi;
          const ii = Array.from(null !== (Ui = null === (Wi = Ri.current) || void 0 === Wi ? void 0 : Wi.children) && void 0 !== Ui ? Ui : [], (ii => cm(ii.getBoundingClientRect())));
          mi({
            origin: cm(ui),
            target: Km(),
            itemOrigins: ii,
            itemTarget: om()
          })
        }
      }), []);
      const li = ki(ui.day),
        Gi = function(ii, ui) {
          const [Ui, ei] = (0, qi.useState)((() => (0, fu.e)() ? ii : 0));
          return (0, qi.useEffect)((() => {
            if ((0, fu.e)()) return;
            const Ui = performance.now();
            let Ri = 0;
            const Wi = mi => {
              const li = Math.min(Math.max((mi - Ui) / ui, 0), 1);
              ei(Math.round(ii * (1 - (1 - li) ** 3))), li < 1 && (Ri = requestAnimationFrame(Wi))
            };
            return Ri = requestAnimationFrame(Wi), () => {
              cancelAnimationFrame(Ri)
            }
          }), [ii, ui]), Ui
        }(ui.coins, 450);
      return (0, ZR.jsxs)("div", {
        className: WR()("SkyblockDailyReward", {
          Jackpot: ui.day === ri
        }),
        style: {
          "--daily-duration": `${ui.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ZR.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, ZR.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, ZR.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, ZR.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Ui("skyblockGame:dailyRewardTitle")
            }), (0, ZR.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Ui("skyblockGame:dailyRewardDay", {
                day: String(ui.day)
              })
            })]
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: ei,
            children: [(0, ZR.jsx)(IR.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, ZR.jsxs)("span", {
              children: ["+", (0, SR.e)(Gi)]
            })]
          }), ui.items.length > 0 && (0, ZR.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Ri,
            children: ui.items.map((ii => (0, ZR.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, ZR.jsx)(IR.c, {
                itemName: ii.dailyRewardItemName,
                amount: 0
              }), "\xd7", ii.dailyRewardItemAmount]
            }, ii.dailyRewardItemName)))
          }), (0, ZR.jsx)(Mm, {
            day: ui.day
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Ui("skyblockGame:dailyRewardComeBack"), (0, ZR.jsx)(Am, {
              day: li
            })]
          })]
        }), null !== Wi && (0, ZR.jsx)(am, {
          origin: Wi.origin,
          target: Wi.target,
          count: ui.flyingCoins
        }), null !== Wi && Wi.itemOrigins.length === ui.items.length && (0, ZR.jsx)(Fm, {
          items: ui.items,
          origins: Wi.itemOrigins,
          target: Wi.itemTarget
        })]
      })
    }
    const Jm = (0, qi.memo)((function(ii) {
        let {
          controller: ui
        } = ii;
        const Ui = (0, DR.i)(hU, ui.getSnapshot());
        return Ui ? (0, ZR.jsx)(bm, {
          view: Ui
        }, Ui.token) : null
      })),
      wm = "Gold Coin";

    function Bm(ii) {
      return 650 + 220 * ii
    }

    function pm(ii) {
      return {
        "--letter-delay": `${Bm(ii)}ms`,
        "--letter-land": `${Bm(ii)+300}ms`
      }
    }

    function Lm(ii) {
      let {
        letterCount: ui
      } = ii;
      return (0, ZR.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, ZR.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, ZR.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, ZR.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: ui
        }, ((ii, ui) => (0, ZR.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: pm(ui),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, ui)))]
      })
    }

    function Cm(ii) {
      var ui, Ui, ei;
      let {
        letter: Ri,
        index: Wi
      } = ii;
      const {
        t: mi
      } = (0, PR.H)(), li = null !== (ui = null === (Ui = Ri.items[0]) || void 0 === Ui ? void 0 : Ui.itemName) && void 0 !== ui ? ui : wm;
      return (0, ZR.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: pm(Wi),
        children: [(0, ZR.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, ZR.jsx)(IR.c, {
            itemName: li,
            amount: 0
          })
        }), (0, ZR.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: mi(Ri.reasonKey, null !== (ei = Ri.reasonParams) && void 0 !== ei ? ei : void 0)
        }), (0, ZR.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Ri.coins > 0 && (0, ZR.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, ZR.jsx)(IR.c, {
              itemName: wm,
              amount: 0
            }), "+", (0, SR.e)(Ri.coins)]
          }), Ri.items.map(((ii, ui) => (0, ZR.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, ZR.jsx)(IR.c, {
              itemName: ii.itemName,
              amount: 0
            }), ii.label, " \xd7", ii.amount]
          }, ui)))]
        })]
      })
    }

    function il(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)();
      return (0, ZR.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${ui.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Bm(ui.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, ZR.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, ZR.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, ZR.jsx)(Lm, {
              letterCount: ui.letters.length
            }), (0, ZR.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Ui("skyblockGame:mailboxTitle")
            })]
          }), (0, ZR.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: ui.letters.map(((ii, ui) => (0, ZR.jsx)(Cm, {
              letter: ii,
              index: ui
            }, ui)))
          }), ui.more > 0 && (0, ZR.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Ui("skyblockGame:mailboxMore", {
              count: String(ui.more)
            })
          })]
        })
      })
    }
    const ul = (0, qi.memo)((function(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(nU, ui.getSnapshot());
      return Ui ? (0, ZR.jsx)(il, {
        view: Ui
      }, Ui.token) : null
    }));

    function Ul(ii) {
      let {
        controller: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)(), ei = (0, DR.i)(Oe, ui.getSnapshot());
      if (null === ei) return null;
      const Ri = ei.fullSet ? "empty" === ei.fuelState ? {
        text: Ui("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Ui("skyblockGame:magmawardHudFullSet", {
          worn: String(ei.wornCount)
        }),
        tone: "partial"
      };
      return (0, ZR.jsx)(lR.g, {
        placement: "statBars",
        children: (0, ZR.jsxs)("div", {
          className: WR()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${ei.fuelState}`, {
            "SkyblockMagmawardHud-partial": !ei.fullSet,
            "SkyblockMagmawardHud-armed": ei.fullSet && "empty" !== ei.fuelState
          }),
          children: [null !== ei.flare && (0, ZR.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${ei.flare}`
          }, `flare:${ei.flareToken}`), (0, ZR.jsx)("div", {
            className: WR()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: ei.setLit
            }),
            children: ei.pieces.map(((ii, ui) => (0, ZR.jsx)("div", {
              className: WR()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ii.worn,
                SkyblockMagmawardPieceJustWorn: ii.justWorn
              }),
              children: (0, ZR.jsx)(IR.c, {
                itemName: ii.itemName,
                amount: 0
              })
            }, `${ui}:${ii.wornToken}`)))
          }, `pieces:${ei.setLitToken}`), (0, ZR.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, ZR.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, ZR.jsxs)("div", {
              className: WR()("SkyblockMagmawardFuelCounter", ei.pulse && `SkyblockMagmawardFuelCounter-${ei.pulse}`),
              children: [(0, ZR.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, ZR.jsx)(IR.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, ZR.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: ei.fuel
              })]
            }, `counter:${ei.pulseToken}`), "burn" === ei.pulse && (0, ZR.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${ei.pulseToken}`)]
          }), Ri && (0, ZR.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Ri.tone} SmallTextBold`,
            children: Ri.text
          })]
        })
      })
    }

    function el(ii) {
      let {
        controller: ui
      } = ii;
      const {
        t: Ui,
        selectedLanguage: ei
      } = (0, PR.H)(), Ri = (0, DR.i)(Te, ui.getSnapshot());
      return null === Ri ? null : (0, ZR.jsx)(lR.g, {
        placement: "statBars",
        children: (0, ZR.jsxs)("div", {
          className: WR()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Ri.inRange
          }),
          style: {
            "--glowtide-colour": Ri.colour
          },
          "aria-label": Ui("skyblockGame:glowtideChipLabel"),
          children: [(0, ZR.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Ri.inRange ? (0, ZR.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Ui("skyblockGame:glowtideChipInRange")
          }, `call:${Ri.inRangeToken}`) : (0, ZR.jsxs)(ZR.Fragment, {
            children: [(0, ZR.jsx)("div", {
              ref: ui.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, ZR.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Ui("skyblockGame:waypointDistance", {
                distance: Oi(Ri.distance, ei.code)
              })
            })]
          })]
        })
      })
    }

    function Rl(ii) {
      let {
        controller: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)(), ei = (0, DR.i)(he, ui.getSnapshot());
      return null === ei ? null : (0, ZR.jsx)(lR.g, {
        placement: "statBars",
        children: (0, ZR.jsxs)("div", {
          className: WR()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: ei.full
          }),
          "aria-label": Ui("skyblockGame:glowMeterLabel", {
            fill: String(ei.fill),
            capacity: String(ei.capacity)
          }),
          children: [ei.burst && (0, ZR.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${ei.burstToken}`), (0, ZR.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, ZR.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${ei.ratio})`
              }
            }), ei.gained && (0, ZR.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${ei.gainToken}`), ei.full && Array.from({
              length: 5
            }, ((ii, ui) => (0, ZR.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, ui)))]
          }), ei.full && ei.rares.map((ii => (0, ZR.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, ZR.jsx)(IR.c, {
              itemName: ii,
              amount: 0
            })
          }, ii))), ei.ready && (0, ZR.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, ZR.jsx)("span", {
              children: Ui("skyblockGame:glowMeterReady")
            })
          }, `ready:${ei.fullToken}`)]
        })
      })
    }

    function Wl(ii) {
      let {
        controller: ui
      } = ii;
      const {
        t: Ui
      } = (0, PR.H)(), ei = (0, DR.i)(re, ui.getSnapshot());
      if (null === ei) return null;
      const Ri = "waiting" === ei.phase,
        Wi = {
          animationDuration: `${ei.waitMs}ms`,
          animationDelay: -ei.elapsedMs + "ms"
        },
        mi = Ri ? void 0 : {
          animationDuration: `${ei.waitMs}ms`
        };
      return (0, ZR.jsxs)("div", {
        className: Ri ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Ri && (0, ZR.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ii, ui) => (0, ZR.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, ui))), (0, ZR.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Wi
          }), (0, ZR.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, ZR.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, ZR.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Wi
            })]
          }), (0, ZR.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, ZR.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: mi,
          children: Ui(ei.line)
        }, ei.lineIndex)]
      }, ei.token)
    }

    function ml(ii) {
      let {
        chart: ui,
        showHere: Ui,
        className: ei
      } = ii;
      return (0, ZR.jsx)("div", {
        className: WR()("SkyblockTideChartGrid", ei, null !== ui.pictureName && "Complete"),
        "aria-hidden": "true",
        children: ui.cells.map(((ii, ei) => {
          const Ri = 0 !== (ui.pulseCells & 1 << ei),
            Wi = ui.castCell === ei;
          return (0, ZR.jsx)("span", {
            className: WR()("SkyblockTideChartCell", `Cell-${ii}`, Ri && "Pulse", Wi && "Cast", Ui && ui.hereCell === ei && "Here")
          }, `${ei}:${Ri?`p${ui.pulseToken}`:""}:${Wi?`c${ui.castToken}`:""}`)
        }))
      })
    }

    function ll(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(je, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)(),
        Ri = Ui.chip;
      if (!Ui.enabled || null === Ri) return null;
      const Wi = ei("skyblockGame:tideChartsChipLabel", {
        island: Ri.islandName,
        lit: String(Ri.lit),
        ink: String(Ri.ink)
      });
      return (0, ZR.jsx)(lR.g, {
        placement: "statBars",
        children: (0, ZR.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: WR()("SkyblockTideChartsChip", Ui.open && "Open", null !== Ri.pictureName && "Complete"),
          "aria-label": Wi,
          title: Wi,
          onMouseDown: ii => {
            ii.preventDefault()
          },
          onClick: ui.toggle,
          children: [(0, ZR.jsx)(ml, {
            chart: Ri,
            showHere: !1,
            className: "Mini"
          }), (0, ZR.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Ri.lit, "/", Ri.ink]
          })]
        })
      })
    }

    function Gl(ii) {
      let {
        controller: ui
      } = ii;
      const Ui = (0, DR.i)(je, ui.getSnapshot()),
        {
          t: ei
        } = (0, PR.H)(),
        Ri = hR(),
        Wi = Ui.card;
      return Ui.enabled && null !== Wi ? (0, ZR.jsx)(tR.d, {
        show: Ui.open,
        close: ui.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Ri,
          onKeyDown: qR,
          children: [(0, ZR.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, ZR.jsxs)("div", {
              children: [(0, ZR.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: ei("skyblockGame:tideChartsTitle")
              }), (0, ZR.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: ei("skyblockGame:tideChartsIntro")
              })]
            }), (0, ZR.jsx)(TR.h, {
              padIgnore: !0,
              ariaLabel: ei("skyblockGame:tideChartsClose"),
              onClick: ui.dismiss
            })]
          }), Ui.tabs.length > 1 && (0, ZR.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": ei("skyblockGame:tideChartsIslands"),
            children: Ui.tabs.map((ii => (0, ZR.jsx)("button", {
              type: "button",
              className: WR()("SkyblockTideChartsTab", ii.selected && "Selected"),
              "aria-pressed": ii.selected,
              onClick: () => {
                ui.wD(ii.island)
              },
              children: ii.name
            }, ii.island)))
          }), (0, ZR.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, ZR.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Wi.gridLabel,
              children: (0, ZR.jsx)(ml, {
                chart: Wi,
                showHere: !0,
                className: "Large"
              })
            }), (0, ZR.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, ZR.jsx)("h3", {
                children: Wi.islandName
              }), (0, ZR.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Wi.litText
              }), null === Wi.pictureName ? (0, ZR.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: ei("skyblockGame:tideChartsPictureHidden")
              }) : (0, ZR.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: ei("skyblockGame:tideChartsPictureRevealed", {
                  picture: Wi.pictureName
                })
              }, Wi.pictureName), (0, ZR.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, ZR.jsxs)("li", {
                  children: [(0, ZR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), ei("skyblockGame:tideChartsLegendLit")]
                }), (0, ZR.jsxs)("li", {
                  children: [(0, ZR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), ei("skyblockGame:tideChartsLegendClear")]
                }), null !== Wi.hereCell && (0, ZR.jsxs)("li", {
                  children: [(0, ZR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), ei("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, ZR.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, ZR.jsx)("span", {
                  children: Ui.turnsText
                }), (0, ZR.jsx)("span", {
                  children: Ui.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var Il = Ui(1329);

    function vl(ii) {
      var ui;
      let {
        controller: Ui
      } = ii;
      const {
        selectedLanguage: ei
      } = (0, PR.H)(), Ri = ei.code;
      (0, qi.useEffect)((() => {
        Ui.setTranslator(((ii, ui) => (0, PR.C)(Ri, ii, ui)), Ri, ((ii, ui) => (0, PR.w)(Ri, ii, ui)))
      }), [Ui, Ri]);
      const Wi = (0, DR.i)(vi, Ui.map.getSnapshot()),
        mi = null !== (0, Il.s)();
      return (0, ZR.jsxs)(ZR.Fragment, {
        children: [(0, ZR.jsx)(fm, {
          controller: Ui.quests,
          display: Ui.navigation.display
        }), Wi.enabled && !mi && (0, ZR.jsx)(ER, {
          controller: Ui.navigation
        }), (0, ZR.jsx)(XR, {
          controller: Ui,
          minimap: Wi.enabled && (null === (ui = Wi.presentation) || void 0 === ui ? void 0 : ui.minimap) && (0, ZR.jsx)(HR, {
            view: Wi.presentation.minimap,
            navigation: Ui.navigation,
            controller: Ui.map
          }),
          children: (0, ZR.jsx)(aR, {
            controller: Ui.quests,
            surface: "hud"
          })
        }), (0, ZR.jsx)(Vm, {
          controller: Ui.navigation
        }), (0, ZR.jsx)(ym, {
          controller: Ui.portalTransit
        }), (0, ZR.jsx)(Jm, {
          controller: Ui.dailyReward
        }), (0, ZR.jsx)(ul, {
          controller: Ui.mailbox
        }), (0, ZR.jsx)(Ul, {
          controller: Ui.magmaward
        }), (0, ZR.jsx)(el, {
          controller: Ui.glowtide
        }), (0, ZR.jsx)(bW, {
          controller: Ui.passage
        }), (0, ZR.jsx)(ll, {
          controller: Ui.tideCharts
        }), (0, ZR.jsx)(Rl, {
          controller: Ui.glowMeter
        }), (0, ZR.jsx)(Rm, {
          controller: Ui.reachLog
        }), (0, ZR.jsx)(Wl, {
          controller: Ui.hushWait
        }), (0, ZR.jsx)(im, {
          controller: Ui.lampLight
        }), (0, ZR.jsx)(fR, {
          controller: Ui.skills,
          surface: "hud"
        })]
      })
    }

    function Sl(ii) {
      let {
        controller: ui
      } = ii;
      return (0, ZR.jsxs)(ZR.Fragment, {
        children: [(0, ZR.jsx)(VR, {
          controller: ui.map,
          navigation: ui.navigation
        }), (0, ZR.jsx)(fR, {
          controller: ui.skills,
          surface: "menu"
        }), (0, ZR.jsx)(aR, {
          controller: ui.quests,
          surface: "menu"
        }), (0, ZR.jsx)(TW, {
          controller: ui.dungeons
        }), (0, ZR.jsx)(gW, {
          controller: ui.collections
        }), (0, ZR.jsx)(jW, {
          controller: ui.questGraph
        }), (0, ZR.jsx)(fW, {
          controller: ui.forge
        }), (0, ZR.jsx)(AW, {
          controller: ui.smuggler
        }), (0, ZR.jsx)(Um, {
          controller: ui.keepersChair,
          lampLight: ui.lampLight
        }), (0, ZR.jsx)(gm, {
          controller: ui.reachLog,
          regulars: ui.regulars,
          hiddenWaters: ui.hiddenWaters
        }), (0, ZR.jsx)(Gm, {
          controller: ui.regulars
        }), (0, ZR.jsx)(wW, {
          controller: ui.passage
        }), (0, ZR.jsx)(Gl, {
          controller: ui.tideCharts
        }), (0, ZR.jsx)(jm, {
          controller: ui.dialogue
        }), (0, ZR.jsx)(nm, {
          controller: ui.autographs
        })]
      })
    }
    var Pl = Ui(13801);
    const Dl = cU + bU;

    function Zl(ii, ui) {
      const Ui = [{
        sound: "rpgKnifeSlice1",
        beat: cU,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: cU,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: cU,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: cU,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: cU,
        lead: 60,
        volume: .6,
        rate: 1
      }, {
        sound: "zapAccent1",
        beat: 360,
        lead: 60,
        volume: .3,
        rate: 1.3
      }, {
        sound: "firecracker",
        wD: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Dl + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        wD: !0,
        beat: Dl + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Dl + 60,
        lead: 180,
        volume: .5 + .06 * ii,
        rate: .82 + .07 * ii
      }];
      return ii >= 4 && Ui.push({
        sound: "exp_levelup",
        beat: Dl + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), ui && Ui.push({
        sound: "trumpetFlare",
        beat: Dl + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Ui.push({
        sound: "harp_pling",
        beat: oU,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Ui
    }
    class Xl {
      constructor(ii) {
        this.deps = ii, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ii, ui) {
        this.pending.delete(ii);
        const Ui = this.deps.now();
        if (null === ui) {
          var ei;
          if ((null === (ei = this.localHook) || void 0 === ei ? void 0 : ei.hookId) === ii) {
            const ii = Ui >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ii)
          }
          return
        }
        const Ri = Ui + ui;
        this.settle(ii, Ri) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ii, {
          untilMs: Ui + 1e3,
          biteAtMs: Ri
        }))
      }
      getLocalHook() {
        var ii, ui;
        return null !== (ii = null === (ui = this.localHook) || void 0 === ui ? void 0 : ui.hookId) && void 0 !== ii ? ii : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ii = this.deps.now();
        for (const [ui, {
            untilMs: Ui,
            biteAtMs: ei
          }] of this.pending)(this.settle(ui, ei) || ii > Ui) && this.pending.delete(ui)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ii, ui) {
        const Ui = this.deps.getLineOwner(ii);
        if (null === Ui) return !1;
        if (!this.deps.isLocalPlayer(Ui)) return !0;
        if (this.localHook = {
            hookId: ii,
            biteAtMs: ui
          }, !this.deps.isHushWaiting()) {
          const [ui, Ui] = this.deps.getHookPosition(ii);
          this.deps.onCastLanded(ui, Ui)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Ql = Ui(3983);
    const zl = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Yl = {
        1: {
          count: 24,
          rise: 2.5,
          colour: [79, 237, 237]
        },
        2: {
          count: 40,
          rise: 3.5,
          colour: [245, 209, 66]
        },
        3: {
          count: 64,
          rise: 5,
          colour: [206, 145, 206]
        }
      };
    class dl {
      constructor(ii) {
        this.deps = ii, this.tell = null
      }
      receiveTell(ii) {
        let {
          biteTellTier: ui
        } = ii;
        this.tell = {
          tier: ui,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ii) {
        const ui = this.tell;
        if (this.tell = null, !ii) return;
        const Ui = null !== ui && this.deps.now() - ui.atMs <= 3e3 ? ui.tier : 0;
        this.deps.vibrate(zl[Ui])
      }
      burstAtHook() {
        const ii = this.tell,
          ui = this.deps.getLocalHookPosition();
        null === ii || ii.burst || null === ui || (ii.burst = !0, this.deps.playParticles(function(ii, ui) {
          let [Ui, ei, Ri] = ui;
          const {
            count: Wi,
            rise: mi,
            colour: li
          } = Yl[ii], [Gi, Ii, vi] = li;
          return {
            texture: "glint",
            pos1: [Ui - .3, ei, Ri - .3],
            pos2: [Ui + .3, ei + .2, Ri + .3],
            dir1: [-.6, mi, -.6],
            dir2: [.6, 1.4 * mi, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Wi,
            gravity: [0, -4, 0],
            velocityGradients: [{
              timeFraction: 0,
              factor: 1,
              factor2: 1
            }, {
              timeFraction: 1,
              factor: .2,
              factor2: .2
            }],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Gi, Ii, vi, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Gi, Ii, vi, 0],
              maxColor: [Gi, Ii, vi, 0]
            }],
            blendMode: Ql.d.Add,
            hideDist: 48
          }
        }(ii.tier, ui)))
      }
    }
    var sl = Ui(1521),
      Ol = Ui(2618),
      tl = Ui(45),
      Tl = Ui(65752),
      ql = Ui(914);
    const hl = ql.e.oD * ql.e.playerEyeToHeightRatio;
    class gl {
      constructor(ii) {
        this.host = ii, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      oS(ii) {
        this.lava = ii, this.nextUpdateAt = 0
      }
      xS() {
        var ii;
        const ui = this.host.now();
        if (ui < this.nextUpdateAt) return;
        this.nextUpdateAt = ui + 250;
        const Ui = this.host.playerPosition(),
          ei = Ui && this.findNearest([Ui[0], Ui[1] + hl, Ui[2]]);
        if (!ei || ei.distance >= 40) return void this.stop();
        const Ri = .5 * Math.min(1, (40 - ei.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Ri) : this.loop = this.host.play("lavaFlow", Ri, ei.position, 40 + hl, 9, !0), null === (ii = this.loop) || void 0 === ii || ii.setPosition(ei.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ii;
        null === (ii = this.loop) || void 0 === ii || ii.stop(), this.loop = null
      }
      findNearest(ii) {
        let ui = -1,
          Ui = 1 / 0;
        for (let ei = 0; ei < this.lava.length; ei += 3) {
          const Ri = this.lava[ei] - ii[0],
            Wi = this.lava[ei + 1] - ii[1],
            mi = this.lava[ei + 2] - ii[2],
            li = Ri * Ri + Wi * Wi + mi * mi;
          li < Ui && (Ui = li, ui = ei)
        }
        return ui < 0 ? null : {
          position: [this.lava[ui], this.lava[ui + 1], this.lava[ui + 2]],
          distance: Math.sqrt(Ui)
        }
      }
    }
    var rl = Ui(2769),
      kl = Ui(65307);
    const jl = {
      "Grey Portal": "Gray"
    };
    for (const Kl of Pi.Cc) jl[`${Kl} Portal`] = Kl;
    const nl = Object.keys(jl),
      Vl = Object.fromEntries(nl.map((ii => [ii, (0, Pi.J)(Pi.v[`${(0,Pi.Bd)(jl[ii])}Team`])])));
    Object.fromEntries(nl.map((ii => [ii, Pi.v[`${(0,Pi.Bd)(jl[ii])}UiText`]])));
    class Hl {
      constructor(ii, ui) {
        this.presentation = ii, this.portal = ui, this.unlocked = void 0
      }
      oS(ii) {
        const ui = !1 === this.unlocked && ii;
        this.unlocked = ii, this.xS();
        const {
          min: Ui,
          max: ei,
          unlockedBlock: Ri
        } = this.portal;
        if (ui && this.presentation.hasChunk(...Ui)) {
          const [ii, ui, Wi] = Vl[Ri];
          this.presentation.playParticles({
            pos1: [...Ui],
            pos2: ei.map((ii => ii + 1)),
            dir1: [-1, 0, -1],
            dir2: [1, 1, 1],
            texture: "glint",
            minLifeTime: .4,
            maxLifeTime: 1.2,
            minEmitPower: .5,
            maxEmitPower: 1.5,
            minSize: .12,
            maxSize: .25,
            manualEmitCount: 80,
            hideDist: 64,
            gravity: [0, .5, 0],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ii, ui, Wi, 1],
              maxColor: [Math.min(255, ii + 55), Math.min(255, ui + 55), Math.min(255, Wi + 90), 1]
            }],
            velocityGradients: [{
              timeFraction: 0,
              factor: 1,
              factor2: 1
            }],
            blendMode: 1
          })
        }
      }
      xS() {
        var ii;
        const ui = this.unlocked ? this.portal.unlockedBlock : null !== (ii = this.portal.lockedBlock) && void 0 !== ii ? ii : "Light Gray Portal",
          {
            min: Ui,
            max: ei
          } = this.portal;
        for (let Ri = Ui[0]; Ri <= ei[0]; Ri++)
          for (let ii = Ui[1]; ii <= ei[1]; ii++)
            for (let Wi = Ui[2]; Wi <= ei[2]; Wi++) this.presentation.hasChunk(Ri, ii, Wi) && this.presentation.RY(Ri, ii, Wi) !== ui && this.presentation.DP(Ri, ii, Wi, ui)
      }
    }
    var El = Ui(1347),
      fl = Ui(65797);
    Ui(65790);
    const Nl = {
        farming_1: {
          raises: ii => "NPC" === ii.type && "chef" === ii.variation,
          rise: .4
        },
        fishing_1: {
          raises: ii => "Draugr Warper" === ii.type,
          rise: .4
        }
      },
      yl = (ii, ui, Ui, ei) => {
        let {
          localPlayerId: Wi
        } = ei;
        const mi = new eR({
          translate: (ii, ui) => (0, PR.C)(sl.d.get().getCurrentLanguageCode(), ii, ui),
          translateWithIcons: (ii, ui) => (0, PR.w)(sl.d.get().getCurrentLanguageCode(), ii, ui),
          setMenuOpen: ii => {
            ii ? (0, Ji.w)() : (0, Ji.i)()
          },
          dismissMenu: Ji.m,
          publishSkills: ii => {
            wi.h.dS(Au, ii, !0)
          },
          publishQuests: ii => {
            wi.h.dS(wu, ii, !0)
          },
          publishQuestNotification: ii => {
            wi.h.dS(Bu, ii, !0)
          },
          publishDungeons: ii => {
            wi.h.dS(Cu, ii, !0)
          },
          publishCollections: ii => {
            wi.h.dS(sU, ii, !0)
          },
          publishMap: ii => {
            wi.h.dS(vi, ii, !0)
          },
          publishHud: ii => {
            wi.h.dS(iR, ii, !0)
          },
          publishPortalTransit: ii => {
            wi.h.dS(tU, ii, !0)
          },
          isLoadingScreenUp: () => mR.c.get("loadingOverlayVisible"),
          publishDailyReward: ii => {
            wi.h.dS(hU, ii, !0)
          },
          publishMailbox: ii => {
            wi.h.dS(nU, ii, !0)
          },
          publishQuestGraph: ii => {
            wi.h.dS(HU, ii, !0)
          },
          publishForge: ii => {
            wi.h.dS(ie, ii, !0)
          },
          publishSmuggler: ii => {
            wi.h.dS(ee, ii, !0)
          },
          publishKeepersChair: ii => {
            wi.h.dS(Se, ii, !0)
          },
          publishReachLog: ii => {
            wi.h.dS(De, ii, !0)
          },
          publishLampLight: ii => {
            wi.h.dS(de, ii, !0)
          },
          publishMagmaward: ii => {
            wi.h.dS(Oe, ii, !0)
          },
          publishGlowtide: ii => {
            wi.h.dS(Te, ii, !0)
          },
          publishGlowMeter: ii => {
            wi.h.dS(he, ii, !0)
          },
          publishHushWait: ii => {
            wi.h.dS(re, ii, !0)
          },
          publishPassage: ii => {
            wi.h.dS(me, ii, !0)
          },
          publishTideCharts: ii => {
            wi.h.dS(je, ii, !0)
          },
          publishRegulars: ii => {
            wi.h.dS(Ke, ii, !0)
          },
          publishHiddenWaters: ii => {
            wi.h.dS(ae, ii, !0)
          },
          publishDialogue: ii => {
            wi.h.dS(Me, ii, !0)
          },
          publishAutographs: ii => {
            wi.h.dS(pe, ii, !0)
          },
          onDailyRewardStarted: ii => {
            Vi.playSound(Wi, ii.day === ri ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ii, ui) => {
            Vi.playSound(Wi, "exp_collect", .35, 1 + .6 * ii / (ui - 1)), wi.h.dS(gU, ii === ui - 1)
          },
          onDailyRewardItemLanded: ii => {
            Vi.playSound(Wi, "pickUp", .6, 1 + .15 * ii)
          },
          onMailboxStarted: () => {
            Vi.playSound(Wi, "rpgMetalClick", .6, 1), Vi.playSound(Wi, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Vi.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: tl.l,
          requestTracking: ii => {
            Vi.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ii
            })
          },
          requestDungeonEnter: (ii, ui) => {
            Vi.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ii,
              dungeonEnterDifficulty: ui
            })
          },
          requestQuestJump: ii => {
            Vi.sendMessageToServer(Ei, {
              devQuestsAction: "jump",
              devQuestsQuestId: ii
            })
          },
          requestQuestArrive: (ii, ui) => {
            Vi.sendMessageToServer(Ei, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ii,
              devQuestsCompletes: ui
            })
          },
          requestForge: ii => {
            let {
              blade: ui,
              guard: Ui,
              handle: ei
            } = ii;
            Vi.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: ui,
              forgeGuard: Ui,
              forgeHandle: ei
            })
          },
          requestDialogue: () => {
            Vi.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ii, ui) => {
            Vi.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ii,
              smugglerSlot: ui
            })
          },
          requestKeepersChairAim: ii => {
            Vi.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ii
            })
          },
          requestReachLogOpen: () => {
            Vi.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ii => {
            Vi.sendMessageToServer("skyblockLampLightCommand", ii)
          },
          requestTravel: ii => {
            Vi.sendMessageToServer("skyblockMapTravel", ii)
          }
        });
        let li, Gi, Ii, Si, Di, Zi, di, si, Oi, ti, gi, ki, ni, Vi, Hi = null;
        const fi = Nl[null !== Ui && void 0 !== Ui ? Ui : ""],
          ci = (ii, ui) => {
            null !== fi && void 0 !== fi && fi.raises(ui) && Vi.setNametagOffset(ii, fi.rise)
          },
          xi = new dl({
            getLocalHookPosition: () => {
              const ii = ai.getLocalHook();
              return null !== ii && Vi.checkValid(ii) ? Vi.bY(ii) : null
            },
            playParticles: ii => {
              Vi.playParticleEffect(ii)
            },
            vibrate: ii => {
              Bi.h.play("fishBite", ii)
            },
            now: () => performance.now()
          }),
          ai = new Xl({
            getLineOwner: ii => Vi.checkValid(ii) ? Vi.getLineOwner(ii) : null,
            isLocalPlayer: ii => Vi.isLocalPlayer(ii),
            getHookPosition: ii => {
              const [ui, , Ui] = Vi.bY(ii);
              return [ui, Ui]
            },
            isHushWaiting: () => {
              var ii;
              return "waiting" === (null === (ii = mi.hushWait.getSnapshot()) || void 0 === ii ? void 0 : ii.phase)
            },
            onCastLanded: (ii, ui) => {
              mi.tideCharts.castLanded(ii, ui)
            },
            onLocalHookSettled: () => {
              xi.onLocalHookSettled()
            },
            onLocalWaitEnded: ii => {
              xi.onLocalWaitEnded(ii)
            },
            now: () => performance.now()
          }),
          Li = new gl({
            now: () => performance.now(),
            playerPosition: () => Vi.checkValid(Wi) ? Vi.bY(Wi) : null,
            play: (ii, ui, Ui, ei, Ri, mi) => Vi.playSound(Wi, ii, ui, 1, {
              Ki: Ui,
              maxHearDist: ei,
              refDistance: Ri
            }, mi)
          }),
          Ci = new Map;
        let iu;
        return {
          plugins: {
            lavaParticles: (0, bi.b)(Wi, (() => !Li.listsLava))
          },
          onCreate: ii => {
            Vi = ii, Hi = new kl.SkyblockEntityFacing(ii, fi ? ci : null), mi.portalTransit.resumeArrival(null !== Ui && void 0 !== Ui ? Ui : null), (null !== Ui && void 0 !== Ui ? Ui : Ri) === Ri && (iu = wi.h.subscribe("appManagerUpdated|menuStack", (ii => {
              const ui = (0, El.I)(ii);
              "inventory" === (null === ui || void 0 === ui ? void 0 : ui.menu) && "Workbench" === ui.opt && "cross_to_hub" === mi.quests.getTrackedQuestId() && Vi.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [ei, Ri] of Object.entries(null !== (ui = Ni[null !== Ui && void 0 !== Ui ? Ui : ""]) && void 0 !== ui ? ui : {})) {
              var ui;
              Ci.set(ei, new Hl({
                hasChunk: (ui, Ui, ei) => ii.isBlockInLoadedChunk(ui, Ui, ei),
                RY: (ui, Ui, ei) => ii.blockIdToBlockName(ii.getBlockId(ui, Ui, ei)),
                DP: (ui, Ui, ei, Ri) => {
                  ii.DP(ui, Ui, ei, Ri)
                },
                playParticles: ui => {
                  ii.playParticleEffect(ui)
                }
              }, Ri))
            }
            ni = (0, rl.e)((ii => (0, ku.c)(ii) ? (0, ku.b)(ii) : null)), mi.resolveItemName = (ui, Ui) => {
              const ei = ii.getItemStat(Wi, ui, "displayName");
              return ei && "object" === typeof ei && "translationKey" in ei ? Ui(ei.translationKey, (0, PR.t)(ei.params, Ol.d.shown)) : "string" === typeof ei ? Ui(ei) : ui
            }, mi.quests.notifications.onShown = ii => {
              "quest" === ii ? Vi.playSound(Wi, "magicAccent1", 1, 1) : "skillLevel" === ii ? Vi.playSound(Wi, "magicAccent1", 1, .6) : "landmark" === ii ? Vi.playSound(Wi, "trumpetFlare", 1, .6) : "npcNote" === ii ? Vi.playSound(Wi, "magicAccent2", .8, 1.1) : "started" === ii ? Vi.playSound(Wi, (0, Pl.d)("bigDrumSwish"), 1, 1) : Vi.playSound(Wi, (0, Pl.d)("rpgHandleSmallLeather"), 1, 1)
            }, mi.forge.onPartSelected = () => {
              Vi.playSound(Wi, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, mi.forge.onOpened = () => {
              ! function(ii) {
                ii.preloadSounds(Zl(4, !0).map((ii => ii.sound)))
              }(ii)
            }, mi.forge.onForgeStarted = (ui, Ui, ei) => function(ii, ui, Ui, ei, Ri) {
              const Wi = [],
                mi = [],
                li = Ui => {
                  const ei = ii.playSound(ui, Ui.wD ? (0, Pl.d)(Ui.sound) : Ui.sound, Ui.volume, Ui.rate);
                  ei && (mi.push(ei), void 0 !== Ui.cutAfter && Wi.push(setTimeout((() => {
                    ei.fade(ei.getVolume(), 0, 300)
                  }), Ui.cutAfter)))
                };
              for (const Gi of Zl(Ui, ei)) Ri ? Wi.push(setTimeout((() => {
                li(Gi)
              }), Math.max(0, Gi.beat - Gi.lead / Gi.rate))) : Gi.beat !== cU && "magicAccent2" !== Gi.sound && "trumpetFlare" !== Gi.sound || li(Gi);
              return () => {
                for (const ii of Wi) clearTimeout(ii);
                for (const ii of mi) ii.fade(ii.getVolume(), 0, 120)
              }
            }(ii, Wi, ui, Ui, ei), mi.smuggler.onBought = () => {
              (0, Tl.b)(Vi, Wi)
            }, mi.compass.register(new Xi(mi.map, !0)), mi.compass.register(new Xi(mi.map, !1)), mi.compass.register(new zi(mi.map)), mi.compass.register(new Yi((() => mi.quests.getSnapshot().compassTarget)));
            for (const Ui of ["enemy", "npc"]) mi.compass.register(new Qi(mi.map, Ui, (ui => ii.checkValid(ui) ? ii.bY(ui) : void 0), (ui => ii.isAlive(ui))))
          },
          onAfterRender: (ii, ui) => {
            const Ui = Vi.checkValid(Wi) ? Vi.bY(Wi) : null;
            mi.navigation.afterRender(Ui, performance.now(), ui), mi.glowtide.afterRender(Ui, ui.cameraHeading), mi.tideCharts.afterRender(Ui), ai.afterRender()
          },
          onClose: () => {
            var ii, ui, Ui, ei, Ri, Wi, vi, Pi, Zi, Xi, Qi, zi, Yi, Ti, qi;
            iu && wi.h.unsubscribe(iu), null === (ii = ni) || void 0 === ii || ii(), Li.dispose(), null === (ui = Hi) || void 0 === ui || ui.dispose(), ai.dispose(), mi.dispose(), null === (Ui = li) || void 0 === Ui || Ui(), null === (ei = Gi) || void 0 === ei || ei(), null === (Ri = Ii) || void 0 === Ri || Ri(), null === (Wi = Si) || void 0 === Wi || Wi(), null === (vi = Di) || void 0 === vi || vi(), null === (Pi = di) || void 0 === Pi || Pi(), null === (Zi = undefined) || void 0 === Zi || Zi(), null === (Xi = si) || void 0 === Xi || Xi(), null === (Qi = Oi) || void 0 === Qi || Qi(), null === (zi = ti) || void 0 === zi || zi(), null === (Yi = gi) || void 0 === Yi || Yi(), null === (Ti = undefined) || void 0 === Ti || Ti(), null === (qi = ki) || void 0 === qi || qi()
          },
          onPlayerChangeBlock: (ii, ui, ei, Ri, li, Gi) => {
            if (ii === Wi && "Air" === Gi) {
              const ii = Vi.getClientOption(Wi, "creative");
              mi.skills.predictBlock([ui, ei, Ri], li, ii);
              const Gi = function(ii, ui) {
                  if ("hub" === ui || "farming_1" === ui || "mining_1" === ui) return !oi.has(ii) || "hub" !== ui && "mining_1" !== ui ? Object.hasOwn(Ki, ii) ? Ki[ii] : void 0 : yi
                }(li, Ui),
                Ii = ("hub" === Ui || "mining_1" === Ui) && (Pi.Zc.some((ii => ii === li)) || Object.hasOwn(Fi, li) || "mining_1" === Ui && "Block of Coal" === li);
              ii || void 0 === Gi && !Ii || Vi.DP(ui, ei, Ri, null !== Gi && void 0 !== Gi ? Gi : yi)
            }
          },
          onPlayerAttackEntity: (ii, ui) => {
            if (ii !== Wi || "Player" !== Vi.getEntityType(ui)) return;
            const [Ui, ei, Ri] = Vi.bY(ui);
            Vi.burstParticlePreset("critical", [Ui, ei + 1, Ri], 10)
          },
          onChangeBlockFail: ii => {
            for (const {
                Be: ui
              }
              of ii) mi.skills.rejectBlock(ui)
          },
          onReceivedMessageFromServer: (ii, ui) => {
            if ("skyblockGatedPortal" === ii) {
              var Ui;
              const [ii, ei] = ui;
              return void(null === (Ui = Ci.get(ii)) || void 0 === Ui || Ui.oS(ei))
            }
            if ("skyblockDailyReward" === ii) return void mi.dailyReward.oS(ui);
            if ("skyblockMailbox" === ii) return void mi.mailbox.oS(ui);
            if ("skyblockPortalTransit" === ii) return void mi.portalTransit.oS(ui);
            if ("skyblockLava" === ii) return void Li.oS(ui);
            if ("skyblockForge" === ii) return void mi.forge.oS(ui);
            if ("skyblockMagmaward" === ii) return void mi.magmaward.oS(ui);
            if ("skyblockGlowtide" === ii) return void mi.glowtide.oS(ui);
            if ("skyblockGlowMeter" === ii) return void mi.glowMeter.oS(ui);
            if ("skyblockHushWait" === ii) return void mi.hushWait.oS(ui);
            if ("skyblockPassage" === ii) {
              const ii = ui;
              return mi.passage.oS(ii), mi.reachLog.receivePassagePhase(ii.passagePhase), ti ??= (0, Ti.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: mi.passage.show
              }), void mi.keepersChair.receivePassage({
                keepersChairPassagePhase: ii.passagePhase,
                keepersChairPassageNextPhase: ii.passageNextPhase,
                keepersChairPassageTurnsInMs: ii.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ii) {
              const ii = ui;
              return mi.tideCharts.oS(ii), void(ii.tideCharts.length > 0 && (gi ??= (0, Ti.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: mi.tideCharts.show
              })))
            }
            if (ii === Ai.C) {
              var ei;
              const {
                hookId: ii,
                waiting: Ui
              } = ui;
              return void ai.hookWaiting(ii, null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.remainingMs) && void 0 !== ei ? ei : null)
            }
            if ("skyblockBiteTell" === ii) return void xi.receiveTell(ui);
            if ("skyblockSmuggler" === ii) return void mi.smuggler.oS(ui);
            if ("skyblockKeepersChair" === ii) return mi.keepersChair.oS(ui), void mi.lampLight.setAtChair(mi.keepersChair.isAtChair());
            if ("skyblockLampLight" === ii) {
              const ii = ui;
              var Ri;
              if (mi.lampLight.oS(ii), ii.lampLightReleasing) Oi ??= (0, Ti.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  mi.lampLight.setRelease(!1)
                }
              });
              else null === (Ri = Oi) || void 0 === Ri || Ri(), Oi = void 0;
              return
            }
            if ("skyblockRegulars" === ii) return void mi.regulars.oS(ui);
            if ("skyblockHiddenWaters" === ii) return void mi.hiddenWaters.oS(ui);
            if ("skyblockReachLog" === ii) return mi.reachLog.oS(ui), void(si ??= (0, Ti.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Xe
              },
              onClick: mi.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ii) {
              for (const [ii, Ui, ei, Ri] of ui) Vi.DP(ii, Ui, ei, Ri);
              return
            }
            if ("skyblockHud" === ii) mi.receiveHud(ui);
            else if ("skyblockMap" === ii) mi.map.oS(ui);
            else if (ii === Mi.e) mi.skills.oS(ui);
            else if (ii === ji && "dialogue" === ui.kind) mi.dialogue.oS(ui);
            else if (ii === ji) mi.quests.oS(ui);
            else if ("skyblockDungeons" === ii) mi.dungeons.oS(ui);
            else if ("sbCollections" === ii) mi.collections.oS(ui);
            else if ("skyblockQuestGraph" === ii) mi.questGraph.oS(ui);
            else {
              if ("skyblockAutographs" !== ii) return;
              mi.autographs.oS(ui)
            }
            if (!Gi && mi.map.getSnapshot().enabled) {
              const ii = (0, Ti.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: mi.map.show
                }),
                ui = (0, Ji.D)(mi.map.show);
              Gi = () => {
                ii(), ui()
              }
            }!Ii && mi.skills.getSnapshot().enabled && (Ii = (0, Ti.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: mi.skills.show
            })), !di && mi.collections.getSnapshot().enabled && (di = (0, Ti.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: mi.collections.show
            })), !Si && mi.quests.getSnapshot().enabled && (Si = (0, Ti.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: mi.quests.show
            })), !ki && mi.autographs.getSnapshot().enabled && (ki = (0, Ti.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: mi.autographs.show
            }));
            const Wi = mi.dungeons.getSnapshot().enabled;
            var vi;
            (Ii || Si || Wi) && Zi !== Wi && (Zi = Wi, null === (vi = Di) || void 0 === vi || vi(), Di = (0, Ti.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: fl
              },
              disabled: !Wi,
              panel: !0,
              onClick: mi.dungeons.show
            }));
            li || (li = (0, Ji.J)((0, qi.createElement)(vl, {
              controller: mi
            }), {
              content: (0, qi.createElement)(Sl, {
                controller: mi
              }),
              onClose: mi.close
            }))
          },
          xS: () => {
            var ii;
            for (const ui of Ci.values()) ui.xS();
            Li.xS(), null === (ii = Hi) || void 0 === ii || ii.xS(), mi.skills.xS(), mi.quests.xS(), mi.dailyReward.xS(), mi.mailbox.xS(), mi.map.xS()
          }
        }
      }
  },
  65962: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      f: () => Ri
    });
    var ei = Ui(171);
    const Ri = (0, ei.zb)([0, 0, -1]),
      Wi = [{
        name: "S",
        bearing: (0, ei.zb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, ei.zb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Ri
      }, {
        name: "W",
        bearing: (0, ei.zb)([1, 0, 0])
      }]
  },
  65490: (ii, ui, Ui) => {
    function ei(ii, ui, Ui) {
      const ei = new Set,
        Ri = new ResizeObserver(Ui),
        Wi = () => {
          const ui = new Set(document.querySelectorAll(ii));
          let Wi = !1;
          for (const ii of ei) ui.has(ii) || (Ri.unobserve(ii), ei.delete(ii), Wi = !0);
          for (const ii of ui) ei.has(ii) || (Ri.observe(ii), mi.observe(ii, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), ei.add(ii));
          Wi && Ui()
        },
        mi = new MutationObserver((ui => {
          ui.some((ii => "attributes" === ii.type)) && Ui(), ui.some((ui => function(ii, ui, Ui) {
            if ("childList" !== ii.type) return !1;
            for (const ei of ii.addedNodes)
              if (ei instanceof Element && (ei.matches(ui) || ei.querySelector(ui))) return !0;
            for (const ei of ii.removedNodes)
              if (ei instanceof Element)
                for (const ii of Ui)
                  if (ei.contains(ii)) return !0;
            return !1
          }(ui, ii, ei))) && Wi()
        }));
      mi.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const li of ui) Ri.observe(li);
      return window.addEventListener("resize", Ui), Wi(), Ui(), () => {
        Ri.disconnect(), mi.disconnect(), window.removeEventListener("resize", Ui)
      }
    }
    Ui.d(ui, {
      d: () => ei
    })
  },
  65967: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      f: () => Wi
    });
    var ei = Ui(65962);

    function Ri(ii, ui, Ui) {
      return [100 * (Ui.mapMaxX - ii) / (Ui.mapMaxX - Ui.mapMinX), 100 * (ui - Ui.mapMinZ) / (Ui.mapMaxZ - Ui.mapMinZ)]
    }

    function Wi(ii, ui, Ui, Wi) {
      const [mi, li] = Ri(ii, ui, Wi), Gi = ei.f - Ui;
      return {
        rotation: Gi,
        transform: `rotate(${Gi}rad) translate(-${mi}%, -${li}%)`
      }
    }
  },
  13405: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      h: () => Gi
    });
    var ei = Ui(22),
      Ri = Ui(1771),
      Wi = Ui(121);
    const mi = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function li() {
      return (0, Wi.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gi = new class {
      constructor(ii) {
        this.deps = ii, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ii, ui) {
        var Ui;
        if (!this.deps.enabled()) return;
        const ei = mi[ii],
          Ri = null !== ui && void 0 !== ui ? ui : ei.pattern;
        if (null === Ri) return void console.warn("No vibration pattern for", ii);
        const Wi = this.deps.now();
        Wi - this.lastAnyAt < 40 && ei.priority < this.playingPriority || Wi - (null !== (Ui = this.lastAt.get(ii)) && void 0 !== Ui ? Ui : -1 / 0) < ei.minGapMs || Wi < this.playingUntil && ei.priority < this.playingPriority || (this.lastAt.set(ii, Wi), this.lastAnyAt = Wi, this.playingUntil = Wi + Ri.reduce(((ii, ui) => ii + ui), 0), this.playingPriority = ei.priority, this.deps.vibrate(Ri))
      }
    }({
      vibrate: ii => {
        navigator.vibrate([...ii])
      },
      now: () => performance.now(),
      enabled: () => li() && ei.c.get("isTouchScreen") && ei.c.get("clientEscMenuOptions").vibration && !(0, Ri.d)()
    })
  },
  65499: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Zi
    });
    var ei = Ui(914),
      Ri = Ui(54304);
    const Wi = 1.2,
      mi = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        uv: .5,
        Bui: !1
      },
      li = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        uv: .5,
        Bui: !1
      },
      Gi = {
        physicsBodyDimensions: {
          width: ei.e.cD,
          height: ei.e.oD
        },
        hitBoxDimensions: {
          width: ei.e.cD + .4,
          height: ei.e.oD + .6
        },
        eyeHeight: ei.e.oD * ei.e.playerEyeToHeightRatio,
        rideHeight: ei.e.oD - .3,
        uv: .5,
        Bui: !1
      },
      Ii = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        uv: .5,
        Bui: !1
      },
      vi = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        uv: .5,
        Bui: !1
      },
      Si = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        uv: .5,
        Bui: !1
      },
      Pi = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        uv: .5,
        Bui: !1
      },
      Di = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: ei.e.cD,
            height: ei.e.oD
          },
          hitBoxDimensions: {
            width: ei.e.cD + .4,
            height: ei.e.oD + .6
          },
          eyeHeight: ei.e.oD * ei.e.playerEyeToHeightRatio,
          rideHeight: ei.e.oD - .1,
          uv: Ri.e.uv,
          Bui: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          uv: .5,
          Bui: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          uv: .5,
          Bui: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          uv: .5,
          Bui: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          uv: .5,
          Bui: !1
        },
        Camel: {
          modelScale: Wi,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          uv: .5,
          Bui: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          uv: .5,
          Bui: !1
        },
        "Cave Golem": mi,
        "Draugr Zombie": {
          ...Gi,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Gi,
        "Frost Golem": mi,
        "Frost Zombie": {
          ...Gi,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Gi,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: ei.e.cD,
            height: ei.e.oD
          },
          hitBoxDimensions: {
            width: ei.e.cD + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          uv: .5,
          Bui: !1
        },
        Wolf: Ii,
        Bear: vi,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          uv: .5,
          Bui: !1
        },
        Stag: Si,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          uv: .5,
          Bui: !1
        },
        Gorilla: Pi,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          uv: .5,
          Bui: !1
        },
        "Draugr Huntress": Gi,
        "Magma Golem": mi,
        "Spirit Golem": mi,
        "Spirit Wolf": Ii,
        "Spirit Bear": vi,
        "Spirit Stag": Si,
        "Spirit Gorilla": Pi,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          uv: .5,
          Bui: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          uv: .5,
          Bui: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          uv: .5,
          Bui: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: ei.e.cD,
            height: ei.e.oD
          },
          hitBoxDimensions: {
            width: ei.e.cD + .4,
            height: ei.e.oD + .6
          },
          eyeHeight: ei.e.oD * ei.e.playerEyeToHeightRatio,
          rideHeight: ei.e.oD - .1,
          uv: .5,
          Bui: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          uv: .5,
          Bui: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: ei.e.cD,
            height: ei.e.oD
          },
          hitBoxDimensions: {
            width: ei.e.cD + .4,
            height: ei.e.oD + .6
          },
          eyeHeight: ei.e.oD * ei.e.playerEyeToHeightRatio,
          rideHeight: ei.e.oD - .1,
          uv: .5,
          Bui: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          uv: .5,
          Bui: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          uv: .5,
          Bui: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          uv: .5,
          Bui: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          uv: .5,
          Bui: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          uv: .5,
          Bui: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          uv: .5,
          Bui: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          uv: .5,
          Bui: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          uv: .5,
          Bui: !1
        },
        Zombie: {
          ...Gi,
          defaultPose: "zombie"
        },
        Skeleton: Gi,
        Mummy: {
          ...Gi,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          uv: .5,
          Bui: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          uv: .5,
          Bui: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          uv: .5,
          Bui: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          uv: .5,
          Bui: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          uv: .5,
          Bui: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          uv: .5,
          Bui: !1
        },
        "Iron Guardian": li,
        "Gold Guardian": li,
        "Diamond Guardian": li,
        "Moonstone Guardian": li,
        "Iron Goofy Golem": li,
        "Gold Goofy Golem": li,
        "Diamond Goofy Golem": li,
        "Moonstone Goofy Golem": li,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          uv: .5,
          Bui: !1
        }
      };

    function Zi(ii) {
      return Di[ii]
    }
  },
  10161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  13656: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      e: () => ei
    });
    const ei = "skyblockSkills",
      Ri = "skills_test_gym"
  },
  65988: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  65991: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  65995: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66e3: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66004: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66011: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66017: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66020: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66022: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66028: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66036: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66042: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66048: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66056: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);