export const id = 33;
export const ids = [33, 70];
export const modules = {
  66426: (mm, xm, Qm) => {
    var am = {
      "./combat_1.png": 66431,
      "./dungeon_crumbling_crypt.png": 66435,
      "./dungeon_frozen_hollow.png": 66444,
      "./dungeon_wildwood_grove.png": 66450,
      "./dungeons.png": 66452,
      "./farming_1.png": 66460,
      "./fishing_1.png": 66463,
      "./hub.png": 66472,
      "./island.png": 66479,
      "./mining_1.png": 66488,
      "./mining_1_bridge.png": 66490,
      "./mining_1_gallery.png": 66498,
      "./mining_1_hollow.png": 66500,
      "./mining_1_village.png": 66509
    };

    function Xm(mm) {
      var xm = Om(mm);
      return Qm(xm)
    }

    function Om(mm) {
      if (!Qm.o(am, mm)) {
        var xm = new Error("Cannot find module '" + mm + "'");
        throw xm.code = "MODULE_NOT_FOUND", xm
      }
      return am[mm]
    }
    Xm.keys = function() {
      return Object.keys(am)
    }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 66426
  },
  8570: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm,
      g: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(1469),
      gm = Qm(8578),
      Ym = Qm(2653),
      cm = Qm(5067),
      Km = Qm(8583),
      ym = Qm(1375);
    const em = new WeakMap;
    let Fm = 0;

    function bm(mm) {
      let xm = em.get(mm);
      return void 0 === xm && (xm = Fm++, em.set(mm, xm)), xm
    }

    function Vm(mm) {
      let {
        piece: xm
      } = mm;
      return "space" === xm.kind ? (0, ym.jsx)(ym.Fragment, {
        children: xm.text
      }) : (0, ym.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${xm.delayMs}ms`
        },
        children: (0, ym.jsx)(gm.b, {
          text: "icon" === xm.kind ? `[[${xm.icon}]]` : xm.text
        })
      })
    }

    function Dm(mm) {
      let {
        display: xm
      } = mm;
      const {
        selectedLanguage: Qm
      } = (0, nm.A)(), am = (0, Om.useMemo)((() => (0, Km.e)((0, Km.i)(xm).plan.pieces)), [xm, Qm.code]);
      return (0, ym.jsxs)("div", {
        className: Xm()("Dialogue", {
          DialogueAnimateIn: !1 !== xm.animateIn
        }),
        children: [xm.speakerName && (0, ym.jsx)(Ym.b, {
          text: xm.speakerName,
          className: "DialogueSpeaker"
        }), (0, ym.jsx)("p", {
          className: "DialogueLine",
          children: am.map(((mm, xm) => 1 === mm.length && "space" === mm[0].kind ? mm[0].text : (0, ym.jsx)("span", {
            className: "DialogueGlue",
            children: mm.map(((mm, xm) => (0, ym.jsx)(Vm, {
              piece: mm
            }, xm)))
          }, xm)))
        })]
      })
    }
    const um = (0, Om.memo)((function() {
      const mm = (0, cm.j)("dialogue");
      return (0, ym.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: mm && (0, ym.jsx)(Dm, {
          display: mm
        }, bm(mm))
      })
    }))
  },
  8578: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    var am = Qm(54),
      Xm = Qm(454),
      Om = Qm(2873),
      nm = Qm(1375);

    function gm(mm) {
      let {
        text: xm
      } = mm;
      const Qm = [];
      let gm = "";
      return (0, Xm.Nc)(xm).forEach(((mm, xm) => {
        if ("string" === typeof mm || !(0, Om.g)(mm.icon)) return void(gm += "string" === typeof mm ? mm : mm.icon);
        const Xm = Math.max(0, gm.trimEnd().search(/\S{1,12}$/));
        Qm.push((0, nm.jsxs)(am.Fragment, {
          children: [gm.slice(0, Xm), (0, nm.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [gm.slice(Xm), (0, nm.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": mm.icon,
              children: (0, nm.jsx)(Om.d, {
                itemName: mm.icon,
                amount: 0
              })
            })]
          })]
        }, xm)), gm = ""
      })), Qm.push(gm), (0, nm.jsx)(nm.Fragment, {
        children: Qm
      })
    }
  },
  66164: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am
    });
    class am {
      constructor(mm, xm, Qm) {
        this.LK = mm, this.beforeOpen = xm, this.afterClose = Qm, this.open = !1, this.UF = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.UF && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(mm) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(mm)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.UF = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.UF || (this.snapshot = this.buildSnapshot(), this.LK(this.snapshot))
      }
    }
  },
  65804: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      SkyblockEntityFacing: () => gm,
      needsSkyblockEntityFacing: () => nm
    });
    var am = Qm(438),
      Xm = Qm(4797),
      Om = Qm(54650);

    function nm(mm, xm) {
      if (mm.metaInfo === am.b || "Iron Guardian" === mm.type || "Gold Guardian" === mm.type) return !0;
      if ("Pig" === mm.type) return "sitting" === mm.pose;
      if ("Person" !== mm.meshKind || void 0 === mm.meshOpts) return !1;
      let Qm = null === xm || void 0 === xm ? void 0 : xm.get(mm.meshOpts);
      if (void 0 === Qm) {
        var Om, nm;
        const am = (0, Xm.e)(mm);
        Qm = !1, "pig_napoleon" === (null === am || void 0 === am || null === (Om = am.opts.textures) || void 0 === Om ? void 0 : Om.head) ? Qm = !0 : "npc_pig_head" === (null === am || void 0 === am || null === (nm = am.opts.textures) || void 0 === nm ? void 0 : nm.head) && (Qm = "sitting" === am.opts.pose || "sitting"), xm && (xm.size >= 256 && xm.clear(), xm.set(mm.meshOpts, Qm))
      }
      return "sitting" === Qm ? "sitting" === mm.pose : Qm
    }(0, Om.f)("skyblock", ((mm, xm) => {
      xm.setFacingTolerance(nm(mm) ? 0 : null)
    }));
    class gm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = mm, this.alsoVisit = xm, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = mm => {
          var xm;
          const Qm = this.api.getEntityInfo(mm);
          Qm && (nm(Qm, this.meshFacingCache) && (this.api.setFacingTolerance(mm, 0), this.nextFacing.add(mm)), null === (xm = this.alsoVisit) || void 0 === xm || xm.call(this, mm, Qm))
        }
      }
      Py() {
        const {
          api: mm
        } = this, xm = this.nextFacing;
        mm.forEachEntity(this.visit);
        for (const Qm of this.facing) xm.has(Qm) || mm.setFacingTolerance(Qm, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = xm
      }
      dispose() {
        for (const mm of this.facing) this.api.setFacingTolerance(mm, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66420: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Lg
    });
    var am = Qm(45703);
    const Xm = "island";
    var Om = Qm(66406);

    function nm(mm, xm, Qm) {
      const am = "local" === xm,
        nm = mm.background,
        Ym = xm => nm ? (0, Om.c)(xm[0] - mm.mapOrigin[0], xm[2] - mm.mapOrigin[2], nm.bounds) : [50, 50],
        cm = (mm.insideDungeon ? [] : mm.landmarks).map((mm => {
          var xm, am;
          return {
            id: mm.id,
            name: Qm(mm.visited && mm.nameKey ? null !== (xm = mm.mapLabelKey) && void 0 !== xm ? xm : mm.nameKey : "skyblockGame:mapUnknown"),
            icon: mm.visited && null !== (am = mm.icon) && void 0 !== am ? am : "unknown",
            visited: mm.visited,
            current: !1,
            position: Ym(mm.position),
            travelKind: "landmark",
            travelId: mm.id
          }
        })),
        Km = mm.zones.map((xm => {
          var am;
          return {
            id: xm.id,
            name: Qm(xm.visited && xm.nameKey ? xm.nameKey : "skyblockGame:mapUnknown"),
            icon: xm.visited && null !== (am = xm.icon) && void 0 !== am ? am : "unknown",
            visited: xm.visited,
            current: xm.id === mm.zoneId,
            position: xm.position,
            thumbnail: xm.visited ? xm.id : void 0,
            travelKind: "zone",
            travelId: xm.id
          }
        })),
        ym = mm.insideDungeon || !nm ? [] : mm.portals.map((mm => {
          var xm;
          return {
            id: mm.id,
            name: Qm(null !== (xm = mm.nameKey) && void 0 !== xm ? xm : "skyblockGame:mapUnknown"),
            icon: mm.visited ? "dungeons" === mm.destination ? "portal_orange" : "portal" : "unknown",
            visited: mm.visited,
            current: !1,
            position: Ym(mm.position),
            colour: mm.colour,
            travelKind: "zone",
            travelId: mm.destination
          }
        })),
        em = am ? cm : Km,
        Fm = em.filter((mm => mm.visited)).length,
        bm = nm ? (nm.bounds.mapMaxX - nm.bounds.mapMinX) / (nm.bounds.mapMaxZ - nm.bounds.mapMinZ) : 2,
        Vm = nm ? JSON.stringify([nm.bounds, mm.mapOrigin]) : "";
      return {
        local: am,
        points: em,
        portals: am ? ym : [],
        progress: em.length ? Qm("skyblockGame:mapDiscovered", {
          current: String(Fm),
          total: String(em.length)
        }) : null,
        percent: em.length ? 100 * Fm / em.length : 0,
        canTravel: [...em, ...am ? ym : []].some((mm => mm.visited && !mm.current)),
        noLandmarks: am && !mm.insideDungeon && 0 === cm.length,
        background: nm ? {
          imageKey: nm.imageKey,
          fallbackImageKey: mm.zoneId,
          geometryKey: Vm,
          label: Qm(nm.labelKey),
          colour: nm.backgroundColour,
          ratio: bm
        } : null,
        connections: gm(mm.zones),
        minimap: nm ? {
          imageKey: nm.imageKey,
          fallbackImageKey: mm.zoneId,
          geometryKey: Vm,
          label: Qm(nm.labelKey),
          colour: nm.backgroundColour,
          caption: Qm(mm.zoneId === Xm ? "skyblockGame:zoneIsland" : nm.labelKey),
          width: (nm.bounds.mapMaxX - nm.bounds.mapMinX) / nm.minimapSpan * 100 + "%",
          height: (nm.bounds.mapMaxZ - nm.bounds.mapMinZ) / nm.minimapSpan * 100 + "%",
          markers: [...cm, ...ym]
        } : null
      }
    }

    function gm(mm) {
      const xm = new Set;
      return mm.flatMap((Qm => Qm.connections.flatMap((am => {
        const Xm = mm.find((mm => mm.id === am)),
          Om = [Qm.id, am].sort().join("|");
        return !Xm || xm.has(Om) ? [] : (xm.add(Om), [{
          id: `${Qm.id}-${am}`,
          start: Qm.position,
          end: Xm.position,
          explored: Qm.visited && Xm.visited
        }])
      }))))
    }
    var Ym = Qm(66164);
    class cm extends Ym.d {}
    const Km = "skyblockMapView";
    class ym extends cm {
      constructor(mm, xm, Qm) {
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(mm, Xm, Om), this.requestTravel = xm, this.translate = Qm, this.now = nm, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = mm => {
          this.tab = mm, this.feedbackKey = "", this.emit()
        }, this.travel = (mm, xm) => {
          if (!this.map || this.pending || this.UF) return;
          const Qm = ("zone" === mm ? this.map.zones : this.map.landmarks).find((mm => mm.id === xm));
          if (Qm) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Qm && !Qm.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Qm.visited)
              if ("zone" === mm && xm === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Qm = ++this.nextRequestId;
                this.pending = {
                  requestId: Qm,
                  expiresAt: this.now() + am.e
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: mm,
                  mapTravelTargetId: xm,
                  mapTravelRequestId: Qm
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
      setTranslator(mm) {
        this.translate = mm, this.emit()
      }
      Dy(mm) {
        var xm;
        if (!this.UF)
          if ("entities" !== mm.kind)
            if ("open" !== mm.kind) {
              var Qm, am;
              if ("snapshot" === mm.kind)(null === (Qm = mm.snapshot) || void 0 === Qm ? void 0 : Qm.zoneId) !== (null === (am = this.map) || void 0 === am ? void 0 : am.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = mm.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === mm.kind) {
                var Xm;
                mm.requestId === (null === (Xm = this.pending) || void 0 === Xm ? void 0 : Xm.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (mm.requestId === (null === (xm = this.pending) || void 0 === xm ? void 0 : xm.requestId)) {
                var Om;
                this.pending = null, this.feedbackKey = null !== (Om = mm.errorKey) && void 0 !== Om ? Om : "", null === mm.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = mm.entities
      }
      Py() {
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
          presentation: this.map ? nm(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var em = Qm(135);
    const Fm = 67.5 * Math.PI / 180;

    function bm(mm, xm) {
      const Qm = Math.abs(mm);
      if (Qm > Fm || !xm) return null;
      const {
        half: am,
        pixelsPerTan: Xm,
        knee: Om,
        kneeDistance: nm,
        span: gm,
        bend: Ym
      } = xm;
      let cm;
      if (Qm <= Om) cm = Xm * Math.tan(Qm);
      else {
        const mm = (Qm - Om) / gm;
        cm = nm + (am - nm) * (1 + Ym) * mm / (1 + Ym * mm)
      }
      return 50 + Math.sign(mm) * cm * 50 / am
    }
    class Vm {
      constructor(mm, xm) {
        this.map = mm, this.visited = xm, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = xm ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const mm = this.map.getSnapshot().map;
        return !mm || mm.insideDungeon ? [] : mm.landmarks.filter((mm => mm.visited === this.visited)).map((mm => {
          var xm, Qm;
          return {
            id: `landmark:${mm.id}`,
            position: mm.position,
            icon: null !== (xm = mm.icon) && void 0 !== xm ? xm : "unknown",
            nameKey: null !== (Qm = mm.nameKey) && void 0 !== Qm ? Qm : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Dm {
      constructor(mm, xm, Qm, am) {
        this.map = mm, this.kind = xm, this.position = Qm, this.alive = am, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = xm, this.range = "enemy" === xm ? 48 : 64, this.limit = 12
      }
      gJ(mm) {
        if ("enemy" !== this.kind || this.alive(mm.Tm)) return this.position(mm.Tm)
      }
      getPoints() {
        const mm = [];
        for (const am of this.map.getEntities()) {
          if (am.kind !== this.kind || "enemy" === this.kind && !this.alive(am.compassEntityId)) continue;
          const Xm = this.position(am.compassEntityId);
          var xm, Qm;
          if (Xm) mm.push({
            id: `${this.kind}:${am.compassEntityId}`,
            Tm: am.compassEntityId,
            kind: this.kind,
            icon: null !== (xm = am.icon) && void 0 !== xm ? xm : am.npcSkin ? `npc_${am.npcSkin}` : this.kind,
            displayName: am.displayName,
            position: Xm,
            nameKey: null !== (Qm = am.nameKey) && void 0 !== Qm ? Qm : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return mm
      }
    }
    class um {
      constructor(mm) {
        this.map = mm, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const mm = this.map.getSnapshot().map;
        return !mm || mm.insideDungeon ? [] : mm.portals.map((mm => {
          var xm;
          return {
            id: "portal:" + mm.id,
            kind: "portal",
            position: mm.position,
            nameKey: null !== (xm = mm.nameKey) && void 0 !== xm ? xm : "skyblockGame:compassUnvisitedZone",
            icon: mm.visited ? "dungeons" === mm.destination ? "portal_orange" : "portal" : "unknown",
            colour: mm.colour
          }
        }))
      }
    }
    class Pm {
      constructor(mm) {
        this.target = mm, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const mm = this.target();
        return mm ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: mm.position,
          nameKey: mm.nameKey
        }] : []
      }
    }

    function tm(mm, xm, Qm) {
      return em.c.computeShortestRotation(Qm, (0, em.kb)([mm[0] - xm[0], 0, mm[2] - xm[2]]))
    }

    function Jm(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.position,
        Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tm(am, xm, Qm);
      return {
        ...mm,
        position: am,
        offset: Xm,
        distance: Math.hypot(am[0] - xm[0], am[1] - xm[1], am[2] - xm[2])
      }
    }
    let Am;

    function Zm(mm, xm) {
      var Qm;
      return (null === (Qm = Am) || void 0 === Qm ? void 0 : Qm.locale) !== xm && (Am = {
        locale: xm,
        near: new Intl.NumberFormat(xm, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(xm, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (mm < 10 ? Am.near : Am.far).format(mm)
    }
    class km {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(mm) {
        return this.providers.set(mm.id, mm), this.refreshAt = 0, () => {
          this.providers.get(mm.id) === mm && (this.providers.delete(mm.id), this.refreshAt = 0)
        }
      }
      frame(mm, xm, Qm) {
        if (Qm >= this.refreshAt) {
          this.refreshAt = Qm + 200, this.candidates = [];
          for (const xm of this.providers.values()) {
            if (!xm.enabled) continue;
            const Qm = xm.getPoints().map((xm => {
              const Qm = xm.position;
              return {
                point: xm,
                distance: Math.hypot(Qm[0] - mm[0], Qm[1] - mm[1], Qm[2] - mm[2])
              }
            })).filter((mm => mm.distance <= xm.range)).sort(((mm, xm) => mm.distance - xm.distance)).slice(0, xm.limit);
            for (const {
                point: mm
              }
              of Qm) this.candidates.push({
              provider: xm,
              point: mm
            })
          }
        }
        const am = [];
        for (const {
            point: Xm,
            provider: Om
          }
          of this.candidates) {
          if (!Om.enabled) continue;
          const Qm = Om.gJ ? Om.gJ(Xm) : Xm.position;
          if (!Qm) continue;
          const nm = tm(Qm, mm, xm);
          Math.abs(nm) <= Fm && am.push(Jm(Xm, mm, xm, Qm, nm))
        }
        return am
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var om = Qm(5102),
      Sm = Qm(54);
    const Tm = [{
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
      rm = Tm.length;

    function dm(mm) {
      return mm >= rm ? 1 : mm + 1
    }
    const sm = "skyblockQuests",
      Gm = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      fm = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function hm(mm) {
      let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Qm = Math.max(0, Math.floor(mm)),
        am = Math.floor(Qm % 1e3 / 100),
        Xm = Math.floor(Qm / 1e3),
        Om = Xm % 60,
        nm = Math.floor(Xm / 60),
        gm = nm % 60,
        Ym = Math.floor(nm / 60),
        cm = mm => mm < 10 ? `0${mm}` : String(mm),
        Km = xm ? `.${am}` : "";
      return Ym > 0 ? `${Ym}:${cm(gm)}:${cm(Om)}${Km}` : `${gm}:${cm(Om)}${Km}`
    }
    const Um = "skyblockDevQuests",
      Nm = "none",
      wm = {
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
      Im = "Compressed Messy Stone",
      Em = {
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
      Bm = ["Stone", "Diorite", "Andesite", "Granite"],
      pm = new Set(Bm),
      lm = (Object.keys(Em), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Mm = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function im(mm, xm) {
      const Qm = Math.floor(5 * mm / (2 * xm + 1));
      return Math.min(4, Math.max(0, Qm))
    }
    var Wm = Qm(729);
    var jm = Qm(13949);
    var qm = Qm(65767),
      zm = Qm(65763),
      Lm = Qm(5094),
      Cm = Qm(23),
      Rm = Qm(13700);
    const Hm = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      mx = 1e3;

    function xx(mm) {
      return Math.max(0, mm)
    }

    function Qx(mm) {
      return 1 + .01 * xx(mm)
    }

    function ax(mm) {
      return 1 + .005 * xx(mm)
    }

    function Xx(mm) {
      return 1 + .005 * xx(mm)
    }

    function Ox(mm) {
      return .01 * xx(mm)
    }

    function nx(mm) {
      return 150 / (150 + xx(mm))
    }

    function gx(mm) {
      return 1 + .002 * xx(mm)
    }

    function Yx(mm) {
      return Math.round(10 * mm) / 10
    }

    function vx(mm, xm) {
      switch (mm) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Yx(100 * (ax(xm) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Yx(100 * (Qx(xm) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Yx(100 * (Xx(xm) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Yx(100 * Ox(xm))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Yx(100 * (1 - nx(xm)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Yx(100 * (gx(xm) - 1))
          }
      }
    }

    function cx(mm) {
      return "farming" === mm ? 200 : 100
    }

    function Kx(mm, xm) {
      if (!Number.isSafeInteger(mm) || mm < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Qm = cx(xm),
        am = mm => function(mm, xm) {
          return cx(mm) * xm * (xm + 1) / 2
        }(xm, mm);
      let Xm = Math.min(mx, Math.floor((Math.sqrt(8 * mm / Qm + 1) - 1) / 2));
      return Xm < mx && am(Xm + 1) <= mm ? Xm++ : am(Xm) > mm && Xm--, {
        totalXp: mm,
        level: Xm,
        xpIntoLevel: mm - am(Xm),
        xpForNextLevel: Xm === mx ? null : Qm * (Xm + 1)
      }
    }
    const yx = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function ex(mm) {
      return yx.has(mm)
    }
    const Fx = new Set(em.ab);

    function bx(mm) {
      return Fx.has(mm)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Vx = {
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
      Dx = {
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
      ux = {
        ...Dx,
        ...Object.fromEntries(Object.entries(lm).map((mm => {
          let [xm, Qm] = mm;
          return [xm, 9 * Dx[Qm]]
        })))
      },
      Px = {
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
      tx = {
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
    const Jx = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Ax = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Zx(mm) {
      return `rgb(${Ax[mm].join(", ")})`
    }

    function kx(mm, xm, Qm) {
      if (!Qm) return mm(xm);
      const am = {};
      for (const [Xm, Om] of Object.entries(Qm)) am[Xm] = "string" === typeof Om ? Om : mm(Om.translationKey);
      return mm(xm, am)
    }
    class ox {
      constructor(mm, xm) {
        this.now = mm, this.getJournal = xm, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(mm) {
        const xm = Sx(mm);
        if (xm) this.pending.push(mm);
        else {
          const xm = this.pending.findIndex(Sx);
          this.pending.splice(-1 === xm ? this.pending.length : xm, 0, mm)
        }
        return (null === this.current || null !== this.followUp && !xm) && (this.advance(), !0)
      }
      setHeld(mm) {
        return this.held = mm, !mm && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Py() {
        const mm = this.getJournal(),
          xm = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === xm ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === xm || void 0 === xm ? void 0 : xm.kind) && mm && mm.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === xm || void 0 === xm ? void 0 : xm.kind)) {
          const mm = this.findFollowUp(this.current);
          if ("step" !== (null === mm || void 0 === mm ? void 0 : mm.kind) || mm.questId !== xm.questId || mm.step.id !== xm.step.id) return this.showFollowUp(mm, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(mm, xm, Qm) {
        var am, Xm, Om, nm;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, mm, Qm);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, mm);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, mm, xm);
        const {
          questCompletionKind: gm,
          questCompletionNameKey: Ym
        } = this.current, cm = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Km = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, ym = "step" === (null === (am = this.followUp) || void 0 === am ? void 0 : am.kind) ? this.followUp : null, em = "explore" === (null === (Xm = this.followUp) || void 0 === Xm ? void 0 : Xm.kind);
        let Fm;
        return Fm = em ? mm("skyblockGame:questExploreTitle") : null !== ym ? "quest" === gm ? mm("skyblockGame:questNextQuestTitle", {
          quest: mm(ym.questNameKey)
        }) : mm("skyblockGame:questNextStepTitle") : mm("started" === gm ? "skyblockGame:questStartedTitle" : "quest" === gm ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? gm : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Fm,
          name: em ? xm("skyblockGame:questExploreName") : null !== ym ? kx(xm, ym.step.nameKey, ym.step.nameParams) : kx(xm, Ym, cm),
          description: em ? xm("skyblockGame:questExploreDescription") : null === ym ? null : kx(xm, ym.step.descriptionKey, ym.step.descriptionParams),
          reward: null === this.followUp && Km > 0 ? xm("skyblockGame:questCoinRewardSuffix", {
            amount: Km.toLocaleString(Qm)
          }) : null,
          iconItem: null !== (Om = null === ym || void 0 === ym ? void 0 : ym.step.questIconItem) && void 0 !== Om ? Om : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== ym && (null === (nm = this.getJournal()) || void 0 === nm ? void 0 : nm.trackedQuestId) === ym.questId ? ym.step.nameKey : null
        }
      }
      getSkillLevelView(mm, xm, Qm) {
        let {
          skill: am,
          beforeLevel: Xm,
          level: Om
        } = mm;
        const nm = vx(am, Xm),
          gm = vx(am, Om);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: xm(`skyblockGame:${am}`),
          name: xm("skyblockGame:skillLevelUp", {
            to: Om.toLocaleString(Qm)
          }),
          description: nm.percent === gm.percent ? null : xm(`${gm.translationKey}Change`, {
            before: nm.percent.toLocaleString(Qm),
            after: gm.percent.toLocaleString(Qm)
          }),
          reward: null,
          iconItem: Jx[am],
          accent: Zx(am),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(mm, xm) {
        let {
          landmarkNameKey: Qm
        } = mm;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: xm("skyblockGame:landmarkDiscovered"),
          name: xm(Qm),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(mm, xm, Qm) {
        let {
          titleKey: am,
          textKey: Xm,
          params: Om = {},
          nameKeys: nm = {},
          iconItem: gm = null
        } = mm;
        const Ym = {
          ...Om
        };
        for (const [cm, Km] of Object.entries(nm)) Ym[cm] = xm(Km);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: xm(am),
          name: Qm(Xm, Ym),
          description: null,
          reward: null,
          iconItem: gm,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var mm;
        if (null !== this.followUp) return 5600;
        switch (null === (mm = this.current) || void 0 === mm ? void 0 : mm.questCompletionKind) {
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
      showFollowUp(mm, xm) {
        null === mm || this.held ? this.advance() : (this.followUp = mm, this.token++, this.shownAt = this.now(), this.expiresAt = null !== xm && void 0 !== xm ? xm : this.shownAt + this.durationMs())
      }
      findFollowUp(mm) {
        var xm;
        const Qm = this.getJournal();
        if (!Qm || this.hasPendingQuestPopup() || Sx(mm)) return null;
        const am = "started" === mm.questCompletionKind ? Qm.active.some((xm => xm.id === mm.questCompletionQuestId)) : "quest" === mm.questCompletionKind ? Qm.completed.some((xm => xm.id === mm.questCompletionQuestId)) : [...Qm.active, ...Qm.completed].some((xm => xm.id === mm.questCompletionQuestId && xm.subquests.some((xm => xm.id === mm.questCompletionStepId && "completed" === xm.status))));
        if (!am) return null;
        if ("quest" === mm.questCompletionKind && 0 === Qm.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Xm = Qm.active.find((mm => mm.id === Qm.trackedQuestId)),
          Om = null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.subquests.find((mm => "ready" === mm.status))) && void 0 !== xm ? xm : null === Xm || void 0 === Xm ? void 0 : Xm.subquests.find((mm => "active" === mm.status));
        return Om ? {
          kind: "step",
          questId: Xm.id,
          questNameKey: Xm.nameKey,
          step: Om
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((mm => !Sx(mm)))
      }
      advance() {
        var mm;
        this.current = this.held ? null : null !== (mm = this.pending.shift()) && void 0 !== mm ? mm : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Sx(mm) {
      return Tx(mm.questCompletionKind)
    }

    function Tx(mm) {
      return "skillLevel" === mm || "landmark" === mm || "npcNote" === mm
    }
    var rx = Qm(66203),
      dx = Qm(66254);
    const sx = "undefined" !== typeof window && "changed" === new URLSearchParams(window.location.search).get("skyNavWrites");
    class Gx {
      constructor(mm, xm) {
        this.element = mm, this.changedOnly = xm, this.written = new Map
      }
      repeats(mm, xm) {
        return !!this.changedOnly && (this.written.get(mm) === xm || (this.written.set(mm, xm), !1))
      }
      style(mm, xm) {
        this.repeats(mm, xm) || (this.element.style[mm] = xm)
      }
      variable(mm, xm) {
        this.repeats(mm, xm) || this.element.style.setProperty(mm, xm)
      }
      toggleClass(mm, xm) {
        this.repeats(mm, xm) || this.element.classList.toggle(mm, xm)
      }
      hidden(mm) {
        this.repeats("hidden", mm) || this.element.hidden === mm || (this.element.hidden = mm)
      }
      text(mm) {
        this.repeats("text", mm) || this.element.textContent === mm || (this.element.textContent = mm)
      }
      title(mm) {
        this.repeats("title", mm) || this.element.title === mm || (this.element.title = mm)
      }
    }
    var fx = Qm(65977),
      hx = Qm(4808);
    const Ux = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Nx(mm) {
      const xm = new hx.h(mm);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Ux.map((mm => {
          let {
            lobes: Qm,
            amount: am
          } = mm;
          return {
            lobes: Qm[Math.floor(xm.next() * Qm.length)],
            amount: am[0] + xm.next() * (am[1] - am[0]),
            phase: 2 * xm.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function wx(mm) {
      let {
        radius: xm,
        squareness: Qm,
        wobbles: am,
        samples: Xm
      } = mm;
      const Om = [];
      for (let nm = 0; nm < Xm; nm++) {
        const mm = 2 * Math.PI * nm / Xm,
          gm = Math.cos(mm),
          Ym = Math.sin(mm),
          cm = xm * (Math.abs(gm) ** Qm + Math.abs(Ym) ** Qm) ** (-1 / Qm) * am.reduce(((xm, Qm) => {
            let {
              lobes: am,
              amount: Xm,
              phase: Om
            } = Qm;
            return xm + Xm * Math.sin(am * mm + Om)
          }), 1);
        Om.push(`${(50+cm*gm).toFixed(2)} ${(50+cm*Ym).toFixed(2)}`)
      }
      return `M${Om.join("L")}Z`
    }
    var Ix = Qm(3821);
    const Ex = `${Qm(7309).u}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class Bx {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sx;
        this.changedOnly = mm, this.compassSpacing = 1, this.compassSize = {
          trackHalfWidth: 0,
          screenHalfWidth: 0
        }, this.compass = null, this.terrain = null, this.terrainShown = !0, this.stopTerrain = null, this.searchAreaPath = {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.UF = !1, this.mountCompass = mm => {
          var xm;
          if (null === (xm = this.stopLayout) || void 0 === xm || xm.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !mm || this.UF) return;
          const Qm = mm.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: this.part(mm),
            track: Qm,
            label: this.part(mm.querySelector(".SkyblockCompassLabel"))
          }, Qm.replaceChildren();
          for (let Xm = 0; Xm < 4; Xm++) {
            const mm = document.createElement("span");
            mm.className = "SkyblockCompassCardinal", Qm.appendChild(mm), this.cardinals.push(this.part(mm))
          }
          const am = (0, fx.b)(Ex, [mm], this.layout);
          this.stopLayout = () => {
            am(), Qm.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = mm => {
          var xm;
          if (null === (xm = this.stopTerrain) || void 0 === xm || xm.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, mm && !this.UF && (this.terrain = this.part(mm), this.changedOnly)) {
            const xm = new ResizeObserver((() => {
              this.terrainShown = mm.offsetWidth > 0, this.render(this.frame)
            }));
            xm.observe(mm), this.stopTerrain = () => {
              xm.disconnect()
            }
          }
          this.render(this.frame)
        }, this.mountMinimapSearchArea = mm => {
          this.mountSearchArea("minimap", mm)
        }, this.mountMapSearchArea = mm => {
          this.mountSearchArea("map", mm)
        }, this.mountPlayer = mm => {
          this.player = mm && !this.UF ? this.part(mm) : null, this.render(this.frame)
        }, this.mountWaypoint = mm => {
          var xm, Qm;
          if (null === (xm = this.stopWaypoint) || void 0 === xm || xm.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !mm || this.UF) return;
          const am = mm.querySelector(".SkyblockQuestWaypointMarker");
          am.replaceChildren((0, dx.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: this.part(mm),
            marker: this.part(am),
            clip: this.part(mm.querySelector(".SkyblockQuestWaypointTextClip")),
            text: this.part(mm.querySelector(".SkyblockQuestWaypointText")),
            label: this.part(mm.querySelector(".SkyblockQuestWaypointLabel")),
            distance: this.part(mm.querySelector(".SkyblockQuestWaypointDistance")),
            hint: this.part(mm.querySelector(".SkyblockQuestWaypointHint"))
          };
          const Xm = () => {
              this.waypointMarkerSize = {
                width: am.offsetWidth,
                height: am.offsetHeight
              }, this.waypointInset = {
                x: am.offsetWidth / 2 + 8,
                top: am.offsetHeight + 8,
                bottom: 8
              }
            },
            Om = new ResizeObserver((() => {
              Xm(), this.render(this.frame)
            }));
          Om.observe(am, {
            box: "border-box"
          });
          const nm = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", nm), null === (Qm = window.visualViewport) || void 0 === Qm || Qm.addEventListener("resize", nm), this.stopWaypoint = () => {
            var mm;
            Om.disconnect(), window.removeEventListener("resize", nm), null === (mm = window.visualViewport) || void 0 === mm || mm.removeEventListener("resize", nm)
          }, nm(), Xm(), this.render(this.frame)
        }, this.mountWaypointOrigin = mm => {
          var xm;
          if (null === (xm = this.stopWaypointOrigin) || void 0 === xm || xm.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = mm && !this.UF ? Number(mm.dataset.notificationToken) : null, mm && !this.UF && !(0, Ix.d)()) {
            const xm = {
              nameKey: mm.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = xm;
            const Qm = () => {
                const Qm = mm.getBoundingClientRect();
                xm.x = (Qm.left + Qm.width / 2) / window.innerWidth * 100, xm.y = (Qm.top + Qm.height / 2) / window.innerHeight * 100
              },
              am = new ResizeObserver(Qm);
            am.observe(mm.parentElement), am.observe(mm), window.addEventListener("resize", Qm), this.stopWaypointOrigin = () => {
              am.disconnect(), window.removeEventListener("resize", Qm)
            }, Qm()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const mm = this.compass.root.element,
            xm = getComputedStyle(mm),
            Qm = getComputedStyle(document.documentElement),
            am = parseFloat(Qm.fontSize),
            Xm = parseFloat(xm.getPropertyValue("--compass-icon-size")) * am,
            Om = "1" === xm.getPropertyValue("--compass-fit-top").trim(),
            nm = Om ? 1 : 8,
            gm = Array.from(document.querySelectorAll(Ex), (mm => {
              var xm;
              return (null !== (xm = mm.querySelector(".MiddleTextTop")) && void 0 !== xm ? xm : mm).getBoundingClientRect()
            })).filter((mm => mm.width > 0 && mm.height > 0));
          let Ym = (parseFloat(Qm.getPropertyValue("--notchTop")) || 0) + nm,
            cm = "";
          if (Om) {
            const xm = window.innerWidth / 2,
              Qm = mm.getBoundingClientRect().height,
              Om = [Ym, ...gm.map((mm => Math.max(Ym, mm.bottom + nm)))].sort(((mm, xm) => mm - xm));
            for (const mm of Om) {
              let Om = xm - 8;
              for (const am of gm) am.bottom + nm <= mm || am.top >= mm + Qm + nm || (Om = Math.min(Om, am.right <= xm ? xm - am.right - 8 : am.left - xm - 8));
              const Km = 2 * Om - Xm;
              if (Km >= 16 * am) {
                cm = `${Km}px`, Ym = mm;
                break
              }
            }
          }
          mm.style.maxWidth !== cm && (mm.style.maxWidth = cm);
          const Km = mm.getBoundingClientRect(),
            ym = this.compassSize.trackHalfWidth;
          if (Km.width > 0) {
            const mm = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: mm.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Xm / mm.width
          }
          if (!cm)
            for (const em of gm) em.right > Km.left - 8 && em.left < Km.right + 8 && (Ym = Math.max(Ym, em.bottom + nm));
          mm.style.top = `${Ym}px`, this.compassSize.trackHalfWidth !== ym && this.render(this.frame)
        }
      }
      part(mm) {
        return new Gx(mm, this.changedOnly)
      }
      mountSearchArea(mm, xm) {
        this.searchAreas[mm] = xm && !this.UF ? this.part(xm) : null, this.render(this.frame)
      }
      render(mm) {
        if (this.UF) return;
        if (this.frame = mm, this.compass && (this.compass.root.hidden(!mm), mm)) {
          const xm = this.compassSize.trackHalfWidth / 50;
          mm.compass.cardinals.forEach(((mm, Qm) => {
            const am = this.cardinals[Qm];
            am.text(mm.name), am.hidden(mm.hidden), mm.hidden || am.style("translate", mm.left * xm + "px")
          }));
          const Qm = ++this.compassFrames;
          mm.compass.markers.forEach(((am, Xm) => {
            var Om;
            let nm = this.markers.get(am.id);
            if (!nm) {
              const mm = document.createElement("span");
              mm.className = "SkyblockCompassMarker", nm = {
                part: this.part(mm),
                icon: "",
                seen: Qm
              }, this.markers.set(am.id, nm), this.compass.track.appendChild(mm)
            }
            nm.seen = Qm;
            const {
              part: gm
            } = nm;
            nm.icon !== am.icon && (nm.icon = am.icon, gm.element.dataset.icon = am.icon, gm.element.replaceChildren((0, dx.c)(am.icon))), gm.style("color", null !== (Om = am.colour) && void 0 !== Om ? Om : ""), gm.style("translate", am.left * xm + "px"), gm.style("zIndex", String(mm.compass.markers.length - Xm)), gm.title(am.name)
          }));
          for (const [mm, am] of this.markers) am.seen !== Qm && (am.part.element.remove(), this.markers.delete(mm));
          this.compass.label.text(mm.compass.label)
        }
        this.terrain && (this.terrain.hidden(!(null !== mm && void 0 !== mm && mm.player)), null !== mm && void 0 !== mm && mm.player && this.terrainShown && (this.terrain.style("transform", (0, Om.f)(mm.player)), this.terrain.variable("--minimap-icon-rotation", -mm.player.rotation + "rad")));
        const xm = null === mm || void 0 === mm ? void 0 : mm.searchArea;
        for (const Qm of [this.terrainShown ? this.searchAreas.minimap : null, this.searchAreas.map])
          if (Qm && (Qm.hidden(!xm), xm)) {
            this.searchAreaPath.seed !== xm.shapeSeed && (this.searchAreaPath = {
              seed: xm.shapeSeed,
              d: wx(Nx(xm.shapeSeed))
            });
            const {
              element: mm
            } = Qm;
            if (mm.dataset.shapeSeed !== xm.shapeSeed) {
              mm.dataset.shapeSeed = xm.shapeSeed;
              for (const xm of mm.querySelectorAll("path")) xm.setAttribute("d", this.searchAreaPath.d)
            }
            Qm.style("left", `${xm.left}%`), Qm.style("top", `${xm.top}%`), Qm.style("width", `${xm.width}%`), Qm.style("height", `${xm.height}%`)
          } if (this.player && (this.player.hidden(!(null !== mm && void 0 !== mm && mm.player) || mm.player.hidden), null !== mm && void 0 !== mm && mm.player && (this.player.style("left", `${mm.player.left}%`), this.player.style("top", `${mm.player.top}%`), this.player.variable("--map-player-rotation", -mm.player.rotation + "rad"))), this.waypoint) {
          const {
            root: xm,
            marker: Qm,
            clip: am,
            text: Xm,
            label: Om,
            distance: nm,
            hint: gm
          } = this.waypoint, Ym = !(null !== mm && void 0 !== mm && mm.waypoint) || null !== mm.waypoint.popupToken && mm.waypoint.popupToken !== this.waypointOriginToken;
          xm.hidden(Ym);
          let cm = 1;
          const Km = this.waypointLaunch;
          if (!Ym && Km && mm.waypoint.nameKey === Km.nameKey) {
            const mm = performance.now();
            Km.startedAt ??= mm, cm = Math.min(1, Math.max(0, (mm - Km.startedAt - 450) / 1e3)), Qm.style("opacity", String(Math.min(1, (mm - Km.startedAt) / 150))), 1 === cm && (this.waypointLaunch = null)
          } else Qm.style("opacity", ""), Km && null !== Km.startedAt && (this.waypointLaunch = null);
          if (xm.toggleClass("Launching", cm < 1), null !== mm && void 0 !== mm && mm.waypoint) {
            const xm = this.waypointInset,
              Ym = "quest_talk" === mm.waypoint.markerIcon ? function(mm, xm, Qm) {
                if (!mm.text || null === mm.blockHeight || 0 === mm.nearness) return mm;
                const am = mm.blockHeight / 100 * Qm.height,
                  Xm = -mm.nearness * (px * am + xm.width / 2),
                  Om = mm.nearness * (lx * am + xm.height / 2);
                return {
                  ...mm,
                  text: {
                    x: mm.text.x + Xm / Qm.width * 100,
                    y: mm.text.y + Om / Qm.height * 100
                  }
                }
              }(mm.waypoint, this.waypointMarkerSize, this.viewport) : mm.waypoint,
              ym = (0, rx.c)(Ym, xm, this.viewport),
              em = cm * cm * (3 - 2 * cm),
              Fm = cm < 1 ? Km.x + (ym.x - Km.x) * em : ym.x,
              bm = cm < 1 ? Km.y + (ym.y - Km.y) * em : ym.y;
            Qm.style("translate", `${Fm}vw ${bm}vh`), am.style("clipPath", `inset(${xm.top}px ${xm.x}px ${xm.bottom}px)`), Xm.hidden(cm < 1 || !mm.waypoint.text), Xm.style("opacity", String(1 - mm.waypoint.nearness)), mm.waypoint.text && Xm.style("translate", `${mm.waypoint.text.x}vw ${mm.waypoint.text.y}vh`), Om.text(mm.waypoint.name), this.markerIcon !== mm.waypoint.markerIcon && (this.markerIcon = mm.waypoint.markerIcon, Qm.element.replaceChildren((0, dx.c)(this.markerIcon))), nm.text(mm.waypoint.distance), gm.hidden(null === mm.waypoint.hint), null !== mm.waypoint.hint && gm.text(mm.waypoint.hint)
          }
        }
      }
      dispose() {
        var mm, xm, Qm;
        this.mountWaypointOrigin(null), this.render(null), null === (mm = this.stopLayout) || void 0 === mm || mm.call(this), this.stopLayout = null, null === (xm = this.stopWaypoint) || void 0 === xm || xm.call(this), this.stopWaypoint = null, this.compass = null, null === (Qm = this.stopTerrain) || void 0 === Qm || Qm.call(this), this.stopTerrain = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.UF = !0
      }
    }
    const px = .55,
      lx = .6;
    var Mx = Qm(66403);
    const ix = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Wx {
      constructor(mm, xm, Qm, am) {
        this.map = mm, this.quests = xm, this.compass = Qm, this.display = new Bx, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.UF = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
          metres: new Map,
          tenths: new Map
        }, this.translate = am
      }
      setTranslator(mm, xm) {
        this.translate = mm, this.locale = xm, this.metresFormat = new Intl.NumberFormat(xm), this.texts.clear(), this.distanceTexts.metres.clear(), this.distanceTexts.tenths.clear()
      }
      translateCached(mm) {
        let xm = this.texts.get(mm);
        return void 0 === xm && (xm = this.translate(mm), this.texts.set(mm, xm)), xm
      }
      distanceText(mm, xm) {
        const Qm = this.distanceTexts[xm],
          am = Math.round("tenths" === xm ? 10 * mm : mm);
        let Xm = Qm.get(am);
        if (void 0 === Xm) {
          Qm.size >= 500 && Qm.clear();
          const Om = "tenths" === xm ? Zm(mm, this.locale) : this.metresFormat.format(am);
          Xm = this.translate("skyblockGame:waypointDistance", {
            distance: Om
          }), Qm.set(am, Xm)
        }
        return Xm
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(mm, xm, Qm) {
        if (this.UF) return;
        if (!mm) return this.snapshot = null, void this.display.render(null);
        const am = this.map.getSnapshot().map,
          Xm = Qm.cameraHeading,
          nm = function(mm) {
            const xm = mm.trackHalfWidth;
            if (xm <= 0) return null;
            const Qm = mm.screenHalfWidth / (mm.tanHalfFovX * Math.max(.5, Math.cos(mm.pitch))),
              am = Math.min(Math.atan(.6 * xm / Qm), .75 * Fm),
              Xm = Qm * Math.tan(am),
              Om = Fm - am;
            return {
              half: xm,
              pixelsPerTan: Qm,
              knee: am,
              kneeDistance: Xm,
              span: Om,
              bend: Math.max(0, Qm * Om / (Math.cos(am) ** 2 * (xm - Xm)) - 1)
            }
          }({
            ...this.display.compassSize,
            tanHalfFovX: Qm.tanHalfFovX,
            pitch: Qm.cameraPitch
          }),
          gm = [];
        if (am)
          for (const Om of this.compass.frame(mm, Xm, xm)) {
            const mm = bm(Om.offset, nm);
            null !== mm && gm.push({
              ...Om,
              left: mm
            })
          }
        const Ym = function(mm, xm) {
            const Qm = [],
              am = mm => "quest" === mm.kind ? mm.distance - 1 : mm.distance,
              Xm = [...mm].sort(((mm, xm) => am(mm) - am(xm) || mm.id.localeCompare(xm.id)));
            for (const Om of Xm) {
              let mm = !1;
              if ("quest" !== Om.kind)
                for (const am of Qm)
                  if (Math.abs(am.left - Om.left) < xm) {
                    mm = !0;
                    break
                  } mm || Qm.push(Om)
            }
            return Qm
          }(gm, this.display.compassSpacing),
          cm = function(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Qm = null;
            for (const am of mm) Math.abs(am.offset) <= xm && (!Qm || am.distance < Qm.distance || am.distance === Qm.distance && Math.abs(am.offset) < Math.abs(Qm.offset)) && (Qm = am);
            return Qm
          }(Ym),
          Km = mm => {
            var xm;
            return null !== (xm = mm.displayName) && void 0 !== xm ? xm : this.translateCached(mm.nameKey)
          },
          ym = {
            compass: {
              markers: Ym.map((mm => ({
                id: mm.id,
                icon: mm.icon,
                colour: mm.colour,
                name: Km(mm),
                left: mm.left
              }))),
              cardinals: Mx.d.map((mm => {
                let {
                  name: xm,
                  bearing: Qm
                } = mm;
                const am = bm(em.c.computeShortestRotation(Xm, Qm), nm);
                return {
                  name: xm,
                  left: null !== am && void 0 !== am ? am : 0,
                  hidden: null === am
                }
              })),
              label: cm ? `${Km(cm)} \xb7 ${this.distanceText(cm.distance,cm.distance<10?"tenths":"metres")}` : ""
            },
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== am && void 0 !== am && am.background) {
          const xm = mm[0] - am.mapOrigin[0],
            Qm = mm[2] - am.mapOrigin[2],
            [nm, gm] = (0, Om.c)(xm, Qm, am.background.bounds);
          ym.player = {
            left: nm,
            top: gm,
            hidden: nm < 0 || gm < 0 || nm > 100 || gm > 100,
            rotation: (0, Om.d)(Xm)
          }
        }
        const {
          waypoint: Vm
        } = this.quests.getSnapshot();
        if ("search" === (null === Vm || void 0 === Vm ? void 0 : Vm.questMarkerIcon) && null !== am && void 0 !== am && am.background) {
          const {
            bounds: mm
          } = am.background, [xm, Qm] = (0, Om.c)(Vm.position[0] - am.mapOrigin[0], Vm.position[2] - am.mapOrigin[2], mm);
          ym.searchArea = {
            left: xm,
            top: Qm,
            width: 6400 / (mm.mapMaxX - mm.mapMinX),
            height: 6400 / (mm.mapMaxZ - mm.mapMinZ),
            shapeSeed: Vm.nameKey
          }
        }
        const Dm = this.quests.getNotificationSnapshot(),
          um = "completion" === (null === Dm || void 0 === Dm ? void 0 : Dm.phase) && !Tx(Dm.kind);
        if (Vm && !um) {
          const {
            position: xm
          } = Vm, am = Math.hypot(xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2]), Xm = "talk" === Vm.questMarkerIcon ? Math.min(1, Math.max(0, (10 - am) / 5)) : 0, Om = Qm.projectWorldPosToViewport(xm), nm = Xm > 0 && Om ? Qm.projectWorldPosToViewport([xm[0], xm[1] - 1, xm[2]]) : null, {
            x: gm,
            y: Ym
          } = null !== Om && void 0 !== Om ? Om : Qm.projectWorldPosToScreenPos(xm);
          ym.waypoint = {
            x: gm,
            y: Ym,
            text: Om,
            nearness: Xm * Xm * (3 - 2 * Xm),
            blockHeight: Om && nm ? nm.y - Om.y : null,
            name: this.translateCached(Vm.nameKey),
            nameKey: Vm.nameKey,
            markerIcon: Vm.questMarkerIcon ? ix[Vm.questMarkerIcon] : "quest",
            popupToken: (null === Dm || void 0 === Dm ? void 0 : Dm.waypointNameKey) === Vm.nameKey ? Dm.token : null,
            distance: this.distanceText(am, "metres"),
            hint: "search" === Vm.questMarkerIcon && Math.hypot(xm[0] - mm[0], xm[2] - mm[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = ym, this.display.render(ym)
      }
      dispose() {
        this.UF = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const jx = "skyblockSkillsView";
    class qx extends cm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Qm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm => mm,
          am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Xm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm => mm;
        super(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = xm, this.translate = Qm, this.locale = am, this.itemName = Xm, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = mm => {
          this.selected = mm, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(mm, xm, Qm) {
        this.translate = mm, xm !== this.locale && (this.numberFormat = new Intl.NumberFormat(xm)), this.locale = xm, this.itemName = Qm, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(mm) {
        let xm = this.skillText.get(mm);
        return xm || (xm = {
          label: this.translate(`skyblockGame:${mm}`),
          description: this.translate(`skyblockGame:${mm}Description`)
        }, this.skillText.set(mm, xm)), xm
      }
      sources(mm) {
        if ("mining" === mm || "fishing" === mm) return this.buildSources(mm);
        let xm = this.sourceText.get(mm);
        return xm || (xm = this.buildSources(mm), this.sourceText.set(mm, xm)), xm
      }
      buildSources(mm) {
        const xm = this.translate;
        return "exploration" === mm ? [xm("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), xm("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === mm ? [xm("skyblockGame:logSource", {
          xp: this.number(Vx["Maple Log"])
        })] : "combat" === mm ? [xm("skyblockGame:creatureKillSource"), xm("skyblockGame:noEnvironmentalXp")] : "farming" === mm ? [xm("skyblockGame:cropSource", {
          xp: this.number(Px["Wheat|FreshlyGrown"])
        }), xm("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), xm("skyblockGame:noYoungCropXp")] : Object.entries("mining" === mm ? ux : tx).map((mm => {
          let [Qm, am] = mm;
          return xm("skyblockGame:itemXpSource", {
            item: this.itemName(Qm),
            xp: this.number(am)
          })
        }))
      }
      number(mm) {
        return this.numberFormat.format(mm)
      }
      benefit(mm, xm) {
        const Qm = vx(mm, xm);
        return this.translate(Qm.translationKey, {
          bonus: this.number(Qm.percent)
        })
      }
      Dy(mm) {
        if (!this.UF) {
          if ("snapshot" === mm.kind) this.progress = mm.progress, this.pending.clear(), this.recent = null;
          else if ("award" === mm.kind && this.progress) {
            const {
              award: xm
            } = mm;
            this.progress = {
              ...this.progress,
              [xm.skill]: xm.after
            };
            for (const [mm, am] of this.pending) am.skill === xm.skill && this.pending.delete(mm);
            const Qm = xm.after.level > xm.before.level;
            this.recordGain(xm.skill, xm.amount, Qm ? ++this.nextLevelUpToken : null), Qm && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: xm.skill,
              beforeLevel: xm.before.level,
              level: xm.after.level
            })
          } else {
            if ("rejectBlock" === mm.kind) return void this.rejectBlock(mm.position);
            if ("open" === mm.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(mm, xm, Qm) {
        if (!this.progress || this.UF || Qm) return;
        const am = function(mm, xm) {
          const Qm = mm.split("|")[0];
          return "Air" === xm || xm === `Barkless ${mm}` ? Object.hasOwn(Vx, Qm) ? {
            skill: "foraging",
            amount: Vx[Qm]
          } : "Air" !== xm ? null : Object.hasOwn(ux, mm) ? {
            skill: "mining",
            amount: ux[mm]
          } : ex(mm) ? {
            skill: "farming",
            amount: 10
          } : bx(mm) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Px, mm) ? {
            skill: "farming",
            amount: Px[mm]
          } : Object.hasOwn(Em, mm) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(xm, "Air");
        if (!am) return;
        const Xm = mm.join(",");
        if (this.pending.has(Xm)) return;
        const Om = this.predictedProgress(am.skill).totalXp + am.amount;
        Number.isSafeInteger(Om) && (this.pending.set(Xm, {
          ...am,
          expires: this.now() + 2e3
        }), this.recordGain(am.skill, 0), this.emit())
      }
      rejectBlock(mm) {
        this.pending.delete(mm.join(",")) && this.emit()
      }
      Py() {
        if (this.UF) return;
        let mm = !1;
        for (const [xm, Qm] of this.pending) Qm.expires <= this.now() && (this.pending.delete(xm), mm = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, mm = !0), mm && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(mm, xm) {
        var Qm, am;
        let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Om = (null === (Qm = this.recent) || void 0 === Qm ? void 0 : Qm.skill) === mm && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          nm = (null === (am = this.recent) || void 0 === am ? void 0 : am.skill) === mm && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: mm,
          confirmed: Om + xm,
          expires: this.now() + 3e3,
          levelUpToken: null !== Xm && void 0 !== Xm ? Xm : nm
        }
      }
      pendingXp(mm) {
        let xm = 0;
        for (const Qm of this.pending.values()) Qm.skill === mm && (xm += Qm.amount);
        return xm
      }
      predictedProgress(mm) {
        const xm = this.progress[mm],
          Qm = this.pendingXp(mm);
        return Qm ? Kx(xm.totalXp + Qm, mm) : xm
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var mm, xm, Qm;
        const am = this.progress ? Hm.map((mm => {
            const xm = this.predictedProgress(mm);
            return {
              ...this.text(mm),
              icon: Jx[mm],
              benefit: this.benefit(mm, xm.level),
              sources: this.sources(mm),
              id: mm,
              selected: mm === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(xm.level)
              }),
              xp: null === xm.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(xm.xpIntoLevel),
                target: this.number(xm.xpForNextLevel)
              }),
              percent: null === xm.xpForNextLevel ? 100 : Math.min(100, xm.xpIntoLevel / xm.xpForNextLevel * 100)
            }
          })) : [],
          Xm = am.find((mm => {
            var xm;
            return mm.id === (null === (xm = this.recent) || void 0 === xm ? void 0 : xm.skill)
          })),
          Om = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: am,
          detail: null !== (mm = am.find((mm => mm.selected))) && void 0 !== mm ? mm : null,
          overallLevel: this.progress ? Hm.reduce(((mm, xm) => mm + this.predictedProgress(xm).level), 0) : null,
          hud: Xm && Om > 0 ? {
            skill: Xm,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Om)
            }),
            levelUpToken: null !== (xm = null === (Qm = this.recent) || void 0 === Qm ? void 0 : Qm.levelUpToken) && void 0 !== xm ? xm : null,
            colour: Zx(Xm.id)
          } : null
        }
      }
    }
    const zx = Math.max(1600, 600, 950) + 400,
      Lx = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Cx = "skyblockQuestsView",
      Rx = "skyblockQuestNotificationView";
    class Hx extends cm {
      constructor(mm, xm, Qm) {
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(mm, Xm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = xm, this.translate = Qm, this.now = Om, this.locale = nm, this.publishNotification = gm, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var mm, xm;
          this.selected = null !== (mm = null === (xm = this.authoritative) || void 0 === xm ? void 0 : xm.trackedQuestId) && void 0 !== mm ? mm : null, this.show()
        }, this.select = mm => {
          this.selected = mm, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const mm = this.snapshot.detail;
          !this.UF && null !== mm && void 0 !== mm && mm.canTrack && (this.trackReplyDeadline = this.now() + am.e, this.requestTracking(mm.id), this.emit())
        }, this.viewDialogue = () => {
          const mm = this.snapshot.detail;
          var xm;
          mm && (null === (xm = this.onViewDialogue) || void 0 === xm || xm.call(this, mm.id))
        }, this.notifications = new ox(Om, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var mm, xm;
        return null !== (mm = null === (xm = this.authoritative) || void 0 === xm ? void 0 : xm.trackedQuestId) && void 0 !== mm ? mm : null
      }
      notify(mm) {
        !this.UF && this.notifications.enqueue(mm) && this.emitNotification()
      }
      setNotificationsHeld(mm) {
        (this.notifications.setHeld(mm) || mm) && this.emitNotification()
      }
      Py() {
        var mm, xm;
        if (this.UF) return;
        this.notifications.Py() && this.emitNotification();
        let Qm = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Qm = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Qm = !0);
        const am = mQ(this.authoritative);
        null !== am && void 0 !== am && null !== (mm = am.questClock) && void 0 !== mm && mm.running && this.clockText(am) !== (null === (xm = this.snapshot.tracked) || void 0 === xm ? void 0 : xm.clock) && (Qm = !0), Qm && this.emit()
      }
      setTranslator(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = mm, this.locale = xm, this.emitNotification(), this.emit()
      }
      Dy(mm) {
        if (!this.UF)
          if ("completion" === mm.kind) this.notify(mm.questCompletion);
          else if ("landmark" === mm.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: mm.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === mm.kind) {
          var xm, Qm, am;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: mm.npcNoteTitleKey,
            textKey: mm.npcNoteTextKey,
            params: null !== (xm = mm.npcNoteParams) && void 0 !== xm ? xm : {},
            nameKeys: null !== (Qm = mm.npcNoteNameKeys) && void 0 !== Qm ? Qm : {},
            iconItem: null !== (am = mm.npcNoteIconItem) && void 0 !== am ? am : null
          })
        } else if ("open" === mm.kind) this.show();
        else if ("guidance" === mm.kind) this.waypoint = mm.waypoint, this.compassTarget = mm.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === mm.kind) {
          this.authoritative = mm.snapshot, this.notifications.Py() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const xm = this.trackedStepPulse;
          this.updateTrackedStepPulse(mm.snapshot), this.emit(), this.trackedStepPulse > xm && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.UF || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var mm;
        return null !== (mm = this.translateWithIcons) && void 0 !== mm ? mm : this.translate
      }
      clockText(mm) {
        const xm = mm.questClock;
        if (!xm) return null;
        const Qm = xm.elapsedMs + (xm.running ? this.now() - this.receivedAt : 0);
        return void 0 === xm.countdownFromMs ? hm(Qm, !1) : hm(1e3 * Math.ceil(Math.max(0, xm.countdownFromMs - Qm) / 1e3), !1)
      }
      updateTrackedStepPulse(mm) {
        var xm, Qm, am;
        const Xm = mQ(mm);
        if (!Xm) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Om = mm => Xm.subquests.filter((xm => mm(xm.status))).map((mm => mm.id)),
          nm = Om((mm => "completed" === mm || "skipped" === mm)),
          gm = Om((mm => "locked" !== mm)),
          Ym = (null === (xm = this.trackedSteps) || void 0 === xm ? void 0 : xm.questId) === Xm.id && Xm.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Ym) {
          const mm = nm.filter((mm => !Ym.finished.has(mm))),
            xm = Om((mm => "active" === mm || "ready" === mm)).filter((mm => !Ym.unlocked.has(mm)));
          mm.length > 0 && this.trackedStepPulse++, (mm.length > 0 || xm.length > 0) && (this.trackedChange = {
            finished: new Set(mm),
            unlocked: new Set(xm),
            expiresAt: this.now() + zx
          })
        } else {
          var cm;
          this.trackedStepPulse = (null === (cm = this.trackedSteps) || void 0 === cm ? void 0 : cm.questId) === Xm.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Xm.id,
          progress: Xm.progress,
          finished: new Set([...null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.finished) && void 0 !== Qm ? Qm : [], ...nm]),
          unlocked: new Set([...null !== (am = null === Ym || void 0 === Ym ? void 0 : Ym.unlocked) && void 0 !== am ? am : [], ...gm])
        }
      }
      entry(mm, xm) {
        var Qm, am;
        const Xm = mm.id === (null === (Qm = this.authoritative) || void 0 === Qm ? void 0 : Qm.trackedQuestId),
          Om = null !== this.trackReplyDeadline,
          nm = this.questTextTranslator(),
          gm = mm.subquests.map((xm => {
            var Qm, am, Om, gm, Ym, cm;
            const Km = null !== (Qm = xm.handInNpcName) && void 0 !== Qm ? Qm : mm.giverName,
              ym = this.translate("skyblockGame:progress", {
                current: xm.progress.toLocaleString(this.locale),
                target: xm.target.toLocaleString(this.locale)
              }),
              em = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Km ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [xm.status],
              Fm = "active" === xm.status || "ready" === xm.status;
            return {
              id: xm.id,
              name: kx(nm, xm.nameKey, xm.nameParams),
              description: kx(nm, xm.descriptionKey, xm.descriptionParams),
              progress: ym,
              status: xm.status,
              statusLabel: em ? this.translate(em, {
                npc: Km
              }) : ym,
              iconItem: Fm && null !== (am = xm.questIconItem) && void 0 !== am ? am : null,
              barPercent: "active" === xm.status && xm.showsProgressBar ? Math.min(100, 100 * xm.progress / xm.target) : null,
              justFinished: Xm && null !== (Om = null === (gm = this.trackedChange) || void 0 === gm ? void 0 : gm.finished.has(xm.id)) && void 0 !== Om && Om,
              justUnlocked: Xm && null !== (Ym = null === (cm = this.trackedChange) || void 0 === cm ? void 0 : cm.unlocked.has(xm.id)) && void 0 !== Ym && Ym
            }
          }));
        return {
          id: mm.id,
          name: kx(nm, mm.nameKey, mm.nameParams),
          description: kx(nm, mm.descriptionKey, mm.descriptionParams),
          progress: xm ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: mm.progress.toLocaleString(this.locale),
            target: mm.target.toLocaleString(this.locale)
          }),
          completed: xm,
          tracked: Xm,
          selected: mm.id === this.selected,
          canTrack: !xm && !Xm && !Om,
          trackLabel: this.translate(Xm ? "skyblockGame:trackingQuest" : Om ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== mm.id,
          subquests: gm,
          focusStep: null !== (am = gm.find((mm => null !== mm.barPercent))) && void 0 !== am ? am : null,
          clock: this.clockText(mm)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm;
        const Km = [...null !== (mm = null === (xm = this.authoritative) || void 0 === xm ? void 0 : xm.active) && void 0 !== mm ? mm : [], ...null !== (Qm = null === (am = this.authoritative) || void 0 === am ? void 0 : am.completed) && void 0 !== Qm ? Qm : []];
        var ym, em, Fm, bm;
        Km.some((mm => mm.id === this.selected)) || (this.selected = null !== (ym = null !== (em = null === (Fm = this.authoritative) || void 0 === Fm ? void 0 : Fm.trackedQuestId) && void 0 !== em ? em : null === (bm = Km[0]) || void 0 === bm ? void 0 : bm.id) && void 0 !== ym ? ym : null);
        const Vm = null !== (Xm = null === (Om = this.authoritative) || void 0 === Om ? void 0 : Om.active.map((mm => this.entry(mm, !1)))) && void 0 !== Xm ? Xm : [];
        Vm.sort(((mm, xm) => Number(xm.tracked) - Number(mm.tracked)));
        const Dm = null !== (nm = null === (gm = this.authoritative) || void 0 === gm ? void 0 : gm.completed.map((mm => this.entry(mm, !0)))) && void 0 !== nm ? nm : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Vm,
          completed: Dm,
          completedExpanded: this.completedExpanded,
          detail: null !== (Ym = [...Vm, ...Dm].find((mm => mm.selected))) && void 0 !== Ym ? Ym : null,
          tracked: null !== (cm = Vm.find((mm => mm.tracked))) && void 0 !== cm ? cm : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function mQ(mm) {
      var xm;
      return null !== (xm = null === mm || void 0 === mm ? void 0 : mm.active.find((xm => xm.id === mm.trackedQuestId))) && void 0 !== xm ? xm : null
    }
    const xQ = "skyblockDungeonsView";
    class QQ extends cm {
      constructor(mm, xm) {
        let Qm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = xm, this.locale = Qm, this.requestEnter = am, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = mm => {
          this.selected = mm, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const mm = this.pickerEntry(),
            xm = null === mm || void 0 === mm ? void 0 : mm.difficulties[this.pageIndex];
          void 0 !== xm && null !== xm.unlockedBoss && (this.close(), this.requestEnter(mm.id, xm.difficulty))
        }
      }
      setTranslator(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = mm, this.locale = xm, this.emit()
      }
      Dy(mm) {
        var xm, Qm;
        if (!this.UF) return "open" === mm.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== mm.kind ? "snapshot" === mm.kind && (this.authoritative = mm.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (xm = null === (Qm = this.pickerEntry()) || void 0 === Qm ? void 0 : Qm.difficulties.length) && void 0 !== xm ? xm : 1) - 1)), null === mm.snapshot && this.open ? this.close() : this.emit()) : this.choose(mm.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(mm) {
        var xm;
        const Qm = null === (xm = this.authoritative) || void 0 === xm ? void 0 : xm.dungeons.find((xm => xm.id === mm));
        void 0 !== Qm ? this.open && this.pickerDungeonId === mm || (this.pickerDungeonId = mm, this.pageIndex = Math.max(0, Qm.difficulties.findLastIndex((mm => null !== mm.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${mm}`)
      }
      turnTo(mm) {
        var xm, Qm;
        const am = null !== (xm = null === (Qm = this.pickerEntry()) || void 0 === Qm ? void 0 : Qm.difficulties.length) && void 0 !== xm ? xm : 0;
        mm < 0 || mm >= am || mm === this.pageIndex || (this.pageIndex = mm, this.emit())
      }
      pickerEntry() {
        var mm, xm;
        return null !== (mm = null === (xm = this.authoritative) || void 0 === xm ? void 0 : xm.dungeons.find((mm => mm.id === this.pickerDungeonId))) && void 0 !== mm ? mm : null
      }
      difficulty(mm) {
        const xm = mm.completions > 0,
          Qm = null === mm.bestMs ? null : hm(mm.bestMs);
        return {
          difficulty: mm.difficulty,
          label: this.translate(Gm[mm.difficulty]),
          colour: fm[mm.difficulty],
          beaten: xm,
          bestTime: Qm,
          completions: mm.completions,
          summary: xm ? [null === Qm ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Qm
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: mm.completions.toLocaleString(this.locale)
          })].filter((mm => null !== mm)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(mm) {
        const xm = mm.difficulties.map((mm => this.difficulty(mm))),
          Qm = xm.filter((mm => mm.beaten)).length;
        return {
          id: mm.id,
          name: this.translate(mm.nameKey),
          selected: mm.id === this.selected,
          beatenSummary: `${Qm} / ${xm.length}`,
          difficulties: xm
        }
      }
      picker() {
        const mm = this.pickerEntry();
        if (null === mm || 0 === mm.difficulties.length) return null;
        const xm = mm.difficulties.map(((xm, Qm) => {
          var am, Xm, Om, nm;
          const gm = xm.unlockedBoss,
            Ym = null === gm ? this.lockedHint(mm, Qm) : null;
          return {
            ...this.difficulty(xm),
            unlocked: null !== gm,
            bossName: null === gm ? null : this.translate(gm.bossNameKey),
            bossMobType: null !== (am = null === gm || void 0 === gm ? void 0 : gm.bossMobType) && void 0 !== am ? am : null,
            bossMobVariation: null !== (Xm = null === gm || void 0 === gm ? void 0 : gm.bossMobVariation) && void 0 !== Xm ? Xm : null,
            lockedHint: null !== (Om = null === Ym || void 0 === Ym ? void 0 : Ym.text) && void 0 !== Om ? Om : null,
            lockedHintHighlight: null !== (nm = null === Ym || void 0 === Ym ? void 0 : Ym.highlight) && void 0 !== nm ? nm : null,
            current: Qm === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(mm.nameKey),
          pages: xm,
          page: xm[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < xm.length - 1
        }
      }
      lockedHint(mm, xm) {
        var Qm, am, Xm;
        if (0 === xm && "number" === typeof mm.combatLevelLock) {
          const xm = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: mm.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: xm,
            colour: Zx("combat"),
            icon: Jx.combat
          })
        }
        const Om = null !== (Qm = null === (am = this.authoritative) || void 0 === am ? void 0 : am.dungeons) && void 0 !== Qm ? Qm : [],
          nm = xm > 0 ? mm : null !== (Xm = Om[Om.indexOf(mm) - 1]) && void 0 !== Xm ? Xm : null,
          gm = xm > 0 ? mm.difficulties[xm - 1] : null === nm || void 0 === nm ? void 0 : nm.difficulties[0];
        if (null === nm || void 0 === gm) return null;
        const Ym = this.translate(nm.nameKey);
        if (null === gm.unlockedBoss) return nm === mm ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, gm.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Ym
        }, gm.difficulty);
        const cm = this.translate(gm.unlockedBoss.bossNameKey);
        return nm === mm ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: cm
        }, gm.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: cm,
            dungeon: Ym
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(mm, xm, Qm) {
        return this.hintHighlighting(mm, xm, "difficulty", {
          name: this.translate(Gm[Qm]),
          colour: fm[Qm],
          icon: null
        })
      }
      hintHighlighting(mm, xm, Qm, am) {
        let {
          name: Xm,
          colour: Om,
          icon: nm
        } = am;
        const gm = this.translate(mm, {
          ...xm,
          [Qm]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(mm, {
            ...xm,
            [Qm]: Xm
          }),
          highlight: 2 === gm.length ? {
            before: gm[0],
            name: Xm,
            after: gm[1],
            colour: Om,
            icon: nm
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var mm, xm, Qm;
        const am = null !== (mm = null === (xm = this.authoritative) || void 0 === xm ? void 0 : xm.dungeons) && void 0 !== mm ? mm : [];
        var Xm, Om;
        am.some((mm => mm.id === this.selected)) || (this.selected = null !== (Xm = null === (Om = am[0]) || void 0 === Om ? void 0 : Om.id) && void 0 !== Xm ? Xm : null);
        const nm = am.map((mm => this.entry(mm)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: nm,
          detail: null !== (Qm = nm.find((mm => mm.selected))) && void 0 !== Qm ? Qm : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const aQ = ["mining", "farming", "foraging", "fishing", "combat"],
      XQ = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      OQ = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function nQ() {
      for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
      return xm.map(((mm, xm) => ({
        amount: mm,
        coins: XQ[xm],
        xp: OQ[xm]
      })))
    }
    const gQ = nQ(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      YQ = nQ(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      vQ = nQ(50, 100, 250, 500, 1e3, 2500, 5e3),
      cQ = nQ(25, 50, 100, 250, 500, 1e3),
      KQ = nQ(10, 25, 50, 100, 250, 500, 1e3),
      yQ = nQ(1, 5, 10, 25, 50);

    function eQ(mm, xm) {
      return {
        id: mm,
        category: "fishing",
        item: xm,
        drops: [xm],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KQ
      }
    }
    const FQ = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: YQ
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: vQ
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: vQ
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: cQ
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: cQ
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: YQ
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: gQ
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: gQ
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: gQ
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: vQ
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: YQ
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: YQ
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: YQ
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: vQ
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: vQ
      }, eQ("wheatfish", "Wheatfish"), eQ("darter", "Darter"), eQ("sunset_minnow", "Sunset Minnow"), eQ("root_flounder", "Root Flounder"), eQ("greenfin_loach", "Greenfin Loach"), eQ("red_strongfish", "Red Strongfish"), eQ("green_strongfish", "Green Strongfish"), eQ("boomerang_fish", "Boomerang Fish"), eQ("seahorse", "Seahorse"), eQ("spined_stickleback", "Spined Stickleback"), eQ("moon_strongfish", "Moon Strongfish"), eQ("boulder_bass", "Boulder Bass"), eQ("grass_snapper", "Grass Snapper"), eQ("crystal_wheatfish", "Crystalized Wheatfish", yQ), eQ("moonstone_pupfish", "Moonstone Pupfish", yQ), eQ("reedglass_minnow", "Reedglass Minnow"), eQ("mangrove_herring", "Mangrove Herring"), eQ("mudline_perch", "Mudline Perch"), eQ("coastal_mullet", "Coastal Mullet"), eQ("reef_sardine", "Reef Sardine"), eQ("root_perch", "Root Perch"), eQ("driftwood_catfish", "Driftwood Catfish"), eQ("aether_minnow", "Aether Minnow"), eQ("needlefish", "Tri-Pointed Needlefish"), eQ("threadfin_bream", "Threadfin Bream"), eQ("mudbelly_tilapia", "Mudbelly Tilapia"), eQ("rotslab_eel", "Rotslab Eel"), eQ("polarflash_electron", "Polarflash Electron"), eQ("mireback_carp", "Mireback Carp"), eQ("blackwater_bream", "Blackwater Bream"), eQ("stone_grouper", "Stone Grouper"), eQ("shadeback_ray", "Shadeback Ray"), eQ("glacial_silverfish", "Glacial Silverfish"), eQ("hatchetfish", "Hatchetfish"), eQ("moonlit_boomerang", "Moonlit Boomerang Fish"), eQ("murkborne_ray", "Murkborne Ray"), eQ("bamboo_catfish", "Bamboo Catfish"), eQ("mossback_arapaima", "Mossback Arapaima"), eQ("murk_stingray", "Murk Stingray"), eQ("channel_sawfish", "Channel Sawfish"), eQ("boned_sturgeon", "Boned Sturgeon"), eQ("oarfish", "Oarfish"), eQ("snakehead", "Snakehead", yQ), eQ("eldertide_leviathan", "Eldertide Leviathan", yQ), eQ("pithead", "Pithead"), eQ("electric_eel", "Electric Eel"), eQ("shadow_darter", "Shadow Darter"), eQ("abyss_carp", "Abyss Carp"), eQ("nomai_moray", "Nomai Moray"), eQ("silver_dragonfish", "Silver Dragonfish"), eQ("giant_moray", "Giant Moray"), eQ("coelacanth", "Coelacanth", yQ), eQ("frost_herring", "Frost Herring"), eQ("permafrost_halibut", "Permafrost Halibut"), eQ("glacial_lanternfish", "Glacial Lanternfish"), eQ("frozen_grenadier", "Frozen Grenadier"), eQ("blackfin_icefish", "Blackfin Icefish"), eQ("moonfish", "Moonfish"), eQ("alpha_strongfish", "Alpha Moon Strongfish"), eQ("deep_lanternfish", "Deepwater Lanternfish", yQ), eQ("pearlescent_moonfish", "Pearlescent Moonfish", yQ), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: YQ
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: cQ
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: cQ
      }],
      bQ = (new Map(FQ.map((mm => [mm.id, mm]))), new Map),
      VQ = new Map;
    for (const Cg of FQ) {
      for (const [mm, xm] of Object.entries(null !== (DQ = Cg.blocks) && void 0 !== DQ ? DQ : {})) {
        var DQ;
        bQ.set(mm, {
          collection: Cg,
          amount: xm
        })
      }
      for (const mm of null !== (uQ = Cg.drops) && void 0 !== uQ ? uQ : []) {
        var uQ;
        VQ.set(mm, Cg)
      }
    }

    function PQ(mm, xm) {
      let Qm = 0;
      for (; Qm < mm.tiers.length && xm >= mm.tiers[Qm].amount;) Qm++;
      return Qm
    }
    const tQ = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function JQ(mm) {
      return tQ[mm - 1]
    }
    const AQ = "skyblockCollectionsView";
    class ZQ extends cm {
      constructor(mm, xm) {
        let Qm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm => mm;
        super(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = xm, this.locale = Qm, this.itemName = am, this.counts = null, this.category = "mining", this.selected = FQ[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = mm => {
          this.category = mm, this.selected = this.inCategory(mm)[0].id, this.emit()
        }, this.select = mm => {
          this.selected = mm, this.emit()
        }
      }
      setTranslator(mm, xm, Qm) {
        this.translate = mm, this.locale = xm, this.itemName = Qm, this.emit()
      }
      Dy(mm) {
        if (!this.UF)
          if ("collOpen" !== mm.kind) {
            (mm.collFull || null === this.counts) && (this.counts = new Map);
            for (const [xm, Qm] of mm.collCounts) this.counts.set(xm, Qm);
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
        var mm;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const xm = this.inCategory(this.category).map((mm => this.collectionView(mm))),
          Qm = FQ.reduce(((mm, xm) => mm + this.tierOf(xm)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: aQ.map((mm => this.categoryView(mm))),
          collections: xm,
          detail: null !== (mm = xm.find((mm => mm.selected))) && void 0 !== mm ? mm : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Qm)
          })
        }
      }
      categoryView(mm) {
        const xm = this.inCategory(mm),
          Qm = xm.reduce(((mm, xm) => mm + this.tierOf(xm)), 0),
          am = xm.reduce(((mm, xm) => mm + xm.tiers.length), 0);
        return {
          id: mm,
          label: this.translate(`skyblockGame:${mm}`),
          icon: Jx[mm],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Qm),
            target: this.number(am)
          }),
          selected: mm === this.category
        }
      }
      collectionView(mm) {
        var xm, Qm;
        const am = null !== (xm = this.counts.get(mm.id)) && void 0 !== xm ? xm : 0,
          Xm = PQ(mm, am),
          Om = null !== (Qm = mm.tiers[Xm]) && void 0 !== Qm ? Qm : null,
          nm = 0 === Xm ? 0 : mm.tiers[Xm - 1].amount;
        return {
          id: mm.id,
          name: this.itemName(mm.item),
          icon: mm.item,
          selected: mm.id === this.selected,
          locked: 0 === am,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(am)
          }),
          tier: 0 === Xm ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Xm),
          percent: null === Om ? 100 : Math.min(100, (am - nm) / (Om.amount - nm) * 100),
          progress: null === Om ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(am),
            target: this.number(Om.amount)
          }),
          nextReward: null === Om ? null : this.reward(mm, Om.coins, Om.xp)
        }
      }
      reward(mm, xm, Qm) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(xm),
          xp: this.number(Qm),
          skill: this.translate(`skyblockGame:${mm.category}`)
        })
      }
      tierLabel(mm) {
        return this.translate("skyblockGame:collectionTier", {
          tier: JQ(mm)
        })
      }
      tierOf(mm) {
        var xm;
        return PQ(mm, null !== (xm = this.counts.get(mm.id)) && void 0 !== xm ? xm : 0)
      }
      inCategory(mm) {
        return FQ.filter((xm => xm.category === mm))
      }
      number(mm) {
        return mm.toLocaleString(this.locale)
      }
    }
    const kQ = "skyblockPortalTransitView",
      oQ = "skyblockPortalArrival";
    class SQ {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.LK = mm, this.storage = xm, this.now = Qm, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Dy(mm) {
        const xm = {
          zoneNameKey: mm.transitZoneNameKey,
          variation: mm.transitZoneVariation,
          colour: mm.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(oQ, xm), this.show("departure", xm.zoneNameKey, xm.colour, mm.transitDurationMs, mm.transitDurationMs + 1500, (() => {
          this.storage.removeItem(oQ)
        }))
      }
      resumeArrival(mm) {
        const xm = this.storage.getItem(oQ);
        this.storage.removeItem(oQ), null === xm || xm.variation !== mm || this.now() - xm.departedAt > 3e4 || this.show("arrival", xm.zoneNameKey, xm.colour, 3200, 2e4)
      }
      finishArrival(mm) {
        var xm;
        "arrival" === (null === (xm = this.view) || void 0 === xm ? void 0 : xm.phase) && this.view.token === mm && (this.clearTimer(), this.view = null, this.LK(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(mm, xm, Qm, am, Xm, Om) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: mm,
          zoneNameKey: xm,
          colour: Qm,
          durationMs: am
        }, this.LK(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.LK(null), null === Om || void 0 === Om || Om()
        }), Xm)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const TQ = "skyblockDailyRewardView",
      rQ = "skyblockDailyRewardCoin";
    class dQ {
      constructor(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          nm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Ym = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.LK = mm, this.isBusy = xm, this.holdQuestPopups = Qm, this.onHeldCoinsChanged = am, this.onCoinLanded = Xm, this.onStarted = Om, this.onFinished = nm, this.onItemLanded = gm, this.now = Ym, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var mm, xm;
        return null !== (mm = null === (xm = this.playing) || void 0 === xm ? void 0 : xm.view) && void 0 !== mm ? mm : null
      }
      getHeldCoins() {
        var mm, xm;
        let Qm = 0;
        for (const am of this.held) Qm += am.coins;
        return Qm - (null !== (mm = null === (xm = this.playing) || void 0 === xm ? void 0 : xm.released) && void 0 !== mm ? mm : 0)
      }
      Dy(mm) {
        "dailyRewardClaimed" !== mm.kind ? (this.queue.push(mm), this.Py()) : this.held.push({
          coins: mm.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Py() {
        const mm = this.now();
        if (null === this.playing) return this.releaseUnshown(mm), void this.startNext(mm);
        const xm = this.playing,
          Qm = mm - xm.startedAt,
          am = xm.view.flyingCoins,
          Xm = function(mm, xm) {
            let Qm = 0;
            for (; Qm < xm && GQ(Qm, xm) <= mm;) Qm++;
            return Qm
          }(Qm, am);
        if (Xm !== xm.landed) {
          for (let mm = Xm - xm.landed > 2 ? Xm - 1 : xm.landed; mm < Xm; mm++) this.onCoinLanded(mm, am);
          xm.landed = Xm, xm.released = Math.round(xm.view.coins * Xm / am), this.onHeldCoinsChanged()
        }
        for (; xm.itemsLanded < xm.view.items.length && 2e3 + 160 * xm.itemsLanded + 630 <= Qm;) this.onItemLanded(xm.itemsLanded), xm.itemsLanded++;
        Qm >= xm.view.durationMs && (this.finish(), this.startNext(mm))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.LK(null)
      }
      startNext(mm) {
        if (0 === this.queue.length || this.isBusy()) return;
        const xm = this.queue.shift();
        this.token++;
        const Qm = {
          token: this.token,
          day: xm.dailyRewardDay,
          coins: xm.dailyRewardCoins,
          items: xm.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: xm.dailyRewardDay === rm ? 24 : 14
        };
        this.playing = {
          view: Qm,
          startedAt: mm,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.LK(Qm), this.onStarted(Qm)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.LK(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(mm) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const xm = this.held.length;
        this.held = this.held.filter((xm => mm - xm.receivedAt < 6e4)), this.held.length !== xm && this.onHeldCoinsChanged()
      }
    }

    function sQ(mm, xm) {
      return 450 + 715 * mm / (xm - 1)
    }

    function GQ(mm, xm) {
      return sQ(mm, xm) + 650
    }

    function fQ(mm, xm) {
      const Qm = sQ(mm, xm) + GQ(mm, xm);
      return Math.ceil(Qm / 420)
    }
    const hQ = "skyblockMailboxView";
    class UQ {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.LK = mm, this.isBusy = xm, this.onStarted = Qm, this.now = am, this.waiting = [], this.playing = null, this.token = 0, this.itemName = mm => mm
      }
      getSnapshot() {
        var mm, xm;
        return null !== (mm = null === (xm = this.playing) || void 0 === xm ? void 0 : xm.view) && void 0 !== mm ? mm : null
      }
      setItemName(mm) {
        this.itemName = mm
      }
      Dy(mm) {
        this.waiting.push(...mm.mailLetters), this.Py()
      }
      Py() {
        const mm = this.now();
        null !== this.playing && mm - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.LK(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(mm)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.LK(null)
      }
      start(mm) {
        const xm = this.waiting.slice(0, 3);
        this.token++;
        const Qm = {
          token: this.token,
          letters: xm.map((mm => this.toView(mm))),
          more: this.waiting.length - xm.length,
          durationMs: 4500 + 700 * xm.length
        };
        this.waiting = [], this.playing = {
          view: Qm,
          startedAt: mm
        }, this.LK(Qm), this.onStarted(Qm)
      }
      toView(mm) {
        return {
          coins: mm.mailCoins,
          items: mm.mailItems.map((mm => {
            var xm;
            return {
              itemName: mm.mailItemName,
              amount: mm.mailItemAmount,
              label: null !== (xm = mm.mailItemLabel) && void 0 !== xm ? xm : this.itemName(mm.mailItemName)
            }
          })),
          reasonKey: mm.mailReasonKey,
          reasonParams: mm.mailReasonParams
        }
      }
    }
    const NQ = "skyblockQuestGraphView",
      wQ = "skyblockDevQuestJump";

    function IQ(mm) {
      if (0 === mm.length) return "";
      const xm = [`M ${mm[0].x} ${mm[0].y}`];
      for (let am = 1; am < mm.length - 1; am++) {
        const Qm = mm[am + 1];
        xm.push(`Q ${mm[am].x} ${mm[am].y} ${(mm[am].x+Qm.x)/2} ${(mm[am].y+Qm.y)/2}`)
      }
      const Qm = mm[mm.length - 1];
      return xm.push(`L ${Qm.x} ${Qm.y}`), xm.join(" ")
    }

    function EQ(mm, xm) {
      return mm < xm ? `${mm}|${xm}` : `${xm}|${mm}`
    }
    class BQ extends cm {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          nm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          gm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(mm, Qm, am), this.translate = xm, this.requestJump = Xm, this.requestArrive = Om, this.storage = nm, this.now = gm, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = mm => {
          mm !== this.hoveredId && (this.hoveredId = mm, this.emit())
        }, this.jump = mm => {
          this.close(), this.requestJump(mm)
        }
      }
      Dy(mm) {
        if (!this.UF)
          if ("graph" !== mm.kind) {
            if ("jumping" === mm.kind) {
              const xm = {
                questId: mm.graphQuestId,
                variation: mm.graphVariation,
                completes: mm.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(wQ, xm)
            }
          } else {
            const xm = ++this.graphCount;
            Qm.e(169).then((() => Qm(10150))).then((Qm => {
              let {
                default: am
              } = Qm;
              this.UF || xm !== this.graphCount || (this.layout = function(mm, xm, Qm) {
                var am, Xm;
                const Om = new mm.graphlib.Graph;
                Om.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Om.setDefaultEdgeLabel((() => ({})));
                const nm = new Set;
                for (const Km of xm) nm.add(Km.graphQuestId), Om.setNode(Km.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const gm = Qm.filter((mm => nm.has(mm.graphFromId) && nm.has(mm.graphToId) && mm.graphFromId !== mm.graphToId)),
                  Ym = new Map;
                for (const Km of [...gm].sort(((mm, xm) => Number("awaits" === mm.graphEdgeKind) - Number("awaits" === xm.graphEdgeKind)))) {
                  const mm = EQ(Km.graphFromId, Km.graphToId);
                  Ym.has(mm) || (Ym.set(mm, Km), Om.setEdge(Km.graphFromId, Km.graphToId))
                }
                mm.layout(Om);
                const cm = Om.graph();
                return {
                  width: Math.ceil(null !== (am = cm.width) && void 0 !== am ? am : 0),
                  height: Math.ceil(null !== (Xm = cm.height) && void 0 !== Xm ? Xm : 0),
                  nodes: xm.map((mm => {
                    var xm, Qm;
                    const am = Om.node(mm.graphQuestId);
                    return {
                      node: mm,
                      left: (null !== (xm = am.x) && void 0 !== xm ? xm : 0) - 95,
                      top: (null !== (Qm = am.y) && void 0 !== Qm ? Qm : 0) - 26
                    }
                  })),
                  edges: gm.map((mm => {
                    var xm;
                    const Qm = Ym.get(EQ(mm.graphFromId, mm.graphToId)),
                      am = null !== (xm = Om.edge(Qm.graphFromId, Qm.graphToId).points) && void 0 !== xm ? xm : [];
                    return {
                      edge: mm,
                      key: `${mm.graphFromId}|${mm.graphToId}|${mm.graphEdgeKind}`,
                      path: IQ(Qm.graphFromId === mm.graphFromId ? am : [...am].reverse())
                    }
                  })),
                  plans: new Map(xm.map((mm => [mm.graphQuestId, new Set([mm.graphQuestId, ...mm.graphPlanIds])])))
                }
              }(am, mm.graphNodes, mm.graphEdges), this.show())
            })).catch((mm => {
              console.error("The quest graph could not be laid out", mm)
            }))
          }
      }
      resumeJump(mm) {
        const xm = this.storage.getItem(wQ);
        this.storage.removeItem(wQ), null === xm || xm.variation !== mm || this.now() - xm.departedAt > 6e4 || this.requestArrive(xm.questId, xm.completes)
      }
      setTranslator(mm) {
        this.translate = mm, this.emit()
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
        var mm, xm;
        return null !== (mm = null === this.hoveredId || null === (xm = this.layout) || void 0 === xm ? void 0 : xm.plans.get(this.hoveredId)) && void 0 !== mm ? mm : new Set
      }
      buildSnapshot() {
        const mm = this.layout;
        if (null === mm) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const xm = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: mm.width,
          height: mm.height,
          nodes: mm.nodes.map((mm => {
            let {
              node: Qm,
              left: am,
              top: Xm
            } = mm;
            return {
              id: Qm.graphQuestId,
              name: this.translate(Qm.graphNameKey),
              detail: null === Qm.graphGiverName ? Qm.graphZoneId : `${Qm.graphGiverName} \xb7 ${Qm.graphZoneId}`,
              state: Qm.graphState,
              left: am,
              top: Xm,
              inPlan: xm.has(Qm.graphQuestId),
              hovered: Qm.graphQuestId === this.hoveredId
            }
          })),
          edges: mm.edges.map((mm => {
            let {
              edge: Qm,
              key: am,
              path: Xm
            } = mm;
            return {
              key: am,
              kind: Qm.graphEdgeKind,
              path: Xm,
              inPlan: xm.has(Qm.graphFromId) && xm.has(Qm.graphToId)
            }
          })),
          planning: xm.size > 0
        }
      }
    }
    var pQ = Qm(10591);
    const lQ = 250,
      MQ = 2150,
      iQ = -2.8,
      WQ = 2.2,
      jQ = -27,
      qQ = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      zQ = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      LQ = Math.round(50 + 1e3 * (zQ.delay + zQ.period / 2)),
      CQ = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      RQ = Array.from({
        length: 26
      }, ((mm, xm) => {
        const Qm = 2.39996 * xm,
          am = .5 + .618034 * xm % 1 * .23,
          Xm = xm % 3 !== 2;
        return {
          rune: Xm ? CQ[7 * xm % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Qm)*am).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Qm)*am).toFixed(3)})`,
            "--spin": 40 * (xm % 5 - 2) + "deg",
            "--size": (Xm ? 1 + xm % 4 * .2 : .3 + xm % 2 * .15) + "rem",
            "--duration": `${(1.8+7*xm%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*xm%3).toFixed(2)}s`
          }
        }
      }));

    function HQ(mm, xm) {
      return Array.from({
        length: 30 + 3 * mm + (xm ? 10 : 0)
      }, ((mm, xm) => {
        const Qm = xm < 4,
          am = Qm ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Xm = Qm ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Om = Qm ? 2.2 : .6 + Math.random(),
          nm = Qm ? .3 : Math.random() < .5 ? .16 : .24,
          gm = Qm ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": am,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Xm.toFixed(2)}rem`,
          "--length": `${Om.toFixed(2)}rem`,
          "--width": `${nm}rem`,
          "--duration": `${Math.round(gm)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function ma(mm) {
      let {
        zeta: xm,
        period: Qm
      } = mm;
      const am = 2 * Math.PI / Qm;
      return {
        w: am,
        decay: xm * am / Math.sqrt(1 - xm * xm)
      }
    }
    let xa = !1;

    function Qa() {
      if (xa) return;
      xa = !0;
      const mm = document.createElement("style");
      mm.textContent = function() {
        const mm = ma(qQ),
          xm = ma(zQ),
          Qm = xm => Math.exp(-mm.decay * xm) * Math.sin(mm.w * xm),
          am = Qm(Math.atan(mm.w / mm.decay) / mm.w),
          Xm = .25,
          Om = 2.15,
          nm = Math.round(215),
          gm = [];
        for (let Ym = 0; Ym <= nm; Ym++) {
          const mm = Ym / nm * Om;
          let cm = Math.sin(Math.min(mm, Xm) / Xm * Math.PI / 2) ** 2,
            Km = 0,
            ym = 1,
            em = 1 - .2 * cm,
            Fm = 1;
          if (mm >= Xm) {
            const nm = mm - Xm,
              gm = Math.max(0, nm - .05);
            cm = Math.exp(-gm / .05), Km = Qm(gm + qQ.lead * (1 - Math.exp(-gm / qQ.rush))) / am;
            const Ym = gm - zQ.delay,
              bm = Ym <= 0 ? 0 : 1 - Math.exp(-xm.decay * Ym) * (Math.cos(xm.w * Ym) + xm.decay / xm.w * Math.sin(xm.w * Ym)),
              Vm = Math.max(0, (mm - 1.77) / (Om - 1.77));
            ym = (1 + (zQ.to - 1) * bm) * (1 + .08 * Vm), em = 1.1 + 1.5 * Math.exp(-nm / .07) + .3 * Math.exp(-(((1e3 * nm - LQ) / 100) ** 2)) + .8 * Vm, Fm = 1 - Vm ** 1.5
          }
          const bm = .15 * cm + iQ * Km,
            Vm = -.1 * cm + WQ * Km,
            Dm = 3 * cm + jQ * Km;
          gm.push(`${(Ym/nm*100).toFixed(3)}% { opacity: ${Fm.toFixed(3)}; transform: translate(${bm.toFixed(3)}rem, ${Vm.toFixed(3)}rem) rotate(${Dm.toFixed(2)}deg) scale(${ym.toFixed(3)}); filter: brightness(${em.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${gm.join(" ")} }`
      }(), document.head.append(mm)
    }
    const aa = "skyblockForgeView",
      Xa = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Oa extends cm {
      constructor(mm, xm, Qm, Xm, Om) {
        super(mm, Qm, Xm), this.translate = xm, this.requestForge = Om, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (mm, xm) => {
          var Qm, am;
          null !== this.forging || (null !== (Qm = this.owned[(0, pQ.q)(xm, mm)]) && void 0 !== Qm ? Qm : 0) <= 0 || (this.selected[mm] = this.selected[mm] === xm ? null : xm, this.status = null, null === (am = this.onPartSelected) || void 0 === am || am.call(this), this.emit())
        }, this.forge = mm => {
          var xm, Qm;
          const Xm = this.selectedParts();
          if (null === Xm || this.awaitingReply || null !== this.forging || !this.open) return;
          const Om = (0, pQ.n)(Xm);
          if (null === Om || Om.coalCost > this.coal) return;
          const nm = this.preview(Om),
            gm = null !== (xm = null === (Qm = this.onForgeStarted) || void 0 === Qm ? void 0 : Qm.call(this, nm.tier, nm.named, mm)) && void 0 !== xm ? xm : () => {};
          if (this.dropArrival(), mm) {
            const mm = {
              id: ++this.forgeId,
              preview: nm,
              timers: [],
              stopSounds: gm,
              landed: !1,
              reply: null
            };
            mm.timers.push(setTimeout((() => {
              mm.landed = !0, null !== mm.reply && (this.apply(mm.reply), mm.reply = null, this.emit())
            }), lQ), setTimeout((() => {
              this.finishForge(mm)
            }), MQ)), this.forging = mm
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), am.e), this.emit(), this.requestForge(Xm)
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        var xm;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === mm.forgeMessageKind) return this.dropForge(), this.apply(mm), this.status = null, this.show(), void(null === (xm = this.onOpened) || void 0 === xm || xm.call(this));
        const Qm = this.forging;
        if (null !== Qm && null !== mm.forgeRefusalKey) this.dropForge();
        else if (null !== Qm && !Qm.landed) return void(Qm.reply = mm);
        this.apply(mm), this.emit()
      }
      apply(mm) {
        if (this.owned = mm.forgeOwnedParts, this.coal = mm.forgeCoalOwned, this.keepSelectionOwned("open" === mm.forgeMessageKind), null !== mm.forgeForgedSwordId) {
          var xm;
          const Qm = (0, pQ.n)(mm.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.displayName) && void 0 !== xm ? xm : ""
            }
          }
        } else null !== mm.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: mm.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(mm) {
        this.translate = mm, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(mm) {
        var xm;
        this.forging = null;
        const Qm = this.selectedParts(),
          am = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: mm.id,
          sameSword: null !== Qm && (null === (xm = (0, pQ.n)(Qm)) || void 0 === xm ? void 0 : xm.displayName) === mm.preview.name,
          timer: am
        }, this.emit()
      }
      dropForge() {
        const mm = this.forging;
        if (null !== mm) {
          this.forging = null;
          for (const xm of mm.timers) clearTimeout(xm);
          mm.stopSounds(), null !== mm.reply && this.apply(mm.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var mm, xm, Qm;
        const am = this.selectedParts(),
          Xm = null === am ? null : (0, pQ.n)(am),
          Om = null !== (mm = null === (xm = this.forging) || void 0 === xm ? void 0 : xm.preview) && void 0 !== mm ? mm : null === Xm ? null : this.preview(Xm);
        return {
          enabled: this.received,
          open: this.open,
          slots: pQ.m.map((mm => ({
            kind: mm,
            label: this.translate(Xa[mm]),
            parts: this.partsFor(mm)
          }))),
          coalOwned: this.coal,
          preview: Om,
          unformedSword: pQ.k[null !== (Qm = this.selected.Blade) && void 0 !== Qm ? Qm : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((mm => mm > 0)),
          canForge: null !== Om && !Om.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(mm) {
        return {
          name: mm.displayName,
          lore: mm.lore,
          baseSword: mm.baseSword,
          enchantmentTier: mm.enchantmentTier,
          tier: Number(mm.enchantmentTier.slice(-1)),
          named: mm.named,
          stats: this.stats(mm),
          effects: mm.effects,
          coalCost: mm.coalCost,
          coalShort: null === this.forging && mm.coalCost > this.coal
        }
      }
      partsFor(mm) {
        const xm = [];
        for (const am of pQ.g) {
          var Qm;
          const Xm = (0, pQ.q)(am, mm),
            Om = null !== (Qm = this.owned[Xm]) && void 0 !== Qm ? Qm : 0;
          Om > 0 && xm.push({
            material: am,
            itemName: Xm,
            owned: Om,
            selected: this.selected[mm] === am,
            placeholder: !1
          })
        }
        if (0 === xm.length) {
          const Qm = pQ.g[0];
          xm.push({
            material: Qm,
            itemName: (0, pQ.q)(Qm, mm),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return xm
      }
      stats(mm) {
        const xm = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${mm.powerMultiplier.toFixed(2)}`,
          better: mm.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${mm.damageMultiplier.toFixed(2)}`,
          better: mm.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/mm.cooldownMultiplier).toFixed(2)}`,
          better: mm.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${mm.knockbackMultiplier.toFixed(2)}`,
          better: mm.knockbackMultiplier > 1
        }];
        return mm.reachBonus > 0 && xm.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${mm.reachBonus.toFixed(1)}`,
          better: !0
        }), mm.damageReduction > 0 && xm.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*mm.damageReduction)}%`,
          better: !0
        }), xm
      }
      selectedParts() {
        const {
          Blade: mm,
          Guard: xm,
          Handle: Qm
        } = this.selected;
        return null === mm || null === xm || null === Qm ? null : {
          blade: mm,
          guard: xm,
          handle: Qm
        }
      }
      keepSelectionOwned(mm) {
        for (const Qm of pQ.m) {
          var xm;
          const am = this.selected[Qm];
          if (null !== am && (null !== (xm = this.owned[(0, pQ.q)(am, Qm)]) && void 0 !== xm ? xm : 0) > 0) continue;
          if (!mm) {
            this.selected[Qm] = null;
            continue
          }
          const Xm = [...pQ.g].reverse().find((mm => {
            var xm;
            return (null !== (xm = this.owned[(0, pQ.q)(mm, Qm)]) && void 0 !== xm ? xm : 0) > 0
          }));
          this.selected[Qm] = null !== Xm && void 0 !== Xm ? Xm : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const na = "skyblockSmugglerView",
      ga = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Ya extends cm {
      constructor(mm, xm, Qm, Xm, Om) {
        super(mm, Qm, Xm), this.translate = xm, this.requestBuy = Om, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = mm => mm, this.onBought = null, this.buy = mm => {
          const xm = this.deals[mm];
          void 0 !== xm && !this.awaitingReply && this.open && !this.soldOut.has(mm) && this.canAfford(xm) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), am.e), this.emit(), this.requestBuy(this.day, mm))
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        if (this.received = !0, this.day = mm.smugglerDay, this.deals = mm.smugglerDeals, this.rivets = mm.smugglerRivetsOwned, this.crests = mm.smugglerCrestsOwned, this.soldOut = new Set(mm.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + mm.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === mm.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = mm.smugglerBoughtSlot, null !== mm.smugglerBoughtSlot) {
          var xm, Qm;
          const am = this.deals[mm.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === am ? "" : this.dealName(am),
              amount: String(null !== (xm = null === am || void 0 === am ? void 0 : am.smugglerDealAmount) && void 0 !== xm ? xm : 0)
            }
          }, this.boughtCount++, null === (Qm = this.onBought) || void 0 === Qm || Qm.call(this)
        } else null !== mm.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: mm.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(mm, xm, Qm) {
        this.translate = mm, void 0 !== Qm && (this.itemName = Qm), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(mm) {
        if (null !== mm.smugglerDealUniqueName) return mm.smugglerDealUniqueName;
        const xm = ga[mm.smugglerDealItem];
        return void 0 === xm ? this.itemName(mm.smugglerDealItem) : this.translate(xm)
      }
      canAfford(mm) {
        return mm.smugglerDealRivets <= this.rivets && mm.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((mm, xm) => ({
            slot: xm,
            itemName: mm.smugglerDealItem,
            displayName: this.dealName(mm),
            enchantmentTier: mm.smugglerDealEnchantmentTier,
            amount: mm.smugglerDealAmount,
            rivets: mm.smugglerDealRivets,
            crests: mm.smugglerDealCrests,
            soldOut: this.soldOut.has(xm),
            justBought: this.boughtSlot === xm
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
    const va = "skyblockPassageView",
      ca = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Ka(mm, xm) {
      return mm(ca[xm])
    }

    function ya(mm, xm, Qm, am) {
      const Xm = Math.ceil((Qm - am) / 864e5),
        Om = Ka(mm, xm);
      return Xm > 1 ? mm("skyblockGame:passageNextDays", {
        phase: Om,
        days: String(Xm)
      }) : mm("skyblockGame:passageNextSoon", {
        phase: Om
      })
    }
    class ea extends cm {
      constructor(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(mm, Qm, am), this.translate = xm, this.now = Xm, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = mm => mm, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        this.message = mm, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(mm, xm, Qm) {
        this.translate = mm, void 0 !== Qm && (this.itemName = Qm), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(mm) {
        return {
          itemName: mm.passageFish,
          displayName: this.itemName(mm.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(mm.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const mm = this.message;
        return null === mm ? {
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
          phase: mm.passagePhase,
          phaseName: Ka(this.translate, mm.passagePhase),
          visitors: mm.passageVisitors.map((mm => this.describe(mm))),
          resting: this.describe(mm.passageResting),
          nextPhase: mm.passageNextPhase,
          next: ya(this.translate, mm.passageNextPhase, mm.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Fa = "skyblockKeepersChairView";
    class ba extends cm {
      constructor(mm, xm, Qm, Xm, Om) {
        let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(mm, Qm, Xm), this.translate = xm, this.requestAim = Om, this.now = nm, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = mm => mm, this.aim = mm => {
          !this.awaitingReply && this.open && this.atChair && mm !== this.favoured && (null === mm || this.islands.some((xm => xm.keepersChairIslandId === mm && xm.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), am.e), this.emit(), this.requestAim(mm))
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        var xm, Qm;
        this.received = !0;
        const am = this.favoured,
          Xm = this.atChair;
        var Om;
        return this.islands = mm.keepersChairIslands, this.favoured = mm.keepersChairFavoured, this.passage = null !== (xm = mm.keepersChairPassage) && void 0 !== xm ? xm : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Qm = mm.keepersChairAtChair) || void 0 === Qm || Qm, "place" === mm.keepersChairMessageKind ? (!Xm && this.atChair && "refused" === (null === (Om = this.status) || void 0 === Om ? void 0 : Om.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === mm.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== mm.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: mm.keepersChairRefusalKey,
          island: null
        } : this.favoured !== am && (this.status = null === this.favoured ? {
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
      receivePassage(mm) {
        this.received && (this.passage = mm, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(mm, xm, Qm) {
        this.translate = mm, void 0 !== Qm && (this.itemName = Qm), this.emit()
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
      islandName(mm) {
        const xm = this.islands.find((xm => xm.keepersChairIslandId === mm));
        return void 0 === xm ? mm : this.translate(xm.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const mm = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          xm = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((mm => {
            const xm = mm.keepersChairFeaturedFish;
            return {
              id: mm.keepersChairIslandId,
              name: this.translate(mm.keepersChairIslandNameKey),
              relit: mm.keepersChairIslandRelit,
              featuredFish: null === xm ? null : {
                itemName: xm,
                displayName: this.itemName(xm)
              },
              favoured: mm.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === mm ? null : {
            tone: mm.tone,
            text: this.translate(mm.key, null === mm.island ? void 0 : {
              island: this.islandName(mm.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === xm ? null : {
            phase: xm.keepersChairPassagePhase,
            phaseName: Ka(this.translate, xm.keepersChairPassagePhase),
            nextPhase: xm.keepersChairPassageNextPhase,
            next: ya(this.translate, xm.keepersChairPassageNextPhase, xm.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Va = "skyblockReachLogView",
      Da = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      ua = "Caught Fish",
      Pa = [1, 2, 4];

    function ta(mm, xm) {
      return mm.map((mm => ({
        ...mm,
        reachLogPageFish: mm.reachLogPageFish.map((mm => ({
          ...mm,
          reachLogFishFresh: xm(mm)
        })))
      })))
    }
    class Ja extends cm {
      constructor(mm, xm, Qm, Xm, Om) {
        super(mm, Qm, Xm), this.translate = xm, this.requestOpen = Om, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = mm => mm, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), am.e), this.emit(), this.requestOpen()))
        }, this.selectPage = mm => {
          this.pages.some((xm => xm.reachLogIslandId === mm)) && (this.selected = mm, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        if (this.received = !0, "status" === mm.reachLogMessageKind) return !0 === mm.reachLogNews && this.markNews(), this.serverFresh = mm.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const xm = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== mm.reachLogMessageKind)
          if (this.pageViews = null, this.pages = ta(mm.reachLogPages, (mm => mm.reachLogFishFresh || this.heldFresh.has(mm.reachLogFishItem))), this.letGoShown = mm.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, xm) this.showPages();
          else {
            for (const mm of this.pages)
              for (const xm of mm.reachLogPageFish) xm.reachLogFishFresh && this.heldFresh.add(xm.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(mm, xm, Qm) {
        this.translate = mm, this.pageViews = null, void 0 !== Qm && (this.itemName = Qm), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = ta(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var mm, xm, Qm, am;
        const Xm = this.pages.find((mm => mm.reachLogPageFish.some((mm => mm.reachLogFishFresh))));
        if (void 0 !== Xm) return Xm.reachLogIslandId;
        if (null !== this.selected && this.pages.some((mm => mm.reachLogIslandId === this.selected))) return this.selected;
        return null !== (mm = null !== (xm = null === (Qm = this.pages.filter((mm => mm.reachLogIslandAwake)).at(-1)) || void 0 === Qm ? void 0 : Qm.reachLogIslandId) && void 0 !== xm ? xm : null === (am = this.pages[0]) || void 0 === am ? void 0 : am.reachLogIslandId) && void 0 !== mm ? mm : null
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
        return this.pages.map((mm => {
          var xm;
          return {
            id: mm.reachLogIslandId,
            name: this.translate(mm.reachLogIslandNameKey),
            awake: mm.reachLogIslandAwake,
            gold: mm.reachLogPageGold,
            caught: mm.reachLogPageFish.filter((mm => mm.reachLogFishCaught && !mm.reachLogFishVisitor)).length,
            total: mm.reachLogPageFish.filter((mm => !mm.reachLogFishVisitor)).length,
            fish: mm.reachLogPageFish.map((mm => {
              const xm = mm.reachLogFishBestKg;
              return {
                itemName: mm.reachLogFishItem,
                name: mm.reachLogFishCaught ? this.itemName(mm.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: mm.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / mm.reachLogFishChance))
                }),
                best: mm.reachLogFishCaught ? null === xm ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: xm.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: mm.reachLogFishMarks,
                ribbons: Pa.map((xm => 0 !== (mm.reachLogFishRibbons & xm))),
                glimmer: 0 !== (8 & mm.reachLogFishRibbons),
                halo: 0 !== (32 & mm.reachLogFishRibbons),
                fresh: mm.reachLogFishFresh,
                visitor: mm.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (xm = mm.reachLogPageReturner) && void 0 !== xm ? xm : null)
          }
        }))
      }
      buildReturner(mm) {
        return null === mm ? null : {
          itemName: mm.reachLogReturnerFishItem,
          line: this.translate(mm.reachLogReturnerLineKey, {
            name: this.translate(mm.reachLogReturnerNameKey),
            trinket: this.translate(mm.reachLogReturnerTrinketKey)
          }),
          back: mm.reachLogReturnerBack
        }
      }
      receivePassagePhase(mm) {
        null !== this.passagePhase && this.passagePhase !== mm && (this.pagesCurrent = !1), this.passagePhase = mm
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Aa = "skyblockLampLightView";
    class Za {
      constructor(mm, xm, Qm) {
        this.LK = mm, this.translate = xm, this.requestCommand = Qm, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.UF = !1, this.getSnapshot = () => this.snapshot, this.setRelease = mm => {
          mm ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = mm => {
          this.send("buy", mm)
        }, this.socket = mm => {
          this.send("socket", null !== mm && void 0 !== mm ? mm : Nm)
        }, this.wearTint = mm => {
          this.send("tint", null !== mm && void 0 !== mm ? mm : Nm)
        }, this.setSituation = mm => {
          this.situation = mm, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        if (this.message = mm, null !== mm.lampLightShop && (this.shop = mm.lampLightShop), "open" === mm.lampLightKind && (this.refusalKey = null), "reply" === mm.lampLightKind) {
          var xm, Qm;
          const Om = mm.lampLightReplyTag,
            nm = null !== Om && Om === (null === (xm = this.pendingOff) || void 0 === xm ? void 0 : xm.tag);
          var am, Xm;
          if (nm ? this.settleOff() : null !== Om && Om === (null === (Qm = this.pending) || void 0 === Qm ? void 0 : Qm.tag) && this.settleReply(), this.refusalKey = mm.lampLightRefusalKey, null !== mm.lampLightBought && !nm) this.sparkle = {
            id: mm.lampLightBought,
            count: (null !== (am = null === (Xm = this.sparkle) || void 0 === Xm ? void 0 : Xm.count) && void 0 !== am ? am : 0) + 1
          }
        }
        mm.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === mm.lampLightKind && (this.lastGained = mm.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(mm) {
        mm !== this.atChair && (this.atChair = mm, mm && (this.refusalKey = null), this.emit())
      }
      setTranslator(mm, xm) {
        this.translate = mm, this.locale = null !== xm && void 0 !== xm ? xm : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.UF = !0
      }
      send(mm, xm) {
        var Qm;
        null === this.pending && "ready" === (null === (Qm = this.message) || void 0 === Qm ? void 0 : Qm.lampLightStatus) && this.atChair && (this.pending = this.request(mm, xm, (() => {
          this.pending = null
        })), this.emit())
      }
      request(mm, xm, Qm) {
        const Xm = ++this.lastTag,
          Om = setTimeout((() => {
            Qm(), this.emit()
          }), am.e);
        return this.requestCommand({
          lampLightVerb: mm,
          lampLightChoice: xm,
          lampLightCommandTag: Xm
        }), {
          tag: Xm,
          timeout: Om
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.UF || (this.snapshot = this.buildSnapshot(), this.LK(this.snapshot))
      }
      formatLight(mm) {
        return Math.floor(mm).toLocaleString(this.locale)
      }
      formatPercent(mm) {
        const xm = 100 * mm;
        return xm >= 10 ? Math.round(xm).toLocaleString(this.locale) : xm.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(mm, xm) {
        if ("bite" === mm) return this.translate("skyblockGame:lampLightBite", {
          seconds: (xm.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === mm) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(xm.lampLightRareChance)
        });
        if ("notice" === mm) return null === xm.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(xm.lampLightNoticeChance)
        });
        const Qm = "meter" === mm ? xm.lampLightMeterCatches : xm.lampLightBloomCatches;
        return null === Qm ? null : this.translate("meter" === mm ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Qm))
        })
      }
      oddsLines(mm, xm) {
        const Qm = (mm, xm) => {
            var Qm;
            return null !== (Qm = {
              bite: xm.lampLightBiteMs,
              rare: xm.lampLightRareChance,
              meter: xm.lampLightMeterCatches,
              bloom: xm.lampLightBloomCatches,
              notice: xm.lampLightNoticeChance
            } [mm]) && void 0 !== Qm ? Qm : 0
          },
          am = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Xm = [];
        for (const Om of ["bite", "rare", "meter", "bloom", "notice"]) {
          const nm = this.formatOdds(Om, mm),
            gm = this.formatOdds(Om, xm);
          if (null === nm || null === gm || "bite" !== Om && "rare" !== Om && nm === gm) continue;
          const Ym = Qm(Om, xm) - Qm(Om, mm),
            cm = am[Om] ? Ym < 0 : Ym > 0;
          Xm.push({
            label: Om,
            before: nm,
            after: gm,
            tone: nm === gm ? "same" : cm ? "better" : "worse"
          })
        }
        return Xm
      }
      charmView(mm, xm, Qm) {
        const am = mm.lampLightCharmId.charAt(0).toUpperCase() + mm.lampLightCharmId.slice(1),
          Xm = "bloom" === this.situation;
        return {
          id: mm.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${am}`),
          effect: this.translate(`skyblockGame:lampLightCharm${am}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(mm.lampLightCharmCost)
          }),
          owned: mm.lampLightCharmOwned,
          affordable: Qm >= mm.lampLightCharmCost,
          socketed: xm.lampLightSocketed === mm.lampLightCharmId,
          lines: this.oddsLines(Xm ? xm.lampLightBareBloom : xm.lampLightBareOpen, Xm ? mm.lampLightCharmBloom : mm.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var mm, xm, Qm, am;
        const Xm = this.message,
          Om = "ready" === (null === Xm || void 0 === Xm ? void 0 : Xm.lampLightStatus) ? this.shop : null,
          nm = null !== (mm = null === Xm || void 0 === Xm ? void 0 : Xm.lampLightBalance) && void 0 !== mm ? mm : 0,
          gm = this.atChair,
          Ym = "loading" === (null === Xm || void 0 === Xm ? void 0 : Xm.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Xm || void 0 === Xm ? void 0 : Xm.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          cm = "ready" !== (null === Xm || void 0 === Xm ? void 0 : Xm.lampLightStatus) || gm ? null !== (xm = this.refusalKey) && void 0 !== xm ? xm : Ym : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Xm && "locked" !== Xm.lampLightStatus,
          status: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.lampLightStatus) && void 0 !== Qm ? Qm : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(nm)
          }),
          releasing: null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.lampLightReleasing) && void 0 !== am && am,
          gained: null === Xm || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Xm || void 0 === Xm ? void 0 : Xm.lampLightStatus) && gm && null === this.pending,
          situation: this.situation,
          shop: null === Om ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Om.lampLightOddsRod,
              island: this.translate(Om.lampLightIslandNameKey)
            }),
            heldRod: null !== Om.lampLightHeldRod,
            charms: Om.lampLightCharms.map((mm => this.charmView(mm, Om, nm))),
            tints: Om.lampLightTints.map((mm => {
              const xm = mm.lampLightTintId,
                [Qm, am, Xm] = mm.lampLightTintColour;
              return {
                id: xm,
                name: this.translate(`skyblockGame:lampLightTint${xm.charAt(0).toUpperCase()}${xm.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(mm.lampLightTintCost)
                }),
                owned: mm.lampLightTintOwned,
                affordable: nm >= mm.lampLightTintCost,
                wearing: Om.lampLightTint === xm,
                colour: `rgb(${Qm}, ${am}, ${Xm})`
              }
            })),
            wearingIslandColours: null === Om.lampLightTint
          },
          notice: null === cm ? null : this.translate(cm),
          sparkle: this.sparkle
        }
      }
    }
    const ka = "skyblockMagmawardView";
    class oa {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.LK = mm, this.now = xm, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Mm.map((() => 0)), this.wornAt = Mm.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Dy(mm) {
        var xm, Qm;
        const am = Mm.map(((xm, Qm) => !0 === mm.magmawardPiecesWorn[Qm]));
        if (!am.includes(!0)) return this.snapshot = null, void this.LK(null);
        const Xm = this.now(),
          Om = this.snapshot;
        null === Om && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const nm = mm.magmawardFuelCarried,
          gm = !am.includes(!1);
        let Ym = null !== (xm = null === Om || void 0 === Om ? void 0 : Om.pulse) && void 0 !== xm ? xm : null,
          cm = null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.flare) && void 0 !== Qm ? Qm : null;
        mm.magmawardFuelBurned ? (Ym = "burn", cm = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Xm, this.flareAt = Xm) : null !== Om && nm > Om.fuel && (Ym = "gain", this.pulseToken++, this.pulseAt = Xm), gm && null !== Om && !Om.fullSet && (cm = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Xm, this.setLitAt = Xm);
        const Km = Mm.map(((mm, xm) => (am[xm] && null !== Om && !Om.pieces[xm].worn && (this.wornTokens[xm]++, this.wornAt[xm] = Xm), {
          itemName: mm,
          worn: am[xm],
          wornToken: this.wornTokens[xm],
          justWorn: am[xm] && this.isPlaying(this.wornAt[xm], Xm)
        })));
        this.snapshot = {
          pieces: Km,
          wornCount: am.filter(Boolean).length,
          fullSet: gm,
          fuel: nm,
          fuelState: nm <= 0 ? "empty" : nm <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Xm) ? Ym : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Xm) ? cm : null,
          flareToken: this.flareToken,
          setLit: gm && this.isPlaying(this.setLitAt, Xm),
          setLitToken: this.setLitToken
        }, this.LK(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.LK(null)
      }
      isPlaying(mm, xm) {
        return xm - mm < 1200
      }
    }
    const Sa = "skyblockGlowtideView";
    class Ta {
      constructor(mm) {
        this.LK = mm, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = mm => {
          this.arrow = mm, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Dy(mm) {
        this.bloom = mm.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.LK(null))
      }
      afterRender(mm, xm) {
        const Qm = this.bloom;
        if (null === Qm || null === mm) return;
        const am = Qm.glowtideBloomX - mm[0],
          Xm = Qm.glowtideBloomZ - mm[2],
          Om = Math.hypot(am, Xm),
          nm = this.snapshot,
          gm = null !== nm && void 0 !== nm && nm.inRange ? 1 : 0,
          Ym = Om <= 12.5 + gm && mm[1] - Qm.glowtideBloomY <= 10 + gm;
        !Ym || null !== nm && void 0 !== nm && nm.inRange || this.inRangeToken++;
        const cm = {
          colour: Qm.glowtideBloomColour,
          inRange: Ym,
          distance: Math.round(Om),
          inRangeToken: this.inRangeToken
        };
        (null === nm || cm.colour !== nm.colour || cm.inRange !== nm.inRange || !Ym && cm.distance !== nm.distance) && (this.snapshot = cm, this.LK(cm));
        const Km = em.c.computeShortestRotation(xm, (0, em.kb)([am, 0, Xm]));
        null === this.arrow || Math.abs(Km - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Km}rad)`, this.arrowTurn = Km)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.LK(null)
      }
    }
    const ra = "skyblockGlowMeterView";
    class da {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.LK = mm, this.now = xm, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Dy(mm) {
        const xm = this.now(),
          {
            glowMeterFill: Qm,
            glowMeterCapacity: am
          } = mm,
          Xm = Qm >= am,
          Om = this.snapshot;
        null !== Om && (Xm && !Om.full && (this.fullToken++, this.fullAt = xm), Om.full && !Xm ? (this.burstToken++, this.burstAt = xm) : Qm > Om.fill && (this.gainToken++, this.gainAt = xm)), this.snapshot = {
          fill: Qm,
          capacity: am,
          ratio: Math.min(1, Math.max(0, Qm / am)),
          full: Xm,
          rares: mm.glowMeterRares,
          ready: Xm && this.isPlaying(this.fullAt, xm),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, xm),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, xm),
          gainToken: this.gainToken
        }, this.LK(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.LK(null)
      }
      isPlaying(mm, xm) {
        return xm - mm < 2e3
      }
    }
    const sa = "skyblockHushWaitView";
    class Ga {
      constructor(mm) {
        this.LK = mm, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Dy(mm) {
        let {
          hushWaitMs: xm,
          hushWaitTotalMs: Qm,
          hushWaitLines: am
        } = mm;
        if (this.clearTimers(), this.token++, 0 === am.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (xm <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: am[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Xm = Math.max(null !== Qm && void 0 !== Qm ? Qm : xm, xm),
          Om = Xm - xm,
          nm = mm => Xm * mm / am.length,
          gm = mm => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Xm,
              elapsedMs: Om,
              line: am[mm],
              lineIndex: mm
            })
          };
        let Ym = 0;
        for (; Ym + 1 < am.length && nm(Ym + 1) <= Om;) Ym++;
        gm(Ym);
        for (let cm = Ym + 1; cm < am.length; cm++) this.later(nm(cm) - Om, (() => {
          gm(cm)
        }));
        this.later(xm, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(mm) {
        this.snapshot = mm, this.LK(mm)
      }
      later(mm, xm) {
        this.timers.push(setTimeout(xm, mm))
      }
      clearTimers() {
        for (const mm of this.timers) clearTimeout(mm);
        this.timers = []
      }
    }
    const fa = "skyblockTideChartsView",
      ha = 36e5,
      Ua = 864e5;

    function Na(mm, xm, Qm) {
      const [am, Xm, Om, nm] = mm.tideChartArea, gm = Math.floor(xm), Ym = Math.floor(Qm);
      return gm >= am && gm <= Om && Ym >= Xm && Ym <= nm
    }

    function wa(mm, xm, Qm) {
      const [am, Xm, Om, nm] = mm.tideChartWater;
      return function(mm, xm, Qm, am, Xm, Om) {
        const nm = 4 - im(Math.floor(Xm) - (mm - Qm), Qm);
        return 5 * im(Math.floor(Om) - (xm - am), am) + nm
      }(am, Xm, Om, nm, xm, Qm)
    }

    function Ia(mm, xm, Qm) {
      const am = mm.tideCharts;
      for (let Xm = 0; Xm < am.length; Xm++)
        if (Na(am[Xm], xm, Qm)) return am[Xm];
      return null
    }

    function Ea(mm, xm, Qm) {
      const am = Math.max(0, xm - Qm);
      return am > Ua ? mm("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(am / Ua))
      }) : am > ha ? mm("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(am / ha))
      }) : mm("skyblockGame:tideChartsTurnSoon")
    }
    class Ba extends cm {
      constructor(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(mm, Qm, am), this.translate = xm, this.now = Xm, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.wF = mm => {
          this.picked = mm, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        const xm = this.message;
        if (null !== xm)
          for (const am of mm.tideCharts) {
            var Qm;
            const mm = xm.tideCharts.find((mm => mm.tideChartIsland === am.tideChartIsland)),
              Xm = am.tideChartLit & ~(null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.tideChartLit) && void 0 !== Qm ? Qm : 0);
            void 0 !== mm && 0 !== Xm && (this.pulse = {
              island: am.tideChartIsland,
              cells: Xm,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = mm, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(mm, xm) {
        var Qm;
        const am = null === this.message || Number.isNaN(mm) ? null : Ia(this.message, mm, xm),
          Xm = null !== (Qm = null === am || void 0 === am ? void 0 : am.tideChartIsland) && void 0 !== Qm ? Qm : null,
          Om = null === am ? -1 : function(mm, xm, Qm) {
            const [am, Xm, Om, nm] = mm.tideChartWater;
            return function(mm, xm, Qm, am, Xm, Om, nm) {
              return ((Xm - mm) / (Qm + nm)) ** 2 + ((Om - xm) / (am + nm)) ** 2 <= 1
            }(am, Xm, Om, nm, xm, Qm, 2) ? wa(mm, xm, Qm) : -1
          }(am, mm, xm);
        return (Xm !== this.hereIsland || Om !== this.hereCell) && (this.hereIsland = Xm, this.hereCell = Om, null !== Xm && (this.lastIsland = Xm), !0)
      }
      afterRender(mm) {
        if (null === this.message) return;
        this.lastX = null === mm ? Number.NaN : mm[0], this.lastZ = null === mm ? Number.NaN : mm[2];
        const xm = this.locate(this.lastX, this.lastZ),
          Qm = this.expirePulses();
        (xm || Qm || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const mm = this.now();
        return !(!this.open || mm - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = mm, Ea(this.translate, this.message.tideChartTurnsInMs, mm - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(mm, xm) {
        const Qm = null === this.message ? null : Ia(this.message, mm, xm);
        if (null === Qm) return;
        const am = wa(Qm, mm, xm);
        0 === (Qm.tideChartPreBlank & 1 << am) && (this.cast = {
          island: Qm.tideChartIsland,
          cell: am,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const mm = this.now();
        let xm = !1;
        return 0 !== this.pulse.cells && mm - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, xm = !0), null !== this.cast && mm - this.cast.atMs >= 1500 && (this.cast = null, xm = !0), xm
      }
      setTranslator(mm) {
        this.translate = mm, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(mm, xm) {
        var Qm;
        return null !== (Qm = mm.tideCharts.find((mm => mm.tideChartIsland === xm))) && void 0 !== Qm ? Qm : null
      }
      describe(mm) {
        var xm, Qm, am;
        const Xm = mm.tideChartIsland,
          Om = [];
        for (let Fm = 0; Fm < 25; Fm++) {
          const xm = 1 << Fm;
          0 !== (mm.tideChartLit & xm) ? Om.push("lit") : 0 !== (mm.tideChartClear & xm) ? Om.push("clear") : 0 !== (mm.tideChartPreBlank & xm) ? Om.push("shore") : Om.push("water")
        }
        const nm = function(mm) {
            let xm = 0;
            for (let Qm = mm >>> 0; 0 !== Qm; Qm &= Qm - 1) xm++;
            return xm
          }(mm.tideChartLit),
          gm = mm.tideChartInkCount,
          Ym = this.translate(mm.tideChartIslandNameKey),
          cm = this.translate("skyblockGame:tideChartsLit", {
            lit: String(nm),
            ink: String(gm)
          }),
          Km = null === mm.tideChartPictureNameKey ? null : this.translate(mm.tideChartPictureNameKey),
          ym = this.hereIsland === Xm && -1 !== this.hereCell ? this.hereCell : null,
          em = [`${Ym}: ${cm}.`];
        if (null !== Km && em.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Km
          })), null !== ym) {
          const mm = Math.floor(ym / 5) + 1,
            xm = ym % 5 + 1;
          em.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(mm),
            column: String(xm)
          }))
        }
        return {
          island: Xm,
          islandName: Ym,
          cells: Om,
          hereCell: ym,
          lit: nm,
          ink: gm,
          litText: cm,
          pictureName: Km,
          gridLabel: em.join(" "),
          pulseCells: this.pulse.island === Xm ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (xm = this.cast) || void 0 === xm ? void 0 : xm.island) === Xm ? this.cast.cell : null,
          castToken: null !== (Qm = null === (am = this.cast) || void 0 === am ? void 0 : am.token) && void 0 !== Qm ? Qm : 0
        }
      }
      buildSnapshot() {
        var mm, xm, Qm;
        const am = this.message;
        if (null === am || 0 === am.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Xm = this.findChart(am, this.hereIsland),
          Om = null !== (mm = null !== (xm = null !== (Qm = this.findChart(am, this.open ? this.picked : null)) && void 0 !== Qm ? Qm : Xm) && void 0 !== xm ? xm : this.findChart(am, this.lastIsland)) && void 0 !== mm ? mm : am.tideCharts[0],
          nm = null === Xm ? null : this.describe(Xm);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: nm,
          card: Om === Xm ? nm : this.describe(Om),
          turnsText: Ea(this.translate, am.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(am.tideChartBookCount)
          }),
          tabs: am.tideCharts.map((mm => ({
            island: mm.tideChartIsland,
            name: this.translate(mm.tideChartIslandNameKey),
            selected: mm.tideChartIsland === Om.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const pa = "skyblockRegularsView",
      la = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Ma = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function ia(mm, xm) {
      return "given" === mm ? xm.given : "owed" === mm ? xm.owed : xm.goal
    }
    class Wa extends cm {
      constructor(mm, xm, Qm, am) {
        super(mm, Qm, am), this.translate = xm, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = mm => mm, this.openIsland = mm => {
          this.selected = mm, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = mm => {
          this.selected = mm, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        this.message = mm, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const mm = this.openedFromReachLog;
        return this.openedFromReachLog = !1, mm
      }
      setTranslator(mm, xm, Qm) {
        this.translate = mm, void 0 !== Qm && (this.itemName = Qm), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(mm, xm, Qm) {
        return {
          text: this.translate(ia(mm, xm), Qm),
          given: "given" === mm
        }
      }
      describeRegular(mm, xm) {
        const Qm = this.translate,
          am = null !== mm.regularKg,
          Xm = mm.regularMeetings,
          Om = am ? 0 === Xm ? Qm("skyblockGame:regularsNotMet") : 1 === Xm ? Qm("skyblockGame:regularsMeetingsOne") : Qm("skyblockGame:regularsMeetings", {
            count: Xm
          }) : "";
        return {
          id: mm.regularId,
          name: Qm(mm.regularNameKey),
          line: Qm(mm.regularLineKey),
          itemName: mm.regularFishItem,
          fishName: this.itemName(mm.regularFishItem),
          tagged: am,
          size: null === mm.regularKg ? Qm("skyblockGame:regularsNotTagged") : Qm("skyblockGame:regularsSize", {
            kg: mm.regularKg.toFixed(1)
          }),
          meetings: Om,
          chance: Qm("skyblockGame:regularsChance", {
            count: mm.regularOneInCasts
          }),
          resting: mm.regularRestingToday,
          gifts: [{
            text: Qm("skyblockGame:regularsGiftFlare"),
            given: Xm >= 3
          }, this.describeGift(mm.regularTintGift, la, {
            tint: Qm(mm.regularTintNameKey)
          })],
          history: [...mm.regularHistory].reverse().map((mm => {
            const am = mm.regularMeetingKg.toFixed(1),
              Xm = xm - mm.regularMeetingDay;
            return Xm <= 0 ? Qm("skyblockGame:regularsToday", {
              kg: am
            }) : Qm("skyblockGame:regularsDaysAgo", {
              days: Xm,
              kg: am
            })
          }))
        }
      }
      describeIsland(mm, xm) {
        return {
          id: mm.regularsIslandId,
          name: this.translate(mm.regularsIslandNameKey),
          charm: this.describeGift(mm.regularsCharmGift, Ma, {
            charm: this.translate(mm.regularsCharmNameKey)
          }),
          regulars: mm.regularsList.map((mm => this.describeRegular(mm, xm)))
        }
      }
      buildSnapshot() {
        var mm, xm, Qm, am;
        const Xm = this.message;
        if (null === Xm) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Om = Xm.regularsIslands.map((mm => this.describeIsland(mm, Xm.regularsToday))),
          nm = null !== (mm = null !== (xm = null === (Qm = Om.find((mm => mm.id === this.selected))) || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : null === (am = Om[0]) || void 0 === am ? void 0 : am.id) && void 0 !== mm ? mm : "";
        return {
          enabled: !0,
          open: this.open,
          selected: nm,
          islands: Om
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const ja = "skyblockHiddenWatersView";
    class qa {
      constructor(mm) {
        this.LK = mm, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Dy(mm) {
        this.snapshot = function(mm) {
          const [xm, Qm] = mm.hiddenWatersMapSize, am = (mm, am) => ({
            left: 1 - mm / xm,
            top: am / Qm
          }), Xm = new Map;
          for (const [nm, gm] of mm.hiddenWatersGlimpses) {
            var Om;
            const mm = null !== (Om = Xm.get(nm)) && void 0 !== Om ? Om : [];
            mm.push(gm), Xm.set(nm, mm)
          }
          return {
            found: mm.hiddenWatersFound,
            total: mm.hiddenWatersTotal,
            aspect: Qm / xm,
            pins: mm.hiddenWatersPins.map((mm => {
              let [xm, Qm] = mm;
              return am(xm, Qm)
            })),
            islands: mm.hiddenWatersIslands.map((mm => {
              let [Xm, Om, nm, gm] = mm;
              const {
                left: Ym,
                top: cm
              } = am(nm + 1, Om);
              return {
                left: Ym,
                top: cm,
                width: (nm + 1 - Xm) / xm,
                height: (gm + 1 - Om) / Qm
              }
            })),
            glimpses: Xm
          }
        }(mm), this.LK(this.snapshot)
      }
    }
    const za = "skyblockDialogueView";
    class La extends cm {
      constructor(mm, xm, Qm, am, Xm) {
        super(mm, Qm, am), this.translate = xm, this.requestDialogue = Xm, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = mm => {
          this.selection = {
            kind: "quest",
            questId: mm
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = mm => {
          this.selection = {
            kind: "character",
            npcId: mm
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Dy(mm) {
        this.received = !0, this.scripts = mm.questDialogueScripts, this.speakers = new Map(mm.questDialogueSpeakers.map((mm => [mm.dialogueSpeakerId, mm]))), this.emit()
      }
      setTranslator(mm) {
        this.translate = mm, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var mm;
        const xm = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...xm,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Qm = this.selection;
        if ("quest" === Qm.kind) {
          const mm = this.scripts.find((mm => mm.dialogueQuestId === Qm.questId));
          return {
            ...xm,
            characters: [],
            questFocus: Qm.questId,
            conversations: mm ? [this.conversation(mm)] : []
          }
        }
        const am = [];
        for (let Om = this.scripts.length - 1; Om >= 0; Om--) {
          const mm = this.scripts[Om].dialogueLines;
          for (let xm = mm.length - 1; xm >= 0; xm--) am.includes(mm[xm].dialogueSpeakerId) || am.push(mm[xm].dialogueSpeakerId)
        }
        const Xm = null !== Qm.npcId && am.includes(Qm.npcId) ? Qm.npcId : null !== (mm = am[0]) && void 0 !== mm ? mm : null;
        return {
          ...xm,
          characters: am.map((mm => {
            var xm, Qm;
            return {
              id: mm,
              styling: null !== (xm = null === (Qm = this.speakers.get(mm)) || void 0 === Qm ? void 0 : Qm.dialogueSpeakerStyling) && void 0 !== xm ? xm : mm,
              selected: mm === Xm
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((mm => mm.dialogueLines.some((mm => mm.dialogueSpeakerId === Xm)))).map((mm => this.conversation(mm))).reverse()
        }
      }
      conversation(mm) {
        let xm = null;
        return {
          questId: mm.dialogueQuestId,
          questName: this.translate(mm.dialogueQuestNameKey),
          completed: mm.dialogueQuestCompleted,
          lines: mm.dialogueLines.map(((mm, Qm) => {
            var am;
            const Xm = mm.dialogueSpeakerId === xm || null === (am = this.speakers.get(mm.dialogueSpeakerId)) || void 0 === am ? void 0 : am.dialogueSpeakerStyling;
            return xm = mm.dialogueSpeakerId, {
              key: Qm,
              display: {
                line: {
                  translationKey: mm.dialogueLineKey,
                  params: this.params(mm.dialogueLineParams)
                },
                speakerName: Xm,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(mm) {
        if (void 0 !== mm) return Object.fromEntries(Object.entries(mm).map((mm => {
          let [xm, Qm] = mm;
          return [xm, "string" === typeof Qm ? Qm : this.translate(Qm.translationKey)]
        })))
      }
    }
    var Ca = Qm(428),
      Ra = Qm(1518),
      Ha = Qm(89);
    const mX = "skyblockAutographsView";

    function xX(mm) {
      const xm = Ca.k[mm];
      return {
        label: xm.chatTag.map((mm => mm.str)).join(""),
        icon: xm.icon,
        colour: xm.mainRGB
      }
    }
    class QX extends cm {
      constructor(mm) {
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = xm, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Dy(mm) {
        this.signatures = mm.autographSignatures, mm.autographOpen ? this.show() : this.emit()
      }
      setTranslator(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = xm, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var mm;
        const xm = null !== (mm = this.signatures) && void 0 !== mm ? mm : [],
          Qm = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          am = [...xm].sort(((mm, xm) => Number(null !== xm.autographRank) - Number(null !== mm.autographRank) || xm.autographSignedAtMs - mm.autographSignedAtMs)).map((mm => ({
            key: `${mm.autographSignedAtMs}|${mm.autographSignerName}`,
            name: (0, Ra.b)(mm.autographSignerName, !Ha.featureFlags.canSeeRealPlayerNames),
            rank: null === mm.autographRank ? null : xX(mm.autographRank),
            signedOn: Qm.format(mm.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: am,
          total: am.length,
          rankTotal: am.filter((mm => null !== mm.rank)).length
        }
      }
    }
    const aX = "skyblockHudView",
      XX = () => {},
      OX = {
        getItem: () => null,
        setItem: XX,
        removeItem: XX
      };
    class nX {
      constructor(mm) {
        let {
          translate: xm,
          translateWithIcons: Qm,
          setMenuOpen: am = XX,
          dismissMenu: Xm = () => {
            am(!1)
          },
          publishSkills: Om = XX,
          publishQuests: nm = XX,
          publishQuestNotification: gm = XX,
          publishDungeons: Ym = XX,
          publishCollections: cm = XX,
          publishMap: Km = XX,
          publishHud: em = XX,
          publishPortalTransit: Fm = XX,
          publishDailyReward: bm = XX,
          publishMailbox: Vm = XX,
          publishQuestGraph: Dm = XX,
          publishForge: um = XX,
          publishSmuggler: Pm = XX,
          publishKeepersChair: tm = XX,
          publishReachLog: Jm = XX,
          publishLampLight: Am = XX,
          publishMagmaward: Zm = XX,
          publishGlowtide: om = XX,
          publishGlowMeter: Sm = XX,
          publishHushWait: Tm = XX,
          publishPassage: rm = XX,
          publishTideCharts: dm = XX,
          publishRegulars: sm = XX,
          publishHiddenWaters: Gm = XX,
          publishDialogue: fm = XX,
          publishAutographs: hm = XX,
          isLoadingScreenUp: Um = () => !1,
          onDailyRewardCoinLanded: Nm = XX,
          onDailyRewardStarted: wm = XX,
          onDailyRewardFinished: Im = XX,
          onDailyRewardItemLanded: Em = XX,
          onMailboxStarted: Bm = XX,
          journeyStorage: pm = OX,
          requestTracking: lm = XX,
          requestTravel: Mm = XX,
          requestDungeonEnter: im = XX,
          requestQuestJump: Wm = XX,
          requestQuestArrive: jm = XX,
          requestForge: qm = XX,
          requestSmuggle: zm = XX,
          requestKeepersChairAim: Lm = XX,
          requestReachLogOpen: Cm = XX,
          requestLampLight: Rm = XX,
          requestDialogue: Hm = XX
        } = mm;
        this.navigation = void 0, this.map = void 0, this.compass = new km, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = mm => mm, this.close = () => {
          for (const mm of this.panels) mm.close()
        }, this.setMenuOpen = am, this.publishHud = em, this.portalTransit = new SQ(Fm, pm), this.magmaward = new oa(Zm), this.glowtide = new Ta(om), this.glowMeter = new da(Sm), this.hushWait = new Ga(Tm), this.dailyReward = new dQ(bm, (() => Um() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (mm => {
          this.quests.setNotificationsHeld(mm)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Nm, wm, Im, Em);
        const mx = mm => {
          this.panels.some((mm => mm.isOpen())) || (mm ? Xm() : this.setMenuOpen(!1))
        };
        this.skills = new qx(Om, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), xm, void 0, void 0, mx), this.quests = new Hx(nm, lm, xm, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, mx, gm), this.dungeons = new QQ(Ym, xm, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, mx, im), this.collections = new ZQ(cm, xm, (() => {
          this.beforePanelOpen(this.collections)
        }), mx), this.map = new ym(Km, Mm, xm, (() => {
          this.beforePanelOpen(this.map)
        }), mx), this.questGraph = new BQ(Dm, xm, (() => {
          this.beforePanelOpen(this.questGraph)
        }), mx, Wm, jm, pm), this.forge = new Oa(um, xm, (() => {
          this.beforePanelOpen(this.forge)
        }), mx, qm), this.smuggler = new Ya(Pm, xm, (() => {
          this.beforePanelOpen(this.smuggler)
        }), mx, zm), this.lampLight = new Za(Am, xm, Rm), this.keepersChair = new ba(tm, xm, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (mm => {
          this.lampLight.onChairClosed(), mx(mm)
        }), Lm), this.reachLog = new Ja(Jm, xm, (() => {
          this.beforePanelOpen(this.reachLog)
        }), mx, Cm), this.passage = new ea(rm, xm, (() => {
          this.beforePanelOpen(this.passage)
        }), mx), this.tideCharts = new Ba(dm, xm, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), mx), this.regulars = new Wa(sm, xm, (() => {
          this.beforePanelOpen(this.regulars)
        }), (mm => {
          this.regulars.takeReturnToReachLog() && !mm && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), mx(mm)
        })), this.hiddenWaters = new qa(Gm), this.dialogue = new La(fm, xm, (() => {
          this.beforePanelOpen(this.dialogue)
        }), mx, Hm), this.autographs = new QX(hm, (() => {
          this.beforePanelOpen(this.autographs)
        }), mx), this.mailbox = new UQ(Vm, (() => Um() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Bm), this.quests.translateWithIcons = null !== Qm && void 0 !== Qm ? Qm : null, this.skills.onLevelUp = mm => {
          this.quests.notify(mm)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Wx(this.map, this.quests, this.compass, xm)
      }
      getHudSnapshot() {
        const mm = this.hudSnapshot,
          xm = this.dailyReward.getHeldCoins();
        return null === mm || xm <= 0 || !("hudPurseCoins" in mm) ? mm : {
          ...mm,
          hudPurseCoins: Math.max(0, mm.hudPurseCoins - xm)
        }
      }
      receiveHud(mm) {
        this.hudSnapshot = mm, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(mm) {
        this.setMenuOpen(!0);
        const xm = mm === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = mm;
        for (const Qm of this.panels) Qm === mm || xm && Qm === this.reachLog || Qm.close();
        this.openingPanel = null
      }
      setTranslator(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm => this.resolveItemName(xm, mm);
        this.quests.translateWithIcons = null !== Qm && void 0 !== Qm ? Qm : null, this.navigation.setTranslator(mm, xm), this.lampLight.setTranslator(mm, xm), this.mailbox.setItemName(am);
        for (const Xm of this.panels) Xm.setTranslator(mm, xm, am)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const mm of this.panels) mm.dispose()
      }
    }
    var gX = Qm(1349),
      YX = Qm.n(gX),
      vX = Qm(16),
      cX = Qm(42764),
      KX = Qm(7065),
      yX = Qm(2873),
      eX = Qm(2653),
      FX = Qm(10667),
      bX = Qm(1469),
      VX = Qm(1920),
      DX = Qm(2325);
    const uX = ".SkyblockQuestChecklist",
      PX = "data-tight",
      tX = "--steps-spare",
      JX = [null, "address", "clock"];

    function AX(mm) {
      const xm = () => {
        var xm, Qm;
        const am = mm.querySelector(uX),
          Xm = [...null !== (xm = null === am || void 0 === am ? void 0 : am.querySelectorAll(".SkyblockQuestStep.active, .SkyblockQuestStep.ready")) && void 0 !== xm ? xm : []],
          Om = null !== (Qm = null === am || void 0 === am ? void 0 : am.querySelector(".SkyblockQuestStep.ready")) && void 0 !== Qm ? Qm : Xm[0];
        if (mm.removeAttribute(PX), !am) return;
        const nm = (xm, Qm) => {
          am.style.removeProperty(tX);
          const Xm = JX.some((Xm => (null !== Xm && mm.setAttribute(PX, Xm), Qm.getBoundingClientRect().bottom - xm.getBoundingClientRect().top <= am.clientHeight + 1))),
            Om = am.getBoundingClientRect().top - am.scrollTop,
            nm = Qm.getBoundingClientRect().bottom - Om - am.clientHeight,
            gm = mm => mm.getBoundingClientRect().top - Om,
            Ym = [...am.children].map(gm).filter((mm => mm >= nm)),
            cm = nm > DX.e ? Math.min(gm(xm), ...Ym) : 0,
            Km = Math.ceil(cm - (am.scrollHeight - am.clientHeight));
          return cm > 0 && Km > 0 && am.style.setProperty(tX, `${Km}px`), am.scrollTop = cm, Xm
        };
        Om ? nm(Xm[0], Xm[Xm.length - 1]) || nm(Om, Xm[Xm.length - 1]) : (am.style.removeProperty(tX), am.scrollTop = 0)
      };
      let Qm = 0;
      const am = new MutationObserver((() => {
          cancelAnimationFrame(Qm), Qm = requestAnimationFrame(xm)
        })),
        Xm = new ResizeObserver(xm);
      return Xm.observe(mm.parentElement), am.observe(mm, {
        subtree: !0,
        childList: !0,
        characterData: !0,
        attributeFilter: ["class"]
      }), {
        layout: xm,
        clear: () => {
          am.disconnect(), Xm.disconnect(), cancelAnimationFrame(Qm), mm.removeAttribute(PX);
          const xm = mm.querySelector(uX);
          null === xm || void 0 === xm || xm.style.removeProperty(tX), null === xm || void 0 === xm || xm.scrollTo(0, 0)
        }
      }
    }
    var ZX = Qm(1375);
    const kX = {
      leastRem: 14,
      leastWidthShare: .75,
      belowSelector: ".SkyblockMinimap",
      belowMenuIconsRem: 22
    };

    function oX(mm) {
      let {
        controller: xm,
        minimap: Qm,
        children: am
      } = mm;
      const Xm = (0, VX.h)(aX, xm.getHudSnapshot()),
        [Om, nm] = (0, Sm.useState)(xm.skills.getSnapshot().overallLevel);
      (0, VX.d)(jx, (mm => {
        nm(mm.overallLevel)
      }));
      const gm = (0, Sm.useRef)(null);
      (0, VX.d)(rQ, (mm => {
        ! function(mm, xm) {
          if (null === mm || "function" !== typeof mm.animate) return;
          const Qm = xm ? 1.35 : 1.15;
          mm.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Qm})`
          }, {
            transform: "scale(1)"
          }], {
            duration: xm ? 320 : 160,
            easing: "ease-out"
          }), mm.classList.toggle("Receiving", !xm), xm && (mm.classList.remove("Shine"), mm.offsetWidth, mm.classList.add("Shine"))
        }(gm.current, mm)
      }));
      const {
        t: Ym
      } = (0, bX.A)(), {
        isTouchScreen: cm
      } = (0, vX.s)(["isTouchScreen"]), [Km, ym] = (0, Sm.useState)(null);
      return (0, KX.t)(Km, ".SkyblockRightHud", ".SkyblockRightHud", kX), (0, KX.u)(Km, AX), null !== Xm || Qm ? (0, ZX.jsx)(cX.c, {
        placement: "topRight",
        children: (0, ZX.jsxs)("div", {
          className: YX()("SkyblockRightHud", {
            TouchScreen: cm
          }),
          children: [Qm, null !== Xm && (0, ZX.jsxs)("div", {
            ref: ym,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Xm ? (0, ZX.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Xm.hudHelpText
            }) : (0, ZX.jsxs)(ZX.Fragment, {
              children: [(0, ZX.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, ZX.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, ZX.jsx)("strong", {
                    style: {
                      color: em.s.cyanUiText
                    },
                    children: Ym(Xm.hudZoneNameKey)
                  }), null !== Om && (0, ZX.jsx)("span", {
                    style: {
                      color: em.s.goldUiText
                    },
                    children: Ym("skyblockGame:level", {
                      level: (0, FX.f)(Om)
                    })
                  })]
                }), (0, ZX.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: gm,
                  children: [(0, ZX.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, ZX.jsx)(yX.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, FX.f)(Xm.hudPurseCoins)]
                })]
              }), Xm.hudClockText.length > 0 && (0, ZX.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, ZX.jsx)(eX.b, {
                  text: Xm.hudClockText
                })
              })]
            }), am, "hudZoneNameKey" in Xm && (0, ZX.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var SX = Qm(66245);

    function TX(mm) {
      let {
        controller: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)();
      return (0, ZX.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: xm.display.mountPlayer,
        title: Qm("skyblockGame:mapYouAreHere"),
        children: (0, ZX.jsx)(SX.b, {
          icon: "player"
        })
      })
    }
    const rX = Qm(66426),
      dX = Object.fromEntries(rX.keys().map((mm => [mm.replace(/^\.\/(.*)\.png$/, "$1"), rX(mm)])));

    function sX(mm, xm) {
      var Qm;
      return null !== (Qm = dX[mm]) && void 0 !== Qm ? Qm : dX[xm]
    }

    function GX(mm) {
      let {
        imageKey: xm,
        fallbackImageKey: Qm,
        geometryKey: am,
        alt: Xm,
        className: Om
      } = mm;
      const [nm, gm] = (0, Sm.useState)((() => function(mm, xm) {
        return [{
          id: 0,
          imageKey: mm,
          geometryKey: xm,
          phase: "shown"
        }]
      }(xm, am))), Ym = function(mm, xm, Qm) {
        const am = mm[mm.length - 1];
        if (am.imageKey === xm && am.geometryKey === Qm) return mm;
        const Xm = {
          id: am.id + 1,
          imageKey: xm,
          geometryKey: Qm,
          phase: "entering"
        };
        return am.geometryKey === Qm ? [{
          ...am,
          phase: "leaving"
        }, Xm] : [Xm]
      }(nm, xm, am);
      return Ym !== nm && gm(Ym), (0, ZX.jsx)(ZX.Fragment, {
        children: Ym.map((mm => (0, ZX.jsx)("img", {
          className: YX()("SkyblockMapTerrainImage", Om, {
            Entering: "entering" === mm.phase,
            Leaving: "leaving" === mm.phase
          }),
          src: sX(mm.imageKey, Qm),
          alt: "leaving" === mm.phase ? "" : Xm,
          onAnimationEnd: () => {
            gm((xm => function(mm, xm) {
              return mm.flatMap((mm => mm.id !== xm ? [mm] : "leaving" === mm.phase ? [] : [{
                ...mm,
                phase: "shown"
              }]))
            }(xm, mm.id)))
          }
        }, mm.id)))
      })
    }
    var fX = Qm(7663),
      hX = Qm(1934);

    function UX(mm) {
      if ("Tab" !== mm.key) return;
      const xm = Array.from(mm.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Qm = xm.indexOf(document.activeElement);
      var am;
      if (mm.shiftKey && Qm <= 0) mm.preventDefault(), null === (am = xm.at(-1)) || void 0 === am || am.focus();
      else if (!mm.shiftKey && (-1 === Qm || Qm === xm.length - 1)) {
        var Xm;
        mm.preventDefault(), null === (Xm = xm[0]) || void 0 === Xm || Xm.focus()
      }
    }

    function NX() {
      const mm = (0, Sm.useRef)(null);
      return (0, Sm.useCallback)((xm => {
        var Qm;
        xm ? (mm.current = document.activeElement, xm.focus()) : null === (Qm = mm.current) || void 0 === Qm || Qm.focus()
      }), [])
    }

    function wX(mm) {
      let {
        percent: xm,
        label: Qm,
        levelUpToken: am,
        colour: Xm
      } = mm;
      return (0, ZX.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Qm,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": xm,
        "aria-valuetext": Qm,
        children: [(0, ZX.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${xm/100})`
          }
        }), null !== am && void 0 !== am && (0, ZX.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Xm
          }
        }, am)]
      })
    }

    function IX(mm) {
      let {
        mount: xm
      } = mm;
      return (0, ZX.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: xm,
        hidden: !0,
        children: (0, ZX.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, ZX.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, ZX.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function EX(mm, xm, Qm, am) {
      (0, Sm.useLayoutEffect)((() => {
        const Xm = mm.current;
        if (!Qm || null === xm || void 0 === xm || !xm.local || !Xm) return;
        const Om = Array.from(Xm.querySelectorAll(".SkyblockMapNode")),
          nm = [...xm.points, ...xm.portals],
          gm = () => {
            const mm = Xm.clientWidth,
              Qm = Xm.clientHeight,
              gm = Om.map(((Xm, Om) => {
                const gm = nm[Om];
                return {
                  id: gm.id,
                  portal: Om >= xm.points.length,
                  x: gm.position[0] * mm / 100,
                  y: gm.position[1] * Qm / 100,
                  width: Xm.offsetWidth / am,
                  height: Xm.offsetHeight / am
                }
              })),
              Ym = new Map(nm.map(((mm, xm) => [mm.id, Om[xm]])));
            for (const xm of function(mm, xm, Qm) {
                const am = [],
                  Xm = [...mm].sort(((mm, xm) => Number(xm.portal) - Number(mm.portal) || mm.id.localeCompare(xm.id)));
                for (const Om of Xm) {
                  const mm = mm => Math.max(Om.width / 2, Math.min(xm - Om.width / 2, mm)),
                    Xm = mm => Math.max(Om.height / 2, Math.min(Qm - Om.height / 2, mm)),
                    nm = [mm(Om.x)],
                    gm = [Xm(Om.y)];
                  for (const xm of am) nm.push(mm(xm.x - (xm.width + Om.width) / 2 - 4), mm(xm.x + (xm.width + Om.width) / 2 + 4)), gm.push(Xm(xm.y - (xm.height + Om.height) / 2 - 4), Xm(xm.y + (xm.height + Om.height) / 2 + 4));
                  let Ym = {
                      ...Om,
                      x: nm[0],
                      y: gm[0]
                    },
                    cm = 1 / 0,
                    Km = 1 / 0;
                  for (const xm of new Set(nm))
                    for (const mm of new Set(gm)) {
                      let Qm = 0;
                      for (const nm of am) Qm += Math.max(0, (Om.width + nm.width) / 2 + 4 - Math.abs(xm - nm.x)) * Math.max(0, (Om.height + nm.height) / 2 + 4 - Math.abs(mm - nm.y));
                      const Xm = (xm - Om.x) ** 2 + (mm - Om.y) ** 2;
                      (Qm < cm || Qm === cm && Xm < Km) && (Ym = {
                        ...Om,
                        x: xm,
                        y: mm
                      }, cm = Qm, Km = Xm)
                    }
                  am.push(Ym)
                }
                return am
              }(gm, mm, Qm)) {
              const mm = Ym.get(xm.id);
              mm.style.left = `${xm.x}px`, mm.style.top = `${xm.y}px`
            }
          };
        gm();
        const Ym = new ResizeObserver(gm);
        Ym.observe(Xm);
        for (const mm of Om) Ym.observe(mm);
        return () => {
          Ym.disconnect()
        }
      }), [mm, xm, Qm, am])
    }
    var BX = Qm(66236),
      pX = Qm(66224);

    function lX(mm) {
      var xm, Qm, am, Xm;
      let {
        controller: Om,
        navigation: nm
      } = mm;
      const gm = (0, VX.h)(Km, Om.getSnapshot()),
        {
          t: Ym
        } = (0, bX.A)(),
        cm = NX(),
        ym = gm.presentation,
        em = (0, Sm.useRef)(null),
        Fm = (0, Sm.useRef)(null),
        bm = Boolean(gm.open && (null === ym || void 0 === ym ? void 0 : ym.local) && ym.background),
        Vm = (0, BX.e)(em, bm, `${gm.open}|${gm.tab}|${null===ym||void 0===ym||null===(xm=ym.background)||void 0===xm?void 0:xm.geometryKey}`, null !== (Qm = null === ym || void 0 === ym || null === (am = ym.background) || void 0 === am ? void 0 : am.ratio) && void 0 !== Qm ? Qm : 2);
      if (EX(Fm, ym, gm.open, Vm.view.zoom), !ym || !gm.open) return null;
      const Dm = ym.local ? ym.background : null,
        um = {
          "--map-ratio": String(null !== (Xm = null === Dm || void 0 === Dm ? void 0 : Dm.ratio) && void 0 !== Xm ? Xm : 2),
          backgroundColor: null === Dm || void 0 === Dm ? void 0 : Dm.colour
        },
        Pm = {
          "--map-zoom": String(Vm.view.zoom),
          transform: `translate(${100*Vm.view.x}%, ${100*Vm.view.y}%) scale(${Vm.view.zoom})`
        };
      return (0, ZX.jsx)(fX.e, {
        show: gm.open,
        close: Om.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: cm,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZX.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Ym("skyblockGame:map")
              }), ym.minimap && (0, ZX.jsx)("p", {
                children: ym.minimap.caption
              })]
            }), (0, ZX.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((mm => (0, ZX.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": mm === gm.tab ? "true" : void 0,
                className: YX()({
                  Selected: mm === gm.tab
                }),
                "aria-pressed": mm === gm.tab,
                onClick: () => {
                  Om.selectTab(mm)
                },
                children: Ym("local" === mm ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, mm)))
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              onClick: Om.dismiss
            })]
          }), (0, ZX.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, ZX.jsxs)("div", {
              ref: em,
              className: YX()("SkyblockMapCanvas", {
                Local: ym.local,
                Overview: !ym.local,
                Zoomed: Vm.view.zoom > 1
              }),
              style: um,
              children: [(0, ZX.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: bm ? Pm : void 0,
                children: (0, ZX.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Fm,
                  children: [Dm && (0, ZX.jsx)(GX, {
                    className: "SkyblockMapTerrain",
                    imageKey: Dm.imageKey,
                    fallbackImageKey: Dm.fallbackImageKey,
                    geometryKey: Dm.geometryKey,
                    alt: Dm.label
                  }), ym.local && (0, ZX.jsx)(IX, {
                    mount: nm.display.mountMapSearchArea
                  }), !ym.local && (0, ZX.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: ym.connections.map((mm => (0, ZX.jsx)("line", {
                      className: YX()({
                        Explored: mm.explored
                      }),
                      x1: mm.start[0],
                      y1: mm.start[1],
                      x2: mm.end[0],
                      y2: mm.end[1]
                    }, mm.id)))
                  }), ym.points.map((mm => {
                    const xm = !ym.local && mm.thumbnail ? dX[mm.thumbnail] : void 0;
                    return (0, ZX.jsxs)("div", {
                      className: YX()("SkyblockMapNode", {
                        Current: mm.current
                      }),
                      style: {
                        left: `${mm.position[0]}%`,
                        top: `${mm.position[1]}%`
                      },
                      children: [(0, ZX.jsxs)(hX.f, {
                        className: YX()("SkyblockMapPin", {
                          Unknown: !mm.visited,
                          Current: mm.current
                        }),
                        disabled: gm.pending,
                        onClick: () => {
                          Om.travel(mm.travelKind, mm.travelId)
                        },
                        children: [xm && (0, ZX.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: xm,
                          alt: ""
                        }), !xm && (0, ZX.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, ZX.jsx)(SX.b, {
                            icon: mm.icon
                          })
                        }), (0, ZX.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: mm.name
                        })]
                      }), mm.current && (0, ZX.jsx)("span", {
                        className: YX()("SkyblockMapHereBadge", {
                          Above: mm.position[1] > 50
                        }),
                        children: Ym("skyblockGame:mapYouAreHere")
                      })]
                    }, mm.id)
                  })), ym.portals.map((mm => (0, ZX.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${mm.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${mm.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, ZX.jsxs)(hX.f, {
                      className: "SkyblockMapPin",
                      disabled: gm.pending,
                      onClick: () => {
                        Om.travel(mm.travelKind, mm.travelId)
                      },
                      children: [(0, ZX.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: mm.colour
                        },
                        "aria-hidden": "true",
                        children: (0, ZX.jsx)(SX.b, {
                          icon: mm.icon
                        })
                      }), (0, ZX.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: mm.name
                      })]
                    })
                  }, mm.id))), ym.local && (0, ZX.jsx)(TX, {
                    controller: nm
                  })]
                })
              }), bm && (0, ZX.jsx)(pX.c, {
                zoom: Vm,
                zoomInLabel: Ym("skyblockGame:mapZoomIn"),
                zoomOutLabel: Ym("skyblockGame:mapZoomOut")
              }), (0, ZX.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: gm.feedback
              })]
            })
          }), (0, ZX.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [ym.progress && (0, ZX.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, ZX.jsx)("span", {
                children: ym.progress
              }), (0, ZX.jsx)(wX, {
                percent: ym.percent,
                label: ym.progress
              })]
            }), ym.noLandmarks && (0, ZX.jsx)("span", {
              children: Ym("skyblockGame:mapNoLandmarks")
            }), ym.canTravel && (0, ZX.jsx)("span", {
              className: "SkyblockMapHint",
              children: Ym("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function MX(mm) {
      let {
        view: xm,
        controller: Qm,
        navigation: am
      } = mm;
      const {
        t: Xm
      } = (0, bX.A)(), {
        isTouchScreen: Om
      } = (0, vX.s)(["isTouchScreen"]);
      return (0, ZX.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Xm("skyblockGame:mapLocal"),
        children: [Om && (0, ZX.jsx)(hX.f, {
          className: "SkyblockMinimapOpen",
          onClick: Qm.showLocal,
          children: Xm("skyblockGame:map")
        }), (0, ZX.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: xm.colour
          },
          children: [(0, ZX.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: am.display.mountTerrain,
            style: {
              width: xm.width,
              height: xm.height
            },
            children: [(0, ZX.jsx)(GX, {
              imageKey: xm.imageKey,
              fallbackImageKey: xm.fallbackImageKey,
              geometryKey: xm.geometryKey,
              alt: xm.label
            }), (0, ZX.jsx)(IX, {
              mount: am.display.mountMinimapSearchArea
            }), xm.markers.map((mm => (0, ZX.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${mm.position[0]}%`,
                top: `${mm.position[1]}%`,
                color: mm.colour
              },
              title: mm.name,
              children: (0, ZX.jsx)(SX.b, {
                icon: mm.icon
              })
            }, mm.id)))]
          }), (0, ZX.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Xm("skyblockGame:mapYouAreHere"),
            children: (0, ZX.jsx)(SX.b, {
              icon: "player"
            })
          })]
        }), (0, ZX.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: xm.caption
        })]
      })
    }

    function iX(mm) {
      let {
        controller: xm
      } = mm;
      return (0, ZX.jsxs)("div", {
        className: "SkyblockCompass",
        ref: xm.display.mountCompass,
        children: [(0, ZX.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, ZX.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, ZX.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function WX(mm) {
      let {
        controller: xm,
        surface: Qm
      } = mm;
      const {
        t: am
      } = (0, bX.A)(), Xm = (0, VX.h)(jx, xm.getSnapshot()), Om = NX();
      return Xm.enabled ? (0, ZX.jsxs)(ZX.Fragment, {
        children: ["hud" === Qm && (0, ZX.jsx)(cX.c, {
          placement: "statBars",
          children: Xm.hud && (0, ZX.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Xm.hud.colour
            },
            children: [(0, ZX.jsx)(wX, {
              percent: Xm.hud.skill.percent,
              label: Xm.hud.skill.xp,
              levelUpToken: Xm.hud.levelUpToken,
              colour: Xm.hud.colour
            }), (0, ZX.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, ZX.jsxs)("span", {
                children: [Xm.hud.skill.label, " \xb7 ", Xm.hud.skill.level]
              }), (0, ZX.jsx)("span", {
                children: Xm.hud.gain
              })]
            })]
          })
        }), "hud" === Qm && (0, ZX.jsx)(cX.c, {
          children: Xm.hud && (0, ZX.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, ZX.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, ZX.jsx)("strong", {
                children: Xm.hud.skill.label
              }), (0, ZX.jsx)("span", {
                children: Xm.hud.gain
              })]
            }), (0, ZX.jsx)(wX, {
              percent: Xm.hud.skill.percent,
              label: Xm.hud.skill.xp,
              levelUpToken: Xm.hud.levelUpToken,
              colour: Xm.hud.colour
            }), (0, ZX.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, ZX.jsx)("span", {
                children: Xm.hud.skill.level
              }), (0, ZX.jsx)("span", {
                children: Xm.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Qm && (0, ZX.jsx)(fX.e, {
          show: Xm.open,
          close: xm.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ZX.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Om,
            onKeyDown: UX,
            children: [(0, ZX.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ZX.jsxs)("div", {
                children: [(0, ZX.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: am("skyblockGame:skills")
                }), (0, ZX.jsx)("p", {
                  children: am("skyblockGame:skillsIntro")
                })]
              }), (0, ZX.jsx)(hX.h, {
                padIgnore: !0,
                onClick: xm.dismiss
              })]
            }), (0, ZX.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, ZX.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Xm.skills.map((mm => (0, ZX.jsxs)(hX.f, {
                  className: YX()("SkyblockSkillCard", {
                    Selected: mm.selected
                  }),
                  ariaPressed: mm.selected,
                  onClick: () => {
                    xm.select(mm.id)
                  },
                  children: [(0, ZX.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, ZX.jsx)(yX.d, {
                      itemName: mm.icon,
                      amount: 0
                    })
                  }), (0, ZX.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, ZX.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, ZX.jsx)("strong", {
                        children: mm.label
                      }), (0, ZX.jsx)("span", {
                        children: mm.level
                      })]
                    }), (0, ZX.jsx)(wX, {
                      percent: mm.percent,
                      label: `${mm.label}: ${mm.xp}`
                    }), (0, ZX.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: mm.xp
                    })]
                  })]
                }, mm.id)))
              }), Xm.detail && (0, ZX.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, ZX.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, ZX.jsx)(yX.d, {
                    itemName: Xm.detail.icon,
                    amount: 0
                  })
                }), (0, ZX.jsx)("h3", {
                  children: Xm.detail.label
                }), (0, ZX.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Xm.detail.level
                }), (0, ZX.jsx)("p", {
                  children: Xm.detail.description
                }), (0, ZX.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, ZX.jsx)("strong", {
                    children: am("skyblockGame:currentBenefit")
                  }), (0, ZX.jsx)("span", {
                    children: Xm.detail.benefit
                  })]
                }), (0, ZX.jsx)(wX, {
                  percent: Xm.detail.percent,
                  label: Xm.detail.xp
                }), (0, ZX.jsx)("p", {
                  children: Xm.detail.xp
                }), (0, ZX.jsx)("h4", {
                  children: am("skyblockGame:earnXp")
                }), (0, ZX.jsx)("ul", {
                  children: Xm.detail.sources.map((mm => (0, ZX.jsx)("li", {
                    children: mm
                  }, mm)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var jX = Qm(1809),
      qX = Qm(8578),
      zX = Qm(454);

    function LX(mm) {
      let {
        item: xm
      } = mm;
      return (0, ZX.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, ZX.jsx)(yX.d, {
          itemName: xm,
          amount: 0
        })
      })
    }

    function CX(mm) {
      let {
        name: xm,
        percent: Qm,
        progress: am
      } = mm;
      return (0, ZX.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, ZX.jsx)(wX, {
          percent: Qm,
          label: `${(0,zX.Qb)(xm)}: ${am}`
        }), (0, ZX.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: am
        })]
      })
    }

    function RX(mm) {
      let {
        subquests: xm,
        showDescriptions: Qm = !1
      } = mm;
      return (0, ZX.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: xm.map((mm => {
          const xm = Qm && "completed" === mm.status,
            am = (0, ZX.jsxs)("li", {
              className: YX()("SkyblockQuestStep", mm.status, {
                JustFinished: mm.justFinished,
                JustUnlocked: mm.justUnlocked
              }),
              tabIndex: xm ? 0 : void 0,
              children: [null !== mm.iconItem && (0, ZX.jsx)(LX, {
                item: mm.iconItem
              }), null === mm.iconItem && (0, ZX.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === mm.status ? "\u2713" : "skipped" === mm.status ? "\u2212" : "\u25cb"
              }), (0, ZX.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, ZX.jsx)("strong", {
                  children: (0, ZX.jsx)(qX.b, {
                    text: mm.name
                  })
                }), Qm && !xm && (0, ZX.jsx)("span", {
                  children: (0, ZX.jsx)(qX.b, {
                    text: mm.description
                  })
                }), null !== mm.barPercent && (0, ZX.jsx)(CX, {
                  name: mm.name,
                  percent: mm.barPercent,
                  progress: mm.progress
                }), null === mm.barPercent && !xm && (0, ZX.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: mm.statusLabel
                })]
              })]
            }, mm.id);
          return xm ? (0, ZX.jsx)(jX.g, {
            delayShow: 200,
            tooltipInner: (0, ZX.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, ZX.jsx)("span", {
                children: (0, ZX.jsx)(qX.b, {
                  text: mm.description
                })
              }), (0, ZX.jsx)("strong", {
                children: mm.statusLabel
              })]
            }),
            children: am
          }, mm.id) : am
        }))
      })
    }

    function HX(mm) {
      let {
        quest: xm,
        select: Qm
      } = mm;
      const {
        t: am
      } = (0, bX.A)(), Xm = xm.focusStep;
      return (0, ZX.jsxs)(hX.f, {
        className: YX()("SkyblockQuestCard", {
          Selected: xm.selected,
          Tracked: xm.tracked
        }),
        onClick: () => {
          Qm(xm.id)
        },
        children: [(0, ZX.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, ZX.jsx)("strong", {
            children: (0, ZX.jsx)(qX.b, {
              text: xm.name
            })
          }), xm.tracked && (0, ZX.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: am("skyblockGame:currentQuest")
          })]
        }), Xm && (0, ZX.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Xm.iconItem && (0, ZX.jsx)(LX, {
            item: Xm.iconItem
          }), (0, ZX.jsx)(CX, {
            name: Xm.name,
            percent: Xm.barPercent,
            progress: Xm.progress
          })]
        }), (0, ZX.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: xm.progress
        })]
      })
    }

    function mO(mm) {
      let {
        controller: xm,
        surface: Qm
      } = mm;
      const am = (0, VX.h)(Cx, xm.getSnapshot()),
        {
          t: Xm
        } = (0, bX.A)(),
        Om = NX();
      return am.enabled ? (0, ZX.jsxs)(ZX.Fragment, {
        children: ["hud" === Qm && (0, ZX.jsx)(ZX.Fragment, {
          children: am.tracked && (0, ZX.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Lx,
            children: (0, ZX.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [am.trackedStepPulse > 0 && (0, ZX.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, am.trackedStepPulse), (0, ZX.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Xm("skyblockGame:currentQuest")
              }), (0, ZX.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, ZX.jsx)("strong", {
                  children: (0, ZX.jsx)(qX.b, {
                    text: am.tracked.name
                  })
                }), null !== am.tracked.clock && (0, ZX.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: am.tracked.clock
                })]
              }), (0, ZX.jsx)(RX, {
                subquests: am.tracked.subquests
              })]
            })
          })
        }), "menu" === Qm && (0, ZX.jsx)(fX.e, {
          show: am.open,
          close: xm.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ZX.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Om,
            onKeyDown: UX,
            children: [(0, ZX.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ZX.jsx)("div", {
                children: (0, ZX.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Xm("skyblockGame:quests")
                })
              }), (0, ZX.jsx)(hX.h, {
                padIgnore: !0,
                onClick: xm.dismiss
              })]
            }), (0, ZX.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, ZX.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, ZX.jsx)("h3", {
                  children: Xm("skyblockGame:current")
                }), 0 === am.active.length && (0, ZX.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Xm("skyblockGame:noActiveQuests")
                }), am.active.map((mm => (0, ZX.jsx)(HX, {
                  quest: mm,
                  select: xm.select
                }, mm.id))), (0, ZX.jsx)("h3", {
                  children: (0, ZX.jsxs)("button", {
                    type: "button",
                    className: YX()("SkyblockQuestSectionToggle", {
                      Expanded: am.completedExpanded
                    }),
                    "aria-expanded": am.completedExpanded,
                    onClick: xm.toggleCompleted,
                    children: [(0, ZX.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Xm("skyblockGame:completed"), (0, ZX.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: am.completed.length
                    })]
                  })
                }), am.completedExpanded && 0 === am.completed.length && (0, ZX.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Xm("skyblockGame:noCompletedQuests")
                }), am.completedExpanded && am.completed.map((mm => (0, ZX.jsx)(HX, {
                  quest: mm,
                  select: xm.select
                }, mm.id)))]
              }), am.detail && (0, ZX.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [am.detail.completed && (0, ZX.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Xm("skyblockGame:completedQuest")
                }), (0, ZX.jsx)("h3", {
                  children: (0, ZX.jsx)(qX.b, {
                    text: am.detail.name
                  })
                }), (0, ZX.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, ZX.jsx)(qX.b, {
                    text: am.detail.description
                  })
                }), (0, ZX.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [am.detail.progress, null !== am.detail.clock && (0, ZX.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: am.detail.clock
                  })]
                }), (0, ZX.jsx)(RX, {
                  subquests: am.detail.subquests,
                  showDescriptions: !0
                }), am.detail.tracked && (0, ZX.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: am.detail.trackLabel
                }), !am.detail.completed && !am.detail.tracked && (0, ZX.jsx)(hX.l, {
                  onClick: xm.trackSelected,
                  disabled: !am.detail.canTrack,
                  children: am.detail.trackLabel
                }), am.detail.canViewDialogue && (0, ZX.jsx)(hX.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: xm.viewDialogue,
                  children: Xm("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var xO = Qm(1835),
      QO = Qm(1794);

    function aO(mm, xm, Qm, am, Xm) {
      const Om = mm => "linear" === Xm ? mm : {
          Bm: Xm,
          point: mm
        },
        nm = {};
      for (const [gm, Ym] of am)
        for (const [xm, Qm] of Object.entries(mm(gm, Ym, Om))) nm[xm] ??= {
          timeline: []
        }, nm[xm].timeline.push(Qm);
      return {
        Um: xm,
        loop: Qm,
        wm: nm
      }
    }
    const XO = .547,
      OO = .022,
      nO = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      gO = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function YO(mm, xm, Qm) {
      const {
        drop: am = 0,
        shift: Xm = 0,
        torso: Om = 0,
        nod: nm = 0,
        tilt: gm = 0,
        legs: Ym = [0, 0],
        arms: cm = 0,
        spread: Km = 0
      } = xm, ym = XO * Math.cos(Om) - OO * Math.sin(Om), em = XO * Math.sin(Om) + OO * Math.cos(Om), Fm = Qm([0, -am, Xm]);
      return {
        LowerBody: {
          timeFraction: mm,
          position: Fm,
          rotation: Qm([0, 0, 0])
        },
        UpperBody: {
          timeFraction: mm,
          position: Fm,
          rotation: Qm([Om, 0, gm])
        },
        HeadMesh: {
          timeFraction: mm,
          position: Qm([0, ym - XO - am, em - OO + Xm]),
          rotation: Qm([Om + nm, 0, gm])
        },
        LegLeftMesh: {
          timeFraction: mm,
          rotation: Qm([Ym[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: mm,
          rotation: Qm([Ym[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: mm,
          rotation: Qm([cm, 0, Km])
        },
        ArmRightMesh: {
          timeFraction: mm,
          rotation: Qm([cm, 0, -Km])
        }
      }
    }

    function vO(mm, xm, Qm) {
      return aO(YO, mm, xm, Qm, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function cO(mm) {
      return "number" === typeof mm ? [mm, mm] : mm
    }

    function KO(mm, xm, Qm) {
      const {
        rise: am = 0,
        shift: Xm = 0,
        torso: Om = 0,
        twist: nm = 0,
        tilt: gm = 0,
        nod: Ym = 0,
        cock: cm = 0,
        arms: Km = 0,
        spread: ym = 0
      } = xm, [em, Fm] = cO(Km), [bm, Vm] = cO(ym);
      return {
        TorsoNode: {
          timeFraction: mm,
          position: Qm([0, am, Xm]),
          rotation: Qm([Om, nm, gm])
        },
        HeadMesh: {
          timeFraction: mm,
          rotation: Qm([Ym, 0, cm])
        },
        ArmLeftMesh: {
          timeFraction: mm,
          rotation: Qm([em, 0, bm])
        },
        ArmRightMesh: {
          timeFraction: mm,
          rotation: Qm([Fm, 0, -Vm])
        }
      }
    }
    const yO = [1.0625, -1, 0];

    function eO(mm) {
      return "number" === typeof mm ? [mm, mm] : mm
    }

    function FO(mm, xm, Qm) {
      const {
        drop: am = 0,
        shift: Xm = 0,
        torso: Om = 0,
        tilt: nm = 0,
        nod: gm = 0,
        cock: Ym = 0,
        legs: cm = [0, 0],
        arms: Km = 0,
        spread: ym = 0
      } = xm, [em, Fm] = eO(Km), [bm, Vm] = eO(ym), Dm = -Om, um = -nm, [Pm, tm, Jm] = function(mm, xm) {
        const [Qm, am, Xm] = [-yO[0], yO[1], -yO[2]], Om = Qm * Math.cos(xm) - am * Math.sin(xm), nm = Qm * Math.sin(xm) + am * Math.cos(xm);
        return [Om - Qm, -(nm * Math.cos(mm) - Xm * Math.sin(mm) - am), nm * Math.sin(mm) + Xm * Math.cos(mm) - Xm]
      }(Dm, um), Am = Qm([0, -am, Xm]);
      return {
        TorsoNode: {
          timeFraction: mm,
          position: Qm([Pm, tm - am, Jm + Xm]),
          rotation: Qm([Dm, 0, um])
        },
        HeadMesh: {
          timeFraction: mm,
          rotation: Qm([-gm, 0, -Ym])
        },
        ArmLeftMesh: {
          timeFraction: mm,
          rotation: Qm([-em, 0, -bm])
        },
        ArmRightMesh: {
          timeFraction: mm,
          rotation: Qm([-Fm, 0, Vm])
        },
        LegLeftMesh: {
          timeFraction: mm,
          position: Am,
          rotation: Qm([-cm[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: mm,
          position: Am,
          rotation: Qm([-cm[1], 0, 0])
        }
      }
    }
    var bO = Qm(42556),
      VO = Qm(65981),
      DO = Qm(42552);

    function uO(mm, xm, Qm) {
      var am, Xm;
      const Om = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return mm + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - mm) * Qm
        },
        [nm, gm] = null !== (am = mm.legs) && void 0 !== am ? am : [0, 0],
        [Ym, cm] = null !== (Xm = xm.legs) && void 0 !== Xm ? Xm : [0, 0];
      return {
        drop: Om(mm.drop, xm.drop),
        shift: Om(mm.shift, xm.shift),
        torso: Om(mm.torso, xm.torso),
        nod: Om(mm.nod, xm.nod),
        tilt: Om(mm.tilt, xm.tilt),
        legs: [Om(nm, Ym), Om(gm, cm)],
        arms: Om(mm.arms, xm.arms),
        spread: Om(mm.spread, xm.spread)
      }
    }
    const PO = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      tO = vO(4400, !0, [
        [0, PO],
        [.16, {
          ...PO,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, PO],
        [.44, {
          ...PO,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, uO(PO, nO, .7)],
        [.66, uO(PO, nO, .78)],
        [.74, uO(PO, gO, .65)],
        [.86, {
          ...PO,
          drop: .14
        }],
        [1, PO]
      ], "catmull-rom-spline"),
      JO = {
        ...PO,
        drop: .14,
        torso: .3,
        spread: .4
      },
      AO = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      ZO = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      kO = {
        caveGolem: tO,
        magmaGolem: vO(3600, !0, [
          [0, JO],
          [.12, {
            ...JO,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...JO,
            tilt: -.08
          }],
          [.4, {
            ...JO,
            tilt: .06,
            drop: .11
          }],
          [.52, uO(JO, nO, .9)],
          [.62, uO(JO, gO, .8)],
          [.7, uO(JO, gO, .45)],
          [.78, uO(JO, gO, .85)],
          [.9, {
            ...JO,
            drop: .17
          }],
          [1, JO]
        ], "catmull-rom-spline"),
        frostWraith: function(mm, xm, Qm) {
          return aO(KO, mm, xm, Qm, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, AO],
          [.14, {
            ...AO,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...AO,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...AO,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...AO,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...AO,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...AO,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...AO,
            rise: .16,
            tilt: -.04
          }],
          [1, AO]
        ], "catmull-rom-spline"),
        tikiTerror: function(mm, xm, Qm) {
          return aO(FO, mm, xm, Qm, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, ZO],
          [.16, {
            ...ZO,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, ZO],
          [.44, {
            ...ZO,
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
            ...ZO,
            drop: .1
          }],
          [1, ZO]
        ], "catmull-rom-spline")
      },
      oO = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      SO = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      TO = Object.fromEntries(Object.entries(kO).map((mm => {
        let [xm, Qm] = mm;
        return [xm, (0, DO.e)((0, bO.b)(Qm), xm)]
      })));

    function rO(mm) {
      const xm = function(mm) {
        var xm;
        const Qm = (0, VO.d)(mm).poseRig;
        return null !== (xm = SO[mm]) && void 0 !== xm ? xm : void 0 === Qm ? null : oO[Qm]
      }(mm);
      return null === xm ? null : TO[xm]
    }

    function dO(mm) {
      return {
        "--difficulty-colour": mm
      }
    }
    const sO = (0, Sm.lazy)((() => (0, QO.d)(Qm.e(296).then((() => Qm(68536))), (mm => mm.MobPreview))));

    function GO(mm) {
      var xm, Qm, am;
      let {
        picker: Xm,
        controller: Om
      } = mm;
      const {
        t: nm
      } = (0, bX.A)(), gm = NX(), {
        page: Ym
      } = Xm;
      return (0, ZX.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: gm,
        onKeyDown: mm => {
          "ArrowLeft" === mm.key ? (mm.preventDefault(), mm.stopPropagation(), Om.previous()) : "ArrowRight" === mm.key ? (mm.preventDefault(), mm.stopPropagation(), Om.next()) : UX(mm)
        },
        style: dO(Ym.colour),
        children: [(0, ZX.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, ZX.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Xm.dungeonName
          }), (0, ZX.jsx)(hX.h, {
            padIgnore: !0,
            onClick: Om.dismiss
          })]
        }), (0, ZX.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, ZX.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, ZX.jsx)(hX.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Xm.canPrevious,
              onClick: Om.previous,
              children: (0, ZX.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ZX.jsx)(xO.d, {
                  name: "angle-up"
                })
              })
            }), (0, ZX.jsxs)("div", {
              className: YX()("SkyblockBossPickerBoss", {
                Locked: !Ym.unlocked
              }),
              children: [null !== Ym.bossMobType && (0, ZX.jsx)(Sm.Suspense, {
                fallback: (0, ZX.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, ZX.jsx)(sO, {
                  className: "SkyblockBossPickerModel",
                  mobType: Ym.bossMobType,
                  variation: Ym.bossMobVariation,
                  animation: null !== (xm = rO(Ym.bossMobType)) && void 0 !== xm ? xm : void 0
                })
              }), null === Ym.bossMobType && (0, ZX.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, ZX.jsx)(hX.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Xm.canNext,
              onClick: Om.next,
              children: (0, ZX.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ZX.jsx)(xO.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, ZX.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Ym.beaten && (0, ZX.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Ym.label]
            }), (0, ZX.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Qm = Ym.bossName) && void 0 !== Qm ? Qm : "???"
            }), (0, ZX.jsxs)("span", {
              className: YX()("SkyblockBossPickerRecord", {
                Locked: null !== Ym.lockedHint
              }),
              children: [null !== Ym.lockedHintHighlight && (0, ZX.jsxs)(ZX.Fragment, {
                children: [Ym.lockedHintHighlight.before, (0, ZX.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: dO(Ym.lockedHintHighlight.colour),
                  children: [null !== Ym.lockedHintHighlight.icon && (0, ZX.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, ZX.jsx)(yX.d, {
                      itemName: Ym.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Ym.lockedHintHighlight.name]
                }), Ym.lockedHintHighlight.after]
              }), null === Ym.lockedHintHighlight && (null !== (am = Ym.lockedHint) && void 0 !== am ? am : Ym.summary)]
            })]
          }), (0, ZX.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Xm.pages.map((mm => (0, ZX.jsx)("span", {
              className: YX()("SkyblockBossPickerDot", {
                Current: mm.current,
                Locked: !mm.unlocked
              }),
              style: dO(mm.colour)
            }, mm.difficulty)))
          }), (0, ZX.jsx)(hX.t, {
            className: "SkyblockBossPickerFight",
            disabled: !Ym.unlocked,
            onClick: Om.enter,
            children: nm("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function fO(mm) {
      let {
        dungeon: xm,
        select: Qm
      } = mm;
      return (0, ZX.jsxs)(hX.f, {
        className: YX()("SkyblockDungeonCard", {
          Selected: xm.selected
        }),
        onClick: () => {
          Qm(xm.id)
        },
        children: [(0, ZX.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, ZX.jsx)("strong", {
            children: xm.name
          }), (0, ZX.jsx)("span", {
            children: xm.beatenSummary
          })]
        }), (0, ZX.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: xm.difficulties.map((mm => (0, ZX.jsxs)("span", {
            className: YX()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: mm.beaten
            }),
            style: dO(mm.colour),
            title: mm.summary,
            children: [mm.beaten && (0, ZX.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), mm.label]
          }, mm.difficulty)))
        })]
      })
    }

    function hO(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(xQ, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)(),
        Xm = NX();
      return Qm.enabled ? (0, ZX.jsxs)(fX.e, {
        show: Qm.open,
        close: xm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Qm.picker && (0, ZX.jsx)(GO, {
          picker: Qm.picker,
          controller: xm
        }), !Qm.picker && (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Xm,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: am("skyblockGame:dungeons")
              }), (0, ZX.jsx)("p", {
                children: am("skyblockGame:dungeonsIntro")
              })]
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              onClick: xm.dismiss
            })]
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, ZX.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Qm.dungeons.map((mm => (0, ZX.jsx)(fO, {
                dungeon: mm,
                select: xm.select
              }, mm.id)))
            }), Qm.detail && (0, ZX.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, ZX.jsx)("h3", {
                children: Qm.detail.name
              }), (0, ZX.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Qm.detail.difficulties.map((mm => (0, ZX.jsxs)("li", {
                  className: YX()("SkyblockDungeonRecord", {
                    Beaten: mm.beaten
                  }),
                  children: [(0, ZX.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: dO(mm.colour),
                    children: [mm.beaten && (0, ZX.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), mm.label]
                  }), (0, ZX.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: mm.summary
                  })]
                }, mm.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function UO(mm) {
      let {
        collection: xm,
        select: Qm
      } = mm;
      return (0, ZX.jsxs)(hX.f, {
        className: YX()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: xm.selected,
          Locked: xm.locked
        }),
        ariaPressed: xm.selected,
        onClick: () => {
          Qm(xm.id)
        },
        children: [(0, ZX.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, ZX.jsx)(yX.d, {
            itemName: xm.icon,
            amount: 0
          })
        }), (0, ZX.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, ZX.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, ZX.jsx)("strong", {
              children: xm.name
            }), (0, ZX.jsx)("span", {
              children: xm.tier
            })]
          }), (0, ZX.jsx)(wX, {
            percent: xm.percent,
            label: `${xm.name}: ${xm.progress}`
          }), (0, ZX.jsx)("span", {
            className: "SkyblockSkillXp",
            children: xm.progress
          })]
        })]
      })
    }

    function NO(mm) {
      let {
        collection: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)();
      return (0, ZX.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, ZX.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, ZX.jsx)(yX.d, {
            itemName: xm.icon,
            amount: 0
          })
        }), (0, ZX.jsx)("h3", {
          children: xm.name
        }), (0, ZX.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: xm.tier
        }), (0, ZX.jsx)("p", {
          children: xm.locked ? Qm("skyblockGame:collectionLocked") : xm.count
        }), null !== xm.nextReward && (0, ZX.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, ZX.jsx)("strong", {
            children: Qm("skyblockGame:collectionNextReward")
          }), (0, ZX.jsx)("span", {
            children: xm.nextReward
          })]
        }), (0, ZX.jsx)(wX, {
          percent: xm.percent,
          label: xm.progress
        }), (0, ZX.jsx)("p", {
          children: xm.progress
        })]
      })
    }

    function wO(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(AQ, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)(),
        Xm = NX();
      return Qm.enabled ? (0, ZX.jsx)(fX.e, {
        show: Qm.open,
        close: xm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Xm,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: am("skyblockGame:collections")
              }), (0, ZX.jsxs)("p", {
                children: [am("skyblockGame:collectionsIntro"), " ", Qm.tiersUnlocked]
              })]
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              onClick: xm.dismiss
            })]
          }), (0, ZX.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Qm.categories.map((mm => (0, ZX.jsxs)(hX.f, {
              className: YX()("SkyblockCollectionCategory", {
                Selected: mm.selected
              }),
              ariaPressed: mm.selected,
              padTabSelected: mm.selected,
              onClick: () => {
                xm.selectCategory(mm.id)
              },
              children: [(0, ZX.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, ZX.jsx)(yX.d, {
                  itemName: mm.icon,
                  amount: 0
                })
              }), (0, ZX.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, ZX.jsx)("strong", {
                  children: mm.label
                }), (0, ZX.jsx)("span", {
                  children: mm.tiers
                })]
              })]
            }, mm.id)))
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, ZX.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Qm.collections.map((mm => (0, ZX.jsx)(UO, {
                collection: mm,
                select: xm.select
              }, mm.id)))
            }), Qm.detail && (0, ZX.jsx)(NO, {
              collection: Qm.detail
            })]
          })]
        })
      }) : null
    }
    const IO = ["completed", "active", "available", "locked"],
      EO = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function BO(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(NQ, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)(),
        Xm = NX();
      return Qm.enabled ? (0, ZX.jsx)(fX.e, {
        show: Qm.open,
        close: xm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Xm,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: am("skyblockDevQuests:title")
              }), (0, ZX.jsx)("p", {
                children: am("skyblockDevQuests:intro")
              })]
            }), (0, ZX.jsx)(hX.h, {
              onClick: xm.dismiss
            })]
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [IO.map((mm => (0, ZX.jsx)("span", {
              className: YX()("SkyblockQuestGraphLegendState", mm),
              children: am(`skyblockDevQuests:state_${mm}`)
            }, mm))), EO.map((mm => (0, ZX.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, ZX.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, ZX.jsx)("line", {
                  className: YX()("SkyblockQuestGraphEdge", mm),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), am(`skyblockDevQuests:edge_${mm}`)]
            }, mm)))]
          }), (0, ZX.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, ZX.jsxs)("div", {
              className: YX()("SkyblockQuestGraphCanvas", {
                Planning: Qm.planning
              }),
              style: {
                width: Qm.width,
                height: Qm.height
              },
              children: [(0, ZX.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Qm.width,
                height: Qm.height,
                "aria-hidden": "true",
                children: [(0, ZX.jsx)("defs", {
                  children: (0, ZX.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, ZX.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Qm.edges.map((mm => (0, ZX.jsx)("path", {
                  className: YX()("SkyblockQuestGraphEdge", mm.kind, {
                    InPlan: mm.inPlan
                  }),
                  d: mm.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, mm.key)))]
              }), Qm.nodes.map((mm => (0, ZX.jsxs)("button", {
                type: "button",
                className: YX()("SkyblockQuestGraphNode", mm.state, {
                  InPlan: mm.inPlan,
                  Hovered: mm.hovered
                }),
                style: {
                  left: mm.left,
                  top: mm.top,
                  width: 190,
                  height: 52
                },
                title: mm.id,
                onMouseEnter: () => {
                  xm.hover(mm.id)
                },
                onMouseLeave: () => {
                  xm.hover(null)
                },
                onFocus: () => {
                  xm.hover(mm.id)
                },
                onBlur: () => {
                  xm.hover(null)
                },
                onClick: () => {
                  xm.jump(mm.id)
                },
                children: [(0, ZX.jsx)("strong", {
                  children: mm.name
                }), (0, ZX.jsx)("span", {
                  children: mm.detail
                })]
              }, mm.id)))]
            })
          })]
        })
      }) : null
    }
    const pO = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      lO = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${LQ}ms`,
        "--forge-duration": "2150ms"
      },
      MO = Array.from({
        length: 18
      }, ((mm, xm) => ({
        "--ember-left": `${(4+92*(.618034*xm%1)).toFixed(1)}%`,
        "--ember-size": 3 + xm % 3 * 2 + "px",
        "--ember-drift": 14 * (xm % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*xm%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*xm%8).toFixed(2)}s`
      })));

    function iO(mm) {
      if (mm.style.removeProperty("--part-size"), null === mm.parentElement || "wrap" === getComputedStyle(mm.parentElement).flexWrap) return;
      const xm = [...mm.children],
        Qm = getComputedStyle(mm),
        am = parseFloat(Qm.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Xm = (mm.clientHeight - parseFloat(Qm.rowGap) * (xm.length - 1)) / xm.length,
        Om = xm.map((mm => {
          const xm = getComputedStyle(mm),
            Qm = mm.querySelector("h3"),
            Om = mm.querySelector(".SkyblockForgeParts");
          if (null === Qm || null === Om) return am;
          const nm = Xm - parseFloat(xm.paddingTop) - parseFloat(xm.paddingBottom) - Qm.offsetHeight - parseFloat(getComputedStyle(Qm).marginBottom),
            gm = parseFloat(getComputedStyle(Om).columnGap),
            Ym = Om.children.length;
          let cm = 0;
          for (let am = 1; am <= Ym; am++) {
            const mm = Math.ceil(Ym / am);
            cm = Math.max(cm, Math.min((Om.clientWidth - gm * (am - 1)) / am, (nm - gm * (mm - 1)) / mm))
          }
          return cm
        }));
      mm.style.setProperty("--part-size", `${Math.floor(Math.max(am,Math.min(...Om)))}px`)
    }

    function WO(mm) {
      var xm, Qm, am, Xm, Om;
      let {
        controller: nm
      } = mm;
      const gm = (0, VX.h)(aa, nm.getSnapshot()),
        {
          t: Ym
        } = (0, bX.A)(),
        cm = NX(),
        Km = function() {
          const mm = (0, Sm.useRef)(null),
            xm = (0, Sm.useRef)(null);
          return (0, Sm.useLayoutEffect)((() => {
            null !== mm.current && iO(mm.current)
          })), (0, Sm.useCallback)((Qm => {
            var am;
            null === (am = xm.current) || void 0 === am || am.disconnect(), xm.current = null, mm.current = Qm, null !== Qm && (xm.current = new ResizeObserver((() => {
              iO(Qm)
            })), xm.current.observe(Qm))
          }), [])
        }(),
        ym = function(mm) {
          const xm = (0, Sm.useRef)(null);
          return (0, Sm.useLayoutEffect)((() => {
            const mm = xm.current;
            if (null !== mm) {
              mm.style.removeProperty("font-size");
              for (let xm = 1.7; xm > 1.1 && mm.scrollWidth > mm.clientWidth; xm -= .1) mm.style.fontSize = xm - .1 + "rem"
            }
          }), [mm]), (0, Sm.useCallback)((mm => {
            xm.current = mm
          }), [])
        }(null === (xm = gm.preview) || void 0 === xm ? void 0 : xm.name),
        Fm = (0, Sm.useRef)(null),
        bm = (0, Sm.useRef)({}),
        Vm = gm.forging,
        Dm = null !== (Qm = null === Vm || void 0 === Vm ? void 0 : Vm.preview.tier) && void 0 !== Qm ? Qm : 0,
        um = null !== (am = null === Vm || void 0 === Vm ? void 0 : Vm.preview.named) && void 0 !== am && am,
        Pm = (0, Sm.useMemo)((() => {
          return null === Vm ? null : {
            flames: (mm = Dm, xm = um, Array.from({
              length: 26 + 6 * mm + (xm ? 20 : 0)
            }, ((mm, xm) => {
              const Qm = xm < 6,
                am = Math.random() * Math.PI * 2,
                Xm = Qm ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Om = Math.cos(am) * Xm,
                nm = Math.sin(am) * Xm - 2 - 3 * Math.random(),
                gm = Math.random(),
                [Ym, cm, Km] = Qm ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : gm < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : gm < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [gm < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Ym,
                "--x0": `${(.15*Om).toFixed(2)}rem`,
                "--y0": `${(.15*nm).toFixed(2)}rem`,
                "--x": `${Om.toFixed(2)}rem`,
                "--y": `${nm.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${cm.toFixed(2)}rem`,
                "--duration": `${Math.round(Km)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: HQ(Dm, um)
          };
          var mm, xm
        }), [null === Vm || void 0 === Vm ? void 0 : Vm.id]);
      if (!gm.enabled) return null;
      const tm = gm.preview,
        Jm = gm.arriving,
        Am = null !== Jm && !Jm.sameSword,
        Zm = null !== tm && (0, ZX.jsx)(yX.d, {
          itemName: tm.baseSword,
          amount: 0,
          enchantmentTier: tm.enchantmentTier
        });
      return (0, ZX.jsx)(fX.e, {
        show: gm.open,
        close: nm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: cm,
          onKeyDown: UX,
          children: [(0, ZX.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: MO.map(((mm, xm) => (0, ZX.jsx)("span", {
              style: mm
            }, xm)))
          }), (0, ZX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Ym("skyblockGame:forgeTitle")
              }), (0, ZX.jsx)("p", {
                children: Ym("skyblockGame:forgeIntro")
              })]
            }), (0, ZX.jsx)(hX.h, {
              onClick: nm.dismiss
            })]
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, ZX.jsx)("div", {
              ref: Km,
              className: YX()("SkyblockForgeSlots", {
                Locked: null !== Vm
              }),
              children: gm.slots.map((mm => (0, ZX.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, ZX.jsx)("h3", {
                  children: mm.label
                }), (0, ZX.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: mm.parts.map((xm => (0, ZX.jsx)("button", {
                    type: "button",
                    className: YX()("SkyblockForgePart", {
                      Selected: xm.selected,
                      Missing: xm.placeholder
                    }),
                    disabled: xm.placeholder,
                    title: xm.placeholder ? Ym("skyblockGame:forgePickParts") : xm.itemName,
                    "aria-pressed": xm.selected,
                    onClick: () => {
                      nm.select(mm.kind, xm.material)
                    },
                    children: (0, ZX.jsx)(yX.d, {
                      itemName: xm.itemName,
                      amount: xm.owned
                    })
                  }, xm.material)))
                })]
              }, mm.kind)))
            }), (0, ZX.jsxs)("div", {
              className: YX()("SkyblockForgeAnvil", {
                Named: null === tm || void 0 === tm ? void 0 : tm.named
              }),
              style: {
                "--tier": null === tm ? "transparent" : em.Y[tm.enchantmentTier]
              },
              children: [(0, ZX.jsxs)("div", {
                className: YX()("SkyblockForgeAltar", {
                  Forging: null !== Vm
                }),
                style: null === Vm ? void 0 : lO,
                children: [(0, ZX.jsxs)("div", {
                  className: YX()("SkyblockForgeMount", {
                    Arrive: null !== Jm
                  }),
                  children: [null === tm && (0, ZX.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, ZX.jsx)(yX.d, {
                      itemName: gm.unformedSword,
                      amount: 0
                    })
                  }), null !== tm && (0, ZX.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== tm && null === Vm && (0, ZX.jsx)("div", {
                    ref: Fm,
                    className: "SkyblockForgeFloat",
                    children: (0, ZX.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Zm
                    })
                  }), null !== tm && (0, ZX.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: RQ.map(((mm, xm) => (0, ZX.jsx)("span", {
                      className: YX()({
                        Rune: "" !== mm.rune
                      }),
                      style: mm.style,
                      children: mm.rune
                    }, xm)))
                  }), null !== Vm && null !== Pm && (0, ZX.jsxs)(ZX.Fragment, {
                    children: [(0, ZX.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, ZX.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Pm.flames.map(((mm, xm) => (0, ZX.jsx)("span", {
                        style: mm
                      }, xm)))
                    }), (0, ZX.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: bm.current,
                      children: (0, ZX.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Zm
                      })
                    }), (0, ZX.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, ZX.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Dm >= 4 || um) && (0, ZX.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, ZX.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Pm.sparks.map(((mm, xm) => (0, ZX.jsx)("span", {
                        style: mm
                      }, xm)))
                    }), (0, ZX.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, ZX.jsx)("p", {
                  className: YX()("SkyblockForgeStatus", null === (Xm = gm.status) || void 0 === Xm ? void 0 : Xm.tone),
                  children: null === (Om = gm.status) || void 0 === Om ? void 0 : Om.text
                })]
              }), null === tm && (0, ZX.jsx)("p", {
                className: YX()("SkyblockForgeName Waiting", {
                  ArriveText: Am
                }),
                children: Ym(gm.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== tm && (0, ZX.jsx)("h3", {
                ref: ym,
                className: YX()("SkyblockForgeName", {
                  ArriveText: Am
                }),
                title: tm.name,
                children: tm.name
              }), (null === tm || void 0 === tm ? void 0 : tm.named) && (0, ZX.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Ym("skyblockGame:forgeSecret")
              }), (0, ZX.jsxs)(hX.t, {
                className: "SkyblockForgeButton",
                disabled: !gm.canForge,
                title: null === tm ? void 0 : Ym("skyblockGame:forgeCoalOwned", {
                  owned: String(gm.coalOwned)
                }),
                onClick: () => {
                  bm.current = function(mm) {
                    const xm = null === mm ? "none" : getComputedStyle(mm).transform,
                      Qm = new DOMMatrixReadOnly("none" === xm ? void 0 : xm);
                    return {
                      "--settle-y": `${Qm.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Qm.b,Qm.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Fm.current), Qa(), nm.forge(!(0, Ix.d)())
                },
                children: [Ym("skyblockGame:forgeButton"), null !== tm && (0, ZX.jsxs)("span", {
                  className: YX()("SkyblockForgeCost", {
                    Short: tm.coalShort
                  }),
                  children: [(0, ZX.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, ZX.jsx)(yX.d, {
                      itemName: pQ.c,
                      amount: 0
                    })
                  }), tm.coalCost]
                })]
              })]
            }), (0, ZX.jsxs)("div", {
              className: YX()("SkyblockForgeDetails", {
                Named: null === tm || void 0 === tm ? void 0 : tm.named
              }),
              children: [(0, ZX.jsx)("p", {
                className: YX()("SkyblockForgeLore", {
                  ArriveText: Am
                }),
                title: null === tm || void 0 === tm ? void 0 : tm.lore,
                children: null === tm || void 0 === tm ? void 0 : tm.lore
              }), (0, ZX.jsxs)("dl", {
                className: YX()("SkyblockForgeStats", {
                  ArriveText: Am
                }),
                children: [null === tm && pO.map((mm => (0, ZX.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, ZX.jsx)("dt", {
                    children: Ym(mm)
                  }), (0, ZX.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, mm))), null === tm || void 0 === tm ? void 0 : tm.stats.map((mm => (0, ZX.jsxs)("div", {
                  className: YX()("SkyblockForgeStat", {
                    Better: mm.better
                  }),
                  children: [(0, ZX.jsx)("dt", {
                    children: mm.label
                  }), (0, ZX.jsx)("dd", {
                    children: mm.value
                  })]
                }, mm.label)))]
              }), (0, ZX.jsx)("ul", {
                className: YX()("SkyblockForgeEffects", {
                  ArriveText: Am
                }),
                children: null === tm || void 0 === tm ? void 0 : tm.effects.map((mm => (0, ZX.jsx)("li", {
                  children: mm
                }, mm)))
              })]
            })]
          })]
        })
      })
    }
    var jO = Qm(66282);

    function qO(mm) {
      let {
        itemName: xm,
        amount: Qm,
        owned: am
      } = mm;
      return (0, ZX.jsxs)("span", {
        className: YX()("SmugglerPackPrice", {
          Short: Qm > am
        }),
        children: [(0, ZX.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, ZX.jsx)(yX.d, {
            itemName: xm,
            amount: 0
          })
        }), (0, ZX.jsx)("span", {
          children: (0, FX.f)(Qm)
        })]
      })
    }

    function zO(mm, xm) {
      return xm.justBought ? mm.justBought : xm.soldOut ? mm.soldOut : mm.buy
    }

    function LO(mm) {
      let {
        keys: xm,
        deal: Qm,
        pending: am,
        boughtCount: Xm,
        onBuy: Om
      } = mm;
      const {
        t: nm
      } = (0, bX.A)(), gm = function(mm) {
        return mm.prices.every((mm => {
          let {
            amount: xm,
            owned: Qm
          } = mm;
          return xm <= Qm
        }))
      }(Qm);
      return (0, ZX.jsxs)("div", {
        className: YX()("SmugglerPackPocket", {
          Bought: Qm.justBought,
          Unaffordable: !gm,
          SoldOut: Qm.soldOut && !Qm.justBought
        }),
        children: [(0, ZX.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, ZX.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, ZX.jsx)(yX.d, {
            itemName: Qm.itemName,
            amount: 0,
            enchantmentTier: Qm.enchantmentTier
          }), Qm.amount > 1 && (0, ZX.jsx)("span", {
            className: "SmugglerPackAmount",
            children: nm(xm.amount, {
              amount: Qm.amount
            })
          })]
        }), (0, ZX.jsx)("h3", {
          children: Qm.displayName
        }), (0, ZX.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, ZX.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Qm.prices.map((mm => (0, ZX.jsx)(qO, {
              ...mm
            }, mm.itemName)))
          }), (0, ZX.jsx)(hX.f, {
            className: "SmugglerPackBuy",
            disabled: Qm.soldOut || !gm || am,
            onClick: () => {
              Om(Qm.slot)
            },
            children: nm(zO(xm, Qm))
          })]
        })]
      }, Qm.justBought ? Xm : 0)
    }

    function CO(mm) {
      let {
        keys: xm,
        open: Qm,
        onDismiss: am,
        wallet: Xm,
        deals: Om,
        rotatesAtMs: nm,
        status: gm,
        pending: Ym,
        boughtCount: cm,
        onBuy: Km,
        panelRef: ym,
        onKeyDown: em
      } = mm;
      const {
        t: Fm
      } = (0, bX.A)(), bm = (0, jO.d)(xm, nm, Qm);
      return (0, ZX.jsx)(fX.e, {
        show: Qm,
        close: am,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: ym,
          onKeyDown: em,
          children: [(0, ZX.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, ZX.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, ZX.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Fm(xm.title)
              }), (0, ZX.jsx)("p", {
                children: Fm(xm.intro)
              })]
            }), (0, ZX.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, ZX.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Xm.map((mm => {
                  let {
                    itemName: xm,
                    amount: Qm
                  } = mm;
                  return (0, ZX.jsx)(qO, {
                    itemName: xm,
                    amount: Qm,
                    owned: Qm
                  }, xm)
                }))
              }), (0, ZX.jsx)(hX.h, {
                onClick: am
              })]
            })]
          }), (0, ZX.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Om.map((mm => (0, ZX.jsx)(LO, {
              keys: xm,
              deal: mm,
              pending: Ym,
              boughtCount: cm,
              onBuy: Km
            }, mm.slot)))
          }), (0, ZX.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, ZX.jsx)("span", {
              className: "SmugglerPackRotates",
              children: bm
            }), null !== gm && (0, ZX.jsx)("span", {
              className: YX()("SmugglerPackStatus", gm.tone),
              children: gm.text
            })]
          })]
        })
      })
    }
    const RO = "Doom Rivet",
      HO = "Doom Crest",
      mn = {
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

    function xn(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(na, xm.getSnapshot()),
        am = NX();
      return Qm.enabled ? (0, ZX.jsx)(CO, {
        keys: mn,
        open: Qm.open,
        onDismiss: xm.dismiss,
        wallet: [{
          itemName: RO,
          amount: Qm.rivetsOwned
        }, {
          itemName: HO,
          amount: Qm.crestsOwned
        }],
        deals: Qm.deals.map((mm => ({
          ...mm,
          prices: [{
            itemName: RO,
            amount: mm.rivets,
            owned: Qm.rivetsOwned
          }, {
            itemName: HO,
            amount: mm.crests,
            owned: Qm.crestsOwned
          }].filter((mm => {
            let {
              amount: xm
            } = mm;
            return xm > 0
          }))
        }))),
        rotatesAtMs: Qm.rotatesAtMs,
        status: Qm.status,
        pending: Qm.pending,
        boughtCount: Qm.boughtCount,
        onBuy: xm.buy,
        panelRef: am,
        onKeyDown: UX
      }) : null
    }

    function Qn(mm) {
      let {
        phase: xm,
        className: Qm
      } = mm;
      return (0, ZX.jsx)("span", {
        className: YX()("SkyblockMoon", `Moon-${xm}`, Qm),
        "aria-hidden": "true"
      })
    }

    function an(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(va, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)();
      return Qm.enabled ? (0, ZX.jsx)(cX.c, {
        placement: "statBars",
        children: (0, ZX.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: YX()("SkyblockPassageChip", Qm.open && "Open"),
          "aria-label": am("skyblockGame:passageChipLabel", {
            phase: Qm.phaseName
          }),
          title: am("skyblockGame:passageChipLabel", {
            phase: Qm.phaseName
          }),
          onMouseDown: mm => {
            mm.preventDefault()
          },
          onClick: xm.toggle,
          children: (0, ZX.jsx)(Qn, {
            phase: Qm.phase
          }, Qm.phase)
        })
      }) : null
    }

    function Xn(mm) {
      let {
        fish: xm
      } = mm;
      return (0, ZX.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, ZX.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, ZX.jsx)(yX.d, {
            itemName: xm.itemName,
            amount: 0
          })
        }), (0, ZX.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: xm.displayName
          }), (0, ZX.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: xm.where
          })]
        })]
      })
    }

    function On(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(va, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)(),
        Xm = NX();
      return Qm.enabled ? (0, ZX.jsx)(fX.e, {
        show: Qm.open,
        close: xm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Xm,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, ZX.jsx)(Qn, {
              phase: Qm.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: am("skyblockGame:passageTitle")
              }), (0, ZX.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Qm.phaseName
              })]
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              onClick: xm.dismiss
            })]
          }), (0, ZX.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: am("skyblockGame:passageIntro")
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, ZX.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, ZX.jsx)("h3", {
                children: am("skyblockGame:passageVisiting")
              }), (0, ZX.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Qm.visitors.map((mm => (0, ZX.jsx)(Xn, {
                  fish: mm
                }, mm.itemName)))
              })]
            }), (0, ZX.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Qm.resting && (0, ZX.jsxs)(ZX.Fragment, {
                children: [(0, ZX.jsx)("h3", {
                  children: am("skyblockGame:passageResting")
                }), (0, ZX.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, ZX.jsx)(Xn, {
                    fish: Qm.resting
                  })
                })]
              }), (0, ZX.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, ZX.jsx)(Qn, {
                  phase: Qm.nextPhase
                }), (0, ZX.jsx)("span", {
                  children: Qm.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function nn() {
      return (0, ZX.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((mm => (0, ZX.jsx)("i", {
          style: {
            "--sparkle-index": mm
          }
        }, mm)))
      })
    }

    function gn(mm) {
      var xm;
      let {
        charm: Qm,
        view: am,
        controller: Xm
      } = mm;
      const {
        t: Om
      } = (0, bX.A)(), nm = am.shop, gm = (null === (xm = am.sparkle) || void 0 === xm ? void 0 : xm.id) === Qm.id;
      return (0, ZX.jsxs)("li", {
        className: YX()("SkyblockLampLightCharm", Qm.owned && "Owned", Qm.socketed && "Socketed"),
        children: [gm && (0, ZX.jsx)(nn, {}, am.sparkle.count), (0, ZX.jsx)("h4", {
          children: Qm.name
        }), (0, ZX.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Qm.effect
        }), (0, ZX.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Qm.lines.map((mm => (0, ZX.jsxs)("li", {
            className: YX()("SkyblockLampLightOddsLine", "better" === mm.tone ? "Better" : "worse" === mm.tone ? "Worse" : "Same"),
            children: [(0, ZX.jsx)("span", {
              className: "Before",
              children: mm.before
            }), (0, ZX.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, ZX.jsx)("span", {
              className: "After",
              children: mm.after
            })]
          }, mm.label)))
        }), (0, ZX.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Qm.owned ? Qm.socketed ? (0, ZX.jsxs)(ZX.Fragment, {
            children: [(0, ZX.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Om("skyblockGame:lampLightSocketed")
            }), (0, ZX.jsx)(hX._, {
              disabled: !am.canCommand,
              ariaLabel: Om("skyblockGame:lampLightRemoveLabel", {
                charm: Qm.name
              }),
              onClick: () => {
                Xm.socket(null)
              },
              children: Om("skyblockGame:lampLightRemove")
            })]
          }) : (0, ZX.jsx)(hX.f, {
            disabled: !am.canCommand || !nm.heldRod,
            ariaLabel: Om("skyblockGame:lampLightSocketLabel", {
              charm: Qm.name
            }),
            onClick: () => {
              Xm.socket(Qm.id)
            },
            children: Om("skyblockGame:lampLightSocket")
          }) : (0, ZX.jsx)(hX.f, {
            disabled: !am.canCommand || !Qm.affordable,
            ariaLabel: Om("skyblockGame:lampLightBuyLabel", {
              item: Qm.name,
              cost: Qm.cost
            }),
            onClick: () => {
              Xm.buy(Qm.id)
            },
            children: Qm.cost
          })
        })]
      })
    }

    function Yn(mm) {
      var xm;
      let {
        tint: Qm,
        view: am,
        controller: Xm
      } = mm;
      const {
        t: Om
      } = (0, bX.A)();
      return (0, ZX.jsxs)("li", {
        className: YX()("SkyblockLampLightTint", Qm.wearing && "Wearing"),
        style: {
          "--tint-colour": Qm.colour
        },
        children: [(null === (xm = am.sparkle) || void 0 === xm ? void 0 : xm.id) === Qm.id && (0, ZX.jsx)(nn, {}, am.sparkle.count), (0, ZX.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, ZX.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Qm.name
        }), Qm.wearing ? (0, ZX.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Om("skyblockGame:lampLightWearing")
        }) : (0, ZX.jsx)(hX.f, {
          disabled: !am.canCommand || !Qm.owned && !Qm.affordable,
          ariaLabel: Qm.owned ? Om("skyblockGame:lampLightWearLabel", {
            tint: Qm.name
          }) : Om("skyblockGame:lampLightBuyLabel", {
            item: Qm.name,
            cost: Qm.cost
          }),
          onClick: () => {
            Qm.owned ? Xm.wearTint(Qm.id) : Xm.buy(Qm.id)
          },
          children: Qm.owned ? Om("skyblockGame:lampLightWear") : Qm.cost
        })]
      })
    }

    function vn(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(Aa, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)(),
        Xm = Qm.shop;
      return (0, ZX.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, ZX.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Qm.balance
          }), (0, ZX.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Qm.releasing,
            className: YX()("SkyblockLampLightSwitch", Qm.releasing && "On"),
            disabled: Qm.releasing ? "ready" !== Qm.status : !Qm.canCommand,
            onClick: () => {
              xm.setRelease(!Qm.releasing)
            },
            children: [(0, ZX.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, ZX.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), am("skyblockGame:lampLightRelease")]
          }), (0, ZX.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: am("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Qm.notice && (0, ZX.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Qm.notice
        }), null !== Xm && (0, ZX.jsxs)(ZX.Fragment, {
          children: [(0, ZX.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, ZX.jsx)("h3", {
              children: am("skyblockGame:lampLightCharms")
            }), (0, ZX.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Xm.oddsFor
            }), (0, ZX.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((mm => (0, ZX.jsx)("button", {
                type: "button",
                "aria-pressed": Qm.situation === mm,
                className: YX()("SkyblockLampLightSituation", Qm.situation === mm && "Selected"),
                onClick: () => {
                  xm.setSituation(mm)
                },
                children: am("open" === mm ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, mm)))
            })]
          }), !Xm.heldRod && (0, ZX.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: am("skyblockGame:lampLightHoldRod")
          }), (0, ZX.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Xm.charms.map((mm => (0, ZX.jsx)(gn, {
              charm: mm,
              view: Qm,
              controller: xm
            }, mm.id)))
          }), (0, ZX.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, ZX.jsx)("h3", {
              children: am("skyblockGame:lampLightTints")
            })
          }), (0, ZX.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, ZX.jsxs)("li", {
              className: YX()("SkyblockLampLightTint", "Islands", Xm.wearingIslandColours && "Wearing"),
              children: [(0, ZX.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, ZX.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: am("skyblockGame:lampLightIslandColours")
              }), Xm.wearingIslandColours ? (0, ZX.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: am("skyblockGame:lampLightWearing")
              }) : (0, ZX.jsx)(hX.f, {
                disabled: !Qm.canCommand,
                ariaLabel: am("skyblockGame:lampLightWearLabel", {
                  tint: am("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  xm.wearTint(null)
                },
                children: am("skyblockGame:lampLightWear")
              })]
            }), Xm.tints.map((mm => (0, ZX.jsx)(Yn, {
              tint: mm,
              view: Qm,
              controller: xm
            }, mm.id)))]
          })]
        })]
      })
    }

    function cn(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(Aa, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)();
      return Qm.releasing ? (0, ZX.jsx)(cX.c, {
        children: (0, ZX.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            xm.setRelease(!1)
          },
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, ZX.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [am("skyblockGame:lampLightReleasing"), " \xb7 ", Qm.balance]
          }), (0, ZX.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: am("skyblockGame:lampLightKeepCatches")
          }), null !== Qm.gained && (0, ZX.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Qm.gained.text
          }, Qm.gained.count)]
        })
      }) : null
    }

    function Kn(mm) {
      let {
        island: xm,
        view: Qm,
        aim: am
      } = mm;
      const {
        t: Xm
      } = (0, bX.A)(), Om = xm.featuredFish;
      return (0, ZX.jsxs)("li", {
        className: YX()("SkyblockKeepersChairIsland", `Island-${xm.id}`, xm.favoured && "Aimed", !xm.relit && "Dark"),
        children: [(0, ZX.jsx)("h3", {
          children: xm.name
        }), xm.relit && null !== Om ? (0, ZX.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Xm("skyblockGame:keepersChairTideNotice")
          }), (0, ZX.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, ZX.jsx)(yX.d, {
              itemName: Om.itemName,
              amount: 0
            })
          }), (0, ZX.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Om.displayName
          })]
        }) : (0, ZX.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, ZX.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Xm("skyblockGame:keepersChairDark")
          })
        }), xm.relit && (xm.favoured ? (0, ZX.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Xm("skyblockGame:keepersChairAimed")
        }) : (0, ZX.jsx)(hX.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !Qm.canAim,
          ariaLabel: Xm("skyblockGame:keepersChairAimLabel", {
            island: xm.name
          }),
          onClick: () => {
            am(xm.id)
          },
          children: Xm("skyblockGame:keepersChairAim")
        }))]
      }, xm.favoured ? Qm.aimedCount : 0)
    }

    function yn(mm) {
      let {
        controller: xm,
        lampLight: Qm
      } = mm;
      const am = (0, VX.h)(Fa, xm.getSnapshot()),
        Xm = (0, VX.h)(Aa, Qm.getSnapshot()),
        [Om, nm] = (0, Sm.useState)("lamp"),
        {
          t: gm
        } = (0, bX.A)(),
        Ym = NX();
      if (!am.enabled) return null;
      const cm = "light" === Om && Xm.enabled;
      return (0, ZX.jsx)(fX.e, {
        show: am.open,
        close: xm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: YX()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", cm && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Ym,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: gm("skyblockGame:keepersChairTitle")
              }), (0, ZX.jsx)("p", {
                children: gm(cm ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              ariaLabel: gm("skyblockGame:keepersChairClose"),
              onClick: xm.dismiss
            })]
          }), Xm.enabled && (0, ZX.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((mm => (0, ZX.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === mm === cm,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === mm === cm ? "true" : void 0,
              className: YX()("SkyblockKeepersChairTab", "light" === mm === cm && "Selected"),
              onClick: () => {
                nm(mm)
              },
              children: [gm("lamp" === mm ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === mm && (0, ZX.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Xm.balance
              })]
            }, mm)))
          }), (0, ZX.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: cm ? (0, ZX.jsx)(vn, {
              controller: Qm
            }) : (0, ZX.jsx)(en, {
              view: am,
              controller: xm
            })
          })]
        })
      })
    }

    function en(mm) {
      let {
        view: xm,
        controller: Qm
      } = mm;
      const {
        t: am
      } = (0, bX.A)();
      return (0, ZX.jsxs)(ZX.Fragment, {
        children: [(0, ZX.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: xm.islands.map((mm => (0, ZX.jsx)(Kn, {
            island: mm,
            view: xm,
            aim: Qm.aim
          }, mm.id)))
        }), null !== xm.almanac && (0, ZX.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: am("skyblockGame:passageTitle")
          }), (0, ZX.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, ZX.jsx)(Qn, {
              phase: xm.almanac.phase
            }), xm.almanac.phaseName]
          }), (0, ZX.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, ZX.jsx)(Qn, {
              phase: xm.almanac.nextPhase
            }), xm.almanac.next]
          })]
        }), (0, ZX.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: am("skyblockGame:keepersChairFavour")
          }), xm.aimed && (0, ZX.jsx)(hX._, {
            className: "SkyblockKeepersChairRest",
            disabled: !xm.canAim,
            onClick: () => {
              Qm.aim(null)
            },
            children: am("skyblockGame:keepersChairRest")
          })]
        }), null !== xm.status && (0, ZX.jsx)("p", {
          className: YX()("SkyblockKeepersChairStatus", "refused" === xm.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: xm.status.text
        })]
      })
    }

    function Fn(mm) {
      let {
        controller: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)(), am = (0, VX.h)(Va, xm.getSnapshot());
      if (!am.enabled) return null;
      const Xm = am.freshCount > 0 ? Qm("skyblockGame:reachLogOpenNews", {
        count: am.freshCount
      }) : Qm("skyblockGame:reachLogOpen");
      return (0, ZX.jsx)(cX.c, {
        placement: "statBars",
        children: (0, ZX.jsxs)("button", {
          type: "button",
          className: YX()("SkyblockReachLogButton", am.freshCount > 0 && "HasNews", am.pending && "Pending"),
          "aria-label": Xm,
          title: Xm,
          onClick: xm.ask,
          children: [am.news && (0, ZX.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${am.newsToken}`), (0, ZX.jsx)("span", {
            className: YX()("SkyblockReachLogIcon", am.news && "Jump"),
            "aria-hidden": "true",
            children: (0, ZX.jsx)(yX.d, {
              itemName: ua,
              amount: 0
            })
          }, `icon:${am.newsToken}`), am.freshCount > 0 && (0, ZX.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: am.freshCount
          })]
        })
      })
    }

    function bn(mm) {
      let {
        gift: xm
      } = mm;
      return (0, ZX.jsx)("li", {
        className: YX()("SkyblockRegularsGift", xm.given && "Given"),
        children: xm.text
      })
    }

    function Vn(mm) {
      let {
        regular: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)();
      return (0, ZX.jsxs)("li", {
        className: YX()("SkyblockRegularsCard", xm.tagged ? "Tagged" : "Untagged", xm.resting && "Resting"),
        children: [(0, ZX.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: xm.fishName,
            children: (0, ZX.jsx)(yX.d, {
              itemName: xm.itemName,
              amount: 0
            })
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, ZX.jsx)("h3", {
              children: xm.name
            }), (0, ZX.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: xm.fishName
            })]
          })]
        }), (0, ZX.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: xm.line
        }), (0, ZX.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: xm.size
          }), xm.tagged && (0, ZX.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: xm.resting ? Qm("skyblockGame:regularsResting") : xm.meetings
          })]
        }), (0, ZX.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: xm.chance
        }), (0, ZX.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: xm.gifts.map((mm => (0, ZX.jsx)(bn, {
            gift: mm
          }, mm.text)))
        }), xm.history.length > 0 && (0, ZX.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: xm.history.map(((mm, xm) => (0, ZX.jsx)("li", {
            children: mm
          }, xm)))
        })]
      })
    }

    function Dn(mm) {
      let {
        controller: xm,
        island: Qm
      } = mm;
      const {
        t: am
      } = (0, bX.A)(), Xm = (0, VX.h)(pa, xm.getSnapshot()), Om = Xm.islands.find((mm => mm.id === Qm));
      if (!Xm.enabled || void 0 === Om) return null;
      const nm = am("skyblockGame:regularsOpen");
      return (0, ZX.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": nm,
        title: nm,
        onClick: () => {
          xm.openIsland(Qm)
        },
        children: [(0, ZX.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: am("skyblockGame:regularsTitle")
        }), Om.regulars.map((mm => (0, ZX.jsx)("span", {
          className: YX()("SkyblockRegularsStripIcon", mm.tagged && "Tagged"),
          title: mm.name,
          children: (0, ZX.jsx)(yX.d, {
            itemName: mm.itemName,
            amount: 0
          })
        }, mm.id)))]
      })
    }

    function un(mm) {
      var xm;
      let {
        controller: Qm
      } = mm;
      const am = (0, VX.h)(pa, Qm.getSnapshot()),
        {
          t: Xm
        } = (0, bX.A)(),
        Om = NX();
      if (!am.enabled) return null;
      const nm = null !== (xm = am.islands.find((mm => mm.id === am.selected))) && void 0 !== xm ? xm : null;
      return (0, ZX.jsx)(fX.e, {
        show: am.open,
        close: Qm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Om,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Xm("skyblockGame:regularsTitle")
              }), (0, ZX.jsx)("p", {
                children: Xm("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              onClick: Qm.dismiss
            })]
          }), (0, ZX.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: am.islands.map((mm => {
              const xm = mm.id === am.selected;
              return (0, ZX.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": xm,
                "data-pad-tab": !0,
                "data-pad-selected": xm ? "true" : void 0,
                className: YX()("SkyblockReachLogTab", `Island-${mm.id}`, xm && "Selected", mm.charm.given && "GoldPage"),
                onClick: () => {
                  Qm.selectIsland(mm.id)
                },
                children: (0, ZX.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: mm.name
                })
              }, mm.id)
            }))
          }), (0, ZX.jsxs)("div", {
            className: YX()("SkyblockRegularsPage", null !== nm && `Island-${nm.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, ZX.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Xm("skyblockGame:regularsHow")
            }), null !== nm && (0, ZX.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: nm.regulars.map((mm => (0, ZX.jsx)(Vn, {
                regular: mm
              }, mm.id)))
            })]
          }), null !== nm && (0, ZX.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, ZX.jsx)("span", {
              className: YX()("SkyblockRegularsCharm", nm.charm.given && "Given"),
              children: nm.charm.text
            })
          })]
        })
      })
    }
    const Pn = [{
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
      tn = Array.from({
        length: 6
      }, ((mm, xm) => ({
        "--x": `${(88*(.618034*xm%1)).toFixed(1)}%`,
        "--y": `${(10+37*xm%70).toFixed(1)}%`,
        "--size": 7 + xm % 3 * 3 + "rem",
        "--drift-x": 3 * (xm % 3 - 1) + "rem",
        "--drift-y": 2 * (xm % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + xm % 4 * 3 + "s",
        "--delay": 2.5 * -xm + "s"
      }))),
      Jn = Array.from({
        length: 14
      }, ((mm, xm) => ({
        "--left": `${(3+94*((.618034*xm+.3)%1)).toFixed(1)}%`,
        "--size": 4 + xm % 4 * 2 + "px",
        "--sway": xm % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*xm%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*xm%12).toFixed(2)}s`
      }))),
      An = (0, Sm.memo)((function(mm) {
        let {
          island: xm
        } = mm;
        return (0, ZX.jsxs)("div", {
          className: YX()("SkyblockReachLogDepths", null !== xm && `Island-${xm}`),
          "aria-hidden": "true",
          children: [Pn.map(((mm, xm) => (0, ZX.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: mm
          }, `shaft${xm}`))), tn.map(((mm, xm) => (0, ZX.jsx)("span", {
            className: YX()("SkyblockReachLogMote", xm % 2 === 1 && "Violet"),
            style: mm
          }, `mote${xm}`))), Jn.map(((mm, xm) => (0, ZX.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: mm
          }, `bubble${xm}`)))]
        })
      })),
      Zn = 100;

    function kn(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)();
      if (null === xm || 0 === xm.total) return null;
      const am = Zn * xm.aspect,
        Xm = Qm("skyblockGame:hiddenWatersCount", {
          found: xm.found,
          total: xm.total
        });
      return (0, ZX.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Qm("skyblockGame:hiddenWatersTitle")}: ${Xm}`,
        children: [(0, ZX.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${am}`,
          "aria-hidden": "true",
          children: [xm.islands.map(((mm, xm) => (0, ZX.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (mm.left + mm.width / 2) * Zn,
            cy: (mm.top + mm.height / 2) * am,
            rx: mm.width / 2 * Zn,
            ry: mm.height / 2 * am
          }, xm))), xm.pins.map(((mm, xm) => (0, ZX.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: mm.left * Zn,
            cy: mm.top * am,
            r: 13
          }, xm)))]
        }), (0, ZX.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Qm("skyblockGame:hiddenWatersTitle")
          }), (0, ZX.jsx)("span", {
            className: xm.found === xm.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Xm
          })]
        })]
      })
    }

    function Sn(mm) {
      let {
        view: xm,
        island: Qm
      } = mm;
      const {
        t: am
      } = (0, bX.A)(), Xm = null === xm || void 0 === xm ? void 0 : xm.glimpses.get(Qm);
      return void 0 === Xm || 0 === Xm.length ? null : (0, ZX.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, ZX.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: am("skyblockGame:hiddenWatersGlimpsed")
        }), (0, ZX.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Xm.map((mm => (0, ZX.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, ZX.jsx)(yX.d, {
              itemName: mm,
              amount: 0
            })
          }, mm)))
        })]
      })
    }
    const Tn = ["Bronze", "Silver", "Gold"],
      rn = [{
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
      dn = rn.slice(0, 2);

    function sn(mm) {
      return mm ? rn : dn
    }

    function Gn(mm) {
      let {
        fish: xm,
        letGoShown: Qm
      } = mm;
      const {
        t: am
      } = (0, bX.A)();
      return (0, ZX.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Tn.map(((mm, Qm) => {
          const Xm = Qm < xm.marks;
          return (0, ZX.jsx)("span", {
            className: YX()("SkyblockReachLogPip", mm, Xm && "Earned", Xm && xm.fresh && Qm === xm.marks - 1 && "Newest"),
            title: am(Da[Qm])
          }, mm)
        })), (0, ZX.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), sn(Qm).map(((mm, Qm) => (0, ZX.jsx)("span", {
          className: YX()("SkyblockReachLogRibbon", mm.className, !0 === xm.ribbons[Qm] && "Earned"),
          title: am(mm.titleKey)
        }, mm.className)))]
      })
    }

    function fn(mm) {
      let {
        letGoShown: xm,
        haloShown: Qm
      } = mm;
      const {
        t: am
      } = (0, bX.A)();
      return (0, ZX.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, ZX.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: am("skyblockGame:reachLogMarks"),
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), am("skyblockGame:reachLogLegendMarks")]
        }), sn(xm).map((mm => (0, ZX.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: am(mm.titleKey),
          children: [(0, ZX.jsx)("span", {
            className: YX()("SkyblockReachLogRibbon", mm.className, "Earned")
          }), am(mm.legendKey)]
        }, mm.className))), (0, ZX.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: am("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), am("skyblockGame:reachLogLegendGlimmer")]
        }), Qm && (0, ZX.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: am("skyblockGame:reachLogHaloTitle"),
          children: [(0, ZX.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), am("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function hn(mm) {
      let {
        returner: xm
      } = mm;
      return (0, ZX.jsxs)("div", {
        className: YX()("SkyblockReachLogReturner", xm.back && "Back"),
        children: [(0, ZX.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, ZX.jsx)(yX.d, {
            itemName: xm.itemName,
            amount: 0
          })
        }), (0, ZX.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: xm.line
        })]
      })
    }

    function Un(mm) {
      let {
        fish: xm,
        letGoShown: Qm
      } = mm;
      const {
        t: am
      } = (0, bX.A)();
      return (0, ZX.jsxs)("li", {
        className: YX()("SkyblockReachLogCard", xm.caught ? "Caught" : "Unknown", xm.marks >= 3 && "GoldCard", xm.fresh && "Fresh", xm.visitor && "Visitor"),
        children: [xm.visitor && (0, ZX.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: am("skyblockGame:reachLogVisitor")
        }), xm.fresh && Array.from({
          length: 4
        }, ((mm, xm) => (0, ZX.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, xm))), (0, ZX.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [xm.halo && (0, ZX.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: am("skyblockGame:reachLogHaloTitle")
          }), (0, ZX.jsx)(yX.d, {
            itemName: xm.itemName,
            amount: 0
          }), xm.glimmer && (0, ZX.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: am("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, ZX.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: xm.name
        }), (0, ZX.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: xm.chance
        }), (0, ZX.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: xm.best
        }), (0, ZX.jsx)(Gn, {
          fish: xm,
          letGoShown: Qm
        })]
      })
    }

    function Nn(mm) {
      let {
        page: xm,
        letGoShown: Qm,
        hiddenWaters: am
      } = mm;
      const {
        t: Xm
      } = (0, bX.A)();
      return xm.awake ? (0, ZX.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: xm.fish.map((mm => (0, ZX.jsx)(Un, {
          fish: mm,
          letGoShown: Qm
        }, mm.itemName)))
      }) : (0, ZX.jsxs)(ZX.Fragment, {
        children: [(0, ZX.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Xm("skyblockGame:reachLogAsleep")
        }), (0, ZX.jsx)(Sn, {
          view: am,
          island: xm.id
        })]
      })
    }

    function wn(mm) {
      var xm, Qm;
      let {
        controller: am,
        regulars: Xm,
        hiddenWaters: Om
      } = mm;
      const nm = (0, VX.h)(Va, am.getSnapshot()),
        gm = function(mm) {
          return (0, VX.h)(ja, mm.getSnapshot())
        }(Om),
        Ym = (0, VX.h)(pa, Xm.getSnapshot()),
        {
          t: cm
        } = (0, bX.A)(),
        Km = NX();
      if (!nm.enabled) return null;
      const ym = null !== (xm = nm.pages.find((mm => mm.id === nm.selected))) && void 0 !== xm ? xm : null;
      return (0, ZX.jsx)(fX.e, {
        show: nm.open,
        close: am.dismiss,
        togglePointerLock: !1,
        className: YX()("SkyblockSkillsOverlay", Ym.open && "SkyblockReachLogUnderLedger"),
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Km,
          onKeyDown: UX,
          children: [(0, ZX.jsx)(An, {
            island: null !== (Qm = null === ym || void 0 === ym ? void 0 : ym.id) && void 0 !== Qm ? Qm : null
          }), (0, ZX.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: cm("skyblockGame:reachLogTitle")
              }), (0, ZX.jsx)("p", {
                children: cm("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, ZX.jsx)(kn, {
              view: gm
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              onClick: am.dismiss
            })]
          }), (0, ZX.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: nm.pages.map((mm => {
              const xm = mm.id === nm.selected,
                Qm = mm.fish.some((mm => mm.fresh));
              return (0, ZX.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": xm,
                "data-pad-tab": !0,
                "data-pad-selected": xm ? "true" : void 0,
                className: YX()("SkyblockReachLogTab", `Island-${mm.id}`, xm && "Selected", !mm.awake && "Asleep", mm.gold && "GoldPage", Qm && "HasNews"),
                onClick: () => {
                  am.selectPage(mm.id)
                },
                children: [(0, ZX.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: mm.name
                }), mm.awake && (0, ZX.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: cm("skyblockGame:reachLogCaughtCount", {
                    caught: mm.caught,
                    total: mm.total
                  })
                })]
              }, mm.id)
            }))
          }), (0, ZX.jsxs)("div", {
            className: YX()("SkyblockReachLogPage", null !== ym && `Island-${ym.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== ym && (0, ZX.jsx)(Nn, {
              page: ym,
              letGoShown: nm.letGoShown,
              hiddenWaters: gm
            }), !0 === (null === ym || void 0 === ym ? void 0 : ym.awake) && null !== ym.returner && (0, ZX.jsx)(hn, {
              returner: ym.returner
            }), !0 === (null === ym || void 0 === ym ? void 0 : ym.awake) && (0, ZX.jsx)(Dn, {
              controller: Xm,
              island: ym.id
            })]
          }), (0, ZX.jsx)("footer", {
            className: YX()("SkyblockReachLogFooter", null !== ym && `Island-${ym.id}`, !0 === (null === ym || void 0 === ym ? void 0 : ym.gold) && "GoldPage"),
            children: !0 === (null === ym || void 0 === ym ? void 0 : ym.gold) ? (0, ZX.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: cm("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, ZX.jsxs)(ZX.Fragment, {
              children: [(0, ZX.jsx)(fn, {
                letGoShown: nm.letGoShown,
                haloShown: !0 === (null === ym || void 0 === ym ? void 0 : ym.fish.some((mm => mm.halo)))
              }), (0, ZX.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: cm("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var In = Qm(8570);

    function En(mm) {
      let {
        conversation: xm,
        completedLabel: Qm
      } = mm;
      return (0, ZX.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, ZX.jsxs)("header", {
          children: [(0, ZX.jsx)("h3", {
            children: xm.questName
          }), xm.completed && (0, ZX.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Qm
          })]
        }), xm.lines.map((mm => (0, ZX.jsx)(In.c, {
          display: mm.display
        }, mm.key)))]
      })
    }

    function Bn(mm) {
      let {
        controller: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)(), am = (0, VX.h)(za, xm.getSnapshot()), Xm = NX();
      if (!am.enabled) return null;
      const Om = !am.loading && 0 === am.conversations.length;
      return (0, ZX.jsx)(fX.e, {
        show: am.open,
        close: xm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Xm,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Qm("skyblockDialogue:title")
              }), (0, ZX.jsx)("p", {
                children: Qm("skyblockDialogue:intro")
              })]
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              onClick: xm.dismiss
            })]
          }), (0, ZX.jsxs)("div", {
            className: YX()("SkyblockDialogueBody", {
              SingleColumn: null !== am.questFocus || 0 === am.characters.length
            }),
            children: [null === am.questFocus && am.characters.length > 0 && (0, ZX.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: am.characters.map((mm => (0, ZX.jsx)(hX.f, {
                className: YX()("SkyblockDialogueCharacter", {
                  Selected: mm.selected
                }),
                onClick: () => {
                  xm.selectCharacter(mm.id)
                },
                children: (0, ZX.jsx)(eX.b, {
                  text: mm.styling
                })
              }, mm.id)))
            }), (0, ZX.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== am.questFocus && (0, ZX.jsx)(hX.f, {
                className: "SkyblockDialogueBack",
                onClick: xm.showCharacters,
                children: Qm("skyblockDialogue:allCharacters")
              }), am.loading && (0, ZX.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Qm("skyblockDialogue:loading")
              }), Om && (0, ZX.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Qm(null === am.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), am.conversations.map((mm => (0, ZX.jsx)(En, {
                conversation: mm,
                completedLabel: am.completedLabel
              }, mm.questId)))]
            })]
          })]
        })
      })
    }

    function pn(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(mX, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)(),
        Xm = NX();
      return Qm.enabled ? (0, ZX.jsx)(fX.e, {
        show: Qm.open,
        close: xm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Xm,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: am("skyblockGame:autographBook")
              }), (0, ZX.jsx)("p", {
                children: am("skyblockGame:autographBookIntro")
              })]
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              onClick: xm.dismiss
            })]
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, ZX.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, ZX.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, ZX.jsx)("strong", {
                  children: Qm.total
                }), (0, ZX.jsx)("span", {
                  children: am("skyblockGame:autographTotal")
                })]
              }), (0, ZX.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, ZX.jsx)("strong", {
                  children: Qm.rankTotal
                }), (0, ZX.jsx)("span", {
                  children: am("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Qm.entries.length ? (0, ZX.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: am("skyblockGame:autographBookEmpty")
            }) : (0, ZX.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Qm.entries.map((mm => (0, ZX.jsxs)("li", {
                className: YX()("SkyblockAutograph", {
                  Ranked: null !== mm.rank
                }),
                style: null === mm.rank ? void 0 : {
                  color: mm.rank.colour
                },
                children: [null !== mm.rank && (0, ZX.jsx)(xO.d, {
                  className: "SkyblockAutographRankIcon",
                  name: mm.rank.icon,
                  kit: (0, xO.e)(mm.rank.icon)
                }), (0, ZX.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, ZX.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: mm.name
                  }), (0, ZX.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== mm.rank && (0, ZX.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: mm.rank.label
                    }), (0, ZX.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: mm.signedOn
                    })]
                  })]
                })]
              }, mm.key)))
            })]
          })]
        })
      }) : null
    }
    const Mn = (0, Sm.memo)((function(mm) {
        let {
          controller: xm
        } = mm;
        return (0, ZX.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: xm.display.mountWaypoint,
          children: [(0, ZX.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, ZX.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, ZX.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, ZX.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, ZX.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, ZX.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Wn = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function jn(mm) {
      return "next" === mm.phase ? "\u2192" : Wn[mm.kind]
    }
    const qn = (0, Sm.memo)((function(mm) {
      let {
        controller: xm,
        display: Qm
      } = mm;
      const am = (0, VX.h)(Rx, xm.getNotificationSnapshot()),
        [Xm, Om] = (0, Sm.useState)(!1);
      return (0, VX.d)("qteStateUpdated", (mm => {
        Om(mm.isActive)
      })), (0, ZX.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Xm ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [am && (0, ZX.jsxs)("div", {
          className: `SkyblockQuestNotification ${am.kind} ${am.phase}`,
          style: {
            "--quest-notification-duration": `${am.durationMs}ms`,
            ...am.accent && {
              "--quest-notification-accent": am.accent
            }
          },
          children: [(0, ZX.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (am.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, ZX.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: jn(am)
            }), am.iconItem && (0, ZX.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, ZX.jsx)(yX.d, {
                itemName: am.iconItem,
                amount: 0
              })
            })]
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, ZX.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: am.title
            }), (0, ZX.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, ZX.jsx)(qX.b, {
                text: am.name
              })
            }), am.description && (0, ZX.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, ZX.jsx)(qX.b, {
                text: am.description
              })
            }), am.reward && (0, ZX.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, ZX.jsx)(qX.b, {
                text: am.reward
              })
            })]
          })]
        }, am.token), (null === am || void 0 === am ? void 0 : am.waypointNameKey) && (0, ZX.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": am.waypointNameKey,
          "data-notification-token": am.token,
          ref: Qm.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${am.token}`)]
      })
    }));

    function zn(mm) {
      const xm = parseInt(mm.replace("#", ""), 16);
      return `${xm>>16&255}, ${xm>>8&255}, ${255&xm}`
    }
    const Ln = (0, Sm.memo)((function(mm) {
      let {
        controller: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)(), am = (0, VX.h)(kQ, xm.getSnapshot());
      if (!am) return null;
      const Xm = "arrival" === am.phase;
      return (0, ZX.jsxs)("div", {
        className: YX()("SkyblockPortalTransit", {
          Departure: !Xm,
          Arrival: Xm
        }),
        style: {
          "--portal-rgb": zn(am.colour),
          "--portal-duration": `${am.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ZX.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, ZX.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            xm.finishArrival(am.token)
          }
        }), (0, ZX.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, ZX.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Xm && (0, ZX.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Qm("skyblockGame:portalTransitHeading")
          }), (0, ZX.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Qm(am.zoneNameKey)
          })]
        })]
      }, am.token)
    }));

    function Cn() {
      const mm = document.querySelector(".SkyblockHudCoins"),
        xm = null === mm || void 0 === mm ? void 0 : mm.getBoundingClientRect();
      return xm && xm.width > 0 ? {
        x: xm.left + Math.min(xm.width, 24) / 2,
        y: xm.top + xm.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Rn(mm) {
      return {
        x: mm.left + mm.width / 2,
        y: mm.top + mm.height / 2
      }
    }

    function Hn() {
      var mm;
      const xm = null === (mm = document.querySelector(".HotBar")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
      return xm && xm.width > 0 ? Rn(xm) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function mg(mm) {
      let {
        items: xm,
        origins: Qm,
        target: am
      } = mm;
      return (0, ZX.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: xm.map(((mm, xm) => {
          const Xm = Qm[xm];
          return (0, ZX.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Xm.x}px`,
              top: `${Xm.y}px`,
              "--item-dx": am.x - Xm.x + "px",
              "--item-dy": am.y - Xm.y + "px",
              "--item-delay": 2e3 + 160 * xm + "ms",
              "--item-flight": "700ms"
            },
            children: (0, ZX.jsx)(yX.d, {
              itemName: mm.dailyRewardItemName,
              amount: 0
            })
          }, mm.dailyRewardItemName)
        }))
      })
    }

    function xg(mm, xm) {
      const Qm = -Math.PI / 2 + 1.25 * (mm / (xm - 1) * 2 - 1),
        am = 70 + mm % 3 * 22;
      return {
        x: Math.cos(Qm) * am,
        y: Math.sin(Qm) * am * .7
      }
    }

    function Qg(mm) {
      let {
        origin: xm,
        target: Qm,
        count: am
      } = mm;
      const Xm = [];
      for (let Om = 0; Om < am; Om++) {
        const mm = xg(Om, am);
        Xm.push((0, ZX.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${xm.x}px`,
            top: `${xm.y}px`,
            "--coin-bx": `${mm.x}px`,
            "--coin-by": `${mm.y}px`,
            "--coin-dx": Qm.x - xm.x + "px",
            "--coin-dy": Qm.y - xm.y + "px",
            "--coin-delay": `${sQ(Om,am)}ms`,
            "--coin-flight": "650ms",
            "--coin-spin": "420ms",
            "--coin-spins": fQ(Om, am)
          },
          children: (0, ZX.jsx)(yX.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Om))
      }
      return (0, ZX.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Xm
      })
    }

    function ag(mm) {
      let {
        day: xm
      } = mm;
      const Qm = Tm[xm - 1];
      return (0, ZX.jsxs)(ZX.Fragment, {
        children: [(0, ZX.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ZX.jsx)(yX.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, FX.f)(Qm.dailyRewardCoins)]
        }), Qm.dailyRewardItems.map((mm => (0, ZX.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ZX.jsx)(yX.d, {
            itemName: mm.dailyRewardItemName,
            amount: 0
          }), "\xd7", mm.dailyRewardItemAmount]
        }, mm.dailyRewardItemName)))]
      })
    }

    function Xg(mm) {
      let {
        day: xm
      } = mm;
      const Qm = dm(xm);
      return (0, ZX.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Tm.map(((mm, am) => {
          const Xm = am + 1;
          return (0, ZX.jsxs)("li", {
            className: YX()("SkyblockDailyRewardTile", {
              Claimed: Xm < xm && Xm !== Qm,
              Today: Xm === xm,
              Tomorrow: Xm === Qm,
              Jackpot: Xm === rm
            }),
            children: [(0, ZX.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Xm
            }), (0, ZX.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, ZX.jsx)(yX.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, FX.f)(mm.dailyRewardCoins)]
            }), mm.dailyRewardItems.map((mm => (0, ZX.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, ZX.jsx)(yX.d, {
                itemName: mm.dailyRewardItemName,
                amount: 0
              }), "\xd7", mm.dailyRewardItemAmount]
            }, mm.dailyRewardItemName)))]
          }, Xm)
        }))
      })
    }

    function Og(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)(), am = (0, Sm.useRef)(null), Xm = (0, Sm.useRef)(null), [Om, nm] = (0, Sm.useState)(null);
      (0, Sm.useLayoutEffect)((() => {
        var mm;
        const xm = null === (mm = am.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
        if (xm) {
          var Qm, Om;
          const mm = Array.from(null !== (Qm = null === (Om = Xm.current) || void 0 === Om ? void 0 : Om.children) && void 0 !== Qm ? Qm : [], (mm => Rn(mm.getBoundingClientRect())));
          nm({
            origin: Rn(xm),
            target: Cn(),
            itemOrigins: mm,
            itemTarget: Hn()
          })
        }
      }), []);
      const gm = dm(xm.day),
        Ym = function(mm, xm) {
          const [Qm, am] = (0, Sm.useState)((() => (0, Ix.d)() ? mm : 0));
          return (0, Sm.useEffect)((() => {
            if ((0, Ix.d)()) return;
            const Qm = performance.now();
            let Xm = 0;
            const Om = nm => {
              const gm = Math.min(Math.max((nm - Qm) / xm, 0), 1);
              am(Math.round(mm * (1 - (1 - gm) ** 3))), gm < 1 && (Xm = requestAnimationFrame(Om))
            };
            return Xm = requestAnimationFrame(Om), () => {
              cancelAnimationFrame(Xm)
            }
          }), [mm, xm]), Qm
        }(xm.coins, 450);
      return (0, ZX.jsxs)("div", {
        className: YX()("SkyblockDailyReward", {
          Jackpot: xm.day === rm
        }),
        style: {
          "--daily-duration": `${xm.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ZX.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, ZX.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, ZX.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, ZX.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Qm("skyblockGame:dailyRewardTitle")
            }), (0, ZX.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Qm("skyblockGame:dailyRewardDay", {
                day: String(xm.day)
              })
            })]
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: am,
            children: [(0, ZX.jsx)(yX.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, ZX.jsxs)("span", {
              children: ["+", (0, FX.f)(Ym)]
            })]
          }), xm.items.length > 0 && (0, ZX.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Xm,
            children: xm.items.map((mm => (0, ZX.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, ZX.jsx)(yX.d, {
                itemName: mm.dailyRewardItemName,
                amount: 0
              }), "\xd7", mm.dailyRewardItemAmount]
            }, mm.dailyRewardItemName)))
          }), (0, ZX.jsx)(Xg, {
            day: xm.day
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Qm("skyblockGame:dailyRewardComeBack"), (0, ZX.jsx)(ag, {
              day: gm
            })]
          })]
        }), null !== Om && (0, ZX.jsx)(Qg, {
          origin: Om.origin,
          target: Om.target,
          count: xm.flyingCoins
        }), null !== Om && Om.itemOrigins.length === xm.items.length && (0, ZX.jsx)(mg, {
          items: xm.items,
          origins: Om.itemOrigins,
          target: Om.itemTarget
        })]
      })
    }
    const ng = (0, Sm.memo)((function(mm) {
        let {
          controller: xm
        } = mm;
        const Qm = (0, VX.h)(TQ, xm.getSnapshot());
        return Qm ? (0, ZX.jsx)(Og, {
          view: Qm
        }, Qm.token) : null
      })),
      gg = "Gold Coin";

    function Yg(mm) {
      return 650 + 220 * mm
    }

    function vg(mm) {
      return {
        "--letter-delay": `${Yg(mm)}ms`,
        "--letter-land": `${Yg(mm)+300}ms`
      }
    }

    function cg(mm) {
      let {
        letterCount: xm
      } = mm;
      return (0, ZX.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, ZX.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, ZX.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, ZX.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: xm
        }, ((mm, xm) => (0, ZX.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: vg(xm),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, xm)))]
      })
    }

    function Kg(mm) {
      var xm, Qm, am;
      let {
        letter: Xm,
        index: Om
      } = mm;
      const {
        t: nm
      } = (0, bX.A)(), gm = null !== (xm = null === (Qm = Xm.items[0]) || void 0 === Qm ? void 0 : Qm.itemName) && void 0 !== xm ? xm : gg;
      return (0, ZX.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: vg(Om),
        children: [(0, ZX.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, ZX.jsx)(yX.d, {
            itemName: gm,
            amount: 0
          })
        }), (0, ZX.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: nm(Xm.reasonKey, null !== (am = Xm.reasonParams) && void 0 !== am ? am : void 0)
        }), (0, ZX.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Xm.coins > 0 && (0, ZX.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, ZX.jsx)(yX.d, {
              itemName: gg,
              amount: 0
            }), "+", (0, FX.f)(Xm.coins)]
          }), Xm.items.map(((mm, xm) => (0, ZX.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, ZX.jsx)(yX.d, {
              itemName: mm.itemName,
              amount: 0
            }), mm.label, " \xd7", mm.amount]
          }, xm)))]
        })]
      })
    }

    function yg(mm) {
      let {
        view: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)();
      return (0, ZX.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${xm.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Yg(xm.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, ZX.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, ZX.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, ZX.jsx)(cg, {
              letterCount: xm.letters.length
            }), (0, ZX.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Qm("skyblockGame:mailboxTitle")
            })]
          }), (0, ZX.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: xm.letters.map(((mm, xm) => (0, ZX.jsx)(Kg, {
              letter: mm,
              index: xm
            }, xm)))
          }), xm.more > 0 && (0, ZX.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Qm("skyblockGame:mailboxMore", {
              count: String(xm.more)
            })
          })]
        })
      })
    }
    const eg = (0, Sm.memo)((function(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(hQ, xm.getSnapshot());
      return Qm ? (0, ZX.jsx)(yg, {
        view: Qm
      }, Qm.token) : null
    }));

    function Fg(mm) {
      let {
        controller: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)(), am = (0, VX.h)(ka, xm.getSnapshot());
      if (null === am) return null;
      const Xm = am.fullSet ? "empty" === am.fuelState ? {
        text: Qm("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Qm("skyblockGame:magmawardHudFullSet", {
          worn: String(am.wornCount)
        }),
        tone: "partial"
      };
      return (0, ZX.jsx)(cX.c, {
        placement: "statBars",
        children: (0, ZX.jsxs)("div", {
          className: YX()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${am.fuelState}`, {
            "SkyblockMagmawardHud-partial": !am.fullSet,
            "SkyblockMagmawardHud-armed": am.fullSet && "empty" !== am.fuelState
          }),
          children: [null !== am.flare && (0, ZX.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${am.flare}`
          }, `flare:${am.flareToken}`), (0, ZX.jsx)("div", {
            className: YX()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: am.setLit
            }),
            children: am.pieces.map(((mm, xm) => (0, ZX.jsx)("div", {
              className: YX()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: mm.worn,
                SkyblockMagmawardPieceJustWorn: mm.justWorn
              }),
              children: (0, ZX.jsx)(yX.d, {
                itemName: mm.itemName,
                amount: 0
              })
            }, `${xm}:${mm.wornToken}`)))
          }, `pieces:${am.setLitToken}`), (0, ZX.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, ZX.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, ZX.jsxs)("div", {
              className: YX()("SkyblockMagmawardFuelCounter", am.pulse && `SkyblockMagmawardFuelCounter-${am.pulse}`),
              children: [(0, ZX.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, ZX.jsx)(yX.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, ZX.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: am.fuel
              })]
            }, `counter:${am.pulseToken}`), "burn" === am.pulse && (0, ZX.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${am.pulseToken}`)]
          }), Xm && (0, ZX.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Xm.tone} SmallTextBold`,
            children: Xm.text
          })]
        })
      })
    }

    function bg(mm) {
      let {
        controller: xm
      } = mm;
      const {
        t: Qm,
        selectedLanguage: am
      } = (0, bX.A)(), Xm = (0, VX.h)(Sa, xm.getSnapshot());
      return null === Xm ? null : (0, ZX.jsx)(cX.c, {
        placement: "statBars",
        children: (0, ZX.jsxs)("div", {
          className: YX()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Xm.inRange
          }),
          style: {
            "--glowtide-colour": Xm.colour
          },
          "aria-label": Qm("skyblockGame:glowtideChipLabel"),
          children: [(0, ZX.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Xm.inRange ? (0, ZX.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Qm("skyblockGame:glowtideChipInRange")
          }, `call:${Xm.inRangeToken}`) : (0, ZX.jsxs)(ZX.Fragment, {
            children: [(0, ZX.jsx)("div", {
              ref: xm.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, ZX.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Qm("skyblockGame:waypointDistance", {
                distance: Zm(Xm.distance, am.code)
              })
            })]
          })]
        })
      })
    }

    function Vg(mm) {
      let {
        controller: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)(), am = (0, VX.h)(ra, xm.getSnapshot());
      return null === am ? null : (0, ZX.jsx)(cX.c, {
        placement: "statBars",
        children: (0, ZX.jsxs)("div", {
          className: YX()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: am.full
          }),
          "aria-label": Qm("skyblockGame:glowMeterLabel", {
            fill: String(am.fill),
            capacity: String(am.capacity)
          }),
          children: [am.burst && (0, ZX.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${am.burstToken}`), (0, ZX.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, ZX.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${am.ratio})`
              }
            }), am.gained && (0, ZX.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${am.gainToken}`), am.full && Array.from({
              length: 5
            }, ((mm, xm) => (0, ZX.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, xm)))]
          }), am.full && am.rares.map((mm => (0, ZX.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, ZX.jsx)(yX.d, {
              itemName: mm,
              amount: 0
            })
          }, mm))), am.ready && (0, ZX.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, ZX.jsx)("span", {
              children: Qm("skyblockGame:glowMeterReady")
            })
          }, `ready:${am.fullToken}`)]
        })
      })
    }

    function Dg(mm) {
      let {
        controller: xm
      } = mm;
      const {
        t: Qm
      } = (0, bX.A)(), am = (0, VX.h)(sa, xm.getSnapshot());
      if (null === am) return null;
      const Xm = "waiting" === am.phase,
        Om = {
          animationDuration: `${am.waitMs}ms`,
          animationDelay: -am.elapsedMs + "ms"
        },
        nm = Xm ? void 0 : {
          animationDuration: `${am.waitMs}ms`
        };
      return (0, ZX.jsxs)("div", {
        className: Xm ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Xm && (0, ZX.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((mm, xm) => (0, ZX.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, xm))), (0, ZX.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Om
          }), (0, ZX.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, ZX.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, ZX.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Om
            })]
          }), (0, ZX.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, ZX.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: nm,
          children: Qm(am.line)
        }, am.lineIndex)]
      }, am.token)
    }

    function ug(mm) {
      let {
        chart: xm,
        showHere: Qm,
        className: am
      } = mm;
      return (0, ZX.jsx)("div", {
        className: YX()("SkyblockTideChartGrid", am, null !== xm.pictureName && "Complete"),
        "aria-hidden": "true",
        children: xm.cells.map(((mm, am) => {
          const Xm = 0 !== (xm.pulseCells & 1 << am),
            Om = xm.castCell === am;
          return (0, ZX.jsx)("span", {
            className: YX()("SkyblockTideChartCell", `Cell-${mm}`, Xm && "Pulse", Om && "Cast", Qm && xm.hereCell === am && "Here")
          }, `${am}:${Xm?`p${xm.pulseToken}`:""}:${Om?`c${xm.castToken}`:""}`)
        }))
      })
    }

    function Pg(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(fa, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)(),
        Xm = Qm.chip;
      if (!Qm.enabled || null === Xm) return null;
      const Om = am("skyblockGame:tideChartsChipLabel", {
        island: Xm.islandName,
        lit: String(Xm.lit),
        ink: String(Xm.ink)
      });
      return (0, ZX.jsx)(cX.c, {
        placement: "statBars",
        children: (0, ZX.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: YX()("SkyblockTideChartsChip", Qm.open && "Open", null !== Xm.pictureName && "Complete"),
          "aria-label": Om,
          title: Om,
          onMouseDown: mm => {
            mm.preventDefault()
          },
          onClick: xm.toggle,
          children: [(0, ZX.jsx)(ug, {
            chart: Xm,
            showHere: !1,
            className: "Mini"
          }), (0, ZX.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Xm.lit, "/", Xm.ink]
          })]
        })
      })
    }

    function tg(mm) {
      let {
        controller: xm
      } = mm;
      const Qm = (0, VX.h)(fa, xm.getSnapshot()),
        {
          t: am
        } = (0, bX.A)(),
        Xm = NX(),
        Om = Qm.card;
      return Qm.enabled && null !== Om ? (0, ZX.jsx)(fX.e, {
        show: Qm.open,
        close: xm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ZX.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Xm,
          onKeyDown: UX,
          children: [(0, ZX.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, ZX.jsxs)("div", {
              children: [(0, ZX.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: am("skyblockGame:tideChartsTitle")
              }), (0, ZX.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: am("skyblockGame:tideChartsIntro")
              })]
            }), (0, ZX.jsx)(hX.h, {
              padIgnore: !0,
              ariaLabel: am("skyblockGame:tideChartsClose"),
              onClick: xm.dismiss
            })]
          }), Qm.tabs.length > 1 && (0, ZX.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": am("skyblockGame:tideChartsIslands"),
            children: Qm.tabs.map((mm => (0, ZX.jsx)("button", {
              type: "button",
              className: YX()("SkyblockTideChartsTab", mm.selected && "Selected"),
              "aria-pressed": mm.selected,
              onClick: () => {
                xm.wF(mm.island)
              },
              children: mm.name
            }, mm.island)))
          }), (0, ZX.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, ZX.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Om.gridLabel,
              children: (0, ZX.jsx)(ug, {
                chart: Om,
                showHere: !0,
                className: "Large"
              })
            }), (0, ZX.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, ZX.jsx)("h3", {
                children: Om.islandName
              }), (0, ZX.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Om.litText
              }), null === Om.pictureName ? (0, ZX.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: am("skyblockGame:tideChartsPictureHidden")
              }) : (0, ZX.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: am("skyblockGame:tideChartsPictureRevealed", {
                  picture: Om.pictureName
                })
              }, Om.pictureName), (0, ZX.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, ZX.jsxs)("li", {
                  children: [(0, ZX.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), am("skyblockGame:tideChartsLegendLit")]
                }), (0, ZX.jsxs)("li", {
                  children: [(0, ZX.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), am("skyblockGame:tideChartsLegendClear")]
                }), null !== Om.hereCell && (0, ZX.jsxs)("li", {
                  children: [(0, ZX.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), am("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, ZX.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, ZX.jsx)("span", {
                  children: Qm.turnsText
                }), (0, ZX.jsx)("span", {
                  children: Qm.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var Jg = Qm(1351);

    function Ag(mm) {
      var xm;
      let {
        controller: Qm
      } = mm;
      const {
        selectedLanguage: am
      } = (0, bX.A)(), Xm = am.code;
      (0, Sm.useEffect)((() => {
        Qm.setTranslator(((mm, xm) => (0, bX.u)(Xm, mm, xm)), Xm, ((mm, xm) => (0, bX.s)(Xm, mm, xm)))
      }), [Qm, Xm]);
      const Om = (0, VX.h)(Km, Qm.map.getSnapshot()),
        nm = null !== (0, Jg.r)();
      return (0, ZX.jsxs)(ZX.Fragment, {
        children: [(0, ZX.jsx)(qn, {
          controller: Qm.quests,
          display: Qm.navigation.display
        }), Om.enabled && !nm && (0, ZX.jsx)(iX, {
          controller: Qm.navigation
        }), (0, ZX.jsx)(oX, {
          controller: Qm,
          minimap: Om.enabled && (null === (xm = Om.presentation) || void 0 === xm ? void 0 : xm.minimap) && (0, ZX.jsx)(MX, {
            view: Om.presentation.minimap,
            navigation: Qm.navigation,
            controller: Qm.map
          }),
          children: (0, ZX.jsx)(mO, {
            controller: Qm.quests,
            surface: "hud"
          })
        }), (0, ZX.jsx)(Mn, {
          controller: Qm.navigation
        }), (0, ZX.jsx)(Ln, {
          controller: Qm.portalTransit
        }), (0, ZX.jsx)(ng, {
          controller: Qm.dailyReward
        }), (0, ZX.jsx)(eg, {
          controller: Qm.mailbox
        }), (0, ZX.jsx)(Fg, {
          controller: Qm.magmaward
        }), (0, ZX.jsx)(bg, {
          controller: Qm.glowtide
        }), (0, ZX.jsx)(an, {
          controller: Qm.passage
        }), (0, ZX.jsx)(Pg, {
          controller: Qm.tideCharts
        }), (0, ZX.jsx)(Vg, {
          controller: Qm.glowMeter
        }), (0, ZX.jsx)(Fn, {
          controller: Qm.reachLog
        }), (0, ZX.jsx)(Dg, {
          controller: Qm.hushWait
        }), (0, ZX.jsx)(cn, {
          controller: Qm.lampLight
        }), (0, ZX.jsx)(WX, {
          controller: Qm.skills,
          surface: "hud"
        })]
      })
    }

    function Zg(mm) {
      let {
        controller: xm
      } = mm;
      return (0, ZX.jsxs)(ZX.Fragment, {
        children: [(0, ZX.jsx)(lX, {
          controller: xm.map,
          navigation: xm.navigation
        }), (0, ZX.jsx)(WX, {
          controller: xm.skills,
          surface: "menu"
        }), (0, ZX.jsx)(mO, {
          controller: xm.quests,
          surface: "menu"
        }), (0, ZX.jsx)(hO, {
          controller: xm.dungeons
        }), (0, ZX.jsx)(wO, {
          controller: xm.collections
        }), (0, ZX.jsx)(BO, {
          controller: xm.questGraph
        }), (0, ZX.jsx)(WO, {
          controller: xm.forge
        }), (0, ZX.jsx)(xn, {
          controller: xm.smuggler
        }), (0, ZX.jsx)(yn, {
          controller: xm.keepersChair,
          lampLight: xm.lampLight
        }), (0, ZX.jsx)(wn, {
          controller: xm.reachLog,
          regulars: xm.regulars,
          hiddenWaters: xm.hiddenWaters
        }), (0, ZX.jsx)(un, {
          controller: xm.regulars
        }), (0, ZX.jsx)(On, {
          controller: xm.passage
        }), (0, ZX.jsx)(tg, {
          controller: xm.tideCharts
        }), (0, ZX.jsx)(Bn, {
          controller: xm.dialogue
        }), (0, ZX.jsx)(pn, {
          controller: xm.autographs
        })]
      })
    }
    var kg = Qm(14117);
    const og = lQ + LQ;

    function Sg(mm, xm) {
      const Qm = [{
        sound: "rpgKnifeSlice1",
        beat: lQ,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: lQ,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: lQ,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: lQ,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: lQ,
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
        wF: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: og + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        wF: !0,
        beat: og + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: og + 60,
        lead: 180,
        volume: .5 + .06 * mm,
        rate: .82 + .07 * mm
      }];
      return mm >= 4 && Qm.push({
        sound: "exp_levelup",
        beat: og + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), xm && Qm.push({
        sound: "trumpetFlare",
        beat: og + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Qm.push({
        sound: "harp_pling",
        beat: MQ,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Qm
    }
    class Tg {
      constructor(mm) {
        this.deps = mm, this.pending = new Map, this.localHook = null
      }
      hookWaiting(mm, xm) {
        this.pending.delete(mm);
        const Qm = this.deps.now();
        if (null === xm) {
          var am;
          if ((null === (am = this.localHook) || void 0 === am ? void 0 : am.hookId) === mm) {
            const mm = Qm >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(mm)
          }
          return
        }
        const Xm = Qm + xm;
        this.settle(mm, Xm) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(mm, {
          untilMs: Qm + 1e3,
          biteAtMs: Xm
        }))
      }
      getLocalHook() {
        var mm, xm;
        return null !== (mm = null === (xm = this.localHook) || void 0 === xm ? void 0 : xm.hookId) && void 0 !== mm ? mm : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const mm = this.deps.now();
        for (const [xm, {
            untilMs: Qm,
            biteAtMs: am
          }] of this.pending)(this.settle(xm, am) || mm > Qm) && this.pending.delete(xm)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(mm, xm) {
        const Qm = this.deps.getLineOwner(mm);
        if (null === Qm) return !1;
        if (!this.deps.isLocalPlayer(Qm)) return !0;
        if (this.localHook = {
            hookId: mm,
            biteAtMs: xm
          }, !this.deps.isHushWaiting()) {
          const [xm, Qm] = this.deps.getHookPosition(mm);
          this.deps.onCastLanded(xm, Qm)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var rg = Qm(4797);
    const dg = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      sg = {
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
    class Gg {
      constructor(mm) {
        this.deps = mm, this.tell = null
      }
      receiveTell(mm) {
        let {
          biteTellTier: xm
        } = mm;
        this.tell = {
          tier: xm,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(mm) {
        const xm = this.tell;
        if (this.tell = null, !mm) return;
        const Qm = null !== xm && this.deps.now() - xm.atMs <= 3e3 ? xm.tier : 0;
        this.deps.vibrate(dg[Qm])
      }
      burstAtHook() {
        const mm = this.tell,
          xm = this.deps.getLocalHookPosition();
        null === mm || mm.burst || null === xm || (mm.burst = !0, this.deps.playParticles(function(mm, xm) {
          let [Qm, am, Xm] = xm;
          const {
            count: Om,
            rise: nm,
            colour: gm
          } = sg[mm], [Ym, cm, Km] = gm;
          return {
            texture: "glint",
            pos1: [Qm - .3, am, Xm - .3],
            pos2: [Qm + .3, am + .2, Xm + .3],
            dir1: [-.6, nm, -.6],
            dir2: [.6, 1.4 * nm, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Om,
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
              minColor: [Ym, cm, Km, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Ym, cm, Km, 0],
              maxColor: [Ym, cm, Km, 0]
            }],
            blendMode: rg.d.Add,
            hideDist: 48
          }
        }(mm.tier, xm)))
      }
    }
    var fg = Qm(1501),
      hg = Qm(2703),
      Ug = Qm(32),
      Ng = Qm(66215),
      wg = Qm(898);
    const Ig = wg.g.rF * wg.g.playerEyeToHeightRatio;
    class Eg {
      constructor(mm) {
        this.host = mm, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Dy(mm) {
        this.lava = mm, this.nextUpdateAt = 0
      }
      Py() {
        var mm;
        const xm = this.host.now();
        if (xm < this.nextUpdateAt) return;
        this.nextUpdateAt = xm + 250;
        const Qm = this.host.playerPosition(),
          am = Qm && this.findNearest([Qm[0], Qm[1] + Ig, Qm[2]]);
        if (!am || am.distance >= 40) return void this.stop();
        const Xm = .5 * Math.min(1, (40 - am.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Xm) : this.loop = this.host.play("lavaFlow", Xm, am.position, 40 + Ig, 9, !0), null === (mm = this.loop) || void 0 === mm || mm.setPosition(am.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var mm;
        null === (mm = this.loop) || void 0 === mm || mm.stop(), this.loop = null
      }
      findNearest(mm) {
        let xm = -1,
          Qm = 1 / 0;
        for (let am = 0; am < this.lava.length; am += 3) {
          const Xm = this.lava[am] - mm[0],
            Om = this.lava[am + 1] - mm[1],
            nm = this.lava[am + 2] - mm[2],
            gm = Xm * Xm + Om * Om + nm * nm;
          gm < Qm && (Qm = gm, xm = am)
        }
        return xm < 0 ? null : {
          position: [this.lava[xm], this.lava[xm + 1], this.lava[xm + 2]],
          distance: Math.sqrt(Qm)
        }
      }
    }
    var Bg = Qm(2866),
      pg = Qm(65804);
    const lg = {
      "Grey Portal": "Gray"
    };
    for (const Cg of em.lc) lg[`${Cg} Portal`] = Cg;
    const Mg = Object.keys(lg),
      ig = Object.fromEntries(Mg.map((mm => [mm, (0, em.x)(em.s[`${(0,em.jd)(lg[mm])}Team`])])));
    Object.fromEntries(Mg.map((mm => [mm, em.s[`${(0,em.jd)(lg[mm])}UiText`]])));
    class Wg {
      constructor(mm, xm) {
        this.presentation = mm, this.portal = xm, this.unlocked = void 0
      }
      Dy(mm) {
        const xm = !1 === this.unlocked && mm;
        this.unlocked = mm, this.Py();
        const {
          min: Qm,
          max: am,
          unlockedBlock: Xm
        } = this.portal;
        if (xm && this.presentation.hasChunk(...Qm)) {
          const [mm, xm, Om] = ig[Xm];
          this.presentation.playParticles({
            pos1: [...Qm],
            pos2: am.map((mm => mm + 1)),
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
              minColor: [mm, xm, Om, 1],
              maxColor: [Math.min(255, mm + 55), Math.min(255, xm + 55), Math.min(255, Om + 90), 1]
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
      Py() {
        var mm;
        const xm = this.unlocked ? this.portal.unlockedBlock : null !== (mm = this.portal.lockedBlock) && void 0 !== mm ? mm : "Light Gray Portal",
          {
            min: Qm,
            max: am
          } = this.portal;
        for (let Xm = Qm[0]; Xm <= am[0]; Xm++)
          for (let mm = Qm[1]; mm <= am[1]; mm++)
            for (let Om = Qm[2]; Om <= am[2]; Om++) this.presentation.hasChunk(Xm, mm, Om) && this.presentation.rD(Xm, mm, Om) !== xm && this.presentation.zy(Xm, mm, Om, xm)
      }
    }
    var jg = Qm(1361),
      qg = Qm(66271);
    Qm(66260);
    const zg = {
        farming_1: {
          raises: mm => "NPC" === mm.type && "chef" === mm.variation,
          rise: .4
        },
        fishing_1: {
          raises: mm => "Draugr Warper" === mm.type,
          rise: .4
        }
      },
      Lg = (mm, xm, Qm, am) => {
        let {
          localPlayerId: Om
        } = am;
        const nm = new nX({
          translate: (mm, xm) => (0, bX.u)(fg.g.get().getCurrentLanguageCode(), mm, xm),
          translateWithIcons: (mm, xm) => (0, bX.s)(fg.g.get().getCurrentLanguageCode(), mm, xm),
          setMenuOpen: mm => {
            mm ? (0, Lm.G)() : (0, Lm.p)()
          },
          dismissMenu: Lm.s,
          publishSkills: mm => {
            Cm.k.LK(jx, mm, !0)
          },
          publishQuests: mm => {
            Cm.k.LK(Cx, mm, !0)
          },
          publishQuestNotification: mm => {
            Cm.k.LK(Rx, mm, !0)
          },
          publishDungeons: mm => {
            Cm.k.LK(xQ, mm, !0)
          },
          publishCollections: mm => {
            Cm.k.LK(AQ, mm, !0)
          },
          publishMap: mm => {
            Cm.k.LK(Km, mm, !0)
          },
          publishHud: mm => {
            Cm.k.LK(aX, mm, !0)
          },
          publishPortalTransit: mm => {
            Cm.k.LK(kQ, mm, !0)
          },
          isLoadingScreenUp: () => vX.e.get("loadingOverlayVisible"),
          publishDailyReward: mm => {
            Cm.k.LK(TQ, mm, !0)
          },
          publishMailbox: mm => {
            Cm.k.LK(hQ, mm, !0)
          },
          publishQuestGraph: mm => {
            Cm.k.LK(NQ, mm, !0)
          },
          publishForge: mm => {
            Cm.k.LK(aa, mm, !0)
          },
          publishSmuggler: mm => {
            Cm.k.LK(na, mm, !0)
          },
          publishKeepersChair: mm => {
            Cm.k.LK(Fa, mm, !0)
          },
          publishReachLog: mm => {
            Cm.k.LK(Va, mm, !0)
          },
          publishLampLight: mm => {
            Cm.k.LK(Aa, mm, !0)
          },
          publishMagmaward: mm => {
            Cm.k.LK(ka, mm, !0)
          },
          publishGlowtide: mm => {
            Cm.k.LK(Sa, mm, !0)
          },
          publishGlowMeter: mm => {
            Cm.k.LK(ra, mm, !0)
          },
          publishHushWait: mm => {
            Cm.k.LK(sa, mm, !0)
          },
          publishPassage: mm => {
            Cm.k.LK(va, mm, !0)
          },
          publishTideCharts: mm => {
            Cm.k.LK(fa, mm, !0)
          },
          publishRegulars: mm => {
            Cm.k.LK(pa, mm, !0)
          },
          publishHiddenWaters: mm => {
            Cm.k.LK(ja, mm, !0)
          },
          publishDialogue: mm => {
            Cm.k.LK(za, mm, !0)
          },
          publishAutographs: mm => {
            Cm.k.LK(mX, mm, !0)
          },
          onDailyRewardStarted: mm => {
            Gm.playSound(Om, mm.day === rm ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (mm, xm) => {
            Gm.playSound(Om, "exp_collect", .35, 1 + .6 * mm / (xm - 1)), Cm.k.LK(rQ, mm === xm - 1)
          },
          onDailyRewardItemLanded: mm => {
            Gm.playSound(Om, "pickUp", .6, 1 + .15 * mm)
          },
          onMailboxStarted: () => {
            Gm.playSound(Om, "rpgMetalClick", .6, 1), Gm.playSound(Om, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Gm.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: Ug.i,
          requestTracking: mm => {
            Gm.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: mm
            })
          },
          requestDungeonEnter: (mm, xm) => {
            Gm.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: mm,
              dungeonEnterDifficulty: xm
            })
          },
          requestQuestJump: mm => {
            Gm.sendMessageToServer(Um, {
              devQuestsAction: "jump",
              devQuestsQuestId: mm
            })
          },
          requestQuestArrive: (mm, xm) => {
            Gm.sendMessageToServer(Um, {
              devQuestsAction: "arrive",
              devQuestsQuestId: mm,
              devQuestsCompletes: xm
            })
          },
          requestForge: mm => {
            let {
              blade: xm,
              guard: Qm,
              handle: am
            } = mm;
            Gm.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: xm,
              forgeGuard: Qm,
              forgeHandle: am
            })
          },
          requestDialogue: () => {
            Gm.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (mm, xm) => {
            Gm.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: mm,
              smugglerSlot: xm
            })
          },
          requestKeepersChairAim: mm => {
            Gm.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: mm
            })
          },
          requestReachLogOpen: () => {
            Gm.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: mm => {
            Gm.sendMessageToServer("skyblockLampLightCommand", mm)
          },
          requestTravel: mm => {
            Gm.sendMessageToServer("skyblockMapTravel", mm)
          }
        });
        let gm, Ym, cm, ym, Fm, bm, tm, Jm, Am, Zm, km, Tm, dm, Gm, fm = null;
        const hm = zg[null !== Qm && void 0 !== Qm ? Qm : ""],
          Nm = (mm, xm) => {
            null !== hm && void 0 !== hm && hm.raises(xm) && Gm.setNametagOffset(mm, hm.rise)
          },
          Bm = new Gg({
            getLocalHookPosition: () => {
              const mm = Mm.getLocalHook();
              return null !== mm && Gm.checkValid(mm) ? Gm.gJ(mm) : null
            },
            playParticles: mm => {
              Gm.playParticleEffect(mm)
            },
            vibrate: mm => {
              Rm.f.play("fishBite", mm)
            },
            now: () => performance.now()
          }),
          Mm = new Tg({
            getLineOwner: mm => Gm.checkValid(mm) ? Gm.getLineOwner(mm) : null,
            isLocalPlayer: mm => Gm.isLocalPlayer(mm),
            getHookPosition: mm => {
              const [xm, , Qm] = Gm.gJ(mm);
              return [xm, Qm]
            },
            isHushWaiting: () => {
              var mm;
              return "waiting" === (null === (mm = nm.hushWait.getSnapshot()) || void 0 === mm ? void 0 : mm.phase)
            },
            onCastLanded: (mm, xm) => {
              nm.tideCharts.castLanded(mm, xm)
            },
            onLocalHookSettled: () => {
              Bm.onLocalHookSettled()
            },
            onLocalWaitEnded: mm => {
              Bm.onLocalWaitEnded(mm)
            },
            now: () => performance.now()
          }),
          im = new Eg({
            now: () => performance.now(),
            playerPosition: () => Gm.checkValid(Om) ? Gm.gJ(Om) : null,
            play: (mm, xm, Qm, am, Xm, nm) => Gm.playSound(Om, mm, xm, 1, {
              OX: Qm,
              maxHearDist: am,
              refDistance: Xm
            }, nm)
          }),
          Hm = new Map;
        let mx;
        return {
          plugins: {
            lavaParticles: (0, qm.d)(Om, (() => !im.listsLava)),
            magnetLoot: (0, zm.c)((() => !1))
          },
          onCreate: mm => {
            Gm = mm, fm = new pg.SkyblockEntityFacing(mm, hm ? Nm : null), nm.portalTransit.resumeArrival(null !== Qm && void 0 !== Qm ? Qm : null), (null !== Qm && void 0 !== Qm ? Qm : Xm) === Xm && (mx = Cm.k.subscribe("appManagerUpdated|menuStack", (mm => {
              const xm = (0, jg.J)(mm);
              "inventory" === (null === xm || void 0 === xm ? void 0 : xm.menu) && "Workbench" === xm.opt && "cross_to_hub" === nm.quests.getTrackedQuestId() && Gm.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [am, Xm] of Object.entries(null !== (xm = wm[null !== Qm && void 0 !== Qm ? Qm : ""]) && void 0 !== xm ? xm : {})) {
              var xm;
              Hm.set(am, new Wg({
                hasChunk: (xm, Qm, am) => mm.isBlockInLoadedChunk(xm, Qm, am),
                rD: (xm, Qm, am) => mm.blockIdToBlockName(mm.getBlockId(xm, Qm, am)),
                zy: (xm, Qm, am, Xm) => {
                  mm.zy(xm, Qm, am, Xm)
                },
                playParticles: xm => {
                  mm.playParticleEffect(xm)
                }
              }, Xm))
            }
            dm = (0, Bg.i)((mm => (0, dx.e)(mm) ? (0, dx.c)(mm) : null)), nm.resolveItemName = (xm, Qm) => {
              const am = mm.getItemStat(Om, xm, "displayName");
              return am && "object" === typeof am && "translationKey" in am ? Qm(am.translationKey, (0, bX.q)(am.params, hg.e.shown)) : "string" === typeof am ? Qm(am) : xm
            }, nm.quests.notifications.onShown = mm => {
              "quest" === mm ? Gm.playSound(Om, "magicAccent1", 1, 1) : "skillLevel" === mm ? Gm.playSound(Om, "magicAccent1", 1, .6) : "landmark" === mm ? Gm.playSound(Om, "trumpetFlare", 1, .6) : "npcNote" === mm ? Gm.playSound(Om, "magicAccent2", .8, 1.1) : "started" === mm ? Gm.playSound(Om, (0, kg.e)("bigDrumSwish"), 1, 1) : Gm.playSound(Om, (0, kg.e)("rpgHandleSmallLeather"), 1, 1)
            }, nm.forge.onPartSelected = () => {
              Gm.playSound(Om, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, nm.forge.onOpened = () => {
              ! function(mm) {
                mm.preloadSounds(Sg(4, !0).map((mm => mm.sound)))
              }(mm)
            }, nm.forge.onForgeStarted = (xm, Qm, am) => function(mm, xm, Qm, am, Xm) {
              const Om = [],
                nm = [],
                gm = Qm => {
                  const am = mm.playSound(xm, Qm.wF ? (0, kg.e)(Qm.sound) : Qm.sound, Qm.volume, Qm.rate);
                  am && (nm.push(am), void 0 !== Qm.cutAfter && Om.push(setTimeout((() => {
                    am.fade(am.getVolume(), 0, 300)
                  }), Qm.cutAfter)))
                };
              for (const Ym of Sg(Qm, am)) Xm ? Om.push(setTimeout((() => {
                gm(Ym)
              }), Math.max(0, Ym.beat - Ym.lead / Ym.rate))) : Ym.beat !== lQ && "magicAccent2" !== Ym.sound && "trumpetFlare" !== Ym.sound || gm(Ym);
              return () => {
                for (const mm of Om) clearTimeout(mm);
                for (const mm of nm) mm.fade(mm.getVolume(), 0, 120)
              }
            }(mm, Om, xm, Qm, am), nm.smuggler.onBought = () => {
              (0, Ng.b)(Gm, Om)
            }, nm.compass.register(new Vm(nm.map, !0)), nm.compass.register(new Vm(nm.map, !1)), nm.compass.register(new um(nm.map)), nm.compass.register(new Pm((() => nm.quests.getSnapshot().compassTarget)));
            for (const Qm of ["enemy", "npc"]) nm.compass.register(new Dm(nm.map, Qm, (xm => mm.checkValid(xm) ? mm.gJ(xm) : void 0), (xm => mm.isAlive(xm))))
          },
          onAfterRender: (mm, xm) => {
            const Qm = Gm.checkValid(Om) ? Gm.gJ(Om) : null;
            nm.navigation.afterRender(Qm, performance.now(), xm), nm.glowtide.afterRender(Qm, xm.cameraHeading), nm.tideCharts.afterRender(Qm), Mm.afterRender()
          },
          onClose: () => {
            var mm, xm, Qm, am, Xm, Om, Km, em, bm, Vm, Dm, um, Pm, om, Sm;
            mx && Cm.k.unsubscribe(mx), null === (mm = dm) || void 0 === mm || mm(), im.dispose(), null === (xm = fm) || void 0 === xm || xm.dispose(), Mm.dispose(), nm.dispose(), null === (Qm = gm) || void 0 === Qm || Qm(), null === (am = Ym) || void 0 === am || am(), null === (Xm = cm) || void 0 === Xm || Xm(), null === (Om = ym) || void 0 === Om || Om(), null === (Km = Fm) || void 0 === Km || Km(), null === (em = tm) || void 0 === em || em(), null === (bm = undefined) || void 0 === bm || bm(), null === (Vm = Jm) || void 0 === Vm || Vm(), null === (Dm = Am) || void 0 === Dm || Dm(), null === (um = Zm) || void 0 === um || um(), null === (Pm = km) || void 0 === Pm || Pm(), null === (om = undefined) || void 0 === om || om(), null === (Sm = Tm) || void 0 === Sm || Sm()
          },
          onPlayerChangeBlock: (mm, xm, am, Xm, gm, Ym) => {
            if (mm === Om && "Air" === Ym) {
              const mm = Gm.getClientOption(Om, "creative");
              nm.skills.predictBlock([xm, am, Xm], gm, mm);
              const Ym = function(mm, xm) {
                  if ("hub" === xm || "farming_1" === xm || "mining_1" === xm) return !pm.has(mm) || "hub" !== xm && "mining_1" !== xm ? Object.hasOwn(Em, mm) ? Em[mm] : void 0 : Im
                }(gm, Qm),
                cm = ("hub" === Qm || "mining_1" === Qm) && (em.Jc.some((mm => mm === gm)) || Object.hasOwn(lm, gm) || "mining_1" === Qm && "Block of Coal" === gm);
              mm || void 0 === Ym && !cm || Gm.zy(xm, am, Xm, null !== Ym && void 0 !== Ym ? Ym : Im)
            }
          },
          onPlayerAttackEntity: (mm, xm) => {
            if (mm !== Om || "Player" !== Gm.getEntityType(xm)) return;
            const [Qm, am, Xm] = Gm.gJ(xm);
            Gm.burstParticlePreset("critical", [Qm, am + 1, Xm], 10)
          },
          onChangeBlockFail: mm => {
            for (const {
                xm: xm
              }
              of mm) nm.skills.rejectBlock(xm)
          },
          onReceivedMessageFromServer: (mm, xm) => {
            if ("skyblockGatedPortal" === mm) {
              var Qm;
              const [mm, am] = xm;
              return void(null === (Qm = Hm.get(mm)) || void 0 === Qm || Qm.Dy(am))
            }
            if ("skyblockDailyReward" === mm) return void nm.dailyReward.Dy(xm);
            if ("skyblockMailbox" === mm) return void nm.mailbox.Dy(xm);
            if ("skyblockPortalTransit" === mm) return void nm.portalTransit.Dy(xm);
            if ("skyblockLava" === mm) return void im.Dy(xm);
            if ("skyblockForge" === mm) return void nm.forge.Dy(xm);
            if ("skyblockMagmaward" === mm) return void nm.magmaward.Dy(xm);
            if ("skyblockGlowtide" === mm) return void nm.glowtide.Dy(xm);
            if ("skyblockGlowMeter" === mm) return void nm.glowMeter.Dy(xm);
            if ("skyblockHushWait" === mm) return void nm.hushWait.Dy(xm);
            if ("skyblockPassage" === mm) {
              const mm = xm;
              return nm.passage.Dy(mm), nm.reachLog.receivePassagePhase(mm.passagePhase), Zm ??= (0, om.x)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: nm.passage.show
              }), void nm.keepersChair.receivePassage({
                keepersChairPassagePhase: mm.passagePhase,
                keepersChairPassageNextPhase: mm.passageNextPhase,
                keepersChairPassageTurnsInMs: mm.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === mm) {
              const mm = xm;
              return nm.tideCharts.Dy(mm), void(mm.tideCharts.length > 0 && (km ??= (0, om.x)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: nm.tideCharts.show
              })))
            }
            if (mm === Wm.s) {
              var am;
              const {
                hookId: mm,
                waiting: Qm
              } = xm;
              return void Mm.hookWaiting(mm, null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.remainingMs) && void 0 !== am ? am : null)
            }
            if ("skyblockBiteTell" === mm) return void Bm.receiveTell(xm);
            if ("skyblockSmuggler" === mm) return void nm.smuggler.Dy(xm);
            if ("skyblockKeepersChair" === mm) return nm.keepersChair.Dy(xm), void nm.lampLight.setAtChair(nm.keepersChair.isAtChair());
            if ("skyblockLampLight" === mm) {
              const mm = xm;
              var Xm;
              if (nm.lampLight.Dy(mm), mm.lampLightReleasing) Am ??= (0, om.x)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  nm.lampLight.setRelease(!1)
                }
              });
              else null === (Xm = Am) || void 0 === Xm || Xm(), Am = void 0;
              return
            }
            if ("skyblockRegulars" === mm) return void nm.regulars.Dy(xm);
            if ("skyblockHiddenWaters" === mm) return void nm.hiddenWaters.Dy(xm);
            if ("skyblockReachLog" === mm) return nm.reachLog.Dy(xm), void(Jm ??= (0, om.x)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: ua
              },
              onClick: nm.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === mm) {
              for (const [mm, Qm, am, Xm] of xm) Gm.zy(mm, Qm, am, Xm);
              return
            }
            if ("skyblockHud" === mm) nm.receiveHud(xm);
            else if ("skyblockMap" === mm) nm.map.Dy(xm);
            else if (mm === jm.f) nm.skills.Dy(xm);
            else if (mm === sm && "dialogue" === xm.kind) nm.dialogue.Dy(xm);
            else if (mm === sm) nm.quests.Dy(xm);
            else if ("skyblockDungeons" === mm) nm.dungeons.Dy(xm);
            else if ("sbCollections" === mm) nm.collections.Dy(xm);
            else if ("skyblockQuestGraph" === mm) nm.questGraph.Dy(xm);
            else {
              if ("skyblockAutographs" !== mm) return;
              nm.autographs.Dy(xm)
            }
            if (!Ym && nm.map.getSnapshot().enabled) {
              const mm = (0, om.x)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: nm.map.show
                }),
                xm = (0, Lm.M)(nm.map.show);
              Ym = () => {
                mm(), xm()
              }
            }!cm && nm.skills.getSnapshot().enabled && (cm = (0, om.x)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: nm.skills.show
            })), !tm && nm.collections.getSnapshot().enabled && (tm = (0, om.x)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: nm.collections.show
            })), !ym && nm.quests.getSnapshot().enabled && (ym = (0, om.x)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: nm.quests.show
            })), !Tm && nm.autographs.getSnapshot().enabled && (Tm = (0, om.x)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: nm.autographs.show
            }));
            const Om = nm.dungeons.getSnapshot().enabled;
            var Km;
            (cm || ym || Om) && bm !== Om && (bm = Om, null === (Km = Fm) || void 0 === Km || Km(), Fm = (0, om.x)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: qg
              },
              disabled: !Om,
              panel: !0,
              onClick: nm.dungeons.show
            }));
            gm || (gm = (0, Lm.P)((0, Sm.createElement)(Ag, {
              controller: nm
            }), {
              content: (0, Sm.createElement)(Zg, {
                controller: nm
              }),
              onClose: nm.close
            }))
          },
          Py: () => {
            var mm;
            for (const xm of Hm.values()) xm.Py();
            im.Py(), null === (mm = fm) || void 0 === mm || mm.Py(), nm.skills.Py(), nm.quests.Py(), nm.dailyReward.Py(), nm.mailbox.Py(), nm.map.Py()
          }
        }
      }
  },
  66403: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      g: () => Xm
    });
    var am = Qm(135);
    const Xm = (0, am.kb)([0, 0, -1]),
      Om = [{
        name: "S",
        bearing: (0, am.kb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, am.kb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Xm
      }, {
        name: "W",
        bearing: (0, am.kb)([1, 0, 0])
      }]
  },
  65977: (mm, xm, Qm) => {
    function am(mm, xm, Qm) {
      const am = new Set,
        Xm = new ResizeObserver(Qm),
        Om = () => {
          const xm = new Set(document.querySelectorAll(mm));
          let Om = !1;
          for (const mm of am) xm.has(mm) || (Xm.unobserve(mm), am.delete(mm), Om = !0);
          for (const mm of xm) am.has(mm) || (Xm.observe(mm), nm.observe(mm, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), am.add(mm));
          Om && Qm()
        },
        nm = new MutationObserver((xm => {
          xm.some((mm => "attributes" === mm.type)) && Qm(), xm.some((xm => function(mm, xm, Qm) {
            if ("childList" !== mm.type) return !1;
            for (const am of mm.addedNodes)
              if (am instanceof Element && (am.matches(xm) || am.querySelector(xm))) return !0;
            for (const am of mm.removedNodes)
              if (am instanceof Element)
                for (const mm of Qm)
                  if (am.contains(mm)) return !0;
            return !1
          }(xm, mm, am))) && Om()
        }));
      nm.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const gm of xm) Xm.observe(gm);
      return window.addEventListener("resize", Qm), Om(), Qm(), () => {
        Xm.disconnect(), nm.disconnect(), window.removeEventListener("resize", Qm)
      }
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  66406: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      d: () => Om,
      f: () => nm
    });
    var am = Qm(66403);

    function Xm(mm, xm, Qm) {
      return [100 * (Qm.mapMaxX - mm) / (Qm.mapMaxX - Qm.mapMinX), 100 * (xm - Qm.mapMinZ) / (Qm.mapMaxZ - Qm.mapMinZ)]
    }

    function Om(mm) {
      return am.g - mm
    }

    function nm(mm) {
      let {
        left: xm,
        top: Qm,
        rotation: am
      } = mm;
      return `rotate(${am}rad) translate(-${xm}%, -${Qm}%)`
    }
  },
  13700: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      f: () => Ym
    });
    var am = Qm(16),
      Xm = Qm(1747),
      Om = Qm(89);
    const nm = {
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

    function gm() {
      return (0, Om.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ym = new class {
      constructor(mm) {
        this.deps = mm, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(mm, xm) {
        var Qm;
        if (!this.deps.enabled()) return;
        const am = nm[mm],
          Xm = null !== xm && void 0 !== xm ? xm : am.pattern;
        if (null === Xm) return void console.warn("No vibration pattern for", mm);
        const Om = this.deps.now();
        Om - this.lastAnyAt < 40 && am.priority < this.playingPriority || Om - (null !== (Qm = this.lastAt.get(mm)) && void 0 !== Qm ? Qm : -1 / 0) < am.minGapMs || Om < this.playingUntil && am.priority < this.playingPriority || (this.lastAt.set(mm, Om), this.lastAnyAt = Om, this.playingUntil = Om + Xm.reduce(((mm, xm) => mm + xm), 0), this.playingPriority = am.priority, this.deps.vibrate(Xm))
      }
    }({
      vibrate: mm => {
        navigator.vibrate([...mm])
      },
      now: () => performance.now(),
      enabled: () => gm() && am.e.get("isTouchScreen") && am.e.get("clientEscMenuOptions").vibration && !(0, Xm.g)()
    })
  },
  65981: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => bm
    });
    var am = Qm(898),
      Xm = Qm(54640);
    const Om = 1.2,
      nm = {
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
        WY: .5,
        Jxm: !1
      },
      gm = {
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
        WY: .5,
        Jxm: !1
      },
      Ym = {
        physicsBodyDimensions: {
          width: am.g.SF,
          height: am.g.rF
        },
        hitBoxDimensions: {
          width: am.g.SF + .4,
          height: am.g.rF + .6
        },
        eyeHeight: am.g.rF * am.g.playerEyeToHeightRatio,
        rideHeight: am.g.rF - .3,
        WY: .5,
        Jxm: !1
      },
      cm = {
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
        WY: .5,
        Jxm: !1
      },
      Km = {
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
        WY: .5,
        Jxm: !1
      },
      ym = {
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
        WY: .5,
        Jxm: !1
      },
      em = {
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
        WY: .5,
        Jxm: !1
      },
      Fm = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: am.g.SF,
            height: am.g.rF
          },
          hitBoxDimensions: {
            width: am.g.SF + .4,
            height: am.g.rF + .6
          },
          eyeHeight: am.g.rF * am.g.playerEyeToHeightRatio,
          rideHeight: am.g.rF - .1,
          WY: Xm.c.WY,
          Jxm: !0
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        Camel: {
          modelScale: Om,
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        "Cave Golem": nm,
        "Draugr Zombie": {
          ...Ym,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Ym,
        "Frost Golem": nm,
        "Frost Zombie": {
          ...Ym,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Ym,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: am.g.SF,
            height: am.g.rF
          },
          hitBoxDimensions: {
            width: am.g.SF + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          WY: .5,
          Jxm: !1
        },
        Wolf: cm,
        Bear: Km,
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
          WY: .5,
          Jxm: !1
        },
        Stag: ym,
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
          WY: .5,
          Jxm: !1
        },
        Gorilla: em,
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
          WY: .5,
          Jxm: !1
        },
        "Draugr Huntress": Ym,
        "Magma Golem": nm,
        "Spirit Golem": nm,
        "Spirit Wolf": cm,
        "Spirit Bear": Km,
        "Spirit Stag": ym,
        "Spirit Gorilla": em,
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: am.g.SF,
            height: am.g.rF
          },
          hitBoxDimensions: {
            width: am.g.SF + .4,
            height: am.g.rF + .6
          },
          eyeHeight: am.g.rF * am.g.playerEyeToHeightRatio,
          rideHeight: am.g.rF - .1,
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: am.g.SF,
            height: am.g.rF
          },
          hitBoxDimensions: {
            width: am.g.SF + .4,
            height: am.g.rF + .6
          },
          eyeHeight: am.g.rF * am.g.playerEyeToHeightRatio,
          rideHeight: am.g.rF - .1,
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        Zombie: {
          ...Ym,
          defaultPose: "zombie"
        },
        Skeleton: Ym,
        Mummy: {
          ...Ym,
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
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
          WY: .5,
          Jxm: !1
        },
        "Iron Guardian": gm,
        "Gold Guardian": gm,
        "Diamond Guardian": gm,
        "Moonstone Guardian": gm,
        "Iron Goofy Golem": gm,
        "Gold Goofy Golem": gm,
        "Diamond Goofy Golem": gm,
        "Moonstone Goofy Golem": gm,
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
          WY: .5,
          Jxm: !1
        }
      };

    function bm(mm) {
      return Fm[mm]
    }
  },
  10594: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = {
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
  13949: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      f: () => am
    });
    const am = "skyblockSkills",
      Xm = "skills_test_gym"
  },
  66431: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66435: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66444: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66450: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66452: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66460: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66463: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66472: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66479: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66488: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66490: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66498: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66500: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66509: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);