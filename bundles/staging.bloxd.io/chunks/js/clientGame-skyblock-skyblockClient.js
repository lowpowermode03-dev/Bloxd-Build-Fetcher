export const id = 33;
export const ids = [33, 70];
export const modules = {
  67324: (UU, pU, aU) => {
    var EU = {
      "./combat_1.png": 67326,
      "./dungeon_crumbling_crypt.png": 67328,
      "./dungeon_frozen_hollow.png": 67335,
      "./dungeon_wildwood_grove.png": 67343,
      "./dungeons.png": 67351,
      "./farming_1.png": 67358,
      "./fishing_1.png": 67366,
      "./hub.png": 67370,
      "./island.png": 67378,
      "./mining_1.png": 67383,
      "./mining_1_bridge.png": 67389,
      "./mining_1_gallery.png": 67394,
      "./mining_1_hollow.png": 67401,
      "./mining_1_village.png": 67410
    };

    function cU(UU) {
      var pU = XU(UU);
      return aU(pU)
    }

    function XU(UU) {
      if (!aU.o(EU, UU)) {
        var pU = new Error("Cannot find module '" + UU + "'");
        throw pU.code = "MODULE_NOT_FOUND", pU
      }
      return EU[UU]
    }
    cU.keys = function() {
      return Object.keys(EU)
    }, cU.resolve = XU, UU.exports = cU, cU.id = 67324
  },
  8711: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      d: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(1609),
      HU = aU(8716),
      sU = aU(2716),
      hU = aU(5093),
      DU = aU(8721),
      vU = aU(1455);
    const AU = new WeakMap;
    let nU = 0;

    function MU(UU) {
      let pU = AU.get(UU);
      return void 0 === pU && (pU = nU++, AU.set(UU, pU)), pU
    }

    function KU(UU) {
      let {
        piece: pU
      } = UU;
      return "space" === pU.kind ? (0, vU.jsx)(vU.Fragment, {
        children: pU.text
      }) : (0, vU.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${pU.delayMs}ms`
        },
        children: (0, vU.jsx)(HU.e, {
          text: "icon" === pU.kind ? `[[${pU.icon}]]` : pU.text
        })
      })
    }

    function VU(UU) {
      let {
        display: pU
      } = UU;
      const {
        selectedLanguage: aU
      } = (0, dU.J)(), EU = (0, XU.useMemo)((() => (0, DU.b)((0, DU.d)(pU).plan.pieces)), [pU, aU.code]);
      return (0, vU.jsxs)("div", {
        className: cU()("Dialogue", {
          DialogueAnimateIn: !1 !== pU.animateIn
        }),
        children: [pU.speakerName && (0, vU.jsx)(sU.c, {
          text: pU.speakerName,
          className: "DialogueSpeaker"
        }), (0, vU.jsx)("p", {
          className: "DialogueLine",
          children: EU.map(((UU, pU) => 1 === UU.length && "space" === UU[0].kind ? UU[0].text : (0, vU.jsx)("span", {
            className: "DialogueGlue",
            children: UU.map(((UU, pU) => (0, vU.jsx)(KU, {
              piece: UU
            }, pU)))
          }, pU)))
        })]
      })
    }
    const bU = (0, XU.memo)((function() {
      const UU = (0, hU.h)("dialogue");
      return (0, vU.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: UU && (0, vU.jsx)(VU, {
          display: UU
        }, MU(UU))
      })
    }))
  },
  8716: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU
    });
    var EU = aU(76),
      cU = aU(467),
      XU = aU(2926),
      dU = aU(1455);

    function HU(UU) {
      let {
        text: pU
      } = UU;
      const aU = [];
      let HU = "";
      return (0, cU.Fc)(pU).forEach(((UU, pU) => {
        if ("string" === typeof UU || !(0, XU.h)(UU.icon)) return void(HU += "string" === typeof UU ? UU : UU.icon);
        const cU = Math.max(0, HU.trimEnd().search(/\S{1,12}$/));
        aU.push((0, dU.jsxs)(EU.Fragment, {
          children: [HU.slice(0, cU), (0, dU.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [HU.slice(cU), (0, dU.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": UU.icon,
              children: (0, dU.jsx)(XU.d, {
                itemName: UU.icon,
                amount: 0
              })
            })]
          })]
        }, pU)), HU = ""
      })), aU.push(HU), (0, dU.jsx)(dU.Fragment, {
        children: aU
      })
    }
  },
  67016: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU
    });
    class EU {
      constructor(UU, pU, aU) {
        this.Ov = UU, this.beforeOpen = pU, this.afterClose = aU, this.open = !1, this.gM = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.gM && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(UU) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(UU)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.gM = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.gM || (this.snapshot = this.buildSnapshot(), this.Ov(this.snapshot))
      }
    }
  },
  66641: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      SkyblockEntityFacing: () => HU,
      needsSkyblockEntityFacing: () => dU
    });
    var EU = aU(447),
      cU = aU(4816),
      XU = aU(55280);

    function dU(UU, pU) {
      if (UU.metaInfo === EU.b || "Iron Guardian" === UU.type || "Gold Guardian" === UU.type) return !0;
      if ("Pig" === UU.type) return "sitting" === UU.pose;
      if ("Person" !== UU.meshKind || void 0 === UU.meshOpts) return !1;
      let aU = null === pU || void 0 === pU ? void 0 : pU.get(UU.meshOpts);
      if (void 0 === aU) {
        var XU, dU;
        const EU = (0, cU.f)(UU);
        aU = !1, "pig_napoleon" === (null === EU || void 0 === EU || null === (XU = EU.opts.textures) || void 0 === XU ? void 0 : XU.head) ? aU = !0 : "npc_pig_head" === (null === EU || void 0 === EU || null === (dU = EU.opts.textures) || void 0 === dU ? void 0 : dU.head) && (aU = "sitting" === EU.opts.pose || "sitting"), pU && (pU.size >= 256 && pU.clear(), pU.set(UU.meshOpts, aU))
      }
      return "sitting" === aU ? "sitting" === UU.pose : aU
    }(0, XU.h)("skyblock", ((UU, pU) => {
      pU.setFacingTolerance(dU(UU) ? 0 : null)
    }));
    class HU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = UU, this.alsoVisit = pU, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = UU => {
          var pU;
          const aU = this.api.getEntityInfo(UU);
          aU && (dU(aU, this.meshFacingCache) && (this.api.setFacingTolerance(UU, 0), this.nextFacing.add(UU)), null === (pU = this.alsoVisit) || void 0 === pU || pU.call(this, UU, aU))
        }
      }
      rA() {
        const {
          api: UU
        } = this, pU = this.nextFacing;
        UU.forEachEntity(this.visit);
        for (const aU of this.facing) pU.has(aU) || UU.setFacingTolerance(aU, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = pU
      }
      dispose() {
        for (const UU of this.facing) this.api.setFacingTolerance(UU, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  67319: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Fs
    });
    var EU = aU(46357);
    const cU = "island";
    var XU = aU(67302);

    function dU(UU, pU, aU) {
      const EU = "local" === pU,
        dU = UU.background,
        sU = pU => dU ? (0, XU.d)(pU[0] - UU.mapOrigin[0], pU[2] - UU.mapOrigin[2], dU.bounds) : [50, 50],
        hU = (UU.insideDungeon ? [] : UU.landmarks).map((UU => {
          var pU, EU;
          return {
            id: UU.id,
            name: aU(UU.visited && UU.nameKey ? null !== (pU = UU.mapLabelKey) && void 0 !== pU ? pU : UU.nameKey : "skyblockGame:mapUnknown"),
            icon: UU.visited && null !== (EU = UU.icon) && void 0 !== EU ? EU : "unknown",
            visited: UU.visited,
            current: !1,
            position: sU(UU.position),
            travelKind: "landmark",
            travelId: UU.id
          }
        })),
        DU = UU.zones.map((pU => {
          var EU;
          return {
            id: pU.id,
            name: aU(pU.visited && pU.nameKey ? pU.nameKey : "skyblockGame:mapUnknown"),
            icon: pU.visited && null !== (EU = pU.icon) && void 0 !== EU ? EU : "unknown",
            visited: pU.visited,
            current: pU.id === UU.zoneId,
            position: pU.position,
            thumbnail: pU.visited ? pU.id : void 0,
            travelKind: "zone",
            travelId: pU.id
          }
        })),
        vU = UU.insideDungeon || !dU ? [] : UU.portals.map((UU => {
          var pU;
          return {
            id: UU.id,
            name: aU(null !== (pU = UU.nameKey) && void 0 !== pU ? pU : "skyblockGame:mapUnknown"),
            icon: UU.visited ? "dungeons" === UU.destination ? "portal_orange" : "portal" : "unknown",
            visited: UU.visited,
            current: !1,
            position: sU(UU.position),
            colour: UU.colour,
            travelKind: "zone",
            travelId: UU.destination
          }
        })),
        AU = EU ? hU : DU,
        nU = AU.filter((UU => UU.visited)).length,
        MU = dU ? (dU.bounds.mapMaxX - dU.bounds.mapMinX) / (dU.bounds.mapMaxZ - dU.bounds.mapMinZ) : 2,
        KU = dU ? JSON.stringify([dU.bounds, UU.mapOrigin]) : "";
      return {
        local: EU,
        points: AU,
        portals: EU ? vU : [],
        progress: AU.length ? aU("skyblockGame:mapDiscovered", {
          current: String(nU),
          total: String(AU.length)
        }) : null,
        percent: AU.length ? 100 * nU / AU.length : 0,
        canTravel: [...AU, ...EU ? vU : []].some((UU => UU.visited && !UU.current)),
        noLandmarks: EU && !UU.insideDungeon && 0 === hU.length,
        background: dU ? {
          imageKey: dU.imageKey,
          fallbackImageKey: UU.zoneId,
          geometryKey: KU,
          label: aU(dU.labelKey),
          colour: dU.backgroundColour,
          ratio: MU
        } : null,
        connections: HU(UU.zones),
        minimap: dU ? {
          imageKey: dU.imageKey,
          fallbackImageKey: UU.zoneId,
          geometryKey: KU,
          label: aU(dU.labelKey),
          colour: dU.backgroundColour,
          caption: aU(UU.zoneId === cU ? "skyblockGame:zoneIsland" : dU.labelKey),
          width: (dU.bounds.mapMaxX - dU.bounds.mapMinX) / dU.minimapSpan * 100 + "%",
          height: (dU.bounds.mapMaxZ - dU.bounds.mapMinZ) / dU.minimapSpan * 100 + "%",
          markers: [...hU, ...vU]
        } : null
      }
    }

    function HU(UU) {
      const pU = new Set;
      return UU.flatMap((aU => aU.connections.flatMap((EU => {
        const cU = UU.find((UU => UU.id === EU)),
          XU = [aU.id, EU].sort().join("|");
        return !cU || pU.has(XU) ? [] : (pU.add(XU), [{
          id: `${aU.id}-${EU}`,
          start: aU.position,
          end: cU.position,
          explored: aU.visited && cU.visited
        }])
      }))))
    }
    var sU = aU(67016);
    class hU extends sU.e {}
    const DU = "skyblockMapView";
    class vU extends hU {
      constructor(UU, pU, aU) {
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(UU, cU, XU), this.requestTravel = pU, this.translate = aU, this.now = dU, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = UU => {
          this.tab = UU, this.feedbackKey = "", this.emit()
        }, this.travel = (UU, pU) => {
          if (!this.map || this.pending || this.gM) return;
          const aU = ("zone" === UU ? this.map.zones : this.map.landmarks).find((UU => UU.id === pU));
          if (aU) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in aU && !aU.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (aU.visited)
              if ("zone" === UU && pU === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const aU = ++this.nextRequestId;
                this.pending = {
                  requestId: aU,
                  expiresAt: this.now() + EU.c
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: UU,
                  mapTravelTargetId: pU,
                  mapTravelRequestId: aU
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
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      bA(UU) {
        var pU;
        if (!this.gM)
          if ("entities" !== UU.kind)
            if ("open" !== UU.kind) {
              var aU, EU;
              if ("snapshot" === UU.kind)(null === (aU = UU.snapshot) || void 0 === aU ? void 0 : aU.zoneId) !== (null === (EU = this.map) || void 0 === EU ? void 0 : EU.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = UU.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === UU.kind) {
                var cU;
                UU.requestId === (null === (cU = this.pending) || void 0 === cU ? void 0 : cU.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (UU.requestId === (null === (pU = this.pending) || void 0 === pU ? void 0 : pU.requestId)) {
                var XU;
                this.pending = null, this.feedbackKey = null !== (XU = UU.errorKey) && void 0 !== XU ? XU : "", null === UU.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = UU.entities
      }
      rA() {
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
          presentation: this.map ? dU(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var AU = aU(153);
    const nU = 67.5 * Math.PI / 180;

    function MU(UU) {
      const pU = UU.trackHalfWidth;
      if (pU <= 0) return null;
      const aU = UU.screenHalfWidth / (UU.tanHalfFovX * Math.max(.5, Math.cos(UU.pitch))),
        EU = Math.min(Math.atan(.6 * pU / aU), .75 * nU),
        cU = aU * Math.tan(EU),
        XU = nU - EU;
      return {
        half: pU,
        pixelsPerTan: aU,
        knee: EU,
        kneeDistance: cU,
        span: XU,
        bend: Math.max(0, aU * XU / (Math.cos(EU) ** 2 * (pU - cU)) - 1)
      }
    }

    function KU(UU, pU) {
      const aU = Math.abs(UU);
      if (aU > nU || !pU) return null;
      const {
        half: EU,
        pixelsPerTan: cU,
        knee: XU,
        kneeDistance: dU,
        span: HU,
        bend: sU
      } = pU;
      let hU;
      if (aU <= XU) hU = cU * Math.tan(aU);
      else {
        const UU = (aU - XU) / HU;
        hU = dU + (EU - dU) * (1 + sU) * UU / (1 + sU * UU)
      }
      return 50 + Math.sign(UU) * hU * 50 / EU
    }
    class VU {
      constructor(UU, pU) {
        this.map = UU, this.visited = pU, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = pU ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const UU = this.map.getSnapshot().map;
        return !UU || UU.insideDungeon ? [] : UU.landmarks.filter((UU => UU.visited === this.visited)).map((UU => {
          var pU, aU;
          return {
            id: `landmark:${UU.id}`,
            position: UU.position,
            icon: null !== (pU = UU.icon) && void 0 !== pU ? pU : "unknown",
            nameKey: null !== (aU = UU.nameKey) && void 0 !== aU ? aU : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class bU {
      constructor(UU, pU, aU, EU) {
        this.map = UU, this.kind = pU, this.position = aU, this.alive = EU, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = pU, this.range = "enemy" === pU ? 48 : 64, this.limit = 12
      }
      uC(UU) {
        if ("enemy" !== this.kind || this.alive(UU.Uc)) return this.position(UU.Uc)
      }
      getPoints() {
        const UU = [];
        for (const EU of this.map.getEntities()) {
          if (EU.kind !== this.kind || "enemy" === this.kind && !this.alive(EU.compassEntityId)) continue;
          const cU = this.position(EU.compassEntityId);
          var pU, aU;
          if (cU) UU.push({
            id: `${this.kind}:${EU.compassEntityId}`,
            Uc: EU.compassEntityId,
            kind: this.kind,
            icon: null !== (pU = EU.icon) && void 0 !== pU ? pU : EU.npcSkin ? `npc_${EU.npcSkin}` : this.kind,
            displayName: EU.displayName,
            position: cU,
            nameKey: null !== (aU = EU.nameKey) && void 0 !== aU ? aU : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return UU
      }
    }
    class CU {
      constructor(UU) {
        this.map = UU, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const UU = this.map.getSnapshot().map;
        return !UU || UU.insideDungeon ? [] : UU.portals.map((UU => {
          var pU;
          return {
            id: "portal:" + UU.id,
            kind: "portal",
            position: UU.position,
            nameKey: null !== (pU = UU.nameKey) && void 0 !== pU ? pU : "skyblockGame:compassUnvisitedZone",
            icon: UU.visited ? "dungeons" === UU.destination ? "portal_orange" : "portal" : "unknown",
            colour: UU.colour
          }
        }))
      }
    }
    class rU {
      constructor(UU) {
        this.target = UU, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const UU = this.target();
        return UU ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: UU.position,
          nameKey: UU.nameKey
        }] : []
      }
    }

    function TU(UU, pU, aU) {
      return AU.e.computeShortestRotation(aU, (0, AU.zb)([UU[0] - pU[0], 0, UU[2] - pU[2]]))
    }

    function fU(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.position,
        cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TU(EU, pU, aU);
      return {
        ...UU,
        position: EU,
        offset: cU,
        distance: Math.hypot(EU[0] - pU[0], EU[1] - pU[1], EU[2] - pU[2])
      }
    }

    function WU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
        aU = null;
      for (const EU of UU) Math.abs(EU.offset) <= pU && (!aU || EU.distance < aU.distance || EU.distance === aU.distance && Math.abs(EU.offset) < Math.abs(aU.offset)) && (aU = EU);
      return aU
    }
    let qU;

    function lU(UU, pU) {
      var aU;
      return (null === (aU = qU) || void 0 === aU ? void 0 : aU.locale) !== pU && (qU = {
        locale: pU,
        near: new Intl.NumberFormat(pU, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(pU, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (UU < 10 ? qU.near : qU.far).format(UU)
    }

    function RU(UU, pU) {
      const aU = [],
        EU = UU => "quest" === UU.kind ? UU.distance - 1 : UU.distance,
        cU = [...UU].sort(((UU, pU) => EU(UU) - EU(pU) || UU.id.localeCompare(pU.id)));
      for (const XU of cU) {
        let UU = !1;
        if ("quest" !== XU.kind)
          for (const EU of aU)
            if (Math.abs(EU.left - XU.left) < pU) {
              UU = !0;
              break
            } UU || aU.push(XU)
      }
      return aU
    }
    class FU {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(UU) {
        return this.providers.set(UU.id, UU), this.refreshAt = 0, () => {
          this.providers.get(UU.id) === UU && (this.providers.delete(UU.id), this.refreshAt = 0)
        }
      }
      frame(UU, pU, aU) {
        if (aU >= this.refreshAt) {
          this.refreshAt = aU + 200, this.candidates = [];
          for (const pU of this.providers.values()) {
            if (!pU.enabled) continue;
            const aU = pU.getPoints().map((pU => {
              const aU = pU.position;
              return {
                point: pU,
                distance: Math.hypot(aU[0] - UU[0], aU[1] - UU[1], aU[2] - UU[2])
              }
            })).filter((UU => UU.distance <= pU.range)).sort(((UU, pU) => UU.distance - pU.distance)).slice(0, pU.limit);
            for (const {
                point: UU
              }
              of aU) this.candidates.push({
              provider: pU,
              point: UU
            })
          }
        }
        const EU = [];
        for (const {
            point: cU,
            provider: XU
          }
          of this.candidates) {
          if (!XU.enabled) continue;
          const aU = XU.uC ? XU.uC(cU) : cU.position;
          if (!aU) continue;
          const dU = TU(aU, UU, pU);
          Math.abs(dU) <= nU && EU.push(fU(cU, UU, pU, aU, dU))
        }
        return EU
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var PU = aU(5131),
      IU = aU(76);
    const ZU = [{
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
      xU = ZU.length;

    function zU(UU) {
      return UU >= xU ? 1 : UU + 1
    }
    const BU = "skyblockQuests",
      uU = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      YU = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function NU(UU) {
      let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const aU = Math.max(0, Math.floor(UU)),
        EU = Math.floor(aU % 1e3 / 100),
        cU = Math.floor(aU / 1e3),
        XU = cU % 60,
        dU = Math.floor(cU / 60),
        HU = dU % 60,
        sU = Math.floor(dU / 60),
        hU = UU => UU < 10 ? `0${UU}` : String(UU),
        DU = pU ? `.${EU}` : "";
      return sU > 0 ? `${sU}:${hU(HU)}:${hU(XU)}${DU}` : `${HU}:${hU(XU)}${DU}`
    }
    const LU = "skyblockDevQuests",
      GU = "none",
      SU = {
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
      iU = "Compressed Messy Stone",
      jU = {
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
      eU = ["Stone", "Diorite", "Andesite", "Granite"],
      QU = new Set(eU),
      tU = (Object.keys(jU), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });

    function JU(UU, pU) {
      if ("hub" === pU || "farming_1" === pU || "mining_1" === pU) return !QU.has(UU) || "hub" !== pU && "mining_1" !== pU ? Object.hasOwn(jU, UU) ? jU[UU] : void 0 : iU
    }
    const yU = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function kU(UU, pU) {
      const aU = Math.floor(5 * UU / (2 * pU + 1));
      return Math.min(4, Math.max(0, aU))
    }

    function oU(UU, pU, aU, EU, cU, XU) {
      const dU = 4 - kU(Math.floor(cU) - (UU - aU), aU);
      return 5 * kU(Math.floor(XU) - (pU - EU), EU) + dU
    }

    function gU(UU, pU, aU, EU, cU, XU, dU) {
      return ((cU - UU) / (aU + dU)) ** 2 + ((XU - pU) / (EU + dU)) ** 2 <= 1
    }

    function mU(UU) {
      let pU = 0;
      for (let aU = UU >>> 0; 0 !== aU; aU &= aU - 1) pU++;
      return pU
    }
    var wU = aU(789);
    var OU = aU(14237);
    var Up = aU(66581),
      pp = aU(66573),
      ap = aU(5128),
      Ep = aU(31),
      cp = aU(14002);
    const Xp = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      dp = 1e3;

    function Hp(UU) {
      return Math.max(0, UU)
    }

    function sp(UU) {
      return 1 + .01 * Hp(UU)
    }

    function hp(UU) {
      return 1 + .005 * Hp(UU)
    }

    function Dp(UU) {
      return 1 + .005 * Hp(UU)
    }

    function vp(UU) {
      return .01 * Hp(UU)
    }

    function Ap(UU) {
      return 150 / (150 + Hp(UU))
    }

    function np(UU) {
      return 1 + .002 * Hp(UU)
    }

    function Mp(UU) {
      return Math.round(10 * UU) / 10
    }

    function Kp(UU, pU) {
      switch (UU) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Mp(100 * (hp(pU) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Mp(100 * (sp(pU) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Mp(100 * (Dp(pU) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Mp(100 * vp(pU))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Mp(100 * (1 - Ap(pU)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Mp(100 * (np(pU) - 1))
          }
      }
    }

    function Vp(UU) {
      return "farming" === UU ? 200 : 100
    }

    function bp(UU, pU) {
      return Vp(UU) * pU * (pU + 1) / 2
    }

    function Cp(UU, pU) {
      if (!Number.isSafeInteger(UU) || UU < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const aU = Vp(pU),
        EU = UU => bp(pU, UU);
      let cU = Math.min(dp, Math.floor((Math.sqrt(8 * UU / aU + 1) - 1) / 2));
      return cU < dp && EU(cU + 1) <= UU ? cU++ : EU(cU) > UU && cU--, {
        totalXp: UU,
        level: cU,
        xpIntoLevel: UU - EU(cU),
        xpForNextLevel: cU === dp ? null : aU * (cU + 1)
      }
    }
    const rp = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Tp(UU) {
      return rp.has(UU)
    }
    const fp = new Set(AU.mb);

    function Wp(UU) {
      return fp.has(UU)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const qp = {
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
      lp = {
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
      Rp = {
        ...lp,
        ...Object.fromEntries(Object.entries(tU).map((UU => {
          let [pU, aU] = UU;
          return [pU, 9 * lp[aU]]
        })))
      },
      Fp = {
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
      Pp = {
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

    function Ip(UU, pU) {
      const aU = UU.split("|")[0];
      return "Air" === pU || pU === `Barkless ${UU}` ? Object.hasOwn(qp, aU) ? {
        skill: "foraging",
        amount: qp[aU]
      } : "Air" !== pU ? null : Object.hasOwn(Rp, UU) ? {
        skill: "mining",
        amount: Rp[UU]
      } : Tp(UU) ? {
        skill: "farming",
        amount: 10
      } : Wp(UU) ? {
        skill: "foraging",
        amount: 2
      } : Object.hasOwn(Fp, UU) ? {
        skill: "farming",
        amount: Fp[UU]
      } : Object.hasOwn(jU, UU) ? {
        skill: "farming",
        amount: 2
      } : null : null
    }
    const Zp = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      xp = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function zp(UU) {
      return `rgb(${xp[UU].join(", ")})`
    }

    function Bp(UU, pU, aU) {
      if (!aU) return UU(pU);
      const EU = {};
      for (const [cU, XU] of Object.entries(aU)) EU[cU] = "string" === typeof XU ? XU : UU(XU.translationKey);
      return UU(pU, EU)
    }
    class Yp {
      constructor(UU, pU) {
        this.now = UU, this.getJournal = pU, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(UU) {
        const pU = Np(UU);
        if (pU) this.pending.push(UU);
        else {
          const pU = this.pending.findIndex(Np);
          this.pending.splice(-1 === pU ? this.pending.length : pU, 0, UU)
        }
        return (null === this.current || null !== this.followUp && !pU) && (this.advance(), !0)
      }
      setHeld(UU) {
        return this.held = UU, !UU && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      rA() {
        const UU = this.getJournal(),
          pU = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === pU ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === pU || void 0 === pU ? void 0 : pU.kind) && UU && UU.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === pU || void 0 === pU ? void 0 : pU.kind)) {
          const UU = this.findFollowUp(this.current);
          if ("step" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || UU.questId !== pU.questId || UU.step.id !== pU.step.id) return this.showFollowUp(UU, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(UU, pU, aU) {
        var EU, cU, XU, dU;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, UU, aU);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, UU);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, UU, pU);
        const {
          questCompletionKind: HU,
          questCompletionNameKey: sU
        } = this.current, hU = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, DU = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, vU = "step" === (null === (EU = this.followUp) || void 0 === EU ? void 0 : EU.kind) ? this.followUp : null, AU = "explore" === (null === (cU = this.followUp) || void 0 === cU ? void 0 : cU.kind);
        let nU;
        return nU = AU ? UU("skyblockGame:questExploreTitle") : null !== vU ? "quest" === HU ? UU("skyblockGame:questNextQuestTitle", {
          quest: UU(vU.questNameKey)
        }) : UU("skyblockGame:questNextStepTitle") : UU("started" === HU ? "skyblockGame:questStartedTitle" : "quest" === HU ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? HU : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: nU,
          name: AU ? pU("skyblockGame:questExploreName") : null !== vU ? Bp(pU, vU.step.nameKey, vU.step.nameParams) : Bp(pU, sU, hU),
          description: AU ? pU("skyblockGame:questExploreDescription") : null === vU ? null : Bp(pU, vU.step.descriptionKey, vU.step.descriptionParams),
          reward: null === this.followUp && DU > 0 ? pU("skyblockGame:questCoinRewardSuffix", {
            amount: DU.toLocaleString(aU)
          }) : null,
          iconItem: null !== (XU = null === vU || void 0 === vU ? void 0 : vU.step.questIconItem) && void 0 !== XU ? XU : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== vU && (null === (dU = this.getJournal()) || void 0 === dU ? void 0 : dU.trackedQuestId) === vU.questId ? vU.step.nameKey : null
        }
      }
      getSkillLevelView(UU, pU, aU) {
        let {
          skill: EU,
          beforeLevel: cU,
          level: XU
        } = UU;
        const dU = Kp(EU, cU),
          HU = Kp(EU, XU);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: pU(`skyblockGame:${EU}`),
          name: pU("skyblockGame:skillLevelUp", {
            to: XU.toLocaleString(aU)
          }),
          description: dU.percent === HU.percent ? null : pU(`${HU.translationKey}Change`, {
            before: dU.percent.toLocaleString(aU),
            after: HU.percent.toLocaleString(aU)
          }),
          reward: null,
          iconItem: Zp[EU],
          accent: zp(EU),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(UU, pU) {
        let {
          landmarkNameKey: aU
        } = UU;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: pU("skyblockGame:landmarkDiscovered"),
          name: pU(aU),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(UU, pU, aU) {
        let {
          titleKey: EU,
          textKey: cU,
          params: XU = {},
          nameKeys: dU = {},
          iconItem: HU = null
        } = UU;
        const sU = {
          ...XU
        };
        for (const [hU, DU] of Object.entries(dU)) sU[hU] = pU(DU);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: pU(EU),
          name: aU(cU, sU),
          description: null,
          reward: null,
          iconItem: HU,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var UU;
        if (null !== this.followUp) return 5600;
        switch (null === (UU = this.current) || void 0 === UU ? void 0 : UU.questCompletionKind) {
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
      showFollowUp(UU, pU) {
        null === UU || this.held ? this.advance() : (this.followUp = UU, this.token++, this.shownAt = this.now(), this.expiresAt = null !== pU && void 0 !== pU ? pU : this.shownAt + this.durationMs())
      }
      findFollowUp(UU) {
        var pU;
        const aU = this.getJournal();
        if (!aU || this.hasPendingQuestPopup() || Np(UU)) return null;
        const EU = "started" === UU.questCompletionKind ? aU.active.some((pU => pU.id === UU.questCompletionQuestId)) : "quest" === UU.questCompletionKind ? aU.completed.some((pU => pU.id === UU.questCompletionQuestId)) : [...aU.active, ...aU.completed].some((pU => pU.id === UU.questCompletionQuestId && pU.subquests.some((pU => pU.id === UU.questCompletionStepId && "completed" === pU.status))));
        if (!EU) return null;
        if ("quest" === UU.questCompletionKind && 0 === aU.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const cU = aU.active.find((UU => UU.id === aU.trackedQuestId)),
          XU = null !== (pU = null === cU || void 0 === cU ? void 0 : cU.subquests.find((UU => "ready" === UU.status))) && void 0 !== pU ? pU : null === cU || void 0 === cU ? void 0 : cU.subquests.find((UU => "active" === UU.status));
        return XU ? {
          kind: "step",
          questId: cU.id,
          questNameKey: cU.nameKey,
          step: XU
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((UU => !Np(UU)))
      }
      advance() {
        var UU;
        this.current = this.held ? null : null !== (UU = this.pending.shift()) && void 0 !== UU ? UU : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Np(UU) {
      return Lp(UU.questCompletionKind)
    }

    function Lp(UU) {
      return "skillLevel" === UU || "landmark" === UU || "npcNote" === UU
    }
    var Gp = aU(67066),
      Sp = aU(67132);
    const ip = "undefined" !== typeof window && "changed" === new URLSearchParams(window.location.search).get("skyNavWrites");
    class jp {
      constructor(UU, pU) {
        this.element = UU, this.changedOnly = pU, this.written = new Map
      }
      repeats(UU, pU) {
        return !!this.changedOnly && (this.written.get(UU) === pU || (this.written.set(UU, pU), !1))
      }
      style(UU, pU) {
        this.repeats(UU, pU) || (this.element.style[UU] = pU)
      }
      variable(UU, pU) {
        this.repeats(UU, pU) || this.element.style.setProperty(UU, pU)
      }
      toggleClass(UU, pU) {
        this.repeats(UU, pU) || this.element.classList.toggle(UU, pU)
      }
      hidden(UU) {
        this.repeats("hidden", UU) || this.element.hidden === UU || (this.element.hidden = UU)
      }
      text(UU) {
        this.repeats("text", UU) || this.element.textContent === UU || (this.element.textContent = UU)
      }
      title(UU) {
        this.repeats("title", UU) || this.element.title === UU || (this.element.title = UU)
      }
    }
    var ep = aU(66826),
      Qp = aU(4822);
    const tp = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Jp(UU) {
      const pU = new Qp.j(UU);
      return {
        radius: 45,
        squareness: 3,
        wobbles: tp.map((UU => {
          let {
            lobes: aU,
            amount: EU
          } = UU;
          return {
            lobes: aU[Math.floor(pU.next() * aU.length)],
            amount: EU[0] + pU.next() * (EU[1] - EU[0]),
            phase: 2 * pU.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function yp(UU) {
      let {
        radius: pU,
        squareness: aU,
        wobbles: EU,
        samples: cU
      } = UU;
      const XU = [];
      for (let dU = 0; dU < cU; dU++) {
        const UU = 2 * Math.PI * dU / cU,
          HU = Math.cos(UU),
          sU = Math.sin(UU),
          hU = pU * (Math.abs(HU) ** aU + Math.abs(sU) ** aU) ** (-1 / aU) * EU.reduce(((pU, aU) => {
            let {
              lobes: EU,
              amount: cU,
              phase: XU
            } = aU;
            return pU + cU * Math.sin(EU * UU + XU)
          }), 1);
        XU.push(`${(50+hU*HU).toFixed(2)} ${(50+hU*sU).toFixed(2)}`)
      }
      return `M${XU.join("L")}Z`
    }
    var kp = aU(3847);
    const op = `${aU(7462).s}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class gp {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ip;
        this.changedOnly = UU, this.compassSpacing = 1, this.compassSize = {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.gM = !1, this.mountCompass = UU => {
          var pU;
          if (null === (pU = this.stopLayout) || void 0 === pU || pU.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !UU || this.gM) return;
          const aU = UU.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: this.part(UU),
            track: aU,
            label: this.part(UU.querySelector(".SkyblockCompassLabel"))
          }, aU.replaceChildren();
          for (let cU = 0; cU < 4; cU++) {
            const UU = document.createElement("span");
            UU.className = "SkyblockCompassCardinal", aU.appendChild(UU), this.cardinals.push(this.part(UU))
          }
          const EU = (0, ep.e)(op, [UU], this.layout);
          this.stopLayout = () => {
            EU(), aU.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = UU => {
          var pU;
          if (null === (pU = this.stopTerrain) || void 0 === pU || pU.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, UU && !this.gM && (this.terrain = this.part(UU), this.changedOnly)) {
            const pU = new ResizeObserver((() => {
              this.terrainShown = UU.offsetWidth > 0, this.render(this.frame)
            }));
            pU.observe(UU), this.stopTerrain = () => {
              pU.disconnect()
            }
          }
          this.render(this.frame)
        }, this.mountMinimapSearchArea = UU => {
          this.mountSearchArea("minimap", UU)
        }, this.mountMapSearchArea = UU => {
          this.mountSearchArea("map", UU)
        }, this.mountPlayer = UU => {
          this.player = UU && !this.gM ? this.part(UU) : null, this.render(this.frame)
        }, this.mountWaypoint = UU => {
          var pU, aU;
          if (null === (pU = this.stopWaypoint) || void 0 === pU || pU.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !UU || this.gM) return;
          const EU = UU.querySelector(".SkyblockQuestWaypointMarker");
          EU.replaceChildren((0, Sp.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: this.part(UU),
            marker: this.part(EU),
            clip: this.part(UU.querySelector(".SkyblockQuestWaypointTextClip")),
            text: this.part(UU.querySelector(".SkyblockQuestWaypointText")),
            label: this.part(UU.querySelector(".SkyblockQuestWaypointLabel")),
            distance: this.part(UU.querySelector(".SkyblockQuestWaypointDistance")),
            hint: this.part(UU.querySelector(".SkyblockQuestWaypointHint"))
          };
          const cU = () => {
              this.waypointMarkerSize = {
                width: EU.offsetWidth,
                height: EU.offsetHeight
              }, this.waypointInset = {
                x: EU.offsetWidth / 2 + 8,
                top: EU.offsetHeight + 8,
                bottom: 8
              }
            },
            XU = new ResizeObserver((() => {
              cU(), this.render(this.frame)
            }));
          XU.observe(EU, {
            box: "border-box"
          });
          const dU = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", dU), null === (aU = window.visualViewport) || void 0 === aU || aU.addEventListener("resize", dU), this.stopWaypoint = () => {
            var UU;
            XU.disconnect(), window.removeEventListener("resize", dU), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", dU)
          }, dU(), cU(), this.render(this.frame)
        }, this.mountWaypointOrigin = UU => {
          var pU;
          if (null === (pU = this.stopWaypointOrigin) || void 0 === pU || pU.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = UU && !this.gM ? Number(UU.dataset.notificationToken) : null, UU && !this.gM && !(0, kp.b)()) {
            const pU = {
              nameKey: UU.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = pU;
            const aU = () => {
                const aU = UU.getBoundingClientRect();
                pU.x = (aU.left + aU.width / 2) / window.innerWidth * 100, pU.y = (aU.top + aU.height / 2) / window.innerHeight * 100
              },
              EU = new ResizeObserver(aU);
            EU.observe(UU.parentElement), EU.observe(UU), window.addEventListener("resize", aU), this.stopWaypointOrigin = () => {
              EU.disconnect(), window.removeEventListener("resize", aU)
            }, aU()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const UU = this.compass.root.element,
            pU = getComputedStyle(UU),
            aU = getComputedStyle(document.documentElement),
            EU = parseFloat(aU.fontSize),
            cU = parseFloat(pU.getPropertyValue("--compass-icon-size")) * EU,
            XU = "1" === pU.getPropertyValue("--compass-fit-top").trim(),
            dU = XU ? 1 : 8,
            HU = Array.from(document.querySelectorAll(op), (UU => {
              var pU;
              return (null !== (pU = UU.querySelector(".MiddleTextTop")) && void 0 !== pU ? pU : UU).getBoundingClientRect()
            })).filter((UU => UU.width > 0 && UU.height > 0));
          let sU = (parseFloat(aU.getPropertyValue("--notchTop")) || 0) + dU,
            hU = "";
          if (XU) {
            const pU = window.innerWidth / 2,
              aU = UU.getBoundingClientRect().height,
              XU = [sU, ...HU.map((UU => Math.max(sU, UU.bottom + dU)))].sort(((UU, pU) => UU - pU));
            for (const UU of XU) {
              let XU = pU - 8;
              for (const EU of HU) EU.bottom + dU <= UU || EU.top >= UU + aU + dU || (XU = Math.min(XU, EU.right <= pU ? pU - EU.right - 8 : EU.left - pU - 8));
              const DU = 2 * XU - cU;
              if (DU >= 16 * EU) {
                hU = `${DU}px`, sU = UU;
                break
              }
            }
          }
          UU.style.maxWidth !== hU && (UU.style.maxWidth = hU);
          const DU = UU.getBoundingClientRect(),
            vU = this.compassSize.trackHalfWidth;
          if (DU.width > 0) {
            const UU = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: UU.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * cU / UU.width
          }
          if (!hU)
            for (const AU of HU) AU.right > DU.left - 8 && AU.left < DU.right + 8 && (sU = Math.max(sU, AU.bottom + dU));
          UU.style.top = `${sU}px`, this.compassSize.trackHalfWidth !== vU && this.render(this.frame)
        }
      }
      part(UU) {
        return new jp(UU, this.changedOnly)
      }
      mountSearchArea(UU, pU) {
        this.searchAreas[UU] = pU && !this.gM ? this.part(pU) : null, this.render(this.frame)
      }
      render(UU) {
        if (this.gM) return;
        if (this.frame = UU, this.compass && (this.compass.root.hidden(!UU), UU)) {
          const pU = this.compassSize.trackHalfWidth / 50;
          UU.compass.cardinals.forEach(((UU, aU) => {
            const EU = this.cardinals[aU];
            EU.text(UU.name), EU.hidden(UU.hidden), UU.hidden || EU.style("translate", UU.left * pU + "px")
          }));
          const aU = ++this.compassFrames;
          UU.compass.markers.forEach(((EU, cU) => {
            var XU;
            let dU = this.markers.get(EU.id);
            if (!dU) {
              const UU = document.createElement("span");
              UU.className = "SkyblockCompassMarker", dU = {
                part: this.part(UU),
                icon: "",
                seen: aU
              }, this.markers.set(EU.id, dU), this.compass.track.appendChild(UU)
            }
            dU.seen = aU;
            const {
              part: HU
            } = dU;
            dU.icon !== EU.icon && (dU.icon = EU.icon, HU.element.dataset.icon = EU.icon, HU.element.replaceChildren((0, Sp.e)(EU.icon))), HU.style("color", null !== (XU = EU.colour) && void 0 !== XU ? XU : ""), HU.style("translate", EU.left * pU + "px"), HU.style("zIndex", String(UU.compass.markers.length - cU)), HU.title(EU.name)
          }));
          for (const [UU, EU] of this.markers) EU.seen !== aU && (EU.part.element.remove(), this.markers.delete(UU));
          this.compass.label.text(UU.compass.label)
        }
        this.terrain && (this.terrain.hidden(!(null !== UU && void 0 !== UU && UU.player)), null !== UU && void 0 !== UU && UU.player && this.terrainShown && (this.terrain.style("transform", (0, XU.k)(UU.player)), this.terrain.variable("--minimap-icon-rotation", -UU.player.rotation + "rad")));
        const pU = null === UU || void 0 === UU ? void 0 : UU.searchArea;
        for (const aU of [this.terrainShown ? this.searchAreas.minimap : null, this.searchAreas.map])
          if (aU && (aU.hidden(!pU), pU)) {
            this.searchAreaPath.seed !== pU.shapeSeed && (this.searchAreaPath = {
              seed: pU.shapeSeed,
              d: yp(Jp(pU.shapeSeed))
            });
            const {
              element: UU
            } = aU;
            if (UU.dataset.shapeSeed !== pU.shapeSeed) {
              UU.dataset.shapeSeed = pU.shapeSeed;
              for (const pU of UU.querySelectorAll("path")) pU.setAttribute("d", this.searchAreaPath.d)
            }
            aU.style("left", `${pU.left}%`), aU.style("top", `${pU.top}%`), aU.style("width", `${pU.width}%`), aU.style("height", `${pU.height}%`)
          } if (this.player && (this.player.hidden(!(null !== UU && void 0 !== UU && UU.player) || UU.player.hidden), null !== UU && void 0 !== UU && UU.player && (this.player.style("left", `${UU.player.left}%`), this.player.style("top", `${UU.player.top}%`), this.player.variable("--map-player-rotation", -UU.player.rotation + "rad"))), this.waypoint) {
          const {
            root: pU,
            marker: aU,
            clip: EU,
            text: cU,
            label: XU,
            distance: dU,
            hint: HU
          } = this.waypoint, sU = !(null !== UU && void 0 !== UU && UU.waypoint) || null !== UU.waypoint.popupToken && UU.waypoint.popupToken !== this.waypointOriginToken;
          pU.hidden(sU);
          let hU = 1;
          const DU = this.waypointLaunch;
          if (!sU && DU && UU.waypoint.nameKey === DU.nameKey) {
            const UU = performance.now();
            DU.startedAt ??= UU, hU = Math.min(1, Math.max(0, (UU - DU.startedAt - 450) / 1e3)), aU.style("opacity", String(Math.min(1, (UU - DU.startedAt) / 150))), 1 === hU && (this.waypointLaunch = null)
          } else aU.style("opacity", ""), DU && null !== DU.startedAt && (this.waypointLaunch = null);
          if (pU.toggleClass("Launching", hU < 1), null !== UU && void 0 !== UU && UU.waypoint) {
            const pU = this.waypointInset,
              sU = "quest_talk" === UU.waypoint.markerIcon ? Op(UU.waypoint, this.waypointMarkerSize, this.viewport) : UU.waypoint,
              vU = (0, Gp.d)(sU, pU, this.viewport),
              AU = hU * hU * (3 - 2 * hU),
              nU = hU < 1 ? DU.x + (vU.x - DU.x) * AU : vU.x,
              MU = hU < 1 ? DU.y + (vU.y - DU.y) * AU : vU.y;
            aU.style("translate", `${nU}vw ${MU}vh`), EU.style("clipPath", `inset(${pU.top}px ${pU.x}px ${pU.bottom}px)`), cU.hidden(hU < 1 || !UU.waypoint.text), cU.style("opacity", String(1 - UU.waypoint.nearness)), UU.waypoint.text && cU.style("translate", `${UU.waypoint.text.x}vw ${UU.waypoint.text.y}vh`), XU.text(UU.waypoint.name), this.markerIcon !== UU.waypoint.markerIcon && (this.markerIcon = UU.waypoint.markerIcon, aU.element.replaceChildren((0, Sp.e)(this.markerIcon))), dU.text(UU.waypoint.distance), HU.hidden(null === UU.waypoint.hint), null !== UU.waypoint.hint && HU.text(UU.waypoint.hint)
          }
        }
      }
      dispose() {
        var UU, pU, aU;
        this.mountWaypointOrigin(null), this.render(null), null === (UU = this.stopLayout) || void 0 === UU || UU.call(this), this.stopLayout = null, null === (pU = this.stopWaypoint) || void 0 === pU || pU.call(this), this.stopWaypoint = null, this.compass = null, null === (aU = this.stopTerrain) || void 0 === aU || aU.call(this), this.stopTerrain = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.gM = !0
      }
    }
    const mp = .55,
      wp = .6;

    function Op(UU, pU, aU) {
      if (!UU.text || null === UU.blockHeight || 0 === UU.nearness) return UU;
      const EU = UU.blockHeight / 100 * aU.height,
        cU = -UU.nearness * (mp * EU + pU.width / 2),
        XU = UU.nearness * (wp * EU + pU.height / 2);
      return {
        ...UU,
        text: {
          x: UU.text.x + cU / aU.width * 100,
          y: UU.text.y + XU / aU.height * 100
        }
      }
    }
    var Ua = aU(67296);
    const pa = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class aa {
      constructor(UU, pU, aU, EU) {
        this.map = UU, this.quests = pU, this.compass = aU, this.display = new gp, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.gM = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
          metres: new Map,
          tenths: new Map
        }, this.translate = EU
      }
      setTranslator(UU, pU) {
        this.translate = UU, this.locale = pU, this.metresFormat = new Intl.NumberFormat(pU), this.texts.clear(), this.distanceTexts.metres.clear(), this.distanceTexts.tenths.clear()
      }
      translateCached(UU) {
        let pU = this.texts.get(UU);
        return void 0 === pU && (pU = this.translate(UU), this.texts.set(UU, pU)), pU
      }
      distanceText(UU, pU) {
        const aU = this.distanceTexts[pU],
          EU = Math.round("tenths" === pU ? 10 * UU : UU);
        let cU = aU.get(EU);
        if (void 0 === cU) {
          aU.size >= 500 && aU.clear();
          const XU = "tenths" === pU ? lU(UU, this.locale) : this.metresFormat.format(EU);
          cU = this.translate("skyblockGame:waypointDistance", {
            distance: XU
          }), aU.set(EU, cU)
        }
        return cU
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(UU, pU, aU) {
        if (this.gM) return;
        if (!UU) return this.snapshot = null, void this.display.render(null);
        const EU = this.map.getSnapshot().map,
          cU = aU.cameraHeading,
          dU = MU({
            ...this.display.compassSize,
            tanHalfFovX: aU.tanHalfFovX,
            pitch: aU.cameraPitch
          }),
          HU = [];
        if (EU)
          for (const XU of this.compass.frame(UU, cU, pU)) {
            const UU = KU(XU.offset, dU);
            null !== UU && HU.push({
              ...XU,
              left: UU
            })
          }
        const sU = RU(HU, this.display.compassSpacing),
          hU = WU(sU),
          DU = UU => {
            var pU;
            return null !== (pU = UU.displayName) && void 0 !== pU ? pU : this.translateCached(UU.nameKey)
          },
          vU = {
            compass: {
              markers: sU.map((UU => ({
                id: UU.id,
                icon: UU.icon,
                colour: UU.colour,
                name: DU(UU),
                left: UU.left
              }))),
              cardinals: Ua.b.map((UU => {
                let {
                  name: pU,
                  bearing: aU
                } = UU;
                const EU = KU(AU.e.computeShortestRotation(cU, aU), dU);
                return {
                  name: pU,
                  left: null !== EU && void 0 !== EU ? EU : 0,
                  hidden: null === EU
                }
              })),
              label: hU ? `${DU(hU)} \xb7 ${this.distanceText(hU.distance,hU.distance<10?"tenths":"metres")}` : ""
            },
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== EU && void 0 !== EU && EU.background) {
          const pU = UU[0] - EU.mapOrigin[0],
            aU = UU[2] - EU.mapOrigin[2],
            [dU, HU] = (0, XU.d)(pU, aU, EU.background.bounds);
          vU.player = {
            left: dU,
            top: HU,
            hidden: dU < 0 || HU < 0 || dU > 100 || HU > 100,
            rotation: (0, XU.g)(cU)
          }
        }
        const {
          waypoint: nU
        } = this.quests.getSnapshot();
        if ("search" === (null === nU || void 0 === nU ? void 0 : nU.questMarkerIcon) && null !== EU && void 0 !== EU && EU.background) {
          const {
            bounds: UU
          } = EU.background, [pU, aU] = (0, XU.d)(nU.position[0] - EU.mapOrigin[0], nU.position[2] - EU.mapOrigin[2], UU);
          vU.searchArea = {
            left: pU,
            top: aU,
            width: 6400 / (UU.mapMaxX - UU.mapMinX),
            height: 6400 / (UU.mapMaxZ - UU.mapMinZ),
            shapeSeed: nU.nameKey
          }
        }
        const VU = this.quests.getNotificationSnapshot(),
          bU = "completion" === (null === VU || void 0 === VU ? void 0 : VU.phase) && !Lp(VU.kind);
        if (nU && !bU) {
          const {
            position: pU
          } = nU, EU = Math.hypot(pU[0] - UU[0], pU[1] - UU[1], pU[2] - UU[2]), cU = "talk" === nU.questMarkerIcon ? Math.min(1, Math.max(0, (10 - EU) / 5)) : 0, XU = aU.projectWorldPosToViewport(pU), dU = cU > 0 && XU ? aU.projectWorldPosToViewport([pU[0], pU[1] - 1, pU[2]]) : null, {
            x: HU,
            y: sU
          } = null !== XU && void 0 !== XU ? XU : aU.projectWorldPosToScreenPos(pU);
          vU.waypoint = {
            x: HU,
            y: sU,
            text: XU,
            nearness: cU * cU * (3 - 2 * cU),
            blockHeight: XU && dU ? dU.y - XU.y : null,
            name: this.translateCached(nU.nameKey),
            nameKey: nU.nameKey,
            markerIcon: nU.questMarkerIcon ? pa[nU.questMarkerIcon] : "quest",
            popupToken: (null === VU || void 0 === VU ? void 0 : VU.waypointNameKey) === nU.nameKey ? VU.token : null,
            distance: this.distanceText(EU, "metres"),
            hint: "search" === nU.questMarkerIcon && Math.hypot(pU[0] - UU[0], pU[2] - UU[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = vU, this.display.render(vU)
      }
      dispose() {
        this.gM = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Ea = "skyblockSkillsView";
    class ca extends hU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU,
          EU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          cU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => UU;
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = pU, this.translate = aU, this.locale = EU, this.itemName = cU, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(UU, pU, aU) {
        this.translate = UU, pU !== this.locale && (this.numberFormat = new Intl.NumberFormat(pU)), this.locale = pU, this.itemName = aU, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(UU) {
        let pU = this.skillText.get(UU);
        return pU || (pU = {
          label: this.translate(`skyblockGame:${UU}`),
          description: this.translate(`skyblockGame:${UU}Description`)
        }, this.skillText.set(UU, pU)), pU
      }
      sources(UU) {
        if ("mining" === UU || "fishing" === UU) return this.buildSources(UU);
        let pU = this.sourceText.get(UU);
        return pU || (pU = this.buildSources(UU), this.sourceText.set(UU, pU)), pU
      }
      buildSources(UU) {
        const pU = this.translate;
        return "exploration" === UU ? [pU("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), pU("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === UU ? [pU("skyblockGame:logSource", {
          xp: this.number(qp["Maple Log"])
        })] : "combat" === UU ? [pU("skyblockGame:creatureKillSource"), pU("skyblockGame:noEnvironmentalXp")] : "farming" === UU ? [pU("skyblockGame:cropSource", {
          xp: this.number(Fp["Wheat|FreshlyGrown"])
        }), pU("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), pU("skyblockGame:noYoungCropXp")] : Object.entries("mining" === UU ? Rp : Pp).map((UU => {
          let [aU, EU] = UU;
          return pU("skyblockGame:itemXpSource", {
            item: this.itemName(aU),
            xp: this.number(EU)
          })
        }))
      }
      number(UU) {
        return this.numberFormat.format(UU)
      }
      benefit(UU, pU) {
        const aU = Kp(UU, pU);
        return this.translate(aU.translationKey, {
          bonus: this.number(aU.percent)
        })
      }
      bA(UU) {
        if (!this.gM) {
          if ("snapshot" === UU.kind) this.progress = UU.progress, this.pending.clear(), this.recent = null;
          else if ("award" === UU.kind && this.progress) {
            const {
              award: pU
            } = UU;
            this.progress = {
              ...this.progress,
              [pU.skill]: pU.after
            };
            for (const [UU, EU] of this.pending) EU.skill === pU.skill && this.pending.delete(UU);
            const aU = pU.after.level > pU.before.level;
            this.recordGain(pU.skill, pU.amount, aU ? ++this.nextLevelUpToken : null), aU && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: pU.skill,
              beforeLevel: pU.before.level,
              level: pU.after.level
            })
          } else {
            if ("rejectBlock" === UU.kind) return void this.rejectBlock(UU.position);
            if ("open" === UU.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(UU, pU, aU) {
        if (!this.progress || this.gM || aU) return;
        const EU = Ip(pU, "Air");
        if (!EU) return;
        const cU = UU.join(",");
        if (this.pending.has(cU)) return;
        const XU = this.predictedProgress(EU.skill).totalXp + EU.amount;
        Number.isSafeInteger(XU) && (this.pending.set(cU, {
          ...EU,
          expires: this.now() + 2e3
        }), this.recordGain(EU.skill, 0), this.emit())
      }
      rejectBlock(UU) {
        this.pending.delete(UU.join(",")) && this.emit()
      }
      rA() {
        if (this.gM) return;
        let UU = !1;
        for (const [pU, aU] of this.pending) aU.expires <= this.now() && (this.pending.delete(pU), UU = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, UU = !0), UU && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(UU, pU) {
        var aU, EU;
        let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const XU = (null === (aU = this.recent) || void 0 === aU ? void 0 : aU.skill) === UU && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          dU = (null === (EU = this.recent) || void 0 === EU ? void 0 : EU.skill) === UU && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: UU,
          confirmed: XU + pU,
          expires: this.now() + 3e3,
          levelUpToken: null !== cU && void 0 !== cU ? cU : dU
        }
      }
      pendingXp(UU) {
        let pU = 0;
        for (const aU of this.pending.values()) aU.skill === UU && (pU += aU.amount);
        return pU
      }
      predictedProgress(UU) {
        const pU = this.progress[UU],
          aU = this.pendingXp(UU);
        return aU ? Cp(pU.totalXp + aU, UU) : pU
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var UU, pU, aU;
        const EU = this.progress ? Xp.map((UU => {
            const pU = this.predictedProgress(UU);
            return {
              ...this.text(UU),
              icon: Zp[UU],
              benefit: this.benefit(UU, pU.level),
              sources: this.sources(UU),
              id: UU,
              selected: UU === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(pU.level)
              }),
              xp: null === pU.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(pU.xpIntoLevel),
                target: this.number(pU.xpForNextLevel)
              }),
              percent: null === pU.xpForNextLevel ? 100 : Math.min(100, pU.xpIntoLevel / pU.xpForNextLevel * 100)
            }
          })) : [],
          cU = EU.find((UU => {
            var pU;
            return UU.id === (null === (pU = this.recent) || void 0 === pU ? void 0 : pU.skill)
          })),
          XU = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: EU,
          detail: null !== (UU = EU.find((UU => UU.selected))) && void 0 !== UU ? UU : null,
          overallLevel: this.progress ? Xp.reduce(((UU, pU) => UU + this.predictedProgress(pU).level), 0) : null,
          hud: cU && XU > 0 ? {
            skill: cU,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(XU)
            }),
            levelUpToken: null !== (pU = null === (aU = this.recent) || void 0 === aU ? void 0 : aU.levelUpToken) && void 0 !== pU ? pU : null,
            colour: zp(cU.id)
          } : null
        }
      }
    }
    const Xa = Math.max(1600, 600, 950) + 400,
      da = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Ha = "skyblockQuestsView",
      sa = "skyblockQuestNotificationView";
    class ha extends hU {
      constructor(UU, pU, aU) {
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          HU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(UU, cU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = pU, this.translate = aU, this.now = XU, this.locale = dU, this.publishNotification = HU, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var UU, pU;
          this.selected = null !== (UU = null === (pU = this.authoritative) || void 0 === pU ? void 0 : pU.trackedQuestId) && void 0 !== UU ? UU : null, this.show()
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const UU = this.snapshot.detail;
          !this.gM && null !== UU && void 0 !== UU && UU.canTrack && (this.trackReplyDeadline = this.now() + EU.c, this.requestTracking(UU.id), this.emit())
        }, this.viewDialogue = () => {
          const UU = this.snapshot.detail;
          var pU;
          UU && (null === (pU = this.onViewDialogue) || void 0 === pU || pU.call(this, UU.id))
        }, this.notifications = new Yp(XU, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var UU, pU;
        return null !== (UU = null === (pU = this.authoritative) || void 0 === pU ? void 0 : pU.trackedQuestId) && void 0 !== UU ? UU : null
      }
      notify(UU) {
        !this.gM && this.notifications.enqueue(UU) && this.emitNotification()
      }
      setNotificationsHeld(UU) {
        (this.notifications.setHeld(UU) || UU) && this.emitNotification()
      }
      rA() {
        var UU, pU;
        if (this.gM) return;
        this.notifications.rA() && this.emitNotification();
        let aU = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, aU = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, aU = !0);
        const EU = Da(this.authoritative);
        null !== EU && void 0 !== EU && null !== (UU = EU.questClock) && void 0 !== UU && UU.running && this.clockText(EU) !== (null === (pU = this.snapshot.tracked) || void 0 === pU ? void 0 : pU.clock) && (aU = !0), aU && this.emit()
      }
      setTranslator(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = UU, this.locale = pU, this.emitNotification(), this.emit()
      }
      bA(UU) {
        if (!this.gM)
          if ("completion" === UU.kind) this.notify(UU.questCompletion);
          else if ("landmark" === UU.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: UU.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === UU.kind) {
          var pU, aU, EU;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: UU.npcNoteTitleKey,
            textKey: UU.npcNoteTextKey,
            params: null !== (pU = UU.npcNoteParams) && void 0 !== pU ? pU : {},
            nameKeys: null !== (aU = UU.npcNoteNameKeys) && void 0 !== aU ? aU : {},
            iconItem: null !== (EU = UU.npcNoteIconItem) && void 0 !== EU ? EU : null
          })
        } else if ("open" === UU.kind) this.show();
        else if ("guidance" === UU.kind) this.waypoint = UU.waypoint, this.compassTarget = UU.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === UU.kind) {
          this.authoritative = UU.snapshot, this.notifications.rA() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const pU = this.trackedStepPulse;
          this.updateTrackedStepPulse(UU.snapshot), this.emit(), this.trackedStepPulse > pU && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.gM || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var UU;
        return null !== (UU = this.translateWithIcons) && void 0 !== UU ? UU : this.translate
      }
      clockText(UU) {
        const pU = UU.questClock;
        if (!pU) return null;
        const aU = pU.elapsedMs + (pU.running ? this.now() - this.receivedAt : 0);
        return void 0 === pU.countdownFromMs ? NU(aU, !1) : NU(1e3 * Math.ceil(Math.max(0, pU.countdownFromMs - aU) / 1e3), !1)
      }
      updateTrackedStepPulse(UU) {
        var pU, aU, EU;
        const cU = Da(UU);
        if (!cU) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const XU = UU => cU.subquests.filter((pU => UU(pU.status))).map((UU => UU.id)),
          dU = XU((UU => "completed" === UU || "skipped" === UU)),
          HU = XU((UU => "locked" !== UU)),
          sU = (null === (pU = this.trackedSteps) || void 0 === pU ? void 0 : pU.questId) === cU.id && cU.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (sU) {
          const UU = dU.filter((UU => !sU.finished.has(UU))),
            pU = XU((UU => "active" === UU || "ready" === UU)).filter((UU => !sU.unlocked.has(UU)));
          UU.length > 0 && this.trackedStepPulse++, (UU.length > 0 || pU.length > 0) && (this.trackedChange = {
            finished: new Set(UU),
            unlocked: new Set(pU),
            expiresAt: this.now() + Xa
          })
        } else {
          var hU;
          this.trackedStepPulse = (null === (hU = this.trackedSteps) || void 0 === hU ? void 0 : hU.questId) === cU.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: cU.id,
          progress: cU.progress,
          finished: new Set([...null !== (aU = null === sU || void 0 === sU ? void 0 : sU.finished) && void 0 !== aU ? aU : [], ...dU]),
          unlocked: new Set([...null !== (EU = null === sU || void 0 === sU ? void 0 : sU.unlocked) && void 0 !== EU ? EU : [], ...HU])
        }
      }
      entry(UU, pU) {
        var aU, EU;
        const cU = UU.id === (null === (aU = this.authoritative) || void 0 === aU ? void 0 : aU.trackedQuestId),
          XU = null !== this.trackReplyDeadline,
          dU = this.questTextTranslator(),
          HU = UU.subquests.map((pU => {
            var aU, EU, XU, HU, sU, hU;
            const DU = null !== (aU = pU.handInNpcName) && void 0 !== aU ? aU : UU.giverName,
              vU = this.translate("skyblockGame:progress", {
                current: pU.progress.toLocaleString(this.locale),
                target: pU.target.toLocaleString(this.locale)
              }),
              AU = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: DU ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [pU.status],
              nU = "active" === pU.status || "ready" === pU.status;
            return {
              id: pU.id,
              name: Bp(dU, pU.nameKey, pU.nameParams),
              description: Bp(dU, pU.descriptionKey, pU.descriptionParams),
              progress: vU,
              status: pU.status,
              statusLabel: AU ? this.translate(AU, {
                npc: DU
              }) : vU,
              iconItem: nU && null !== (EU = pU.questIconItem) && void 0 !== EU ? EU : null,
              barPercent: "active" === pU.status && pU.showsProgressBar ? Math.min(100, 100 * pU.progress / pU.target) : null,
              justFinished: cU && null !== (XU = null === (HU = this.trackedChange) || void 0 === HU ? void 0 : HU.finished.has(pU.id)) && void 0 !== XU && XU,
              justUnlocked: cU && null !== (sU = null === (hU = this.trackedChange) || void 0 === hU ? void 0 : hU.unlocked.has(pU.id)) && void 0 !== sU && sU
            }
          }));
        return {
          id: UU.id,
          name: Bp(dU, UU.nameKey, UU.nameParams),
          description: Bp(dU, UU.descriptionKey, UU.descriptionParams),
          progress: pU ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: UU.progress.toLocaleString(this.locale),
            target: UU.target.toLocaleString(this.locale)
          }),
          completed: pU,
          tracked: cU,
          selected: UU.id === this.selected,
          canTrack: !pU && !cU && !XU,
          trackLabel: this.translate(cU ? "skyblockGame:trackingQuest" : XU ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== UU.id,
          subquests: HU,
          focusStep: null !== (EU = HU.find((UU => null !== UU.barPercent))) && void 0 !== EU ? EU : null,
          clock: this.clockText(UU)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var UU, pU, aU, EU, cU, XU, dU, HU, sU, hU;
        const DU = [...null !== (UU = null === (pU = this.authoritative) || void 0 === pU ? void 0 : pU.active) && void 0 !== UU ? UU : [], ...null !== (aU = null === (EU = this.authoritative) || void 0 === EU ? void 0 : EU.completed) && void 0 !== aU ? aU : []];
        var vU, AU, nU, MU;
        DU.some((UU => UU.id === this.selected)) || (this.selected = null !== (vU = null !== (AU = null === (nU = this.authoritative) || void 0 === nU ? void 0 : nU.trackedQuestId) && void 0 !== AU ? AU : null === (MU = DU[0]) || void 0 === MU ? void 0 : MU.id) && void 0 !== vU ? vU : null);
        const KU = null !== (cU = null === (XU = this.authoritative) || void 0 === XU ? void 0 : XU.active.map((UU => this.entry(UU, !1)))) && void 0 !== cU ? cU : [];
        KU.sort(((UU, pU) => Number(pU.tracked) - Number(UU.tracked)));
        const VU = null !== (dU = null === (HU = this.authoritative) || void 0 === HU ? void 0 : HU.completed.map((UU => this.entry(UU, !0)))) && void 0 !== dU ? dU : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: KU,
          completed: VU,
          completedExpanded: this.completedExpanded,
          detail: null !== (sU = [...KU, ...VU].find((UU => UU.selected))) && void 0 !== sU ? sU : null,
          tracked: null !== (hU = KU.find((UU => UU.tracked))) && void 0 !== hU ? hU : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function Da(UU) {
      var pU;
      return null !== (pU = null === UU || void 0 === UU ? void 0 : UU.active.find((pU => pU.id === UU.trackedQuestId))) && void 0 !== pU ? pU : null
    }
    const va = "skyblockDungeonsView";
    class Aa extends hU {
      constructor(UU, pU) {
        let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          EU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = pU, this.locale = aU, this.requestEnter = EU, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const UU = this.pickerEntry(),
            pU = null === UU || void 0 === UU ? void 0 : UU.difficulties[this.pageIndex];
          void 0 !== pU && null !== pU.unlockedBoss && (this.close(), this.requestEnter(UU.id, pU.difficulty))
        }
      }
      setTranslator(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = UU, this.locale = pU, this.emit()
      }
      bA(UU) {
        var pU, aU;
        if (!this.gM) return "open" === UU.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== UU.kind ? "snapshot" === UU.kind && (this.authoritative = UU.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (pU = null === (aU = this.pickerEntry()) || void 0 === aU ? void 0 : aU.difficulties.length) && void 0 !== pU ? pU : 1) - 1)), null === UU.snapshot && this.open ? this.close() : this.emit()) : this.choose(UU.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(UU) {
        var pU;
        const aU = null === (pU = this.authoritative) || void 0 === pU ? void 0 : pU.dungeons.find((pU => pU.id === UU));
        void 0 !== aU ? this.open && this.pickerDungeonId === UU || (this.pickerDungeonId = UU, this.pageIndex = Math.max(0, aU.difficulties.findLastIndex((UU => null !== UU.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${UU}`)
      }
      turnTo(UU) {
        var pU, aU;
        const EU = null !== (pU = null === (aU = this.pickerEntry()) || void 0 === aU ? void 0 : aU.difficulties.length) && void 0 !== pU ? pU : 0;
        UU < 0 || UU >= EU || UU === this.pageIndex || (this.pageIndex = UU, this.emit())
      }
      pickerEntry() {
        var UU, pU;
        return null !== (UU = null === (pU = this.authoritative) || void 0 === pU ? void 0 : pU.dungeons.find((UU => UU.id === this.pickerDungeonId))) && void 0 !== UU ? UU : null
      }
      difficulty(UU) {
        const pU = UU.completions > 0,
          aU = null === UU.bestMs ? null : NU(UU.bestMs);
        return {
          difficulty: UU.difficulty,
          label: this.translate(uU[UU.difficulty]),
          colour: YU[UU.difficulty],
          beaten: pU,
          bestTime: aU,
          completions: UU.completions,
          summary: pU ? [null === aU ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: aU
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: UU.completions.toLocaleString(this.locale)
          })].filter((UU => null !== UU)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(UU) {
        const pU = UU.difficulties.map((UU => this.difficulty(UU))),
          aU = pU.filter((UU => UU.beaten)).length;
        return {
          id: UU.id,
          name: this.translate(UU.nameKey),
          selected: UU.id === this.selected,
          beatenSummary: `${aU} / ${pU.length}`,
          difficulties: pU
        }
      }
      picker() {
        const UU = this.pickerEntry();
        if (null === UU || 0 === UU.difficulties.length) return null;
        const pU = UU.difficulties.map(((pU, aU) => {
          var EU, cU, XU, dU;
          const HU = pU.unlockedBoss,
            sU = null === HU ? this.lockedHint(UU, aU) : null;
          return {
            ...this.difficulty(pU),
            unlocked: null !== HU,
            bossName: null === HU ? null : this.translate(HU.bossNameKey),
            bossMobType: null !== (EU = null === HU || void 0 === HU ? void 0 : HU.bossMobType) && void 0 !== EU ? EU : null,
            bossMobVariation: null !== (cU = null === HU || void 0 === HU ? void 0 : HU.bossMobVariation) && void 0 !== cU ? cU : null,
            lockedHint: null !== (XU = null === sU || void 0 === sU ? void 0 : sU.text) && void 0 !== XU ? XU : null,
            lockedHintHighlight: null !== (dU = null === sU || void 0 === sU ? void 0 : sU.highlight) && void 0 !== dU ? dU : null,
            current: aU === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(UU.nameKey),
          pages: pU,
          page: pU[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < pU.length - 1
        }
      }
      lockedHint(UU, pU) {
        var aU, EU, cU;
        if (0 === pU && "number" === typeof UU.combatLevelLock) {
          const pU = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: UU.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: pU,
            colour: zp("combat"),
            icon: Zp.combat
          })
        }
        const XU = null !== (aU = null === (EU = this.authoritative) || void 0 === EU ? void 0 : EU.dungeons) && void 0 !== aU ? aU : [],
          dU = pU > 0 ? UU : null !== (cU = XU[XU.indexOf(UU) - 1]) && void 0 !== cU ? cU : null,
          HU = pU > 0 ? UU.difficulties[pU - 1] : null === dU || void 0 === dU ? void 0 : dU.difficulties[0];
        if (null === dU || void 0 === HU) return null;
        const sU = this.translate(dU.nameKey);
        if (null === HU.unlockedBoss) return dU === UU ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, HU.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: sU
        }, HU.difficulty);
        const hU = this.translate(HU.unlockedBoss.bossNameKey);
        return dU === UU ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: hU
        }, HU.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: hU,
            dungeon: sU
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(UU, pU, aU) {
        return this.hintHighlighting(UU, pU, "difficulty", {
          name: this.translate(uU[aU]),
          colour: YU[aU],
          icon: null
        })
      }
      hintHighlighting(UU, pU, aU, EU) {
        let {
          name: cU,
          colour: XU,
          icon: dU
        } = EU;
        const HU = this.translate(UU, {
          ...pU,
          [aU]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(UU, {
            ...pU,
            [aU]: cU
          }),
          highlight: 2 === HU.length ? {
            before: HU[0],
            name: cU,
            after: HU[1],
            colour: XU,
            icon: dU
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var UU, pU, aU;
        const EU = null !== (UU = null === (pU = this.authoritative) || void 0 === pU ? void 0 : pU.dungeons) && void 0 !== UU ? UU : [];
        var cU, XU;
        EU.some((UU => UU.id === this.selected)) || (this.selected = null !== (cU = null === (XU = EU[0]) || void 0 === XU ? void 0 : XU.id) && void 0 !== cU ? cU : null);
        const dU = EU.map((UU => this.entry(UU)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: dU,
          detail: null !== (aU = dU.find((UU => UU.selected))) && void 0 !== aU ? aU : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const na = ["mining", "farming", "foraging", "fishing", "combat"],
      Ma = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Ka = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Va() {
      for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
      return pU.map(((UU, pU) => ({
        amount: UU,
        coins: Ma[pU],
        xp: Ka[pU]
      })))
    }
    const ba = Va(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Ca = Va(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      ra = Va(50, 100, 250, 500, 1e3, 2500, 5e3),
      Ta = Va(25, 50, 100, 250, 500, 1e3),
      fa = Va(10, 25, 50, 100, 250, 500, 1e3),
      Wa = Va(1, 5, 10, 25, 50);

    function qa(UU, pU) {
      return {
        id: UU,
        category: "fishing",
        item: pU,
        drops: [pU],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fa
      }
    }
    const la = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Ca
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: ra
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: ra
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Ta
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Ta
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Ca
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: ba
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: ba
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: ba
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: ra
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Ca
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Ca
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Ca
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: ra
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: ra
      }, qa("wheatfish", "Wheatfish"), qa("darter", "Darter"), qa("sunset_minnow", "Sunset Minnow"), qa("root_flounder", "Root Flounder"), qa("greenfin_loach", "Greenfin Loach"), qa("red_strongfish", "Red Strongfish"), qa("green_strongfish", "Green Strongfish"), qa("boomerang_fish", "Boomerang Fish"), qa("seahorse", "Seahorse"), qa("spined_stickleback", "Spined Stickleback"), qa("moon_strongfish", "Moon Strongfish"), qa("boulder_bass", "Boulder Bass"), qa("grass_snapper", "Grass Snapper"), qa("crystal_wheatfish", "Crystalized Wheatfish", Wa), qa("moonstone_pupfish", "Moonstone Pupfish", Wa), qa("reedglass_minnow", "Reedglass Minnow"), qa("mangrove_herring", "Mangrove Herring"), qa("mudline_perch", "Mudline Perch"), qa("coastal_mullet", "Coastal Mullet"), qa("reef_sardine", "Reef Sardine"), qa("root_perch", "Root Perch"), qa("driftwood_catfish", "Driftwood Catfish"), qa("aether_minnow", "Aether Minnow"), qa("needlefish", "Tri-Pointed Needlefish"), qa("threadfin_bream", "Threadfin Bream"), qa("mudbelly_tilapia", "Mudbelly Tilapia"), qa("rotslab_eel", "Rotslab Eel"), qa("polarflash_electron", "Polarflash Electron"), qa("mireback_carp", "Mireback Carp"), qa("blackwater_bream", "Blackwater Bream"), qa("stone_grouper", "Stone Grouper"), qa("shadeback_ray", "Shadeback Ray"), qa("glacial_silverfish", "Glacial Silverfish"), qa("hatchetfish", "Hatchetfish"), qa("moonlit_boomerang", "Moonlit Boomerang Fish"), qa("murkborne_ray", "Murkborne Ray"), qa("bamboo_catfish", "Bamboo Catfish"), qa("mossback_arapaima", "Mossback Arapaima"), qa("murk_stingray", "Murk Stingray"), qa("channel_sawfish", "Channel Sawfish"), qa("boned_sturgeon", "Boned Sturgeon"), qa("oarfish", "Oarfish"), qa("snakehead", "Snakehead", Wa), qa("eldertide_leviathan", "Eldertide Leviathan", Wa), qa("pithead", "Pithead"), qa("electric_eel", "Electric Eel"), qa("shadow_darter", "Shadow Darter"), qa("abyss_carp", "Abyss Carp"), qa("nomai_moray", "Nomai Moray"), qa("silver_dragonfish", "Silver Dragonfish"), qa("giant_moray", "Giant Moray"), qa("coelacanth", "Coelacanth", Wa), qa("frost_herring", "Frost Herring"), qa("permafrost_halibut", "Permafrost Halibut"), qa("glacial_lanternfish", "Glacial Lanternfish"), qa("frozen_grenadier", "Frozen Grenadier"), qa("blackfin_icefish", "Blackfin Icefish"), qa("moonfish", "Moonfish"), qa("alpha_strongfish", "Alpha Moon Strongfish"), qa("deep_lanternfish", "Deepwater Lanternfish", Wa), qa("pearlescent_moonfish", "Pearlescent Moonfish", Wa), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Ca
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Ta
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Ta
      }],
      Ra = (new Map(la.map((UU => [UU.id, UU]))), new Map),
      Fa = new Map;
    for (const Ps of la) {
      for (const [UU, pU] of Object.entries(null !== (Pa = Ps.blocks) && void 0 !== Pa ? Pa : {})) {
        var Pa;
        Ra.set(UU, {
          collection: Ps,
          amount: pU
        })
      }
      for (const UU of null !== (Ia = Ps.drops) && void 0 !== Ia ? Ia : []) {
        var Ia;
        Fa.set(UU, Ps)
      }
    }

    function Za(UU, pU) {
      let aU = 0;
      for (; aU < UU.tiers.length && pU >= UU.tiers[aU].amount;) aU++;
      return aU
    }
    const xa = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function za(UU) {
      return xa[UU - 1]
    }
    const Ba = "skyblockCollectionsView";
    class ua extends hU {
      constructor(UU, pU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          EU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU => UU;
        super(UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = pU, this.locale = aU, this.itemName = EU, this.counts = null, this.category = "mining", this.selected = la[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = UU => {
          this.category = UU, this.selected = this.inCategory(UU)[0].id, this.emit()
        }, this.select = UU => {
          this.selected = UU, this.emit()
        }
      }
      setTranslator(UU, pU, aU) {
        this.translate = UU, this.locale = pU, this.itemName = aU, this.emit()
      }
      bA(UU) {
        if (!this.gM)
          if ("collOpen" !== UU.kind) {
            (UU.collFull || null === this.counts) && (this.counts = new Map);
            for (const [pU, aU] of UU.collCounts) this.counts.set(pU, aU);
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
        var UU;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const pU = this.inCategory(this.category).map((UU => this.collectionView(UU))),
          aU = la.reduce(((UU, pU) => UU + this.tierOf(pU)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: na.map((UU => this.categoryView(UU))),
          collections: pU,
          detail: null !== (UU = pU.find((UU => UU.selected))) && void 0 !== UU ? UU : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(aU)
          })
        }
      }
      categoryView(UU) {
        const pU = this.inCategory(UU),
          aU = pU.reduce(((UU, pU) => UU + this.tierOf(pU)), 0),
          EU = pU.reduce(((UU, pU) => UU + pU.tiers.length), 0);
        return {
          id: UU,
          label: this.translate(`skyblockGame:${UU}`),
          icon: Zp[UU],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(aU),
            target: this.number(EU)
          }),
          selected: UU === this.category
        }
      }
      collectionView(UU) {
        var pU, aU;
        const EU = null !== (pU = this.counts.get(UU.id)) && void 0 !== pU ? pU : 0,
          cU = Za(UU, EU),
          XU = null !== (aU = UU.tiers[cU]) && void 0 !== aU ? aU : null,
          dU = 0 === cU ? 0 : UU.tiers[cU - 1].amount;
        return {
          id: UU.id,
          name: this.itemName(UU.item),
          icon: UU.item,
          selected: UU.id === this.selected,
          locked: 0 === EU,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(EU)
          }),
          tier: 0 === cU ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(cU),
          percent: null === XU ? 100 : Math.min(100, (EU - dU) / (XU.amount - dU) * 100),
          progress: null === XU ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(EU),
            target: this.number(XU.amount)
          }),
          nextReward: null === XU ? null : this.reward(UU, XU.coins, XU.xp)
        }
      }
      reward(UU, pU, aU) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(pU),
          xp: this.number(aU),
          skill: this.translate(`skyblockGame:${UU.category}`)
        })
      }
      tierLabel(UU) {
        return this.translate("skyblockGame:collectionTier", {
          tier: za(UU)
        })
      }
      tierOf(UU) {
        var pU;
        return Za(UU, null !== (pU = this.counts.get(UU.id)) && void 0 !== pU ? pU : 0)
      }
      inCategory(UU) {
        return la.filter((pU => pU.category === UU))
      }
      number(UU) {
        return UU.toLocaleString(this.locale)
      }
    }
    const Ya = "skyblockPortalTransitView",
      Na = "skyblockPortalArrival";
    class La {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Ov = UU, this.storage = pU, this.now = aU, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      bA(UU) {
        const pU = {
          zoneNameKey: UU.transitZoneNameKey,
          variation: UU.transitZoneVariation,
          colour: UU.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Na, pU), this.show("departure", pU.zoneNameKey, pU.colour, UU.transitDurationMs, UU.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Na)
        }))
      }
      resumeArrival(UU) {
        const pU = this.storage.getItem(Na);
        this.storage.removeItem(Na), null === pU || pU.variation !== UU || this.now() - pU.departedAt > 3e4 || this.show("arrival", pU.zoneNameKey, pU.colour, 3200, 2e4)
      }
      finishArrival(UU) {
        var pU;
        "arrival" === (null === (pU = this.view) || void 0 === pU ? void 0 : pU.phase) && this.view.token === UU && (this.clearTimer(), this.view = null, this.Ov(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(UU, pU, aU, EU, cU, XU) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: UU,
          zoneNameKey: pU,
          colour: aU,
          durationMs: EU
        }, this.Ov(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Ov(null), null === XU || void 0 === XU || XU()
        }), cU)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Ga = "skyblockDailyRewardView",
      Sa = "skyblockDailyRewardCoin";
    class ia {
      constructor(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          dU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          HU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          sU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Ov = UU, this.isBusy = pU, this.holdQuestPopups = aU, this.onHeldCoinsChanged = EU, this.onCoinLanded = cU, this.onStarted = XU, this.onFinished = dU, this.onItemLanded = HU, this.now = sU, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var UU, pU;
        return null !== (UU = null === (pU = this.playing) || void 0 === pU ? void 0 : pU.view) && void 0 !== UU ? UU : null
      }
      getHeldCoins() {
        var UU, pU;
        let aU = 0;
        for (const EU of this.held) aU += EU.coins;
        return aU - (null !== (UU = null === (pU = this.playing) || void 0 === pU ? void 0 : pU.released) && void 0 !== UU ? UU : 0)
      }
      bA(UU) {
        "dailyRewardClaimed" !== UU.kind ? (this.queue.push(UU), this.rA()) : this.held.push({
          coins: UU.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      rA() {
        const UU = this.now();
        if (null === this.playing) return this.releaseUnshown(UU), void this.startNext(UU);
        const pU = this.playing,
          aU = UU - pU.startedAt,
          EU = pU.view.flyingCoins,
          cU = ta(aU, EU);
        if (cU !== pU.landed) {
          for (let UU = cU - pU.landed > 2 ? cU - 1 : pU.landed; UU < cU; UU++) this.onCoinLanded(UU, EU);
          pU.landed = cU, pU.released = Math.round(pU.view.coins * cU / EU), this.onHeldCoinsChanged()
        }
        for (; pU.itemsLanded < pU.view.items.length && 2e3 + 160 * pU.itemsLanded + 630 <= aU;) this.onItemLanded(pU.itemsLanded), pU.itemsLanded++;
        aU >= pU.view.durationMs && (this.finish(), this.startNext(UU))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Ov(null)
      }
      startNext(UU) {
        if (0 === this.queue.length || this.isBusy()) return;
        const pU = this.queue.shift();
        this.token++;
        const aU = {
          token: this.token,
          day: pU.dailyRewardDay,
          coins: pU.dailyRewardCoins,
          items: pU.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: pU.dailyRewardDay === xU ? 24 : 14
        };
        this.playing = {
          view: aU,
          startedAt: UU,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Ov(aU), this.onStarted(aU)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Ov(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(UU) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const pU = this.held.length;
        this.held = this.held.filter((pU => UU - pU.receivedAt < 6e4)), this.held.length !== pU && this.onHeldCoinsChanged()
      }
    }

    function ja(UU, pU) {
      return 450 + 715 * UU / (pU - 1)
    }

    function ea(UU, pU) {
      return ja(UU, pU) + 650
    }

    function Qa(UU, pU) {
      const aU = ja(UU, pU) + ea(UU, pU);
      return Math.ceil(aU / 420)
    }

    function ta(UU, pU) {
      let aU = 0;
      for (; aU < pU && ea(aU, pU) <= UU;) aU++;
      return aU
    }
    const Ja = "skyblockMailboxView";
    class ya {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Ov = UU, this.isBusy = pU, this.onStarted = aU, this.now = EU, this.waiting = [], this.playing = null, this.token = 0, this.itemName = UU => UU
      }
      getSnapshot() {
        var UU, pU;
        return null !== (UU = null === (pU = this.playing) || void 0 === pU ? void 0 : pU.view) && void 0 !== UU ? UU : null
      }
      setItemName(UU) {
        this.itemName = UU
      }
      bA(UU) {
        this.waiting.push(...UU.mailLetters), this.rA()
      }
      rA() {
        const UU = this.now();
        null !== this.playing && UU - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Ov(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(UU)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Ov(null)
      }
      start(UU) {
        const pU = this.waiting.slice(0, 3);
        this.token++;
        const aU = {
          token: this.token,
          letters: pU.map((UU => this.toView(UU))),
          more: this.waiting.length - pU.length,
          durationMs: 4500 + 700 * pU.length
        };
        this.waiting = [], this.playing = {
          view: aU,
          startedAt: UU
        }, this.Ov(aU), this.onStarted(aU)
      }
      toView(UU) {
        return {
          coins: UU.mailCoins,
          items: UU.mailItems.map((UU => {
            var pU;
            return {
              itemName: UU.mailItemName,
              amount: UU.mailItemAmount,
              label: null !== (pU = UU.mailItemLabel) && void 0 !== pU ? pU : this.itemName(UU.mailItemName)
            }
          })),
          reasonKey: UU.mailReasonKey,
          reasonParams: UU.mailReasonParams
        }
      }
    }
    const ka = "skyblockQuestGraphView",
      oa = "skyblockDevQuestJump";

    function ga(UU) {
      if (0 === UU.length) return "";
      const pU = [`M ${UU[0].x} ${UU[0].y}`];
      for (let EU = 1; EU < UU.length - 1; EU++) {
        const aU = UU[EU + 1];
        pU.push(`Q ${UU[EU].x} ${UU[EU].y} ${(UU[EU].x+aU.x)/2} ${(UU[EU].y+aU.y)/2}`)
      }
      const aU = UU[UU.length - 1];
      return pU.push(`L ${aU.x} ${aU.y}`), pU.join(" ")
    }

    function ma(UU, pU) {
      return UU < pU ? `${UU}|${pU}` : `${pU}|${UU}`
    }

    function wa(UU, pU, aU) {
      var EU, cU;
      const XU = new UU.graphlib.Graph;
      XU.setGraph({
        rankdir: "LR",
        ranksep: 70,
        nodesep: 14,
        marginx: 24,
        marginy: 24
      }), XU.setDefaultEdgeLabel((() => ({})));
      const dU = new Set;
      for (const DU of pU) dU.add(DU.graphQuestId), XU.setNode(DU.graphQuestId, {
        width: 190,
        height: 52
      });
      const HU = aU.filter((UU => dU.has(UU.graphFromId) && dU.has(UU.graphToId) && UU.graphFromId !== UU.graphToId)),
        sU = new Map;
      for (const DU of [...HU].sort(((UU, pU) => Number("awaits" === UU.graphEdgeKind) - Number("awaits" === pU.graphEdgeKind)))) {
        const UU = ma(DU.graphFromId, DU.graphToId);
        sU.has(UU) || (sU.set(UU, DU), XU.setEdge(DU.graphFromId, DU.graphToId))
      }
      UU.layout(XU);
      const hU = XU.graph();
      return {
        width: Math.ceil(null !== (EU = hU.width) && void 0 !== EU ? EU : 0),
        height: Math.ceil(null !== (cU = hU.height) && void 0 !== cU ? cU : 0),
        nodes: pU.map((UU => {
          var pU, aU;
          const EU = XU.node(UU.graphQuestId);
          return {
            node: UU,
            left: (null !== (pU = EU.x) && void 0 !== pU ? pU : 0) - 95,
            top: (null !== (aU = EU.y) && void 0 !== aU ? aU : 0) - 26
          }
        })),
        edges: HU.map((UU => {
          var pU;
          const aU = sU.get(ma(UU.graphFromId, UU.graphToId)),
            EU = null !== (pU = XU.edge(aU.graphFromId, aU.graphToId).points) && void 0 !== pU ? pU : [];
          return {
            edge: UU,
            key: `${UU.graphFromId}|${UU.graphToId}|${UU.graphEdgeKind}`,
            path: ga(aU.graphFromId === UU.graphFromId ? EU : [...EU].reverse())
          }
        })),
        plans: new Map(pU.map((UU => [UU.graphQuestId, new Set([UU.graphQuestId, ...UU.graphPlanIds])])))
      }
    }
    class Oa extends hU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          dU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          HU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(UU, aU, EU), this.translate = pU, this.requestJump = cU, this.requestArrive = XU, this.storage = dU, this.now = HU, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = UU => {
          UU !== this.hoveredId && (this.hoveredId = UU, this.emit())
        }, this.jump = UU => {
          this.close(), this.requestJump(UU)
        }
      }
      bA(UU) {
        if (!this.gM)
          if ("graph" !== UU.kind) {
            if ("jumping" === UU.kind) {
              const pU = {
                questId: UU.graphQuestId,
                variation: UU.graphVariation,
                completes: UU.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(oa, pU)
            }
          } else {
            const pU = ++this.graphCount;
            aU.e(168).then((() => aU(10335))).then((aU => {
              let {
                default: EU
              } = aU;
              this.gM || pU !== this.graphCount || (this.layout = wa(EU, UU.graphNodes, UU.graphEdges), this.show())
            })).catch((UU => {
              console.error("The quest graph could not be laid out", UU)
            }))
          }
      }
      resumeJump(UU) {
        const pU = this.storage.getItem(oa);
        this.storage.removeItem(oa), null === pU || pU.variation !== UU || this.now() - pU.departedAt > 6e4 || this.requestArrive(pU.questId, pU.completes)
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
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
        var UU, pU;
        return null !== (UU = null === this.hoveredId || null === (pU = this.layout) || void 0 === pU ? void 0 : pU.plans.get(this.hoveredId)) && void 0 !== UU ? UU : new Set
      }
      buildSnapshot() {
        const UU = this.layout;
        if (null === UU) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const pU = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: UU.width,
          height: UU.height,
          nodes: UU.nodes.map((UU => {
            let {
              node: aU,
              left: EU,
              top: cU
            } = UU;
            return {
              id: aU.graphQuestId,
              name: this.translate(aU.graphNameKey),
              detail: null === aU.graphGiverName ? aU.graphZoneId : `${aU.graphGiverName} \xb7 ${aU.graphZoneId}`,
              state: aU.graphState,
              left: EU,
              top: cU,
              inPlan: pU.has(aU.graphQuestId),
              hovered: aU.graphQuestId === this.hoveredId
            }
          })),
          edges: UU.edges.map((UU => {
            let {
              edge: aU,
              key: EU,
              path: cU
            } = UU;
            return {
              key: EU,
              kind: aU.graphEdgeKind,
              path: cU,
              inPlan: pU.has(aU.graphFromId) && pU.has(aU.graphToId)
            }
          })),
          planning: pU.size > 0
        }
      }
    }
    var UE = aU(10773);
    const pE = 250,
      aE = 2150,
      EE = -2.8,
      cE = 2.2,
      XE = -27,
      dE = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      HE = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      sE = Math.round(50 + 1e3 * (HE.delay + HE.period / 2)),
      hE = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      DE = Array.from({
        length: 26
      }, ((UU, pU) => {
        const aU = 2.39996 * pU,
          EU = .5 + .618034 * pU % 1 * .23,
          cU = pU % 3 !== 2;
        return {
          rune: cU ? hE[7 * pU % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(aU)*EU).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(aU)*EU).toFixed(3)})`,
            "--spin": 40 * (pU % 5 - 2) + "deg",
            "--size": (cU ? 1 + pU % 4 * .2 : .3 + pU % 2 * .15) + "rem",
            "--duration": `${(1.8+7*pU%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*pU%3).toFixed(2)}s`
          }
        }
      }));

    function vE(UU, pU) {
      return Array.from({
        length: 30 + 3 * UU + (pU ? 10 : 0)
      }, ((UU, pU) => {
        const aU = pU < 4,
          EU = aU ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          cU = aU ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          XU = aU ? 2.2 : .6 + Math.random(),
          dU = aU ? .3 : Math.random() < .5 ? .16 : .24,
          HU = aU ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": EU,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${cU.toFixed(2)}rem`,
          "--length": `${XU.toFixed(2)}rem`,
          "--width": `${dU}rem`,
          "--duration": `${Math.round(HU)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function AE(UU) {
      let {
        zeta: pU,
        period: aU
      } = UU;
      const EU = 2 * Math.PI / aU;
      return {
        w: EU,
        decay: pU * EU / Math.sqrt(1 - pU * pU)
      }
    }

    function nE() {
      const UU = AE(dE),
        pU = AE(HE),
        aU = pU => Math.exp(-UU.decay * pU) * Math.sin(UU.w * pU),
        EU = aU(Math.atan(UU.w / UU.decay) / UU.w),
        cU = .25,
        XU = 2.15,
        dU = Math.round(215),
        HU = [];
      for (let sU = 0; sU <= dU; sU++) {
        const UU = sU / dU * XU;
        let hU = Math.sin(Math.min(UU, cU) / cU * Math.PI / 2) ** 2,
          DU = 0,
          vU = 1,
          AU = 1 - .2 * hU,
          nU = 1;
        if (UU >= cU) {
          const dU = UU - cU,
            HU = Math.max(0, dU - .05);
          hU = Math.exp(-HU / .05), DU = aU(HU + dE.lead * (1 - Math.exp(-HU / dE.rush))) / EU;
          const sU = HU - HE.delay,
            MU = sU <= 0 ? 0 : 1 - Math.exp(-pU.decay * sU) * (Math.cos(pU.w * sU) + pU.decay / pU.w * Math.sin(pU.w * sU)),
            KU = Math.max(0, (UU - 1.77) / (XU - 1.77));
          vU = (1 + (HE.to - 1) * MU) * (1 + .08 * KU), AU = 1.1 + 1.5 * Math.exp(-dU / .07) + .3 * Math.exp(-(((1e3 * dU - sE) / 100) ** 2)) + .8 * KU, nU = 1 - KU ** 1.5
        }
        const MU = .15 * hU + EE * DU,
          KU = -.1 * hU + cE * DU,
          VU = 3 * hU + XE * DU;
        HU.push(`${(sU/dU*100).toFixed(3)}% { opacity: ${nU.toFixed(3)}; transform: translate(${MU.toFixed(3)}rem, ${KU.toFixed(3)}rem) rotate(${VU.toFixed(2)}deg) scale(${vU.toFixed(3)}); filter: brightness(${AU.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
      }
      return `@keyframes SkyblockForgeSwordBurst { ${HU.join(" ")} }`
    }
    let ME = !1;

    function KE() {
      if (ME) return;
      ME = !0;
      const UU = document.createElement("style");
      UU.textContent = nE(), document.head.append(UU)
    }

    function VE(UU) {
      const pU = null === UU ? "none" : getComputedStyle(UU).transform,
        aU = new DOMMatrixReadOnly("none" === pU ? void 0 : pU);
      return {
        "--settle-y": `${aU.f.toFixed(2)}px`,
        "--settle-turn": `${(180*Math.atan2(aU.b,aU.a)/Math.PI).toFixed(2)}deg`
      }
    }
    const bE = "skyblockForgeView",
      CE = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class rE extends hU {
      constructor(UU, pU, aU, cU, XU) {
        super(UU, aU, cU), this.translate = pU, this.requestForge = XU, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (UU, pU) => {
          var aU, EU;
          null !== this.forging || (null !== (aU = this.owned[(0, UE.s)(pU, UU)]) && void 0 !== aU ? aU : 0) <= 0 || (this.selected[UU] = this.selected[UU] === pU ? null : pU, this.status = null, null === (EU = this.onPartSelected) || void 0 === EU || EU.call(this), this.emit())
        }, this.forge = UU => {
          var pU, aU;
          const cU = this.selectedParts();
          if (null === cU || this.awaitingReply || null !== this.forging || !this.open) return;
          const XU = (0, UE.o)(cU);
          if (null === XU || XU.coalCost > this.coal) return;
          const dU = this.preview(XU),
            HU = null !== (pU = null === (aU = this.onForgeStarted) || void 0 === aU ? void 0 : aU.call(this, dU.tier, dU.named, UU)) && void 0 !== pU ? pU : () => {};
          if (this.dropArrival(), UU) {
            const UU = {
              id: ++this.forgeId,
              preview: dU,
              timers: [],
              stopSounds: HU,
              landed: !1,
              reply: null
            };
            UU.timers.push(setTimeout((() => {
              UU.landed = !0, null !== UU.reply && (this.apply(UU.reply), UU.reply = null, this.emit())
            }), pE), setTimeout((() => {
              this.finishForge(UU)
            }), aE)), this.forging = UU
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), EU.c), this.emit(), this.requestForge(cU)
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        var pU;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.forgeMessageKind) return this.dropForge(), this.apply(UU), this.status = null, this.show(), void(null === (pU = this.onOpened) || void 0 === pU || pU.call(this));
        const aU = this.forging;
        if (null !== aU && null !== UU.forgeRefusalKey) this.dropForge();
        else if (null !== aU && !aU.landed) return void(aU.reply = UU);
        this.apply(UU), this.emit()
      }
      apply(UU) {
        if (this.owned = UU.forgeOwnedParts, this.coal = UU.forgeCoalOwned, this.keepSelectionOwned("open" === UU.forgeMessageKind), null !== UU.forgeForgedSwordId) {
          var pU;
          const aU = (0, UE.o)(UU.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (pU = null === aU || void 0 === aU ? void 0 : aU.displayName) && void 0 !== pU ? pU : ""
            }
          }
        } else null !== UU.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: UU.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(UU) {
        var pU;
        this.forging = null;
        const aU = this.selectedParts(),
          EU = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: UU.id,
          sameSword: null !== aU && (null === (pU = (0, UE.o)(aU)) || void 0 === pU ? void 0 : pU.displayName) === UU.preview.name,
          timer: EU
        }, this.emit()
      }
      dropForge() {
        const UU = this.forging;
        if (null !== UU) {
          this.forging = null;
          for (const pU of UU.timers) clearTimeout(pU);
          UU.stopSounds(), null !== UU.reply && this.apply(UU.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var UU, pU, aU;
        const EU = this.selectedParts(),
          cU = null === EU ? null : (0, UE.o)(EU),
          XU = null !== (UU = null === (pU = this.forging) || void 0 === pU ? void 0 : pU.preview) && void 0 !== UU ? UU : null === cU ? null : this.preview(cU);
        return {
          enabled: this.received,
          open: this.open,
          slots: UE.n.map((UU => ({
            kind: UU,
            label: this.translate(CE[UU]),
            parts: this.partsFor(UU)
          }))),
          coalOwned: this.coal,
          preview: XU,
          unformedSword: UE.k[null !== (aU = this.selected.Blade) && void 0 !== aU ? aU : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((UU => UU > 0)),
          canForge: null !== XU && !XU.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(UU) {
        return {
          name: UU.displayName,
          lore: UU.lore,
          baseSword: UU.baseSword,
          enchantmentTier: UU.enchantmentTier,
          tier: Number(UU.enchantmentTier.slice(-1)),
          named: UU.named,
          stats: this.stats(UU),
          effects: UU.effects,
          coalCost: UU.coalCost,
          coalShort: null === this.forging && UU.coalCost > this.coal
        }
      }
      partsFor(UU) {
        const pU = [];
        for (const EU of UE.g) {
          var aU;
          const cU = (0, UE.s)(EU, UU),
            XU = null !== (aU = this.owned[cU]) && void 0 !== aU ? aU : 0;
          XU > 0 && pU.push({
            material: EU,
            itemName: cU,
            owned: XU,
            selected: this.selected[UU] === EU,
            placeholder: !1
          })
        }
        if (0 === pU.length) {
          const aU = UE.g[0];
          pU.push({
            material: aU,
            itemName: (0, UE.s)(aU, UU),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return pU
      }
      stats(UU) {
        const pU = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${UU.powerMultiplier.toFixed(2)}`,
          better: UU.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${UU.damageMultiplier.toFixed(2)}`,
          better: UU.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/UU.cooldownMultiplier).toFixed(2)}`,
          better: UU.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${UU.knockbackMultiplier.toFixed(2)}`,
          better: UU.knockbackMultiplier > 1
        }];
        return UU.reachBonus > 0 && pU.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${UU.reachBonus.toFixed(1)}`,
          better: !0
        }), UU.damageReduction > 0 && pU.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*UU.damageReduction)}%`,
          better: !0
        }), pU
      }
      selectedParts() {
        const {
          Blade: UU,
          Guard: pU,
          Handle: aU
        } = this.selected;
        return null === UU || null === pU || null === aU ? null : {
          blade: UU,
          guard: pU,
          handle: aU
        }
      }
      keepSelectionOwned(UU) {
        for (const aU of UE.n) {
          var pU;
          const EU = this.selected[aU];
          if (null !== EU && (null !== (pU = this.owned[(0, UE.s)(EU, aU)]) && void 0 !== pU ? pU : 0) > 0) continue;
          if (!UU) {
            this.selected[aU] = null;
            continue
          }
          const cU = [...UE.g].reverse().find((UU => {
            var pU;
            return (null !== (pU = this.owned[(0, UE.s)(UU, aU)]) && void 0 !== pU ? pU : 0) > 0
          }));
          this.selected[aU] = null !== cU && void 0 !== cU ? cU : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const TE = "skyblockSmugglerView",
      fE = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class WE extends hU {
      constructor(UU, pU, aU, cU, XU) {
        super(UU, aU, cU), this.translate = pU, this.requestBuy = XU, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = UU => UU, this.onBought = null, this.buy = UU => {
          const pU = this.deals[UU];
          void 0 !== pU && !this.awaitingReply && this.open && !this.soldOut.has(UU) && this.canAfford(pU) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), EU.c), this.emit(), this.requestBuy(this.day, UU))
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        if (this.received = !0, this.day = UU.smugglerDay, this.deals = UU.smugglerDeals, this.rivets = UU.smugglerRivetsOwned, this.crests = UU.smugglerCrestsOwned, this.soldOut = new Set(UU.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + UU.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = UU.smugglerBoughtSlot, null !== UU.smugglerBoughtSlot) {
          var pU, aU;
          const EU = this.deals[UU.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === EU ? "" : this.dealName(EU),
              amount: String(null !== (pU = null === EU || void 0 === EU ? void 0 : EU.smugglerDealAmount) && void 0 !== pU ? pU : 0)
            }
          }, this.boughtCount++, null === (aU = this.onBought) || void 0 === aU || aU.call(this)
        } else null !== UU.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: UU.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(UU, pU, aU) {
        this.translate = UU, void 0 !== aU && (this.itemName = aU), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(UU) {
        if (null !== UU.smugglerDealUniqueName) return UU.smugglerDealUniqueName;
        const pU = fE[UU.smugglerDealItem];
        return void 0 === pU ? this.itemName(UU.smugglerDealItem) : this.translate(pU)
      }
      canAfford(UU) {
        return UU.smugglerDealRivets <= this.rivets && UU.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((UU, pU) => ({
            slot: pU,
            itemName: UU.smugglerDealItem,
            displayName: this.dealName(UU),
            enchantmentTier: UU.smugglerDealEnchantmentTier,
            amount: UU.smugglerDealAmount,
            rivets: UU.smugglerDealRivets,
            crests: UU.smugglerDealCrests,
            soldOut: this.soldOut.has(pU),
            justBought: this.boughtSlot === pU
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
    const qE = "skyblockPassageView",
      lE = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function RE(UU, pU) {
      return UU(lE[pU])
    }

    function FE(UU, pU, aU, EU) {
      const cU = Math.ceil((aU - EU) / 864e5),
        XU = RE(UU, pU);
      return cU > 1 ? UU("skyblockGame:passageNextDays", {
        phase: XU,
        days: String(cU)
      }) : UU("skyblockGame:passageNextSoon", {
        phase: XU
      })
    }
    class PE extends hU {
      constructor(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(UU, aU, EU), this.translate = pU, this.now = cU, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = UU => UU, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        this.message = UU, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(UU, pU, aU) {
        this.translate = UU, void 0 !== aU && (this.itemName = aU), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(UU) {
        return {
          itemName: UU.passageFish,
          displayName: this.itemName(UU.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(UU.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const UU = this.message;
        return null === UU ? {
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
          phase: UU.passagePhase,
          phaseName: RE(this.translate, UU.passagePhase),
          visitors: UU.passageVisitors.map((UU => this.describe(UU))),
          resting: this.describe(UU.passageResting),
          nextPhase: UU.passageNextPhase,
          next: FE(this.translate, UU.passageNextPhase, UU.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const IE = "skyblockKeepersChairView";
    class ZE extends hU {
      constructor(UU, pU, aU, cU, XU) {
        let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(UU, aU, cU), this.translate = pU, this.requestAim = XU, this.now = dU, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = UU => UU, this.aim = UU => {
          !this.awaitingReply && this.open && this.atChair && UU !== this.favoured && (null === UU || this.islands.some((pU => pU.keepersChairIslandId === UU && pU.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), EU.c), this.emit(), this.requestAim(UU))
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        var pU, aU;
        this.received = !0;
        const EU = this.favoured,
          cU = this.atChair;
        var XU;
        return this.islands = UU.keepersChairIslands, this.favoured = UU.keepersChairFavoured, this.passage = null !== (pU = UU.keepersChairPassage) && void 0 !== pU ? pU : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (aU = UU.keepersChairAtChair) || void 0 === aU || aU, "place" === UU.keepersChairMessageKind ? (!cU && this.atChair && "refused" === (null === (XU = this.status) || void 0 === XU ? void 0 : XU.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === UU.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== UU.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: UU.keepersChairRefusalKey,
          island: null
        } : this.favoured !== EU && (this.status = null === this.favoured ? {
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
      receivePassage(UU) {
        this.received && (this.passage = UU, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(UU, pU, aU) {
        this.translate = UU, void 0 !== aU && (this.itemName = aU), this.emit()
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
      islandName(UU) {
        const pU = this.islands.find((pU => pU.keepersChairIslandId === UU));
        return void 0 === pU ? UU : this.translate(pU.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const UU = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          pU = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((UU => {
            const pU = UU.keepersChairFeaturedFish;
            return {
              id: UU.keepersChairIslandId,
              name: this.translate(UU.keepersChairIslandNameKey),
              relit: UU.keepersChairIslandRelit,
              featuredFish: null === pU ? null : {
                itemName: pU,
                displayName: this.itemName(pU)
              },
              favoured: UU.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === UU ? null : {
            tone: UU.tone,
            text: this.translate(UU.key, null === UU.island ? void 0 : {
              island: this.islandName(UU.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === pU ? null : {
            phase: pU.keepersChairPassagePhase,
            phaseName: RE(this.translate, pU.keepersChairPassagePhase),
            nextPhase: pU.keepersChairPassageNextPhase,
            next: FE(this.translate, pU.keepersChairPassageNextPhase, pU.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const xE = "skyblockReachLogView",
      zE = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      BE = "Caught Fish",
      uE = [1, 2, 4];

    function YE(UU, pU) {
      return UU.map((UU => ({
        ...UU,
        reachLogPageFish: UU.reachLogPageFish.map((UU => ({
          ...UU,
          reachLogFishFresh: pU(UU)
        })))
      })))
    }
    class NE extends hU {
      constructor(UU, pU, aU, cU, XU) {
        super(UU, aU, cU), this.translate = pU, this.requestOpen = XU, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = UU => UU, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), EU.c), this.emit(), this.requestOpen()))
        }, this.selectPage = UU => {
          this.pages.some((pU => pU.reachLogIslandId === UU)) && (this.selected = UU, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        if (this.received = !0, "status" === UU.reachLogMessageKind) return !0 === UU.reachLogNews && this.markNews(), this.serverFresh = UU.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const pU = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== UU.reachLogMessageKind)
          if (this.pageViews = null, this.pages = YE(UU.reachLogPages, (UU => UU.reachLogFishFresh || this.heldFresh.has(UU.reachLogFishItem))), this.letGoShown = UU.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, pU) this.showPages();
          else {
            for (const UU of this.pages)
              for (const pU of UU.reachLogPageFish) pU.reachLogFishFresh && this.heldFresh.add(pU.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(UU, pU, aU) {
        this.translate = UU, this.pageViews = null, void 0 !== aU && (this.itemName = aU), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = YE(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var UU, pU, aU, EU;
        const cU = this.pages.find((UU => UU.reachLogPageFish.some((UU => UU.reachLogFishFresh))));
        if (void 0 !== cU) return cU.reachLogIslandId;
        if (null !== this.selected && this.pages.some((UU => UU.reachLogIslandId === this.selected))) return this.selected;
        return null !== (UU = null !== (pU = null === (aU = this.pages.filter((UU => UU.reachLogIslandAwake)).at(-1)) || void 0 === aU ? void 0 : aU.reachLogIslandId) && void 0 !== pU ? pU : null === (EU = this.pages[0]) || void 0 === EU ? void 0 : EU.reachLogIslandId) && void 0 !== UU ? UU : null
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
        return this.pages.map((UU => {
          var pU;
          return {
            id: UU.reachLogIslandId,
            name: this.translate(UU.reachLogIslandNameKey),
            awake: UU.reachLogIslandAwake,
            gold: UU.reachLogPageGold,
            caught: UU.reachLogPageFish.filter((UU => UU.reachLogFishCaught && !UU.reachLogFishVisitor)).length,
            total: UU.reachLogPageFish.filter((UU => !UU.reachLogFishVisitor)).length,
            fish: UU.reachLogPageFish.map((UU => {
              const pU = UU.reachLogFishBestKg;
              return {
                itemName: UU.reachLogFishItem,
                name: UU.reachLogFishCaught ? this.itemName(UU.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: UU.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / UU.reachLogFishChance))
                }),
                best: UU.reachLogFishCaught ? null === pU ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: pU.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: UU.reachLogFishMarks,
                ribbons: uE.map((pU => 0 !== (UU.reachLogFishRibbons & pU))),
                glimmer: 0 !== (8 & UU.reachLogFishRibbons),
                halo: 0 !== (32 & UU.reachLogFishRibbons),
                fresh: UU.reachLogFishFresh,
                visitor: UU.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (pU = UU.reachLogPageReturner) && void 0 !== pU ? pU : null)
          }
        }))
      }
      buildReturner(UU) {
        return null === UU ? null : {
          itemName: UU.reachLogReturnerFishItem,
          line: this.translate(UU.reachLogReturnerLineKey, {
            name: this.translate(UU.reachLogReturnerNameKey),
            trinket: this.translate(UU.reachLogReturnerTrinketKey)
          }),
          back: UU.reachLogReturnerBack
        }
      }
      receivePassagePhase(UU) {
        null !== this.passagePhase && this.passagePhase !== UU && (this.pagesCurrent = !1), this.passagePhase = UU
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const LE = "skyblockLampLightView";
    class GE {
      constructor(UU, pU, aU) {
        this.Ov = UU, this.translate = pU, this.requestCommand = aU, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.gM = !1, this.getSnapshot = () => this.snapshot, this.setRelease = UU => {
          UU ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = UU => {
          this.send("buy", UU)
        }, this.socket = UU => {
          this.send("socket", null !== UU && void 0 !== UU ? UU : GU)
        }, this.wearTint = UU => {
          this.send("tint", null !== UU && void 0 !== UU ? UU : GU)
        }, this.setSituation = UU => {
          this.situation = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        if (this.message = UU, null !== UU.lampLightShop && (this.shop = UU.lampLightShop), "open" === UU.lampLightKind && (this.refusalKey = null), "reply" === UU.lampLightKind) {
          var pU, aU;
          const XU = UU.lampLightReplyTag,
            dU = null !== XU && XU === (null === (pU = this.pendingOff) || void 0 === pU ? void 0 : pU.tag);
          var EU, cU;
          if (dU ? this.settleOff() : null !== XU && XU === (null === (aU = this.pending) || void 0 === aU ? void 0 : aU.tag) && this.settleReply(), this.refusalKey = UU.lampLightRefusalKey, null !== UU.lampLightBought && !dU) this.sparkle = {
            id: UU.lampLightBought,
            count: (null !== (EU = null === (cU = this.sparkle) || void 0 === cU ? void 0 : cU.count) && void 0 !== EU ? EU : 0) + 1
          }
        }
        UU.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === UU.lampLightKind && (this.lastGained = UU.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(UU) {
        UU !== this.atChair && (this.atChair = UU, UU && (this.refusalKey = null), this.emit())
      }
      setTranslator(UU, pU) {
        this.translate = UU, this.locale = null !== pU && void 0 !== pU ? pU : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.gM = !0
      }
      send(UU, pU) {
        var aU;
        null === this.pending && "ready" === (null === (aU = this.message) || void 0 === aU ? void 0 : aU.lampLightStatus) && this.atChair && (this.pending = this.request(UU, pU, (() => {
          this.pending = null
        })), this.emit())
      }
      request(UU, pU, aU) {
        const cU = ++this.lastTag,
          XU = setTimeout((() => {
            aU(), this.emit()
          }), EU.c);
        return this.requestCommand({
          lampLightVerb: UU,
          lampLightChoice: pU,
          lampLightCommandTag: cU
        }), {
          tag: cU,
          timeout: XU
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.gM || (this.snapshot = this.buildSnapshot(), this.Ov(this.snapshot))
      }
      formatLight(UU) {
        return Math.floor(UU).toLocaleString(this.locale)
      }
      formatPercent(UU) {
        const pU = 100 * UU;
        return pU >= 10 ? Math.round(pU).toLocaleString(this.locale) : pU.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(UU, pU) {
        if ("bite" === UU) return this.translate("skyblockGame:lampLightBite", {
          seconds: (pU.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === UU) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(pU.lampLightRareChance)
        });
        if ("notice" === UU) return null === pU.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(pU.lampLightNoticeChance)
        });
        const aU = "meter" === UU ? pU.lampLightMeterCatches : pU.lampLightBloomCatches;
        return null === aU ? null : this.translate("meter" === UU ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(aU))
        })
      }
      oddsLines(UU, pU) {
        const aU = (UU, pU) => {
            var aU;
            return null !== (aU = {
              bite: pU.lampLightBiteMs,
              rare: pU.lampLightRareChance,
              meter: pU.lampLightMeterCatches,
              bloom: pU.lampLightBloomCatches,
              notice: pU.lampLightNoticeChance
            } [UU]) && void 0 !== aU ? aU : 0
          },
          EU = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          cU = [];
        for (const XU of ["bite", "rare", "meter", "bloom", "notice"]) {
          const dU = this.formatOdds(XU, UU),
            HU = this.formatOdds(XU, pU);
          if (null === dU || null === HU || "bite" !== XU && "rare" !== XU && dU === HU) continue;
          const sU = aU(XU, pU) - aU(XU, UU),
            hU = EU[XU] ? sU < 0 : sU > 0;
          cU.push({
            label: XU,
            before: dU,
            after: HU,
            tone: dU === HU ? "same" : hU ? "better" : "worse"
          })
        }
        return cU
      }
      charmView(UU, pU, aU) {
        const EU = UU.lampLightCharmId.charAt(0).toUpperCase() + UU.lampLightCharmId.slice(1),
          cU = "bloom" === this.situation;
        return {
          id: UU.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${EU}`),
          effect: this.translate(`skyblockGame:lampLightCharm${EU}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(UU.lampLightCharmCost)
          }),
          owned: UU.lampLightCharmOwned,
          affordable: aU >= UU.lampLightCharmCost,
          socketed: pU.lampLightSocketed === UU.lampLightCharmId,
          lines: this.oddsLines(cU ? pU.lampLightBareBloom : pU.lampLightBareOpen, cU ? UU.lampLightCharmBloom : UU.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var UU, pU, aU, EU;
        const cU = this.message,
          XU = "ready" === (null === cU || void 0 === cU ? void 0 : cU.lampLightStatus) ? this.shop : null,
          dU = null !== (UU = null === cU || void 0 === cU ? void 0 : cU.lampLightBalance) && void 0 !== UU ? UU : 0,
          HU = this.atChair,
          sU = "loading" === (null === cU || void 0 === cU ? void 0 : cU.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === cU || void 0 === cU ? void 0 : cU.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          hU = "ready" !== (null === cU || void 0 === cU ? void 0 : cU.lampLightStatus) || HU ? null !== (pU = this.refusalKey) && void 0 !== pU ? pU : sU : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== cU && "locked" !== cU.lampLightStatus,
          status: null !== (aU = null === cU || void 0 === cU ? void 0 : cU.lampLightStatus) && void 0 !== aU ? aU : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(dU)
          }),
          releasing: null !== (EU = null === cU || void 0 === cU ? void 0 : cU.lampLightReleasing) && void 0 !== EU && EU,
          gained: null === cU || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === cU || void 0 === cU ? void 0 : cU.lampLightStatus) && HU && null === this.pending,
          situation: this.situation,
          shop: null === XU ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: XU.lampLightOddsRod,
              island: this.translate(XU.lampLightIslandNameKey)
            }),
            heldRod: null !== XU.lampLightHeldRod,
            charms: XU.lampLightCharms.map((UU => this.charmView(UU, XU, dU))),
            tints: XU.lampLightTints.map((UU => {
              const pU = UU.lampLightTintId,
                [aU, EU, cU] = UU.lampLightTintColour;
              return {
                id: pU,
                name: this.translate(`skyblockGame:lampLightTint${pU.charAt(0).toUpperCase()}${pU.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(UU.lampLightTintCost)
                }),
                owned: UU.lampLightTintOwned,
                affordable: dU >= UU.lampLightTintCost,
                wearing: XU.lampLightTint === pU,
                colour: `rgb(${aU}, ${EU}, ${cU})`
              }
            })),
            wearingIslandColours: null === XU.lampLightTint
          },
          notice: null === hU ? null : this.translate(hU),
          sparkle: this.sparkle
        }
      }
    }
    const SE = "skyblockMagmawardView";
    class iE {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Ov = UU, this.now = pU, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = yU.map((() => 0)), this.wornAt = yU.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      bA(UU) {
        var pU, aU;
        const EU = yU.map(((pU, aU) => !0 === UU.magmawardPiecesWorn[aU]));
        if (!EU.includes(!0)) return this.snapshot = null, void this.Ov(null);
        const cU = this.now(),
          XU = this.snapshot;
        null === XU && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const dU = UU.magmawardFuelCarried,
          HU = !EU.includes(!1);
        let sU = null !== (pU = null === XU || void 0 === XU ? void 0 : XU.pulse) && void 0 !== pU ? pU : null,
          hU = null !== (aU = null === XU || void 0 === XU ? void 0 : XU.flare) && void 0 !== aU ? aU : null;
        UU.magmawardFuelBurned ? (sU = "burn", hU = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = cU, this.flareAt = cU) : null !== XU && dU > XU.fuel && (sU = "gain", this.pulseToken++, this.pulseAt = cU), HU && null !== XU && !XU.fullSet && (hU = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = cU, this.setLitAt = cU);
        const DU = yU.map(((UU, pU) => (EU[pU] && null !== XU && !XU.pieces[pU].worn && (this.wornTokens[pU]++, this.wornAt[pU] = cU), {
          itemName: UU,
          worn: EU[pU],
          wornToken: this.wornTokens[pU],
          justWorn: EU[pU] && this.isPlaying(this.wornAt[pU], cU)
        })));
        this.snapshot = {
          pieces: DU,
          wornCount: EU.filter(Boolean).length,
          fullSet: HU,
          fuel: dU,
          fuelState: dU <= 0 ? "empty" : dU <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, cU) ? sU : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, cU) ? hU : null,
          flareToken: this.flareToken,
          setLit: HU && this.isPlaying(this.setLitAt, cU),
          setLitToken: this.setLitToken
        }, this.Ov(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Ov(null)
      }
      isPlaying(UU, pU) {
        return pU - UU < 1200
      }
    }
    const jE = "skyblockGlowtideView";
    class eE {
      constructor(UU) {
        this.Ov = UU, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = UU => {
          this.arrow = UU, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      bA(UU) {
        this.bloom = UU.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Ov(null))
      }
      afterRender(UU, pU) {
        const aU = this.bloom;
        if (null === aU || null === UU) return;
        const EU = aU.glowtideBloomX - UU[0],
          cU = aU.glowtideBloomZ - UU[2],
          XU = Math.hypot(EU, cU),
          dU = this.snapshot,
          HU = null !== dU && void 0 !== dU && dU.inRange ? 1 : 0,
          sU = XU <= 12.5 + HU && UU[1] - aU.glowtideBloomY <= 10 + HU;
        !sU || null !== dU && void 0 !== dU && dU.inRange || this.inRangeToken++;
        const hU = {
          colour: aU.glowtideBloomColour,
          inRange: sU,
          distance: Math.round(XU),
          inRangeToken: this.inRangeToken
        };
        (null === dU || hU.colour !== dU.colour || hU.inRange !== dU.inRange || !sU && hU.distance !== dU.distance) && (this.snapshot = hU, this.Ov(hU));
        const DU = AU.e.computeShortestRotation(pU, (0, AU.zb)([EU, 0, cU]));
        null === this.arrow || Math.abs(DU - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${DU}rad)`, this.arrowTurn = DU)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Ov(null)
      }
    }
    const QE = "skyblockGlowMeterView";
    class tE {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Ov = UU, this.now = pU, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      bA(UU) {
        const pU = this.now(),
          {
            glowMeterFill: aU,
            glowMeterCapacity: EU
          } = UU,
          cU = aU >= EU,
          XU = this.snapshot;
        null !== XU && (cU && !XU.full && (this.fullToken++, this.fullAt = pU), XU.full && !cU ? (this.burstToken++, this.burstAt = pU) : aU > XU.fill && (this.gainToken++, this.gainAt = pU)), this.snapshot = {
          fill: aU,
          capacity: EU,
          ratio: Math.min(1, Math.max(0, aU / EU)),
          full: cU,
          rares: UU.glowMeterRares,
          ready: cU && this.isPlaying(this.fullAt, pU),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, pU),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, pU),
          gainToken: this.gainToken
        }, this.Ov(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Ov(null)
      }
      isPlaying(UU, pU) {
        return pU - UU < 2e3
      }
    }
    const JE = "skyblockHushWaitView";
    class yE {
      constructor(UU) {
        this.Ov = UU, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      bA(UU) {
        let {
          hushWaitMs: pU,
          hushWaitTotalMs: aU,
          hushWaitLines: EU
        } = UU;
        if (this.clearTimers(), this.token++, 0 === EU.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (pU <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: EU[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const cU = Math.max(null !== aU && void 0 !== aU ? aU : pU, pU),
          XU = cU - pU,
          dU = UU => cU * UU / EU.length,
          HU = UU => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: cU,
              elapsedMs: XU,
              line: EU[UU],
              lineIndex: UU
            })
          };
        let sU = 0;
        for (; sU + 1 < EU.length && dU(sU + 1) <= XU;) sU++;
        HU(sU);
        for (let hU = sU + 1; hU < EU.length; hU++) this.later(dU(hU) - XU, (() => {
          HU(hU)
        }));
        this.later(pU, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(UU) {
        this.snapshot = UU, this.Ov(UU)
      }
      later(UU, pU) {
        this.timers.push(setTimeout(pU, UU))
      }
      clearTimers() {
        for (const UU of this.timers) clearTimeout(UU);
        this.timers = []
      }
    }
    const kE = "skyblockTideChartsView",
      oE = 36e5,
      gE = 864e5;

    function mE(UU, pU, aU) {
      const [EU, cU, XU, dU] = UU.tideChartArea, HU = Math.floor(pU), sU = Math.floor(aU);
      return HU >= EU && HU <= XU && sU >= cU && sU <= dU
    }

    function wE(UU, pU, aU) {
      const [EU, cU, XU, dU] = UU.tideChartWater;
      return oU(EU, cU, XU, dU, pU, aU)
    }

    function OE(UU, pU, aU) {
      const [EU, cU, XU, dU] = UU.tideChartWater;
      return gU(EU, cU, XU, dU, pU, aU, 2) ? wE(UU, pU, aU) : -1
    }

    function Uc(UU, pU, aU) {
      const EU = UU.tideCharts;
      for (let cU = 0; cU < EU.length; cU++)
        if (mE(EU[cU], pU, aU)) return EU[cU];
      return null
    }

    function pc(UU, pU, aU) {
      const EU = Math.max(0, pU - aU);
      return EU > gE ? UU("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(EU / gE))
      }) : EU > oE ? UU("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(EU / oE))
      }) : UU("skyblockGame:tideChartsTurnSoon")
    }
    class ac extends hU {
      constructor(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(UU, aU, EU), this.translate = pU, this.now = cU, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.mM = UU => {
          this.picked = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        const pU = this.message;
        if (null !== pU)
          for (const EU of UU.tideCharts) {
            var aU;
            const UU = pU.tideCharts.find((UU => UU.tideChartIsland === EU.tideChartIsland)),
              cU = EU.tideChartLit & ~(null !== (aU = null === UU || void 0 === UU ? void 0 : UU.tideChartLit) && void 0 !== aU ? aU : 0);
            void 0 !== UU && 0 !== cU && (this.pulse = {
              island: EU.tideChartIsland,
              cells: cU,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = UU, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(UU, pU) {
        var aU;
        const EU = null === this.message || Number.isNaN(UU) ? null : Uc(this.message, UU, pU),
          cU = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.tideChartIsland) && void 0 !== aU ? aU : null,
          XU = null === EU ? -1 : OE(EU, UU, pU);
        return (cU !== this.hereIsland || XU !== this.hereCell) && (this.hereIsland = cU, this.hereCell = XU, null !== cU && (this.lastIsland = cU), !0)
      }
      afterRender(UU) {
        if (null === this.message) return;
        this.lastX = null === UU ? Number.NaN : UU[0], this.lastZ = null === UU ? Number.NaN : UU[2];
        const pU = this.locate(this.lastX, this.lastZ),
          aU = this.expirePulses();
        (pU || aU || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const UU = this.now();
        return !(!this.open || UU - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = UU, pc(this.translate, this.message.tideChartTurnsInMs, UU - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(UU, pU) {
        const aU = null === this.message ? null : Uc(this.message, UU, pU);
        if (null === aU) return;
        const EU = wE(aU, UU, pU);
        0 === (aU.tideChartPreBlank & 1 << EU) && (this.cast = {
          island: aU.tideChartIsland,
          cell: EU,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const UU = this.now();
        let pU = !1;
        return 0 !== this.pulse.cells && UU - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, pU = !0), null !== this.cast && UU - this.cast.atMs >= 1500 && (this.cast = null, pU = !0), pU
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(UU, pU) {
        var aU;
        return null !== (aU = UU.tideCharts.find((UU => UU.tideChartIsland === pU))) && void 0 !== aU ? aU : null
      }
      describe(UU) {
        var pU, aU, EU;
        const cU = UU.tideChartIsland,
          XU = [];
        for (let nU = 0; nU < 25; nU++) {
          const pU = 1 << nU;
          0 !== (UU.tideChartLit & pU) ? XU.push("lit") : 0 !== (UU.tideChartClear & pU) ? XU.push("clear") : 0 !== (UU.tideChartPreBlank & pU) ? XU.push("shore") : XU.push("water")
        }
        const dU = mU(UU.tideChartLit),
          HU = UU.tideChartInkCount,
          sU = this.translate(UU.tideChartIslandNameKey),
          hU = this.translate("skyblockGame:tideChartsLit", {
            lit: String(dU),
            ink: String(HU)
          }),
          DU = null === UU.tideChartPictureNameKey ? null : this.translate(UU.tideChartPictureNameKey),
          vU = this.hereIsland === cU && -1 !== this.hereCell ? this.hereCell : null,
          AU = [`${sU}: ${hU}.`];
        if (null !== DU && AU.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: DU
          })), null !== vU) {
          const UU = Math.floor(vU / 5) + 1,
            pU = vU % 5 + 1;
          AU.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(UU),
            column: String(pU)
          }))
        }
        return {
          island: cU,
          islandName: sU,
          cells: XU,
          hereCell: vU,
          lit: dU,
          ink: HU,
          litText: hU,
          pictureName: DU,
          gridLabel: AU.join(" "),
          pulseCells: this.pulse.island === cU ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (pU = this.cast) || void 0 === pU ? void 0 : pU.island) === cU ? this.cast.cell : null,
          castToken: null !== (aU = null === (EU = this.cast) || void 0 === EU ? void 0 : EU.token) && void 0 !== aU ? aU : 0
        }
      }
      buildSnapshot() {
        var UU, pU, aU;
        const EU = this.message;
        if (null === EU || 0 === EU.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const cU = this.findChart(EU, this.hereIsland),
          XU = null !== (UU = null !== (pU = null !== (aU = this.findChart(EU, this.open ? this.picked : null)) && void 0 !== aU ? aU : cU) && void 0 !== pU ? pU : this.findChart(EU, this.lastIsland)) && void 0 !== UU ? UU : EU.tideCharts[0],
          dU = null === cU ? null : this.describe(cU);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: dU,
          card: XU === cU ? dU : this.describe(XU),
          turnsText: pc(this.translate, EU.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(EU.tideChartBookCount)
          }),
          tabs: EU.tideCharts.map((UU => ({
            island: UU.tideChartIsland,
            name: this.translate(UU.tideChartIslandNameKey),
            selected: UU.tideChartIsland === XU.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Ec = "skyblockRegularsView",
      cc = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Xc = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function dc(UU, pU) {
      return "given" === UU ? pU.given : "owed" === UU ? pU.owed : pU.goal
    }
    class Hc extends hU {
      constructor(UU, pU, aU, EU) {
        super(UU, aU, EU), this.translate = pU, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = UU => UU, this.openIsland = UU => {
          this.selected = UU, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = UU => {
          this.selected = UU, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        this.message = UU, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const UU = this.openedFromReachLog;
        return this.openedFromReachLog = !1, UU
      }
      setTranslator(UU, pU, aU) {
        this.translate = UU, void 0 !== aU && (this.itemName = aU), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(UU, pU, aU) {
        return {
          text: this.translate(dc(UU, pU), aU),
          given: "given" === UU
        }
      }
      describeRegular(UU, pU) {
        const aU = this.translate,
          EU = null !== UU.regularKg,
          cU = UU.regularMeetings,
          XU = EU ? 0 === cU ? aU("skyblockGame:regularsNotMet") : 1 === cU ? aU("skyblockGame:regularsMeetingsOne") : aU("skyblockGame:regularsMeetings", {
            count: cU
          }) : "";
        return {
          id: UU.regularId,
          name: aU(UU.regularNameKey),
          line: aU(UU.regularLineKey),
          itemName: UU.regularFishItem,
          fishName: this.itemName(UU.regularFishItem),
          tagged: EU,
          size: null === UU.regularKg ? aU("skyblockGame:regularsNotTagged") : aU("skyblockGame:regularsSize", {
            kg: UU.regularKg.toFixed(1)
          }),
          meetings: XU,
          chance: aU("skyblockGame:regularsChance", {
            count: UU.regularOneInCasts
          }),
          resting: UU.regularRestingToday,
          gifts: [{
            text: aU("skyblockGame:regularsGiftFlare"),
            given: cU >= 3
          }, this.describeGift(UU.regularTintGift, cc, {
            tint: aU(UU.regularTintNameKey)
          })],
          history: [...UU.regularHistory].reverse().map((UU => {
            const EU = UU.regularMeetingKg.toFixed(1),
              cU = pU - UU.regularMeetingDay;
            return cU <= 0 ? aU("skyblockGame:regularsToday", {
              kg: EU
            }) : aU("skyblockGame:regularsDaysAgo", {
              days: cU,
              kg: EU
            })
          }))
        }
      }
      describeIsland(UU, pU) {
        return {
          id: UU.regularsIslandId,
          name: this.translate(UU.regularsIslandNameKey),
          charm: this.describeGift(UU.regularsCharmGift, Xc, {
            charm: this.translate(UU.regularsCharmNameKey)
          }),
          regulars: UU.regularsList.map((UU => this.describeRegular(UU, pU)))
        }
      }
      buildSnapshot() {
        var UU, pU, aU, EU;
        const cU = this.message;
        if (null === cU) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const XU = cU.regularsIslands.map((UU => this.describeIsland(UU, cU.regularsToday))),
          dU = null !== (UU = null !== (pU = null === (aU = XU.find((UU => UU.id === this.selected))) || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : null === (EU = XU[0]) || void 0 === EU ? void 0 : EU.id) && void 0 !== UU ? UU : "";
        return {
          enabled: !0,
          open: this.open,
          selected: dU,
          islands: XU
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const sc = "skyblockHiddenWatersView";

    function hc(UU) {
      const [pU, aU] = UU.hiddenWatersMapSize, EU = (UU, EU) => ({
        left: 1 - UU / pU,
        top: EU / aU
      }), cU = new Map;
      for (const [dU, HU] of UU.hiddenWatersGlimpses) {
        var XU;
        const UU = null !== (XU = cU.get(dU)) && void 0 !== XU ? XU : [];
        UU.push(HU), cU.set(dU, UU)
      }
      return {
        found: UU.hiddenWatersFound,
        total: UU.hiddenWatersTotal,
        aspect: aU / pU,
        pins: UU.hiddenWatersPins.map((UU => {
          let [pU, aU] = UU;
          return EU(pU, aU)
        })),
        islands: UU.hiddenWatersIslands.map((UU => {
          let [cU, XU, dU, HU] = UU;
          const {
            left: sU,
            top: hU
          } = EU(dU + 1, XU);
          return {
            left: sU,
            top: hU,
            width: (dU + 1 - cU) / pU,
            height: (HU + 1 - XU) / aU
          }
        })),
        glimpses: cU
      }
    }
    class Dc {
      constructor(UU) {
        this.Ov = UU, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      bA(UU) {
        this.snapshot = hc(UU), this.Ov(this.snapshot)
      }
    }
    const vc = "skyblockDialogueView";
    class Ac extends hU {
      constructor(UU, pU, aU, EU, cU) {
        super(UU, aU, EU), this.translate = pU, this.requestDialogue = cU, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = UU => {
          this.selection = {
            kind: "quest",
            questId: UU
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = UU => {
          this.selection = {
            kind: "character",
            npcId: UU
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      bA(UU) {
        this.received = !0, this.scripts = UU.questDialogueScripts, this.speakers = new Map(UU.questDialogueSpeakers.map((UU => [UU.dialogueSpeakerId, UU]))), this.emit()
      }
      setTranslator(UU) {
        this.translate = UU, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var UU;
        const pU = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...pU,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const aU = this.selection;
        if ("quest" === aU.kind) {
          const UU = this.scripts.find((UU => UU.dialogueQuestId === aU.questId));
          return {
            ...pU,
            characters: [],
            questFocus: aU.questId,
            conversations: UU ? [this.conversation(UU)] : []
          }
        }
        const EU = [];
        for (let XU = this.scripts.length - 1; XU >= 0; XU--) {
          const UU = this.scripts[XU].dialogueLines;
          for (let pU = UU.length - 1; pU >= 0; pU--) EU.includes(UU[pU].dialogueSpeakerId) || EU.push(UU[pU].dialogueSpeakerId)
        }
        const cU = null !== aU.npcId && EU.includes(aU.npcId) ? aU.npcId : null !== (UU = EU[0]) && void 0 !== UU ? UU : null;
        return {
          ...pU,
          characters: EU.map((UU => {
            var pU, aU;
            return {
              id: UU,
              styling: null !== (pU = null === (aU = this.speakers.get(UU)) || void 0 === aU ? void 0 : aU.dialogueSpeakerStyling) && void 0 !== pU ? pU : UU,
              selected: UU === cU
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((UU => UU.dialogueLines.some((UU => UU.dialogueSpeakerId === cU)))).map((UU => this.conversation(UU))).reverse()
        }
      }
      conversation(UU) {
        let pU = null;
        return {
          questId: UU.dialogueQuestId,
          questName: this.translate(UU.dialogueQuestNameKey),
          completed: UU.dialogueQuestCompleted,
          lines: UU.dialogueLines.map(((UU, aU) => {
            var EU;
            const cU = UU.dialogueSpeakerId === pU || null === (EU = this.speakers.get(UU.dialogueSpeakerId)) || void 0 === EU ? void 0 : EU.dialogueSpeakerStyling;
            return pU = UU.dialogueSpeakerId, {
              key: aU,
              display: {
                line: {
                  translationKey: UU.dialogueLineKey,
                  params: this.params(UU.dialogueLineParams)
                },
                speakerName: cU,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(UU) {
        if (void 0 !== UU) return Object.fromEntries(Object.entries(UU).map((UU => {
          let [pU, aU] = UU;
          return [pU, "string" === typeof aU ? aU : this.translate(aU.translationKey)]
        })))
      }
    }
    var nc = aU(428),
      Mc = aU(1641),
      Kc = aU(106);
    const Vc = "skyblockAutographsView";

    function bc(UU) {
      const pU = nc.f[UU];
      return {
        label: pU.chatTag.map((UU => UU.str)).join(""),
        icon: pU.icon,
        colour: pU.mainRGB
      }
    }
    class Cc extends hU {
      constructor(UU) {
        let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = pU, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      bA(UU) {
        this.signatures = UU.autographSignatures, UU.autographOpen ? this.show() : this.emit()
      }
      setTranslator(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = pU, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var UU;
        const pU = null !== (UU = this.signatures) && void 0 !== UU ? UU : [],
          aU = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          EU = [...pU].sort(((UU, pU) => Number(null !== pU.autographRank) - Number(null !== UU.autographRank) || pU.autographSignedAtMs - UU.autographSignedAtMs)).map((UU => ({
            key: `${UU.autographSignedAtMs}|${UU.autographSignerName}`,
            name: (0, Mc.b)(UU.autographSignerName, !Kc.featureFlags.canSeeRealPlayerNames),
            rank: null === UU.autographRank ? null : bc(UU.autographRank),
            signedOn: aU.format(UU.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: EU,
          total: EU.length,
          rankTotal: EU.filter((UU => null !== UU.rank)).length
        }
      }
    }
    const rc = "skyblockHudView",
      Tc = () => {},
      fc = {
        getItem: () => null,
        setItem: Tc,
        removeItem: Tc
      };
    class Wc {
      constructor(UU) {
        let {
          translate: pU,
          translateWithIcons: aU,
          setMenuOpen: EU = Tc,
          dismissMenu: cU = () => {
            EU(!1)
          },
          publishSkills: XU = Tc,
          publishQuests: dU = Tc,
          publishQuestNotification: HU = Tc,
          publishDungeons: sU = Tc,
          publishCollections: hU = Tc,
          publishMap: DU = Tc,
          publishHud: AU = Tc,
          publishPortalTransit: nU = Tc,
          publishDailyReward: MU = Tc,
          publishMailbox: KU = Tc,
          publishQuestGraph: VU = Tc,
          publishForge: bU = Tc,
          publishSmuggler: CU = Tc,
          publishKeepersChair: rU = Tc,
          publishReachLog: TU = Tc,
          publishLampLight: fU = Tc,
          publishMagmaward: WU = Tc,
          publishGlowtide: qU = Tc,
          publishGlowMeter: lU = Tc,
          publishHushWait: RU = Tc,
          publishPassage: PU = Tc,
          publishTideCharts: IU = Tc,
          publishRegulars: ZU = Tc,
          publishHiddenWaters: xU = Tc,
          publishDialogue: zU = Tc,
          publishAutographs: BU = Tc,
          isLoadingScreenUp: uU = () => !1,
          onDailyRewardCoinLanded: YU = Tc,
          onDailyRewardStarted: NU = Tc,
          onDailyRewardFinished: LU = Tc,
          onDailyRewardItemLanded: GU = Tc,
          onMailboxStarted: SU = Tc,
          journeyStorage: iU = fc,
          requestTracking: jU = Tc,
          requestTravel: eU = Tc,
          requestDungeonEnter: QU = Tc,
          requestQuestJump: tU = Tc,
          requestQuestArrive: JU = Tc,
          requestForge: yU = Tc,
          requestSmuggle: kU = Tc,
          requestKeepersChairAim: oU = Tc,
          requestReachLogOpen: gU = Tc,
          requestLampLight: mU = Tc,
          requestDialogue: wU = Tc
        } = UU;
        this.navigation = void 0, this.map = void 0, this.compass = new FU, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = UU => UU, this.close = () => {
          for (const UU of this.panels) UU.close()
        }, this.setMenuOpen = EU, this.publishHud = AU, this.portalTransit = new La(nU, iU), this.magmaward = new iE(WU), this.glowtide = new eE(qU), this.glowMeter = new tE(lU), this.hushWait = new yE(RU), this.dailyReward = new ia(MU, (() => uU() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (UU => {
          this.quests.setNotificationsHeld(UU)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), YU, NU, LU, GU);
        const OU = UU => {
          this.panels.some((UU => UU.isOpen())) || (UU ? cU() : this.setMenuOpen(!1))
        };
        this.skills = new ca(XU, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), pU, void 0, void 0, OU), this.quests = new ha(dU, jU, pU, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, OU, HU), this.dungeons = new Aa(sU, pU, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, OU, QU), this.collections = new ua(hU, pU, (() => {
          this.beforePanelOpen(this.collections)
        }), OU), this.map = new vU(DU, eU, pU, (() => {
          this.beforePanelOpen(this.map)
        }), OU), this.questGraph = new Oa(VU, pU, (() => {
          this.beforePanelOpen(this.questGraph)
        }), OU, tU, JU, iU), this.forge = new rE(bU, pU, (() => {
          this.beforePanelOpen(this.forge)
        }), OU, yU), this.smuggler = new WE(CU, pU, (() => {
          this.beforePanelOpen(this.smuggler)
        }), OU, kU), this.lampLight = new GE(fU, pU, mU), this.keepersChair = new ZE(rU, pU, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (UU => {
          this.lampLight.onChairClosed(), OU(UU)
        }), oU), this.reachLog = new NE(TU, pU, (() => {
          this.beforePanelOpen(this.reachLog)
        }), OU, gU), this.passage = new PE(PU, pU, (() => {
          this.beforePanelOpen(this.passage)
        }), OU), this.tideCharts = new ac(IU, pU, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), OU), this.regulars = new Hc(ZU, pU, (() => {
          this.beforePanelOpen(this.regulars)
        }), (UU => {
          this.regulars.takeReturnToReachLog() && !UU && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), OU(UU)
        })), this.hiddenWaters = new Dc(xU), this.dialogue = new Ac(zU, pU, (() => {
          this.beforePanelOpen(this.dialogue)
        }), OU, wU), this.autographs = new Cc(BU, (() => {
          this.beforePanelOpen(this.autographs)
        }), OU), this.mailbox = new ya(KU, (() => uU() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), SU), this.quests.translateWithIcons = null !== aU && void 0 !== aU ? aU : null, this.skills.onLevelUp = UU => {
          this.quests.notify(UU)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new aa(this.map, this.quests, this.compass, pU)
      }
      getHudSnapshot() {
        const UU = this.hudSnapshot,
          pU = this.dailyReward.getHeldCoins();
        return null === UU || pU <= 0 || !("hudPurseCoins" in UU) ? UU : {
          ...UU,
          hudPurseCoins: Math.max(0, UU.hudPurseCoins - pU)
        }
      }
      receiveHud(UU) {
        this.hudSnapshot = UU, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(UU) {
        this.setMenuOpen(!0);
        const pU = UU === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = UU;
        for (const aU of this.panels) aU === UU || pU && aU === this.reachLog || aU.close();
        this.openingPanel = null
      }
      setTranslator(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pU => this.resolveItemName(pU, UU);
        this.quests.translateWithIcons = null !== aU && void 0 !== aU ? aU : null, this.navigation.setTranslator(UU, pU), this.lampLight.setTranslator(UU, pU), this.mailbox.setItemName(EU);
        for (const cU of this.panels) cU.setTranslator(UU, pU, EU)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const UU of this.panels) UU.dispose()
      }
    }
    var qc = aU(1423),
      lc = aU.n(qc),
      Rc = aU(28),
      Fc = aU(43370),
      Pc = aU(7209),
      Ic = aU(2926),
      Zc = aU(2716),
      xc = aU(10837),
      zc = aU(1609),
      Bc = aU(2010),
      uc = aU(2378);
    const Yc = ".SkyblockQuestChecklist",
      Nc = "data-tight",
      Lc = "--steps-spare",
      Gc = [null, "address", "clock"];

    function Sc(UU) {
      const pU = () => {
        var pU, aU;
        const EU = UU.querySelector(Yc),
          cU = [...null !== (pU = null === EU || void 0 === EU ? void 0 : EU.querySelectorAll(".SkyblockQuestStep.active, .SkyblockQuestStep.ready")) && void 0 !== pU ? pU : []],
          XU = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.querySelector(".SkyblockQuestStep.ready")) && void 0 !== aU ? aU : cU[0];
        if (UU.removeAttribute(Nc), !EU) return;
        const dU = (pU, aU) => {
          EU.style.removeProperty(Lc);
          const cU = Gc.some((cU => (null !== cU && UU.setAttribute(Nc, cU), aU.getBoundingClientRect().bottom - pU.getBoundingClientRect().top <= EU.clientHeight + 1))),
            XU = EU.getBoundingClientRect().top - EU.scrollTop,
            dU = aU.getBoundingClientRect().bottom - XU - EU.clientHeight,
            HU = UU => UU.getBoundingClientRect().top - XU,
            sU = [...EU.children].map(HU).filter((UU => UU >= dU)),
            hU = dU > uc.c ? Math.min(HU(pU), ...sU) : 0,
            DU = Math.ceil(hU - (EU.scrollHeight - EU.clientHeight));
          return hU > 0 && DU > 0 && EU.style.setProperty(Lc, `${DU}px`), EU.scrollTop = hU, cU
        };
        XU ? dU(cU[0], cU[cU.length - 1]) || dU(XU, cU[cU.length - 1]) : (EU.style.removeProperty(Lc), EU.scrollTop = 0)
      };
      let aU = 0;
      const EU = new MutationObserver((() => {
          cancelAnimationFrame(aU), aU = requestAnimationFrame(pU)
        })),
        cU = new ResizeObserver(pU);
      return cU.observe(UU.parentElement), EU.observe(UU, {
        subtree: !0,
        childList: !0,
        characterData: !0,
        attributeFilter: ["class"]
      }), {
        layout: pU,
        clear: () => {
          EU.disconnect(), cU.disconnect(), cancelAnimationFrame(aU), UU.removeAttribute(Nc);
          const pU = UU.querySelector(Yc);
          null === pU || void 0 === pU || pU.style.removeProperty(Lc), null === pU || void 0 === pU || pU.scrollTo(0, 0)
        }
      }
    }
    var ic = aU(1455);
    const jc = {
      leastRem: 14,
      leastWidthShare: .75,
      belowSelector: ".SkyblockMinimap",
      belowMenuIconsRem: 22
    };

    function ec(UU, pU) {
      if (null === UU || "function" !== typeof UU.animate) return;
      const aU = pU ? 1.35 : 1.15;
      UU.animate([{
        transform: "scale(1)"
      }, {
        transform: `scale(${aU})`
      }, {
        transform: "scale(1)"
      }], {
        duration: pU ? 320 : 160,
        easing: "ease-out"
      }), UU.classList.toggle("Receiving", !pU), pU && (UU.classList.remove("Shine"), UU.offsetWidth, UU.classList.add("Shine"))
    }

    function Qc(UU) {
      let {
        controller: pU,
        minimap: aU,
        children: EU
      } = UU;
      const cU = (0, Bc.e)(rc, pU.getHudSnapshot()),
        [XU, dU] = (0, IU.useState)(pU.skills.getSnapshot().overallLevel);
      (0, Bc.c)(Ea, (UU => {
        dU(UU.overallLevel)
      }));
      const HU = (0, IU.useRef)(null);
      (0, Bc.c)(Sa, (UU => {
        ec(HU.current, UU)
      }));
      const {
        t: sU
      } = (0, zc.J)(), {
        isTouchScreen: hU
      } = (0, Rc.o)(["isTouchScreen"]), [DU, vU] = (0, IU.useState)(null);
      return (0, Pc.u)(DU, ".SkyblockRightHud", ".SkyblockRightHud", jc), (0, Pc.y)(DU, Sc), null !== cU || aU ? (0, ic.jsx)(Fc.d, {
        placement: "topRight",
        children: (0, ic.jsxs)("div", {
          className: lc()("SkyblockRightHud", {
            TouchScreen: hU
          }),
          children: [aU, null !== cU && (0, ic.jsxs)("div", {
            ref: vU,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in cU ? (0, ic.jsx)("div", {
              className: "SkyblockHudHelp",
              children: cU.hudHelpText
            }) : (0, ic.jsxs)(ic.Fragment, {
              children: [(0, ic.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, ic.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, ic.jsx)("strong", {
                    style: {
                      color: AU.y.cyanUiText
                    },
                    children: sU(cU.hudZoneNameKey)
                  }), null !== XU && (0, ic.jsx)("span", {
                    style: {
                      color: AU.y.goldUiText
                    },
                    children: sU("skyblockGame:level", {
                      level: (0, xc.g)(XU)
                    })
                  })]
                }), (0, ic.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: HU,
                  children: [(0, ic.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, ic.jsx)(Ic.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, xc.g)(cU.hudPurseCoins)]
                })]
              }), cU.hudClockText.length > 0 && (0, ic.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, ic.jsx)(Zc.c, {
                  text: cU.hudClockText
                })
              })]
            }), EU, "hudZoneNameKey" in cU && (0, ic.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var tc = aU(67125);

    function Jc(UU) {
      let {
        controller: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)();
      return (0, ic.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: pU.display.mountPlayer,
        title: aU("skyblockGame:mapYouAreHere"),
        children: (0, ic.jsx)(tc.c, {
          icon: "player"
        })
      })
    }
    const yc = aU(67324),
      kc = Object.fromEntries(yc.keys().map((UU => [UU.replace(/^\.\/(.*)\.png$/, "$1"), yc(UU)])));

    function oc(UU, pU) {
      var aU;
      return null !== (aU = kc[UU]) && void 0 !== aU ? aU : kc[pU]
    }

    function gc(UU, pU) {
      return [{
        id: 0,
        imageKey: UU,
        geometryKey: pU,
        phase: "shown"
      }]
    }

    function mc(UU, pU, aU) {
      const EU = UU[UU.length - 1];
      if (EU.imageKey === pU && EU.geometryKey === aU) return UU;
      const cU = {
        id: EU.id + 1,
        imageKey: pU,
        geometryKey: aU,
        phase: "entering"
      };
      return EU.geometryKey === aU ? [{
        ...EU,
        phase: "leaving"
      }, cU] : [cU]
    }

    function wc(UU, pU) {
      return UU.flatMap((UU => UU.id !== pU ? [UU] : "leaving" === UU.phase ? [] : [{
        ...UU,
        phase: "shown"
      }]))
    }

    function Oc(UU) {
      let {
        imageKey: pU,
        fallbackImageKey: aU,
        geometryKey: EU,
        alt: cU,
        className: XU
      } = UU;
      const [dU, HU] = (0, IU.useState)((() => gc(pU, EU))), sU = mc(dU, pU, EU);
      return sU !== dU && HU(sU), (0, ic.jsx)(ic.Fragment, {
        children: sU.map((UU => (0, ic.jsx)("img", {
          className: lc()("SkyblockMapTerrainImage", XU, {
            Entering: "entering" === UU.phase,
            Leaving: "leaving" === UU.phase
          }),
          src: oc(UU.imageKey, aU),
          alt: "leaving" === UU.phase ? "" : cU,
          onAnimationEnd: () => {
            HU((pU => wc(pU, UU.id)))
          }
        }, UU.id)))
      })
    }
    var UX = aU(7812),
      pX = aU(2018);

    function aX(UU) {
      if ("Tab" !== UU.key) return;
      const pU = Array.from(UU.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        aU = pU.indexOf(document.activeElement);
      var EU;
      if (UU.shiftKey && aU <= 0) UU.preventDefault(), null === (EU = pU.at(-1)) || void 0 === EU || EU.focus();
      else if (!UU.shiftKey && (-1 === aU || aU === pU.length - 1)) {
        var cU;
        UU.preventDefault(), null === (cU = pU[0]) || void 0 === cU || cU.focus()
      }
    }

    function EX() {
      const UU = (0, IU.useRef)(null);
      return (0, IU.useCallback)((pU => {
        var aU;
        pU ? (UU.current = document.activeElement, pU.focus()) : null === (aU = UU.current) || void 0 === aU || aU.focus()
      }), [])
    }

    function cX(UU) {
      let {
        percent: pU,
        label: aU,
        levelUpToken: EU,
        colour: cU
      } = UU;
      return (0, ic.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": aU,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": pU,
        "aria-valuetext": aU,
        children: [(0, ic.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${pU/100})`
          }
        }), null !== EU && void 0 !== EU && (0, ic.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": cU
          }
        }, EU)]
      })
    }

    function XX(UU) {
      let {
        mount: pU
      } = UU;
      return (0, ic.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: pU,
        hidden: !0,
        children: (0, ic.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, ic.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, ic.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function dX(UU, pU, aU) {
      const EU = [],
        cU = [...UU].sort(((UU, pU) => Number(pU.portal) - Number(UU.portal) || UU.id.localeCompare(pU.id)));
      for (const XU of cU) {
        const UU = UU => Math.max(XU.width / 2, Math.min(pU - XU.width / 2, UU)),
          cU = UU => Math.max(XU.height / 2, Math.min(aU - XU.height / 2, UU)),
          dU = [UU(XU.x)],
          HU = [cU(XU.y)];
        for (const pU of EU) dU.push(UU(pU.x - (pU.width + XU.width) / 2 - 4), UU(pU.x + (pU.width + XU.width) / 2 + 4)), HU.push(cU(pU.y - (pU.height + XU.height) / 2 - 4), cU(pU.y + (pU.height + XU.height) / 2 + 4));
        let sU = {
            ...XU,
            x: dU[0],
            y: HU[0]
          },
          hU = 1 / 0,
          DU = 1 / 0;
        for (const pU of new Set(dU))
          for (const UU of new Set(HU)) {
            let aU = 0;
            for (const dU of EU) aU += Math.max(0, (XU.width + dU.width) / 2 + 4 - Math.abs(pU - dU.x)) * Math.max(0, (XU.height + dU.height) / 2 + 4 - Math.abs(UU - dU.y));
            const cU = (pU - XU.x) ** 2 + (UU - XU.y) ** 2;
            (aU < hU || aU === hU && cU < DU) && (sU = {
              ...XU,
              x: pU,
              y: UU
            }, hU = aU, DU = cU)
          }
        EU.push(sU)
      }
      return EU
    }

    function HX(UU, pU, aU, EU) {
      (0, IU.useLayoutEffect)((() => {
        const cU = UU.current;
        if (!aU || null === pU || void 0 === pU || !pU.local || !cU) return;
        const XU = Array.from(cU.querySelectorAll(".SkyblockMapNode")),
          dU = [...pU.points, ...pU.portals],
          HU = () => {
            const UU = cU.clientWidth,
              aU = cU.clientHeight,
              HU = XU.map(((cU, XU) => {
                const HU = dU[XU];
                return {
                  id: HU.id,
                  portal: XU >= pU.points.length,
                  x: HU.position[0] * UU / 100,
                  y: HU.position[1] * aU / 100,
                  width: cU.offsetWidth / EU,
                  height: cU.offsetHeight / EU
                }
              })),
              sU = new Map(dU.map(((UU, pU) => [UU.id, XU[pU]])));
            for (const pU of dX(HU, UU, aU)) {
              const UU = sU.get(pU.id);
              UU.style.left = `${pU.x}px`, UU.style.top = `${pU.y}px`
            }
          };
        HU();
        const sU = new ResizeObserver(HU);
        sU.observe(cU);
        for (const UU of XU) sU.observe(UU);
        return () => {
          sU.disconnect()
        }
      }), [UU, pU, aU, EU])
    }
    var sX = aU(67115),
      hX = aU(67100);

    function DX(UU) {
      var pU, aU, EU, cU;
      let {
        controller: XU,
        navigation: dU
      } = UU;
      const HU = (0, Bc.e)(DU, XU.getSnapshot()),
        {
          t: sU
        } = (0, zc.J)(),
        hU = EX(),
        vU = HU.presentation,
        AU = (0, IU.useRef)(null),
        nU = (0, IU.useRef)(null),
        MU = Boolean(HU.open && (null === vU || void 0 === vU ? void 0 : vU.local) && vU.background),
        KU = (0, sX.d)(AU, MU, `${HU.open}|${HU.tab}|${null===vU||void 0===vU||null===(pU=vU.background)||void 0===pU?void 0:pU.geometryKey}`, null !== (aU = null === vU || void 0 === vU || null === (EU = vU.background) || void 0 === EU ? void 0 : EU.ratio) && void 0 !== aU ? aU : 2);
      if (HX(nU, vU, HU.open, KU.view.zoom), !vU || !HU.open) return null;
      const VU = vU.local ? vU.background : null,
        bU = {
          "--map-ratio": String(null !== (cU = null === VU || void 0 === VU ? void 0 : VU.ratio) && void 0 !== cU ? cU : 2),
          backgroundColor: null === VU || void 0 === VU ? void 0 : VU.colour
        },
        CU = {
          "--map-zoom": String(KU.view.zoom),
          transform: `translate(${100*KU.view.x}%, ${100*KU.view.y}%) scale(${KU.view.zoom})`
        };
      return (0, ic.jsx)(UX.e, {
        show: HU.open,
        close: XU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: hU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ic.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, ic.jsx)("h2", {
                id: "skyblockMapTitle",
                children: sU("skyblockGame:map")
              }), vU.minimap && (0, ic.jsx)("p", {
                children: vU.minimap.caption
              })]
            }), (0, ic.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((UU => (0, ic.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": UU === HU.tab ? "true" : void 0,
                className: lc()({
                  Selected: UU === HU.tab
                }),
                "aria-pressed": UU === HU.tab,
                onClick: () => {
                  XU.selectTab(UU)
                },
                children: sU("local" === UU ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, UU)))
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              onClick: XU.dismiss
            })]
          }), (0, ic.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, ic.jsxs)("div", {
              ref: AU,
              className: lc()("SkyblockMapCanvas", {
                Local: vU.local,
                Overview: !vU.local,
                Zoomed: KU.view.zoom > 1
              }),
              style: bU,
              children: [(0, ic.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: MU ? CU : void 0,
                children: (0, ic.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: nU,
                  children: [VU && (0, ic.jsx)(Oc, {
                    className: "SkyblockMapTerrain",
                    imageKey: VU.imageKey,
                    fallbackImageKey: VU.fallbackImageKey,
                    geometryKey: VU.geometryKey,
                    alt: VU.label
                  }), vU.local && (0, ic.jsx)(XX, {
                    mount: dU.display.mountMapSearchArea
                  }), !vU.local && (0, ic.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: vU.connections.map((UU => (0, ic.jsx)("line", {
                      className: lc()({
                        Explored: UU.explored
                      }),
                      x1: UU.start[0],
                      y1: UU.start[1],
                      x2: UU.end[0],
                      y2: UU.end[1]
                    }, UU.id)))
                  }), vU.points.map((UU => {
                    const pU = !vU.local && UU.thumbnail ? kc[UU.thumbnail] : void 0;
                    return (0, ic.jsxs)("div", {
                      className: lc()("SkyblockMapNode", {
                        Current: UU.current
                      }),
                      style: {
                        left: `${UU.position[0]}%`,
                        top: `${UU.position[1]}%`
                      },
                      children: [(0, ic.jsxs)(pX.c, {
                        className: lc()("SkyblockMapPin", {
                          Unknown: !UU.visited,
                          Current: UU.current
                        }),
                        disabled: HU.pending,
                        onClick: () => {
                          XU.travel(UU.travelKind, UU.travelId)
                        },
                        children: [pU && (0, ic.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: pU,
                          alt: ""
                        }), !pU && (0, ic.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, ic.jsx)(tc.c, {
                            icon: UU.icon
                          })
                        }), (0, ic.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: UU.name
                        })]
                      }), UU.current && (0, ic.jsx)("span", {
                        className: lc()("SkyblockMapHereBadge", {
                          Above: UU.position[1] > 50
                        }),
                        children: sU("skyblockGame:mapYouAreHere")
                      })]
                    }, UU.id)
                  })), vU.portals.map((UU => (0, ic.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${UU.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${UU.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, ic.jsxs)(pX.c, {
                      className: "SkyblockMapPin",
                      disabled: HU.pending,
                      onClick: () => {
                        XU.travel(UU.travelKind, UU.travelId)
                      },
                      children: [(0, ic.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: UU.colour
                        },
                        "aria-hidden": "true",
                        children: (0, ic.jsx)(tc.c, {
                          icon: UU.icon
                        })
                      }), (0, ic.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: UU.name
                      })]
                    })
                  }, UU.id))), vU.local && (0, ic.jsx)(Jc, {
                    controller: dU
                  })]
                })
              }), MU && (0, ic.jsx)(hX.e, {
                zoom: KU,
                zoomInLabel: sU("skyblockGame:mapZoomIn"),
                zoomOutLabel: sU("skyblockGame:mapZoomOut")
              }), (0, ic.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: HU.feedback
              })]
            })
          }), (0, ic.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [vU.progress && (0, ic.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, ic.jsx)("span", {
                children: vU.progress
              }), (0, ic.jsx)(cX, {
                percent: vU.percent,
                label: vU.progress
              })]
            }), vU.noLandmarks && (0, ic.jsx)("span", {
              children: sU("skyblockGame:mapNoLandmarks")
            }), vU.canTravel && (0, ic.jsx)("span", {
              className: "SkyblockMapHint",
              children: sU("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function vX(UU) {
      let {
        view: pU,
        controller: aU,
        navigation: EU
      } = UU;
      const {
        t: cU
      } = (0, zc.J)(), {
        isTouchScreen: XU
      } = (0, Rc.o)(["isTouchScreen"]);
      return (0, ic.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": cU("skyblockGame:mapLocal"),
        children: [XU && (0, ic.jsx)(pX.c, {
          className: "SkyblockMinimapOpen",
          onClick: aU.showLocal,
          children: cU("skyblockGame:map")
        }), (0, ic.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: pU.colour
          },
          children: [(0, ic.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: EU.display.mountTerrain,
            style: {
              width: pU.width,
              height: pU.height
            },
            children: [(0, ic.jsx)(Oc, {
              imageKey: pU.imageKey,
              fallbackImageKey: pU.fallbackImageKey,
              geometryKey: pU.geometryKey,
              alt: pU.label
            }), (0, ic.jsx)(XX, {
              mount: EU.display.mountMinimapSearchArea
            }), pU.markers.map((UU => (0, ic.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${UU.position[0]}%`,
                top: `${UU.position[1]}%`,
                color: UU.colour
              },
              title: UU.name,
              children: (0, ic.jsx)(tc.c, {
                icon: UU.icon
              })
            }, UU.id)))]
          }), (0, ic.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: cU("skyblockGame:mapYouAreHere"),
            children: (0, ic.jsx)(tc.c, {
              icon: "player"
            })
          })]
        }), (0, ic.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: pU.caption
        })]
      })
    }

    function AX(UU) {
      let {
        controller: pU
      } = UU;
      return (0, ic.jsxs)("div", {
        className: "SkyblockCompass",
        ref: pU.display.mountCompass,
        children: [(0, ic.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, ic.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, ic.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function nX(UU) {
      let {
        controller: pU,
        surface: aU
      } = UU;
      const {
        t: EU
      } = (0, zc.J)(), cU = (0, Bc.e)(Ea, pU.getSnapshot()), XU = EX();
      return cU.enabled ? (0, ic.jsxs)(ic.Fragment, {
        children: ["hud" === aU && (0, ic.jsx)(Fc.d, {
          placement: "statBars",
          children: cU.hud && (0, ic.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": cU.hud.colour
            },
            children: [(0, ic.jsx)(cX, {
              percent: cU.hud.skill.percent,
              label: cU.hud.skill.xp,
              levelUpToken: cU.hud.levelUpToken,
              colour: cU.hud.colour
            }), (0, ic.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, ic.jsxs)("span", {
                children: [cU.hud.skill.label, " \xb7 ", cU.hud.skill.level]
              }), (0, ic.jsx)("span", {
                children: cU.hud.gain
              })]
            })]
          })
        }), "hud" === aU && (0, ic.jsx)(Fc.d, {
          children: cU.hud && (0, ic.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, ic.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, ic.jsx)("strong", {
                children: cU.hud.skill.label
              }), (0, ic.jsx)("span", {
                children: cU.hud.gain
              })]
            }), (0, ic.jsx)(cX, {
              percent: cU.hud.skill.percent,
              label: cU.hud.skill.xp,
              levelUpToken: cU.hud.levelUpToken,
              colour: cU.hud.colour
            }), (0, ic.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, ic.jsx)("span", {
                children: cU.hud.skill.level
              }), (0, ic.jsx)("span", {
                children: cU.hud.skill.xp
              })]
            })]
          })
        }), "menu" === aU && (0, ic.jsx)(UX.e, {
          show: cU.open,
          close: pU.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ic.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: XU,
            onKeyDown: aX,
            children: [(0, ic.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ic.jsxs)("div", {
                children: [(0, ic.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: EU("skyblockGame:skills")
                }), (0, ic.jsx)("p", {
                  children: EU("skyblockGame:skillsIntro")
                })]
              }), (0, ic.jsx)(pX.f, {
                padIgnore: !0,
                onClick: pU.dismiss
              })]
            }), (0, ic.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, ic.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: cU.skills.map((UU => (0, ic.jsxs)(pX.c, {
                  className: lc()("SkyblockSkillCard", {
                    Selected: UU.selected
                  }),
                  ariaPressed: UU.selected,
                  onClick: () => {
                    pU.select(UU.id)
                  },
                  children: [(0, ic.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, ic.jsx)(Ic.d, {
                      itemName: UU.icon,
                      amount: 0
                    })
                  }), (0, ic.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, ic.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, ic.jsx)("strong", {
                        children: UU.label
                      }), (0, ic.jsx)("span", {
                        children: UU.level
                      })]
                    }), (0, ic.jsx)(cX, {
                      percent: UU.percent,
                      label: `${UU.label}: ${UU.xp}`
                    }), (0, ic.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: UU.xp
                    })]
                  })]
                }, UU.id)))
              }), cU.detail && (0, ic.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, ic.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, ic.jsx)(Ic.d, {
                    itemName: cU.detail.icon,
                    amount: 0
                  })
                }), (0, ic.jsx)("h3", {
                  children: cU.detail.label
                }), (0, ic.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: cU.detail.level
                }), (0, ic.jsx)("p", {
                  children: cU.detail.description
                }), (0, ic.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, ic.jsx)("strong", {
                    children: EU("skyblockGame:currentBenefit")
                  }), (0, ic.jsx)("span", {
                    children: cU.detail.benefit
                  })]
                }), (0, ic.jsx)(cX, {
                  percent: cU.detail.percent,
                  label: cU.detail.xp
                }), (0, ic.jsx)("p", {
                  children: cU.detail.xp
                }), (0, ic.jsx)("h4", {
                  children: EU("skyblockGame:earnXp")
                }), (0, ic.jsx)("ul", {
                  children: cU.detail.sources.map((UU => (0, ic.jsx)("li", {
                    children: UU
                  }, UU)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var MX = aU(1906),
      KX = aU(8716),
      VX = aU(467);

    function bX(UU) {
      let {
        item: pU
      } = UU;
      return (0, ic.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, ic.jsx)(Ic.d, {
          itemName: pU,
          amount: 0
        })
      })
    }

    function CX(UU) {
      let {
        name: pU,
        percent: aU,
        progress: EU
      } = UU;
      return (0, ic.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, ic.jsx)(cX, {
          percent: aU,
          label: `${(0,VX.Sb)(pU)}: ${EU}`
        }), (0, ic.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: EU
        })]
      })
    }

    function rX(UU) {
      let {
        subquests: pU,
        showDescriptions: aU = !1
      } = UU;
      return (0, ic.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: pU.map((UU => {
          const pU = aU && "completed" === UU.status,
            EU = (0, ic.jsxs)("li", {
              className: lc()("SkyblockQuestStep", UU.status, {
                JustFinished: UU.justFinished,
                JustUnlocked: UU.justUnlocked
              }),
              tabIndex: pU ? 0 : void 0,
              children: [null !== UU.iconItem && (0, ic.jsx)(bX, {
                item: UU.iconItem
              }), null === UU.iconItem && (0, ic.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === UU.status ? "\u2713" : "skipped" === UU.status ? "\u2212" : "\u25cb"
              }), (0, ic.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, ic.jsx)("strong", {
                  children: (0, ic.jsx)(KX.e, {
                    text: UU.name
                  })
                }), aU && !pU && (0, ic.jsx)("span", {
                  children: (0, ic.jsx)(KX.e, {
                    text: UU.description
                  })
                }), null !== UU.barPercent && (0, ic.jsx)(CX, {
                  name: UU.name,
                  percent: UU.barPercent,
                  progress: UU.progress
                }), null === UU.barPercent && !pU && (0, ic.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: UU.statusLabel
                })]
              })]
            }, UU.id);
          return pU ? (0, ic.jsx)(MX.g, {
            delayShow: 200,
            tooltipInner: (0, ic.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, ic.jsx)("span", {
                children: (0, ic.jsx)(KX.e, {
                  text: UU.description
                })
              }), (0, ic.jsx)("strong", {
                children: UU.statusLabel
              })]
            }),
            children: EU
          }, UU.id) : EU
        }))
      })
    }

    function TX(UU) {
      let {
        quest: pU,
        select: aU
      } = UU;
      const {
        t: EU
      } = (0, zc.J)(), cU = pU.focusStep;
      return (0, ic.jsxs)(pX.c, {
        className: lc()("SkyblockQuestCard", {
          Selected: pU.selected,
          Tracked: pU.tracked
        }),
        onClick: () => {
          aU(pU.id)
        },
        children: [(0, ic.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, ic.jsx)("strong", {
            children: (0, ic.jsx)(KX.e, {
              text: pU.name
            })
          }), pU.tracked && (0, ic.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: EU("skyblockGame:currentQuest")
          })]
        }), cU && (0, ic.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== cU.iconItem && (0, ic.jsx)(bX, {
            item: cU.iconItem
          }), (0, ic.jsx)(CX, {
            name: cU.name,
            percent: cU.barPercent,
            progress: cU.progress
          })]
        }), (0, ic.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: pU.progress
        })]
      })
    }

    function fX(UU) {
      let {
        controller: pU,
        surface: aU
      } = UU;
      const EU = (0, Bc.e)(Ha, pU.getSnapshot()),
        {
          t: cU
        } = (0, zc.J)(),
        XU = EX();
      return EU.enabled ? (0, ic.jsxs)(ic.Fragment, {
        children: ["hud" === aU && (0, ic.jsx)(ic.Fragment, {
          children: EU.tracked && (0, ic.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: da,
            children: (0, ic.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [EU.trackedStepPulse > 0 && (0, ic.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, EU.trackedStepPulse), (0, ic.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: cU("skyblockGame:currentQuest")
              }), (0, ic.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, ic.jsx)("strong", {
                  children: (0, ic.jsx)(KX.e, {
                    text: EU.tracked.name
                  })
                }), null !== EU.tracked.clock && (0, ic.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: EU.tracked.clock
                })]
              }), (0, ic.jsx)(rX, {
                subquests: EU.tracked.subquests
              })]
            })
          })
        }), "menu" === aU && (0, ic.jsx)(UX.e, {
          show: EU.open,
          close: pU.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ic.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: XU,
            onKeyDown: aX,
            children: [(0, ic.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ic.jsx)("div", {
                children: (0, ic.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: cU("skyblockGame:quests")
                })
              }), (0, ic.jsx)(pX.f, {
                padIgnore: !0,
                onClick: pU.dismiss
              })]
            }), (0, ic.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, ic.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, ic.jsx)("h3", {
                  children: cU("skyblockGame:current")
                }), 0 === EU.active.length && (0, ic.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: cU("skyblockGame:noActiveQuests")
                }), EU.active.map((UU => (0, ic.jsx)(TX, {
                  quest: UU,
                  select: pU.select
                }, UU.id))), (0, ic.jsx)("h3", {
                  children: (0, ic.jsxs)("button", {
                    type: "button",
                    className: lc()("SkyblockQuestSectionToggle", {
                      Expanded: EU.completedExpanded
                    }),
                    "aria-expanded": EU.completedExpanded,
                    onClick: pU.toggleCompleted,
                    children: [(0, ic.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), cU("skyblockGame:completed"), (0, ic.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: EU.completed.length
                    })]
                  })
                }), EU.completedExpanded && 0 === EU.completed.length && (0, ic.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: cU("skyblockGame:noCompletedQuests")
                }), EU.completedExpanded && EU.completed.map((UU => (0, ic.jsx)(TX, {
                  quest: UU,
                  select: pU.select
                }, UU.id)))]
              }), EU.detail && (0, ic.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [EU.detail.completed && (0, ic.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: cU("skyblockGame:completedQuest")
                }), (0, ic.jsx)("h3", {
                  children: (0, ic.jsx)(KX.e, {
                    text: EU.detail.name
                  })
                }), (0, ic.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, ic.jsx)(KX.e, {
                    text: EU.detail.description
                  })
                }), (0, ic.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [EU.detail.progress, null !== EU.detail.clock && (0, ic.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: EU.detail.clock
                  })]
                }), (0, ic.jsx)(rX, {
                  subquests: EU.detail.subquests,
                  showDescriptions: !0
                }), EU.detail.tracked && (0, ic.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: EU.detail.trackLabel
                }), !EU.detail.completed && !EU.detail.tracked && (0, ic.jsx)(pX.j, {
                  onClick: pU.trackSelected,
                  disabled: !EU.detail.canTrack,
                  children: EU.detail.trackLabel
                }), EU.detail.canViewDialogue && (0, ic.jsx)(pX.c, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: pU.viewDialogue,
                  children: cU("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var WX = aU(1932),
      qX = aU(1882);

    function lX(UU, pU, aU, EU, cU) {
      const XU = UU => "linear" === cU ? UU : {
          Kc: cU,
          point: UU
        },
        dU = {};
      for (const [HU, sU] of EU)
        for (const [pU, aU] of Object.entries(UU(HU, sU, XU))) dU[pU] ??= {
          timeline: []
        }, dU[pU].timeline.push(aU);
      return {
        Dc: pU,
        loop: aU,
        Ac: dU
      }
    }
    const RX = .547,
      FX = .022,
      PX = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      IX = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function ZX(UU, pU, aU) {
      const {
        drop: EU = 0,
        shift: cU = 0,
        torso: XU = 0,
        nod: dU = 0,
        tilt: HU = 0,
        legs: sU = [0, 0],
        arms: hU = 0,
        spread: DU = 0
      } = pU, vU = RX * Math.cos(XU) - FX * Math.sin(XU), AU = RX * Math.sin(XU) + FX * Math.cos(XU), nU = aU([0, -EU, cU]);
      return {
        LowerBody: {
          timeFraction: UU,
          position: nU,
          rotation: aU([0, 0, 0])
        },
        UpperBody: {
          timeFraction: UU,
          position: nU,
          rotation: aU([XU, 0, HU])
        },
        HeadMesh: {
          timeFraction: UU,
          position: aU([0, vU - RX - EU, AU - FX + cU]),
          rotation: aU([XU + dU, 0, HU])
        },
        LegLeftMesh: {
          timeFraction: UU,
          rotation: aU([sU[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: UU,
          rotation: aU([sU[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: aU([hU, 0, DU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: aU([hU, 0, -DU])
        }
      }
    }

    function xX(UU, pU, aU) {
      return lX(ZX, UU, pU, aU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function zX(UU) {
      return "number" === typeof UU ? [UU, UU] : UU
    }

    function BX(UU, pU, aU) {
      const {
        rise: EU = 0,
        shift: cU = 0,
        torso: XU = 0,
        twist: dU = 0,
        tilt: HU = 0,
        nod: sU = 0,
        cock: hU = 0,
        arms: DU = 0,
        spread: vU = 0
      } = pU, [AU, nU] = zX(DU), [MU, KU] = zX(vU);
      return {
        TorsoNode: {
          timeFraction: UU,
          position: aU([0, EU, cU]),
          rotation: aU([XU, dU, HU])
        },
        HeadMesh: {
          timeFraction: UU,
          rotation: aU([sU, 0, hU])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: aU([AU, 0, MU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: aU([nU, 0, -KU])
        }
      }
    }
    const uX = [1.0625, -1, 0];

    function YX(UU) {
      return "number" === typeof UU ? [UU, UU] : UU
    }

    function NX(UU, pU) {
      const [aU, EU, cU] = [-uX[0], uX[1], -uX[2]], XU = aU * Math.cos(pU) - EU * Math.sin(pU), dU = aU * Math.sin(pU) + EU * Math.cos(pU);
      return [XU - aU, -(dU * Math.cos(UU) - cU * Math.sin(UU) - EU), dU * Math.sin(UU) + cU * Math.cos(UU) - cU]
    }

    function LX(UU, pU, aU) {
      const {
        drop: EU = 0,
        shift: cU = 0,
        torso: XU = 0,
        tilt: dU = 0,
        nod: HU = 0,
        cock: sU = 0,
        legs: hU = [0, 0],
        arms: DU = 0,
        spread: vU = 0
      } = pU, [AU, nU] = YX(DU), [MU, KU] = YX(vU), VU = -XU, bU = -dU, [CU, rU, TU] = NX(VU, bU), fU = aU([0, -EU, cU]);
      return {
        TorsoNode: {
          timeFraction: UU,
          position: aU([CU, rU - EU, TU + cU]),
          rotation: aU([VU, 0, bU])
        },
        HeadMesh: {
          timeFraction: UU,
          rotation: aU([-HU, 0, -sU])
        },
        ArmLeftMesh: {
          timeFraction: UU,
          rotation: aU([-AU, 0, -MU])
        },
        ArmRightMesh: {
          timeFraction: UU,
          rotation: aU([-nU, 0, KU])
        },
        LegLeftMesh: {
          timeFraction: UU,
          position: fU,
          rotation: aU([-hU[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: UU,
          position: fU,
          rotation: aU([-hU[1], 0, 0])
        }
      }
    }
    var GX = aU(43191),
      SX = aU(66832),
      iX = aU(43185);

    function jX(UU, pU, aU) {
      var EU, cU;
      const XU = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return UU + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - UU) * aU
        },
        [dU, HU] = null !== (EU = UU.legs) && void 0 !== EU ? EU : [0, 0],
        [sU, hU] = null !== (cU = pU.legs) && void 0 !== cU ? cU : [0, 0];
      return {
        drop: XU(UU.drop, pU.drop),
        shift: XU(UU.shift, pU.shift),
        torso: XU(UU.torso, pU.torso),
        nod: XU(UU.nod, pU.nod),
        tilt: XU(UU.tilt, pU.tilt),
        legs: [XU(dU, sU), XU(HU, hU)],
        arms: XU(UU.arms, pU.arms),
        spread: XU(UU.spread, pU.spread)
      }
    }
    const eX = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      QX = xX(4400, !0, [
        [0, eX],
        [.16, {
          ...eX,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, eX],
        [.44, {
          ...eX,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, jX(eX, PX, .7)],
        [.66, jX(eX, PX, .78)],
        [.74, jX(eX, IX, .65)],
        [.86, {
          ...eX,
          drop: .14
        }],
        [1, eX]
      ], "catmull-rom-spline"),
      tX = {
        ...eX,
        drop: .14,
        torso: .3,
        spread: .4
      },
      JX = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      yX = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      kX = {
        caveGolem: QX,
        magmaGolem: xX(3600, !0, [
          [0, tX],
          [.12, {
            ...tX,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...tX,
            tilt: -.08
          }],
          [.4, {
            ...tX,
            tilt: .06,
            drop: .11
          }],
          [.52, jX(tX, PX, .9)],
          [.62, jX(tX, IX, .8)],
          [.7, jX(tX, IX, .45)],
          [.78, jX(tX, IX, .85)],
          [.9, {
            ...tX,
            drop: .17
          }],
          [1, tX]
        ], "catmull-rom-spline"),
        frostWraith: function(UU, pU, aU) {
          return lX(BX, UU, pU, aU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, JX],
          [.14, {
            ...JX,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...JX,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...JX,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...JX,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...JX,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...JX,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...JX,
            rise: .16,
            tilt: -.04
          }],
          [1, JX]
        ], "catmull-rom-spline"),
        tikiTerror: function(UU, pU, aU) {
          return lX(LX, UU, pU, aU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, yX],
          [.16, {
            ...yX,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, yX],
          [.44, {
            ...yX,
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
            ...yX,
            drop: .1
          }],
          [1, yX]
        ], "catmull-rom-spline")
      },
      oX = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      gX = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      mX = Object.fromEntries(Object.entries(kX).map((UU => {
        let [pU, aU] = UU;
        return [pU, (0, iX.e)((0, GX.d)(aU), pU)]
      })));

    function wX(UU) {
      var pU;
      const aU = (0, SX.d)(UU).poseRig;
      return null !== (pU = gX[UU]) && void 0 !== pU ? pU : void 0 === aU ? null : oX[aU]
    }

    function OX(UU) {
      const pU = wX(UU);
      return null === pU ? null : mX[pU]
    }

    function Ud(UU) {
      return {
        "--difficulty-colour": UU
      }
    }
    const pd = (0, IU.lazy)((() => (0, qX.c)(aU.e(297).then((() => aU(69410))), (UU => UU.MobPreview))));

    function Ed(UU) {
      var pU, aU, EU;
      let {
        picker: cU,
        controller: XU
      } = UU;
      const {
        t: dU
      } = (0, zc.J)(), HU = EX(), {
        page: sU
      } = cU;
      return (0, ic.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: HU,
        onKeyDown: UU => {
          "ArrowLeft" === UU.key ? (UU.preventDefault(), UU.stopPropagation(), XU.previous()) : "ArrowRight" === UU.key ? (UU.preventDefault(), UU.stopPropagation(), XU.next()) : aX(UU)
        },
        style: Ud(sU.colour),
        children: [(0, ic.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, ic.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: cU.dungeonName
          }), (0, ic.jsx)(pX.f, {
            padIgnore: !0,
            onClick: XU.dismiss
          })]
        }), (0, ic.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, ic.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, ic.jsx)(pX.c, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !cU.canPrevious,
              onClick: XU.previous,
              children: (0, ic.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ic.jsx)(WX.d, {
                  name: "angle-up"
                })
              })
            }), (0, ic.jsxs)("div", {
              className: lc()("SkyblockBossPickerBoss", {
                Locked: !sU.unlocked
              }),
              children: [null !== sU.bossMobType && (0, ic.jsx)(IU.Suspense, {
                fallback: (0, ic.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, ic.jsx)(pd, {
                  className: "SkyblockBossPickerModel",
                  mobType: sU.bossMobType,
                  variation: sU.bossMobVariation,
                  animation: null !== (pU = OX(sU.bossMobType)) && void 0 !== pU ? pU : void 0
                })
              }), null === sU.bossMobType && (0, ic.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, ic.jsx)(pX.c, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !cU.canNext,
              onClick: XU.next,
              children: (0, ic.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ic.jsx)(WX.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, ic.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, ic.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [sU.beaten && (0, ic.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), sU.label]
            }), (0, ic.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (aU = sU.bossName) && void 0 !== aU ? aU : "???"
            }), (0, ic.jsxs)("span", {
              className: lc()("SkyblockBossPickerRecord", {
                Locked: null !== sU.lockedHint
              }),
              children: [null !== sU.lockedHintHighlight && (0, ic.jsxs)(ic.Fragment, {
                children: [sU.lockedHintHighlight.before, (0, ic.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Ud(sU.lockedHintHighlight.colour),
                  children: [null !== sU.lockedHintHighlight.icon && (0, ic.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, ic.jsx)(Ic.d, {
                      itemName: sU.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), sU.lockedHintHighlight.name]
                }), sU.lockedHintHighlight.after]
              }), null === sU.lockedHintHighlight && (null !== (EU = sU.lockedHint) && void 0 !== EU ? EU : sU.summary)]
            })]
          }), (0, ic.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: cU.pages.map((UU => (0, ic.jsx)("span", {
              className: lc()("SkyblockBossPickerDot", {
                Current: UU.current,
                Locked: !UU.unlocked
              }),
              style: Ud(UU.colour)
            }, UU.difficulty)))
          }), (0, ic.jsx)(pX.m, {
            className: "SkyblockBossPickerFight",
            disabled: !sU.unlocked,
            onClick: XU.enter,
            children: dU("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function cd(UU) {
      let {
        dungeon: pU,
        select: aU
      } = UU;
      return (0, ic.jsxs)(pX.c, {
        className: lc()("SkyblockDungeonCard", {
          Selected: pU.selected
        }),
        onClick: () => {
          aU(pU.id)
        },
        children: [(0, ic.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, ic.jsx)("strong", {
            children: pU.name
          }), (0, ic.jsx)("span", {
            children: pU.beatenSummary
          })]
        }), (0, ic.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: pU.difficulties.map((UU => (0, ic.jsxs)("span", {
            className: lc()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: UU.beaten
            }),
            style: Ud(UU.colour),
            title: UU.summary,
            children: [UU.beaten && (0, ic.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), UU.label]
          }, UU.difficulty)))
        })]
      })
    }

    function Xd(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(va, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)(),
        cU = EX();
      return aU.enabled ? (0, ic.jsxs)(UX.e, {
        show: aU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [aU.picker && (0, ic.jsx)(Ed, {
          picker: aU.picker,
          controller: pU
        }), !aU.picker && (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: cU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: EU("skyblockGame:dungeons")
              }), (0, ic.jsx)("p", {
                children: EU("skyblockGame:dungeonsIntro")
              })]
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              onClick: pU.dismiss
            })]
          }), (0, ic.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, ic.jsx)("div", {
              className: "SkyblockDungeonList",
              children: aU.dungeons.map((UU => (0, ic.jsx)(cd, {
                dungeon: UU,
                select: pU.select
              }, UU.id)))
            }), aU.detail && (0, ic.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, ic.jsx)("h3", {
                children: aU.detail.name
              }), (0, ic.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: aU.detail.difficulties.map((UU => (0, ic.jsxs)("li", {
                  className: lc()("SkyblockDungeonRecord", {
                    Beaten: UU.beaten
                  }),
                  children: [(0, ic.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Ud(UU.colour),
                    children: [UU.beaten && (0, ic.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), UU.label]
                  }), (0, ic.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: UU.summary
                  })]
                }, UU.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function dd(UU) {
      let {
        collection: pU,
        select: aU
      } = UU;
      return (0, ic.jsxs)(pX.c, {
        className: lc()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: pU.selected,
          Locked: pU.locked
        }),
        ariaPressed: pU.selected,
        onClick: () => {
          aU(pU.id)
        },
        children: [(0, ic.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, ic.jsx)(Ic.d, {
            itemName: pU.icon,
            amount: 0
          })
        }), (0, ic.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, ic.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, ic.jsx)("strong", {
              children: pU.name
            }), (0, ic.jsx)("span", {
              children: pU.tier
            })]
          }), (0, ic.jsx)(cX, {
            percent: pU.percent,
            label: `${pU.name}: ${pU.progress}`
          }), (0, ic.jsx)("span", {
            className: "SkyblockSkillXp",
            children: pU.progress
          })]
        })]
      })
    }

    function Hd(UU) {
      let {
        collection: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)();
      return (0, ic.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, ic.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, ic.jsx)(Ic.d, {
            itemName: pU.icon,
            amount: 0
          })
        }), (0, ic.jsx)("h3", {
          children: pU.name
        }), (0, ic.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: pU.tier
        }), (0, ic.jsx)("p", {
          children: pU.locked ? aU("skyblockGame:collectionLocked") : pU.count
        }), null !== pU.nextReward && (0, ic.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, ic.jsx)("strong", {
            children: aU("skyblockGame:collectionNextReward")
          }), (0, ic.jsx)("span", {
            children: pU.nextReward
          })]
        }), (0, ic.jsx)(cX, {
          percent: pU.percent,
          label: pU.progress
        }), (0, ic.jsx)("p", {
          children: pU.progress
        })]
      })
    }

    function sd(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(Ba, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)(),
        cU = EX();
      return aU.enabled ? (0, ic.jsx)(UX.e, {
        show: aU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: cU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: EU("skyblockGame:collections")
              }), (0, ic.jsxs)("p", {
                children: [EU("skyblockGame:collectionsIntro"), " ", aU.tiersUnlocked]
              })]
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              onClick: pU.dismiss
            })]
          }), (0, ic.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: aU.categories.map((UU => (0, ic.jsxs)(pX.c, {
              className: lc()("SkyblockCollectionCategory", {
                Selected: UU.selected
              }),
              ariaPressed: UU.selected,
              padTabSelected: UU.selected,
              onClick: () => {
                pU.selectCategory(UU.id)
              },
              children: [(0, ic.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, ic.jsx)(Ic.d, {
                  itemName: UU.icon,
                  amount: 0
                })
              }), (0, ic.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, ic.jsx)("strong", {
                  children: UU.label
                }), (0, ic.jsx)("span", {
                  children: UU.tiers
                })]
              })]
            }, UU.id)))
          }), (0, ic.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, ic.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: aU.collections.map((UU => (0, ic.jsx)(dd, {
                collection: UU,
                select: pU.select
              }, UU.id)))
            }), aU.detail && (0, ic.jsx)(Hd, {
              collection: aU.detail
            })]
          })]
        })
      }) : null
    }
    const hd = ["completed", "active", "available", "locked"],
      Dd = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function vd(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(ka, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)(),
        cU = EX();
      return aU.enabled ? (0, ic.jsx)(UX.e, {
        show: aU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: cU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: EU("skyblockDevQuests:title")
              }), (0, ic.jsx)("p", {
                children: EU("skyblockDevQuests:intro")
              })]
            }), (0, ic.jsx)(pX.f, {
              onClick: pU.dismiss
            })]
          }), (0, ic.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [hd.map((UU => (0, ic.jsx)("span", {
              className: lc()("SkyblockQuestGraphLegendState", UU),
              children: EU(`skyblockDevQuests:state_${UU}`)
            }, UU))), Dd.map((UU => (0, ic.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, ic.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, ic.jsx)("line", {
                  className: lc()("SkyblockQuestGraphEdge", UU),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), EU(`skyblockDevQuests:edge_${UU}`)]
            }, UU)))]
          }), (0, ic.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, ic.jsxs)("div", {
              className: lc()("SkyblockQuestGraphCanvas", {
                Planning: aU.planning
              }),
              style: {
                width: aU.width,
                height: aU.height
              },
              children: [(0, ic.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: aU.width,
                height: aU.height,
                "aria-hidden": "true",
                children: [(0, ic.jsx)("defs", {
                  children: (0, ic.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, ic.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), aU.edges.map((UU => (0, ic.jsx)("path", {
                  className: lc()("SkyblockQuestGraphEdge", UU.kind, {
                    InPlan: UU.inPlan
                  }),
                  d: UU.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, UU.key)))]
              }), aU.nodes.map((UU => (0, ic.jsxs)("button", {
                type: "button",
                className: lc()("SkyblockQuestGraphNode", UU.state, {
                  InPlan: UU.inPlan,
                  Hovered: UU.hovered
                }),
                style: {
                  left: UU.left,
                  top: UU.top,
                  width: 190,
                  height: 52
                },
                title: UU.id,
                onMouseEnter: () => {
                  pU.hover(UU.id)
                },
                onMouseLeave: () => {
                  pU.hover(null)
                },
                onFocus: () => {
                  pU.hover(UU.id)
                },
                onBlur: () => {
                  pU.hover(null)
                },
                onClick: () => {
                  pU.jump(UU.id)
                },
                children: [(0, ic.jsx)("strong", {
                  children: UU.name
                }), (0, ic.jsx)("span", {
                  children: UU.detail
                })]
              }, UU.id)))]
            })
          })]
        })
      }) : null
    }
    const Ad = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      nd = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${sE}ms`,
        "--forge-duration": "2150ms"
      },
      Md = Array.from({
        length: 18
      }, ((UU, pU) => ({
        "--ember-left": `${(4+92*(.618034*pU%1)).toFixed(1)}%`,
        "--ember-size": 3 + pU % 3 * 2 + "px",
        "--ember-drift": 14 * (pU % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*pU%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*pU%8).toFixed(2)}s`
      })));

    function Kd(UU) {
      if (UU.style.removeProperty("--part-size"), null === UU.parentElement || "wrap" === getComputedStyle(UU.parentElement).flexWrap) return;
      const pU = [...UU.children],
        aU = getComputedStyle(UU),
        EU = parseFloat(aU.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        cU = (UU.clientHeight - parseFloat(aU.rowGap) * (pU.length - 1)) / pU.length,
        XU = pU.map((UU => {
          const pU = getComputedStyle(UU),
            aU = UU.querySelector("h3"),
            XU = UU.querySelector(".SkyblockForgeParts");
          if (null === aU || null === XU) return EU;
          const dU = cU - parseFloat(pU.paddingTop) - parseFloat(pU.paddingBottom) - aU.offsetHeight - parseFloat(getComputedStyle(aU).marginBottom),
            HU = parseFloat(getComputedStyle(XU).columnGap),
            sU = XU.children.length;
          let hU = 0;
          for (let EU = 1; EU <= sU; EU++) {
            const UU = Math.ceil(sU / EU);
            hU = Math.max(hU, Math.min((XU.clientWidth - HU * (EU - 1)) / EU, (dU - HU * (UU - 1)) / UU))
          }
          return hU
        }));
      UU.style.setProperty("--part-size", `${Math.floor(Math.max(EU,Math.min(...XU)))}px`)
    }

    function Vd() {
      const UU = (0, IU.useRef)(null),
        pU = (0, IU.useRef)(null);
      return (0, IU.useLayoutEffect)((() => {
        null !== UU.current && Kd(UU.current)
      })), (0, IU.useCallback)((aU => {
        var EU;
        null === (EU = pU.current) || void 0 === EU || EU.disconnect(), pU.current = null, UU.current = aU, null !== aU && (pU.current = new ResizeObserver((() => {
          Kd(aU)
        })), pU.current.observe(aU))
      }), [])
    }

    function bd(UU) {
      const pU = (0, IU.useRef)(null);
      return (0, IU.useLayoutEffect)((() => {
        const UU = pU.current;
        if (null !== UU) {
          UU.style.removeProperty("font-size");
          for (let pU = 1.7; pU > 1.1 && UU.scrollWidth > UU.clientWidth; pU -= .1) UU.style.fontSize = pU - .1 + "rem"
        }
      }), [UU]), (0, IU.useCallback)((UU => {
        pU.current = UU
      }), [])
    }

    function Cd(UU) {
      var pU, aU, EU, cU, XU;
      let {
        controller: dU
      } = UU;
      const HU = (0, Bc.e)(bE, dU.getSnapshot()),
        {
          t: sU
        } = (0, zc.J)(),
        hU = EX(),
        DU = Vd(),
        vU = bd(null === (pU = HU.preview) || void 0 === pU ? void 0 : pU.name),
        nU = (0, IU.useRef)(null),
        MU = (0, IU.useRef)({}),
        KU = HU.forging,
        VU = null !== (aU = null === KU || void 0 === KU ? void 0 : KU.preview.tier) && void 0 !== aU ? aU : 0,
        bU = null !== (EU = null === KU || void 0 === KU ? void 0 : KU.preview.named) && void 0 !== EU && EU,
        CU = (0, IU.useMemo)((() => {
          return null === KU ? null : {
            flames: (UU = VU, pU = bU, Array.from({
              length: 26 + 6 * UU + (pU ? 20 : 0)
            }, ((UU, pU) => {
              const aU = pU < 6,
                EU = Math.random() * Math.PI * 2,
                cU = aU ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                XU = Math.cos(EU) * cU,
                dU = Math.sin(EU) * cU - 2 - 3 * Math.random(),
                HU = Math.random(),
                [sU, hU, DU] = aU ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : HU < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : HU < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [HU < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": sU,
                "--x0": `${(.15*XU).toFixed(2)}rem`,
                "--y0": `${(.15*dU).toFixed(2)}rem`,
                "--x": `${XU.toFixed(2)}rem`,
                "--y": `${dU.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${hU.toFixed(2)}rem`,
                "--duration": `${Math.round(DU)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: vE(VU, bU)
          };
          var UU, pU
        }), [null === KU || void 0 === KU ? void 0 : KU.id]);
      if (!HU.enabled) return null;
      const rU = HU.preview,
        TU = HU.arriving,
        fU = null !== TU && !TU.sameSword,
        WU = null !== rU && (0, ic.jsx)(Ic.d, {
          itemName: rU.baseSword,
          amount: 0,
          enchantmentTier: rU.enchantmentTier
        });
      return (0, ic.jsx)(UX.e, {
        show: HU.open,
        close: dU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: hU,
          onKeyDown: aX,
          children: [(0, ic.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Md.map(((UU, pU) => (0, ic.jsx)("span", {
              style: UU
            }, pU)))
          }), (0, ic.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: sU("skyblockGame:forgeTitle")
              }), (0, ic.jsx)("p", {
                children: sU("skyblockGame:forgeIntro")
              })]
            }), (0, ic.jsx)(pX.f, {
              onClick: dU.dismiss
            })]
          }), (0, ic.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, ic.jsx)("div", {
              ref: DU,
              className: lc()("SkyblockForgeSlots", {
                Locked: null !== KU
              }),
              children: HU.slots.map((UU => (0, ic.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, ic.jsx)("h3", {
                  children: UU.label
                }), (0, ic.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: UU.parts.map((pU => (0, ic.jsx)("button", {
                    type: "button",
                    className: lc()("SkyblockForgePart", {
                      Selected: pU.selected,
                      Missing: pU.placeholder
                    }),
                    disabled: pU.placeholder,
                    title: pU.placeholder ? sU("skyblockGame:forgePickParts") : pU.itemName,
                    "aria-pressed": pU.selected,
                    onClick: () => {
                      dU.select(UU.kind, pU.material)
                    },
                    children: (0, ic.jsx)(Ic.d, {
                      itemName: pU.itemName,
                      amount: pU.owned
                    })
                  }, pU.material)))
                })]
              }, UU.kind)))
            }), (0, ic.jsxs)("div", {
              className: lc()("SkyblockForgeAnvil", {
                Named: null === rU || void 0 === rU ? void 0 : rU.named
              }),
              style: {
                "--tier": null === rU ? "transparent" : AU.gb[rU.enchantmentTier]
              },
              children: [(0, ic.jsxs)("div", {
                className: lc()("SkyblockForgeAltar", {
                  Forging: null !== KU
                }),
                style: null === KU ? void 0 : nd,
                children: [(0, ic.jsxs)("div", {
                  className: lc()("SkyblockForgeMount", {
                    Arrive: null !== TU
                  }),
                  children: [null === rU && (0, ic.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, ic.jsx)(Ic.d, {
                      itemName: HU.unformedSword,
                      amount: 0
                    })
                  }), null !== rU && (0, ic.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== rU && null === KU && (0, ic.jsx)("div", {
                    ref: nU,
                    className: "SkyblockForgeFloat",
                    children: (0, ic.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: WU
                    })
                  }), null !== rU && (0, ic.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: DE.map(((UU, pU) => (0, ic.jsx)("span", {
                      className: lc()({
                        Rune: "" !== UU.rune
                      }),
                      style: UU.style,
                      children: UU.rune
                    }, pU)))
                  }), null !== KU && null !== CU && (0, ic.jsxs)(ic.Fragment, {
                    children: [(0, ic.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, ic.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: CU.flames.map(((UU, pU) => (0, ic.jsx)("span", {
                        style: UU
                      }, pU)))
                    }), (0, ic.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: MU.current,
                      children: (0, ic.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: WU
                      })
                    }), (0, ic.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, ic.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (VU >= 4 || bU) && (0, ic.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, ic.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: CU.sparks.map(((UU, pU) => (0, ic.jsx)("span", {
                        style: UU
                      }, pU)))
                    }), (0, ic.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, ic.jsx)("p", {
                  className: lc()("SkyblockForgeStatus", null === (cU = HU.status) || void 0 === cU ? void 0 : cU.tone),
                  children: null === (XU = HU.status) || void 0 === XU ? void 0 : XU.text
                })]
              }), null === rU && (0, ic.jsx)("p", {
                className: lc()("SkyblockForgeName Waiting", {
                  ArriveText: fU
                }),
                children: sU(HU.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== rU && (0, ic.jsx)("h3", {
                ref: vU,
                className: lc()("SkyblockForgeName", {
                  ArriveText: fU
                }),
                title: rU.name,
                children: rU.name
              }), (null === rU || void 0 === rU ? void 0 : rU.named) && (0, ic.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: sU("skyblockGame:forgeSecret")
              }), (0, ic.jsxs)(pX.m, {
                className: "SkyblockForgeButton",
                disabled: !HU.canForge,
                title: null === rU ? void 0 : sU("skyblockGame:forgeCoalOwned", {
                  owned: String(HU.coalOwned)
                }),
                onClick: () => {
                  MU.current = VE(nU.current), KE(), dU.forge(!(0, kp.b)())
                },
                children: [sU("skyblockGame:forgeButton"), null !== rU && (0, ic.jsxs)("span", {
                  className: lc()("SkyblockForgeCost", {
                    Short: rU.coalShort
                  }),
                  children: [(0, ic.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, ic.jsx)(Ic.d, {
                      itemName: UE.d,
                      amount: 0
                    })
                  }), rU.coalCost]
                })]
              })]
            }), (0, ic.jsxs)("div", {
              className: lc()("SkyblockForgeDetails", {
                Named: null === rU || void 0 === rU ? void 0 : rU.named
              }),
              children: [(0, ic.jsx)("p", {
                className: lc()("SkyblockForgeLore", {
                  ArriveText: fU
                }),
                title: null === rU || void 0 === rU ? void 0 : rU.lore,
                children: null === rU || void 0 === rU ? void 0 : rU.lore
              }), (0, ic.jsxs)("dl", {
                className: lc()("SkyblockForgeStats", {
                  ArriveText: fU
                }),
                children: [null === rU && Ad.map((UU => (0, ic.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, ic.jsx)("dt", {
                    children: sU(UU)
                  }), (0, ic.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, UU))), null === rU || void 0 === rU ? void 0 : rU.stats.map((UU => (0, ic.jsxs)("div", {
                  className: lc()("SkyblockForgeStat", {
                    Better: UU.better
                  }),
                  children: [(0, ic.jsx)("dt", {
                    children: UU.label
                  }), (0, ic.jsx)("dd", {
                    children: UU.value
                  })]
                }, UU.label)))]
              }), (0, ic.jsx)("ul", {
                className: lc()("SkyblockForgeEffects", {
                  ArriveText: fU
                }),
                children: null === rU || void 0 === rU ? void 0 : rU.effects.map((UU => (0, ic.jsx)("li", {
                  children: UU
                }, UU)))
              })]
            })]
          })]
        })
      })
    }
    var rd = aU(67169);

    function Td(UU) {
      let {
        itemName: pU,
        amount: aU,
        owned: EU
      } = UU;
      return (0, ic.jsxs)("span", {
        className: lc()("SmugglerPackPrice", {
          Short: aU > EU
        }),
        children: [(0, ic.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, ic.jsx)(Ic.d, {
            itemName: pU,
            amount: 0
          })
        }), (0, ic.jsx)("span", {
          children: (0, xc.g)(aU)
        })]
      })
    }

    function fd(UU) {
      return UU.prices.every((UU => {
        let {
          amount: pU,
          owned: aU
        } = UU;
        return pU <= aU
      }))
    }

    function Wd(UU, pU) {
      return pU.justBought ? UU.justBought : pU.soldOut ? UU.soldOut : UU.buy
    }

    function qd(UU) {
      let {
        keys: pU,
        deal: aU,
        pending: EU,
        boughtCount: cU,
        onBuy: XU
      } = UU;
      const {
        t: dU
      } = (0, zc.J)(), HU = fd(aU);
      return (0, ic.jsxs)("div", {
        className: lc()("SmugglerPackPocket", {
          Bought: aU.justBought,
          Unaffordable: !HU,
          SoldOut: aU.soldOut && !aU.justBought
        }),
        children: [(0, ic.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, ic.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, ic.jsx)(Ic.d, {
            itemName: aU.itemName,
            amount: 0,
            enchantmentTier: aU.enchantmentTier
          }), aU.amount > 1 && (0, ic.jsx)("span", {
            className: "SmugglerPackAmount",
            children: dU(pU.amount, {
              amount: aU.amount
            })
          })]
        }), (0, ic.jsx)("h3", {
          children: aU.displayName
        }), (0, ic.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, ic.jsx)("div", {
            className: "SmugglerPackPrices",
            children: aU.prices.map((UU => (0, ic.jsx)(Td, {
              ...UU
            }, UU.itemName)))
          }), (0, ic.jsx)(pX.c, {
            className: "SmugglerPackBuy",
            disabled: aU.soldOut || !HU || EU,
            onClick: () => {
              XU(aU.slot)
            },
            children: dU(Wd(pU, aU))
          })]
        })]
      }, aU.justBought ? cU : 0)
    }

    function ld(UU) {
      let {
        keys: pU,
        open: aU,
        onDismiss: EU,
        wallet: cU,
        deals: XU,
        rotatesAtMs: dU,
        status: HU,
        pending: sU,
        boughtCount: hU,
        onBuy: DU,
        panelRef: vU,
        onKeyDown: AU
      } = UU;
      const {
        t: nU
      } = (0, zc.J)(), MU = (0, rd.c)(pU, dU, aU);
      return (0, ic.jsx)(UX.e, {
        show: aU,
        close: EU,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: vU,
          onKeyDown: AU,
          children: [(0, ic.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, ic.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, ic.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "smugglerPackTitle",
                children: nU(pU.title)
              }), (0, ic.jsx)("p", {
                children: nU(pU.intro)
              })]
            }), (0, ic.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, ic.jsx)("div", {
                className: "SmugglerPackWallet",
                children: cU.map((UU => {
                  let {
                    itemName: pU,
                    amount: aU
                  } = UU;
                  return (0, ic.jsx)(Td, {
                    itemName: pU,
                    amount: aU,
                    owned: aU
                  }, pU)
                }))
              }), (0, ic.jsx)(pX.f, {
                onClick: EU
              })]
            })]
          }), (0, ic.jsx)("div", {
            className: "SmugglerPackPockets",
            children: XU.map((UU => (0, ic.jsx)(qd, {
              keys: pU,
              deal: UU,
              pending: sU,
              boughtCount: hU,
              onBuy: DU
            }, UU.slot)))
          }), (0, ic.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, ic.jsx)("span", {
              className: "SmugglerPackRotates",
              children: MU
            }), null !== HU && (0, ic.jsx)("span", {
              className: lc()("SmugglerPackStatus", HU.tone),
              children: HU.text
            })]
          })]
        })
      })
    }
    const Rd = "Doom Rivet",
      Fd = "Doom Crest",
      Pd = {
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

    function Id(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(TE, pU.getSnapshot()),
        EU = EX();
      return aU.enabled ? (0, ic.jsx)(ld, {
        keys: Pd,
        open: aU.open,
        onDismiss: pU.dismiss,
        wallet: [{
          itemName: Rd,
          amount: aU.rivetsOwned
        }, {
          itemName: Fd,
          amount: aU.crestsOwned
        }],
        deals: aU.deals.map((UU => ({
          ...UU,
          prices: [{
            itemName: Rd,
            amount: UU.rivets,
            owned: aU.rivetsOwned
          }, {
            itemName: Fd,
            amount: UU.crests,
            owned: aU.crestsOwned
          }].filter((UU => {
            let {
              amount: pU
            } = UU;
            return pU > 0
          }))
        }))),
        rotatesAtMs: aU.rotatesAtMs,
        status: aU.status,
        pending: aU.pending,
        boughtCount: aU.boughtCount,
        onBuy: pU.buy,
        panelRef: EU,
        onKeyDown: aX
      }) : null
    }

    function Zd(UU) {
      let {
        phase: pU,
        className: aU
      } = UU;
      return (0, ic.jsx)("span", {
        className: lc()("SkyblockMoon", `Moon-${pU}`, aU),
        "aria-hidden": "true"
      })
    }

    function xd(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(qE, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)();
      return aU.enabled ? (0, ic.jsx)(Fc.d, {
        placement: "statBars",
        children: (0, ic.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: lc()("SkyblockPassageChip", aU.open && "Open"),
          "aria-label": EU("skyblockGame:passageChipLabel", {
            phase: aU.phaseName
          }),
          title: EU("skyblockGame:passageChipLabel", {
            phase: aU.phaseName
          }),
          onMouseDown: UU => {
            UU.preventDefault()
          },
          onClick: pU.toggle,
          children: (0, ic.jsx)(Zd, {
            phase: aU.phase
          }, aU.phase)
        })
      }) : null
    }

    function zd(UU) {
      let {
        fish: pU
      } = UU;
      return (0, ic.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, ic.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, ic.jsx)(Ic.d, {
            itemName: pU.itemName,
            amount: 0
          })
        }), (0, ic.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, ic.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: pU.displayName
          }), (0, ic.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: pU.where
          })]
        })]
      })
    }

    function Bd(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(qE, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)(),
        cU = EX();
      return aU.enabled ? (0, ic.jsx)(UX.e, {
        show: aU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: cU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, ic.jsx)(Zd, {
              phase: aU.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: EU("skyblockGame:passageTitle")
              }), (0, ic.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: aU.phaseName
              })]
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              onClick: pU.dismiss
            })]
          }), (0, ic.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: EU("skyblockGame:passageIntro")
          }), (0, ic.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, ic.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, ic.jsx)("h3", {
                children: EU("skyblockGame:passageVisiting")
              }), (0, ic.jsx)("ul", {
                className: "SkyblockPassageList",
                children: aU.visitors.map((UU => (0, ic.jsx)(zd, {
                  fish: UU
                }, UU.itemName)))
              })]
            }), (0, ic.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== aU.resting && (0, ic.jsxs)(ic.Fragment, {
                children: [(0, ic.jsx)("h3", {
                  children: EU("skyblockGame:passageResting")
                }), (0, ic.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, ic.jsx)(zd, {
                    fish: aU.resting
                  })
                })]
              }), (0, ic.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, ic.jsx)(Zd, {
                  phase: aU.nextPhase
                }), (0, ic.jsx)("span", {
                  children: aU.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function ud() {
      return (0, ic.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((UU => (0, ic.jsx)("i", {
          style: {
            "--sparkle-index": UU
          }
        }, UU)))
      })
    }

    function Yd(UU) {
      var pU;
      let {
        charm: aU,
        view: EU,
        controller: cU
      } = UU;
      const {
        t: XU
      } = (0, zc.J)(), dU = EU.shop, HU = (null === (pU = EU.sparkle) || void 0 === pU ? void 0 : pU.id) === aU.id;
      return (0, ic.jsxs)("li", {
        className: lc()("SkyblockLampLightCharm", aU.owned && "Owned", aU.socketed && "Socketed"),
        children: [HU && (0, ic.jsx)(ud, {}, EU.sparkle.count), (0, ic.jsx)("h4", {
          children: aU.name
        }), (0, ic.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: aU.effect
        }), (0, ic.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: aU.lines.map((UU => (0, ic.jsxs)("li", {
            className: lc()("SkyblockLampLightOddsLine", "better" === UU.tone ? "Better" : "worse" === UU.tone ? "Worse" : "Same"),
            children: [(0, ic.jsx)("span", {
              className: "Before",
              children: UU.before
            }), (0, ic.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, ic.jsx)("span", {
              className: "After",
              children: UU.after
            })]
          }, UU.label)))
        }), (0, ic.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: aU.owned ? aU.socketed ? (0, ic.jsxs)(ic.Fragment, {
            children: [(0, ic.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: XU("skyblockGame:lampLightSocketed")
            }), (0, ic.jsx)(pX.V, {
              disabled: !EU.canCommand,
              ariaLabel: XU("skyblockGame:lampLightRemoveLabel", {
                charm: aU.name
              }),
              onClick: () => {
                cU.socket(null)
              },
              children: XU("skyblockGame:lampLightRemove")
            })]
          }) : (0, ic.jsx)(pX.c, {
            disabled: !EU.canCommand || !dU.heldRod,
            ariaLabel: XU("skyblockGame:lampLightSocketLabel", {
              charm: aU.name
            }),
            onClick: () => {
              cU.socket(aU.id)
            },
            children: XU("skyblockGame:lampLightSocket")
          }) : (0, ic.jsx)(pX.c, {
            disabled: !EU.canCommand || !aU.affordable,
            ariaLabel: XU("skyblockGame:lampLightBuyLabel", {
              item: aU.name,
              cost: aU.cost
            }),
            onClick: () => {
              cU.buy(aU.id)
            },
            children: aU.cost
          })
        })]
      })
    }

    function Nd(UU) {
      var pU;
      let {
        tint: aU,
        view: EU,
        controller: cU
      } = UU;
      const {
        t: XU
      } = (0, zc.J)();
      return (0, ic.jsxs)("li", {
        className: lc()("SkyblockLampLightTint", aU.wearing && "Wearing"),
        style: {
          "--tint-colour": aU.colour
        },
        children: [(null === (pU = EU.sparkle) || void 0 === pU ? void 0 : pU.id) === aU.id && (0, ic.jsx)(ud, {}, EU.sparkle.count), (0, ic.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, ic.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: aU.name
        }), aU.wearing ? (0, ic.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: XU("skyblockGame:lampLightWearing")
        }) : (0, ic.jsx)(pX.c, {
          disabled: !EU.canCommand || !aU.owned && !aU.affordable,
          ariaLabel: aU.owned ? XU("skyblockGame:lampLightWearLabel", {
            tint: aU.name
          }) : XU("skyblockGame:lampLightBuyLabel", {
            item: aU.name,
            cost: aU.cost
          }),
          onClick: () => {
            aU.owned ? cU.wearTint(aU.id) : cU.buy(aU.id)
          },
          children: aU.owned ? XU("skyblockGame:lampLightWear") : aU.cost
        })]
      })
    }

    function Ld(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(LE, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)(),
        cU = aU.shop;
      return (0, ic.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, ic.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, ic.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: aU.balance
          }), (0, ic.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": aU.releasing,
            className: lc()("SkyblockLampLightSwitch", aU.releasing && "On"),
            disabled: aU.releasing ? "ready" !== aU.status : !aU.canCommand,
            onClick: () => {
              pU.setRelease(!aU.releasing)
            },
            children: [(0, ic.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, ic.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), EU("skyblockGame:lampLightRelease")]
          }), (0, ic.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: EU("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== aU.notice && (0, ic.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: aU.notice
        }), null !== cU && (0, ic.jsxs)(ic.Fragment, {
          children: [(0, ic.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, ic.jsx)("h3", {
              children: EU("skyblockGame:lampLightCharms")
            }), (0, ic.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: cU.oddsFor
            }), (0, ic.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((UU => (0, ic.jsx)("button", {
                type: "button",
                "aria-pressed": aU.situation === UU,
                className: lc()("SkyblockLampLightSituation", aU.situation === UU && "Selected"),
                onClick: () => {
                  pU.setSituation(UU)
                },
                children: EU("open" === UU ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, UU)))
            })]
          }), !cU.heldRod && (0, ic.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: EU("skyblockGame:lampLightHoldRod")
          }), (0, ic.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: cU.charms.map((UU => (0, ic.jsx)(Yd, {
              charm: UU,
              view: aU,
              controller: pU
            }, UU.id)))
          }), (0, ic.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, ic.jsx)("h3", {
              children: EU("skyblockGame:lampLightTints")
            })
          }), (0, ic.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, ic.jsxs)("li", {
              className: lc()("SkyblockLampLightTint", "Islands", cU.wearingIslandColours && "Wearing"),
              children: [(0, ic.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, ic.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: EU("skyblockGame:lampLightIslandColours")
              }), cU.wearingIslandColours ? (0, ic.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: EU("skyblockGame:lampLightWearing")
              }) : (0, ic.jsx)(pX.c, {
                disabled: !aU.canCommand,
                ariaLabel: EU("skyblockGame:lampLightWearLabel", {
                  tint: EU("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  pU.wearTint(null)
                },
                children: EU("skyblockGame:lampLightWear")
              })]
            }), cU.tints.map((UU => (0, ic.jsx)(Nd, {
              tint: UU,
              view: aU,
              controller: pU
            }, UU.id)))]
          })]
        })]
      })
    }

    function Gd(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(LE, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)();
      return aU.releasing ? (0, ic.jsx)(Fc.d, {
        children: (0, ic.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            pU.setRelease(!1)
          },
          children: [(0, ic.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, ic.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [EU("skyblockGame:lampLightReleasing"), " \xb7 ", aU.balance]
          }), (0, ic.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: EU("skyblockGame:lampLightKeepCatches")
          }), null !== aU.gained && (0, ic.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: aU.gained.text
          }, aU.gained.count)]
        })
      }) : null
    }

    function Sd(UU) {
      let {
        island: pU,
        view: aU,
        aim: EU
      } = UU;
      const {
        t: cU
      } = (0, zc.J)(), XU = pU.featuredFish;
      return (0, ic.jsxs)("li", {
        className: lc()("SkyblockKeepersChairIsland", `Island-${pU.id}`, pU.favoured && "Aimed", !pU.relit && "Dark"),
        children: [(0, ic.jsx)("h3", {
          children: pU.name
        }), pU.relit && null !== XU ? (0, ic.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, ic.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: cU("skyblockGame:keepersChairTideNotice")
          }), (0, ic.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, ic.jsx)(Ic.d, {
              itemName: XU.itemName,
              amount: 0
            })
          }), (0, ic.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: XU.displayName
          })]
        }) : (0, ic.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, ic.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: cU("skyblockGame:keepersChairDark")
          })
        }), pU.relit && (pU.favoured ? (0, ic.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: cU("skyblockGame:keepersChairAimed")
        }) : (0, ic.jsx)(pX.c, {
          className: "SkyblockKeepersChairAim",
          disabled: !aU.canAim,
          ariaLabel: cU("skyblockGame:keepersChairAimLabel", {
            island: pU.name
          }),
          onClick: () => {
            EU(pU.id)
          },
          children: cU("skyblockGame:keepersChairAim")
        }))]
      }, pU.favoured ? aU.aimedCount : 0)
    }

    function jd(UU) {
      let {
        controller: pU,
        lampLight: aU
      } = UU;
      const EU = (0, Bc.e)(IE, pU.getSnapshot()),
        cU = (0, Bc.e)(LE, aU.getSnapshot()),
        [XU, dU] = (0, IU.useState)("lamp"),
        {
          t: HU
        } = (0, zc.J)(),
        sU = EX();
      if (!EU.enabled) return null;
      const hU = "light" === XU && cU.enabled;
      return (0, ic.jsx)(UX.e, {
        show: EU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: lc()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", hU && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: sU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: HU("skyblockGame:keepersChairTitle")
              }), (0, ic.jsx)("p", {
                children: HU(hU ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              ariaLabel: HU("skyblockGame:keepersChairClose"),
              onClick: pU.dismiss
            })]
          }), cU.enabled && (0, ic.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((UU => (0, ic.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === UU === hU,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === UU === hU ? "true" : void 0,
              className: lc()("SkyblockKeepersChairTab", "light" === UU === hU && "Selected"),
              onClick: () => {
                dU(UU)
              },
              children: [HU("lamp" === UU ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === UU && (0, ic.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: cU.balance
              })]
            }, UU)))
          }), (0, ic.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: hU ? (0, ic.jsx)(Ld, {
              controller: aU
            }) : (0, ic.jsx)(ed, {
              view: EU,
              controller: pU
            })
          })]
        })
      })
    }

    function ed(UU) {
      let {
        view: pU,
        controller: aU
      } = UU;
      const {
        t: EU
      } = (0, zc.J)();
      return (0, ic.jsxs)(ic.Fragment, {
        children: [(0, ic.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: pU.islands.map((UU => (0, ic.jsx)(Sd, {
            island: UU,
            view: pU,
            aim: aU.aim
          }, UU.id)))
        }), null !== pU.almanac && (0, ic.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, ic.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: EU("skyblockGame:passageTitle")
          }), (0, ic.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, ic.jsx)(Zd, {
              phase: pU.almanac.phase
            }), pU.almanac.phaseName]
          }), (0, ic.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, ic.jsx)(Zd, {
              phase: pU.almanac.nextPhase
            }), pU.almanac.next]
          })]
        }), (0, ic.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, ic.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: EU("skyblockGame:keepersChairFavour")
          }), pU.aimed && (0, ic.jsx)(pX.V, {
            className: "SkyblockKeepersChairRest",
            disabled: !pU.canAim,
            onClick: () => {
              aU.aim(null)
            },
            children: EU("skyblockGame:keepersChairRest")
          })]
        }), null !== pU.status && (0, ic.jsx)("p", {
          className: lc()("SkyblockKeepersChairStatus", "refused" === pU.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: pU.status.text
        })]
      })
    }

    function Qd(UU) {
      let {
        controller: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)(), EU = (0, Bc.e)(xE, pU.getSnapshot());
      if (!EU.enabled) return null;
      const cU = EU.freshCount > 0 ? aU("skyblockGame:reachLogOpenNews", {
        count: EU.freshCount
      }) : aU("skyblockGame:reachLogOpen");
      return (0, ic.jsx)(Fc.d, {
        placement: "statBars",
        children: (0, ic.jsxs)("button", {
          type: "button",
          className: lc()("SkyblockReachLogButton", EU.freshCount > 0 && "HasNews", EU.pending && "Pending"),
          "aria-label": cU,
          title: cU,
          onClick: pU.ask,
          children: [EU.news && (0, ic.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${EU.newsToken}`), (0, ic.jsx)("span", {
            className: lc()("SkyblockReachLogIcon", EU.news && "Jump"),
            "aria-hidden": "true",
            children: (0, ic.jsx)(Ic.d, {
              itemName: BE,
              amount: 0
            })
          }, `icon:${EU.newsToken}`), EU.freshCount > 0 && (0, ic.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: EU.freshCount
          })]
        })
      })
    }

    function td(UU) {
      let {
        gift: pU
      } = UU;
      return (0, ic.jsx)("li", {
        className: lc()("SkyblockRegularsGift", pU.given && "Given"),
        children: pU.text
      })
    }

    function Jd(UU) {
      let {
        regular: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)();
      return (0, ic.jsxs)("li", {
        className: lc()("SkyblockRegularsCard", pU.tagged ? "Tagged" : "Untagged", pU.resting && "Resting"),
        children: [(0, ic.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, ic.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: pU.fishName,
            children: (0, ic.jsx)(Ic.d, {
              itemName: pU.itemName,
              amount: 0
            })
          }), (0, ic.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, ic.jsx)("h3", {
              children: pU.name
            }), (0, ic.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: pU.fishName
            })]
          })]
        }), (0, ic.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: pU.line
        }), (0, ic.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, ic.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: pU.size
          }), pU.tagged && (0, ic.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: pU.resting ? aU("skyblockGame:regularsResting") : pU.meetings
          })]
        }), (0, ic.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: pU.chance
        }), (0, ic.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: pU.gifts.map((UU => (0, ic.jsx)(td, {
            gift: UU
          }, UU.text)))
        }), pU.history.length > 0 && (0, ic.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: pU.history.map(((UU, pU) => (0, ic.jsx)("li", {
            children: UU
          }, pU)))
        })]
      })
    }

    function yd(UU) {
      let {
        controller: pU,
        island: aU
      } = UU;
      const {
        t: EU
      } = (0, zc.J)(), cU = (0, Bc.e)(Ec, pU.getSnapshot()), XU = cU.islands.find((UU => UU.id === aU));
      if (!cU.enabled || void 0 === XU) return null;
      const dU = EU("skyblockGame:regularsOpen");
      return (0, ic.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": dU,
        title: dU,
        onClick: () => {
          pU.openIsland(aU)
        },
        children: [(0, ic.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: EU("skyblockGame:regularsTitle")
        }), XU.regulars.map((UU => (0, ic.jsx)("span", {
          className: lc()("SkyblockRegularsStripIcon", UU.tagged && "Tagged"),
          title: UU.name,
          children: (0, ic.jsx)(Ic.d, {
            itemName: UU.itemName,
            amount: 0
          })
        }, UU.id)))]
      })
    }

    function kd(UU) {
      var pU;
      let {
        controller: aU
      } = UU;
      const EU = (0, Bc.e)(Ec, aU.getSnapshot()),
        {
          t: cU
        } = (0, zc.J)(),
        XU = EX();
      if (!EU.enabled) return null;
      const dU = null !== (pU = EU.islands.find((UU => UU.id === EU.selected))) && void 0 !== pU ? pU : null;
      return (0, ic.jsx)(UX.e, {
        show: EU.open,
        close: aU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: XU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: cU("skyblockGame:regularsTitle")
              }), (0, ic.jsx)("p", {
                children: cU("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              onClick: aU.dismiss
            })]
          }), (0, ic.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: EU.islands.map((UU => {
              const pU = UU.id === EU.selected;
              return (0, ic.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": pU,
                "data-pad-tab": !0,
                "data-pad-selected": pU ? "true" : void 0,
                className: lc()("SkyblockReachLogTab", `Island-${UU.id}`, pU && "Selected", UU.charm.given && "GoldPage"),
                onClick: () => {
                  aU.selectIsland(UU.id)
                },
                children: (0, ic.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: UU.name
                })
              }, UU.id)
            }))
          }), (0, ic.jsxs)("div", {
            className: lc()("SkyblockRegularsPage", null !== dU && `Island-${dU.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, ic.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: cU("skyblockGame:regularsHow")
            }), null !== dU && (0, ic.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: dU.regulars.map((UU => (0, ic.jsx)(Jd, {
                regular: UU
              }, UU.id)))
            })]
          }), null !== dU && (0, ic.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, ic.jsx)("span", {
              className: lc()("SkyblockRegularsCharm", dU.charm.given && "Given"),
              children: dU.charm.text
            })
          })]
        })
      })
    }
    const od = [{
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
      gd = Array.from({
        length: 6
      }, ((UU, pU) => ({
        "--x": `${(88*(.618034*pU%1)).toFixed(1)}%`,
        "--y": `${(10+37*pU%70).toFixed(1)}%`,
        "--size": 7 + pU % 3 * 3 + "rem",
        "--drift-x": 3 * (pU % 3 - 1) + "rem",
        "--drift-y": 2 * (pU % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + pU % 4 * 3 + "s",
        "--delay": 2.5 * -pU + "s"
      }))),
      md = Array.from({
        length: 14
      }, ((UU, pU) => ({
        "--left": `${(3+94*((.618034*pU+.3)%1)).toFixed(1)}%`,
        "--size": 4 + pU % 4 * 2 + "px",
        "--sway": pU % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*pU%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*pU%12).toFixed(2)}s`
      }))),
      wd = (0, IU.memo)((function(UU) {
        let {
          island: pU
        } = UU;
        return (0, ic.jsxs)("div", {
          className: lc()("SkyblockReachLogDepths", null !== pU && `Island-${pU}`),
          "aria-hidden": "true",
          children: [od.map(((UU, pU) => (0, ic.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: UU
          }, `shaft${pU}`))), gd.map(((UU, pU) => (0, ic.jsx)("span", {
            className: lc()("SkyblockReachLogMote", pU % 2 === 1 && "Violet"),
            style: UU
          }, `mote${pU}`))), md.map(((UU, pU) => (0, ic.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: UU
          }, `bubble${pU}`)))]
        })
      })),
      Od = 100;

    function UH(UU) {
      return (0, Bc.e)(sc, UU.getSnapshot())
    }

    function pH(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)();
      if (null === pU || 0 === pU.total) return null;
      const EU = Od * pU.aspect,
        cU = aU("skyblockGame:hiddenWatersCount", {
          found: pU.found,
          total: pU.total
        });
      return (0, ic.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${aU("skyblockGame:hiddenWatersTitle")}: ${cU}`,
        children: [(0, ic.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${EU}`,
          "aria-hidden": "true",
          children: [pU.islands.map(((UU, pU) => (0, ic.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (UU.left + UU.width / 2) * Od,
            cy: (UU.top + UU.height / 2) * EU,
            rx: UU.width / 2 * Od,
            ry: UU.height / 2 * EU
          }, pU))), pU.pins.map(((UU, pU) => (0, ic.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: UU.left * Od,
            cy: UU.top * EU,
            r: 13
          }, pU)))]
        }), (0, ic.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, ic.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: aU("skyblockGame:hiddenWatersTitle")
          }), (0, ic.jsx)("span", {
            className: pU.found === pU.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: cU
          })]
        })]
      })
    }

    function aH(UU) {
      let {
        view: pU,
        island: aU
      } = UU;
      const {
        t: EU
      } = (0, zc.J)(), cU = null === pU || void 0 === pU ? void 0 : pU.glimpses.get(aU);
      return void 0 === cU || 0 === cU.length ? null : (0, ic.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, ic.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: EU("skyblockGame:hiddenWatersGlimpsed")
        }), (0, ic.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: cU.map((UU => (0, ic.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, ic.jsx)(Ic.d, {
              itemName: UU,
              amount: 0
            })
          }, UU)))
        })]
      })
    }
    const EH = ["Bronze", "Silver", "Gold"],
      cH = [{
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
      XH = cH.slice(0, 2);

    function dH(UU) {
      return UU ? cH : XH
    }

    function HH(UU) {
      let {
        fish: pU,
        letGoShown: aU
      } = UU;
      const {
        t: EU
      } = (0, zc.J)();
      return (0, ic.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [EH.map(((UU, aU) => {
          const cU = aU < pU.marks;
          return (0, ic.jsx)("span", {
            className: lc()("SkyblockReachLogPip", UU, cU && "Earned", cU && pU.fresh && aU === pU.marks - 1 && "Newest"),
            title: EU(zE[aU])
          }, UU)
        })), (0, ic.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), dH(aU).map(((UU, aU) => (0, ic.jsx)("span", {
          className: lc()("SkyblockReachLogRibbon", UU.className, !0 === pU.ribbons[aU] && "Earned"),
          title: EU(UU.titleKey)
        }, UU.className)))]
      })
    }

    function sH(UU) {
      let {
        letGoShown: pU,
        haloShown: aU
      } = UU;
      const {
        t: EU
      } = (0, zc.J)();
      return (0, ic.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, ic.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: EU("skyblockGame:reachLogMarks"),
          children: [(0, ic.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), EU("skyblockGame:reachLogLegendMarks")]
        }), dH(pU).map((UU => (0, ic.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: EU(UU.titleKey),
          children: [(0, ic.jsx)("span", {
            className: lc()("SkyblockReachLogRibbon", UU.className, "Earned")
          }), EU(UU.legendKey)]
        }, UU.className))), (0, ic.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: EU("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, ic.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), EU("skyblockGame:reachLogLegendGlimmer")]
        }), aU && (0, ic.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: EU("skyblockGame:reachLogHaloTitle"),
          children: [(0, ic.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), EU("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function hH(UU) {
      let {
        returner: pU
      } = UU;
      return (0, ic.jsxs)("div", {
        className: lc()("SkyblockReachLogReturner", pU.back && "Back"),
        children: [(0, ic.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, ic.jsx)(Ic.d, {
            itemName: pU.itemName,
            amount: 0
          })
        }), (0, ic.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: pU.line
        })]
      })
    }

    function DH(UU) {
      let {
        fish: pU,
        letGoShown: aU
      } = UU;
      const {
        t: EU
      } = (0, zc.J)();
      return (0, ic.jsxs)("li", {
        className: lc()("SkyblockReachLogCard", pU.caught ? "Caught" : "Unknown", pU.marks >= 3 && "GoldCard", pU.fresh && "Fresh", pU.visitor && "Visitor"),
        children: [pU.visitor && (0, ic.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: EU("skyblockGame:reachLogVisitor")
        }), pU.fresh && Array.from({
          length: 4
        }, ((UU, pU) => (0, ic.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, pU))), (0, ic.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [pU.halo && (0, ic.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: EU("skyblockGame:reachLogHaloTitle")
          }), (0, ic.jsx)(Ic.d, {
            itemName: pU.itemName,
            amount: 0
          }), pU.glimmer && (0, ic.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: EU("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, ic.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: pU.name
        }), (0, ic.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: pU.chance
        }), (0, ic.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: pU.best
        }), (0, ic.jsx)(HH, {
          fish: pU,
          letGoShown: aU
        })]
      })
    }

    function vH(UU) {
      let {
        page: pU,
        letGoShown: aU,
        hiddenWaters: EU
      } = UU;
      const {
        t: cU
      } = (0, zc.J)();
      return pU.awake ? (0, ic.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: pU.fish.map((UU => (0, ic.jsx)(DH, {
          fish: UU,
          letGoShown: aU
        }, UU.itemName)))
      }) : (0, ic.jsxs)(ic.Fragment, {
        children: [(0, ic.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: cU("skyblockGame:reachLogAsleep")
        }), (0, ic.jsx)(aH, {
          view: EU,
          island: pU.id
        })]
      })
    }

    function AH(UU) {
      var pU, aU;
      let {
        controller: EU,
        regulars: cU,
        hiddenWaters: XU
      } = UU;
      const dU = (0, Bc.e)(xE, EU.getSnapshot()),
        HU = UH(XU),
        sU = (0, Bc.e)(Ec, cU.getSnapshot()),
        {
          t: hU
        } = (0, zc.J)(),
        DU = EX();
      if (!dU.enabled) return null;
      const vU = null !== (pU = dU.pages.find((UU => UU.id === dU.selected))) && void 0 !== pU ? pU : null;
      return (0, ic.jsx)(UX.e, {
        show: dU.open,
        close: EU.dismiss,
        togglePointerLock: !1,
        className: lc()("SkyblockSkillsOverlay", sU.open && "SkyblockReachLogUnderLedger"),
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: DU,
          onKeyDown: aX,
          children: [(0, ic.jsx)(wd, {
            island: null !== (aU = null === vU || void 0 === vU ? void 0 : vU.id) && void 0 !== aU ? aU : null
          }), (0, ic.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: hU("skyblockGame:reachLogTitle")
              }), (0, ic.jsx)("p", {
                children: hU("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, ic.jsx)(pH, {
              view: HU
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              onClick: EU.dismiss
            })]
          }), (0, ic.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: dU.pages.map((UU => {
              const pU = UU.id === dU.selected,
                aU = UU.fish.some((UU => UU.fresh));
              return (0, ic.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": pU,
                "data-pad-tab": !0,
                "data-pad-selected": pU ? "true" : void 0,
                className: lc()("SkyblockReachLogTab", `Island-${UU.id}`, pU && "Selected", !UU.awake && "Asleep", UU.gold && "GoldPage", aU && "HasNews"),
                onClick: () => {
                  EU.selectPage(UU.id)
                },
                children: [(0, ic.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: UU.name
                }), UU.awake && (0, ic.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: hU("skyblockGame:reachLogCaughtCount", {
                    caught: UU.caught,
                    total: UU.total
                  })
                })]
              }, UU.id)
            }))
          }), (0, ic.jsxs)("div", {
            className: lc()("SkyblockReachLogPage", null !== vU && `Island-${vU.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== vU && (0, ic.jsx)(vH, {
              page: vU,
              letGoShown: dU.letGoShown,
              hiddenWaters: HU
            }), !0 === (null === vU || void 0 === vU ? void 0 : vU.awake) && null !== vU.returner && (0, ic.jsx)(hH, {
              returner: vU.returner
            }), !0 === (null === vU || void 0 === vU ? void 0 : vU.awake) && (0, ic.jsx)(yd, {
              controller: cU,
              island: vU.id
            })]
          }), (0, ic.jsx)("footer", {
            className: lc()("SkyblockReachLogFooter", null !== vU && `Island-${vU.id}`, !0 === (null === vU || void 0 === vU ? void 0 : vU.gold) && "GoldPage"),
            children: !0 === (null === vU || void 0 === vU ? void 0 : vU.gold) ? (0, ic.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: hU("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, ic.jsxs)(ic.Fragment, {
              children: [(0, ic.jsx)(sH, {
                letGoShown: dU.letGoShown,
                haloShown: !0 === (null === vU || void 0 === vU ? void 0 : vU.fish.some((UU => UU.halo)))
              }), (0, ic.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: hU("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var nH = aU(8711);

    function MH(UU) {
      let {
        conversation: pU,
        completedLabel: aU
      } = UU;
      return (0, ic.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, ic.jsxs)("header", {
          children: [(0, ic.jsx)("h3", {
            children: pU.questName
          }), pU.completed && (0, ic.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: aU
          })]
        }), pU.lines.map((UU => (0, ic.jsx)(nH.b, {
          display: UU.display
        }, UU.key)))]
      })
    }

    function KH(UU) {
      let {
        controller: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)(), EU = (0, Bc.e)(vc, pU.getSnapshot()), cU = EX();
      if (!EU.enabled) return null;
      const XU = !EU.loading && 0 === EU.conversations.length;
      return (0, ic.jsx)(UX.e, {
        show: EU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: cU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: aU("skyblockDialogue:title")
              }), (0, ic.jsx)("p", {
                children: aU("skyblockDialogue:intro")
              })]
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              onClick: pU.dismiss
            })]
          }), (0, ic.jsxs)("div", {
            className: lc()("SkyblockDialogueBody", {
              SingleColumn: null !== EU.questFocus || 0 === EU.characters.length
            }),
            children: [null === EU.questFocus && EU.characters.length > 0 && (0, ic.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: EU.characters.map((UU => (0, ic.jsx)(pX.c, {
                className: lc()("SkyblockDialogueCharacter", {
                  Selected: UU.selected
                }),
                onClick: () => {
                  pU.selectCharacter(UU.id)
                },
                children: (0, ic.jsx)(Zc.c, {
                  text: UU.styling
                })
              }, UU.id)))
            }), (0, ic.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== EU.questFocus && (0, ic.jsx)(pX.c, {
                className: "SkyblockDialogueBack",
                onClick: pU.showCharacters,
                children: aU("skyblockDialogue:allCharacters")
              }), EU.loading && (0, ic.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: aU("skyblockDialogue:loading")
              }), XU && (0, ic.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: aU(null === EU.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), EU.conversations.map((UU => (0, ic.jsx)(MH, {
                conversation: UU,
                completedLabel: EU.completedLabel
              }, UU.questId)))]
            })]
          })]
        })
      })
    }

    function VH(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(Vc, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)(),
        cU = EX();
      return aU.enabled ? (0, ic.jsx)(UX.e, {
        show: aU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: cU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: EU("skyblockGame:autographBook")
              }), (0, ic.jsx)("p", {
                children: EU("skyblockGame:autographBookIntro")
              })]
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              onClick: pU.dismiss
            })]
          }), (0, ic.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, ic.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, ic.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, ic.jsx)("strong", {
                  children: aU.total
                }), (0, ic.jsx)("span", {
                  children: EU("skyblockGame:autographTotal")
                })]
              }), (0, ic.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, ic.jsx)("strong", {
                  children: aU.rankTotal
                }), (0, ic.jsx)("span", {
                  children: EU("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === aU.entries.length ? (0, ic.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: EU("skyblockGame:autographBookEmpty")
            }) : (0, ic.jsx)("ul", {
              className: "SkyblockAutographList",
              children: aU.entries.map((UU => (0, ic.jsxs)("li", {
                className: lc()("SkyblockAutograph", {
                  Ranked: null !== UU.rank
                }),
                style: null === UU.rank ? void 0 : {
                  color: UU.rank.colour
                },
                children: [null !== UU.rank && (0, ic.jsx)(WX.d, {
                  className: "SkyblockAutographRankIcon",
                  name: UU.rank.icon,
                  kit: (0, WX.e)(UU.rank.icon)
                }), (0, ic.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, ic.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: UU.name
                  }), (0, ic.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== UU.rank && (0, ic.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: UU.rank.label
                    }), (0, ic.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: UU.signedOn
                    })]
                  })]
                })]
              }, UU.key)))
            })]
          })]
        })
      }) : null
    }
    const bH = (0, IU.memo)((function(UU) {
        let {
          controller: pU
        } = UU;
        return (0, ic.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: pU.display.mountWaypoint,
          children: [(0, ic.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, ic.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, ic.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, ic.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, ic.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, ic.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      CH = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function rH(UU) {
      return "next" === UU.phase ? "\u2192" : CH[UU.kind]
    }
    const TH = (0, IU.memo)((function(UU) {
      let {
        controller: pU,
        display: aU
      } = UU;
      const EU = (0, Bc.e)(sa, pU.getNotificationSnapshot()),
        [cU, XU] = (0, IU.useState)(!1);
      return (0, Bc.c)("qteStateUpdated", (UU => {
        XU(UU.isActive)
      })), (0, ic.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (cU ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [EU && (0, ic.jsxs)("div", {
          className: `SkyblockQuestNotification ${EU.kind} ${EU.phase}`,
          style: {
            "--quest-notification-duration": `${EU.durationMs}ms`,
            ...EU.accent && {
              "--quest-notification-accent": EU.accent
            }
          },
          children: [(0, ic.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (EU.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, ic.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: rH(EU)
            }), EU.iconItem && (0, ic.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, ic.jsx)(Ic.d, {
                itemName: EU.iconItem,
                amount: 0
              })
            })]
          }), (0, ic.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, ic.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: EU.title
            }), (0, ic.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, ic.jsx)(KX.e, {
                text: EU.name
              })
            }), EU.description && (0, ic.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, ic.jsx)(KX.e, {
                text: EU.description
              })
            }), EU.reward && (0, ic.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, ic.jsx)(KX.e, {
                text: EU.reward
              })
            })]
          })]
        }, EU.token), (null === EU || void 0 === EU ? void 0 : EU.waypointNameKey) && (0, ic.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": EU.waypointNameKey,
          "data-notification-token": EU.token,
          ref: aU.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${EU.token}`)]
      })
    }));

    function fH(UU) {
      const pU = parseInt(UU.replace("#", ""), 16);
      return `${pU>>16&255}, ${pU>>8&255}, ${255&pU}`
    }
    const WH = (0, IU.memo)((function(UU) {
      let {
        controller: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)(), EU = (0, Bc.e)(Ya, pU.getSnapshot());
      if (!EU) return null;
      const cU = "arrival" === EU.phase;
      return (0, ic.jsxs)("div", {
        className: lc()("SkyblockPortalTransit", {
          Departure: !cU,
          Arrival: cU
        }),
        style: {
          "--portal-rgb": fH(EU.colour),
          "--portal-duration": `${EU.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ic.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, ic.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            pU.finishArrival(EU.token)
          }
        }), (0, ic.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, ic.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !cU && (0, ic.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: aU("skyblockGame:portalTransitHeading")
          }), (0, ic.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: aU(EU.zoneNameKey)
          })]
        })]
      }, EU.token)
    }));

    function qH(UU, pU) {
      const [aU, EU] = (0, IU.useState)((() => (0, kp.b)() ? UU : 0));
      return (0, IU.useEffect)((() => {
        if ((0, kp.b)()) return;
        const aU = performance.now();
        let cU = 0;
        const XU = dU => {
          const HU = Math.min(Math.max((dU - aU) / pU, 0), 1);
          EU(Math.round(UU * (1 - (1 - HU) ** 3))), HU < 1 && (cU = requestAnimationFrame(XU))
        };
        return cU = requestAnimationFrame(XU), () => {
          cancelAnimationFrame(cU)
        }
      }), [UU, pU]), aU
    }

    function lH() {
      const UU = document.querySelector(".SkyblockHudCoins"),
        pU = null === UU || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return pU && pU.width > 0 ? {
        x: pU.left + Math.min(pU.width, 24) / 2,
        y: pU.top + pU.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function RH(UU) {
      return {
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2
      }
    }

    function FH() {
      var UU;
      const pU = null === (UU = document.querySelector(".HotBar")) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
      return pU && pU.width > 0 ? RH(pU) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function PH(UU) {
      let {
        items: pU,
        origins: aU,
        target: EU
      } = UU;
      return (0, ic.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: pU.map(((UU, pU) => {
          const cU = aU[pU];
          return (0, ic.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${cU.x}px`,
              top: `${cU.y}px`,
              "--item-dx": EU.x - cU.x + "px",
              "--item-dy": EU.y - cU.y + "px",
              "--item-delay": 2e3 + 160 * pU + "ms",
              "--item-flight": "700ms"
            },
            children: (0, ic.jsx)(Ic.d, {
              itemName: UU.dailyRewardItemName,
              amount: 0
            })
          }, UU.dailyRewardItemName)
        }))
      })
    }

    function IH(UU, pU) {
      const aU = -Math.PI / 2 + 1.25 * (UU / (pU - 1) * 2 - 1),
        EU = 70 + UU % 3 * 22;
      return {
        x: Math.cos(aU) * EU,
        y: Math.sin(aU) * EU * .7
      }
    }

    function ZH(UU) {
      let {
        origin: pU,
        target: aU,
        count: EU
      } = UU;
      const cU = [];
      for (let XU = 0; XU < EU; XU++) {
        const UU = IH(XU, EU);
        cU.push((0, ic.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${pU.x}px`,
            top: `${pU.y}px`,
            "--coin-bx": `${UU.x}px`,
            "--coin-by": `${UU.y}px`,
            "--coin-dx": aU.x - pU.x + "px",
            "--coin-dy": aU.y - pU.y + "px",
            "--coin-delay": `${ja(XU,EU)}ms`,
            "--coin-flight": "650ms",
            "--coin-spin": "420ms",
            "--coin-spins": Qa(XU, EU)
          },
          children: (0, ic.jsx)(Ic.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, XU))
      }
      return (0, ic.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: cU
      })
    }

    function xH(UU) {
      let {
        day: pU
      } = UU;
      const aU = ZU[pU - 1];
      return (0, ic.jsxs)(ic.Fragment, {
        children: [(0, ic.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ic.jsx)(Ic.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, xc.g)(aU.dailyRewardCoins)]
        }), aU.dailyRewardItems.map((UU => (0, ic.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ic.jsx)(Ic.d, {
            itemName: UU.dailyRewardItemName,
            amount: 0
          }), "\xd7", UU.dailyRewardItemAmount]
        }, UU.dailyRewardItemName)))]
      })
    }

    function zH(UU) {
      let {
        day: pU
      } = UU;
      const aU = zU(pU);
      return (0, ic.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: ZU.map(((UU, EU) => {
          const cU = EU + 1;
          return (0, ic.jsxs)("li", {
            className: lc()("SkyblockDailyRewardTile", {
              Claimed: cU < pU && cU !== aU,
              Today: cU === pU,
              Tomorrow: cU === aU,
              Jackpot: cU === xU
            }),
            children: [(0, ic.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: cU
            }), (0, ic.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, ic.jsx)(Ic.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, xc.g)(UU.dailyRewardCoins)]
            }), UU.dailyRewardItems.map((UU => (0, ic.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, ic.jsx)(Ic.d, {
                itemName: UU.dailyRewardItemName,
                amount: 0
              }), "\xd7", UU.dailyRewardItemAmount]
            }, UU.dailyRewardItemName)))]
          }, cU)
        }))
      })
    }

    function BH(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)(), EU = (0, IU.useRef)(null), cU = (0, IU.useRef)(null), [XU, dU] = (0, IU.useState)(null);
      (0, IU.useLayoutEffect)((() => {
        var UU;
        const pU = null === (UU = EU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        if (pU) {
          var aU, XU;
          const UU = Array.from(null !== (aU = null === (XU = cU.current) || void 0 === XU ? void 0 : XU.children) && void 0 !== aU ? aU : [], (UU => RH(UU.getBoundingClientRect())));
          dU({
            origin: RH(pU),
            target: lH(),
            itemOrigins: UU,
            itemTarget: FH()
          })
        }
      }), []);
      const HU = zU(pU.day),
        sU = qH(pU.coins, 450);
      return (0, ic.jsxs)("div", {
        className: lc()("SkyblockDailyReward", {
          Jackpot: pU.day === xU
        }),
        style: {
          "--daily-duration": `${pU.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ic.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, ic.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, ic.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, ic.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: aU("skyblockGame:dailyRewardTitle")
            }), (0, ic.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: aU("skyblockGame:dailyRewardDay", {
                day: String(pU.day)
              })
            })]
          }), (0, ic.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: EU,
            children: [(0, ic.jsx)(Ic.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, ic.jsxs)("span", {
              children: ["+", (0, xc.g)(sU)]
            })]
          }), pU.items.length > 0 && (0, ic.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: cU,
            children: pU.items.map((UU => (0, ic.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, ic.jsx)(Ic.d, {
                itemName: UU.dailyRewardItemName,
                amount: 0
              }), "\xd7", UU.dailyRewardItemAmount]
            }, UU.dailyRewardItemName)))
          }), (0, ic.jsx)(zH, {
            day: pU.day
          }), (0, ic.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [aU("skyblockGame:dailyRewardComeBack"), (0, ic.jsx)(xH, {
              day: HU
            })]
          })]
        }), null !== XU && (0, ic.jsx)(ZH, {
          origin: XU.origin,
          target: XU.target,
          count: pU.flyingCoins
        }), null !== XU && XU.itemOrigins.length === pU.items.length && (0, ic.jsx)(PH, {
          items: pU.items,
          origins: XU.itemOrigins,
          target: XU.itemTarget
        })]
      })
    }
    const uH = (0, IU.memo)((function(UU) {
        let {
          controller: pU
        } = UU;
        const aU = (0, Bc.e)(Ga, pU.getSnapshot());
        return aU ? (0, ic.jsx)(BH, {
          view: aU
        }, aU.token) : null
      })),
      YH = "Gold Coin";

    function NH(UU) {
      return 650 + 220 * UU
    }

    function LH(UU) {
      return {
        "--letter-delay": `${NH(UU)}ms`,
        "--letter-land": `${NH(UU)+300}ms`
      }
    }

    function GH(UU) {
      let {
        letterCount: pU
      } = UU;
      return (0, ic.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, ic.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, ic.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, ic.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: pU
        }, ((UU, pU) => (0, ic.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: LH(pU),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, pU)))]
      })
    }

    function SH(UU) {
      var pU, aU, EU;
      let {
        letter: cU,
        index: XU
      } = UU;
      const {
        t: dU
      } = (0, zc.J)(), HU = null !== (pU = null === (aU = cU.items[0]) || void 0 === aU ? void 0 : aU.itemName) && void 0 !== pU ? pU : YH;
      return (0, ic.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: LH(XU),
        children: [(0, ic.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, ic.jsx)(Ic.d, {
            itemName: HU,
            amount: 0
          })
        }), (0, ic.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: dU(cU.reasonKey, null !== (EU = cU.reasonParams) && void 0 !== EU ? EU : void 0)
        }), (0, ic.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [cU.coins > 0 && (0, ic.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, ic.jsx)(Ic.d, {
              itemName: YH,
              amount: 0
            }), "+", (0, xc.g)(cU.coins)]
          }), cU.items.map(((UU, pU) => (0, ic.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, ic.jsx)(Ic.d, {
              itemName: UU.itemName,
              amount: 0
            }), UU.label, " \xd7", UU.amount]
          }, pU)))]
        })]
      })
    }

    function iH(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)();
      return (0, ic.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${pU.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${NH(pU.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, ic.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, ic.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, ic.jsx)(GH, {
              letterCount: pU.letters.length
            }), (0, ic.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: aU("skyblockGame:mailboxTitle")
            })]
          }), (0, ic.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: pU.letters.map(((UU, pU) => (0, ic.jsx)(SH, {
              letter: UU,
              index: pU
            }, pU)))
          }), pU.more > 0 && (0, ic.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: aU("skyblockGame:mailboxMore", {
              count: String(pU.more)
            })
          })]
        })
      })
    }
    const jH = (0, IU.memo)((function(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(Ja, pU.getSnapshot());
      return aU ? (0, ic.jsx)(iH, {
        view: aU
      }, aU.token) : null
    }));

    function eH(UU) {
      let {
        controller: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)(), EU = (0, Bc.e)(SE, pU.getSnapshot());
      if (null === EU) return null;
      const cU = EU.fullSet ? "empty" === EU.fuelState ? {
        text: aU("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: aU("skyblockGame:magmawardHudFullSet", {
          worn: String(EU.wornCount)
        }),
        tone: "partial"
      };
      return (0, ic.jsx)(Fc.d, {
        placement: "statBars",
        children: (0, ic.jsxs)("div", {
          className: lc()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${EU.fuelState}`, {
            "SkyblockMagmawardHud-partial": !EU.fullSet,
            "SkyblockMagmawardHud-armed": EU.fullSet && "empty" !== EU.fuelState
          }),
          children: [null !== EU.flare && (0, ic.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${EU.flare}`
          }, `flare:${EU.flareToken}`), (0, ic.jsx)("div", {
            className: lc()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: EU.setLit
            }),
            children: EU.pieces.map(((UU, pU) => (0, ic.jsx)("div", {
              className: lc()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: UU.worn,
                SkyblockMagmawardPieceJustWorn: UU.justWorn
              }),
              children: (0, ic.jsx)(Ic.d, {
                itemName: UU.itemName,
                amount: 0
              })
            }, `${pU}:${UU.wornToken}`)))
          }, `pieces:${EU.setLitToken}`), (0, ic.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, ic.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, ic.jsxs)("div", {
              className: lc()("SkyblockMagmawardFuelCounter", EU.pulse && `SkyblockMagmawardFuelCounter-${EU.pulse}`),
              children: [(0, ic.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, ic.jsx)(Ic.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, ic.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: EU.fuel
              })]
            }, `counter:${EU.pulseToken}`), "burn" === EU.pulse && (0, ic.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${EU.pulseToken}`)]
          }), cU && (0, ic.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${cU.tone} SmallTextBold`,
            children: cU.text
          })]
        })
      })
    }

    function QH(UU) {
      let {
        controller: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, zc.J)(), cU = (0, Bc.e)(jE, pU.getSnapshot());
      return null === cU ? null : (0, ic.jsx)(Fc.d, {
        placement: "statBars",
        children: (0, ic.jsxs)("div", {
          className: lc()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: cU.inRange
          }),
          style: {
            "--glowtide-colour": cU.colour
          },
          "aria-label": aU("skyblockGame:glowtideChipLabel"),
          children: [(0, ic.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), cU.inRange ? (0, ic.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: aU("skyblockGame:glowtideChipInRange")
          }, `call:${cU.inRangeToken}`) : (0, ic.jsxs)(ic.Fragment, {
            children: [(0, ic.jsx)("div", {
              ref: pU.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, ic.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: aU("skyblockGame:waypointDistance", {
                distance: lU(cU.distance, EU.code)
              })
            })]
          })]
        })
      })
    }

    function tH(UU) {
      let {
        controller: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)(), EU = (0, Bc.e)(QE, pU.getSnapshot());
      return null === EU ? null : (0, ic.jsx)(Fc.d, {
        placement: "statBars",
        children: (0, ic.jsxs)("div", {
          className: lc()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: EU.full
          }),
          "aria-label": aU("skyblockGame:glowMeterLabel", {
            fill: String(EU.fill),
            capacity: String(EU.capacity)
          }),
          children: [EU.burst && (0, ic.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${EU.burstToken}`), (0, ic.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, ic.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${EU.ratio})`
              }
            }), EU.gained && (0, ic.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${EU.gainToken}`), EU.full && Array.from({
              length: 5
            }, ((UU, pU) => (0, ic.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, pU)))]
          }), EU.full && EU.rares.map((UU => (0, ic.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, ic.jsx)(Ic.d, {
              itemName: UU,
              amount: 0
            })
          }, UU))), EU.ready && (0, ic.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, ic.jsx)("span", {
              children: aU("skyblockGame:glowMeterReady")
            })
          }, `ready:${EU.fullToken}`)]
        })
      })
    }

    function JH(UU) {
      let {
        controller: pU
      } = UU;
      const {
        t: aU
      } = (0, zc.J)(), EU = (0, Bc.e)(JE, pU.getSnapshot());
      if (null === EU) return null;
      const cU = "waiting" === EU.phase,
        XU = {
          animationDuration: `${EU.waitMs}ms`,
          animationDelay: -EU.elapsedMs + "ms"
        },
        dU = cU ? void 0 : {
          animationDuration: `${EU.waitMs}ms`
        };
      return (0, ic.jsxs)("div", {
        className: cU ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [cU && (0, ic.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((UU, pU) => (0, ic.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, pU))), (0, ic.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: XU
          }), (0, ic.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, ic.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, ic.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: XU
            })]
          }), (0, ic.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, ic.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: dU,
          children: aU(EU.line)
        }, EU.lineIndex)]
      }, EU.token)
    }

    function yH(UU) {
      let {
        chart: pU,
        showHere: aU,
        className: EU
      } = UU;
      return (0, ic.jsx)("div", {
        className: lc()("SkyblockTideChartGrid", EU, null !== pU.pictureName && "Complete"),
        "aria-hidden": "true",
        children: pU.cells.map(((UU, EU) => {
          const cU = 0 !== (pU.pulseCells & 1 << EU),
            XU = pU.castCell === EU;
          return (0, ic.jsx)("span", {
            className: lc()("SkyblockTideChartCell", `Cell-${UU}`, cU && "Pulse", XU && "Cast", aU && pU.hereCell === EU && "Here")
          }, `${EU}:${cU?`p${pU.pulseToken}`:""}:${XU?`c${pU.castToken}`:""}`)
        }))
      })
    }

    function kH(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(kE, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)(),
        cU = aU.chip;
      if (!aU.enabled || null === cU) return null;
      const XU = EU("skyblockGame:tideChartsChipLabel", {
        island: cU.islandName,
        lit: String(cU.lit),
        ink: String(cU.ink)
      });
      return (0, ic.jsx)(Fc.d, {
        placement: "statBars",
        children: (0, ic.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: lc()("SkyblockTideChartsChip", aU.open && "Open", null !== cU.pictureName && "Complete"),
          "aria-label": XU,
          title: XU,
          onMouseDown: UU => {
            UU.preventDefault()
          },
          onClick: pU.toggle,
          children: [(0, ic.jsx)(yH, {
            chart: cU,
            showHere: !1,
            className: "Mini"
          }), (0, ic.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [cU.lit, "/", cU.ink]
          })]
        })
      })
    }

    function oH(UU) {
      let {
        controller: pU
      } = UU;
      const aU = (0, Bc.e)(kE, pU.getSnapshot()),
        {
          t: EU
        } = (0, zc.J)(),
        cU = EX(),
        XU = aU.card;
      return aU.enabled && null !== XU ? (0, ic.jsx)(UX.e, {
        show: aU.open,
        close: pU.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ic.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: cU,
          onKeyDown: aX,
          children: [(0, ic.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, ic.jsxs)("div", {
              children: [(0, ic.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: EU("skyblockGame:tideChartsTitle")
              }), (0, ic.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: EU("skyblockGame:tideChartsIntro")
              })]
            }), (0, ic.jsx)(pX.f, {
              padIgnore: !0,
              ariaLabel: EU("skyblockGame:tideChartsClose"),
              onClick: pU.dismiss
            })]
          }), aU.tabs.length > 1 && (0, ic.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": EU("skyblockGame:tideChartsIslands"),
            children: aU.tabs.map((UU => (0, ic.jsx)("button", {
              type: "button",
              className: lc()("SkyblockTideChartsTab", UU.selected && "Selected"),
              "aria-pressed": UU.selected,
              onClick: () => {
                pU.mM(UU.island)
              },
              children: UU.name
            }, UU.island)))
          }), (0, ic.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, ic.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": XU.gridLabel,
              children: (0, ic.jsx)(yH, {
                chart: XU,
                showHere: !0,
                className: "Large"
              })
            }), (0, ic.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, ic.jsx)("h3", {
                children: XU.islandName
              }), (0, ic.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: XU.litText
              }), null === XU.pictureName ? (0, ic.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: EU("skyblockGame:tideChartsPictureHidden")
              }) : (0, ic.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: EU("skyblockGame:tideChartsPictureRevealed", {
                  picture: XU.pictureName
                })
              }, XU.pictureName), (0, ic.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, ic.jsxs)("li", {
                  children: [(0, ic.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), EU("skyblockGame:tideChartsLegendLit")]
                }), (0, ic.jsxs)("li", {
                  children: [(0, ic.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), EU("skyblockGame:tideChartsLegendClear")]
                }), null !== XU.hereCell && (0, ic.jsxs)("li", {
                  children: [(0, ic.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), EU("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, ic.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, ic.jsx)("span", {
                  children: aU.turnsText
                }), (0, ic.jsx)("span", {
                  children: aU.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var gH = aU(1428);

    function mH(UU) {
      var pU;
      let {
        controller: aU
      } = UU;
      const {
        selectedLanguage: EU
      } = (0, zc.J)(), cU = EU.code;
      (0, IU.useEffect)((() => {
        aU.setTranslator(((UU, pU) => (0, zc.G)(cU, UU, pU)), cU, ((UU, pU) => (0, zc.A)(cU, UU, pU)))
      }), [aU, cU]);
      const XU = (0, Bc.e)(DU, aU.map.getSnapshot()),
        dU = null !== (0, gH.q)();
      return (0, ic.jsxs)(ic.Fragment, {
        children: [(0, ic.jsx)(TH, {
          controller: aU.quests,
          display: aU.navigation.display
        }), XU.enabled && !dU && (0, ic.jsx)(AX, {
          controller: aU.navigation
        }), (0, ic.jsx)(Qc, {
          controller: aU,
          minimap: XU.enabled && (null === (pU = XU.presentation) || void 0 === pU ? void 0 : pU.minimap) && (0, ic.jsx)(vX, {
            view: XU.presentation.minimap,
            navigation: aU.navigation,
            controller: aU.map
          }),
          children: (0, ic.jsx)(fX, {
            controller: aU.quests,
            surface: "hud"
          })
        }), (0, ic.jsx)(bH, {
          controller: aU.navigation
        }), (0, ic.jsx)(WH, {
          controller: aU.portalTransit
        }), (0, ic.jsx)(uH, {
          controller: aU.dailyReward
        }), (0, ic.jsx)(jH, {
          controller: aU.mailbox
        }), (0, ic.jsx)(eH, {
          controller: aU.magmaward
        }), (0, ic.jsx)(QH, {
          controller: aU.glowtide
        }), (0, ic.jsx)(xd, {
          controller: aU.passage
        }), (0, ic.jsx)(kH, {
          controller: aU.tideCharts
        }), (0, ic.jsx)(tH, {
          controller: aU.glowMeter
        }), (0, ic.jsx)(Qd, {
          controller: aU.reachLog
        }), (0, ic.jsx)(JH, {
          controller: aU.hushWait
        }), (0, ic.jsx)(Gd, {
          controller: aU.lampLight
        }), (0, ic.jsx)(nX, {
          controller: aU.skills,
          surface: "hud"
        })]
      })
    }

    function wH(UU) {
      let {
        controller: pU
      } = UU;
      return (0, ic.jsxs)(ic.Fragment, {
        children: [(0, ic.jsx)(DX, {
          controller: pU.map,
          navigation: pU.navigation
        }), (0, ic.jsx)(nX, {
          controller: pU.skills,
          surface: "menu"
        }), (0, ic.jsx)(fX, {
          controller: pU.quests,
          surface: "menu"
        }), (0, ic.jsx)(Xd, {
          controller: pU.dungeons
        }), (0, ic.jsx)(sd, {
          controller: pU.collections
        }), (0, ic.jsx)(vd, {
          controller: pU.questGraph
        }), (0, ic.jsx)(Cd, {
          controller: pU.forge
        }), (0, ic.jsx)(Id, {
          controller: pU.smuggler
        }), (0, ic.jsx)(jd, {
          controller: pU.keepersChair,
          lampLight: pU.lampLight
        }), (0, ic.jsx)(AH, {
          controller: pU.reachLog,
          regulars: pU.regulars,
          hiddenWaters: pU.hiddenWaters
        }), (0, ic.jsx)(kd, {
          controller: pU.regulars
        }), (0, ic.jsx)(Bd, {
          controller: pU.passage
        }), (0, ic.jsx)(oH, {
          controller: pU.tideCharts
        }), (0, ic.jsx)(KH, {
          controller: pU.dialogue
        }), (0, ic.jsx)(VH, {
          controller: pU.autographs
        })]
      })
    }
    var OH = aU(14390);
    const Us = pE + sE;

    function ps(UU, pU) {
      const aU = [{
        sound: "rpgKnifeSlice1",
        beat: pE,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: pE,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: pE,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: pE,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: pE,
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
        mM: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Us + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        mM: !0,
        beat: Us + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Us + 60,
        lead: 180,
        volume: .5 + .06 * UU,
        rate: .82 + .07 * UU
      }];
      return UU >= 4 && aU.push({
        sound: "exp_levelup",
        beat: Us + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), pU && aU.push({
        sound: "trumpetFlare",
        beat: Us + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), aU.push({
        sound: "harp_pling",
        beat: aE,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), aU
    }

    function as(UU) {
      UU.preloadSounds(ps(4, !0).map((UU => UU.sound)))
    }

    function Es(UU, pU, aU, EU, cU) {
      const XU = [],
        dU = [],
        HU = aU => {
          const EU = UU.playSound(pU, aU.mM ? (0, OH.e)(aU.sound) : aU.sound, aU.volume, aU.rate);
          EU && (dU.push(EU), void 0 !== aU.cutAfter && XU.push(setTimeout((() => {
            EU.fade(EU.getVolume(), 0, 300)
          }), aU.cutAfter)))
        };
      for (const sU of ps(aU, EU)) cU ? XU.push(setTimeout((() => {
        HU(sU)
      }), Math.max(0, sU.beat - sU.lead / sU.rate))) : sU.beat !== pE && "magicAccent2" !== sU.sound && "trumpetFlare" !== sU.sound || HU(sU);
      return () => {
        for (const UU of XU) clearTimeout(UU);
        for (const UU of dU) UU.fade(UU.getVolume(), 0, 120)
      }
    }
    class cs {
      constructor(UU) {
        this.deps = UU, this.pending = new Map, this.localHook = null
      }
      hookWaiting(UU, pU) {
        this.pending.delete(UU);
        const aU = this.deps.now();
        if (null === pU) {
          var EU;
          if ((null === (EU = this.localHook) || void 0 === EU ? void 0 : EU.hookId) === UU) {
            const UU = aU >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(UU)
          }
          return
        }
        const cU = aU + pU;
        this.settle(UU, cU) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(UU, {
          untilMs: aU + 1e3,
          biteAtMs: cU
        }))
      }
      getLocalHook() {
        var UU, pU;
        return null !== (UU = null === (pU = this.localHook) || void 0 === pU ? void 0 : pU.hookId) && void 0 !== UU ? UU : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const UU = this.deps.now();
        for (const [pU, {
            untilMs: aU,
            biteAtMs: EU
          }] of this.pending)(this.settle(pU, EU) || UU > aU) && this.pending.delete(pU)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(UU, pU) {
        const aU = this.deps.getLineOwner(UU);
        if (null === aU) return !1;
        if (!this.deps.isLocalPlayer(aU)) return !0;
        if (this.localHook = {
            hookId: UU,
            biteAtMs: pU
          }, !this.deps.isHushWaiting()) {
          const [pU, aU] = this.deps.getHookPosition(UU);
          this.deps.onCastLanded(pU, aU)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Xs = aU(4816);
    const ds = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Hs = {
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
    class ss {
      constructor(UU) {
        this.deps = UU, this.tell = null
      }
      receiveTell(UU) {
        let {
          biteTellTier: pU
        } = UU;
        this.tell = {
          tier: pU,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(UU) {
        const pU = this.tell;
        if (this.tell = null, !UU) return;
        const aU = null !== pU && this.deps.now() - pU.atMs <= 3e3 ? pU.tier : 0;
        this.deps.vibrate(ds[aU])
      }
      burstAtHook() {
        const UU = this.tell,
          pU = this.deps.getLocalHookPosition();
        null === UU || UU.burst || null === pU || (UU.burst = !0, this.deps.playParticles(hs(UU.tier, pU)))
      }
    }

    function hs(UU, pU) {
      let [aU, EU, cU] = pU;
      const {
        count: XU,
        rise: dU,
        colour: HU
      } = Hs[UU], [sU, hU, DU] = HU;
      return {
        texture: "glint",
        pos1: [aU - .3, EU, cU - .3],
        pos2: [aU + .3, EU + .2, cU + .3],
        dir1: [-.6, dU, -.6],
        dir2: [.6, 1.4 * dU, .6],
        minLifeTime: .5,
        maxLifeTime: .9,
        minEmitPower: 1,
        maxEmitPower: 1.6,
        minSize: .12,
        maxSize: .3,
        manualEmitCount: XU,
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
          minColor: [sU, hU, DU, 1],
          maxColor: [255, 255, 255, 1]
        }, {
          timeFraction: 1,
          minColor: [sU, hU, DU, 0],
          maxColor: [sU, hU, DU, 0]
        }],
        blendMode: Xs.e.Add,
        hideDist: 48
      }
    }
    var Ds = aU(1628),
      vs = aU(2766),
      As = aU(43),
      ns = aU(67090),
      Ms = aU(951);
    const Ks = Ms.f.QM * Ms.f.playerEyeToHeightRatio;
    class Vs {
      constructor(UU) {
        this.host = UU, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      bA(UU) {
        this.lava = UU, this.nextUpdateAt = 0
      }
      rA() {
        var UU;
        const pU = this.host.now();
        if (pU < this.nextUpdateAt) return;
        this.nextUpdateAt = pU + 250;
        const aU = this.host.playerPosition(),
          EU = aU && this.findNearest([aU[0], aU[1] + Ks, aU[2]]);
        if (!EU || EU.distance >= 40) return void this.stop();
        const cU = .5 * Math.min(1, (40 - EU.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(cU) : this.loop = this.host.play("lavaFlow", cU, EU.position, 40 + Ks, 9, !0), null === (UU = this.loop) || void 0 === UU || UU.setPosition(EU.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var UU;
        null === (UU = this.loop) || void 0 === UU || UU.stop(), this.loop = null
      }
      findNearest(UU) {
        let pU = -1,
          aU = 1 / 0;
        for (let EU = 0; EU < this.lava.length; EU += 3) {
          const cU = this.lava[EU] - UU[0],
            XU = this.lava[EU + 1] - UU[1],
            dU = this.lava[EU + 2] - UU[2],
            HU = cU * cU + XU * XU + dU * dU;
          HU < aU && (aU = HU, pU = EU)
        }
        return pU < 0 ? null : {
          position: [this.lava[pU], this.lava[pU + 1], this.lava[pU + 2]],
          distance: Math.sqrt(aU)
        }
      }
    }
    var bs = aU(2922),
      Cs = aU(66641);
    const rs = {
      "Grey Portal": "Gray"
    };
    for (const Ps of AU.Kc) rs[`${Ps} Portal`] = Ps;
    const Ts = Object.keys(rs),
      fs = Object.fromEntries(Ts.map((UU => [UU, (0, AU.D)(AU.y[`${(0,AU.Ed)(rs[UU])}Team`])])));
    Object.fromEntries(Ts.map((UU => [UU, AU.y[`${(0,AU.Ed)(rs[UU])}UiText`]])));
    class Ws {
      constructor(UU, pU) {
        this.presentation = UU, this.portal = pU, this.unlocked = void 0
      }
      bA(UU) {
        const pU = !1 === this.unlocked && UU;
        this.unlocked = UU, this.rA();
        const {
          min: aU,
          max: EU,
          unlockedBlock: cU
        } = this.portal;
        if (pU && this.presentation.hasChunk(...aU)) {
          const [UU, pU, XU] = fs[cU];
          this.presentation.playParticles({
            pos1: [...aU],
            pos2: EU.map((UU => UU + 1)),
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
              minColor: [UU, pU, XU, 1],
              maxColor: [Math.min(255, UU + 55), Math.min(255, pU + 55), Math.min(255, XU + 90), 1]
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
      rA() {
        var UU;
        const pU = this.unlocked ? this.portal.unlockedBlock : null !== (UU = this.portal.lockedBlock) && void 0 !== UU ? UU : "Light Gray Portal",
          {
            min: aU,
            max: EU
          } = this.portal;
        for (let cU = aU[0]; cU <= EU[0]; cU++)
          for (let UU = aU[1]; UU <= EU[1]; UU++)
            for (let XU = aU[2]; XU <= EU[2]; XU++) this.presentation.hasChunk(cU, UU, XU) && this.presentation.tV(cU, UU, XU) !== pU && this.presentation.jA(cU, UU, XU, pU)
      }
    }
    var qs = aU(1436),
      ls = aU(67143);
    aU(67134);
    const Rs = {
        farming_1: {
          raises: UU => "NPC" === UU.type && "chef" === UU.variation,
          rise: .4
        },
        fishing_1: {
          raises: UU => "Draugr Warper" === UU.type,
          rise: .4
        }
      },
      Fs = (UU, pU, aU, EU) => {
        let {
          localPlayerId: XU
        } = EU;
        const dU = new Wc({
          translate: (UU, pU) => (0, zc.G)(Ds.f.get().getCurrentLanguageCode(), UU, pU),
          translateWithIcons: (UU, pU) => (0, zc.A)(Ds.f.get().getCurrentLanguageCode(), UU, pU),
          setMenuOpen: UU => {
            UU ? (0, ap.D)() : (0, ap.n)()
          },
          dismissMenu: ap.p,
          publishSkills: UU => {
            Ep.n.Ov(Ea, UU, !0)
          },
          publishQuests: UU => {
            Ep.n.Ov(Ha, UU, !0)
          },
          publishQuestNotification: UU => {
            Ep.n.Ov(sa, UU, !0)
          },
          publishDungeons: UU => {
            Ep.n.Ov(va, UU, !0)
          },
          publishCollections: UU => {
            Ep.n.Ov(Ba, UU, !0)
          },
          publishMap: UU => {
            Ep.n.Ov(DU, UU, !0)
          },
          publishHud: UU => {
            Ep.n.Ov(rc, UU, !0)
          },
          publishPortalTransit: UU => {
            Ep.n.Ov(Ya, UU, !0)
          },
          isLoadingScreenUp: () => Rc.e.get("loadingOverlayVisible"),
          publishDailyReward: UU => {
            Ep.n.Ov(Ga, UU, !0)
          },
          publishMailbox: UU => {
            Ep.n.Ov(Ja, UU, !0)
          },
          publishQuestGraph: UU => {
            Ep.n.Ov(ka, UU, !0)
          },
          publishForge: UU => {
            Ep.n.Ov(bE, UU, !0)
          },
          publishSmuggler: UU => {
            Ep.n.Ov(TE, UU, !0)
          },
          publishKeepersChair: UU => {
            Ep.n.Ov(IE, UU, !0)
          },
          publishReachLog: UU => {
            Ep.n.Ov(xE, UU, !0)
          },
          publishLampLight: UU => {
            Ep.n.Ov(LE, UU, !0)
          },
          publishMagmaward: UU => {
            Ep.n.Ov(SE, UU, !0)
          },
          publishGlowtide: UU => {
            Ep.n.Ov(jE, UU, !0)
          },
          publishGlowMeter: UU => {
            Ep.n.Ov(QE, UU, !0)
          },
          publishHushWait: UU => {
            Ep.n.Ov(JE, UU, !0)
          },
          publishPassage: UU => {
            Ep.n.Ov(qE, UU, !0)
          },
          publishTideCharts: UU => {
            Ep.n.Ov(kE, UU, !0)
          },
          publishRegulars: UU => {
            Ep.n.Ov(Ec, UU, !0)
          },
          publishHiddenWaters: UU => {
            Ep.n.Ov(sc, UU, !0)
          },
          publishDialogue: UU => {
            Ep.n.Ov(vc, UU, !0)
          },
          publishAutographs: UU => {
            Ep.n.Ov(Vc, UU, !0)
          },
          onDailyRewardStarted: UU => {
            FU.playSound(XU, UU.day === xU ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (UU, pU) => {
            FU.playSound(XU, "exp_collect", .35, 1 + .6 * UU / (pU - 1)), Ep.n.Ov(Sa, UU === pU - 1)
          },
          onDailyRewardItemLanded: UU => {
            FU.playSound(XU, "pickUp", .6, 1 + .15 * UU)
          },
          onMailboxStarted: () => {
            FU.playSound(XU, "rpgMetalClick", .6, 1), FU.playSound(XU, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            FU.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: As.j,
          requestTracking: UU => {
            FU.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: UU
            })
          },
          requestDungeonEnter: (UU, pU) => {
            FU.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: UU,
              dungeonEnterDifficulty: pU
            })
          },
          requestQuestJump: UU => {
            FU.sendMessageToServer(LU, {
              devQuestsAction: "jump",
              devQuestsQuestId: UU
            })
          },
          requestQuestArrive: (UU, pU) => {
            FU.sendMessageToServer(LU, {
              devQuestsAction: "arrive",
              devQuestsQuestId: UU,
              devQuestsCompletes: pU
            })
          },
          requestForge: UU => {
            let {
              blade: pU,
              guard: aU,
              handle: EU
            } = UU;
            FU.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: pU,
              forgeGuard: aU,
              forgeHandle: EU
            })
          },
          requestDialogue: () => {
            FU.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (UU, pU) => {
            FU.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: UU,
              smugglerSlot: pU
            })
          },
          requestKeepersChairAim: UU => {
            FU.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: UU
            })
          },
          requestReachLogOpen: () => {
            FU.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: UU => {
            FU.sendMessageToServer("skyblockLampLightCommand", UU)
          },
          requestTravel: UU => {
            FU.sendMessageToServer("skyblockMapTravel", UU)
          }
        });
        let HU, sU, hU, vU, nU, MU, KU, TU, fU, WU, qU, lU, RU, FU, ZU = null;
        const zU = Rs[null !== aU && void 0 !== aU ? aU : ""],
          uU = (UU, pU) => {
            null !== zU && void 0 !== zU && zU.raises(pU) && FU.setNametagOffset(UU, zU.rise)
          },
          YU = new ss({
            getLocalHookPosition: () => {
              const UU = NU.getLocalHook();
              return null !== UU && FU.checkValid(UU) ? FU.uC(UU) : null
            },
            playParticles: UU => {
              FU.playParticleEffect(UU)
            },
            vibrate: UU => {
              cp.f.play("fishBite", UU)
            },
            now: () => performance.now()
          }),
          NU = new cs({
            getLineOwner: UU => FU.checkValid(UU) ? FU.getLineOwner(UU) : null,
            isLocalPlayer: UU => FU.isLocalPlayer(UU),
            getHookPosition: UU => {
              const [pU, , aU] = FU.uC(UU);
              return [pU, aU]
            },
            isHushWaiting: () => {
              var UU;
              return "waiting" === (null === (UU = dU.hushWait.getSnapshot()) || void 0 === UU ? void 0 : UU.phase)
            },
            onCastLanded: (UU, pU) => {
              dU.tideCharts.castLanded(UU, pU)
            },
            onLocalHookSettled: () => {
              YU.onLocalHookSettled()
            },
            onLocalWaitEnded: UU => {
              YU.onLocalWaitEnded(UU)
            },
            now: () => performance.now()
          }),
          GU = new Vs({
            now: () => performance.now(),
            playerPosition: () => FU.checkValid(XU) ? FU.uC(XU) : null,
            play: (UU, pU, aU, EU, cU, dU) => FU.playSound(XU, UU, pU, 1, {
              vp: aU,
              maxHearDist: EU,
              refDistance: cU
            }, dU)
          }),
          jU = new Map;
        let eU;
        return {
          plugins: {
            lavaParticles: (0, Up.b)(XU, (() => !GU.listsLava)),
            magnetLoot: (0, pp.e)((() => !1))
          },
          onCreate: UU => {
            FU = UU, ZU = new Cs.SkyblockEntityFacing(UU, zU ? uU : null), dU.portalTransit.resumeArrival(null !== aU && void 0 !== aU ? aU : null), (null !== aU && void 0 !== aU ? aU : cU) === cU && (eU = Ep.n.subscribe("appManagerUpdated|menuStack", (UU => {
              const pU = (0, qs.J)(UU);
              "inventory" === (null === pU || void 0 === pU ? void 0 : pU.menu) && "Workbench" === pU.opt && "cross_to_hub" === dU.quests.getTrackedQuestId() && FU.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [EU, cU] of Object.entries(null !== (pU = SU[null !== aU && void 0 !== aU ? aU : ""]) && void 0 !== pU ? pU : {})) {
              var pU;
              jU.set(EU, new Ws({
                hasChunk: (pU, aU, EU) => UU.isBlockInLoadedChunk(pU, aU, EU),
                tV: (pU, aU, EU) => UU.blockIdToBlockName(UU.getBlockId(pU, aU, EU)),
                jA: (pU, aU, EU, cU) => {
                  UU.jA(pU, aU, EU, cU)
                },
                playParticles: pU => {
                  UU.playParticleEffect(pU)
                }
              }, cU))
            }
            RU = (0, bs.f)((UU => (0, Sp.i)(UU) ? (0, Sp.e)(UU) : null)), dU.resolveItemName = (pU, aU) => {
              const EU = UU.getItemStat(XU, pU, "displayName");
              return EU && "object" === typeof EU && "translationKey" in EU ? aU(EU.translationKey, (0, zc.w)(EU.params, vs.c.shown)) : "string" === typeof EU ? aU(EU) : pU
            }, dU.quests.notifications.onShown = UU => {
              "quest" === UU ? FU.playSound(XU, "magicAccent1", 1, 1) : "skillLevel" === UU ? FU.playSound(XU, "magicAccent1", 1, .6) : "landmark" === UU ? FU.playSound(XU, "trumpetFlare", 1, .6) : "npcNote" === UU ? FU.playSound(XU, "magicAccent2", .8, 1.1) : "started" === UU ? FU.playSound(XU, (0, OH.e)("bigDrumSwish"), 1, 1) : FU.playSound(XU, (0, OH.e)("rpgHandleSmallLeather"), 1, 1)
            }, dU.forge.onPartSelected = () => {
              FU.playSound(XU, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, dU.forge.onOpened = () => {
              as(UU)
            }, dU.forge.onForgeStarted = (pU, aU, EU) => Es(UU, XU, pU, aU, EU), dU.smuggler.onBought = () => {
              (0, ns.c)(FU, XU)
            }, dU.compass.register(new VU(dU.map, !0)), dU.compass.register(new VU(dU.map, !1)), dU.compass.register(new CU(dU.map)), dU.compass.register(new rU((() => dU.quests.getSnapshot().compassTarget)));
            for (const aU of ["enemy", "npc"]) dU.compass.register(new bU(dU.map, aU, (pU => UU.checkValid(pU) ? UU.uC(pU) : void 0), (pU => UU.isAlive(pU))))
          },
          onAfterRender: (UU, pU) => {
            const aU = FU.checkValid(XU) ? FU.uC(XU) : null;
            dU.navigation.afterRender(aU, performance.now(), pU), dU.glowtide.afterRender(aU, pU.cameraHeading), dU.tideCharts.afterRender(aU), NU.afterRender()
          },
          onClose: () => {
            var UU, pU, aU, EU, cU, XU, DU, AU, MU, VU, bU, CU, rU, FU, PU;
            eU && Ep.n.unsubscribe(eU), null === (UU = RU) || void 0 === UU || UU(), GU.dispose(), null === (pU = ZU) || void 0 === pU || pU.dispose(), NU.dispose(), dU.dispose(), null === (aU = HU) || void 0 === aU || aU(), null === (EU = sU) || void 0 === EU || EU(), null === (cU = hU) || void 0 === cU || cU(), null === (XU = vU) || void 0 === XU || XU(), null === (DU = nU) || void 0 === DU || DU(), null === (AU = KU) || void 0 === AU || AU(), null === (MU = undefined) || void 0 === MU || MU(), null === (VU = TU) || void 0 === VU || VU(), null === (bU = fU) || void 0 === bU || bU(), null === (CU = WU) || void 0 === CU || CU(), null === (rU = qU) || void 0 === rU || rU(), null === (FU = undefined) || void 0 === FU || FU(), null === (PU = lU) || void 0 === PU || PU()
          },
          onPlayerChangeBlock: (UU, pU, EU, cU, HU, sU) => {
            if (UU === XU && "Air" === sU) {
              const UU = FU.getClientOption(XU, "creative");
              dU.skills.predictBlock([pU, EU, cU], HU, UU);
              const sU = JU(HU, aU),
                hU = ("hub" === aU || "mining_1" === aU) && (AU.$c.some((UU => UU === HU)) || Object.hasOwn(tU, HU) || "mining_1" === aU && "Block of Coal" === HU);
              UU || void 0 === sU && !hU || FU.jA(pU, EU, cU, null !== sU && void 0 !== sU ? sU : iU)
            }
          },
          onPlayerAttackEntity: (UU, pU) => {
            if (UU !== XU || "Player" !== FU.getEntityType(pU)) return;
            const [aU, EU, cU] = FU.uC(pU);
            FU.burstParticlePreset("critical", [aU, EU + 1, cU], 10)
          },
          onChangeBlockFail: UU => {
            for (const {
                hE: pU
              }
              of UU) dU.skills.rejectBlock(pU)
          },
          onReceivedMessageFromServer: (UU, pU) => {
            if ("skyblockGatedPortal" === UU) {
              var aU;
              const [UU, EU] = pU;
              return void(null === (aU = jU.get(UU)) || void 0 === aU || aU.bA(EU))
            }
            if ("skyblockDailyReward" === UU) return void dU.dailyReward.bA(pU);
            if ("skyblockMailbox" === UU) return void dU.mailbox.bA(pU);
            if ("skyblockPortalTransit" === UU) return void dU.portalTransit.bA(pU);
            if ("skyblockLava" === UU) return void GU.bA(pU);
            if ("skyblockForge" === UU) return void dU.forge.bA(pU);
            if ("skyblockMagmaward" === UU) return void dU.magmaward.bA(pU);
            if ("skyblockGlowtide" === UU) return void dU.glowtide.bA(pU);
            if ("skyblockGlowMeter" === UU) return void dU.glowMeter.bA(pU);
            if ("skyblockHushWait" === UU) return void dU.hushWait.bA(pU);
            if ("skyblockPassage" === UU) {
              const UU = pU;
              return dU.passage.bA(UU), dU.reachLog.receivePassagePhase(UU.passagePhase), WU ??= (0, PU.s)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: dU.passage.show
              }), void dU.keepersChair.receivePassage({
                keepersChairPassagePhase: UU.passagePhase,
                keepersChairPassageNextPhase: UU.passageNextPhase,
                keepersChairPassageTurnsInMs: UU.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === UU) {
              const UU = pU;
              return dU.tideCharts.bA(UU), void(UU.tideCharts.length > 0 && (qU ??= (0, PU.s)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: dU.tideCharts.show
              })))
            }
            if (UU === wU.q) {
              var EU;
              const {
                hookId: UU,
                waiting: aU
              } = pU;
              return void NU.hookWaiting(UU, null !== (EU = null === aU || void 0 === aU ? void 0 : aU.remainingMs) && void 0 !== EU ? EU : null)
            }
            if ("skyblockBiteTell" === UU) return void YU.receiveTell(pU);
            if ("skyblockSmuggler" === UU) return void dU.smuggler.bA(pU);
            if ("skyblockKeepersChair" === UU) return dU.keepersChair.bA(pU), void dU.lampLight.setAtChair(dU.keepersChair.isAtChair());
            if ("skyblockLampLight" === UU) {
              const UU = pU;
              var cU;
              if (dU.lampLight.bA(UU), UU.lampLightReleasing) fU ??= (0, PU.s)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  dU.lampLight.setRelease(!1)
                }
              });
              else null === (cU = fU) || void 0 === cU || cU(), fU = void 0;
              return
            }
            if ("skyblockRegulars" === UU) return void dU.regulars.bA(pU);
            if ("skyblockHiddenWaters" === UU) return void dU.hiddenWaters.bA(pU);
            if ("skyblockReachLog" === UU) return dU.reachLog.bA(pU), void(TU ??= (0, PU.s)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: BE
              },
              onClick: dU.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === UU) {
              for (const [UU, aU, EU, cU] of pU) FU.jA(UU, aU, EU, cU);
              return
            }
            if ("skyblockHud" === UU) dU.receiveHud(pU);
            else if ("skyblockMap" === UU) dU.map.bA(pU);
            else if (UU === OU.h) dU.skills.bA(pU);
            else if (UU === BU && "dialogue" === pU.kind) dU.dialogue.bA(pU);
            else if (UU === BU) dU.quests.bA(pU);
            else if ("skyblockDungeons" === UU) dU.dungeons.bA(pU);
            else if ("sbCollections" === UU) dU.collections.bA(pU);
            else if ("skyblockQuestGraph" === UU) dU.questGraph.bA(pU);
            else {
              if ("skyblockAutographs" !== UU) return;
              dU.autographs.bA(pU)
            }
            if (!sU && dU.map.getSnapshot().enabled) {
              const UU = (0, PU.s)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: dU.map.show
                }),
                pU = (0, ap.L)(dU.map.show);
              sU = () => {
                UU(), pU()
              }
            }!hU && dU.skills.getSnapshot().enabled && (hU = (0, PU.s)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: dU.skills.show
            })), !KU && dU.collections.getSnapshot().enabled && (KU = (0, PU.s)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: dU.collections.show
            })), !vU && dU.quests.getSnapshot().enabled && (vU = (0, PU.s)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: dU.quests.show
            })), !lU && dU.autographs.getSnapshot().enabled && (lU = (0, PU.s)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: dU.autographs.show
            }));
            const XU = dU.dungeons.getSnapshot().enabled;
            var DU;
            (hU || vU || XU) && MU !== XU && (MU = XU, null === (DU = nU) || void 0 === DU || DU(), nU = (0, PU.s)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: ls
              },
              disabled: !XU,
              panel: !0,
              onClick: dU.dungeons.show
            }));
            HU || (HU = (0, ap.R)((0, IU.createElement)(mH, {
              controller: dU
            }), {
              content: (0, IU.createElement)(wH, {
                controller: dU
              }),
              onClose: dU.close
            }))
          },
          rA: () => {
            var UU;
            for (const pU of jU.values()) pU.rA();
            GU.rA(), null === (UU = ZU) || void 0 === UU || UU.rA(), dU.skills.rA(), dU.quests.rA(), dU.dailyReward.rA(), dU.mailbox.rA(), dU.map.rA()
          }
        }
      }
  },
  67296: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => cU
    });
    var EU = aU(153);
    const cU = (0, EU.zb)([0, 0, -1]),
      XU = [{
        name: "S",
        bearing: (0, EU.zb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, EU.zb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: cU
      }, {
        name: "W",
        bearing: (0, EU.zb)([1, 0, 0])
      }]
  },
  66826: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    var EU = aU(4855);

    function cU(UU, pU, aU) {
      const cU = new Set,
        dU = new ResizeObserver(aU),
        HU = () => {
          const pU = new Set(document.querySelectorAll(UU));
          let EU = !1;
          for (const UU of cU) pU.has(UU) || (dU.unobserve(UU), cU.delete(UU), EU = !0);
          for (const UU of pU) cU.has(UU) || (dU.observe(UU), sU.observe(UU, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), cU.add(UU));
          EU && aU()
        },
        sU = new MutationObserver((pU => {
          pU.some((UU => "attributes" === UU.type)) && aU(), pU.some((pU => XU(pU, UU, cU))) && HU()
        }));
      sU.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const EU of pU) dU.observe(EU);
      const hU = (0, EU.k)(aU);
      return HU(), aU(), () => {
        dU.disconnect(), sU.disconnect(), hU()
      }
    }

    function XU(UU, pU, aU) {
      if ("childList" !== UU.type) return !1;
      for (const EU of UU.addedNodes)
        if (EU instanceof Element && (EU.matches(pU) || EU.querySelector(pU))) return !0;
      for (const EU of UU.removedNodes)
        if (EU instanceof Element)
          for (const UU of aU)
            if (EU.contains(UU)) return !0;
      return !1
    }
  },
  67302: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      g: () => XU,
      k: () => dU
    });
    var EU = aU(67296);

    function cU(UU, pU, aU) {
      return [100 * (aU.mapMaxX - UU) / (aU.mapMaxX - aU.mapMinX), 100 * (pU - aU.mapMinZ) / (aU.mapMaxZ - aU.mapMinZ)]
    }

    function XU(UU) {
      return EU.c - UU
    }

    function dU(UU) {
      let {
        left: pU,
        top: aU,
        rotation: EU
      } = UU;
      return `rotate(${EU}rad) translate(-${pU}%, -${aU}%)`
    }
  },
  14002: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => sU
    });
    var EU = aU(28),
      cU = aU(1846),
      XU = aU(106);
    const dU = {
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

    function HU() {
      return (0, XU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const sU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, pU) {
        var aU;
        if (!this.deps.enabled()) return;
        const EU = dU[UU],
          cU = null !== pU && void 0 !== pU ? pU : EU.pattern;
        if (null === cU) return void console.warn("No vibration pattern for", UU);
        const XU = this.deps.now();
        XU - this.lastAnyAt < 40 && EU.priority < this.playingPriority || XU - (null !== (aU = this.lastAt.get(UU)) && void 0 !== aU ? aU : -1 / 0) < EU.minGapMs || XU < this.playingUntil && EU.priority < this.playingPriority || (this.lastAt.set(UU, XU), this.lastAnyAt = XU, this.playingUntil = XU + cU.reduce(((UU, pU) => UU + pU), 0), this.playingPriority = EU.priority, this.deps.vibrate(cU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => HU() && EU.e.get("isTouchScreen") && EU.e.get("clientEscMenuOptions").vibration && !(0, cU.f)()
    })
  },
  66832: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => MU
    });
    var EU = aU(951),
      cU = aU(55253);
    const XU = 1.2,
      dU = {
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
        Fh: .5,
        qpU: !1
      },
      HU = {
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
        Fh: .5,
        qpU: !1
      },
      sU = {
        physicsBodyDimensions: {
          width: EU.f.eM,
          height: EU.f.QM
        },
        hitBoxDimensions: {
          width: EU.f.eM + .4,
          height: EU.f.QM + .6
        },
        eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
        rideHeight: EU.f.QM - .3,
        Fh: .5,
        qpU: !1
      },
      hU = {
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
        Fh: .5,
        qpU: !1
      },
      DU = {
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
        Fh: .5,
        qpU: !1
      },
      vU = {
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
        Fh: .5,
        qpU: !1
      },
      AU = {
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
        Fh: .5,
        qpU: !1
      },
      nU = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: EU.f.eM,
            height: EU.f.QM
          },
          hitBoxDimensions: {
            width: EU.f.eM + .4,
            height: EU.f.QM + .6
          },
          eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
          rideHeight: EU.f.QM - .1,
          Fh: cU.e.Fh,
          qpU: !0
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        Camel: {
          modelScale: XU,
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        "Cave Golem": dU,
        "Draugr Zombie": {
          ...sU,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": sU,
        "Frost Golem": dU,
        "Frost Zombie": {
          ...sU,
          defaultPose: "zombie"
        },
        "Frost Skeleton": sU,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: EU.f.eM,
            height: EU.f.QM
          },
          hitBoxDimensions: {
            width: EU.f.eM + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Fh: .5,
          qpU: !1
        },
        Wolf: hU,
        Bear: DU,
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
          Fh: .5,
          qpU: !1
        },
        Stag: vU,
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
          Fh: .5,
          qpU: !1
        },
        Gorilla: AU,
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
          Fh: .5,
          qpU: !1
        },
        "Draugr Huntress": sU,
        "Magma Golem": dU,
        "Spirit Golem": dU,
        "Spirit Wolf": hU,
        "Spirit Bear": DU,
        "Spirit Stag": vU,
        "Spirit Gorilla": AU,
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: EU.f.eM,
            height: EU.f.QM
          },
          hitBoxDimensions: {
            width: EU.f.eM + .4,
            height: EU.f.QM + .6
          },
          eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
          rideHeight: EU.f.QM - .1,
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: EU.f.eM,
            height: EU.f.QM
          },
          hitBoxDimensions: {
            width: EU.f.eM + .4,
            height: EU.f.QM + .6
          },
          eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
          rideHeight: EU.f.QM - .1,
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        Zombie: {
          ...sU,
          defaultPose: "zombie"
        },
        Skeleton: sU,
        Mummy: {
          ...sU,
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        "Iron Guardian": HU,
        "Gold Guardian": HU,
        "Diamond Guardian": HU,
        "Moonstone Guardian": HU,
        "Iron Goofy Golem": HU,
        "Gold Goofy Golem": HU,
        "Diamond Goofy Golem": HU,
        "Moonstone Goofy Golem": HU,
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
          Fh: .5,
          qpU: !1
        }
      };

    function MU(UU) {
      return nU[UU]
    }
  },
  10776: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
  14237: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      h: () => EU
    });
    const EU = "skyblockSkills",
      cU = "skills_test_gym"
  },
  67326: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  67328: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  67335: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  67343: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  67351: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  67358: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  67366: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  67370: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  67378: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  67383: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  67389: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  67394: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  67401: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  67410: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);