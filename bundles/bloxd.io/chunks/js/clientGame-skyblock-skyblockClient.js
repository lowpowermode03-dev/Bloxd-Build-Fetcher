export const id = 33;
export const ids = [33, 70];
export const modules = {
  66634: (CC, FC, zC) => {
    var IC = {
      "./combat_1.png": 66636,
      "./dungeon_crumbling_crypt.png": 66642,
      "./dungeon_frozen_hollow.png": 66644,
      "./dungeon_wildwood_grove.png": 66650,
      "./dungeons.png": 66654,
      "./farming_1.png": 66656,
      "./fishing_1.png": 66662,
      "./hub.png": 66665,
      "./island.png": 66670,
      "./mining_1.png": 66676,
      "./mining_1_bridge.png": 66678,
      "./mining_1_gallery.png": 66684,
      "./mining_1_hollow.png": 66690,
      "./mining_1_village.png": 66694
    };

    function wC(CC) {
      var FC = cC(CC);
      return zC(FC)
    }

    function cC(CC) {
      if (!zC.o(IC, CC)) {
        var FC = new Error("Cannot find module '" + CC + "'");
        throw FC.code = "MODULE_NOT_FOUND", FC
      }
      return IC[CC]
    }
    wC.keys = function() {
      return Object.keys(IC)
    }, wC.resolve = cC, CC.exports = wC, wC.id = 66634
  },
  8761: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => tC,
      h: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(1598),
      yC = zC(8768),
      kC = zC(2715),
      GC = zC(5096),
      vC = zC(8774),
      pC = zC(1449);
    const nC = new WeakMap;
    let MC = 0;

    function NC(CC) {
      let FC = nC.get(CC);
      return void 0 === FC && (FC = MC++, nC.set(CC, FC)), FC
    }

    function iC(CC) {
      let {
        piece: FC
      } = CC;
      return "space" === FC.kind ? (0, pC.jsx)(pC.Fragment, {
        children: FC.text
      }) : (0, pC.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${FC.delayMs}ms`
        },
        children: (0, pC.jsx)(yC.c, {
          text: "icon" === FC.kind ? `[[${FC.icon}]]` : FC.text
        })
      })
    }

    function tC(CC) {
      let {
        display: FC
      } = CC;
      const {
        selectedLanguage: zC
      } = (0, gC.D)(), IC = (0, cC.useMemo)((() => (0, vC.b)((0, vC.d)(FC).plan.pieces)), [FC, zC.code]);
      return (0, pC.jsxs)("div", {
        className: wC()("Dialogue", {
          DialogueAnimateIn: !1 !== FC.animateIn
        }),
        children: [FC.speakerName && (0, pC.jsx)(kC.d, {
          text: FC.speakerName,
          className: "DialogueSpeaker"
        }), (0, pC.jsx)("p", {
          className: "DialogueLine",
          children: IC.map(((CC, FC) => 1 === CC.length && "space" === CC[0].kind ? CC[0].text : (0, pC.jsx)("span", {
            className: "DialogueGlue",
            children: CC.map(((CC, FC) => (0, pC.jsx)(iC, {
              piece: CC
            }, FC)))
          }, FC)))
        })]
      })
    }
    const JC = (0, cC.memo)((function() {
      const CC = (0, GC.l)("dialogue");
      return (0, pC.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: CC && (0, pC.jsx)(tC, {
          display: CC
        }, NC(CC))
      })
    }))
  },
  8768: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(81),
      wC = zC(481),
      cC = zC(2925),
      gC = zC(1449);

    function yC(CC) {
      let {
        text: FC
      } = CC;
      const zC = [];
      let yC = "";
      return (0, wC.Gc)(FC).forEach(((CC, FC) => {
        if ("string" === typeof CC || !(0, cC.d)(CC.icon)) return void(yC += "string" === typeof CC ? CC : CC.icon);
        const wC = Math.max(0, yC.trimEnd().search(/\S{1,12}$/));
        zC.push((0, gC.jsxs)(IC.Fragment, {
          children: [yC.slice(0, wC), (0, gC.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [yC.slice(wC), (0, gC.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": CC.icon,
              children: (0, gC.jsx)(cC.b, {
                itemName: CC.icon,
                amount: 0
              })
            })]
          })]
        }, FC)), yC = ""
      })), zC.push(yC), (0, gC.jsx)(gC.Fragment, {
        children: zC
      })
    }
  },
  66338: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    class IC {
      constructor(CC, FC, zC) {
        this.sp = CC, this.beforeOpen = FC, this.afterClose = zC, this.open = !1, this.zi = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.zi && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(CC) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(CC)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.zi = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.zi || (this.snapshot = this.buildSnapshot(), this.sp(this.snapshot))
      }
    }
  },
  65967: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      SkyblockEntityFacing: () => yC,
      needsSkyblockEntityFacing: () => gC
    });
    var IC = zC(462),
      wC = zC(4830),
      cC = zC(54923);

    function gC(CC, FC) {
      if (CC.metaInfo === IC.c || "Iron Guardian" === CC.type || "Gold Guardian" === CC.type) return !0;
      if ("Pig" === CC.type) return "sitting" === CC.pose;
      if ("Person" !== CC.meshKind || void 0 === CC.meshOpts) return !1;
      let zC = null === FC || void 0 === FC ? void 0 : FC.get(CC.meshOpts);
      if (void 0 === zC) {
        var cC, gC;
        const IC = (0, wC.g)(CC);
        zC = !1, "pig_napoleon" === (null === IC || void 0 === IC || null === (cC = IC.opts.textures) || void 0 === cC ? void 0 : cC.head) ? zC = !0 : "npc_pig_head" === (null === IC || void 0 === IC || null === (gC = IC.opts.textures) || void 0 === gC ? void 0 : gC.head) && (zC = "sitting" === IC.opts.pose || "sitting"), FC && (FC.size >= 256 && FC.clear(), FC.set(CC.meshOpts, zC))
      }
      return "sitting" === zC ? "sitting" === CC.pose : zC
    }(0, cC.h)("skyblock", ((CC, FC) => {
      FC.setFacingTolerance(gC(CC) ? 0 : null)
    }));
    class yC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = CC, this.alsoVisit = FC, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = CC => {
          var FC;
          const zC = this.api.getEntityInfo(CC);
          zC && (gC(zC, this.meshFacingCache) && (this.api.setFacingTolerance(CC, 0), this.nextFacing.add(CC)), null === (FC = this.alsoVisit) || void 0 === FC || FC.call(this, CC, zC))
        }
      }
      tn() {
        const {
          api: CC
        } = this, FC = this.nextFacing;
        CC.forEachEntity(this.visit);
        for (const zC of this.facing) FC.has(zC) || CC.setFacingTolerance(zC, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = FC
      }
      dispose() {
        for (const CC of this.facing) this.api.setFacingTolerance(CC, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66625: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => ak
    });
    var IC = zC(46025);
    const wC = "island";
    var cC = zC(66605);

    function gC(CC, FC, zC) {
      const IC = "local" === FC,
        gC = CC.background,
        kC = FC => gC ? (0, cC.e)(FC[0] - CC.mapOrigin[0], FC[2] - CC.mapOrigin[2], gC.bounds) : [50, 50],
        GC = (CC.insideDungeon ? [] : CC.landmarks).map((CC => {
          var FC, IC;
          return {
            id: CC.id,
            name: zC(CC.visited && CC.nameKey ? null !== (FC = CC.mapLabelKey) && void 0 !== FC ? FC : CC.nameKey : "skyblockGame:mapUnknown"),
            icon: CC.visited && null !== (IC = CC.icon) && void 0 !== IC ? IC : "unknown",
            visited: CC.visited,
            current: !1,
            position: kC(CC.position),
            travelKind: "landmark",
            travelId: CC.id
          }
        })),
        vC = CC.zones.map((FC => {
          var IC;
          return {
            id: FC.id,
            name: zC(FC.visited && FC.nameKey ? FC.nameKey : "skyblockGame:mapUnknown"),
            icon: FC.visited && null !== (IC = FC.icon) && void 0 !== IC ? IC : "unknown",
            visited: FC.visited,
            current: FC.id === CC.zoneId,
            position: FC.position,
            thumbnail: FC.visited ? FC.id : void 0,
            travelKind: "zone",
            travelId: FC.id
          }
        })),
        pC = CC.insideDungeon || !gC ? [] : CC.portals.map((CC => {
          var FC;
          return {
            id: CC.id,
            name: zC(null !== (FC = CC.nameKey) && void 0 !== FC ? FC : "skyblockGame:mapUnknown"),
            icon: CC.visited ? "dungeons" === CC.destination ? "portal_orange" : "portal" : "unknown",
            visited: CC.visited,
            current: !1,
            position: kC(CC.position),
            colour: CC.colour,
            travelKind: "zone",
            travelId: CC.destination
          }
        })),
        nC = IC ? GC : vC,
        MC = nC.filter((CC => CC.visited)).length,
        NC = gC ? (gC.bounds.mapMaxX - gC.bounds.mapMinX) / (gC.bounds.mapMaxZ - gC.bounds.mapMinZ) : 2,
        iC = gC ? JSON.stringify([gC.bounds, CC.mapOrigin]) : "";
      return {
        local: IC,
        points: nC,
        portals: IC ? pC : [],
        progress: nC.length ? zC("skyblockGame:mapDiscovered", {
          current: String(MC),
          total: String(nC.length)
        }) : null,
        percent: nC.length ? 100 * MC / nC.length : 0,
        canTravel: [...nC, ...IC ? pC : []].some((CC => CC.visited && !CC.current)),
        noLandmarks: IC && !CC.insideDungeon && 0 === GC.length,
        background: gC ? {
          imageKey: gC.imageKey,
          fallbackImageKey: CC.zoneId,
          geometryKey: iC,
          label: zC(gC.labelKey),
          colour: gC.backgroundColour,
          ratio: NC
        } : null,
        connections: yC(CC.zones),
        minimap: gC ? {
          imageKey: gC.imageKey,
          fallbackImageKey: CC.zoneId,
          geometryKey: iC,
          label: zC(gC.labelKey),
          colour: gC.backgroundColour,
          caption: zC(CC.zoneId === wC ? "skyblockGame:zoneIsland" : gC.labelKey),
          width: (gC.bounds.mapMaxX - gC.bounds.mapMinX) / gC.minimapSpan * 100 + "%",
          height: (gC.bounds.mapMaxZ - gC.bounds.mapMinZ) / gC.minimapSpan * 100 + "%",
          markers: [...GC, ...pC]
        } : null
      }
    }

    function yC(CC) {
      const FC = new Set;
      return CC.flatMap((zC => zC.connections.flatMap((IC => {
        const wC = CC.find((CC => CC.id === IC)),
          cC = [zC.id, IC].sort().join("|");
        return !wC || FC.has(cC) ? [] : (FC.add(cC), [{
          id: `${zC.id}-${IC}`,
          start: zC.position,
          end: wC.position,
          explored: zC.visited && wC.visited
        }])
      }))))
    }
    var kC = zC(66338);
    class GC extends kC.e {}
    const vC = "skyblockMapView";
    class pC extends GC {
      constructor(CC, FC, zC) {
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(CC, wC, cC), this.requestTravel = FC, this.translate = zC, this.now = gC, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = CC => {
          this.tab = CC, this.feedbackKey = "", this.emit()
        }, this.travel = (CC, FC) => {
          if (!this.map || this.pending || this.zi) return;
          const zC = ("zone" === CC ? this.map.zones : this.map.landmarks).find((CC => CC.id === FC));
          if (zC) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in zC && !zC.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (zC.visited)
              if ("zone" === CC && FC === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const zC = ++this.nextRequestId;
                this.pending = {
                  requestId: zC,
                  expiresAt: this.now() + IC.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: CC,
                  mapTravelTargetId: FC,
                  mapTravelRequestId: zC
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
      setTranslator(CC) {
        this.translate = CC, this.emit()
      }
      Mn(CC) {
        var FC;
        if (!this.zi)
          if ("entities" !== CC.kind)
            if ("open" !== CC.kind) {
              var zC, IC;
              if ("snapshot" === CC.kind)(null === (zC = CC.snapshot) || void 0 === zC ? void 0 : zC.zoneId) !== (null === (IC = this.map) || void 0 === IC ? void 0 : IC.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = CC.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === CC.kind) {
                var wC;
                CC.requestId === (null === (wC = this.pending) || void 0 === wC ? void 0 : wC.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (CC.requestId === (null === (FC = this.pending) || void 0 === FC ? void 0 : FC.requestId)) {
                var cC;
                this.pending = null, this.feedbackKey = null !== (cC = CC.errorKey) && void 0 !== cC ? cC : "", null === CC.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = CC.entities
      }
      tn() {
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
          presentation: this.map ? gC(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var nC = zC(169);
    const MC = 67.5 * Math.PI / 180;

    function NC(CC) {
      const FC = CC.trackHalfWidth;
      if (FC <= 0) return null;
      const zC = CC.screenHalfWidth / (CC.tanHalfFovX * Math.max(.5, Math.cos(CC.pitch))),
        IC = Math.min(Math.atan(.6 * FC / zC), .75 * MC),
        wC = zC * Math.tan(IC),
        cC = MC - IC;
      return {
        half: FC,
        pixelsPerTan: zC,
        knee: IC,
        kneeDistance: wC,
        span: cC,
        bend: Math.max(0, zC * cC / (Math.cos(IC) ** 2 * (FC - wC)) - 1)
      }
    }

    function iC(CC, FC) {
      const zC = Math.abs(CC);
      if (zC > MC || !FC) return null;
      const {
        half: IC,
        pixelsPerTan: wC,
        knee: cC,
        kneeDistance: gC,
        span: yC,
        bend: kC
      } = FC;
      let GC;
      if (zC <= cC) GC = wC * Math.tan(zC);
      else {
        const CC = (zC - cC) / yC;
        GC = gC + (IC - gC) * (1 + kC) * CC / (1 + kC * CC)
      }
      return 50 + Math.sign(CC) * GC * 50 / IC
    }
    class tC {
      constructor(CC, FC) {
        this.map = CC, this.visited = FC, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = FC ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const CC = this.map.getSnapshot().map;
        return !CC || CC.insideDungeon ? [] : CC.landmarks.filter((CC => CC.visited === this.visited)).map((CC => {
          var FC, zC;
          return {
            id: `landmark:${CC.id}`,
            position: CC.position,
            icon: null !== (FC = CC.icon) && void 0 !== FC ? FC : "unknown",
            nameKey: null !== (zC = CC.nameKey) && void 0 !== zC ? zC : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class JC {
      constructor(CC, FC, zC, IC) {
        this.map = CC, this.kind = FC, this.position = zC, this.alive = IC, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = FC, this.range = "enemy" === FC ? 48 : 64, this.limit = 12
      }
      wW(CC) {
        if ("enemy" !== this.kind || this.alive(CC.Fw)) return this.position(CC.Fw)
      }
      getPoints() {
        const CC = [];
        for (const IC of this.map.getEntities()) {
          if (IC.kind !== this.kind || "enemy" === this.kind && !this.alive(IC.compassEntityId)) continue;
          const wC = this.position(IC.compassEntityId);
          var FC, zC;
          if (wC) CC.push({
            id: `${this.kind}:${IC.compassEntityId}`,
            Fw: IC.compassEntityId,
            kind: this.kind,
            icon: null !== (FC = IC.icon) && void 0 !== FC ? FC : IC.npcSkin ? `npc_${IC.npcSkin}` : this.kind,
            displayName: IC.displayName,
            position: wC,
            nameKey: null !== (zC = IC.nameKey) && void 0 !== zC ? zC : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return CC
      }
    }
    class fC {
      constructor(CC) {
        this.map = CC, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const CC = this.map.getSnapshot().map;
        return !CC || CC.insideDungeon ? [] : CC.portals.map((CC => {
          var FC;
          return {
            id: "portal:" + CC.id,
            kind: "portal",
            position: CC.position,
            nameKey: null !== (FC = CC.nameKey) && void 0 !== FC ? FC : "skyblockGame:compassUnvisitedZone",
            icon: CC.visited ? "dungeons" === CC.destination ? "portal_orange" : "portal" : "unknown",
            colour: CC.colour
          }
        }))
      }
    }
    class UC {
      constructor(CC) {
        this.target = CC, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const CC = this.target();
        return CC ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: CC.position,
          nameKey: CC.nameKey
        }] : []
      }
    }

    function SC(CC, FC, zC) {
      return nC.e.computeShortestRotation(zC, (0, nC.ub)([CC[0] - FC[0], 0, CC[2] - FC[2]]))
    }

    function PC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.position,
        wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : SC(IC, FC, zC);
      return {
        ...CC,
        position: IC,
        offset: wC,
        distance: Math.hypot(IC[0] - FC[0], IC[1] - FC[1], IC[2] - FC[2])
      }
    }

    function WC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
        zC = null;
      for (const IC of CC) Math.abs(IC.offset) <= FC && (!zC || IC.distance < zC.distance || IC.distance === zC.distance && Math.abs(IC.offset) < Math.abs(zC.offset)) && (zC = IC);
      return zC
    }
    let VC;

    function aC(CC, FC) {
      var zC;
      return (null === (zC = VC) || void 0 === zC ? void 0 : zC.locale) !== FC && (VC = {
        locale: FC,
        near: new Intl.NumberFormat(FC, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(FC, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (CC < 10 ? VC.near : VC.far).format(CC)
    }

    function HC(CC, FC) {
      const zC = [],
        IC = CC => "quest" === CC.kind ? CC.distance - 1 : CC.distance,
        wC = [...CC].sort(((CC, FC) => IC(CC) - IC(FC) || CC.id.localeCompare(FC.id)));
      for (const cC of wC) {
        let CC = !1;
        if ("quest" !== cC.kind)
          for (const IC of zC)
            if (Math.abs(IC.left - cC.left) < FC) {
              CC = !0;
              break
            } CC || zC.push(cC)
      }
      return zC
    }
    class RC {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(CC) {
        return this.providers.set(CC.id, CC), this.refreshAt = 0, () => {
          this.providers.get(CC.id) === CC && (this.providers.delete(CC.id), this.refreshAt = 0)
        }
      }
      frame(CC, FC, zC) {
        if (zC >= this.refreshAt) {
          this.refreshAt = zC + 200, this.candidates = [];
          for (const FC of this.providers.values()) {
            if (!FC.enabled) continue;
            const zC = FC.getPoints().map((FC => {
              const zC = FC.position;
              return {
                point: FC,
                distance: Math.hypot(zC[0] - CC[0], zC[1] - CC[1], zC[2] - CC[2])
              }
            })).filter((CC => CC.distance <= FC.range)).sort(((CC, FC) => CC.distance - FC.distance)).slice(0, FC.limit);
            for (const {
                point: CC
              }
              of zC) this.candidates.push({
              provider: FC,
              point: CC
            })
          }
        }
        const IC = [];
        for (const {
            point: wC,
            provider: cC
          }
          of this.candidates) {
          if (!cC.enabled) continue;
          const zC = cC.wW ? cC.wW(wC) : wC.position;
          if (!zC) continue;
          const gC = SC(zC, CC, FC);
          Math.abs(gC) <= MC && IC.push(PC(wC, CC, FC, zC, gC))
        }
        return IC
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var OC = zC(5138),
      bC = zC(81);
    const xC = [{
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
      ZC = xC.length;

    function EC(CC) {
      return CC >= ZC ? 1 : CC + 1
    }
    const QC = "skyblockQuests",
      DC = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      uC = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function qC(CC) {
      let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const zC = Math.max(0, Math.floor(CC)),
        IC = Math.floor(zC % 1e3 / 100),
        wC = Math.floor(zC / 1e3),
        cC = wC % 60,
        gC = Math.floor(wC / 60),
        yC = gC % 60,
        kC = Math.floor(gC / 60),
        GC = CC => CC < 10 ? `0${CC}` : String(CC),
        vC = FC ? `.${IC}` : "";
      return kC > 0 ? `${kC}:${GC(yC)}:${GC(cC)}${vC}` : `${yC}:${GC(cC)}${vC}`
    }
    const dC = "skyblockDevQuests",
      hC = "none",
      TC = {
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
      BC = "Compressed Messy Stone",
      XC = {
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
      mC = ["Stone", "Diorite", "Andesite", "Granite"],
      LC = new Set(mC),
      lC = (Object.keys(XC), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });

    function eC(CC, FC) {
      if ("hub" === FC || "farming_1" === FC || "mining_1" === FC) return !LC.has(CC) || "hub" !== FC && "mining_1" !== FC ? Object.hasOwn(XC, CC) ? XC[CC] : void 0 : BC
    }
    const sC = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function jC(CC, FC) {
      const zC = Math.floor(5 * CC / (2 * FC + 1));
      return Math.min(4, Math.max(0, zC))
    }

    function KC(CC, FC, zC, IC, wC, cC) {
      const gC = 4 - jC(Math.floor(wC) - (CC - zC), zC);
      return 5 * jC(Math.floor(cC) - (FC - IC), IC) + gC
    }

    function YC(CC, FC, zC, IC, wC, cC, gC) {
      return ((wC - CC) / (zC + gC)) ** 2 + ((cC - FC) / (IC + gC)) ** 2 <= 1
    }

    function rC(CC) {
      let FC = 0;
      for (let zC = CC >>> 0; 0 !== zC; zC &= zC - 1) FC++;
      return FC
    }
    var AC = zC(830);
    var oC = zC(14303);
    var CF = zC(65920),
      FF = zC(65916),
      zF = zC(5129),
      IF = zC(37),
      wF = zC(14011);
    const cF = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      gF = 1e3;

    function yF(CC) {
      return Math.max(0, CC)
    }

    function kF(CC) {
      return 1 + .01 * yF(CC)
    }

    function GF(CC) {
      return 1 + .005 * yF(CC)
    }

    function vF(CC) {
      return 1 + .005 * yF(CC)
    }

    function pF(CC) {
      return .01 * yF(CC)
    }

    function nF(CC) {
      return 150 / (150 + yF(CC))
    }

    function MF(CC) {
      return 1 + .002 * yF(CC)
    }

    function NF(CC) {
      return Math.round(10 * CC) / 10
    }

    function iF(CC, FC) {
      switch (CC) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: NF(100 * (GF(FC) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: NF(100 * (kF(FC) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: NF(100 * (vF(FC) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: NF(100 * pF(FC))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: NF(100 * (1 - nF(FC)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: NF(100 * (MF(FC) - 1))
          }
      }
    }

    function tF(CC) {
      return "farming" === CC ? 200 : 100
    }

    function JF(CC, FC) {
      return tF(CC) * FC * (FC + 1) / 2
    }

    function fF(CC, FC) {
      if (!Number.isSafeInteger(CC) || CC < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const zC = tF(FC),
        IC = CC => JF(FC, CC);
      let wC = Math.min(gF, Math.floor((Math.sqrt(8 * CC / zC + 1) - 1) / 2));
      return wC < gF && IC(wC + 1) <= CC ? wC++ : IC(wC) > CC && wC--, {
        totalXp: CC,
        level: wC,
        xpIntoLevel: CC - IC(wC),
        xpForNextLevel: wC === gF ? null : zC * (wC + 1)
      }
    }
    const UF = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function SF(CC) {
      return UF.has(CC)
    }
    const PF = new Set(nC.lb);

    function WF(CC) {
      return PF.has(CC)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const VF = {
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
      aF = {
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
      HF = {
        ...aF,
        ...Object.fromEntries(Object.entries(lC).map((CC => {
          let [FC, zC] = CC;
          return [FC, 9 * aF[zC]]
        })))
      },
      RF = {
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
      OF = {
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

    function bF(CC, FC) {
      const zC = CC.split("|")[0];
      return "Air" === FC || FC === `Barkless ${CC}` ? Object.hasOwn(VF, zC) ? {
        skill: "foraging",
        amount: VF[zC]
      } : "Air" !== FC ? null : Object.hasOwn(HF, CC) ? {
        skill: "mining",
        amount: HF[CC]
      } : SF(CC) ? {
        skill: "farming",
        amount: 10
      } : WF(CC) ? {
        skill: "foraging",
        amount: 2
      } : Object.hasOwn(RF, CC) ? {
        skill: "farming",
        amount: RF[CC]
      } : Object.hasOwn(XC, CC) ? {
        skill: "farming",
        amount: 2
      } : null : null
    }
    const xF = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      ZF = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function EF(CC) {
      return `rgb(${ZF[CC].join(", ")})`
    }

    function QF(CC, FC, zC) {
      if (!zC) return CC(FC);
      const IC = {};
      for (const [wC, cC] of Object.entries(zC)) IC[wC] = "string" === typeof cC ? cC : CC(cC.translationKey);
      return CC(FC, IC)
    }
    class DF {
      constructor(CC, FC) {
        this.now = CC, this.getJournal = FC, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(CC) {
        const FC = uF(CC);
        if (FC) this.pending.push(CC);
        else {
          const FC = this.pending.findIndex(uF);
          this.pending.splice(-1 === FC ? this.pending.length : FC, 0, CC)
        }
        return (null === this.current || null !== this.followUp && !FC) && (this.advance(), !0)
      }
      setHeld(CC) {
        return this.held = CC, !CC && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      tn() {
        const CC = this.getJournal(),
          FC = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === FC ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === FC || void 0 === FC ? void 0 : FC.kind) && CC && CC.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === FC || void 0 === FC ? void 0 : FC.kind)) {
          const CC = this.findFollowUp(this.current);
          if ("step" !== (null === CC || void 0 === CC ? void 0 : CC.kind) || CC.questId !== FC.questId || CC.step.id !== FC.step.id) return this.showFollowUp(CC, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(CC, FC, zC) {
        var IC, wC, cC, gC;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, CC, zC);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, CC);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, CC, FC);
        const {
          questCompletionKind: yC,
          questCompletionNameKey: kC
        } = this.current, GC = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, vC = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, pC = "step" === (null === (IC = this.followUp) || void 0 === IC ? void 0 : IC.kind) ? this.followUp : null, nC = "explore" === (null === (wC = this.followUp) || void 0 === wC ? void 0 : wC.kind);
        let MC;
        return MC = nC ? CC("skyblockGame:questExploreTitle") : null !== pC ? "quest" === yC ? CC("skyblockGame:questNextQuestTitle", {
          quest: CC(pC.questNameKey)
        }) : CC("skyblockGame:questNextStepTitle") : CC("started" === yC ? "skyblockGame:questStartedTitle" : "quest" === yC ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? yC : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: MC,
          name: nC ? FC("skyblockGame:questExploreName") : null !== pC ? QF(FC, pC.step.nameKey, pC.step.nameParams) : QF(FC, kC, GC),
          description: nC ? FC("skyblockGame:questExploreDescription") : null === pC ? null : QF(FC, pC.step.descriptionKey, pC.step.descriptionParams),
          reward: null === this.followUp && vC > 0 ? FC("skyblockGame:questCoinRewardSuffix", {
            amount: vC.toLocaleString(zC)
          }) : null,
          iconItem: null !== (cC = null === pC || void 0 === pC ? void 0 : pC.step.questIconItem) && void 0 !== cC ? cC : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== pC && (null === (gC = this.getJournal()) || void 0 === gC ? void 0 : gC.trackedQuestId) === pC.questId ? pC.step.nameKey : null
        }
      }
      getSkillLevelView(CC, FC, zC) {
        let {
          skill: IC,
          beforeLevel: wC,
          level: cC
        } = CC;
        const gC = iF(IC, wC),
          yC = iF(IC, cC);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: FC(`skyblockGame:${IC}`),
          name: FC("skyblockGame:skillLevelUp", {
            to: cC.toLocaleString(zC)
          }),
          description: gC.percent === yC.percent ? null : FC(`${yC.translationKey}Change`, {
            before: gC.percent.toLocaleString(zC),
            after: yC.percent.toLocaleString(zC)
          }),
          reward: null,
          iconItem: xF[IC],
          accent: EF(IC),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(CC, FC) {
        let {
          landmarkNameKey: zC
        } = CC;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: FC("skyblockGame:landmarkDiscovered"),
          name: FC(zC),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(CC, FC, zC) {
        let {
          titleKey: IC,
          textKey: wC,
          params: cC = {},
          nameKeys: gC = {},
          iconItem: yC = null
        } = CC;
        const kC = {
          ...cC
        };
        for (const [GC, vC] of Object.entries(gC)) kC[GC] = FC(vC);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: FC(IC),
          name: zC(wC, kC),
          description: null,
          reward: null,
          iconItem: yC,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var CC;
        if (null !== this.followUp) return 5600;
        switch (null === (CC = this.current) || void 0 === CC ? void 0 : CC.questCompletionKind) {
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
      showFollowUp(CC, FC) {
        null === CC || this.held ? this.advance() : (this.followUp = CC, this.token++, this.shownAt = this.now(), this.expiresAt = null !== FC && void 0 !== FC ? FC : this.shownAt + this.durationMs())
      }
      findFollowUp(CC) {
        var FC;
        const zC = this.getJournal();
        if (!zC || this.hasPendingQuestPopup() || uF(CC)) return null;
        const IC = "started" === CC.questCompletionKind ? zC.active.some((FC => FC.id === CC.questCompletionQuestId)) : "quest" === CC.questCompletionKind ? zC.completed.some((FC => FC.id === CC.questCompletionQuestId)) : [...zC.active, ...zC.completed].some((FC => FC.id === CC.questCompletionQuestId && FC.subquests.some((FC => FC.id === CC.questCompletionStepId && "completed" === FC.status))));
        if (!IC) return null;
        if ("quest" === CC.questCompletionKind && 0 === zC.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const wC = zC.active.find((CC => CC.id === zC.trackedQuestId)),
          cC = null !== (FC = null === wC || void 0 === wC ? void 0 : wC.subquests.find((CC => "ready" === CC.status))) && void 0 !== FC ? FC : null === wC || void 0 === wC ? void 0 : wC.subquests.find((CC => "active" === CC.status));
        return cC ? {
          kind: "step",
          questId: wC.id,
          questNameKey: wC.nameKey,
          step: cC
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((CC => !uF(CC)))
      }
      advance() {
        var CC;
        this.current = this.held ? null : null !== (CC = this.pending.shift()) && void 0 !== CC ? CC : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function uF(CC) {
      return qF(CC.questCompletionKind)
    }

    function qF(CC) {
      return "skillLevel" === CC || "landmark" === CC || "npcNote" === CC
    }
    var dF = zC(66367),
      hF = zC(66421);
    const TF = "undefined" !== typeof window && "changed" === new URLSearchParams(window.location.search).get("skyNavWrites");
    class BF {
      constructor(CC, FC) {
        this.element = CC, this.changedOnly = FC, this.written = new Map
      }
      repeats(CC, FC) {
        return !!this.changedOnly && (this.written.get(CC) === FC || (this.written.set(CC, FC), !1))
      }
      style(CC, FC) {
        this.repeats(CC, FC) || (this.element.style[CC] = FC)
      }
      variable(CC, FC) {
        this.repeats(CC, FC) || this.element.style.setProperty(CC, FC)
      }
      toggleClass(CC, FC) {
        this.repeats(CC, FC) || this.element.classList.toggle(CC, FC)
      }
      hidden(CC) {
        this.repeats("hidden", CC) || this.element.hidden === CC || (this.element.hidden = CC)
      }
      text(CC) {
        this.repeats("text", CC) || this.element.textContent === CC || (this.element.textContent = CC)
      }
      title(CC) {
        this.repeats("title", CC) || this.element.title === CC || (this.element.title = CC)
      }
    }
    var XF = zC(66162),
      mF = zC(4837);
    const LF = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function lF(CC) {
      const FC = new mF.g(CC);
      return {
        radius: 45,
        squareness: 3,
        wobbles: LF.map((CC => {
          let {
            lobes: zC,
            amount: IC
          } = CC;
          return {
            lobes: zC[Math.floor(FC.next() * zC.length)],
            amount: IC[0] + FC.next() * (IC[1] - IC[0]),
            phase: 2 * FC.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function eF(CC) {
      let {
        radius: FC,
        squareness: zC,
        wobbles: IC,
        samples: wC
      } = CC;
      const cC = [];
      for (let gC = 0; gC < wC; gC++) {
        const CC = 2 * Math.PI * gC / wC,
          yC = Math.cos(CC),
          kC = Math.sin(CC),
          GC = FC * (Math.abs(yC) ** zC + Math.abs(kC) ** zC) ** (-1 / zC) * IC.reduce(((FC, zC) => {
            let {
              lobes: IC,
              amount: wC,
              phase: cC
            } = zC;
            return FC + wC * Math.sin(IC * CC + cC)
          }), 1);
        cC.push(`${(50+GC*yC).toFixed(2)} ${(50+GC*kC).toFixed(2)}`)
      }
      return `M${cC.join("L")}Z`
    }
    var sF = zC(3872);
    const jF = `${zC(7477).G}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class KF {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TF;
        this.changedOnly = CC, this.compassSpacing = 1, this.compassSize = {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.zi = !1, this.mountCompass = CC => {
          var FC;
          if (null === (FC = this.stopLayout) || void 0 === FC || FC.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !CC || this.zi) return;
          const zC = CC.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: this.part(CC),
            track: zC,
            label: this.part(CC.querySelector(".SkyblockCompassLabel"))
          }, zC.replaceChildren();
          for (let wC = 0; wC < 4; wC++) {
            const CC = document.createElement("span");
            CC.className = "SkyblockCompassCardinal", zC.appendChild(CC), this.cardinals.push(this.part(CC))
          }
          const IC = (0, XF.c)(jF, [CC], this.layout);
          this.stopLayout = () => {
            IC(), zC.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = CC => {
          var FC;
          if (null === (FC = this.stopTerrain) || void 0 === FC || FC.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, CC && !this.zi && (this.terrain = this.part(CC), this.changedOnly)) {
            const FC = new ResizeObserver((() => {
              this.terrainShown = CC.offsetWidth > 0, this.render(this.frame)
            }));
            FC.observe(CC), this.stopTerrain = () => {
              FC.disconnect()
            }
          }
          this.render(this.frame)
        }, this.mountMinimapSearchArea = CC => {
          this.mountSearchArea("minimap", CC)
        }, this.mountMapSearchArea = CC => {
          this.mountSearchArea("map", CC)
        }, this.mountPlayer = CC => {
          this.player = CC && !this.zi ? this.part(CC) : null, this.render(this.frame)
        }, this.mountWaypoint = CC => {
          var FC, zC;
          if (null === (FC = this.stopWaypoint) || void 0 === FC || FC.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !CC || this.zi) return;
          const IC = CC.querySelector(".SkyblockQuestWaypointMarker");
          IC.replaceChildren((0, hF.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: this.part(CC),
            marker: this.part(IC),
            clip: this.part(CC.querySelector(".SkyblockQuestWaypointTextClip")),
            text: this.part(CC.querySelector(".SkyblockQuestWaypointText")),
            label: this.part(CC.querySelector(".SkyblockQuestWaypointLabel")),
            distance: this.part(CC.querySelector(".SkyblockQuestWaypointDistance")),
            hint: this.part(CC.querySelector(".SkyblockQuestWaypointHint"))
          };
          const wC = () => {
              this.waypointMarkerSize = {
                width: IC.offsetWidth,
                height: IC.offsetHeight
              }, this.waypointInset = {
                x: IC.offsetWidth / 2 + 8,
                top: IC.offsetHeight + 8,
                bottom: 8
              }
            },
            cC = new ResizeObserver((() => {
              wC(), this.render(this.frame)
            }));
          cC.observe(IC, {
            box: "border-box"
          });
          const gC = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", gC), null === (zC = window.visualViewport) || void 0 === zC || zC.addEventListener("resize", gC), this.stopWaypoint = () => {
            var CC;
            cC.disconnect(), window.removeEventListener("resize", gC), null === (CC = window.visualViewport) || void 0 === CC || CC.removeEventListener("resize", gC)
          }, gC(), wC(), this.render(this.frame)
        }, this.mountWaypointOrigin = CC => {
          var FC;
          if (null === (FC = this.stopWaypointOrigin) || void 0 === FC || FC.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = CC && !this.zi ? Number(CC.dataset.notificationToken) : null, CC && !this.zi && !(0, sF.b)()) {
            const FC = {
              nameKey: CC.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = FC;
            const zC = () => {
                const zC = CC.getBoundingClientRect();
                FC.x = (zC.left + zC.width / 2) / window.innerWidth * 100, FC.y = (zC.top + zC.height / 2) / window.innerHeight * 100
              },
              IC = new ResizeObserver(zC);
            IC.observe(CC.parentElement), IC.observe(CC), window.addEventListener("resize", zC), this.stopWaypointOrigin = () => {
              IC.disconnect(), window.removeEventListener("resize", zC)
            }, zC()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const CC = this.compass.root.element,
            FC = getComputedStyle(CC),
            zC = getComputedStyle(document.documentElement),
            IC = parseFloat(zC.fontSize),
            wC = parseFloat(FC.getPropertyValue("--compass-icon-size")) * IC,
            cC = "1" === FC.getPropertyValue("--compass-fit-top").trim(),
            gC = cC ? 1 : 8,
            yC = Array.from(document.querySelectorAll(jF), (CC => {
              var FC;
              return (null !== (FC = CC.querySelector(".MiddleTextTop")) && void 0 !== FC ? FC : CC).getBoundingClientRect()
            })).filter((CC => CC.width > 0 && CC.height > 0));
          let kC = (parseFloat(zC.getPropertyValue("--notchTop")) || 0) + gC,
            GC = "";
          if (cC) {
            const FC = window.innerWidth / 2,
              zC = CC.getBoundingClientRect().height,
              cC = [kC, ...yC.map((CC => Math.max(kC, CC.bottom + gC)))].sort(((CC, FC) => CC - FC));
            for (const CC of cC) {
              let cC = FC - 8;
              for (const IC of yC) IC.bottom + gC <= CC || IC.top >= CC + zC + gC || (cC = Math.min(cC, IC.right <= FC ? FC - IC.right - 8 : IC.left - FC - 8));
              const vC = 2 * cC - wC;
              if (vC >= 16 * IC) {
                GC = `${vC}px`, kC = CC;
                break
              }
            }
          }
          CC.style.maxWidth !== GC && (CC.style.maxWidth = GC);
          const vC = CC.getBoundingClientRect(),
            pC = this.compassSize.trackHalfWidth;
          if (vC.width > 0) {
            const CC = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: CC.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * wC / CC.width
          }
          if (!GC)
            for (const nC of yC) nC.right > vC.left - 8 && nC.left < vC.right + 8 && (kC = Math.max(kC, nC.bottom + gC));
          CC.style.top = `${kC}px`, this.compassSize.trackHalfWidth !== pC && this.render(this.frame)
        }
      }
      part(CC) {
        return new BF(CC, this.changedOnly)
      }
      mountSearchArea(CC, FC) {
        this.searchAreas[CC] = FC && !this.zi ? this.part(FC) : null, this.render(this.frame)
      }
      render(CC) {
        if (this.zi) return;
        if (this.frame = CC, this.compass && (this.compass.root.hidden(!CC), CC)) {
          const FC = this.compassSize.trackHalfWidth / 50;
          CC.compass.cardinals.forEach(((CC, zC) => {
            const IC = this.cardinals[zC];
            IC.text(CC.name), IC.hidden(CC.hidden), CC.hidden || IC.style("translate", CC.left * FC + "px")
          }));
          const zC = ++this.compassFrames;
          CC.compass.markers.forEach(((IC, wC) => {
            var cC;
            let gC = this.markers.get(IC.id);
            if (!gC) {
              const CC = document.createElement("span");
              CC.className = "SkyblockCompassMarker", gC = {
                part: this.part(CC),
                icon: "",
                seen: zC
              }, this.markers.set(IC.id, gC), this.compass.track.appendChild(CC)
            }
            gC.seen = zC;
            const {
              part: yC
            } = gC;
            gC.icon !== IC.icon && (gC.icon = IC.icon, yC.element.dataset.icon = IC.icon, yC.element.replaceChildren((0, hF.c)(IC.icon))), yC.style("color", null !== (cC = IC.colour) && void 0 !== cC ? cC : ""), yC.style("translate", IC.left * FC + "px"), yC.style("zIndex", String(CC.compass.markers.length - wC)), yC.title(IC.name)
          }));
          for (const [CC, IC] of this.markers) IC.seen !== zC && (IC.part.element.remove(), this.markers.delete(CC));
          this.compass.label.text(CC.compass.label)
        }
        this.terrain && (this.terrain.hidden(!(null !== CC && void 0 !== CC && CC.player)), null !== CC && void 0 !== CC && CC.player && this.terrainShown && (this.terrain.style("transform", (0, cC.j)(CC.player)), this.terrain.variable("--minimap-icon-rotation", -CC.player.rotation + "rad")));
        const FC = null === CC || void 0 === CC ? void 0 : CC.searchArea;
        for (const zC of [this.terrainShown ? this.searchAreas.minimap : null, this.searchAreas.map])
          if (zC && (zC.hidden(!FC), FC)) {
            this.searchAreaPath.seed !== FC.shapeSeed && (this.searchAreaPath = {
              seed: FC.shapeSeed,
              d: eF(lF(FC.shapeSeed))
            });
            const {
              element: CC
            } = zC;
            if (CC.dataset.shapeSeed !== FC.shapeSeed) {
              CC.dataset.shapeSeed = FC.shapeSeed;
              for (const FC of CC.querySelectorAll("path")) FC.setAttribute("d", this.searchAreaPath.d)
            }
            zC.style("left", `${FC.left}%`), zC.style("top", `${FC.top}%`), zC.style("width", `${FC.width}%`), zC.style("height", `${FC.height}%`)
          } if (this.player && (this.player.hidden(!(null !== CC && void 0 !== CC && CC.player) || CC.player.hidden), null !== CC && void 0 !== CC && CC.player && (this.player.style("left", `${CC.player.left}%`), this.player.style("top", `${CC.player.top}%`), this.player.variable("--map-player-rotation", -CC.player.rotation + "rad"))), this.waypoint) {
          const {
            root: FC,
            marker: zC,
            clip: IC,
            text: wC,
            label: cC,
            distance: gC,
            hint: yC
          } = this.waypoint, kC = !(null !== CC && void 0 !== CC && CC.waypoint) || null !== CC.waypoint.popupToken && CC.waypoint.popupToken !== this.waypointOriginToken;
          FC.hidden(kC);
          let GC = 1;
          const vC = this.waypointLaunch;
          if (!kC && vC && CC.waypoint.nameKey === vC.nameKey) {
            const CC = performance.now();
            vC.startedAt ??= CC, GC = Math.min(1, Math.max(0, (CC - vC.startedAt - 450) / 1e3)), zC.style("opacity", String(Math.min(1, (CC - vC.startedAt) / 150))), 1 === GC && (this.waypointLaunch = null)
          } else zC.style("opacity", ""), vC && null !== vC.startedAt && (this.waypointLaunch = null);
          if (FC.toggleClass("Launching", GC < 1), null !== CC && void 0 !== CC && CC.waypoint) {
            const FC = this.waypointInset,
              kC = "quest_talk" === CC.waypoint.markerIcon ? AF(CC.waypoint, this.waypointMarkerSize, this.viewport) : CC.waypoint,
              pC = (0, dF.c)(kC, FC, this.viewport),
              nC = GC * GC * (3 - 2 * GC),
              MC = GC < 1 ? vC.x + (pC.x - vC.x) * nC : pC.x,
              NC = GC < 1 ? vC.y + (pC.y - vC.y) * nC : pC.y;
            zC.style("translate", `${MC}vw ${NC}vh`), IC.style("clipPath", `inset(${FC.top}px ${FC.x}px ${FC.bottom}px)`), wC.hidden(GC < 1 || !CC.waypoint.text), wC.style("opacity", String(1 - CC.waypoint.nearness)), CC.waypoint.text && wC.style("translate", `${CC.waypoint.text.x}vw ${CC.waypoint.text.y}vh`), cC.text(CC.waypoint.name), this.markerIcon !== CC.waypoint.markerIcon && (this.markerIcon = CC.waypoint.markerIcon, zC.element.replaceChildren((0, hF.c)(this.markerIcon))), gC.text(CC.waypoint.distance), yC.hidden(null === CC.waypoint.hint), null !== CC.waypoint.hint && yC.text(CC.waypoint.hint)
          }
        }
      }
      dispose() {
        var CC, FC, zC;
        this.mountWaypointOrigin(null), this.render(null), null === (CC = this.stopLayout) || void 0 === CC || CC.call(this), this.stopLayout = null, null === (FC = this.stopWaypoint) || void 0 === FC || FC.call(this), this.stopWaypoint = null, this.compass = null, null === (zC = this.stopTerrain) || void 0 === zC || zC.call(this), this.stopTerrain = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.zi = !0
      }
    }
    const YF = .55,
      rF = .6;

    function AF(CC, FC, zC) {
      if (!CC.text || null === CC.blockHeight || 0 === CC.nearness) return CC;
      const IC = CC.blockHeight / 100 * zC.height,
        wC = -CC.nearness * (YF * IC + FC.width / 2),
        cC = CC.nearness * (rF * IC + FC.height / 2);
      return {
        ...CC,
        text: {
          x: CC.text.x + wC / zC.width * 100,
          y: CC.text.y + cC / zC.height * 100
        }
      }
    }
    var oF = zC(66601);
    const Cz = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Fz {
      constructor(CC, FC, zC, IC) {
        this.map = CC, this.quests = FC, this.compass = zC, this.display = new KF, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.zi = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
          metres: new Map,
          tenths: new Map
        }, this.translate = IC
      }
      setTranslator(CC, FC) {
        this.translate = CC, this.locale = FC, this.metresFormat = new Intl.NumberFormat(FC), this.texts.clear(), this.distanceTexts.metres.clear(), this.distanceTexts.tenths.clear()
      }
      translateCached(CC) {
        let FC = this.texts.get(CC);
        return void 0 === FC && (FC = this.translate(CC), this.texts.set(CC, FC)), FC
      }
      distanceText(CC, FC) {
        const zC = this.distanceTexts[FC],
          IC = Math.round("tenths" === FC ? 10 * CC : CC);
        let wC = zC.get(IC);
        if (void 0 === wC) {
          zC.size >= 500 && zC.clear();
          const cC = "tenths" === FC ? aC(CC, this.locale) : this.metresFormat.format(IC);
          wC = this.translate("skyblockGame:waypointDistance", {
            distance: cC
          }), zC.set(IC, wC)
        }
        return wC
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(CC, FC, zC) {
        if (this.zi) return;
        if (!CC) return this.snapshot = null, void this.display.render(null);
        const IC = this.map.getSnapshot().map,
          wC = zC.cameraHeading,
          gC = NC({
            ...this.display.compassSize,
            tanHalfFovX: zC.tanHalfFovX,
            pitch: zC.cameraPitch
          }),
          yC = [];
        if (IC)
          for (const cC of this.compass.frame(CC, wC, FC)) {
            const CC = iC(cC.offset, gC);
            null !== CC && yC.push({
              ...cC,
              left: CC
            })
          }
        const kC = HC(yC, this.display.compassSpacing),
          GC = WC(kC),
          vC = CC => {
            var FC;
            return null !== (FC = CC.displayName) && void 0 !== FC ? FC : this.translateCached(CC.nameKey)
          },
          pC = {
            compass: {
              markers: kC.map((CC => ({
                id: CC.id,
                icon: CC.icon,
                colour: CC.colour,
                name: vC(CC),
                left: CC.left
              }))),
              cardinals: oF.c.map((CC => {
                let {
                  name: FC,
                  bearing: zC
                } = CC;
                const IC = iC(nC.e.computeShortestRotation(wC, zC), gC);
                return {
                  name: FC,
                  left: null !== IC && void 0 !== IC ? IC : 0,
                  hidden: null === IC
                }
              })),
              label: GC ? `${vC(GC)} \xb7 ${this.distanceText(GC.distance,GC.distance<10?"tenths":"metres")}` : ""
            },
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== IC && void 0 !== IC && IC.background) {
          const FC = CC[0] - IC.mapOrigin[0],
            zC = CC[2] - IC.mapOrigin[2],
            [gC, yC] = (0, cC.e)(FC, zC, IC.background.bounds);
          pC.player = {
            left: gC,
            top: yC,
            hidden: gC < 0 || yC < 0 || gC > 100 || yC > 100,
            rotation: (0, cC.h)(wC)
          }
        }
        const {
          waypoint: MC
        } = this.quests.getSnapshot();
        if ("search" === (null === MC || void 0 === MC ? void 0 : MC.questMarkerIcon) && null !== IC && void 0 !== IC && IC.background) {
          const {
            bounds: CC
          } = IC.background, [FC, zC] = (0, cC.e)(MC.position[0] - IC.mapOrigin[0], MC.position[2] - IC.mapOrigin[2], CC);
          pC.searchArea = {
            left: FC,
            top: zC,
            width: 6400 / (CC.mapMaxX - CC.mapMinX),
            height: 6400 / (CC.mapMaxZ - CC.mapMinZ),
            shapeSeed: MC.nameKey
          }
        }
        const tC = this.quests.getNotificationSnapshot(),
          JC = "completion" === (null === tC || void 0 === tC ? void 0 : tC.phase) && !qF(tC.kind);
        if (MC && !JC) {
          const {
            position: FC
          } = MC, IC = Math.hypot(FC[0] - CC[0], FC[1] - CC[1], FC[2] - CC[2]), wC = "talk" === MC.questMarkerIcon ? Math.min(1, Math.max(0, (10 - IC) / 5)) : 0, cC = zC.projectWorldPosToViewport(FC), gC = wC > 0 && cC ? zC.projectWorldPosToViewport([FC[0], FC[1] - 1, FC[2]]) : null, {
            x: yC,
            y: kC
          } = null !== cC && void 0 !== cC ? cC : zC.projectWorldPosToScreenPos(FC);
          pC.waypoint = {
            x: yC,
            y: kC,
            text: cC,
            nearness: wC * wC * (3 - 2 * wC),
            blockHeight: cC && gC ? gC.y - cC.y : null,
            name: this.translateCached(MC.nameKey),
            nameKey: MC.nameKey,
            markerIcon: MC.questMarkerIcon ? Cz[MC.questMarkerIcon] : "quest",
            popupToken: (null === tC || void 0 === tC ? void 0 : tC.waypointNameKey) === MC.nameKey ? tC.token : null,
            distance: this.distanceText(IC, "metres"),
            hint: "search" === MC.questMarkerIcon && Math.hypot(FC[0] - CC[0], FC[2] - CC[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = pC, this.display.render(pC)
      }
      dispose() {
        this.zi = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const zz = "skyblockSkillsView";
    class Iz extends GC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          zC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC => CC,
          IC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          wC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC => CC;
        super(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = FC, this.translate = zC, this.locale = IC, this.itemName = wC, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = CC => {
          this.selected = CC, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(CC, FC, zC) {
        this.translate = CC, FC !== this.locale && (this.numberFormat = new Intl.NumberFormat(FC)), this.locale = FC, this.itemName = zC, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(CC) {
        let FC = this.skillText.get(CC);
        return FC || (FC = {
          label: this.translate(`skyblockGame:${CC}`),
          description: this.translate(`skyblockGame:${CC}Description`)
        }, this.skillText.set(CC, FC)), FC
      }
      sources(CC) {
        if ("mining" === CC || "fishing" === CC) return this.buildSources(CC);
        let FC = this.sourceText.get(CC);
        return FC || (FC = this.buildSources(CC), this.sourceText.set(CC, FC)), FC
      }
      buildSources(CC) {
        const FC = this.translate;
        return "exploration" === CC ? [FC("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), FC("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === CC ? [FC("skyblockGame:logSource", {
          xp: this.number(VF["Maple Log"])
        })] : "combat" === CC ? [FC("skyblockGame:creatureKillSource"), FC("skyblockGame:noEnvironmentalXp")] : "farming" === CC ? [FC("skyblockGame:cropSource", {
          xp: this.number(RF["Wheat|FreshlyGrown"])
        }), FC("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), FC("skyblockGame:noYoungCropXp")] : Object.entries("mining" === CC ? HF : OF).map((CC => {
          let [zC, IC] = CC;
          return FC("skyblockGame:itemXpSource", {
            item: this.itemName(zC),
            xp: this.number(IC)
          })
        }))
      }
      number(CC) {
        return this.numberFormat.format(CC)
      }
      benefit(CC, FC) {
        const zC = iF(CC, FC);
        return this.translate(zC.translationKey, {
          bonus: this.number(zC.percent)
        })
      }
      Mn(CC) {
        if (!this.zi) {
          if ("snapshot" === CC.kind) this.progress = CC.progress, this.pending.clear(), this.recent = null;
          else if ("award" === CC.kind && this.progress) {
            const {
              award: FC
            } = CC;
            this.progress = {
              ...this.progress,
              [FC.skill]: FC.after
            };
            for (const [CC, IC] of this.pending) IC.skill === FC.skill && this.pending.delete(CC);
            const zC = FC.after.level > FC.before.level;
            this.recordGain(FC.skill, FC.amount, zC ? ++this.nextLevelUpToken : null), zC && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: FC.skill,
              beforeLevel: FC.before.level,
              level: FC.after.level
            })
          } else {
            if ("rejectBlock" === CC.kind) return void this.rejectBlock(CC.position);
            if ("open" === CC.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(CC, FC, zC) {
        if (!this.progress || this.zi || zC) return;
        const IC = bF(FC, "Air");
        if (!IC) return;
        const wC = CC.join(",");
        if (this.pending.has(wC)) return;
        const cC = this.predictedProgress(IC.skill).totalXp + IC.amount;
        Number.isSafeInteger(cC) && (this.pending.set(wC, {
          ...IC,
          expires: this.now() + 2e3
        }), this.recordGain(IC.skill, 0), this.emit())
      }
      rejectBlock(CC) {
        this.pending.delete(CC.join(",")) && this.emit()
      }
      tn() {
        if (this.zi) return;
        let CC = !1;
        for (const [FC, zC] of this.pending) zC.expires <= this.now() && (this.pending.delete(FC), CC = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, CC = !0), CC && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(CC, FC) {
        var zC, IC;
        let wC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const cC = (null === (zC = this.recent) || void 0 === zC ? void 0 : zC.skill) === CC && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          gC = (null === (IC = this.recent) || void 0 === IC ? void 0 : IC.skill) === CC && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: CC,
          confirmed: cC + FC,
          expires: this.now() + 3e3,
          levelUpToken: null !== wC && void 0 !== wC ? wC : gC
        }
      }
      pendingXp(CC) {
        let FC = 0;
        for (const zC of this.pending.values()) zC.skill === CC && (FC += zC.amount);
        return FC
      }
      predictedProgress(CC) {
        const FC = this.progress[CC],
          zC = this.pendingXp(CC);
        return zC ? fF(FC.totalXp + zC, CC) : FC
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var CC, FC, zC;
        const IC = this.progress ? cF.map((CC => {
            const FC = this.predictedProgress(CC);
            return {
              ...this.text(CC),
              icon: xF[CC],
              benefit: this.benefit(CC, FC.level),
              sources: this.sources(CC),
              id: CC,
              selected: CC === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(FC.level)
              }),
              xp: null === FC.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(FC.xpIntoLevel),
                target: this.number(FC.xpForNextLevel)
              }),
              percent: null === FC.xpForNextLevel ? 100 : Math.min(100, FC.xpIntoLevel / FC.xpForNextLevel * 100)
            }
          })) : [],
          wC = IC.find((CC => {
            var FC;
            return CC.id === (null === (FC = this.recent) || void 0 === FC ? void 0 : FC.skill)
          })),
          cC = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: IC,
          detail: null !== (CC = IC.find((CC => CC.selected))) && void 0 !== CC ? CC : null,
          overallLevel: this.progress ? cF.reduce(((CC, FC) => CC + this.predictedProgress(FC).level), 0) : null,
          hud: wC && cC > 0 ? {
            skill: wC,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(cC)
            }),
            levelUpToken: null !== (FC = null === (zC = this.recent) || void 0 === zC ? void 0 : zC.levelUpToken) && void 0 !== FC ? FC : null,
            colour: EF(wC.id)
          } : null
        }
      }
    }
    const wz = Math.max(1600, 600, 950) + 400,
      cz = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      gz = "skyblockQuestsView",
      yz = "skyblockQuestNotificationView";
    class kz extends GC {
      constructor(CC, FC, zC) {
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          yC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(CC, wC, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = FC, this.translate = zC, this.now = cC, this.locale = gC, this.publishNotification = yC, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var CC, FC;
          this.selected = null !== (CC = null === (FC = this.authoritative) || void 0 === FC ? void 0 : FC.trackedQuestId) && void 0 !== CC ? CC : null, this.show()
        }, this.select = CC => {
          this.selected = CC, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const CC = this.snapshot.detail;
          !this.zi && null !== CC && void 0 !== CC && CC.canTrack && (this.trackReplyDeadline = this.now() + IC.d, this.requestTracking(CC.id), this.emit())
        }, this.viewDialogue = () => {
          const CC = this.snapshot.detail;
          var FC;
          CC && (null === (FC = this.onViewDialogue) || void 0 === FC || FC.call(this, CC.id))
        }, this.notifications = new DF(cC, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var CC, FC;
        return null !== (CC = null === (FC = this.authoritative) || void 0 === FC ? void 0 : FC.trackedQuestId) && void 0 !== CC ? CC : null
      }
      notify(CC) {
        !this.zi && this.notifications.enqueue(CC) && this.emitNotification()
      }
      setNotificationsHeld(CC) {
        (this.notifications.setHeld(CC) || CC) && this.emitNotification()
      }
      tn() {
        var CC, FC;
        if (this.zi) return;
        this.notifications.tn() && this.emitNotification();
        let zC = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, zC = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, zC = !0);
        const IC = Gz(this.authoritative);
        null !== IC && void 0 !== IC && null !== (CC = IC.questClock) && void 0 !== CC && CC.running && this.clockText(IC) !== (null === (FC = this.snapshot.tracked) || void 0 === FC ? void 0 : FC.clock) && (zC = !0), zC && this.emit()
      }
      setTranslator(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = CC, this.locale = FC, this.emitNotification(), this.emit()
      }
      Mn(CC) {
        if (!this.zi)
          if ("completion" === CC.kind) this.notify(CC.questCompletion);
          else if ("landmark" === CC.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: CC.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === CC.kind) {
          var FC, zC, IC;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: CC.npcNoteTitleKey,
            textKey: CC.npcNoteTextKey,
            params: null !== (FC = CC.npcNoteParams) && void 0 !== FC ? FC : {},
            nameKeys: null !== (zC = CC.npcNoteNameKeys) && void 0 !== zC ? zC : {},
            iconItem: null !== (IC = CC.npcNoteIconItem) && void 0 !== IC ? IC : null
          })
        } else if ("open" === CC.kind) this.show();
        else if ("guidance" === CC.kind) this.waypoint = CC.waypoint, this.compassTarget = CC.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === CC.kind) {
          this.authoritative = CC.snapshot, this.notifications.tn() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const FC = this.trackedStepPulse;
          this.updateTrackedStepPulse(CC.snapshot), this.emit(), this.trackedStepPulse > FC && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.zi || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var CC;
        return null !== (CC = this.translateWithIcons) && void 0 !== CC ? CC : this.translate
      }
      clockText(CC) {
        const FC = CC.questClock;
        if (!FC) return null;
        const zC = FC.elapsedMs + (FC.running ? this.now() - this.receivedAt : 0);
        return void 0 === FC.countdownFromMs ? qC(zC, !1) : qC(1e3 * Math.ceil(Math.max(0, FC.countdownFromMs - zC) / 1e3), !1)
      }
      updateTrackedStepPulse(CC) {
        var FC, zC, IC;
        const wC = Gz(CC);
        if (!wC) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const cC = CC => wC.subquests.filter((FC => CC(FC.status))).map((CC => CC.id)),
          gC = cC((CC => "completed" === CC || "skipped" === CC)),
          yC = cC((CC => "locked" !== CC)),
          kC = (null === (FC = this.trackedSteps) || void 0 === FC ? void 0 : FC.questId) === wC.id && wC.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (kC) {
          const CC = gC.filter((CC => !kC.finished.has(CC))),
            FC = cC((CC => "active" === CC || "ready" === CC)).filter((CC => !kC.unlocked.has(CC)));
          CC.length > 0 && this.trackedStepPulse++, (CC.length > 0 || FC.length > 0) && (this.trackedChange = {
            finished: new Set(CC),
            unlocked: new Set(FC),
            expiresAt: this.now() + wz
          })
        } else {
          var GC;
          this.trackedStepPulse = (null === (GC = this.trackedSteps) || void 0 === GC ? void 0 : GC.questId) === wC.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: wC.id,
          progress: wC.progress,
          finished: new Set([...null !== (zC = null === kC || void 0 === kC ? void 0 : kC.finished) && void 0 !== zC ? zC : [], ...gC]),
          unlocked: new Set([...null !== (IC = null === kC || void 0 === kC ? void 0 : kC.unlocked) && void 0 !== IC ? IC : [], ...yC])
        }
      }
      entry(CC, FC) {
        var zC, IC;
        const wC = CC.id === (null === (zC = this.authoritative) || void 0 === zC ? void 0 : zC.trackedQuestId),
          cC = null !== this.trackReplyDeadline,
          gC = this.questTextTranslator(),
          yC = CC.subquests.map((FC => {
            var zC, IC, cC, yC, kC, GC;
            const vC = null !== (zC = FC.handInNpcName) && void 0 !== zC ? zC : CC.giverName,
              pC = this.translate("skyblockGame:progress", {
                current: FC.progress.toLocaleString(this.locale),
                target: FC.target.toLocaleString(this.locale)
              }),
              nC = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: vC ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [FC.status],
              MC = "active" === FC.status || "ready" === FC.status;
            return {
              id: FC.id,
              name: QF(gC, FC.nameKey, FC.nameParams),
              description: QF(gC, FC.descriptionKey, FC.descriptionParams),
              progress: pC,
              status: FC.status,
              statusLabel: nC ? this.translate(nC, {
                npc: vC
              }) : pC,
              iconItem: MC && null !== (IC = FC.questIconItem) && void 0 !== IC ? IC : null,
              barPercent: "active" === FC.status && FC.showsProgressBar ? Math.min(100, 100 * FC.progress / FC.target) : null,
              justFinished: wC && null !== (cC = null === (yC = this.trackedChange) || void 0 === yC ? void 0 : yC.finished.has(FC.id)) && void 0 !== cC && cC,
              justUnlocked: wC && null !== (kC = null === (GC = this.trackedChange) || void 0 === GC ? void 0 : GC.unlocked.has(FC.id)) && void 0 !== kC && kC
            }
          }));
        return {
          id: CC.id,
          name: QF(gC, CC.nameKey, CC.nameParams),
          description: QF(gC, CC.descriptionKey, CC.descriptionParams),
          progress: FC ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: CC.progress.toLocaleString(this.locale),
            target: CC.target.toLocaleString(this.locale)
          }),
          completed: FC,
          tracked: wC,
          selected: CC.id === this.selected,
          canTrack: !FC && !wC && !cC,
          trackLabel: this.translate(wC ? "skyblockGame:trackingQuest" : cC ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== CC.id,
          subquests: yC,
          focusStep: null !== (IC = yC.find((CC => null !== CC.barPercent))) && void 0 !== IC ? IC : null,
          clock: this.clockText(CC)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var CC, FC, zC, IC, wC, cC, gC, yC, kC, GC;
        const vC = [...null !== (CC = null === (FC = this.authoritative) || void 0 === FC ? void 0 : FC.active) && void 0 !== CC ? CC : [], ...null !== (zC = null === (IC = this.authoritative) || void 0 === IC ? void 0 : IC.completed) && void 0 !== zC ? zC : []];
        var pC, nC, MC, NC;
        vC.some((CC => CC.id === this.selected)) || (this.selected = null !== (pC = null !== (nC = null === (MC = this.authoritative) || void 0 === MC ? void 0 : MC.trackedQuestId) && void 0 !== nC ? nC : null === (NC = vC[0]) || void 0 === NC ? void 0 : NC.id) && void 0 !== pC ? pC : null);
        const iC = null !== (wC = null === (cC = this.authoritative) || void 0 === cC ? void 0 : cC.active.map((CC => this.entry(CC, !1)))) && void 0 !== wC ? wC : [];
        iC.sort(((CC, FC) => Number(FC.tracked) - Number(CC.tracked)));
        const tC = null !== (gC = null === (yC = this.authoritative) || void 0 === yC ? void 0 : yC.completed.map((CC => this.entry(CC, !0)))) && void 0 !== gC ? gC : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: iC,
          completed: tC,
          completedExpanded: this.completedExpanded,
          detail: null !== (kC = [...iC, ...tC].find((CC => CC.selected))) && void 0 !== kC ? kC : null,
          tracked: null !== (GC = iC.find((CC => CC.tracked))) && void 0 !== GC ? GC : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function Gz(CC) {
      var FC;
      return null !== (FC = null === CC || void 0 === CC ? void 0 : CC.active.find((FC => FC.id === CC.trackedQuestId))) && void 0 !== FC ? FC : null
    }
    const vz = "skyblockDungeonsView";
    class pz extends GC {
      constructor(CC, FC) {
        let zC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          IC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = FC, this.locale = zC, this.requestEnter = IC, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = CC => {
          this.selected = CC, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const CC = this.pickerEntry(),
            FC = null === CC || void 0 === CC ? void 0 : CC.difficulties[this.pageIndex];
          void 0 !== FC && null !== FC.unlockedBoss && (this.close(), this.requestEnter(CC.id, FC.difficulty))
        }
      }
      setTranslator(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = CC, this.locale = FC, this.emit()
      }
      Mn(CC) {
        var FC, zC;
        if (!this.zi) return "open" === CC.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== CC.kind ? "snapshot" === CC.kind && (this.authoritative = CC.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (FC = null === (zC = this.pickerEntry()) || void 0 === zC ? void 0 : zC.difficulties.length) && void 0 !== FC ? FC : 1) - 1)), null === CC.snapshot && this.open ? this.close() : this.emit()) : this.choose(CC.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(CC) {
        var FC;
        const zC = null === (FC = this.authoritative) || void 0 === FC ? void 0 : FC.dungeons.find((FC => FC.id === CC));
        void 0 !== zC ? this.open && this.pickerDungeonId === CC || (this.pickerDungeonId = CC, this.pageIndex = Math.max(0, zC.difficulties.findLastIndex((CC => null !== CC.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${CC}`)
      }
      turnTo(CC) {
        var FC, zC;
        const IC = null !== (FC = null === (zC = this.pickerEntry()) || void 0 === zC ? void 0 : zC.difficulties.length) && void 0 !== FC ? FC : 0;
        CC < 0 || CC >= IC || CC === this.pageIndex || (this.pageIndex = CC, this.emit())
      }
      pickerEntry() {
        var CC, FC;
        return null !== (CC = null === (FC = this.authoritative) || void 0 === FC ? void 0 : FC.dungeons.find((CC => CC.id === this.pickerDungeonId))) && void 0 !== CC ? CC : null
      }
      difficulty(CC) {
        const FC = CC.completions > 0,
          zC = null === CC.bestMs ? null : qC(CC.bestMs);
        return {
          difficulty: CC.difficulty,
          label: this.translate(DC[CC.difficulty]),
          colour: uC[CC.difficulty],
          beaten: FC,
          bestTime: zC,
          completions: CC.completions,
          summary: FC ? [null === zC ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: zC
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: CC.completions.toLocaleString(this.locale)
          })].filter((CC => null !== CC)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(CC) {
        const FC = CC.difficulties.map((CC => this.difficulty(CC))),
          zC = FC.filter((CC => CC.beaten)).length;
        return {
          id: CC.id,
          name: this.translate(CC.nameKey),
          selected: CC.id === this.selected,
          beatenSummary: `${zC} / ${FC.length}`,
          difficulties: FC
        }
      }
      picker() {
        const CC = this.pickerEntry();
        if (null === CC || 0 === CC.difficulties.length) return null;
        const FC = CC.difficulties.map(((FC, zC) => {
          var IC, wC, cC, gC;
          const yC = FC.unlockedBoss,
            kC = null === yC ? this.lockedHint(CC, zC) : null;
          return {
            ...this.difficulty(FC),
            unlocked: null !== yC,
            bossName: null === yC ? null : this.translate(yC.bossNameKey),
            bossMobType: null !== (IC = null === yC || void 0 === yC ? void 0 : yC.bossMobType) && void 0 !== IC ? IC : null,
            bossMobVariation: null !== (wC = null === yC || void 0 === yC ? void 0 : yC.bossMobVariation) && void 0 !== wC ? wC : null,
            lockedHint: null !== (cC = null === kC || void 0 === kC ? void 0 : kC.text) && void 0 !== cC ? cC : null,
            lockedHintHighlight: null !== (gC = null === kC || void 0 === kC ? void 0 : kC.highlight) && void 0 !== gC ? gC : null,
            current: zC === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(CC.nameKey),
          pages: FC,
          page: FC[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < FC.length - 1
        }
      }
      lockedHint(CC, FC) {
        var zC, IC, wC;
        if (0 === FC && "number" === typeof CC.combatLevelLock) {
          const FC = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: CC.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: FC,
            colour: EF("combat"),
            icon: xF.combat
          })
        }
        const cC = null !== (zC = null === (IC = this.authoritative) || void 0 === IC ? void 0 : IC.dungeons) && void 0 !== zC ? zC : [],
          gC = FC > 0 ? CC : null !== (wC = cC[cC.indexOf(CC) - 1]) && void 0 !== wC ? wC : null,
          yC = FC > 0 ? CC.difficulties[FC - 1] : null === gC || void 0 === gC ? void 0 : gC.difficulties[0];
        if (null === gC || void 0 === yC) return null;
        const kC = this.translate(gC.nameKey);
        if (null === yC.unlockedBoss) return gC === CC ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, yC.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: kC
        }, yC.difficulty);
        const GC = this.translate(yC.unlockedBoss.bossNameKey);
        return gC === CC ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: GC
        }, yC.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: GC,
            dungeon: kC
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(CC, FC, zC) {
        return this.hintHighlighting(CC, FC, "difficulty", {
          name: this.translate(DC[zC]),
          colour: uC[zC],
          icon: null
        })
      }
      hintHighlighting(CC, FC, zC, IC) {
        let {
          name: wC,
          colour: cC,
          icon: gC
        } = IC;
        const yC = this.translate(CC, {
          ...FC,
          [zC]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(CC, {
            ...FC,
            [zC]: wC
          }),
          highlight: 2 === yC.length ? {
            before: yC[0],
            name: wC,
            after: yC[1],
            colour: cC,
            icon: gC
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var CC, FC, zC;
        const IC = null !== (CC = null === (FC = this.authoritative) || void 0 === FC ? void 0 : FC.dungeons) && void 0 !== CC ? CC : [];
        var wC, cC;
        IC.some((CC => CC.id === this.selected)) || (this.selected = null !== (wC = null === (cC = IC[0]) || void 0 === cC ? void 0 : cC.id) && void 0 !== wC ? wC : null);
        const gC = IC.map((CC => this.entry(CC)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: gC,
          detail: null !== (zC = gC.find((CC => CC.selected))) && void 0 !== zC ? zC : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const nz = ["mining", "farming", "foraging", "fishing", "combat"],
      Mz = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Nz = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function iz() {
      for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
      return FC.map(((CC, FC) => ({
        amount: CC,
        coins: Mz[FC],
        xp: Nz[FC]
      })))
    }
    const tz = iz(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Jz = iz(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      fz = iz(50, 100, 250, 500, 1e3, 2500, 5e3),
      Uz = iz(25, 50, 100, 250, 500, 1e3),
      Sz = iz(10, 25, 50, 100, 250, 500, 1e3),
      Pz = iz(1, 5, 10, 25, 50);

    function Wz(CC, FC) {
      return {
        id: CC,
        category: "fishing",
        item: FC,
        drops: [FC],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sz
      }
    }
    const Vz = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Jz
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: fz
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: fz
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Uz
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Uz
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Jz
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: tz
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: tz
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: tz
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: fz
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Jz
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Jz
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Jz
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: fz
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: fz
      }, Wz("wheatfish", "Wheatfish"), Wz("darter", "Darter"), Wz("sunset_minnow", "Sunset Minnow"), Wz("root_flounder", "Root Flounder"), Wz("greenfin_loach", "Greenfin Loach"), Wz("red_strongfish", "Red Strongfish"), Wz("green_strongfish", "Green Strongfish"), Wz("boomerang_fish", "Boomerang Fish"), Wz("seahorse", "Seahorse"), Wz("spined_stickleback", "Spined Stickleback"), Wz("moon_strongfish", "Moon Strongfish"), Wz("boulder_bass", "Boulder Bass"), Wz("grass_snapper", "Grass Snapper"), Wz("crystal_wheatfish", "Crystalized Wheatfish", Pz), Wz("moonstone_pupfish", "Moonstone Pupfish", Pz), Wz("reedglass_minnow", "Reedglass Minnow"), Wz("mangrove_herring", "Mangrove Herring"), Wz("mudline_perch", "Mudline Perch"), Wz("coastal_mullet", "Coastal Mullet"), Wz("reef_sardine", "Reef Sardine"), Wz("root_perch", "Root Perch"), Wz("driftwood_catfish", "Driftwood Catfish"), Wz("aether_minnow", "Aether Minnow"), Wz("needlefish", "Tri-Pointed Needlefish"), Wz("threadfin_bream", "Threadfin Bream"), Wz("mudbelly_tilapia", "Mudbelly Tilapia"), Wz("rotslab_eel", "Rotslab Eel"), Wz("polarflash_electron", "Polarflash Electron"), Wz("mireback_carp", "Mireback Carp"), Wz("blackwater_bream", "Blackwater Bream"), Wz("stone_grouper", "Stone Grouper"), Wz("shadeback_ray", "Shadeback Ray"), Wz("glacial_silverfish", "Glacial Silverfish"), Wz("hatchetfish", "Hatchetfish"), Wz("moonlit_boomerang", "Moonlit Boomerang Fish"), Wz("murkborne_ray", "Murkborne Ray"), Wz("bamboo_catfish", "Bamboo Catfish"), Wz("mossback_arapaima", "Mossback Arapaima"), Wz("murk_stingray", "Murk Stingray"), Wz("channel_sawfish", "Channel Sawfish"), Wz("boned_sturgeon", "Boned Sturgeon"), Wz("oarfish", "Oarfish"), Wz("snakehead", "Snakehead", Pz), Wz("eldertide_leviathan", "Eldertide Leviathan", Pz), Wz("pithead", "Pithead"), Wz("electric_eel", "Electric Eel"), Wz("shadow_darter", "Shadow Darter"), Wz("abyss_carp", "Abyss Carp"), Wz("nomai_moray", "Nomai Moray"), Wz("silver_dragonfish", "Silver Dragonfish"), Wz("giant_moray", "Giant Moray"), Wz("coelacanth", "Coelacanth", Pz), Wz("frost_herring", "Frost Herring"), Wz("permafrost_halibut", "Permafrost Halibut"), Wz("glacial_lanternfish", "Glacial Lanternfish"), Wz("frozen_grenadier", "Frozen Grenadier"), Wz("blackfin_icefish", "Blackfin Icefish"), Wz("moonfish", "Moonfish"), Wz("alpha_strongfish", "Alpha Moon Strongfish"), Wz("deep_lanternfish", "Deepwater Lanternfish", Pz), Wz("pearlescent_moonfish", "Pearlescent Moonfish", Pz), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Jz
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Uz
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Uz
      }],
      az = (new Map(Vz.map((CC => [CC.id, CC]))), new Map),
      Hz = new Map;
    for (const Hk of Vz) {
      for (const [CC, FC] of Object.entries(null !== (Rz = Hk.blocks) && void 0 !== Rz ? Rz : {})) {
        var Rz;
        az.set(CC, {
          collection: Hk,
          amount: FC
        })
      }
      for (const CC of null !== (Oz = Hk.drops) && void 0 !== Oz ? Oz : []) {
        var Oz;
        Hz.set(CC, Hk)
      }
    }

    function bz(CC, FC) {
      let zC = 0;
      for (; zC < CC.tiers.length && FC >= CC.tiers[zC].amount;) zC++;
      return zC
    }
    const xz = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Zz(CC) {
      return xz[CC - 1]
    }
    const Ez = "skyblockCollectionsView";
    class Qz extends GC {
      constructor(CC, FC) {
        let zC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          IC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC => CC;
        super(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = FC, this.locale = zC, this.itemName = IC, this.counts = null, this.category = "mining", this.selected = Vz[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = CC => {
          this.category = CC, this.selected = this.inCategory(CC)[0].id, this.emit()
        }, this.select = CC => {
          this.selected = CC, this.emit()
        }
      }
      setTranslator(CC, FC, zC) {
        this.translate = CC, this.locale = FC, this.itemName = zC, this.emit()
      }
      Mn(CC) {
        if (!this.zi)
          if ("collOpen" !== CC.kind) {
            (CC.collFull || null === this.counts) && (this.counts = new Map);
            for (const [FC, zC] of CC.collCounts) this.counts.set(FC, zC);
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
        var CC;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const FC = this.inCategory(this.category).map((CC => this.collectionView(CC))),
          zC = Vz.reduce(((CC, FC) => CC + this.tierOf(FC)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: nz.map((CC => this.categoryView(CC))),
          collections: FC,
          detail: null !== (CC = FC.find((CC => CC.selected))) && void 0 !== CC ? CC : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(zC)
          })
        }
      }
      categoryView(CC) {
        const FC = this.inCategory(CC),
          zC = FC.reduce(((CC, FC) => CC + this.tierOf(FC)), 0),
          IC = FC.reduce(((CC, FC) => CC + FC.tiers.length), 0);
        return {
          id: CC,
          label: this.translate(`skyblockGame:${CC}`),
          icon: xF[CC],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(zC),
            target: this.number(IC)
          }),
          selected: CC === this.category
        }
      }
      collectionView(CC) {
        var FC, zC;
        const IC = null !== (FC = this.counts.get(CC.id)) && void 0 !== FC ? FC : 0,
          wC = bz(CC, IC),
          cC = null !== (zC = CC.tiers[wC]) && void 0 !== zC ? zC : null,
          gC = 0 === wC ? 0 : CC.tiers[wC - 1].amount;
        return {
          id: CC.id,
          name: this.itemName(CC.item),
          icon: CC.item,
          selected: CC.id === this.selected,
          locked: 0 === IC,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(IC)
          }),
          tier: 0 === wC ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(wC),
          percent: null === cC ? 100 : Math.min(100, (IC - gC) / (cC.amount - gC) * 100),
          progress: null === cC ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(IC),
            target: this.number(cC.amount)
          }),
          nextReward: null === cC ? null : this.reward(CC, cC.coins, cC.xp)
        }
      }
      reward(CC, FC, zC) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(FC),
          xp: this.number(zC),
          skill: this.translate(`skyblockGame:${CC.category}`)
        })
      }
      tierLabel(CC) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Zz(CC)
        })
      }
      tierOf(CC) {
        var FC;
        return bz(CC, null !== (FC = this.counts.get(CC.id)) && void 0 !== FC ? FC : 0)
      }
      inCategory(CC) {
        return Vz.filter((FC => FC.category === CC))
      }
      number(CC) {
        return CC.toLocaleString(this.locale)
      }
    }
    const Dz = "skyblockPortalTransitView",
      uz = "skyblockPortalArrival";
    class qz {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.sp = CC, this.storage = FC, this.now = zC, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Mn(CC) {
        const FC = {
          zoneNameKey: CC.transitZoneNameKey,
          variation: CC.transitZoneVariation,
          colour: CC.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(uz, FC), this.show("departure", FC.zoneNameKey, FC.colour, CC.transitDurationMs, CC.transitDurationMs + 1500, (() => {
          this.storage.removeItem(uz)
        }))
      }
      resumeArrival(CC) {
        const FC = this.storage.getItem(uz);
        this.storage.removeItem(uz), null === FC || FC.variation !== CC || this.now() - FC.departedAt > 3e4 || this.show("arrival", FC.zoneNameKey, FC.colour, 3200, 2e4)
      }
      finishArrival(CC) {
        var FC;
        "arrival" === (null === (FC = this.view) || void 0 === FC ? void 0 : FC.phase) && this.view.token === CC && (this.clearTimer(), this.view = null, this.sp(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(CC, FC, zC, IC, wC, cC) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: CC,
          zoneNameKey: FC,
          colour: zC,
          durationMs: IC
        }, this.sp(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.sp(null), null === cC || void 0 === cC || cC()
        }), wC)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const dz = "skyblockDailyRewardView",
      hz = "skyblockDailyRewardCoin";
    class Tz {
      constructor(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          gC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          yC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          kC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.sp = CC, this.isBusy = FC, this.holdQuestPopups = zC, this.onHeldCoinsChanged = IC, this.onCoinLanded = wC, this.onStarted = cC, this.onFinished = gC, this.onItemLanded = yC, this.now = kC, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var CC, FC;
        return null !== (CC = null === (FC = this.playing) || void 0 === FC ? void 0 : FC.view) && void 0 !== CC ? CC : null
      }
      getHeldCoins() {
        var CC, FC;
        let zC = 0;
        for (const IC of this.held) zC += IC.coins;
        return zC - (null !== (CC = null === (FC = this.playing) || void 0 === FC ? void 0 : FC.released) && void 0 !== CC ? CC : 0)
      }
      Mn(CC) {
        "dailyRewardClaimed" !== CC.kind ? (this.queue.push(CC), this.tn()) : this.held.push({
          coins: CC.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      tn() {
        const CC = this.now();
        if (null === this.playing) return this.releaseUnshown(CC), void this.startNext(CC);
        const FC = this.playing,
          zC = CC - FC.startedAt,
          IC = FC.view.flyingCoins,
          wC = Lz(zC, IC);
        if (wC !== FC.landed) {
          for (let CC = wC - FC.landed > 2 ? wC - 1 : FC.landed; CC < wC; CC++) this.onCoinLanded(CC, IC);
          FC.landed = wC, FC.released = Math.round(FC.view.coins * wC / IC), this.onHeldCoinsChanged()
        }
        for (; FC.itemsLanded < FC.view.items.length && 2e3 + 160 * FC.itemsLanded + 630 <= zC;) this.onItemLanded(FC.itemsLanded), FC.itemsLanded++;
        zC >= FC.view.durationMs && (this.finish(), this.startNext(CC))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.sp(null)
      }
      startNext(CC) {
        if (0 === this.queue.length || this.isBusy()) return;
        const FC = this.queue.shift();
        this.token++;
        const zC = {
          token: this.token,
          day: FC.dailyRewardDay,
          coins: FC.dailyRewardCoins,
          items: FC.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: FC.dailyRewardDay === ZC ? 24 : 14
        };
        this.playing = {
          view: zC,
          startedAt: CC,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.sp(zC), this.onStarted(zC)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.sp(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(CC) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const FC = this.held.length;
        this.held = this.held.filter((FC => CC - FC.receivedAt < 6e4)), this.held.length !== FC && this.onHeldCoinsChanged()
      }
    }

    function Bz(CC, FC) {
      return 450 + 715 * CC / (FC - 1)
    }

    function Xz(CC, FC) {
      return Bz(CC, FC) + 650
    }

    function mz(CC, FC) {
      const zC = Bz(CC, FC) + Xz(CC, FC);
      return Math.ceil(zC / 420)
    }

    function Lz(CC, FC) {
      let zC = 0;
      for (; zC < FC && Xz(zC, FC) <= CC;) zC++;
      return zC
    }
    const lz = "skyblockMailboxView";
    class ez {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.sp = CC, this.isBusy = FC, this.onStarted = zC, this.now = IC, this.waiting = [], this.playing = null, this.token = 0, this.itemName = CC => CC
      }
      getSnapshot() {
        var CC, FC;
        return null !== (CC = null === (FC = this.playing) || void 0 === FC ? void 0 : FC.view) && void 0 !== CC ? CC : null
      }
      setItemName(CC) {
        this.itemName = CC
      }
      Mn(CC) {
        this.waiting.push(...CC.mailLetters), this.tn()
      }
      tn() {
        const CC = this.now();
        null !== this.playing && CC - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.sp(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(CC)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.sp(null)
      }
      start(CC) {
        const FC = this.waiting.slice(0, 3);
        this.token++;
        const zC = {
          token: this.token,
          letters: FC.map((CC => this.toView(CC))),
          more: this.waiting.length - FC.length,
          durationMs: 4500 + 700 * FC.length
        };
        this.waiting = [], this.playing = {
          view: zC,
          startedAt: CC
        }, this.sp(zC), this.onStarted(zC)
      }
      toView(CC) {
        return {
          coins: CC.mailCoins,
          items: CC.mailItems.map((CC => {
            var FC;
            return {
              itemName: CC.mailItemName,
              amount: CC.mailItemAmount,
              label: null !== (FC = CC.mailItemLabel) && void 0 !== FC ? FC : this.itemName(CC.mailItemName)
            }
          })),
          reasonKey: CC.mailReasonKey,
          reasonParams: CC.mailReasonParams
        }
      }
    }
    const sz = "skyblockQuestGraphView",
      jz = "skyblockDevQuestJump";

    function Kz(CC) {
      if (0 === CC.length) return "";
      const FC = [`M ${CC[0].x} ${CC[0].y}`];
      for (let IC = 1; IC < CC.length - 1; IC++) {
        const zC = CC[IC + 1];
        FC.push(`Q ${CC[IC].x} ${CC[IC].y} ${(CC[IC].x+zC.x)/2} ${(CC[IC].y+zC.y)/2}`)
      }
      const zC = CC[CC.length - 1];
      return FC.push(`L ${zC.x} ${zC.y}`), FC.join(" ")
    }

    function Yz(CC, FC) {
      return CC < FC ? `${CC}|${FC}` : `${FC}|${CC}`
    }

    function rz(CC, FC, zC) {
      var IC, wC;
      const cC = new CC.graphlib.Graph;
      cC.setGraph({
        rankdir: "LR",
        ranksep: 70,
        nodesep: 14,
        marginx: 24,
        marginy: 24
      }), cC.setDefaultEdgeLabel((() => ({})));
      const gC = new Set;
      for (const vC of FC) gC.add(vC.graphQuestId), cC.setNode(vC.graphQuestId, {
        width: 190,
        height: 52
      });
      const yC = zC.filter((CC => gC.has(CC.graphFromId) && gC.has(CC.graphToId) && CC.graphFromId !== CC.graphToId)),
        kC = new Map;
      for (const vC of [...yC].sort(((CC, FC) => Number("awaits" === CC.graphEdgeKind) - Number("awaits" === FC.graphEdgeKind)))) {
        const CC = Yz(vC.graphFromId, vC.graphToId);
        kC.has(CC) || (kC.set(CC, vC), cC.setEdge(vC.graphFromId, vC.graphToId))
      }
      CC.layout(cC);
      const GC = cC.graph();
      return {
        width: Math.ceil(null !== (IC = GC.width) && void 0 !== IC ? IC : 0),
        height: Math.ceil(null !== (wC = GC.height) && void 0 !== wC ? wC : 0),
        nodes: FC.map((CC => {
          var FC, zC;
          const IC = cC.node(CC.graphQuestId);
          return {
            node: CC,
            left: (null !== (FC = IC.x) && void 0 !== FC ? FC : 0) - 95,
            top: (null !== (zC = IC.y) && void 0 !== zC ? zC : 0) - 26
          }
        })),
        edges: yC.map((CC => {
          var FC;
          const zC = kC.get(Yz(CC.graphFromId, CC.graphToId)),
            IC = null !== (FC = cC.edge(zC.graphFromId, zC.graphToId).points) && void 0 !== FC ? FC : [];
          return {
            edge: CC,
            key: `${CC.graphFromId}|${CC.graphToId}|${CC.graphEdgeKind}`,
            path: Kz(zC.graphFromId === CC.graphFromId ? IC : [...IC].reverse())
          }
        })),
        plans: new Map(FC.map((CC => [CC.graphQuestId, new Set([CC.graphQuestId, ...CC.graphPlanIds])])))
      }
    }
    class Az extends GC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          gC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          yC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(CC, zC, IC), this.translate = FC, this.requestJump = wC, this.requestArrive = cC, this.storage = gC, this.now = yC, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = CC => {
          CC !== this.hoveredId && (this.hoveredId = CC, this.emit())
        }, this.jump = CC => {
          this.close(), this.requestJump(CC)
        }
      }
      Mn(CC) {
        if (!this.zi)
          if ("graph" !== CC.kind) {
            if ("jumping" === CC.kind) {
              const FC = {
                questId: CC.graphQuestId,
                variation: CC.graphVariation,
                completes: CC.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(jz, FC)
            }
          } else {
            const FC = ++this.graphCount;
            zC.e(168).then((() => zC(10375))).then((zC => {
              let {
                default: IC
              } = zC;
              this.zi || FC !== this.graphCount || (this.layout = rz(IC, CC.graphNodes, CC.graphEdges), this.show())
            })).catch((CC => {
              console.error("The quest graph could not be laid out", CC)
            }))
          }
      }
      resumeJump(CC) {
        const FC = this.storage.getItem(jz);
        this.storage.removeItem(jz), null === FC || FC.variation !== CC || this.now() - FC.departedAt > 6e4 || this.requestArrive(FC.questId, FC.completes)
      }
      setTranslator(CC) {
        this.translate = CC, this.emit()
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
        var CC, FC;
        return null !== (CC = null === this.hoveredId || null === (FC = this.layout) || void 0 === FC ? void 0 : FC.plans.get(this.hoveredId)) && void 0 !== CC ? CC : new Set
      }
      buildSnapshot() {
        const CC = this.layout;
        if (null === CC) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const FC = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: CC.width,
          height: CC.height,
          nodes: CC.nodes.map((CC => {
            let {
              node: zC,
              left: IC,
              top: wC
            } = CC;
            return {
              id: zC.graphQuestId,
              name: this.translate(zC.graphNameKey),
              detail: null === zC.graphGiverName ? zC.graphZoneId : `${zC.graphGiverName} \xb7 ${zC.graphZoneId}`,
              state: zC.graphState,
              left: IC,
              top: wC,
              inPlan: FC.has(zC.graphQuestId),
              hovered: zC.graphQuestId === this.hoveredId
            }
          })),
          edges: CC.edges.map((CC => {
            let {
              edge: zC,
              key: IC,
              path: wC
            } = CC;
            return {
              key: IC,
              kind: zC.graphEdgeKind,
              path: wC,
              inPlan: FC.has(zC.graphFromId) && FC.has(zC.graphToId)
            }
          })),
          planning: FC.size > 0
        }
      }
    }
    var oz = zC(10845);
    const CI = 250,
      FI = 2150,
      zI = -2.8,
      II = 2.2,
      wI = -27,
      cI = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      gI = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      yI = Math.round(50 + 1e3 * (gI.delay + gI.period / 2)),
      kI = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      GI = Array.from({
        length: 26
      }, ((CC, FC) => {
        const zC = 2.39996 * FC,
          IC = .5 + .618034 * FC % 1 * .23,
          wC = FC % 3 !== 2;
        return {
          rune: wC ? kI[7 * FC % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(zC)*IC).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(zC)*IC).toFixed(3)})`,
            "--spin": 40 * (FC % 5 - 2) + "deg",
            "--size": (wC ? 1 + FC % 4 * .2 : .3 + FC % 2 * .15) + "rem",
            "--duration": `${(1.8+7*FC%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*FC%3).toFixed(2)}s`
          }
        }
      }));

    function vI(CC, FC) {
      return Array.from({
        length: 30 + 3 * CC + (FC ? 10 : 0)
      }, ((CC, FC) => {
        const zC = FC < 4,
          IC = zC ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          wC = zC ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          cC = zC ? 2.2 : .6 + Math.random(),
          gC = zC ? .3 : Math.random() < .5 ? .16 : .24,
          yC = zC ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": IC,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${wC.toFixed(2)}rem`,
          "--length": `${cC.toFixed(2)}rem`,
          "--width": `${gC}rem`,
          "--duration": `${Math.round(yC)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function pI(CC) {
      let {
        zeta: FC,
        period: zC
      } = CC;
      const IC = 2 * Math.PI / zC;
      return {
        w: IC,
        decay: FC * IC / Math.sqrt(1 - FC * FC)
      }
    }

    function nI() {
      const CC = pI(cI),
        FC = pI(gI),
        zC = FC => Math.exp(-CC.decay * FC) * Math.sin(CC.w * FC),
        IC = zC(Math.atan(CC.w / CC.decay) / CC.w),
        wC = .25,
        cC = 2.15,
        gC = Math.round(215),
        yC = [];
      for (let kC = 0; kC <= gC; kC++) {
        const CC = kC / gC * cC;
        let GC = Math.sin(Math.min(CC, wC) / wC * Math.PI / 2) ** 2,
          vC = 0,
          pC = 1,
          nC = 1 - .2 * GC,
          MC = 1;
        if (CC >= wC) {
          const gC = CC - wC,
            yC = Math.max(0, gC - .05);
          GC = Math.exp(-yC / .05), vC = zC(yC + cI.lead * (1 - Math.exp(-yC / cI.rush))) / IC;
          const kC = yC - gI.delay,
            NC = kC <= 0 ? 0 : 1 - Math.exp(-FC.decay * kC) * (Math.cos(FC.w * kC) + FC.decay / FC.w * Math.sin(FC.w * kC)),
            iC = Math.max(0, (CC - 1.77) / (cC - 1.77));
          pC = (1 + (gI.to - 1) * NC) * (1 + .08 * iC), nC = 1.1 + 1.5 * Math.exp(-gC / .07) + .3 * Math.exp(-(((1e3 * gC - yI) / 100) ** 2)) + .8 * iC, MC = 1 - iC ** 1.5
        }
        const NC = .15 * GC + zI * vC,
          iC = -.1 * GC + II * vC,
          tC = 3 * GC + wI * vC;
        yC.push(`${(kC/gC*100).toFixed(3)}% { opacity: ${MC.toFixed(3)}; transform: translate(${NC.toFixed(3)}rem, ${iC.toFixed(3)}rem) rotate(${tC.toFixed(2)}deg) scale(${pC.toFixed(3)}); filter: brightness(${nC.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
      }
      return `@keyframes SkyblockForgeSwordBurst { ${yC.join(" ")} }`
    }
    let MI = !1;

    function NI() {
      if (MI) return;
      MI = !0;
      const CC = document.createElement("style");
      CC.textContent = nI(), document.head.append(CC)
    }

    function iI(CC) {
      const FC = null === CC ? "none" : getComputedStyle(CC).transform,
        zC = new DOMMatrixReadOnly("none" === FC ? void 0 : FC);
      return {
        "--settle-y": `${zC.f.toFixed(2)}px`,
        "--settle-turn": `${(180*Math.atan2(zC.b,zC.a)/Math.PI).toFixed(2)}deg`
      }
    }
    const tI = "skyblockForgeView",
      JI = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class fI extends GC {
      constructor(CC, FC, zC, wC, cC) {
        super(CC, zC, wC), this.translate = FC, this.requestForge = cC, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (CC, FC) => {
          var zC, IC;
          null !== this.forging || (null !== (zC = this.owned[(0, oz.j)(FC, CC)]) && void 0 !== zC ? zC : 0) <= 0 || (this.selected[CC] = this.selected[CC] === FC ? null : FC, this.status = null, null === (IC = this.onPartSelected) || void 0 === IC || IC.call(this), this.emit())
        }, this.forge = CC => {
          var FC, zC;
          const wC = this.selectedParts();
          if (null === wC || this.awaitingReply || null !== this.forging || !this.open) return;
          const cC = (0, oz.i)(wC);
          if (null === cC || cC.coalCost > this.coal) return;
          const gC = this.preview(cC),
            yC = null !== (FC = null === (zC = this.onForgeStarted) || void 0 === zC ? void 0 : zC.call(this, gC.tier, gC.named, CC)) && void 0 !== FC ? FC : () => {};
          if (this.dropArrival(), CC) {
            const CC = {
              id: ++this.forgeId,
              preview: gC,
              timers: [],
              stopSounds: yC,
              landed: !1,
              reply: null
            };
            CC.timers.push(setTimeout((() => {
              CC.landed = !0, null !== CC.reply && (this.apply(CC.reply), CC.reply = null, this.emit())
            }), CI), setTimeout((() => {
              this.finishForge(CC)
            }), FI)), this.forging = CC
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), IC.d), this.emit(), this.requestForge(wC)
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        var FC;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === CC.forgeMessageKind) return this.dropForge(), this.apply(CC), this.status = null, this.show(), void(null === (FC = this.onOpened) || void 0 === FC || FC.call(this));
        const zC = this.forging;
        if (null !== zC && null !== CC.forgeRefusalKey) this.dropForge();
        else if (null !== zC && !zC.landed) return void(zC.reply = CC);
        this.apply(CC), this.emit()
      }
      apply(CC) {
        if (this.owned = CC.forgeOwnedParts, this.coal = CC.forgeCoalOwned, this.keepSelectionOwned("open" === CC.forgeMessageKind), null !== CC.forgeForgedSwordId) {
          var FC;
          const zC = (0, oz.i)(CC.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (FC = null === zC || void 0 === zC ? void 0 : zC.displayName) && void 0 !== FC ? FC : ""
            }
          }
        } else null !== CC.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: CC.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(CC) {
        this.translate = CC, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(CC) {
        var FC;
        this.forging = null;
        const zC = this.selectedParts(),
          IC = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: CC.id,
          sameSword: null !== zC && (null === (FC = (0, oz.i)(zC)) || void 0 === FC ? void 0 : FC.displayName) === CC.preview.name,
          timer: IC
        }, this.emit()
      }
      dropForge() {
        const CC = this.forging;
        if (null !== CC) {
          this.forging = null;
          for (const FC of CC.timers) clearTimeout(FC);
          CC.stopSounds(), null !== CC.reply && this.apply(CC.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var CC, FC, zC;
        const IC = this.selectedParts(),
          wC = null === IC ? null : (0, oz.i)(IC),
          cC = null !== (CC = null === (FC = this.forging) || void 0 === FC ? void 0 : FC.preview) && void 0 !== CC ? CC : null === wC ? null : this.preview(wC);
        return {
          enabled: this.received,
          open: this.open,
          slots: oz.h.map((CC => ({
            kind: CC,
            label: this.translate(JI[CC]),
            parts: this.partsFor(CC)
          }))),
          coalOwned: this.coal,
          preview: cC,
          unformedSword: oz.g[null !== (zC = this.selected.Blade) && void 0 !== zC ? zC : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((CC => CC > 0)),
          canForge: null !== cC && !cC.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(CC) {
        return {
          name: CC.displayName,
          lore: CC.lore,
          baseSword: CC.baseSword,
          enchantmentTier: CC.enchantmentTier,
          tier: Number(CC.enchantmentTier.slice(-1)),
          named: CC.named,
          stats: this.stats(CC),
          effects: CC.effects,
          coalCost: CC.coalCost,
          coalShort: null === this.forging && CC.coalCost > this.coal
        }
      }
      partsFor(CC) {
        const FC = [];
        for (const IC of oz.f) {
          var zC;
          const wC = (0, oz.j)(IC, CC),
            cC = null !== (zC = this.owned[wC]) && void 0 !== zC ? zC : 0;
          cC > 0 && FC.push({
            material: IC,
            itemName: wC,
            owned: cC,
            selected: this.selected[CC] === IC,
            placeholder: !1
          })
        }
        if (0 === FC.length) {
          const zC = oz.f[0];
          FC.push({
            material: zC,
            itemName: (0, oz.j)(zC, CC),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return FC
      }
      stats(CC) {
        const FC = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${CC.powerMultiplier.toFixed(2)}`,
          better: CC.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${CC.damageMultiplier.toFixed(2)}`,
          better: CC.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/CC.cooldownMultiplier).toFixed(2)}`,
          better: CC.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${CC.knockbackMultiplier.toFixed(2)}`,
          better: CC.knockbackMultiplier > 1
        }];
        return CC.reachBonus > 0 && FC.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${CC.reachBonus.toFixed(1)}`,
          better: !0
        }), CC.damageReduction > 0 && FC.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*CC.damageReduction)}%`,
          better: !0
        }), FC
      }
      selectedParts() {
        const {
          Blade: CC,
          Guard: FC,
          Handle: zC
        } = this.selected;
        return null === CC || null === FC || null === zC ? null : {
          blade: CC,
          guard: FC,
          handle: zC
        }
      }
      keepSelectionOwned(CC) {
        for (const zC of oz.h) {
          var FC;
          const IC = this.selected[zC];
          if (null !== IC && (null !== (FC = this.owned[(0, oz.j)(IC, zC)]) && void 0 !== FC ? FC : 0) > 0) continue;
          if (!CC) {
            this.selected[zC] = null;
            continue
          }
          const wC = [...oz.f].reverse().find((CC => {
            var FC;
            return (null !== (FC = this.owned[(0, oz.j)(CC, zC)]) && void 0 !== FC ? FC : 0) > 0
          }));
          this.selected[zC] = null !== wC && void 0 !== wC ? wC : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const UI = "skyblockSmugglerView",
      SI = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class PI extends GC {
      constructor(CC, FC, zC, wC, cC) {
        super(CC, zC, wC), this.translate = FC, this.requestBuy = cC, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = CC => CC, this.onBought = null, this.buy = CC => {
          const FC = this.deals[CC];
          void 0 !== FC && !this.awaitingReply && this.open && !this.soldOut.has(CC) && this.canAfford(FC) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), IC.d), this.emit(), this.requestBuy(this.day, CC))
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        if (this.received = !0, this.day = CC.smugglerDay, this.deals = CC.smugglerDeals, this.rivets = CC.smugglerRivetsOwned, this.crests = CC.smugglerCrestsOwned, this.soldOut = new Set(CC.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + CC.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === CC.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = CC.smugglerBoughtSlot, null !== CC.smugglerBoughtSlot) {
          var FC, zC;
          const IC = this.deals[CC.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === IC ? "" : this.dealName(IC),
              amount: String(null !== (FC = null === IC || void 0 === IC ? void 0 : IC.smugglerDealAmount) && void 0 !== FC ? FC : 0)
            }
          }, this.boughtCount++, null === (zC = this.onBought) || void 0 === zC || zC.call(this)
        } else null !== CC.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: CC.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(CC, FC, zC) {
        this.translate = CC, void 0 !== zC && (this.itemName = zC), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(CC) {
        if (null !== CC.smugglerDealUniqueName) return CC.smugglerDealUniqueName;
        const FC = SI[CC.smugglerDealItem];
        return void 0 === FC ? this.itemName(CC.smugglerDealItem) : this.translate(FC)
      }
      canAfford(CC) {
        return CC.smugglerDealRivets <= this.rivets && CC.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((CC, FC) => ({
            slot: FC,
            itemName: CC.smugglerDealItem,
            displayName: this.dealName(CC),
            enchantmentTier: CC.smugglerDealEnchantmentTier,
            amount: CC.smugglerDealAmount,
            rivets: CC.smugglerDealRivets,
            crests: CC.smugglerDealCrests,
            soldOut: this.soldOut.has(FC),
            justBought: this.boughtSlot === FC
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
    const WI = "skyblockPassageView",
      VI = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function aI(CC, FC) {
      return CC(VI[FC])
    }

    function HI(CC, FC, zC, IC) {
      const wC = Math.ceil((zC - IC) / 864e5),
        cC = aI(CC, FC);
      return wC > 1 ? CC("skyblockGame:passageNextDays", {
        phase: cC,
        days: String(wC)
      }) : CC("skyblockGame:passageNextSoon", {
        phase: cC
      })
    }
    class RI extends GC {
      constructor(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(CC, zC, IC), this.translate = FC, this.now = wC, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = CC => CC, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        this.message = CC, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(CC, FC, zC) {
        this.translate = CC, void 0 !== zC && (this.itemName = zC), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(CC) {
        return {
          itemName: CC.passageFish,
          displayName: this.itemName(CC.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(CC.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const CC = this.message;
        return null === CC ? {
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
          phase: CC.passagePhase,
          phaseName: aI(this.translate, CC.passagePhase),
          visitors: CC.passageVisitors.map((CC => this.describe(CC))),
          resting: this.describe(CC.passageResting),
          nextPhase: CC.passageNextPhase,
          next: HI(this.translate, CC.passageNextPhase, CC.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const OI = "skyblockKeepersChairView";
    class bI extends GC {
      constructor(CC, FC, zC, wC, cC) {
        let gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(CC, zC, wC), this.translate = FC, this.requestAim = cC, this.now = gC, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = CC => CC, this.aim = CC => {
          !this.awaitingReply && this.open && this.atChair && CC !== this.favoured && (null === CC || this.islands.some((FC => FC.keepersChairIslandId === CC && FC.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), IC.d), this.emit(), this.requestAim(CC))
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        var FC, zC;
        this.received = !0;
        const IC = this.favoured,
          wC = this.atChair;
        var cC;
        return this.islands = CC.keepersChairIslands, this.favoured = CC.keepersChairFavoured, this.passage = null !== (FC = CC.keepersChairPassage) && void 0 !== FC ? FC : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (zC = CC.keepersChairAtChair) || void 0 === zC || zC, "place" === CC.keepersChairMessageKind ? (!wC && this.atChair && "refused" === (null === (cC = this.status) || void 0 === cC ? void 0 : cC.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === CC.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== CC.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: CC.keepersChairRefusalKey,
          island: null
        } : this.favoured !== IC && (this.status = null === this.favoured ? {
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
      receivePassage(CC) {
        this.received && (this.passage = CC, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(CC, FC, zC) {
        this.translate = CC, void 0 !== zC && (this.itemName = zC), this.emit()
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
      islandName(CC) {
        const FC = this.islands.find((FC => FC.keepersChairIslandId === CC));
        return void 0 === FC ? CC : this.translate(FC.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const CC = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          FC = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((CC => {
            const FC = CC.keepersChairFeaturedFish;
            return {
              id: CC.keepersChairIslandId,
              name: this.translate(CC.keepersChairIslandNameKey),
              relit: CC.keepersChairIslandRelit,
              featuredFish: null === FC ? null : {
                itemName: FC,
                displayName: this.itemName(FC)
              },
              favoured: CC.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === CC ? null : {
            tone: CC.tone,
            text: this.translate(CC.key, null === CC.island ? void 0 : {
              island: this.islandName(CC.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === FC ? null : {
            phase: FC.keepersChairPassagePhase,
            phaseName: aI(this.translate, FC.keepersChairPassagePhase),
            nextPhase: FC.keepersChairPassageNextPhase,
            next: HI(this.translate, FC.keepersChairPassageNextPhase, FC.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const xI = "skyblockReachLogView",
      ZI = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      EI = "Caught Fish",
      QI = [1, 2, 4];

    function DI(CC, FC) {
      return CC.map((CC => ({
        ...CC,
        reachLogPageFish: CC.reachLogPageFish.map((CC => ({
          ...CC,
          reachLogFishFresh: FC(CC)
        })))
      })))
    }
    class uI extends GC {
      constructor(CC, FC, zC, wC, cC) {
        super(CC, zC, wC), this.translate = FC, this.requestOpen = cC, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = CC => CC, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), IC.d), this.emit(), this.requestOpen()))
        }, this.selectPage = CC => {
          this.pages.some((FC => FC.reachLogIslandId === CC)) && (this.selected = CC, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        if (this.received = !0, "status" === CC.reachLogMessageKind) return !0 === CC.reachLogNews && this.markNews(), this.serverFresh = CC.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const FC = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== CC.reachLogMessageKind)
          if (this.pageViews = null, this.pages = DI(CC.reachLogPages, (CC => CC.reachLogFishFresh || this.heldFresh.has(CC.reachLogFishItem))), this.letGoShown = CC.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, FC) this.showPages();
          else {
            for (const CC of this.pages)
              for (const FC of CC.reachLogPageFish) FC.reachLogFishFresh && this.heldFresh.add(FC.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(CC, FC, zC) {
        this.translate = CC, this.pageViews = null, void 0 !== zC && (this.itemName = zC), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = DI(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var CC, FC, zC, IC;
        const wC = this.pages.find((CC => CC.reachLogPageFish.some((CC => CC.reachLogFishFresh))));
        if (void 0 !== wC) return wC.reachLogIslandId;
        if (null !== this.selected && this.pages.some((CC => CC.reachLogIslandId === this.selected))) return this.selected;
        return null !== (CC = null !== (FC = null === (zC = this.pages.filter((CC => CC.reachLogIslandAwake)).at(-1)) || void 0 === zC ? void 0 : zC.reachLogIslandId) && void 0 !== FC ? FC : null === (IC = this.pages[0]) || void 0 === IC ? void 0 : IC.reachLogIslandId) && void 0 !== CC ? CC : null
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
        return this.pages.map((CC => {
          var FC;
          return {
            id: CC.reachLogIslandId,
            name: this.translate(CC.reachLogIslandNameKey),
            awake: CC.reachLogIslandAwake,
            gold: CC.reachLogPageGold,
            caught: CC.reachLogPageFish.filter((CC => CC.reachLogFishCaught && !CC.reachLogFishVisitor)).length,
            total: CC.reachLogPageFish.filter((CC => !CC.reachLogFishVisitor)).length,
            fish: CC.reachLogPageFish.map((CC => {
              const FC = CC.reachLogFishBestKg;
              return {
                itemName: CC.reachLogFishItem,
                name: CC.reachLogFishCaught ? this.itemName(CC.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: CC.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / CC.reachLogFishChance))
                }),
                best: CC.reachLogFishCaught ? null === FC ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: FC.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: CC.reachLogFishMarks,
                ribbons: QI.map((FC => 0 !== (CC.reachLogFishRibbons & FC))),
                glimmer: 0 !== (8 & CC.reachLogFishRibbons),
                halo: 0 !== (32 & CC.reachLogFishRibbons),
                fresh: CC.reachLogFishFresh,
                visitor: CC.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (FC = CC.reachLogPageReturner) && void 0 !== FC ? FC : null)
          }
        }))
      }
      buildReturner(CC) {
        return null === CC ? null : {
          itemName: CC.reachLogReturnerFishItem,
          line: this.translate(CC.reachLogReturnerLineKey, {
            name: this.translate(CC.reachLogReturnerNameKey),
            trinket: this.translate(CC.reachLogReturnerTrinketKey)
          }),
          back: CC.reachLogReturnerBack
        }
      }
      receivePassagePhase(CC) {
        null !== this.passagePhase && this.passagePhase !== CC && (this.pagesCurrent = !1), this.passagePhase = CC
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const qI = "skyblockLampLightView";
    class dI {
      constructor(CC, FC, zC) {
        this.sp = CC, this.translate = FC, this.requestCommand = zC, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.zi = !1, this.getSnapshot = () => this.snapshot, this.setRelease = CC => {
          CC ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = CC => {
          this.send("buy", CC)
        }, this.socket = CC => {
          this.send("socket", null !== CC && void 0 !== CC ? CC : hC)
        }, this.wearTint = CC => {
          this.send("tint", null !== CC && void 0 !== CC ? CC : hC)
        }, this.setSituation = CC => {
          this.situation = CC, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        if (this.message = CC, null !== CC.lampLightShop && (this.shop = CC.lampLightShop), "open" === CC.lampLightKind && (this.refusalKey = null), "reply" === CC.lampLightKind) {
          var FC, zC;
          const cC = CC.lampLightReplyTag,
            gC = null !== cC && cC === (null === (FC = this.pendingOff) || void 0 === FC ? void 0 : FC.tag);
          var IC, wC;
          if (gC ? this.settleOff() : null !== cC && cC === (null === (zC = this.pending) || void 0 === zC ? void 0 : zC.tag) && this.settleReply(), this.refusalKey = CC.lampLightRefusalKey, null !== CC.lampLightBought && !gC) this.sparkle = {
            id: CC.lampLightBought,
            count: (null !== (IC = null === (wC = this.sparkle) || void 0 === wC ? void 0 : wC.count) && void 0 !== IC ? IC : 0) + 1
          }
        }
        CC.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === CC.lampLightKind && (this.lastGained = CC.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(CC) {
        CC !== this.atChair && (this.atChair = CC, CC && (this.refusalKey = null), this.emit())
      }
      setTranslator(CC, FC) {
        this.translate = CC, this.locale = null !== FC && void 0 !== FC ? FC : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.zi = !0
      }
      send(CC, FC) {
        var zC;
        null === this.pending && "ready" === (null === (zC = this.message) || void 0 === zC ? void 0 : zC.lampLightStatus) && this.atChair && (this.pending = this.request(CC, FC, (() => {
          this.pending = null
        })), this.emit())
      }
      request(CC, FC, zC) {
        const wC = ++this.lastTag,
          cC = setTimeout((() => {
            zC(), this.emit()
          }), IC.d);
        return this.requestCommand({
          lampLightVerb: CC,
          lampLightChoice: FC,
          lampLightCommandTag: wC
        }), {
          tag: wC,
          timeout: cC
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.zi || (this.snapshot = this.buildSnapshot(), this.sp(this.snapshot))
      }
      formatLight(CC) {
        return Math.floor(CC).toLocaleString(this.locale)
      }
      formatPercent(CC) {
        const FC = 100 * CC;
        return FC >= 10 ? Math.round(FC).toLocaleString(this.locale) : FC.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(CC, FC) {
        if ("bite" === CC) return this.translate("skyblockGame:lampLightBite", {
          seconds: (FC.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === CC) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(FC.lampLightRareChance)
        });
        if ("notice" === CC) return null === FC.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(FC.lampLightNoticeChance)
        });
        const zC = "meter" === CC ? FC.lampLightMeterCatches : FC.lampLightBloomCatches;
        return null === zC ? null : this.translate("meter" === CC ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(zC))
        })
      }
      oddsLines(CC, FC) {
        const zC = (CC, FC) => {
            var zC;
            return null !== (zC = {
              bite: FC.lampLightBiteMs,
              rare: FC.lampLightRareChance,
              meter: FC.lampLightMeterCatches,
              bloom: FC.lampLightBloomCatches,
              notice: FC.lampLightNoticeChance
            } [CC]) && void 0 !== zC ? zC : 0
          },
          IC = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          wC = [];
        for (const cC of ["bite", "rare", "meter", "bloom", "notice"]) {
          const gC = this.formatOdds(cC, CC),
            yC = this.formatOdds(cC, FC);
          if (null === gC || null === yC || "bite" !== cC && "rare" !== cC && gC === yC) continue;
          const kC = zC(cC, FC) - zC(cC, CC),
            GC = IC[cC] ? kC < 0 : kC > 0;
          wC.push({
            label: cC,
            before: gC,
            after: yC,
            tone: gC === yC ? "same" : GC ? "better" : "worse"
          })
        }
        return wC
      }
      charmView(CC, FC, zC) {
        const IC = CC.lampLightCharmId.charAt(0).toUpperCase() + CC.lampLightCharmId.slice(1),
          wC = "bloom" === this.situation;
        return {
          id: CC.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${IC}`),
          effect: this.translate(`skyblockGame:lampLightCharm${IC}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(CC.lampLightCharmCost)
          }),
          owned: CC.lampLightCharmOwned,
          affordable: zC >= CC.lampLightCharmCost,
          socketed: FC.lampLightSocketed === CC.lampLightCharmId,
          lines: this.oddsLines(wC ? FC.lampLightBareBloom : FC.lampLightBareOpen, wC ? CC.lampLightCharmBloom : CC.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var CC, FC, zC, IC;
        const wC = this.message,
          cC = "ready" === (null === wC || void 0 === wC ? void 0 : wC.lampLightStatus) ? this.shop : null,
          gC = null !== (CC = null === wC || void 0 === wC ? void 0 : wC.lampLightBalance) && void 0 !== CC ? CC : 0,
          yC = this.atChair,
          kC = "loading" === (null === wC || void 0 === wC ? void 0 : wC.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === wC || void 0 === wC ? void 0 : wC.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          GC = "ready" !== (null === wC || void 0 === wC ? void 0 : wC.lampLightStatus) || yC ? null !== (FC = this.refusalKey) && void 0 !== FC ? FC : kC : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== wC && "locked" !== wC.lampLightStatus,
          status: null !== (zC = null === wC || void 0 === wC ? void 0 : wC.lampLightStatus) && void 0 !== zC ? zC : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(gC)
          }),
          releasing: null !== (IC = null === wC || void 0 === wC ? void 0 : wC.lampLightReleasing) && void 0 !== IC && IC,
          gained: null === wC || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === wC || void 0 === wC ? void 0 : wC.lampLightStatus) && yC && null === this.pending,
          situation: this.situation,
          shop: null === cC ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: cC.lampLightOddsRod,
              island: this.translate(cC.lampLightIslandNameKey)
            }),
            heldRod: null !== cC.lampLightHeldRod,
            charms: cC.lampLightCharms.map((CC => this.charmView(CC, cC, gC))),
            tints: cC.lampLightTints.map((CC => {
              const FC = CC.lampLightTintId,
                [zC, IC, wC] = CC.lampLightTintColour;
              return {
                id: FC,
                name: this.translate(`skyblockGame:lampLightTint${FC.charAt(0).toUpperCase()}${FC.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(CC.lampLightTintCost)
                }),
                owned: CC.lampLightTintOwned,
                affordable: gC >= CC.lampLightTintCost,
                wearing: cC.lampLightTint === FC,
                colour: `rgb(${zC}, ${IC}, ${wC})`
              }
            })),
            wearingIslandColours: null === cC.lampLightTint
          },
          notice: null === GC ? null : this.translate(GC),
          sparkle: this.sparkle
        }
      }
    }
    const hI = "skyblockMagmawardView";
    class TI {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sp = CC, this.now = FC, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = sC.map((() => 0)), this.wornAt = sC.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Mn(CC) {
        var FC, zC;
        const IC = sC.map(((FC, zC) => !0 === CC.magmawardPiecesWorn[zC]));
        if (!IC.includes(!0)) return this.snapshot = null, void this.sp(null);
        const wC = this.now(),
          cC = this.snapshot;
        null === cC && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const gC = CC.magmawardFuelCarried,
          yC = !IC.includes(!1);
        let kC = null !== (FC = null === cC || void 0 === cC ? void 0 : cC.pulse) && void 0 !== FC ? FC : null,
          GC = null !== (zC = null === cC || void 0 === cC ? void 0 : cC.flare) && void 0 !== zC ? zC : null;
        CC.magmawardFuelBurned ? (kC = "burn", GC = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = wC, this.flareAt = wC) : null !== cC && gC > cC.fuel && (kC = "gain", this.pulseToken++, this.pulseAt = wC), yC && null !== cC && !cC.fullSet && (GC = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = wC, this.setLitAt = wC);
        const vC = sC.map(((CC, FC) => (IC[FC] && null !== cC && !cC.pieces[FC].worn && (this.wornTokens[FC]++, this.wornAt[FC] = wC), {
          itemName: CC,
          worn: IC[FC],
          wornToken: this.wornTokens[FC],
          justWorn: IC[FC] && this.isPlaying(this.wornAt[FC], wC)
        })));
        this.snapshot = {
          pieces: vC,
          wornCount: IC.filter(Boolean).length,
          fullSet: yC,
          fuel: gC,
          fuelState: gC <= 0 ? "empty" : gC <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, wC) ? kC : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, wC) ? GC : null,
          flareToken: this.flareToken,
          setLit: yC && this.isPlaying(this.setLitAt, wC),
          setLitToken: this.setLitToken
        }, this.sp(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.sp(null)
      }
      isPlaying(CC, FC) {
        return FC - CC < 1200
      }
    }
    const BI = "skyblockGlowtideView";
    class XI {
      constructor(CC) {
        this.sp = CC, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = CC => {
          this.arrow = CC, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Mn(CC) {
        this.bloom = CC.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.sp(null))
      }
      afterRender(CC, FC) {
        const zC = this.bloom;
        if (null === zC || null === CC) return;
        const IC = zC.glowtideBloomX - CC[0],
          wC = zC.glowtideBloomZ - CC[2],
          cC = Math.hypot(IC, wC),
          gC = this.snapshot,
          yC = null !== gC && void 0 !== gC && gC.inRange ? 1 : 0,
          kC = cC <= 12.5 + yC && CC[1] - zC.glowtideBloomY <= 10 + yC;
        !kC || null !== gC && void 0 !== gC && gC.inRange || this.inRangeToken++;
        const GC = {
          colour: zC.glowtideBloomColour,
          inRange: kC,
          distance: Math.round(cC),
          inRangeToken: this.inRangeToken
        };
        (null === gC || GC.colour !== gC.colour || GC.inRange !== gC.inRange || !kC && GC.distance !== gC.distance) && (this.snapshot = GC, this.sp(GC));
        const vC = nC.e.computeShortestRotation(FC, (0, nC.ub)([IC, 0, wC]));
        null === this.arrow || Math.abs(vC - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${vC}rad)`, this.arrowTurn = vC)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.sp(null)
      }
    }
    const mI = "skyblockGlowMeterView";
    class LI {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sp = CC, this.now = FC, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Mn(CC) {
        const FC = this.now(),
          {
            glowMeterFill: zC,
            glowMeterCapacity: IC
          } = CC,
          wC = zC >= IC,
          cC = this.snapshot;
        null !== cC && (wC && !cC.full && (this.fullToken++, this.fullAt = FC), cC.full && !wC ? (this.burstToken++, this.burstAt = FC) : zC > cC.fill && (this.gainToken++, this.gainAt = FC)), this.snapshot = {
          fill: zC,
          capacity: IC,
          ratio: Math.min(1, Math.max(0, zC / IC)),
          full: wC,
          rares: CC.glowMeterRares,
          ready: wC && this.isPlaying(this.fullAt, FC),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, FC),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, FC),
          gainToken: this.gainToken
        }, this.sp(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.sp(null)
      }
      isPlaying(CC, FC) {
        return FC - CC < 2e3
      }
    }
    const lI = "skyblockHushWaitView";
    class eI {
      constructor(CC) {
        this.sp = CC, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Mn(CC) {
        let {
          hushWaitMs: FC,
          hushWaitTotalMs: zC,
          hushWaitLines: IC
        } = CC;
        if (this.clearTimers(), this.token++, 0 === IC.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (FC <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: IC[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const wC = Math.max(null !== zC && void 0 !== zC ? zC : FC, FC),
          cC = wC - FC,
          gC = CC => wC * CC / IC.length,
          yC = CC => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: wC,
              elapsedMs: cC,
              line: IC[CC],
              lineIndex: CC
            })
          };
        let kC = 0;
        for (; kC + 1 < IC.length && gC(kC + 1) <= cC;) kC++;
        yC(kC);
        for (let GC = kC + 1; GC < IC.length; GC++) this.later(gC(GC) - cC, (() => {
          yC(GC)
        }));
        this.later(FC, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(CC) {
        this.snapshot = CC, this.sp(CC)
      }
      later(CC, FC) {
        this.timers.push(setTimeout(FC, CC))
      }
      clearTimers() {
        for (const CC of this.timers) clearTimeout(CC);
        this.timers = []
      }
    }
    const sI = "skyblockTideChartsView",
      jI = 36e5,
      KI = 864e5;

    function YI(CC, FC, zC) {
      const [IC, wC, cC, gC] = CC.tideChartArea, yC = Math.floor(FC), kC = Math.floor(zC);
      return yC >= IC && yC <= cC && kC >= wC && kC <= gC
    }

    function rI(CC, FC, zC) {
      const [IC, wC, cC, gC] = CC.tideChartWater;
      return KC(IC, wC, cC, gC, FC, zC)
    }

    function AI(CC, FC, zC) {
      const [IC, wC, cC, gC] = CC.tideChartWater;
      return YC(IC, wC, cC, gC, FC, zC, 2) ? rI(CC, FC, zC) : -1
    }

    function oI(CC, FC, zC) {
      const IC = CC.tideCharts;
      for (let wC = 0; wC < IC.length; wC++)
        if (YI(IC[wC], FC, zC)) return IC[wC];
      return null
    }

    function Cw(CC, FC, zC) {
      const IC = Math.max(0, FC - zC);
      return IC > KI ? CC("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(IC / KI))
      }) : IC > jI ? CC("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(IC / jI))
      }) : CC("skyblockGame:tideChartsTurnSoon")
    }
    class Fw extends GC {
      constructor(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(CC, zC, IC), this.translate = FC, this.now = wC, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Ii = CC => {
          this.picked = CC, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        const FC = this.message;
        if (null !== FC)
          for (const IC of CC.tideCharts) {
            var zC;
            const CC = FC.tideCharts.find((CC => CC.tideChartIsland === IC.tideChartIsland)),
              wC = IC.tideChartLit & ~(null !== (zC = null === CC || void 0 === CC ? void 0 : CC.tideChartLit) && void 0 !== zC ? zC : 0);
            void 0 !== CC && 0 !== wC && (this.pulse = {
              island: IC.tideChartIsland,
              cells: wC,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = CC, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(CC, FC) {
        var zC;
        const IC = null === this.message || Number.isNaN(CC) ? null : oI(this.message, CC, FC),
          wC = null !== (zC = null === IC || void 0 === IC ? void 0 : IC.tideChartIsland) && void 0 !== zC ? zC : null,
          cC = null === IC ? -1 : AI(IC, CC, FC);
        return (wC !== this.hereIsland || cC !== this.hereCell) && (this.hereIsland = wC, this.hereCell = cC, null !== wC && (this.lastIsland = wC), !0)
      }
      afterRender(CC) {
        if (null === this.message) return;
        this.lastX = null === CC ? Number.NaN : CC[0], this.lastZ = null === CC ? Number.NaN : CC[2];
        const FC = this.locate(this.lastX, this.lastZ),
          zC = this.expirePulses();
        (FC || zC || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const CC = this.now();
        return !(!this.open || CC - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = CC, Cw(this.translate, this.message.tideChartTurnsInMs, CC - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(CC, FC) {
        const zC = null === this.message ? null : oI(this.message, CC, FC);
        if (null === zC) return;
        const IC = rI(zC, CC, FC);
        0 === (zC.tideChartPreBlank & 1 << IC) && (this.cast = {
          island: zC.tideChartIsland,
          cell: IC,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const CC = this.now();
        let FC = !1;
        return 0 !== this.pulse.cells && CC - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, FC = !0), null !== this.cast && CC - this.cast.atMs >= 1500 && (this.cast = null, FC = !0), FC
      }
      setTranslator(CC) {
        this.translate = CC, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(CC, FC) {
        var zC;
        return null !== (zC = CC.tideCharts.find((CC => CC.tideChartIsland === FC))) && void 0 !== zC ? zC : null
      }
      describe(CC) {
        var FC, zC, IC;
        const wC = CC.tideChartIsland,
          cC = [];
        for (let MC = 0; MC < 25; MC++) {
          const FC = 1 << MC;
          0 !== (CC.tideChartLit & FC) ? cC.push("lit") : 0 !== (CC.tideChartClear & FC) ? cC.push("clear") : 0 !== (CC.tideChartPreBlank & FC) ? cC.push("shore") : cC.push("water")
        }
        const gC = rC(CC.tideChartLit),
          yC = CC.tideChartInkCount,
          kC = this.translate(CC.tideChartIslandNameKey),
          GC = this.translate("skyblockGame:tideChartsLit", {
            lit: String(gC),
            ink: String(yC)
          }),
          vC = null === CC.tideChartPictureNameKey ? null : this.translate(CC.tideChartPictureNameKey),
          pC = this.hereIsland === wC && -1 !== this.hereCell ? this.hereCell : null,
          nC = [`${kC}: ${GC}.`];
        if (null !== vC && nC.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: vC
          })), null !== pC) {
          const CC = Math.floor(pC / 5) + 1,
            FC = pC % 5 + 1;
          nC.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(CC),
            column: String(FC)
          }))
        }
        return {
          island: wC,
          islandName: kC,
          cells: cC,
          hereCell: pC,
          lit: gC,
          ink: yC,
          litText: GC,
          pictureName: vC,
          gridLabel: nC.join(" "),
          pulseCells: this.pulse.island === wC ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (FC = this.cast) || void 0 === FC ? void 0 : FC.island) === wC ? this.cast.cell : null,
          castToken: null !== (zC = null === (IC = this.cast) || void 0 === IC ? void 0 : IC.token) && void 0 !== zC ? zC : 0
        }
      }
      buildSnapshot() {
        var CC, FC, zC;
        const IC = this.message;
        if (null === IC || 0 === IC.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const wC = this.findChart(IC, this.hereIsland),
          cC = null !== (CC = null !== (FC = null !== (zC = this.findChart(IC, this.open ? this.picked : null)) && void 0 !== zC ? zC : wC) && void 0 !== FC ? FC : this.findChart(IC, this.lastIsland)) && void 0 !== CC ? CC : IC.tideCharts[0],
          gC = null === wC ? null : this.describe(wC);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: gC,
          card: cC === wC ? gC : this.describe(cC),
          turnsText: Cw(this.translate, IC.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(IC.tideChartBookCount)
          }),
          tabs: IC.tideCharts.map((CC => ({
            island: CC.tideChartIsland,
            name: this.translate(CC.tideChartIslandNameKey),
            selected: CC.tideChartIsland === cC.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const zw = "skyblockRegularsView",
      Iw = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      ww = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function gw(CC, FC) {
      return "given" === CC ? FC.given : "owed" === CC ? FC.owed : FC.goal
    }
    class yw extends GC {
      constructor(CC, FC, zC, IC) {
        super(CC, zC, IC), this.translate = FC, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = CC => CC, this.openIsland = CC => {
          this.selected = CC, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = CC => {
          this.selected = CC, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        this.message = CC, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const CC = this.openedFromReachLog;
        return this.openedFromReachLog = !1, CC
      }
      setTranslator(CC, FC, zC) {
        this.translate = CC, void 0 !== zC && (this.itemName = zC), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(CC, FC, zC) {
        return {
          text: this.translate(gw(CC, FC), zC),
          given: "given" === CC
        }
      }
      describeRegular(CC, FC) {
        const zC = this.translate,
          IC = null !== CC.regularKg,
          wC = CC.regularMeetings,
          cC = IC ? 0 === wC ? zC("skyblockGame:regularsNotMet") : 1 === wC ? zC("skyblockGame:regularsMeetingsOne") : zC("skyblockGame:regularsMeetings", {
            count: wC
          }) : "";
        return {
          id: CC.regularId,
          name: zC(CC.regularNameKey),
          line: zC(CC.regularLineKey),
          itemName: CC.regularFishItem,
          fishName: this.itemName(CC.regularFishItem),
          tagged: IC,
          size: null === CC.regularKg ? zC("skyblockGame:regularsNotTagged") : zC("skyblockGame:regularsSize", {
            kg: CC.regularKg.toFixed(1)
          }),
          meetings: cC,
          chance: zC("skyblockGame:regularsChance", {
            count: CC.regularOneInCasts
          }),
          resting: CC.regularRestingToday,
          gifts: [{
            text: zC("skyblockGame:regularsGiftFlare"),
            given: wC >= 3
          }, this.describeGift(CC.regularTintGift, Iw, {
            tint: zC(CC.regularTintNameKey)
          })],
          history: [...CC.regularHistory].reverse().map((CC => {
            const IC = CC.regularMeetingKg.toFixed(1),
              wC = FC - CC.regularMeetingDay;
            return wC <= 0 ? zC("skyblockGame:regularsToday", {
              kg: IC
            }) : zC("skyblockGame:regularsDaysAgo", {
              days: wC,
              kg: IC
            })
          }))
        }
      }
      describeIsland(CC, FC) {
        return {
          id: CC.regularsIslandId,
          name: this.translate(CC.regularsIslandNameKey),
          charm: this.describeGift(CC.regularsCharmGift, ww, {
            charm: this.translate(CC.regularsCharmNameKey)
          }),
          regulars: CC.regularsList.map((CC => this.describeRegular(CC, FC)))
        }
      }
      buildSnapshot() {
        var CC, FC, zC, IC;
        const wC = this.message;
        if (null === wC) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const cC = wC.regularsIslands.map((CC => this.describeIsland(CC, wC.regularsToday))),
          gC = null !== (CC = null !== (FC = null === (zC = cC.find((CC => CC.id === this.selected))) || void 0 === zC ? void 0 : zC.id) && void 0 !== FC ? FC : null === (IC = cC[0]) || void 0 === IC ? void 0 : IC.id) && void 0 !== CC ? CC : "";
        return {
          enabled: !0,
          open: this.open,
          selected: gC,
          islands: cC
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const kw = "skyblockHiddenWatersView";

    function Gw(CC) {
      const [FC, zC] = CC.hiddenWatersMapSize, IC = (CC, IC) => ({
        left: 1 - CC / FC,
        top: IC / zC
      }), wC = new Map;
      for (const [gC, yC] of CC.hiddenWatersGlimpses) {
        var cC;
        const CC = null !== (cC = wC.get(gC)) && void 0 !== cC ? cC : [];
        CC.push(yC), wC.set(gC, CC)
      }
      return {
        found: CC.hiddenWatersFound,
        total: CC.hiddenWatersTotal,
        aspect: zC / FC,
        pins: CC.hiddenWatersPins.map((CC => {
          let [FC, zC] = CC;
          return IC(FC, zC)
        })),
        islands: CC.hiddenWatersIslands.map((CC => {
          let [wC, cC, gC, yC] = CC;
          const {
            left: kC,
            top: GC
          } = IC(gC + 1, cC);
          return {
            left: kC,
            top: GC,
            width: (gC + 1 - wC) / FC,
            height: (yC + 1 - cC) / zC
          }
        })),
        glimpses: wC
      }
    }
    class vw {
      constructor(CC) {
        this.sp = CC, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Mn(CC) {
        this.snapshot = Gw(CC), this.sp(this.snapshot)
      }
    }
    const pw = "skyblockDialogueView";
    class nw extends GC {
      constructor(CC, FC, zC, IC, wC) {
        super(CC, zC, IC), this.translate = FC, this.requestDialogue = wC, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = CC => {
          this.selection = {
            kind: "quest",
            questId: CC
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = CC => {
          this.selection = {
            kind: "character",
            npcId: CC
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Mn(CC) {
        this.received = !0, this.scripts = CC.questDialogueScripts, this.speakers = new Map(CC.questDialogueSpeakers.map((CC => [CC.dialogueSpeakerId, CC]))), this.emit()
      }
      setTranslator(CC) {
        this.translate = CC, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var CC;
        const FC = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...FC,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const zC = this.selection;
        if ("quest" === zC.kind) {
          const CC = this.scripts.find((CC => CC.dialogueQuestId === zC.questId));
          return {
            ...FC,
            characters: [],
            questFocus: zC.questId,
            conversations: CC ? [this.conversation(CC)] : []
          }
        }
        const IC = [];
        for (let cC = this.scripts.length - 1; cC >= 0; cC--) {
          const CC = this.scripts[cC].dialogueLines;
          for (let FC = CC.length - 1; FC >= 0; FC--) IC.includes(CC[FC].dialogueSpeakerId) || IC.push(CC[FC].dialogueSpeakerId)
        }
        const wC = null !== zC.npcId && IC.includes(zC.npcId) ? zC.npcId : null !== (CC = IC[0]) && void 0 !== CC ? CC : null;
        return {
          ...FC,
          characters: IC.map((CC => {
            var FC, zC;
            return {
              id: CC,
              styling: null !== (FC = null === (zC = this.speakers.get(CC)) || void 0 === zC ? void 0 : zC.dialogueSpeakerStyling) && void 0 !== FC ? FC : CC,
              selected: CC === wC
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((CC => CC.dialogueLines.some((CC => CC.dialogueSpeakerId === wC)))).map((CC => this.conversation(CC))).reverse()
        }
      }
      conversation(CC) {
        let FC = null;
        return {
          questId: CC.dialogueQuestId,
          questName: this.translate(CC.dialogueQuestNameKey),
          completed: CC.dialogueQuestCompleted,
          lines: CC.dialogueLines.map(((CC, zC) => {
            var IC;
            const wC = CC.dialogueSpeakerId === FC || null === (IC = this.speakers.get(CC.dialogueSpeakerId)) || void 0 === IC ? void 0 : IC.dialogueSpeakerStyling;
            return FC = CC.dialogueSpeakerId, {
              key: zC,
              display: {
                line: {
                  translationKey: CC.dialogueLineKey,
                  params: this.params(CC.dialogueLineParams)
                },
                speakerName: wC,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(CC) {
        if (void 0 !== CC) return Object.fromEntries(Object.entries(CC).map((CC => {
          let [FC, zC] = CC;
          return [FC, "string" === typeof zC ? zC : this.translate(zC.translationKey)]
        })))
      }
    }
    var Mw = zC(450),
      Nw = zC(1631),
      iw = zC(119);
    const tw = "skyblockAutographsView";

    function Jw(CC) {
      const FC = Mw.k[CC];
      return {
        label: FC.chatTag.map((CC => CC.str)).join(""),
        icon: FC.icon,
        colour: FC.mainRGB
      }
    }
    class fw extends GC {
      constructor(CC) {
        let FC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = FC, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Mn(CC) {
        this.signatures = CC.autographSignatures, CC.autographOpen ? this.show() : this.emit()
      }
      setTranslator(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = FC, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var CC;
        const FC = null !== (CC = this.signatures) && void 0 !== CC ? CC : [],
          zC = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          IC = [...FC].sort(((CC, FC) => Number(null !== FC.autographRank) - Number(null !== CC.autographRank) || FC.autographSignedAtMs - CC.autographSignedAtMs)).map((CC => ({
            key: `${CC.autographSignedAtMs}|${CC.autographSignerName}`,
            name: (0, Nw.d)(CC.autographSignerName, !iw.featureFlags.canSeeRealPlayerNames),
            rank: null === CC.autographRank ? null : Jw(CC.autographRank),
            signedOn: zC.format(CC.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: IC,
          total: IC.length,
          rankTotal: IC.filter((CC => null !== CC.rank)).length
        }
      }
    }
    const Uw = "skyblockHudView",
      Sw = () => {},
      Pw = {
        getItem: () => null,
        setItem: Sw,
        removeItem: Sw
      };
    class Ww {
      constructor(CC) {
        let {
          translate: FC,
          translateWithIcons: zC,
          setMenuOpen: IC = Sw,
          dismissMenu: wC = () => {
            IC(!1)
          },
          publishSkills: cC = Sw,
          publishQuests: gC = Sw,
          publishQuestNotification: yC = Sw,
          publishDungeons: kC = Sw,
          publishCollections: GC = Sw,
          publishMap: vC = Sw,
          publishHud: nC = Sw,
          publishPortalTransit: MC = Sw,
          publishDailyReward: NC = Sw,
          publishMailbox: iC = Sw,
          publishQuestGraph: tC = Sw,
          publishForge: JC = Sw,
          publishSmuggler: fC = Sw,
          publishKeepersChair: UC = Sw,
          publishReachLog: SC = Sw,
          publishLampLight: PC = Sw,
          publishMagmaward: WC = Sw,
          publishGlowtide: VC = Sw,
          publishGlowMeter: aC = Sw,
          publishHushWait: HC = Sw,
          publishPassage: OC = Sw,
          publishTideCharts: bC = Sw,
          publishRegulars: xC = Sw,
          publishHiddenWaters: ZC = Sw,
          publishDialogue: EC = Sw,
          publishAutographs: QC = Sw,
          isLoadingScreenUp: DC = () => !1,
          onDailyRewardCoinLanded: uC = Sw,
          onDailyRewardStarted: qC = Sw,
          onDailyRewardFinished: dC = Sw,
          onDailyRewardItemLanded: hC = Sw,
          onMailboxStarted: TC = Sw,
          journeyStorage: BC = Pw,
          requestTracking: XC = Sw,
          requestTravel: mC = Sw,
          requestDungeonEnter: LC = Sw,
          requestQuestJump: lC = Sw,
          requestQuestArrive: eC = Sw,
          requestForge: sC = Sw,
          requestSmuggle: jC = Sw,
          requestKeepersChairAim: KC = Sw,
          requestReachLogOpen: YC = Sw,
          requestLampLight: rC = Sw,
          requestDialogue: AC = Sw
        } = CC;
        this.navigation = void 0, this.map = void 0, this.compass = new RC, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = CC => CC, this.close = () => {
          for (const CC of this.panels) CC.close()
        }, this.setMenuOpen = IC, this.publishHud = nC, this.portalTransit = new qz(MC, BC), this.magmaward = new TI(WC), this.glowtide = new XI(VC), this.glowMeter = new LI(aC), this.hushWait = new eI(HC), this.dailyReward = new Tz(NC, (() => DC() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (CC => {
          this.quests.setNotificationsHeld(CC)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), uC, qC, dC, hC);
        const oC = CC => {
          this.panels.some((CC => CC.isOpen())) || (CC ? wC() : this.setMenuOpen(!1))
        };
        this.skills = new Iz(cC, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), FC, void 0, void 0, oC), this.quests = new kz(gC, XC, FC, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, oC, yC), this.dungeons = new pz(kC, FC, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, oC, LC), this.collections = new Qz(GC, FC, (() => {
          this.beforePanelOpen(this.collections)
        }), oC), this.map = new pC(vC, mC, FC, (() => {
          this.beforePanelOpen(this.map)
        }), oC), this.questGraph = new Az(tC, FC, (() => {
          this.beforePanelOpen(this.questGraph)
        }), oC, lC, eC, BC), this.forge = new fI(JC, FC, (() => {
          this.beforePanelOpen(this.forge)
        }), oC, sC), this.smuggler = new PI(fC, FC, (() => {
          this.beforePanelOpen(this.smuggler)
        }), oC, jC), this.lampLight = new dI(PC, FC, rC), this.keepersChair = new bI(UC, FC, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (CC => {
          this.lampLight.onChairClosed(), oC(CC)
        }), KC), this.reachLog = new uI(SC, FC, (() => {
          this.beforePanelOpen(this.reachLog)
        }), oC, YC), this.passage = new RI(OC, FC, (() => {
          this.beforePanelOpen(this.passage)
        }), oC), this.tideCharts = new Fw(bC, FC, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), oC), this.regulars = new yw(xC, FC, (() => {
          this.beforePanelOpen(this.regulars)
        }), (CC => {
          this.regulars.takeReturnToReachLog() && !CC && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), oC(CC)
        })), this.hiddenWaters = new vw(ZC), this.dialogue = new nw(EC, FC, (() => {
          this.beforePanelOpen(this.dialogue)
        }), oC, AC), this.autographs = new fw(QC, (() => {
          this.beforePanelOpen(this.autographs)
        }), oC), this.mailbox = new ez(iC, (() => DC() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), TC), this.quests.translateWithIcons = null !== zC && void 0 !== zC ? zC : null, this.skills.onLevelUp = CC => {
          this.quests.notify(CC)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Fz(this.map, this.quests, this.compass, FC)
      }
      getHudSnapshot() {
        const CC = this.hudSnapshot,
          FC = this.dailyReward.getHeldCoins();
        return null === CC || FC <= 0 || !("hudPurseCoins" in CC) ? CC : {
          ...CC,
          hudPurseCoins: Math.max(0, CC.hudPurseCoins - FC)
        }
      }
      receiveHud(CC) {
        this.hudSnapshot = CC, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(CC) {
        this.setMenuOpen(!0);
        const FC = CC === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = CC;
        for (const zC of this.panels) zC === CC || FC && zC === this.reachLog || zC.close();
        this.openingPanel = null
      }
      setTranslator(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FC => this.resolveItemName(FC, CC);
        this.quests.translateWithIcons = null !== zC && void 0 !== zC ? zC : null, this.navigation.setTranslator(CC, FC), this.lampLight.setTranslator(CC, FC), this.mailbox.setItemName(IC);
        for (const wC of this.panels) wC.setTranslator(CC, FC, IC)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const CC of this.panels) CC.dispose()
      }
    }
    var Vw = zC(1420),
      aw = zC.n(Vw),
      Hw = zC(29),
      Rw = zC(43102),
      Ow = zC(7226),
      bw = zC(2925),
      xw = zC(2715),
      Zw = zC(10923),
      Ew = zC(1598),
      Qw = zC(1981),
      Dw = zC(2365);
    const uw = ".SkyblockQuestChecklist",
      qw = "data-tight",
      dw = "--steps-spare",
      hw = [null, "address", "clock"];

    function Tw(CC) {
      const FC = () => {
        var FC, zC;
        const IC = CC.querySelector(uw),
          wC = [...null !== (FC = null === IC || void 0 === IC ? void 0 : IC.querySelectorAll(".SkyblockQuestStep.active, .SkyblockQuestStep.ready")) && void 0 !== FC ? FC : []],
          cC = null !== (zC = null === IC || void 0 === IC ? void 0 : IC.querySelector(".SkyblockQuestStep.ready")) && void 0 !== zC ? zC : wC[0];
        if (CC.removeAttribute(qw), !IC) return;
        const gC = (FC, zC) => {
          IC.style.removeProperty(dw);
          const wC = hw.some((wC => (null !== wC && CC.setAttribute(qw, wC), zC.getBoundingClientRect().bottom - FC.getBoundingClientRect().top <= IC.clientHeight + 1))),
            cC = IC.getBoundingClientRect().top - IC.scrollTop,
            gC = zC.getBoundingClientRect().bottom - cC - IC.clientHeight,
            yC = CC => CC.getBoundingClientRect().top - cC,
            kC = [...IC.children].map(yC).filter((CC => CC >= gC)),
            GC = gC > Dw.e ? Math.min(yC(FC), ...kC) : 0,
            vC = Math.ceil(GC - (IC.scrollHeight - IC.clientHeight));
          return GC > 0 && vC > 0 && IC.style.setProperty(dw, `${vC}px`), IC.scrollTop = GC, wC
        };
        cC ? gC(wC[0], wC[wC.length - 1]) || gC(cC, wC[wC.length - 1]) : (IC.style.removeProperty(dw), IC.scrollTop = 0)
      };
      let zC = 0;
      const IC = new MutationObserver((() => {
          cancelAnimationFrame(zC), zC = requestAnimationFrame(FC)
        })),
        wC = new ResizeObserver(FC);
      return wC.observe(CC.parentElement), IC.observe(CC, {
        subtree: !0,
        childList: !0,
        characterData: !0,
        attributeFilter: ["class"]
      }), {
        layout: FC,
        clear: () => {
          IC.disconnect(), wC.disconnect(), cancelAnimationFrame(zC), CC.removeAttribute(qw);
          const FC = CC.querySelector(uw);
          null === FC || void 0 === FC || FC.style.removeProperty(dw), null === FC || void 0 === FC || FC.scrollTo(0, 0)
        }
      }
    }
    var Bw = zC(1449);
    const Xw = {
      leastRem: 14,
      leastWidthShare: .75,
      belowSelector: ".SkyblockMinimap",
      belowMenuIconsRem: 22
    };

    function mw(CC, FC) {
      if (null === CC || "function" !== typeof CC.animate) return;
      const zC = FC ? 1.35 : 1.15;
      CC.animate([{
        transform: "scale(1)"
      }, {
        transform: `scale(${zC})`
      }, {
        transform: "scale(1)"
      }], {
        duration: FC ? 320 : 160,
        easing: "ease-out"
      }), CC.classList.toggle("Receiving", !FC), FC && (CC.classList.remove("Shine"), CC.offsetWidth, CC.classList.add("Shine"))
    }

    function Lw(CC) {
      let {
        controller: FC,
        minimap: zC,
        children: IC
      } = CC;
      const wC = (0, Qw.g)(Uw, FC.getHudSnapshot()),
        [cC, gC] = (0, bC.useState)(FC.skills.getSnapshot().overallLevel);
      (0, Qw.d)(zz, (CC => {
        gC(CC.overallLevel)
      }));
      const yC = (0, bC.useRef)(null);
      (0, Qw.d)(hz, (CC => {
        mw(yC.current, CC)
      }));
      const {
        t: kC
      } = (0, Ew.D)(), {
        isTouchScreen: GC
      } = (0, Hw.q)(["isTouchScreen"]), [vC, pC] = (0, bC.useState)(null);
      return (0, Ow.y)(vC, ".SkyblockRightHud", ".SkyblockRightHud", Xw), (0, Ow.z)(vC, Tw), null !== wC || zC ? (0, Bw.jsx)(Rw.e, {
        placement: "topRight",
        children: (0, Bw.jsxs)("div", {
          className: aw()("SkyblockRightHud", {
            TouchScreen: GC
          }),
          children: [zC, null !== wC && (0, Bw.jsxs)("div", {
            ref: pC,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in wC ? (0, Bw.jsx)("div", {
              className: "SkyblockHudHelp",
              children: wC.hudHelpText
            }) : (0, Bw.jsxs)(Bw.Fragment, {
              children: [(0, Bw.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Bw.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Bw.jsx)("strong", {
                    style: {
                      color: nC.x.cyanUiText
                    },
                    children: kC(wC.hudZoneNameKey)
                  }), null !== cC && (0, Bw.jsx)("span", {
                    style: {
                      color: nC.x.goldUiText
                    },
                    children: kC("skyblockGame:level", {
                      level: (0, Zw.e)(cC)
                    })
                  })]
                }), (0, Bw.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: yC,
                  children: [(0, Bw.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Bw.jsx)(bw.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Zw.e)(wC.hudPurseCoins)]
                })]
              }), wC.hudClockText.length > 0 && (0, Bw.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Bw.jsx)(xw.d, {
                  text: wC.hudClockText
                })
              })]
            }), IC, "hudZoneNameKey" in wC && (0, Bw.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var lw = zC(66418);

    function ew(CC) {
      let {
        controller: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)();
      return (0, Bw.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: FC.display.mountPlayer,
        title: zC("skyblockGame:mapYouAreHere"),
        children: (0, Bw.jsx)(lw.c, {
          icon: "player"
        })
      })
    }
    const sw = zC(66634),
      jw = Object.fromEntries(sw.keys().map((CC => [CC.replace(/^\.\/(.*)\.png$/, "$1"), sw(CC)])));

    function Kw(CC, FC) {
      var zC;
      return null !== (zC = jw[CC]) && void 0 !== zC ? zC : jw[FC]
    }

    function Yw(CC, FC) {
      return [{
        id: 0,
        imageKey: CC,
        geometryKey: FC,
        phase: "shown"
      }]
    }

    function rw(CC, FC, zC) {
      const IC = CC[CC.length - 1];
      if (IC.imageKey === FC && IC.geometryKey === zC) return CC;
      const wC = {
        id: IC.id + 1,
        imageKey: FC,
        geometryKey: zC,
        phase: "entering"
      };
      return IC.geometryKey === zC ? [{
        ...IC,
        phase: "leaving"
      }, wC] : [wC]
    }

    function Aw(CC, FC) {
      return CC.flatMap((CC => CC.id !== FC ? [CC] : "leaving" === CC.phase ? [] : [{
        ...CC,
        phase: "shown"
      }]))
    }

    function ow(CC) {
      let {
        imageKey: FC,
        fallbackImageKey: zC,
        geometryKey: IC,
        alt: wC,
        className: cC
      } = CC;
      const [gC, yC] = (0, bC.useState)((() => Yw(FC, IC))), kC = rw(gC, FC, IC);
      return kC !== gC && yC(kC), (0, Bw.jsx)(Bw.Fragment, {
        children: kC.map((CC => (0, Bw.jsx)("img", {
          className: aw()("SkyblockMapTerrainImage", cC, {
            Entering: "entering" === CC.phase,
            Leaving: "leaving" === CC.phase
          }),
          src: Kw(CC.imageKey, zC),
          alt: "leaving" === CC.phase ? "" : wC,
          onAnimationEnd: () => {
            yC((FC => Aw(FC, CC.id)))
          }
        }, CC.id)))
      })
    }
    var Cc = zC(7836),
      Fc = zC(1992);

    function zc(CC) {
      if ("Tab" !== CC.key) return;
      const FC = Array.from(CC.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        zC = FC.indexOf(document.activeElement);
      var IC;
      if (CC.shiftKey && zC <= 0) CC.preventDefault(), null === (IC = FC.at(-1)) || void 0 === IC || IC.focus();
      else if (!CC.shiftKey && (-1 === zC || zC === FC.length - 1)) {
        var wC;
        CC.preventDefault(), null === (wC = FC[0]) || void 0 === wC || wC.focus()
      }
    }

    function Ic() {
      const CC = (0, bC.useRef)(null);
      return (0, bC.useCallback)((FC => {
        var zC;
        FC ? (CC.current = document.activeElement, FC.focus()) : null === (zC = CC.current) || void 0 === zC || zC.focus()
      }), [])
    }

    function wc(CC) {
      let {
        percent: FC,
        label: zC,
        levelUpToken: IC,
        colour: wC
      } = CC;
      return (0, Bw.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": zC,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": FC,
        "aria-valuetext": zC,
        children: [(0, Bw.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${FC/100})`
          }
        }), null !== IC && void 0 !== IC && (0, Bw.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": wC
          }
        }, IC)]
      })
    }

    function cc(CC) {
      let {
        mount: FC
      } = CC;
      return (0, Bw.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: FC,
        hidden: !0,
        children: (0, Bw.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Bw.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Bw.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function gc(CC, FC, zC) {
      const IC = [],
        wC = [...CC].sort(((CC, FC) => Number(FC.portal) - Number(CC.portal) || CC.id.localeCompare(FC.id)));
      for (const cC of wC) {
        const CC = CC => Math.max(cC.width / 2, Math.min(FC - cC.width / 2, CC)),
          wC = CC => Math.max(cC.height / 2, Math.min(zC - cC.height / 2, CC)),
          gC = [CC(cC.x)],
          yC = [wC(cC.y)];
        for (const FC of IC) gC.push(CC(FC.x - (FC.width + cC.width) / 2 - 4), CC(FC.x + (FC.width + cC.width) / 2 + 4)), yC.push(wC(FC.y - (FC.height + cC.height) / 2 - 4), wC(FC.y + (FC.height + cC.height) / 2 + 4));
        let kC = {
            ...cC,
            x: gC[0],
            y: yC[0]
          },
          GC = 1 / 0,
          vC = 1 / 0;
        for (const FC of new Set(gC))
          for (const CC of new Set(yC)) {
            let zC = 0;
            for (const gC of IC) zC += Math.max(0, (cC.width + gC.width) / 2 + 4 - Math.abs(FC - gC.x)) * Math.max(0, (cC.height + gC.height) / 2 + 4 - Math.abs(CC - gC.y));
            const wC = (FC - cC.x) ** 2 + (CC - cC.y) ** 2;
            (zC < GC || zC === GC && wC < vC) && (kC = {
              ...cC,
              x: FC,
              y: CC
            }, GC = zC, vC = wC)
          }
        IC.push(kC)
      }
      return IC
    }

    function yc(CC, FC, zC, IC) {
      (0, bC.useLayoutEffect)((() => {
        const wC = CC.current;
        if (!zC || null === FC || void 0 === FC || !FC.local || !wC) return;
        const cC = Array.from(wC.querySelectorAll(".SkyblockMapNode")),
          gC = [...FC.points, ...FC.portals],
          yC = () => {
            const CC = wC.clientWidth,
              zC = wC.clientHeight,
              yC = cC.map(((wC, cC) => {
                const yC = gC[cC];
                return {
                  id: yC.id,
                  portal: cC >= FC.points.length,
                  x: yC.position[0] * CC / 100,
                  y: yC.position[1] * zC / 100,
                  width: wC.offsetWidth / IC,
                  height: wC.offsetHeight / IC
                }
              })),
              kC = new Map(gC.map(((CC, FC) => [CC.id, cC[FC]])));
            for (const FC of gc(yC, CC, zC)) {
              const CC = kC.get(FC.id);
              CC.style.left = `${FC.x}px`, CC.style.top = `${FC.y}px`
            }
          };
        yC();
        const kC = new ResizeObserver(yC);
        kC.observe(wC);
        for (const CC of cC) kC.observe(CC);
        return () => {
          kC.disconnect()
        }
      }), [CC, FC, zC, IC])
    }
    var kc = zC(66410),
      Gc = zC(66398);

    function vc(CC) {
      var FC, zC, IC, wC;
      let {
        controller: cC,
        navigation: gC
      } = CC;
      const yC = (0, Qw.g)(vC, cC.getSnapshot()),
        {
          t: kC
        } = (0, Ew.D)(),
        GC = Ic(),
        pC = yC.presentation,
        nC = (0, bC.useRef)(null),
        MC = (0, bC.useRef)(null),
        NC = Boolean(yC.open && (null === pC || void 0 === pC ? void 0 : pC.local) && pC.background),
        iC = (0, kc.e)(nC, NC, `${yC.open}|${yC.tab}|${null===pC||void 0===pC||null===(FC=pC.background)||void 0===FC?void 0:FC.geometryKey}`, null !== (zC = null === pC || void 0 === pC || null === (IC = pC.background) || void 0 === IC ? void 0 : IC.ratio) && void 0 !== zC ? zC : 2);
      if (yc(MC, pC, yC.open, iC.view.zoom), !pC || !yC.open) return null;
      const tC = pC.local ? pC.background : null,
        JC = {
          "--map-ratio": String(null !== (wC = null === tC || void 0 === tC ? void 0 : tC.ratio) && void 0 !== wC ? wC : 2),
          backgroundColor: null === tC || void 0 === tC ? void 0 : tC.colour
        },
        fC = {
          "--map-zoom": String(iC.view.zoom),
          transform: `translate(${100*iC.view.x}%, ${100*iC.view.y}%) scale(${iC.view.zoom})`
        };
      return (0, Bw.jsx)(Cc.e, {
        show: yC.open,
        close: cC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: GC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Bw.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockMapTitle",
                children: kC("skyblockGame:map")
              }), pC.minimap && (0, Bw.jsx)("p", {
                children: pC.minimap.caption
              })]
            }), (0, Bw.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((CC => (0, Bw.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": CC === yC.tab ? "true" : void 0,
                className: aw()({
                  Selected: CC === yC.tab
                }),
                "aria-pressed": CC === yC.tab,
                onClick: () => {
                  cC.selectTab(CC)
                },
                children: kC("local" === CC ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, CC)))
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              onClick: cC.dismiss
            })]
          }), (0, Bw.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, Bw.jsxs)("div", {
              ref: nC,
              className: aw()("SkyblockMapCanvas", {
                Local: pC.local,
                Overview: !pC.local,
                Zoomed: iC.view.zoom > 1
              }),
              style: JC,
              children: [(0, Bw.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: NC ? fC : void 0,
                children: (0, Bw.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: MC,
                  children: [tC && (0, Bw.jsx)(ow, {
                    className: "SkyblockMapTerrain",
                    imageKey: tC.imageKey,
                    fallbackImageKey: tC.fallbackImageKey,
                    geometryKey: tC.geometryKey,
                    alt: tC.label
                  }), pC.local && (0, Bw.jsx)(cc, {
                    mount: gC.display.mountMapSearchArea
                  }), !pC.local && (0, Bw.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: pC.connections.map((CC => (0, Bw.jsx)("line", {
                      className: aw()({
                        Explored: CC.explored
                      }),
                      x1: CC.start[0],
                      y1: CC.start[1],
                      x2: CC.end[0],
                      y2: CC.end[1]
                    }, CC.id)))
                  }), pC.points.map((CC => {
                    const FC = !pC.local && CC.thumbnail ? jw[CC.thumbnail] : void 0;
                    return (0, Bw.jsxs)("div", {
                      className: aw()("SkyblockMapNode", {
                        Current: CC.current
                      }),
                      style: {
                        left: `${CC.position[0]}%`,
                        top: `${CC.position[1]}%`
                      },
                      children: [(0, Bw.jsxs)(Fc.h, {
                        className: aw()("SkyblockMapPin", {
                          Unknown: !CC.visited,
                          Current: CC.current
                        }),
                        disabled: yC.pending,
                        onClick: () => {
                          cC.travel(CC.travelKind, CC.travelId)
                        },
                        children: [FC && (0, Bw.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: FC,
                          alt: ""
                        }), !FC && (0, Bw.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Bw.jsx)(lw.c, {
                            icon: CC.icon
                          })
                        }), (0, Bw.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: CC.name
                        })]
                      }), CC.current && (0, Bw.jsx)("span", {
                        className: aw()("SkyblockMapHereBadge", {
                          Above: CC.position[1] > 50
                        }),
                        children: kC("skyblockGame:mapYouAreHere")
                      })]
                    }, CC.id)
                  })), pC.portals.map((CC => (0, Bw.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${CC.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${CC.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Bw.jsxs)(Fc.h, {
                      className: "SkyblockMapPin",
                      disabled: yC.pending,
                      onClick: () => {
                        cC.travel(CC.travelKind, CC.travelId)
                      },
                      children: [(0, Bw.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: CC.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Bw.jsx)(lw.c, {
                          icon: CC.icon
                        })
                      }), (0, Bw.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: CC.name
                      })]
                    })
                  }, CC.id))), pC.local && (0, Bw.jsx)(ew, {
                    controller: gC
                  })]
                })
              }), NC && (0, Bw.jsx)(Gc.c, {
                zoom: iC,
                zoomInLabel: kC("skyblockGame:mapZoomIn"),
                zoomOutLabel: kC("skyblockGame:mapZoomOut")
              }), (0, Bw.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: yC.feedback
              })]
            })
          }), (0, Bw.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [pC.progress && (0, Bw.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Bw.jsx)("span", {
                children: pC.progress
              }), (0, Bw.jsx)(wc, {
                percent: pC.percent,
                label: pC.progress
              })]
            }), pC.noLandmarks && (0, Bw.jsx)("span", {
              children: kC("skyblockGame:mapNoLandmarks")
            }), pC.canTravel && (0, Bw.jsx)("span", {
              className: "SkyblockMapHint",
              children: kC("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function pc(CC) {
      let {
        view: FC,
        controller: zC,
        navigation: IC
      } = CC;
      const {
        t: wC
      } = (0, Ew.D)(), {
        isTouchScreen: cC
      } = (0, Hw.q)(["isTouchScreen"]);
      return (0, Bw.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": wC("skyblockGame:mapLocal"),
        children: [cC && (0, Bw.jsx)(Fc.h, {
          className: "SkyblockMinimapOpen",
          onClick: zC.showLocal,
          children: wC("skyblockGame:map")
        }), (0, Bw.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: FC.colour
          },
          children: [(0, Bw.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: IC.display.mountTerrain,
            style: {
              width: FC.width,
              height: FC.height
            },
            children: [(0, Bw.jsx)(ow, {
              imageKey: FC.imageKey,
              fallbackImageKey: FC.fallbackImageKey,
              geometryKey: FC.geometryKey,
              alt: FC.label
            }), (0, Bw.jsx)(cc, {
              mount: IC.display.mountMinimapSearchArea
            }), FC.markers.map((CC => (0, Bw.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${CC.position[0]}%`,
                top: `${CC.position[1]}%`,
                color: CC.colour
              },
              title: CC.name,
              children: (0, Bw.jsx)(lw.c, {
                icon: CC.icon
              })
            }, CC.id)))]
          }), (0, Bw.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: wC("skyblockGame:mapYouAreHere"),
            children: (0, Bw.jsx)(lw.c, {
              icon: "player"
            })
          })]
        }), (0, Bw.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: FC.caption
        })]
      })
    }

    function nc(CC) {
      let {
        controller: FC
      } = CC;
      return (0, Bw.jsxs)("div", {
        className: "SkyblockCompass",
        ref: FC.display.mountCompass,
        children: [(0, Bw.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Bw.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Bw.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Mc(CC) {
      let {
        controller: FC,
        surface: zC
      } = CC;
      const {
        t: IC
      } = (0, Ew.D)(), wC = (0, Qw.g)(zz, FC.getSnapshot()), cC = Ic();
      return wC.enabled ? (0, Bw.jsxs)(Bw.Fragment, {
        children: ["hud" === zC && (0, Bw.jsx)(Rw.e, {
          placement: "statBars",
          children: wC.hud && (0, Bw.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": wC.hud.colour
            },
            children: [(0, Bw.jsx)(wc, {
              percent: wC.hud.skill.percent,
              label: wC.hud.skill.xp,
              levelUpToken: wC.hud.levelUpToken,
              colour: wC.hud.colour
            }), (0, Bw.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Bw.jsxs)("span", {
                children: [wC.hud.skill.label, " \xb7 ", wC.hud.skill.level]
              }), (0, Bw.jsx)("span", {
                children: wC.hud.gain
              })]
            })]
          })
        }), "hud" === zC && (0, Bw.jsx)(Rw.e, {
          children: wC.hud && (0, Bw.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Bw.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Bw.jsx)("strong", {
                children: wC.hud.skill.label
              }), (0, Bw.jsx)("span", {
                children: wC.hud.gain
              })]
            }), (0, Bw.jsx)(wc, {
              percent: wC.hud.skill.percent,
              label: wC.hud.skill.xp,
              levelUpToken: wC.hud.levelUpToken,
              colour: wC.hud.colour
            }), (0, Bw.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Bw.jsx)("span", {
                children: wC.hud.skill.level
              }), (0, Bw.jsx)("span", {
                children: wC.hud.skill.xp
              })]
            })]
          })
        }), "menu" === zC && (0, Bw.jsx)(Cc.e, {
          show: wC.open,
          close: FC.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Bw.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: cC,
            onKeyDown: zc,
            children: [(0, Bw.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Bw.jsxs)("div", {
                children: [(0, Bw.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: IC("skyblockGame:skills")
                }), (0, Bw.jsx)("p", {
                  children: IC("skyblockGame:skillsIntro")
                })]
              }), (0, Bw.jsx)(Fc.m, {
                padIgnore: !0,
                onClick: FC.dismiss
              })]
            }), (0, Bw.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Bw.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: wC.skills.map((CC => (0, Bw.jsxs)(Fc.h, {
                  className: aw()("SkyblockSkillCard", {
                    Selected: CC.selected
                  }),
                  ariaPressed: CC.selected,
                  onClick: () => {
                    FC.select(CC.id)
                  },
                  children: [(0, Bw.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Bw.jsx)(bw.b, {
                      itemName: CC.icon,
                      amount: 0
                    })
                  }), (0, Bw.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Bw.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Bw.jsx)("strong", {
                        children: CC.label
                      }), (0, Bw.jsx)("span", {
                        children: CC.level
                      })]
                    }), (0, Bw.jsx)(wc, {
                      percent: CC.percent,
                      label: `${CC.label}: ${CC.xp}`
                    }), (0, Bw.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: CC.xp
                    })]
                  })]
                }, CC.id)))
              }), wC.detail && (0, Bw.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Bw.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Bw.jsx)(bw.b, {
                    itemName: wC.detail.icon,
                    amount: 0
                  })
                }), (0, Bw.jsx)("h3", {
                  children: wC.detail.label
                }), (0, Bw.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: wC.detail.level
                }), (0, Bw.jsx)("p", {
                  children: wC.detail.description
                }), (0, Bw.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Bw.jsx)("strong", {
                    children: IC("skyblockGame:currentBenefit")
                  }), (0, Bw.jsx)("span", {
                    children: wC.detail.benefit
                  })]
                }), (0, Bw.jsx)(wc, {
                  percent: wC.detail.percent,
                  label: wC.detail.xp
                }), (0, Bw.jsx)("p", {
                  children: wC.detail.xp
                }), (0, Bw.jsx)("h4", {
                  children: IC("skyblockGame:earnXp")
                }), (0, Bw.jsx)("ul", {
                  children: wC.detail.sources.map((CC => (0, Bw.jsx)("li", {
                    children: CC
                  }, CC)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Nc = zC(1889),
      ic = zC(8768),
      tc = zC(481);

    function Jc(CC) {
      let {
        item: FC
      } = CC;
      return (0, Bw.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Bw.jsx)(bw.b, {
          itemName: FC,
          amount: 0
        })
      })
    }

    function fc(CC) {
      let {
        name: FC,
        percent: zC,
        progress: IC
      } = CC;
      return (0, Bw.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Bw.jsx)(wc, {
          percent: zC,
          label: `${(0,tc.Gb)(FC)}: ${IC}`
        }), (0, Bw.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: IC
        })]
      })
    }

    function Uc(CC) {
      let {
        subquests: FC,
        showDescriptions: zC = !1
      } = CC;
      return (0, Bw.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: FC.map((CC => {
          const FC = zC && "completed" === CC.status,
            IC = (0, Bw.jsxs)("li", {
              className: aw()("SkyblockQuestStep", CC.status, {
                JustFinished: CC.justFinished,
                JustUnlocked: CC.justUnlocked
              }),
              tabIndex: FC ? 0 : void 0,
              children: [null !== CC.iconItem && (0, Bw.jsx)(Jc, {
                item: CC.iconItem
              }), null === CC.iconItem && (0, Bw.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === CC.status ? "\u2713" : "skipped" === CC.status ? "\u2212" : "\u25cb"
              }), (0, Bw.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Bw.jsx)("strong", {
                  children: (0, Bw.jsx)(ic.c, {
                    text: CC.name
                  })
                }), zC && !FC && (0, Bw.jsx)("span", {
                  children: (0, Bw.jsx)(ic.c, {
                    text: CC.description
                  })
                }), null !== CC.barPercent && (0, Bw.jsx)(fc, {
                  name: CC.name,
                  percent: CC.barPercent,
                  progress: CC.progress
                }), null === CC.barPercent && !FC && (0, Bw.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: CC.statusLabel
                })]
              })]
            }, CC.id);
          return FC ? (0, Bw.jsx)(Nc.g, {
            delayShow: 200,
            tooltipInner: (0, Bw.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Bw.jsx)("span", {
                children: (0, Bw.jsx)(ic.c, {
                  text: CC.description
                })
              }), (0, Bw.jsx)("strong", {
                children: CC.statusLabel
              })]
            }),
            children: IC
          }, CC.id) : IC
        }))
      })
    }

    function Sc(CC) {
      let {
        quest: FC,
        select: zC
      } = CC;
      const {
        t: IC
      } = (0, Ew.D)(), wC = FC.focusStep;
      return (0, Bw.jsxs)(Fc.h, {
        className: aw()("SkyblockQuestCard", {
          Selected: FC.selected,
          Tracked: FC.tracked
        }),
        onClick: () => {
          zC(FC.id)
        },
        children: [(0, Bw.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Bw.jsx)("strong", {
            children: (0, Bw.jsx)(ic.c, {
              text: FC.name
            })
          }), FC.tracked && (0, Bw.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: IC("skyblockGame:currentQuest")
          })]
        }), wC && (0, Bw.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== wC.iconItem && (0, Bw.jsx)(Jc, {
            item: wC.iconItem
          }), (0, Bw.jsx)(fc, {
            name: wC.name,
            percent: wC.barPercent,
            progress: wC.progress
          })]
        }), (0, Bw.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: FC.progress
        })]
      })
    }

    function Pc(CC) {
      let {
        controller: FC,
        surface: zC
      } = CC;
      const IC = (0, Qw.g)(gz, FC.getSnapshot()),
        {
          t: wC
        } = (0, Ew.D)(),
        cC = Ic();
      return IC.enabled ? (0, Bw.jsxs)(Bw.Fragment, {
        children: ["hud" === zC && (0, Bw.jsx)(Bw.Fragment, {
          children: IC.tracked && (0, Bw.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: cz,
            children: (0, Bw.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [IC.trackedStepPulse > 0 && (0, Bw.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, IC.trackedStepPulse), (0, Bw.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: wC("skyblockGame:currentQuest")
              }), (0, Bw.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Bw.jsx)("strong", {
                  children: (0, Bw.jsx)(ic.c, {
                    text: IC.tracked.name
                  })
                }), null !== IC.tracked.clock && (0, Bw.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: IC.tracked.clock
                })]
              }), (0, Bw.jsx)(Uc, {
                subquests: IC.tracked.subquests
              })]
            })
          })
        }), "menu" === zC && (0, Bw.jsx)(Cc.e, {
          show: IC.open,
          close: FC.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Bw.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: cC,
            onKeyDown: zc,
            children: [(0, Bw.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Bw.jsx)("div", {
                children: (0, Bw.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: wC("skyblockGame:quests")
                })
              }), (0, Bw.jsx)(Fc.m, {
                padIgnore: !0,
                onClick: FC.dismiss
              })]
            }), (0, Bw.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Bw.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Bw.jsx)("h3", {
                  children: wC("skyblockGame:current")
                }), 0 === IC.active.length && (0, Bw.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: wC("skyblockGame:noActiveQuests")
                }), IC.active.map((CC => (0, Bw.jsx)(Sc, {
                  quest: CC,
                  select: FC.select
                }, CC.id))), (0, Bw.jsx)("h3", {
                  children: (0, Bw.jsxs)("button", {
                    type: "button",
                    className: aw()("SkyblockQuestSectionToggle", {
                      Expanded: IC.completedExpanded
                    }),
                    "aria-expanded": IC.completedExpanded,
                    onClick: FC.toggleCompleted,
                    children: [(0, Bw.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), wC("skyblockGame:completed"), (0, Bw.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: IC.completed.length
                    })]
                  })
                }), IC.completedExpanded && 0 === IC.completed.length && (0, Bw.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: wC("skyblockGame:noCompletedQuests")
                }), IC.completedExpanded && IC.completed.map((CC => (0, Bw.jsx)(Sc, {
                  quest: CC,
                  select: FC.select
                }, CC.id)))]
              }), IC.detail && (0, Bw.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [IC.detail.completed && (0, Bw.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: wC("skyblockGame:completedQuest")
                }), (0, Bw.jsx)("h3", {
                  children: (0, Bw.jsx)(ic.c, {
                    text: IC.detail.name
                  })
                }), (0, Bw.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Bw.jsx)(ic.c, {
                    text: IC.detail.description
                  })
                }), (0, Bw.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [IC.detail.progress, null !== IC.detail.clock && (0, Bw.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: IC.detail.clock
                  })]
                }), (0, Bw.jsx)(Uc, {
                  subquests: IC.detail.subquests,
                  showDescriptions: !0
                }), IC.detail.tracked && (0, Bw.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: IC.detail.trackLabel
                }), !IC.detail.completed && !IC.detail.tracked && (0, Bw.jsx)(Fc.q, {
                  onClick: FC.trackSelected,
                  disabled: !IC.detail.canTrack,
                  children: IC.detail.trackLabel
                }), IC.detail.canViewDialogue && (0, Bw.jsx)(Fc.h, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: FC.viewDialogue,
                  children: wC("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Wc = zC(1918),
      Vc = zC(1858);

    function ac(CC, FC, zC, IC, wC) {
      const cC = CC => "linear" === wC ? CC : {
          iw: wC,
          point: CC
        },
        gC = {};
      for (const [yC, kC] of IC)
        for (const [FC, zC] of Object.entries(CC(yC, kC, cC))) gC[FC] ??= {
          timeline: []
        }, gC[FC].timeline.push(zC);
      return {
        Gw: FC,
        loop: zC,
        nw: gC
      }
    }
    const Hc = .547,
      Rc = .022,
      Oc = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      bc = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function xc(CC, FC, zC) {
      const {
        drop: IC = 0,
        shift: wC = 0,
        torso: cC = 0,
        nod: gC = 0,
        tilt: yC = 0,
        legs: kC = [0, 0],
        arms: GC = 0,
        spread: vC = 0
      } = FC, pC = Hc * Math.cos(cC) - Rc * Math.sin(cC), nC = Hc * Math.sin(cC) + Rc * Math.cos(cC), MC = zC([0, -IC, wC]);
      return {
        LowerBody: {
          timeFraction: CC,
          position: MC,
          rotation: zC([0, 0, 0])
        },
        UpperBody: {
          timeFraction: CC,
          position: MC,
          rotation: zC([cC, 0, yC])
        },
        HeadMesh: {
          timeFraction: CC,
          position: zC([0, pC - Hc - IC, nC - Rc + wC]),
          rotation: zC([cC + gC, 0, yC])
        },
        LegLeftMesh: {
          timeFraction: CC,
          rotation: zC([kC[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: CC,
          rotation: zC([kC[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: CC,
          rotation: zC([GC, 0, vC])
        },
        ArmRightMesh: {
          timeFraction: CC,
          rotation: zC([GC, 0, -vC])
        }
      }
    }

    function Zc(CC, FC, zC) {
      return ac(xc, CC, FC, zC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Ec(CC) {
      return "number" === typeof CC ? [CC, CC] : CC
    }

    function Qc(CC, FC, zC) {
      const {
        rise: IC = 0,
        shift: wC = 0,
        torso: cC = 0,
        twist: gC = 0,
        tilt: yC = 0,
        nod: kC = 0,
        cock: GC = 0,
        arms: vC = 0,
        spread: pC = 0
      } = FC, [nC, MC] = Ec(vC), [NC, iC] = Ec(pC);
      return {
        TorsoNode: {
          timeFraction: CC,
          position: zC([0, IC, wC]),
          rotation: zC([cC, gC, yC])
        },
        HeadMesh: {
          timeFraction: CC,
          rotation: zC([kC, 0, GC])
        },
        ArmLeftMesh: {
          timeFraction: CC,
          rotation: zC([nC, 0, NC])
        },
        ArmRightMesh: {
          timeFraction: CC,
          rotation: zC([MC, 0, -iC])
        }
      }
    }
    const Dc = [1.0625, -1, 0];

    function uc(CC) {
      return "number" === typeof CC ? [CC, CC] : CC
    }

    function qc(CC, FC) {
      const [zC, IC, wC] = [-Dc[0], Dc[1], -Dc[2]], cC = zC * Math.cos(FC) - IC * Math.sin(FC), gC = zC * Math.sin(FC) + IC * Math.cos(FC);
      return [cC - zC, -(gC * Math.cos(CC) - wC * Math.sin(CC) - IC), gC * Math.sin(CC) + wC * Math.cos(CC) - wC]
    }

    function dc(CC, FC, zC) {
      const {
        drop: IC = 0,
        shift: wC = 0,
        torso: cC = 0,
        tilt: gC = 0,
        nod: yC = 0,
        cock: kC = 0,
        legs: GC = [0, 0],
        arms: vC = 0,
        spread: pC = 0
      } = FC, [nC, MC] = uc(vC), [NC, iC] = uc(pC), tC = -cC, JC = -gC, [fC, UC, SC] = qc(tC, JC), PC = zC([0, -IC, wC]);
      return {
        TorsoNode: {
          timeFraction: CC,
          position: zC([fC, UC - IC, SC + wC]),
          rotation: zC([tC, 0, JC])
        },
        HeadMesh: {
          timeFraction: CC,
          rotation: zC([-yC, 0, -kC])
        },
        ArmLeftMesh: {
          timeFraction: CC,
          rotation: zC([-nC, 0, -NC])
        },
        ArmRightMesh: {
          timeFraction: CC,
          rotation: zC([-MC, 0, iC])
        },
        LegLeftMesh: {
          timeFraction: CC,
          position: PC,
          rotation: zC([-GC[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: CC,
          position: PC,
          rotation: zC([-GC[1], 0, 0])
        }
      }
    }
    var hc = zC(42926),
      Tc = zC(66167),
      Bc = zC(42922);

    function Xc(CC, FC, zC) {
      var IC, wC;
      const cC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return CC + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - CC) * zC
        },
        [gC, yC] = null !== (IC = CC.legs) && void 0 !== IC ? IC : [0, 0],
        [kC, GC] = null !== (wC = FC.legs) && void 0 !== wC ? wC : [0, 0];
      return {
        drop: cC(CC.drop, FC.drop),
        shift: cC(CC.shift, FC.shift),
        torso: cC(CC.torso, FC.torso),
        nod: cC(CC.nod, FC.nod),
        tilt: cC(CC.tilt, FC.tilt),
        legs: [cC(gC, kC), cC(yC, GC)],
        arms: cC(CC.arms, FC.arms),
        spread: cC(CC.spread, FC.spread)
      }
    }
    const mc = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Lc = Zc(4400, !0, [
        [0, mc],
        [.16, {
          ...mc,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, mc],
        [.44, {
          ...mc,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Xc(mc, Oc, .7)],
        [.66, Xc(mc, Oc, .78)],
        [.74, Xc(mc, bc, .65)],
        [.86, {
          ...mc,
          drop: .14
        }],
        [1, mc]
      ], "catmull-rom-spline"),
      lc = {
        ...mc,
        drop: .14,
        torso: .3,
        spread: .4
      },
      ec = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      sc = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      jc = {
        caveGolem: Lc,
        magmaGolem: Zc(3600, !0, [
          [0, lc],
          [.12, {
            ...lc,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...lc,
            tilt: -.08
          }],
          [.4, {
            ...lc,
            tilt: .06,
            drop: .11
          }],
          [.52, Xc(lc, Oc, .9)],
          [.62, Xc(lc, bc, .8)],
          [.7, Xc(lc, bc, .45)],
          [.78, Xc(lc, bc, .85)],
          [.9, {
            ...lc,
            drop: .17
          }],
          [1, lc]
        ], "catmull-rom-spline"),
        frostWraith: function(CC, FC, zC) {
          return ac(Qc, CC, FC, zC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, ec],
          [.14, {
            ...ec,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...ec,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...ec,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...ec,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...ec,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...ec,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...ec,
            rise: .16,
            tilt: -.04
          }],
          [1, ec]
        ], "catmull-rom-spline"),
        tikiTerror: function(CC, FC, zC) {
          return ac(dc, CC, FC, zC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, sc],
          [.16, {
            ...sc,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, sc],
          [.44, {
            ...sc,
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
            ...sc,
            drop: .1
          }],
          [1, sc]
        ], "catmull-rom-spline")
      },
      Kc = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Yc = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      rc = Object.fromEntries(Object.entries(jc).map((CC => {
        let [FC, zC] = CC;
        return [FC, (0, Bc.e)((0, hc.b)(zC), FC)]
      })));

    function Ac(CC) {
      var FC;
      const zC = (0, Tc.b)(CC).poseRig;
      return null !== (FC = Yc[CC]) && void 0 !== FC ? FC : void 0 === zC ? null : Kc[zC]
    }

    function oc(CC) {
      const FC = Ac(CC);
      return null === FC ? null : rc[FC]
    }

    function Cg(CC) {
      return {
        "--difficulty-colour": CC
      }
    }
    const Fg = (0, bC.lazy)((() => (0, Vc.b)(zC.e(297).then((() => zC(68679))), (CC => CC.MobPreview))));

    function zg(CC) {
      var FC, zC, IC;
      let {
        picker: wC,
        controller: cC
      } = CC;
      const {
        t: gC
      } = (0, Ew.D)(), yC = Ic(), {
        page: kC
      } = wC;
      return (0, Bw.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: yC,
        onKeyDown: CC => {
          "ArrowLeft" === CC.key ? (CC.preventDefault(), CC.stopPropagation(), cC.previous()) : "ArrowRight" === CC.key ? (CC.preventDefault(), CC.stopPropagation(), cC.next()) : zc(CC)
        },
        style: Cg(kC.colour),
        children: [(0, Bw.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Bw.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: wC.dungeonName
          }), (0, Bw.jsx)(Fc.m, {
            padIgnore: !0,
            onClick: cC.dismiss
          })]
        }), (0, Bw.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Bw.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Bw.jsx)(Fc.h, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !wC.canPrevious,
              onClick: cC.previous,
              children: (0, Bw.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Bw.jsx)(Wc.d, {
                  name: "angle-up"
                })
              })
            }), (0, Bw.jsxs)("div", {
              className: aw()("SkyblockBossPickerBoss", {
                Locked: !kC.unlocked
              }),
              children: [null !== kC.bossMobType && (0, Bw.jsx)(bC.Suspense, {
                fallback: (0, Bw.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Bw.jsx)(Fg, {
                  className: "SkyblockBossPickerModel",
                  mobType: kC.bossMobType,
                  variation: kC.bossMobVariation,
                  animation: null !== (FC = oc(kC.bossMobType)) && void 0 !== FC ? FC : void 0
                })
              }), null === kC.bossMobType && (0, Bw.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Bw.jsx)(Fc.h, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !wC.canNext,
              onClick: cC.next,
              children: (0, Bw.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Bw.jsx)(Wc.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Bw.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [kC.beaten && (0, Bw.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), kC.label]
            }), (0, Bw.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (zC = kC.bossName) && void 0 !== zC ? zC : "???"
            }), (0, Bw.jsxs)("span", {
              className: aw()("SkyblockBossPickerRecord", {
                Locked: null !== kC.lockedHint
              }),
              children: [null !== kC.lockedHintHighlight && (0, Bw.jsxs)(Bw.Fragment, {
                children: [kC.lockedHintHighlight.before, (0, Bw.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Cg(kC.lockedHintHighlight.colour),
                  children: [null !== kC.lockedHintHighlight.icon && (0, Bw.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Bw.jsx)(bw.b, {
                      itemName: kC.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), kC.lockedHintHighlight.name]
                }), kC.lockedHintHighlight.after]
              }), null === kC.lockedHintHighlight && (null !== (IC = kC.lockedHint) && void 0 !== IC ? IC : kC.summary)]
            })]
          }), (0, Bw.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: wC.pages.map((CC => (0, Bw.jsx)("span", {
              className: aw()("SkyblockBossPickerDot", {
                Current: CC.current,
                Locked: !CC.unlocked
              }),
              style: Cg(CC.colour)
            }, CC.difficulty)))
          }), (0, Bw.jsx)(Fc.w, {
            className: "SkyblockBossPickerFight",
            disabled: !kC.unlocked,
            onClick: cC.enter,
            children: gC("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function Ig(CC) {
      let {
        dungeon: FC,
        select: zC
      } = CC;
      return (0, Bw.jsxs)(Fc.h, {
        className: aw()("SkyblockDungeonCard", {
          Selected: FC.selected
        }),
        onClick: () => {
          zC(FC.id)
        },
        children: [(0, Bw.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Bw.jsx)("strong", {
            children: FC.name
          }), (0, Bw.jsx)("span", {
            children: FC.beatenSummary
          })]
        }), (0, Bw.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: FC.difficulties.map((CC => (0, Bw.jsxs)("span", {
            className: aw()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: CC.beaten
            }),
            style: Cg(CC.colour),
            title: CC.summary,
            children: [CC.beaten && (0, Bw.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), CC.label]
          }, CC.difficulty)))
        })]
      })
    }

    function wg(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(vz, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)(),
        wC = Ic();
      return zC.enabled ? (0, Bw.jsxs)(Cc.e, {
        show: zC.open,
        close: FC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [zC.picker && (0, Bw.jsx)(zg, {
          picker: zC.picker,
          controller: FC
        }), !zC.picker && (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: wC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: IC("skyblockGame:dungeons")
              }), (0, Bw.jsx)("p", {
                children: IC("skyblockGame:dungeonsIntro")
              })]
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              onClick: FC.dismiss
            })]
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Bw.jsx)("div", {
              className: "SkyblockDungeonList",
              children: zC.dungeons.map((CC => (0, Bw.jsx)(Ig, {
                dungeon: CC,
                select: FC.select
              }, CC.id)))
            }), zC.detail && (0, Bw.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Bw.jsx)("h3", {
                children: zC.detail.name
              }), (0, Bw.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: zC.detail.difficulties.map((CC => (0, Bw.jsxs)("li", {
                  className: aw()("SkyblockDungeonRecord", {
                    Beaten: CC.beaten
                  }),
                  children: [(0, Bw.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Cg(CC.colour),
                    children: [CC.beaten && (0, Bw.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), CC.label]
                  }), (0, Bw.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: CC.summary
                  })]
                }, CC.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function cg(CC) {
      let {
        collection: FC,
        select: zC
      } = CC;
      return (0, Bw.jsxs)(Fc.h, {
        className: aw()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: FC.selected,
          Locked: FC.locked
        }),
        ariaPressed: FC.selected,
        onClick: () => {
          zC(FC.id)
        },
        children: [(0, Bw.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Bw.jsx)(bw.b, {
            itemName: FC.icon,
            amount: 0
          })
        }), (0, Bw.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Bw.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Bw.jsx)("strong", {
              children: FC.name
            }), (0, Bw.jsx)("span", {
              children: FC.tier
            })]
          }), (0, Bw.jsx)(wc, {
            percent: FC.percent,
            label: `${FC.name}: ${FC.progress}`
          }), (0, Bw.jsx)("span", {
            className: "SkyblockSkillXp",
            children: FC.progress
          })]
        })]
      })
    }

    function gg(CC) {
      let {
        collection: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)();
      return (0, Bw.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Bw.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Bw.jsx)(bw.b, {
            itemName: FC.icon,
            amount: 0
          })
        }), (0, Bw.jsx)("h3", {
          children: FC.name
        }), (0, Bw.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: FC.tier
        }), (0, Bw.jsx)("p", {
          children: FC.locked ? zC("skyblockGame:collectionLocked") : FC.count
        }), null !== FC.nextReward && (0, Bw.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Bw.jsx)("strong", {
            children: zC("skyblockGame:collectionNextReward")
          }), (0, Bw.jsx)("span", {
            children: FC.nextReward
          })]
        }), (0, Bw.jsx)(wc, {
          percent: FC.percent,
          label: FC.progress
        }), (0, Bw.jsx)("p", {
          children: FC.progress
        })]
      })
    }

    function yg(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(Ez, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)(),
        wC = Ic();
      return zC.enabled ? (0, Bw.jsx)(Cc.e, {
        show: zC.open,
        close: FC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: wC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: IC("skyblockGame:collections")
              }), (0, Bw.jsxs)("p", {
                children: [IC("skyblockGame:collectionsIntro"), " ", zC.tiersUnlocked]
              })]
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              onClick: FC.dismiss
            })]
          }), (0, Bw.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: zC.categories.map((CC => (0, Bw.jsxs)(Fc.h, {
              className: aw()("SkyblockCollectionCategory", {
                Selected: CC.selected
              }),
              ariaPressed: CC.selected,
              padTabSelected: CC.selected,
              onClick: () => {
                FC.selectCategory(CC.id)
              },
              children: [(0, Bw.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Bw.jsx)(bw.b, {
                  itemName: CC.icon,
                  amount: 0
                })
              }), (0, Bw.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Bw.jsx)("strong", {
                  children: CC.label
                }), (0, Bw.jsx)("span", {
                  children: CC.tiers
                })]
              })]
            }, CC.id)))
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, Bw.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: zC.collections.map((CC => (0, Bw.jsx)(cg, {
                collection: CC,
                select: FC.select
              }, CC.id)))
            }), zC.detail && (0, Bw.jsx)(gg, {
              collection: zC.detail
            })]
          })]
        })
      }) : null
    }
    const kg = ["completed", "active", "available", "locked"],
      Gg = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function vg(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(sz, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)(),
        wC = Ic();
      return zC.enabled ? (0, Bw.jsx)(Cc.e, {
        show: zC.open,
        close: FC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: wC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: IC("skyblockDevQuests:title")
              }), (0, Bw.jsx)("p", {
                children: IC("skyblockDevQuests:intro")
              })]
            }), (0, Bw.jsx)(Fc.m, {
              onClick: FC.dismiss
            })]
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [kg.map((CC => (0, Bw.jsx)("span", {
              className: aw()("SkyblockQuestGraphLegendState", CC),
              children: IC(`skyblockDevQuests:state_${CC}`)
            }, CC))), Gg.map((CC => (0, Bw.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Bw.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Bw.jsx)("line", {
                  className: aw()("SkyblockQuestGraphEdge", CC),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), IC(`skyblockDevQuests:edge_${CC}`)]
            }, CC)))]
          }), (0, Bw.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Bw.jsxs)("div", {
              className: aw()("SkyblockQuestGraphCanvas", {
                Planning: zC.planning
              }),
              style: {
                width: zC.width,
                height: zC.height
              },
              children: [(0, Bw.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: zC.width,
                height: zC.height,
                "aria-hidden": "true",
                children: [(0, Bw.jsx)("defs", {
                  children: (0, Bw.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Bw.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), zC.edges.map((CC => (0, Bw.jsx)("path", {
                  className: aw()("SkyblockQuestGraphEdge", CC.kind, {
                    InPlan: CC.inPlan
                  }),
                  d: CC.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, CC.key)))]
              }), zC.nodes.map((CC => (0, Bw.jsxs)("button", {
                type: "button",
                className: aw()("SkyblockQuestGraphNode", CC.state, {
                  InPlan: CC.inPlan,
                  Hovered: CC.hovered
                }),
                style: {
                  left: CC.left,
                  top: CC.top,
                  width: 190,
                  height: 52
                },
                title: CC.id,
                onMouseEnter: () => {
                  FC.hover(CC.id)
                },
                onMouseLeave: () => {
                  FC.hover(null)
                },
                onFocus: () => {
                  FC.hover(CC.id)
                },
                onBlur: () => {
                  FC.hover(null)
                },
                onClick: () => {
                  FC.jump(CC.id)
                },
                children: [(0, Bw.jsx)("strong", {
                  children: CC.name
                }), (0, Bw.jsx)("span", {
                  children: CC.detail
                })]
              }, CC.id)))]
            })
          })]
        })
      }) : null
    }
    const pg = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      ng = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${yI}ms`,
        "--forge-duration": "2150ms"
      },
      Mg = Array.from({
        length: 18
      }, ((CC, FC) => ({
        "--ember-left": `${(4+92*(.618034*FC%1)).toFixed(1)}%`,
        "--ember-size": 3 + FC % 3 * 2 + "px",
        "--ember-drift": 14 * (FC % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*FC%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*FC%8).toFixed(2)}s`
      })));

    function Ng(CC) {
      if (CC.style.removeProperty("--part-size"), null === CC.parentElement || "wrap" === getComputedStyle(CC.parentElement).flexWrap) return;
      const FC = [...CC.children],
        zC = getComputedStyle(CC),
        IC = parseFloat(zC.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        wC = (CC.clientHeight - parseFloat(zC.rowGap) * (FC.length - 1)) / FC.length,
        cC = FC.map((CC => {
          const FC = getComputedStyle(CC),
            zC = CC.querySelector("h3"),
            cC = CC.querySelector(".SkyblockForgeParts");
          if (null === zC || null === cC) return IC;
          const gC = wC - parseFloat(FC.paddingTop) - parseFloat(FC.paddingBottom) - zC.offsetHeight - parseFloat(getComputedStyle(zC).marginBottom),
            yC = parseFloat(getComputedStyle(cC).columnGap),
            kC = cC.children.length;
          let GC = 0;
          for (let IC = 1; IC <= kC; IC++) {
            const CC = Math.ceil(kC / IC);
            GC = Math.max(GC, Math.min((cC.clientWidth - yC * (IC - 1)) / IC, (gC - yC * (CC - 1)) / CC))
          }
          return GC
        }));
      CC.style.setProperty("--part-size", `${Math.floor(Math.max(IC,Math.min(...cC)))}px`)
    }

    function ig() {
      const CC = (0, bC.useRef)(null),
        FC = (0, bC.useRef)(null);
      return (0, bC.useLayoutEffect)((() => {
        null !== CC.current && Ng(CC.current)
      })), (0, bC.useCallback)((zC => {
        var IC;
        null === (IC = FC.current) || void 0 === IC || IC.disconnect(), FC.current = null, CC.current = zC, null !== zC && (FC.current = new ResizeObserver((() => {
          Ng(zC)
        })), FC.current.observe(zC))
      }), [])
    }

    function tg(CC) {
      const FC = (0, bC.useRef)(null);
      return (0, bC.useLayoutEffect)((() => {
        const CC = FC.current;
        if (null !== CC) {
          CC.style.removeProperty("font-size");
          for (let FC = 1.7; FC > 1.1 && CC.scrollWidth > CC.clientWidth; FC -= .1) CC.style.fontSize = FC - .1 + "rem"
        }
      }), [CC]), (0, bC.useCallback)((CC => {
        FC.current = CC
      }), [])
    }

    function Jg(CC) {
      var FC, zC, IC, wC, cC;
      let {
        controller: gC
      } = CC;
      const yC = (0, Qw.g)(tI, gC.getSnapshot()),
        {
          t: kC
        } = (0, Ew.D)(),
        GC = Ic(),
        vC = ig(),
        pC = tg(null === (FC = yC.preview) || void 0 === FC ? void 0 : FC.name),
        MC = (0, bC.useRef)(null),
        NC = (0, bC.useRef)({}),
        iC = yC.forging,
        tC = null !== (zC = null === iC || void 0 === iC ? void 0 : iC.preview.tier) && void 0 !== zC ? zC : 0,
        JC = null !== (IC = null === iC || void 0 === iC ? void 0 : iC.preview.named) && void 0 !== IC && IC,
        fC = (0, bC.useMemo)((() => {
          return null === iC ? null : {
            flames: (CC = tC, FC = JC, Array.from({
              length: 26 + 6 * CC + (FC ? 20 : 0)
            }, ((CC, FC) => {
              const zC = FC < 6,
                IC = Math.random() * Math.PI * 2,
                wC = zC ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                cC = Math.cos(IC) * wC,
                gC = Math.sin(IC) * wC - 2 - 3 * Math.random(),
                yC = Math.random(),
                [kC, GC, vC] = zC ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : yC < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : yC < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [yC < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": kC,
                "--x0": `${(.15*cC).toFixed(2)}rem`,
                "--y0": `${(.15*gC).toFixed(2)}rem`,
                "--x": `${cC.toFixed(2)}rem`,
                "--y": `${gC.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${GC.toFixed(2)}rem`,
                "--duration": `${Math.round(vC)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: vI(tC, JC)
          };
          var CC, FC
        }), [null === iC || void 0 === iC ? void 0 : iC.id]);
      if (!yC.enabled) return null;
      const UC = yC.preview,
        SC = yC.arriving,
        PC = null !== SC && !SC.sameSword,
        WC = null !== UC && (0, Bw.jsx)(bw.b, {
          itemName: UC.baseSword,
          amount: 0,
          enchantmentTier: UC.enchantmentTier
        });
      return (0, Bw.jsx)(Cc.e, {
        show: yC.open,
        close: gC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: GC,
          onKeyDown: zc,
          children: [(0, Bw.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Mg.map(((CC, FC) => (0, Bw.jsx)("span", {
              style: CC
            }, FC)))
          }), (0, Bw.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: kC("skyblockGame:forgeTitle")
              }), (0, Bw.jsx)("p", {
                children: kC("skyblockGame:forgeIntro")
              })]
            }), (0, Bw.jsx)(Fc.m, {
              onClick: gC.dismiss
            })]
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Bw.jsx)("div", {
              ref: vC,
              className: aw()("SkyblockForgeSlots", {
                Locked: null !== iC
              }),
              children: yC.slots.map((CC => (0, Bw.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Bw.jsx)("h3", {
                  children: CC.label
                }), (0, Bw.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: CC.parts.map((FC => (0, Bw.jsx)("button", {
                    type: "button",
                    className: aw()("SkyblockForgePart", {
                      Selected: FC.selected,
                      Missing: FC.placeholder
                    }),
                    disabled: FC.placeholder,
                    title: FC.placeholder ? kC("skyblockGame:forgePickParts") : FC.itemName,
                    "aria-pressed": FC.selected,
                    onClick: () => {
                      gC.select(CC.kind, FC.material)
                    },
                    children: (0, Bw.jsx)(bw.b, {
                      itemName: FC.itemName,
                      amount: FC.owned
                    })
                  }, FC.material)))
                })]
              }, CC.kind)))
            }), (0, Bw.jsxs)("div", {
              className: aw()("SkyblockForgeAnvil", {
                Named: null === UC || void 0 === UC ? void 0 : UC.named
              }),
              style: {
                "--tier": null === UC ? "transparent" : nC.gb[UC.enchantmentTier]
              },
              children: [(0, Bw.jsxs)("div", {
                className: aw()("SkyblockForgeAltar", {
                  Forging: null !== iC
                }),
                style: null === iC ? void 0 : ng,
                children: [(0, Bw.jsxs)("div", {
                  className: aw()("SkyblockForgeMount", {
                    Arrive: null !== SC
                  }),
                  children: [null === UC && (0, Bw.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Bw.jsx)(bw.b, {
                      itemName: yC.unformedSword,
                      amount: 0
                    })
                  }), null !== UC && (0, Bw.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== UC && null === iC && (0, Bw.jsx)("div", {
                    ref: MC,
                    className: "SkyblockForgeFloat",
                    children: (0, Bw.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: WC
                    })
                  }), null !== UC && (0, Bw.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: GI.map(((CC, FC) => (0, Bw.jsx)("span", {
                      className: aw()({
                        Rune: "" !== CC.rune
                      }),
                      style: CC.style,
                      children: CC.rune
                    }, FC)))
                  }), null !== iC && null !== fC && (0, Bw.jsxs)(Bw.Fragment, {
                    children: [(0, Bw.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Bw.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: fC.flames.map(((CC, FC) => (0, Bw.jsx)("span", {
                        style: CC
                      }, FC)))
                    }), (0, Bw.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: NC.current,
                      children: (0, Bw.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: WC
                      })
                    }), (0, Bw.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Bw.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (tC >= 4 || JC) && (0, Bw.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Bw.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: fC.sparks.map(((CC, FC) => (0, Bw.jsx)("span", {
                        style: CC
                      }, FC)))
                    }), (0, Bw.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Bw.jsx)("p", {
                  className: aw()("SkyblockForgeStatus", null === (wC = yC.status) || void 0 === wC ? void 0 : wC.tone),
                  children: null === (cC = yC.status) || void 0 === cC ? void 0 : cC.text
                })]
              }), null === UC && (0, Bw.jsx)("p", {
                className: aw()("SkyblockForgeName Waiting", {
                  ArriveText: PC
                }),
                children: kC(yC.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== UC && (0, Bw.jsx)("h3", {
                ref: pC,
                className: aw()("SkyblockForgeName", {
                  ArriveText: PC
                }),
                title: UC.name,
                children: UC.name
              }), (null === UC || void 0 === UC ? void 0 : UC.named) && (0, Bw.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: kC("skyblockGame:forgeSecret")
              }), (0, Bw.jsxs)(Fc.w, {
                className: "SkyblockForgeButton",
                disabled: !yC.canForge,
                title: null === UC ? void 0 : kC("skyblockGame:forgeCoalOwned", {
                  owned: String(yC.coalOwned)
                }),
                onClick: () => {
                  NC.current = iI(MC.current), NI(), gC.forge(!(0, sF.b)())
                },
                children: [kC("skyblockGame:forgeButton"), null !== UC && (0, Bw.jsxs)("span", {
                  className: aw()("SkyblockForgeCost", {
                    Short: UC.coalShort
                  }),
                  children: [(0, Bw.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Bw.jsx)(bw.b, {
                      itemName: oz.d,
                      amount: 0
                    })
                  }), UC.coalCost]
                })]
              })]
            }), (0, Bw.jsxs)("div", {
              className: aw()("SkyblockForgeDetails", {
                Named: null === UC || void 0 === UC ? void 0 : UC.named
              }),
              children: [(0, Bw.jsx)("p", {
                className: aw()("SkyblockForgeLore", {
                  ArriveText: PC
                }),
                title: null === UC || void 0 === UC ? void 0 : UC.lore,
                children: null === UC || void 0 === UC ? void 0 : UC.lore
              }), (0, Bw.jsxs)("dl", {
                className: aw()("SkyblockForgeStats", {
                  ArriveText: PC
                }),
                children: [null === UC && pg.map((CC => (0, Bw.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Bw.jsx)("dt", {
                    children: kC(CC)
                  }), (0, Bw.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, CC))), null === UC || void 0 === UC ? void 0 : UC.stats.map((CC => (0, Bw.jsxs)("div", {
                  className: aw()("SkyblockForgeStat", {
                    Better: CC.better
                  }),
                  children: [(0, Bw.jsx)("dt", {
                    children: CC.label
                  }), (0, Bw.jsx)("dd", {
                    children: CC.value
                  })]
                }, CC.label)))]
              }), (0, Bw.jsx)("ul", {
                className: aw()("SkyblockForgeEffects", {
                  ArriveText: PC
                }),
                children: null === UC || void 0 === UC ? void 0 : UC.effects.map((CC => (0, Bw.jsx)("li", {
                  children: CC
                }, CC)))
              })]
            })]
          })]
        })
      })
    }
    var fg = zC(66447);

    function Ug(CC) {
      let {
        itemName: FC,
        amount: zC,
        owned: IC
      } = CC;
      return (0, Bw.jsxs)("span", {
        className: aw()("SmugglerPackPrice", {
          Short: zC > IC
        }),
        children: [(0, Bw.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Bw.jsx)(bw.b, {
            itemName: FC,
            amount: 0
          })
        }), (0, Bw.jsx)("span", {
          children: (0, Zw.e)(zC)
        })]
      })
    }

    function Sg(CC) {
      return CC.prices.every((CC => {
        let {
          amount: FC,
          owned: zC
        } = CC;
        return FC <= zC
      }))
    }

    function Pg(CC, FC) {
      return FC.justBought ? CC.justBought : FC.soldOut ? CC.soldOut : CC.buy
    }

    function Wg(CC) {
      let {
        keys: FC,
        deal: zC,
        pending: IC,
        boughtCount: wC,
        onBuy: cC
      } = CC;
      const {
        t: gC
      } = (0, Ew.D)(), yC = Sg(zC);
      return (0, Bw.jsxs)("div", {
        className: aw()("SmugglerPackPocket", {
          Bought: zC.justBought,
          Unaffordable: !yC,
          SoldOut: zC.soldOut && !zC.justBought
        }),
        children: [(0, Bw.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Bw.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Bw.jsx)(bw.b, {
            itemName: zC.itemName,
            amount: 0,
            enchantmentTier: zC.enchantmentTier
          }), zC.amount > 1 && (0, Bw.jsx)("span", {
            className: "SmugglerPackAmount",
            children: gC(FC.amount, {
              amount: zC.amount
            })
          })]
        }), (0, Bw.jsx)("h3", {
          children: zC.displayName
        }), (0, Bw.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Bw.jsx)("div", {
            className: "SmugglerPackPrices",
            children: zC.prices.map((CC => (0, Bw.jsx)(Ug, {
              ...CC
            }, CC.itemName)))
          }), (0, Bw.jsx)(Fc.h, {
            className: "SmugglerPackBuy",
            disabled: zC.soldOut || !yC || IC,
            onClick: () => {
              cC(zC.slot)
            },
            children: gC(Pg(FC, zC))
          })]
        })]
      }, zC.justBought ? wC : 0)
    }

    function Vg(CC) {
      let {
        keys: FC,
        open: zC,
        onDismiss: IC,
        wallet: wC,
        deals: cC,
        rotatesAtMs: gC,
        status: yC,
        pending: kC,
        boughtCount: GC,
        onBuy: vC,
        panelRef: pC,
        onKeyDown: nC
      } = CC;
      const {
        t: MC
      } = (0, Ew.D)(), NC = (0, fg.e)(FC, gC, zC);
      return (0, Bw.jsx)(Cc.e, {
        show: zC,
        close: IC,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: pC,
          onKeyDown: nC,
          children: [(0, Bw.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Bw.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Bw.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "smugglerPackTitle",
                children: MC(FC.title)
              }), (0, Bw.jsx)("p", {
                children: MC(FC.intro)
              })]
            }), (0, Bw.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Bw.jsx)("div", {
                className: "SmugglerPackWallet",
                children: wC.map((CC => {
                  let {
                    itemName: FC,
                    amount: zC
                  } = CC;
                  return (0, Bw.jsx)(Ug, {
                    itemName: FC,
                    amount: zC,
                    owned: zC
                  }, FC)
                }))
              }), (0, Bw.jsx)(Fc.m, {
                onClick: IC
              })]
            })]
          }), (0, Bw.jsx)("div", {
            className: "SmugglerPackPockets",
            children: cC.map((CC => (0, Bw.jsx)(Wg, {
              keys: FC,
              deal: CC,
              pending: kC,
              boughtCount: GC,
              onBuy: vC
            }, CC.slot)))
          }), (0, Bw.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Bw.jsx)("span", {
              className: "SmugglerPackRotates",
              children: NC
            }), null !== yC && (0, Bw.jsx)("span", {
              className: aw()("SmugglerPackStatus", yC.tone),
              children: yC.text
            })]
          })]
        })
      })
    }
    const ag = "Doom Rivet",
      Hg = "Doom Crest",
      Rg = {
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

    function Og(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(UI, FC.getSnapshot()),
        IC = Ic();
      return zC.enabled ? (0, Bw.jsx)(Vg, {
        keys: Rg,
        open: zC.open,
        onDismiss: FC.dismiss,
        wallet: [{
          itemName: ag,
          amount: zC.rivetsOwned
        }, {
          itemName: Hg,
          amount: zC.crestsOwned
        }],
        deals: zC.deals.map((CC => ({
          ...CC,
          prices: [{
            itemName: ag,
            amount: CC.rivets,
            owned: zC.rivetsOwned
          }, {
            itemName: Hg,
            amount: CC.crests,
            owned: zC.crestsOwned
          }].filter((CC => {
            let {
              amount: FC
            } = CC;
            return FC > 0
          }))
        }))),
        rotatesAtMs: zC.rotatesAtMs,
        status: zC.status,
        pending: zC.pending,
        boughtCount: zC.boughtCount,
        onBuy: FC.buy,
        panelRef: IC,
        onKeyDown: zc
      }) : null
    }

    function bg(CC) {
      let {
        phase: FC,
        className: zC
      } = CC;
      return (0, Bw.jsx)("span", {
        className: aw()("SkyblockMoon", `Moon-${FC}`, zC),
        "aria-hidden": "true"
      })
    }

    function xg(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(WI, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)();
      return zC.enabled ? (0, Bw.jsx)(Rw.e, {
        placement: "statBars",
        children: (0, Bw.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: aw()("SkyblockPassageChip", zC.open && "Open"),
          "aria-label": IC("skyblockGame:passageChipLabel", {
            phase: zC.phaseName
          }),
          title: IC("skyblockGame:passageChipLabel", {
            phase: zC.phaseName
          }),
          onMouseDown: CC => {
            CC.preventDefault()
          },
          onClick: FC.toggle,
          children: (0, Bw.jsx)(bg, {
            phase: zC.phase
          }, zC.phase)
        })
      }) : null
    }

    function Zg(CC) {
      let {
        fish: FC
      } = CC;
      return (0, Bw.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Bw.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Bw.jsx)(bw.b, {
            itemName: FC.itemName,
            amount: 0
          })
        }), (0, Bw.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: FC.displayName
          }), (0, Bw.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: FC.where
          })]
        })]
      })
    }

    function Eg(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(WI, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)(),
        wC = Ic();
      return zC.enabled ? (0, Bw.jsx)(Cc.e, {
        show: zC.open,
        close: FC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: wC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Bw.jsx)(bg, {
              phase: zC.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: IC("skyblockGame:passageTitle")
              }), (0, Bw.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: zC.phaseName
              })]
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              onClick: FC.dismiss
            })]
          }), (0, Bw.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: IC("skyblockGame:passageIntro")
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Bw.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Bw.jsx)("h3", {
                children: IC("skyblockGame:passageVisiting")
              }), (0, Bw.jsx)("ul", {
                className: "SkyblockPassageList",
                children: zC.visitors.map((CC => (0, Bw.jsx)(Zg, {
                  fish: CC
                }, CC.itemName)))
              })]
            }), (0, Bw.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== zC.resting && (0, Bw.jsxs)(Bw.Fragment, {
                children: [(0, Bw.jsx)("h3", {
                  children: IC("skyblockGame:passageResting")
                }), (0, Bw.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Bw.jsx)(Zg, {
                    fish: zC.resting
                  })
                })]
              }), (0, Bw.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Bw.jsx)(bg, {
                  phase: zC.nextPhase
                }), (0, Bw.jsx)("span", {
                  children: zC.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Qg() {
      return (0, Bw.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((CC => (0, Bw.jsx)("i", {
          style: {
            "--sparkle-index": CC
          }
        }, CC)))
      })
    }

    function Dg(CC) {
      var FC;
      let {
        charm: zC,
        view: IC,
        controller: wC
      } = CC;
      const {
        t: cC
      } = (0, Ew.D)(), gC = IC.shop, yC = (null === (FC = IC.sparkle) || void 0 === FC ? void 0 : FC.id) === zC.id;
      return (0, Bw.jsxs)("li", {
        className: aw()("SkyblockLampLightCharm", zC.owned && "Owned", zC.socketed && "Socketed"),
        children: [yC && (0, Bw.jsx)(Qg, {}, IC.sparkle.count), (0, Bw.jsx)("h4", {
          children: zC.name
        }), (0, Bw.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: zC.effect
        }), (0, Bw.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: zC.lines.map((CC => (0, Bw.jsxs)("li", {
            className: aw()("SkyblockLampLightOddsLine", "better" === CC.tone ? "Better" : "worse" === CC.tone ? "Worse" : "Same"),
            children: [(0, Bw.jsx)("span", {
              className: "Before",
              children: CC.before
            }), (0, Bw.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Bw.jsx)("span", {
              className: "After",
              children: CC.after
            })]
          }, CC.label)))
        }), (0, Bw.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: zC.owned ? zC.socketed ? (0, Bw.jsxs)(Bw.Fragment, {
            children: [(0, Bw.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: cC("skyblockGame:lampLightSocketed")
            }), (0, Bw.jsx)(Fc.bb, {
              disabled: !IC.canCommand,
              ariaLabel: cC("skyblockGame:lampLightRemoveLabel", {
                charm: zC.name
              }),
              onClick: () => {
                wC.socket(null)
              },
              children: cC("skyblockGame:lampLightRemove")
            })]
          }) : (0, Bw.jsx)(Fc.h, {
            disabled: !IC.canCommand || !gC.heldRod,
            ariaLabel: cC("skyblockGame:lampLightSocketLabel", {
              charm: zC.name
            }),
            onClick: () => {
              wC.socket(zC.id)
            },
            children: cC("skyblockGame:lampLightSocket")
          }) : (0, Bw.jsx)(Fc.h, {
            disabled: !IC.canCommand || !zC.affordable,
            ariaLabel: cC("skyblockGame:lampLightBuyLabel", {
              item: zC.name,
              cost: zC.cost
            }),
            onClick: () => {
              wC.buy(zC.id)
            },
            children: zC.cost
          })
        })]
      })
    }

    function ug(CC) {
      var FC;
      let {
        tint: zC,
        view: IC,
        controller: wC
      } = CC;
      const {
        t: cC
      } = (0, Ew.D)();
      return (0, Bw.jsxs)("li", {
        className: aw()("SkyblockLampLightTint", zC.wearing && "Wearing"),
        style: {
          "--tint-colour": zC.colour
        },
        children: [(null === (FC = IC.sparkle) || void 0 === FC ? void 0 : FC.id) === zC.id && (0, Bw.jsx)(Qg, {}, IC.sparkle.count), (0, Bw.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Bw.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: zC.name
        }), zC.wearing ? (0, Bw.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: cC("skyblockGame:lampLightWearing")
        }) : (0, Bw.jsx)(Fc.h, {
          disabled: !IC.canCommand || !zC.owned && !zC.affordable,
          ariaLabel: zC.owned ? cC("skyblockGame:lampLightWearLabel", {
            tint: zC.name
          }) : cC("skyblockGame:lampLightBuyLabel", {
            item: zC.name,
            cost: zC.cost
          }),
          onClick: () => {
            zC.owned ? wC.wearTint(zC.id) : wC.buy(zC.id)
          },
          children: zC.owned ? cC("skyblockGame:lampLightWear") : zC.cost
        })]
      })
    }

    function qg(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(qI, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)(),
        wC = zC.shop;
      return (0, Bw.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Bw.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: zC.balance
          }), (0, Bw.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": zC.releasing,
            className: aw()("SkyblockLampLightSwitch", zC.releasing && "On"),
            disabled: zC.releasing ? "ready" !== zC.status : !zC.canCommand,
            onClick: () => {
              FC.setRelease(!zC.releasing)
            },
            children: [(0, Bw.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Bw.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), IC("skyblockGame:lampLightRelease")]
          }), (0, Bw.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: IC("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== zC.notice && (0, Bw.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: zC.notice
        }), null !== wC && (0, Bw.jsxs)(Bw.Fragment, {
          children: [(0, Bw.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Bw.jsx)("h3", {
              children: IC("skyblockGame:lampLightCharms")
            }), (0, Bw.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: wC.oddsFor
            }), (0, Bw.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((CC => (0, Bw.jsx)("button", {
                type: "button",
                "aria-pressed": zC.situation === CC,
                className: aw()("SkyblockLampLightSituation", zC.situation === CC && "Selected"),
                onClick: () => {
                  FC.setSituation(CC)
                },
                children: IC("open" === CC ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, CC)))
            })]
          }), !wC.heldRod && (0, Bw.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: IC("skyblockGame:lampLightHoldRod")
          }), (0, Bw.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: wC.charms.map((CC => (0, Bw.jsx)(Dg, {
              charm: CC,
              view: zC,
              controller: FC
            }, CC.id)))
          }), (0, Bw.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Bw.jsx)("h3", {
              children: IC("skyblockGame:lampLightTints")
            })
          }), (0, Bw.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Bw.jsxs)("li", {
              className: aw()("SkyblockLampLightTint", "Islands", wC.wearingIslandColours && "Wearing"),
              children: [(0, Bw.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Bw.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: IC("skyblockGame:lampLightIslandColours")
              }), wC.wearingIslandColours ? (0, Bw.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: IC("skyblockGame:lampLightWearing")
              }) : (0, Bw.jsx)(Fc.h, {
                disabled: !zC.canCommand,
                ariaLabel: IC("skyblockGame:lampLightWearLabel", {
                  tint: IC("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  FC.wearTint(null)
                },
                children: IC("skyblockGame:lampLightWear")
              })]
            }), wC.tints.map((CC => (0, Bw.jsx)(ug, {
              tint: CC,
              view: zC,
              controller: FC
            }, CC.id)))]
          })]
        })]
      })
    }

    function dg(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(qI, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)();
      return zC.releasing ? (0, Bw.jsx)(Rw.e, {
        children: (0, Bw.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            FC.setRelease(!1)
          },
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Bw.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [IC("skyblockGame:lampLightReleasing"), " \xb7 ", zC.balance]
          }), (0, Bw.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: IC("skyblockGame:lampLightKeepCatches")
          }), null !== zC.gained && (0, Bw.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: zC.gained.text
          }, zC.gained.count)]
        })
      }) : null
    }

    function hg(CC) {
      let {
        island: FC,
        view: zC,
        aim: IC
      } = CC;
      const {
        t: wC
      } = (0, Ew.D)(), cC = FC.featuredFish;
      return (0, Bw.jsxs)("li", {
        className: aw()("SkyblockKeepersChairIsland", `Island-${FC.id}`, FC.favoured && "Aimed", !FC.relit && "Dark"),
        children: [(0, Bw.jsx)("h3", {
          children: FC.name
        }), FC.relit && null !== cC ? (0, Bw.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: wC("skyblockGame:keepersChairTideNotice")
          }), (0, Bw.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Bw.jsx)(bw.b, {
              itemName: cC.itemName,
              amount: 0
            })
          }), (0, Bw.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: cC.displayName
          })]
        }) : (0, Bw.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Bw.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: wC("skyblockGame:keepersChairDark")
          })
        }), FC.relit && (FC.favoured ? (0, Bw.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: wC("skyblockGame:keepersChairAimed")
        }) : (0, Bw.jsx)(Fc.h, {
          className: "SkyblockKeepersChairAim",
          disabled: !zC.canAim,
          ariaLabel: wC("skyblockGame:keepersChairAimLabel", {
            island: FC.name
          }),
          onClick: () => {
            IC(FC.id)
          },
          children: wC("skyblockGame:keepersChairAim")
        }))]
      }, FC.favoured ? zC.aimedCount : 0)
    }

    function Tg(CC) {
      let {
        controller: FC,
        lampLight: zC
      } = CC;
      const IC = (0, Qw.g)(OI, FC.getSnapshot()),
        wC = (0, Qw.g)(qI, zC.getSnapshot()),
        [cC, gC] = (0, bC.useState)("lamp"),
        {
          t: yC
        } = (0, Ew.D)(),
        kC = Ic();
      if (!IC.enabled) return null;
      const GC = "light" === cC && wC.enabled;
      return (0, Bw.jsx)(Cc.e, {
        show: IC.open,
        close: FC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: aw()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", GC && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: kC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: yC("skyblockGame:keepersChairTitle")
              }), (0, Bw.jsx)("p", {
                children: yC(GC ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              ariaLabel: yC("skyblockGame:keepersChairClose"),
              onClick: FC.dismiss
            })]
          }), wC.enabled && (0, Bw.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((CC => (0, Bw.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === CC === GC,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === CC === GC ? "true" : void 0,
              className: aw()("SkyblockKeepersChairTab", "light" === CC === GC && "Selected"),
              onClick: () => {
                gC(CC)
              },
              children: [yC("lamp" === CC ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === CC && (0, Bw.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: wC.balance
              })]
            }, CC)))
          }), (0, Bw.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: GC ? (0, Bw.jsx)(qg, {
              controller: zC
            }) : (0, Bw.jsx)(Bg, {
              view: IC,
              controller: FC
            })
          })]
        })
      })
    }

    function Bg(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, Ew.D)();
      return (0, Bw.jsxs)(Bw.Fragment, {
        children: [(0, Bw.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: FC.islands.map((CC => (0, Bw.jsx)(hg, {
            island: CC,
            view: FC,
            aim: zC.aim
          }, CC.id)))
        }), null !== FC.almanac && (0, Bw.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: IC("skyblockGame:passageTitle")
          }), (0, Bw.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Bw.jsx)(bg, {
              phase: FC.almanac.phase
            }), FC.almanac.phaseName]
          }), (0, Bw.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Bw.jsx)(bg, {
              phase: FC.almanac.nextPhase
            }), FC.almanac.next]
          })]
        }), (0, Bw.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: IC("skyblockGame:keepersChairFavour")
          }), FC.aimed && (0, Bw.jsx)(Fc.bb, {
            className: "SkyblockKeepersChairRest",
            disabled: !FC.canAim,
            onClick: () => {
              zC.aim(null)
            },
            children: IC("skyblockGame:keepersChairRest")
          })]
        }), null !== FC.status && (0, Bw.jsx)("p", {
          className: aw()("SkyblockKeepersChairStatus", "refused" === FC.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: FC.status.text
        })]
      })
    }

    function Xg(CC) {
      let {
        controller: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)(), IC = (0, Qw.g)(xI, FC.getSnapshot());
      if (!IC.enabled) return null;
      const wC = IC.freshCount > 0 ? zC("skyblockGame:reachLogOpenNews", {
        count: IC.freshCount
      }) : zC("skyblockGame:reachLogOpen");
      return (0, Bw.jsx)(Rw.e, {
        placement: "statBars",
        children: (0, Bw.jsxs)("button", {
          type: "button",
          className: aw()("SkyblockReachLogButton", IC.freshCount > 0 && "HasNews", IC.pending && "Pending"),
          "aria-label": wC,
          title: wC,
          onClick: FC.ask,
          children: [IC.news && (0, Bw.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${IC.newsToken}`), (0, Bw.jsx)("span", {
            className: aw()("SkyblockReachLogIcon", IC.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Bw.jsx)(bw.b, {
              itemName: EI,
              amount: 0
            })
          }, `icon:${IC.newsToken}`), IC.freshCount > 0 && (0, Bw.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: IC.freshCount
          })]
        })
      })
    }

    function mg(CC) {
      let {
        gift: FC
      } = CC;
      return (0, Bw.jsx)("li", {
        className: aw()("SkyblockRegularsGift", FC.given && "Given"),
        children: FC.text
      })
    }

    function Lg(CC) {
      let {
        regular: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)();
      return (0, Bw.jsxs)("li", {
        className: aw()("SkyblockRegularsCard", FC.tagged ? "Tagged" : "Untagged", FC.resting && "Resting"),
        children: [(0, Bw.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: FC.fishName,
            children: (0, Bw.jsx)(bw.b, {
              itemName: FC.itemName,
              amount: 0
            })
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Bw.jsx)("h3", {
              children: FC.name
            }), (0, Bw.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: FC.fishName
            })]
          })]
        }), (0, Bw.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: FC.line
        }), (0, Bw.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: FC.size
          }), FC.tagged && (0, Bw.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: FC.resting ? zC("skyblockGame:regularsResting") : FC.meetings
          })]
        }), (0, Bw.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: FC.chance
        }), (0, Bw.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: FC.gifts.map((CC => (0, Bw.jsx)(mg, {
            gift: CC
          }, CC.text)))
        }), FC.history.length > 0 && (0, Bw.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: FC.history.map(((CC, FC) => (0, Bw.jsx)("li", {
            children: CC
          }, FC)))
        })]
      })
    }

    function lg(CC) {
      let {
        controller: FC,
        island: zC
      } = CC;
      const {
        t: IC
      } = (0, Ew.D)(), wC = (0, Qw.g)(zw, FC.getSnapshot()), cC = wC.islands.find((CC => CC.id === zC));
      if (!wC.enabled || void 0 === cC) return null;
      const gC = IC("skyblockGame:regularsOpen");
      return (0, Bw.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": gC,
        title: gC,
        onClick: () => {
          FC.openIsland(zC)
        },
        children: [(0, Bw.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: IC("skyblockGame:regularsTitle")
        }), cC.regulars.map((CC => (0, Bw.jsx)("span", {
          className: aw()("SkyblockRegularsStripIcon", CC.tagged && "Tagged"),
          title: CC.name,
          children: (0, Bw.jsx)(bw.b, {
            itemName: CC.itemName,
            amount: 0
          })
        }, CC.id)))]
      })
    }

    function eg(CC) {
      var FC;
      let {
        controller: zC
      } = CC;
      const IC = (0, Qw.g)(zw, zC.getSnapshot()),
        {
          t: wC
        } = (0, Ew.D)(),
        cC = Ic();
      if (!IC.enabled) return null;
      const gC = null !== (FC = IC.islands.find((CC => CC.id === IC.selected))) && void 0 !== FC ? FC : null;
      return (0, Bw.jsx)(Cc.e, {
        show: IC.open,
        close: zC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: cC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: wC("skyblockGame:regularsTitle")
              }), (0, Bw.jsx)("p", {
                children: wC("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              onClick: zC.dismiss
            })]
          }), (0, Bw.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: IC.islands.map((CC => {
              const FC = CC.id === IC.selected;
              return (0, Bw.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": FC,
                "data-pad-tab": !0,
                "data-pad-selected": FC ? "true" : void 0,
                className: aw()("SkyblockReachLogTab", `Island-${CC.id}`, FC && "Selected", CC.charm.given && "GoldPage"),
                onClick: () => {
                  zC.selectIsland(CC.id)
                },
                children: (0, Bw.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: CC.name
                })
              }, CC.id)
            }))
          }), (0, Bw.jsxs)("div", {
            className: aw()("SkyblockRegularsPage", null !== gC && `Island-${gC.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, Bw.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: wC("skyblockGame:regularsHow")
            }), null !== gC && (0, Bw.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: gC.regulars.map((CC => (0, Bw.jsx)(Lg, {
                regular: CC
              }, CC.id)))
            })]
          }), null !== gC && (0, Bw.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Bw.jsx)("span", {
              className: aw()("SkyblockRegularsCharm", gC.charm.given && "Given"),
              children: gC.charm.text
            })
          })]
        })
      })
    }
    const sg = [{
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
      jg = Array.from({
        length: 6
      }, ((CC, FC) => ({
        "--x": `${(88*(.618034*FC%1)).toFixed(1)}%`,
        "--y": `${(10+37*FC%70).toFixed(1)}%`,
        "--size": 7 + FC % 3 * 3 + "rem",
        "--drift-x": 3 * (FC % 3 - 1) + "rem",
        "--drift-y": 2 * (FC % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + FC % 4 * 3 + "s",
        "--delay": 2.5 * -FC + "s"
      }))),
      Kg = Array.from({
        length: 14
      }, ((CC, FC) => ({
        "--left": `${(3+94*((.618034*FC+.3)%1)).toFixed(1)}%`,
        "--size": 4 + FC % 4 * 2 + "px",
        "--sway": FC % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*FC%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*FC%12).toFixed(2)}s`
      }))),
      Yg = (0, bC.memo)((function(CC) {
        let {
          island: FC
        } = CC;
        return (0, Bw.jsxs)("div", {
          className: aw()("SkyblockReachLogDepths", null !== FC && `Island-${FC}`),
          "aria-hidden": "true",
          children: [sg.map(((CC, FC) => (0, Bw.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: CC
          }, `shaft${FC}`))), jg.map(((CC, FC) => (0, Bw.jsx)("span", {
            className: aw()("SkyblockReachLogMote", FC % 2 === 1 && "Violet"),
            style: CC
          }, `mote${FC}`))), Kg.map(((CC, FC) => (0, Bw.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: CC
          }, `bubble${FC}`)))]
        })
      })),
      rg = 100;

    function Ag(CC) {
      return (0, Qw.g)(kw, CC.getSnapshot())
    }

    function og(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)();
      if (null === FC || 0 === FC.total) return null;
      const IC = rg * FC.aspect,
        wC = zC("skyblockGame:hiddenWatersCount", {
          found: FC.found,
          total: FC.total
        });
      return (0, Bw.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${zC("skyblockGame:hiddenWatersTitle")}: ${wC}`,
        children: [(0, Bw.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${IC}`,
          "aria-hidden": "true",
          children: [FC.islands.map(((CC, FC) => (0, Bw.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (CC.left + CC.width / 2) * rg,
            cy: (CC.top + CC.height / 2) * IC,
            rx: CC.width / 2 * rg,
            ry: CC.height / 2 * IC
          }, FC))), FC.pins.map(((CC, FC) => (0, Bw.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: CC.left * rg,
            cy: CC.top * IC,
            r: 13
          }, FC)))]
        }), (0, Bw.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: zC("skyblockGame:hiddenWatersTitle")
          }), (0, Bw.jsx)("span", {
            className: FC.found === FC.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: wC
          })]
        })]
      })
    }

    function Cy(CC) {
      let {
        view: FC,
        island: zC
      } = CC;
      const {
        t: IC
      } = (0, Ew.D)(), wC = null === FC || void 0 === FC ? void 0 : FC.glimpses.get(zC);
      return void 0 === wC || 0 === wC.length ? null : (0, Bw.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Bw.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: IC("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Bw.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: wC.map((CC => (0, Bw.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Bw.jsx)(bw.b, {
              itemName: CC,
              amount: 0
            })
          }, CC)))
        })]
      })
    }
    const Fy = ["Bronze", "Silver", "Gold"],
      zy = [{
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
      Iy = zy.slice(0, 2);

    function wy(CC) {
      return CC ? zy : Iy
    }

    function cy(CC) {
      let {
        fish: FC,
        letGoShown: zC
      } = CC;
      const {
        t: IC
      } = (0, Ew.D)();
      return (0, Bw.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Fy.map(((CC, zC) => {
          const wC = zC < FC.marks;
          return (0, Bw.jsx)("span", {
            className: aw()("SkyblockReachLogPip", CC, wC && "Earned", wC && FC.fresh && zC === FC.marks - 1 && "Newest"),
            title: IC(ZI[zC])
          }, CC)
        })), (0, Bw.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), wy(zC).map(((CC, zC) => (0, Bw.jsx)("span", {
          className: aw()("SkyblockReachLogRibbon", CC.className, !0 === FC.ribbons[zC] && "Earned"),
          title: IC(CC.titleKey)
        }, CC.className)))]
      })
    }

    function gy(CC) {
      let {
        letGoShown: FC,
        haloShown: zC
      } = CC;
      const {
        t: IC
      } = (0, Ew.D)();
      return (0, Bw.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Bw.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: IC("skyblockGame:reachLogMarks"),
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), IC("skyblockGame:reachLogLegendMarks")]
        }), wy(FC).map((CC => (0, Bw.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: IC(CC.titleKey),
          children: [(0, Bw.jsx)("span", {
            className: aw()("SkyblockReachLogRibbon", CC.className, "Earned")
          }), IC(CC.legendKey)]
        }, CC.className))), (0, Bw.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: IC("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), IC("skyblockGame:reachLogLegendGlimmer")]
        }), zC && (0, Bw.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: IC("skyblockGame:reachLogHaloTitle"),
          children: [(0, Bw.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), IC("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function yy(CC) {
      let {
        returner: FC
      } = CC;
      return (0, Bw.jsxs)("div", {
        className: aw()("SkyblockReachLogReturner", FC.back && "Back"),
        children: [(0, Bw.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Bw.jsx)(bw.b, {
            itemName: FC.itemName,
            amount: 0
          })
        }), (0, Bw.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: FC.line
        })]
      })
    }

    function ky(CC) {
      let {
        fish: FC,
        letGoShown: zC
      } = CC;
      const {
        t: IC
      } = (0, Ew.D)();
      return (0, Bw.jsxs)("li", {
        className: aw()("SkyblockReachLogCard", FC.caught ? "Caught" : "Unknown", FC.marks >= 3 && "GoldCard", FC.fresh && "Fresh", FC.visitor && "Visitor"),
        children: [FC.visitor && (0, Bw.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: IC("skyblockGame:reachLogVisitor")
        }), FC.fresh && Array.from({
          length: 4
        }, ((CC, FC) => (0, Bw.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, FC))), (0, Bw.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [FC.halo && (0, Bw.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: IC("skyblockGame:reachLogHaloTitle")
          }), (0, Bw.jsx)(bw.b, {
            itemName: FC.itemName,
            amount: 0
          }), FC.glimmer && (0, Bw.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: IC("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Bw.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: FC.name
        }), (0, Bw.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: FC.chance
        }), (0, Bw.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: FC.best
        }), (0, Bw.jsx)(cy, {
          fish: FC,
          letGoShown: zC
        })]
      })
    }

    function Gy(CC) {
      let {
        page: FC,
        letGoShown: zC,
        hiddenWaters: IC
      } = CC;
      const {
        t: wC
      } = (0, Ew.D)();
      return FC.awake ? (0, Bw.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: FC.fish.map((CC => (0, Bw.jsx)(ky, {
          fish: CC,
          letGoShown: zC
        }, CC.itemName)))
      }) : (0, Bw.jsxs)(Bw.Fragment, {
        children: [(0, Bw.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: wC("skyblockGame:reachLogAsleep")
        }), (0, Bw.jsx)(Cy, {
          view: IC,
          island: FC.id
        })]
      })
    }

    function vy(CC) {
      var FC, zC;
      let {
        controller: IC,
        regulars: wC,
        hiddenWaters: cC
      } = CC;
      const gC = (0, Qw.g)(xI, IC.getSnapshot()),
        yC = Ag(cC),
        kC = (0, Qw.g)(zw, wC.getSnapshot()),
        {
          t: GC
        } = (0, Ew.D)(),
        vC = Ic();
      if (!gC.enabled) return null;
      const pC = null !== (FC = gC.pages.find((CC => CC.id === gC.selected))) && void 0 !== FC ? FC : null;
      return (0, Bw.jsx)(Cc.e, {
        show: gC.open,
        close: IC.dismiss,
        togglePointerLock: !1,
        className: aw()("SkyblockSkillsOverlay", kC.open && "SkyblockReachLogUnderLedger"),
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: vC,
          onKeyDown: zc,
          children: [(0, Bw.jsx)(Yg, {
            island: null !== (zC = null === pC || void 0 === pC ? void 0 : pC.id) && void 0 !== zC ? zC : null
          }), (0, Bw.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: GC("skyblockGame:reachLogTitle")
              }), (0, Bw.jsx)("p", {
                children: GC("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Bw.jsx)(og, {
              view: yC
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              onClick: IC.dismiss
            })]
          }), (0, Bw.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: gC.pages.map((CC => {
              const FC = CC.id === gC.selected,
                zC = CC.fish.some((CC => CC.fresh));
              return (0, Bw.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": FC,
                "data-pad-tab": !0,
                "data-pad-selected": FC ? "true" : void 0,
                className: aw()("SkyblockReachLogTab", `Island-${CC.id}`, FC && "Selected", !CC.awake && "Asleep", CC.gold && "GoldPage", zC && "HasNews"),
                onClick: () => {
                  IC.selectPage(CC.id)
                },
                children: [(0, Bw.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: CC.name
                }), CC.awake && (0, Bw.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: GC("skyblockGame:reachLogCaughtCount", {
                    caught: CC.caught,
                    total: CC.total
                  })
                })]
              }, CC.id)
            }))
          }), (0, Bw.jsxs)("div", {
            className: aw()("SkyblockReachLogPage", null !== pC && `Island-${pC.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== pC && (0, Bw.jsx)(Gy, {
              page: pC,
              letGoShown: gC.letGoShown,
              hiddenWaters: yC
            }), !0 === (null === pC || void 0 === pC ? void 0 : pC.awake) && null !== pC.returner && (0, Bw.jsx)(yy, {
              returner: pC.returner
            }), !0 === (null === pC || void 0 === pC ? void 0 : pC.awake) && (0, Bw.jsx)(lg, {
              controller: wC,
              island: pC.id
            })]
          }), (0, Bw.jsx)("footer", {
            className: aw()("SkyblockReachLogFooter", null !== pC && `Island-${pC.id}`, !0 === (null === pC || void 0 === pC ? void 0 : pC.gold) && "GoldPage"),
            children: !0 === (null === pC || void 0 === pC ? void 0 : pC.gold) ? (0, Bw.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: GC("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Bw.jsxs)(Bw.Fragment, {
              children: [(0, Bw.jsx)(gy, {
                letGoShown: gC.letGoShown,
                haloShown: !0 === (null === pC || void 0 === pC ? void 0 : pC.fish.some((CC => CC.halo)))
              }), (0, Bw.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: GC("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var py = zC(8761);

    function ny(CC) {
      let {
        conversation: FC,
        completedLabel: zC
      } = CC;
      return (0, Bw.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Bw.jsxs)("header", {
          children: [(0, Bw.jsx)("h3", {
            children: FC.questName
          }), FC.completed && (0, Bw.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: zC
          })]
        }), FC.lines.map((CC => (0, Bw.jsx)(py.e, {
          display: CC.display
        }, CC.key)))]
      })
    }

    function My(CC) {
      let {
        controller: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)(), IC = (0, Qw.g)(pw, FC.getSnapshot()), wC = Ic();
      if (!IC.enabled) return null;
      const cC = !IC.loading && 0 === IC.conversations.length;
      return (0, Bw.jsx)(Cc.e, {
        show: IC.open,
        close: FC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: wC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: zC("skyblockDialogue:title")
              }), (0, Bw.jsx)("p", {
                children: zC("skyblockDialogue:intro")
              })]
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              onClick: FC.dismiss
            })]
          }), (0, Bw.jsxs)("div", {
            className: aw()("SkyblockDialogueBody", {
              SingleColumn: null !== IC.questFocus || 0 === IC.characters.length
            }),
            children: [null === IC.questFocus && IC.characters.length > 0 && (0, Bw.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: IC.characters.map((CC => (0, Bw.jsx)(Fc.h, {
                className: aw()("SkyblockDialogueCharacter", {
                  Selected: CC.selected
                }),
                onClick: () => {
                  FC.selectCharacter(CC.id)
                },
                children: (0, Bw.jsx)(xw.d, {
                  text: CC.styling
                })
              }, CC.id)))
            }), (0, Bw.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== IC.questFocus && (0, Bw.jsx)(Fc.h, {
                className: "SkyblockDialogueBack",
                onClick: FC.showCharacters,
                children: zC("skyblockDialogue:allCharacters")
              }), IC.loading && (0, Bw.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: zC("skyblockDialogue:loading")
              }), cC && (0, Bw.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: zC(null === IC.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), IC.conversations.map((CC => (0, Bw.jsx)(ny, {
                conversation: CC,
                completedLabel: IC.completedLabel
              }, CC.questId)))]
            })]
          })]
        })
      })
    }

    function Ny(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(tw, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)(),
        wC = Ic();
      return zC.enabled ? (0, Bw.jsx)(Cc.e, {
        show: zC.open,
        close: FC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: wC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: IC("skyblockGame:autographBook")
              }), (0, Bw.jsx)("p", {
                children: IC("skyblockGame:autographBookIntro")
              })]
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              onClick: FC.dismiss
            })]
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Bw.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Bw.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Bw.jsx)("strong", {
                  children: zC.total
                }), (0, Bw.jsx)("span", {
                  children: IC("skyblockGame:autographTotal")
                })]
              }), (0, Bw.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Bw.jsx)("strong", {
                  children: zC.rankTotal
                }), (0, Bw.jsx)("span", {
                  children: IC("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === zC.entries.length ? (0, Bw.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: IC("skyblockGame:autographBookEmpty")
            }) : (0, Bw.jsx)("ul", {
              className: "SkyblockAutographList",
              children: zC.entries.map((CC => (0, Bw.jsxs)("li", {
                className: aw()("SkyblockAutograph", {
                  Ranked: null !== CC.rank
                }),
                style: null === CC.rank ? void 0 : {
                  color: CC.rank.colour
                },
                children: [null !== CC.rank && (0, Bw.jsx)(Wc.d, {
                  className: "SkyblockAutographRankIcon",
                  name: CC.rank.icon,
                  kit: (0, Wc.h)(CC.rank.icon)
                }), (0, Bw.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Bw.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: CC.name
                  }), (0, Bw.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== CC.rank && (0, Bw.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: CC.rank.label
                    }), (0, Bw.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: CC.signedOn
                    })]
                  })]
                })]
              }, CC.key)))
            })]
          })]
        })
      }) : null
    }
    const iy = (0, bC.memo)((function(CC) {
        let {
          controller: FC
        } = CC;
        return (0, Bw.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: FC.display.mountWaypoint,
          children: [(0, Bw.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Bw.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Bw.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Bw.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Bw.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Bw.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      ty = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Jy(CC) {
      return "next" === CC.phase ? "\u2192" : ty[CC.kind]
    }
    const fy = (0, bC.memo)((function(CC) {
      let {
        controller: FC,
        display: zC
      } = CC;
      const IC = (0, Qw.g)(yz, FC.getNotificationSnapshot()),
        [wC, cC] = (0, bC.useState)(!1);
      return (0, Qw.d)("qteStateUpdated", (CC => {
        cC(CC.isActive)
      })), (0, Bw.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (wC ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [IC && (0, Bw.jsxs)("div", {
          className: `SkyblockQuestNotification ${IC.kind} ${IC.phase}`,
          style: {
            "--quest-notification-duration": `${IC.durationMs}ms`,
            ...IC.accent && {
              "--quest-notification-accent": IC.accent
            }
          },
          children: [(0, Bw.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (IC.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Bw.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Jy(IC)
            }), IC.iconItem && (0, Bw.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Bw.jsx)(bw.b, {
                itemName: IC.iconItem,
                amount: 0
              })
            })]
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Bw.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: IC.title
            }), (0, Bw.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Bw.jsx)(ic.c, {
                text: IC.name
              })
            }), IC.description && (0, Bw.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Bw.jsx)(ic.c, {
                text: IC.description
              })
            }), IC.reward && (0, Bw.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Bw.jsx)(ic.c, {
                text: IC.reward
              })
            })]
          })]
        }, IC.token), (null === IC || void 0 === IC ? void 0 : IC.waypointNameKey) && (0, Bw.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": IC.waypointNameKey,
          "data-notification-token": IC.token,
          ref: zC.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${IC.token}`)]
      })
    }));

    function Uy(CC) {
      const FC = parseInt(CC.replace("#", ""), 16);
      return `${FC>>16&255}, ${FC>>8&255}, ${255&FC}`
    }
    const Sy = (0, bC.memo)((function(CC) {
      let {
        controller: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)(), IC = (0, Qw.g)(Dz, FC.getSnapshot());
      if (!IC) return null;
      const wC = "arrival" === IC.phase;
      return (0, Bw.jsxs)("div", {
        className: aw()("SkyblockPortalTransit", {
          Departure: !wC,
          Arrival: wC
        }),
        style: {
          "--portal-rgb": Uy(IC.colour),
          "--portal-duration": `${IC.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Bw.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Bw.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            FC.finishArrival(IC.token)
          }
        }), (0, Bw.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Bw.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !wC && (0, Bw.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: zC("skyblockGame:portalTransitHeading")
          }), (0, Bw.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: zC(IC.zoneNameKey)
          })]
        })]
      }, IC.token)
    }));

    function Py(CC, FC) {
      const [zC, IC] = (0, bC.useState)((() => (0, sF.b)() ? CC : 0));
      return (0, bC.useEffect)((() => {
        if ((0, sF.b)()) return;
        const zC = performance.now();
        let wC = 0;
        const cC = gC => {
          const yC = Math.min(Math.max((gC - zC) / FC, 0), 1);
          IC(Math.round(CC * (1 - (1 - yC) ** 3))), yC < 1 && (wC = requestAnimationFrame(cC))
        };
        return wC = requestAnimationFrame(cC), () => {
          cancelAnimationFrame(wC)
        }
      }), [CC, FC]), zC
    }

    function Wy() {
      const CC = document.querySelector(".SkyblockHudCoins"),
        FC = null === CC || void 0 === CC ? void 0 : CC.getBoundingClientRect();
      return FC && FC.width > 0 ? {
        x: FC.left + Math.min(FC.width, 24) / 2,
        y: FC.top + FC.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Vy(CC) {
      return {
        x: CC.left + CC.width / 2,
        y: CC.top + CC.height / 2
      }
    }

    function ay() {
      var CC;
      const FC = null === (CC = document.querySelector(".HotBar")) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
      return FC && FC.width > 0 ? Vy(FC) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Hy(CC) {
      let {
        items: FC,
        origins: zC,
        target: IC
      } = CC;
      return (0, Bw.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: FC.map(((CC, FC) => {
          const wC = zC[FC];
          return (0, Bw.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${wC.x}px`,
              top: `${wC.y}px`,
              "--item-dx": IC.x - wC.x + "px",
              "--item-dy": IC.y - wC.y + "px",
              "--item-delay": 2e3 + 160 * FC + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Bw.jsx)(bw.b, {
              itemName: CC.dailyRewardItemName,
              amount: 0
            })
          }, CC.dailyRewardItemName)
        }))
      })
    }

    function Ry(CC, FC) {
      const zC = -Math.PI / 2 + 1.25 * (CC / (FC - 1) * 2 - 1),
        IC = 70 + CC % 3 * 22;
      return {
        x: Math.cos(zC) * IC,
        y: Math.sin(zC) * IC * .7
      }
    }

    function Oy(CC) {
      let {
        origin: FC,
        target: zC,
        count: IC
      } = CC;
      const wC = [];
      for (let cC = 0; cC < IC; cC++) {
        const CC = Ry(cC, IC);
        wC.push((0, Bw.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${FC.x}px`,
            top: `${FC.y}px`,
            "--coin-bx": `${CC.x}px`,
            "--coin-by": `${CC.y}px`,
            "--coin-dx": zC.x - FC.x + "px",
            "--coin-dy": zC.y - FC.y + "px",
            "--coin-delay": `${Bz(cC,IC)}ms`,
            "--coin-flight": "650ms",
            "--coin-spin": "420ms",
            "--coin-spins": mz(cC, IC)
          },
          children: (0, Bw.jsx)(bw.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, cC))
      }
      return (0, Bw.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: wC
      })
    }

    function by(CC) {
      let {
        day: FC
      } = CC;
      const zC = xC[FC - 1];
      return (0, Bw.jsxs)(Bw.Fragment, {
        children: [(0, Bw.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Bw.jsx)(bw.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Zw.e)(zC.dailyRewardCoins)]
        }), zC.dailyRewardItems.map((CC => (0, Bw.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Bw.jsx)(bw.b, {
            itemName: CC.dailyRewardItemName,
            amount: 0
          }), "\xd7", CC.dailyRewardItemAmount]
        }, CC.dailyRewardItemName)))]
      })
    }

    function xy(CC) {
      let {
        day: FC
      } = CC;
      const zC = EC(FC);
      return (0, Bw.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: xC.map(((CC, IC) => {
          const wC = IC + 1;
          return (0, Bw.jsxs)("li", {
            className: aw()("SkyblockDailyRewardTile", {
              Claimed: wC < FC && wC !== zC,
              Today: wC === FC,
              Tomorrow: wC === zC,
              Jackpot: wC === ZC
            }),
            children: [(0, Bw.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: wC
            }), (0, Bw.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Bw.jsx)(bw.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Zw.e)(CC.dailyRewardCoins)]
            }), CC.dailyRewardItems.map((CC => (0, Bw.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Bw.jsx)(bw.b, {
                itemName: CC.dailyRewardItemName,
                amount: 0
              }), "\xd7", CC.dailyRewardItemAmount]
            }, CC.dailyRewardItemName)))]
          }, wC)
        }))
      })
    }

    function Zy(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)(), IC = (0, bC.useRef)(null), wC = (0, bC.useRef)(null), [cC, gC] = (0, bC.useState)(null);
      (0, bC.useLayoutEffect)((() => {
        var CC;
        const FC = null === (CC = IC.current) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
        if (FC) {
          var zC, cC;
          const CC = Array.from(null !== (zC = null === (cC = wC.current) || void 0 === cC ? void 0 : cC.children) && void 0 !== zC ? zC : [], (CC => Vy(CC.getBoundingClientRect())));
          gC({
            origin: Vy(FC),
            target: Wy(),
            itemOrigins: CC,
            itemTarget: ay()
          })
        }
      }), []);
      const yC = EC(FC.day),
        kC = Py(FC.coins, 450);
      return (0, Bw.jsxs)("div", {
        className: aw()("SkyblockDailyReward", {
          Jackpot: FC.day === ZC
        }),
        style: {
          "--daily-duration": `${FC.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Bw.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Bw.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Bw.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Bw.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: zC("skyblockGame:dailyRewardTitle")
            }), (0, Bw.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: zC("skyblockGame:dailyRewardDay", {
                day: String(FC.day)
              })
            })]
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: IC,
            children: [(0, Bw.jsx)(bw.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Bw.jsxs)("span", {
              children: ["+", (0, Zw.e)(kC)]
            })]
          }), FC.items.length > 0 && (0, Bw.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: wC,
            children: FC.items.map((CC => (0, Bw.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Bw.jsx)(bw.b, {
                itemName: CC.dailyRewardItemName,
                amount: 0
              }), "\xd7", CC.dailyRewardItemAmount]
            }, CC.dailyRewardItemName)))
          }), (0, Bw.jsx)(xy, {
            day: FC.day
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [zC("skyblockGame:dailyRewardComeBack"), (0, Bw.jsx)(by, {
              day: yC
            })]
          })]
        }), null !== cC && (0, Bw.jsx)(Oy, {
          origin: cC.origin,
          target: cC.target,
          count: FC.flyingCoins
        }), null !== cC && cC.itemOrigins.length === FC.items.length && (0, Bw.jsx)(Hy, {
          items: FC.items,
          origins: cC.itemOrigins,
          target: cC.itemTarget
        })]
      })
    }
    const Ey = (0, bC.memo)((function(CC) {
        let {
          controller: FC
        } = CC;
        const zC = (0, Qw.g)(dz, FC.getSnapshot());
        return zC ? (0, Bw.jsx)(Zy, {
          view: zC
        }, zC.token) : null
      })),
      Qy = "Gold Coin";

    function Dy(CC) {
      return 650 + 220 * CC
    }

    function uy(CC) {
      return {
        "--letter-delay": `${Dy(CC)}ms`,
        "--letter-land": `${Dy(CC)+300}ms`
      }
    }

    function qy(CC) {
      let {
        letterCount: FC
      } = CC;
      return (0, Bw.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Bw.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Bw.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Bw.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: FC
        }, ((CC, FC) => (0, Bw.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: uy(FC),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, FC)))]
      })
    }

    function dy(CC) {
      var FC, zC, IC;
      let {
        letter: wC,
        index: cC
      } = CC;
      const {
        t: gC
      } = (0, Ew.D)(), yC = null !== (FC = null === (zC = wC.items[0]) || void 0 === zC ? void 0 : zC.itemName) && void 0 !== FC ? FC : Qy;
      return (0, Bw.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: uy(cC),
        children: [(0, Bw.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Bw.jsx)(bw.b, {
            itemName: yC,
            amount: 0
          })
        }), (0, Bw.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: gC(wC.reasonKey, null !== (IC = wC.reasonParams) && void 0 !== IC ? IC : void 0)
        }), (0, Bw.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [wC.coins > 0 && (0, Bw.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Bw.jsx)(bw.b, {
              itemName: Qy,
              amount: 0
            }), "+", (0, Zw.e)(wC.coins)]
          }), wC.items.map(((CC, FC) => (0, Bw.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Bw.jsx)(bw.b, {
              itemName: CC.itemName,
              amount: 0
            }), CC.label, " \xd7", CC.amount]
          }, FC)))]
        })]
      })
    }

    function hy(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)();
      return (0, Bw.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${FC.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Dy(FC.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Bw.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Bw.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Bw.jsx)(qy, {
              letterCount: FC.letters.length
            }), (0, Bw.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: zC("skyblockGame:mailboxTitle")
            })]
          }), (0, Bw.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: FC.letters.map(((CC, FC) => (0, Bw.jsx)(dy, {
              letter: CC,
              index: FC
            }, FC)))
          }), FC.more > 0 && (0, Bw.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: zC("skyblockGame:mailboxMore", {
              count: String(FC.more)
            })
          })]
        })
      })
    }
    const Ty = (0, bC.memo)((function(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(lz, FC.getSnapshot());
      return zC ? (0, Bw.jsx)(hy, {
        view: zC
      }, zC.token) : null
    }));

    function By(CC) {
      let {
        controller: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)(), IC = (0, Qw.g)(hI, FC.getSnapshot());
      if (null === IC) return null;
      const wC = IC.fullSet ? "empty" === IC.fuelState ? {
        text: zC("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: zC("skyblockGame:magmawardHudFullSet", {
          worn: String(IC.wornCount)
        }),
        tone: "partial"
      };
      return (0, Bw.jsx)(Rw.e, {
        placement: "statBars",
        children: (0, Bw.jsxs)("div", {
          className: aw()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${IC.fuelState}`, {
            "SkyblockMagmawardHud-partial": !IC.fullSet,
            "SkyblockMagmawardHud-armed": IC.fullSet && "empty" !== IC.fuelState
          }),
          children: [null !== IC.flare && (0, Bw.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${IC.flare}`
          }, `flare:${IC.flareToken}`), (0, Bw.jsx)("div", {
            className: aw()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: IC.setLit
            }),
            children: IC.pieces.map(((CC, FC) => (0, Bw.jsx)("div", {
              className: aw()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: CC.worn,
                SkyblockMagmawardPieceJustWorn: CC.justWorn
              }),
              children: (0, Bw.jsx)(bw.b, {
                itemName: CC.itemName,
                amount: 0
              })
            }, `${FC}:${CC.wornToken}`)))
          }, `pieces:${IC.setLitToken}`), (0, Bw.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Bw.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Bw.jsxs)("div", {
              className: aw()("SkyblockMagmawardFuelCounter", IC.pulse && `SkyblockMagmawardFuelCounter-${IC.pulse}`),
              children: [(0, Bw.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Bw.jsx)(bw.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Bw.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: IC.fuel
              })]
            }, `counter:${IC.pulseToken}`), "burn" === IC.pulse && (0, Bw.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${IC.pulseToken}`)]
          }), wC && (0, Bw.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${wC.tone} SmallTextBold`,
            children: wC.text
          })]
        })
      })
    }

    function Xy(CC) {
      let {
        controller: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, Ew.D)(), wC = (0, Qw.g)(BI, FC.getSnapshot());
      return null === wC ? null : (0, Bw.jsx)(Rw.e, {
        placement: "statBars",
        children: (0, Bw.jsxs)("div", {
          className: aw()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: wC.inRange
          }),
          style: {
            "--glowtide-colour": wC.colour
          },
          "aria-label": zC("skyblockGame:glowtideChipLabel"),
          children: [(0, Bw.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), wC.inRange ? (0, Bw.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: zC("skyblockGame:glowtideChipInRange")
          }, `call:${wC.inRangeToken}`) : (0, Bw.jsxs)(Bw.Fragment, {
            children: [(0, Bw.jsx)("div", {
              ref: FC.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Bw.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: zC("skyblockGame:waypointDistance", {
                distance: aC(wC.distance, IC.code)
              })
            })]
          })]
        })
      })
    }

    function my(CC) {
      let {
        controller: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)(), IC = (0, Qw.g)(mI, FC.getSnapshot());
      return null === IC ? null : (0, Bw.jsx)(Rw.e, {
        placement: "statBars",
        children: (0, Bw.jsxs)("div", {
          className: aw()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: IC.full
          }),
          "aria-label": zC("skyblockGame:glowMeterLabel", {
            fill: String(IC.fill),
            capacity: String(IC.capacity)
          }),
          children: [IC.burst && (0, Bw.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${IC.burstToken}`), (0, Bw.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Bw.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${IC.ratio})`
              }
            }), IC.gained && (0, Bw.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${IC.gainToken}`), IC.full && Array.from({
              length: 5
            }, ((CC, FC) => (0, Bw.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, FC)))]
          }), IC.full && IC.rares.map((CC => (0, Bw.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Bw.jsx)(bw.b, {
              itemName: CC,
              amount: 0
            })
          }, CC))), IC.ready && (0, Bw.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Bw.jsx)("span", {
              children: zC("skyblockGame:glowMeterReady")
            })
          }, `ready:${IC.fullToken}`)]
        })
      })
    }

    function Ly(CC) {
      let {
        controller: FC
      } = CC;
      const {
        t: zC
      } = (0, Ew.D)(), IC = (0, Qw.g)(lI, FC.getSnapshot());
      if (null === IC) return null;
      const wC = "waiting" === IC.phase,
        cC = {
          animationDuration: `${IC.waitMs}ms`,
          animationDelay: -IC.elapsedMs + "ms"
        },
        gC = wC ? void 0 : {
          animationDuration: `${IC.waitMs}ms`
        };
      return (0, Bw.jsxs)("div", {
        className: wC ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [wC && (0, Bw.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((CC, FC) => (0, Bw.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, FC))), (0, Bw.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: cC
          }), (0, Bw.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Bw.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Bw.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: cC
            })]
          }), (0, Bw.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Bw.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: gC,
          children: zC(IC.line)
        }, IC.lineIndex)]
      }, IC.token)
    }

    function ly(CC) {
      let {
        chart: FC,
        showHere: zC,
        className: IC
      } = CC;
      return (0, Bw.jsx)("div", {
        className: aw()("SkyblockTideChartGrid", IC, null !== FC.pictureName && "Complete"),
        "aria-hidden": "true",
        children: FC.cells.map(((CC, IC) => {
          const wC = 0 !== (FC.pulseCells & 1 << IC),
            cC = FC.castCell === IC;
          return (0, Bw.jsx)("span", {
            className: aw()("SkyblockTideChartCell", `Cell-${CC}`, wC && "Pulse", cC && "Cast", zC && FC.hereCell === IC && "Here")
          }, `${IC}:${wC?`p${FC.pulseToken}`:""}:${cC?`c${FC.castToken}`:""}`)
        }))
      })
    }

    function ey(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(sI, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)(),
        wC = zC.chip;
      if (!zC.enabled || null === wC) return null;
      const cC = IC("skyblockGame:tideChartsChipLabel", {
        island: wC.islandName,
        lit: String(wC.lit),
        ink: String(wC.ink)
      });
      return (0, Bw.jsx)(Rw.e, {
        placement: "statBars",
        children: (0, Bw.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: aw()("SkyblockTideChartsChip", zC.open && "Open", null !== wC.pictureName && "Complete"),
          "aria-label": cC,
          title: cC,
          onMouseDown: CC => {
            CC.preventDefault()
          },
          onClick: FC.toggle,
          children: [(0, Bw.jsx)(ly, {
            chart: wC,
            showHere: !1,
            className: "Mini"
          }), (0, Bw.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [wC.lit, "/", wC.ink]
          })]
        })
      })
    }

    function sy(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, Qw.g)(sI, FC.getSnapshot()),
        {
          t: IC
        } = (0, Ew.D)(),
        wC = Ic(),
        cC = zC.card;
      return zC.enabled && null !== cC ? (0, Bw.jsx)(Cc.e, {
        show: zC.open,
        close: FC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Bw.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: wC,
          onKeyDown: zc,
          children: [(0, Bw.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Bw.jsxs)("div", {
              children: [(0, Bw.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: IC("skyblockGame:tideChartsTitle")
              }), (0, Bw.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: IC("skyblockGame:tideChartsIntro")
              })]
            }), (0, Bw.jsx)(Fc.m, {
              padIgnore: !0,
              ariaLabel: IC("skyblockGame:tideChartsClose"),
              onClick: FC.dismiss
            })]
          }), zC.tabs.length > 1 && (0, Bw.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": IC("skyblockGame:tideChartsIslands"),
            children: zC.tabs.map((CC => (0, Bw.jsx)("button", {
              type: "button",
              className: aw()("SkyblockTideChartsTab", CC.selected && "Selected"),
              "aria-pressed": CC.selected,
              onClick: () => {
                FC.Ii(CC.island)
              },
              children: CC.name
            }, CC.island)))
          }), (0, Bw.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Bw.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": cC.gridLabel,
              children: (0, Bw.jsx)(ly, {
                chart: cC,
                showHere: !0,
                className: "Large"
              })
            }), (0, Bw.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Bw.jsx)("h3", {
                children: cC.islandName
              }), (0, Bw.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: cC.litText
              }), null === cC.pictureName ? (0, Bw.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: IC("skyblockGame:tideChartsPictureHidden")
              }) : (0, Bw.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: IC("skyblockGame:tideChartsPictureRevealed", {
                  picture: cC.pictureName
                })
              }, cC.pictureName), (0, Bw.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Bw.jsxs)("li", {
                  children: [(0, Bw.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), IC("skyblockGame:tideChartsLegendLit")]
                }), (0, Bw.jsxs)("li", {
                  children: [(0, Bw.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), IC("skyblockGame:tideChartsLegendClear")]
                }), null !== cC.hereCell && (0, Bw.jsxs)("li", {
                  children: [(0, Bw.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), IC("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Bw.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Bw.jsx)("span", {
                  children: zC.turnsText
                }), (0, Bw.jsx)("span", {
                  children: zC.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var jy = zC(1426);

    function Ky(CC) {
      var FC;
      let {
        controller: zC
      } = CC;
      const {
        selectedLanguage: IC
      } = (0, Ew.D)(), wC = IC.code;
      (0, bC.useEffect)((() => {
        zC.setTranslator(((CC, FC) => (0, Ew.x)(wC, CC, FC)), wC, ((CC, FC) => (0, Ew.s)(wC, CC, FC)))
      }), [zC, wC]);
      const cC = (0, Qw.g)(vC, zC.map.getSnapshot()),
        gC = null !== (0, jy.o)();
      return (0, Bw.jsxs)(Bw.Fragment, {
        children: [(0, Bw.jsx)(fy, {
          controller: zC.quests,
          display: zC.navigation.display
        }), cC.enabled && !gC && (0, Bw.jsx)(nc, {
          controller: zC.navigation
        }), (0, Bw.jsx)(Lw, {
          controller: zC,
          minimap: cC.enabled && (null === (FC = cC.presentation) || void 0 === FC ? void 0 : FC.minimap) && (0, Bw.jsx)(pc, {
            view: cC.presentation.minimap,
            navigation: zC.navigation,
            controller: zC.map
          }),
          children: (0, Bw.jsx)(Pc, {
            controller: zC.quests,
            surface: "hud"
          })
        }), (0, Bw.jsx)(iy, {
          controller: zC.navigation
        }), (0, Bw.jsx)(Sy, {
          controller: zC.portalTransit
        }), (0, Bw.jsx)(Ey, {
          controller: zC.dailyReward
        }), (0, Bw.jsx)(Ty, {
          controller: zC.mailbox
        }), (0, Bw.jsx)(By, {
          controller: zC.magmaward
        }), (0, Bw.jsx)(Xy, {
          controller: zC.glowtide
        }), (0, Bw.jsx)(xg, {
          controller: zC.passage
        }), (0, Bw.jsx)(ey, {
          controller: zC.tideCharts
        }), (0, Bw.jsx)(my, {
          controller: zC.glowMeter
        }), (0, Bw.jsx)(Xg, {
          controller: zC.reachLog
        }), (0, Bw.jsx)(Ly, {
          controller: zC.hushWait
        }), (0, Bw.jsx)(dg, {
          controller: zC.lampLight
        }), (0, Bw.jsx)(Mc, {
          controller: zC.skills,
          surface: "hud"
        })]
      })
    }

    function Yy(CC) {
      let {
        controller: FC
      } = CC;
      return (0, Bw.jsxs)(Bw.Fragment, {
        children: [(0, Bw.jsx)(vc, {
          controller: FC.map,
          navigation: FC.navigation
        }), (0, Bw.jsx)(Mc, {
          controller: FC.skills,
          surface: "menu"
        }), (0, Bw.jsx)(Pc, {
          controller: FC.quests,
          surface: "menu"
        }), (0, Bw.jsx)(wg, {
          controller: FC.dungeons
        }), (0, Bw.jsx)(yg, {
          controller: FC.collections
        }), (0, Bw.jsx)(vg, {
          controller: FC.questGraph
        }), (0, Bw.jsx)(Jg, {
          controller: FC.forge
        }), (0, Bw.jsx)(Og, {
          controller: FC.smuggler
        }), (0, Bw.jsx)(Tg, {
          controller: FC.keepersChair,
          lampLight: FC.lampLight
        }), (0, Bw.jsx)(vy, {
          controller: FC.reachLog,
          regulars: FC.regulars,
          hiddenWaters: FC.hiddenWaters
        }), (0, Bw.jsx)(eg, {
          controller: FC.regulars
        }), (0, Bw.jsx)(Eg, {
          controller: FC.passage
        }), (0, Bw.jsx)(sy, {
          controller: FC.tideCharts
        }), (0, Bw.jsx)(My, {
          controller: FC.dialogue
        }), (0, Bw.jsx)(Ny, {
          controller: FC.autographs
        })]
      })
    }
    var ry = zC(14459);
    const Ay = CI + yI;

    function oy(CC, FC) {
      const zC = [{
        sound: "rpgKnifeSlice1",
        beat: CI,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: CI,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: CI,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: CI,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: CI,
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
        Ii: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Ay + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Ii: !0,
        beat: Ay + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Ay + 60,
        lead: 180,
        volume: .5 + .06 * CC,
        rate: .82 + .07 * CC
      }];
      return CC >= 4 && zC.push({
        sound: "exp_levelup",
        beat: Ay + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), FC && zC.push({
        sound: "trumpetFlare",
        beat: Ay + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), zC.push({
        sound: "harp_pling",
        beat: FI,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), zC
    }

    function Ck(CC) {
      CC.preloadSounds(oy(4, !0).map((CC => CC.sound)))
    }

    function Fk(CC, FC, zC, IC, wC) {
      const cC = [],
        gC = [],
        yC = zC => {
          const IC = CC.playSound(FC, zC.Ii ? (0, ry.c)(zC.sound) : zC.sound, zC.volume, zC.rate);
          IC && (gC.push(IC), void 0 !== zC.cutAfter && cC.push(setTimeout((() => {
            IC.fade(IC.getVolume(), 0, 300)
          }), zC.cutAfter)))
        };
      for (const kC of oy(zC, IC)) wC ? cC.push(setTimeout((() => {
        yC(kC)
      }), Math.max(0, kC.beat - kC.lead / kC.rate))) : kC.beat !== CI && "magicAccent2" !== kC.sound && "trumpetFlare" !== kC.sound || yC(kC);
      return () => {
        for (const CC of cC) clearTimeout(CC);
        for (const CC of gC) CC.fade(CC.getVolume(), 0, 120)
      }
    }
    class zk {
      constructor(CC) {
        this.deps = CC, this.pending = new Map, this.localHook = null
      }
      hookWaiting(CC, FC) {
        this.pending.delete(CC);
        const zC = this.deps.now();
        if (null === FC) {
          var IC;
          if ((null === (IC = this.localHook) || void 0 === IC ? void 0 : IC.hookId) === CC) {
            const CC = zC >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(CC)
          }
          return
        }
        const wC = zC + FC;
        this.settle(CC, wC) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(CC, {
          untilMs: zC + 1e3,
          biteAtMs: wC
        }))
      }
      getLocalHook() {
        var CC, FC;
        return null !== (CC = null === (FC = this.localHook) || void 0 === FC ? void 0 : FC.hookId) && void 0 !== CC ? CC : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const CC = this.deps.now();
        for (const [FC, {
            untilMs: zC,
            biteAtMs: IC
          }] of this.pending)(this.settle(FC, IC) || CC > zC) && this.pending.delete(FC)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(CC, FC) {
        const zC = this.deps.getLineOwner(CC);
        if (null === zC) return !1;
        if (!this.deps.isLocalPlayer(zC)) return !0;
        if (this.localHook = {
            hookId: CC,
            biteAtMs: FC
          }, !this.deps.isHushWaiting()) {
          const [FC, zC] = this.deps.getHookPosition(CC);
          this.deps.onCastLanded(FC, zC)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Ik = zC(4830);
    const wk = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      ck = {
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
    class gk {
      constructor(CC) {
        this.deps = CC, this.tell = null
      }
      receiveTell(CC) {
        let {
          biteTellTier: FC
        } = CC;
        this.tell = {
          tier: FC,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(CC) {
        const FC = this.tell;
        if (this.tell = null, !CC) return;
        const zC = null !== FC && this.deps.now() - FC.atMs <= 3e3 ? FC.tier : 0;
        this.deps.vibrate(wk[zC])
      }
      burstAtHook() {
        const CC = this.tell,
          FC = this.deps.getLocalHookPosition();
        null === CC || CC.burst || null === FC || (CC.burst = !0, this.deps.playParticles(yk(CC.tier, FC)))
      }
    }

    function yk(CC, FC) {
      let [zC, IC, wC] = FC;
      const {
        count: cC,
        rise: gC,
        colour: yC
      } = ck[CC], [kC, GC, vC] = yC;
      return {
        texture: "glint",
        pos1: [zC - .3, IC, wC - .3],
        pos2: [zC + .3, IC + .2, wC + .3],
        dir1: [-.6, gC, -.6],
        dir2: [.6, 1.4 * gC, .6],
        minLifeTime: .5,
        maxLifeTime: .9,
        minEmitPower: 1,
        maxEmitPower: 1.6,
        minSize: .12,
        maxSize: .3,
        manualEmitCount: cC,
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
          minColor: [kC, GC, vC, 1],
          maxColor: [255, 255, 255, 1]
        }, {
          timeFraction: 1,
          minColor: [kC, GC, vC, 0],
          maxColor: [kC, GC, vC, 0]
        }],
        blendMode: Ik.e.Add,
        hideDist: 48
      }
    }
    var kk = zC(1623),
      Gk = zC(2753),
      vk = zC(53),
      pk = zC(66385),
      nk = zC(990);
    const Mk = nk.j.rN * nk.j.playerEyeToHeightRatio;
    class Nk {
      constructor(CC) {
        this.host = CC, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Mn(CC) {
        this.lava = CC, this.nextUpdateAt = 0
      }
      tn() {
        var CC;
        const FC = this.host.now();
        if (FC < this.nextUpdateAt) return;
        this.nextUpdateAt = FC + 250;
        const zC = this.host.playerPosition(),
          IC = zC && this.findNearest([zC[0], zC[1] + Mk, zC[2]]);
        if (!IC || IC.distance >= 40) return void this.stop();
        const wC = .5 * Math.min(1, (40 - IC.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(wC) : this.loop = this.host.play("lavaFlow", wC, IC.position, 40 + Mk, 9, !0), null === (CC = this.loop) || void 0 === CC || CC.setPosition(IC.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var CC;
        null === (CC = this.loop) || void 0 === CC || CC.stop(), this.loop = null
      }
      findNearest(CC) {
        let FC = -1,
          zC = 1 / 0;
        for (let IC = 0; IC < this.lava.length; IC += 3) {
          const wC = this.lava[IC] - CC[0],
            cC = this.lava[IC + 1] - CC[1],
            gC = this.lava[IC + 2] - CC[2],
            yC = wC * wC + cC * cC + gC * gC;
          yC < zC && (zC = yC, FC = IC)
        }
        return FC < 0 ? null : {
          position: [this.lava[FC], this.lava[FC + 1], this.lava[FC + 2]],
          distance: Math.sqrt(zC)
        }
      }
    }
    var ik = zC(2923),
      tk = zC(65967);
    const Jk = {
      "Grey Portal": "Gray"
    };
    for (const Hk of nC.tc) Jk[`${Hk} Portal`] = Hk;
    const fk = Object.keys(Jk),
      Uk = Object.fromEntries(fk.map((CC => [CC, (0, nC.F)(nC.x[`${(0,nC.jd)(Jk[CC])}Team`])])));
    Object.fromEntries(fk.map((CC => [CC, nC.x[`${(0,nC.jd)(Jk[CC])}UiText`]])));
    class Sk {
      constructor(CC, FC) {
        this.presentation = CC, this.portal = FC, this.unlocked = void 0
      }
      Mn(CC) {
        const FC = !1 === this.unlocked && CC;
        this.unlocked = CC, this.tn();
        const {
          min: zC,
          max: IC,
          unlockedBlock: wC
        } = this.portal;
        if (FC && this.presentation.hasChunk(...zC)) {
          const [CC, FC, cC] = Uk[wC];
          this.presentation.playParticles({
            pos1: [...zC],
            pos2: IC.map((CC => CC + 1)),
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
              minColor: [CC, FC, cC, 1],
              maxColor: [Math.min(255, CC + 55), Math.min(255, FC + 55), Math.min(255, cC + 90), 1]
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
      tn() {
        var CC;
        const FC = this.unlocked ? this.portal.unlockedBlock : null !== (CC = this.portal.lockedBlock) && void 0 !== CC ? CC : "Light Gray Portal",
          {
            min: zC,
            max: IC
          } = this.portal;
        for (let wC = zC[0]; wC <= IC[0]; wC++)
          for (let CC = zC[1]; CC <= IC[1]; CC++)
            for (let cC = zC[2]; cC <= IC[2]; cC++) this.presentation.hasChunk(wC, CC, cC) && this.presentation.aU(wC, CC, cC) !== FC && this.presentation.Ln(wC, CC, cC, FC)
      }
    }
    var Pk = zC(1435),
      Wk = zC(66437);
    zC(66425);
    const Vk = {
        farming_1: {
          raises: CC => "NPC" === CC.type && "chef" === CC.variation,
          rise: .4
        },
        fishing_1: {
          raises: CC => "Draugr Warper" === CC.type,
          rise: .4
        }
      },
      ak = (CC, FC, zC, IC) => {
        let {
          localPlayerId: cC
        } = IC;
        const gC = new Ww({
          translate: (CC, FC) => (0, Ew.x)(kk.e.get().getCurrentLanguageCode(), CC, FC),
          translateWithIcons: (CC, FC) => (0, Ew.s)(kk.e.get().getCurrentLanguageCode(), CC, FC),
          setMenuOpen: CC => {
            CC ? (0, zF.F)() : (0, zF.l)()
          },
          dismissMenu: zF.o,
          publishSkills: CC => {
            IF.k.sp(zz, CC, !0)
          },
          publishQuests: CC => {
            IF.k.sp(gz, CC, !0)
          },
          publishQuestNotification: CC => {
            IF.k.sp(yz, CC, !0)
          },
          publishDungeons: CC => {
            IF.k.sp(vz, CC, !0)
          },
          publishCollections: CC => {
            IF.k.sp(Ez, CC, !0)
          },
          publishMap: CC => {
            IF.k.sp(vC, CC, !0)
          },
          publishHud: CC => {
            IF.k.sp(Uw, CC, !0)
          },
          publishPortalTransit: CC => {
            IF.k.sp(Dz, CC, !0)
          },
          isLoadingScreenUp: () => Hw.b.get("loadingOverlayVisible"),
          publishDailyReward: CC => {
            IF.k.sp(dz, CC, !0)
          },
          publishMailbox: CC => {
            IF.k.sp(lz, CC, !0)
          },
          publishQuestGraph: CC => {
            IF.k.sp(sz, CC, !0)
          },
          publishForge: CC => {
            IF.k.sp(tI, CC, !0)
          },
          publishSmuggler: CC => {
            IF.k.sp(UI, CC, !0)
          },
          publishKeepersChair: CC => {
            IF.k.sp(OI, CC, !0)
          },
          publishReachLog: CC => {
            IF.k.sp(xI, CC, !0)
          },
          publishLampLight: CC => {
            IF.k.sp(qI, CC, !0)
          },
          publishMagmaward: CC => {
            IF.k.sp(hI, CC, !0)
          },
          publishGlowtide: CC => {
            IF.k.sp(BI, CC, !0)
          },
          publishGlowMeter: CC => {
            IF.k.sp(mI, CC, !0)
          },
          publishHushWait: CC => {
            IF.k.sp(lI, CC, !0)
          },
          publishPassage: CC => {
            IF.k.sp(WI, CC, !0)
          },
          publishTideCharts: CC => {
            IF.k.sp(sI, CC, !0)
          },
          publishRegulars: CC => {
            IF.k.sp(zw, CC, !0)
          },
          publishHiddenWaters: CC => {
            IF.k.sp(kw, CC, !0)
          },
          publishDialogue: CC => {
            IF.k.sp(pw, CC, !0)
          },
          publishAutographs: CC => {
            IF.k.sp(tw, CC, !0)
          },
          onDailyRewardStarted: CC => {
            RC.playSound(cC, CC.day === ZC ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (CC, FC) => {
            RC.playSound(cC, "exp_collect", .35, 1 + .6 * CC / (FC - 1)), IF.k.sp(hz, CC === FC - 1)
          },
          onDailyRewardItemLanded: CC => {
            RC.playSound(cC, "pickUp", .6, 1 + .15 * CC)
          },
          onMailboxStarted: () => {
            RC.playSound(cC, "rpgMetalClick", .6, 1), RC.playSound(cC, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            RC.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: vk.m,
          requestTracking: CC => {
            RC.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: CC
            })
          },
          requestDungeonEnter: (CC, FC) => {
            RC.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: CC,
              dungeonEnterDifficulty: FC
            })
          },
          requestQuestJump: CC => {
            RC.sendMessageToServer(dC, {
              devQuestsAction: "jump",
              devQuestsQuestId: CC
            })
          },
          requestQuestArrive: (CC, FC) => {
            RC.sendMessageToServer(dC, {
              devQuestsAction: "arrive",
              devQuestsQuestId: CC,
              devQuestsCompletes: FC
            })
          },
          requestForge: CC => {
            let {
              blade: FC,
              guard: zC,
              handle: IC
            } = CC;
            RC.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: FC,
              forgeGuard: zC,
              forgeHandle: IC
            })
          },
          requestDialogue: () => {
            RC.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (CC, FC) => {
            RC.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: CC,
              smugglerSlot: FC
            })
          },
          requestKeepersChairAim: CC => {
            RC.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: CC
            })
          },
          requestReachLogOpen: () => {
            RC.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: CC => {
            RC.sendMessageToServer("skyblockLampLightCommand", CC)
          },
          requestTravel: CC => {
            RC.sendMessageToServer("skyblockMapTravel", CC)
          }
        });
        let yC, kC, GC, pC, MC, NC, iC, SC, PC, WC, VC, aC, HC, RC, xC = null;
        const EC = Vk[null !== zC && void 0 !== zC ? zC : ""],
          DC = (CC, FC) => {
            null !== EC && void 0 !== EC && EC.raises(FC) && RC.setNametagOffset(CC, EC.rise)
          },
          uC = new gk({
            getLocalHookPosition: () => {
              const CC = qC.getLocalHook();
              return null !== CC && RC.checkValid(CC) ? RC.wW(CC) : null
            },
            playParticles: CC => {
              RC.playParticleEffect(CC)
            },
            vibrate: CC => {
              wF.h.play("fishBite", CC)
            },
            now: () => performance.now()
          }),
          qC = new zk({
            getLineOwner: CC => RC.checkValid(CC) ? RC.getLineOwner(CC) : null,
            isLocalPlayer: CC => RC.isLocalPlayer(CC),
            getHookPosition: CC => {
              const [FC, , zC] = RC.wW(CC);
              return [FC, zC]
            },
            isHushWaiting: () => {
              var CC;
              return "waiting" === (null === (CC = gC.hushWait.getSnapshot()) || void 0 === CC ? void 0 : CC.phase)
            },
            onCastLanded: (CC, FC) => {
              gC.tideCharts.castLanded(CC, FC)
            },
            onLocalHookSettled: () => {
              uC.onLocalHookSettled()
            },
            onLocalWaitEnded: CC => {
              uC.onLocalWaitEnded(CC)
            },
            now: () => performance.now()
          }),
          hC = new Nk({
            now: () => performance.now(),
            playerPosition: () => RC.checkValid(cC) ? RC.wW(cC) : null,
            play: (CC, FC, zC, IC, wC, gC) => RC.playSound(cC, CC, FC, 1, {
              iF: zC,
              maxHearDist: IC,
              refDistance: wC
            }, gC)
          }),
          XC = new Map;
        let mC;
        return {
          plugins: {
            lavaParticles: (0, CF.d)(cC, (() => !hC.listsLava)),
            magnetLoot: (0, FF.d)((() => !1))
          },
          onCreate: CC => {
            RC = CC, xC = new tk.SkyblockEntityFacing(CC, EC ? DC : null), gC.portalTransit.resumeArrival(null !== zC && void 0 !== zC ? zC : null), (null !== zC && void 0 !== zC ? zC : wC) === wC && (mC = IF.k.subscribe("appManagerUpdated|menuStack", (CC => {
              const FC = (0, Pk.D)(CC);
              "inventory" === (null === FC || void 0 === FC ? void 0 : FC.menu) && "Workbench" === FC.opt && "cross_to_hub" === gC.quests.getTrackedQuestId() && RC.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [IC, wC] of Object.entries(null !== (FC = TC[null !== zC && void 0 !== zC ? zC : ""]) && void 0 !== FC ? FC : {})) {
              var FC;
              XC.set(IC, new Sk({
                hasChunk: (FC, zC, IC) => CC.isBlockInLoadedChunk(FC, zC, IC),
                aU: (FC, zC, IC) => CC.blockIdToBlockName(CC.getBlockId(FC, zC, IC)),
                Ln: (FC, zC, IC, wC) => {
                  CC.Ln(FC, zC, IC, wC)
                },
                playParticles: FC => {
                  CC.playParticleEffect(FC)
                }
              }, wC))
            }
            HC = (0, ik.f)((CC => (0, hF.g)(CC) ? (0, hF.c)(CC) : null)), gC.resolveItemName = (FC, zC) => {
              const IC = CC.getItemStat(cC, FC, "displayName");
              return IC && "object" === typeof IC && "translationKey" in IC ? zC(IC.translationKey, (0, Ew.r)(IC.params, Gk.d.shown)) : "string" === typeof IC ? zC(IC) : FC
            }, gC.quests.notifications.onShown = CC => {
              "quest" === CC ? RC.playSound(cC, "magicAccent1", 1, 1) : "skillLevel" === CC ? RC.playSound(cC, "magicAccent1", 1, .6) : "landmark" === CC ? RC.playSound(cC, "trumpetFlare", 1, .6) : "npcNote" === CC ? RC.playSound(cC, "magicAccent2", .8, 1.1) : "started" === CC ? RC.playSound(cC, (0, ry.c)("bigDrumSwish"), 1, 1) : RC.playSound(cC, (0, ry.c)("rpgHandleSmallLeather"), 1, 1)
            }, gC.forge.onPartSelected = () => {
              RC.playSound(cC, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, gC.forge.onOpened = () => {
              Ck(CC)
            }, gC.forge.onForgeStarted = (FC, zC, IC) => Fk(CC, cC, FC, zC, IC), gC.smuggler.onBought = () => {
              (0, pk.e)(RC, cC)
            }, gC.compass.register(new tC(gC.map, !0)), gC.compass.register(new tC(gC.map, !1)), gC.compass.register(new fC(gC.map)), gC.compass.register(new UC((() => gC.quests.getSnapshot().compassTarget)));
            for (const zC of ["enemy", "npc"]) gC.compass.register(new JC(gC.map, zC, (FC => CC.checkValid(FC) ? CC.wW(FC) : void 0), (FC => CC.isAlive(FC))))
          },
          onAfterRender: (CC, FC) => {
            const zC = RC.checkValid(cC) ? RC.wW(cC) : null;
            gC.navigation.afterRender(zC, performance.now(), FC), gC.glowtide.afterRender(zC, FC.cameraHeading), gC.tideCharts.afterRender(zC), qC.afterRender()
          },
          onClose: () => {
            var CC, FC, zC, IC, wC, cC, vC, nC, NC, tC, JC, fC, UC, RC, OC;
            mC && IF.k.unsubscribe(mC), null === (CC = HC) || void 0 === CC || CC(), hC.dispose(), null === (FC = xC) || void 0 === FC || FC.dispose(), qC.dispose(), gC.dispose(), null === (zC = yC) || void 0 === zC || zC(), null === (IC = kC) || void 0 === IC || IC(), null === (wC = GC) || void 0 === wC || wC(), null === (cC = pC) || void 0 === cC || cC(), null === (vC = MC) || void 0 === vC || vC(), null === (nC = iC) || void 0 === nC || nC(), null === (NC = undefined) || void 0 === NC || NC(), null === (tC = SC) || void 0 === tC || tC(), null === (JC = PC) || void 0 === JC || JC(), null === (fC = WC) || void 0 === fC || fC(), null === (UC = VC) || void 0 === UC || UC(), null === (RC = undefined) || void 0 === RC || RC(), null === (OC = aC) || void 0 === OC || OC()
          },
          onPlayerChangeBlock: (CC, FC, IC, wC, yC, kC) => {
            if (CC === cC && "Air" === kC) {
              const CC = RC.getClientOption(cC, "creative");
              gC.skills.predictBlock([FC, IC, wC], yC, CC);
              const kC = eC(yC, zC),
                GC = ("hub" === zC || "mining_1" === zC) && (nC.Kc.some((CC => CC === yC)) || Object.hasOwn(lC, yC) || "mining_1" === zC && "Block of Coal" === yC);
              CC || void 0 === kC && !GC || RC.Ln(FC, IC, wC, null !== kC && void 0 !== kC ? kC : BC)
            }
          },
          onPlayerAttackEntity: (CC, FC) => {
            if (CC !== cC || "Player" !== RC.getEntityType(FC)) return;
            const [zC, IC, wC] = RC.wW(FC);
            RC.burstParticlePreset("critical", [zC, IC + 1, wC], 10)
          },
          onChangeBlockFail: CC => {
            for (const {
                vI: FC
              }
              of CC) gC.skills.rejectBlock(FC)
          },
          onReceivedMessageFromServer: (CC, FC) => {
            if ("skyblockGatedPortal" === CC) {
              var zC;
              const [CC, IC] = FC;
              return void(null === (zC = XC.get(CC)) || void 0 === zC || zC.Mn(IC))
            }
            if ("skyblockDailyReward" === CC) return void gC.dailyReward.Mn(FC);
            if ("skyblockMailbox" === CC) return void gC.mailbox.Mn(FC);
            if ("skyblockPortalTransit" === CC) return void gC.portalTransit.Mn(FC);
            if ("skyblockLava" === CC) return void hC.Mn(FC);
            if ("skyblockForge" === CC) return void gC.forge.Mn(FC);
            if ("skyblockMagmaward" === CC) return void gC.magmaward.Mn(FC);
            if ("skyblockGlowtide" === CC) return void gC.glowtide.Mn(FC);
            if ("skyblockGlowMeter" === CC) return void gC.glowMeter.Mn(FC);
            if ("skyblockHushWait" === CC) return void gC.hushWait.Mn(FC);
            if ("skyblockPassage" === CC) {
              const CC = FC;
              return gC.passage.Mn(CC), gC.reachLog.receivePassagePhase(CC.passagePhase), WC ??= (0, OC.p)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: gC.passage.show
              }), void gC.keepersChair.receivePassage({
                keepersChairPassagePhase: CC.passagePhase,
                keepersChairPassageNextPhase: CC.passageNextPhase,
                keepersChairPassageTurnsInMs: CC.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === CC) {
              const CC = FC;
              return gC.tideCharts.Mn(CC), void(CC.tideCharts.length > 0 && (VC ??= (0, OC.p)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: gC.tideCharts.show
              })))
            }
            if (CC === AC.t) {
              var IC;
              const {
                hookId: CC,
                waiting: zC
              } = FC;
              return void qC.hookWaiting(CC, null !== (IC = null === zC || void 0 === zC ? void 0 : zC.remainingMs) && void 0 !== IC ? IC : null)
            }
            if ("skyblockBiteTell" === CC) return void uC.receiveTell(FC);
            if ("skyblockSmuggler" === CC) return void gC.smuggler.Mn(FC);
            if ("skyblockKeepersChair" === CC) return gC.keepersChair.Mn(FC), void gC.lampLight.setAtChair(gC.keepersChair.isAtChair());
            if ("skyblockLampLight" === CC) {
              const CC = FC;
              var wC;
              if (gC.lampLight.Mn(CC), CC.lampLightReleasing) PC ??= (0, OC.p)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  gC.lampLight.setRelease(!1)
                }
              });
              else null === (wC = PC) || void 0 === wC || wC(), PC = void 0;
              return
            }
            if ("skyblockRegulars" === CC) return void gC.regulars.Mn(FC);
            if ("skyblockHiddenWaters" === CC) return void gC.hiddenWaters.Mn(FC);
            if ("skyblockReachLog" === CC) return gC.reachLog.Mn(FC), void(SC ??= (0, OC.p)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: EI
              },
              onClick: gC.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === CC) {
              for (const [CC, zC, IC, wC] of FC) RC.Ln(CC, zC, IC, wC);
              return
            }
            if ("skyblockHud" === CC) gC.receiveHud(FC);
            else if ("skyblockMap" === CC) gC.map.Mn(FC);
            else if (CC === oC.d) gC.skills.Mn(FC);
            else if (CC === QC && "dialogue" === FC.kind) gC.dialogue.Mn(FC);
            else if (CC === QC) gC.quests.Mn(FC);
            else if ("skyblockDungeons" === CC) gC.dungeons.Mn(FC);
            else if ("sbCollections" === CC) gC.collections.Mn(FC);
            else if ("skyblockQuestGraph" === CC) gC.questGraph.Mn(FC);
            else {
              if ("skyblockAutographs" !== CC) return;
              gC.autographs.Mn(FC)
            }
            if (!kC && gC.map.getSnapshot().enabled) {
              const CC = (0, OC.p)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: gC.map.show
                }),
                FC = (0, zF.M)(gC.map.show);
              kC = () => {
                CC(), FC()
              }
            }!GC && gC.skills.getSnapshot().enabled && (GC = (0, OC.p)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: gC.skills.show
            })), !iC && gC.collections.getSnapshot().enabled && (iC = (0, OC.p)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: gC.collections.show
            })), !pC && gC.quests.getSnapshot().enabled && (pC = (0, OC.p)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: gC.quests.show
            })), !aC && gC.autographs.getSnapshot().enabled && (aC = (0, OC.p)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: gC.autographs.show
            }));
            const cC = gC.dungeons.getSnapshot().enabled;
            var vC;
            (GC || pC || cC) && NC !== cC && (NC = cC, null === (vC = MC) || void 0 === vC || vC(), MC = (0, OC.p)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Wk
              },
              disabled: !cC,
              panel: !0,
              onClick: gC.dungeons.show
            }));
            yC || (yC = (0, zF.R)((0, bC.createElement)(Ky, {
              controller: gC
            }), {
              content: (0, bC.createElement)(Yy, {
                controller: gC
              }),
              onClose: gC.close
            }))
          },
          tn: () => {
            var CC;
            for (const FC of XC.values()) FC.tn();
            hC.tn(), null === (CC = xC) || void 0 === CC || CC.tn(), gC.skills.tn(), gC.quests.tn(), gC.dailyReward.tn(), gC.mailbox.tn(), gC.map.tn()
          }
        }
      }
  },
  66601: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      e: () => wC
    });
    var IC = zC(169);
    const wC = (0, IC.ub)([0, 0, -1]),
      cC = [{
        name: "S",
        bearing: (0, IC.ub)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, IC.ub)([-1, 0, 0])
      }, {
        name: "N",
        bearing: wC
      }, {
        name: "W",
        bearing: (0, IC.ub)([1, 0, 0])
      }]
  },
  66162: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(4870);

    function wC(CC, FC, zC) {
      const wC = new Set,
        gC = new ResizeObserver(zC),
        yC = () => {
          const FC = new Set(document.querySelectorAll(CC));
          let IC = !1;
          for (const CC of wC) FC.has(CC) || (gC.unobserve(CC), wC.delete(CC), IC = !0);
          for (const CC of FC) wC.has(CC) || (gC.observe(CC), kC.observe(CC, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), wC.add(CC));
          IC && zC()
        },
        kC = new MutationObserver((FC => {
          FC.some((CC => "attributes" === CC.type)) && zC(), FC.some((FC => cC(FC, CC, wC))) && yC()
        }));
      kC.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const IC of FC) gC.observe(IC);
      const GC = (0, IC.n)(zC);
      return yC(), zC(), () => {
        gC.disconnect(), kC.disconnect(), GC()
      }
    }

    function cC(CC, FC, zC) {
      if ("childList" !== CC.type) return !1;
      for (const IC of CC.addedNodes)
        if (IC instanceof Element && (IC.matches(FC) || IC.querySelector(FC))) return !0;
      for (const IC of CC.removedNodes)
        if (IC instanceof Element)
          for (const CC of zC)
            if (IC.contains(CC)) return !0;
      return !1
    }
  },
  66605: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC,
      h: () => cC,
      j: () => gC
    });
    var IC = zC(66601);

    function wC(CC, FC, zC) {
      return [100 * (zC.mapMaxX - CC) / (zC.mapMaxX - zC.mapMinX), 100 * (FC - zC.mapMinZ) / (zC.mapMaxZ - zC.mapMinZ)]
    }

    function cC(CC) {
      return IC.e - CC
    }

    function gC(CC) {
      let {
        left: FC,
        top: zC,
        rotation: IC
      } = CC;
      return `rotate(${IC}rad) translate(-${FC}%, -${zC}%)`
    }
  },
  14011: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => kC
    });
    var IC = zC(29),
      wC = zC(1817),
      cC = zC(119);
    const gC = {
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

    function yC() {
      return (0, cC.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kC = new class {
      constructor(CC) {
        this.deps = CC, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(CC, FC) {
        var zC;
        if (!this.deps.enabled()) return;
        const IC = gC[CC],
          wC = null !== FC && void 0 !== FC ? FC : IC.pattern;
        if (null === wC) return void console.warn("No vibration pattern for", CC);
        const cC = this.deps.now();
        cC - this.lastAnyAt < 40 && IC.priority < this.playingPriority || cC - (null !== (zC = this.lastAt.get(CC)) && void 0 !== zC ? zC : -1 / 0) < IC.minGapMs || cC < this.playingUntil && IC.priority < this.playingPriority || (this.lastAt.set(CC, cC), this.lastAnyAt = cC, this.playingUntil = cC + wC.reduce(((CC, FC) => CC + FC), 0), this.playingPriority = IC.priority, this.deps.vibrate(wC))
      }
    }({
      vibrate: CC => {
        navigator.vibrate([...CC])
      },
      now: () => performance.now(),
      enabled: () => yC() && IC.b.get("isTouchScreen") && IC.b.get("clientEscMenuOptions").vibration && !(0, wC.e)()
    })
  },
  66167: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC
    });
    var IC = zC(990),
      wC = zC(54894);
    const cC = 1.2,
      gC = {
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
        SG: .5,
        pzC: !1
      },
      yC = {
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
        SG: .5,
        pzC: !1
      },
      kC = {
        physicsBodyDimensions: {
          width: IC.j.YN,
          height: IC.j.rN
        },
        hitBoxDimensions: {
          width: IC.j.YN + .4,
          height: IC.j.rN + .6
        },
        eyeHeight: IC.j.rN * IC.j.playerEyeToHeightRatio,
        rideHeight: IC.j.rN - .3,
        SG: .5,
        pzC: !1
      },
      GC = {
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
        SG: .5,
        pzC: !1
      },
      vC = {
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
        SG: .5,
        pzC: !1
      },
      pC = {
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
        SG: .5,
        pzC: !1
      },
      nC = {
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
        SG: .5,
        pzC: !1
      },
      MC = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: IC.j.YN,
            height: IC.j.rN
          },
          hitBoxDimensions: {
            width: IC.j.YN + .4,
            height: IC.j.rN + .6
          },
          eyeHeight: IC.j.rN * IC.j.playerEyeToHeightRatio,
          rideHeight: IC.j.rN - .1,
          SG: wC.d.SG,
          pzC: !0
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        Camel: {
          modelScale: cC,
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        "Cave Golem": gC,
        "Draugr Zombie": {
          ...kC,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": kC,
        "Frost Golem": gC,
        "Frost Zombie": {
          ...kC,
          defaultPose: "zombie"
        },
        "Frost Skeleton": kC,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: IC.j.YN,
            height: IC.j.rN
          },
          hitBoxDimensions: {
            width: IC.j.YN + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          SG: .5,
          pzC: !1
        },
        Wolf: GC,
        Bear: vC,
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
          SG: .5,
          pzC: !1
        },
        Stag: pC,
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
          SG: .5,
          pzC: !1
        },
        Gorilla: nC,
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
          SG: .5,
          pzC: !1
        },
        "Draugr Huntress": kC,
        "Magma Golem": gC,
        "Spirit Golem": gC,
        "Spirit Wolf": GC,
        "Spirit Bear": vC,
        "Spirit Stag": pC,
        "Spirit Gorilla": nC,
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: IC.j.YN,
            height: IC.j.rN
          },
          hitBoxDimensions: {
            width: IC.j.YN + .4,
            height: IC.j.rN + .6
          },
          eyeHeight: IC.j.rN * IC.j.playerEyeToHeightRatio,
          rideHeight: IC.j.rN - .1,
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: IC.j.YN,
            height: IC.j.rN
          },
          hitBoxDimensions: {
            width: IC.j.YN + .4,
            height: IC.j.rN + .6
          },
          eyeHeight: IC.j.rN * IC.j.playerEyeToHeightRatio,
          rideHeight: IC.j.rN - .1,
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        Zombie: {
          ...kC,
          defaultPose: "zombie"
        },
        Skeleton: kC,
        Mummy: {
          ...kC,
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        "Iron Guardian": yC,
        "Gold Guardian": yC,
        "Diamond Guardian": yC,
        "Moonstone Guardian": yC,
        "Iron Goofy Golem": yC,
        "Gold Goofy Golem": yC,
        "Diamond Goofy Golem": yC,
        "Moonstone Goofy Golem": yC,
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
          SG: .5,
          pzC: !1
        }
      };

    function NC(CC) {
      return MC[CC]
    }
  },
  10852: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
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
  14303: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      d: () => IC
    });
    const IC = "skyblockSkills",
      wC = "skills_test_gym"
  },
  66636: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66642: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66644: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66650: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66654: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66656: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66662: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66665: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66670: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66676: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66678: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66684: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66690: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66694: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);