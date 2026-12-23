export const id = 33;
export const ids = [33, 68];
export const modules = {
  65875: (VV, GV, FV) => {
    var kV = {
      "./combat_1.png": 65884,
      "./dungeon_crumbling_crypt.png": 65888,
      "./dungeon_frozen_hollow.png": 65890,
      "./dungeon_wildwood_grove.png": 65896,
      "./dungeons.png": 65902,
      "./farming_1.png": 65911,
      "./fishing_1.png": 65919,
      "./hub.png": 65925,
      "./island.png": 65932,
      "./mining_1.png": 65935,
      "./mining_1_bridge.png": 65941,
      "./mining_1_gallery.png": 65946,
      "./mining_1_hollow.png": 65949,
      "./mining_1_village.png": 65951
    };

    function iV(VV) {
      var GV = lV(VV);
      return FV(GV)
    }

    function lV(VV) {
      if (!FV.o(kV, VV)) {
        var GV = new Error("Cannot find module '" + VV + "'");
        throw GV.code = "MODULE_NOT_FOUND", GV
      }
      return kV[VV]
    }
    iV.keys = function() {
      return Object.keys(kV)
    }, iV.resolve = lV, VV.exports = iV, iV.id = 65875
  },
  7918: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => eV,
      e: () => gV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(1565),
      KV = FV(7922),
      yV = FV(2605),
      IV = FV(4304),
      dV = FV(7931),
      XV = FV(1444);
    const MV = new WeakMap;
    let LV = 0;

    function jV(VV) {
      let GV = MV.get(VV);
      return void 0 === GV && (GV = LV++, MV.set(VV, GV)), GV
    }

    function RV(VV) {
      let {
        piece: GV
      } = VV;
      return "space" === GV.kind ? (0, XV.jsx)(XV.Fragment, {
        children: GV.text
      }) : (0, XV.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${GV.delayMs}ms`
        },
        children: (0, XV.jsx)(KV.c, {
          text: "icon" === GV.kind ? `[[${GV.icon}]]` : GV.text
        })
      })
    }

    function eV(VV) {
      let {
        display: GV
      } = VV;
      const {
        selectedLanguage: FV
      } = (0, fV.D)(), kV = (0, lV.useMemo)((() => (0, dV.d)((0, dV.e)(GV).plan.pieces)), [GV, FV.code]);
      return (0, XV.jsxs)("div", {
        className: iV()("Dialogue", {
          DialogueAnimateIn: !1 !== GV.animateIn
        }),
        children: [GV.speakerName && (0, XV.jsx)(yV.c, {
          text: GV.speakerName,
          className: "DialogueSpeaker"
        }), (0, XV.jsx)("p", {
          className: "DialogueLine",
          children: kV.map(((VV, GV) => 1 === VV.length && "space" === VV[0].kind ? VV[0].text : (0, XV.jsx)("span", {
            className: "DialogueGlue",
            children: VV.map(((VV, GV) => (0, XV.jsx)(RV, {
              piece: VV
            }, GV)))
          }, GV)))
        })]
      })
    }
    const gV = (0, lV.memo)((function() {
      const VV = (0, IV.l)("dialogue");
      return (0, XV.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: VV && (0, XV.jsx)(eV, {
          display: VV
        }, jV(VV))
      })
    }))
  },
  7922: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV
    });
    var kV = FV(76),
      iV = FV(481),
      lV = FV(2812),
      fV = FV(1444);

    function KV(VV) {
      let {
        text: GV
      } = VV;
      const FV = [];
      let KV = "";
      return (0, iV.Vc)(GV).forEach(((VV, GV) => {
        if ("string" === typeof VV || !(0, lV.f)(VV.icon)) return void(KV += "string" === typeof VV ? VV : VV.icon);
        const iV = Math.max(0, KV.trimEnd().search(/\S{1,12}$/));
        FV.push((0, fV.jsxs)(kV.Fragment, {
          children: [KV.slice(0, iV), (0, fV.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [KV.slice(iV), (0, fV.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": VV.icon,
              children: (0, fV.jsx)(lV.e, {
                itemName: VV.icon,
                amount: 0
              })
            })]
          })]
        }, GV)), KV = ""
      })), FV.push(KV), (0, fV.jsx)(fV.Fragment, {
        children: FV
      })
    }
  },
  65581: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    class kV {
      constructor(VV, GV, FV) {
        this.wX = VV, this.beforeOpen = GV, this.afterClose = FV, this.open = !1, this.jj = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.jj && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(VV) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(VV)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.jj = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.jj || (this.snapshot = this.buildSnapshot(), this.wX(this.snapshot))
      }
    }
  },
  65233: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      SkyblockEntityFacing: () => KV,
      needsSkyblockEntityFacing: () => fV
    });
    var kV = FV(463),
      iV = FV(3972),
      lV = FV(54019);

    function fV(VV, GV) {
      if (VV.metaInfo === kV.e || "Iron Guardian" === VV.type || "Gold Guardian" === VV.type) return !0;
      if ("Pig" === VV.type) return "sitting" === VV.pose;
      if ("Person" !== VV.meshKind || void 0 === VV.meshOpts) return !1;
      let FV = null === GV || void 0 === GV ? void 0 : GV.get(VV.meshOpts);
      if (void 0 === FV) {
        var lV, fV;
        const kV = (0, iV.c)(VV);
        FV = !1, "pig_napoleon" === (null === kV || void 0 === kV || null === (lV = kV.opts.textures) || void 0 === lV ? void 0 : lV.head) ? FV = !0 : "npc_pig_head" === (null === kV || void 0 === kV || null === (fV = kV.opts.textures) || void 0 === fV ? void 0 : fV.head) && (FV = "sitting" === kV.opts.pose || "sitting"), GV && (GV.size >= 256 && GV.clear(), GV.set(VV.meshOpts, FV))
      }
      return "sitting" === FV ? "sitting" === VV.pose : FV
    }(0, lV.h)("skyblock", ((VV, GV) => {
      GV.setFacingTolerance(fV(VV) ? 0 : null)
    }));
    class KV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = VV, this.alsoVisit = GV, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = VV => {
          var GV;
          const FV = this.api.getEntityInfo(VV);
          FV && (fV(FV, this.meshFacingCache) && (this.api.setFacingTolerance(VV, 0), this.nextFacing.add(VV)), null === (GV = this.alsoVisit) || void 0 === GV || GV.call(this, VV, FV))
        }
      }
      PX() {
        const {
          api: VV
        } = this, GV = this.nextFacing;
        VV.forEachEntity(this.visit);
        for (const FV of this.facing) GV.has(FV) || VV.setFacingTolerance(FV, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = GV
      }
      dispose() {
        for (const VV of this.facing) this.api.setFacingTolerance(VV, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  65866: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => ZK
    });
    var kV = FV(45286);
    const iV = "island";
    var lV = FV(65851);

    function fV(VV, GV, FV) {
      const kV = "local" === GV,
        fV = VV.background,
        yV = GV => fV ? (0, lV.e)(GV[0] - VV.mapOrigin[0], GV[2] - VV.mapOrigin[2], fV.bounds) : [50, 50],
        IV = (VV.insideDungeon ? [] : VV.landmarks).map((VV => {
          var GV, kV;
          return {
            id: VV.id,
            name: FV(VV.visited && VV.nameKey ? null !== (GV = VV.mapLabelKey) && void 0 !== GV ? GV : VV.nameKey : "skyblockGame:mapUnknown"),
            icon: VV.visited && null !== (kV = VV.icon) && void 0 !== kV ? kV : "unknown",
            visited: VV.visited,
            current: !1,
            position: yV(VV.position),
            travelKind: "landmark",
            travelId: VV.id
          }
        })),
        dV = VV.zones.map((GV => {
          var kV;
          return {
            id: GV.id,
            name: FV(GV.visited && GV.nameKey ? GV.nameKey : "skyblockGame:mapUnknown"),
            icon: GV.visited && null !== (kV = GV.icon) && void 0 !== kV ? kV : "unknown",
            visited: GV.visited,
            current: GV.id === VV.zoneId,
            position: GV.position,
            thumbnail: GV.visited ? GV.id : void 0,
            travelKind: "zone",
            travelId: GV.id
          }
        })),
        XV = VV.insideDungeon || !fV ? [] : VV.portals.map((VV => {
          var GV;
          return {
            id: VV.id,
            name: FV(null !== (GV = VV.nameKey) && void 0 !== GV ? GV : "skyblockGame:mapUnknown"),
            icon: VV.visited ? "dungeons" === VV.destination ? "portal_orange" : "portal" : "unknown",
            visited: VV.visited,
            current: !1,
            position: yV(VV.position),
            colour: VV.colour,
            travelKind: "zone",
            travelId: VV.destination
          }
        })),
        MV = kV ? IV : dV,
        LV = MV.filter((VV => VV.visited)).length,
        jV = fV ? (fV.bounds.mapMaxX - fV.bounds.mapMinX) / (fV.bounds.mapMaxZ - fV.bounds.mapMinZ) : 2,
        RV = fV ? JSON.stringify([fV.bounds, VV.mapOrigin]) : "";
      return {
        local: kV,
        points: MV,
        portals: kV ? XV : [],
        progress: MV.length ? FV("skyblockGame:mapDiscovered", {
          current: String(LV),
          total: String(MV.length)
        }) : null,
        percent: MV.length ? 100 * LV / MV.length : 0,
        canTravel: [...MV, ...kV ? XV : []].some((VV => VV.visited && !VV.current)),
        noLandmarks: kV && !VV.insideDungeon && 0 === IV.length,
        background: fV ? {
          imageKey: fV.imageKey,
          fallbackImageKey: VV.zoneId,
          geometryKey: RV,
          label: FV(fV.labelKey),
          colour: fV.backgroundColour,
          ratio: jV
        } : null,
        connections: KV(VV.zones),
        minimap: fV ? {
          imageKey: fV.imageKey,
          fallbackImageKey: VV.zoneId,
          geometryKey: RV,
          label: FV(fV.labelKey),
          colour: fV.backgroundColour,
          caption: FV(VV.zoneId === iV ? "skyblockGame:zoneIsland" : fV.labelKey),
          width: (fV.bounds.mapMaxX - fV.bounds.mapMinX) / fV.minimapSpan * 100 + "%",
          height: (fV.bounds.mapMaxZ - fV.bounds.mapMinZ) / fV.minimapSpan * 100 + "%",
          markers: [...IV, ...XV]
        } : null
      }
    }

    function KV(VV) {
      const GV = new Set;
      return VV.flatMap((FV => FV.connections.flatMap((kV => {
        const iV = VV.find((VV => VV.id === kV)),
          lV = [FV.id, kV].sort().join("|");
        return !iV || GV.has(lV) ? [] : (GV.add(lV), [{
          id: `${FV.id}-${kV}`,
          start: FV.position,
          end: iV.position,
          explored: FV.visited && iV.visited
        }])
      }))))
    }
    var yV = FV(65581);
    class IV extends yV.c {}
    const dV = "skyblockMapView";
    class XV extends IV {
      constructor(VV, GV, FV) {
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(VV, iV, lV), this.requestTravel = GV, this.translate = FV, this.now = fV, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = VV => {
          this.tab = VV, this.feedbackKey = "", this.emit()
        }, this.travel = (VV, GV) => {
          if (!this.map || this.pending || this.jj) return;
          const FV = ("zone" === VV ? this.map.zones : this.map.landmarks).find((VV => VV.id === GV));
          if (FV) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in FV && !FV.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (FV.visited)
              if ("zone" === VV && GV === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const FV = ++this.nextRequestId;
                this.pending = {
                  requestId: FV,
                  expiresAt: this.now() + kV.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: VV,
                  mapTravelTargetId: GV,
                  mapTravelRequestId: FV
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
      setTranslator(VV) {
        this.translate = VV, this.emit()
      }
      WX(VV) {
        var GV;
        if (!this.jj)
          if ("entities" !== VV.kind)
            if ("open" !== VV.kind) {
              var FV, kV;
              if ("snapshot" === VV.kind)(null === (FV = VV.snapshot) || void 0 === FV ? void 0 : FV.zoneId) !== (null === (kV = this.map) || void 0 === kV ? void 0 : kV.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = VV.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === VV.kind) {
                var iV;
                VV.requestId === (null === (iV = this.pending) || void 0 === iV ? void 0 : iV.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (VV.requestId === (null === (GV = this.pending) || void 0 === GV ? void 0 : GV.requestId)) {
                var lV;
                this.pending = null, this.feedbackKey = null !== (lV = VV.errorKey) && void 0 !== lV ? lV : "", null === VV.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = VV.entities
      }
      PX() {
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
          presentation: this.map ? fV(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var MV = FV(169);
    const LV = 67.5 * Math.PI / 180;

    function jV(VV, GV) {
      const FV = Math.abs(VV);
      if (FV > LV || GV.trackHalfWidth <= 0) return null;
      const kV = GV.trackHalfWidth,
        iV = GV.screenHalfWidth / (GV.tanHalfFovX * Math.max(.5, Math.cos(GV.pitch))),
        lV = Math.min(Math.atan(.6 * kV / iV), .75 * LV),
        fV = iV * Math.tan(lV);
      let KV;
      if (FV <= lV) KV = iV * Math.tan(FV);
      else {
        const VV = LV - lV,
          GV = Math.max(0, iV * VV / (Math.cos(lV) ** 2 * (kV - fV)) - 1),
          yV = (FV - lV) / VV;
        KV = fV + (kV - fV) * (1 + GV) * yV / (1 + GV * yV)
      }
      return 50 + Math.sign(VV) * KV * 50 / kV
    }
    class RV {
      constructor(VV, GV) {
        this.map = VV, this.visited = GV, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = GV ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const VV = this.map.getSnapshot().map;
        return !VV || VV.insideDungeon ? [] : VV.landmarks.filter((VV => VV.visited === this.visited)).map((VV => {
          var GV, FV;
          return {
            id: `landmark:${VV.id}`,
            position: VV.position,
            icon: null !== (GV = VV.icon) && void 0 !== GV ? GV : "unknown",
            nameKey: null !== (FV = VV.nameKey) && void 0 !== FV ? FV : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class eV {
      constructor(VV, GV, FV, kV) {
        this.map = VV, this.kind = GV, this.position = FV, this.alive = kV, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = GV, this.range = "enemy" === GV ? 48 : 64, this.limit = 12
      }
      Yq(VV) {
        if ("enemy" !== this.kind || this.alive(VV.CV)) return this.position(VV.CV)
      }
      getPoints() {
        const VV = [];
        for (const kV of this.map.getEntities()) {
          if (kV.kind !== this.kind || "enemy" === this.kind && !this.alive(kV.compassEntityId)) continue;
          const iV = this.position(kV.compassEntityId);
          var GV, FV;
          if (iV) VV.push({
            id: `${this.kind}:${kV.compassEntityId}`,
            CV: kV.compassEntityId,
            kind: this.kind,
            icon: null !== (GV = kV.icon) && void 0 !== GV ? GV : kV.npcSkin ? `npc_${kV.npcSkin}` : this.kind,
            displayName: kV.displayName,
            position: iV,
            nameKey: null !== (FV = kV.nameKey) && void 0 !== FV ? FV : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return VV
      }
    }
    class gV {
      constructor(VV) {
        this.map = VV, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const VV = this.map.getSnapshot().map;
        return !VV || VV.insideDungeon ? [] : VV.portals.map((VV => {
          var GV;
          return {
            id: "portal:" + VV.id,
            kind: "portal",
            position: VV.position,
            nameKey: null !== (GV = VV.nameKey) && void 0 !== GV ? GV : "skyblockGame:compassUnvisitedZone",
            icon: VV.visited ? "dungeons" === VV.destination ? "portal_orange" : "portal" : "unknown",
            colour: VV.colour
          }
        }))
      }
    }
    class YV {
      constructor(VV) {
        this.target = VV, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const VV = this.target();
        return VV ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: VV.position,
          nameKey: VV.nameKey
        }] : []
      }
    }

    function wV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.position;
      const iV = kV[0] - GV[0],
        lV = kV[2] - GV[2];
      return {
        ...VV,
        position: kV,
        offset: MV.b.computeShortestRotation(FV, (0, MV.sb)([iV, 0, lV])),
        distance: Math.hypot(iV, kV[1] - GV[1], lV)
      }
    }
    let oV;

    function OV(VV, GV) {
      var FV;
      return (null === (FV = oV) || void 0 === FV ? void 0 : FV.locale) !== GV && (oV = {
        locale: GV,
        near: new Intl.NumberFormat(GV, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(GV, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (VV < 10 ? oV.near : oV.far).format(VV)
    }
    class tV {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(VV) {
        return this.providers.set(VV.id, VV), this.refreshAt = 0, () => {
          this.providers.get(VV.id) === VV && (this.providers.delete(VV.id), this.refreshAt = 0)
        }
      }
      frame(VV, GV, FV) {
        if (FV >= this.refreshAt) {
          this.refreshAt = FV + 200, this.candidates = [];
          for (const GV of this.providers.values()) {
            if (!GV.enabled) continue;
            const FV = GV.getPoints().map((GV => {
              const FV = GV.position;
              return {
                point: GV,
                distance: Math.hypot(FV[0] - VV[0], FV[1] - VV[1], FV[2] - VV[2])
              }
            })).filter((VV => VV.distance <= GV.range)).sort(((VV, GV) => VV.distance - GV.distance)).slice(0, GV.limit);
            for (const {
                point: VV
              }
              of FV) this.candidates.push({
              provider: GV,
              point: VV
            })
          }
        }
        const kV = [];
        for (const {
            point: iV,
            provider: lV
          }
          of this.candidates) {
          if (!lV.enabled) continue;
          const FV = lV.Yq ? lV.Yq(iV) : iV.position;
          if (FV) {
            const lV = wV(iV, VV, GV, FV);
            Math.abs(lV.offset) <= LV && kV.push(lV)
          }
        }
        return kV
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var qV = FV(4334),
      AV = FV(76);
    const TV = [{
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
      cV = TV.length;

    function pV(VV) {
      return VV >= cV ? 1 : VV + 1
    }
    const aV = "skyblockQuests",
      BV = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      mV = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function DV(VV) {
      let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const FV = Math.max(0, Math.floor(VV)),
        kV = Math.floor(FV % 1e3 / 100),
        iV = Math.floor(FV / 1e3),
        lV = iV % 60,
        fV = Math.floor(iV / 60),
        KV = fV % 60,
        yV = Math.floor(fV / 60),
        IV = VV => VV < 10 ? `0${VV}` : String(VV),
        dV = GV ? `.${kV}` : "";
      return yV > 0 ? `${yV}:${IV(KV)}:${IV(lV)}${dV}` : `${KV}:${IV(lV)}${dV}`
    }
    const CV = "skyblockDevQuests",
      UV = "none",
      JV = {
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
      EV = "Compressed Messy Stone",
      uV = {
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
      rV = ["Stone", "Diorite", "Andesite", "Granite"],
      ZV = new Set(rV),
      WV = (Object.keys(uV), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const vV = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function SV(VV, GV) {
      const FV = Math.floor(5 * VV / (2 * GV + 1));
      return Math.min(4, Math.max(0, FV))
    }
    var PV = FV(799);
    var HV = FV(13358);
    var nV = FV(65199),
      xV = FV(4327),
      sV = FV(27),
      NV = FV(13027);
    const zV = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      bV = 1e3;

    function hV(VV) {
      return Math.max(0, VV)
    }

    function QV(VV) {
      return 1 + .01 * hV(VV)
    }

    function VG(VV) {
      return 1 + .005 * hV(VV)
    }

    function GG(VV) {
      return 1 + .005 * hV(VV)
    }

    function FG(VV) {
      return .01 * hV(VV)
    }

    function kG(VV) {
      return 150 / (150 + hV(VV))
    }

    function iG(VV) {
      return 1 + .002 * hV(VV)
    }

    function lG(VV) {
      return Math.round(10 * VV) / 10
    }

    function fG(VV, GV) {
      switch (VV) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: lG(100 * (VG(GV) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: lG(100 * (QV(GV) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: lG(100 * (GG(GV) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: lG(100 * FG(GV))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: lG(100 * (1 - kG(GV)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: lG(100 * (iG(GV) - 1))
          }
      }
    }

    function KG(VV) {
      return "farming" === VV ? 200 : 100
    }

    function yG(VV, GV) {
      if (!Number.isSafeInteger(VV) || VV < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const FV = KG(GV),
        kV = VV => function(VV, GV) {
          return KG(VV) * GV * (GV + 1) / 2
        }(GV, VV);
      let iV = Math.min(bV, Math.floor((Math.sqrt(8 * VV / FV + 1) - 1) / 2));
      return iV < bV && kV(iV + 1) <= VV ? iV++ : kV(iV) > VV && iV--, {
        totalXp: VV,
        level: iV,
        xpIntoLevel: VV - kV(iV),
        xpForNextLevel: iV === bV ? null : FV * (iV + 1)
      }
    }
    const IG = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function dG(VV) {
      return IG.has(VV)
    }
    const XG = new Set(MV.ib);

    function MG(VV) {
      return XG.has(VV)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const LG = {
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
      jG = {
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
      RG = {
        ...jG,
        ...Object.fromEntries(Object.entries(WV).map((VV => {
          let [GV, FV] = VV;
          return [GV, 9 * jG[FV]]
        })))
      },
      eG = {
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
      gG = {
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
    const YG = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      wG = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function oG(VV) {
      return `rgb(${wG[VV].join(", ")})`
    }

    function OG(VV, GV, FV) {
      if (!FV) return VV(GV);
      const kV = {};
      for (const [iV, lV] of Object.entries(FV)) kV[iV] = "string" === typeof lV ? lV : VV(lV.translationKey);
      return VV(GV, kV)
    }
    class tG {
      constructor(VV, GV) {
        this.now = VV, this.getJournal = GV, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(VV) {
        const GV = qG(VV);
        if (GV) this.pending.push(VV);
        else {
          const GV = this.pending.findIndex(qG);
          this.pending.splice(-1 === GV ? this.pending.length : GV, 0, VV)
        }
        return (null === this.current || null !== this.followUp && !GV) && (this.advance(), !0)
      }
      setHeld(VV) {
        return this.held = VV, !VV && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      PX() {
        const VV = this.getJournal(),
          GV = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === GV ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === GV || void 0 === GV ? void 0 : GV.kind) && VV && VV.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === GV || void 0 === GV ? void 0 : GV.kind)) {
          const VV = this.findFollowUp(this.current);
          if ("step" !== (null === VV || void 0 === VV ? void 0 : VV.kind) || VV.questId !== GV.questId || VV.step.id !== GV.step.id) return this.showFollowUp(VV, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(VV, GV, FV) {
        var kV, iV, lV, fV;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, VV, FV);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, VV);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, VV, GV);
        const {
          questCompletionKind: KV,
          questCompletionNameKey: yV
        } = this.current, IV = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, dV = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, XV = "step" === (null === (kV = this.followUp) || void 0 === kV ? void 0 : kV.kind) ? this.followUp : null, MV = "explore" === (null === (iV = this.followUp) || void 0 === iV ? void 0 : iV.kind);
        let LV;
        return LV = MV ? VV("skyblockGame:questExploreTitle") : null !== XV ? "quest" === KV ? VV("skyblockGame:questNextQuestTitle", {
          quest: VV(XV.questNameKey)
        }) : VV("skyblockGame:questNextStepTitle") : VV("started" === KV ? "skyblockGame:questStartedTitle" : "quest" === KV ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? KV : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: LV,
          name: MV ? GV("skyblockGame:questExploreName") : null !== XV ? OG(GV, XV.step.nameKey, XV.step.nameParams) : OG(GV, yV, IV),
          description: MV ? GV("skyblockGame:questExploreDescription") : null === XV ? null : OG(GV, XV.step.descriptionKey, XV.step.descriptionParams),
          reward: null === this.followUp && dV > 0 ? GV("skyblockGame:questCoinRewardSuffix", {
            amount: dV.toLocaleString(FV)
          }) : null,
          iconItem: null !== (lV = null === XV || void 0 === XV ? void 0 : XV.step.questIconItem) && void 0 !== lV ? lV : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== XV && (null === (fV = this.getJournal()) || void 0 === fV ? void 0 : fV.trackedQuestId) === XV.questId ? XV.step.nameKey : null
        }
      }
      getSkillLevelView(VV, GV, FV) {
        let {
          skill: kV,
          beforeLevel: iV,
          level: lV
        } = VV;
        const fV = fG(kV, iV),
          KV = fG(kV, lV);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: GV(`skyblockGame:${kV}`),
          name: GV("skyblockGame:skillLevelUp", {
            to: lV.toLocaleString(FV)
          }),
          description: fV.percent === KV.percent ? null : GV(`${KV.translationKey}Change`, {
            before: fV.percent.toLocaleString(FV),
            after: KV.percent.toLocaleString(FV)
          }),
          reward: null,
          iconItem: YG[kV],
          accent: oG(kV),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(VV, GV) {
        let {
          landmarkNameKey: FV
        } = VV;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: GV("skyblockGame:landmarkDiscovered"),
          name: GV(FV),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(VV, GV, FV) {
        let {
          titleKey: kV,
          textKey: iV,
          params: lV = {},
          nameKeys: fV = {},
          iconItem: KV = null
        } = VV;
        const yV = {
          ...lV
        };
        for (const [IV, dV] of Object.entries(fV)) yV[IV] = GV(dV);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: GV(kV),
          name: FV(iV, yV),
          description: null,
          reward: null,
          iconItem: KV,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var VV;
        if (null !== this.followUp) return 5600;
        switch (null === (VV = this.current) || void 0 === VV ? void 0 : VV.questCompletionKind) {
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
      showFollowUp(VV, GV) {
        null === VV || this.held ? this.advance() : (this.followUp = VV, this.token++, this.shownAt = this.now(), this.expiresAt = null !== GV && void 0 !== GV ? GV : this.shownAt + this.durationMs())
      }
      findFollowUp(VV) {
        var GV;
        const FV = this.getJournal();
        if (!FV || this.hasPendingQuestPopup() || qG(VV)) return null;
        const kV = "started" === VV.questCompletionKind ? FV.active.some((GV => GV.id === VV.questCompletionQuestId)) : "quest" === VV.questCompletionKind ? FV.completed.some((GV => GV.id === VV.questCompletionQuestId)) : [...FV.active, ...FV.completed].some((GV => GV.id === VV.questCompletionQuestId && GV.subquests.some((GV => GV.id === VV.questCompletionStepId && "completed" === GV.status))));
        if (!kV) return null;
        if ("quest" === VV.questCompletionKind && 0 === FV.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const iV = FV.active.find((VV => VV.id === FV.trackedQuestId)),
          lV = null !== (GV = null === iV || void 0 === iV ? void 0 : iV.subquests.find((VV => "ready" === VV.status))) && void 0 !== GV ? GV : null === iV || void 0 === iV ? void 0 : iV.subquests.find((VV => "active" === VV.status));
        return lV ? {
          kind: "step",
          questId: iV.id,
          questNameKey: iV.nameKey,
          step: lV
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((VV => !qG(VV)))
      }
      advance() {
        var VV;
        this.current = this.held ? null : null !== (VV = this.pending.shift()) && void 0 !== VV ? VV : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function qG(VV) {
      return AG(VV.questCompletionKind)
    }

    function AG(VV) {
      return "skillLevel" === VV || "landmark" === VV || "npcNote" === VV
    }
    var TG = FV(65628),
      cG = FV(65687),
      pG = FV(65386),
      aG = FV(3986);
    const BG = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function mG(VV) {
      const GV = new aG.j(VV);
      return {
        radius: 45,
        squareness: 3,
        wobbles: BG.map((VV => {
          let {
            lobes: FV,
            amount: kV
          } = VV;
          return {
            lobes: FV[Math.floor(GV.next() * FV.length)],
            amount: kV[0] + GV.next() * (kV[1] - kV[0]),
            phase: 2 * GV.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function DG(VV) {
      let {
        radius: GV,
        squareness: FV,
        wobbles: kV,
        samples: iV
      } = VV;
      const lV = [];
      for (let fV = 0; fV < iV; fV++) {
        const VV = 2 * Math.PI * fV / iV,
          KV = Math.cos(VV),
          yV = Math.sin(VV),
          IV = GV * (Math.abs(KV) ** FV + Math.abs(yV) ** FV) ** (-1 / FV) * kV.reduce(((GV, FV) => {
            let {
              lobes: kV,
              amount: iV,
              phase: lV
            } = FV;
            return GV + iV * Math.sin(kV * VV + lV)
          }), 1);
        lV.push(`${(50+IV*KV).toFixed(2)} ${(50+IV*yV).toFixed(2)}`)
      }
      return `M${lV.join("L")}Z`
    }
    var CG = FV(4576);
    const UG = `${FV(6669).s}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class JG {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.jj = !1, this.mountCompass = VV => {
          var GV;
          if (null === (GV = this.stopLayout) || void 0 === GV || GV.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !VV || this.jj) return;
          const FV = VV.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: VV,
            track: FV,
            label: VV.querySelector(".SkyblockCompassLabel")
          }, FV.replaceChildren();
          for (let iV = 0; iV < 4; iV++) {
            const VV = document.createElement("span");
            VV.className = "SkyblockCompassCardinal", FV.appendChild(VV), this.cardinals.push(VV)
          }
          const kV = (0, pG.c)(UG, [VV], this.layout);
          this.stopLayout = () => {
            kV(), FV.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = VV => {
          this.terrain = this.jj ? null : VV, this.render(this.frame)
        }, this.mountMinimapSearchArea = VV => {
          this.mountSearchArea("minimap", VV)
        }, this.mountMapSearchArea = VV => {
          this.mountSearchArea("map", VV)
        }, this.mountPlayer = VV => {
          this.player = this.jj ? null : VV, this.render(this.frame)
        }, this.mountWaypoint = VV => {
          var GV, FV;
          if (null === (GV = this.stopWaypoint) || void 0 === GV || GV.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !VV || this.jj) return;
          const kV = VV.querySelector(".SkyblockQuestWaypointMarker");
          kV.replaceChildren((0, cG.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: VV,
            marker: kV,
            clip: VV.querySelector(".SkyblockQuestWaypointTextClip"),
            text: VV.querySelector(".SkyblockQuestWaypointText"),
            label: VV.querySelector(".SkyblockQuestWaypointLabel"),
            distance: VV.querySelector(".SkyblockQuestWaypointDistance"),
            hint: VV.querySelector(".SkyblockQuestWaypointHint")
          };
          const iV = () => {
              this.waypointMarkerSize = {
                width: kV.offsetWidth,
                height: kV.offsetHeight
              }, this.waypointInset = {
                x: kV.offsetWidth / 2 + 8,
                top: kV.offsetHeight + 8,
                bottom: 8
              }
            },
            lV = new ResizeObserver((() => {
              iV(), this.render(this.frame)
            }));
          lV.observe(kV, {
            box: "border-box"
          });
          const fV = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", fV), null === (FV = window.visualViewport) || void 0 === FV || FV.addEventListener("resize", fV), this.stopWaypoint = () => {
            var VV;
            lV.disconnect(), window.removeEventListener("resize", fV), null === (VV = window.visualViewport) || void 0 === VV || VV.removeEventListener("resize", fV)
          }, fV(), iV(), this.render(this.frame)
        }, this.mountWaypointOrigin = VV => {
          var GV;
          if (null === (GV = this.stopWaypointOrigin) || void 0 === GV || GV.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = VV && !this.jj ? Number(VV.dataset.notificationToken) : null, VV && !this.jj && !(0, CG.e)()) {
            const GV = {
              nameKey: VV.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = GV;
            const FV = () => {
                const FV = VV.getBoundingClientRect();
                GV.x = (FV.left + FV.width / 2) / window.innerWidth * 100, GV.y = (FV.top + FV.height / 2) / window.innerHeight * 100
              },
              kV = new ResizeObserver(FV);
            kV.observe(VV.parentElement), kV.observe(VV), window.addEventListener("resize", FV), this.stopWaypointOrigin = () => {
              kV.disconnect(), window.removeEventListener("resize", FV)
            }, FV()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const VV = this.compass.root,
            GV = getComputedStyle(VV),
            FV = getComputedStyle(document.documentElement),
            kV = parseFloat(FV.fontSize),
            iV = parseFloat(GV.getPropertyValue("--compass-icon-size")) * kV,
            lV = "1" === GV.getPropertyValue("--compass-fit-top").trim(),
            fV = lV ? 1 : 8,
            KV = Array.from(document.querySelectorAll(UG), (VV => {
              var GV;
              return (null !== (GV = VV.querySelector(".MiddleTextTop")) && void 0 !== GV ? GV : VV).getBoundingClientRect()
            })).filter((VV => VV.width > 0 && VV.height > 0));
          let yV = (parseFloat(FV.getPropertyValue("--notchTop")) || 0) + fV,
            IV = "";
          if (lV) {
            const GV = window.innerWidth / 2,
              FV = VV.getBoundingClientRect().height,
              lV = [yV, ...KV.map((VV => Math.max(yV, VV.bottom + fV)))].sort(((VV, GV) => VV - GV));
            for (const VV of lV) {
              let lV = GV - 8;
              for (const kV of KV) kV.bottom + fV <= VV || kV.top >= VV + FV + fV || (lV = Math.min(lV, kV.right <= GV ? GV - kV.right - 8 : kV.left - GV - 8));
              const dV = 2 * lV - iV;
              if (dV >= 16 * kV) {
                IV = `${dV}px`, yV = VV;
                break
              }
            }
          }
          VV.style.maxWidth !== IV && (VV.style.maxWidth = IV);
          const dV = VV.getBoundingClientRect(),
            XV = this.compassSize.trackHalfWidth;
          if (dV.width > 0) {
            const VV = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: VV.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * iV / VV.width
          }
          if (!IV)
            for (const MV of KV) MV.right > dV.left - 8 && MV.left < dV.right + 8 && (yV = Math.max(yV, MV.bottom + fV));
          VV.style.top = `${yV}px`, this.compassSize.trackHalfWidth !== XV && this.render(this.frame)
        }
      }
      mountSearchArea(VV, GV) {
        this.searchAreas[VV] = this.jj ? null : GV, this.render(this.frame)
      }
      render(VV) {
        if (this.jj) return;
        if (this.frame = VV, this.compass && (EG(this.compass.root, !VV), VV)) {
          const GV = this.compassSize.trackHalfWidth / 50;
          VV.compass.cardinals.forEach(((VV, FV) => {
            const kV = this.cardinals[FV];
            kV.textContent !== VV.name && (kV.textContent = VV.name), EG(kV, VV.hidden), kV.style.translate = VV.left * GV + "px"
          }));
          const FV = new Set;
          VV.compass.markers.forEach(((kV, iV) => {
            var lV;
            FV.add(kV.id);
            let fV = this.markers.get(kV.id);
            fV || (fV = document.createElement("span"), fV.className = "SkyblockCompassMarker", this.markers.set(kV.id, fV), this.compass.track.appendChild(fV)), fV.dataset.icon !== kV.icon && (fV.dataset.icon = kV.icon, fV.replaceChildren((0, cG.b)(kV.icon))), fV.style.color = null !== (lV = kV.colour) && void 0 !== lV ? lV : "", fV.style.translate = kV.left * GV + "px", fV.style.zIndex = String(VV.compass.markers.length - iV), fV.title !== kV.name && (fV.title = kV.name)
          }));
          for (const [VV, kV] of this.markers) FV.has(VV) || (kV.remove(), this.markers.delete(VV));
          this.compass.label.textContent !== VV.compass.label && (this.compass.label.textContent = VV.compass.label)
        }
        this.terrain && (EG(this.terrain, !(null !== VV && void 0 !== VV && VV.minimap)), null !== VV && void 0 !== VV && VV.minimap && (this.terrain.style.transform = VV.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", VV.minimap.iconRotation)));
        const GV = null === VV || void 0 === VV ? void 0 : VV.searchArea;
        for (const FV of [this.searchAreas.minimap, this.searchAreas.map])
          if (FV && (EG(FV, !GV), GV)) {
            if (this.searchAreaPath.seed !== GV.shapeSeed && (this.searchAreaPath = {
                seed: GV.shapeSeed,
                d: DG(mG(GV.shapeSeed))
              }), FV.dataset.shapeSeed !== GV.shapeSeed) {
              FV.dataset.shapeSeed = GV.shapeSeed;
              for (const VV of FV.querySelectorAll("path")) VV.setAttribute("d", this.searchAreaPath.d)
            }
            FV.style.left = `${GV.left}%`, FV.style.top = `${GV.top}%`, FV.style.width = `${GV.width}%`, FV.style.height = `${GV.height}%`
          } if (this.player && (EG(this.player, !(null !== VV && void 0 !== VV && VV.player) || VV.player.hidden), null !== VV && void 0 !== VV && VV.player && (this.player.style.left = `${VV.player.left}%`, this.player.style.top = `${VV.player.top}%`, this.player.style.setProperty("--map-player-rotation", VV.player.rotation))), this.waypoint) {
          const {
            root: GV,
            marker: FV,
            clip: kV,
            text: iV,
            label: lV,
            distance: fV,
            hint: KV
          } = this.waypoint, yV = !(null !== VV && void 0 !== VV && VV.waypoint) || null !== VV.waypoint.popupToken && VV.waypoint.popupToken !== this.waypointOriginToken;
          EG(GV, yV);
          let IV = 1;
          const dV = this.waypointLaunch;
          if (!yV && dV && VV.waypoint.nameKey === dV.nameKey) {
            const VV = performance.now();
            dV.startedAt ??= VV, IV = Math.min(1, Math.max(0, (VV - dV.startedAt - 450) / 1e3)), FV.style.opacity = String(Math.min(1, (VV - dV.startedAt) / 150)), 1 === IV && (this.waypointLaunch = null)
          } else FV.style.opacity = "", dV && null !== dV.startedAt && (this.waypointLaunch = null);
          if (GV.classList.toggle("Launching", IV < 1), null !== VV && void 0 !== VV && VV.waypoint) {
            const GV = this.waypointInset,
              yV = "quest_talk" === VV.waypoint.markerIcon ? function(VV, GV, FV) {
                if (!VV.text || null === VV.blockHeight || 0 === VV.nearness) return VV;
                const kV = VV.blockHeight / 100 * FV.height,
                  iV = -VV.nearness * (uG * kV + GV.width / 2),
                  lV = VV.nearness * (rG * kV + GV.height / 2);
                return {
                  ...VV,
                  text: {
                    x: VV.text.x + iV / FV.width * 100,
                    y: VV.text.y + lV / FV.height * 100
                  }
                }
              }(VV.waypoint, this.waypointMarkerSize, this.viewport) : VV.waypoint,
              XV = (0, TG.c)(yV, GV, this.viewport),
              MV = IV * IV * (3 - 2 * IV),
              LV = IV < 1 ? dV.x + (XV.x - dV.x) * MV : XV.x,
              jV = IV < 1 ? dV.y + (XV.y - dV.y) * MV : XV.y;
            FV.style.translate = `${LV}vw ${jV}vh`, kV.style.clipPath = `inset(${GV.top}px ${GV.x}px ${GV.bottom}px)`, EG(iV, IV < 1 || !VV.waypoint.text), iV.style.opacity = String(1 - VV.waypoint.nearness), VV.waypoint.text && (iV.style.translate = `${VV.waypoint.text.x}vw ${VV.waypoint.text.y}vh`), lV.textContent !== VV.waypoint.name && (lV.textContent = VV.waypoint.name), this.markerIcon !== VV.waypoint.markerIcon && (this.markerIcon = VV.waypoint.markerIcon, FV.replaceChildren((0, cG.b)(this.markerIcon))), fV.textContent !== VV.waypoint.distance && (fV.textContent = VV.waypoint.distance), EG(KV, null === VV.waypoint.hint), null !== VV.waypoint.hint && KV.textContent !== VV.waypoint.hint && (KV.textContent = VV.waypoint.hint)
          }
        }
      }
      dispose() {
        var VV, GV;
        this.mountWaypointOrigin(null), this.render(null), null === (VV = this.stopLayout) || void 0 === VV || VV.call(this), this.stopLayout = null, null === (GV = this.stopWaypoint) || void 0 === GV || GV.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.jj = !0
      }
    }

    function EG(VV, GV) {
      VV.hidden !== GV && (VV.hidden = GV)
    }
    const uG = .55,
      rG = .6;
    var ZG = FV(65848);
    const WG = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class vG {
      constructor(VV, GV, FV, kV) {
        this.map = VV, this.quests = GV, this.compass = FV, this.display = new JG, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.jj = !1, this.snapshot = null, this.texts = new Map, this.translate = kV
      }
      setTranslator(VV, GV) {
        this.translate = VV, this.locale = GV, this.metresFormat = new Intl.NumberFormat(GV), this.texts.clear()
      }
      translateCached(VV, GV) {
        const FV = void 0 === GV ? VV : `${VV} ${GV}`;
        let kV = this.texts.get(FV);
        return void 0 === kV && (this.texts.size >= 500 && this.texts.clear(), kV = this.translate(VV, void 0 === GV ? void 0 : {
          distance: GV
        }), this.texts.set(FV, kV)), kV
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(VV, GV, FV) {
        if (this.jj) return;
        if (!VV) return this.snapshot = null, void this.display.render(null);
        const kV = this.map.getSnapshot().map,
          iV = FV.cameraHeading,
          fV = {
            ...this.display.compassSize,
            tanHalfFovX: FV.tanHalfFovX,
            pitch: FV.cameraPitch
          },
          KV = [];
        if (kV)
          for (const lV of this.compass.frame(VV, iV, GV)) {
            const VV = jV(lV.offset, fV);
            null !== VV && KV.push({
              ...lV,
              left: VV
            })
          }
        const yV = function(VV, GV) {
            const FV = [],
              kV = VV => "quest" === VV.kind ? VV.distance - 1 : VV.distance,
              iV = [...VV].sort(((VV, GV) => kV(VV) - kV(GV) || VV.id.localeCompare(GV.id)));
            for (const lV of iV) {
              let VV = !1;
              if ("quest" !== lV.kind)
                for (const kV of FV)
                  if (Math.abs(kV.left - lV.left) < GV) {
                    VV = !0;
                    break
                  } VV || FV.push(lV)
            }
            return FV
          }(KV, this.display.compassSpacing),
          IV = function(VV) {
            let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              FV = null;
            for (const kV of VV) Math.abs(kV.offset) <= GV && (!FV || kV.distance < FV.distance || kV.distance === FV.distance && Math.abs(kV.offset) < Math.abs(FV.offset)) && (FV = kV);
            return FV
          }(yV),
          dV = VV => {
            var GV;
            return null !== (GV = VV.displayName) && void 0 !== GV ? GV : this.translateCached(VV.nameKey)
          },
          XV = {
            compass: {
              markers: yV.map((VV => ({
                id: VV.id,
                icon: VV.icon,
                colour: VV.colour,
                name: dV(VV),
                left: VV.left
              }))),
              cardinals: ZG.c.map((VV => {
                let {
                  name: GV,
                  bearing: FV
                } = VV;
                const kV = jV(MV.b.computeShortestRotation(iV, FV), fV);
                return {
                  name: GV,
                  left: null !== kV && void 0 !== kV ? kV : 0,
                  hidden: null === kV
                }
              })),
              label: IV ? `${dV(IV)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",OV(IV.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== kV && void 0 !== kV && kV.background) {
          const GV = VV[0] - kV.mapOrigin[0],
            FV = VV[2] - kV.mapOrigin[2],
            {
              rotation: fV,
              transform: KV
            } = (0, lV.f)(GV, FV, iV, kV.background.bounds);
          XV.minimap = {
            transform: KV,
            iconRotation: -fV + "rad"
          };
          const [yV, IV] = (0, lV.e)(GV, FV, kV.background.bounds);
          XV.player = {
            left: yV,
            top: IV,
            hidden: yV < 0 || IV < 0 || yV > 100 || IV > 100,
            rotation: -fV + "rad"
          }
        }
        const {
          waypoint: LV
        } = this.quests.getSnapshot();
        if ("search" === (null === LV || void 0 === LV ? void 0 : LV.questMarkerIcon) && null !== kV && void 0 !== kV && kV.background) {
          const {
            bounds: VV
          } = kV.background, [GV, FV] = (0, lV.e)(LV.position[0] - kV.mapOrigin[0], LV.position[2] - kV.mapOrigin[2], VV);
          XV.searchArea = {
            left: GV,
            top: FV,
            width: 6400 / (VV.mapMaxX - VV.mapMinX),
            height: 6400 / (VV.mapMaxZ - VV.mapMinZ),
            shapeSeed: LV.nameKey
          }
        }
        const RV = this.quests.getNotificationSnapshot(),
          eV = "completion" === (null === RV || void 0 === RV ? void 0 : RV.phase) && !AG(RV.kind);
        if (LV && !eV) {
          const GV = Math.hypot(...LV.position.map(((GV, FV) => GV - VV[FV]))),
            kV = Math.round(GV),
            iV = "talk" === LV.questMarkerIcon ? Math.min(1, Math.max(0, (10 - GV) / 5)) : 0,
            lV = FV.projectWorldPosToViewport(LV.position),
            fV = lV && FV.projectWorldPosToViewport([LV.position[0], LV.position[1] - 1, LV.position[2]]);
          XV.waypoint = {
            ...FV.projectWorldPosToScreenPos(LV.position),
            text: lV,
            nearness: iV * iV * (3 - 2 * iV),
            blockHeight: lV && fV ? fV.y - lV.y : null,
            name: this.translateCached(LV.nameKey),
            nameKey: LV.nameKey,
            markerIcon: LV.questMarkerIcon ? WG[LV.questMarkerIcon] : "quest",
            popupToken: (null === RV || void 0 === RV ? void 0 : RV.waypointNameKey) === LV.nameKey ? RV.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(kV)),
            hint: "search" === LV.questMarkerIcon && Math.hypot(LV.position[0] - VV[0], LV.position[2] - VV[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = XV, this.display.render(XV)
      }
      dispose() {
        this.jj = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const SG = "skyblockSkillsView";
    class PG extends IV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          FV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV => VV,
          kV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          iV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV => VV;
        super(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = GV, this.translate = FV, this.locale = kV, this.itemName = iV, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = VV => {
          this.selected = VV, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(VV, GV, FV) {
        this.translate = VV, GV !== this.locale && (this.numberFormat = new Intl.NumberFormat(GV)), this.locale = GV, this.itemName = FV, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(VV) {
        let GV = this.skillText.get(VV);
        return GV || (GV = {
          label: this.translate(`skyblockGame:${VV}`),
          description: this.translate(`skyblockGame:${VV}Description`)
        }, this.skillText.set(VV, GV)), GV
      }
      sources(VV) {
        if ("mining" === VV || "fishing" === VV) return this.buildSources(VV);
        let GV = this.sourceText.get(VV);
        return GV || (GV = this.buildSources(VV), this.sourceText.set(VV, GV)), GV
      }
      buildSources(VV) {
        const GV = this.translate;
        return "exploration" === VV ? [GV("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), GV("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === VV ? [GV("skyblockGame:logSource", {
          xp: this.number(LG["Maple Log"])
        })] : "combat" === VV ? [GV("skyblockGame:creatureKillSource"), GV("skyblockGame:noEnvironmentalXp")] : "farming" === VV ? [GV("skyblockGame:cropSource", {
          xp: this.number(eG["Wheat|FreshlyGrown"])
        }), GV("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), GV("skyblockGame:noYoungCropXp")] : Object.entries("mining" === VV ? RG : gG).map((VV => {
          let [FV, kV] = VV;
          return GV("skyblockGame:itemXpSource", {
            item: this.itemName(FV),
            xp: this.number(kV)
          })
        }))
      }
      number(VV) {
        return this.numberFormat.format(VV)
      }
      benefit(VV, GV) {
        const FV = fG(VV, GV);
        return this.translate(FV.translationKey, {
          bonus: this.number(FV.percent)
        })
      }
      WX(VV) {
        if (!this.jj) {
          if ("snapshot" === VV.kind) this.progress = VV.progress, this.pending.clear(), this.recent = null;
          else if ("award" === VV.kind && this.progress) {
            const {
              award: GV
            } = VV;
            this.progress = {
              ...this.progress,
              [GV.skill]: GV.after
            };
            for (const [VV, kV] of this.pending) kV.skill === GV.skill && this.pending.delete(VV);
            const FV = GV.after.level > GV.before.level;
            this.recordGain(GV.skill, GV.amount, FV ? ++this.nextLevelUpToken : null), FV && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: GV.skill,
              beforeLevel: GV.before.level,
              level: GV.after.level
            })
          } else {
            if ("rejectBlock" === VV.kind) return void this.rejectBlock(VV.position);
            if ("open" === VV.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(VV, GV, FV) {
        if (!this.progress || this.jj || FV) return;
        const kV = function(VV, GV) {
          const FV = VV.split("|")[0];
          return "Air" === GV || GV === `Barkless ${VV}` ? Object.hasOwn(LG, FV) ? {
            skill: "foraging",
            amount: LG[FV]
          } : "Air" !== GV ? null : Object.hasOwn(RG, VV) ? {
            skill: "mining",
            amount: RG[VV]
          } : dG(VV) ? {
            skill: "farming",
            amount: 10
          } : MG(VV) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(eG, VV) ? {
            skill: "farming",
            amount: eG[VV]
          } : Object.hasOwn(uV, VV) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(GV, "Air");
        if (!kV) return;
        const iV = VV.join(",");
        if (this.pending.has(iV)) return;
        const lV = this.predictedProgress(kV.skill).totalXp + kV.amount;
        Number.isSafeInteger(lV) && (this.pending.set(iV, {
          ...kV,
          expires: this.now() + 2e3
        }), this.recordGain(kV.skill, 0), this.emit())
      }
      rejectBlock(VV) {
        this.pending.delete(VV.join(",")) && this.emit()
      }
      PX() {
        if (this.jj) return;
        let VV = !1;
        for (const [GV, FV] of this.pending) FV.expires <= this.now() && (this.pending.delete(GV), VV = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, VV = !0), VV && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(VV, GV) {
        var FV, kV;
        let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const lV = (null === (FV = this.recent) || void 0 === FV ? void 0 : FV.skill) === VV && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          fV = (null === (kV = this.recent) || void 0 === kV ? void 0 : kV.skill) === VV && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: VV,
          confirmed: lV + GV,
          expires: this.now() + 3e3,
          levelUpToken: null !== iV && void 0 !== iV ? iV : fV
        }
      }
      pendingXp(VV) {
        let GV = 0;
        for (const FV of this.pending.values()) FV.skill === VV && (GV += FV.amount);
        return GV
      }
      predictedProgress(VV) {
        const GV = this.progress[VV],
          FV = this.pendingXp(VV);
        return FV ? yG(GV.totalXp + FV, VV) : GV
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var VV, GV, FV;
        const kV = this.progress ? zV.map((VV => {
            const GV = this.predictedProgress(VV);
            return {
              ...this.text(VV),
              icon: YG[VV],
              benefit: this.benefit(VV, GV.level),
              sources: this.sources(VV),
              id: VV,
              selected: VV === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(GV.level)
              }),
              xp: null === GV.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(GV.xpIntoLevel),
                target: this.number(GV.xpForNextLevel)
              }),
              percent: null === GV.xpForNextLevel ? 100 : Math.min(100, GV.xpIntoLevel / GV.xpForNextLevel * 100)
            }
          })) : [],
          iV = kV.find((VV => {
            var GV;
            return VV.id === (null === (GV = this.recent) || void 0 === GV ? void 0 : GV.skill)
          })),
          lV = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: kV,
          detail: null !== (VV = kV.find((VV => VV.selected))) && void 0 !== VV ? VV : null,
          overallLevel: this.progress ? zV.reduce(((VV, GV) => VV + this.predictedProgress(GV).level), 0) : null,
          hud: iV && lV > 0 ? {
            skill: iV,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(lV)
            }),
            levelUpToken: null !== (GV = null === (FV = this.recent) || void 0 === FV ? void 0 : FV.levelUpToken) && void 0 !== GV ? GV : null,
            colour: oG(iV.id)
          } : null
        }
      }
    }
    const HG = Math.max(1600, 600, 950) + 400,
      nG = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      xG = "skyblockQuestsView",
      sG = "skyblockQuestNotificationView";
    class NG extends IV {
      constructor(VV, GV, FV) {
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          KV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(VV, iV, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = GV, this.translate = FV, this.now = lV, this.locale = fV, this.publishNotification = KV, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var VV, GV;
          this.selected = null !== (VV = null === (GV = this.authoritative) || void 0 === GV ? void 0 : GV.trackedQuestId) && void 0 !== VV ? VV : null, this.show()
        }, this.select = VV => {
          this.selected = VV, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const VV = this.snapshot.detail;
          !this.jj && null !== VV && void 0 !== VV && VV.canTrack && (this.trackReplyDeadline = this.now() + kV.b, this.requestTracking(VV.id), this.emit())
        }, this.viewDialogue = () => {
          const VV = this.snapshot.detail;
          var GV;
          VV && (null === (GV = this.onViewDialogue) || void 0 === GV || GV.call(this, VV.id))
        }, this.notifications = new tG(lV, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var VV, GV;
        return null !== (VV = null === (GV = this.authoritative) || void 0 === GV ? void 0 : GV.trackedQuestId) && void 0 !== VV ? VV : null
      }
      notify(VV) {
        !this.jj && this.notifications.enqueue(VV) && this.emitNotification()
      }
      setNotificationsHeld(VV) {
        (this.notifications.setHeld(VV) || VV) && this.emitNotification()
      }
      PX() {
        var VV, GV;
        if (this.jj) return;
        this.notifications.PX() && this.emitNotification();
        let FV = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, FV = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, FV = !0);
        const kV = zG(this.authoritative);
        null !== kV && void 0 !== kV && null !== (VV = kV.questClock) && void 0 !== VV && VV.running && this.clockText(kV) !== (null === (GV = this.snapshot.tracked) || void 0 === GV ? void 0 : GV.clock) && (FV = !0), FV && this.emit()
      }
      setTranslator(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = VV, this.locale = GV, this.emitNotification(), this.emit()
      }
      WX(VV) {
        if (!this.jj)
          if ("completion" === VV.kind) this.notify(VV.questCompletion);
          else if ("landmark" === VV.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: VV.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === VV.kind) {
          var GV, FV, kV;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: VV.npcNoteTitleKey,
            textKey: VV.npcNoteTextKey,
            params: null !== (GV = VV.npcNoteParams) && void 0 !== GV ? GV : {},
            nameKeys: null !== (FV = VV.npcNoteNameKeys) && void 0 !== FV ? FV : {},
            iconItem: null !== (kV = VV.npcNoteIconItem) && void 0 !== kV ? kV : null
          })
        } else if ("open" === VV.kind) this.show();
        else if ("guidance" === VV.kind) this.waypoint = VV.waypoint, this.compassTarget = VV.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === VV.kind) {
          this.authoritative = VV.snapshot, this.notifications.PX() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const GV = this.trackedStepPulse;
          this.updateTrackedStepPulse(VV.snapshot), this.emit(), this.trackedStepPulse > GV && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.jj || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var VV;
        return null !== (VV = this.translateWithIcons) && void 0 !== VV ? VV : this.translate
      }
      clockText(VV) {
        const GV = VV.questClock;
        if (!GV) return null;
        const FV = GV.elapsedMs + (GV.running ? this.now() - this.receivedAt : 0);
        return void 0 === GV.countdownFromMs ? DV(FV, !1) : DV(1e3 * Math.ceil(Math.max(0, GV.countdownFromMs - FV) / 1e3), !1)
      }
      updateTrackedStepPulse(VV) {
        var GV, FV, kV;
        const iV = zG(VV);
        if (!iV) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const lV = VV => iV.subquests.filter((GV => VV(GV.status))).map((VV => VV.id)),
          fV = lV((VV => "completed" === VV || "skipped" === VV)),
          KV = lV((VV => "locked" !== VV)),
          yV = (null === (GV = this.trackedSteps) || void 0 === GV ? void 0 : GV.questId) === iV.id && iV.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (yV) {
          const VV = fV.filter((VV => !yV.finished.has(VV))),
            GV = lV((VV => "active" === VV || "ready" === VV)).filter((VV => !yV.unlocked.has(VV)));
          VV.length > 0 && this.trackedStepPulse++, (VV.length > 0 || GV.length > 0) && (this.trackedChange = {
            finished: new Set(VV),
            unlocked: new Set(GV),
            expiresAt: this.now() + HG
          })
        } else {
          var IV;
          this.trackedStepPulse = (null === (IV = this.trackedSteps) || void 0 === IV ? void 0 : IV.questId) === iV.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: iV.id,
          progress: iV.progress,
          finished: new Set([...null !== (FV = null === yV || void 0 === yV ? void 0 : yV.finished) && void 0 !== FV ? FV : [], ...fV]),
          unlocked: new Set([...null !== (kV = null === yV || void 0 === yV ? void 0 : yV.unlocked) && void 0 !== kV ? kV : [], ...KV])
        }
      }
      entry(VV, GV) {
        var FV, kV;
        const iV = VV.id === (null === (FV = this.authoritative) || void 0 === FV ? void 0 : FV.trackedQuestId),
          lV = null !== this.trackReplyDeadline,
          fV = this.questTextTranslator(),
          KV = VV.subquests.map((GV => {
            var FV, kV, lV, KV, yV, IV;
            const dV = null !== (FV = GV.handInNpcName) && void 0 !== FV ? FV : VV.giverName,
              XV = this.translate("skyblockGame:progress", {
                current: GV.progress.toLocaleString(this.locale),
                target: GV.target.toLocaleString(this.locale)
              }),
              MV = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: dV ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [GV.status],
              LV = "active" === GV.status || "ready" === GV.status;
            return {
              id: GV.id,
              name: OG(fV, GV.nameKey, GV.nameParams),
              description: OG(fV, GV.descriptionKey, GV.descriptionParams),
              progress: XV,
              status: GV.status,
              statusLabel: MV ? this.translate(MV, {
                npc: dV
              }) : XV,
              iconItem: LV && null !== (kV = GV.questIconItem) && void 0 !== kV ? kV : null,
              barPercent: "active" === GV.status && GV.showsProgressBar ? Math.min(100, 100 * GV.progress / GV.target) : null,
              justFinished: iV && null !== (lV = null === (KV = this.trackedChange) || void 0 === KV ? void 0 : KV.finished.has(GV.id)) && void 0 !== lV && lV,
              justUnlocked: iV && null !== (yV = null === (IV = this.trackedChange) || void 0 === IV ? void 0 : IV.unlocked.has(GV.id)) && void 0 !== yV && yV
            }
          }));
        return {
          id: VV.id,
          name: OG(fV, VV.nameKey, VV.nameParams),
          description: OG(fV, VV.descriptionKey, VV.descriptionParams),
          progress: GV ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: VV.progress.toLocaleString(this.locale),
            target: VV.target.toLocaleString(this.locale)
          }),
          completed: GV,
          tracked: iV,
          selected: VV.id === this.selected,
          canTrack: !GV && !iV && !lV,
          trackLabel: this.translate(iV ? "skyblockGame:trackingQuest" : lV ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== VV.id,
          subquests: KV,
          focusStep: null !== (kV = KV.find((VV => null !== VV.barPercent))) && void 0 !== kV ? kV : null,
          clock: this.clockText(VV)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var VV, GV, FV, kV, iV, lV, fV, KV, yV, IV;
        const dV = [...null !== (VV = null === (GV = this.authoritative) || void 0 === GV ? void 0 : GV.active) && void 0 !== VV ? VV : [], ...null !== (FV = null === (kV = this.authoritative) || void 0 === kV ? void 0 : kV.completed) && void 0 !== FV ? FV : []];
        var XV, MV, LV, jV;
        dV.some((VV => VV.id === this.selected)) || (this.selected = null !== (XV = null !== (MV = null === (LV = this.authoritative) || void 0 === LV ? void 0 : LV.trackedQuestId) && void 0 !== MV ? MV : null === (jV = dV[0]) || void 0 === jV ? void 0 : jV.id) && void 0 !== XV ? XV : null);
        const RV = null !== (iV = null === (lV = this.authoritative) || void 0 === lV ? void 0 : lV.active.map((VV => this.entry(VV, !1)))) && void 0 !== iV ? iV : [];
        RV.sort(((VV, GV) => Number(GV.tracked) - Number(VV.tracked)));
        const eV = null !== (fV = null === (KV = this.authoritative) || void 0 === KV ? void 0 : KV.completed.map((VV => this.entry(VV, !0)))) && void 0 !== fV ? fV : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: RV,
          completed: eV,
          completedExpanded: this.completedExpanded,
          detail: null !== (yV = [...RV, ...eV].find((VV => VV.selected))) && void 0 !== yV ? yV : null,
          tracked: null !== (IV = RV.find((VV => VV.tracked))) && void 0 !== IV ? IV : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function zG(VV) {
      var GV;
      return null !== (GV = null === VV || void 0 === VV ? void 0 : VV.active.find((GV => GV.id === VV.trackedQuestId))) && void 0 !== GV ? GV : null
    }
    const bG = "skyblockDungeonsView";
    class hG extends IV {
      constructor(VV, GV) {
        let FV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          kV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = GV, this.locale = FV, this.requestEnter = kV, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = VV => {
          this.selected = VV, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const VV = this.pickerEntry(),
            GV = null === VV || void 0 === VV ? void 0 : VV.difficulties[this.pageIndex];
          void 0 !== GV && null !== GV.unlockedBoss && (this.close(), this.requestEnter(VV.id, GV.difficulty))
        }
      }
      setTranslator(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = VV, this.locale = GV, this.emit()
      }
      WX(VV) {
        var GV, FV;
        if (!this.jj) return "open" === VV.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== VV.kind ? "snapshot" === VV.kind && (this.authoritative = VV.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (GV = null === (FV = this.pickerEntry()) || void 0 === FV ? void 0 : FV.difficulties.length) && void 0 !== GV ? GV : 1) - 1)), null === VV.snapshot && this.open ? this.close() : this.emit()) : this.choose(VV.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(VV) {
        var GV;
        const FV = null === (GV = this.authoritative) || void 0 === GV ? void 0 : GV.dungeons.find((GV => GV.id === VV));
        void 0 !== FV ? this.open && this.pickerDungeonId === VV || (this.pickerDungeonId = VV, this.pageIndex = Math.max(0, FV.difficulties.findLastIndex((VV => null !== VV.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${VV}`)
      }
      turnTo(VV) {
        var GV, FV;
        const kV = null !== (GV = null === (FV = this.pickerEntry()) || void 0 === FV ? void 0 : FV.difficulties.length) && void 0 !== GV ? GV : 0;
        VV < 0 || VV >= kV || VV === this.pageIndex || (this.pageIndex = VV, this.emit())
      }
      pickerEntry() {
        var VV, GV;
        return null !== (VV = null === (GV = this.authoritative) || void 0 === GV ? void 0 : GV.dungeons.find((VV => VV.id === this.pickerDungeonId))) && void 0 !== VV ? VV : null
      }
      difficulty(VV) {
        const GV = VV.completions > 0,
          FV = null === VV.bestMs ? null : DV(VV.bestMs);
        return {
          difficulty: VV.difficulty,
          label: this.translate(BV[VV.difficulty]),
          colour: mV[VV.difficulty],
          beaten: GV,
          bestTime: FV,
          completions: VV.completions,
          summary: GV ? [null === FV ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: FV
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: VV.completions.toLocaleString(this.locale)
          })].filter((VV => null !== VV)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(VV) {
        const GV = VV.difficulties.map((VV => this.difficulty(VV))),
          FV = GV.filter((VV => VV.beaten)).length;
        return {
          id: VV.id,
          name: this.translate(VV.nameKey),
          selected: VV.id === this.selected,
          beatenSummary: `${FV} / ${GV.length}`,
          difficulties: GV
        }
      }
      picker() {
        const VV = this.pickerEntry();
        if (null === VV || 0 === VV.difficulties.length) return null;
        const GV = VV.difficulties.map(((GV, FV) => {
          var kV, iV, lV, fV;
          const KV = GV.unlockedBoss,
            yV = null === KV ? this.lockedHint(VV, FV) : null;
          return {
            ...this.difficulty(GV),
            unlocked: null !== KV,
            bossName: null === KV ? null : this.translate(KV.bossNameKey),
            bossMobType: null !== (kV = null === KV || void 0 === KV ? void 0 : KV.bossMobType) && void 0 !== kV ? kV : null,
            bossMobVariation: null !== (iV = null === KV || void 0 === KV ? void 0 : KV.bossMobVariation) && void 0 !== iV ? iV : null,
            lockedHint: null !== (lV = null === yV || void 0 === yV ? void 0 : yV.text) && void 0 !== lV ? lV : null,
            lockedHintHighlight: null !== (fV = null === yV || void 0 === yV ? void 0 : yV.highlight) && void 0 !== fV ? fV : null,
            current: FV === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(VV.nameKey),
          pages: GV,
          page: GV[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < GV.length - 1
        }
      }
      lockedHint(VV, GV) {
        var FV, kV, iV;
        if (0 === GV && "number" === typeof VV.combatLevelLock) {
          const GV = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: VV.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: GV,
            colour: oG("combat"),
            icon: YG.combat
          })
        }
        const lV = null !== (FV = null === (kV = this.authoritative) || void 0 === kV ? void 0 : kV.dungeons) && void 0 !== FV ? FV : [],
          fV = GV > 0 ? VV : null !== (iV = lV[lV.indexOf(VV) - 1]) && void 0 !== iV ? iV : null,
          KV = GV > 0 ? VV.difficulties[GV - 1] : null === fV || void 0 === fV ? void 0 : fV.difficulties[0];
        if (null === fV || void 0 === KV) return null;
        const yV = this.translate(fV.nameKey);
        if (null === KV.unlockedBoss) return fV === VV ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, KV.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: yV
        }, KV.difficulty);
        const IV = this.translate(KV.unlockedBoss.bossNameKey);
        return fV === VV ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: IV
        }, KV.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: IV,
            dungeon: yV
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(VV, GV, FV) {
        return this.hintHighlighting(VV, GV, "difficulty", {
          name: this.translate(BV[FV]),
          colour: mV[FV],
          icon: null
        })
      }
      hintHighlighting(VV, GV, FV, kV) {
        let {
          name: iV,
          colour: lV,
          icon: fV
        } = kV;
        const KV = this.translate(VV, {
          ...GV,
          [FV]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(VV, {
            ...GV,
            [FV]: iV
          }),
          highlight: 2 === KV.length ? {
            before: KV[0],
            name: iV,
            after: KV[1],
            colour: lV,
            icon: fV
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var VV, GV, FV;
        const kV = null !== (VV = null === (GV = this.authoritative) || void 0 === GV ? void 0 : GV.dungeons) && void 0 !== VV ? VV : [];
        var iV, lV;
        kV.some((VV => VV.id === this.selected)) || (this.selected = null !== (iV = null === (lV = kV[0]) || void 0 === lV ? void 0 : lV.id) && void 0 !== iV ? iV : null);
        const fV = kV.map((VV => this.entry(VV)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: fV,
          detail: null !== (FV = fV.find((VV => VV.selected))) && void 0 !== FV ? FV : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const QG = ["mining", "farming", "foraging", "fishing", "combat"],
      VF = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      GF = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function FF() {
      for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
      return GV.map(((VV, GV) => ({
        amount: VV,
        coins: VF[GV],
        xp: GF[GV]
      })))
    }
    const kF = FF(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      iF = FF(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      lF = FF(50, 100, 250, 500, 1e3, 2500, 5e3),
      fF = FF(25, 50, 100, 250, 500, 1e3),
      KF = FF(10, 25, 50, 100, 250, 500, 1e3),
      yF = FF(1, 5, 10, 25, 50);

    function IF(VV, GV) {
      return {
        id: VV,
        category: "fishing",
        item: GV,
        drops: [GV],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF
      }
    }
    const dF = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: iF
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: lF
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: lF
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: fF
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: fF
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: iF
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: kF
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: kF
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: kF
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: lF
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: iF
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: iF
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: iF
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: lF
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: lF
      }, IF("wheatfish", "Wheatfish"), IF("darter", "Darter"), IF("sunset_minnow", "Sunset Minnow"), IF("root_flounder", "Root Flounder"), IF("greenfin_loach", "Greenfin Loach"), IF("red_strongfish", "Red Strongfish"), IF("green_strongfish", "Green Strongfish"), IF("boomerang_fish", "Boomerang Fish"), IF("seahorse", "Seahorse"), IF("spined_stickleback", "Spined Stickleback"), IF("moon_strongfish", "Moon Strongfish"), IF("boulder_bass", "Boulder Bass"), IF("grass_snapper", "Grass Snapper"), IF("crystal_wheatfish", "Crystalized Wheatfish", yF), IF("moonstone_pupfish", "Moonstone Pupfish", yF), IF("reedglass_minnow", "Reedglass Minnow"), IF("mangrove_herring", "Mangrove Herring"), IF("mudline_perch", "Mudline Perch"), IF("coastal_mullet", "Coastal Mullet"), IF("reef_sardine", "Reef Sardine"), IF("root_perch", "Root Perch"), IF("driftwood_catfish", "Driftwood Catfish"), IF("aether_minnow", "Aether Minnow"), IF("needlefish", "Tri-Pointed Needlefish"), IF("threadfin_bream", "Threadfin Bream"), IF("mudbelly_tilapia", "Mudbelly Tilapia"), IF("rotslab_eel", "Rotslab Eel"), IF("polarflash_electron", "Polarflash Electron"), IF("mireback_carp", "Mireback Carp"), IF("blackwater_bream", "Blackwater Bream"), IF("stone_grouper", "Stone Grouper"), IF("shadeback_ray", "Shadeback Ray"), IF("glacial_silverfish", "Glacial Silverfish"), IF("hatchetfish", "Hatchetfish"), IF("moonlit_boomerang", "Moonlit Boomerang Fish"), IF("murkborne_ray", "Murkborne Ray"), IF("bamboo_catfish", "Bamboo Catfish"), IF("mossback_arapaima", "Mossback Arapaima"), IF("murk_stingray", "Murk Stingray"), IF("channel_sawfish", "Channel Sawfish"), IF("boned_sturgeon", "Boned Sturgeon"), IF("oarfish", "Oarfish"), IF("snakehead", "Snakehead", yF), IF("eldertide_leviathan", "Eldertide Leviathan", yF), IF("pithead", "Pithead"), IF("electric_eel", "Electric Eel"), IF("shadow_darter", "Shadow Darter"), IF("abyss_carp", "Abyss Carp"), IF("nomai_moray", "Nomai Moray"), IF("silver_dragonfish", "Silver Dragonfish"), IF("giant_moray", "Giant Moray"), IF("coelacanth", "Coelacanth", yF), IF("frost_herring", "Frost Herring"), IF("permafrost_halibut", "Permafrost Halibut"), IF("glacial_lanternfish", "Glacial Lanternfish"), IF("frozen_grenadier", "Frozen Grenadier"), IF("blackfin_icefish", "Blackfin Icefish"), IF("moonfish", "Moonfish"), IF("alpha_strongfish", "Alpha Moon Strongfish"), IF("deep_lanternfish", "Deepwater Lanternfish", yF), IF("pearlescent_moonfish", "Pearlescent Moonfish", yF), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: iF
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: fF
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: fF
      }],
      XF = (new Map(dF.map((VV => [VV.id, VV]))), new Map),
      MF = new Map;
    for (const WK of dF) {
      for (const [VV, GV] of Object.entries(null !== (LF = WK.blocks) && void 0 !== LF ? LF : {})) {
        var LF;
        XF.set(VV, {
          collection: WK,
          amount: GV
        })
      }
      for (const VV of null !== (jF = WK.drops) && void 0 !== jF ? jF : []) {
        var jF;
        MF.set(VV, WK)
      }
    }

    function RF(VV, GV) {
      let FV = 0;
      for (; FV < VV.tiers.length && GV >= VV.tiers[FV].amount;) FV++;
      return FV
    }
    const eF = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function gF(VV) {
      return eF[VV - 1]
    }
    const YF = "skyblockCollectionsView";
    class wF extends IV {
      constructor(VV, GV) {
        let FV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          kV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV => VV;
        super(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = GV, this.locale = FV, this.itemName = kV, this.counts = null, this.category = "mining", this.selected = dF[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = VV => {
          this.category = VV, this.selected = this.inCategory(VV)[0].id, this.emit()
        }, this.select = VV => {
          this.selected = VV, this.emit()
        }
      }
      setTranslator(VV, GV, FV) {
        this.translate = VV, this.locale = GV, this.itemName = FV, this.emit()
      }
      WX(VV) {
        if (!this.jj)
          if ("collOpen" !== VV.kind) {
            (VV.collFull || null === this.counts) && (this.counts = new Map);
            for (const [GV, FV] of VV.collCounts) this.counts.set(GV, FV);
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
        var VV;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const GV = this.inCategory(this.category).map((VV => this.collectionView(VV))),
          FV = dF.reduce(((VV, GV) => VV + this.tierOf(GV)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: QG.map((VV => this.categoryView(VV))),
          collections: GV,
          detail: null !== (VV = GV.find((VV => VV.selected))) && void 0 !== VV ? VV : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(FV)
          })
        }
      }
      categoryView(VV) {
        const GV = this.inCategory(VV),
          FV = GV.reduce(((VV, GV) => VV + this.tierOf(GV)), 0),
          kV = GV.reduce(((VV, GV) => VV + GV.tiers.length), 0);
        return {
          id: VV,
          label: this.translate(`skyblockGame:${VV}`),
          icon: YG[VV],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(FV),
            target: this.number(kV)
          }),
          selected: VV === this.category
        }
      }
      collectionView(VV) {
        var GV, FV;
        const kV = null !== (GV = this.counts.get(VV.id)) && void 0 !== GV ? GV : 0,
          iV = RF(VV, kV),
          lV = null !== (FV = VV.tiers[iV]) && void 0 !== FV ? FV : null,
          fV = 0 === iV ? 0 : VV.tiers[iV - 1].amount;
        return {
          id: VV.id,
          name: this.itemName(VV.item),
          icon: VV.item,
          selected: VV.id === this.selected,
          locked: 0 === kV,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(kV)
          }),
          tier: 0 === iV ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(iV),
          percent: null === lV ? 100 : Math.min(100, (kV - fV) / (lV.amount - fV) * 100),
          progress: null === lV ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(kV),
            target: this.number(lV.amount)
          }),
          nextReward: null === lV ? null : this.reward(VV, lV.coins, lV.xp)
        }
      }
      reward(VV, GV, FV) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(GV),
          xp: this.number(FV),
          skill: this.translate(`skyblockGame:${VV.category}`)
        })
      }
      tierLabel(VV) {
        return this.translate("skyblockGame:collectionTier", {
          tier: gF(VV)
        })
      }
      tierOf(VV) {
        var GV;
        return RF(VV, null !== (GV = this.counts.get(VV.id)) && void 0 !== GV ? GV : 0)
      }
      inCategory(VV) {
        return dF.filter((GV => GV.category === VV))
      }
      number(VV) {
        return VV.toLocaleString(this.locale)
      }
    }
    const oF = "skyblockPortalTransitView",
      OF = "skyblockPortalArrival";
    class tF {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.wX = VV, this.storage = GV, this.now = FV, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      WX(VV) {
        const GV = {
          zoneNameKey: VV.transitZoneNameKey,
          variation: VV.transitZoneVariation,
          colour: VV.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(OF, GV), this.show("departure", GV.zoneNameKey, GV.colour, VV.transitDurationMs, VV.transitDurationMs + 1500, (() => {
          this.storage.removeItem(OF)
        }))
      }
      resumeArrival(VV) {
        const GV = this.storage.getItem(OF);
        this.storage.removeItem(OF), null === GV || GV.variation !== VV || this.now() - GV.departedAt > 3e4 || this.show("arrival", GV.zoneNameKey, GV.colour, 3200, 2e4)
      }
      finishArrival(VV) {
        var GV;
        "arrival" === (null === (GV = this.view) || void 0 === GV ? void 0 : GV.phase) && this.view.token === VV && (this.clearTimer(), this.view = null, this.wX(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(VV, GV, FV, kV, iV, lV) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: VV,
          zoneNameKey: GV,
          colour: FV,
          durationMs: kV
        }, this.wX(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.wX(null), null === lV || void 0 === lV || lV()
        }), iV)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const qF = "skyblockDailyRewardView",
      AF = "skyblockDailyRewardCoin";
    class TF {
      constructor(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          fV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          KV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          yV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.wX = VV, this.isBusy = GV, this.holdQuestPopups = FV, this.onHeldCoinsChanged = kV, this.onCoinLanded = iV, this.onStarted = lV, this.onFinished = fV, this.onItemLanded = KV, this.now = yV, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var VV, GV;
        return null !== (VV = null === (GV = this.playing) || void 0 === GV ? void 0 : GV.view) && void 0 !== VV ? VV : null
      }
      getHeldCoins() {
        var VV, GV;
        let FV = 0;
        for (const kV of this.held) FV += kV.coins;
        return FV - (null !== (VV = null === (GV = this.playing) || void 0 === GV ? void 0 : GV.released) && void 0 !== VV ? VV : 0)
      }
      WX(VV) {
        "dailyRewardClaimed" !== VV.kind ? (this.queue.push(VV), this.PX()) : this.held.push({
          coins: VV.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      PX() {
        const VV = this.now();
        if (null === this.playing) return this.releaseUnshown(VV), void this.startNext(VV);
        const GV = this.playing,
          FV = VV - GV.startedAt,
          kV = GV.view.flyingCoins,
          iV = function(VV, GV) {
            let FV = 0;
            for (; FV < GV && pF(FV, GV) <= VV;) FV++;
            return FV
          }(FV, kV);
        if (iV !== GV.landed) {
          for (let VV = iV - GV.landed > 2 ? iV - 1 : GV.landed; VV < iV; VV++) this.onCoinLanded(VV, kV);
          GV.landed = iV, GV.released = Math.round(GV.view.coins * iV / kV), this.onHeldCoinsChanged()
        }
        for (; GV.itemsLanded < GV.view.items.length && 2e3 + 160 * GV.itemsLanded + 630 <= FV;) this.onItemLanded(GV.itemsLanded), GV.itemsLanded++;
        FV >= GV.view.durationMs && (this.finish(), this.startNext(VV))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.wX(null)
      }
      startNext(VV) {
        if (0 === this.queue.length || this.isBusy()) return;
        const GV = this.queue.shift();
        this.token++;
        const FV = {
          token: this.token,
          day: GV.dailyRewardDay,
          coins: GV.dailyRewardCoins,
          items: GV.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: GV.dailyRewardDay === cV ? 24 : 14
        };
        this.playing = {
          view: FV,
          startedAt: VV,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.wX(FV), this.onStarted(FV)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.wX(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(VV) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const GV = this.held.length;
        this.held = this.held.filter((GV => VV - GV.receivedAt < 6e4)), this.held.length !== GV && this.onHeldCoinsChanged()
      }
    }

    function cF(VV, GV) {
      return 450 + 715 * VV / (GV - 1)
    }

    function pF(VV, GV) {
      return cF(VV, GV) + 650
    }
    const aF = "skyblockMailboxView";
    class BF {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.wX = VV, this.isBusy = GV, this.onStarted = FV, this.now = kV, this.waiting = [], this.playing = null, this.token = 0, this.itemName = VV => VV
      }
      getSnapshot() {
        var VV, GV;
        return null !== (VV = null === (GV = this.playing) || void 0 === GV ? void 0 : GV.view) && void 0 !== VV ? VV : null
      }
      setItemName(VV) {
        this.itemName = VV
      }
      WX(VV) {
        this.waiting.push(...VV.mailLetters), this.PX()
      }
      PX() {
        const VV = this.now();
        null !== this.playing && VV - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.wX(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(VV)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.wX(null)
      }
      start(VV) {
        const GV = this.waiting.slice(0, 3);
        this.token++;
        const FV = {
          token: this.token,
          letters: GV.map((VV => this.toView(VV))),
          more: this.waiting.length - GV.length,
          durationMs: 4500 + 700 * GV.length
        };
        this.waiting = [], this.playing = {
          view: FV,
          startedAt: VV
        }, this.wX(FV), this.onStarted(FV)
      }
      toView(VV) {
        return {
          coins: VV.mailCoins,
          items: VV.mailItems.map((VV => {
            var GV;
            return {
              itemName: VV.mailItemName,
              amount: VV.mailItemAmount,
              label: null !== (GV = VV.mailItemLabel) && void 0 !== GV ? GV : this.itemName(VV.mailItemName)
            }
          })),
          reasonKey: VV.mailReasonKey,
          reasonParams: VV.mailReasonParams
        }
      }
    }
    const mF = "skyblockQuestGraphView",
      DF = "skyblockDevQuestJump";

    function CF(VV) {
      if (0 === VV.length) return "";
      const GV = [`M ${VV[0].x} ${VV[0].y}`];
      for (let kV = 1; kV < VV.length - 1; kV++) {
        const FV = VV[kV + 1];
        GV.push(`Q ${VV[kV].x} ${VV[kV].y} ${(VV[kV].x+FV.x)/2} ${(VV[kV].y+FV.y)/2}`)
      }
      const FV = VV[VV.length - 1];
      return GV.push(`L ${FV.x} ${FV.y}`), GV.join(" ")
    }

    function UF(VV, GV) {
      return VV < GV ? `${VV}|${GV}` : `${GV}|${VV}`
    }
    class JF extends IV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          fV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          KV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(VV, FV, kV), this.translate = GV, this.requestJump = iV, this.requestArrive = lV, this.storage = fV, this.now = KV, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = VV => {
          VV !== this.hoveredId && (this.hoveredId = VV, this.emit())
        }, this.jump = VV => {
          this.close(), this.requestJump(VV)
        }
      }
      WX(VV) {
        if (!this.jj)
          if ("graph" !== VV.kind) {
            if ("jumping" === VV.kind) {
              const GV = {
                questId: VV.graphQuestId,
                variation: VV.graphVariation,
                completes: VV.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(DF, GV)
            }
          } else {
            const GV = ++this.graphCount;
            FV.e(166).then((() => FV(9560))).then((FV => {
              let {
                default: kV
              } = FV;
              this.jj || GV !== this.graphCount || (this.layout = function(VV, GV, FV) {
                var kV, iV;
                const lV = new VV.graphlib.Graph;
                lV.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), lV.setDefaultEdgeLabel((() => ({})));
                const fV = new Set;
                for (const dV of GV) fV.add(dV.graphQuestId), lV.setNode(dV.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const KV = FV.filter((VV => fV.has(VV.graphFromId) && fV.has(VV.graphToId) && VV.graphFromId !== VV.graphToId)),
                  yV = new Map;
                for (const dV of [...KV].sort(((VV, GV) => Number("awaits" === VV.graphEdgeKind) - Number("awaits" === GV.graphEdgeKind)))) {
                  const VV = UF(dV.graphFromId, dV.graphToId);
                  yV.has(VV) || (yV.set(VV, dV), lV.setEdge(dV.graphFromId, dV.graphToId))
                }
                VV.layout(lV);
                const IV = lV.graph();
                return {
                  width: Math.ceil(null !== (kV = IV.width) && void 0 !== kV ? kV : 0),
                  height: Math.ceil(null !== (iV = IV.height) && void 0 !== iV ? iV : 0),
                  nodes: GV.map((VV => {
                    var GV, FV;
                    const kV = lV.node(VV.graphQuestId);
                    return {
                      node: VV,
                      left: (null !== (GV = kV.x) && void 0 !== GV ? GV : 0) - 95,
                      top: (null !== (FV = kV.y) && void 0 !== FV ? FV : 0) - 26
                    }
                  })),
                  edges: KV.map((VV => {
                    var GV;
                    const FV = yV.get(UF(VV.graphFromId, VV.graphToId)),
                      kV = null !== (GV = lV.edge(FV.graphFromId, FV.graphToId).points) && void 0 !== GV ? GV : [];
                    return {
                      edge: VV,
                      key: `${VV.graphFromId}|${VV.graphToId}|${VV.graphEdgeKind}`,
                      path: CF(FV.graphFromId === VV.graphFromId ? kV : [...kV].reverse())
                    }
                  })),
                  plans: new Map(GV.map((VV => [VV.graphQuestId, new Set([VV.graphQuestId, ...VV.graphPlanIds])])))
                }
              }(kV, VV.graphNodes, VV.graphEdges), this.show())
            })).catch((VV => {
              console.error("The quest graph could not be laid out", VV)
            }))
          }
      }
      resumeJump(VV) {
        const GV = this.storage.getItem(DF);
        this.storage.removeItem(DF), null === GV || GV.variation !== VV || this.now() - GV.departedAt > 6e4 || this.requestArrive(GV.questId, GV.completes)
      }
      setTranslator(VV) {
        this.translate = VV, this.emit()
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
        var VV, GV;
        return null !== (VV = null === this.hoveredId || null === (GV = this.layout) || void 0 === GV ? void 0 : GV.plans.get(this.hoveredId)) && void 0 !== VV ? VV : new Set
      }
      buildSnapshot() {
        const VV = this.layout;
        if (null === VV) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const GV = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: VV.width,
          height: VV.height,
          nodes: VV.nodes.map((VV => {
            let {
              node: FV,
              left: kV,
              top: iV
            } = VV;
            return {
              id: FV.graphQuestId,
              name: this.translate(FV.graphNameKey),
              detail: null === FV.graphGiverName ? FV.graphZoneId : `${FV.graphGiverName} \xb7 ${FV.graphZoneId}`,
              state: FV.graphState,
              left: kV,
              top: iV,
              inPlan: GV.has(FV.graphQuestId),
              hovered: FV.graphQuestId === this.hoveredId
            }
          })),
          edges: VV.edges.map((VV => {
            let {
              edge: FV,
              key: kV,
              path: iV
            } = VV;
            return {
              key: kV,
              kind: FV.graphEdgeKind,
              path: iV,
              inPlan: GV.has(FV.graphFromId) && GV.has(FV.graphToId)
            }
          })),
          planning: GV.size > 0
        }
      }
    }
    var EF = FV(9946);
    const uF = 250,
      rF = 2150,
      ZF = -2.8,
      WF = 2.2,
      vF = -27,
      SF = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      PF = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      HF = Math.round(50 + 1e3 * (PF.delay + PF.period / 2)),
      nF = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      xF = Array.from({
        length: 26
      }, ((VV, GV) => {
        const FV = 2.39996 * GV,
          kV = .5 + .618034 * GV % 1 * .23,
          iV = GV % 3 !== 2;
        return {
          rune: iV ? nF[7 * GV % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(FV)*kV).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(FV)*kV).toFixed(3)})`,
            "--spin": 40 * (GV % 5 - 2) + "deg",
            "--size": (iV ? 1 + GV % 4 * .2 : .3 + GV % 2 * .15) + "rem",
            "--duration": `${(1.8+7*GV%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*GV%3).toFixed(2)}s`
          }
        }
      }));

    function sF(VV, GV) {
      return Array.from({
        length: 30 + 3 * VV + (GV ? 10 : 0)
      }, ((VV, GV) => {
        const FV = GV < 4,
          kV = FV ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          iV = FV ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          lV = FV ? 2.2 : .6 + Math.random(),
          fV = FV ? .3 : Math.random() < .5 ? .16 : .24,
          KV = FV ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": kV,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${iV.toFixed(2)}rem`,
          "--length": `${lV.toFixed(2)}rem`,
          "--width": `${fV}rem`,
          "--duration": `${Math.round(KV)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function NF(VV) {
      let {
        zeta: GV,
        period: FV
      } = VV;
      const kV = 2 * Math.PI / FV;
      return {
        w: kV,
        decay: GV * kV / Math.sqrt(1 - GV * GV)
      }
    }
    let zF = !1;

    function bF() {
      if (zF) return;
      zF = !0;
      const VV = document.createElement("style");
      VV.textContent = function() {
        const VV = NF(SF),
          GV = NF(PF),
          FV = GV => Math.exp(-VV.decay * GV) * Math.sin(VV.w * GV),
          kV = FV(Math.atan(VV.w / VV.decay) / VV.w),
          iV = .25,
          lV = 2.15,
          fV = Math.round(215),
          KV = [];
        for (let yV = 0; yV <= fV; yV++) {
          const VV = yV / fV * lV;
          let IV = Math.sin(Math.min(VV, iV) / iV * Math.PI / 2) ** 2,
            dV = 0,
            XV = 1,
            MV = 1 - .2 * IV,
            LV = 1;
          if (VV >= iV) {
            const fV = VV - iV,
              KV = Math.max(0, fV - .05);
            IV = Math.exp(-KV / .05), dV = FV(KV + SF.lead * (1 - Math.exp(-KV / SF.rush))) / kV;
            const yV = KV - PF.delay,
              jV = yV <= 0 ? 0 : 1 - Math.exp(-GV.decay * yV) * (Math.cos(GV.w * yV) + GV.decay / GV.w * Math.sin(GV.w * yV)),
              RV = Math.max(0, (VV - 1.77) / (lV - 1.77));
            XV = (1 + (PF.to - 1) * jV) * (1 + .08 * RV), MV = 1.1 + 1.5 * Math.exp(-fV / .07) + .3 * Math.exp(-(((1e3 * fV - HF) / 100) ** 2)) + .8 * RV, LV = 1 - RV ** 1.5
          }
          const jV = .15 * IV + ZF * dV,
            RV = -.1 * IV + WF * dV,
            eV = 3 * IV + vF * dV;
          KV.push(`${(yV/fV*100).toFixed(3)}% { opacity: ${LV.toFixed(3)}; transform: translate(${jV.toFixed(3)}rem, ${RV.toFixed(3)}rem) rotate(${eV.toFixed(2)}deg) scale(${XV.toFixed(3)}); filter: brightness(${MV.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${KV.join(" ")} }`
      }(), document.head.append(VV)
    }
    const hF = "skyblockForgeView",
      QF = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Vk extends IV {
      constructor(VV, GV, FV, iV, lV) {
        super(VV, FV, iV), this.translate = GV, this.requestForge = lV, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (VV, GV) => {
          var FV, kV;
          null !== this.forging || (null !== (FV = this.owned[(0, EF.m)(GV, VV)]) && void 0 !== FV ? FV : 0) <= 0 || (this.selected[VV] = this.selected[VV] === GV ? null : GV, this.status = null, null === (kV = this.onPartSelected) || void 0 === kV || kV.call(this), this.emit())
        }, this.forge = VV => {
          var GV, FV;
          const iV = this.selectedParts();
          if (null === iV || this.awaitingReply || null !== this.forging || !this.open) return;
          const lV = (0, EF.i)(iV);
          if (null === lV || lV.coalCost > this.coal) return;
          const fV = this.preview(lV),
            KV = null !== (GV = null === (FV = this.onForgeStarted) || void 0 === FV ? void 0 : FV.call(this, fV.tier, fV.named, VV)) && void 0 !== GV ? GV : () => {};
          if (this.dropArrival(), VV) {
            const VV = {
              id: ++this.forgeId,
              preview: fV,
              timers: [],
              stopSounds: KV,
              landed: !1,
              reply: null
            };
            VV.timers.push(setTimeout((() => {
              VV.landed = !0, null !== VV.reply && (this.apply(VV.reply), VV.reply = null, this.emit())
            }), uF), setTimeout((() => {
              this.finishForge(VV)
            }), rF)), this.forging = VV
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kV.b), this.emit(), this.requestForge(iV)
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        var GV;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === VV.forgeMessageKind) return this.dropForge(), this.apply(VV), this.status = null, this.show(), void(null === (GV = this.onOpened) || void 0 === GV || GV.call(this));
        const FV = this.forging;
        if (null !== FV && null !== VV.forgeRefusalKey) this.dropForge();
        else if (null !== FV && !FV.landed) return void(FV.reply = VV);
        this.apply(VV), this.emit()
      }
      apply(VV) {
        if (this.owned = VV.forgeOwnedParts, this.coal = VV.forgeCoalOwned, this.keepSelectionOwned("open" === VV.forgeMessageKind), null !== VV.forgeForgedSwordId) {
          var GV;
          const FV = (0, EF.i)(VV.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (GV = null === FV || void 0 === FV ? void 0 : FV.displayName) && void 0 !== GV ? GV : ""
            }
          }
        } else null !== VV.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: VV.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(VV) {
        this.translate = VV, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(VV) {
        var GV;
        this.forging = null;
        const FV = this.selectedParts(),
          kV = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: VV.id,
          sameSword: null !== FV && (null === (GV = (0, EF.i)(FV)) || void 0 === GV ? void 0 : GV.displayName) === VV.preview.name,
          timer: kV
        }, this.emit()
      }
      dropForge() {
        const VV = this.forging;
        if (null !== VV) {
          this.forging = null;
          for (const GV of VV.timers) clearTimeout(GV);
          VV.stopSounds(), null !== VV.reply && this.apply(VV.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var VV, GV, FV;
        const kV = this.selectedParts(),
          iV = null === kV ? null : (0, EF.i)(kV),
          lV = null !== (VV = null === (GV = this.forging) || void 0 === GV ? void 0 : GV.preview) && void 0 !== VV ? VV : null === iV ? null : this.preview(iV);
        return {
          enabled: this.received,
          open: this.open,
          slots: EF.f.map((VV => ({
            kind: VV,
            label: this.translate(QF[VV]),
            parts: this.partsFor(VV)
          }))),
          coalOwned: this.coal,
          preview: lV,
          unformedSword: EF.e[null !== (FV = this.selected.Blade) && void 0 !== FV ? FV : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((VV => VV > 0)),
          canForge: null !== lV && !lV.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(VV) {
        return {
          name: VV.displayName,
          lore: VV.lore,
          baseSword: VV.baseSword,
          enchantmentTier: VV.enchantmentTier,
          tier: Number(VV.enchantmentTier.slice(-1)),
          named: VV.named,
          stats: this.stats(VV),
          effects: VV.effects,
          coalCost: VV.coalCost,
          coalShort: null === this.forging && VV.coalCost > this.coal
        }
      }
      partsFor(VV) {
        const GV = [];
        for (const kV of EF.c) {
          var FV;
          const iV = (0, EF.m)(kV, VV),
            lV = null !== (FV = this.owned[iV]) && void 0 !== FV ? FV : 0;
          lV > 0 && GV.push({
            material: kV,
            itemName: iV,
            owned: lV,
            selected: this.selected[VV] === kV,
            placeholder: !1
          })
        }
        if (0 === GV.length) {
          const FV = EF.c[0];
          GV.push({
            material: FV,
            itemName: (0, EF.m)(FV, VV),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return GV
      }
      stats(VV) {
        const GV = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${VV.powerMultiplier.toFixed(2)}`,
          better: VV.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${VV.damageMultiplier.toFixed(2)}`,
          better: VV.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/VV.cooldownMultiplier).toFixed(2)}`,
          better: VV.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${VV.knockbackMultiplier.toFixed(2)}`,
          better: VV.knockbackMultiplier > 1
        }];
        return VV.reachBonus > 0 && GV.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${VV.reachBonus.toFixed(1)}`,
          better: !0
        }), VV.damageReduction > 0 && GV.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*VV.damageReduction)}%`,
          better: !0
        }), GV
      }
      selectedParts() {
        const {
          Blade: VV,
          Guard: GV,
          Handle: FV
        } = this.selected;
        return null === VV || null === GV || null === FV ? null : {
          blade: VV,
          guard: GV,
          handle: FV
        }
      }
      keepSelectionOwned(VV) {
        for (const FV of EF.f) {
          var GV;
          const kV = this.selected[FV];
          if (null !== kV && (null !== (GV = this.owned[(0, EF.m)(kV, FV)]) && void 0 !== GV ? GV : 0) > 0) continue;
          if (!VV) {
            this.selected[FV] = null;
            continue
          }
          const iV = [...EF.c].reverse().find((VV => {
            var GV;
            return (null !== (GV = this.owned[(0, EF.m)(VV, FV)]) && void 0 !== GV ? GV : 0) > 0
          }));
          this.selected[FV] = null !== iV && void 0 !== iV ? iV : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Gk = "skyblockSmugglerView",
      Fk = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class kk extends IV {
      constructor(VV, GV, FV, iV, lV) {
        super(VV, FV, iV), this.translate = GV, this.requestBuy = lV, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = VV => VV, this.onBought = null, this.buy = VV => {
          const GV = this.deals[VV];
          void 0 !== GV && !this.awaitingReply && this.open && !this.soldOut.has(VV) && this.canAfford(GV) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kV.b), this.emit(), this.requestBuy(this.day, VV))
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        if (this.received = !0, this.day = VV.smugglerDay, this.deals = VV.smugglerDeals, this.rivets = VV.smugglerRivetsOwned, this.crests = VV.smugglerCrestsOwned, this.soldOut = new Set(VV.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + VV.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === VV.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = VV.smugglerBoughtSlot, null !== VV.smugglerBoughtSlot) {
          var GV, FV;
          const kV = this.deals[VV.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === kV ? "" : this.dealName(kV),
              amount: String(null !== (GV = null === kV || void 0 === kV ? void 0 : kV.smugglerDealAmount) && void 0 !== GV ? GV : 0)
            }
          }, this.boughtCount++, null === (FV = this.onBought) || void 0 === FV || FV.call(this)
        } else null !== VV.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: VV.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(VV, GV, FV) {
        this.translate = VV, void 0 !== FV && (this.itemName = FV), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(VV) {
        if (null !== VV.smugglerDealUniqueName) return VV.smugglerDealUniqueName;
        const GV = Fk[VV.smugglerDealItem];
        return void 0 === GV ? this.itemName(VV.smugglerDealItem) : this.translate(GV)
      }
      canAfford(VV) {
        return VV.smugglerDealRivets <= this.rivets && VV.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((VV, GV) => ({
            slot: GV,
            itemName: VV.smugglerDealItem,
            displayName: this.dealName(VV),
            enchantmentTier: VV.smugglerDealEnchantmentTier,
            amount: VV.smugglerDealAmount,
            rivets: VV.smugglerDealRivets,
            crests: VV.smugglerDealCrests,
            soldOut: this.soldOut.has(GV),
            justBought: this.boughtSlot === GV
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
    const ik = "skyblockPassageView",
      lk = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function fk(VV, GV) {
      return VV(lk[GV])
    }

    function Kk(VV, GV, FV, kV) {
      const iV = Math.ceil((FV - kV) / 864e5),
        lV = fk(VV, GV);
      return iV > 1 ? VV("skyblockGame:passageNextDays", {
        phase: lV,
        days: String(iV)
      }) : VV("skyblockGame:passageNextSoon", {
        phase: lV
      })
    }
    class yk extends IV {
      constructor(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(VV, FV, kV), this.translate = GV, this.now = iV, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = VV => VV, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        this.message = VV, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(VV, GV, FV) {
        this.translate = VV, void 0 !== FV && (this.itemName = FV), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(VV) {
        return {
          itemName: VV.passageFish,
          displayName: this.itemName(VV.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(VV.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const VV = this.message;
        return null === VV ? {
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
          phase: VV.passagePhase,
          phaseName: fk(this.translate, VV.passagePhase),
          visitors: VV.passageVisitors.map((VV => this.describe(VV))),
          resting: this.describe(VV.passageResting),
          nextPhase: VV.passageNextPhase,
          next: Kk(this.translate, VV.passageNextPhase, VV.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Ik = "skyblockKeepersChairView";
    class dk extends IV {
      constructor(VV, GV, FV, iV, lV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(VV, FV, iV), this.translate = GV, this.requestAim = lV, this.now = fV, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = VV => VV, this.aim = VV => {
          !this.awaitingReply && this.open && this.atChair && VV !== this.favoured && (null === VV || this.islands.some((GV => GV.keepersChairIslandId === VV && GV.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kV.b), this.emit(), this.requestAim(VV))
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        var GV, FV;
        this.received = !0;
        const kV = this.favoured,
          iV = this.atChair;
        var lV;
        return this.islands = VV.keepersChairIslands, this.favoured = VV.keepersChairFavoured, this.passage = null !== (GV = VV.keepersChairPassage) && void 0 !== GV ? GV : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (FV = VV.keepersChairAtChair) || void 0 === FV || FV, "place" === VV.keepersChairMessageKind ? (!iV && this.atChair && "refused" === (null === (lV = this.status) || void 0 === lV ? void 0 : lV.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === VV.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== VV.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: VV.keepersChairRefusalKey,
          island: null
        } : this.favoured !== kV && (this.status = null === this.favoured ? {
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
      receivePassage(VV) {
        this.received && (this.passage = VV, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(VV, GV, FV) {
        this.translate = VV, void 0 !== FV && (this.itemName = FV), this.emit()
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
      islandName(VV) {
        const GV = this.islands.find((GV => GV.keepersChairIslandId === VV));
        return void 0 === GV ? VV : this.translate(GV.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const VV = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          GV = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((VV => {
            const GV = VV.keepersChairFeaturedFish;
            return {
              id: VV.keepersChairIslandId,
              name: this.translate(VV.keepersChairIslandNameKey),
              relit: VV.keepersChairIslandRelit,
              featuredFish: null === GV ? null : {
                itemName: GV,
                displayName: this.itemName(GV)
              },
              favoured: VV.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === VV ? null : {
            tone: VV.tone,
            text: this.translate(VV.key, null === VV.island ? void 0 : {
              island: this.islandName(VV.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === GV ? null : {
            phase: GV.keepersChairPassagePhase,
            phaseName: fk(this.translate, GV.keepersChairPassagePhase),
            nextPhase: GV.keepersChairPassageNextPhase,
            next: Kk(this.translate, GV.keepersChairPassageNextPhase, GV.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Xk = "skyblockReachLogView",
      Mk = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Lk = "Caught Fish",
      jk = [1, 2, 4];

    function Rk(VV, GV) {
      return VV.map((VV => ({
        ...VV,
        reachLogPageFish: VV.reachLogPageFish.map((VV => ({
          ...VV,
          reachLogFishFresh: GV(VV)
        })))
      })))
    }
    class ek extends IV {
      constructor(VV, GV, FV, iV, lV) {
        super(VV, FV, iV), this.translate = GV, this.requestOpen = lV, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = VV => VV, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kV.b), this.emit(), this.requestOpen()))
        }, this.selectPage = VV => {
          this.pages.some((GV => GV.reachLogIslandId === VV)) && (this.selected = VV, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        if (this.received = !0, "status" === VV.reachLogMessageKind) return !0 === VV.reachLogNews && this.markNews(), this.serverFresh = VV.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const GV = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== VV.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Rk(VV.reachLogPages, (VV => VV.reachLogFishFresh || this.heldFresh.has(VV.reachLogFishItem))), this.letGoShown = VV.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, GV) this.showPages();
          else {
            for (const VV of this.pages)
              for (const GV of VV.reachLogPageFish) GV.reachLogFishFresh && this.heldFresh.add(GV.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(VV, GV, FV) {
        this.translate = VV, this.pageViews = null, void 0 !== FV && (this.itemName = FV), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Rk(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var VV, GV, FV, kV;
        const iV = this.pages.find((VV => VV.reachLogPageFish.some((VV => VV.reachLogFishFresh))));
        if (void 0 !== iV) return iV.reachLogIslandId;
        if (null !== this.selected && this.pages.some((VV => VV.reachLogIslandId === this.selected))) return this.selected;
        return null !== (VV = null !== (GV = null === (FV = this.pages.filter((VV => VV.reachLogIslandAwake)).at(-1)) || void 0 === FV ? void 0 : FV.reachLogIslandId) && void 0 !== GV ? GV : null === (kV = this.pages[0]) || void 0 === kV ? void 0 : kV.reachLogIslandId) && void 0 !== VV ? VV : null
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
        return this.pages.map((VV => {
          var GV;
          return {
            id: VV.reachLogIslandId,
            name: this.translate(VV.reachLogIslandNameKey),
            awake: VV.reachLogIslandAwake,
            gold: VV.reachLogPageGold,
            caught: VV.reachLogPageFish.filter((VV => VV.reachLogFishCaught && !VV.reachLogFishVisitor)).length,
            total: VV.reachLogPageFish.filter((VV => !VV.reachLogFishVisitor)).length,
            fish: VV.reachLogPageFish.map((VV => {
              const GV = VV.reachLogFishBestKg;
              return {
                itemName: VV.reachLogFishItem,
                name: VV.reachLogFishCaught ? this.itemName(VV.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: VV.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / VV.reachLogFishChance))
                }),
                best: VV.reachLogFishCaught ? null === GV ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: GV.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: VV.reachLogFishMarks,
                ribbons: jk.map((GV => 0 !== (VV.reachLogFishRibbons & GV))),
                glimmer: 0 !== (8 & VV.reachLogFishRibbons),
                halo: 0 !== (32 & VV.reachLogFishRibbons),
                fresh: VV.reachLogFishFresh,
                visitor: VV.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (GV = VV.reachLogPageReturner) && void 0 !== GV ? GV : null)
          }
        }))
      }
      buildReturner(VV) {
        return null === VV ? null : {
          itemName: VV.reachLogReturnerFishItem,
          line: this.translate(VV.reachLogReturnerLineKey, {
            name: this.translate(VV.reachLogReturnerNameKey),
            trinket: this.translate(VV.reachLogReturnerTrinketKey)
          }),
          back: VV.reachLogReturnerBack
        }
      }
      receivePassagePhase(VV) {
        null !== this.passagePhase && this.passagePhase !== VV && (this.pagesCurrent = !1), this.passagePhase = VV
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const gk = "skyblockLampLightView";
    class Yk {
      constructor(VV, GV, FV) {
        this.wX = VV, this.translate = GV, this.requestCommand = FV, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.jj = !1, this.getSnapshot = () => this.snapshot, this.setRelease = VV => {
          VV ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = VV => {
          this.send("buy", VV)
        }, this.socket = VV => {
          this.send("socket", null !== VV && void 0 !== VV ? VV : UV)
        }, this.wearTint = VV => {
          this.send("tint", null !== VV && void 0 !== VV ? VV : UV)
        }, this.setSituation = VV => {
          this.situation = VV, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        if (this.message = VV, null !== VV.lampLightShop && (this.shop = VV.lampLightShop), "open" === VV.lampLightKind && (this.refusalKey = null), "reply" === VV.lampLightKind) {
          var GV, FV;
          const lV = VV.lampLightReplyTag,
            fV = null !== lV && lV === (null === (GV = this.pendingOff) || void 0 === GV ? void 0 : GV.tag);
          var kV, iV;
          if (fV ? this.settleOff() : null !== lV && lV === (null === (FV = this.pending) || void 0 === FV ? void 0 : FV.tag) && this.settleReply(), this.refusalKey = VV.lampLightRefusalKey, null !== VV.lampLightBought && !fV) this.sparkle = {
            id: VV.lampLightBought,
            count: (null !== (kV = null === (iV = this.sparkle) || void 0 === iV ? void 0 : iV.count) && void 0 !== kV ? kV : 0) + 1
          }
        }
        VV.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === VV.lampLightKind && (this.lastGained = VV.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(VV) {
        VV !== this.atChair && (this.atChair = VV, VV && (this.refusalKey = null), this.emit())
      }
      setTranslator(VV, GV) {
        this.translate = VV, this.locale = null !== GV && void 0 !== GV ? GV : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.jj = !0
      }
      send(VV, GV) {
        var FV;
        null === this.pending && "ready" === (null === (FV = this.message) || void 0 === FV ? void 0 : FV.lampLightStatus) && this.atChair && (this.pending = this.request(VV, GV, (() => {
          this.pending = null
        })), this.emit())
      }
      request(VV, GV, FV) {
        const iV = ++this.lastTag,
          lV = setTimeout((() => {
            FV(), this.emit()
          }), kV.b);
        return this.requestCommand({
          lampLightVerb: VV,
          lampLightChoice: GV,
          lampLightCommandTag: iV
        }), {
          tag: iV,
          timeout: lV
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.jj || (this.snapshot = this.buildSnapshot(), this.wX(this.snapshot))
      }
      formatLight(VV) {
        return Math.floor(VV).toLocaleString(this.locale)
      }
      formatPercent(VV) {
        const GV = 100 * VV;
        return GV >= 10 ? Math.round(GV).toLocaleString(this.locale) : GV.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(VV, GV) {
        if ("bite" === VV) return this.translate("skyblockGame:lampLightBite", {
          seconds: (GV.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === VV) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(GV.lampLightRareChance)
        });
        if ("notice" === VV) return null === GV.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(GV.lampLightNoticeChance)
        });
        const FV = "meter" === VV ? GV.lampLightMeterCatches : GV.lampLightBloomCatches;
        return null === FV ? null : this.translate("meter" === VV ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(FV))
        })
      }
      oddsLines(VV, GV) {
        const FV = (VV, GV) => {
            var FV;
            return null !== (FV = {
              bite: GV.lampLightBiteMs,
              rare: GV.lampLightRareChance,
              meter: GV.lampLightMeterCatches,
              bloom: GV.lampLightBloomCatches,
              notice: GV.lampLightNoticeChance
            } [VV]) && void 0 !== FV ? FV : 0
          },
          kV = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          iV = [];
        for (const lV of ["bite", "rare", "meter", "bloom", "notice"]) {
          const fV = this.formatOdds(lV, VV),
            KV = this.formatOdds(lV, GV);
          if (null === fV || null === KV || "bite" !== lV && "rare" !== lV && fV === KV) continue;
          const yV = FV(lV, GV) - FV(lV, VV),
            IV = kV[lV] ? yV < 0 : yV > 0;
          iV.push({
            label: lV,
            before: fV,
            after: KV,
            tone: fV === KV ? "same" : IV ? "better" : "worse"
          })
        }
        return iV
      }
      charmView(VV, GV, FV) {
        const kV = VV.lampLightCharmId.charAt(0).toUpperCase() + VV.lampLightCharmId.slice(1),
          iV = "bloom" === this.situation;
        return {
          id: VV.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${kV}`),
          effect: this.translate(`skyblockGame:lampLightCharm${kV}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(VV.lampLightCharmCost)
          }),
          owned: VV.lampLightCharmOwned,
          affordable: FV >= VV.lampLightCharmCost,
          socketed: GV.lampLightSocketed === VV.lampLightCharmId,
          lines: this.oddsLines(iV ? GV.lampLightBareBloom : GV.lampLightBareOpen, iV ? VV.lampLightCharmBloom : VV.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var VV, GV, FV, kV;
        const iV = this.message,
          lV = "ready" === (null === iV || void 0 === iV ? void 0 : iV.lampLightStatus) ? this.shop : null,
          fV = null !== (VV = null === iV || void 0 === iV ? void 0 : iV.lampLightBalance) && void 0 !== VV ? VV : 0,
          KV = this.atChair,
          yV = "loading" === (null === iV || void 0 === iV ? void 0 : iV.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === iV || void 0 === iV ? void 0 : iV.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          IV = "ready" !== (null === iV || void 0 === iV ? void 0 : iV.lampLightStatus) || KV ? null !== (GV = this.refusalKey) && void 0 !== GV ? GV : yV : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== iV && "locked" !== iV.lampLightStatus,
          status: null !== (FV = null === iV || void 0 === iV ? void 0 : iV.lampLightStatus) && void 0 !== FV ? FV : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(fV)
          }),
          releasing: null !== (kV = null === iV || void 0 === iV ? void 0 : iV.lampLightReleasing) && void 0 !== kV && kV,
          gained: null === iV || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === iV || void 0 === iV ? void 0 : iV.lampLightStatus) && KV && null === this.pending,
          situation: this.situation,
          shop: null === lV ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: lV.lampLightOddsRod,
              island: this.translate(lV.lampLightIslandNameKey)
            }),
            heldRod: null !== lV.lampLightHeldRod,
            charms: lV.lampLightCharms.map((VV => this.charmView(VV, lV, fV))),
            tints: lV.lampLightTints.map((VV => {
              const GV = VV.lampLightTintId,
                [FV, kV, iV] = VV.lampLightTintColour;
              return {
                id: GV,
                name: this.translate(`skyblockGame:lampLightTint${GV.charAt(0).toUpperCase()}${GV.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(VV.lampLightTintCost)
                }),
                owned: VV.lampLightTintOwned,
                affordable: fV >= VV.lampLightTintCost,
                wearing: lV.lampLightTint === GV,
                colour: `rgb(${FV}, ${kV}, ${iV})`
              }
            })),
            wearingIslandColours: null === lV.lampLightTint
          },
          notice: null === IV ? null : this.translate(IV),
          sparkle: this.sparkle
        }
      }
    }
    const wk = "skyblockMagmawardView";
    class Ok {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.wX = VV, this.now = GV, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = vV.map((() => 0)), this.wornAt = vV.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      WX(VV) {
        var GV, FV;
        const kV = vV.map(((GV, FV) => !0 === VV.magmawardPiecesWorn[FV]));
        if (!kV.includes(!0)) return this.snapshot = null, void this.wX(null);
        const iV = this.now(),
          lV = this.snapshot;
        null === lV && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const fV = VV.magmawardFuelCarried,
          KV = !kV.includes(!1);
        let yV = null !== (GV = null === lV || void 0 === lV ? void 0 : lV.pulse) && void 0 !== GV ? GV : null,
          IV = null !== (FV = null === lV || void 0 === lV ? void 0 : lV.flare) && void 0 !== FV ? FV : null;
        VV.magmawardFuelBurned ? (yV = "burn", IV = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = iV, this.flareAt = iV) : null !== lV && fV > lV.fuel && (yV = "gain", this.pulseToken++, this.pulseAt = iV), KV && null !== lV && !lV.fullSet && (IV = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = iV, this.setLitAt = iV);
        const dV = vV.map(((VV, GV) => (kV[GV] && null !== lV && !lV.pieces[GV].worn && (this.wornTokens[GV]++, this.wornAt[GV] = iV), {
          itemName: VV,
          worn: kV[GV],
          wornToken: this.wornTokens[GV],
          justWorn: kV[GV] && this.isPlaying(this.wornAt[GV], iV)
        })));
        this.snapshot = {
          pieces: dV,
          wornCount: kV.filter(Boolean).length,
          fullSet: KV,
          fuel: fV,
          fuelState: fV <= 0 ? "empty" : fV <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, iV) ? yV : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, iV) ? IV : null,
          flareToken: this.flareToken,
          setLit: KV && this.isPlaying(this.setLitAt, iV),
          setLitToken: this.setLitToken
        }, this.wX(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.wX(null)
      }
      isPlaying(VV, GV) {
        return GV - VV < 1200
      }
    }
    const tk = "skyblockGlowtideView";
    class qk {
      constructor(VV) {
        this.wX = VV, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = VV => {
          this.arrow = VV, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      WX(VV) {
        this.bloom = VV.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.wX(null))
      }
      afterRender(VV, GV) {
        const FV = this.bloom;
        if (null === FV || null === VV) return;
        const kV = FV.glowtideBloomX - VV[0],
          iV = FV.glowtideBloomZ - VV[2],
          lV = Math.hypot(kV, iV),
          fV = this.snapshot,
          KV = null !== fV && void 0 !== fV && fV.inRange ? 1 : 0,
          yV = lV <= 12.5 + KV && VV[1] - FV.glowtideBloomY <= 10 + KV;
        !yV || null !== fV && void 0 !== fV && fV.inRange || this.inRangeToken++;
        const IV = {
          colour: FV.glowtideBloomColour,
          inRange: yV,
          distance: Math.round(lV),
          inRangeToken: this.inRangeToken
        };
        (null === fV || IV.colour !== fV.colour || IV.inRange !== fV.inRange || !yV && IV.distance !== fV.distance) && (this.snapshot = IV, this.wX(IV));
        const dV = MV.b.computeShortestRotation(GV, (0, MV.sb)([kV, 0, iV]));
        null === this.arrow || Math.abs(dV - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${dV}rad)`, this.arrowTurn = dV)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.wX(null)
      }
    }
    const Ak = "skyblockGlowMeterView";
    class Tk {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.wX = VV, this.now = GV, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      WX(VV) {
        const GV = this.now(),
          {
            glowMeterFill: FV,
            glowMeterCapacity: kV
          } = VV,
          iV = FV >= kV,
          lV = this.snapshot;
        null !== lV && (iV && !lV.full && (this.fullToken++, this.fullAt = GV), lV.full && !iV ? (this.burstToken++, this.burstAt = GV) : FV > lV.fill && (this.gainToken++, this.gainAt = GV)), this.snapshot = {
          fill: FV,
          capacity: kV,
          ratio: Math.min(1, Math.max(0, FV / kV)),
          full: iV,
          rares: VV.glowMeterRares,
          ready: iV && this.isPlaying(this.fullAt, GV),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, GV),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, GV),
          gainToken: this.gainToken
        }, this.wX(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.wX(null)
      }
      isPlaying(VV, GV) {
        return GV - VV < 2e3
      }
    }
    const ck = "skyblockHushWaitView";
    class pk {
      constructor(VV) {
        this.wX = VV, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      WX(VV) {
        let {
          hushWaitMs: GV,
          hushWaitTotalMs: FV,
          hushWaitLines: kV
        } = VV;
        if (this.clearTimers(), this.token++, 0 === kV.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (GV <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: kV[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const iV = Math.max(null !== FV && void 0 !== FV ? FV : GV, GV),
          lV = iV - GV,
          fV = VV => iV * VV / kV.length,
          KV = VV => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: iV,
              elapsedMs: lV,
              line: kV[VV],
              lineIndex: VV
            })
          };
        let yV = 0;
        for (; yV + 1 < kV.length && fV(yV + 1) <= lV;) yV++;
        KV(yV);
        for (let IV = yV + 1; IV < kV.length; IV++) this.later(fV(IV) - lV, (() => {
          KV(IV)
        }));
        this.later(GV, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(VV) {
        this.snapshot = VV, this.wX(VV)
      }
      later(VV, GV) {
        this.timers.push(setTimeout(GV, VV))
      }
      clearTimers() {
        for (const VV of this.timers) clearTimeout(VV);
        this.timers = []
      }
    }
    const ak = "skyblockTideChartsView",
      Bk = 36e5,
      mk = 864e5;

    function Dk(VV, GV, FV) {
      const [kV, iV, lV, fV] = VV.tideChartArea, KV = Math.floor(GV), yV = Math.floor(FV);
      return KV >= kV && KV <= lV && yV >= iV && yV <= fV
    }

    function Ck(VV, GV, FV) {
      const [kV, iV, lV, fV] = VV.tideChartWater;
      return function(VV, GV, FV, kV, iV, lV) {
        const fV = 4 - SV(Math.floor(iV) - (VV - FV), FV);
        return 5 * SV(Math.floor(lV) - (GV - kV), kV) + fV
      }(kV, iV, lV, fV, GV, FV)
    }

    function Uk(VV, GV, FV) {
      const kV = VV.tideCharts;
      for (let iV = 0; iV < kV.length; iV++)
        if (Dk(kV[iV], GV, FV)) return kV[iV];
      return null
    }

    function Jk(VV, GV, FV) {
      const kV = Math.max(0, GV - FV);
      return kV > mk ? VV("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(kV / mk))
      }) : kV > Bk ? VV("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(kV / Bk))
      }) : VV("skyblockGame:tideChartsTurnSoon")
    }
    class Ek extends IV {
      constructor(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(VV, FV, kV), this.translate = GV, this.now = iV, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Rj = VV => {
          this.picked = VV, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        const GV = this.message;
        if (null !== GV)
          for (const kV of VV.tideCharts) {
            var FV;
            const VV = GV.tideCharts.find((VV => VV.tideChartIsland === kV.tideChartIsland)),
              iV = kV.tideChartLit & ~(null !== (FV = null === VV || void 0 === VV ? void 0 : VV.tideChartLit) && void 0 !== FV ? FV : 0);
            void 0 !== VV && 0 !== iV && (this.pulse = {
              island: kV.tideChartIsland,
              cells: iV,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = VV, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(VV, GV) {
        var FV;
        const kV = null === this.message || Number.isNaN(VV) ? null : Uk(this.message, VV, GV),
          iV = null !== (FV = null === kV || void 0 === kV ? void 0 : kV.tideChartIsland) && void 0 !== FV ? FV : null,
          lV = null === kV ? -1 : function(VV, GV, FV) {
            const [kV, iV, lV, fV] = VV.tideChartWater;
            return function(VV, GV, FV, kV, iV, lV, fV) {
              return ((iV - VV) / (FV + fV)) ** 2 + ((lV - GV) / (kV + fV)) ** 2 <= 1
            }(kV, iV, lV, fV, GV, FV, 2) ? Ck(VV, GV, FV) : -1
          }(kV, VV, GV);
        return (iV !== this.hereIsland || lV !== this.hereCell) && (this.hereIsland = iV, this.hereCell = lV, null !== iV && (this.lastIsland = iV), !0)
      }
      afterRender(VV) {
        if (null === this.message) return;
        this.lastX = null === VV ? Number.NaN : VV[0], this.lastZ = null === VV ? Number.NaN : VV[2];
        const GV = this.locate(this.lastX, this.lastZ),
          FV = this.expirePulses();
        (GV || FV || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const VV = this.now();
        return !(!this.open || VV - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = VV, Jk(this.translate, this.message.tideChartTurnsInMs, VV - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(VV, GV) {
        const FV = null === this.message ? null : Uk(this.message, VV, GV);
        if (null === FV) return;
        const kV = Ck(FV, VV, GV);
        0 === (FV.tideChartPreBlank & 1 << kV) && (this.cast = {
          island: FV.tideChartIsland,
          cell: kV,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const VV = this.now();
        let GV = !1;
        return 0 !== this.pulse.cells && VV - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, GV = !0), null !== this.cast && VV - this.cast.atMs >= 1500 && (this.cast = null, GV = !0), GV
      }
      setTranslator(VV) {
        this.translate = VV, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(VV, GV) {
        var FV;
        return null !== (FV = VV.tideCharts.find((VV => VV.tideChartIsland === GV))) && void 0 !== FV ? FV : null
      }
      describe(VV) {
        var GV, FV, kV;
        const iV = VV.tideChartIsland,
          lV = [];
        for (let LV = 0; LV < 25; LV++) {
          const GV = 1 << LV;
          0 !== (VV.tideChartLit & GV) ? lV.push("lit") : 0 !== (VV.tideChartClear & GV) ? lV.push("clear") : 0 !== (VV.tideChartPreBlank & GV) ? lV.push("shore") : lV.push("water")
        }
        const fV = function(VV) {
            let GV = 0;
            for (let FV = VV >>> 0; 0 !== FV; FV &= FV - 1) GV++;
            return GV
          }(VV.tideChartLit),
          KV = VV.tideChartInkCount,
          yV = this.translate(VV.tideChartIslandNameKey),
          IV = this.translate("skyblockGame:tideChartsLit", {
            lit: String(fV),
            ink: String(KV)
          }),
          dV = null === VV.tideChartPictureNameKey ? null : this.translate(VV.tideChartPictureNameKey),
          XV = this.hereIsland === iV && -1 !== this.hereCell ? this.hereCell : null,
          MV = [`${yV}: ${IV}.`];
        if (null !== dV && MV.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: dV
          })), null !== XV) {
          const VV = Math.floor(XV / 5) + 1,
            GV = XV % 5 + 1;
          MV.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(VV),
            column: String(GV)
          }))
        }
        return {
          island: iV,
          islandName: yV,
          cells: lV,
          hereCell: XV,
          lit: fV,
          ink: KV,
          litText: IV,
          pictureName: dV,
          gridLabel: MV.join(" "),
          pulseCells: this.pulse.island === iV ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (GV = this.cast) || void 0 === GV ? void 0 : GV.island) === iV ? this.cast.cell : null,
          castToken: null !== (FV = null === (kV = this.cast) || void 0 === kV ? void 0 : kV.token) && void 0 !== FV ? FV : 0
        }
      }
      buildSnapshot() {
        var VV, GV, FV;
        const kV = this.message;
        if (null === kV || 0 === kV.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const iV = this.findChart(kV, this.hereIsland),
          lV = null !== (VV = null !== (GV = null !== (FV = this.findChart(kV, this.open ? this.picked : null)) && void 0 !== FV ? FV : iV) && void 0 !== GV ? GV : this.findChart(kV, this.lastIsland)) && void 0 !== VV ? VV : kV.tideCharts[0],
          fV = null === iV ? null : this.describe(iV);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: fV,
          card: lV === iV ? fV : this.describe(lV),
          turnsText: Jk(this.translate, kV.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(kV.tideChartBookCount)
          }),
          tabs: kV.tideCharts.map((VV => ({
            island: VV.tideChartIsland,
            name: this.translate(VV.tideChartIslandNameKey),
            selected: VV.tideChartIsland === lV.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const uk = "skyblockRegularsView",
      rk = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Zk = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Wk(VV, GV) {
      return "given" === VV ? GV.given : "owed" === VV ? GV.owed : GV.goal
    }
    class vk extends IV {
      constructor(VV, GV, FV, kV) {
        super(VV, FV, kV), this.translate = GV, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = VV => VV, this.openIsland = VV => {
          this.selected = VV, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = VV => {
          this.selected = VV, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        this.message = VV, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const VV = this.openedFromReachLog;
        return this.openedFromReachLog = !1, VV
      }
      setTranslator(VV, GV, FV) {
        this.translate = VV, void 0 !== FV && (this.itemName = FV), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(VV, GV, FV) {
        return {
          text: this.translate(Wk(VV, GV), FV),
          given: "given" === VV
        }
      }
      describeRegular(VV, GV) {
        const FV = this.translate,
          kV = null !== VV.regularKg,
          iV = VV.regularMeetings,
          lV = kV ? 0 === iV ? FV("skyblockGame:regularsNotMet") : 1 === iV ? FV("skyblockGame:regularsMeetingsOne") : FV("skyblockGame:regularsMeetings", {
            count: iV
          }) : "";
        return {
          id: VV.regularId,
          name: FV(VV.regularNameKey),
          line: FV(VV.regularLineKey),
          itemName: VV.regularFishItem,
          fishName: this.itemName(VV.regularFishItem),
          tagged: kV,
          size: null === VV.regularKg ? FV("skyblockGame:regularsNotTagged") : FV("skyblockGame:regularsSize", {
            kg: VV.regularKg.toFixed(1)
          }),
          meetings: lV,
          chance: FV("skyblockGame:regularsChance", {
            count: VV.regularOneInCasts
          }),
          resting: VV.regularRestingToday,
          gifts: [{
            text: FV("skyblockGame:regularsGiftFlare"),
            given: iV >= 3
          }, this.describeGift(VV.regularTintGift, rk, {
            tint: FV(VV.regularTintNameKey)
          })],
          history: [...VV.regularHistory].reverse().map((VV => {
            const kV = VV.regularMeetingKg.toFixed(1),
              iV = GV - VV.regularMeetingDay;
            return iV <= 0 ? FV("skyblockGame:regularsToday", {
              kg: kV
            }) : FV("skyblockGame:regularsDaysAgo", {
              days: iV,
              kg: kV
            })
          }))
        }
      }
      describeIsland(VV, GV) {
        return {
          id: VV.regularsIslandId,
          name: this.translate(VV.regularsIslandNameKey),
          charm: this.describeGift(VV.regularsCharmGift, Zk, {
            charm: this.translate(VV.regularsCharmNameKey)
          }),
          regulars: VV.regularsList.map((VV => this.describeRegular(VV, GV)))
        }
      }
      buildSnapshot() {
        var VV, GV, FV, kV;
        const iV = this.message;
        if (null === iV) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const lV = iV.regularsIslands.map((VV => this.describeIsland(VV, iV.regularsToday))),
          fV = null !== (VV = null !== (GV = null === (FV = lV.find((VV => VV.id === this.selected))) || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : null === (kV = lV[0]) || void 0 === kV ? void 0 : kV.id) && void 0 !== VV ? VV : "";
        return {
          enabled: !0,
          open: this.open,
          selected: fV,
          islands: lV
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Sk = "skyblockHiddenWatersView";
    class Pk {
      constructor(VV) {
        this.wX = VV, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      WX(VV) {
        this.snapshot = function(VV) {
          const [GV, FV] = VV.hiddenWatersMapSize, kV = (VV, kV) => ({
            left: 1 - VV / GV,
            top: kV / FV
          }), iV = new Map;
          for (const [fV, KV] of VV.hiddenWatersGlimpses) {
            var lV;
            const VV = null !== (lV = iV.get(fV)) && void 0 !== lV ? lV : [];
            VV.push(KV), iV.set(fV, VV)
          }
          return {
            found: VV.hiddenWatersFound,
            total: VV.hiddenWatersTotal,
            aspect: FV / GV,
            pins: VV.hiddenWatersPins.map((VV => {
              let [GV, FV] = VV;
              return kV(GV, FV)
            })),
            islands: VV.hiddenWatersIslands.map((VV => {
              let [iV, lV, fV, KV] = VV;
              const {
                left: yV,
                top: IV
              } = kV(fV + 1, lV);
              return {
                left: yV,
                top: IV,
                width: (fV + 1 - iV) / GV,
                height: (KV + 1 - lV) / FV
              }
            })),
            glimpses: iV
          }
        }(VV), this.wX(this.snapshot)
      }
    }
    const Hk = "skyblockDialogueView";
    class nk extends IV {
      constructor(VV, GV, FV, kV, iV) {
        super(VV, FV, kV), this.translate = GV, this.requestDialogue = iV, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = VV => {
          this.selection = {
            kind: "quest",
            questId: VV
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = VV => {
          this.selection = {
            kind: "character",
            npcId: VV
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      WX(VV) {
        this.received = !0, this.scripts = VV.questDialogueScripts, this.speakers = new Map(VV.questDialogueSpeakers.map((VV => [VV.dialogueSpeakerId, VV]))), this.emit()
      }
      setTranslator(VV) {
        this.translate = VV, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var VV;
        const GV = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...GV,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const FV = this.selection;
        if ("quest" === FV.kind) {
          const VV = this.scripts.find((VV => VV.dialogueQuestId === FV.questId));
          return {
            ...GV,
            characters: [],
            questFocus: FV.questId,
            conversations: VV ? [this.conversation(VV)] : []
          }
        }
        const kV = [];
        for (let lV = this.scripts.length - 1; lV >= 0; lV--) {
          const VV = this.scripts[lV].dialogueLines;
          for (let GV = VV.length - 1; GV >= 0; GV--) kV.includes(VV[GV].dialogueSpeakerId) || kV.push(VV[GV].dialogueSpeakerId)
        }
        const iV = null !== FV.npcId && kV.includes(FV.npcId) ? FV.npcId : null !== (VV = kV[0]) && void 0 !== VV ? VV : null;
        return {
          ...GV,
          characters: kV.map((VV => {
            var GV, FV;
            return {
              id: VV,
              styling: null !== (GV = null === (FV = this.speakers.get(VV)) || void 0 === FV ? void 0 : FV.dialogueSpeakerStyling) && void 0 !== GV ? GV : VV,
              selected: VV === iV
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((VV => VV.dialogueLines.some((VV => VV.dialogueSpeakerId === iV)))).map((VV => this.conversation(VV))).reverse()
        }
      }
      conversation(VV) {
        let GV = null;
        return {
          questId: VV.dialogueQuestId,
          questName: this.translate(VV.dialogueQuestNameKey),
          completed: VV.dialogueQuestCompleted,
          lines: VV.dialogueLines.map(((VV, FV) => {
            var kV;
            const iV = VV.dialogueSpeakerId === GV || null === (kV = this.speakers.get(VV.dialogueSpeakerId)) || void 0 === kV ? void 0 : kV.dialogueSpeakerStyling;
            return GV = VV.dialogueSpeakerId, {
              key: FV,
              display: {
                line: {
                  translationKey: VV.dialogueLineKey,
                  params: this.params(VV.dialogueLineParams)
                },
                speakerName: iV,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(VV) {
        if (void 0 !== VV) return Object.fromEntries(Object.entries(VV).map((VV => {
          let [GV, FV] = VV;
          return [GV, "string" === typeof FV ? FV : this.translate(FV.translationKey)]
        })))
      }
    }
    var xk = FV(448),
      sk = FV(1634),
      Nk = FV(116);
    const zk = "skyblockAutographsView";

    function bk(VV) {
      const GV = xk.o[VV];
      return {
        label: GV.chatTag.map((VV => VV.str)).join(""),
        icon: GV.icon,
        colour: GV.mainRGB
      }
    }
    class hk extends IV {
      constructor(VV) {
        let GV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = GV, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      WX(VV) {
        this.signatures = VV.autographSignatures, VV.autographOpen ? this.show() : this.emit()
      }
      setTranslator(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = GV, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var VV;
        const GV = null !== (VV = this.signatures) && void 0 !== VV ? VV : [],
          FV = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          kV = [...GV].sort(((VV, GV) => Number(null !== GV.autographRank) - Number(null !== VV.autographRank) || GV.autographSignedAtMs - VV.autographSignedAtMs)).map((VV => ({
            key: `${VV.autographSignedAtMs}|${VV.autographSignerName}`,
            name: (0, sk.d)(VV.autographSignerName, !Nk.featureFlags.canSeeRealPlayerNames),
            rank: null === VV.autographRank ? null : bk(VV.autographRank),
            signedOn: FV.format(VV.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: kV,
          total: kV.length,
          rankTotal: kV.filter((VV => null !== VV.rank)).length
        }
      }
    }
    const Qk = "skyblockHudView",
      Vi = () => {},
      Gi = {
        getItem: () => null,
        setItem: Vi,
        removeItem: Vi
      };
    class Fi {
      constructor(VV) {
        let {
          translate: GV,
          translateWithIcons: FV,
          setMenuOpen: kV = Vi,
          dismissMenu: iV = () => {
            kV(!1)
          },
          publishSkills: lV = Vi,
          publishQuests: fV = Vi,
          publishQuestNotification: KV = Vi,
          publishDungeons: yV = Vi,
          publishCollections: IV = Vi,
          publishMap: dV = Vi,
          publishHud: MV = Vi,
          publishPortalTransit: LV = Vi,
          publishDailyReward: jV = Vi,
          publishMailbox: RV = Vi,
          publishQuestGraph: eV = Vi,
          publishForge: gV = Vi,
          publishSmuggler: YV = Vi,
          publishKeepersChair: wV = Vi,
          publishReachLog: oV = Vi,
          publishLampLight: OV = Vi,
          publishMagmaward: qV = Vi,
          publishGlowtide: AV = Vi,
          publishGlowMeter: TV = Vi,
          publishHushWait: cV = Vi,
          publishPassage: pV = Vi,
          publishTideCharts: aV = Vi,
          publishRegulars: BV = Vi,
          publishHiddenWaters: mV = Vi,
          publishDialogue: DV = Vi,
          publishAutographs: CV = Vi,
          isLoadingScreenUp: UV = () => !1,
          onDailyRewardCoinLanded: JV = Vi,
          onDailyRewardStarted: EV = Vi,
          onDailyRewardFinished: uV = Vi,
          onDailyRewardItemLanded: rV = Vi,
          onMailboxStarted: ZV = Vi,
          journeyStorage: WV = Gi,
          requestTracking: vV = Vi,
          requestTravel: SV = Vi,
          requestDungeonEnter: PV = Vi,
          requestQuestJump: HV = Vi,
          requestQuestArrive: nV = Vi,
          requestForge: xV = Vi,
          requestSmuggle: sV = Vi,
          requestKeepersChairAim: NV = Vi,
          requestReachLogOpen: zV = Vi,
          requestLampLight: bV = Vi,
          requestDialogue: hV = Vi
        } = VV;
        this.navigation = void 0, this.map = void 0, this.compass = new tV, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = VV => VV, this.close = () => {
          for (const VV of this.panels) VV.close()
        }, this.setMenuOpen = kV, this.publishHud = MV, this.portalTransit = new tF(LV, WV), this.magmaward = new Ok(qV), this.glowtide = new qk(AV), this.glowMeter = new Tk(TV), this.hushWait = new pk(cV), this.dailyReward = new TF(jV, (() => UV() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (VV => {
          this.quests.setNotificationsHeld(VV)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), JV, EV, uV, rV);
        const QV = VV => {
          this.panels.some((VV => VV.isOpen())) || (VV ? iV() : this.setMenuOpen(!1))
        };
        this.skills = new PG(lV, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), GV, void 0, void 0, QV), this.quests = new NG(fV, vV, GV, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, QV, KV), this.dungeons = new hG(yV, GV, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, QV, PV), this.collections = new wF(IV, GV, (() => {
          this.beforePanelOpen(this.collections)
        }), QV), this.map = new XV(dV, SV, GV, (() => {
          this.beforePanelOpen(this.map)
        }), QV), this.questGraph = new JF(eV, GV, (() => {
          this.beforePanelOpen(this.questGraph)
        }), QV, HV, nV, WV), this.forge = new Vk(gV, GV, (() => {
          this.beforePanelOpen(this.forge)
        }), QV, xV), this.smuggler = new kk(YV, GV, (() => {
          this.beforePanelOpen(this.smuggler)
        }), QV, sV), this.lampLight = new Yk(OV, GV, bV), this.keepersChair = new dk(wV, GV, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (VV => {
          this.lampLight.onChairClosed(), QV(VV)
        }), NV), this.reachLog = new ek(oV, GV, (() => {
          this.beforePanelOpen(this.reachLog)
        }), QV, zV), this.passage = new yk(pV, GV, (() => {
          this.beforePanelOpen(this.passage)
        }), QV), this.tideCharts = new Ek(aV, GV, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), QV), this.regulars = new vk(BV, GV, (() => {
          this.beforePanelOpen(this.regulars)
        }), (VV => {
          this.regulars.takeReturnToReachLog() && !VV && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), QV(VV)
        })), this.hiddenWaters = new Pk(mV), this.dialogue = new nk(DV, GV, (() => {
          this.beforePanelOpen(this.dialogue)
        }), QV, hV), this.autographs = new hk(CV, (() => {
          this.beforePanelOpen(this.autographs)
        }), QV), this.mailbox = new BF(RV, (() => UV() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), ZV), this.quests.translateWithIcons = null !== FV && void 0 !== FV ? FV : null, this.skills.onLevelUp = VV => {
          this.quests.notify(VV)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new vG(this.map, this.quests, this.compass, GV)
      }
      getHudSnapshot() {
        const VV = this.hudSnapshot,
          GV = this.dailyReward.getHeldCoins();
        return null === VV || GV <= 0 || !("hudPurseCoins" in VV) ? VV : {
          ...VV,
          hudPurseCoins: Math.max(0, VV.hudPurseCoins - GV)
        }
      }
      receiveHud(VV) {
        this.hudSnapshot = VV, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(VV) {
        this.setMenuOpen(!0);
        const GV = VV === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = VV;
        for (const FV of this.panels) FV === VV || GV && FV === this.reachLog || FV.close();
        this.openingPanel = null
      }
      setTranslator(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GV => this.resolveItemName(GV, VV);
        this.quests.translateWithIcons = null !== FV && void 0 !== FV ? FV : null, this.navigation.setTranslator(VV, GV), this.lampLight.setTranslator(VV, GV), this.mailbox.setItemName(kV);
        for (const iV of this.panels) iV.setTranslator(VV, GV, kV)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const VV of this.panels) VV.dispose()
      }
    }
    var ki = FV(1414),
      ii = FV.n(ki),
      li = FV(21),
      fi = FV(42367),
      Ki = FV(6425),
      yi = FV(2812),
      Ii = FV(2605),
      di = FV(9974),
      Xi = FV(1565),
      Mi = FV(1966),
      Li = FV(1444);

    function ji(VV) {
      let {
        controller: GV,
        minimap: FV,
        children: kV
      } = VV;
      const iV = (0, Mi.f)(Qk, GV.getHudSnapshot()),
        [lV, fV] = (0, AV.useState)(GV.skills.getSnapshot().overallLevel);
      (0, Mi.d)(SG, (VV => {
        fV(VV.overallLevel)
      }));
      const KV = (0, AV.useRef)(null);
      (0, Mi.d)(AF, (VV => {
        ! function(VV, GV) {
          if (null === VV || "function" !== typeof VV.animate) return;
          const FV = GV ? 1.35 : 1.15;
          VV.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${FV})`
          }, {
            transform: "scale(1)"
          }], {
            duration: GV ? 320 : 160,
            easing: "ease-out"
          }), VV.classList.toggle("Receiving", !GV), GV && (VV.classList.remove("Shine"), VV.offsetWidth, VV.classList.add("Shine"))
        }(KV.current, VV)
      }));
      const {
        t: yV
      } = (0, Xi.D)(), {
        isTouchScreen: IV
      } = (0, li.l)(["isTouchScreen"]), [dV, XV] = (0, AV.useState)(null);
      return (0, Ki.o)(dV, ".SkyblockRightHud"), null !== iV || FV ? (0, Li.jsx)(fi.f, {
        placement: "topRight",
        children: (0, Li.jsxs)("div", {
          className: ii()("SkyblockRightHud", {
            TouchScreen: IV
          }),
          children: [FV, null !== iV && (0, Li.jsxs)("div", {
            ref: XV,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in iV ? (0, Li.jsx)("div", {
              className: "SkyblockHudHelp",
              children: iV.hudHelpText
            }) : (0, Li.jsxs)(Li.Fragment, {
              children: [(0, Li.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Li.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Li.jsx)("strong", {
                    style: {
                      color: MV.s.cyanUiText
                    },
                    children: yV(iV.hudZoneNameKey)
                  }), null !== lV && (0, Li.jsx)("span", {
                    style: {
                      color: MV.s.goldUiText
                    },
                    children: yV("skyblockGame:level", {
                      level: (0, di.f)(lV)
                    })
                  })]
                }), (0, Li.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: KV,
                  children: [(0, Li.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Li.jsx)(yi.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, di.f)(iV.hudPurseCoins)]
                })]
              }), iV.hudClockText.length > 0 && (0, Li.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Li.jsx)(Ii.c, {
                  text: iV.hudClockText
                })
              })]
            }), kV, "hudZoneNameKey" in iV && (0, Li.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Ri = FV(65681);

    function ei(VV) {
      let {
        controller: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)();
      return (0, Li.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: GV.display.mountPlayer,
        title: FV("skyblockGame:mapYouAreHere"),
        children: (0, Li.jsx)(Ri.c, {
          icon: "player"
        })
      })
    }
    const gi = FV(65875),
      Yi = Object.fromEntries(gi.keys().map((VV => [VV.replace(/^\.\/(.*)\.png$/, "$1"), gi(VV)])));

    function wi(VV, GV) {
      var FV;
      return null !== (FV = Yi[VV]) && void 0 !== FV ? FV : Yi[GV]
    }

    function oi(VV) {
      let {
        imageKey: GV,
        fallbackImageKey: FV,
        geometryKey: kV,
        alt: iV,
        className: lV
      } = VV;
      const [fV, KV] = (0, AV.useState)((() => function(VV, GV) {
        return [{
          id: 0,
          imageKey: VV,
          geometryKey: GV,
          phase: "shown"
        }]
      }(GV, kV))), yV = function(VV, GV, FV) {
        const kV = VV[VV.length - 1];
        if (kV.imageKey === GV && kV.geometryKey === FV) return VV;
        const iV = {
          id: kV.id + 1,
          imageKey: GV,
          geometryKey: FV,
          phase: "entering"
        };
        return kV.geometryKey === FV ? [{
          ...kV,
          phase: "leaving"
        }, iV] : [iV]
      }(fV, GV, kV);
      return yV !== fV && KV(yV), (0, Li.jsx)(Li.Fragment, {
        children: yV.map((VV => (0, Li.jsx)("img", {
          className: ii()("SkyblockMapTerrainImage", lV, {
            Entering: "entering" === VV.phase,
            Leaving: "leaving" === VV.phase
          }),
          src: wi(VV.imageKey, FV),
          alt: "leaving" === VV.phase ? "" : iV,
          onAnimationEnd: () => {
            KV((GV => function(VV, GV) {
              return VV.flatMap((VV => VV.id !== GV ? [VV] : "leaving" === VV.phase ? [] : [{
                ...VV,
                phase: "shown"
              }]))
            }(GV, VV.id)))
          }
        }, VV.id)))
      })
    }
    var Oi = FV(7017),
      ti = FV(1979);

    function qi(VV) {
      if ("Tab" !== VV.key) return;
      const GV = Array.from(VV.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        FV = GV.indexOf(document.activeElement);
      var kV;
      if (VV.shiftKey && FV <= 0) VV.preventDefault(), null === (kV = GV.at(-1)) || void 0 === kV || kV.focus();
      else if (!VV.shiftKey && (-1 === FV || FV === GV.length - 1)) {
        var iV;
        VV.preventDefault(), null === (iV = GV[0]) || void 0 === iV || iV.focus()
      }
    }

    function Ai() {
      const VV = (0, AV.useRef)(null);
      return (0, AV.useCallback)((GV => {
        var FV;
        GV ? (VV.current = document.activeElement, GV.focus()) : null === (FV = VV.current) || void 0 === FV || FV.focus()
      }), [])
    }

    function Ti(VV) {
      let {
        percent: GV,
        label: FV,
        levelUpToken: kV,
        colour: iV
      } = VV;
      return (0, Li.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": FV,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": GV,
        "aria-valuetext": FV,
        children: [(0, Li.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${GV/100})`
          }
        }), null !== kV && void 0 !== kV && (0, Li.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": iV
          }
        }, kV)]
      })
    }

    function ci(VV) {
      let {
        mount: GV
      } = VV;
      return (0, Li.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: GV,
        hidden: !0,
        children: (0, Li.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Li.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Li.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function ai(VV, GV, FV, kV) {
      (0, AV.useLayoutEffect)((() => {
        const iV = VV.current;
        if (!FV || null === GV || void 0 === GV || !GV.local || !iV) return;
        const lV = Array.from(iV.querySelectorAll(".SkyblockMapNode")),
          fV = [...GV.points, ...GV.portals],
          KV = () => {
            const VV = iV.clientWidth,
              FV = iV.clientHeight,
              KV = lV.map(((iV, lV) => {
                const KV = fV[lV];
                return {
                  id: KV.id,
                  portal: lV >= GV.points.length,
                  x: KV.position[0] * VV / 100,
                  y: KV.position[1] * FV / 100,
                  width: iV.offsetWidth / kV,
                  height: iV.offsetHeight / kV
                }
              })),
              yV = new Map(fV.map(((VV, GV) => [VV.id, lV[GV]])));
            for (const GV of function(VV, GV, FV) {
                const kV = [],
                  iV = [...VV].sort(((VV, GV) => Number(GV.portal) - Number(VV.portal) || VV.id.localeCompare(GV.id)));
                for (const lV of iV) {
                  const VV = VV => Math.max(lV.width / 2, Math.min(GV - lV.width / 2, VV)),
                    iV = VV => Math.max(lV.height / 2, Math.min(FV - lV.height / 2, VV)),
                    fV = [VV(lV.x)],
                    KV = [iV(lV.y)];
                  for (const GV of kV) fV.push(VV(GV.x - (GV.width + lV.width) / 2 - 4), VV(GV.x + (GV.width + lV.width) / 2 + 4)), KV.push(iV(GV.y - (GV.height + lV.height) / 2 - 4), iV(GV.y + (GV.height + lV.height) / 2 + 4));
                  let yV = {
                      ...lV,
                      x: fV[0],
                      y: KV[0]
                    },
                    IV = 1 / 0,
                    dV = 1 / 0;
                  for (const GV of new Set(fV))
                    for (const VV of new Set(KV)) {
                      let FV = 0;
                      for (const fV of kV) FV += Math.max(0, (lV.width + fV.width) / 2 + 4 - Math.abs(GV - fV.x)) * Math.max(0, (lV.height + fV.height) / 2 + 4 - Math.abs(VV - fV.y));
                      const iV = (GV - lV.x) ** 2 + (VV - lV.y) ** 2;
                      (FV < IV || FV === IV && iV < dV) && (yV = {
                        ...lV,
                        x: GV,
                        y: VV
                      }, IV = FV, dV = iV)
                    }
                  kV.push(yV)
                }
                return kV
              }(KV, VV, FV)) {
              const VV = yV.get(GV.id);
              VV.style.left = `${GV.x}px`, VV.style.top = `${GV.y}px`
            }
          };
        KV();
        const yV = new ResizeObserver(KV);
        yV.observe(iV);
        for (const VV of lV) yV.observe(VV);
        return () => {
          yV.disconnect()
        }
      }), [VV, GV, FV, kV])
    }
    var Bi = FV(65673),
      mi = FV(65662);

    function Di(VV) {
      var GV, FV, kV, iV;
      let {
        controller: lV,
        navigation: fV
      } = VV;
      const KV = (0, Mi.f)(dV, lV.getSnapshot()),
        {
          t: yV
        } = (0, Xi.D)(),
        IV = Ai(),
        XV = KV.presentation,
        MV = (0, AV.useRef)(null),
        LV = (0, AV.useRef)(null),
        jV = Boolean(KV.open && (null === XV || void 0 === XV ? void 0 : XV.local) && XV.background),
        RV = (0, Bi.c)(MV, jV, `${KV.open}|${KV.tab}|${null===XV||void 0===XV||null===(GV=XV.background)||void 0===GV?void 0:GV.geometryKey}`, null !== (FV = null === XV || void 0 === XV || null === (kV = XV.background) || void 0 === kV ? void 0 : kV.ratio) && void 0 !== FV ? FV : 2);
      if (ai(LV, XV, KV.open, RV.view.zoom), !XV || !KV.open) return null;
      const eV = XV.local ? XV.background : null,
        gV = {
          "--map-ratio": String(null !== (iV = null === eV || void 0 === eV ? void 0 : eV.ratio) && void 0 !== iV ? iV : 2),
          backgroundColor: null === eV || void 0 === eV ? void 0 : eV.colour
        },
        YV = {
          "--map-zoom": String(RV.view.zoom),
          transform: `translate(${100*RV.view.x}%, ${100*RV.view.y}%) scale(${RV.view.zoom})`
        };
      return (0, Li.jsx)(Oi.d, {
        show: KV.open,
        close: lV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: IV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Li.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Li.jsx)("h2", {
                id: "skyblockMapTitle",
                children: yV("skyblockGame:map")
              }), XV.minimap && (0, Li.jsx)("p", {
                children: XV.minimap.caption
              })]
            }), (0, Li.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((VV => (0, Li.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": VV === KV.tab ? "true" : void 0,
                className: ii()({
                  Selected: VV === KV.tab
                }),
                "aria-pressed": VV === KV.tab,
                onClick: () => {
                  lV.selectTab(VV)
                },
                children: yV("local" === VV ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, VV)))
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              onClick: lV.dismiss
            })]
          }), (0, Li.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, Li.jsxs)("div", {
              ref: MV,
              className: ii()("SkyblockMapCanvas", {
                Local: XV.local,
                Overview: !XV.local,
                Zoomed: RV.view.zoom > 1
              }),
              style: gV,
              children: [(0, Li.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: jV ? YV : void 0,
                children: (0, Li.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: LV,
                  children: [eV && (0, Li.jsx)(oi, {
                    className: "SkyblockMapTerrain",
                    imageKey: eV.imageKey,
                    fallbackImageKey: eV.fallbackImageKey,
                    geometryKey: eV.geometryKey,
                    alt: eV.label
                  }), XV.local && (0, Li.jsx)(ci, {
                    mount: fV.display.mountMapSearchArea
                  }), !XV.local && (0, Li.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: XV.connections.map((VV => (0, Li.jsx)("line", {
                      className: ii()({
                        Explored: VV.explored
                      }),
                      x1: VV.start[0],
                      y1: VV.start[1],
                      x2: VV.end[0],
                      y2: VV.end[1]
                    }, VV.id)))
                  }), XV.points.map((VV => {
                    const GV = !XV.local && VV.thumbnail ? Yi[VV.thumbnail] : void 0;
                    return (0, Li.jsxs)("div", {
                      className: ii()("SkyblockMapNode", {
                        Current: VV.current
                      }),
                      style: {
                        left: `${VV.position[0]}%`,
                        top: `${VV.position[1]}%`
                      },
                      children: [(0, Li.jsxs)(ti.d, {
                        className: ii()("SkyblockMapPin", {
                          Unknown: !VV.visited,
                          Current: VV.current
                        }),
                        disabled: KV.pending,
                        onClick: () => {
                          lV.travel(VV.travelKind, VV.travelId)
                        },
                        children: [GV && (0, Li.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: GV,
                          alt: ""
                        }), !GV && (0, Li.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Li.jsx)(Ri.c, {
                            icon: VV.icon
                          })
                        }), (0, Li.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: VV.name
                        })]
                      }), VV.current && (0, Li.jsx)("span", {
                        className: ii()("SkyblockMapHereBadge", {
                          Above: VV.position[1] > 50
                        }),
                        children: yV("skyblockGame:mapYouAreHere")
                      })]
                    }, VV.id)
                  })), XV.portals.map((VV => (0, Li.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${VV.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${VV.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Li.jsxs)(ti.d, {
                      className: "SkyblockMapPin",
                      disabled: KV.pending,
                      onClick: () => {
                        lV.travel(VV.travelKind, VV.travelId)
                      },
                      children: [(0, Li.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: VV.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Li.jsx)(Ri.c, {
                          icon: VV.icon
                        })
                      }), (0, Li.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: VV.name
                      })]
                    })
                  }, VV.id))), XV.local && (0, Li.jsx)(ei, {
                    controller: fV
                  })]
                })
              }), jV && (0, Li.jsx)(mi.b, {
                zoom: RV,
                zoomInLabel: yV("skyblockGame:mapZoomIn"),
                zoomOutLabel: yV("skyblockGame:mapZoomOut")
              }), (0, Li.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: KV.feedback
              })]
            })
          }), (0, Li.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [XV.progress && (0, Li.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Li.jsx)("span", {
                children: XV.progress
              }), (0, Li.jsx)(Ti, {
                percent: XV.percent,
                label: XV.progress
              })]
            }), XV.noLandmarks && (0, Li.jsx)("span", {
              children: yV("skyblockGame:mapNoLandmarks")
            }), XV.canTravel && (0, Li.jsx)("span", {
              className: "SkyblockMapHint",
              children: yV("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Ci(VV) {
      let {
        view: GV,
        controller: FV,
        navigation: kV
      } = VV;
      const {
        t: iV
      } = (0, Xi.D)(), {
        isTouchScreen: lV
      } = (0, li.l)(["isTouchScreen"]);
      return (0, Li.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": iV("skyblockGame:mapLocal"),
        children: [lV && (0, Li.jsx)(ti.d, {
          className: "SkyblockMinimapOpen",
          onClick: FV.showLocal,
          children: iV("skyblockGame:map")
        }), (0, Li.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: GV.colour
          },
          children: [(0, Li.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: kV.display.mountTerrain,
            style: {
              width: GV.width,
              height: GV.height
            },
            children: [(0, Li.jsx)(oi, {
              imageKey: GV.imageKey,
              fallbackImageKey: GV.fallbackImageKey,
              geometryKey: GV.geometryKey,
              alt: GV.label
            }), (0, Li.jsx)(ci, {
              mount: kV.display.mountMinimapSearchArea
            }), GV.markers.map((VV => (0, Li.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${VV.position[0]}%`,
                top: `${VV.position[1]}%`,
                color: VV.colour
              },
              title: VV.name,
              children: (0, Li.jsx)(Ri.c, {
                icon: VV.icon
              })
            }, VV.id)))]
          }), (0, Li.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: iV("skyblockGame:mapYouAreHere"),
            children: (0, Li.jsx)(Ri.c, {
              icon: "player"
            })
          })]
        }), (0, Li.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: GV.caption
        })]
      })
    }

    function Ui(VV) {
      let {
        controller: GV
      } = VV;
      return (0, Li.jsxs)("div", {
        className: "SkyblockCompass",
        ref: GV.display.mountCompass,
        children: [(0, Li.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Li.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Li.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Ji(VV) {
      let {
        controller: GV,
        surface: FV
      } = VV;
      const {
        t: kV
      } = (0, Xi.D)(), iV = (0, Mi.f)(SG, GV.getSnapshot()), lV = Ai();
      return iV.enabled ? (0, Li.jsxs)(Li.Fragment, {
        children: ["hud" === FV && (0, Li.jsx)(fi.f, {
          placement: "statBars",
          children: iV.hud && (0, Li.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": iV.hud.colour
            },
            children: [(0, Li.jsx)(Ti, {
              percent: iV.hud.skill.percent,
              label: iV.hud.skill.xp,
              levelUpToken: iV.hud.levelUpToken,
              colour: iV.hud.colour
            }), (0, Li.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Li.jsxs)("span", {
                children: [iV.hud.skill.label, " \xb7 ", iV.hud.skill.level]
              }), (0, Li.jsx)("span", {
                children: iV.hud.gain
              })]
            })]
          })
        }), "hud" === FV && (0, Li.jsx)(fi.f, {
          children: iV.hud && (0, Li.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Li.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Li.jsx)("strong", {
                children: iV.hud.skill.label
              }), (0, Li.jsx)("span", {
                children: iV.hud.gain
              })]
            }), (0, Li.jsx)(Ti, {
              percent: iV.hud.skill.percent,
              label: iV.hud.skill.xp,
              levelUpToken: iV.hud.levelUpToken,
              colour: iV.hud.colour
            }), (0, Li.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Li.jsx)("span", {
                children: iV.hud.skill.level
              }), (0, Li.jsx)("span", {
                children: iV.hud.skill.xp
              })]
            })]
          })
        }), "menu" === FV && (0, Li.jsx)(Oi.d, {
          show: iV.open,
          close: GV.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Li.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: lV,
            onKeyDown: qi,
            children: [(0, Li.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Li.jsxs)("div", {
                children: [(0, Li.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: kV("skyblockGame:skills")
                }), (0, Li.jsx)("p", {
                  children: kV("skyblockGame:skillsIntro")
                })]
              }), (0, Li.jsx)(ti.g, {
                padIgnore: !0,
                onClick: GV.dismiss
              })]
            }), (0, Li.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Li.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: iV.skills.map((VV => (0, Li.jsxs)(ti.d, {
                  className: ii()("SkyblockSkillCard", {
                    Selected: VV.selected
                  }),
                  ariaPressed: VV.selected,
                  onClick: () => {
                    GV.select(VV.id)
                  },
                  children: [(0, Li.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Li.jsx)(yi.e, {
                      itemName: VV.icon,
                      amount: 0
                    })
                  }), (0, Li.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Li.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Li.jsx)("strong", {
                        children: VV.label
                      }), (0, Li.jsx)("span", {
                        children: VV.level
                      })]
                    }), (0, Li.jsx)(Ti, {
                      percent: VV.percent,
                      label: `${VV.label}: ${VV.xp}`
                    }), (0, Li.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: VV.xp
                    })]
                  })]
                }, VV.id)))
              }), iV.detail && (0, Li.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Li.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Li.jsx)(yi.e, {
                    itemName: iV.detail.icon,
                    amount: 0
                  })
                }), (0, Li.jsx)("h3", {
                  children: iV.detail.label
                }), (0, Li.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: iV.detail.level
                }), (0, Li.jsx)("p", {
                  children: iV.detail.description
                }), (0, Li.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Li.jsx)("strong", {
                    children: kV("skyblockGame:currentBenefit")
                  }), (0, Li.jsx)("span", {
                    children: iV.detail.benefit
                  })]
                }), (0, Li.jsx)(Ti, {
                  percent: iV.detail.percent,
                  label: iV.detail.xp
                }), (0, Li.jsx)("p", {
                  children: iV.detail.xp
                }), (0, Li.jsx)("h4", {
                  children: kV("skyblockGame:earnXp")
                }), (0, Li.jsx)("ul", {
                  children: iV.detail.sources.map((VV => (0, Li.jsx)("li", {
                    children: VV
                  }, VV)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ei = FV(1878),
      ui = FV(7922),
      ri = FV(481);

    function Zi(VV) {
      let {
        item: GV
      } = VV;
      return (0, Li.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Li.jsx)(yi.e, {
          itemName: GV,
          amount: 0
        })
      })
    }

    function Wi(VV) {
      let {
        name: GV,
        percent: FV,
        progress: kV
      } = VV;
      return (0, Li.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Li.jsx)(Ti, {
          percent: FV,
          label: `${(0,ri.Vb)(GV)}: ${kV}`
        }), (0, Li.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: kV
        })]
      })
    }

    function vi(VV) {
      let {
        subquests: GV,
        showDescriptions: FV = !1
      } = VV;
      return (0, Li.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: GV.map((VV => {
          const GV = FV && "completed" === VV.status,
            kV = (0, Li.jsxs)("li", {
              className: ii()("SkyblockQuestStep", VV.status, {
                JustFinished: VV.justFinished,
                JustUnlocked: VV.justUnlocked
              }),
              tabIndex: GV ? 0 : void 0,
              children: [null !== VV.iconItem && (0, Li.jsx)(Zi, {
                item: VV.iconItem
              }), null === VV.iconItem && (0, Li.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === VV.status ? "\u2713" : "skipped" === VV.status ? "\u2212" : "\u25cb"
              }), (0, Li.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Li.jsx)("strong", {
                  children: (0, Li.jsx)(ui.c, {
                    text: VV.name
                  })
                }), FV && !GV && (0, Li.jsx)("span", {
                  children: (0, Li.jsx)(ui.c, {
                    text: VV.description
                  })
                }), null !== VV.barPercent && (0, Li.jsx)(Wi, {
                  name: VV.name,
                  percent: VV.barPercent,
                  progress: VV.progress
                }), null === VV.barPercent && !GV && (0, Li.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: VV.statusLabel
                })]
              })]
            }, VV.id);
          return GV ? (0, Li.jsx)(Ei.i, {
            delayShow: 200,
            tooltipInner: (0, Li.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Li.jsx)("span", {
                children: (0, Li.jsx)(ui.c, {
                  text: VV.description
                })
              }), (0, Li.jsx)("strong", {
                children: VV.statusLabel
              })]
            }),
            children: kV
          }, VV.id) : kV
        }))
      })
    }

    function Si(VV) {
      let {
        quest: GV,
        select: FV
      } = VV;
      const {
        t: kV
      } = (0, Xi.D)(), iV = GV.focusStep;
      return (0, Li.jsxs)(ti.d, {
        className: ii()("SkyblockQuestCard", {
          Selected: GV.selected,
          Tracked: GV.tracked
        }),
        onClick: () => {
          FV(GV.id)
        },
        children: [(0, Li.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Li.jsx)("strong", {
            children: (0, Li.jsx)(ui.c, {
              text: GV.name
            })
          }), GV.tracked && (0, Li.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: kV("skyblockGame:currentQuest")
          })]
        }), iV && (0, Li.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== iV.iconItem && (0, Li.jsx)(Zi, {
            item: iV.iconItem
          }), (0, Li.jsx)(Wi, {
            name: iV.name,
            percent: iV.barPercent,
            progress: iV.progress
          })]
        }), (0, Li.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: GV.progress
        })]
      })
    }

    function Pi(VV) {
      let {
        controller: GV,
        surface: FV
      } = VV;
      const kV = (0, Mi.f)(xG, GV.getSnapshot()),
        {
          t: iV
        } = (0, Xi.D)(),
        lV = Ai();
      return kV.enabled ? (0, Li.jsxs)(Li.Fragment, {
        children: ["hud" === FV && (0, Li.jsx)(Li.Fragment, {
          children: kV.tracked && (0, Li.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: nG,
            children: (0, Li.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [kV.trackedStepPulse > 0 && (0, Li.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, kV.trackedStepPulse), (0, Li.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: iV("skyblockGame:currentQuest")
              }), (0, Li.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Li.jsx)("strong", {
                  children: (0, Li.jsx)(ui.c, {
                    text: kV.tracked.name
                  })
                }), null !== kV.tracked.clock && (0, Li.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: kV.tracked.clock
                })]
              }), (0, Li.jsx)(vi, {
                subquests: kV.tracked.subquests
              })]
            })
          })
        }), "menu" === FV && (0, Li.jsx)(Oi.d, {
          show: kV.open,
          close: GV.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Li.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: lV,
            onKeyDown: qi,
            children: [(0, Li.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Li.jsx)("div", {
                children: (0, Li.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: iV("skyblockGame:quests")
                })
              }), (0, Li.jsx)(ti.g, {
                padIgnore: !0,
                onClick: GV.dismiss
              })]
            }), (0, Li.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Li.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Li.jsx)("h3", {
                  children: iV("skyblockGame:current")
                }), 0 === kV.active.length && (0, Li.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: iV("skyblockGame:noActiveQuests")
                }), kV.active.map((VV => (0, Li.jsx)(Si, {
                  quest: VV,
                  select: GV.select
                }, VV.id))), (0, Li.jsx)("h3", {
                  children: (0, Li.jsxs)("button", {
                    type: "button",
                    className: ii()("SkyblockQuestSectionToggle", {
                      Expanded: kV.completedExpanded
                    }),
                    "aria-expanded": kV.completedExpanded,
                    onClick: GV.toggleCompleted,
                    children: [(0, Li.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), iV("skyblockGame:completed"), (0, Li.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: kV.completed.length
                    })]
                  })
                }), kV.completedExpanded && 0 === kV.completed.length && (0, Li.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: iV("skyblockGame:noCompletedQuests")
                }), kV.completedExpanded && kV.completed.map((VV => (0, Li.jsx)(Si, {
                  quest: VV,
                  select: GV.select
                }, VV.id)))]
              }), kV.detail && (0, Li.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [kV.detail.completed && (0, Li.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: iV("skyblockGame:completedQuest")
                }), (0, Li.jsx)("h3", {
                  children: (0, Li.jsx)(ui.c, {
                    text: kV.detail.name
                  })
                }), (0, Li.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Li.jsx)(ui.c, {
                    text: kV.detail.description
                  })
                }), (0, Li.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [kV.detail.progress, null !== kV.detail.clock && (0, Li.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: kV.detail.clock
                  })]
                }), (0, Li.jsx)(vi, {
                  subquests: kV.detail.subquests,
                  showDescriptions: !0
                }), kV.detail.tracked && (0, Li.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: kV.detail.trackLabel
                }), !kV.detail.completed && !kV.detail.tracked && (0, Li.jsx)(ti.h, {
                  onClick: GV.trackSelected,
                  disabled: !kV.detail.canTrack,
                  children: kV.detail.trackLabel
                }), kV.detail.canViewDialogue && (0, Li.jsx)(ti.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: GV.viewDialogue,
                  children: iV("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Hi = FV(1897),
      ni = FV(4589);

    function xi(VV, GV, FV, kV, iV) {
      const lV = VV => "linear" === iV ? VV : {
          xV: iV,
          point: VV
        },
        fV = {};
      for (const [KV, yV] of kV)
        for (const [GV, FV] of Object.entries(VV(KV, yV, lV))) fV[GV] ??= {
          timeline: []
        }, fV[GV].timeline.push(FV);
      return {
        vV: GV,
        loop: FV,
        PV: fV
      }
    }
    const si = .547,
      Ni = .022,
      zi = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      bi = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Qi(VV, GV, FV) {
      const {
        drop: kV = 0,
        shift: iV = 0,
        torso: lV = 0,
        nod: fV = 0,
        tilt: KV = 0,
        legs: yV = [0, 0],
        arms: IV = 0,
        spread: dV = 0
      } = GV, XV = si * Math.cos(lV) - Ni * Math.sin(lV), MV = si * Math.sin(lV) + Ni * Math.cos(lV), LV = FV([0, -kV, iV]);
      return {
        LowerBody: {
          timeFraction: VV,
          position: LV,
          rotation: FV([0, 0, 0])
        },
        UpperBody: {
          timeFraction: VV,
          position: LV,
          rotation: FV([lV, 0, KV])
        },
        HeadMesh: {
          timeFraction: VV,
          position: FV([0, XV - si - kV, MV - Ni + iV]),
          rotation: FV([lV + fV, 0, KV])
        },
        LegLeftMesh: {
          timeFraction: VV,
          rotation: FV([yV[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: VV,
          rotation: FV([yV[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: VV,
          rotation: FV([IV, 0, dV])
        },
        ArmRightMesh: {
          timeFraction: VV,
          rotation: FV([IV, 0, -dV])
        }
      }
    }

    function Vl(VV, GV, FV) {
      return xi(Qi, VV, GV, FV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Gl(VV) {
      return "number" === typeof VV ? [VV, VV] : VV
    }

    function Fl(VV, GV, FV) {
      const {
        rise: kV = 0,
        shift: iV = 0,
        torso: lV = 0,
        twist: fV = 0,
        tilt: KV = 0,
        nod: yV = 0,
        cock: IV = 0,
        arms: dV = 0,
        spread: XV = 0
      } = GV, [MV, LV] = Gl(dV), [jV, RV] = Gl(XV);
      return {
        TorsoNode: {
          timeFraction: VV,
          position: FV([0, kV, iV]),
          rotation: FV([lV, fV, KV])
        },
        HeadMesh: {
          timeFraction: VV,
          rotation: FV([yV, 0, IV])
        },
        ArmLeftMesh: {
          timeFraction: VV,
          rotation: FV([MV, 0, jV])
        },
        ArmRightMesh: {
          timeFraction: VV,
          rotation: FV([LV, 0, -RV])
        }
      }
    }
    const kl = [1.0625, -1, 0];

    function il(VV) {
      return "number" === typeof VV ? [VV, VV] : VV
    }

    function ll(VV, GV, FV) {
      const {
        drop: kV = 0,
        shift: iV = 0,
        torso: lV = 0,
        tilt: fV = 0,
        nod: KV = 0,
        cock: yV = 0,
        legs: IV = [0, 0],
        arms: dV = 0,
        spread: XV = 0
      } = GV, [MV, LV] = il(dV), [jV, RV] = il(XV), eV = -lV, gV = -fV, [YV, wV, oV] = function(VV, GV) {
        const [FV, kV, iV] = [-kl[0], kl[1], -kl[2]], lV = FV * Math.cos(GV) - kV * Math.sin(GV), fV = FV * Math.sin(GV) + kV * Math.cos(GV);
        return [lV - FV, -(fV * Math.cos(VV) - iV * Math.sin(VV) - kV), fV * Math.sin(VV) + iV * Math.cos(VV) - iV]
      }(eV, gV), OV = FV([0, -kV, iV]);
      return {
        TorsoNode: {
          timeFraction: VV,
          position: FV([YV, wV - kV, oV + iV]),
          rotation: FV([eV, 0, gV])
        },
        HeadMesh: {
          timeFraction: VV,
          rotation: FV([-KV, 0, -yV])
        },
        ArmLeftMesh: {
          timeFraction: VV,
          rotation: FV([-MV, 0, -jV])
        },
        ArmRightMesh: {
          timeFraction: VV,
          rotation: FV([-LV, 0, RV])
        },
        LegLeftMesh: {
          timeFraction: VV,
          position: OV,
          rotation: FV([-IV[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: VV,
          position: OV,
          rotation: FV([-IV[1], 0, 0])
        }
      }
    }
    var fl = FV(42060),
      Kl = FV(65393),
      yl = FV(42055);

    function Il(VV, GV, FV) {
      var kV, iV;
      const lV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return VV + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - VV) * FV
        },
        [fV, KV] = null !== (kV = VV.legs) && void 0 !== kV ? kV : [0, 0],
        [yV, IV] = null !== (iV = GV.legs) && void 0 !== iV ? iV : [0, 0];
      return {
        drop: lV(VV.drop, GV.drop),
        shift: lV(VV.shift, GV.shift),
        torso: lV(VV.torso, GV.torso),
        nod: lV(VV.nod, GV.nod),
        tilt: lV(VV.tilt, GV.tilt),
        legs: [lV(fV, yV), lV(KV, IV)],
        arms: lV(VV.arms, GV.arms),
        spread: lV(VV.spread, GV.spread)
      }
    }
    const dl = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Xl = Vl(4400, !0, [
        [0, dl],
        [.16, {
          ...dl,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, dl],
        [.44, {
          ...dl,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Il(dl, zi, .7)],
        [.66, Il(dl, zi, .78)],
        [.74, Il(dl, bi, .65)],
        [.86, {
          ...dl,
          drop: .14
        }],
        [1, dl]
      ], "catmull-rom-spline"),
      Ml = {
        ...dl,
        drop: .14,
        torso: .3,
        spread: .4
      },
      Ll = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      jl = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Rl = {
        caveGolem: Xl,
        magmaGolem: Vl(3600, !0, [
          [0, Ml],
          [.12, {
            ...Ml,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Ml,
            tilt: -.08
          }],
          [.4, {
            ...Ml,
            tilt: .06,
            drop: .11
          }],
          [.52, Il(Ml, zi, .9)],
          [.62, Il(Ml, bi, .8)],
          [.7, Il(Ml, bi, .45)],
          [.78, Il(Ml, bi, .85)],
          [.9, {
            ...Ml,
            drop: .17
          }],
          [1, Ml]
        ], "catmull-rom-spline"),
        frostWraith: function(VV, GV, FV) {
          return xi(Fl, VV, GV, FV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, Ll],
          [.14, {
            ...Ll,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...Ll,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...Ll,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...Ll,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...Ll,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...Ll,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...Ll,
            rise: .16,
            tilt: -.04
          }],
          [1, Ll]
        ], "catmull-rom-spline"),
        tikiTerror: function(VV, GV, FV) {
          return xi(ll, VV, GV, FV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, jl],
          [.16, {
            ...jl,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, jl],
          [.44, {
            ...jl,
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
            ...jl,
            drop: .1
          }],
          [1, jl]
        ], "catmull-rom-spline")
      },
      el = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      gl = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Yl = Object.fromEntries(Object.entries(Rl).map((VV => {
        let [GV, FV] = VV;
        return [GV, (0, yl.d)((0, fl.e)(FV), GV)]
      })));

    function wl(VV) {
      const GV = function(VV) {
        var GV;
        const FV = (0, Kl.b)(VV).poseRig;
        return null !== (GV = gl[VV]) && void 0 !== GV ? GV : void 0 === FV ? null : el[FV]
      }(VV);
      return null === GV ? null : Yl[GV]
    }

    function ol(VV) {
      return {
        "--difficulty-colour": VV
      }
    }
    const Ol = (0, AV.lazy)((() => (0, ni.c)(FV.e(290).then((() => FV(67926))), (VV => VV.MobPreview))));

    function tl(VV) {
      var GV, FV, kV;
      let {
        picker: iV,
        controller: lV
      } = VV;
      const {
        t: fV
      } = (0, Xi.D)(), KV = Ai(), {
        page: yV
      } = iV;
      return (0, Li.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: KV,
        onKeyDown: VV => {
          "ArrowLeft" === VV.key ? (VV.preventDefault(), VV.stopPropagation(), lV.previous()) : "ArrowRight" === VV.key ? (VV.preventDefault(), VV.stopPropagation(), lV.next()) : qi(VV)
        },
        style: ol(yV.colour),
        children: [(0, Li.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Li.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: iV.dungeonName
          }), (0, Li.jsx)(ti.g, {
            padIgnore: !0,
            onClick: lV.dismiss
          })]
        }), (0, Li.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Li.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Li.jsx)(ti.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !iV.canPrevious,
              onClick: lV.previous,
              children: (0, Li.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Li.jsx)(Hi.e, {
                  name: "angle-up"
                })
              })
            }), (0, Li.jsxs)("div", {
              className: ii()("SkyblockBossPickerBoss", {
                Locked: !yV.unlocked
              }),
              children: [null !== yV.bossMobType && (0, Li.jsx)(AV.Suspense, {
                fallback: (0, Li.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Li.jsx)(Ol, {
                  className: "SkyblockBossPickerModel",
                  mobType: yV.bossMobType,
                  variation: yV.bossMobVariation,
                  animation: null !== (GV = wl(yV.bossMobType)) && void 0 !== GV ? GV : void 0
                })
              }), null === yV.bossMobType && (0, Li.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Li.jsx)(ti.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !iV.canNext,
              onClick: lV.next,
              children: (0, Li.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Li.jsx)(Hi.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Li.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Li.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [yV.beaten && (0, Li.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), yV.label]
            }), (0, Li.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (FV = yV.bossName) && void 0 !== FV ? FV : "???"
            }), (0, Li.jsxs)("span", {
              className: ii()("SkyblockBossPickerRecord", {
                Locked: null !== yV.lockedHint
              }),
              children: [null !== yV.lockedHintHighlight && (0, Li.jsxs)(Li.Fragment, {
                children: [yV.lockedHintHighlight.before, (0, Li.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: ol(yV.lockedHintHighlight.colour),
                  children: [null !== yV.lockedHintHighlight.icon && (0, Li.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Li.jsx)(yi.e, {
                      itemName: yV.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), yV.lockedHintHighlight.name]
                }), yV.lockedHintHighlight.after]
              }), null === yV.lockedHintHighlight && (null !== (kV = yV.lockedHint) && void 0 !== kV ? kV : yV.summary)]
            })]
          }), (0, Li.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: iV.pages.map((VV => (0, Li.jsx)("span", {
              className: ii()("SkyblockBossPickerDot", {
                Current: VV.current,
                Locked: !VV.unlocked
              }),
              style: ol(VV.colour)
            }, VV.difficulty)))
          }), (0, Li.jsx)(ti.l, {
            className: "SkyblockBossPickerFight",
            disabled: !yV.unlocked,
            onClick: lV.enter,
            children: fV("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function ql(VV) {
      let {
        dungeon: GV,
        select: FV
      } = VV;
      return (0, Li.jsxs)(ti.d, {
        className: ii()("SkyblockDungeonCard", {
          Selected: GV.selected
        }),
        onClick: () => {
          FV(GV.id)
        },
        children: [(0, Li.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Li.jsx)("strong", {
            children: GV.name
          }), (0, Li.jsx)("span", {
            children: GV.beatenSummary
          })]
        }), (0, Li.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: GV.difficulties.map((VV => (0, Li.jsxs)("span", {
            className: ii()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: VV.beaten
            }),
            style: ol(VV.colour),
            title: VV.summary,
            children: [VV.beaten && (0, Li.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), VV.label]
          }, VV.difficulty)))
        })]
      })
    }

    function Al(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(bG, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)(),
        iV = Ai();
      return FV.enabled ? (0, Li.jsxs)(Oi.d, {
        show: FV.open,
        close: GV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [FV.picker && (0, Li.jsx)(tl, {
          picker: FV.picker,
          controller: GV
        }), !FV.picker && (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: iV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: kV("skyblockGame:dungeons")
              }), (0, Li.jsx)("p", {
                children: kV("skyblockGame:dungeonsIntro")
              })]
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              onClick: GV.dismiss
            })]
          }), (0, Li.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Li.jsx)("div", {
              className: "SkyblockDungeonList",
              children: FV.dungeons.map((VV => (0, Li.jsx)(ql, {
                dungeon: VV,
                select: GV.select
              }, VV.id)))
            }), FV.detail && (0, Li.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Li.jsx)("h3", {
                children: FV.detail.name
              }), (0, Li.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: FV.detail.difficulties.map((VV => (0, Li.jsxs)("li", {
                  className: ii()("SkyblockDungeonRecord", {
                    Beaten: VV.beaten
                  }),
                  children: [(0, Li.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: ol(VV.colour),
                    children: [VV.beaten && (0, Li.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), VV.label]
                  }), (0, Li.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: VV.summary
                  })]
                }, VV.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Tl(VV) {
      let {
        collection: GV,
        select: FV
      } = VV;
      return (0, Li.jsxs)(ti.d, {
        className: ii()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: GV.selected,
          Locked: GV.locked
        }),
        ariaPressed: GV.selected,
        onClick: () => {
          FV(GV.id)
        },
        children: [(0, Li.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Li.jsx)(yi.e, {
            itemName: GV.icon,
            amount: 0
          })
        }), (0, Li.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Li.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Li.jsx)("strong", {
              children: GV.name
            }), (0, Li.jsx)("span", {
              children: GV.tier
            })]
          }), (0, Li.jsx)(Ti, {
            percent: GV.percent,
            label: `${GV.name}: ${GV.progress}`
          }), (0, Li.jsx)("span", {
            className: "SkyblockSkillXp",
            children: GV.progress
          })]
        })]
      })
    }

    function cl(VV) {
      let {
        collection: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)();
      return (0, Li.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Li.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Li.jsx)(yi.e, {
            itemName: GV.icon,
            amount: 0
          })
        }), (0, Li.jsx)("h3", {
          children: GV.name
        }), (0, Li.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: GV.tier
        }), (0, Li.jsx)("p", {
          children: GV.locked ? FV("skyblockGame:collectionLocked") : GV.count
        }), null !== GV.nextReward && (0, Li.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Li.jsx)("strong", {
            children: FV("skyblockGame:collectionNextReward")
          }), (0, Li.jsx)("span", {
            children: GV.nextReward
          })]
        }), (0, Li.jsx)(Ti, {
          percent: GV.percent,
          label: GV.progress
        }), (0, Li.jsx)("p", {
          children: GV.progress
        })]
      })
    }

    function pl(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(YF, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)(),
        iV = Ai();
      return FV.enabled ? (0, Li.jsx)(Oi.d, {
        show: FV.open,
        close: GV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: iV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: kV("skyblockGame:collections")
              }), (0, Li.jsxs)("p", {
                children: [kV("skyblockGame:collectionsIntro"), " ", FV.tiersUnlocked]
              })]
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              onClick: GV.dismiss
            })]
          }), (0, Li.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: FV.categories.map((VV => (0, Li.jsxs)(ti.d, {
              className: ii()("SkyblockCollectionCategory", {
                Selected: VV.selected
              }),
              ariaPressed: VV.selected,
              padTabSelected: VV.selected,
              onClick: () => {
                GV.selectCategory(VV.id)
              },
              children: [(0, Li.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Li.jsx)(yi.e, {
                  itemName: VV.icon,
                  amount: 0
                })
              }), (0, Li.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Li.jsx)("strong", {
                  children: VV.label
                }), (0, Li.jsx)("span", {
                  children: VV.tiers
                })]
              })]
            }, VV.id)))
          }), (0, Li.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, Li.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: FV.collections.map((VV => (0, Li.jsx)(Tl, {
                collection: VV,
                select: GV.select
              }, VV.id)))
            }), FV.detail && (0, Li.jsx)(cl, {
              collection: FV.detail
            })]
          })]
        })
      }) : null
    }
    const al = ["completed", "active", "available", "locked"],
      Bl = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function ml(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(mF, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)(),
        iV = Ai();
      return FV.enabled ? (0, Li.jsx)(Oi.d, {
        show: FV.open,
        close: GV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: iV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: kV("skyblockDevQuests:title")
              }), (0, Li.jsx)("p", {
                children: kV("skyblockDevQuests:intro")
              })]
            }), (0, Li.jsx)(ti.g, {
              onClick: GV.dismiss
            })]
          }), (0, Li.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [al.map((VV => (0, Li.jsx)("span", {
              className: ii()("SkyblockQuestGraphLegendState", VV),
              children: kV(`skyblockDevQuests:state_${VV}`)
            }, VV))), Bl.map((VV => (0, Li.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Li.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Li.jsx)("line", {
                  className: ii()("SkyblockQuestGraphEdge", VV),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), kV(`skyblockDevQuests:edge_${VV}`)]
            }, VV)))]
          }), (0, Li.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Li.jsxs)("div", {
              className: ii()("SkyblockQuestGraphCanvas", {
                Planning: FV.planning
              }),
              style: {
                width: FV.width,
                height: FV.height
              },
              children: [(0, Li.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: FV.width,
                height: FV.height,
                "aria-hidden": "true",
                children: [(0, Li.jsx)("defs", {
                  children: (0, Li.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Li.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), FV.edges.map((VV => (0, Li.jsx)("path", {
                  className: ii()("SkyblockQuestGraphEdge", VV.kind, {
                    InPlan: VV.inPlan
                  }),
                  d: VV.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, VV.key)))]
              }), FV.nodes.map((VV => (0, Li.jsxs)("button", {
                type: "button",
                className: ii()("SkyblockQuestGraphNode", VV.state, {
                  InPlan: VV.inPlan,
                  Hovered: VV.hovered
                }),
                style: {
                  left: VV.left,
                  top: VV.top,
                  width: 190,
                  height: 52
                },
                title: VV.id,
                onMouseEnter: () => {
                  GV.hover(VV.id)
                },
                onMouseLeave: () => {
                  GV.hover(null)
                },
                onFocus: () => {
                  GV.hover(VV.id)
                },
                onBlur: () => {
                  GV.hover(null)
                },
                onClick: () => {
                  GV.jump(VV.id)
                },
                children: [(0, Li.jsx)("strong", {
                  children: VV.name
                }), (0, Li.jsx)("span", {
                  children: VV.detail
                })]
              }, VV.id)))]
            })
          })]
        })
      }) : null
    }
    const Dl = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      Cl = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${HF}ms`,
        "--forge-duration": "2150ms"
      },
      Ul = Array.from({
        length: 18
      }, ((VV, GV) => ({
        "--ember-left": `${(4+92*(.618034*GV%1)).toFixed(1)}%`,
        "--ember-size": 3 + GV % 3 * 2 + "px",
        "--ember-drift": 14 * (GV % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*GV%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*GV%8).toFixed(2)}s`
      })));

    function Jl(VV) {
      if (VV.style.removeProperty("--part-size"), null === VV.parentElement || "wrap" === getComputedStyle(VV.parentElement).flexWrap) return;
      const GV = [...VV.children],
        FV = getComputedStyle(VV),
        kV = parseFloat(FV.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        iV = (VV.clientHeight - parseFloat(FV.rowGap) * (GV.length - 1)) / GV.length,
        lV = GV.map((VV => {
          const GV = getComputedStyle(VV),
            FV = VV.querySelector("h3"),
            lV = VV.querySelector(".SkyblockForgeParts");
          if (null === FV || null === lV) return kV;
          const fV = iV - parseFloat(GV.paddingTop) - parseFloat(GV.paddingBottom) - FV.offsetHeight - parseFloat(getComputedStyle(FV).marginBottom),
            KV = parseFloat(getComputedStyle(lV).columnGap),
            yV = lV.children.length;
          let IV = 0;
          for (let kV = 1; kV <= yV; kV++) {
            const VV = Math.ceil(yV / kV);
            IV = Math.max(IV, Math.min((lV.clientWidth - KV * (kV - 1)) / kV, (fV - KV * (VV - 1)) / VV))
          }
          return IV
        }));
      VV.style.setProperty("--part-size", `${Math.floor(Math.max(kV,Math.min(...lV)))}px`)
    }

    function El(VV) {
      var GV, FV, kV, iV, lV;
      let {
        controller: fV
      } = VV;
      const KV = (0, Mi.f)(hF, fV.getSnapshot()),
        {
          t: yV
        } = (0, Xi.D)(),
        IV = Ai(),
        dV = function() {
          const VV = (0, AV.useRef)(null),
            GV = (0, AV.useRef)(null);
          return (0, AV.useLayoutEffect)((() => {
            null !== VV.current && Jl(VV.current)
          })), (0, AV.useCallback)((FV => {
            var kV;
            null === (kV = GV.current) || void 0 === kV || kV.disconnect(), GV.current = null, VV.current = FV, null !== FV && (GV.current = new ResizeObserver((() => {
              Jl(FV)
            })), GV.current.observe(FV))
          }), [])
        }(),
        XV = function(VV) {
          const GV = (0, AV.useRef)(null);
          return (0, AV.useLayoutEffect)((() => {
            const VV = GV.current;
            if (null !== VV) {
              VV.style.removeProperty("font-size");
              for (let GV = 1.7; GV > 1.1 && VV.scrollWidth > VV.clientWidth; GV -= .1) VV.style.fontSize = GV - .1 + "rem"
            }
          }), [VV]), (0, AV.useCallback)((VV => {
            GV.current = VV
          }), [])
        }(null === (GV = KV.preview) || void 0 === GV ? void 0 : GV.name),
        LV = (0, AV.useRef)(null),
        jV = (0, AV.useRef)({}),
        RV = KV.forging,
        eV = null !== (FV = null === RV || void 0 === RV ? void 0 : RV.preview.tier) && void 0 !== FV ? FV : 0,
        gV = null !== (kV = null === RV || void 0 === RV ? void 0 : RV.preview.named) && void 0 !== kV && kV,
        YV = (0, AV.useMemo)((() => {
          return null === RV ? null : {
            flames: (VV = eV, GV = gV, Array.from({
              length: 26 + 6 * VV + (GV ? 20 : 0)
            }, ((VV, GV) => {
              const FV = GV < 6,
                kV = Math.random() * Math.PI * 2,
                iV = FV ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                lV = Math.cos(kV) * iV,
                fV = Math.sin(kV) * iV - 2 - 3 * Math.random(),
                KV = Math.random(),
                [yV, IV, dV] = FV ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : KV < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : KV < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [KV < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": yV,
                "--x0": `${(.15*lV).toFixed(2)}rem`,
                "--y0": `${(.15*fV).toFixed(2)}rem`,
                "--x": `${lV.toFixed(2)}rem`,
                "--y": `${fV.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${IV.toFixed(2)}rem`,
                "--duration": `${Math.round(dV)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: sF(eV, gV)
          };
          var VV, GV
        }), [null === RV || void 0 === RV ? void 0 : RV.id]);
      if (!KV.enabled) return null;
      const wV = KV.preview,
        oV = KV.arriving,
        OV = null !== oV && !oV.sameSword,
        tV = null !== wV && (0, Li.jsx)(yi.e, {
          itemName: wV.baseSword,
          amount: 0,
          enchantmentTier: wV.enchantmentTier
        });
      return (0, Li.jsx)(Oi.d, {
        show: KV.open,
        close: fV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: IV,
          onKeyDown: qi,
          children: [(0, Li.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Ul.map(((VV, GV) => (0, Li.jsx)("span", {
              style: VV
            }, GV)))
          }), (0, Li.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: yV("skyblockGame:forgeTitle")
              }), (0, Li.jsx)("p", {
                children: yV("skyblockGame:forgeIntro")
              })]
            }), (0, Li.jsx)(ti.g, {
              onClick: fV.dismiss
            })]
          }), (0, Li.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Li.jsx)("div", {
              ref: dV,
              className: ii()("SkyblockForgeSlots", {
                Locked: null !== RV
              }),
              children: KV.slots.map((VV => (0, Li.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Li.jsx)("h3", {
                  children: VV.label
                }), (0, Li.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: VV.parts.map((GV => (0, Li.jsx)("button", {
                    type: "button",
                    className: ii()("SkyblockForgePart", {
                      Selected: GV.selected,
                      Missing: GV.placeholder
                    }),
                    disabled: GV.placeholder,
                    title: GV.placeholder ? yV("skyblockGame:forgePickParts") : GV.itemName,
                    "aria-pressed": GV.selected,
                    onClick: () => {
                      fV.select(VV.kind, GV.material)
                    },
                    children: (0, Li.jsx)(yi.e, {
                      itemName: GV.itemName,
                      amount: GV.owned
                    })
                  }, GV.material)))
                })]
              }, VV.kind)))
            }), (0, Li.jsxs)("div", {
              className: ii()("SkyblockForgeAnvil", {
                Named: null === wV || void 0 === wV ? void 0 : wV.named
              }),
              style: {
                "--tier": null === wV ? "transparent" : MV.db[wV.enchantmentTier]
              },
              children: [(0, Li.jsxs)("div", {
                className: ii()("SkyblockForgeAltar", {
                  Forging: null !== RV
                }),
                style: null === RV ? void 0 : Cl,
                children: [(0, Li.jsxs)("div", {
                  className: ii()("SkyblockForgeMount", {
                    Arrive: null !== oV
                  }),
                  children: [null === wV && (0, Li.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Li.jsx)(yi.e, {
                      itemName: KV.unformedSword,
                      amount: 0
                    })
                  }), null !== wV && (0, Li.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== wV && null === RV && (0, Li.jsx)("div", {
                    ref: LV,
                    className: "SkyblockForgeFloat",
                    children: (0, Li.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: tV
                    })
                  }), null !== wV && (0, Li.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: xF.map(((VV, GV) => (0, Li.jsx)("span", {
                      className: ii()({
                        Rune: "" !== VV.rune
                      }),
                      style: VV.style,
                      children: VV.rune
                    }, GV)))
                  }), null !== RV && null !== YV && (0, Li.jsxs)(Li.Fragment, {
                    children: [(0, Li.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Li.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: YV.flames.map(((VV, GV) => (0, Li.jsx)("span", {
                        style: VV
                      }, GV)))
                    }), (0, Li.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: jV.current,
                      children: (0, Li.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: tV
                      })
                    }), (0, Li.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Li.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (eV >= 4 || gV) && (0, Li.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Li.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: YV.sparks.map(((VV, GV) => (0, Li.jsx)("span", {
                        style: VV
                      }, GV)))
                    }), (0, Li.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Li.jsx)("p", {
                  className: ii()("SkyblockForgeStatus", null === (iV = KV.status) || void 0 === iV ? void 0 : iV.tone),
                  children: null === (lV = KV.status) || void 0 === lV ? void 0 : lV.text
                })]
              }), null === wV && (0, Li.jsx)("p", {
                className: ii()("SkyblockForgeName Waiting", {
                  ArriveText: OV
                }),
                children: yV(KV.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== wV && (0, Li.jsx)("h3", {
                ref: XV,
                className: ii()("SkyblockForgeName", {
                  ArriveText: OV
                }),
                title: wV.name,
                children: wV.name
              }), (null === wV || void 0 === wV ? void 0 : wV.named) && (0, Li.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: yV("skyblockGame:forgeSecret")
              }), (0, Li.jsxs)(ti.l, {
                className: "SkyblockForgeButton",
                disabled: !KV.canForge,
                title: null === wV ? void 0 : yV("skyblockGame:forgeCoalOwned", {
                  owned: String(KV.coalOwned)
                }),
                onClick: () => {
                  jV.current = function(VV) {
                    const GV = null === VV ? "none" : getComputedStyle(VV).transform,
                      FV = new DOMMatrixReadOnly("none" === GV ? void 0 : GV);
                    return {
                      "--settle-y": `${FV.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(FV.b,FV.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(LV.current), bF(), fV.forge(!(0, CG.e)())
                },
                children: [yV("skyblockGame:forgeButton"), null !== wV && (0, Li.jsxs)("span", {
                  className: ii()("SkyblockForgeCost", {
                    Short: wV.coalShort
                  }),
                  children: [(0, Li.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Li.jsx)(yi.e, {
                      itemName: EF.b,
                      amount: 0
                    })
                  }), wV.coalCost]
                })]
              })]
            }), (0, Li.jsxs)("div", {
              className: ii()("SkyblockForgeDetails", {
                Named: null === wV || void 0 === wV ? void 0 : wV.named
              }),
              children: [(0, Li.jsx)("p", {
                className: ii()("SkyblockForgeLore", {
                  ArriveText: OV
                }),
                title: null === wV || void 0 === wV ? void 0 : wV.lore,
                children: null === wV || void 0 === wV ? void 0 : wV.lore
              }), (0, Li.jsxs)("dl", {
                className: ii()("SkyblockForgeStats", {
                  ArriveText: OV
                }),
                children: [null === wV && Dl.map((VV => (0, Li.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Li.jsx)("dt", {
                    children: yV(VV)
                  }), (0, Li.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, VV))), null === wV || void 0 === wV ? void 0 : wV.stats.map((VV => (0, Li.jsxs)("div", {
                  className: ii()("SkyblockForgeStat", {
                    Better: VV.better
                  }),
                  children: [(0, Li.jsx)("dt", {
                    children: VV.label
                  }), (0, Li.jsx)("dd", {
                    children: VV.value
                  })]
                }, VV.label)))]
              }), (0, Li.jsx)("ul", {
                className: ii()("SkyblockForgeEffects", {
                  ArriveText: OV
                }),
                children: null === wV || void 0 === wV ? void 0 : wV.effects.map((VV => (0, Li.jsx)("li", {
                  children: VV
                }, VV)))
              })]
            })]
          })]
        })
      })
    }
    var ul = FV(65719);

    function rl(VV) {
      let {
        itemName: GV,
        amount: FV,
        owned: kV
      } = VV;
      return (0, Li.jsxs)("span", {
        className: ii()("SmugglerPackPrice", {
          Short: FV > kV
        }),
        children: [(0, Li.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Li.jsx)(yi.e, {
            itemName: GV,
            amount: 0
          })
        }), (0, Li.jsx)("span", {
          children: (0, di.f)(FV)
        })]
      })
    }

    function Zl(VV, GV) {
      return GV.justBought ? VV.justBought : GV.soldOut ? VV.soldOut : VV.buy
    }

    function Wl(VV) {
      let {
        keys: GV,
        deal: FV,
        pending: kV,
        boughtCount: iV,
        onBuy: lV
      } = VV;
      const {
        t: fV
      } = (0, Xi.D)(), KV = function(VV) {
        return VV.prices.every((VV => {
          let {
            amount: GV,
            owned: FV
          } = VV;
          return GV <= FV
        }))
      }(FV);
      return (0, Li.jsxs)("div", {
        className: ii()("SmugglerPackPocket", {
          Bought: FV.justBought,
          Unaffordable: !KV,
          SoldOut: FV.soldOut && !FV.justBought
        }),
        children: [(0, Li.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Li.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Li.jsx)(yi.e, {
            itemName: FV.itemName,
            amount: 0,
            enchantmentTier: FV.enchantmentTier
          }), FV.amount > 1 && (0, Li.jsx)("span", {
            className: "SmugglerPackAmount",
            children: fV(GV.amount, {
              amount: FV.amount
            })
          })]
        }), (0, Li.jsx)("h3", {
          children: FV.displayName
        }), (0, Li.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Li.jsx)("div", {
            className: "SmugglerPackPrices",
            children: FV.prices.map((VV => (0, Li.jsx)(rl, {
              ...VV
            }, VV.itemName)))
          }), (0, Li.jsx)(ti.d, {
            className: "SmugglerPackBuy",
            disabled: FV.soldOut || !KV || kV,
            onClick: () => {
              lV(FV.slot)
            },
            children: fV(Zl(GV, FV))
          })]
        })]
      }, FV.justBought ? iV : 0)
    }

    function vl(VV) {
      let {
        keys: GV,
        open: FV,
        onDismiss: kV,
        wallet: iV,
        deals: lV,
        rotatesAtMs: fV,
        status: KV,
        pending: yV,
        boughtCount: IV,
        onBuy: dV,
        panelRef: XV,
        onKeyDown: MV
      } = VV;
      const {
        t: LV
      } = (0, Xi.D)(), jV = (0, ul.e)(GV, fV, FV);
      return (0, Li.jsx)(Oi.d, {
        show: FV,
        close: kV,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: XV,
          onKeyDown: MV,
          children: [(0, Li.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Li.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Li.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "smugglerPackTitle",
                children: LV(GV.title)
              }), (0, Li.jsx)("p", {
                children: LV(GV.intro)
              })]
            }), (0, Li.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Li.jsx)("div", {
                className: "SmugglerPackWallet",
                children: iV.map((VV => {
                  let {
                    itemName: GV,
                    amount: FV
                  } = VV;
                  return (0, Li.jsx)(rl, {
                    itemName: GV,
                    amount: FV,
                    owned: FV
                  }, GV)
                }))
              }), (0, Li.jsx)(ti.g, {
                onClick: kV
              })]
            })]
          }), (0, Li.jsx)("div", {
            className: "SmugglerPackPockets",
            children: lV.map((VV => (0, Li.jsx)(Wl, {
              keys: GV,
              deal: VV,
              pending: yV,
              boughtCount: IV,
              onBuy: dV
            }, VV.slot)))
          }), (0, Li.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Li.jsx)("span", {
              className: "SmugglerPackRotates",
              children: jV
            }), null !== KV && (0, Li.jsx)("span", {
              className: ii()("SmugglerPackStatus", KV.tone),
              children: KV.text
            })]
          })]
        })
      })
    }
    const Sl = "Doom Rivet",
      Pl = "Doom Crest",
      Hl = {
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

    function nl(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(Gk, GV.getSnapshot()),
        kV = Ai();
      return FV.enabled ? (0, Li.jsx)(vl, {
        keys: Hl,
        open: FV.open,
        onDismiss: GV.dismiss,
        wallet: [{
          itemName: Sl,
          amount: FV.rivetsOwned
        }, {
          itemName: Pl,
          amount: FV.crestsOwned
        }],
        deals: FV.deals.map((VV => ({
          ...VV,
          prices: [{
            itemName: Sl,
            amount: VV.rivets,
            owned: FV.rivetsOwned
          }, {
            itemName: Pl,
            amount: VV.crests,
            owned: FV.crestsOwned
          }].filter((VV => {
            let {
              amount: GV
            } = VV;
            return GV > 0
          }))
        }))),
        rotatesAtMs: FV.rotatesAtMs,
        status: FV.status,
        pending: FV.pending,
        boughtCount: FV.boughtCount,
        onBuy: GV.buy,
        panelRef: kV,
        onKeyDown: qi
      }) : null
    }

    function xl(VV) {
      let {
        phase: GV,
        className: FV
      } = VV;
      return (0, Li.jsx)("span", {
        className: ii()("SkyblockMoon", `Moon-${GV}`, FV),
        "aria-hidden": "true"
      })
    }

    function sl(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(ik, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)();
      return FV.enabled ? (0, Li.jsx)(fi.f, {
        placement: "statBars",
        children: (0, Li.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: ii()("SkyblockPassageChip", FV.open && "Open"),
          "aria-label": kV("skyblockGame:passageChipLabel", {
            phase: FV.phaseName
          }),
          title: kV("skyblockGame:passageChipLabel", {
            phase: FV.phaseName
          }),
          onMouseDown: VV => {
            VV.preventDefault()
          },
          onClick: GV.toggle,
          children: (0, Li.jsx)(xl, {
            phase: FV.phase
          }, FV.phase)
        })
      }) : null
    }

    function Nl(VV) {
      let {
        fish: GV
      } = VV;
      return (0, Li.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Li.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Li.jsx)(yi.e, {
            itemName: GV.itemName,
            amount: 0
          })
        }), (0, Li.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Li.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: GV.displayName
          }), (0, Li.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: GV.where
          })]
        })]
      })
    }

    function zl(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(ik, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)(),
        iV = Ai();
      return FV.enabled ? (0, Li.jsx)(Oi.d, {
        show: FV.open,
        close: GV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: iV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Li.jsx)(xl, {
              phase: FV.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: kV("skyblockGame:passageTitle")
              }), (0, Li.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: FV.phaseName
              })]
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              onClick: GV.dismiss
            })]
          }), (0, Li.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: kV("skyblockGame:passageIntro")
          }), (0, Li.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Li.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Li.jsx)("h3", {
                children: kV("skyblockGame:passageVisiting")
              }), (0, Li.jsx)("ul", {
                className: "SkyblockPassageList",
                children: FV.visitors.map((VV => (0, Li.jsx)(Nl, {
                  fish: VV
                }, VV.itemName)))
              })]
            }), (0, Li.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== FV.resting && (0, Li.jsxs)(Li.Fragment, {
                children: [(0, Li.jsx)("h3", {
                  children: kV("skyblockGame:passageResting")
                }), (0, Li.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Li.jsx)(Nl, {
                    fish: FV.resting
                  })
                })]
              }), (0, Li.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Li.jsx)(xl, {
                  phase: FV.nextPhase
                }), (0, Li.jsx)("span", {
                  children: FV.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function bl() {
      return (0, Li.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((VV => (0, Li.jsx)("i", {
          style: {
            "--sparkle-index": VV
          }
        }, VV)))
      })
    }

    function hl(VV) {
      var GV;
      let {
        charm: FV,
        view: kV,
        controller: iV
      } = VV;
      const {
        t: lV
      } = (0, Xi.D)(), fV = kV.shop, KV = (null === (GV = kV.sparkle) || void 0 === GV ? void 0 : GV.id) === FV.id;
      return (0, Li.jsxs)("li", {
        className: ii()("SkyblockLampLightCharm", FV.owned && "Owned", FV.socketed && "Socketed"),
        children: [KV && (0, Li.jsx)(bl, {}, kV.sparkle.count), (0, Li.jsx)("h4", {
          children: FV.name
        }), (0, Li.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: FV.effect
        }), (0, Li.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: FV.lines.map((VV => (0, Li.jsxs)("li", {
            className: ii()("SkyblockLampLightOddsLine", "better" === VV.tone ? "Better" : "worse" === VV.tone ? "Worse" : "Same"),
            children: [(0, Li.jsx)("span", {
              className: "Before",
              children: VV.before
            }), (0, Li.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Li.jsx)("span", {
              className: "After",
              children: VV.after
            })]
          }, VV.label)))
        }), (0, Li.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: FV.owned ? FV.socketed ? (0, Li.jsxs)(Li.Fragment, {
            children: [(0, Li.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: lV("skyblockGame:lampLightSocketed")
            }), (0, Li.jsx)(ti.W, {
              disabled: !kV.canCommand,
              ariaLabel: lV("skyblockGame:lampLightRemoveLabel", {
                charm: FV.name
              }),
              onClick: () => {
                iV.socket(null)
              },
              children: lV("skyblockGame:lampLightRemove")
            })]
          }) : (0, Li.jsx)(ti.d, {
            disabled: !kV.canCommand || !fV.heldRod,
            ariaLabel: lV("skyblockGame:lampLightSocketLabel", {
              charm: FV.name
            }),
            onClick: () => {
              iV.socket(FV.id)
            },
            children: lV("skyblockGame:lampLightSocket")
          }) : (0, Li.jsx)(ti.d, {
            disabled: !kV.canCommand || !FV.affordable,
            ariaLabel: lV("skyblockGame:lampLightBuyLabel", {
              item: FV.name,
              cost: FV.cost
            }),
            onClick: () => {
              iV.buy(FV.id)
            },
            children: FV.cost
          })
        })]
      })
    }

    function Ql(VV) {
      var GV;
      let {
        tint: FV,
        view: kV,
        controller: iV
      } = VV;
      const {
        t: lV
      } = (0, Xi.D)();
      return (0, Li.jsxs)("li", {
        className: ii()("SkyblockLampLightTint", FV.wearing && "Wearing"),
        style: {
          "--tint-colour": FV.colour
        },
        children: [(null === (GV = kV.sparkle) || void 0 === GV ? void 0 : GV.id) === FV.id && (0, Li.jsx)(bl, {}, kV.sparkle.count), (0, Li.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Li.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: FV.name
        }), FV.wearing ? (0, Li.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: lV("skyblockGame:lampLightWearing")
        }) : (0, Li.jsx)(ti.d, {
          disabled: !kV.canCommand || !FV.owned && !FV.affordable,
          ariaLabel: FV.owned ? lV("skyblockGame:lampLightWearLabel", {
            tint: FV.name
          }) : lV("skyblockGame:lampLightBuyLabel", {
            item: FV.name,
            cost: FV.cost
          }),
          onClick: () => {
            FV.owned ? iV.wearTint(FV.id) : iV.buy(FV.id)
          },
          children: FV.owned ? lV("skyblockGame:lampLightWear") : FV.cost
        })]
      })
    }

    function Vf(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(gk, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)(),
        iV = FV.shop;
      return (0, Li.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Li.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Li.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: FV.balance
          }), (0, Li.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": FV.releasing,
            className: ii()("SkyblockLampLightSwitch", FV.releasing && "On"),
            disabled: FV.releasing ? "ready" !== FV.status : !FV.canCommand,
            onClick: () => {
              GV.setRelease(!FV.releasing)
            },
            children: [(0, Li.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Li.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), kV("skyblockGame:lampLightRelease")]
          }), (0, Li.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: kV("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== FV.notice && (0, Li.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: FV.notice
        }), null !== iV && (0, Li.jsxs)(Li.Fragment, {
          children: [(0, Li.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Li.jsx)("h3", {
              children: kV("skyblockGame:lampLightCharms")
            }), (0, Li.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: iV.oddsFor
            }), (0, Li.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((VV => (0, Li.jsx)("button", {
                type: "button",
                "aria-pressed": FV.situation === VV,
                className: ii()("SkyblockLampLightSituation", FV.situation === VV && "Selected"),
                onClick: () => {
                  GV.setSituation(VV)
                },
                children: kV("open" === VV ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, VV)))
            })]
          }), !iV.heldRod && (0, Li.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: kV("skyblockGame:lampLightHoldRod")
          }), (0, Li.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: iV.charms.map((VV => (0, Li.jsx)(hl, {
              charm: VV,
              view: FV,
              controller: GV
            }, VV.id)))
          }), (0, Li.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Li.jsx)("h3", {
              children: kV("skyblockGame:lampLightTints")
            })
          }), (0, Li.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Li.jsxs)("li", {
              className: ii()("SkyblockLampLightTint", "Islands", iV.wearingIslandColours && "Wearing"),
              children: [(0, Li.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Li.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: kV("skyblockGame:lampLightIslandColours")
              }), iV.wearingIslandColours ? (0, Li.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: kV("skyblockGame:lampLightWearing")
              }) : (0, Li.jsx)(ti.d, {
                disabled: !FV.canCommand,
                ariaLabel: kV("skyblockGame:lampLightWearLabel", {
                  tint: kV("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  GV.wearTint(null)
                },
                children: kV("skyblockGame:lampLightWear")
              })]
            }), iV.tints.map((VV => (0, Li.jsx)(Ql, {
              tint: VV,
              view: FV,
              controller: GV
            }, VV.id)))]
          })]
        })]
      })
    }

    function Gf(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(gk, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)();
      return FV.releasing ? (0, Li.jsx)(fi.f, {
        children: (0, Li.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            GV.setRelease(!1)
          },
          children: [(0, Li.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Li.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [kV("skyblockGame:lampLightReleasing"), " \xb7 ", FV.balance]
          }), (0, Li.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: kV("skyblockGame:lampLightKeepCatches")
          }), null !== FV.gained && (0, Li.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: FV.gained.text
          }, FV.gained.count)]
        })
      }) : null
    }

    function Ff(VV) {
      let {
        island: GV,
        view: FV,
        aim: kV
      } = VV;
      const {
        t: iV
      } = (0, Xi.D)(), lV = GV.featuredFish;
      return (0, Li.jsxs)("li", {
        className: ii()("SkyblockKeepersChairIsland", `Island-${GV.id}`, GV.favoured && "Aimed", !GV.relit && "Dark"),
        children: [(0, Li.jsx)("h3", {
          children: GV.name
        }), GV.relit && null !== lV ? (0, Li.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Li.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: iV("skyblockGame:keepersChairTideNotice")
          }), (0, Li.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Li.jsx)(yi.e, {
              itemName: lV.itemName,
              amount: 0
            })
          }), (0, Li.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: lV.displayName
          })]
        }) : (0, Li.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Li.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: iV("skyblockGame:keepersChairDark")
          })
        }), GV.relit && (GV.favoured ? (0, Li.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: iV("skyblockGame:keepersChairAimed")
        }) : (0, Li.jsx)(ti.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !FV.canAim,
          ariaLabel: iV("skyblockGame:keepersChairAimLabel", {
            island: GV.name
          }),
          onClick: () => {
            kV(GV.id)
          },
          children: iV("skyblockGame:keepersChairAim")
        }))]
      }, GV.favoured ? FV.aimedCount : 0)
    }

    function kf(VV) {
      let {
        controller: GV,
        lampLight: FV
      } = VV;
      const kV = (0, Mi.f)(Ik, GV.getSnapshot()),
        iV = (0, Mi.f)(gk, FV.getSnapshot()),
        [lV, fV] = (0, AV.useState)("lamp"),
        {
          t: KV
        } = (0, Xi.D)(),
        yV = Ai();
      if (!kV.enabled) return null;
      const IV = "light" === lV && iV.enabled;
      return (0, Li.jsx)(Oi.d, {
        show: kV.open,
        close: GV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: ii()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", IV && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: yV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: KV("skyblockGame:keepersChairTitle")
              }), (0, Li.jsx)("p", {
                children: KV(IV ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              ariaLabel: KV("skyblockGame:keepersChairClose"),
              onClick: GV.dismiss
            })]
          }), iV.enabled && (0, Li.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((VV => (0, Li.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === VV === IV,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === VV === IV ? "true" : void 0,
              className: ii()("SkyblockKeepersChairTab", "light" === VV === IV && "Selected"),
              onClick: () => {
                fV(VV)
              },
              children: [KV("lamp" === VV ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === VV && (0, Li.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: iV.balance
              })]
            }, VV)))
          }), (0, Li.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: IV ? (0, Li.jsx)(Vf, {
              controller: FV
            }) : (0, Li.jsx)(lf, {
              view: kV,
              controller: GV
            })
          })]
        })
      })
    }

    function lf(VV) {
      let {
        view: GV,
        controller: FV
      } = VV;
      const {
        t: kV
      } = (0, Xi.D)();
      return (0, Li.jsxs)(Li.Fragment, {
        children: [(0, Li.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: GV.islands.map((VV => (0, Li.jsx)(Ff, {
            island: VV,
            view: GV,
            aim: FV.aim
          }, VV.id)))
        }), null !== GV.almanac && (0, Li.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Li.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: kV("skyblockGame:passageTitle")
          }), (0, Li.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Li.jsx)(xl, {
              phase: GV.almanac.phase
            }), GV.almanac.phaseName]
          }), (0, Li.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Li.jsx)(xl, {
              phase: GV.almanac.nextPhase
            }), GV.almanac.next]
          })]
        }), (0, Li.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Li.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: kV("skyblockGame:keepersChairFavour")
          }), GV.aimed && (0, Li.jsx)(ti.W, {
            className: "SkyblockKeepersChairRest",
            disabled: !GV.canAim,
            onClick: () => {
              FV.aim(null)
            },
            children: kV("skyblockGame:keepersChairRest")
          })]
        }), null !== GV.status && (0, Li.jsx)("p", {
          className: ii()("SkyblockKeepersChairStatus", "refused" === GV.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: GV.status.text
        })]
      })
    }

    function ff(VV) {
      let {
        controller: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)(), kV = (0, Mi.f)(Xk, GV.getSnapshot());
      if (!kV.enabled) return null;
      const iV = kV.freshCount > 0 ? FV("skyblockGame:reachLogOpenNews", {
        count: kV.freshCount
      }) : FV("skyblockGame:reachLogOpen");
      return (0, Li.jsx)(fi.f, {
        placement: "statBars",
        children: (0, Li.jsxs)("button", {
          type: "button",
          className: ii()("SkyblockReachLogButton", kV.freshCount > 0 && "HasNews", kV.pending && "Pending"),
          "aria-label": iV,
          title: iV,
          onClick: GV.ask,
          children: [kV.news && (0, Li.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${kV.newsToken}`), (0, Li.jsx)("span", {
            className: ii()("SkyblockReachLogIcon", kV.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Li.jsx)(yi.e, {
              itemName: Lk,
              amount: 0
            })
          }, `icon:${kV.newsToken}`), kV.freshCount > 0 && (0, Li.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: kV.freshCount
          })]
        })
      })
    }

    function Kf(VV) {
      let {
        gift: GV
      } = VV;
      return (0, Li.jsx)("li", {
        className: ii()("SkyblockRegularsGift", GV.given && "Given"),
        children: GV.text
      })
    }

    function yf(VV) {
      let {
        regular: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)();
      return (0, Li.jsxs)("li", {
        className: ii()("SkyblockRegularsCard", GV.tagged ? "Tagged" : "Untagged", GV.resting && "Resting"),
        children: [(0, Li.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Li.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: GV.fishName,
            children: (0, Li.jsx)(yi.e, {
              itemName: GV.itemName,
              amount: 0
            })
          }), (0, Li.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Li.jsx)("h3", {
              children: GV.name
            }), (0, Li.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: GV.fishName
            })]
          })]
        }), (0, Li.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: GV.line
        }), (0, Li.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Li.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: GV.size
          }), GV.tagged && (0, Li.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: GV.resting ? FV("skyblockGame:regularsResting") : GV.meetings
          })]
        }), (0, Li.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: GV.chance
        }), (0, Li.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: GV.gifts.map((VV => (0, Li.jsx)(Kf, {
            gift: VV
          }, VV.text)))
        }), GV.history.length > 0 && (0, Li.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: GV.history.map(((VV, GV) => (0, Li.jsx)("li", {
            children: VV
          }, GV)))
        })]
      })
    }

    function If(VV) {
      let {
        controller: GV,
        island: FV
      } = VV;
      const {
        t: kV
      } = (0, Xi.D)(), iV = (0, Mi.f)(uk, GV.getSnapshot()), lV = iV.islands.find((VV => VV.id === FV));
      if (!iV.enabled || void 0 === lV) return null;
      const fV = kV("skyblockGame:regularsOpen");
      return (0, Li.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": fV,
        title: fV,
        onClick: () => {
          GV.openIsland(FV)
        },
        children: [(0, Li.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: kV("skyblockGame:regularsTitle")
        }), lV.regulars.map((VV => (0, Li.jsx)("span", {
          className: ii()("SkyblockRegularsStripIcon", VV.tagged && "Tagged"),
          title: VV.name,
          children: (0, Li.jsx)(yi.e, {
            itemName: VV.itemName,
            amount: 0
          })
        }, VV.id)))]
      })
    }

    function df(VV) {
      var GV;
      let {
        controller: FV
      } = VV;
      const kV = (0, Mi.f)(uk, FV.getSnapshot()),
        {
          t: iV
        } = (0, Xi.D)(),
        lV = Ai();
      if (!kV.enabled) return null;
      const fV = null !== (GV = kV.islands.find((VV => VV.id === kV.selected))) && void 0 !== GV ? GV : null;
      return (0, Li.jsx)(Oi.d, {
        show: kV.open,
        close: FV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: lV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: iV("skyblockGame:regularsTitle")
              }), (0, Li.jsx)("p", {
                children: iV("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              onClick: FV.dismiss
            })]
          }), (0, Li.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: kV.islands.map((VV => {
              const GV = VV.id === kV.selected;
              return (0, Li.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": GV,
                "data-pad-tab": !0,
                "data-pad-selected": GV ? "true" : void 0,
                className: ii()("SkyblockReachLogTab", `Island-${VV.id}`, GV && "Selected", VV.charm.given && "GoldPage"),
                onClick: () => {
                  FV.selectIsland(VV.id)
                },
                children: (0, Li.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: VV.name
                })
              }, VV.id)
            }))
          }), (0, Li.jsxs)("div", {
            className: ii()("SkyblockRegularsPage", null !== fV && `Island-${fV.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, Li.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: iV("skyblockGame:regularsHow")
            }), null !== fV && (0, Li.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: fV.regulars.map((VV => (0, Li.jsx)(yf, {
                regular: VV
              }, VV.id)))
            })]
          }), null !== fV && (0, Li.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Li.jsx)("span", {
              className: ii()("SkyblockRegularsCharm", fV.charm.given && "Given"),
              children: fV.charm.text
            })
          })]
        })
      })
    }
    const Xf = [{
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
      Mf = Array.from({
        length: 6
      }, ((VV, GV) => ({
        "--x": `${(88*(.618034*GV%1)).toFixed(1)}%`,
        "--y": `${(10+37*GV%70).toFixed(1)}%`,
        "--size": 7 + GV % 3 * 3 + "rem",
        "--drift-x": 3 * (GV % 3 - 1) + "rem",
        "--drift-y": 2 * (GV % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + GV % 4 * 3 + "s",
        "--delay": 2.5 * -GV + "s"
      }))),
      Lf = Array.from({
        length: 14
      }, ((VV, GV) => ({
        "--left": `${(3+94*((.618034*GV+.3)%1)).toFixed(1)}%`,
        "--size": 4 + GV % 4 * 2 + "px",
        "--sway": GV % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*GV%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*GV%12).toFixed(2)}s`
      }))),
      jf = (0, AV.memo)((function(VV) {
        let {
          island: GV
        } = VV;
        return (0, Li.jsxs)("div", {
          className: ii()("SkyblockReachLogDepths", null !== GV && `Island-${GV}`),
          "aria-hidden": "true",
          children: [Xf.map(((VV, GV) => (0, Li.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: VV
          }, `shaft${GV}`))), Mf.map(((VV, GV) => (0, Li.jsx)("span", {
            className: ii()("SkyblockReachLogMote", GV % 2 === 1 && "Violet"),
            style: VV
          }, `mote${GV}`))), Lf.map(((VV, GV) => (0, Li.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: VV
          }, `bubble${GV}`)))]
        })
      })),
      Rf = 100;

    function ef(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)();
      if (null === GV || 0 === GV.total) return null;
      const kV = Rf * GV.aspect,
        iV = FV("skyblockGame:hiddenWatersCount", {
          found: GV.found,
          total: GV.total
        });
      return (0, Li.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${FV("skyblockGame:hiddenWatersTitle")}: ${iV}`,
        children: [(0, Li.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${kV}`,
          "aria-hidden": "true",
          children: [GV.islands.map(((VV, GV) => (0, Li.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (VV.left + VV.width / 2) * Rf,
            cy: (VV.top + VV.height / 2) * kV,
            rx: VV.width / 2 * Rf,
            ry: VV.height / 2 * kV
          }, GV))), GV.pins.map(((VV, GV) => (0, Li.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: VV.left * Rf,
            cy: VV.top * kV,
            r: 13
          }, GV)))]
        }), (0, Li.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Li.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: FV("skyblockGame:hiddenWatersTitle")
          }), (0, Li.jsx)("span", {
            className: GV.found === GV.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: iV
          })]
        })]
      })
    }

    function gf(VV) {
      let {
        view: GV,
        island: FV
      } = VV;
      const {
        t: kV
      } = (0, Xi.D)(), iV = null === GV || void 0 === GV ? void 0 : GV.glimpses.get(FV);
      return void 0 === iV || 0 === iV.length ? null : (0, Li.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Li.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: kV("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Li.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: iV.map((VV => (0, Li.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Li.jsx)(yi.e, {
              itemName: VV,
              amount: 0
            })
          }, VV)))
        })]
      })
    }
    const Yf = ["Bronze", "Silver", "Gold"],
      wf = [{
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
      of = wf.slice(0, 2);

    function Of(VV) {
      return VV ? wf : of
    }

    function tf(VV) {
      let {
        fish: GV,
        letGoShown: FV
      } = VV;
      const {
        t: kV
      } = (0, Xi.D)();
      return (0, Li.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Yf.map(((VV, FV) => {
          const iV = FV < GV.marks;
          return (0, Li.jsx)("span", {
            className: ii()("SkyblockReachLogPip", VV, iV && "Earned", iV && GV.fresh && FV === GV.marks - 1 && "Newest"),
            title: kV(Mk[FV])
          }, VV)
        })), (0, Li.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Of(FV).map(((VV, FV) => (0, Li.jsx)("span", {
          className: ii()("SkyblockReachLogRibbon", VV.className, !0 === GV.ribbons[FV] && "Earned"),
          title: kV(VV.titleKey)
        }, VV.className)))]
      })
    }

    function qf(VV) {
      let {
        letGoShown: GV,
        haloShown: FV
      } = VV;
      const {
        t: kV
      } = (0, Xi.D)();
      return (0, Li.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Li.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kV("skyblockGame:reachLogMarks"),
          children: [(0, Li.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), kV("skyblockGame:reachLogLegendMarks")]
        }), Of(GV).map((VV => (0, Li.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kV(VV.titleKey),
          children: [(0, Li.jsx)("span", {
            className: ii()("SkyblockReachLogRibbon", VV.className, "Earned")
          }), kV(VV.legendKey)]
        }, VV.className))), (0, Li.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kV("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Li.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), kV("skyblockGame:reachLogLegendGlimmer")]
        }), FV && (0, Li.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kV("skyblockGame:reachLogHaloTitle"),
          children: [(0, Li.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), kV("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Af(VV) {
      let {
        returner: GV
      } = VV;
      return (0, Li.jsxs)("div", {
        className: ii()("SkyblockReachLogReturner", GV.back && "Back"),
        children: [(0, Li.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Li.jsx)(yi.e, {
            itemName: GV.itemName,
            amount: 0
          })
        }), (0, Li.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: GV.line
        })]
      })
    }

    function Tf(VV) {
      let {
        fish: GV,
        letGoShown: FV
      } = VV;
      const {
        t: kV
      } = (0, Xi.D)();
      return (0, Li.jsxs)("li", {
        className: ii()("SkyblockReachLogCard", GV.caught ? "Caught" : "Unknown", GV.marks >= 3 && "GoldCard", GV.fresh && "Fresh", GV.visitor && "Visitor"),
        children: [GV.visitor && (0, Li.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: kV("skyblockGame:reachLogVisitor")
        }), GV.fresh && Array.from({
          length: 4
        }, ((VV, GV) => (0, Li.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, GV))), (0, Li.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [GV.halo && (0, Li.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: kV("skyblockGame:reachLogHaloTitle")
          }), (0, Li.jsx)(yi.e, {
            itemName: GV.itemName,
            amount: 0
          }), GV.glimmer && (0, Li.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: kV("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Li.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: GV.name
        }), (0, Li.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: GV.chance
        }), (0, Li.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: GV.best
        }), (0, Li.jsx)(tf, {
          fish: GV,
          letGoShown: FV
        })]
      })
    }

    function pf(VV) {
      let {
        page: GV,
        letGoShown: FV,
        hiddenWaters: kV
      } = VV;
      const {
        t: iV
      } = (0, Xi.D)();
      return GV.awake ? (0, Li.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: GV.fish.map((VV => (0, Li.jsx)(Tf, {
          fish: VV,
          letGoShown: FV
        }, VV.itemName)))
      }) : (0, Li.jsxs)(Li.Fragment, {
        children: [(0, Li.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: iV("skyblockGame:reachLogAsleep")
        }), (0, Li.jsx)(gf, {
          view: kV,
          island: GV.id
        })]
      })
    }

    function af(VV) {
      var GV, FV;
      let {
        controller: kV,
        regulars: iV,
        hiddenWaters: lV
      } = VV;
      const fV = (0, Mi.f)(Xk, kV.getSnapshot()),
        KV = function(VV) {
          return (0, Mi.f)(Sk, VV.getSnapshot())
        }(lV),
        yV = (0, Mi.f)(uk, iV.getSnapshot()),
        {
          t: IV
        } = (0, Xi.D)(),
        dV = Ai();
      if (!fV.enabled) return null;
      const XV = null !== (GV = fV.pages.find((VV => VV.id === fV.selected))) && void 0 !== GV ? GV : null;
      return (0, Li.jsx)(Oi.d, {
        show: fV.open,
        close: kV.dismiss,
        togglePointerLock: !1,
        className: ii()("SkyblockSkillsOverlay", yV.open && "SkyblockReachLogUnderLedger"),
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: dV,
          onKeyDown: qi,
          children: [(0, Li.jsx)(jf, {
            island: null !== (FV = null === XV || void 0 === XV ? void 0 : XV.id) && void 0 !== FV ? FV : null
          }), (0, Li.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: IV("skyblockGame:reachLogTitle")
              }), (0, Li.jsx)("p", {
                children: IV("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Li.jsx)(ef, {
              view: KV
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              onClick: kV.dismiss
            })]
          }), (0, Li.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: fV.pages.map((VV => {
              const GV = VV.id === fV.selected,
                FV = VV.fish.some((VV => VV.fresh));
              return (0, Li.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": GV,
                "data-pad-tab": !0,
                "data-pad-selected": GV ? "true" : void 0,
                className: ii()("SkyblockReachLogTab", `Island-${VV.id}`, GV && "Selected", !VV.awake && "Asleep", VV.gold && "GoldPage", FV && "HasNews"),
                onClick: () => {
                  kV.selectPage(VV.id)
                },
                children: [(0, Li.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: VV.name
                }), VV.awake && (0, Li.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: IV("skyblockGame:reachLogCaughtCount", {
                    caught: VV.caught,
                    total: VV.total
                  })
                })]
              }, VV.id)
            }))
          }), (0, Li.jsxs)("div", {
            className: ii()("SkyblockReachLogPage", null !== XV && `Island-${XV.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== XV && (0, Li.jsx)(pf, {
              page: XV,
              letGoShown: fV.letGoShown,
              hiddenWaters: KV
            }), !0 === (null === XV || void 0 === XV ? void 0 : XV.awake) && null !== XV.returner && (0, Li.jsx)(Af, {
              returner: XV.returner
            }), !0 === (null === XV || void 0 === XV ? void 0 : XV.awake) && (0, Li.jsx)(If, {
              controller: iV,
              island: XV.id
            })]
          }), (0, Li.jsx)("footer", {
            className: ii()("SkyblockReachLogFooter", null !== XV && `Island-${XV.id}`, !0 === (null === XV || void 0 === XV ? void 0 : XV.gold) && "GoldPage"),
            children: !0 === (null === XV || void 0 === XV ? void 0 : XV.gold) ? (0, Li.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: IV("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Li.jsxs)(Li.Fragment, {
              children: [(0, Li.jsx)(qf, {
                letGoShown: fV.letGoShown,
                haloShown: !0 === (null === XV || void 0 === XV ? void 0 : XV.fish.some((VV => VV.halo)))
              }), (0, Li.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: IV("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Bf = FV(7918);

    function mf(VV) {
      let {
        conversation: GV,
        completedLabel: FV
      } = VV;
      return (0, Li.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Li.jsxs)("header", {
          children: [(0, Li.jsx)("h3", {
            children: GV.questName
          }), GV.completed && (0, Li.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: FV
          })]
        }), GV.lines.map((VV => (0, Li.jsx)(Bf.c, {
          display: VV.display
        }, VV.key)))]
      })
    }

    function Df(VV) {
      let {
        controller: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)(), kV = (0, Mi.f)(Hk, GV.getSnapshot()), iV = Ai();
      if (!kV.enabled) return null;
      const lV = !kV.loading && 0 === kV.conversations.length;
      return (0, Li.jsx)(Oi.d, {
        show: kV.open,
        close: GV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: iV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: FV("skyblockDialogue:title")
              }), (0, Li.jsx)("p", {
                children: FV("skyblockDialogue:intro")
              })]
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              onClick: GV.dismiss
            })]
          }), (0, Li.jsxs)("div", {
            className: ii()("SkyblockDialogueBody", {
              SingleColumn: null !== kV.questFocus || 0 === kV.characters.length
            }),
            children: [null === kV.questFocus && kV.characters.length > 0 && (0, Li.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: kV.characters.map((VV => (0, Li.jsx)(ti.d, {
                className: ii()("SkyblockDialogueCharacter", {
                  Selected: VV.selected
                }),
                onClick: () => {
                  GV.selectCharacter(VV.id)
                },
                children: (0, Li.jsx)(Ii.c, {
                  text: VV.styling
                })
              }, VV.id)))
            }), (0, Li.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== kV.questFocus && (0, Li.jsx)(ti.d, {
                className: "SkyblockDialogueBack",
                onClick: GV.showCharacters,
                children: FV("skyblockDialogue:allCharacters")
              }), kV.loading && (0, Li.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: FV("skyblockDialogue:loading")
              }), lV && (0, Li.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: FV(null === kV.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), kV.conversations.map((VV => (0, Li.jsx)(mf, {
                conversation: VV,
                completedLabel: kV.completedLabel
              }, VV.questId)))]
            })]
          })]
        })
      })
    }

    function Cf(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(zk, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)(),
        iV = Ai();
      return FV.enabled ? (0, Li.jsx)(Oi.d, {
        show: FV.open,
        close: GV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: iV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: kV("skyblockGame:autographBook")
              }), (0, Li.jsx)("p", {
                children: kV("skyblockGame:autographBookIntro")
              })]
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              onClick: GV.dismiss
            })]
          }), (0, Li.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Li.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Li.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Li.jsx)("strong", {
                  children: FV.total
                }), (0, Li.jsx)("span", {
                  children: kV("skyblockGame:autographTotal")
                })]
              }), (0, Li.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Li.jsx)("strong", {
                  children: FV.rankTotal
                }), (0, Li.jsx)("span", {
                  children: kV("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === FV.entries.length ? (0, Li.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: kV("skyblockGame:autographBookEmpty")
            }) : (0, Li.jsx)("ul", {
              className: "SkyblockAutographList",
              children: FV.entries.map((VV => (0, Li.jsxs)("li", {
                className: ii()("SkyblockAutograph", {
                  Ranked: null !== VV.rank
                }),
                style: null === VV.rank ? void 0 : {
                  color: VV.rank.colour
                },
                children: [null !== VV.rank && (0, Li.jsx)(Hi.e, {
                  className: "SkyblockAutographRankIcon",
                  name: VV.rank.icon,
                  kit: (0, Hi.g)(VV.rank.icon)
                }), (0, Li.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Li.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: VV.name
                  }), (0, Li.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== VV.rank && (0, Li.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: VV.rank.label
                    }), (0, Li.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: VV.signedOn
                    })]
                  })]
                })]
              }, VV.key)))
            })]
          })]
        })
      }) : null
    }
    const Uf = (0, AV.memo)((function(VV) {
        let {
          controller: GV
        } = VV;
        return (0, Li.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: GV.display.mountWaypoint,
          children: [(0, Li.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Li.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Li.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Li.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Li.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Li.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Jf = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Ef(VV) {
      return "next" === VV.phase ? "\u2192" : Jf[VV.kind]
    }
    const uf = (0, AV.memo)((function(VV) {
      let {
        controller: GV,
        display: FV
      } = VV;
      const kV = (0, Mi.f)(sG, GV.getNotificationSnapshot()),
        [iV, lV] = (0, AV.useState)(!1);
      return (0, Mi.d)("qteStateUpdated", (VV => {
        lV(VV.isActive)
      })), (0, Li.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (iV ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [kV && (0, Li.jsxs)("div", {
          className: `SkyblockQuestNotification ${kV.kind} ${kV.phase}`,
          style: {
            "--quest-notification-duration": `${kV.durationMs}ms`,
            ...kV.accent && {
              "--quest-notification-accent": kV.accent
            }
          },
          children: [(0, Li.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (kV.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Li.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Ef(kV)
            }), kV.iconItem && (0, Li.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Li.jsx)(yi.e, {
                itemName: kV.iconItem,
                amount: 0
              })
            })]
          }), (0, Li.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Li.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: kV.title
            }), (0, Li.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Li.jsx)(ui.c, {
                text: kV.name
              })
            }), kV.description && (0, Li.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Li.jsx)(ui.c, {
                text: kV.description
              })
            }), kV.reward && (0, Li.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Li.jsx)(ui.c, {
                text: kV.reward
              })
            })]
          })]
        }, kV.token), (null === kV || void 0 === kV ? void 0 : kV.waypointNameKey) && (0, Li.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": kV.waypointNameKey,
          "data-notification-token": kV.token,
          ref: FV.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${kV.token}`)]
      })
    }));

    function rf(VV) {
      const GV = parseInt(VV.replace("#", ""), 16);
      return `${GV>>16&255}, ${GV>>8&255}, ${255&GV}`
    }
    const Zf = (0, AV.memo)((function(VV) {
      let {
        controller: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)(), kV = (0, Mi.f)(oF, GV.getSnapshot());
      if (!kV) return null;
      const iV = "arrival" === kV.phase;
      return (0, Li.jsxs)("div", {
        className: ii()("SkyblockPortalTransit", {
          Departure: !iV,
          Arrival: iV
        }),
        style: {
          "--portal-rgb": rf(kV.colour),
          "--portal-duration": `${kV.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Li.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Li.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            GV.finishArrival(kV.token)
          }
        }), (0, Li.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Li.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !iV && (0, Li.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: FV("skyblockGame:portalTransitHeading")
          }), (0, Li.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: FV(kV.zoneNameKey)
          })]
        })]
      }, kV.token)
    }));

    function Wf() {
      const VV = document.querySelector(".SkyblockHudCoins"),
        GV = null === VV || void 0 === VV ? void 0 : VV.getBoundingClientRect();
      return GV && GV.width > 0 ? {
        x: GV.left + Math.min(GV.width, 24) / 2,
        y: GV.top + GV.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function vf(VV) {
      return {
        x: VV.left + VV.width / 2,
        y: VV.top + VV.height / 2
      }
    }

    function Sf() {
      var VV;
      const GV = null === (VV = document.querySelector(".HotBar")) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
      return GV && GV.width > 0 ? vf(GV) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Pf(VV) {
      let {
        items: GV,
        origins: FV,
        target: kV
      } = VV;
      return (0, Li.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: GV.map(((VV, GV) => {
          const iV = FV[GV];
          return (0, Li.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${iV.x}px`,
              top: `${iV.y}px`,
              "--item-dx": kV.x - iV.x + "px",
              "--item-dy": kV.y - iV.y + "px",
              "--item-delay": 2e3 + 160 * GV + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Li.jsx)(yi.e, {
              itemName: VV.dailyRewardItemName,
              amount: 0
            })
          }, VV.dailyRewardItemName)
        }))
      })
    }

    function Hf(VV, GV) {
      const FV = -Math.PI / 2 + 1.25 * (VV / (GV - 1) * 2 - 1),
        kV = 70 + VV % 3 * 22;
      return {
        x: Math.cos(FV) * kV,
        y: Math.sin(FV) * kV * .7
      }
    }

    function nf(VV) {
      let {
        origin: GV,
        target: FV,
        count: kV
      } = VV;
      const iV = [];
      for (let lV = 0; lV < kV; lV++) {
        const VV = Hf(lV, kV);
        iV.push((0, Li.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${GV.x}px`,
            top: `${GV.y}px`,
            "--coin-bx": `${VV.x}px`,
            "--coin-by": `${VV.y}px`,
            "--coin-dx": FV.x - GV.x + "px",
            "--coin-dy": FV.y - GV.y + "px",
            "--coin-delay": `${cF(lV,kV)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Li.jsx)(yi.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, lV))
      }
      return (0, Li.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: iV
      })
    }

    function xf(VV) {
      let {
        day: GV
      } = VV;
      const FV = TV[GV - 1];
      return (0, Li.jsxs)(Li.Fragment, {
        children: [(0, Li.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Li.jsx)(yi.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, di.f)(FV.dailyRewardCoins)]
        }), FV.dailyRewardItems.map((VV => (0, Li.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Li.jsx)(yi.e, {
            itemName: VV.dailyRewardItemName,
            amount: 0
          }), "\xd7", VV.dailyRewardItemAmount]
        }, VV.dailyRewardItemName)))]
      })
    }

    function sf(VV) {
      let {
        day: GV
      } = VV;
      const FV = pV(GV);
      return (0, Li.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: TV.map(((VV, kV) => {
          const iV = kV + 1;
          return (0, Li.jsxs)("li", {
            className: ii()("SkyblockDailyRewardTile", {
              Claimed: iV < GV && iV !== FV,
              Today: iV === GV,
              Tomorrow: iV === FV,
              Jackpot: iV === cV
            }),
            children: [(0, Li.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: iV
            }), (0, Li.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Li.jsx)(yi.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, di.f)(VV.dailyRewardCoins)]
            }), VV.dailyRewardItems.map((VV => (0, Li.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Li.jsx)(yi.e, {
                itemName: VV.dailyRewardItemName,
                amount: 0
              }), "\xd7", VV.dailyRewardItemAmount]
            }, VV.dailyRewardItemName)))]
          }, iV)
        }))
      })
    }

    function Nf(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)(), kV = (0, AV.useRef)(null), iV = (0, AV.useRef)(null), [lV, fV] = (0, AV.useState)(null);
      (0, AV.useLayoutEffect)((() => {
        var VV;
        const GV = null === (VV = kV.current) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
        if (GV) {
          var FV, lV;
          const VV = Array.from(null !== (FV = null === (lV = iV.current) || void 0 === lV ? void 0 : lV.children) && void 0 !== FV ? FV : [], (VV => vf(VV.getBoundingClientRect())));
          fV({
            origin: vf(GV),
            target: Wf(),
            itemOrigins: VV,
            itemTarget: Sf()
          })
        }
      }), []);
      const KV = pV(GV.day),
        yV = function(VV, GV) {
          const [FV, kV] = (0, AV.useState)((() => (0, CG.e)() ? VV : 0));
          return (0, AV.useEffect)((() => {
            if ((0, CG.e)()) return;
            const FV = performance.now();
            let iV = 0;
            const lV = fV => {
              const KV = Math.min(Math.max((fV - FV) / GV, 0), 1);
              kV(Math.round(VV * (1 - (1 - KV) ** 3))), KV < 1 && (iV = requestAnimationFrame(lV))
            };
            return iV = requestAnimationFrame(lV), () => {
              cancelAnimationFrame(iV)
            }
          }), [VV, GV]), FV
        }(GV.coins, 450);
      return (0, Li.jsxs)("div", {
        className: ii()("SkyblockDailyReward", {
          Jackpot: GV.day === cV
        }),
        style: {
          "--daily-duration": `${GV.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Li.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Li.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Li.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Li.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: FV("skyblockGame:dailyRewardTitle")
            }), (0, Li.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: FV("skyblockGame:dailyRewardDay", {
                day: String(GV.day)
              })
            })]
          }), (0, Li.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: kV,
            children: [(0, Li.jsx)(yi.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Li.jsxs)("span", {
              children: ["+", (0, di.f)(yV)]
            })]
          }), GV.items.length > 0 && (0, Li.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: iV,
            children: GV.items.map((VV => (0, Li.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Li.jsx)(yi.e, {
                itemName: VV.dailyRewardItemName,
                amount: 0
              }), "\xd7", VV.dailyRewardItemAmount]
            }, VV.dailyRewardItemName)))
          }), (0, Li.jsx)(sf, {
            day: GV.day
          }), (0, Li.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [FV("skyblockGame:dailyRewardComeBack"), (0, Li.jsx)(xf, {
              day: KV
            })]
          })]
        }), null !== lV && (0, Li.jsx)(nf, {
          origin: lV.origin,
          target: lV.target,
          count: GV.flyingCoins
        }), null !== lV && lV.itemOrigins.length === GV.items.length && (0, Li.jsx)(Pf, {
          items: GV.items,
          origins: lV.itemOrigins,
          target: lV.itemTarget
        })]
      })
    }
    const zf = (0, AV.memo)((function(VV) {
        let {
          controller: GV
        } = VV;
        const FV = (0, Mi.f)(qF, GV.getSnapshot());
        return FV ? (0, Li.jsx)(Nf, {
          view: FV
        }, FV.token) : null
      })),
      bf = "Gold Coin";

    function hf(VV) {
      return 650 + 220 * VV
    }

    function Qf(VV) {
      return {
        "--letter-delay": `${hf(VV)}ms`,
        "--letter-land": `${hf(VV)+300}ms`
      }
    }

    function VK(VV) {
      let {
        letterCount: GV
      } = VV;
      return (0, Li.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Li.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Li.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Li.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: GV
        }, ((VV, GV) => (0, Li.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Qf(GV),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, GV)))]
      })
    }

    function GK(VV) {
      var GV, FV, kV;
      let {
        letter: iV,
        index: lV
      } = VV;
      const {
        t: fV
      } = (0, Xi.D)(), KV = null !== (GV = null === (FV = iV.items[0]) || void 0 === FV ? void 0 : FV.itemName) && void 0 !== GV ? GV : bf;
      return (0, Li.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Qf(lV),
        children: [(0, Li.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Li.jsx)(yi.e, {
            itemName: KV,
            amount: 0
          })
        }), (0, Li.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: fV(iV.reasonKey, null !== (kV = iV.reasonParams) && void 0 !== kV ? kV : void 0)
        }), (0, Li.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [iV.coins > 0 && (0, Li.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Li.jsx)(yi.e, {
              itemName: bf,
              amount: 0
            }), "+", (0, di.f)(iV.coins)]
          }), iV.items.map(((VV, GV) => (0, Li.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Li.jsx)(yi.e, {
              itemName: VV.itemName,
              amount: 0
            }), VV.label, " \xd7", VV.amount]
          }, GV)))]
        })]
      })
    }

    function FK(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)();
      return (0, Li.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${GV.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${hf(GV.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Li.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Li.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Li.jsx)(VK, {
              letterCount: GV.letters.length
            }), (0, Li.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: FV("skyblockGame:mailboxTitle")
            })]
          }), (0, Li.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: GV.letters.map(((VV, GV) => (0, Li.jsx)(GK, {
              letter: VV,
              index: GV
            }, GV)))
          }), GV.more > 0 && (0, Li.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: FV("skyblockGame:mailboxMore", {
              count: String(GV.more)
            })
          })]
        })
      })
    }
    const kK = (0, AV.memo)((function(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(aF, GV.getSnapshot());
      return FV ? (0, Li.jsx)(FK, {
        view: FV
      }, FV.token) : null
    }));

    function iK(VV) {
      let {
        controller: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)(), kV = (0, Mi.f)(wk, GV.getSnapshot());
      if (null === kV) return null;
      const iV = kV.fullSet ? "empty" === kV.fuelState ? {
        text: FV("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: FV("skyblockGame:magmawardHudFullSet", {
          worn: String(kV.wornCount)
        }),
        tone: "partial"
      };
      return (0, Li.jsx)(fi.f, {
        placement: "statBars",
        children: (0, Li.jsxs)("div", {
          className: ii()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${kV.fuelState}`, {
            "SkyblockMagmawardHud-partial": !kV.fullSet,
            "SkyblockMagmawardHud-armed": kV.fullSet && "empty" !== kV.fuelState
          }),
          children: [null !== kV.flare && (0, Li.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${kV.flare}`
          }, `flare:${kV.flareToken}`), (0, Li.jsx)("div", {
            className: ii()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: kV.setLit
            }),
            children: kV.pieces.map(((VV, GV) => (0, Li.jsx)("div", {
              className: ii()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: VV.worn,
                SkyblockMagmawardPieceJustWorn: VV.justWorn
              }),
              children: (0, Li.jsx)(yi.e, {
                itemName: VV.itemName,
                amount: 0
              })
            }, `${GV}:${VV.wornToken}`)))
          }, `pieces:${kV.setLitToken}`), (0, Li.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Li.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Li.jsxs)("div", {
              className: ii()("SkyblockMagmawardFuelCounter", kV.pulse && `SkyblockMagmawardFuelCounter-${kV.pulse}`),
              children: [(0, Li.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Li.jsx)(yi.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Li.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: kV.fuel
              })]
            }, `counter:${kV.pulseToken}`), "burn" === kV.pulse && (0, Li.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${kV.pulseToken}`)]
          }), iV && (0, Li.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${iV.tone} SmallTextBold`,
            children: iV.text
          })]
        })
      })
    }

    function lK(VV) {
      let {
        controller: GV
      } = VV;
      const {
        t: FV,
        selectedLanguage: kV
      } = (0, Xi.D)(), iV = (0, Mi.f)(tk, GV.getSnapshot());
      return null === iV ? null : (0, Li.jsx)(fi.f, {
        placement: "statBars",
        children: (0, Li.jsxs)("div", {
          className: ii()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: iV.inRange
          }),
          style: {
            "--glowtide-colour": iV.colour
          },
          "aria-label": FV("skyblockGame:glowtideChipLabel"),
          children: [(0, Li.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), iV.inRange ? (0, Li.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: FV("skyblockGame:glowtideChipInRange")
          }, `call:${iV.inRangeToken}`) : (0, Li.jsxs)(Li.Fragment, {
            children: [(0, Li.jsx)("div", {
              ref: GV.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Li.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: FV("skyblockGame:waypointDistance", {
                distance: OV(iV.distance, kV.code)
              })
            })]
          })]
        })
      })
    }

    function fK(VV) {
      let {
        controller: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)(), kV = (0, Mi.f)(Ak, GV.getSnapshot());
      return null === kV ? null : (0, Li.jsx)(fi.f, {
        placement: "statBars",
        children: (0, Li.jsxs)("div", {
          className: ii()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: kV.full
          }),
          "aria-label": FV("skyblockGame:glowMeterLabel", {
            fill: String(kV.fill),
            capacity: String(kV.capacity)
          }),
          children: [kV.burst && (0, Li.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${kV.burstToken}`), (0, Li.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Li.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${kV.ratio})`
              }
            }), kV.gained && (0, Li.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${kV.gainToken}`), kV.full && Array.from({
              length: 5
            }, ((VV, GV) => (0, Li.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, GV)))]
          }), kV.full && kV.rares.map((VV => (0, Li.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Li.jsx)(yi.e, {
              itemName: VV,
              amount: 0
            })
          }, VV))), kV.ready && (0, Li.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Li.jsx)("span", {
              children: FV("skyblockGame:glowMeterReady")
            })
          }, `ready:${kV.fullToken}`)]
        })
      })
    }

    function KK(VV) {
      let {
        controller: GV
      } = VV;
      const {
        t: FV
      } = (0, Xi.D)(), kV = (0, Mi.f)(ck, GV.getSnapshot());
      if (null === kV) return null;
      const iV = "waiting" === kV.phase,
        lV = {
          animationDuration: `${kV.waitMs}ms`,
          animationDelay: -kV.elapsedMs + "ms"
        },
        fV = iV ? void 0 : {
          animationDuration: `${kV.waitMs}ms`
        };
      return (0, Li.jsxs)("div", {
        className: iV ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [iV && (0, Li.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((VV, GV) => (0, Li.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, GV))), (0, Li.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: lV
          }), (0, Li.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Li.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Li.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: lV
            })]
          }), (0, Li.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Li.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: fV,
          children: FV(kV.line)
        }, kV.lineIndex)]
      }, kV.token)
    }

    function yK(VV) {
      let {
        chart: GV,
        showHere: FV,
        className: kV
      } = VV;
      return (0, Li.jsx)("div", {
        className: ii()("SkyblockTideChartGrid", kV, null !== GV.pictureName && "Complete"),
        "aria-hidden": "true",
        children: GV.cells.map(((VV, kV) => {
          const iV = 0 !== (GV.pulseCells & 1 << kV),
            lV = GV.castCell === kV;
          return (0, Li.jsx)("span", {
            className: ii()("SkyblockTideChartCell", `Cell-${VV}`, iV && "Pulse", lV && "Cast", FV && GV.hereCell === kV && "Here")
          }, `${kV}:${iV?`p${GV.pulseToken}`:""}:${lV?`c${GV.castToken}`:""}`)
        }))
      })
    }

    function IK(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(ak, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)(),
        iV = FV.chip;
      if (!FV.enabled || null === iV) return null;
      const lV = kV("skyblockGame:tideChartsChipLabel", {
        island: iV.islandName,
        lit: String(iV.lit),
        ink: String(iV.ink)
      });
      return (0, Li.jsx)(fi.f, {
        placement: "statBars",
        children: (0, Li.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: ii()("SkyblockTideChartsChip", FV.open && "Open", null !== iV.pictureName && "Complete"),
          "aria-label": lV,
          title: lV,
          onMouseDown: VV => {
            VV.preventDefault()
          },
          onClick: GV.toggle,
          children: [(0, Li.jsx)(yK, {
            chart: iV,
            showHere: !1,
            className: "Mini"
          }), (0, Li.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [iV.lit, "/", iV.ink]
          })]
        })
      })
    }

    function dK(VV) {
      let {
        controller: GV
      } = VV;
      const FV = (0, Mi.f)(ak, GV.getSnapshot()),
        {
          t: kV
        } = (0, Xi.D)(),
        iV = Ai(),
        lV = FV.card;
      return FV.enabled && null !== lV ? (0, Li.jsx)(Oi.d, {
        show: FV.open,
        close: GV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Li.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: iV,
          onKeyDown: qi,
          children: [(0, Li.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Li.jsxs)("div", {
              children: [(0, Li.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: kV("skyblockGame:tideChartsTitle")
              }), (0, Li.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: kV("skyblockGame:tideChartsIntro")
              })]
            }), (0, Li.jsx)(ti.g, {
              padIgnore: !0,
              ariaLabel: kV("skyblockGame:tideChartsClose"),
              onClick: GV.dismiss
            })]
          }), FV.tabs.length > 1 && (0, Li.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": kV("skyblockGame:tideChartsIslands"),
            children: FV.tabs.map((VV => (0, Li.jsx)("button", {
              type: "button",
              className: ii()("SkyblockTideChartsTab", VV.selected && "Selected"),
              "aria-pressed": VV.selected,
              onClick: () => {
                GV.Rj(VV.island)
              },
              children: VV.name
            }, VV.island)))
          }), (0, Li.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Li.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": lV.gridLabel,
              children: (0, Li.jsx)(yK, {
                chart: lV,
                showHere: !0,
                className: "Large"
              })
            }), (0, Li.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Li.jsx)("h3", {
                children: lV.islandName
              }), (0, Li.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: lV.litText
              }), null === lV.pictureName ? (0, Li.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: kV("skyblockGame:tideChartsPictureHidden")
              }) : (0, Li.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: kV("skyblockGame:tideChartsPictureRevealed", {
                  picture: lV.pictureName
                })
              }, lV.pictureName), (0, Li.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Li.jsxs)("li", {
                  children: [(0, Li.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), kV("skyblockGame:tideChartsLegendLit")]
                }), (0, Li.jsxs)("li", {
                  children: [(0, Li.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), kV("skyblockGame:tideChartsLegendClear")]
                }), null !== lV.hereCell && (0, Li.jsxs)("li", {
                  children: [(0, Li.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), kV("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Li.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Li.jsx)("span", {
                  children: FV.turnsText
                }), (0, Li.jsx)("span", {
                  children: FV.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var XK = FV(1422);

    function MK(VV) {
      var GV;
      let {
        controller: FV
      } = VV;
      const {
        selectedLanguage: kV
      } = (0, Xi.D)(), iV = kV.code;
      (0, AV.useEffect)((() => {
        FV.setTranslator(((VV, GV) => (0, Xi.A)(iV, VV, GV)), iV, ((VV, GV) => (0, Xi.w)(iV, VV, GV)))
      }), [FV, iV]);
      const lV = (0, Mi.f)(dV, FV.map.getSnapshot()),
        fV = null !== (0, XK.q)();
      return (0, Li.jsxs)(Li.Fragment, {
        children: [(0, Li.jsx)(uf, {
          controller: FV.quests,
          display: FV.navigation.display
        }), lV.enabled && !fV && (0, Li.jsx)(Ui, {
          controller: FV.navigation
        }), (0, Li.jsx)(ji, {
          controller: FV,
          minimap: lV.enabled && (null === (GV = lV.presentation) || void 0 === GV ? void 0 : GV.minimap) && (0, Li.jsx)(Ci, {
            view: lV.presentation.minimap,
            navigation: FV.navigation,
            controller: FV.map
          }),
          children: (0, Li.jsx)(Pi, {
            controller: FV.quests,
            surface: "hud"
          })
        }), (0, Li.jsx)(Uf, {
          controller: FV.navigation
        }), (0, Li.jsx)(Zf, {
          controller: FV.portalTransit
        }), (0, Li.jsx)(zf, {
          controller: FV.dailyReward
        }), (0, Li.jsx)(kK, {
          controller: FV.mailbox
        }), (0, Li.jsx)(iK, {
          controller: FV.magmaward
        }), (0, Li.jsx)(lK, {
          controller: FV.glowtide
        }), (0, Li.jsx)(sl, {
          controller: FV.passage
        }), (0, Li.jsx)(IK, {
          controller: FV.tideCharts
        }), (0, Li.jsx)(fK, {
          controller: FV.glowMeter
        }), (0, Li.jsx)(ff, {
          controller: FV.reachLog
        }), (0, Li.jsx)(KK, {
          controller: FV.hushWait
        }), (0, Li.jsx)(Gf, {
          controller: FV.lampLight
        }), (0, Li.jsx)(Ji, {
          controller: FV.skills,
          surface: "hud"
        })]
      })
    }

    function LK(VV) {
      let {
        controller: GV
      } = VV;
      return (0, Li.jsxs)(Li.Fragment, {
        children: [(0, Li.jsx)(Di, {
          controller: GV.map,
          navigation: GV.navigation
        }), (0, Li.jsx)(Ji, {
          controller: GV.skills,
          surface: "menu"
        }), (0, Li.jsx)(Pi, {
          controller: GV.quests,
          surface: "menu"
        }), (0, Li.jsx)(Al, {
          controller: GV.dungeons
        }), (0, Li.jsx)(pl, {
          controller: GV.collections
        }), (0, Li.jsx)(ml, {
          controller: GV.questGraph
        }), (0, Li.jsx)(El, {
          controller: GV.forge
        }), (0, Li.jsx)(nl, {
          controller: GV.smuggler
        }), (0, Li.jsx)(kf, {
          controller: GV.keepersChair,
          lampLight: GV.lampLight
        }), (0, Li.jsx)(af, {
          controller: GV.reachLog,
          regulars: GV.regulars,
          hiddenWaters: GV.hiddenWaters
        }), (0, Li.jsx)(df, {
          controller: GV.regulars
        }), (0, Li.jsx)(zl, {
          controller: GV.passage
        }), (0, Li.jsx)(dK, {
          controller: GV.tideCharts
        }), (0, Li.jsx)(Df, {
          controller: GV.dialogue
        }), (0, Li.jsx)(Cf, {
          controller: GV.autographs
        })]
      })
    }
    var jK = FV(13507);
    const RK = uF + HF;

    function eK(VV, GV) {
      const FV = [{
        sound: "rpgKnifeSlice1",
        beat: uF,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: uF,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: uF,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: uF,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: uF,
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
        Rj: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: RK + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Rj: !0,
        beat: RK + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: RK + 60,
        lead: 180,
        volume: .5 + .06 * VV,
        rate: .82 + .07 * VV
      }];
      return VV >= 4 && FV.push({
        sound: "exp_levelup",
        beat: RK + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), GV && FV.push({
        sound: "trumpetFlare",
        beat: RK + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), FV.push({
        sound: "harp_pling",
        beat: rF,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), FV
    }
    class gK {
      constructor(VV) {
        this.deps = VV, this.pending = new Map, this.localHook = null
      }
      hookWaiting(VV, GV) {
        this.pending.delete(VV);
        const FV = this.deps.now();
        if (null === GV) {
          var kV;
          if ((null === (kV = this.localHook) || void 0 === kV ? void 0 : kV.hookId) === VV) {
            const VV = FV >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(VV)
          }
          return
        }
        const iV = FV + GV;
        this.settle(VV, iV) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(VV, {
          untilMs: FV + 1e3,
          biteAtMs: iV
        }))
      }
      getLocalHook() {
        var VV, GV;
        return null !== (VV = null === (GV = this.localHook) || void 0 === GV ? void 0 : GV.hookId) && void 0 !== VV ? VV : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const VV = this.deps.now();
        for (const [GV, {
            untilMs: FV,
            biteAtMs: kV
          }] of this.pending)(this.settle(GV, kV) || VV > FV) && this.pending.delete(GV)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(VV, GV) {
        const FV = this.deps.getLineOwner(VV);
        if (null === FV) return !1;
        if (!this.deps.isLocalPlayer(FV)) return !0;
        if (this.localHook = {
            hookId: VV,
            biteAtMs: GV
          }, !this.deps.isHushWaiting()) {
          const [GV, FV] = this.deps.getHookPosition(VV);
          this.deps.onCastLanded(GV, FV)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var YK = FV(3972);
    const wK = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      oK = {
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
    class OK {
      constructor(VV) {
        this.deps = VV, this.tell = null
      }
      receiveTell(VV) {
        let {
          biteTellTier: GV
        } = VV;
        this.tell = {
          tier: GV,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(VV) {
        const GV = this.tell;
        if (this.tell = null, !VV) return;
        const FV = null !== GV && this.deps.now() - GV.atMs <= 3e3 ? GV.tier : 0;
        this.deps.vibrate(wK[FV])
      }
      burstAtHook() {
        const VV = this.tell,
          GV = this.deps.getLocalHookPosition();
        null === VV || VV.burst || null === GV || (VV.burst = !0, this.deps.playParticles(function(VV, GV) {
          let [FV, kV, iV] = GV;
          const {
            count: lV,
            rise: fV,
            colour: KV
          } = oK[VV], [yV, IV, dV] = KV;
          return {
            texture: "glint",
            pos1: [FV - .3, kV, iV - .3],
            pos2: [FV + .3, kV + .2, iV + .3],
            dir1: [-.6, fV, -.6],
            dir2: [.6, 1.4 * fV, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: lV,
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
              minColor: [yV, IV, dV, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [yV, IV, dV, 0],
              maxColor: [yV, IV, dV, 0]
            }],
            blendMode: YK.b.Add,
            hideDist: 48
          }
        }(VV.tier, GV)))
      }
    }
    var tK = FV(1623),
      qK = FV(2653),
      AK = FV(36),
      TK = FV(65648),
      cK = FV(948);
    const pK = cK.h.Ij * cK.h.playerEyeToHeightRatio;
    class aK {
      constructor(VV) {
        this.host = VV, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      WX(VV) {
        this.lava = VV, this.nextUpdateAt = 0
      }
      PX() {
        var VV;
        const GV = this.host.now();
        if (GV < this.nextUpdateAt) return;
        this.nextUpdateAt = GV + 250;
        const FV = this.host.playerPosition(),
          kV = FV && this.findNearest([FV[0], FV[1] + pK, FV[2]]);
        if (!kV || kV.distance >= 40) return void this.stop();
        const iV = .5 * Math.min(1, (40 - kV.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(iV) : this.loop = this.host.play("lavaFlow", iV, kV.position, 40 + pK, 9, !0), null === (VV = this.loop) || void 0 === VV || VV.setPosition(kV.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var VV;
        null === (VV = this.loop) || void 0 === VV || VV.stop(), this.loop = null
      }
      findNearest(VV) {
        let GV = -1,
          FV = 1 / 0;
        for (let kV = 0; kV < this.lava.length; kV += 3) {
          const iV = this.lava[kV] - VV[0],
            lV = this.lava[kV + 1] - VV[1],
            fV = this.lava[kV + 2] - VV[2],
            KV = iV * iV + lV * lV + fV * fV;
          KV < FV && (FV = KV, GV = kV)
        }
        return GV < 0 ? null : {
          position: [this.lava[GV], this.lava[GV + 1], this.lava[GV + 2]],
          distance: Math.sqrt(FV)
        }
      }
    }
    var BK = FV(2803),
      mK = FV(65233);
    const DK = {
      "Grey Portal": "Gray"
    };
    for (const WK of MV.oc) DK[`${WK} Portal`] = WK;
    const CK = Object.keys(DK),
      UK = Object.fromEntries(CK.map((VV => [VV, (0, MV.B)(MV.s[`${(0,MV.cd)(DK[VV])}Team`])])));
    Object.fromEntries(CK.map((VV => [VV, MV.s[`${(0,MV.cd)(DK[VV])}UiText`]])));
    class JK {
      constructor(VV, GV) {
        this.presentation = VV, this.portal = GV, this.unlocked = void 0
      }
      WX(VV) {
        const GV = !1 === this.unlocked && VV;
        this.unlocked = VV, this.PX();
        const {
          min: FV,
          max: kV,
          unlockedBlock: iV
        } = this.portal;
        if (GV && this.presentation.hasChunk(...FV)) {
          const [VV, GV, lV] = UK[iV];
          this.presentation.playParticles({
            pos1: [...FV],
            pos2: kV.map((VV => VV + 1)),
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
              minColor: [VV, GV, lV, 1],
              maxColor: [Math.min(255, VV + 55), Math.min(255, GV + 55), Math.min(255, lV + 90), 1]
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
      PX() {
        var VV;
        const GV = this.unlocked ? this.portal.unlockedBlock : null !== (VV = this.portal.lockedBlock) && void 0 !== VV ? VV : "Light Gray Portal",
          {
            min: FV,
            max: kV
          } = this.portal;
        for (let iV = FV[0]; iV <= kV[0]; iV++)
          for (let VV = FV[1]; VV <= kV[1]; VV++)
            for (let lV = FV[2]; lV <= kV[2]; lV++) this.presentation.hasChunk(iV, VV, lV) && this.presentation.rY(iV, VV, lV) !== GV && this.presentation.tM(iV, VV, lV, GV)
      }
    }
    var EK = FV(1428),
      uK = FV(65702);
    FV(65692);
    const rK = {
        farming_1: {
          raises: VV => "NPC" === VV.type && "chef" === VV.variation,
          rise: .4
        },
        fishing_1: {
          raises: VV => "Draugr Warper" === VV.type,
          rise: .4
        }
      },
      ZK = (VV, GV, FV, kV) => {
        let {
          localPlayerId: lV
        } = kV;
        const fV = new Fi({
          translate: (VV, GV) => (0, Xi.A)(tK.f.get().getCurrentLanguageCode(), VV, GV),
          translateWithIcons: (VV, GV) => (0, Xi.w)(tK.f.get().getCurrentLanguageCode(), VV, GV),
          setMenuOpen: VV => {
            VV ? (0, xV.C)() : (0, xV.m)()
          },
          dismissMenu: xV.o,
          publishSkills: VV => {
            sV.i.wX(SG, VV, !0)
          },
          publishQuests: VV => {
            sV.i.wX(xG, VV, !0)
          },
          publishQuestNotification: VV => {
            sV.i.wX(sG, VV, !0)
          },
          publishDungeons: VV => {
            sV.i.wX(bG, VV, !0)
          },
          publishCollections: VV => {
            sV.i.wX(YF, VV, !0)
          },
          publishMap: VV => {
            sV.i.wX(dV, VV, !0)
          },
          publishHud: VV => {
            sV.i.wX(Qk, VV, !0)
          },
          publishPortalTransit: VV => {
            sV.i.wX(oF, VV, !0)
          },
          isLoadingScreenUp: () => li.e.get("loadingOverlayVisible"),
          publishDailyReward: VV => {
            sV.i.wX(qF, VV, !0)
          },
          publishMailbox: VV => {
            sV.i.wX(aF, VV, !0)
          },
          publishQuestGraph: VV => {
            sV.i.wX(mF, VV, !0)
          },
          publishForge: VV => {
            sV.i.wX(hF, VV, !0)
          },
          publishSmuggler: VV => {
            sV.i.wX(Gk, VV, !0)
          },
          publishKeepersChair: VV => {
            sV.i.wX(Ik, VV, !0)
          },
          publishReachLog: VV => {
            sV.i.wX(Xk, VV, !0)
          },
          publishLampLight: VV => {
            sV.i.wX(gk, VV, !0)
          },
          publishMagmaward: VV => {
            sV.i.wX(wk, VV, !0)
          },
          publishGlowtide: VV => {
            sV.i.wX(tk, VV, !0)
          },
          publishGlowMeter: VV => {
            sV.i.wX(Ak, VV, !0)
          },
          publishHushWait: VV => {
            sV.i.wX(ck, VV, !0)
          },
          publishPassage: VV => {
            sV.i.wX(ik, VV, !0)
          },
          publishTideCharts: VV => {
            sV.i.wX(ak, VV, !0)
          },
          publishRegulars: VV => {
            sV.i.wX(uk, VV, !0)
          },
          publishHiddenWaters: VV => {
            sV.i.wX(Sk, VV, !0)
          },
          publishDialogue: VV => {
            sV.i.wX(Hk, VV, !0)
          },
          publishAutographs: VV => {
            sV.i.wX(zk, VV, !0)
          },
          onDailyRewardStarted: VV => {
            mV.playSound(lV, VV.day === cV ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (VV, GV) => {
            mV.playSound(lV, "exp_collect", .35, 1 + .6 * VV / (GV - 1)), sV.i.wX(AF, VV === GV - 1)
          },
          onDailyRewardItemLanded: VV => {
            mV.playSound(lV, "pickUp", .6, 1 + .15 * VV)
          },
          onMailboxStarted: () => {
            mV.playSound(lV, "rpgMetalClick", .6, 1), mV.playSound(lV, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            mV.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: AK.m,
          requestTracking: VV => {
            mV.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: VV
            })
          },
          requestDungeonEnter: (VV, GV) => {
            mV.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: VV,
              dungeonEnterDifficulty: GV
            })
          },
          requestQuestJump: VV => {
            mV.sendMessageToServer(CV, {
              devQuestsAction: "jump",
              devQuestsQuestId: VV
            })
          },
          requestQuestArrive: (VV, GV) => {
            mV.sendMessageToServer(CV, {
              devQuestsAction: "arrive",
              devQuestsQuestId: VV,
              devQuestsCompletes: GV
            })
          },
          requestForge: VV => {
            let {
              blade: GV,
              guard: FV,
              handle: kV
            } = VV;
            mV.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: GV,
              forgeGuard: FV,
              forgeHandle: kV
            })
          },
          requestDialogue: () => {
            mV.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (VV, GV) => {
            mV.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: VV,
              smugglerSlot: GV
            })
          },
          requestKeepersChairAim: VV => {
            mV.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: VV
            })
          },
          requestReachLogOpen: () => {
            mV.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: VV => {
            mV.sendMessageToServer("skyblockLampLightCommand", VV)
          },
          requestTravel: VV => {
            mV.sendMessageToServer("skyblockMapTravel", VV)
          }
        });
        let KV, yV, IV, XV, LV, jV, wV, oV, OV, tV, TV, pV, BV, mV, DV = null;
        const UV = rK[null !== FV && void 0 !== FV ? FV : ""],
          rV = (VV, GV) => {
            null !== UV && void 0 !== UV && UV.raises(GV) && mV.setNametagOffset(VV, UV.rise)
          },
          vV = new OK({
            getLocalHookPosition: () => {
              const VV = SV.getLocalHook();
              return null !== VV && mV.checkValid(VV) ? mV.Yq(VV) : null
            },
            playParticles: VV => {
              mV.playParticleEffect(VV)
            },
            vibrate: VV => {
              NV.d.play("fishBite", VV)
            },
            now: () => performance.now()
          }),
          SV = new gK({
            getLineOwner: VV => mV.checkValid(VV) ? mV.getLineOwner(VV) : null,
            isLocalPlayer: VV => mV.isLocalPlayer(VV),
            getHookPosition: VV => {
              const [GV, , FV] = mV.Yq(VV);
              return [GV, FV]
            },
            isHushWaiting: () => {
              var VV;
              return "waiting" === (null === (VV = fV.hushWait.getSnapshot()) || void 0 === VV ? void 0 : VV.phase)
            },
            onCastLanded: (VV, GV) => {
              fV.tideCharts.castLanded(VV, GV)
            },
            onLocalHookSettled: () => {
              vV.onLocalHookSettled()
            },
            onLocalWaitEnded: VV => {
              vV.onLocalWaitEnded(VV)
            },
            now: () => performance.now()
          }),
          zV = new aK({
            now: () => performance.now(),
            playerPosition: () => mV.checkValid(lV) ? mV.Yq(lV) : null,
            play: (VV, GV, FV, kV, iV, fV) => mV.playSound(lV, VV, GV, 1, {
              MG: FV,
              maxHearDist: kV,
              refDistance: iV
            }, fV)
          }),
          bV = new Map;
        let hV;
        return {
          plugins: {
            lavaParticles: (0, nV.d)(lV, (() => !zV.listsLava))
          },
          onCreate: VV => {
            mV = VV, DV = new mK.SkyblockEntityFacing(VV, UV ? rV : null), fV.portalTransit.resumeArrival(null !== FV && void 0 !== FV ? FV : null), (null !== FV && void 0 !== FV ? FV : iV) === iV && (hV = sV.i.subscribe("appManagerUpdated|menuStack", (VV => {
              const GV = (0, EK.N)(VV);
              "inventory" === (null === GV || void 0 === GV ? void 0 : GV.menu) && "Workbench" === GV.opt && "cross_to_hub" === fV.quests.getTrackedQuestId() && mV.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [kV, iV] of Object.entries(null !== (GV = JV[null !== FV && void 0 !== FV ? FV : ""]) && void 0 !== GV ? GV : {})) {
              var GV;
              bV.set(kV, new JK({
                hasChunk: (GV, FV, kV) => VV.isBlockInLoadedChunk(GV, FV, kV),
                rY: (GV, FV, kV) => VV.blockIdToBlockName(VV.getBlockId(GV, FV, kV)),
                tM: (GV, FV, kV, iV) => {
                  VV.tM(GV, FV, kV, iV)
                },
                playParticles: GV => {
                  VV.playParticleEffect(GV)
                }
              }, iV))
            }
            BV = (0, BK.d)((VV => (0, cG.e)(VV) ? (0, cG.b)(VV) : null)), fV.resolveItemName = (GV, FV) => {
              const kV = VV.getItemStat(lV, GV, "displayName");
              return kV && "object" === typeof kV && "translationKey" in kV ? FV(kV.translationKey, (0, Xi.s)(kV.params, qK.b.shown)) : "string" === typeof kV ? FV(kV) : GV
            }, fV.quests.notifications.onShown = VV => {
              "quest" === VV ? mV.playSound(lV, "magicAccent1", 1, 1) : "skillLevel" === VV ? mV.playSound(lV, "magicAccent1", 1, .6) : "landmark" === VV ? mV.playSound(lV, "trumpetFlare", 1, .6) : "npcNote" === VV ? mV.playSound(lV, "magicAccent2", .8, 1.1) : "started" === VV ? mV.playSound(lV, (0, jK.h)("bigDrumSwish"), 1, 1) : mV.playSound(lV, (0, jK.h)("rpgHandleSmallLeather"), 1, 1)
            }, fV.forge.onPartSelected = () => {
              mV.playSound(lV, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, fV.forge.onOpened = () => {
              ! function(VV) {
                VV.preloadSounds(eK(4, !0).map((VV => VV.sound)))
              }(VV)
            }, fV.forge.onForgeStarted = (GV, FV, kV) => function(VV, GV, FV, kV, iV) {
              const lV = [],
                fV = [],
                KV = FV => {
                  const kV = VV.playSound(GV, FV.Rj ? (0, jK.h)(FV.sound) : FV.sound, FV.volume, FV.rate);
                  kV && (fV.push(kV), void 0 !== FV.cutAfter && lV.push(setTimeout((() => {
                    kV.fade(kV.getVolume(), 0, 300)
                  }), FV.cutAfter)))
                };
              for (const yV of eK(FV, kV)) iV ? lV.push(setTimeout((() => {
                KV(yV)
              }), Math.max(0, yV.beat - yV.lead / yV.rate))) : yV.beat !== uF && "magicAccent2" !== yV.sound && "trumpetFlare" !== yV.sound || KV(yV);
              return () => {
                for (const VV of lV) clearTimeout(VV);
                for (const VV of fV) VV.fade(VV.getVolume(), 0, 120)
              }
            }(VV, lV, GV, FV, kV), fV.smuggler.onBought = () => {
              (0, TK.d)(mV, lV)
            }, fV.compass.register(new RV(fV.map, !0)), fV.compass.register(new RV(fV.map, !1)), fV.compass.register(new gV(fV.map)), fV.compass.register(new YV((() => fV.quests.getSnapshot().compassTarget)));
            for (const FV of ["enemy", "npc"]) fV.compass.register(new eV(fV.map, FV, (GV => VV.checkValid(GV) ? VV.Yq(GV) : void 0), (GV => VV.isAlive(GV))))
          },
          onAfterRender: (VV, GV) => {
            const FV = mV.checkValid(lV) ? mV.Yq(lV) : null;
            fV.navigation.afterRender(FV, performance.now(), GV), fV.glowtide.afterRender(FV, GV.cameraHeading), fV.tideCharts.afterRender(FV), SV.afterRender()
          },
          onClose: () => {
            var VV, GV, FV, kV, iV, lV, dV, MV, jV, RV, eV, gV, YV, qV, AV;
            hV && sV.i.unsubscribe(hV), null === (VV = BV) || void 0 === VV || VV(), zV.dispose(), null === (GV = DV) || void 0 === GV || GV.dispose(), SV.dispose(), fV.dispose(), null === (FV = KV) || void 0 === FV || FV(), null === (kV = yV) || void 0 === kV || kV(), null === (iV = IV) || void 0 === iV || iV(), null === (lV = XV) || void 0 === lV || lV(), null === (dV = LV) || void 0 === dV || dV(), null === (MV = wV) || void 0 === MV || MV(), null === (jV = undefined) || void 0 === jV || jV(), null === (RV = oV) || void 0 === RV || RV(), null === (eV = OV) || void 0 === eV || eV(), null === (gV = tV) || void 0 === gV || gV(), null === (YV = TV) || void 0 === YV || YV(), null === (qV = undefined) || void 0 === qV || qV(), null === (AV = pV) || void 0 === AV || AV()
          },
          onPlayerChangeBlock: (VV, GV, kV, iV, KV, yV) => {
            if (VV === lV && "Air" === yV) {
              const VV = mV.getClientOption(lV, "creative");
              fV.skills.predictBlock([GV, kV, iV], KV, VV);
              const yV = function(VV, GV) {
                  if ("hub" === GV || "farming_1" === GV || "mining_1" === GV) return !ZV.has(VV) || "hub" !== GV && "mining_1" !== GV ? Object.hasOwn(uV, VV) ? uV[VV] : void 0 : EV
                }(KV, FV),
                IV = ("hub" === FV || "mining_1" === FV) && (MV.Hc.some((VV => VV === KV)) || Object.hasOwn(WV, KV) || "mining_1" === FV && "Block of Coal" === KV);
              VV || void 0 === yV && !IV || mV.tM(GV, kV, iV, null !== yV && void 0 !== yV ? yV : EV)
            }
          },
          onPlayerAttackEntity: (VV, GV) => {
            if (VV !== lV || "Player" !== mV.getEntityType(GV)) return;
            const [FV, kV, iV] = mV.Yq(GV);
            mV.burstParticlePreset("critical", [FV, kV + 1, iV], 10)
          },
          onChangeBlockFail: VV => {
            for (const {
                QV: GV
              }
              of VV) fV.skills.rejectBlock(GV)
          },
          onReceivedMessageFromServer: (VV, GV) => {
            if ("skyblockGatedPortal" === VV) {
              var FV;
              const [VV, kV] = GV;
              return void(null === (FV = bV.get(VV)) || void 0 === FV || FV.WX(kV))
            }
            if ("skyblockDailyReward" === VV) return void fV.dailyReward.WX(GV);
            if ("skyblockMailbox" === VV) return void fV.mailbox.WX(GV);
            if ("skyblockPortalTransit" === VV) return void fV.portalTransit.WX(GV);
            if ("skyblockLava" === VV) return void zV.WX(GV);
            if ("skyblockForge" === VV) return void fV.forge.WX(GV);
            if ("skyblockMagmaward" === VV) return void fV.magmaward.WX(GV);
            if ("skyblockGlowtide" === VV) return void fV.glowtide.WX(GV);
            if ("skyblockGlowMeter" === VV) return void fV.glowMeter.WX(GV);
            if ("skyblockHushWait" === VV) return void fV.hushWait.WX(GV);
            if ("skyblockPassage" === VV) {
              const VV = GV;
              return fV.passage.WX(VV), fV.reachLog.receivePassagePhase(VV.passagePhase), tV ??= (0, qV.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: fV.passage.show
              }), void fV.keepersChair.receivePassage({
                keepersChairPassagePhase: VV.passagePhase,
                keepersChairPassageNextPhase: VV.passageNextPhase,
                keepersChairPassageTurnsInMs: VV.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === VV) {
              const VV = GV;
              return fV.tideCharts.WX(VV), void(VV.tideCharts.length > 0 && (TV ??= (0, qV.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: fV.tideCharts.show
              })))
            }
            if (VV === PV.x) {
              var kV;
              const {
                hookId: VV,
                waiting: FV
              } = GV;
              return void SV.hookWaiting(VV, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.remainingMs) && void 0 !== kV ? kV : null)
            }
            if ("skyblockBiteTell" === VV) return void vV.receiveTell(GV);
            if ("skyblockSmuggler" === VV) return void fV.smuggler.WX(GV);
            if ("skyblockKeepersChair" === VV) return fV.keepersChair.WX(GV), void fV.lampLight.setAtChair(fV.keepersChair.isAtChair());
            if ("skyblockLampLight" === VV) {
              const VV = GV;
              var iV;
              if (fV.lampLight.WX(VV), VV.lampLightReleasing) OV ??= (0, qV.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  fV.lampLight.setRelease(!1)
                }
              });
              else null === (iV = OV) || void 0 === iV || iV(), OV = void 0;
              return
            }
            if ("skyblockRegulars" === VV) return void fV.regulars.WX(GV);
            if ("skyblockHiddenWaters" === VV) return void fV.hiddenWaters.WX(GV);
            if ("skyblockReachLog" === VV) return fV.reachLog.WX(GV), void(oV ??= (0, qV.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Lk
              },
              onClick: fV.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === VV) {
              for (const [VV, FV, kV, iV] of GV) mV.tM(VV, FV, kV, iV);
              return
            }
            if ("skyblockHud" === VV) fV.receiveHud(GV);
            else if ("skyblockMap" === VV) fV.map.WX(GV);
            else if (VV === HV.g) fV.skills.WX(GV);
            else if (VV === aV && "dialogue" === GV.kind) fV.dialogue.WX(GV);
            else if (VV === aV) fV.quests.WX(GV);
            else if ("skyblockDungeons" === VV) fV.dungeons.WX(GV);
            else if ("sbCollections" === VV) fV.collections.WX(GV);
            else if ("skyblockQuestGraph" === VV) fV.questGraph.WX(GV);
            else {
              if ("skyblockAutographs" !== VV) return;
              fV.autographs.WX(GV)
            }
            if (!yV && fV.map.getSnapshot().enabled) {
              const VV = (0, qV.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: fV.map.show
                }),
                GV = (0, xV.M)(fV.map.show);
              yV = () => {
                VV(), GV()
              }
            }!IV && fV.skills.getSnapshot().enabled && (IV = (0, qV.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: fV.skills.show
            })), !wV && fV.collections.getSnapshot().enabled && (wV = (0, qV.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: fV.collections.show
            })), !XV && fV.quests.getSnapshot().enabled && (XV = (0, qV.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: fV.quests.show
            })), !pV && fV.autographs.getSnapshot().enabled && (pV = (0, qV.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: fV.autographs.show
            }));
            const lV = fV.dungeons.getSnapshot().enabled;
            var dV;
            (IV || XV || lV) && jV !== lV && (jV = lV, null === (dV = LV) || void 0 === dV || dV(), LV = (0, qV.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: uK
              },
              disabled: !lV,
              panel: !0,
              onClick: fV.dungeons.show
            }));
            KV || (KV = (0, xV.Q)((0, AV.createElement)(MK, {
              controller: fV
            }), {
              content: (0, AV.createElement)(LK, {
                controller: fV
              }),
              onClose: fV.close
            }))
          },
          PX: () => {
            var VV;
            for (const GV of bV.values()) GV.PX();
            zV.PX(), null === (VV = DV) || void 0 === VV || VV.PX(), fV.skills.PX(), fV.quests.PX(), fV.dailyReward.PX(), fV.mailbox.PX(), fV.map.PX()
          }
        }
      }
  },
  65848: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      f: () => iV
    });
    var kV = FV(169);
    const iV = (0, kV.sb)([0, 0, -1]),
      lV = [{
        name: "S",
        bearing: (0, kV.sb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, kV.sb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: iV
      }, {
        name: "W",
        bearing: (0, kV.sb)([1, 0, 0])
      }]
  },
  65386: (VV, GV, FV) => {
    function kV(VV, GV, FV) {
      const kV = new Set,
        iV = new ResizeObserver(FV),
        lV = () => {
          const GV = new Set(document.querySelectorAll(VV));
          let lV = !1;
          for (const VV of kV) GV.has(VV) || (iV.unobserve(VV), kV.delete(VV), lV = !0);
          for (const VV of GV) kV.has(VV) || (iV.observe(VV), fV.observe(VV, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), kV.add(VV));
          lV && FV()
        },
        fV = new MutationObserver((GV => {
          GV.some((VV => "attributes" === VV.type)) && FV(), GV.some((GV => function(VV, GV, FV) {
            if ("childList" !== VV.type) return !1;
            for (const kV of VV.addedNodes)
              if (kV instanceof Element && (kV.matches(GV) || kV.querySelector(GV))) return !0;
            for (const kV of VV.removedNodes)
              if (kV instanceof Element)
                for (const VV of FV)
                  if (kV.contains(VV)) return !0;
            return !1
          }(GV, VV, kV))) && lV()
        }));
      fV.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const KV of GV) iV.observe(KV);
      return window.addEventListener("resize", FV), lV(), FV(), () => {
        iV.disconnect(), fV.disconnect(), window.removeEventListener("resize", FV)
      }
    }
    FV.d(GV, {
      c: () => kV
    })
  },
  65851: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      f: () => lV
    });
    var kV = FV(65848);

    function iV(VV, GV, FV) {
      return [100 * (FV.mapMaxX - VV) / (FV.mapMaxX - FV.mapMinX), 100 * (GV - FV.mapMinZ) / (FV.mapMaxZ - FV.mapMinZ)]
    }

    function lV(VV, GV, FV, lV) {
      const [fV, KV] = iV(VV, GV, lV), yV = kV.f - FV;
      return {
        rotation: yV,
        transform: `rotate(${yV}rad) translate(-${fV}%, -${KV}%)`
      }
    }
  },
  13027: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      d: () => yV
    });
    var kV = FV(21),
      iV = FV(1837),
      lV = FV(116);
    const fV = {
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

    function KV() {
      return (0, lV.isMobile)() && "function" === typeof navigator.vibrate
    }
    const yV = new class {
      constructor(VV) {
        this.deps = VV, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(VV, GV) {
        var FV;
        if (!this.deps.enabled()) return;
        const kV = fV[VV],
          iV = null !== GV && void 0 !== GV ? GV : kV.pattern;
        if (null === iV) return void console.warn("No vibration pattern for", VV);
        const lV = this.deps.now();
        lV - this.lastAnyAt < 40 && kV.priority < this.playingPriority || lV - (null !== (FV = this.lastAt.get(VV)) && void 0 !== FV ? FV : -1 / 0) < kV.minGapMs || lV < this.playingUntil && kV.priority < this.playingPriority || (this.lastAt.set(VV, lV), this.lastAnyAt = lV, this.playingUntil = lV + iV.reduce(((VV, GV) => VV + GV), 0), this.playingPriority = kV.priority, this.deps.vibrate(iV))
      }
    }({
      vibrate: VV => {
        navigator.vibrate([...VV])
      },
      now: () => performance.now(),
      enabled: () => KV() && kV.e.get("isTouchScreen") && kV.e.get("clientEscMenuOptions").vibration && !(0, iV.d)()
    })
  },
  65393: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => jV
    });
    var kV = FV(948),
      iV = FV(54005);
    const lV = 1.2,
      fV = {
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
        Yy: .5,
        OFV: !1
      },
      KV = {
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
        Yy: .5,
        OFV: !1
      },
      yV = {
        physicsBodyDimensions: {
          width: kV.h.yj,
          height: kV.h.Ij
        },
        hitBoxDimensions: {
          width: kV.h.yj + .4,
          height: kV.h.Ij + .6
        },
        eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
        rideHeight: kV.h.Ij - .3,
        Yy: .5,
        OFV: !1
      },
      IV = {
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
        Yy: .5,
        OFV: !1
      },
      dV = {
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
        Yy: .5,
        OFV: !1
      },
      XV = {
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
        Yy: .5,
        OFV: !1
      },
      MV = {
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
        Yy: .5,
        OFV: !1
      },
      LV = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: kV.h.yj,
            height: kV.h.Ij
          },
          hitBoxDimensions: {
            width: kV.h.yj + .4,
            height: kV.h.Ij + .6
          },
          eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
          rideHeight: kV.h.Ij - .1,
          Yy: iV.b.Yy,
          OFV: !0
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        Camel: {
          modelScale: lV,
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        "Cave Golem": fV,
        "Draugr Zombie": {
          ...yV,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": yV,
        "Frost Golem": fV,
        "Frost Zombie": {
          ...yV,
          defaultPose: "zombie"
        },
        "Frost Skeleton": yV,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: kV.h.yj,
            height: kV.h.Ij
          },
          hitBoxDimensions: {
            width: kV.h.yj + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Yy: .5,
          OFV: !1
        },
        Wolf: IV,
        Bear: dV,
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
          Yy: .5,
          OFV: !1
        },
        Stag: XV,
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
          Yy: .5,
          OFV: !1
        },
        Gorilla: MV,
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
          Yy: .5,
          OFV: !1
        },
        "Draugr Huntress": yV,
        "Magma Golem": fV,
        "Spirit Golem": fV,
        "Spirit Wolf": IV,
        "Spirit Bear": dV,
        "Spirit Stag": XV,
        "Spirit Gorilla": MV,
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: kV.h.yj,
            height: kV.h.Ij
          },
          hitBoxDimensions: {
            width: kV.h.yj + .4,
            height: kV.h.Ij + .6
          },
          eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
          rideHeight: kV.h.Ij - .1,
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: kV.h.yj,
            height: kV.h.Ij
          },
          hitBoxDimensions: {
            width: kV.h.yj + .4,
            height: kV.h.Ij + .6
          },
          eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
          rideHeight: kV.h.Ij - .1,
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        Zombie: {
          ...yV,
          defaultPose: "zombie"
        },
        Skeleton: yV,
        Mummy: {
          ...yV,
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        "Iron Guardian": KV,
        "Gold Guardian": KV,
        "Diamond Guardian": KV,
        "Moonstone Guardian": KV,
        "Iron Goofy Golem": KV,
        "Gold Goofy Golem": KV,
        "Diamond Goofy Golem": KV,
        "Moonstone Goofy Golem": KV,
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
          Yy: .5,
          OFV: !1
        }
      };

    function jV(VV) {
      return LV[VV]
    }
  },
  9951: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = {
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
  13358: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      g: () => kV
    });
    const kV = "skyblockSkills",
      iV = "skills_test_gym"
  },
  65884: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  65888: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  65890: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  65896: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  65902: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  65911: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  65919: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  65925: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  65932: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  65935: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  65941: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  65946: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  65949: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  65951: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);