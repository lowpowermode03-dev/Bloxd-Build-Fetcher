export const id = 33;
export const ids = [33, 69];
export const modules = {
  66722: (ZZ, fZ, QZ) => {
    var aZ = {
      "./combat_1.png": 66727,
      "./dungeon_crumbling_crypt.png": 66733,
      "./dungeon_frozen_hollow.png": 66741,
      "./dungeon_wildwood_grove.png": 66744,
      "./dungeons.png": 66752,
      "./farming_1.png": 66761,
      "./fishing_1.png": 66767,
      "./hub.png": 66776,
      "./island.png": 66783,
      "./mining_1.png": 66790,
      "./mining_1_bridge.png": 66793,
      "./mining_1_gallery.png": 66801,
      "./mining_1_hollow.png": 66810,
      "./mining_1_village.png": 66812
    };

    function sZ(ZZ) {
      var fZ = GZ(ZZ);
      return QZ(fZ)
    }

    function GZ(ZZ) {
      if (!QZ.o(aZ, ZZ)) {
        var fZ = new Error("Cannot find module '" + ZZ + "'");
        throw fZ.code = "MODULE_NOT_FOUND", fZ
      }
      return aZ[ZZ]
    }
    sZ.keys = function() {
      return Object.keys(aZ)
    }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 66722
  },
  8413: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      g: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(1509),
      yZ = QZ(8420),
      rZ = QZ(2593),
      NZ = QZ(4573),
      gZ = QZ(8425),
      IZ = QZ(1395);
    const CZ = new WeakMap;
    let KZ = 0;

    function vZ(ZZ) {
      let fZ = CZ.get(ZZ);
      return void 0 === fZ && (fZ = KZ++, CZ.set(ZZ, fZ)), fZ
    }

    function uZ(ZZ) {
      let {
        piece: fZ
      } = ZZ;
      return "space" === fZ.kind ? (0, IZ.jsx)(IZ.Fragment, {
        children: fZ.text
      }) : (0, IZ.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${fZ.delayMs}ms`
        },
        children: (0, IZ.jsx)(yZ.b, {
          text: "icon" === fZ.kind ? `[[${fZ.icon}]]` : fZ.text
        })
      })
    }

    function qZ(ZZ) {
      let {
        display: fZ
      } = ZZ;
      const {
        selectedLanguage: QZ
      } = (0, pZ.J)(), aZ = (0, GZ.useMemo)((() => (0, gZ.d)((0, gZ.h)(fZ).plan.pieces)), [fZ, QZ.code]);
      return (0, IZ.jsxs)("div", {
        className: sZ()("Dialogue", {
          DialogueAnimateIn: !1 !== fZ.animateIn
        }),
        children: [fZ.speakerName && (0, IZ.jsx)(rZ.c, {
          text: fZ.speakerName,
          className: "DialogueSpeaker"
        }), (0, IZ.jsx)("p", {
          className: "DialogueLine",
          children: aZ.map(((ZZ, fZ) => 1 === ZZ.length && "space" === ZZ[0].kind ? ZZ[0].text : (0, IZ.jsx)("span", {
            className: "DialogueGlue",
            children: ZZ.map(((ZZ, fZ) => (0, IZ.jsx)(uZ, {
              piece: ZZ
            }, fZ)))
          }, fZ)))
        })]
      })
    }
    const zZ = (0, GZ.memo)((function() {
      const ZZ = (0, NZ.i)("dialogue");
      return (0, IZ.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ZZ && (0, IZ.jsx)(qZ, {
          display: ZZ
        }, vZ(ZZ))
      })
    }))
  },
  8420: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(481),
      GZ = QZ(2820),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        text: fZ
      } = ZZ;
      const QZ = [];
      let yZ = "";
      return (0, sZ.Bc)(fZ).forEach(((ZZ, fZ) => {
        if ("string" === typeof ZZ || !(0, GZ.h)(ZZ.icon)) return void(yZ += "string" === typeof ZZ ? ZZ : ZZ.icon);
        const sZ = Math.max(0, yZ.trimEnd().search(/\S{1,12}$/));
        QZ.push((0, pZ.jsxs)(aZ.Fragment, {
          children: [yZ.slice(0, sZ), (0, pZ.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [yZ.slice(sZ), (0, pZ.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ZZ.icon,
              children: (0, pZ.jsx)(GZ.d, {
                itemName: ZZ.icon,
                amount: 0
              })
            })]
          })]
        }, fZ)), yZ = ""
      })), QZ.push(yZ), (0, pZ.jsx)(pZ.Fragment, {
        children: QZ
      })
    }
  },
  66402: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    class aZ {
      constructor(ZZ, fZ, QZ) {
        this.jI = ZZ, this.beforeOpen = fZ, this.afterClose = QZ, this.open = !1, this.Jv = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Jv && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ZZ) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ZZ)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Jv = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Jv || (this.snapshot = this.buildSnapshot(), this.jI(this.snapshot))
      }
    }
  },
  66022: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      SkyblockEntityFacing: () => yZ,
      needsSkyblockEntityFacing: () => pZ
    });
    var aZ = QZ(467),
      sZ = QZ(3988),
      GZ = QZ(54691);

    function pZ(ZZ, fZ) {
      if (ZZ.metaInfo === aZ.b || "Iron Guardian" === ZZ.type || "Gold Guardian" === ZZ.type) return !0;
      if ("Pig" === ZZ.type) return "sitting" === ZZ.pose;
      if ("Person" !== ZZ.meshKind || void 0 === ZZ.meshOpts) return !1;
      let QZ = null === fZ || void 0 === fZ ? void 0 : fZ.get(ZZ.meshOpts);
      if (void 0 === QZ) {
        var GZ, pZ;
        const aZ = (0, sZ.e)(ZZ);
        QZ = !1, "pig_napoleon" === (null === aZ || void 0 === aZ || null === (GZ = aZ.opts.textures) || void 0 === GZ ? void 0 : GZ.head) ? QZ = !0 : "npc_pig_head" === (null === aZ || void 0 === aZ || null === (pZ = aZ.opts.textures) || void 0 === pZ ? void 0 : pZ.head) && (QZ = "sitting" === aZ.opts.pose || "sitting"), fZ && (fZ.size >= 256 && fZ.clear(), fZ.set(ZZ.meshOpts, QZ))
      }
      return "sitting" === QZ ? "sitting" === ZZ.pose : QZ
    }(0, GZ.f)("skyblock", ((ZZ, fZ) => {
      fZ.setFacingTolerance(pZ(ZZ) ? 0 : null)
    }));
    class yZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ZZ, this.alsoVisit = fZ, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ZZ => {
          var fZ;
          const QZ = this.api.getEntityInfo(ZZ);
          QZ && (pZ(QZ, this.meshFacingCache) && (this.api.setFacingTolerance(ZZ, 0), this.nextFacing.add(ZZ)), null === (fZ = this.alsoVisit) || void 0 === fZ || fZ.call(this, ZZ, QZ))
        }
      }
      oC() {
        const {
          api: ZZ
        } = this, fZ = this.nextFacing;
        ZZ.forEachEntity(this.visit);
        for (const QZ of this.facing) fZ.has(QZ) || ZZ.setFacingTolerance(QZ, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = fZ
      }
      dispose() {
        for (const ZZ of this.facing) this.api.setFacingTolerance(ZZ, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66717: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => Vy
    });
    var aZ = QZ(45866);
    const sZ = "island";
    var GZ = QZ(66703);

    function pZ(ZZ, fZ, QZ) {
      const aZ = "local" === fZ,
        pZ = ZZ.background,
        rZ = fZ => pZ ? (0, GZ.d)(fZ[0] - ZZ.mapOrigin[0], fZ[2] - ZZ.mapOrigin[2], pZ.bounds) : [50, 50],
        NZ = (ZZ.insideDungeon ? [] : ZZ.landmarks).map((ZZ => {
          var fZ, aZ;
          return {
            id: ZZ.id,
            name: QZ(ZZ.visited && ZZ.nameKey ? null !== (fZ = ZZ.mapLabelKey) && void 0 !== fZ ? fZ : ZZ.nameKey : "skyblockGame:mapUnknown"),
            icon: ZZ.visited && null !== (aZ = ZZ.icon) && void 0 !== aZ ? aZ : "unknown",
            visited: ZZ.visited,
            current: !1,
            position: rZ(ZZ.position),
            travelKind: "landmark",
            travelId: ZZ.id
          }
        })),
        gZ = ZZ.zones.map((fZ => {
          var aZ;
          return {
            id: fZ.id,
            name: QZ(fZ.visited && fZ.nameKey ? fZ.nameKey : "skyblockGame:mapUnknown"),
            icon: fZ.visited && null !== (aZ = fZ.icon) && void 0 !== aZ ? aZ : "unknown",
            visited: fZ.visited,
            current: fZ.id === ZZ.zoneId,
            position: fZ.position,
            thumbnail: fZ.visited ? fZ.id : void 0,
            travelKind: "zone",
            travelId: fZ.id
          }
        })),
        IZ = ZZ.insideDungeon || !pZ ? [] : ZZ.portals.map((ZZ => {
          var fZ;
          return {
            id: ZZ.id,
            name: QZ(null !== (fZ = ZZ.nameKey) && void 0 !== fZ ? fZ : "skyblockGame:mapUnknown"),
            icon: ZZ.visited ? "dungeons" === ZZ.destination ? "portal_orange" : "portal" : "unknown",
            visited: ZZ.visited,
            current: !1,
            position: rZ(ZZ.position),
            colour: ZZ.colour,
            travelKind: "zone",
            travelId: ZZ.destination
          }
        })),
        CZ = aZ ? NZ : gZ,
        KZ = CZ.filter((ZZ => ZZ.visited)).length,
        vZ = pZ ? (pZ.bounds.mapMaxX - pZ.bounds.mapMinX) / (pZ.bounds.mapMaxZ - pZ.bounds.mapMinZ) : 2,
        uZ = pZ ? JSON.stringify([pZ.bounds, ZZ.mapOrigin]) : "";
      return {
        local: aZ,
        points: CZ,
        portals: aZ ? IZ : [],
        progress: CZ.length ? QZ("skyblockGame:mapDiscovered", {
          current: String(KZ),
          total: String(CZ.length)
        }) : null,
        percent: CZ.length ? 100 * KZ / CZ.length : 0,
        canTravel: [...CZ, ...aZ ? IZ : []].some((ZZ => ZZ.visited && !ZZ.current)),
        noLandmarks: aZ && !ZZ.insideDungeon && 0 === NZ.length,
        background: pZ ? {
          imageKey: pZ.imageKey,
          fallbackImageKey: ZZ.zoneId,
          geometryKey: uZ,
          label: QZ(pZ.labelKey),
          colour: pZ.backgroundColour,
          ratio: vZ
        } : null,
        connections: yZ(ZZ.zones),
        minimap: pZ ? {
          imageKey: pZ.imageKey,
          fallbackImageKey: ZZ.zoneId,
          geometryKey: uZ,
          label: QZ(pZ.labelKey),
          colour: pZ.backgroundColour,
          caption: QZ(ZZ.zoneId === sZ ? "skyblockGame:zoneIsland" : pZ.labelKey),
          width: (pZ.bounds.mapMaxX - pZ.bounds.mapMinX) / pZ.minimapSpan * 100 + "%",
          height: (pZ.bounds.mapMaxZ - pZ.bounds.mapMinZ) / pZ.minimapSpan * 100 + "%",
          markers: [...NZ, ...IZ]
        } : null
      }
    }

    function yZ(ZZ) {
      const fZ = new Set;
      return ZZ.flatMap((QZ => QZ.connections.flatMap((aZ => {
        const sZ = ZZ.find((ZZ => ZZ.id === aZ)),
          GZ = [QZ.id, aZ].sort().join("|");
        return !sZ || fZ.has(GZ) ? [] : (fZ.add(GZ), [{
          id: `${QZ.id}-${aZ}`,
          start: QZ.position,
          end: sZ.position,
          explored: QZ.visited && sZ.visited
        }])
      }))))
    }
    var rZ = QZ(66402);
    class NZ extends rZ.b {}
    const gZ = "skyblockMapView";
    class IZ extends NZ {
      constructor(ZZ, fZ, QZ) {
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ZZ, sZ, GZ), this.requestTravel = fZ, this.translate = QZ, this.now = pZ, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = ZZ => {
          this.tab = ZZ, this.feedbackKey = "", this.emit()
        }, this.travel = (ZZ, fZ) => {
          if (!this.map || this.pending || this.Jv) return;
          const QZ = ("zone" === ZZ ? this.map.zones : this.map.landmarks).find((ZZ => ZZ.id === fZ));
          if (QZ) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in QZ && !QZ.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (QZ.visited)
              if ("zone" === ZZ && fZ === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const QZ = ++this.nextRequestId;
                this.pending = {
                  requestId: QZ,
                  expiresAt: this.now() + aZ.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ZZ,
                  mapTravelTargetId: fZ,
                  mapTravelRequestId: QZ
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
      setTranslator(ZZ) {
        this.translate = ZZ, this.emit()
      }
      zC(ZZ) {
        var fZ;
        if (!this.Jv)
          if ("entities" !== ZZ.kind)
            if ("open" !== ZZ.kind) {
              var QZ, aZ;
              if ("snapshot" === ZZ.kind)(null === (QZ = ZZ.snapshot) || void 0 === QZ ? void 0 : QZ.zoneId) !== (null === (aZ = this.map) || void 0 === aZ ? void 0 : aZ.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ZZ.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ZZ.kind) {
                var sZ;
                ZZ.requestId === (null === (sZ = this.pending) || void 0 === sZ ? void 0 : sZ.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ZZ.requestId === (null === (fZ = this.pending) || void 0 === fZ ? void 0 : fZ.requestId)) {
                var GZ;
                this.pending = null, this.feedbackKey = null !== (GZ = ZZ.errorKey) && void 0 !== GZ ? GZ : "", null === ZZ.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ZZ.entities
      }
      oC() {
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
          presentation: this.map ? pZ(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var CZ = QZ(167);
    const KZ = 67.5 * Math.PI / 180;

    function vZ(ZZ, fZ) {
      const QZ = Math.abs(ZZ);
      if (QZ > KZ || fZ.trackHalfWidth <= 0) return null;
      const aZ = fZ.trackHalfWidth,
        sZ = fZ.screenHalfWidth / (fZ.tanHalfFovX * Math.max(.5, Math.cos(fZ.pitch))),
        GZ = Math.min(Math.atan(.6 * aZ / sZ), .75 * KZ),
        pZ = sZ * Math.tan(GZ);
      let yZ;
      if (QZ <= GZ) yZ = sZ * Math.tan(QZ);
      else {
        const ZZ = KZ - GZ,
          fZ = Math.max(0, sZ * ZZ / (Math.cos(GZ) ** 2 * (aZ - pZ)) - 1),
          rZ = (QZ - GZ) / ZZ;
        yZ = pZ + (aZ - pZ) * (1 + fZ) * rZ / (1 + fZ * rZ)
      }
      return 50 + Math.sign(ZZ) * yZ * 50 / aZ
    }
    class uZ {
      constructor(ZZ, fZ) {
        this.map = ZZ, this.visited = fZ, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = fZ ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ZZ = this.map.getSnapshot().map;
        return !ZZ || ZZ.insideDungeon ? [] : ZZ.landmarks.filter((ZZ => ZZ.visited === this.visited)).map((ZZ => {
          var fZ, QZ;
          return {
            id: `landmark:${ZZ.id}`,
            position: ZZ.position,
            icon: null !== (fZ = ZZ.icon) && void 0 !== fZ ? fZ : "unknown",
            nameKey: null !== (QZ = ZZ.nameKey) && void 0 !== QZ ? QZ : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class qZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.map = ZZ, this.kind = fZ, this.position = QZ, this.alive = aZ, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = fZ, this.range = "enemy" === fZ ? 48 : 64, this.limit = 12
      }
      eW(ZZ) {
        if ("enemy" !== this.kind || this.alive(ZZ.pG)) return this.position(ZZ.pG)
      }
      getPoints() {
        const ZZ = [];
        for (const aZ of this.map.getEntities()) {
          if (aZ.kind !== this.kind || "enemy" === this.kind && !this.alive(aZ.compassEntityId)) continue;
          const sZ = this.position(aZ.compassEntityId);
          var fZ, QZ;
          if (sZ) ZZ.push({
            id: `${this.kind}:${aZ.compassEntityId}`,
            pG: aZ.compassEntityId,
            kind: this.kind,
            icon: null !== (fZ = aZ.icon) && void 0 !== fZ ? fZ : aZ.npcSkin ? `npc_${aZ.npcSkin}` : this.kind,
            displayName: aZ.displayName,
            position: sZ,
            nameKey: null !== (QZ = aZ.nameKey) && void 0 !== QZ ? QZ : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ZZ
      }
    }
    class zZ {
      constructor(ZZ) {
        this.map = ZZ, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ZZ = this.map.getSnapshot().map;
        return !ZZ || ZZ.insideDungeon ? [] : ZZ.portals.map((ZZ => {
          var fZ;
          return {
            id: "portal:" + ZZ.id,
            kind: "portal",
            position: ZZ.position,
            nameKey: null !== (fZ = ZZ.nameKey) && void 0 !== fZ ? fZ : "skyblockGame:compassUnvisitedZone",
            icon: ZZ.visited ? "dungeons" === ZZ.destination ? "portal_orange" : "portal" : "unknown",
            colour: ZZ.colour
          }
        }))
      }
    }
    class hZ {
      constructor(ZZ) {
        this.target = ZZ, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const ZZ = this.target();
        return ZZ ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: ZZ.position,
          nameKey: ZZ.nameKey
        }] : []
      }
    }

    function oZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZZ.position;
      const sZ = aZ[0] - fZ[0],
        GZ = aZ[2] - fZ[2];
      return {
        ...ZZ,
        position: aZ,
        offset: CZ.d.computeShortestRotation(QZ, (0, CZ.zb)([sZ, 0, GZ])),
        distance: Math.hypot(sZ, aZ[1] - fZ[1], GZ)
      }
    }
    let nZ;

    function JZ(ZZ, fZ) {
      var QZ;
      return (null === (QZ = nZ) || void 0 === QZ ? void 0 : QZ.locale) !== fZ && (nZ = {
        locale: fZ,
        near: new Intl.NumberFormat(fZ, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(fZ, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ZZ < 10 ? nZ.near : nZ.far).format(ZZ)
    }
    class cZ {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ZZ) {
        return this.providers.set(ZZ.id, ZZ), this.refreshAt = 0, () => {
          this.providers.get(ZZ.id) === ZZ && (this.providers.delete(ZZ.id), this.refreshAt = 0)
        }
      }
      frame(ZZ, fZ, QZ) {
        if (QZ >= this.refreshAt) {
          this.refreshAt = QZ + 200, this.candidates = [];
          for (const fZ of this.providers.values()) {
            if (!fZ.enabled) continue;
            const QZ = fZ.getPoints().map((fZ => {
              const QZ = fZ.position;
              return {
                point: fZ,
                distance: Math.hypot(QZ[0] - ZZ[0], QZ[1] - ZZ[1], QZ[2] - ZZ[2])
              }
            })).filter((ZZ => ZZ.distance <= fZ.range)).sort(((ZZ, fZ) => ZZ.distance - fZ.distance)).slice(0, fZ.limit);
            for (const {
                point: ZZ
              }
              of QZ) this.candidates.push({
              provider: fZ,
              point: ZZ
            })
          }
        }
        const aZ = [];
        for (const {
            point: sZ,
            provider: GZ
          }
          of this.candidates) {
          if (!GZ.enabled) continue;
          const QZ = GZ.eW ? GZ.eW(sZ) : sZ.position;
          if (QZ) {
            const GZ = oZ(sZ, ZZ, fZ, QZ);
            Math.abs(GZ.offset) <= KZ && aZ.push(GZ)
          }
        }
        return aZ
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var bZ = QZ(4610),
      AZ = QZ(74);
    const WZ = [{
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
      SZ = WZ.length;

    function LZ(ZZ) {
      return ZZ >= SZ ? 1 : ZZ + 1
    }
    const eZ = "skyblockQuests",
      MZ = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      XZ = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function dZ(ZZ) {
      let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const QZ = Math.max(0, Math.floor(ZZ)),
        aZ = Math.floor(QZ % 1e3 / 100),
        sZ = Math.floor(QZ / 1e3),
        GZ = sZ % 60,
        pZ = Math.floor(sZ / 60),
        yZ = pZ % 60,
        rZ = Math.floor(pZ / 60),
        NZ = ZZ => ZZ < 10 ? `0${ZZ}` : String(ZZ),
        gZ = fZ ? `.${aZ}` : "";
      return rZ > 0 ? `${rZ}:${NZ(yZ)}:${NZ(GZ)}${gZ}` : `${yZ}:${NZ(GZ)}${gZ}`
    }
    const EZ = "skyblockDevQuests",
      tZ = "none",
      iZ = {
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
      HZ = "Compressed Messy Stone",
      PZ = {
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
      UZ = ["Stone", "Diorite", "Andesite", "Granite"],
      kZ = new Set(UZ),
      VZ = (Object.keys(PZ), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const DZ = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function YZ(ZZ, fZ) {
      const QZ = Math.floor(5 * ZZ / (2 * fZ + 1));
      return Math.min(4, Math.max(0, QZ))
    }
    var OZ = QZ(764);
    var FZ = QZ(13819);
    var TZ = QZ(65982),
      RZ = QZ(4607),
      mZ = QZ(23),
      lZ = QZ(13541);
    const xZ = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      wZ = 1e3;

    function jZ(ZZ) {
      return Math.max(0, ZZ)
    }

    function BZ(ZZ) {
      return 1 + .01 * jZ(ZZ)
    }

    function Zf(ZZ) {
      return 1 + .005 * jZ(ZZ)
    }

    function ff(ZZ) {
      return 1 + .005 * jZ(ZZ)
    }

    function Qf(ZZ) {
      return .01 * jZ(ZZ)
    }

    function af(ZZ) {
      return 150 / (150 + jZ(ZZ))
    }

    function sf(ZZ) {
      return 1 + .002 * jZ(ZZ)
    }

    function Gf(ZZ) {
      return Math.round(10 * ZZ) / 10
    }

    function pf(ZZ, fZ) {
      switch (ZZ) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Gf(100 * (Zf(fZ) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Gf(100 * (BZ(fZ) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Gf(100 * (ff(fZ) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Gf(100 * Qf(fZ))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Gf(100 * (1 - af(fZ)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Gf(100 * (sf(fZ) - 1))
          }
      }
    }

    function yf(ZZ) {
      return "farming" === ZZ ? 200 : 100
    }

    function rf(ZZ, fZ) {
      if (!Number.isSafeInteger(ZZ) || ZZ < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const QZ = yf(fZ),
        aZ = ZZ => function(ZZ, fZ) {
          return yf(ZZ) * fZ * (fZ + 1) / 2
        }(fZ, ZZ);
      let sZ = Math.min(wZ, Math.floor((Math.sqrt(8 * ZZ / QZ + 1) - 1) / 2));
      return sZ < wZ && aZ(sZ + 1) <= ZZ ? sZ++ : aZ(sZ) > ZZ && sZ--, {
        totalXp: ZZ,
        level: sZ,
        xpIntoLevel: ZZ - aZ(sZ),
        xpForNextLevel: sZ === wZ ? null : QZ * (sZ + 1)
      }
    }
    const Nf = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function gf(ZZ) {
      return Nf.has(ZZ)
    }
    const If = new Set(CZ.pb);

    function Cf(ZZ) {
      return If.has(ZZ)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Kf = {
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
      vf = {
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
      uf = {
        ...vf,
        ...Object.fromEntries(Object.entries(VZ).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return [fZ, 9 * vf[QZ]]
        })))
      },
      qf = {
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
      zf = {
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
    const hf = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      of = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function nf(ZZ) {
      return `rgb(${of[ZZ].join(", ")})`
    }

    function Jf(ZZ, fZ, QZ) {
      if (!QZ) return ZZ(fZ);
      const aZ = {};
      for (const [sZ, GZ] of Object.entries(QZ)) aZ[sZ] = "string" === typeof GZ ? GZ : ZZ(GZ.translationKey);
      return ZZ(fZ, aZ)
    }
    class bf {
      constructor(ZZ, fZ) {
        this.now = ZZ, this.getJournal = fZ, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(ZZ) {
        const fZ = Af(ZZ);
        if (fZ) this.pending.push(ZZ);
        else {
          const fZ = this.pending.findIndex(Af);
          this.pending.splice(-1 === fZ ? this.pending.length : fZ, 0, ZZ)
        }
        return (null === this.current || null !== this.followUp && !fZ) && (this.advance(), !0)
      }
      setHeld(ZZ) {
        return this.held = ZZ, !ZZ && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      oC() {
        const ZZ = this.getJournal(),
          fZ = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === fZ ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && ZZ && ZZ.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind)) {
          const ZZ = this.findFollowUp(this.current);
          if ("step" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) || ZZ.questId !== fZ.questId || ZZ.step.id !== fZ.step.id) return this.showFollowUp(ZZ, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ZZ, fZ, QZ) {
        var aZ, sZ, GZ, pZ;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ZZ, QZ);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ZZ);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ZZ, fZ);
        const {
          questCompletionKind: yZ,
          questCompletionNameKey: rZ
        } = this.current, NZ = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, gZ = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, IZ = "step" === (null === (aZ = this.followUp) || void 0 === aZ ? void 0 : aZ.kind) ? this.followUp : null, CZ = "explore" === (null === (sZ = this.followUp) || void 0 === sZ ? void 0 : sZ.kind);
        let KZ;
        return KZ = CZ ? ZZ("skyblockGame:questExploreTitle") : null !== IZ ? "quest" === yZ ? ZZ("skyblockGame:questNextQuestTitle", {
          quest: ZZ(IZ.questNameKey)
        }) : ZZ("skyblockGame:questNextStepTitle") : ZZ("started" === yZ ? "skyblockGame:questStartedTitle" : "quest" === yZ ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? yZ : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: KZ,
          name: CZ ? fZ("skyblockGame:questExploreName") : null !== IZ ? Jf(fZ, IZ.step.nameKey, IZ.step.nameParams) : Jf(fZ, rZ, NZ),
          description: CZ ? fZ("skyblockGame:questExploreDescription") : null === IZ ? null : Jf(fZ, IZ.step.descriptionKey, IZ.step.descriptionParams),
          reward: null === this.followUp && gZ > 0 ? fZ("skyblockGame:questCoinRewardSuffix", {
            amount: gZ.toLocaleString(QZ)
          }) : null,
          iconItem: null !== (GZ = null === IZ || void 0 === IZ ? void 0 : IZ.step.questIconItem) && void 0 !== GZ ? GZ : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== IZ && (null === (pZ = this.getJournal()) || void 0 === pZ ? void 0 : pZ.trackedQuestId) === IZ.questId ? IZ.step.nameKey : null
        }
      }
      getSkillLevelView(ZZ, fZ, QZ) {
        let {
          skill: aZ,
          beforeLevel: sZ,
          level: GZ
        } = ZZ;
        const pZ = pf(aZ, sZ),
          yZ = pf(aZ, GZ);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: fZ(`skyblockGame:${aZ}`),
          name: fZ("skyblockGame:skillLevelUp", {
            to: GZ.toLocaleString(QZ)
          }),
          description: pZ.percent === yZ.percent ? null : fZ(`${yZ.translationKey}Change`, {
            before: pZ.percent.toLocaleString(QZ),
            after: yZ.percent.toLocaleString(QZ)
          }),
          reward: null,
          iconItem: hf[aZ],
          accent: nf(aZ),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ZZ, fZ) {
        let {
          landmarkNameKey: QZ
        } = ZZ;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: fZ("skyblockGame:landmarkDiscovered"),
          name: fZ(QZ),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ZZ, fZ, QZ) {
        let {
          titleKey: aZ,
          textKey: sZ,
          params: GZ = {},
          nameKeys: pZ = {},
          iconItem: yZ = null
        } = ZZ;
        const rZ = {
          ...GZ
        };
        for (const [NZ, gZ] of Object.entries(pZ)) rZ[NZ] = fZ(gZ);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: fZ(aZ),
          name: QZ(sZ, rZ),
          description: null,
          reward: null,
          iconItem: yZ,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var ZZ;
        if (null !== this.followUp) return 5600;
        switch (null === (ZZ = this.current) || void 0 === ZZ ? void 0 : ZZ.questCompletionKind) {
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
      showFollowUp(ZZ, fZ) {
        null === ZZ || this.held ? this.advance() : (this.followUp = ZZ, this.token++, this.shownAt = this.now(), this.expiresAt = null !== fZ && void 0 !== fZ ? fZ : this.shownAt + this.durationMs())
      }
      findFollowUp(ZZ) {
        var fZ;
        const QZ = this.getJournal();
        if (!QZ || this.hasPendingQuestPopup() || Af(ZZ)) return null;
        const aZ = "started" === ZZ.questCompletionKind ? QZ.active.some((fZ => fZ.id === ZZ.questCompletionQuestId)) : "quest" === ZZ.questCompletionKind ? QZ.completed.some((fZ => fZ.id === ZZ.questCompletionQuestId)) : [...QZ.active, ...QZ.completed].some((fZ => fZ.id === ZZ.questCompletionQuestId && fZ.subquests.some((fZ => fZ.id === ZZ.questCompletionStepId && "completed" === fZ.status))));
        if (!aZ) return null;
        if ("quest" === ZZ.questCompletionKind && 0 === QZ.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const sZ = QZ.active.find((ZZ => ZZ.id === QZ.trackedQuestId)),
          GZ = null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.subquests.find((ZZ => "ready" === ZZ.status))) && void 0 !== fZ ? fZ : null === sZ || void 0 === sZ ? void 0 : sZ.subquests.find((ZZ => "active" === ZZ.status));
        return GZ ? {
          kind: "step",
          questId: sZ.id,
          questNameKey: sZ.nameKey,
          step: GZ
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ZZ => !Af(ZZ)))
      }
      advance() {
        var ZZ;
        this.current = this.held ? null : null !== (ZZ = this.pending.shift()) && void 0 !== ZZ ? ZZ : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Af(ZZ) {
      return Wf(ZZ.questCompletionKind)
    }

    function Wf(ZZ) {
      return "skillLevel" === ZZ || "landmark" === ZZ || "npcNote" === ZZ
    }
    var Sf = QZ(66455),
      Lf = QZ(66510),
      ef = QZ(66228),
      Mf = QZ(4004);
    const Xf = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function df(ZZ) {
      const fZ = new Mf.g(ZZ);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Xf.map((ZZ => {
          let {
            lobes: QZ,
            amount: aZ
          } = ZZ;
          return {
            lobes: QZ[Math.floor(fZ.next() * QZ.length)],
            amount: aZ[0] + fZ.next() * (aZ[1] - aZ[0]),
            phase: 2 * fZ.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Ef(ZZ) {
      let {
        radius: fZ,
        squareness: QZ,
        wobbles: aZ,
        samples: sZ
      } = ZZ;
      const GZ = [];
      for (let pZ = 0; pZ < sZ; pZ++) {
        const ZZ = 2 * Math.PI * pZ / sZ,
          yZ = Math.cos(ZZ),
          rZ = Math.sin(ZZ),
          NZ = fZ * (Math.abs(yZ) ** QZ + Math.abs(rZ) ** QZ) ** (-1 / QZ) * aZ.reduce(((fZ, QZ) => {
            let {
              lobes: aZ,
              amount: sZ,
              phase: GZ
            } = QZ;
            return fZ + sZ * Math.sin(aZ * ZZ + GZ)
          }), 1);
        GZ.push(`${(50+NZ*yZ).toFixed(2)} ${(50+NZ*rZ).toFixed(2)}`)
      }
      return `M${GZ.join("L")}Z`
    }
    var tf = QZ(4844);
    const Hf = `${QZ(7076).z}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class Pf {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Jv = !1, this.mountCompass = ZZ => {
          var fZ;
          if (null === (fZ = this.stopLayout) || void 0 === fZ || fZ.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ZZ || this.Jv) return;
          const QZ = ZZ.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ZZ,
            track: QZ,
            label: ZZ.querySelector(".SkyblockCompassLabel")
          }, QZ.replaceChildren();
          for (let sZ = 0; sZ < 4; sZ++) {
            const ZZ = document.createElement("span");
            ZZ.className = "SkyblockCompassCardinal", QZ.appendChild(ZZ), this.cardinals.push(ZZ)
          }
          const aZ = (0, ef.c)(Hf, [ZZ], this.layout);
          this.stopLayout = () => {
            aZ(), QZ.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ZZ => {
          this.terrain = this.Jv ? null : ZZ, this.render(this.frame)
        }, this.mountMinimapSearchArea = ZZ => {
          this.mountSearchArea("minimap", ZZ)
        }, this.mountMapSearchArea = ZZ => {
          this.mountSearchArea("map", ZZ)
        }, this.mountPlayer = ZZ => {
          this.player = this.Jv ? null : ZZ, this.render(this.frame)
        }, this.mountWaypoint = ZZ => {
          var fZ, QZ;
          if (null === (fZ = this.stopWaypoint) || void 0 === fZ || fZ.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ZZ || this.Jv) return;
          const aZ = ZZ.querySelector(".SkyblockQuestWaypointMarker");
          aZ.replaceChildren((0, Lf.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ZZ,
            marker: aZ,
            clip: ZZ.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ZZ.querySelector(".SkyblockQuestWaypointText"),
            label: ZZ.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ZZ.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ZZ.querySelector(".SkyblockQuestWaypointHint")
          };
          const sZ = () => {
              this.waypointMarkerSize = {
                width: aZ.offsetWidth,
                height: aZ.offsetHeight
              }, this.waypointInset = {
                x: aZ.offsetWidth / 2 + 8,
                top: aZ.offsetHeight + 8,
                bottom: 8
              }
            },
            GZ = new ResizeObserver((() => {
              sZ(), this.render(this.frame)
            }));
          GZ.observe(aZ, {
            box: "border-box"
          });
          const pZ = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", pZ), null === (QZ = window.visualViewport) || void 0 === QZ || QZ.addEventListener("resize", pZ), this.stopWaypoint = () => {
            var ZZ;
            GZ.disconnect(), window.removeEventListener("resize", pZ), null === (ZZ = window.visualViewport) || void 0 === ZZ || ZZ.removeEventListener("resize", pZ)
          }, pZ(), sZ(), this.render(this.frame)
        }, this.mountWaypointOrigin = ZZ => {
          var fZ;
          if (null === (fZ = this.stopWaypointOrigin) || void 0 === fZ || fZ.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ZZ && !this.Jv ? Number(ZZ.dataset.notificationToken) : null, ZZ && !this.Jv && !(0, tf.b)()) {
            const fZ = {
              nameKey: ZZ.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = fZ;
            const QZ = () => {
                const QZ = ZZ.getBoundingClientRect();
                fZ.x = (QZ.left + QZ.width / 2) / window.innerWidth * 100, fZ.y = (QZ.top + QZ.height / 2) / window.innerHeight * 100
              },
              aZ = new ResizeObserver(QZ);
            aZ.observe(ZZ.parentElement), aZ.observe(ZZ), window.addEventListener("resize", QZ), this.stopWaypointOrigin = () => {
              aZ.disconnect(), window.removeEventListener("resize", QZ)
            }, QZ()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ZZ = this.compass.root,
            fZ = getComputedStyle(ZZ),
            QZ = getComputedStyle(document.documentElement),
            aZ = parseFloat(QZ.fontSize),
            sZ = parseFloat(fZ.getPropertyValue("--compass-icon-size")) * aZ,
            GZ = "1" === fZ.getPropertyValue("--compass-fit-top").trim(),
            pZ = GZ ? 1 : 8,
            yZ = Array.from(document.querySelectorAll(Hf), (ZZ => {
              var fZ;
              return (null !== (fZ = ZZ.querySelector(".MiddleTextTop")) && void 0 !== fZ ? fZ : ZZ).getBoundingClientRect()
            })).filter((ZZ => ZZ.width > 0 && ZZ.height > 0));
          let rZ = (parseFloat(QZ.getPropertyValue("--notchTop")) || 0) + pZ,
            NZ = "";
          if (GZ) {
            const fZ = window.innerWidth / 2,
              QZ = ZZ.getBoundingClientRect().height,
              GZ = [rZ, ...yZ.map((ZZ => Math.max(rZ, ZZ.bottom + pZ)))].sort(((ZZ, fZ) => ZZ - fZ));
            for (const ZZ of GZ) {
              let GZ = fZ - 8;
              for (const aZ of yZ) aZ.bottom + pZ <= ZZ || aZ.top >= ZZ + QZ + pZ || (GZ = Math.min(GZ, aZ.right <= fZ ? fZ - aZ.right - 8 : aZ.left - fZ - 8));
              const gZ = 2 * GZ - sZ;
              if (gZ >= 16 * aZ) {
                NZ = `${gZ}px`, rZ = ZZ;
                break
              }
            }
          }
          ZZ.style.maxWidth !== NZ && (ZZ.style.maxWidth = NZ);
          const gZ = ZZ.getBoundingClientRect(),
            IZ = this.compassSize.trackHalfWidth;
          if (gZ.width > 0) {
            const ZZ = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ZZ.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * sZ / ZZ.width
          }
          if (!NZ)
            for (const CZ of yZ) CZ.right > gZ.left - 8 && CZ.left < gZ.right + 8 && (rZ = Math.max(rZ, CZ.bottom + pZ));
          ZZ.style.top = `${rZ}px`, this.compassSize.trackHalfWidth !== IZ && this.render(this.frame)
        }
      }
      mountSearchArea(ZZ, fZ) {
        this.searchAreas[ZZ] = this.Jv ? null : fZ, this.render(this.frame)
      }
      render(ZZ) {
        if (this.Jv) return;
        if (this.frame = ZZ, this.compass && (Uf(this.compass.root, !ZZ), ZZ)) {
          const fZ = this.compassSize.trackHalfWidth / 50;
          ZZ.compass.cardinals.forEach(((ZZ, QZ) => {
            const aZ = this.cardinals[QZ];
            aZ.textContent !== ZZ.name && (aZ.textContent = ZZ.name), Uf(aZ, ZZ.hidden), aZ.style.translate = ZZ.left * fZ + "px"
          }));
          const QZ = new Set;
          ZZ.compass.markers.forEach(((aZ, sZ) => {
            var GZ;
            QZ.add(aZ.id);
            let pZ = this.markers.get(aZ.id);
            pZ || (pZ = document.createElement("span"), pZ.className = "SkyblockCompassMarker", this.markers.set(aZ.id, pZ), this.compass.track.appendChild(pZ)), pZ.dataset.icon !== aZ.icon && (pZ.dataset.icon = aZ.icon, pZ.replaceChildren((0, Lf.e)(aZ.icon))), pZ.style.color = null !== (GZ = aZ.colour) && void 0 !== GZ ? GZ : "", pZ.style.translate = aZ.left * fZ + "px", pZ.style.zIndex = String(ZZ.compass.markers.length - sZ), pZ.title !== aZ.name && (pZ.title = aZ.name)
          }));
          for (const [ZZ, aZ] of this.markers) QZ.has(ZZ) || (aZ.remove(), this.markers.delete(ZZ));
          this.compass.label.textContent !== ZZ.compass.label && (this.compass.label.textContent = ZZ.compass.label)
        }
        this.terrain && (Uf(this.terrain, !(null !== ZZ && void 0 !== ZZ && ZZ.minimap)), null !== ZZ && void 0 !== ZZ && ZZ.minimap && (this.terrain.style.transform = ZZ.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ZZ.minimap.iconRotation)));
        const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.searchArea;
        for (const QZ of [this.searchAreas.minimap, this.searchAreas.map])
          if (QZ && (Uf(QZ, !fZ), fZ)) {
            if (this.searchAreaPath.seed !== fZ.shapeSeed && (this.searchAreaPath = {
                seed: fZ.shapeSeed,
                d: Ef(df(fZ.shapeSeed))
              }), QZ.dataset.shapeSeed !== fZ.shapeSeed) {
              QZ.dataset.shapeSeed = fZ.shapeSeed;
              for (const ZZ of QZ.querySelectorAll("path")) ZZ.setAttribute("d", this.searchAreaPath.d)
            }
            QZ.style.left = `${fZ.left}%`, QZ.style.top = `${fZ.top}%`, QZ.style.width = `${fZ.width}%`, QZ.style.height = `${fZ.height}%`
          } if (this.player && (Uf(this.player, !(null !== ZZ && void 0 !== ZZ && ZZ.player) || ZZ.player.hidden), null !== ZZ && void 0 !== ZZ && ZZ.player && (this.player.style.left = `${ZZ.player.left}%`, this.player.style.top = `${ZZ.player.top}%`, this.player.style.setProperty("--map-player-rotation", ZZ.player.rotation))), this.waypoint) {
          const {
            root: fZ,
            marker: QZ,
            clip: aZ,
            text: sZ,
            label: GZ,
            distance: pZ,
            hint: yZ
          } = this.waypoint, rZ = !(null !== ZZ && void 0 !== ZZ && ZZ.waypoint) || null !== ZZ.waypoint.popupToken && ZZ.waypoint.popupToken !== this.waypointOriginToken;
          Uf(fZ, rZ);
          let NZ = 1;
          const gZ = this.waypointLaunch;
          if (!rZ && gZ && ZZ.waypoint.nameKey === gZ.nameKey) {
            const ZZ = performance.now();
            gZ.startedAt ??= ZZ, NZ = Math.min(1, Math.max(0, (ZZ - gZ.startedAt - 450) / 1e3)), QZ.style.opacity = String(Math.min(1, (ZZ - gZ.startedAt) / 150)), 1 === NZ && (this.waypointLaunch = null)
          } else QZ.style.opacity = "", gZ && null !== gZ.startedAt && (this.waypointLaunch = null);
          if (fZ.classList.toggle("Launching", NZ < 1), null !== ZZ && void 0 !== ZZ && ZZ.waypoint) {
            const fZ = this.waypointInset,
              rZ = "quest_talk" === ZZ.waypoint.markerIcon ? function(ZZ, fZ, QZ) {
                if (!ZZ.text || null === ZZ.blockHeight || 0 === ZZ.nearness) return ZZ;
                const aZ = ZZ.blockHeight / 100 * QZ.height,
                  sZ = -ZZ.nearness * (kf * aZ + fZ.width / 2),
                  GZ = ZZ.nearness * (Vf * aZ + fZ.height / 2);
                return {
                  ...ZZ,
                  text: {
                    x: ZZ.text.x + sZ / QZ.width * 100,
                    y: ZZ.text.y + GZ / QZ.height * 100
                  }
                }
              }(ZZ.waypoint, this.waypointMarkerSize, this.viewport) : ZZ.waypoint,
              IZ = (0, Sf.d)(rZ, fZ, this.viewport),
              CZ = NZ * NZ * (3 - 2 * NZ),
              KZ = NZ < 1 ? gZ.x + (IZ.x - gZ.x) * CZ : IZ.x,
              vZ = NZ < 1 ? gZ.y + (IZ.y - gZ.y) * CZ : IZ.y;
            QZ.style.translate = `${KZ}vw ${vZ}vh`, aZ.style.clipPath = `inset(${fZ.top}px ${fZ.x}px ${fZ.bottom}px)`, Uf(sZ, NZ < 1 || !ZZ.waypoint.text), sZ.style.opacity = String(1 - ZZ.waypoint.nearness), ZZ.waypoint.text && (sZ.style.translate = `${ZZ.waypoint.text.x}vw ${ZZ.waypoint.text.y}vh`), GZ.textContent !== ZZ.waypoint.name && (GZ.textContent = ZZ.waypoint.name), this.markerIcon !== ZZ.waypoint.markerIcon && (this.markerIcon = ZZ.waypoint.markerIcon, QZ.replaceChildren((0, Lf.e)(this.markerIcon))), pZ.textContent !== ZZ.waypoint.distance && (pZ.textContent = ZZ.waypoint.distance), Uf(yZ, null === ZZ.waypoint.hint), null !== ZZ.waypoint.hint && yZ.textContent !== ZZ.waypoint.hint && (yZ.textContent = ZZ.waypoint.hint)
          }
        }
      }
      dispose() {
        var ZZ, fZ;
        this.mountWaypointOrigin(null), this.render(null), null === (ZZ = this.stopLayout) || void 0 === ZZ || ZZ.call(this), this.stopLayout = null, null === (fZ = this.stopWaypoint) || void 0 === fZ || fZ.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Jv = !0
      }
    }

    function Uf(ZZ, fZ) {
      ZZ.hidden !== fZ && (ZZ.hidden = fZ)
    }
    const kf = .55,
      Vf = .6;
    var Df = QZ(66694);
    const Yf = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Of {
      constructor(ZZ, fZ, QZ, aZ) {
        this.map = ZZ, this.quests = fZ, this.compass = QZ, this.display = new Pf, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Jv = !1, this.snapshot = null, this.texts = new Map, this.translate = aZ
      }
      setTranslator(ZZ, fZ) {
        this.translate = ZZ, this.locale = fZ, this.metresFormat = new Intl.NumberFormat(fZ), this.texts.clear()
      }
      translateCached(ZZ, fZ) {
        const QZ = void 0 === fZ ? ZZ : `${ZZ} ${fZ}`;
        let aZ = this.texts.get(QZ);
        return void 0 === aZ && (this.texts.size >= 500 && this.texts.clear(), aZ = this.translate(ZZ, void 0 === fZ ? void 0 : {
          distance: fZ
        }), this.texts.set(QZ, aZ)), aZ
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ZZ, fZ, QZ) {
        if (this.Jv) return;
        if (!ZZ) return this.snapshot = null, void this.display.render(null);
        const aZ = this.map.getSnapshot().map,
          sZ = QZ.cameraHeading,
          pZ = {
            ...this.display.compassSize,
            tanHalfFovX: QZ.tanHalfFovX,
            pitch: QZ.cameraPitch
          },
          yZ = [];
        if (aZ)
          for (const GZ of this.compass.frame(ZZ, sZ, fZ)) {
            const ZZ = vZ(GZ.offset, pZ);
            null !== ZZ && yZ.push({
              ...GZ,
              left: ZZ
            })
          }
        const rZ = function(ZZ, fZ) {
            const QZ = [],
              aZ = ZZ => "quest" === ZZ.kind ? ZZ.distance - 1 : ZZ.distance,
              sZ = [...ZZ].sort(((ZZ, fZ) => aZ(ZZ) - aZ(fZ) || ZZ.id.localeCompare(fZ.id)));
            for (const GZ of sZ) {
              let ZZ = !1;
              if ("quest" !== GZ.kind)
                for (const aZ of QZ)
                  if (Math.abs(aZ.left - GZ.left) < fZ) {
                    ZZ = !0;
                    break
                  } ZZ || QZ.push(GZ)
            }
            return QZ
          }(yZ, this.display.compassSpacing),
          NZ = function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              QZ = null;
            for (const aZ of ZZ) Math.abs(aZ.offset) <= fZ && (!QZ || aZ.distance < QZ.distance || aZ.distance === QZ.distance && Math.abs(aZ.offset) < Math.abs(QZ.offset)) && (QZ = aZ);
            return QZ
          }(rZ),
          gZ = ZZ => {
            var fZ;
            return null !== (fZ = ZZ.displayName) && void 0 !== fZ ? fZ : this.translateCached(ZZ.nameKey)
          },
          IZ = {
            compass: {
              markers: rZ.map((ZZ => ({
                id: ZZ.id,
                icon: ZZ.icon,
                colour: ZZ.colour,
                name: gZ(ZZ),
                left: ZZ.left
              }))),
              cardinals: Df.e.map((ZZ => {
                let {
                  name: fZ,
                  bearing: QZ
                } = ZZ;
                const aZ = vZ(CZ.d.computeShortestRotation(sZ, QZ), pZ);
                return {
                  name: fZ,
                  left: null !== aZ && void 0 !== aZ ? aZ : 0,
                  hidden: null === aZ
                }
              })),
              label: NZ ? `${gZ(NZ)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",JZ(NZ.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== aZ && void 0 !== aZ && aZ.background) {
          const fZ = ZZ[0] - aZ.mapOrigin[0],
            QZ = ZZ[2] - aZ.mapOrigin[2],
            {
              rotation: pZ,
              transform: yZ
            } = (0, GZ.e)(fZ, QZ, sZ, aZ.background.bounds);
          IZ.minimap = {
            transform: yZ,
            iconRotation: -pZ + "rad"
          };
          const [rZ, NZ] = (0, GZ.d)(fZ, QZ, aZ.background.bounds);
          IZ.player = {
            left: rZ,
            top: NZ,
            hidden: rZ < 0 || NZ < 0 || rZ > 100 || NZ > 100,
            rotation: -pZ + "rad"
          }
        }
        const {
          waypoint: KZ
        } = this.quests.getSnapshot();
        if ("search" === (null === KZ || void 0 === KZ ? void 0 : KZ.questMarkerIcon) && null !== aZ && void 0 !== aZ && aZ.background) {
          const {
            bounds: ZZ
          } = aZ.background, [fZ, QZ] = (0, GZ.d)(KZ.position[0] - aZ.mapOrigin[0], KZ.position[2] - aZ.mapOrigin[2], ZZ);
          IZ.searchArea = {
            left: fZ,
            top: QZ,
            width: 6400 / (ZZ.mapMaxX - ZZ.mapMinX),
            height: 6400 / (ZZ.mapMaxZ - ZZ.mapMinZ),
            shapeSeed: KZ.nameKey
          }
        }
        const uZ = this.quests.getNotificationSnapshot(),
          qZ = "completion" === (null === uZ || void 0 === uZ ? void 0 : uZ.phase) && !Wf(uZ.kind);
        if (KZ && !qZ) {
          const fZ = Math.hypot(...KZ.position.map(((fZ, QZ) => fZ - ZZ[QZ]))),
            aZ = Math.round(fZ),
            sZ = "talk" === KZ.questMarkerIcon ? Math.min(1, Math.max(0, (10 - fZ) / 5)) : 0,
            GZ = QZ.projectWorldPosToViewport(KZ.position),
            pZ = GZ && QZ.projectWorldPosToViewport([KZ.position[0], KZ.position[1] - 1, KZ.position[2]]);
          IZ.waypoint = {
            ...QZ.projectWorldPosToScreenPos(KZ.position),
            text: GZ,
            nearness: sZ * sZ * (3 - 2 * sZ),
            blockHeight: GZ && pZ ? pZ.y - GZ.y : null,
            name: this.translateCached(KZ.nameKey),
            nameKey: KZ.nameKey,
            markerIcon: KZ.questMarkerIcon ? Yf[KZ.questMarkerIcon] : "quest",
            popupToken: (null === uZ || void 0 === uZ ? void 0 : uZ.waypointNameKey) === KZ.nameKey ? uZ.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(aZ)),
            hint: "search" === KZ.questMarkerIcon && Math.hypot(KZ.position[0] - ZZ[0], KZ.position[2] - ZZ[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = IZ, this.display.render(IZ)
      }
      dispose() {
        this.Jv = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Ff = "skyblockSkillsView";
    class Tf extends NZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          QZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZZ => ZZ,
          aZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          sZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZZ => ZZ;
        super(ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = fZ, this.translate = QZ, this.locale = aZ, this.itemName = sZ, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ZZ => {
          this.selected = ZZ, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(ZZ, fZ, QZ) {
        this.translate = ZZ, fZ !== this.locale && (this.numberFormat = new Intl.NumberFormat(fZ)), this.locale = fZ, this.itemName = QZ, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ZZ) {
        let fZ = this.skillText.get(ZZ);
        return fZ || (fZ = {
          label: this.translate(`skyblockGame:${ZZ}`),
          description: this.translate(`skyblockGame:${ZZ}Description`)
        }, this.skillText.set(ZZ, fZ)), fZ
      }
      sources(ZZ) {
        if ("mining" === ZZ || "fishing" === ZZ) return this.buildSources(ZZ);
        let fZ = this.sourceText.get(ZZ);
        return fZ || (fZ = this.buildSources(ZZ), this.sourceText.set(ZZ, fZ)), fZ
      }
      buildSources(ZZ) {
        const fZ = this.translate;
        return "exploration" === ZZ ? [fZ("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), fZ("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ZZ ? [fZ("skyblockGame:logSource", {
          xp: this.number(Kf["Maple Log"])
        })] : "combat" === ZZ ? [fZ("skyblockGame:creatureKillSource"), fZ("skyblockGame:noEnvironmentalXp")] : "farming" === ZZ ? [fZ("skyblockGame:cropSource", {
          xp: this.number(qf["Wheat|FreshlyGrown"])
        }), fZ("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), fZ("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ZZ ? uf : zf).map((ZZ => {
          let [QZ, aZ] = ZZ;
          return fZ("skyblockGame:itemXpSource", {
            item: this.itemName(QZ),
            xp: this.number(aZ)
          })
        }))
      }
      number(ZZ) {
        return this.numberFormat.format(ZZ)
      }
      benefit(ZZ, fZ) {
        const QZ = pf(ZZ, fZ);
        return this.translate(QZ.translationKey, {
          bonus: this.number(QZ.percent)
        })
      }
      zC(ZZ) {
        if (!this.Jv) {
          if ("snapshot" === ZZ.kind) this.progress = ZZ.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ZZ.kind && this.progress) {
            const {
              award: fZ
            } = ZZ;
            this.progress = {
              ...this.progress,
              [fZ.skill]: fZ.after
            };
            for (const [ZZ, aZ] of this.pending) aZ.skill === fZ.skill && this.pending.delete(ZZ);
            const QZ = fZ.after.level > fZ.before.level;
            this.recordGain(fZ.skill, fZ.amount, QZ ? ++this.nextLevelUpToken : null), QZ && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: fZ.skill,
              beforeLevel: fZ.before.level,
              level: fZ.after.level
            })
          } else {
            if ("rejectBlock" === ZZ.kind) return void this.rejectBlock(ZZ.position);
            if ("open" === ZZ.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ZZ, fZ, QZ) {
        if (!this.progress || this.Jv || QZ) return;
        const aZ = function(ZZ, fZ) {
          const QZ = ZZ.split("|")[0];
          return "Air" === fZ || fZ === `Barkless ${ZZ}` ? Object.hasOwn(Kf, QZ) ? {
            skill: "foraging",
            amount: Kf[QZ]
          } : "Air" !== fZ ? null : Object.hasOwn(uf, ZZ) ? {
            skill: "mining",
            amount: uf[ZZ]
          } : gf(ZZ) ? {
            skill: "farming",
            amount: 10
          } : Cf(ZZ) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(qf, ZZ) ? {
            skill: "farming",
            amount: qf[ZZ]
          } : Object.hasOwn(PZ, ZZ) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(fZ, "Air");
        if (!aZ) return;
        const sZ = ZZ.join(",");
        if (this.pending.has(sZ)) return;
        const GZ = this.predictedProgress(aZ.skill).totalXp + aZ.amount;
        Number.isSafeInteger(GZ) && (this.pending.set(sZ, {
          ...aZ,
          expires: this.now() + 2e3
        }), this.recordGain(aZ.skill, 0), this.emit())
      }
      rejectBlock(ZZ) {
        this.pending.delete(ZZ.join(",")) && this.emit()
      }
      oC() {
        if (this.Jv) return;
        let ZZ = !1;
        for (const [fZ, QZ] of this.pending) QZ.expires <= this.now() && (this.pending.delete(fZ), ZZ = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ZZ = !0), ZZ && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ZZ, fZ) {
        var QZ, aZ;
        let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const GZ = (null === (QZ = this.recent) || void 0 === QZ ? void 0 : QZ.skill) === ZZ && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          pZ = (null === (aZ = this.recent) || void 0 === aZ ? void 0 : aZ.skill) === ZZ && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ZZ,
          confirmed: GZ + fZ,
          expires: this.now() + 3e3,
          levelUpToken: null !== sZ && void 0 !== sZ ? sZ : pZ
        }
      }
      pendingXp(ZZ) {
        let fZ = 0;
        for (const QZ of this.pending.values()) QZ.skill === ZZ && (fZ += QZ.amount);
        return fZ
      }
      predictedProgress(ZZ) {
        const fZ = this.progress[ZZ],
          QZ = this.pendingXp(ZZ);
        return QZ ? rf(fZ.totalXp + QZ, ZZ) : fZ
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ZZ, fZ, QZ;
        const aZ = this.progress ? xZ.map((ZZ => {
            const fZ = this.predictedProgress(ZZ);
            return {
              ...this.text(ZZ),
              icon: hf[ZZ],
              benefit: this.benefit(ZZ, fZ.level),
              sources: this.sources(ZZ),
              id: ZZ,
              selected: ZZ === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(fZ.level)
              }),
              xp: null === fZ.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(fZ.xpIntoLevel),
                target: this.number(fZ.xpForNextLevel)
              }),
              percent: null === fZ.xpForNextLevel ? 100 : Math.min(100, fZ.xpIntoLevel / fZ.xpForNextLevel * 100)
            }
          })) : [],
          sZ = aZ.find((ZZ => {
            var fZ;
            return ZZ.id === (null === (fZ = this.recent) || void 0 === fZ ? void 0 : fZ.skill)
          })),
          GZ = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: aZ,
          detail: null !== (ZZ = aZ.find((ZZ => ZZ.selected))) && void 0 !== ZZ ? ZZ : null,
          overallLevel: this.progress ? xZ.reduce(((ZZ, fZ) => ZZ + this.predictedProgress(fZ).level), 0) : null,
          hud: sZ && GZ > 0 ? {
            skill: sZ,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(GZ)
            }),
            levelUpToken: null !== (fZ = null === (QZ = this.recent) || void 0 === QZ ? void 0 : QZ.levelUpToken) && void 0 !== fZ ? fZ : null,
            colour: nf(sZ.id)
          } : null
        }
      }
    }
    const Rf = Math.max(1600, 600, 950) + 400,
      mf = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      lf = "skyblockQuestsView",
      xf = "skyblockQuestNotificationView";
    class wf extends NZ {
      constructor(ZZ, fZ, QZ) {
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          yZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ZZ, sZ, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = fZ, this.translate = QZ, this.now = GZ, this.locale = pZ, this.publishNotification = yZ, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ZZ, fZ;
          this.selected = null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.trackedQuestId) && void 0 !== ZZ ? ZZ : null, this.show()
        }, this.select = ZZ => {
          this.selected = ZZ, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ZZ = this.snapshot.detail;
          !this.Jv && null !== ZZ && void 0 !== ZZ && ZZ.canTrack && (this.trackReplyDeadline = this.now() + aZ.d, this.requestTracking(ZZ.id), this.emit())
        }, this.viewDialogue = () => {
          const ZZ = this.snapshot.detail;
          var fZ;
          ZZ && (null === (fZ = this.onViewDialogue) || void 0 === fZ || fZ.call(this, ZZ.id))
        }, this.notifications = new bf(GZ, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.trackedQuestId) && void 0 !== ZZ ? ZZ : null
      }
      notify(ZZ) {
        !this.Jv && this.notifications.enqueue(ZZ) && this.emitNotification()
      }
      setNotificationsHeld(ZZ) {
        (this.notifications.setHeld(ZZ) || ZZ) && this.emitNotification()
      }
      oC() {
        var ZZ, fZ;
        if (this.Jv) return;
        this.notifications.oC() && this.emitNotification();
        let QZ = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, QZ = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, QZ = !0);
        const aZ = jf(this.authoritative);
        null !== aZ && void 0 !== aZ && null !== (ZZ = aZ.questClock) && void 0 !== ZZ && ZZ.running && this.clockText(aZ) !== (null === (fZ = this.snapshot.tracked) || void 0 === fZ ? void 0 : fZ.clock) && (QZ = !0), QZ && this.emit()
      }
      setTranslator(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ZZ, this.locale = fZ, this.emitNotification(), this.emit()
      }
      zC(ZZ) {
        if (!this.Jv)
          if ("completion" === ZZ.kind) this.notify(ZZ.questCompletion);
          else if ("landmark" === ZZ.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ZZ.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ZZ.kind) {
          var fZ, QZ, aZ;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ZZ.npcNoteTitleKey,
            textKey: ZZ.npcNoteTextKey,
            params: null !== (fZ = ZZ.npcNoteParams) && void 0 !== fZ ? fZ : {},
            nameKeys: null !== (QZ = ZZ.npcNoteNameKeys) && void 0 !== QZ ? QZ : {},
            iconItem: null !== (aZ = ZZ.npcNoteIconItem) && void 0 !== aZ ? aZ : null
          })
        } else if ("open" === ZZ.kind) this.show();
        else if ("guidance" === ZZ.kind) this.waypoint = ZZ.waypoint, this.compassTarget = ZZ.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ZZ.kind) {
          this.authoritative = ZZ.snapshot, this.notifications.oC() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const fZ = this.trackedStepPulse;
          this.updateTrackedStepPulse(ZZ.snapshot), this.emit(), this.trackedStepPulse > fZ && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Jv || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ZZ;
        return null !== (ZZ = this.translateWithIcons) && void 0 !== ZZ ? ZZ : this.translate
      }
      clockText(ZZ) {
        const fZ = ZZ.questClock;
        if (!fZ) return null;
        const QZ = fZ.elapsedMs + (fZ.running ? this.now() - this.receivedAt : 0);
        return void 0 === fZ.countdownFromMs ? dZ(QZ, !1) : dZ(1e3 * Math.ceil(Math.max(0, fZ.countdownFromMs - QZ) / 1e3), !1)
      }
      updateTrackedStepPulse(ZZ) {
        var fZ, QZ, aZ;
        const sZ = jf(ZZ);
        if (!sZ) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const GZ = ZZ => sZ.subquests.filter((fZ => ZZ(fZ.status))).map((ZZ => ZZ.id)),
          pZ = GZ((ZZ => "completed" === ZZ || "skipped" === ZZ)),
          yZ = GZ((ZZ => "locked" !== ZZ)),
          rZ = (null === (fZ = this.trackedSteps) || void 0 === fZ ? void 0 : fZ.questId) === sZ.id && sZ.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (rZ) {
          const ZZ = pZ.filter((ZZ => !rZ.finished.has(ZZ))),
            fZ = GZ((ZZ => "active" === ZZ || "ready" === ZZ)).filter((ZZ => !rZ.unlocked.has(ZZ)));
          ZZ.length > 0 && this.trackedStepPulse++, (ZZ.length > 0 || fZ.length > 0) && (this.trackedChange = {
            finished: new Set(ZZ),
            unlocked: new Set(fZ),
            expiresAt: this.now() + Rf
          })
        } else {
          var NZ;
          this.trackedStepPulse = (null === (NZ = this.trackedSteps) || void 0 === NZ ? void 0 : NZ.questId) === sZ.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: sZ.id,
          progress: sZ.progress,
          finished: new Set([...null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.finished) && void 0 !== QZ ? QZ : [], ...pZ]),
          unlocked: new Set([...null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.unlocked) && void 0 !== aZ ? aZ : [], ...yZ])
        }
      }
      entry(ZZ, fZ) {
        var QZ, aZ;
        const sZ = ZZ.id === (null === (QZ = this.authoritative) || void 0 === QZ ? void 0 : QZ.trackedQuestId),
          GZ = null !== this.trackReplyDeadline,
          pZ = this.questTextTranslator(),
          yZ = ZZ.subquests.map((fZ => {
            var QZ, aZ, GZ, yZ, rZ, NZ;
            const gZ = null !== (QZ = fZ.handInNpcName) && void 0 !== QZ ? QZ : ZZ.giverName,
              IZ = this.translate("skyblockGame:progress", {
                current: fZ.progress.toLocaleString(this.locale),
                target: fZ.target.toLocaleString(this.locale)
              }),
              CZ = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: gZ ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [fZ.status],
              KZ = "active" === fZ.status || "ready" === fZ.status;
            return {
              id: fZ.id,
              name: Jf(pZ, fZ.nameKey, fZ.nameParams),
              description: Jf(pZ, fZ.descriptionKey, fZ.descriptionParams),
              progress: IZ,
              status: fZ.status,
              statusLabel: CZ ? this.translate(CZ, {
                npc: gZ
              }) : IZ,
              iconItem: KZ && null !== (aZ = fZ.questIconItem) && void 0 !== aZ ? aZ : null,
              barPercent: "active" === fZ.status && fZ.showsProgressBar ? Math.min(100, 100 * fZ.progress / fZ.target) : null,
              justFinished: sZ && null !== (GZ = null === (yZ = this.trackedChange) || void 0 === yZ ? void 0 : yZ.finished.has(fZ.id)) && void 0 !== GZ && GZ,
              justUnlocked: sZ && null !== (rZ = null === (NZ = this.trackedChange) || void 0 === NZ ? void 0 : NZ.unlocked.has(fZ.id)) && void 0 !== rZ && rZ
            }
          }));
        return {
          id: ZZ.id,
          name: Jf(pZ, ZZ.nameKey, ZZ.nameParams),
          description: Jf(pZ, ZZ.descriptionKey, ZZ.descriptionParams),
          progress: fZ ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ZZ.progress.toLocaleString(this.locale),
            target: ZZ.target.toLocaleString(this.locale)
          }),
          completed: fZ,
          tracked: sZ,
          selected: ZZ.id === this.selected,
          canTrack: !fZ && !sZ && !GZ,
          trackLabel: this.translate(sZ ? "skyblockGame:trackingQuest" : GZ ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ZZ.id,
          subquests: yZ,
          focusStep: null !== (aZ = yZ.find((ZZ => null !== ZZ.barPercent))) && void 0 !== aZ ? aZ : null,
          clock: this.clockText(ZZ)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
        const gZ = [...null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.active) && void 0 !== ZZ ? ZZ : [], ...null !== (QZ = null === (aZ = this.authoritative) || void 0 === aZ ? void 0 : aZ.completed) && void 0 !== QZ ? QZ : []];
        var IZ, CZ, KZ, vZ;
        gZ.some((ZZ => ZZ.id === this.selected)) || (this.selected = null !== (IZ = null !== (CZ = null === (KZ = this.authoritative) || void 0 === KZ ? void 0 : KZ.trackedQuestId) && void 0 !== CZ ? CZ : null === (vZ = gZ[0]) || void 0 === vZ ? void 0 : vZ.id) && void 0 !== IZ ? IZ : null);
        const uZ = null !== (sZ = null === (GZ = this.authoritative) || void 0 === GZ ? void 0 : GZ.active.map((ZZ => this.entry(ZZ, !1)))) && void 0 !== sZ ? sZ : [];
        uZ.sort(((ZZ, fZ) => Number(fZ.tracked) - Number(ZZ.tracked)));
        const qZ = null !== (pZ = null === (yZ = this.authoritative) || void 0 === yZ ? void 0 : yZ.completed.map((ZZ => this.entry(ZZ, !0)))) && void 0 !== pZ ? pZ : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: uZ,
          completed: qZ,
          completedExpanded: this.completedExpanded,
          detail: null !== (rZ = [...uZ, ...qZ].find((ZZ => ZZ.selected))) && void 0 !== rZ ? rZ : null,
          tracked: null !== (NZ = uZ.find((ZZ => ZZ.tracked))) && void 0 !== NZ ? NZ : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function jf(ZZ) {
      var fZ;
      return null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.active.find((fZ => fZ.id === ZZ.trackedQuestId))) && void 0 !== fZ ? fZ : null
    }
    const Bf = "skyblockDungeonsView";
    class ZQ extends NZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          aZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = fZ, this.locale = QZ, this.requestEnter = aZ, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = ZZ => {
          this.selected = ZZ, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const ZZ = this.pickerEntry(),
            fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.difficulties[this.pageIndex];
          void 0 !== fZ && null !== fZ.unlockedBoss && (this.close(), this.requestEnter(ZZ.id, fZ.difficulty))
        }
      }
      setTranslator(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ZZ, this.locale = fZ, this.emit()
      }
      zC(ZZ) {
        var fZ, QZ;
        if (!this.Jv) return "open" === ZZ.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ZZ.kind ? "snapshot" === ZZ.kind && (this.authoritative = ZZ.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (fZ = null === (QZ = this.pickerEntry()) || void 0 === QZ ? void 0 : QZ.difficulties.length) && void 0 !== fZ ? fZ : 1) - 1)), null === ZZ.snapshot && this.open ? this.close() : this.emit()) : this.choose(ZZ.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ZZ) {
        var fZ;
        const QZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.dungeons.find((fZ => fZ.id === ZZ));
        void 0 !== QZ ? this.open && this.pickerDungeonId === ZZ || (this.pickerDungeonId = ZZ, this.pageIndex = Math.max(0, QZ.difficulties.findLastIndex((ZZ => null !== ZZ.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ZZ}`)
      }
      turnTo(ZZ) {
        var fZ, QZ;
        const aZ = null !== (fZ = null === (QZ = this.pickerEntry()) || void 0 === QZ ? void 0 : QZ.difficulties.length) && void 0 !== fZ ? fZ : 0;
        ZZ < 0 || ZZ >= aZ || ZZ === this.pageIndex || (this.pageIndex = ZZ, this.emit())
      }
      pickerEntry() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.dungeons.find((ZZ => ZZ.id === this.pickerDungeonId))) && void 0 !== ZZ ? ZZ : null
      }
      difficulty(ZZ) {
        const fZ = ZZ.completions > 0,
          QZ = null === ZZ.bestMs ? null : dZ(ZZ.bestMs);
        return {
          difficulty: ZZ.difficulty,
          label: this.translate(MZ[ZZ.difficulty]),
          colour: XZ[ZZ.difficulty],
          beaten: fZ,
          bestTime: QZ,
          completions: ZZ.completions,
          summary: fZ ? [null === QZ ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: QZ
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ZZ.completions.toLocaleString(this.locale)
          })].filter((ZZ => null !== ZZ)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ZZ) {
        const fZ = ZZ.difficulties.map((ZZ => this.difficulty(ZZ))),
          QZ = fZ.filter((ZZ => ZZ.beaten)).length;
        return {
          id: ZZ.id,
          name: this.translate(ZZ.nameKey),
          selected: ZZ.id === this.selected,
          beatenSummary: `${QZ} / ${fZ.length}`,
          difficulties: fZ
        }
      }
      picker() {
        const ZZ = this.pickerEntry();
        if (null === ZZ || 0 === ZZ.difficulties.length) return null;
        const fZ = ZZ.difficulties.map(((fZ, QZ) => {
          var aZ, sZ, GZ, pZ;
          const yZ = fZ.unlockedBoss,
            rZ = null === yZ ? this.lockedHint(ZZ, QZ) : null;
          return {
            ...this.difficulty(fZ),
            unlocked: null !== yZ,
            bossName: null === yZ ? null : this.translate(yZ.bossNameKey),
            bossMobType: null !== (aZ = null === yZ || void 0 === yZ ? void 0 : yZ.bossMobType) && void 0 !== aZ ? aZ : null,
            bossMobVariation: null !== (sZ = null === yZ || void 0 === yZ ? void 0 : yZ.bossMobVariation) && void 0 !== sZ ? sZ : null,
            lockedHint: null !== (GZ = null === rZ || void 0 === rZ ? void 0 : rZ.text) && void 0 !== GZ ? GZ : null,
            lockedHintHighlight: null !== (pZ = null === rZ || void 0 === rZ ? void 0 : rZ.highlight) && void 0 !== pZ ? pZ : null,
            current: QZ === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ZZ.nameKey),
          pages: fZ,
          page: fZ[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < fZ.length - 1
        }
      }
      lockedHint(ZZ, fZ) {
        var QZ, aZ, sZ;
        if (0 === fZ && "number" === typeof ZZ.combatLevelLock) {
          const fZ = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ZZ.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: fZ,
            colour: nf("combat"),
            icon: hf.combat
          })
        }
        const GZ = null !== (QZ = null === (aZ = this.authoritative) || void 0 === aZ ? void 0 : aZ.dungeons) && void 0 !== QZ ? QZ : [],
          pZ = fZ > 0 ? ZZ : null !== (sZ = GZ[GZ.indexOf(ZZ) - 1]) && void 0 !== sZ ? sZ : null,
          yZ = fZ > 0 ? ZZ.difficulties[fZ - 1] : null === pZ || void 0 === pZ ? void 0 : pZ.difficulties[0];
        if (null === pZ || void 0 === yZ) return null;
        const rZ = this.translate(pZ.nameKey);
        if (null === yZ.unlockedBoss) return pZ === ZZ ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, yZ.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: rZ
        }, yZ.difficulty);
        const NZ = this.translate(yZ.unlockedBoss.bossNameKey);
        return pZ === ZZ ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: NZ
        }, yZ.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: NZ,
            dungeon: rZ
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ZZ, fZ, QZ) {
        return this.hintHighlighting(ZZ, fZ, "difficulty", {
          name: this.translate(MZ[QZ]),
          colour: XZ[QZ],
          icon: null
        })
      }
      hintHighlighting(ZZ, fZ, QZ, aZ) {
        let {
          name: sZ,
          colour: GZ,
          icon: pZ
        } = aZ;
        const yZ = this.translate(ZZ, {
          ...fZ,
          [QZ]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ZZ, {
            ...fZ,
            [QZ]: sZ
          }),
          highlight: 2 === yZ.length ? {
            before: yZ[0],
            name: sZ,
            after: yZ[1],
            colour: GZ,
            icon: pZ
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ZZ, fZ, QZ;
        const aZ = null !== (ZZ = null === (fZ = this.authoritative) || void 0 === fZ ? void 0 : fZ.dungeons) && void 0 !== ZZ ? ZZ : [];
        var sZ, GZ;
        aZ.some((ZZ => ZZ.id === this.selected)) || (this.selected = null !== (sZ = null === (GZ = aZ[0]) || void 0 === GZ ? void 0 : GZ.id) && void 0 !== sZ ? sZ : null);
        const pZ = aZ.map((ZZ => this.entry(ZZ)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: pZ,
          detail: null !== (QZ = pZ.find((ZZ => ZZ.selected))) && void 0 !== QZ ? QZ : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const fQ = ["mining", "farming", "foraging", "fishing", "combat"],
      QQ = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      aQ = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function sQ() {
      for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
      return fZ.map(((ZZ, fZ) => ({
        amount: ZZ,
        coins: QQ[fZ],
        xp: aQ[fZ]
      })))
    }
    const GQ = sQ(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      pQ = sQ(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      yQ = sQ(50, 100, 250, 500, 1e3, 2500, 5e3),
      rQ = sQ(25, 50, 100, 250, 500, 1e3),
      NQ = sQ(10, 25, 50, 100, 250, 500, 1e3),
      gQ = sQ(1, 5, 10, 25, 50);

    function IQ(ZZ, fZ) {
      return {
        id: ZZ,
        category: "fishing",
        item: fZ,
        drops: [fZ],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NQ
      }
    }
    const CQ = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: pQ
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: yQ
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: yQ
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: rQ
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: rQ
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: pQ
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: GQ
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: GQ
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: GQ
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: yQ
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: pQ
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: pQ
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: pQ
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: yQ
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: yQ
      }, IQ("wheatfish", "Wheatfish"), IQ("darter", "Darter"), IQ("sunset_minnow", "Sunset Minnow"), IQ("root_flounder", "Root Flounder"), IQ("greenfin_loach", "Greenfin Loach"), IQ("red_strongfish", "Red Strongfish"), IQ("green_strongfish", "Green Strongfish"), IQ("boomerang_fish", "Boomerang Fish"), IQ("seahorse", "Seahorse"), IQ("spined_stickleback", "Spined Stickleback"), IQ("moon_strongfish", "Moon Strongfish"), IQ("boulder_bass", "Boulder Bass"), IQ("grass_snapper", "Grass Snapper"), IQ("crystal_wheatfish", "Crystalized Wheatfish", gQ), IQ("moonstone_pupfish", "Moonstone Pupfish", gQ), IQ("reedglass_minnow", "Reedglass Minnow"), IQ("mangrove_herring", "Mangrove Herring"), IQ("mudline_perch", "Mudline Perch"), IQ("coastal_mullet", "Coastal Mullet"), IQ("reef_sardine", "Reef Sardine"), IQ("root_perch", "Root Perch"), IQ("driftwood_catfish", "Driftwood Catfish"), IQ("aether_minnow", "Aether Minnow"), IQ("needlefish", "Tri-Pointed Needlefish"), IQ("threadfin_bream", "Threadfin Bream"), IQ("mudbelly_tilapia", "Mudbelly Tilapia"), IQ("rotslab_eel", "Rotslab Eel"), IQ("polarflash_electron", "Polarflash Electron"), IQ("mireback_carp", "Mireback Carp"), IQ("blackwater_bream", "Blackwater Bream"), IQ("stone_grouper", "Stone Grouper"), IQ("shadeback_ray", "Shadeback Ray"), IQ("glacial_silverfish", "Glacial Silverfish"), IQ("hatchetfish", "Hatchetfish"), IQ("moonlit_boomerang", "Moonlit Boomerang Fish"), IQ("murkborne_ray", "Murkborne Ray"), IQ("bamboo_catfish", "Bamboo Catfish"), IQ("mossback_arapaima", "Mossback Arapaima"), IQ("murk_stingray", "Murk Stingray"), IQ("channel_sawfish", "Channel Sawfish"), IQ("boned_sturgeon", "Boned Sturgeon"), IQ("oarfish", "Oarfish"), IQ("snakehead", "Snakehead", gQ), IQ("eldertide_leviathan", "Eldertide Leviathan", gQ), IQ("pithead", "Pithead"), IQ("electric_eel", "Electric Eel"), IQ("shadow_darter", "Shadow Darter"), IQ("abyss_carp", "Abyss Carp"), IQ("nomai_moray", "Nomai Moray"), IQ("silver_dragonfish", "Silver Dragonfish"), IQ("giant_moray", "Giant Moray"), IQ("coelacanth", "Coelacanth", gQ), IQ("frost_herring", "Frost Herring"), IQ("permafrost_halibut", "Permafrost Halibut"), IQ("glacial_lanternfish", "Glacial Lanternfish"), IQ("frozen_grenadier", "Frozen Grenadier"), IQ("blackfin_icefish", "Blackfin Icefish"), IQ("moonfish", "Moonfish"), IQ("alpha_strongfish", "Alpha Moon Strongfish"), IQ("deep_lanternfish", "Deepwater Lanternfish", gQ), IQ("pearlescent_moonfish", "Pearlescent Moonfish", gQ), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: pQ
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: rQ
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: rQ
      }],
      KQ = (new Map(CQ.map((ZZ => [ZZ.id, ZZ]))), new Map),
      vQ = new Map;
    for (const Dy of CQ) {
      for (const [ZZ, fZ] of Object.entries(null !== (uQ = Dy.blocks) && void 0 !== uQ ? uQ : {})) {
        var uQ;
        KQ.set(ZZ, {
          collection: Dy,
          amount: fZ
        })
      }
      for (const ZZ of null !== (qQ = Dy.drops) && void 0 !== qQ ? qQ : []) {
        var qQ;
        vQ.set(ZZ, Dy)
      }
    }

    function zQ(ZZ, fZ) {
      let QZ = 0;
      for (; QZ < ZZ.tiers.length && fZ >= ZZ.tiers[QZ].amount;) QZ++;
      return QZ
    }
    const hQ = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function oQ(ZZ) {
      return hQ[ZZ - 1]
    }
    const nQ = "skyblockCollectionsView";
    class JQ extends NZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          aZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZZ => ZZ;
        super(ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = fZ, this.locale = QZ, this.itemName = aZ, this.counts = null, this.category = "mining", this.selected = CQ[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = ZZ => {
          this.category = ZZ, this.selected = this.inCategory(ZZ)[0].id, this.emit()
        }, this.select = ZZ => {
          this.selected = ZZ, this.emit()
        }
      }
      setTranslator(ZZ, fZ, QZ) {
        this.translate = ZZ, this.locale = fZ, this.itemName = QZ, this.emit()
      }
      zC(ZZ) {
        if (!this.Jv)
          if ("collOpen" !== ZZ.kind) {
            (ZZ.collFull || null === this.counts) && (this.counts = new Map);
            for (const [fZ, QZ] of ZZ.collCounts) this.counts.set(fZ, QZ);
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
        var ZZ;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const fZ = this.inCategory(this.category).map((ZZ => this.collectionView(ZZ))),
          QZ = CQ.reduce(((ZZ, fZ) => ZZ + this.tierOf(fZ)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: fQ.map((ZZ => this.categoryView(ZZ))),
          collections: fZ,
          detail: null !== (ZZ = fZ.find((ZZ => ZZ.selected))) && void 0 !== ZZ ? ZZ : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(QZ)
          })
        }
      }
      categoryView(ZZ) {
        const fZ = this.inCategory(ZZ),
          QZ = fZ.reduce(((ZZ, fZ) => ZZ + this.tierOf(fZ)), 0),
          aZ = fZ.reduce(((ZZ, fZ) => ZZ + fZ.tiers.length), 0);
        return {
          id: ZZ,
          label: this.translate(`skyblockGame:${ZZ}`),
          icon: hf[ZZ],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(QZ),
            target: this.number(aZ)
          }),
          selected: ZZ === this.category
        }
      }
      collectionView(ZZ) {
        var fZ, QZ;
        const aZ = null !== (fZ = this.counts.get(ZZ.id)) && void 0 !== fZ ? fZ : 0,
          sZ = zQ(ZZ, aZ),
          GZ = null !== (QZ = ZZ.tiers[sZ]) && void 0 !== QZ ? QZ : null,
          pZ = 0 === sZ ? 0 : ZZ.tiers[sZ - 1].amount;
        return {
          id: ZZ.id,
          name: this.itemName(ZZ.item),
          icon: ZZ.item,
          selected: ZZ.id === this.selected,
          locked: 0 === aZ,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(aZ)
          }),
          tier: 0 === sZ ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(sZ),
          percent: null === GZ ? 100 : Math.min(100, (aZ - pZ) / (GZ.amount - pZ) * 100),
          progress: null === GZ ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(aZ),
            target: this.number(GZ.amount)
          }),
          nextReward: null === GZ ? null : this.reward(ZZ, GZ.coins, GZ.xp)
        }
      }
      reward(ZZ, fZ, QZ) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(fZ),
          xp: this.number(QZ),
          skill: this.translate(`skyblockGame:${ZZ.category}`)
        })
      }
      tierLabel(ZZ) {
        return this.translate("skyblockGame:collectionTier", {
          tier: oQ(ZZ)
        })
      }
      tierOf(ZZ) {
        var fZ;
        return zQ(ZZ, null !== (fZ = this.counts.get(ZZ.id)) && void 0 !== fZ ? fZ : 0)
      }
      inCategory(ZZ) {
        return CQ.filter((fZ => fZ.category === ZZ))
      }
      number(ZZ) {
        return ZZ.toLocaleString(this.locale)
      }
    }
    const cQ = "skyblockPortalTransitView",
      bQ = "skyblockPortalArrival";
    class AQ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.jI = ZZ, this.storage = fZ, this.now = QZ, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      zC(ZZ) {
        const fZ = {
          zoneNameKey: ZZ.transitZoneNameKey,
          variation: ZZ.transitZoneVariation,
          colour: ZZ.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(bQ, fZ), this.show("departure", fZ.zoneNameKey, fZ.colour, ZZ.transitDurationMs, ZZ.transitDurationMs + 1500, (() => {
          this.storage.removeItem(bQ)
        }))
      }
      resumeArrival(ZZ) {
        const fZ = this.storage.getItem(bQ);
        this.storage.removeItem(bQ), null === fZ || fZ.variation !== ZZ || this.now() - fZ.departedAt > 3e4 || this.show("arrival", fZ.zoneNameKey, fZ.colour, 3200, 2e4)
      }
      finishArrival(ZZ) {
        var fZ;
        "arrival" === (null === (fZ = this.view) || void 0 === fZ ? void 0 : fZ.phase) && this.view.token === ZZ && (this.clearTimer(), this.view = null, this.jI(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ZZ,
          zoneNameKey: fZ,
          colour: QZ,
          durationMs: aZ
        }, this.jI(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.jI(null), null === GZ || void 0 === GZ || GZ()
        }), sZ)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const WQ = "skyblockDailyRewardView",
      SQ = "skyblockDailyRewardCoin";
    class LQ {
      constructor(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          pZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          yZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          rZ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.jI = ZZ, this.isBusy = fZ, this.holdQuestPopups = QZ, this.onHeldCoinsChanged = aZ, this.onCoinLanded = sZ, this.onStarted = GZ, this.onFinished = pZ, this.onItemLanded = yZ, this.now = rZ, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.playing) || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null
      }
      getHeldCoins() {
        var ZZ, fZ;
        let QZ = 0;
        for (const aZ of this.held) QZ += aZ.coins;
        return QZ - (null !== (ZZ = null === (fZ = this.playing) || void 0 === fZ ? void 0 : fZ.released) && void 0 !== ZZ ? ZZ : 0)
      }
      zC(ZZ) {
        "dailyRewardClaimed" !== ZZ.kind ? (this.queue.push(ZZ), this.oC()) : this.held.push({
          coins: ZZ.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      oC() {
        const ZZ = this.now();
        if (null === this.playing) return this.releaseUnshown(ZZ), void this.startNext(ZZ);
        const fZ = this.playing,
          QZ = ZZ - fZ.startedAt,
          aZ = fZ.view.flyingCoins,
          sZ = function(ZZ, fZ) {
            let QZ = 0;
            for (; QZ < fZ && MQ(QZ, fZ) <= ZZ;) QZ++;
            return QZ
          }(QZ, aZ);
        if (sZ !== fZ.landed) {
          for (let ZZ = sZ - fZ.landed > 2 ? sZ - 1 : fZ.landed; ZZ < sZ; ZZ++) this.onCoinLanded(ZZ, aZ);
          fZ.landed = sZ, fZ.released = Math.round(fZ.view.coins * sZ / aZ), this.onHeldCoinsChanged()
        }
        for (; fZ.itemsLanded < fZ.view.items.length && 2e3 + 160 * fZ.itemsLanded + 630 <= QZ;) this.onItemLanded(fZ.itemsLanded), fZ.itemsLanded++;
        QZ >= fZ.view.durationMs && (this.finish(), this.startNext(ZZ))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.jI(null)
      }
      startNext(ZZ) {
        if (0 === this.queue.length || this.isBusy()) return;
        const fZ = this.queue.shift();
        this.token++;
        const QZ = {
          token: this.token,
          day: fZ.dailyRewardDay,
          coins: fZ.dailyRewardCoins,
          items: fZ.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: fZ.dailyRewardDay === SZ ? 24 : 14
        };
        this.playing = {
          view: QZ,
          startedAt: ZZ,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.jI(QZ), this.onStarted(QZ)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.jI(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ZZ) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const fZ = this.held.length;
        this.held = this.held.filter((fZ => ZZ - fZ.receivedAt < 6e4)), this.held.length !== fZ && this.onHeldCoinsChanged()
      }
    }

    function eQ(ZZ, fZ) {
      return 450 + 715 * ZZ / (fZ - 1)
    }

    function MQ(ZZ, fZ) {
      return eQ(ZZ, fZ) + 650
    }
    const XQ = "skyblockMailboxView";
    class dQ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.jI = ZZ, this.isBusy = fZ, this.onStarted = QZ, this.now = aZ, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ZZ => ZZ
      }
      getSnapshot() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.playing) || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null
      }
      setItemName(ZZ) {
        this.itemName = ZZ
      }
      zC(ZZ) {
        this.waiting.push(...ZZ.mailLetters), this.oC()
      }
      oC() {
        const ZZ = this.now();
        null !== this.playing && ZZ - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.jI(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ZZ)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.jI(null)
      }
      start(ZZ) {
        const fZ = this.waiting.slice(0, 3);
        this.token++;
        const QZ = {
          token: this.token,
          letters: fZ.map((ZZ => this.toView(ZZ))),
          more: this.waiting.length - fZ.length,
          durationMs: 4500 + 700 * fZ.length
        };
        this.waiting = [], this.playing = {
          view: QZ,
          startedAt: ZZ
        }, this.jI(QZ), this.onStarted(QZ)
      }
      toView(ZZ) {
        return {
          coins: ZZ.mailCoins,
          items: ZZ.mailItems.map((ZZ => {
            var fZ;
            return {
              itemName: ZZ.mailItemName,
              amount: ZZ.mailItemAmount,
              label: null !== (fZ = ZZ.mailItemLabel) && void 0 !== fZ ? fZ : this.itemName(ZZ.mailItemName)
            }
          })),
          reasonKey: ZZ.mailReasonKey,
          reasonParams: ZZ.mailReasonParams
        }
      }
    }
    const EQ = "skyblockQuestGraphView",
      tQ = "skyblockDevQuestJump";

    function iQ(ZZ) {
      if (0 === ZZ.length) return "";
      const fZ = [`M ${ZZ[0].x} ${ZZ[0].y}`];
      for (let aZ = 1; aZ < ZZ.length - 1; aZ++) {
        const QZ = ZZ[aZ + 1];
        fZ.push(`Q ${ZZ[aZ].x} ${ZZ[aZ].y} ${(ZZ[aZ].x+QZ.x)/2} ${(ZZ[aZ].y+QZ.y)/2}`)
      }
      const QZ = ZZ[ZZ.length - 1];
      return fZ.push(`L ${QZ.x} ${QZ.y}`), fZ.join(" ")
    }

    function HQ(ZZ, fZ) {
      return ZZ < fZ ? `${ZZ}|${fZ}` : `${fZ}|${ZZ}`
    }
    class PQ extends NZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          pZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          yZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ZZ, QZ, aZ), this.translate = fZ, this.requestJump = sZ, this.requestArrive = GZ, this.storage = pZ, this.now = yZ, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = ZZ => {
          ZZ !== this.hoveredId && (this.hoveredId = ZZ, this.emit())
        }, this.jump = ZZ => {
          this.close(), this.requestJump(ZZ)
        }
      }
      zC(ZZ) {
        if (!this.Jv)
          if ("graph" !== ZZ.kind) {
            if ("jumping" === ZZ.kind) {
              const fZ = {
                questId: ZZ.graphQuestId,
                variation: ZZ.graphVariation,
                completes: ZZ.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(tQ, fZ)
            }
          } else {
            const fZ = ++this.graphCount;
            QZ.e(167).then((() => QZ(10017))).then((QZ => {
              let {
                default: aZ
              } = QZ;
              this.Jv || fZ !== this.graphCount || (this.layout = function(ZZ, fZ, QZ) {
                var aZ, sZ;
                const GZ = new ZZ.graphlib.Graph;
                GZ.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), GZ.setDefaultEdgeLabel((() => ({})));
                const pZ = new Set;
                for (const gZ of fZ) pZ.add(gZ.graphQuestId), GZ.setNode(gZ.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const yZ = QZ.filter((ZZ => pZ.has(ZZ.graphFromId) && pZ.has(ZZ.graphToId) && ZZ.graphFromId !== ZZ.graphToId)),
                  rZ = new Map;
                for (const gZ of [...yZ].sort(((ZZ, fZ) => Number("awaits" === ZZ.graphEdgeKind) - Number("awaits" === fZ.graphEdgeKind)))) {
                  const ZZ = HQ(gZ.graphFromId, gZ.graphToId);
                  rZ.has(ZZ) || (rZ.set(ZZ, gZ), GZ.setEdge(gZ.graphFromId, gZ.graphToId))
                }
                ZZ.layout(GZ);
                const NZ = GZ.graph();
                return {
                  width: Math.ceil(null !== (aZ = NZ.width) && void 0 !== aZ ? aZ : 0),
                  height: Math.ceil(null !== (sZ = NZ.height) && void 0 !== sZ ? sZ : 0),
                  nodes: fZ.map((ZZ => {
                    var fZ, QZ;
                    const aZ = GZ.node(ZZ.graphQuestId);
                    return {
                      node: ZZ,
                      left: (null !== (fZ = aZ.x) && void 0 !== fZ ? fZ : 0) - 95,
                      top: (null !== (QZ = aZ.y) && void 0 !== QZ ? QZ : 0) - 26
                    }
                  })),
                  edges: yZ.map((ZZ => {
                    var fZ;
                    const QZ = rZ.get(HQ(ZZ.graphFromId, ZZ.graphToId)),
                      aZ = null !== (fZ = GZ.edge(QZ.graphFromId, QZ.graphToId).points) && void 0 !== fZ ? fZ : [];
                    return {
                      edge: ZZ,
                      key: `${ZZ.graphFromId}|${ZZ.graphToId}|${ZZ.graphEdgeKind}`,
                      path: iQ(QZ.graphFromId === ZZ.graphFromId ? aZ : [...aZ].reverse())
                    }
                  })),
                  plans: new Map(fZ.map((ZZ => [ZZ.graphQuestId, new Set([ZZ.graphQuestId, ...ZZ.graphPlanIds])])))
                }
              }(aZ, ZZ.graphNodes, ZZ.graphEdges), this.show())
            })).catch((ZZ => {
              console.error("The quest graph could not be laid out", ZZ)
            }))
          }
      }
      resumeJump(ZZ) {
        const fZ = this.storage.getItem(tQ);
        this.storage.removeItem(tQ), null === fZ || fZ.variation !== ZZ || this.now() - fZ.departedAt > 6e4 || this.requestArrive(fZ.questId, fZ.completes)
      }
      setTranslator(ZZ) {
        this.translate = ZZ, this.emit()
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
        var ZZ, fZ;
        return null !== (ZZ = null === this.hoveredId || null === (fZ = this.layout) || void 0 === fZ ? void 0 : fZ.plans.get(this.hoveredId)) && void 0 !== ZZ ? ZZ : new Set
      }
      buildSnapshot() {
        const ZZ = this.layout;
        if (null === ZZ) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const fZ = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ZZ.width,
          height: ZZ.height,
          nodes: ZZ.nodes.map((ZZ => {
            let {
              node: QZ,
              left: aZ,
              top: sZ
            } = ZZ;
            return {
              id: QZ.graphQuestId,
              name: this.translate(QZ.graphNameKey),
              detail: null === QZ.graphGiverName ? QZ.graphZoneId : `${QZ.graphGiverName} \xb7 ${QZ.graphZoneId}`,
              state: QZ.graphState,
              left: aZ,
              top: sZ,
              inPlan: fZ.has(QZ.graphQuestId),
              hovered: QZ.graphQuestId === this.hoveredId
            }
          })),
          edges: ZZ.edges.map((ZZ => {
            let {
              edge: QZ,
              key: aZ,
              path: sZ
            } = ZZ;
            return {
              key: aZ,
              kind: QZ.graphEdgeKind,
              path: sZ,
              inPlan: fZ.has(QZ.graphFromId) && fZ.has(QZ.graphToId)
            }
          })),
          planning: fZ.size > 0
        }
      }
    }
    var UQ = QZ(10391);
    const kQ = 250,
      VQ = 2150,
      DQ = -2.8,
      YQ = 2.2,
      OQ = -27,
      FQ = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      TQ = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      RQ = Math.round(50 + 1e3 * (TQ.delay + TQ.period / 2)),
      mQ = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      lQ = Array.from({
        length: 26
      }, ((ZZ, fZ) => {
        const QZ = 2.39996 * fZ,
          aZ = .5 + .618034 * fZ % 1 * .23,
          sZ = fZ % 3 !== 2;
        return {
          rune: sZ ? mQ[7 * fZ % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(QZ)*aZ).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(QZ)*aZ).toFixed(3)})`,
            "--spin": 40 * (fZ % 5 - 2) + "deg",
            "--size": (sZ ? 1 + fZ % 4 * .2 : .3 + fZ % 2 * .15) + "rem",
            "--duration": `${(1.8+7*fZ%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*fZ%3).toFixed(2)}s`
          }
        }
      }));

    function xQ(ZZ, fZ) {
      return Array.from({
        length: 30 + 3 * ZZ + (fZ ? 10 : 0)
      }, ((ZZ, fZ) => {
        const QZ = fZ < 4,
          aZ = QZ ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          sZ = QZ ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          GZ = QZ ? 2.2 : .6 + Math.random(),
          pZ = QZ ? .3 : Math.random() < .5 ? .16 : .24,
          yZ = QZ ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": aZ,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${sZ.toFixed(2)}rem`,
          "--length": `${GZ.toFixed(2)}rem`,
          "--width": `${pZ}rem`,
          "--duration": `${Math.round(yZ)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function wQ(ZZ) {
      let {
        zeta: fZ,
        period: QZ
      } = ZZ;
      const aZ = 2 * Math.PI / QZ;
      return {
        w: aZ,
        decay: fZ * aZ / Math.sqrt(1 - fZ * fZ)
      }
    }
    let jQ = !1;

    function BQ() {
      if (jQ) return;
      jQ = !0;
      const ZZ = document.createElement("style");
      ZZ.textContent = function() {
        const ZZ = wQ(FQ),
          fZ = wQ(TQ),
          QZ = fZ => Math.exp(-ZZ.decay * fZ) * Math.sin(ZZ.w * fZ),
          aZ = QZ(Math.atan(ZZ.w / ZZ.decay) / ZZ.w),
          sZ = .25,
          GZ = 2.15,
          pZ = Math.round(215),
          yZ = [];
        for (let rZ = 0; rZ <= pZ; rZ++) {
          const ZZ = rZ / pZ * GZ;
          let NZ = Math.sin(Math.min(ZZ, sZ) / sZ * Math.PI / 2) ** 2,
            gZ = 0,
            IZ = 1,
            CZ = 1 - .2 * NZ,
            KZ = 1;
          if (ZZ >= sZ) {
            const pZ = ZZ - sZ,
              yZ = Math.max(0, pZ - .05);
            NZ = Math.exp(-yZ / .05), gZ = QZ(yZ + FQ.lead * (1 - Math.exp(-yZ / FQ.rush))) / aZ;
            const rZ = yZ - TQ.delay,
              vZ = rZ <= 0 ? 0 : 1 - Math.exp(-fZ.decay * rZ) * (Math.cos(fZ.w * rZ) + fZ.decay / fZ.w * Math.sin(fZ.w * rZ)),
              uZ = Math.max(0, (ZZ - 1.77) / (GZ - 1.77));
            IZ = (1 + (TQ.to - 1) * vZ) * (1 + .08 * uZ), CZ = 1.1 + 1.5 * Math.exp(-pZ / .07) + .3 * Math.exp(-(((1e3 * pZ - RQ) / 100) ** 2)) + .8 * uZ, KZ = 1 - uZ ** 1.5
          }
          const vZ = .15 * NZ + DQ * gZ,
            uZ = -.1 * NZ + YQ * gZ,
            qZ = 3 * NZ + OQ * gZ;
          yZ.push(`${(rZ/pZ*100).toFixed(3)}% { opacity: ${KZ.toFixed(3)}; transform: translate(${vZ.toFixed(3)}rem, ${uZ.toFixed(3)}rem) rotate(${qZ.toFixed(2)}deg) scale(${IZ.toFixed(3)}); filter: brightness(${CZ.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${yZ.join(" ")} }`
      }(), document.head.append(ZZ)
    }
    const Za = "skyblockForgeView",
      fa = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Qa extends NZ {
      constructor(ZZ, fZ, QZ, sZ, GZ) {
        super(ZZ, QZ, sZ), this.translate = fZ, this.requestForge = GZ, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ZZ, fZ) => {
          var QZ, aZ;
          null !== this.forging || (null !== (QZ = this.owned[(0, UQ.n)(fZ, ZZ)]) && void 0 !== QZ ? QZ : 0) <= 0 || (this.selected[ZZ] = this.selected[ZZ] === fZ ? null : fZ, this.status = null, null === (aZ = this.onPartSelected) || void 0 === aZ || aZ.call(this), this.emit())
        }, this.forge = ZZ => {
          var fZ, QZ;
          const sZ = this.selectedParts();
          if (null === sZ || this.awaitingReply || null !== this.forging || !this.open) return;
          const GZ = (0, UQ.l)(sZ);
          if (null === GZ || GZ.coalCost > this.coal) return;
          const pZ = this.preview(GZ),
            yZ = null !== (fZ = null === (QZ = this.onForgeStarted) || void 0 === QZ ? void 0 : QZ.call(this, pZ.tier, pZ.named, ZZ)) && void 0 !== fZ ? fZ : () => {};
          if (this.dropArrival(), ZZ) {
            const ZZ = {
              id: ++this.forgeId,
              preview: pZ,
              timers: [],
              stopSounds: yZ,
              landed: !1,
              reply: null
            };
            ZZ.timers.push(setTimeout((() => {
              ZZ.landed = !0, null !== ZZ.reply && (this.apply(ZZ.reply), ZZ.reply = null, this.emit())
            }), kQ), setTimeout((() => {
              this.finishForge(ZZ)
            }), VQ)), this.forging = ZZ
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), aZ.d), this.emit(), this.requestForge(sZ)
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        var fZ;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ZZ.forgeMessageKind) return this.dropForge(), this.apply(ZZ), this.status = null, this.show(), void(null === (fZ = this.onOpened) || void 0 === fZ || fZ.call(this));
        const QZ = this.forging;
        if (null !== QZ && null !== ZZ.forgeRefusalKey) this.dropForge();
        else if (null !== QZ && !QZ.landed) return void(QZ.reply = ZZ);
        this.apply(ZZ), this.emit()
      }
      apply(ZZ) {
        if (this.owned = ZZ.forgeOwnedParts, this.coal = ZZ.forgeCoalOwned, this.keepSelectionOwned("open" === ZZ.forgeMessageKind), null !== ZZ.forgeForgedSwordId) {
          var fZ;
          const QZ = (0, UQ.l)(ZZ.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.displayName) && void 0 !== fZ ? fZ : ""
            }
          }
        } else null !== ZZ.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: ZZ.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(ZZ) {
        this.translate = ZZ, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(ZZ) {
        var fZ;
        this.forging = null;
        const QZ = this.selectedParts(),
          aZ = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ZZ.id,
          sameSword: null !== QZ && (null === (fZ = (0, UQ.l)(QZ)) || void 0 === fZ ? void 0 : fZ.displayName) === ZZ.preview.name,
          timer: aZ
        }, this.emit()
      }
      dropForge() {
        const ZZ = this.forging;
        if (null !== ZZ) {
          this.forging = null;
          for (const fZ of ZZ.timers) clearTimeout(fZ);
          ZZ.stopSounds(), null !== ZZ.reply && this.apply(ZZ.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var ZZ, fZ, QZ;
        const aZ = this.selectedParts(),
          sZ = null === aZ ? null : (0, UQ.l)(aZ),
          GZ = null !== (ZZ = null === (fZ = this.forging) || void 0 === fZ ? void 0 : fZ.preview) && void 0 !== ZZ ? ZZ : null === sZ ? null : this.preview(sZ);
        return {
          enabled: this.received,
          open: this.open,
          slots: UQ.k.map((ZZ => ({
            kind: ZZ,
            label: this.translate(fa[ZZ]),
            parts: this.partsFor(ZZ)
          }))),
          coalOwned: this.coal,
          preview: GZ,
          unformedSword: UQ.j[null !== (QZ = this.selected.Blade) && void 0 !== QZ ? QZ : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ZZ => ZZ > 0)),
          canForge: null !== GZ && !GZ.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(ZZ) {
        return {
          name: ZZ.displayName,
          lore: ZZ.lore,
          baseSword: ZZ.baseSword,
          enchantmentTier: ZZ.enchantmentTier,
          tier: Number(ZZ.enchantmentTier.slice(-1)),
          named: ZZ.named,
          stats: this.stats(ZZ),
          effects: ZZ.effects,
          coalCost: ZZ.coalCost,
          coalShort: null === this.forging && ZZ.coalCost > this.coal
        }
      }
      partsFor(ZZ) {
        const fZ = [];
        for (const aZ of UQ.f) {
          var QZ;
          const sZ = (0, UQ.n)(aZ, ZZ),
            GZ = null !== (QZ = this.owned[sZ]) && void 0 !== QZ ? QZ : 0;
          GZ > 0 && fZ.push({
            material: aZ,
            itemName: sZ,
            owned: GZ,
            selected: this.selected[ZZ] === aZ,
            placeholder: !1
          })
        }
        if (0 === fZ.length) {
          const QZ = UQ.f[0];
          fZ.push({
            material: QZ,
            itemName: (0, UQ.n)(QZ, ZZ),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return fZ
      }
      stats(ZZ) {
        const fZ = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${ZZ.powerMultiplier.toFixed(2)}`,
          better: ZZ.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${ZZ.damageMultiplier.toFixed(2)}`,
          better: ZZ.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/ZZ.cooldownMultiplier).toFixed(2)}`,
          better: ZZ.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${ZZ.knockbackMultiplier.toFixed(2)}`,
          better: ZZ.knockbackMultiplier > 1
        }];
        return ZZ.reachBonus > 0 && fZ.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ZZ.reachBonus.toFixed(1)}`,
          better: !0
        }), ZZ.damageReduction > 0 && fZ.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ZZ.damageReduction)}%`,
          better: !0
        }), fZ
      }
      selectedParts() {
        const {
          Blade: ZZ,
          Guard: fZ,
          Handle: QZ
        } = this.selected;
        return null === ZZ || null === fZ || null === QZ ? null : {
          blade: ZZ,
          guard: fZ,
          handle: QZ
        }
      }
      keepSelectionOwned(ZZ) {
        for (const QZ of UQ.k) {
          var fZ;
          const aZ = this.selected[QZ];
          if (null !== aZ && (null !== (fZ = this.owned[(0, UQ.n)(aZ, QZ)]) && void 0 !== fZ ? fZ : 0) > 0) continue;
          if (!ZZ) {
            this.selected[QZ] = null;
            continue
          }
          const sZ = [...UQ.f].reverse().find((ZZ => {
            var fZ;
            return (null !== (fZ = this.owned[(0, UQ.n)(ZZ, QZ)]) && void 0 !== fZ ? fZ : 0) > 0
          }));
          this.selected[QZ] = null !== sZ && void 0 !== sZ ? sZ : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const aa = "skyblockSmugglerView",
      sa = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Ga extends NZ {
      constructor(ZZ, fZ, QZ, sZ, GZ) {
        super(ZZ, QZ, sZ), this.translate = fZ, this.requestBuy = GZ, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ZZ => ZZ, this.onBought = null, this.buy = ZZ => {
          const fZ = this.deals[ZZ];
          void 0 !== fZ && !this.awaitingReply && this.open && !this.soldOut.has(ZZ) && this.canAfford(fZ) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), aZ.d), this.emit(), this.requestBuy(this.day, ZZ))
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        if (this.received = !0, this.day = ZZ.smugglerDay, this.deals = ZZ.smugglerDeals, this.rivets = ZZ.smugglerRivetsOwned, this.crests = ZZ.smugglerCrestsOwned, this.soldOut = new Set(ZZ.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ZZ.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ZZ.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ZZ.smugglerBoughtSlot, null !== ZZ.smugglerBoughtSlot) {
          var fZ, QZ;
          const aZ = this.deals[ZZ.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === aZ ? "" : this.dealName(aZ),
              amount: String(null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.smugglerDealAmount) && void 0 !== fZ ? fZ : 0)
            }
          }, this.boughtCount++, null === (QZ = this.onBought) || void 0 === QZ || QZ.call(this)
        } else null !== ZZ.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ZZ.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ZZ, fZ, QZ) {
        this.translate = ZZ, void 0 !== QZ && (this.itemName = QZ), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ZZ) {
        if (null !== ZZ.smugglerDealUniqueName) return ZZ.smugglerDealUniqueName;
        const fZ = sa[ZZ.smugglerDealItem];
        return void 0 === fZ ? this.itemName(ZZ.smugglerDealItem) : this.translate(fZ)
      }
      canAfford(ZZ) {
        return ZZ.smugglerDealRivets <= this.rivets && ZZ.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((ZZ, fZ) => ({
            slot: fZ,
            itemName: ZZ.smugglerDealItem,
            displayName: this.dealName(ZZ),
            enchantmentTier: ZZ.smugglerDealEnchantmentTier,
            amount: ZZ.smugglerDealAmount,
            rivets: ZZ.smugglerDealRivets,
            crests: ZZ.smugglerDealCrests,
            soldOut: this.soldOut.has(fZ),
            justBought: this.boughtSlot === fZ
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
    const pa = "skyblockPassageView",
      ya = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function ra(ZZ, fZ) {
      return ZZ(ya[fZ])
    }

    function Na(ZZ, fZ, QZ, aZ) {
      const sZ = Math.ceil((QZ - aZ) / 864e5),
        GZ = ra(ZZ, fZ);
      return sZ > 1 ? ZZ("skyblockGame:passageNextDays", {
        phase: GZ,
        days: String(sZ)
      }) : ZZ("skyblockGame:passageNextSoon", {
        phase: GZ
      })
    }
    class ga extends NZ {
      constructor(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ZZ, QZ, aZ), this.translate = fZ, this.now = sZ, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ZZ => ZZ, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        this.message = ZZ, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ZZ, fZ, QZ) {
        this.translate = ZZ, void 0 !== QZ && (this.itemName = QZ), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(ZZ) {
        return {
          itemName: ZZ.passageFish,
          displayName: this.itemName(ZZ.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(ZZ.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const ZZ = this.message;
        return null === ZZ ? {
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
          phase: ZZ.passagePhase,
          phaseName: ra(this.translate, ZZ.passagePhase),
          visitors: ZZ.passageVisitors.map((ZZ => this.describe(ZZ))),
          resting: this.describe(ZZ.passageResting),
          nextPhase: ZZ.passageNextPhase,
          next: Na(this.translate, ZZ.passageNextPhase, ZZ.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Ia = "skyblockKeepersChairView";
    class Ca extends NZ {
      constructor(ZZ, fZ, QZ, sZ, GZ) {
        let pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ZZ, QZ, sZ), this.translate = fZ, this.requestAim = GZ, this.now = pZ, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ZZ => ZZ, this.aim = ZZ => {
          !this.awaitingReply && this.open && this.atChair && ZZ !== this.favoured && (null === ZZ || this.islands.some((fZ => fZ.keepersChairIslandId === ZZ && fZ.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), aZ.d), this.emit(), this.requestAim(ZZ))
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        var fZ, QZ;
        this.received = !0;
        const aZ = this.favoured,
          sZ = this.atChair;
        var GZ;
        return this.islands = ZZ.keepersChairIslands, this.favoured = ZZ.keepersChairFavoured, this.passage = null !== (fZ = ZZ.keepersChairPassage) && void 0 !== fZ ? fZ : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (QZ = ZZ.keepersChairAtChair) || void 0 === QZ || QZ, "place" === ZZ.keepersChairMessageKind ? (!sZ && this.atChair && "refused" === (null === (GZ = this.status) || void 0 === GZ ? void 0 : GZ.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ZZ.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ZZ.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ZZ.keepersChairRefusalKey,
          island: null
        } : this.favoured !== aZ && (this.status = null === this.favoured ? {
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
      receivePassage(ZZ) {
        this.received && (this.passage = ZZ, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(ZZ, fZ, QZ) {
        this.translate = ZZ, void 0 !== QZ && (this.itemName = QZ), this.emit()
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
      islandName(ZZ) {
        const fZ = this.islands.find((fZ => fZ.keepersChairIslandId === ZZ));
        return void 0 === fZ ? ZZ : this.translate(fZ.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ZZ = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          fZ = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ZZ => {
            const fZ = ZZ.keepersChairFeaturedFish;
            return {
              id: ZZ.keepersChairIslandId,
              name: this.translate(ZZ.keepersChairIslandNameKey),
              relit: ZZ.keepersChairIslandRelit,
              featuredFish: null === fZ ? null : {
                itemName: fZ,
                displayName: this.itemName(fZ)
              },
              favoured: ZZ.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === ZZ ? null : {
            tone: ZZ.tone,
            text: this.translate(ZZ.key, null === ZZ.island ? void 0 : {
              island: this.islandName(ZZ.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === fZ ? null : {
            phase: fZ.keepersChairPassagePhase,
            phaseName: ra(this.translate, fZ.keepersChairPassagePhase),
            nextPhase: fZ.keepersChairPassageNextPhase,
            next: Na(this.translate, fZ.keepersChairPassageNextPhase, fZ.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Ka = "skyblockReachLogView",
      va = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      ua = "Caught Fish",
      qa = [1, 2, 4];

    function za(ZZ, fZ) {
      return ZZ.map((ZZ => ({
        ...ZZ,
        reachLogPageFish: ZZ.reachLogPageFish.map((ZZ => ({
          ...ZZ,
          reachLogFishFresh: fZ(ZZ)
        })))
      })))
    }
    class ha extends NZ {
      constructor(ZZ, fZ, QZ, sZ, GZ) {
        super(ZZ, QZ, sZ), this.translate = fZ, this.requestOpen = GZ, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ZZ => ZZ, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), aZ.d), this.emit(), this.requestOpen()))
        }, this.selectPage = ZZ => {
          this.pages.some((fZ => fZ.reachLogIslandId === ZZ)) && (this.selected = ZZ, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        if (this.received = !0, "status" === ZZ.reachLogMessageKind) return !0 === ZZ.reachLogNews && this.markNews(), this.serverFresh = ZZ.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const fZ = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ZZ.reachLogMessageKind)
          if (this.pageViews = null, this.pages = za(ZZ.reachLogPages, (ZZ => ZZ.reachLogFishFresh || this.heldFresh.has(ZZ.reachLogFishItem))), this.letGoShown = ZZ.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, fZ) this.showPages();
          else {
            for (const ZZ of this.pages)
              for (const fZ of ZZ.reachLogPageFish) fZ.reachLogFishFresh && this.heldFresh.add(fZ.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ZZ, fZ, QZ) {
        this.translate = ZZ, this.pageViews = null, void 0 !== QZ && (this.itemName = QZ), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = za(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ZZ, fZ, QZ, aZ;
        const sZ = this.pages.find((ZZ => ZZ.reachLogPageFish.some((ZZ => ZZ.reachLogFishFresh))));
        if (void 0 !== sZ) return sZ.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ZZ => ZZ.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ZZ = null !== (fZ = null === (QZ = this.pages.filter((ZZ => ZZ.reachLogIslandAwake)).at(-1)) || void 0 === QZ ? void 0 : QZ.reachLogIslandId) && void 0 !== fZ ? fZ : null === (aZ = this.pages[0]) || void 0 === aZ ? void 0 : aZ.reachLogIslandId) && void 0 !== ZZ ? ZZ : null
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
        return this.pages.map((ZZ => {
          var fZ;
          return {
            id: ZZ.reachLogIslandId,
            name: this.translate(ZZ.reachLogIslandNameKey),
            awake: ZZ.reachLogIslandAwake,
            gold: ZZ.reachLogPageGold,
            caught: ZZ.reachLogPageFish.filter((ZZ => ZZ.reachLogFishCaught && !ZZ.reachLogFishVisitor)).length,
            total: ZZ.reachLogPageFish.filter((ZZ => !ZZ.reachLogFishVisitor)).length,
            fish: ZZ.reachLogPageFish.map((ZZ => {
              const fZ = ZZ.reachLogFishBestKg;
              return {
                itemName: ZZ.reachLogFishItem,
                name: ZZ.reachLogFishCaught ? this.itemName(ZZ.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ZZ.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ZZ.reachLogFishChance))
                }),
                best: ZZ.reachLogFishCaught ? null === fZ ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: fZ.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ZZ.reachLogFishMarks,
                ribbons: qa.map((fZ => 0 !== (ZZ.reachLogFishRibbons & fZ))),
                glimmer: 0 !== (8 & ZZ.reachLogFishRibbons),
                halo: 0 !== (32 & ZZ.reachLogFishRibbons),
                fresh: ZZ.reachLogFishFresh,
                visitor: ZZ.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (fZ = ZZ.reachLogPageReturner) && void 0 !== fZ ? fZ : null)
          }
        }))
      }
      buildReturner(ZZ) {
        return null === ZZ ? null : {
          itemName: ZZ.reachLogReturnerFishItem,
          line: this.translate(ZZ.reachLogReturnerLineKey, {
            name: this.translate(ZZ.reachLogReturnerNameKey),
            trinket: this.translate(ZZ.reachLogReturnerTrinketKey)
          }),
          back: ZZ.reachLogReturnerBack
        }
      }
      receivePassagePhase(ZZ) {
        null !== this.passagePhase && this.passagePhase !== ZZ && (this.pagesCurrent = !1), this.passagePhase = ZZ
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const oa = "skyblockLampLightView";
    class na {
      constructor(ZZ, fZ, QZ) {
        this.jI = ZZ, this.translate = fZ, this.requestCommand = QZ, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Jv = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ZZ => {
          ZZ ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ZZ => {
          this.send("buy", ZZ)
        }, this.socket = ZZ => {
          this.send("socket", null !== ZZ && void 0 !== ZZ ? ZZ : tZ)
        }, this.wearTint = ZZ => {
          this.send("tint", null !== ZZ && void 0 !== ZZ ? ZZ : tZ)
        }, this.setSituation = ZZ => {
          this.situation = ZZ, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        if (this.message = ZZ, null !== ZZ.lampLightShop && (this.shop = ZZ.lampLightShop), "open" === ZZ.lampLightKind && (this.refusalKey = null), "reply" === ZZ.lampLightKind) {
          var fZ, QZ;
          const GZ = ZZ.lampLightReplyTag,
            pZ = null !== GZ && GZ === (null === (fZ = this.pendingOff) || void 0 === fZ ? void 0 : fZ.tag);
          var aZ, sZ;
          if (pZ ? this.settleOff() : null !== GZ && GZ === (null === (QZ = this.pending) || void 0 === QZ ? void 0 : QZ.tag) && this.settleReply(), this.refusalKey = ZZ.lampLightRefusalKey, null !== ZZ.lampLightBought && !pZ) this.sparkle = {
            id: ZZ.lampLightBought,
            count: (null !== (aZ = null === (sZ = this.sparkle) || void 0 === sZ ? void 0 : sZ.count) && void 0 !== aZ ? aZ : 0) + 1
          }
        }
        ZZ.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ZZ.lampLightKind && (this.lastGained = ZZ.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ZZ) {
        ZZ !== this.atChair && (this.atChair = ZZ, ZZ && (this.refusalKey = null), this.emit())
      }
      setTranslator(ZZ, fZ) {
        this.translate = ZZ, this.locale = null !== fZ && void 0 !== fZ ? fZ : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Jv = !0
      }
      send(ZZ, fZ) {
        var QZ;
        null === this.pending && "ready" === (null === (QZ = this.message) || void 0 === QZ ? void 0 : QZ.lampLightStatus) && this.atChair && (this.pending = this.request(ZZ, fZ, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ZZ, fZ, QZ) {
        const sZ = ++this.lastTag,
          GZ = setTimeout((() => {
            QZ(), this.emit()
          }), aZ.d);
        return this.requestCommand({
          lampLightVerb: ZZ,
          lampLightChoice: fZ,
          lampLightCommandTag: sZ
        }), {
          tag: sZ,
          timeout: GZ
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Jv || (this.snapshot = this.buildSnapshot(), this.jI(this.snapshot))
      }
      formatLight(ZZ) {
        return Math.floor(ZZ).toLocaleString(this.locale)
      }
      formatPercent(ZZ) {
        const fZ = 100 * ZZ;
        return fZ >= 10 ? Math.round(fZ).toLocaleString(this.locale) : fZ.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ZZ, fZ) {
        if ("bite" === ZZ) return this.translate("skyblockGame:lampLightBite", {
          seconds: (fZ.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ZZ) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(fZ.lampLightRareChance)
        });
        if ("notice" === ZZ) return null === fZ.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(fZ.lampLightNoticeChance)
        });
        const QZ = "meter" === ZZ ? fZ.lampLightMeterCatches : fZ.lampLightBloomCatches;
        return null === QZ ? null : this.translate("meter" === ZZ ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(QZ))
        })
      }
      oddsLines(ZZ, fZ) {
        const QZ = (ZZ, fZ) => {
            var QZ;
            return null !== (QZ = {
              bite: fZ.lampLightBiteMs,
              rare: fZ.lampLightRareChance,
              meter: fZ.lampLightMeterCatches,
              bloom: fZ.lampLightBloomCatches,
              notice: fZ.lampLightNoticeChance
            } [ZZ]) && void 0 !== QZ ? QZ : 0
          },
          aZ = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          sZ = [];
        for (const GZ of ["bite", "rare", "meter", "bloom", "notice"]) {
          const pZ = this.formatOdds(GZ, ZZ),
            yZ = this.formatOdds(GZ, fZ);
          if (null === pZ || null === yZ || "bite" !== GZ && "rare" !== GZ && pZ === yZ) continue;
          const rZ = QZ(GZ, fZ) - QZ(GZ, ZZ),
            NZ = aZ[GZ] ? rZ < 0 : rZ > 0;
          sZ.push({
            label: GZ,
            before: pZ,
            after: yZ,
            tone: pZ === yZ ? "same" : NZ ? "better" : "worse"
          })
        }
        return sZ
      }
      charmView(ZZ, fZ, QZ) {
        const aZ = ZZ.lampLightCharmId.charAt(0).toUpperCase() + ZZ.lampLightCharmId.slice(1),
          sZ = "bloom" === this.situation;
        return {
          id: ZZ.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${aZ}`),
          effect: this.translate(`skyblockGame:lampLightCharm${aZ}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ZZ.lampLightCharmCost)
          }),
          owned: ZZ.lampLightCharmOwned,
          affordable: QZ >= ZZ.lampLightCharmCost,
          socketed: fZ.lampLightSocketed === ZZ.lampLightCharmId,
          lines: this.oddsLines(sZ ? fZ.lampLightBareBloom : fZ.lampLightBareOpen, sZ ? ZZ.lampLightCharmBloom : ZZ.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ZZ, fZ, QZ, aZ;
        const sZ = this.message,
          GZ = "ready" === (null === sZ || void 0 === sZ ? void 0 : sZ.lampLightStatus) ? this.shop : null,
          pZ = null !== (ZZ = null === sZ || void 0 === sZ ? void 0 : sZ.lampLightBalance) && void 0 !== ZZ ? ZZ : 0,
          yZ = this.atChair,
          rZ = "loading" === (null === sZ || void 0 === sZ ? void 0 : sZ.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === sZ || void 0 === sZ ? void 0 : sZ.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          NZ = "ready" !== (null === sZ || void 0 === sZ ? void 0 : sZ.lampLightStatus) || yZ ? null !== (fZ = this.refusalKey) && void 0 !== fZ ? fZ : rZ : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== sZ && "locked" !== sZ.lampLightStatus,
          status: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.lampLightStatus) && void 0 !== QZ ? QZ : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(pZ)
          }),
          releasing: null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.lampLightReleasing) && void 0 !== aZ && aZ,
          gained: null === sZ || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === sZ || void 0 === sZ ? void 0 : sZ.lampLightStatus) && yZ && null === this.pending,
          situation: this.situation,
          shop: null === GZ ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: GZ.lampLightOddsRod,
              island: this.translate(GZ.lampLightIslandNameKey)
            }),
            heldRod: null !== GZ.lampLightHeldRod,
            charms: GZ.lampLightCharms.map((ZZ => this.charmView(ZZ, GZ, pZ))),
            tints: GZ.lampLightTints.map((ZZ => {
              const fZ = ZZ.lampLightTintId,
                [QZ, aZ, sZ] = ZZ.lampLightTintColour;
              return {
                id: fZ,
                name: this.translate(`skyblockGame:lampLightTint${fZ.charAt(0).toUpperCase()}${fZ.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ZZ.lampLightTintCost)
                }),
                owned: ZZ.lampLightTintOwned,
                affordable: pZ >= ZZ.lampLightTintCost,
                wearing: GZ.lampLightTint === fZ,
                colour: `rgb(${QZ}, ${aZ}, ${sZ})`
              }
            })),
            wearingIslandColours: null === GZ.lampLightTint
          },
          notice: null === NZ ? null : this.translate(NZ),
          sparkle: this.sparkle
        }
      }
    }
    const Ja = "skyblockMagmawardView";
    class ca {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.jI = ZZ, this.now = fZ, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = DZ.map((() => 0)), this.wornAt = DZ.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      zC(ZZ) {
        var fZ, QZ;
        const aZ = DZ.map(((fZ, QZ) => !0 === ZZ.magmawardPiecesWorn[QZ]));
        if (!aZ.includes(!0)) return this.snapshot = null, void this.jI(null);
        const sZ = this.now(),
          GZ = this.snapshot;
        null === GZ && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const pZ = ZZ.magmawardFuelCarried,
          yZ = !aZ.includes(!1);
        let rZ = null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.pulse) && void 0 !== fZ ? fZ : null,
          NZ = null !== (QZ = null === GZ || void 0 === GZ ? void 0 : GZ.flare) && void 0 !== QZ ? QZ : null;
        ZZ.magmawardFuelBurned ? (rZ = "burn", NZ = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = sZ, this.flareAt = sZ) : null !== GZ && pZ > GZ.fuel && (rZ = "gain", this.pulseToken++, this.pulseAt = sZ), yZ && null !== GZ && !GZ.fullSet && (NZ = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = sZ, this.setLitAt = sZ);
        const gZ = DZ.map(((ZZ, fZ) => (aZ[fZ] && null !== GZ && !GZ.pieces[fZ].worn && (this.wornTokens[fZ]++, this.wornAt[fZ] = sZ), {
          itemName: ZZ,
          worn: aZ[fZ],
          wornToken: this.wornTokens[fZ],
          justWorn: aZ[fZ] && this.isPlaying(this.wornAt[fZ], sZ)
        })));
        this.snapshot = {
          pieces: gZ,
          wornCount: aZ.filter(Boolean).length,
          fullSet: yZ,
          fuel: pZ,
          fuelState: pZ <= 0 ? "empty" : pZ <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, sZ) ? rZ : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, sZ) ? NZ : null,
          flareToken: this.flareToken,
          setLit: yZ && this.isPlaying(this.setLitAt, sZ),
          setLitToken: this.setLitToken
        }, this.jI(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.jI(null)
      }
      isPlaying(ZZ, fZ) {
        return fZ - ZZ < 1200
      }
    }
    const ba = "skyblockGlowtideView";
    class Aa {
      constructor(ZZ) {
        this.jI = ZZ, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ZZ => {
          this.arrow = ZZ, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      zC(ZZ) {
        this.bloom = ZZ.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.jI(null))
      }
      afterRender(ZZ, fZ) {
        const QZ = this.bloom;
        if (null === QZ || null === ZZ) return;
        const aZ = QZ.glowtideBloomX - ZZ[0],
          sZ = QZ.glowtideBloomZ - ZZ[2],
          GZ = Math.hypot(aZ, sZ),
          pZ = this.snapshot,
          yZ = null !== pZ && void 0 !== pZ && pZ.inRange ? 1 : 0,
          rZ = GZ <= 12.5 + yZ && ZZ[1] - QZ.glowtideBloomY <= 10 + yZ;
        !rZ || null !== pZ && void 0 !== pZ && pZ.inRange || this.inRangeToken++;
        const NZ = {
          colour: QZ.glowtideBloomColour,
          inRange: rZ,
          distance: Math.round(GZ),
          inRangeToken: this.inRangeToken
        };
        (null === pZ || NZ.colour !== pZ.colour || NZ.inRange !== pZ.inRange || !rZ && NZ.distance !== pZ.distance) && (this.snapshot = NZ, this.jI(NZ));
        const gZ = CZ.d.computeShortestRotation(fZ, (0, CZ.zb)([aZ, 0, sZ]));
        null === this.arrow || Math.abs(gZ - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${gZ}rad)`, this.arrowTurn = gZ)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.jI(null)
      }
    }
    const Wa = "skyblockGlowMeterView";
    class Sa {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.jI = ZZ, this.now = fZ, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      zC(ZZ) {
        const fZ = this.now(),
          {
            glowMeterFill: QZ,
            glowMeterCapacity: aZ
          } = ZZ,
          sZ = QZ >= aZ,
          GZ = this.snapshot;
        null !== GZ && (sZ && !GZ.full && (this.fullToken++, this.fullAt = fZ), GZ.full && !sZ ? (this.burstToken++, this.burstAt = fZ) : QZ > GZ.fill && (this.gainToken++, this.gainAt = fZ)), this.snapshot = {
          fill: QZ,
          capacity: aZ,
          ratio: Math.min(1, Math.max(0, QZ / aZ)),
          full: sZ,
          rares: ZZ.glowMeterRares,
          ready: sZ && this.isPlaying(this.fullAt, fZ),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, fZ),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, fZ),
          gainToken: this.gainToken
        }, this.jI(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.jI(null)
      }
      isPlaying(ZZ, fZ) {
        return fZ - ZZ < 2e3
      }
    }
    const La = "skyblockHushWaitView";
    class ea {
      constructor(ZZ) {
        this.jI = ZZ, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      zC(ZZ) {
        let {
          hushWaitMs: fZ,
          hushWaitTotalMs: QZ,
          hushWaitLines: aZ
        } = ZZ;
        if (this.clearTimers(), this.token++, 0 === aZ.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (fZ <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: aZ[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const sZ = Math.max(null !== QZ && void 0 !== QZ ? QZ : fZ, fZ),
          GZ = sZ - fZ,
          pZ = ZZ => sZ * ZZ / aZ.length,
          yZ = ZZ => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: sZ,
              elapsedMs: GZ,
              line: aZ[ZZ],
              lineIndex: ZZ
            })
          };
        let rZ = 0;
        for (; rZ + 1 < aZ.length && pZ(rZ + 1) <= GZ;) rZ++;
        yZ(rZ);
        for (let NZ = rZ + 1; NZ < aZ.length; NZ++) this.later(pZ(NZ) - GZ, (() => {
          yZ(NZ)
        }));
        this.later(fZ, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ZZ) {
        this.snapshot = ZZ, this.jI(ZZ)
      }
      later(ZZ, fZ) {
        this.timers.push(setTimeout(fZ, ZZ))
      }
      clearTimers() {
        for (const ZZ of this.timers) clearTimeout(ZZ);
        this.timers = []
      }
    }
    const Ma = "skyblockTideChartsView",
      Xa = 36e5,
      da = 864e5;

    function Ea(ZZ, fZ, QZ) {
      const [aZ, sZ, GZ, pZ] = ZZ.tideChartArea, yZ = Math.floor(fZ), rZ = Math.floor(QZ);
      return yZ >= aZ && yZ <= GZ && rZ >= sZ && rZ <= pZ
    }

    function ta(ZZ, fZ, QZ) {
      const [aZ, sZ, GZ, pZ] = ZZ.tideChartWater;
      return function(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const pZ = 4 - YZ(Math.floor(sZ) - (ZZ - QZ), QZ);
        return 5 * YZ(Math.floor(GZ) - (fZ - aZ), aZ) + pZ
      }(aZ, sZ, GZ, pZ, fZ, QZ)
    }

    function ia(ZZ, fZ, QZ) {
      const aZ = ZZ.tideCharts;
      for (let sZ = 0; sZ < aZ.length; sZ++)
        if (Ea(aZ[sZ], fZ, QZ)) return aZ[sZ];
      return null
    }

    function Ha(ZZ, fZ, QZ) {
      const aZ = Math.max(0, fZ - QZ);
      return aZ > da ? ZZ("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(aZ / da))
      }) : aZ > Xa ? ZZ("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(aZ / Xa))
      }) : ZZ("skyblockGame:tideChartsTurnSoon")
    }
    class Pa extends NZ {
      constructor(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ZZ, QZ, aZ), this.translate = fZ, this.now = sZ, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.cv = ZZ => {
          this.picked = ZZ, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        const fZ = this.message;
        if (null !== fZ)
          for (const aZ of ZZ.tideCharts) {
            var QZ;
            const ZZ = fZ.tideCharts.find((ZZ => ZZ.tideChartIsland === aZ.tideChartIsland)),
              sZ = aZ.tideChartLit & ~(null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.tideChartLit) && void 0 !== QZ ? QZ : 0);
            void 0 !== ZZ && 0 !== sZ && (this.pulse = {
              island: aZ.tideChartIsland,
              cells: sZ,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ZZ, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ZZ, fZ) {
        var QZ;
        const aZ = null === this.message || Number.isNaN(ZZ) ? null : ia(this.message, ZZ, fZ),
          sZ = null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.tideChartIsland) && void 0 !== QZ ? QZ : null,
          GZ = null === aZ ? -1 : function(ZZ, fZ, QZ) {
            const [aZ, sZ, GZ, pZ] = ZZ.tideChartWater;
            return function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
              return ((sZ - ZZ) / (QZ + pZ)) ** 2 + ((GZ - fZ) / (aZ + pZ)) ** 2 <= 1
            }(aZ, sZ, GZ, pZ, fZ, QZ, 2) ? ta(ZZ, fZ, QZ) : -1
          }(aZ, ZZ, fZ);
        return (sZ !== this.hereIsland || GZ !== this.hereCell) && (this.hereIsland = sZ, this.hereCell = GZ, null !== sZ && (this.lastIsland = sZ), !0)
      }
      afterRender(ZZ) {
        if (null === this.message) return;
        this.lastX = null === ZZ ? Number.NaN : ZZ[0], this.lastZ = null === ZZ ? Number.NaN : ZZ[2];
        const fZ = this.locate(this.lastX, this.lastZ),
          QZ = this.expirePulses();
        (fZ || QZ || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ZZ = this.now();
        return !(!this.open || ZZ - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ZZ, Ha(this.translate, this.message.tideChartTurnsInMs, ZZ - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ZZ, fZ) {
        const QZ = null === this.message ? null : ia(this.message, ZZ, fZ);
        if (null === QZ) return;
        const aZ = ta(QZ, ZZ, fZ);
        0 === (QZ.tideChartPreBlank & 1 << aZ) && (this.cast = {
          island: QZ.tideChartIsland,
          cell: aZ,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ZZ = this.now();
        let fZ = !1;
        return 0 !== this.pulse.cells && ZZ - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, fZ = !0), null !== this.cast && ZZ - this.cast.atMs >= 1500 && (this.cast = null, fZ = !0), fZ
      }
      setTranslator(ZZ) {
        this.translate = ZZ, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(ZZ, fZ) {
        var QZ;
        return null !== (QZ = ZZ.tideCharts.find((ZZ => ZZ.tideChartIsland === fZ))) && void 0 !== QZ ? QZ : null
      }
      describe(ZZ) {
        var fZ, QZ, aZ;
        const sZ = ZZ.tideChartIsland,
          GZ = [];
        for (let KZ = 0; KZ < 25; KZ++) {
          const fZ = 1 << KZ;
          0 !== (ZZ.tideChartLit & fZ) ? GZ.push("lit") : 0 !== (ZZ.tideChartClear & fZ) ? GZ.push("clear") : 0 !== (ZZ.tideChartPreBlank & fZ) ? GZ.push("shore") : GZ.push("water")
        }
        const pZ = function(ZZ) {
            let fZ = 0;
            for (let QZ = ZZ >>> 0; 0 !== QZ; QZ &= QZ - 1) fZ++;
            return fZ
          }(ZZ.tideChartLit),
          yZ = ZZ.tideChartInkCount,
          rZ = this.translate(ZZ.tideChartIslandNameKey),
          NZ = this.translate("skyblockGame:tideChartsLit", {
            lit: String(pZ),
            ink: String(yZ)
          }),
          gZ = null === ZZ.tideChartPictureNameKey ? null : this.translate(ZZ.tideChartPictureNameKey),
          IZ = this.hereIsland === sZ && -1 !== this.hereCell ? this.hereCell : null,
          CZ = [`${rZ}: ${NZ}.`];
        if (null !== gZ && CZ.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: gZ
          })), null !== IZ) {
          const ZZ = Math.floor(IZ / 5) + 1,
            fZ = IZ % 5 + 1;
          CZ.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ZZ),
            column: String(fZ)
          }))
        }
        return {
          island: sZ,
          islandName: rZ,
          cells: GZ,
          hereCell: IZ,
          lit: pZ,
          ink: yZ,
          litText: NZ,
          pictureName: gZ,
          gridLabel: CZ.join(" "),
          pulseCells: this.pulse.island === sZ ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (fZ = this.cast) || void 0 === fZ ? void 0 : fZ.island) === sZ ? this.cast.cell : null,
          castToken: null !== (QZ = null === (aZ = this.cast) || void 0 === aZ ? void 0 : aZ.token) && void 0 !== QZ ? QZ : 0
        }
      }
      buildSnapshot() {
        var ZZ, fZ, QZ;
        const aZ = this.message;
        if (null === aZ || 0 === aZ.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const sZ = this.findChart(aZ, this.hereIsland),
          GZ = null !== (ZZ = null !== (fZ = null !== (QZ = this.findChart(aZ, this.open ? this.picked : null)) && void 0 !== QZ ? QZ : sZ) && void 0 !== fZ ? fZ : this.findChart(aZ, this.lastIsland)) && void 0 !== ZZ ? ZZ : aZ.tideCharts[0],
          pZ = null === sZ ? null : this.describe(sZ);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: pZ,
          card: GZ === sZ ? pZ : this.describe(GZ),
          turnsText: Ha(this.translate, aZ.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(aZ.tideChartBookCount)
          }),
          tabs: aZ.tideCharts.map((ZZ => ({
            island: ZZ.tideChartIsland,
            name: this.translate(ZZ.tideChartIslandNameKey),
            selected: ZZ.tideChartIsland === GZ.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Ua = "skyblockRegularsView",
      ka = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Va = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Da(ZZ, fZ) {
      return "given" === ZZ ? fZ.given : "owed" === ZZ ? fZ.owed : fZ.goal
    }
    class Ya extends NZ {
      constructor(ZZ, fZ, QZ, aZ) {
        super(ZZ, QZ, aZ), this.translate = fZ, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ZZ => ZZ, this.openIsland = ZZ => {
          this.selected = ZZ, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ZZ => {
          this.selected = ZZ, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        this.message = ZZ, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ZZ = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ZZ
      }
      setTranslator(ZZ, fZ, QZ) {
        this.translate = ZZ, void 0 !== QZ && (this.itemName = QZ), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ZZ, fZ, QZ) {
        return {
          text: this.translate(Da(ZZ, fZ), QZ),
          given: "given" === ZZ
        }
      }
      describeRegular(ZZ, fZ) {
        const QZ = this.translate,
          aZ = null !== ZZ.regularKg,
          sZ = ZZ.regularMeetings,
          GZ = aZ ? 0 === sZ ? QZ("skyblockGame:regularsNotMet") : 1 === sZ ? QZ("skyblockGame:regularsMeetingsOne") : QZ("skyblockGame:regularsMeetings", {
            count: sZ
          }) : "";
        return {
          id: ZZ.regularId,
          name: QZ(ZZ.regularNameKey),
          line: QZ(ZZ.regularLineKey),
          itemName: ZZ.regularFishItem,
          fishName: this.itemName(ZZ.regularFishItem),
          tagged: aZ,
          size: null === ZZ.regularKg ? QZ("skyblockGame:regularsNotTagged") : QZ("skyblockGame:regularsSize", {
            kg: ZZ.regularKg.toFixed(1)
          }),
          meetings: GZ,
          chance: QZ("skyblockGame:regularsChance", {
            count: ZZ.regularOneInCasts
          }),
          resting: ZZ.regularRestingToday,
          gifts: [{
            text: QZ("skyblockGame:regularsGiftFlare"),
            given: sZ >= 3
          }, this.describeGift(ZZ.regularTintGift, ka, {
            tint: QZ(ZZ.regularTintNameKey)
          })],
          history: [...ZZ.regularHistory].reverse().map((ZZ => {
            const aZ = ZZ.regularMeetingKg.toFixed(1),
              sZ = fZ - ZZ.regularMeetingDay;
            return sZ <= 0 ? QZ("skyblockGame:regularsToday", {
              kg: aZ
            }) : QZ("skyblockGame:regularsDaysAgo", {
              days: sZ,
              kg: aZ
            })
          }))
        }
      }
      describeIsland(ZZ, fZ) {
        return {
          id: ZZ.regularsIslandId,
          name: this.translate(ZZ.regularsIslandNameKey),
          charm: this.describeGift(ZZ.regularsCharmGift, Va, {
            charm: this.translate(ZZ.regularsCharmNameKey)
          }),
          regulars: ZZ.regularsList.map((ZZ => this.describeRegular(ZZ, fZ)))
        }
      }
      buildSnapshot() {
        var ZZ, fZ, QZ, aZ;
        const sZ = this.message;
        if (null === sZ) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const GZ = sZ.regularsIslands.map((ZZ => this.describeIsland(ZZ, sZ.regularsToday))),
          pZ = null !== (ZZ = null !== (fZ = null === (QZ = GZ.find((ZZ => ZZ.id === this.selected))) || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : null === (aZ = GZ[0]) || void 0 === aZ ? void 0 : aZ.id) && void 0 !== ZZ ? ZZ : "";
        return {
          enabled: !0,
          open: this.open,
          selected: pZ,
          islands: GZ
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Oa = "skyblockHiddenWatersView";
    class Fa {
      constructor(ZZ) {
        this.jI = ZZ, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      zC(ZZ) {
        this.snapshot = function(ZZ) {
          const [fZ, QZ] = ZZ.hiddenWatersMapSize, aZ = (ZZ, aZ) => ({
            left: 1 - ZZ / fZ,
            top: aZ / QZ
          }), sZ = new Map;
          for (const [pZ, yZ] of ZZ.hiddenWatersGlimpses) {
            var GZ;
            const ZZ = null !== (GZ = sZ.get(pZ)) && void 0 !== GZ ? GZ : [];
            ZZ.push(yZ), sZ.set(pZ, ZZ)
          }
          return {
            found: ZZ.hiddenWatersFound,
            total: ZZ.hiddenWatersTotal,
            aspect: QZ / fZ,
            pins: ZZ.hiddenWatersPins.map((ZZ => {
              let [fZ, QZ] = ZZ;
              return aZ(fZ, QZ)
            })),
            islands: ZZ.hiddenWatersIslands.map((ZZ => {
              let [sZ, GZ, pZ, yZ] = ZZ;
              const {
                left: rZ,
                top: NZ
              } = aZ(pZ + 1, GZ);
              return {
                left: rZ,
                top: NZ,
                width: (pZ + 1 - sZ) / fZ,
                height: (yZ + 1 - GZ) / QZ
              }
            })),
            glimpses: sZ
          }
        }(ZZ), this.jI(this.snapshot)
      }
    }
    const Ta = "skyblockDialogueView";
    class Ra extends NZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        super(ZZ, QZ, aZ), this.translate = fZ, this.requestDialogue = sZ, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = ZZ => {
          this.selection = {
            kind: "quest",
            questId: ZZ
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = ZZ => {
          this.selection = {
            kind: "character",
            npcId: ZZ
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      zC(ZZ) {
        this.received = !0, this.scripts = ZZ.questDialogueScripts, this.speakers = new Map(ZZ.questDialogueSpeakers.map((ZZ => [ZZ.dialogueSpeakerId, ZZ]))), this.emit()
      }
      setTranslator(ZZ) {
        this.translate = ZZ, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var ZZ;
        const fZ = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...fZ,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const QZ = this.selection;
        if ("quest" === QZ.kind) {
          const ZZ = this.scripts.find((ZZ => ZZ.dialogueQuestId === QZ.questId));
          return {
            ...fZ,
            characters: [],
            questFocus: QZ.questId,
            conversations: ZZ ? [this.conversation(ZZ)] : []
          }
        }
        const aZ = [];
        for (let GZ = this.scripts.length - 1; GZ >= 0; GZ--) {
          const ZZ = this.scripts[GZ].dialogueLines;
          for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) aZ.includes(ZZ[fZ].dialogueSpeakerId) || aZ.push(ZZ[fZ].dialogueSpeakerId)
        }
        const sZ = null !== QZ.npcId && aZ.includes(QZ.npcId) ? QZ.npcId : null !== (ZZ = aZ[0]) && void 0 !== ZZ ? ZZ : null;
        return {
          ...fZ,
          characters: aZ.map((ZZ => {
            var fZ, QZ;
            return {
              id: ZZ,
              styling: null !== (fZ = null === (QZ = this.speakers.get(ZZ)) || void 0 === QZ ? void 0 : QZ.dialogueSpeakerStyling) && void 0 !== fZ ? fZ : ZZ,
              selected: ZZ === sZ
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ZZ => ZZ.dialogueLines.some((ZZ => ZZ.dialogueSpeakerId === sZ)))).map((ZZ => this.conversation(ZZ))).reverse()
        }
      }
      conversation(ZZ) {
        let fZ = null;
        return {
          questId: ZZ.dialogueQuestId,
          questName: this.translate(ZZ.dialogueQuestNameKey),
          completed: ZZ.dialogueQuestCompleted,
          lines: ZZ.dialogueLines.map(((ZZ, QZ) => {
            var aZ;
            const sZ = ZZ.dialogueSpeakerId === fZ || null === (aZ = this.speakers.get(ZZ.dialogueSpeakerId)) || void 0 === aZ ? void 0 : aZ.dialogueSpeakerStyling;
            return fZ = ZZ.dialogueSpeakerId, {
              key: QZ,
              display: {
                line: {
                  translationKey: ZZ.dialogueLineKey,
                  params: this.params(ZZ.dialogueLineParams)
                },
                speakerName: sZ,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ZZ) {
        if (void 0 !== ZZ) return Object.fromEntries(Object.entries(ZZ).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return [fZ, "string" === typeof QZ ? QZ : this.translate(QZ.translationKey)]
        })))
      }
    }
    var ma = QZ(450),
      la = QZ(1573),
      xa = QZ(116);
    const wa = "skyblockAutographsView";

    function ja(ZZ) {
      const fZ = ma.i[ZZ];
      return {
        label: fZ.chatTag.map((ZZ => ZZ.str)).join(""),
        icon: fZ.icon,
        colour: fZ.mainRGB
      }
    }
    class Ba extends NZ {
      constructor(ZZ) {
        let fZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = fZ, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      zC(ZZ) {
        this.signatures = ZZ.autographSignatures, ZZ.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = fZ, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ZZ;
        const fZ = null !== (ZZ = this.signatures) && void 0 !== ZZ ? ZZ : [],
          QZ = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          aZ = [...fZ].sort(((ZZ, fZ) => Number(null !== fZ.autographRank) - Number(null !== ZZ.autographRank) || fZ.autographSignedAtMs - ZZ.autographSignedAtMs)).map((ZZ => ({
            key: `${ZZ.autographSignedAtMs}|${ZZ.autographSignerName}`,
            name: (0, la.e)(ZZ.autographSignerName, !xa.featureFlags.canSeeRealPlayerNames),
            rank: null === ZZ.autographRank ? null : ja(ZZ.autographRank),
            signedOn: QZ.format(ZZ.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: aZ,
          total: aZ.length,
          rankTotal: aZ.filter((ZZ => null !== ZZ.rank)).length
        }
      }
    }
    const Zs = "skyblockHudView",
      fs = () => {},
      Qs = {
        getItem: () => null,
        setItem: fs,
        removeItem: fs
      };
    class as {
      constructor(ZZ) {
        let {
          translate: fZ,
          translateWithIcons: QZ,
          setMenuOpen: aZ = fs,
          dismissMenu: sZ = () => {
            aZ(!1)
          },
          publishSkills: GZ = fs,
          publishQuests: pZ = fs,
          publishQuestNotification: yZ = fs,
          publishDungeons: rZ = fs,
          publishCollections: NZ = fs,
          publishMap: gZ = fs,
          publishHud: CZ = fs,
          publishPortalTransit: KZ = fs,
          publishDailyReward: vZ = fs,
          publishMailbox: uZ = fs,
          publishQuestGraph: qZ = fs,
          publishForge: zZ = fs,
          publishSmuggler: hZ = fs,
          publishKeepersChair: oZ = fs,
          publishReachLog: nZ = fs,
          publishLampLight: JZ = fs,
          publishMagmaward: bZ = fs,
          publishGlowtide: AZ = fs,
          publishGlowMeter: WZ = fs,
          publishHushWait: SZ = fs,
          publishPassage: LZ = fs,
          publishTideCharts: eZ = fs,
          publishRegulars: MZ = fs,
          publishHiddenWaters: XZ = fs,
          publishDialogue: dZ = fs,
          publishAutographs: EZ = fs,
          isLoadingScreenUp: tZ = () => !1,
          onDailyRewardCoinLanded: iZ = fs,
          onDailyRewardStarted: HZ = fs,
          onDailyRewardFinished: PZ = fs,
          onDailyRewardItemLanded: UZ = fs,
          onMailboxStarted: kZ = fs,
          journeyStorage: VZ = Qs,
          requestTracking: DZ = fs,
          requestTravel: YZ = fs,
          requestDungeonEnter: OZ = fs,
          requestQuestJump: FZ = fs,
          requestQuestArrive: TZ = fs,
          requestForge: RZ = fs,
          requestSmuggle: mZ = fs,
          requestKeepersChairAim: lZ = fs,
          requestReachLogOpen: xZ = fs,
          requestLampLight: wZ = fs,
          requestDialogue: jZ = fs
        } = ZZ;
        this.navigation = void 0, this.map = void 0, this.compass = new cZ, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ZZ => ZZ, this.close = () => {
          for (const ZZ of this.panels) ZZ.close()
        }, this.setMenuOpen = aZ, this.publishHud = CZ, this.portalTransit = new AQ(KZ, VZ), this.magmaward = new ca(bZ), this.glowtide = new Aa(AZ), this.glowMeter = new Sa(WZ), this.hushWait = new ea(SZ), this.dailyReward = new LQ(vZ, (() => tZ() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ZZ => {
          this.quests.setNotificationsHeld(ZZ)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), iZ, HZ, PZ, UZ);
        const BZ = ZZ => {
          this.panels.some((ZZ => ZZ.isOpen())) || (ZZ ? sZ() : this.setMenuOpen(!1))
        };
        this.skills = new Tf(GZ, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), fZ, void 0, void 0, BZ), this.quests = new wf(pZ, DZ, fZ, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, BZ, yZ), this.dungeons = new ZQ(rZ, fZ, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, BZ, OZ), this.collections = new JQ(NZ, fZ, (() => {
          this.beforePanelOpen(this.collections)
        }), BZ), this.map = new IZ(gZ, YZ, fZ, (() => {
          this.beforePanelOpen(this.map)
        }), BZ), this.questGraph = new PQ(qZ, fZ, (() => {
          this.beforePanelOpen(this.questGraph)
        }), BZ, FZ, TZ, VZ), this.forge = new Qa(zZ, fZ, (() => {
          this.beforePanelOpen(this.forge)
        }), BZ, RZ), this.smuggler = new Ga(hZ, fZ, (() => {
          this.beforePanelOpen(this.smuggler)
        }), BZ, mZ), this.lampLight = new na(JZ, fZ, wZ), this.keepersChair = new Ca(oZ, fZ, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ZZ => {
          this.lampLight.onChairClosed(), BZ(ZZ)
        }), lZ), this.reachLog = new ha(nZ, fZ, (() => {
          this.beforePanelOpen(this.reachLog)
        }), BZ, xZ), this.passage = new ga(LZ, fZ, (() => {
          this.beforePanelOpen(this.passage)
        }), BZ), this.tideCharts = new Pa(eZ, fZ, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), BZ), this.regulars = new Ya(MZ, fZ, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ZZ => {
          this.regulars.takeReturnToReachLog() && !ZZ && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), BZ(ZZ)
        })), this.hiddenWaters = new Fa(XZ), this.dialogue = new Ra(dZ, fZ, (() => {
          this.beforePanelOpen(this.dialogue)
        }), BZ, jZ), this.autographs = new Ba(EZ, (() => {
          this.beforePanelOpen(this.autographs)
        }), BZ), this.mailbox = new dQ(uZ, (() => tZ() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), kZ), this.quests.translateWithIcons = null !== QZ && void 0 !== QZ ? QZ : null, this.skills.onLevelUp = ZZ => {
          this.quests.notify(ZZ)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Of(this.map, this.quests, this.compass, fZ)
      }
      getHudSnapshot() {
        const ZZ = this.hudSnapshot,
          fZ = this.dailyReward.getHeldCoins();
        return null === ZZ || fZ <= 0 || !("hudPurseCoins" in ZZ) ? ZZ : {
          ...ZZ,
          hudPurseCoins: Math.max(0, ZZ.hudPurseCoins - fZ)
        }
      }
      receiveHud(ZZ) {
        this.hudSnapshot = ZZ, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ZZ) {
        this.setMenuOpen(!0);
        const fZ = ZZ === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ZZ;
        for (const QZ of this.panels) QZ === ZZ || fZ && QZ === this.reachLog || QZ.close();
        this.openingPanel = null
      }
      setTranslator(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fZ => this.resolveItemName(fZ, ZZ);
        this.quests.translateWithIcons = null !== QZ && void 0 !== QZ ? QZ : null, this.navigation.setTranslator(ZZ, fZ), this.lampLight.setTranslator(ZZ, fZ), this.mailbox.setItemName(aZ);
        for (const sZ of this.panels) sZ.setTranslator(ZZ, fZ, aZ)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ZZ of this.panels) ZZ.dispose()
      }
    }
    var ss = QZ(1360),
      Gs = QZ.n(ss),
      ps = QZ(20),
      ys = QZ(42900),
      rs = QZ(6829),
      Ns = QZ(2820),
      gs = QZ(2593),
      Is = QZ(10445),
      Cs = QZ(1509),
      Ks = QZ(1900),
      vs = QZ(1395);

    function us(ZZ) {
      let {
        controller: fZ,
        minimap: QZ,
        children: aZ
      } = ZZ;
      const sZ = (0, Ks.k)(Zs, fZ.getHudSnapshot()),
        [GZ, pZ] = (0, AZ.useState)(fZ.skills.getSnapshot().overallLevel);
      (0, Ks.i)(Ff, (ZZ => {
        pZ(ZZ.overallLevel)
      }));
      const yZ = (0, AZ.useRef)(null);
      (0, Ks.i)(SQ, (ZZ => {
        ! function(ZZ, fZ) {
          if (null === ZZ || "function" !== typeof ZZ.animate) return;
          const QZ = fZ ? 1.35 : 1.15;
          ZZ.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${QZ})`
          }, {
            transform: "scale(1)"
          }], {
            duration: fZ ? 320 : 160,
            easing: "ease-out"
          }), ZZ.classList.toggle("Receiving", !fZ), fZ && (ZZ.classList.remove("Shine"), ZZ.offsetWidth, ZZ.classList.add("Shine"))
        }(yZ.current, ZZ)
      }));
      const {
        t: rZ
      } = (0, Cs.J)(), {
        isTouchScreen: NZ
      } = (0, ps.p)(["isTouchScreen"]), [gZ, IZ] = (0, AZ.useState)(null);
      return (0, rs.p)(gZ, ".SkyblockRightHud"), null !== sZ || QZ ? (0, vs.jsx)(ys.e, {
        placement: "topRight",
        children: (0, vs.jsxs)("div", {
          className: Gs()("SkyblockRightHud", {
            TouchScreen: NZ
          }),
          children: [QZ, null !== sZ && (0, vs.jsxs)("div", {
            ref: IZ,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in sZ ? (0, vs.jsx)("div", {
              className: "SkyblockHudHelp",
              children: sZ.hudHelpText
            }) : (0, vs.jsxs)(vs.Fragment, {
              children: [(0, vs.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, vs.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, vs.jsx)("strong", {
                    style: {
                      color: CZ.t.cyanUiText
                    },
                    children: rZ(sZ.hudZoneNameKey)
                  }), null !== GZ && (0, vs.jsx)("span", {
                    style: {
                      color: CZ.t.goldUiText
                    },
                    children: rZ("skyblockGame:level", {
                      level: (0, Is.h)(GZ)
                    })
                  })]
                }), (0, vs.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: yZ,
                  children: [(0, vs.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, vs.jsx)(Ns.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Is.h)(sZ.hudPurseCoins)]
                })]
              }), sZ.hudClockText.length > 0 && (0, vs.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, vs.jsx)(gs.c, {
                  text: sZ.hudClockText
                })
              })]
            }), aZ, "hudZoneNameKey" in sZ && (0, vs.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var qs = QZ(66504);

    function zs(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)();
      return (0, vs.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: fZ.display.mountPlayer,
        title: QZ("skyblockGame:mapYouAreHere"),
        children: (0, vs.jsx)(qs.b, {
          icon: "player"
        })
      })
    }
    const hs = QZ(66722),
      os = Object.fromEntries(hs.keys().map((ZZ => [ZZ.replace(/^\.\/(.*)\.png$/, "$1"), hs(ZZ)])));

    function ns(ZZ, fZ) {
      var QZ;
      return null !== (QZ = os[ZZ]) && void 0 !== QZ ? QZ : os[fZ]
    }

    function cs(ZZ) {
      let {
        imageKey: fZ,
        fallbackImageKey: QZ,
        geometryKey: aZ,
        alt: sZ,
        className: GZ
      } = ZZ;
      const [pZ, yZ] = (0, AZ.useState)((() => function(ZZ, fZ) {
        return [{
          id: 0,
          imageKey: ZZ,
          geometryKey: fZ,
          phase: "shown"
        }]
      }(fZ, aZ))), rZ = function(ZZ, fZ, QZ) {
        const aZ = ZZ[ZZ.length - 1];
        if (aZ.imageKey === fZ && aZ.geometryKey === QZ) return ZZ;
        const sZ = {
          id: aZ.id + 1,
          imageKey: fZ,
          geometryKey: QZ,
          phase: "entering"
        };
        return aZ.geometryKey === QZ ? [{
          ...aZ,
          phase: "leaving"
        }, sZ] : [sZ]
      }(pZ, fZ, aZ);
      return rZ !== pZ && yZ(rZ), (0, vs.jsx)(vs.Fragment, {
        children: rZ.map((ZZ => (0, vs.jsx)("img", {
          className: Gs()("SkyblockMapTerrainImage", GZ, {
            Entering: "entering" === ZZ.phase,
            Leaving: "leaving" === ZZ.phase
          }),
          src: ns(ZZ.imageKey, QZ),
          alt: "leaving" === ZZ.phase ? "" : sZ,
          onAnimationEnd: () => {
            yZ((fZ => function(ZZ, fZ) {
              return ZZ.flatMap((ZZ => ZZ.id !== fZ ? [ZZ] : "leaving" === ZZ.phase ? [] : [{
                ...ZZ,
                phase: "shown"
              }]))
            }(fZ, ZZ.id)))
          }
        }, ZZ.id)))
      })
    }
    var bs = QZ(7453),
      As = QZ(1909);

    function Ws(ZZ) {
      if ("Tab" !== ZZ.key) return;
      const fZ = Array.from(ZZ.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        QZ = fZ.indexOf(document.activeElement);
      var aZ;
      if (ZZ.shiftKey && QZ <= 0) ZZ.preventDefault(), null === (aZ = fZ.at(-1)) || void 0 === aZ || aZ.focus();
      else if (!ZZ.shiftKey && (-1 === QZ || QZ === fZ.length - 1)) {
        var sZ;
        ZZ.preventDefault(), null === (sZ = fZ[0]) || void 0 === sZ || sZ.focus()
      }
    }

    function Ss() {
      const ZZ = (0, AZ.useRef)(null);
      return (0, AZ.useCallback)((fZ => {
        var QZ;
        fZ ? (ZZ.current = document.activeElement, fZ.focus()) : null === (QZ = ZZ.current) || void 0 === QZ || QZ.focus()
      }), [])
    }

    function Ls(ZZ) {
      let {
        percent: fZ,
        label: QZ,
        levelUpToken: aZ,
        colour: sZ
      } = ZZ;
      return (0, vs.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": QZ,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": fZ,
        "aria-valuetext": QZ,
        children: [(0, vs.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${fZ/100})`
          }
        }), null !== aZ && void 0 !== aZ && (0, vs.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": sZ
          }
        }, aZ)]
      })
    }

    function es(ZZ) {
      let {
        mount: fZ
      } = ZZ;
      return (0, vs.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: fZ,
        hidden: !0,
        children: (0, vs.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, vs.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, vs.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Ms(ZZ, fZ, QZ, aZ) {
      (0, AZ.useLayoutEffect)((() => {
        const sZ = ZZ.current;
        if (!QZ || null === fZ || void 0 === fZ || !fZ.local || !sZ) return;
        const GZ = Array.from(sZ.querySelectorAll(".SkyblockMapNode")),
          pZ = [...fZ.points, ...fZ.portals],
          yZ = () => {
            const ZZ = sZ.clientWidth,
              QZ = sZ.clientHeight,
              yZ = GZ.map(((sZ, GZ) => {
                const yZ = pZ[GZ];
                return {
                  id: yZ.id,
                  portal: GZ >= fZ.points.length,
                  x: yZ.position[0] * ZZ / 100,
                  y: yZ.position[1] * QZ / 100,
                  width: sZ.offsetWidth / aZ,
                  height: sZ.offsetHeight / aZ
                }
              })),
              rZ = new Map(pZ.map(((ZZ, fZ) => [ZZ.id, GZ[fZ]])));
            for (const fZ of function(ZZ, fZ, QZ) {
                const aZ = [],
                  sZ = [...ZZ].sort(((ZZ, fZ) => Number(fZ.portal) - Number(ZZ.portal) || ZZ.id.localeCompare(fZ.id)));
                for (const GZ of sZ) {
                  const ZZ = ZZ => Math.max(GZ.width / 2, Math.min(fZ - GZ.width / 2, ZZ)),
                    sZ = ZZ => Math.max(GZ.height / 2, Math.min(QZ - GZ.height / 2, ZZ)),
                    pZ = [ZZ(GZ.x)],
                    yZ = [sZ(GZ.y)];
                  for (const fZ of aZ) pZ.push(ZZ(fZ.x - (fZ.width + GZ.width) / 2 - 4), ZZ(fZ.x + (fZ.width + GZ.width) / 2 + 4)), yZ.push(sZ(fZ.y - (fZ.height + GZ.height) / 2 - 4), sZ(fZ.y + (fZ.height + GZ.height) / 2 + 4));
                  let rZ = {
                      ...GZ,
                      x: pZ[0],
                      y: yZ[0]
                    },
                    NZ = 1 / 0,
                    gZ = 1 / 0;
                  for (const fZ of new Set(pZ))
                    for (const ZZ of new Set(yZ)) {
                      let QZ = 0;
                      for (const pZ of aZ) QZ += Math.max(0, (GZ.width + pZ.width) / 2 + 4 - Math.abs(fZ - pZ.x)) * Math.max(0, (GZ.height + pZ.height) / 2 + 4 - Math.abs(ZZ - pZ.y));
                      const sZ = (fZ - GZ.x) ** 2 + (ZZ - GZ.y) ** 2;
                      (QZ < NZ || QZ === NZ && sZ < gZ) && (rZ = {
                        ...GZ,
                        x: fZ,
                        y: ZZ
                      }, NZ = QZ, gZ = sZ)
                    }
                  aZ.push(rZ)
                }
                return aZ
              }(yZ, ZZ, QZ)) {
              const ZZ = rZ.get(fZ.id);
              ZZ.style.left = `${fZ.x}px`, ZZ.style.top = `${fZ.y}px`
            }
          };
        yZ();
        const rZ = new ResizeObserver(yZ);
        rZ.observe(sZ);
        for (const ZZ of GZ) rZ.observe(ZZ);
        return () => {
          rZ.disconnect()
        }
      }), [ZZ, fZ, QZ, aZ])
    }
    var Xs = QZ(66498),
      ds = QZ(66484);

    function Es(ZZ) {
      var fZ, QZ, aZ, sZ;
      let {
        controller: GZ,
        navigation: pZ
      } = ZZ;
      const yZ = (0, Ks.k)(gZ, GZ.getSnapshot()),
        {
          t: rZ
        } = (0, Cs.J)(),
        NZ = Ss(),
        IZ = yZ.presentation,
        CZ = (0, AZ.useRef)(null),
        KZ = (0, AZ.useRef)(null),
        vZ = Boolean(yZ.open && (null === IZ || void 0 === IZ ? void 0 : IZ.local) && IZ.background),
        uZ = (0, Xs.e)(CZ, vZ, `${yZ.open}|${yZ.tab}|${null===IZ||void 0===IZ||null===(fZ=IZ.background)||void 0===fZ?void 0:fZ.geometryKey}`, null !== (QZ = null === IZ || void 0 === IZ || null === (aZ = IZ.background) || void 0 === aZ ? void 0 : aZ.ratio) && void 0 !== QZ ? QZ : 2);
      if (Ms(KZ, IZ, yZ.open, uZ.view.zoom), !IZ || !yZ.open) return null;
      const qZ = IZ.local ? IZ.background : null,
        zZ = {
          "--map-ratio": String(null !== (sZ = null === qZ || void 0 === qZ ? void 0 : qZ.ratio) && void 0 !== sZ ? sZ : 2),
          backgroundColor: null === qZ || void 0 === qZ ? void 0 : qZ.colour
        },
        hZ = {
          "--map-zoom": String(uZ.view.zoom),
          transform: `translate(${100*uZ.view.x}%, ${100*uZ.view.y}%) scale(${uZ.view.zoom})`
        };
      return (0, vs.jsx)(bs.e, {
        show: yZ.open,
        close: GZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: NZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, vs.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, vs.jsx)("h2", {
                id: "skyblockMapTitle",
                children: rZ("skyblockGame:map")
              }), IZ.minimap && (0, vs.jsx)("p", {
                children: IZ.minimap.caption
              })]
            }), (0, vs.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ZZ => (0, vs.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ZZ === yZ.tab ? "true" : void 0,
                className: Gs()({
                  Selected: ZZ === yZ.tab
                }),
                "aria-pressed": ZZ === yZ.tab,
                onClick: () => {
                  GZ.selectTab(ZZ)
                },
                children: rZ("local" === ZZ ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ZZ)))
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              onClick: GZ.dismiss
            })]
          }), (0, vs.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, vs.jsxs)("div", {
              ref: CZ,
              className: Gs()("SkyblockMapCanvas", {
                Local: IZ.local,
                Overview: !IZ.local,
                Zoomed: uZ.view.zoom > 1
              }),
              style: zZ,
              children: [(0, vs.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: vZ ? hZ : void 0,
                children: (0, vs.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: KZ,
                  children: [qZ && (0, vs.jsx)(cs, {
                    className: "SkyblockMapTerrain",
                    imageKey: qZ.imageKey,
                    fallbackImageKey: qZ.fallbackImageKey,
                    geometryKey: qZ.geometryKey,
                    alt: qZ.label
                  }), IZ.local && (0, vs.jsx)(es, {
                    mount: pZ.display.mountMapSearchArea
                  }), !IZ.local && (0, vs.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: IZ.connections.map((ZZ => (0, vs.jsx)("line", {
                      className: Gs()({
                        Explored: ZZ.explored
                      }),
                      x1: ZZ.start[0],
                      y1: ZZ.start[1],
                      x2: ZZ.end[0],
                      y2: ZZ.end[1]
                    }, ZZ.id)))
                  }), IZ.points.map((ZZ => {
                    const fZ = !IZ.local && ZZ.thumbnail ? os[ZZ.thumbnail] : void 0;
                    return (0, vs.jsxs)("div", {
                      className: Gs()("SkyblockMapNode", {
                        Current: ZZ.current
                      }),
                      style: {
                        left: `${ZZ.position[0]}%`,
                        top: `${ZZ.position[1]}%`
                      },
                      children: [(0, vs.jsxs)(As.d, {
                        className: Gs()("SkyblockMapPin", {
                          Unknown: !ZZ.visited,
                          Current: ZZ.current
                        }),
                        disabled: yZ.pending,
                        onClick: () => {
                          GZ.travel(ZZ.travelKind, ZZ.travelId)
                        },
                        children: [fZ && (0, vs.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: fZ,
                          alt: ""
                        }), !fZ && (0, vs.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, vs.jsx)(qs.b, {
                            icon: ZZ.icon
                          })
                        }), (0, vs.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ZZ.name
                        })]
                      }), ZZ.current && (0, vs.jsx)("span", {
                        className: Gs()("SkyblockMapHereBadge", {
                          Above: ZZ.position[1] > 50
                        }),
                        children: rZ("skyblockGame:mapYouAreHere")
                      })]
                    }, ZZ.id)
                  })), IZ.portals.map((ZZ => (0, vs.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ZZ.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ZZ.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, vs.jsxs)(As.d, {
                      className: "SkyblockMapPin",
                      disabled: yZ.pending,
                      onClick: () => {
                        GZ.travel(ZZ.travelKind, ZZ.travelId)
                      },
                      children: [(0, vs.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ZZ.colour
                        },
                        "aria-hidden": "true",
                        children: (0, vs.jsx)(qs.b, {
                          icon: ZZ.icon
                        })
                      }), (0, vs.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ZZ.name
                      })]
                    })
                  }, ZZ.id))), IZ.local && (0, vs.jsx)(zs, {
                    controller: pZ
                  })]
                })
              }), vZ && (0, vs.jsx)(ds.e, {
                zoom: uZ,
                zoomInLabel: rZ("skyblockGame:mapZoomIn"),
                zoomOutLabel: rZ("skyblockGame:mapZoomOut")
              }), (0, vs.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: yZ.feedback
              })]
            })
          }), (0, vs.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [IZ.progress && (0, vs.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, vs.jsx)("span", {
                children: IZ.progress
              }), (0, vs.jsx)(Ls, {
                percent: IZ.percent,
                label: IZ.progress
              })]
            }), IZ.noLandmarks && (0, vs.jsx)("span", {
              children: rZ("skyblockGame:mapNoLandmarks")
            }), IZ.canTravel && (0, vs.jsx)("span", {
              className: "SkyblockMapHint",
              children: rZ("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function ts(ZZ) {
      let {
        view: fZ,
        controller: QZ,
        navigation: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, Cs.J)(), {
        isTouchScreen: GZ
      } = (0, ps.p)(["isTouchScreen"]);
      return (0, vs.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": sZ("skyblockGame:mapLocal"),
        children: [GZ && (0, vs.jsx)(As.d, {
          className: "SkyblockMinimapOpen",
          onClick: QZ.showLocal,
          children: sZ("skyblockGame:map")
        }), (0, vs.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: fZ.colour
          },
          children: [(0, vs.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: aZ.display.mountTerrain,
            style: {
              width: fZ.width,
              height: fZ.height
            },
            children: [(0, vs.jsx)(cs, {
              imageKey: fZ.imageKey,
              fallbackImageKey: fZ.fallbackImageKey,
              geometryKey: fZ.geometryKey,
              alt: fZ.label
            }), (0, vs.jsx)(es, {
              mount: aZ.display.mountMinimapSearchArea
            }), fZ.markers.map((ZZ => (0, vs.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ZZ.position[0]}%`,
                top: `${ZZ.position[1]}%`,
                color: ZZ.colour
              },
              title: ZZ.name,
              children: (0, vs.jsx)(qs.b, {
                icon: ZZ.icon
              })
            }, ZZ.id)))]
          }), (0, vs.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: sZ("skyblockGame:mapYouAreHere"),
            children: (0, vs.jsx)(qs.b, {
              icon: "player"
            })
          })]
        }), (0, vs.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: fZ.caption
        })]
      })
    }

    function Hs(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      return (0, vs.jsxs)("div", {
        className: "SkyblockCompass",
        ref: fZ.display.mountCompass,
        children: [(0, vs.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, vs.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, vs.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Ps(ZZ) {
      let {
        controller: fZ,
        surface: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, Cs.J)(), sZ = (0, Ks.k)(Ff, fZ.getSnapshot()), GZ = Ss();
      return sZ.enabled ? (0, vs.jsxs)(vs.Fragment, {
        children: ["hud" === QZ && (0, vs.jsx)(ys.e, {
          placement: "statBars",
          children: sZ.hud && (0, vs.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": sZ.hud.colour
            },
            children: [(0, vs.jsx)(Ls, {
              percent: sZ.hud.skill.percent,
              label: sZ.hud.skill.xp,
              levelUpToken: sZ.hud.levelUpToken,
              colour: sZ.hud.colour
            }), (0, vs.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, vs.jsxs)("span", {
                children: [sZ.hud.skill.label, " \xb7 ", sZ.hud.skill.level]
              }), (0, vs.jsx)("span", {
                children: sZ.hud.gain
              })]
            })]
          })
        }), "hud" === QZ && (0, vs.jsx)(ys.e, {
          children: sZ.hud && (0, vs.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, vs.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, vs.jsx)("strong", {
                children: sZ.hud.skill.label
              }), (0, vs.jsx)("span", {
                children: sZ.hud.gain
              })]
            }), (0, vs.jsx)(Ls, {
              percent: sZ.hud.skill.percent,
              label: sZ.hud.skill.xp,
              levelUpToken: sZ.hud.levelUpToken,
              colour: sZ.hud.colour
            }), (0, vs.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, vs.jsx)("span", {
                children: sZ.hud.skill.level
              }), (0, vs.jsx)("span", {
                children: sZ.hud.skill.xp
              })]
            })]
          })
        }), "menu" === QZ && (0, vs.jsx)(bs.e, {
          show: sZ.open,
          close: fZ.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, vs.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: GZ,
            onKeyDown: Ws,
            children: [(0, vs.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, vs.jsxs)("div", {
                children: [(0, vs.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: aZ("skyblockGame:skills")
                }), (0, vs.jsx)("p", {
                  children: aZ("skyblockGame:skillsIntro")
                })]
              }), (0, vs.jsx)(As.h, {
                padIgnore: !0,
                onClick: fZ.dismiss
              })]
            }), (0, vs.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, vs.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: sZ.skills.map((ZZ => (0, vs.jsxs)(As.d, {
                  className: Gs()("SkyblockSkillCard", {
                    Selected: ZZ.selected
                  }),
                  ariaPressed: ZZ.selected,
                  onClick: () => {
                    fZ.select(ZZ.id)
                  },
                  children: [(0, vs.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, vs.jsx)(Ns.d, {
                      itemName: ZZ.icon,
                      amount: 0
                    })
                  }), (0, vs.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, vs.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, vs.jsx)("strong", {
                        children: ZZ.label
                      }), (0, vs.jsx)("span", {
                        children: ZZ.level
                      })]
                    }), (0, vs.jsx)(Ls, {
                      percent: ZZ.percent,
                      label: `${ZZ.label}: ${ZZ.xp}`
                    }), (0, vs.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ZZ.xp
                    })]
                  })]
                }, ZZ.id)))
              }), sZ.detail && (0, vs.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, vs.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, vs.jsx)(Ns.d, {
                    itemName: sZ.detail.icon,
                    amount: 0
                  })
                }), (0, vs.jsx)("h3", {
                  children: sZ.detail.label
                }), (0, vs.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: sZ.detail.level
                }), (0, vs.jsx)("p", {
                  children: sZ.detail.description
                }), (0, vs.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, vs.jsx)("strong", {
                    children: aZ("skyblockGame:currentBenefit")
                  }), (0, vs.jsx)("span", {
                    children: sZ.detail.benefit
                  })]
                }), (0, vs.jsx)(Ls, {
                  percent: sZ.detail.percent,
                  label: sZ.detail.xp
                }), (0, vs.jsx)("p", {
                  children: sZ.detail.xp
                }), (0, vs.jsx)("h4", {
                  children: aZ("skyblockGame:earnXp")
                }), (0, vs.jsx)("ul", {
                  children: sZ.detail.sources.map((ZZ => (0, vs.jsx)("li", {
                    children: ZZ
                  }, ZZ)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Us = QZ(1794),
      ks = QZ(8420),
      Vs = QZ(481);

    function Ds(ZZ) {
      let {
        item: fZ
      } = ZZ;
      return (0, vs.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, vs.jsx)(Ns.d, {
          itemName: fZ,
          amount: 0
        })
      })
    }

    function Ys(ZZ) {
      let {
        name: fZ,
        percent: QZ,
        progress: aZ
      } = ZZ;
      return (0, vs.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, vs.jsx)(Ls, {
          percent: QZ,
          label: `${(0,Vs.Ob)(fZ)}: ${aZ}`
        }), (0, vs.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: aZ
        })]
      })
    }

    function Os(ZZ) {
      let {
        subquests: fZ,
        showDescriptions: QZ = !1
      } = ZZ;
      return (0, vs.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: fZ.map((ZZ => {
          const fZ = QZ && "completed" === ZZ.status,
            aZ = (0, vs.jsxs)("li", {
              className: Gs()("SkyblockQuestStep", ZZ.status, {
                JustFinished: ZZ.justFinished,
                JustUnlocked: ZZ.justUnlocked
              }),
              tabIndex: fZ ? 0 : void 0,
              children: [null !== ZZ.iconItem && (0, vs.jsx)(Ds, {
                item: ZZ.iconItem
              }), null === ZZ.iconItem && (0, vs.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ZZ.status ? "\u2713" : "skipped" === ZZ.status ? "\u2212" : "\u25cb"
              }), (0, vs.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, vs.jsx)("strong", {
                  children: (0, vs.jsx)(ks.b, {
                    text: ZZ.name
                  })
                }), QZ && !fZ && (0, vs.jsx)("span", {
                  children: (0, vs.jsx)(ks.b, {
                    text: ZZ.description
                  })
                }), null !== ZZ.barPercent && (0, vs.jsx)(Ys, {
                  name: ZZ.name,
                  percent: ZZ.barPercent,
                  progress: ZZ.progress
                }), null === ZZ.barPercent && !fZ && (0, vs.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ZZ.statusLabel
                })]
              })]
            }, ZZ.id);
          return fZ ? (0, vs.jsx)(Us.h, {
            delayShow: 200,
            tooltipInner: (0, vs.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, vs.jsx)("span", {
                children: (0, vs.jsx)(ks.b, {
                  text: ZZ.description
                })
              }), (0, vs.jsx)("strong", {
                children: ZZ.statusLabel
              })]
            }),
            children: aZ
          }, ZZ.id) : aZ
        }))
      })
    }

    function Fs(ZZ) {
      let {
        quest: fZ,
        select: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, Cs.J)(), sZ = fZ.focusStep;
      return (0, vs.jsxs)(As.d, {
        className: Gs()("SkyblockQuestCard", {
          Selected: fZ.selected,
          Tracked: fZ.tracked
        }),
        onClick: () => {
          QZ(fZ.id)
        },
        children: [(0, vs.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, vs.jsx)("strong", {
            children: (0, vs.jsx)(ks.b, {
              text: fZ.name
            })
          }), fZ.tracked && (0, vs.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: aZ("skyblockGame:currentQuest")
          })]
        }), sZ && (0, vs.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== sZ.iconItem && (0, vs.jsx)(Ds, {
            item: sZ.iconItem
          }), (0, vs.jsx)(Ys, {
            name: sZ.name,
            percent: sZ.barPercent,
            progress: sZ.progress
          })]
        }), (0, vs.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: fZ.progress
        })]
      })
    }

    function Ts(ZZ) {
      let {
        controller: fZ,
        surface: QZ
      } = ZZ;
      const aZ = (0, Ks.k)(lf, fZ.getSnapshot()),
        {
          t: sZ
        } = (0, Cs.J)(),
        GZ = Ss();
      return aZ.enabled ? (0, vs.jsxs)(vs.Fragment, {
        children: ["hud" === QZ && (0, vs.jsx)(vs.Fragment, {
          children: aZ.tracked && (0, vs.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: mf,
            children: (0, vs.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [aZ.trackedStepPulse > 0 && (0, vs.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, aZ.trackedStepPulse), (0, vs.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: sZ("skyblockGame:currentQuest")
              }), (0, vs.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, vs.jsx)("strong", {
                  children: (0, vs.jsx)(ks.b, {
                    text: aZ.tracked.name
                  })
                }), null !== aZ.tracked.clock && (0, vs.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: aZ.tracked.clock
                })]
              }), (0, vs.jsx)(Os, {
                subquests: aZ.tracked.subquests
              })]
            })
          })
        }), "menu" === QZ && (0, vs.jsx)(bs.e, {
          show: aZ.open,
          close: fZ.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, vs.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: GZ,
            onKeyDown: Ws,
            children: [(0, vs.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, vs.jsx)("div", {
                children: (0, vs.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: sZ("skyblockGame:quests")
                })
              }), (0, vs.jsx)(As.h, {
                padIgnore: !0,
                onClick: fZ.dismiss
              })]
            }), (0, vs.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, vs.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, vs.jsx)("h3", {
                  children: sZ("skyblockGame:current")
                }), 0 === aZ.active.length && (0, vs.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sZ("skyblockGame:noActiveQuests")
                }), aZ.active.map((ZZ => (0, vs.jsx)(Fs, {
                  quest: ZZ,
                  select: fZ.select
                }, ZZ.id))), (0, vs.jsx)("h3", {
                  children: (0, vs.jsxs)("button", {
                    type: "button",
                    className: Gs()("SkyblockQuestSectionToggle", {
                      Expanded: aZ.completedExpanded
                    }),
                    "aria-expanded": aZ.completedExpanded,
                    onClick: fZ.toggleCompleted,
                    children: [(0, vs.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), sZ("skyblockGame:completed"), (0, vs.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: aZ.completed.length
                    })]
                  })
                }), aZ.completedExpanded && 0 === aZ.completed.length && (0, vs.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sZ("skyblockGame:noCompletedQuests")
                }), aZ.completedExpanded && aZ.completed.map((ZZ => (0, vs.jsx)(Fs, {
                  quest: ZZ,
                  select: fZ.select
                }, ZZ.id)))]
              }), aZ.detail && (0, vs.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [aZ.detail.completed && (0, vs.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: sZ("skyblockGame:completedQuest")
                }), (0, vs.jsx)("h3", {
                  children: (0, vs.jsx)(ks.b, {
                    text: aZ.detail.name
                  })
                }), (0, vs.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, vs.jsx)(ks.b, {
                    text: aZ.detail.description
                  })
                }), (0, vs.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [aZ.detail.progress, null !== aZ.detail.clock && (0, vs.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: aZ.detail.clock
                  })]
                }), (0, vs.jsx)(Os, {
                  subquests: aZ.detail.subquests,
                  showDescriptions: !0
                }), aZ.detail.tracked && (0, vs.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: aZ.detail.trackLabel
                }), !aZ.detail.completed && !aZ.detail.tracked && (0, vs.jsx)(As.k, {
                  onClick: fZ.trackSelected,
                  disabled: !aZ.detail.canTrack,
                  children: aZ.detail.trackLabel
                }), aZ.detail.canViewDialogue && (0, vs.jsx)(As.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: fZ.viewDialogue,
                  children: sZ("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Rs = QZ(1829),
      ms = QZ(1770);

    function ls(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = ZZ => "linear" === sZ ? ZZ : {
          hG: sZ,
          point: ZZ
        },
        pZ = {};
      for (const [yZ, rZ] of aZ)
        for (const [fZ, QZ] of Object.entries(ZZ(yZ, rZ, GZ))) pZ[fZ] ??= {
          timeline: []
        }, pZ[fZ].timeline.push(QZ);
      return {
        KG: fZ,
        loop: QZ,
        uG: pZ
      }
    }
    const xs = .547,
      ws = .022,
      Bs = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ZG = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function fG(ZZ, fZ, QZ) {
      const {
        drop: aZ = 0,
        shift: sZ = 0,
        torso: GZ = 0,
        nod: pZ = 0,
        tilt: yZ = 0,
        legs: rZ = [0, 0],
        arms: NZ = 0,
        spread: gZ = 0
      } = fZ, IZ = xs * Math.cos(GZ) - ws * Math.sin(GZ), CZ = xs * Math.sin(GZ) + ws * Math.cos(GZ), KZ = QZ([0, -aZ, sZ]);
      return {
        LowerBody: {
          timeFraction: ZZ,
          position: KZ,
          rotation: QZ([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ZZ,
          position: KZ,
          rotation: QZ([GZ, 0, yZ])
        },
        HeadMesh: {
          timeFraction: ZZ,
          position: QZ([0, IZ - xs - aZ, CZ - ws + sZ]),
          rotation: QZ([GZ + pZ, 0, yZ])
        },
        LegLeftMesh: {
          timeFraction: ZZ,
          rotation: QZ([rZ[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ZZ,
          rotation: QZ([rZ[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ZZ,
          rotation: QZ([NZ, 0, gZ])
        },
        ArmRightMesh: {
          timeFraction: ZZ,
          rotation: QZ([NZ, 0, -gZ])
        }
      }
    }

    function QG(ZZ, fZ, QZ) {
      return ls(fG, ZZ, fZ, QZ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function aG(ZZ) {
      return "number" === typeof ZZ ? [ZZ, ZZ] : ZZ
    }

    function sG(ZZ, fZ, QZ) {
      const {
        rise: aZ = 0,
        shift: sZ = 0,
        torso: GZ = 0,
        twist: pZ = 0,
        tilt: yZ = 0,
        nod: rZ = 0,
        cock: NZ = 0,
        arms: gZ = 0,
        spread: IZ = 0
      } = fZ, [CZ, KZ] = aG(gZ), [vZ, uZ] = aG(IZ);
      return {
        TorsoNode: {
          timeFraction: ZZ,
          position: QZ([0, aZ, sZ]),
          rotation: QZ([GZ, pZ, yZ])
        },
        HeadMesh: {
          timeFraction: ZZ,
          rotation: QZ([rZ, 0, NZ])
        },
        ArmLeftMesh: {
          timeFraction: ZZ,
          rotation: QZ([CZ, 0, vZ])
        },
        ArmRightMesh: {
          timeFraction: ZZ,
          rotation: QZ([KZ, 0, -uZ])
        }
      }
    }
    const GG = [1.0625, -1, 0];

    function pG(ZZ) {
      return "number" === typeof ZZ ? [ZZ, ZZ] : ZZ
    }

    function yG(ZZ, fZ, QZ) {
      const {
        drop: aZ = 0,
        shift: sZ = 0,
        torso: GZ = 0,
        tilt: pZ = 0,
        nod: yZ = 0,
        cock: rZ = 0,
        legs: NZ = [0, 0],
        arms: gZ = 0,
        spread: IZ = 0
      } = fZ, [CZ, KZ] = pG(gZ), [vZ, uZ] = pG(IZ), qZ = -GZ, zZ = -pZ, [hZ, oZ, nZ] = function(ZZ, fZ) {
        const [QZ, aZ, sZ] = [-GG[0], GG[1], -GG[2]], GZ = QZ * Math.cos(fZ) - aZ * Math.sin(fZ), pZ = QZ * Math.sin(fZ) + aZ * Math.cos(fZ);
        return [GZ - QZ, -(pZ * Math.cos(ZZ) - sZ * Math.sin(ZZ) - aZ), pZ * Math.sin(ZZ) + sZ * Math.cos(ZZ) - sZ]
      }(qZ, zZ), JZ = QZ([0, -aZ, sZ]);
      return {
        TorsoNode: {
          timeFraction: ZZ,
          position: QZ([hZ, oZ - aZ, nZ + sZ]),
          rotation: QZ([qZ, 0, zZ])
        },
        HeadMesh: {
          timeFraction: ZZ,
          rotation: QZ([-yZ, 0, -rZ])
        },
        ArmLeftMesh: {
          timeFraction: ZZ,
          rotation: QZ([-CZ, 0, -vZ])
        },
        ArmRightMesh: {
          timeFraction: ZZ,
          rotation: QZ([-KZ, 0, uZ])
        },
        LegLeftMesh: {
          timeFraction: ZZ,
          position: JZ,
          rotation: QZ([-NZ[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ZZ,
          position: JZ,
          rotation: QZ([-NZ[1], 0, 0])
        }
      }
    }
    var rG = QZ(42695),
      NG = QZ(66234),
      gG = QZ(42688);

    function IG(ZZ, fZ, QZ) {
      var aZ, sZ;
      const GZ = function() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ZZ + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ZZ) * QZ
        },
        [pZ, yZ] = null !== (aZ = ZZ.legs) && void 0 !== aZ ? aZ : [0, 0],
        [rZ, NZ] = null !== (sZ = fZ.legs) && void 0 !== sZ ? sZ : [0, 0];
      return {
        drop: GZ(ZZ.drop, fZ.drop),
        shift: GZ(ZZ.shift, fZ.shift),
        torso: GZ(ZZ.torso, fZ.torso),
        nod: GZ(ZZ.nod, fZ.nod),
        tilt: GZ(ZZ.tilt, fZ.tilt),
        legs: [GZ(pZ, rZ), GZ(yZ, NZ)],
        arms: GZ(ZZ.arms, fZ.arms),
        spread: GZ(ZZ.spread, fZ.spread)
      }
    }
    const CG = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      KG = QG(4400, !0, [
        [0, CG],
        [.16, {
          ...CG,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, CG],
        [.44, {
          ...CG,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, IG(CG, Bs, .7)],
        [.66, IG(CG, Bs, .78)],
        [.74, IG(CG, ZG, .65)],
        [.86, {
          ...CG,
          drop: .14
        }],
        [1, CG]
      ], "catmull-rom-spline"),
      vG = {
        ...CG,
        drop: .14,
        torso: .3,
        spread: .4
      },
      uG = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      qG = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      zG = {
        caveGolem: KG,
        magmaGolem: QG(3600, !0, [
          [0, vG],
          [.12, {
            ...vG,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...vG,
            tilt: -.08
          }],
          [.4, {
            ...vG,
            tilt: .06,
            drop: .11
          }],
          [.52, IG(vG, Bs, .9)],
          [.62, IG(vG, ZG, .8)],
          [.7, IG(vG, ZG, .45)],
          [.78, IG(vG, ZG, .85)],
          [.9, {
            ...vG,
            drop: .17
          }],
          [1, vG]
        ], "catmull-rom-spline"),
        frostWraith: function(ZZ, fZ, QZ) {
          return ls(sG, ZZ, fZ, QZ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, uG],
          [.14, {
            ...uG,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...uG,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...uG,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...uG,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...uG,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...uG,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...uG,
            rise: .16,
            tilt: -.04
          }],
          [1, uG]
        ], "catmull-rom-spline"),
        tikiTerror: function(ZZ, fZ, QZ) {
          return ls(yG, ZZ, fZ, QZ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, qG],
          [.16, {
            ...qG,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, qG],
          [.44, {
            ...qG,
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
            ...qG,
            drop: .1
          }],
          [1, qG]
        ], "catmull-rom-spline")
      },
      hG = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      oG = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      nG = Object.fromEntries(Object.entries(zG).map((ZZ => {
        let [fZ, QZ] = ZZ;
        return [fZ, (0, gG.c)((0, rG.e)(QZ), fZ)]
      })));

    function JG(ZZ) {
      const fZ = function(ZZ) {
        var fZ;
        const QZ = (0, NG.b)(ZZ).poseRig;
        return null !== (fZ = oG[ZZ]) && void 0 !== fZ ? fZ : void 0 === QZ ? null : hG[QZ]
      }(ZZ);
      return null === fZ ? null : nG[fZ]
    }

    function cG(ZZ) {
      return {
        "--difficulty-colour": ZZ
      }
    }
    const bG = (0, AZ.lazy)((() => (0, ms.e)(QZ.e(292).then((() => QZ(68814))), (ZZ => ZZ.MobPreview))));

    function AG(ZZ) {
      var fZ, QZ, aZ;
      let {
        picker: sZ,
        controller: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, Cs.J)(), yZ = Ss(), {
        page: rZ
      } = sZ;
      return (0, vs.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: yZ,
        onKeyDown: ZZ => {
          "ArrowLeft" === ZZ.key ? (ZZ.preventDefault(), ZZ.stopPropagation(), GZ.previous()) : "ArrowRight" === ZZ.key ? (ZZ.preventDefault(), ZZ.stopPropagation(), GZ.next()) : Ws(ZZ)
        },
        style: cG(rZ.colour),
        children: [(0, vs.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, vs.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: sZ.dungeonName
          }), (0, vs.jsx)(As.h, {
            padIgnore: !0,
            onClick: GZ.dismiss
          })]
        }), (0, vs.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, vs.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, vs.jsx)(As.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !sZ.canPrevious,
              onClick: GZ.previous,
              children: (0, vs.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, vs.jsx)(Rs.d, {
                  name: "angle-up"
                })
              })
            }), (0, vs.jsxs)("div", {
              className: Gs()("SkyblockBossPickerBoss", {
                Locked: !rZ.unlocked
              }),
              children: [null !== rZ.bossMobType && (0, vs.jsx)(AZ.Suspense, {
                fallback: (0, vs.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, vs.jsx)(bG, {
                  className: "SkyblockBossPickerModel",
                  mobType: rZ.bossMobType,
                  variation: rZ.bossMobVariation,
                  animation: null !== (fZ = JG(rZ.bossMobType)) && void 0 !== fZ ? fZ : void 0
                })
              }), null === rZ.bossMobType && (0, vs.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, vs.jsx)(As.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !sZ.canNext,
              onClick: GZ.next,
              children: (0, vs.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, vs.jsx)(Rs.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, vs.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, vs.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [rZ.beaten && (0, vs.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), rZ.label]
            }), (0, vs.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (QZ = rZ.bossName) && void 0 !== QZ ? QZ : "???"
            }), (0, vs.jsxs)("span", {
              className: Gs()("SkyblockBossPickerRecord", {
                Locked: null !== rZ.lockedHint
              }),
              children: [null !== rZ.lockedHintHighlight && (0, vs.jsxs)(vs.Fragment, {
                children: [rZ.lockedHintHighlight.before, (0, vs.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: cG(rZ.lockedHintHighlight.colour),
                  children: [null !== rZ.lockedHintHighlight.icon && (0, vs.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, vs.jsx)(Ns.d, {
                      itemName: rZ.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), rZ.lockedHintHighlight.name]
                }), rZ.lockedHintHighlight.after]
              }), null === rZ.lockedHintHighlight && (null !== (aZ = rZ.lockedHint) && void 0 !== aZ ? aZ : rZ.summary)]
            })]
          }), (0, vs.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: sZ.pages.map((ZZ => (0, vs.jsx)("span", {
              className: Gs()("SkyblockBossPickerDot", {
                Current: ZZ.current,
                Locked: !ZZ.unlocked
              }),
              style: cG(ZZ.colour)
            }, ZZ.difficulty)))
          }), (0, vs.jsx)(As.o, {
            className: "SkyblockBossPickerFight",
            disabled: !rZ.unlocked,
            onClick: GZ.enter,
            children: pZ("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function WG(ZZ) {
      let {
        dungeon: fZ,
        select: QZ
      } = ZZ;
      return (0, vs.jsxs)(As.d, {
        className: Gs()("SkyblockDungeonCard", {
          Selected: fZ.selected
        }),
        onClick: () => {
          QZ(fZ.id)
        },
        children: [(0, vs.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, vs.jsx)("strong", {
            children: fZ.name
          }), (0, vs.jsx)("span", {
            children: fZ.beatenSummary
          })]
        }), (0, vs.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: fZ.difficulties.map((ZZ => (0, vs.jsxs)("span", {
            className: Gs()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ZZ.beaten
            }),
            style: cG(ZZ.colour),
            title: ZZ.summary,
            children: [ZZ.beaten && (0, vs.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ZZ.label]
          }, ZZ.difficulty)))
        })]
      })
    }

    function SG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(Bf, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)(),
        sZ = Ss();
      return QZ.enabled ? (0, vs.jsxs)(bs.e, {
        show: QZ.open,
        close: fZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [QZ.picker && (0, vs.jsx)(AG, {
          picker: QZ.picker,
          controller: fZ
        }), !QZ.picker && (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: sZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: aZ("skyblockGame:dungeons")
              }), (0, vs.jsx)("p", {
                children: aZ("skyblockGame:dungeonsIntro")
              })]
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              onClick: fZ.dismiss
            })]
          }), (0, vs.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, vs.jsx)("div", {
              className: "SkyblockDungeonList",
              children: QZ.dungeons.map((ZZ => (0, vs.jsx)(WG, {
                dungeon: ZZ,
                select: fZ.select
              }, ZZ.id)))
            }), QZ.detail && (0, vs.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, vs.jsx)("h3", {
                children: QZ.detail.name
              }), (0, vs.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: QZ.detail.difficulties.map((ZZ => (0, vs.jsxs)("li", {
                  className: Gs()("SkyblockDungeonRecord", {
                    Beaten: ZZ.beaten
                  }),
                  children: [(0, vs.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: cG(ZZ.colour),
                    children: [ZZ.beaten && (0, vs.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ZZ.label]
                  }), (0, vs.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: ZZ.summary
                  })]
                }, ZZ.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function LG(ZZ) {
      let {
        collection: fZ,
        select: QZ
      } = ZZ;
      return (0, vs.jsxs)(As.d, {
        className: Gs()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: fZ.selected,
          Locked: fZ.locked
        }),
        ariaPressed: fZ.selected,
        onClick: () => {
          QZ(fZ.id)
        },
        children: [(0, vs.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, vs.jsx)(Ns.d, {
            itemName: fZ.icon,
            amount: 0
          })
        }), (0, vs.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, vs.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, vs.jsx)("strong", {
              children: fZ.name
            }), (0, vs.jsx)("span", {
              children: fZ.tier
            })]
          }), (0, vs.jsx)(Ls, {
            percent: fZ.percent,
            label: `${fZ.name}: ${fZ.progress}`
          }), (0, vs.jsx)("span", {
            className: "SkyblockSkillXp",
            children: fZ.progress
          })]
        })]
      })
    }

    function eG(ZZ) {
      let {
        collection: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)();
      return (0, vs.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, vs.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, vs.jsx)(Ns.d, {
            itemName: fZ.icon,
            amount: 0
          })
        }), (0, vs.jsx)("h3", {
          children: fZ.name
        }), (0, vs.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: fZ.tier
        }), (0, vs.jsx)("p", {
          children: fZ.locked ? QZ("skyblockGame:collectionLocked") : fZ.count
        }), null !== fZ.nextReward && (0, vs.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, vs.jsx)("strong", {
            children: QZ("skyblockGame:collectionNextReward")
          }), (0, vs.jsx)("span", {
            children: fZ.nextReward
          })]
        }), (0, vs.jsx)(Ls, {
          percent: fZ.percent,
          label: fZ.progress
        }), (0, vs.jsx)("p", {
          children: fZ.progress
        })]
      })
    }

    function MG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(nQ, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)(),
        sZ = Ss();
      return QZ.enabled ? (0, vs.jsx)(bs.e, {
        show: QZ.open,
        close: fZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: sZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: aZ("skyblockGame:collections")
              }), (0, vs.jsxs)("p", {
                children: [aZ("skyblockGame:collectionsIntro"), " ", QZ.tiersUnlocked]
              })]
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              onClick: fZ.dismiss
            })]
          }), (0, vs.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: QZ.categories.map((ZZ => (0, vs.jsxs)(As.d, {
              className: Gs()("SkyblockCollectionCategory", {
                Selected: ZZ.selected
              }),
              ariaPressed: ZZ.selected,
              padTabSelected: ZZ.selected,
              onClick: () => {
                fZ.selectCategory(ZZ.id)
              },
              children: [(0, vs.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, vs.jsx)(Ns.d, {
                  itemName: ZZ.icon,
                  amount: 0
                })
              }), (0, vs.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, vs.jsx)("strong", {
                  children: ZZ.label
                }), (0, vs.jsx)("span", {
                  children: ZZ.tiers
                })]
              })]
            }, ZZ.id)))
          }), (0, vs.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, vs.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: QZ.collections.map((ZZ => (0, vs.jsx)(LG, {
                collection: ZZ,
                select: fZ.select
              }, ZZ.id)))
            }), QZ.detail && (0, vs.jsx)(eG, {
              collection: QZ.detail
            })]
          })]
        })
      }) : null
    }
    const XG = ["completed", "active", "available", "locked"],
      dG = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function EG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(EQ, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)(),
        sZ = Ss();
      return QZ.enabled ? (0, vs.jsx)(bs.e, {
        show: QZ.open,
        close: fZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: sZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: aZ("skyblockDevQuests:title")
              }), (0, vs.jsx)("p", {
                children: aZ("skyblockDevQuests:intro")
              })]
            }), (0, vs.jsx)(As.h, {
              onClick: fZ.dismiss
            })]
          }), (0, vs.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [XG.map((ZZ => (0, vs.jsx)("span", {
              className: Gs()("SkyblockQuestGraphLegendState", ZZ),
              children: aZ(`skyblockDevQuests:state_${ZZ}`)
            }, ZZ))), dG.map((ZZ => (0, vs.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, vs.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, vs.jsx)("line", {
                  className: Gs()("SkyblockQuestGraphEdge", ZZ),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), aZ(`skyblockDevQuests:edge_${ZZ}`)]
            }, ZZ)))]
          }), (0, vs.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, vs.jsxs)("div", {
              className: Gs()("SkyblockQuestGraphCanvas", {
                Planning: QZ.planning
              }),
              style: {
                width: QZ.width,
                height: QZ.height
              },
              children: [(0, vs.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: QZ.width,
                height: QZ.height,
                "aria-hidden": "true",
                children: [(0, vs.jsx)("defs", {
                  children: (0, vs.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, vs.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), QZ.edges.map((ZZ => (0, vs.jsx)("path", {
                  className: Gs()("SkyblockQuestGraphEdge", ZZ.kind, {
                    InPlan: ZZ.inPlan
                  }),
                  d: ZZ.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ZZ.key)))]
              }), QZ.nodes.map((ZZ => (0, vs.jsxs)("button", {
                type: "button",
                className: Gs()("SkyblockQuestGraphNode", ZZ.state, {
                  InPlan: ZZ.inPlan,
                  Hovered: ZZ.hovered
                }),
                style: {
                  left: ZZ.left,
                  top: ZZ.top,
                  width: 190,
                  height: 52
                },
                title: ZZ.id,
                onMouseEnter: () => {
                  fZ.hover(ZZ.id)
                },
                onMouseLeave: () => {
                  fZ.hover(null)
                },
                onFocus: () => {
                  fZ.hover(ZZ.id)
                },
                onBlur: () => {
                  fZ.hover(null)
                },
                onClick: () => {
                  fZ.jump(ZZ.id)
                },
                children: [(0, vs.jsx)("strong", {
                  children: ZZ.name
                }), (0, vs.jsx)("span", {
                  children: ZZ.detail
                })]
              }, ZZ.id)))]
            })
          })]
        })
      }) : null
    }
    const tG = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      iG = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${RQ}ms`,
        "--forge-duration": "2150ms"
      },
      HG = Array.from({
        length: 18
      }, ((ZZ, fZ) => ({
        "--ember-left": `${(4+92*(.618034*fZ%1)).toFixed(1)}%`,
        "--ember-size": 3 + fZ % 3 * 2 + "px",
        "--ember-drift": 14 * (fZ % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*fZ%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*fZ%8).toFixed(2)}s`
      })));

    function PG(ZZ) {
      if (ZZ.style.removeProperty("--part-size"), null === ZZ.parentElement || "wrap" === getComputedStyle(ZZ.parentElement).flexWrap) return;
      const fZ = [...ZZ.children],
        QZ = getComputedStyle(ZZ),
        aZ = parseFloat(QZ.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        sZ = (ZZ.clientHeight - parseFloat(QZ.rowGap) * (fZ.length - 1)) / fZ.length,
        GZ = fZ.map((ZZ => {
          const fZ = getComputedStyle(ZZ),
            QZ = ZZ.querySelector("h3"),
            GZ = ZZ.querySelector(".SkyblockForgeParts");
          if (null === QZ || null === GZ) return aZ;
          const pZ = sZ - parseFloat(fZ.paddingTop) - parseFloat(fZ.paddingBottom) - QZ.offsetHeight - parseFloat(getComputedStyle(QZ).marginBottom),
            yZ = parseFloat(getComputedStyle(GZ).columnGap),
            rZ = GZ.children.length;
          let NZ = 0;
          for (let aZ = 1; aZ <= rZ; aZ++) {
            const ZZ = Math.ceil(rZ / aZ);
            NZ = Math.max(NZ, Math.min((GZ.clientWidth - yZ * (aZ - 1)) / aZ, (pZ - yZ * (ZZ - 1)) / ZZ))
          }
          return NZ
        }));
      ZZ.style.setProperty("--part-size", `${Math.floor(Math.max(aZ,Math.min(...GZ)))}px`)
    }

    function UG(ZZ) {
      var fZ, QZ, aZ, sZ, GZ;
      let {
        controller: pZ
      } = ZZ;
      const yZ = (0, Ks.k)(Za, pZ.getSnapshot()),
        {
          t: rZ
        } = (0, Cs.J)(),
        NZ = Ss(),
        gZ = function() {
          const ZZ = (0, AZ.useRef)(null),
            fZ = (0, AZ.useRef)(null);
          return (0, AZ.useLayoutEffect)((() => {
            null !== ZZ.current && PG(ZZ.current)
          })), (0, AZ.useCallback)((QZ => {
            var aZ;
            null === (aZ = fZ.current) || void 0 === aZ || aZ.disconnect(), fZ.current = null, ZZ.current = QZ, null !== QZ && (fZ.current = new ResizeObserver((() => {
              PG(QZ)
            })), fZ.current.observe(QZ))
          }), [])
        }(),
        IZ = function(ZZ) {
          const fZ = (0, AZ.useRef)(null);
          return (0, AZ.useLayoutEffect)((() => {
            const ZZ = fZ.current;
            if (null !== ZZ) {
              ZZ.style.removeProperty("font-size");
              for (let fZ = 1.7; fZ > 1.1 && ZZ.scrollWidth > ZZ.clientWidth; fZ -= .1) ZZ.style.fontSize = fZ - .1 + "rem"
            }
          }), [ZZ]), (0, AZ.useCallback)((ZZ => {
            fZ.current = ZZ
          }), [])
        }(null === (fZ = yZ.preview) || void 0 === fZ ? void 0 : fZ.name),
        KZ = (0, AZ.useRef)(null),
        vZ = (0, AZ.useRef)({}),
        uZ = yZ.forging,
        qZ = null !== (QZ = null === uZ || void 0 === uZ ? void 0 : uZ.preview.tier) && void 0 !== QZ ? QZ : 0,
        zZ = null !== (aZ = null === uZ || void 0 === uZ ? void 0 : uZ.preview.named) && void 0 !== aZ && aZ,
        hZ = (0, AZ.useMemo)((() => {
          return null === uZ ? null : {
            flames: (ZZ = qZ, fZ = zZ, Array.from({
              length: 26 + 6 * ZZ + (fZ ? 20 : 0)
            }, ((ZZ, fZ) => {
              const QZ = fZ < 6,
                aZ = Math.random() * Math.PI * 2,
                sZ = QZ ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                GZ = Math.cos(aZ) * sZ,
                pZ = Math.sin(aZ) * sZ - 2 - 3 * Math.random(),
                yZ = Math.random(),
                [rZ, NZ, gZ] = QZ ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : yZ < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : yZ < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [yZ < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": rZ,
                "--x0": `${(.15*GZ).toFixed(2)}rem`,
                "--y0": `${(.15*pZ).toFixed(2)}rem`,
                "--x": `${GZ.toFixed(2)}rem`,
                "--y": `${pZ.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${NZ.toFixed(2)}rem`,
                "--duration": `${Math.round(gZ)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: xQ(qZ, zZ)
          };
          var ZZ, fZ
        }), [null === uZ || void 0 === uZ ? void 0 : uZ.id]);
      if (!yZ.enabled) return null;
      const oZ = yZ.preview,
        nZ = yZ.arriving,
        JZ = null !== nZ && !nZ.sameSword,
        cZ = null !== oZ && (0, vs.jsx)(Ns.d, {
          itemName: oZ.baseSword,
          amount: 0,
          enchantmentTier: oZ.enchantmentTier
        });
      return (0, vs.jsx)(bs.e, {
        show: yZ.open,
        close: pZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: NZ,
          onKeyDown: Ws,
          children: [(0, vs.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: HG.map(((ZZ, fZ) => (0, vs.jsx)("span", {
              style: ZZ
            }, fZ)))
          }), (0, vs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: rZ("skyblockGame:forgeTitle")
              }), (0, vs.jsx)("p", {
                children: rZ("skyblockGame:forgeIntro")
              })]
            }), (0, vs.jsx)(As.h, {
              onClick: pZ.dismiss
            })]
          }), (0, vs.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, vs.jsx)("div", {
              ref: gZ,
              className: Gs()("SkyblockForgeSlots", {
                Locked: null !== uZ
              }),
              children: yZ.slots.map((ZZ => (0, vs.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, vs.jsx)("h3", {
                  children: ZZ.label
                }), (0, vs.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ZZ.parts.map((fZ => (0, vs.jsx)("button", {
                    type: "button",
                    className: Gs()("SkyblockForgePart", {
                      Selected: fZ.selected,
                      Missing: fZ.placeholder
                    }),
                    disabled: fZ.placeholder,
                    title: fZ.placeholder ? rZ("skyblockGame:forgePickParts") : fZ.itemName,
                    "aria-pressed": fZ.selected,
                    onClick: () => {
                      pZ.select(ZZ.kind, fZ.material)
                    },
                    children: (0, vs.jsx)(Ns.d, {
                      itemName: fZ.itemName,
                      amount: fZ.owned
                    })
                  }, fZ.material)))
                })]
              }, ZZ.kind)))
            }), (0, vs.jsxs)("div", {
              className: Gs()("SkyblockForgeAnvil", {
                Named: null === oZ || void 0 === oZ ? void 0 : oZ.named
              }),
              style: {
                "--tier": null === oZ ? "transparent" : CZ.ib[oZ.enchantmentTier]
              },
              children: [(0, vs.jsxs)("div", {
                className: Gs()("SkyblockForgeAltar", {
                  Forging: null !== uZ
                }),
                style: null === uZ ? void 0 : iG,
                children: [(0, vs.jsxs)("div", {
                  className: Gs()("SkyblockForgeMount", {
                    Arrive: null !== nZ
                  }),
                  children: [null === oZ && (0, vs.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, vs.jsx)(Ns.d, {
                      itemName: yZ.unformedSword,
                      amount: 0
                    })
                  }), null !== oZ && (0, vs.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== oZ && null === uZ && (0, vs.jsx)("div", {
                    ref: KZ,
                    className: "SkyblockForgeFloat",
                    children: (0, vs.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: cZ
                    })
                  }), null !== oZ && (0, vs.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: lQ.map(((ZZ, fZ) => (0, vs.jsx)("span", {
                      className: Gs()({
                        Rune: "" !== ZZ.rune
                      }),
                      style: ZZ.style,
                      children: ZZ.rune
                    }, fZ)))
                  }), null !== uZ && null !== hZ && (0, vs.jsxs)(vs.Fragment, {
                    children: [(0, vs.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, vs.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: hZ.flames.map(((ZZ, fZ) => (0, vs.jsx)("span", {
                        style: ZZ
                      }, fZ)))
                    }), (0, vs.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: vZ.current,
                      children: (0, vs.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: cZ
                      })
                    }), (0, vs.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, vs.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (qZ >= 4 || zZ) && (0, vs.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, vs.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: hZ.sparks.map(((ZZ, fZ) => (0, vs.jsx)("span", {
                        style: ZZ
                      }, fZ)))
                    }), (0, vs.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, vs.jsx)("p", {
                  className: Gs()("SkyblockForgeStatus", null === (sZ = yZ.status) || void 0 === sZ ? void 0 : sZ.tone),
                  children: null === (GZ = yZ.status) || void 0 === GZ ? void 0 : GZ.text
                })]
              }), null === oZ && (0, vs.jsx)("p", {
                className: Gs()("SkyblockForgeName Waiting", {
                  ArriveText: JZ
                }),
                children: rZ(yZ.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== oZ && (0, vs.jsx)("h3", {
                ref: IZ,
                className: Gs()("SkyblockForgeName", {
                  ArriveText: JZ
                }),
                title: oZ.name,
                children: oZ.name
              }), (null === oZ || void 0 === oZ ? void 0 : oZ.named) && (0, vs.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: rZ("skyblockGame:forgeSecret")
              }), (0, vs.jsxs)(As.o, {
                className: "SkyblockForgeButton",
                disabled: !yZ.canForge,
                title: null === oZ ? void 0 : rZ("skyblockGame:forgeCoalOwned", {
                  owned: String(yZ.coalOwned)
                }),
                onClick: () => {
                  vZ.current = function(ZZ) {
                    const fZ = null === ZZ ? "none" : getComputedStyle(ZZ).transform,
                      QZ = new DOMMatrixReadOnly("none" === fZ ? void 0 : fZ);
                    return {
                      "--settle-y": `${QZ.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(QZ.b,QZ.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(KZ.current), BQ(), pZ.forge(!(0, tf.b)())
                },
                children: [rZ("skyblockGame:forgeButton"), null !== oZ && (0, vs.jsxs)("span", {
                  className: Gs()("SkyblockForgeCost", {
                    Short: oZ.coalShort
                  }),
                  children: [(0, vs.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, vs.jsx)(Ns.d, {
                      itemName: UQ.c,
                      amount: 0
                    })
                  }), oZ.coalCost]
                })]
              })]
            }), (0, vs.jsxs)("div", {
              className: Gs()("SkyblockForgeDetails", {
                Named: null === oZ || void 0 === oZ ? void 0 : oZ.named
              }),
              children: [(0, vs.jsx)("p", {
                className: Gs()("SkyblockForgeLore", {
                  ArriveText: JZ
                }),
                title: null === oZ || void 0 === oZ ? void 0 : oZ.lore,
                children: null === oZ || void 0 === oZ ? void 0 : oZ.lore
              }), (0, vs.jsxs)("dl", {
                className: Gs()("SkyblockForgeStats", {
                  ArriveText: JZ
                }),
                children: [null === oZ && tG.map((ZZ => (0, vs.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, vs.jsx)("dt", {
                    children: rZ(ZZ)
                  }), (0, vs.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ZZ))), null === oZ || void 0 === oZ ? void 0 : oZ.stats.map((ZZ => (0, vs.jsxs)("div", {
                  className: Gs()("SkyblockForgeStat", {
                    Better: ZZ.better
                  }),
                  children: [(0, vs.jsx)("dt", {
                    children: ZZ.label
                  }), (0, vs.jsx)("dd", {
                    children: ZZ.value
                  })]
                }, ZZ.label)))]
              }), (0, vs.jsx)("ul", {
                className: Gs()("SkyblockForgeEffects", {
                  ArriveText: JZ
                }),
                children: null === oZ || void 0 === oZ ? void 0 : oZ.effects.map((ZZ => (0, vs.jsx)("li", {
                  children: ZZ
                }, ZZ)))
              })]
            })]
          })]
        })
      })
    }
    var kG = QZ(66540);

    function VG(ZZ) {
      let {
        itemName: fZ,
        amount: QZ,
        owned: aZ
      } = ZZ;
      return (0, vs.jsxs)("span", {
        className: Gs()("SmugglerPackPrice", {
          Short: QZ > aZ
        }),
        children: [(0, vs.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, vs.jsx)(Ns.d, {
            itemName: fZ,
            amount: 0
          })
        }), (0, vs.jsx)("span", {
          children: (0, Is.h)(QZ)
        })]
      })
    }

    function DG(ZZ, fZ) {
      return fZ.justBought ? ZZ.justBought : fZ.soldOut ? ZZ.soldOut : ZZ.buy
    }

    function YG(ZZ) {
      let {
        keys: fZ,
        deal: QZ,
        pending: aZ,
        boughtCount: sZ,
        onBuy: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, Cs.J)(), yZ = function(ZZ) {
        return ZZ.prices.every((ZZ => {
          let {
            amount: fZ,
            owned: QZ
          } = ZZ;
          return fZ <= QZ
        }))
      }(QZ);
      return (0, vs.jsxs)("div", {
        className: Gs()("SmugglerPackPocket", {
          Bought: QZ.justBought,
          Unaffordable: !yZ,
          SoldOut: QZ.soldOut && !QZ.justBought
        }),
        children: [(0, vs.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, vs.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, vs.jsx)(Ns.d, {
            itemName: QZ.itemName,
            amount: 0,
            enchantmentTier: QZ.enchantmentTier
          }), QZ.amount > 1 && (0, vs.jsx)("span", {
            className: "SmugglerPackAmount",
            children: pZ(fZ.amount, {
              amount: QZ.amount
            })
          })]
        }), (0, vs.jsx)("h3", {
          children: QZ.displayName
        }), (0, vs.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, vs.jsx)("div", {
            className: "SmugglerPackPrices",
            children: QZ.prices.map((ZZ => (0, vs.jsx)(VG, {
              ...ZZ
            }, ZZ.itemName)))
          }), (0, vs.jsx)(As.d, {
            className: "SmugglerPackBuy",
            disabled: QZ.soldOut || !yZ || aZ,
            onClick: () => {
              GZ(QZ.slot)
            },
            children: pZ(DG(fZ, QZ))
          })]
        })]
      }, QZ.justBought ? sZ : 0)
    }

    function OG(ZZ) {
      let {
        keys: fZ,
        open: QZ,
        onDismiss: aZ,
        wallet: sZ,
        deals: GZ,
        rotatesAtMs: pZ,
        status: yZ,
        pending: rZ,
        boughtCount: NZ,
        onBuy: gZ,
        panelRef: IZ,
        onKeyDown: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, Cs.J)(), vZ = (0, kG.d)(fZ, pZ, QZ);
      return (0, vs.jsx)(bs.e, {
        show: QZ,
        close: aZ,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: IZ,
          onKeyDown: CZ,
          children: [(0, vs.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, vs.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, vs.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "smugglerPackTitle",
                children: KZ(fZ.title)
              }), (0, vs.jsx)("p", {
                children: KZ(fZ.intro)
              })]
            }), (0, vs.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, vs.jsx)("div", {
                className: "SmugglerPackWallet",
                children: sZ.map((ZZ => {
                  let {
                    itemName: fZ,
                    amount: QZ
                  } = ZZ;
                  return (0, vs.jsx)(VG, {
                    itemName: fZ,
                    amount: QZ,
                    owned: QZ
                  }, fZ)
                }))
              }), (0, vs.jsx)(As.h, {
                onClick: aZ
              })]
            })]
          }), (0, vs.jsx)("div", {
            className: "SmugglerPackPockets",
            children: GZ.map((ZZ => (0, vs.jsx)(YG, {
              keys: fZ,
              deal: ZZ,
              pending: rZ,
              boughtCount: NZ,
              onBuy: gZ
            }, ZZ.slot)))
          }), (0, vs.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, vs.jsx)("span", {
              className: "SmugglerPackRotates",
              children: vZ
            }), null !== yZ && (0, vs.jsx)("span", {
              className: Gs()("SmugglerPackStatus", yZ.tone),
              children: yZ.text
            })]
          })]
        })
      })
    }
    const FG = "Doom Rivet",
      TG = "Doom Crest",
      RG = {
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

    function mG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(aa, fZ.getSnapshot()),
        aZ = Ss();
      return QZ.enabled ? (0, vs.jsx)(OG, {
        keys: RG,
        open: QZ.open,
        onDismiss: fZ.dismiss,
        wallet: [{
          itemName: FG,
          amount: QZ.rivetsOwned
        }, {
          itemName: TG,
          amount: QZ.crestsOwned
        }],
        deals: QZ.deals.map((ZZ => ({
          ...ZZ,
          prices: [{
            itemName: FG,
            amount: ZZ.rivets,
            owned: QZ.rivetsOwned
          }, {
            itemName: TG,
            amount: ZZ.crests,
            owned: QZ.crestsOwned
          }].filter((ZZ => {
            let {
              amount: fZ
            } = ZZ;
            return fZ > 0
          }))
        }))),
        rotatesAtMs: QZ.rotatesAtMs,
        status: QZ.status,
        pending: QZ.pending,
        boughtCount: QZ.boughtCount,
        onBuy: fZ.buy,
        panelRef: aZ,
        onKeyDown: Ws
      }) : null
    }

    function lG(ZZ) {
      let {
        phase: fZ,
        className: QZ
      } = ZZ;
      return (0, vs.jsx)("span", {
        className: Gs()("SkyblockMoon", `Moon-${fZ}`, QZ),
        "aria-hidden": "true"
      })
    }

    function xG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(pa, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)();
      return QZ.enabled ? (0, vs.jsx)(ys.e, {
        placement: "statBars",
        children: (0, vs.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Gs()("SkyblockPassageChip", QZ.open && "Open"),
          "aria-label": aZ("skyblockGame:passageChipLabel", {
            phase: QZ.phaseName
          }),
          title: aZ("skyblockGame:passageChipLabel", {
            phase: QZ.phaseName
          }),
          onMouseDown: ZZ => {
            ZZ.preventDefault()
          },
          onClick: fZ.toggle,
          children: (0, vs.jsx)(lG, {
            phase: QZ.phase
          }, QZ.phase)
        })
      }) : null
    }

    function wG(ZZ) {
      let {
        fish: fZ
      } = ZZ;
      return (0, vs.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, vs.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, vs.jsx)(Ns.d, {
            itemName: fZ.itemName,
            amount: 0
          })
        }), (0, vs.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, vs.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: fZ.displayName
          }), (0, vs.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: fZ.where
          })]
        })]
      })
    }

    function jG(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(pa, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)(),
        sZ = Ss();
      return QZ.enabled ? (0, vs.jsx)(bs.e, {
        show: QZ.open,
        close: fZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: sZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, vs.jsx)(lG, {
              phase: QZ.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: aZ("skyblockGame:passageTitle")
              }), (0, vs.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: QZ.phaseName
              })]
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              onClick: fZ.dismiss
            })]
          }), (0, vs.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: aZ("skyblockGame:passageIntro")
          }), (0, vs.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, vs.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, vs.jsx)("h3", {
                children: aZ("skyblockGame:passageVisiting")
              }), (0, vs.jsx)("ul", {
                className: "SkyblockPassageList",
                children: QZ.visitors.map((ZZ => (0, vs.jsx)(wG, {
                  fish: ZZ
                }, ZZ.itemName)))
              })]
            }), (0, vs.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== QZ.resting && (0, vs.jsxs)(vs.Fragment, {
                children: [(0, vs.jsx)("h3", {
                  children: aZ("skyblockGame:passageResting")
                }), (0, vs.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, vs.jsx)(wG, {
                    fish: QZ.resting
                  })
                })]
              }), (0, vs.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, vs.jsx)(lG, {
                  phase: QZ.nextPhase
                }), (0, vs.jsx)("span", {
                  children: QZ.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function BG() {
      return (0, vs.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ZZ => (0, vs.jsx)("i", {
          style: {
            "--sparkle-index": ZZ
          }
        }, ZZ)))
      })
    }

    function Zp(ZZ) {
      var fZ;
      let {
        charm: QZ,
        view: aZ,
        controller: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, Cs.J)(), pZ = aZ.shop, yZ = (null === (fZ = aZ.sparkle) || void 0 === fZ ? void 0 : fZ.id) === QZ.id;
      return (0, vs.jsxs)("li", {
        className: Gs()("SkyblockLampLightCharm", QZ.owned && "Owned", QZ.socketed && "Socketed"),
        children: [yZ && (0, vs.jsx)(BG, {}, aZ.sparkle.count), (0, vs.jsx)("h4", {
          children: QZ.name
        }), (0, vs.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: QZ.effect
        }), (0, vs.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: QZ.lines.map((ZZ => (0, vs.jsxs)("li", {
            className: Gs()("SkyblockLampLightOddsLine", "better" === ZZ.tone ? "Better" : "worse" === ZZ.tone ? "Worse" : "Same"),
            children: [(0, vs.jsx)("span", {
              className: "Before",
              children: ZZ.before
            }), (0, vs.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, vs.jsx)("span", {
              className: "After",
              children: ZZ.after
            })]
          }, ZZ.label)))
        }), (0, vs.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: QZ.owned ? QZ.socketed ? (0, vs.jsxs)(vs.Fragment, {
            children: [(0, vs.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: GZ("skyblockGame:lampLightSocketed")
            }), (0, vs.jsx)(As.U, {
              disabled: !aZ.canCommand,
              ariaLabel: GZ("skyblockGame:lampLightRemoveLabel", {
                charm: QZ.name
              }),
              onClick: () => {
                sZ.socket(null)
              },
              children: GZ("skyblockGame:lampLightRemove")
            })]
          }) : (0, vs.jsx)(As.d, {
            disabled: !aZ.canCommand || !pZ.heldRod,
            ariaLabel: GZ("skyblockGame:lampLightSocketLabel", {
              charm: QZ.name
            }),
            onClick: () => {
              sZ.socket(QZ.id)
            },
            children: GZ("skyblockGame:lampLightSocket")
          }) : (0, vs.jsx)(As.d, {
            disabled: !aZ.canCommand || !QZ.affordable,
            ariaLabel: GZ("skyblockGame:lampLightBuyLabel", {
              item: QZ.name,
              cost: QZ.cost
            }),
            onClick: () => {
              sZ.buy(QZ.id)
            },
            children: QZ.cost
          })
        })]
      })
    }

    function fp(ZZ) {
      var fZ;
      let {
        tint: QZ,
        view: aZ,
        controller: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, Cs.J)();
      return (0, vs.jsxs)("li", {
        className: Gs()("SkyblockLampLightTint", QZ.wearing && "Wearing"),
        style: {
          "--tint-colour": QZ.colour
        },
        children: [(null === (fZ = aZ.sparkle) || void 0 === fZ ? void 0 : fZ.id) === QZ.id && (0, vs.jsx)(BG, {}, aZ.sparkle.count), (0, vs.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, vs.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: QZ.name
        }), QZ.wearing ? (0, vs.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: GZ("skyblockGame:lampLightWearing")
        }) : (0, vs.jsx)(As.d, {
          disabled: !aZ.canCommand || !QZ.owned && !QZ.affordable,
          ariaLabel: QZ.owned ? GZ("skyblockGame:lampLightWearLabel", {
            tint: QZ.name
          }) : GZ("skyblockGame:lampLightBuyLabel", {
            item: QZ.name,
            cost: QZ.cost
          }),
          onClick: () => {
            QZ.owned ? sZ.wearTint(QZ.id) : sZ.buy(QZ.id)
          },
          children: QZ.owned ? GZ("skyblockGame:lampLightWear") : QZ.cost
        })]
      })
    }

    function Qp(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(oa, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)(),
        sZ = QZ.shop;
      return (0, vs.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, vs.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, vs.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: QZ.balance
          }), (0, vs.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": QZ.releasing,
            className: Gs()("SkyblockLampLightSwitch", QZ.releasing && "On"),
            disabled: QZ.releasing ? "ready" !== QZ.status : !QZ.canCommand,
            onClick: () => {
              fZ.setRelease(!QZ.releasing)
            },
            children: [(0, vs.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, vs.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), aZ("skyblockGame:lampLightRelease")]
          }), (0, vs.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: aZ("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== QZ.notice && (0, vs.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: QZ.notice
        }), null !== sZ && (0, vs.jsxs)(vs.Fragment, {
          children: [(0, vs.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, vs.jsx)("h3", {
              children: aZ("skyblockGame:lampLightCharms")
            }), (0, vs.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: sZ.oddsFor
            }), (0, vs.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ZZ => (0, vs.jsx)("button", {
                type: "button",
                "aria-pressed": QZ.situation === ZZ,
                className: Gs()("SkyblockLampLightSituation", QZ.situation === ZZ && "Selected"),
                onClick: () => {
                  fZ.setSituation(ZZ)
                },
                children: aZ("open" === ZZ ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ZZ)))
            })]
          }), !sZ.heldRod && (0, vs.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: aZ("skyblockGame:lampLightHoldRod")
          }), (0, vs.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: sZ.charms.map((ZZ => (0, vs.jsx)(Zp, {
              charm: ZZ,
              view: QZ,
              controller: fZ
            }, ZZ.id)))
          }), (0, vs.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, vs.jsx)("h3", {
              children: aZ("skyblockGame:lampLightTints")
            })
          }), (0, vs.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, vs.jsxs)("li", {
              className: Gs()("SkyblockLampLightTint", "Islands", sZ.wearingIslandColours && "Wearing"),
              children: [(0, vs.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, vs.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: aZ("skyblockGame:lampLightIslandColours")
              }), sZ.wearingIslandColours ? (0, vs.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: aZ("skyblockGame:lampLightWearing")
              }) : (0, vs.jsx)(As.d, {
                disabled: !QZ.canCommand,
                ariaLabel: aZ("skyblockGame:lampLightWearLabel", {
                  tint: aZ("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  fZ.wearTint(null)
                },
                children: aZ("skyblockGame:lampLightWear")
              })]
            }), sZ.tints.map((ZZ => (0, vs.jsx)(fp, {
              tint: ZZ,
              view: QZ,
              controller: fZ
            }, ZZ.id)))]
          })]
        })]
      })
    }

    function ap(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(oa, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)();
      return QZ.releasing ? (0, vs.jsx)(ys.e, {
        children: (0, vs.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            fZ.setRelease(!1)
          },
          children: [(0, vs.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, vs.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [aZ("skyblockGame:lampLightReleasing"), " \xb7 ", QZ.balance]
          }), (0, vs.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: aZ("skyblockGame:lampLightKeepCatches")
          }), null !== QZ.gained && (0, vs.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: QZ.gained.text
          }, QZ.gained.count)]
        })
      }) : null
    }

    function sp(ZZ) {
      let {
        island: fZ,
        view: QZ,
        aim: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, Cs.J)(), GZ = fZ.featuredFish;
      return (0, vs.jsxs)("li", {
        className: Gs()("SkyblockKeepersChairIsland", `Island-${fZ.id}`, fZ.favoured && "Aimed", !fZ.relit && "Dark"),
        children: [(0, vs.jsx)("h3", {
          children: fZ.name
        }), fZ.relit && null !== GZ ? (0, vs.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, vs.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: sZ("skyblockGame:keepersChairTideNotice")
          }), (0, vs.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, vs.jsx)(Ns.d, {
              itemName: GZ.itemName,
              amount: 0
            })
          }), (0, vs.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: GZ.displayName
          })]
        }) : (0, vs.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, vs.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: sZ("skyblockGame:keepersChairDark")
          })
        }), fZ.relit && (fZ.favoured ? (0, vs.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: sZ("skyblockGame:keepersChairAimed")
        }) : (0, vs.jsx)(As.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !QZ.canAim,
          ariaLabel: sZ("skyblockGame:keepersChairAimLabel", {
            island: fZ.name
          }),
          onClick: () => {
            aZ(fZ.id)
          },
          children: sZ("skyblockGame:keepersChairAim")
        }))]
      }, fZ.favoured ? QZ.aimedCount : 0)
    }

    function Gp(ZZ) {
      let {
        controller: fZ,
        lampLight: QZ
      } = ZZ;
      const aZ = (0, Ks.k)(Ia, fZ.getSnapshot()),
        sZ = (0, Ks.k)(oa, QZ.getSnapshot()),
        [GZ, pZ] = (0, AZ.useState)("lamp"),
        {
          t: yZ
        } = (0, Cs.J)(),
        rZ = Ss();
      if (!aZ.enabled) return null;
      const NZ = "light" === GZ && sZ.enabled;
      return (0, vs.jsx)(bs.e, {
        show: aZ.open,
        close: fZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: Gs()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", NZ && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: rZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: yZ("skyblockGame:keepersChairTitle")
              }), (0, vs.jsx)("p", {
                children: yZ(NZ ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              ariaLabel: yZ("skyblockGame:keepersChairClose"),
              onClick: fZ.dismiss
            })]
          }), sZ.enabled && (0, vs.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ZZ => (0, vs.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ZZ === NZ,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ZZ === NZ ? "true" : void 0,
              className: Gs()("SkyblockKeepersChairTab", "light" === ZZ === NZ && "Selected"),
              onClick: () => {
                pZ(ZZ)
              },
              children: [yZ("lamp" === ZZ ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ZZ && (0, vs.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: sZ.balance
              })]
            }, ZZ)))
          }), (0, vs.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: NZ ? (0, vs.jsx)(Qp, {
              controller: QZ
            }) : (0, vs.jsx)(pp, {
              view: aZ,
              controller: fZ
            })
          })]
        })
      })
    }

    function pp(ZZ) {
      let {
        view: fZ,
        controller: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, Cs.J)();
      return (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: fZ.islands.map((ZZ => (0, vs.jsx)(sp, {
            island: ZZ,
            view: fZ,
            aim: QZ.aim
          }, ZZ.id)))
        }), null !== fZ.almanac && (0, vs.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, vs.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: aZ("skyblockGame:passageTitle")
          }), (0, vs.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, vs.jsx)(lG, {
              phase: fZ.almanac.phase
            }), fZ.almanac.phaseName]
          }), (0, vs.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, vs.jsx)(lG, {
              phase: fZ.almanac.nextPhase
            }), fZ.almanac.next]
          })]
        }), (0, vs.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, vs.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: aZ("skyblockGame:keepersChairFavour")
          }), fZ.aimed && (0, vs.jsx)(As.U, {
            className: "SkyblockKeepersChairRest",
            disabled: !fZ.canAim,
            onClick: () => {
              QZ.aim(null)
            },
            children: aZ("skyblockGame:keepersChairRest")
          })]
        }), null !== fZ.status && (0, vs.jsx)("p", {
          className: Gs()("SkyblockKeepersChairStatus", "refused" === fZ.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: fZ.status.text
        })]
      })
    }

    function yp(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)(), aZ = (0, Ks.k)(Ka, fZ.getSnapshot());
      if (!aZ.enabled) return null;
      const sZ = aZ.freshCount > 0 ? QZ("skyblockGame:reachLogOpenNews", {
        count: aZ.freshCount
      }) : QZ("skyblockGame:reachLogOpen");
      return (0, vs.jsx)(ys.e, {
        placement: "statBars",
        children: (0, vs.jsxs)("button", {
          type: "button",
          className: Gs()("SkyblockReachLogButton", aZ.freshCount > 0 && "HasNews", aZ.pending && "Pending"),
          "aria-label": sZ,
          title: sZ,
          onClick: fZ.ask,
          children: [aZ.news && (0, vs.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${aZ.newsToken}`), (0, vs.jsx)("span", {
            className: Gs()("SkyblockReachLogIcon", aZ.news && "Jump"),
            "aria-hidden": "true",
            children: (0, vs.jsx)(Ns.d, {
              itemName: ua,
              amount: 0
            })
          }, `icon:${aZ.newsToken}`), aZ.freshCount > 0 && (0, vs.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: aZ.freshCount
          })]
        })
      })
    }

    function rp(ZZ) {
      let {
        gift: fZ
      } = ZZ;
      return (0, vs.jsx)("li", {
        className: Gs()("SkyblockRegularsGift", fZ.given && "Given"),
        children: fZ.text
      })
    }

    function Np(ZZ) {
      let {
        regular: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)();
      return (0, vs.jsxs)("li", {
        className: Gs()("SkyblockRegularsCard", fZ.tagged ? "Tagged" : "Untagged", fZ.resting && "Resting"),
        children: [(0, vs.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, vs.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: fZ.fishName,
            children: (0, vs.jsx)(Ns.d, {
              itemName: fZ.itemName,
              amount: 0
            })
          }), (0, vs.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, vs.jsx)("h3", {
              children: fZ.name
            }), (0, vs.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: fZ.fishName
            })]
          })]
        }), (0, vs.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: fZ.line
        }), (0, vs.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, vs.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: fZ.size
          }), fZ.tagged && (0, vs.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: fZ.resting ? QZ("skyblockGame:regularsResting") : fZ.meetings
          })]
        }), (0, vs.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: fZ.chance
        }), (0, vs.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: fZ.gifts.map((ZZ => (0, vs.jsx)(rp, {
            gift: ZZ
          }, ZZ.text)))
        }), fZ.history.length > 0 && (0, vs.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: fZ.history.map(((ZZ, fZ) => (0, vs.jsx)("li", {
            children: ZZ
          }, fZ)))
        })]
      })
    }

    function gp(ZZ) {
      let {
        controller: fZ,
        island: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, Cs.J)(), sZ = (0, Ks.k)(Ua, fZ.getSnapshot()), GZ = sZ.islands.find((ZZ => ZZ.id === QZ));
      if (!sZ.enabled || void 0 === GZ) return null;
      const pZ = aZ("skyblockGame:regularsOpen");
      return (0, vs.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": pZ,
        title: pZ,
        onClick: () => {
          fZ.openIsland(QZ)
        },
        children: [(0, vs.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: aZ("skyblockGame:regularsTitle")
        }), GZ.regulars.map((ZZ => (0, vs.jsx)("span", {
          className: Gs()("SkyblockRegularsStripIcon", ZZ.tagged && "Tagged"),
          title: ZZ.name,
          children: (0, vs.jsx)(Ns.d, {
            itemName: ZZ.itemName,
            amount: 0
          })
        }, ZZ.id)))]
      })
    }

    function Ip(ZZ) {
      var fZ;
      let {
        controller: QZ
      } = ZZ;
      const aZ = (0, Ks.k)(Ua, QZ.getSnapshot()),
        {
          t: sZ
        } = (0, Cs.J)(),
        GZ = Ss();
      if (!aZ.enabled) return null;
      const pZ = null !== (fZ = aZ.islands.find((ZZ => ZZ.id === aZ.selected))) && void 0 !== fZ ? fZ : null;
      return (0, vs.jsx)(bs.e, {
        show: aZ.open,
        close: QZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: GZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: sZ("skyblockGame:regularsTitle")
              }), (0, vs.jsx)("p", {
                children: sZ("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              onClick: QZ.dismiss
            })]
          }), (0, vs.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: aZ.islands.map((ZZ => {
              const fZ = ZZ.id === aZ.selected;
              return (0, vs.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": fZ,
                "data-pad-tab": !0,
                "data-pad-selected": fZ ? "true" : void 0,
                className: Gs()("SkyblockReachLogTab", `Island-${ZZ.id}`, fZ && "Selected", ZZ.charm.given && "GoldPage"),
                onClick: () => {
                  QZ.selectIsland(ZZ.id)
                },
                children: (0, vs.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ZZ.name
                })
              }, ZZ.id)
            }))
          }), (0, vs.jsxs)("div", {
            className: Gs()("SkyblockRegularsPage", null !== pZ && `Island-${pZ.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, vs.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: sZ("skyblockGame:regularsHow")
            }), null !== pZ && (0, vs.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: pZ.regulars.map((ZZ => (0, vs.jsx)(Np, {
                regular: ZZ
              }, ZZ.id)))
            })]
          }), null !== pZ && (0, vs.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, vs.jsx)("span", {
              className: Gs()("SkyblockRegularsCharm", pZ.charm.given && "Given"),
              children: pZ.charm.text
            })
          })]
        })
      })
    }
    const Cp = [{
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
      Kp = Array.from({
        length: 6
      }, ((ZZ, fZ) => ({
        "--x": `${(88*(.618034*fZ%1)).toFixed(1)}%`,
        "--y": `${(10+37*fZ%70).toFixed(1)}%`,
        "--size": 7 + fZ % 3 * 3 + "rem",
        "--drift-x": 3 * (fZ % 3 - 1) + "rem",
        "--drift-y": 2 * (fZ % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + fZ % 4 * 3 + "s",
        "--delay": 2.5 * -fZ + "s"
      }))),
      vp = Array.from({
        length: 14
      }, ((ZZ, fZ) => ({
        "--left": `${(3+94*((.618034*fZ+.3)%1)).toFixed(1)}%`,
        "--size": 4 + fZ % 4 * 2 + "px",
        "--sway": fZ % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*fZ%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*fZ%12).toFixed(2)}s`
      }))),
      qp = (0, AZ.memo)((function(ZZ) {
        let {
          island: fZ
        } = ZZ;
        return (0, vs.jsxs)("div", {
          className: Gs()("SkyblockReachLogDepths", null !== fZ && `Island-${fZ}`),
          "aria-hidden": "true",
          children: [Cp.map(((ZZ, fZ) => (0, vs.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ZZ
          }, `shaft${fZ}`))), Kp.map(((ZZ, fZ) => (0, vs.jsx)("span", {
            className: Gs()("SkyblockReachLogMote", fZ % 2 === 1 && "Violet"),
            style: ZZ
          }, `mote${fZ}`))), vp.map(((ZZ, fZ) => (0, vs.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ZZ
          }, `bubble${fZ}`)))]
        })
      })),
      zp = 100;

    function hp(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)();
      if (null === fZ || 0 === fZ.total) return null;
      const aZ = zp * fZ.aspect,
        sZ = QZ("skyblockGame:hiddenWatersCount", {
          found: fZ.found,
          total: fZ.total
        });
      return (0, vs.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${QZ("skyblockGame:hiddenWatersTitle")}: ${sZ}`,
        children: [(0, vs.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${aZ}`,
          "aria-hidden": "true",
          children: [fZ.islands.map(((ZZ, fZ) => (0, vs.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ZZ.left + ZZ.width / 2) * zp,
            cy: (ZZ.top + ZZ.height / 2) * aZ,
            rx: ZZ.width / 2 * zp,
            ry: ZZ.height / 2 * aZ
          }, fZ))), fZ.pins.map(((ZZ, fZ) => (0, vs.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ZZ.left * zp,
            cy: ZZ.top * aZ,
            r: 13
          }, fZ)))]
        }), (0, vs.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, vs.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: QZ("skyblockGame:hiddenWatersTitle")
          }), (0, vs.jsx)("span", {
            className: fZ.found === fZ.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: sZ
          })]
        })]
      })
    }

    function op(ZZ) {
      let {
        view: fZ,
        island: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, Cs.J)(), sZ = null === fZ || void 0 === fZ ? void 0 : fZ.glimpses.get(QZ);
      return void 0 === sZ || 0 === sZ.length ? null : (0, vs.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, vs.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: aZ("skyblockGame:hiddenWatersGlimpsed")
        }), (0, vs.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: sZ.map((ZZ => (0, vs.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, vs.jsx)(Ns.d, {
              itemName: ZZ,
              amount: 0
            })
          }, ZZ)))
        })]
      })
    }
    const np = ["Bronze", "Silver", "Gold"],
      Jp = [{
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
      cp = Jp.slice(0, 2);

    function bp(ZZ) {
      return ZZ ? Jp : cp
    }

    function Ap(ZZ) {
      let {
        fish: fZ,
        letGoShown: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, Cs.J)();
      return (0, vs.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [np.map(((ZZ, QZ) => {
          const sZ = QZ < fZ.marks;
          return (0, vs.jsx)("span", {
            className: Gs()("SkyblockReachLogPip", ZZ, sZ && "Earned", sZ && fZ.fresh && QZ === fZ.marks - 1 && "Newest"),
            title: aZ(va[QZ])
          }, ZZ)
        })), (0, vs.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), bp(QZ).map(((ZZ, QZ) => (0, vs.jsx)("span", {
          className: Gs()("SkyblockReachLogRibbon", ZZ.className, !0 === fZ.ribbons[QZ] && "Earned"),
          title: aZ(ZZ.titleKey)
        }, ZZ.className)))]
      })
    }

    function Wp(ZZ) {
      let {
        letGoShown: fZ,
        haloShown: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, Cs.J)();
      return (0, vs.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, vs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: aZ("skyblockGame:reachLogMarks"),
          children: [(0, vs.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), aZ("skyblockGame:reachLogLegendMarks")]
        }), bp(fZ).map((ZZ => (0, vs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: aZ(ZZ.titleKey),
          children: [(0, vs.jsx)("span", {
            className: Gs()("SkyblockReachLogRibbon", ZZ.className, "Earned")
          }), aZ(ZZ.legendKey)]
        }, ZZ.className))), (0, vs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: aZ("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, vs.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), aZ("skyblockGame:reachLogLegendGlimmer")]
        }), QZ && (0, vs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: aZ("skyblockGame:reachLogHaloTitle"),
          children: [(0, vs.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), aZ("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Sp(ZZ) {
      let {
        returner: fZ
      } = ZZ;
      return (0, vs.jsxs)("div", {
        className: Gs()("SkyblockReachLogReturner", fZ.back && "Back"),
        children: [(0, vs.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, vs.jsx)(Ns.d, {
            itemName: fZ.itemName,
            amount: 0
          })
        }), (0, vs.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: fZ.line
        })]
      })
    }

    function Lp(ZZ) {
      let {
        fish: fZ,
        letGoShown: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, Cs.J)();
      return (0, vs.jsxs)("li", {
        className: Gs()("SkyblockReachLogCard", fZ.caught ? "Caught" : "Unknown", fZ.marks >= 3 && "GoldCard", fZ.fresh && "Fresh", fZ.visitor && "Visitor"),
        children: [fZ.visitor && (0, vs.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: aZ("skyblockGame:reachLogVisitor")
        }), fZ.fresh && Array.from({
          length: 4
        }, ((ZZ, fZ) => (0, vs.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, fZ))), (0, vs.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [fZ.halo && (0, vs.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: aZ("skyblockGame:reachLogHaloTitle")
          }), (0, vs.jsx)(Ns.d, {
            itemName: fZ.itemName,
            amount: 0
          }), fZ.glimmer && (0, vs.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: aZ("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, vs.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: fZ.name
        }), (0, vs.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: fZ.chance
        }), (0, vs.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: fZ.best
        }), (0, vs.jsx)(Ap, {
          fish: fZ,
          letGoShown: QZ
        })]
      })
    }

    function ep(ZZ) {
      let {
        page: fZ,
        letGoShown: QZ,
        hiddenWaters: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, Cs.J)();
      return fZ.awake ? (0, vs.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: fZ.fish.map((ZZ => (0, vs.jsx)(Lp, {
          fish: ZZ,
          letGoShown: QZ
        }, ZZ.itemName)))
      }) : (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: sZ("skyblockGame:reachLogAsleep")
        }), (0, vs.jsx)(op, {
          view: aZ,
          island: fZ.id
        })]
      })
    }

    function Mp(ZZ) {
      var fZ, QZ;
      let {
        controller: aZ,
        regulars: sZ,
        hiddenWaters: GZ
      } = ZZ;
      const pZ = (0, Ks.k)(Ka, aZ.getSnapshot()),
        yZ = function(ZZ) {
          return (0, Ks.k)(Oa, ZZ.getSnapshot())
        }(GZ),
        rZ = (0, Ks.k)(Ua, sZ.getSnapshot()),
        {
          t: NZ
        } = (0, Cs.J)(),
        gZ = Ss();
      if (!pZ.enabled) return null;
      const IZ = null !== (fZ = pZ.pages.find((ZZ => ZZ.id === pZ.selected))) && void 0 !== fZ ? fZ : null;
      return (0, vs.jsx)(bs.e, {
        show: pZ.open,
        close: aZ.dismiss,
        togglePointerLock: !1,
        className: Gs()("SkyblockSkillsOverlay", rZ.open && "SkyblockReachLogUnderLedger"),
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: gZ,
          onKeyDown: Ws,
          children: [(0, vs.jsx)(qp, {
            island: null !== (QZ = null === IZ || void 0 === IZ ? void 0 : IZ.id) && void 0 !== QZ ? QZ : null
          }), (0, vs.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: NZ("skyblockGame:reachLogTitle")
              }), (0, vs.jsx)("p", {
                children: NZ("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, vs.jsx)(hp, {
              view: yZ
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              onClick: aZ.dismiss
            })]
          }), (0, vs.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: pZ.pages.map((ZZ => {
              const fZ = ZZ.id === pZ.selected,
                QZ = ZZ.fish.some((ZZ => ZZ.fresh));
              return (0, vs.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": fZ,
                "data-pad-tab": !0,
                "data-pad-selected": fZ ? "true" : void 0,
                className: Gs()("SkyblockReachLogTab", `Island-${ZZ.id}`, fZ && "Selected", !ZZ.awake && "Asleep", ZZ.gold && "GoldPage", QZ && "HasNews"),
                onClick: () => {
                  aZ.selectPage(ZZ.id)
                },
                children: [(0, vs.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ZZ.name
                }), ZZ.awake && (0, vs.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: NZ("skyblockGame:reachLogCaughtCount", {
                    caught: ZZ.caught,
                    total: ZZ.total
                  })
                })]
              }, ZZ.id)
            }))
          }), (0, vs.jsxs)("div", {
            className: Gs()("SkyblockReachLogPage", null !== IZ && `Island-${IZ.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== IZ && (0, vs.jsx)(ep, {
              page: IZ,
              letGoShown: pZ.letGoShown,
              hiddenWaters: yZ
            }), !0 === (null === IZ || void 0 === IZ ? void 0 : IZ.awake) && null !== IZ.returner && (0, vs.jsx)(Sp, {
              returner: IZ.returner
            }), !0 === (null === IZ || void 0 === IZ ? void 0 : IZ.awake) && (0, vs.jsx)(gp, {
              controller: sZ,
              island: IZ.id
            })]
          }), (0, vs.jsx)("footer", {
            className: Gs()("SkyblockReachLogFooter", null !== IZ && `Island-${IZ.id}`, !0 === (null === IZ || void 0 === IZ ? void 0 : IZ.gold) && "GoldPage"),
            children: !0 === (null === IZ || void 0 === IZ ? void 0 : IZ.gold) ? (0, vs.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: NZ("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, vs.jsxs)(vs.Fragment, {
              children: [(0, vs.jsx)(Wp, {
                letGoShown: pZ.letGoShown,
                haloShown: !0 === (null === IZ || void 0 === IZ ? void 0 : IZ.fish.some((ZZ => ZZ.halo)))
              }), (0, vs.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: NZ("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Xp = QZ(8413);

    function dp(ZZ) {
      let {
        conversation: fZ,
        completedLabel: QZ
      } = ZZ;
      return (0, vs.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, vs.jsxs)("header", {
          children: [(0, vs.jsx)("h3", {
            children: fZ.questName
          }), fZ.completed && (0, vs.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: QZ
          })]
        }), fZ.lines.map((ZZ => (0, vs.jsx)(Xp.c, {
          display: ZZ.display
        }, ZZ.key)))]
      })
    }

    function Ep(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)(), aZ = (0, Ks.k)(Ta, fZ.getSnapshot()), sZ = Ss();
      if (!aZ.enabled) return null;
      const GZ = !aZ.loading && 0 === aZ.conversations.length;
      return (0, vs.jsx)(bs.e, {
        show: aZ.open,
        close: fZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: sZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: QZ("skyblockDialogue:title")
              }), (0, vs.jsx)("p", {
                children: QZ("skyblockDialogue:intro")
              })]
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              onClick: fZ.dismiss
            })]
          }), (0, vs.jsxs)("div", {
            className: Gs()("SkyblockDialogueBody", {
              SingleColumn: null !== aZ.questFocus || 0 === aZ.characters.length
            }),
            children: [null === aZ.questFocus && aZ.characters.length > 0 && (0, vs.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: aZ.characters.map((ZZ => (0, vs.jsx)(As.d, {
                className: Gs()("SkyblockDialogueCharacter", {
                  Selected: ZZ.selected
                }),
                onClick: () => {
                  fZ.selectCharacter(ZZ.id)
                },
                children: (0, vs.jsx)(gs.c, {
                  text: ZZ.styling
                })
              }, ZZ.id)))
            }), (0, vs.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== aZ.questFocus && (0, vs.jsx)(As.d, {
                className: "SkyblockDialogueBack",
                onClick: fZ.showCharacters,
                children: QZ("skyblockDialogue:allCharacters")
              }), aZ.loading && (0, vs.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: QZ("skyblockDialogue:loading")
              }), GZ && (0, vs.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: QZ(null === aZ.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), aZ.conversations.map((ZZ => (0, vs.jsx)(dp, {
                conversation: ZZ,
                completedLabel: aZ.completedLabel
              }, ZZ.questId)))]
            })]
          })]
        })
      })
    }

    function tp(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(wa, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)(),
        sZ = Ss();
      return QZ.enabled ? (0, vs.jsx)(bs.e, {
        show: QZ.open,
        close: fZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: sZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: aZ("skyblockGame:autographBook")
              }), (0, vs.jsx)("p", {
                children: aZ("skyblockGame:autographBookIntro")
              })]
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              onClick: fZ.dismiss
            })]
          }), (0, vs.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, vs.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, vs.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, vs.jsx)("strong", {
                  children: QZ.total
                }), (0, vs.jsx)("span", {
                  children: aZ("skyblockGame:autographTotal")
                })]
              }), (0, vs.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, vs.jsx)("strong", {
                  children: QZ.rankTotal
                }), (0, vs.jsx)("span", {
                  children: aZ("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === QZ.entries.length ? (0, vs.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: aZ("skyblockGame:autographBookEmpty")
            }) : (0, vs.jsx)("ul", {
              className: "SkyblockAutographList",
              children: QZ.entries.map((ZZ => (0, vs.jsxs)("li", {
                className: Gs()("SkyblockAutograph", {
                  Ranked: null !== ZZ.rank
                }),
                style: null === ZZ.rank ? void 0 : {
                  color: ZZ.rank.colour
                },
                children: [null !== ZZ.rank && (0, vs.jsx)(Rs.d, {
                  className: "SkyblockAutographRankIcon",
                  name: ZZ.rank.icon,
                  kit: (0, Rs.e)(ZZ.rank.icon)
                }), (0, vs.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, vs.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ZZ.name
                  }), (0, vs.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ZZ.rank && (0, vs.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ZZ.rank.label
                    }), (0, vs.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: ZZ.signedOn
                    })]
                  })]
                })]
              }, ZZ.key)))
            })]
          })]
        })
      }) : null
    }
    const ip = (0, AZ.memo)((function(ZZ) {
        let {
          controller: fZ
        } = ZZ;
        return (0, vs.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: fZ.display.mountWaypoint,
          children: [(0, vs.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, vs.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, vs.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, vs.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, vs.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, vs.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Hp = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Pp(ZZ) {
      return "next" === ZZ.phase ? "\u2192" : Hp[ZZ.kind]
    }
    const Up = (0, AZ.memo)((function(ZZ) {
      let {
        controller: fZ,
        display: QZ
      } = ZZ;
      const aZ = (0, Ks.k)(xf, fZ.getNotificationSnapshot()),
        [sZ, GZ] = (0, AZ.useState)(!1);
      return (0, Ks.i)("qteStateUpdated", (ZZ => {
        GZ(ZZ.isActive)
      })), (0, vs.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (sZ ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [aZ && (0, vs.jsxs)("div", {
          className: `SkyblockQuestNotification ${aZ.kind} ${aZ.phase}`,
          style: {
            "--quest-notification-duration": `${aZ.durationMs}ms`,
            ...aZ.accent && {
              "--quest-notification-accent": aZ.accent
            }
          },
          children: [(0, vs.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (aZ.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, vs.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Pp(aZ)
            }), aZ.iconItem && (0, vs.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, vs.jsx)(Ns.d, {
                itemName: aZ.iconItem,
                amount: 0
              })
            })]
          }), (0, vs.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, vs.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: aZ.title
            }), (0, vs.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, vs.jsx)(ks.b, {
                text: aZ.name
              })
            }), aZ.description && (0, vs.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, vs.jsx)(ks.b, {
                text: aZ.description
              })
            }), aZ.reward && (0, vs.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, vs.jsx)(ks.b, {
                text: aZ.reward
              })
            })]
          })]
        }, aZ.token), (null === aZ || void 0 === aZ ? void 0 : aZ.waypointNameKey) && (0, vs.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": aZ.waypointNameKey,
          "data-notification-token": aZ.token,
          ref: QZ.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${aZ.token}`)]
      })
    }));

    function kp(ZZ) {
      const fZ = parseInt(ZZ.replace("#", ""), 16);
      return `${fZ>>16&255}, ${fZ>>8&255}, ${255&fZ}`
    }
    const Vp = (0, AZ.memo)((function(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)(), aZ = (0, Ks.k)(cQ, fZ.getSnapshot());
      if (!aZ) return null;
      const sZ = "arrival" === aZ.phase;
      return (0, vs.jsxs)("div", {
        className: Gs()("SkyblockPortalTransit", {
          Departure: !sZ,
          Arrival: sZ
        }),
        style: {
          "--portal-rgb": kp(aZ.colour),
          "--portal-duration": `${aZ.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, vs.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, vs.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            fZ.finishArrival(aZ.token)
          }
        }), (0, vs.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, vs.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !sZ && (0, vs.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: QZ("skyblockGame:portalTransitHeading")
          }), (0, vs.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: QZ(aZ.zoneNameKey)
          })]
        })]
      }, aZ.token)
    }));

    function Dp() {
      const ZZ = document.querySelector(".SkyblockHudCoins"),
        fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect();
      return fZ && fZ.width > 0 ? {
        x: fZ.left + Math.min(fZ.width, 24) / 2,
        y: fZ.top + fZ.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Yp(ZZ) {
      return {
        x: ZZ.left + ZZ.width / 2,
        y: ZZ.top + ZZ.height / 2
      }
    }

    function Op() {
      var ZZ;
      const fZ = null === (ZZ = document.querySelector(".HotBar")) || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect();
      return fZ && fZ.width > 0 ? Yp(fZ) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Fp(ZZ) {
      let {
        items: fZ,
        origins: QZ,
        target: aZ
      } = ZZ;
      return (0, vs.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: fZ.map(((ZZ, fZ) => {
          const sZ = QZ[fZ];
          return (0, vs.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${sZ.x}px`,
              top: `${sZ.y}px`,
              "--item-dx": aZ.x - sZ.x + "px",
              "--item-dy": aZ.y - sZ.y + "px",
              "--item-delay": 2e3 + 160 * fZ + "ms",
              "--item-flight": "700ms"
            },
            children: (0, vs.jsx)(Ns.d, {
              itemName: ZZ.dailyRewardItemName,
              amount: 0
            })
          }, ZZ.dailyRewardItemName)
        }))
      })
    }

    function Tp(ZZ, fZ) {
      const QZ = -Math.PI / 2 + 1.25 * (ZZ / (fZ - 1) * 2 - 1),
        aZ = 70 + ZZ % 3 * 22;
      return {
        x: Math.cos(QZ) * aZ,
        y: Math.sin(QZ) * aZ * .7
      }
    }

    function Rp(ZZ) {
      let {
        origin: fZ,
        target: QZ,
        count: aZ
      } = ZZ;
      const sZ = [];
      for (let GZ = 0; GZ < aZ; GZ++) {
        const ZZ = Tp(GZ, aZ);
        sZ.push((0, vs.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${fZ.x}px`,
            top: `${fZ.y}px`,
            "--coin-bx": `${ZZ.x}px`,
            "--coin-by": `${ZZ.y}px`,
            "--coin-dx": QZ.x - fZ.x + "px",
            "--coin-dy": QZ.y - fZ.y + "px",
            "--coin-delay": `${eQ(GZ,aZ)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, vs.jsx)(Ns.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, GZ))
      }
      return (0, vs.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: sZ
      })
    }

    function mp(ZZ) {
      let {
        day: fZ
      } = ZZ;
      const QZ = WZ[fZ - 1];
      return (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, vs.jsx)(Ns.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Is.h)(QZ.dailyRewardCoins)]
        }), QZ.dailyRewardItems.map((ZZ => (0, vs.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, vs.jsx)(Ns.d, {
            itemName: ZZ.dailyRewardItemName,
            amount: 0
          }), "\xd7", ZZ.dailyRewardItemAmount]
        }, ZZ.dailyRewardItemName)))]
      })
    }

    function lp(ZZ) {
      let {
        day: fZ
      } = ZZ;
      const QZ = LZ(fZ);
      return (0, vs.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: WZ.map(((ZZ, aZ) => {
          const sZ = aZ + 1;
          return (0, vs.jsxs)("li", {
            className: Gs()("SkyblockDailyRewardTile", {
              Claimed: sZ < fZ && sZ !== QZ,
              Today: sZ === fZ,
              Tomorrow: sZ === QZ,
              Jackpot: sZ === SZ
            }),
            children: [(0, vs.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: sZ
            }), (0, vs.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, vs.jsx)(Ns.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Is.h)(ZZ.dailyRewardCoins)]
            }), ZZ.dailyRewardItems.map((ZZ => (0, vs.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, vs.jsx)(Ns.d, {
                itemName: ZZ.dailyRewardItemName,
                amount: 0
              }), "\xd7", ZZ.dailyRewardItemAmount]
            }, ZZ.dailyRewardItemName)))]
          }, sZ)
        }))
      })
    }

    function xp(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)(), aZ = (0, AZ.useRef)(null), sZ = (0, AZ.useRef)(null), [GZ, pZ] = (0, AZ.useState)(null);
      (0, AZ.useLayoutEffect)((() => {
        var ZZ;
        const fZ = null === (ZZ = aZ.current) || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect();
        if (fZ) {
          var QZ, GZ;
          const ZZ = Array.from(null !== (QZ = null === (GZ = sZ.current) || void 0 === GZ ? void 0 : GZ.children) && void 0 !== QZ ? QZ : [], (ZZ => Yp(ZZ.getBoundingClientRect())));
          pZ({
            origin: Yp(fZ),
            target: Dp(),
            itemOrigins: ZZ,
            itemTarget: Op()
          })
        }
      }), []);
      const yZ = LZ(fZ.day),
        rZ = function(ZZ, fZ) {
          const [QZ, aZ] = (0, AZ.useState)((() => (0, tf.b)() ? ZZ : 0));
          return (0, AZ.useEffect)((() => {
            if ((0, tf.b)()) return;
            const QZ = performance.now();
            let sZ = 0;
            const GZ = pZ => {
              const yZ = Math.min(Math.max((pZ - QZ) / fZ, 0), 1);
              aZ(Math.round(ZZ * (1 - (1 - yZ) ** 3))), yZ < 1 && (sZ = requestAnimationFrame(GZ))
            };
            return sZ = requestAnimationFrame(GZ), () => {
              cancelAnimationFrame(sZ)
            }
          }), [ZZ, fZ]), QZ
        }(fZ.coins, 450);
      return (0, vs.jsxs)("div", {
        className: Gs()("SkyblockDailyReward", {
          Jackpot: fZ.day === SZ
        }),
        style: {
          "--daily-duration": `${fZ.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, vs.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, vs.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, vs.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, vs.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: QZ("skyblockGame:dailyRewardTitle")
            }), (0, vs.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: QZ("skyblockGame:dailyRewardDay", {
                day: String(fZ.day)
              })
            })]
          }), (0, vs.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: aZ,
            children: [(0, vs.jsx)(Ns.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, vs.jsxs)("span", {
              children: ["+", (0, Is.h)(rZ)]
            })]
          }), fZ.items.length > 0 && (0, vs.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: sZ,
            children: fZ.items.map((ZZ => (0, vs.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, vs.jsx)(Ns.d, {
                itemName: ZZ.dailyRewardItemName,
                amount: 0
              }), "\xd7", ZZ.dailyRewardItemAmount]
            }, ZZ.dailyRewardItemName)))
          }), (0, vs.jsx)(lp, {
            day: fZ.day
          }), (0, vs.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [QZ("skyblockGame:dailyRewardComeBack"), (0, vs.jsx)(mp, {
              day: yZ
            })]
          })]
        }), null !== GZ && (0, vs.jsx)(Rp, {
          origin: GZ.origin,
          target: GZ.target,
          count: fZ.flyingCoins
        }), null !== GZ && GZ.itemOrigins.length === fZ.items.length && (0, vs.jsx)(Fp, {
          items: fZ.items,
          origins: GZ.itemOrigins,
          target: GZ.itemTarget
        })]
      })
    }
    const wp = (0, AZ.memo)((function(ZZ) {
        let {
          controller: fZ
        } = ZZ;
        const QZ = (0, Ks.k)(WQ, fZ.getSnapshot());
        return QZ ? (0, vs.jsx)(xp, {
          view: QZ
        }, QZ.token) : null
      })),
      jp = "Gold Coin";

    function Bp(ZZ) {
      return 650 + 220 * ZZ
    }

    function Zy(ZZ) {
      return {
        "--letter-delay": `${Bp(ZZ)}ms`,
        "--letter-land": `${Bp(ZZ)+300}ms`
      }
    }

    function fy(ZZ) {
      let {
        letterCount: fZ
      } = ZZ;
      return (0, vs.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, vs.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, vs.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, vs.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: fZ
        }, ((ZZ, fZ) => (0, vs.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Zy(fZ),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, fZ)))]
      })
    }

    function Qy(ZZ) {
      var fZ, QZ, aZ;
      let {
        letter: sZ,
        index: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, Cs.J)(), yZ = null !== (fZ = null === (QZ = sZ.items[0]) || void 0 === QZ ? void 0 : QZ.itemName) && void 0 !== fZ ? fZ : jp;
      return (0, vs.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Zy(GZ),
        children: [(0, vs.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, vs.jsx)(Ns.d, {
            itemName: yZ,
            amount: 0
          })
        }), (0, vs.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: pZ(sZ.reasonKey, null !== (aZ = sZ.reasonParams) && void 0 !== aZ ? aZ : void 0)
        }), (0, vs.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [sZ.coins > 0 && (0, vs.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, vs.jsx)(Ns.d, {
              itemName: jp,
              amount: 0
            }), "+", (0, Is.h)(sZ.coins)]
          }), sZ.items.map(((ZZ, fZ) => (0, vs.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, vs.jsx)(Ns.d, {
              itemName: ZZ.itemName,
              amount: 0
            }), ZZ.label, " \xd7", ZZ.amount]
          }, fZ)))]
        })]
      })
    }

    function ay(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)();
      return (0, vs.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${fZ.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Bp(fZ.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, vs.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, vs.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, vs.jsx)(fy, {
              letterCount: fZ.letters.length
            }), (0, vs.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: QZ("skyblockGame:mailboxTitle")
            })]
          }), (0, vs.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: fZ.letters.map(((ZZ, fZ) => (0, vs.jsx)(Qy, {
              letter: ZZ,
              index: fZ
            }, fZ)))
          }), fZ.more > 0 && (0, vs.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: QZ("skyblockGame:mailboxMore", {
              count: String(fZ.more)
            })
          })]
        })
      })
    }
    const sy = (0, AZ.memo)((function(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(XQ, fZ.getSnapshot());
      return QZ ? (0, vs.jsx)(ay, {
        view: QZ
      }, QZ.token) : null
    }));

    function Gy(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)(), aZ = (0, Ks.k)(Ja, fZ.getSnapshot());
      if (null === aZ) return null;
      const sZ = aZ.fullSet ? "empty" === aZ.fuelState ? {
        text: QZ("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: QZ("skyblockGame:magmawardHudFullSet", {
          worn: String(aZ.wornCount)
        }),
        tone: "partial"
      };
      return (0, vs.jsx)(ys.e, {
        placement: "statBars",
        children: (0, vs.jsxs)("div", {
          className: Gs()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${aZ.fuelState}`, {
            "SkyblockMagmawardHud-partial": !aZ.fullSet,
            "SkyblockMagmawardHud-armed": aZ.fullSet && "empty" !== aZ.fuelState
          }),
          children: [null !== aZ.flare && (0, vs.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${aZ.flare}`
          }, `flare:${aZ.flareToken}`), (0, vs.jsx)("div", {
            className: Gs()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: aZ.setLit
            }),
            children: aZ.pieces.map(((ZZ, fZ) => (0, vs.jsx)("div", {
              className: Gs()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ZZ.worn,
                SkyblockMagmawardPieceJustWorn: ZZ.justWorn
              }),
              children: (0, vs.jsx)(Ns.d, {
                itemName: ZZ.itemName,
                amount: 0
              })
            }, `${fZ}:${ZZ.wornToken}`)))
          }, `pieces:${aZ.setLitToken}`), (0, vs.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, vs.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, vs.jsxs)("div", {
              className: Gs()("SkyblockMagmawardFuelCounter", aZ.pulse && `SkyblockMagmawardFuelCounter-${aZ.pulse}`),
              children: [(0, vs.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, vs.jsx)(Ns.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, vs.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: aZ.fuel
              })]
            }, `counter:${aZ.pulseToken}`), "burn" === aZ.pulse && (0, vs.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${aZ.pulseToken}`)]
          }), sZ && (0, vs.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${sZ.tone} SmallTextBold`,
            children: sZ.text
          })]
        })
      })
    }

    function py(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, Cs.J)(), sZ = (0, Ks.k)(ba, fZ.getSnapshot());
      return null === sZ ? null : (0, vs.jsx)(ys.e, {
        placement: "statBars",
        children: (0, vs.jsxs)("div", {
          className: Gs()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: sZ.inRange
          }),
          style: {
            "--glowtide-colour": sZ.colour
          },
          "aria-label": QZ("skyblockGame:glowtideChipLabel"),
          children: [(0, vs.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), sZ.inRange ? (0, vs.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: QZ("skyblockGame:glowtideChipInRange")
          }, `call:${sZ.inRangeToken}`) : (0, vs.jsxs)(vs.Fragment, {
            children: [(0, vs.jsx)("div", {
              ref: fZ.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, vs.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: QZ("skyblockGame:waypointDistance", {
                distance: JZ(sZ.distance, aZ.code)
              })
            })]
          })]
        })
      })
    }

    function yy(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)(), aZ = (0, Ks.k)(Wa, fZ.getSnapshot());
      return null === aZ ? null : (0, vs.jsx)(ys.e, {
        placement: "statBars",
        children: (0, vs.jsxs)("div", {
          className: Gs()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: aZ.full
          }),
          "aria-label": QZ("skyblockGame:glowMeterLabel", {
            fill: String(aZ.fill),
            capacity: String(aZ.capacity)
          }),
          children: [aZ.burst && (0, vs.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${aZ.burstToken}`), (0, vs.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, vs.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${aZ.ratio})`
              }
            }), aZ.gained && (0, vs.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${aZ.gainToken}`), aZ.full && Array.from({
              length: 5
            }, ((ZZ, fZ) => (0, vs.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, fZ)))]
          }), aZ.full && aZ.rares.map((ZZ => (0, vs.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, vs.jsx)(Ns.d, {
              itemName: ZZ,
              amount: 0
            })
          }, ZZ))), aZ.ready && (0, vs.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, vs.jsx)("span", {
              children: QZ("skyblockGame:glowMeterReady")
            })
          }, `ready:${aZ.fullToken}`)]
        })
      })
    }

    function ry(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, Cs.J)(), aZ = (0, Ks.k)(La, fZ.getSnapshot());
      if (null === aZ) return null;
      const sZ = "waiting" === aZ.phase,
        GZ = {
          animationDuration: `${aZ.waitMs}ms`,
          animationDelay: -aZ.elapsedMs + "ms"
        },
        pZ = sZ ? void 0 : {
          animationDuration: `${aZ.waitMs}ms`
        };
      return (0, vs.jsxs)("div", {
        className: sZ ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [sZ && (0, vs.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ZZ, fZ) => (0, vs.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, fZ))), (0, vs.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: GZ
          }), (0, vs.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, vs.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, vs.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: GZ
            })]
          }), (0, vs.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, vs.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: pZ,
          children: QZ(aZ.line)
        }, aZ.lineIndex)]
      }, aZ.token)
    }

    function Ny(ZZ) {
      let {
        chart: fZ,
        showHere: QZ,
        className: aZ
      } = ZZ;
      return (0, vs.jsx)("div", {
        className: Gs()("SkyblockTideChartGrid", aZ, null !== fZ.pictureName && "Complete"),
        "aria-hidden": "true",
        children: fZ.cells.map(((ZZ, aZ) => {
          const sZ = 0 !== (fZ.pulseCells & 1 << aZ),
            GZ = fZ.castCell === aZ;
          return (0, vs.jsx)("span", {
            className: Gs()("SkyblockTideChartCell", `Cell-${ZZ}`, sZ && "Pulse", GZ && "Cast", QZ && fZ.hereCell === aZ && "Here")
          }, `${aZ}:${sZ?`p${fZ.pulseToken}`:""}:${GZ?`c${fZ.castToken}`:""}`)
        }))
      })
    }

    function gy(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(Ma, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)(),
        sZ = QZ.chip;
      if (!QZ.enabled || null === sZ) return null;
      const GZ = aZ("skyblockGame:tideChartsChipLabel", {
        island: sZ.islandName,
        lit: String(sZ.lit),
        ink: String(sZ.ink)
      });
      return (0, vs.jsx)(ys.e, {
        placement: "statBars",
        children: (0, vs.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Gs()("SkyblockTideChartsChip", QZ.open && "Open", null !== sZ.pictureName && "Complete"),
          "aria-label": GZ,
          title: GZ,
          onMouseDown: ZZ => {
            ZZ.preventDefault()
          },
          onClick: fZ.toggle,
          children: [(0, vs.jsx)(Ny, {
            chart: sZ,
            showHere: !1,
            className: "Mini"
          }), (0, vs.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [sZ.lit, "/", sZ.ink]
          })]
        })
      })
    }

    function Iy(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      const QZ = (0, Ks.k)(Ma, fZ.getSnapshot()),
        {
          t: aZ
        } = (0, Cs.J)(),
        sZ = Ss(),
        GZ = QZ.card;
      return QZ.enabled && null !== GZ ? (0, vs.jsx)(bs.e, {
        show: QZ.open,
        close: fZ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, vs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: sZ,
          onKeyDown: Ws,
          children: [(0, vs.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, vs.jsxs)("div", {
              children: [(0, vs.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: aZ("skyblockGame:tideChartsTitle")
              }), (0, vs.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: aZ("skyblockGame:tideChartsIntro")
              })]
            }), (0, vs.jsx)(As.h, {
              padIgnore: !0,
              ariaLabel: aZ("skyblockGame:tideChartsClose"),
              onClick: fZ.dismiss
            })]
          }), QZ.tabs.length > 1 && (0, vs.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": aZ("skyblockGame:tideChartsIslands"),
            children: QZ.tabs.map((ZZ => (0, vs.jsx)("button", {
              type: "button",
              className: Gs()("SkyblockTideChartsTab", ZZ.selected && "Selected"),
              "aria-pressed": ZZ.selected,
              onClick: () => {
                fZ.cv(ZZ.island)
              },
              children: ZZ.name
            }, ZZ.island)))
          }), (0, vs.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, vs.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": GZ.gridLabel,
              children: (0, vs.jsx)(Ny, {
                chart: GZ,
                showHere: !0,
                className: "Large"
              })
            }), (0, vs.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, vs.jsx)("h3", {
                children: GZ.islandName
              }), (0, vs.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: GZ.litText
              }), null === GZ.pictureName ? (0, vs.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: aZ("skyblockGame:tideChartsPictureHidden")
              }) : (0, vs.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: aZ("skyblockGame:tideChartsPictureRevealed", {
                  picture: GZ.pictureName
                })
              }, GZ.pictureName), (0, vs.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, vs.jsxs)("li", {
                  children: [(0, vs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), aZ("skyblockGame:tideChartsLegendLit")]
                }), (0, vs.jsxs)("li", {
                  children: [(0, vs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), aZ("skyblockGame:tideChartsLegendClear")]
                }), null !== GZ.hereCell && (0, vs.jsxs)("li", {
                  children: [(0, vs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), aZ("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, vs.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, vs.jsx)("span", {
                  children: QZ.turnsText
                }), (0, vs.jsx)("span", {
                  children: QZ.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var Cy = QZ(1364);

    function Ky(ZZ) {
      var fZ;
      let {
        controller: QZ
      } = ZZ;
      const {
        selectedLanguage: aZ
      } = (0, Cs.J)(), sZ = aZ.code;
      (0, AZ.useEffect)((() => {
        QZ.setTranslator(((ZZ, fZ) => (0, Cs.C)(sZ, ZZ, fZ)), sZ, ((ZZ, fZ) => (0, Cs.z)(sZ, ZZ, fZ)))
      }), [QZ, sZ]);
      const GZ = (0, Ks.k)(gZ, QZ.map.getSnapshot()),
        pZ = null !== (0, Cy.u)();
      return (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)(Up, {
          controller: QZ.quests,
          display: QZ.navigation.display
        }), GZ.enabled && !pZ && (0, vs.jsx)(Hs, {
          controller: QZ.navigation
        }), (0, vs.jsx)(us, {
          controller: QZ,
          minimap: GZ.enabled && (null === (fZ = GZ.presentation) || void 0 === fZ ? void 0 : fZ.minimap) && (0, vs.jsx)(ts, {
            view: GZ.presentation.minimap,
            navigation: QZ.navigation,
            controller: QZ.map
          }),
          children: (0, vs.jsx)(Ts, {
            controller: QZ.quests,
            surface: "hud"
          })
        }), (0, vs.jsx)(ip, {
          controller: QZ.navigation
        }), (0, vs.jsx)(Vp, {
          controller: QZ.portalTransit
        }), (0, vs.jsx)(wp, {
          controller: QZ.dailyReward
        }), (0, vs.jsx)(sy, {
          controller: QZ.mailbox
        }), (0, vs.jsx)(Gy, {
          controller: QZ.magmaward
        }), (0, vs.jsx)(py, {
          controller: QZ.glowtide
        }), (0, vs.jsx)(xG, {
          controller: QZ.passage
        }), (0, vs.jsx)(gy, {
          controller: QZ.tideCharts
        }), (0, vs.jsx)(yy, {
          controller: QZ.glowMeter
        }), (0, vs.jsx)(yp, {
          controller: QZ.reachLog
        }), (0, vs.jsx)(ry, {
          controller: QZ.hushWait
        }), (0, vs.jsx)(ap, {
          controller: QZ.lampLight
        }), (0, vs.jsx)(Ps, {
          controller: QZ.skills,
          surface: "hud"
        })]
      })
    }

    function vy(ZZ) {
      let {
        controller: fZ
      } = ZZ;
      return (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)(Es, {
          controller: fZ.map,
          navigation: fZ.navigation
        }), (0, vs.jsx)(Ps, {
          controller: fZ.skills,
          surface: "menu"
        }), (0, vs.jsx)(Ts, {
          controller: fZ.quests,
          surface: "menu"
        }), (0, vs.jsx)(SG, {
          controller: fZ.dungeons
        }), (0, vs.jsx)(MG, {
          controller: fZ.collections
        }), (0, vs.jsx)(EG, {
          controller: fZ.questGraph
        }), (0, vs.jsx)(UG, {
          controller: fZ.forge
        }), (0, vs.jsx)(mG, {
          controller: fZ.smuggler
        }), (0, vs.jsx)(Gp, {
          controller: fZ.keepersChair,
          lampLight: fZ.lampLight
        }), (0, vs.jsx)(Mp, {
          controller: fZ.reachLog,
          regulars: fZ.regulars,
          hiddenWaters: fZ.hiddenWaters
        }), (0, vs.jsx)(Ip, {
          controller: fZ.regulars
        }), (0, vs.jsx)(jG, {
          controller: fZ.passage
        }), (0, vs.jsx)(Iy, {
          controller: fZ.tideCharts
        }), (0, vs.jsx)(Ep, {
          controller: fZ.dialogue
        }), (0, vs.jsx)(tp, {
          controller: fZ.autographs
        })]
      })
    }
    var uy = QZ(13968);
    const qy = kQ + RQ;

    function zy(ZZ, fZ) {
      const QZ = [{
        sound: "rpgKnifeSlice1",
        beat: kQ,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: kQ,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: kQ,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: kQ,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: kQ,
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
        cv: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: qy + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        cv: !0,
        beat: qy + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: qy + 60,
        lead: 180,
        volume: .5 + .06 * ZZ,
        rate: .82 + .07 * ZZ
      }];
      return ZZ >= 4 && QZ.push({
        sound: "exp_levelup",
        beat: qy + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), fZ && QZ.push({
        sound: "trumpetFlare",
        beat: qy + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), QZ.push({
        sound: "harp_pling",
        beat: VQ,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), QZ
    }
    class hy {
      constructor(ZZ) {
        this.deps = ZZ, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ZZ, fZ) {
        this.pending.delete(ZZ);
        const QZ = this.deps.now();
        if (null === fZ) {
          var aZ;
          if ((null === (aZ = this.localHook) || void 0 === aZ ? void 0 : aZ.hookId) === ZZ) {
            const ZZ = QZ >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ZZ)
          }
          return
        }
        const sZ = QZ + fZ;
        this.settle(ZZ, sZ) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ZZ, {
          untilMs: QZ + 1e3,
          biteAtMs: sZ
        }))
      }
      getLocalHook() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.localHook) || void 0 === fZ ? void 0 : fZ.hookId) && void 0 !== ZZ ? ZZ : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ZZ = this.deps.now();
        for (const [fZ, {
            untilMs: QZ,
            biteAtMs: aZ
          }] of this.pending)(this.settle(fZ, aZ) || ZZ > QZ) && this.pending.delete(fZ)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ZZ, fZ) {
        const QZ = this.deps.getLineOwner(ZZ);
        if (null === QZ) return !1;
        if (!this.deps.isLocalPlayer(QZ)) return !0;
        if (this.localHook = {
            hookId: ZZ,
            biteAtMs: fZ
          }, !this.deps.isHushWaiting()) {
          const [fZ, QZ] = this.deps.getHookPosition(ZZ);
          this.deps.onCastLanded(fZ, QZ)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var oy = QZ(3988);
    const ny = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Jy = {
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
    class cy {
      constructor(ZZ) {
        this.deps = ZZ, this.tell = null
      }
      receiveTell(ZZ) {
        let {
          biteTellTier: fZ
        } = ZZ;
        this.tell = {
          tier: fZ,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ZZ) {
        const fZ = this.tell;
        if (this.tell = null, !ZZ) return;
        const QZ = null !== fZ && this.deps.now() - fZ.atMs <= 3e3 ? fZ.tier : 0;
        this.deps.vibrate(ny[QZ])
      }
      burstAtHook() {
        const ZZ = this.tell,
          fZ = this.deps.getLocalHookPosition();
        null === ZZ || ZZ.burst || null === fZ || (ZZ.burst = !0, this.deps.playParticles(function(ZZ, fZ) {
          let [QZ, aZ, sZ] = fZ;
          const {
            count: GZ,
            rise: pZ,
            colour: yZ
          } = Jy[ZZ], [rZ, NZ, gZ] = yZ;
          return {
            texture: "glint",
            pos1: [QZ - .3, aZ, sZ - .3],
            pos2: [QZ + .3, aZ + .2, sZ + .3],
            dir1: [-.6, pZ, -.6],
            dir2: [.6, 1.4 * pZ, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: GZ,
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
              minColor: [rZ, NZ, gZ, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [rZ, NZ, gZ, 0],
              maxColor: [rZ, NZ, gZ, 0]
            }],
            blendMode: oy.d.Add,
            hideDist: 48
          }
        }(ZZ.tier, fZ)))
      }
    }
    var by = QZ(1559),
      Ay = QZ(2645),
      Wy = QZ(34),
      Sy = QZ(66473),
      Ly = QZ(913);
    const ey = Ly.h.qv * Ly.h.playerEyeToHeightRatio;
    class My {
      constructor(ZZ) {
        this.host = ZZ, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      zC(ZZ) {
        this.lava = ZZ, this.nextUpdateAt = 0
      }
      oC() {
        var ZZ;
        const fZ = this.host.now();
        if (fZ < this.nextUpdateAt) return;
        this.nextUpdateAt = fZ + 250;
        const QZ = this.host.playerPosition(),
          aZ = QZ && this.findNearest([QZ[0], QZ[1] + ey, QZ[2]]);
        if (!aZ || aZ.distance >= 40) return void this.stop();
        const sZ = .5 * Math.min(1, (40 - aZ.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(sZ) : this.loop = this.host.play("lavaFlow", sZ, aZ.position, 40 + ey, 9, !0), null === (ZZ = this.loop) || void 0 === ZZ || ZZ.setPosition(aZ.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ZZ;
        null === (ZZ = this.loop) || void 0 === ZZ || ZZ.stop(), this.loop = null
      }
      findNearest(ZZ) {
        let fZ = -1,
          QZ = 1 / 0;
        for (let aZ = 0; aZ < this.lava.length; aZ += 3) {
          const sZ = this.lava[aZ] - ZZ[0],
            GZ = this.lava[aZ + 1] - ZZ[1],
            pZ = this.lava[aZ + 2] - ZZ[2],
            yZ = sZ * sZ + GZ * GZ + pZ * pZ;
          yZ < QZ && (QZ = yZ, fZ = aZ)
        }
        return fZ < 0 ? null : {
          position: [this.lava[fZ], this.lava[fZ + 1], this.lava[fZ + 2]],
          distance: Math.sqrt(QZ)
        }
      }
    }
    var Xy = QZ(2815),
      dy = QZ(66022);
    const Ey = {
      "Grey Portal": "Gray"
    };
    for (const Dy of CZ.zc) Ey[`${Dy} Portal`] = Dy;
    const ty = Object.keys(Ey),
      iy = Object.fromEntries(ty.map((ZZ => [ZZ, (0, CZ.G)(CZ.t[`${(0,CZ.td)(Ey[ZZ])}Team`])])));
    Object.fromEntries(ty.map((ZZ => [ZZ, CZ.t[`${(0,CZ.td)(Ey[ZZ])}UiText`]])));
    class Hy {
      constructor(ZZ, fZ) {
        this.presentation = ZZ, this.portal = fZ, this.unlocked = void 0
      }
      zC(ZZ) {
        const fZ = !1 === this.unlocked && ZZ;
        this.unlocked = ZZ, this.oC();
        const {
          min: QZ,
          max: aZ,
          unlockedBlock: sZ
        } = this.portal;
        if (fZ && this.presentation.hasChunk(...QZ)) {
          const [ZZ, fZ, GZ] = iy[sZ];
          this.presentation.playParticles({
            pos1: [...QZ],
            pos2: aZ.map((ZZ => ZZ + 1)),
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
              minColor: [ZZ, fZ, GZ, 1],
              maxColor: [Math.min(255, ZZ + 55), Math.min(255, fZ + 55), Math.min(255, GZ + 90), 1]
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
      oC() {
        var ZZ;
        const fZ = this.unlocked ? this.portal.unlockedBlock : null !== (ZZ = this.portal.lockedBlock) && void 0 !== ZZ ? ZZ : "Light Gray Portal",
          {
            min: QZ,
            max: aZ
          } = this.portal;
        for (let sZ = QZ[0]; sZ <= aZ[0]; sZ++)
          for (let ZZ = QZ[1]; ZZ <= aZ[1]; ZZ++)
            for (let GZ = QZ[2]; GZ <= aZ[2]; GZ++) this.presentation.hasChunk(sZ, ZZ, GZ) && this.presentation.HJ(sZ, ZZ, GZ) !== fZ && this.presentation.DC(sZ, ZZ, GZ, fZ)
      }
    }
    var Py = QZ(1381),
      Uy = QZ(66527);
    QZ(66519);
    const ky = {
        farming_1: {
          raises: ZZ => "NPC" === ZZ.type && "chef" === ZZ.variation,
          rise: .4
        },
        fishing_1: {
          raises: ZZ => "Draugr Warper" === ZZ.type,
          rise: .4
        }
      },
      Vy = (ZZ, fZ, QZ, aZ) => {
        let {
          localPlayerId: GZ
        } = aZ;
        const pZ = new as({
          translate: (ZZ, fZ) => (0, Cs.C)(by.f.get().getCurrentLanguageCode(), ZZ, fZ),
          translateWithIcons: (ZZ, fZ) => (0, Cs.z)(by.f.get().getCurrentLanguageCode(), ZZ, fZ),
          setMenuOpen: ZZ => {
            ZZ ? (0, RZ.v)() : (0, RZ.i)()
          },
          dismissMenu: RZ.k,
          publishSkills: ZZ => {
            mZ.l.jI(Ff, ZZ, !0)
          },
          publishQuests: ZZ => {
            mZ.l.jI(lf, ZZ, !0)
          },
          publishQuestNotification: ZZ => {
            mZ.l.jI(xf, ZZ, !0)
          },
          publishDungeons: ZZ => {
            mZ.l.jI(Bf, ZZ, !0)
          },
          publishCollections: ZZ => {
            mZ.l.jI(nQ, ZZ, !0)
          },
          publishMap: ZZ => {
            mZ.l.jI(gZ, ZZ, !0)
          },
          publishHud: ZZ => {
            mZ.l.jI(Zs, ZZ, !0)
          },
          publishPortalTransit: ZZ => {
            mZ.l.jI(cQ, ZZ, !0)
          },
          isLoadingScreenUp: () => ps.e.get("loadingOverlayVisible"),
          publishDailyReward: ZZ => {
            mZ.l.jI(WQ, ZZ, !0)
          },
          publishMailbox: ZZ => {
            mZ.l.jI(XQ, ZZ, !0)
          },
          publishQuestGraph: ZZ => {
            mZ.l.jI(EQ, ZZ, !0)
          },
          publishForge: ZZ => {
            mZ.l.jI(Za, ZZ, !0)
          },
          publishSmuggler: ZZ => {
            mZ.l.jI(aa, ZZ, !0)
          },
          publishKeepersChair: ZZ => {
            mZ.l.jI(Ia, ZZ, !0)
          },
          publishReachLog: ZZ => {
            mZ.l.jI(Ka, ZZ, !0)
          },
          publishLampLight: ZZ => {
            mZ.l.jI(oa, ZZ, !0)
          },
          publishMagmaward: ZZ => {
            mZ.l.jI(Ja, ZZ, !0)
          },
          publishGlowtide: ZZ => {
            mZ.l.jI(ba, ZZ, !0)
          },
          publishGlowMeter: ZZ => {
            mZ.l.jI(Wa, ZZ, !0)
          },
          publishHushWait: ZZ => {
            mZ.l.jI(La, ZZ, !0)
          },
          publishPassage: ZZ => {
            mZ.l.jI(pa, ZZ, !0)
          },
          publishTideCharts: ZZ => {
            mZ.l.jI(Ma, ZZ, !0)
          },
          publishRegulars: ZZ => {
            mZ.l.jI(Ua, ZZ, !0)
          },
          publishHiddenWaters: ZZ => {
            mZ.l.jI(Oa, ZZ, !0)
          },
          publishDialogue: ZZ => {
            mZ.l.jI(Ta, ZZ, !0)
          },
          publishAutographs: ZZ => {
            mZ.l.jI(wa, ZZ, !0)
          },
          onDailyRewardStarted: ZZ => {
            XZ.playSound(GZ, ZZ.day === SZ ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ZZ, fZ) => {
            XZ.playSound(GZ, "exp_collect", .35, 1 + .6 * ZZ / (fZ - 1)), mZ.l.jI(SQ, ZZ === fZ - 1)
          },
          onDailyRewardItemLanded: ZZ => {
            XZ.playSound(GZ, "pickUp", .6, 1 + .15 * ZZ)
          },
          onMailboxStarted: () => {
            XZ.playSound(GZ, "rpgMetalClick", .6, 1), XZ.playSound(GZ, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            XZ.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: Wy.m,
          requestTracking: ZZ => {
            XZ.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ZZ
            })
          },
          requestDungeonEnter: (ZZ, fZ) => {
            XZ.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ZZ,
              dungeonEnterDifficulty: fZ
            })
          },
          requestQuestJump: ZZ => {
            XZ.sendMessageToServer(EZ, {
              devQuestsAction: "jump",
              devQuestsQuestId: ZZ
            })
          },
          requestQuestArrive: (ZZ, fZ) => {
            XZ.sendMessageToServer(EZ, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ZZ,
              devQuestsCompletes: fZ
            })
          },
          requestForge: ZZ => {
            let {
              blade: fZ,
              guard: QZ,
              handle: aZ
            } = ZZ;
            XZ.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: fZ,
              forgeGuard: QZ,
              forgeHandle: aZ
            })
          },
          requestDialogue: () => {
            XZ.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ZZ, fZ) => {
            XZ.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ZZ,
              smugglerSlot: fZ
            })
          },
          requestKeepersChairAim: ZZ => {
            XZ.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ZZ
            })
          },
          requestReachLogOpen: () => {
            XZ.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ZZ => {
            XZ.sendMessageToServer("skyblockLampLightCommand", ZZ)
          },
          requestTravel: ZZ => {
            XZ.sendMessageToServer("skyblockMapTravel", ZZ)
          }
        });
        let yZ, rZ, NZ, IZ, KZ, vZ, oZ, nZ, JZ, cZ, WZ, LZ, MZ, XZ, dZ = null;
        const tZ = ky[null !== QZ && void 0 !== QZ ? QZ : ""],
          UZ = (ZZ, fZ) => {
            null !== tZ && void 0 !== tZ && tZ.raises(fZ) && XZ.setNametagOffset(ZZ, tZ.rise)
          },
          DZ = new cy({
            getLocalHookPosition: () => {
              const ZZ = YZ.getLocalHook();
              return null !== ZZ && XZ.checkValid(ZZ) ? XZ.eW(ZZ) : null
            },
            playParticles: ZZ => {
              XZ.playParticleEffect(ZZ)
            },
            vibrate: ZZ => {
              lZ.f.play("fishBite", ZZ)
            },
            now: () => performance.now()
          }),
          YZ = new hy({
            getLineOwner: ZZ => XZ.checkValid(ZZ) ? XZ.getLineOwner(ZZ) : null,
            isLocalPlayer: ZZ => XZ.isLocalPlayer(ZZ),
            getHookPosition: ZZ => {
              const [fZ, , QZ] = XZ.eW(ZZ);
              return [fZ, QZ]
            },
            isHushWaiting: () => {
              var ZZ;
              return "waiting" === (null === (ZZ = pZ.hushWait.getSnapshot()) || void 0 === ZZ ? void 0 : ZZ.phase)
            },
            onCastLanded: (ZZ, fZ) => {
              pZ.tideCharts.castLanded(ZZ, fZ)
            },
            onLocalHookSettled: () => {
              DZ.onLocalHookSettled()
            },
            onLocalWaitEnded: ZZ => {
              DZ.onLocalWaitEnded(ZZ)
            },
            now: () => performance.now()
          }),
          xZ = new My({
            now: () => performance.now(),
            playerPosition: () => XZ.checkValid(GZ) ? XZ.eW(GZ) : null,
            play: (ZZ, fZ, QZ, aZ, sZ, pZ) => XZ.playSound(GZ, ZZ, fZ, 1, {
              Hf: QZ,
              maxHearDist: aZ,
              refDistance: sZ
            }, pZ)
          }),
          wZ = new Map;
        let jZ;
        return {
          plugins: {
            lavaParticles: (0, TZ.d)(GZ, (() => !xZ.listsLava))
          },
          onCreate: ZZ => {
            XZ = ZZ, dZ = new dy.SkyblockEntityFacing(ZZ, tZ ? UZ : null), pZ.portalTransit.resumeArrival(null !== QZ && void 0 !== QZ ? QZ : null), (null !== QZ && void 0 !== QZ ? QZ : sZ) === sZ && (jZ = mZ.l.subscribe("appManagerUpdated|menuStack", (ZZ => {
              const fZ = (0, Py.I)(ZZ);
              "inventory" === (null === fZ || void 0 === fZ ? void 0 : fZ.menu) && "Workbench" === fZ.opt && "cross_to_hub" === pZ.quests.getTrackedQuestId() && XZ.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [aZ, sZ] of Object.entries(null !== (fZ = iZ[null !== QZ && void 0 !== QZ ? QZ : ""]) && void 0 !== fZ ? fZ : {})) {
              var fZ;
              wZ.set(aZ, new Hy({
                hasChunk: (fZ, QZ, aZ) => ZZ.isBlockInLoadedChunk(fZ, QZ, aZ),
                HJ: (fZ, QZ, aZ) => ZZ.blockIdToBlockName(ZZ.getBlockId(fZ, QZ, aZ)),
                DC: (fZ, QZ, aZ, sZ) => {
                  ZZ.DC(fZ, QZ, aZ, sZ)
                },
                playParticles: fZ => {
                  ZZ.playParticleEffect(fZ)
                }
              }, sZ))
            }
            MZ = (0, Xy.f)((ZZ => (0, Lf.h)(ZZ) ? (0, Lf.e)(ZZ) : null)), pZ.resolveItemName = (fZ, QZ) => {
              const aZ = ZZ.getItemStat(GZ, fZ, "displayName");
              return aZ && "object" === typeof aZ && "translationKey" in aZ ? QZ(aZ.translationKey, (0, Cs.v)(aZ.params, Ay.b.shown)) : "string" === typeof aZ ? QZ(aZ) : fZ
            }, pZ.quests.notifications.onShown = ZZ => {
              "quest" === ZZ ? XZ.playSound(GZ, "magicAccent1", 1, 1) : "skillLevel" === ZZ ? XZ.playSound(GZ, "magicAccent1", 1, .6) : "landmark" === ZZ ? XZ.playSound(GZ, "trumpetFlare", 1, .6) : "npcNote" === ZZ ? XZ.playSound(GZ, "magicAccent2", .8, 1.1) : "started" === ZZ ? XZ.playSound(GZ, (0, uy.g)("bigDrumSwish"), 1, 1) : XZ.playSound(GZ, (0, uy.g)("rpgHandleSmallLeather"), 1, 1)
            }, pZ.forge.onPartSelected = () => {
              XZ.playSound(GZ, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, pZ.forge.onOpened = () => {
              ! function(ZZ) {
                ZZ.preloadSounds(zy(4, !0).map((ZZ => ZZ.sound)))
              }(ZZ)
            }, pZ.forge.onForgeStarted = (fZ, QZ, aZ) => function(ZZ, fZ, QZ, aZ, sZ) {
              const GZ = [],
                pZ = [],
                yZ = QZ => {
                  const aZ = ZZ.playSound(fZ, QZ.cv ? (0, uy.g)(QZ.sound) : QZ.sound, QZ.volume, QZ.rate);
                  aZ && (pZ.push(aZ), void 0 !== QZ.cutAfter && GZ.push(setTimeout((() => {
                    aZ.fade(aZ.getVolume(), 0, 300)
                  }), QZ.cutAfter)))
                };
              for (const rZ of zy(QZ, aZ)) sZ ? GZ.push(setTimeout((() => {
                yZ(rZ)
              }), Math.max(0, rZ.beat - rZ.lead / rZ.rate))) : rZ.beat !== kQ && "magicAccent2" !== rZ.sound && "trumpetFlare" !== rZ.sound || yZ(rZ);
              return () => {
                for (const ZZ of GZ) clearTimeout(ZZ);
                for (const ZZ of pZ) ZZ.fade(ZZ.getVolume(), 0, 120)
              }
            }(ZZ, GZ, fZ, QZ, aZ), pZ.smuggler.onBought = () => {
              (0, Sy.e)(XZ, GZ)
            }, pZ.compass.register(new uZ(pZ.map, !0)), pZ.compass.register(new uZ(pZ.map, !1)), pZ.compass.register(new zZ(pZ.map)), pZ.compass.register(new hZ((() => pZ.quests.getSnapshot().compassTarget)));
            for (const QZ of ["enemy", "npc"]) pZ.compass.register(new qZ(pZ.map, QZ, (fZ => ZZ.checkValid(fZ) ? ZZ.eW(fZ) : void 0), (fZ => ZZ.isAlive(fZ))))
          },
          onAfterRender: (ZZ, fZ) => {
            const QZ = XZ.checkValid(GZ) ? XZ.eW(GZ) : null;
            pZ.navigation.afterRender(QZ, performance.now(), fZ), pZ.glowtide.afterRender(QZ, fZ.cameraHeading), pZ.tideCharts.afterRender(QZ), YZ.afterRender()
          },
          onClose: () => {
            var ZZ, fZ, QZ, aZ, sZ, GZ, gZ, CZ, vZ, uZ, qZ, zZ, hZ, bZ, AZ;
            jZ && mZ.l.unsubscribe(jZ), null === (ZZ = MZ) || void 0 === ZZ || ZZ(), xZ.dispose(), null === (fZ = dZ) || void 0 === fZ || fZ.dispose(), YZ.dispose(), pZ.dispose(), null === (QZ = yZ) || void 0 === QZ || QZ(), null === (aZ = rZ) || void 0 === aZ || aZ(), null === (sZ = NZ) || void 0 === sZ || sZ(), null === (GZ = IZ) || void 0 === GZ || GZ(), null === (gZ = KZ) || void 0 === gZ || gZ(), null === (CZ = oZ) || void 0 === CZ || CZ(), null === (vZ = undefined) || void 0 === vZ || vZ(), null === (uZ = nZ) || void 0 === uZ || uZ(), null === (qZ = JZ) || void 0 === qZ || qZ(), null === (zZ = cZ) || void 0 === zZ || zZ(), null === (hZ = WZ) || void 0 === hZ || hZ(), null === (bZ = undefined) || void 0 === bZ || bZ(), null === (AZ = LZ) || void 0 === AZ || AZ()
          },
          onPlayerChangeBlock: (ZZ, fZ, aZ, sZ, yZ, rZ) => {
            if (ZZ === GZ && "Air" === rZ) {
              const ZZ = XZ.getClientOption(GZ, "creative");
              pZ.skills.predictBlock([fZ, aZ, sZ], yZ, ZZ);
              const rZ = function(ZZ, fZ) {
                  if ("hub" === fZ || "farming_1" === fZ || "mining_1" === fZ) return !kZ.has(ZZ) || "hub" !== fZ && "mining_1" !== fZ ? Object.hasOwn(PZ, ZZ) ? PZ[ZZ] : void 0 : HZ
                }(yZ, QZ),
                NZ = ("hub" === QZ || "mining_1" === QZ) && (CZ.Tc.some((ZZ => ZZ === yZ)) || Object.hasOwn(VZ, yZ) || "mining_1" === QZ && "Block of Coal" === yZ);
              ZZ || void 0 === rZ && !NZ || XZ.DC(fZ, aZ, sZ, null !== rZ && void 0 !== rZ ? rZ : HZ)
            }
          },
          onPlayerAttackEntity: (ZZ, fZ) => {
            if (ZZ !== GZ || "Player" !== XZ.getEntityType(fZ)) return;
            const [QZ, aZ, sZ] = XZ.eW(fZ);
            XZ.burstParticlePreset("critical", [QZ, aZ + 1, sZ], 10)
          },
          onChangeBlockFail: ZZ => {
            for (const {
                Ga: fZ
              }
              of ZZ) pZ.skills.rejectBlock(fZ)
          },
          onReceivedMessageFromServer: (ZZ, fZ) => {
            if ("skyblockGatedPortal" === ZZ) {
              var QZ;
              const [ZZ, aZ] = fZ;
              return void(null === (QZ = wZ.get(ZZ)) || void 0 === QZ || QZ.zC(aZ))
            }
            if ("skyblockDailyReward" === ZZ) return void pZ.dailyReward.zC(fZ);
            if ("skyblockMailbox" === ZZ) return void pZ.mailbox.zC(fZ);
            if ("skyblockPortalTransit" === ZZ) return void pZ.portalTransit.zC(fZ);
            if ("skyblockLava" === ZZ) return void xZ.zC(fZ);
            if ("skyblockForge" === ZZ) return void pZ.forge.zC(fZ);
            if ("skyblockMagmaward" === ZZ) return void pZ.magmaward.zC(fZ);
            if ("skyblockGlowtide" === ZZ) return void pZ.glowtide.zC(fZ);
            if ("skyblockGlowMeter" === ZZ) return void pZ.glowMeter.zC(fZ);
            if ("skyblockHushWait" === ZZ) return void pZ.hushWait.zC(fZ);
            if ("skyblockPassage" === ZZ) {
              const ZZ = fZ;
              return pZ.passage.zC(ZZ), pZ.reachLog.receivePassagePhase(ZZ.passagePhase), cZ ??= (0, bZ.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: pZ.passage.show
              }), void pZ.keepersChair.receivePassage({
                keepersChairPassagePhase: ZZ.passagePhase,
                keepersChairPassageNextPhase: ZZ.passageNextPhase,
                keepersChairPassageTurnsInMs: ZZ.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ZZ) {
              const ZZ = fZ;
              return pZ.tideCharts.zC(ZZ), void(ZZ.tideCharts.length > 0 && (WZ ??= (0, bZ.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: pZ.tideCharts.show
              })))
            }
            if (ZZ === OZ.w) {
              var aZ;
              const {
                hookId: ZZ,
                waiting: QZ
              } = fZ;
              return void YZ.hookWaiting(ZZ, null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.remainingMs) && void 0 !== aZ ? aZ : null)
            }
            if ("skyblockBiteTell" === ZZ) return void DZ.receiveTell(fZ);
            if ("skyblockSmuggler" === ZZ) return void pZ.smuggler.zC(fZ);
            if ("skyblockKeepersChair" === ZZ) return pZ.keepersChair.zC(fZ), void pZ.lampLight.setAtChair(pZ.keepersChair.isAtChair());
            if ("skyblockLampLight" === ZZ) {
              const ZZ = fZ;
              var sZ;
              if (pZ.lampLight.zC(ZZ), ZZ.lampLightReleasing) JZ ??= (0, bZ.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  pZ.lampLight.setRelease(!1)
                }
              });
              else null === (sZ = JZ) || void 0 === sZ || sZ(), JZ = void 0;
              return
            }
            if ("skyblockRegulars" === ZZ) return void pZ.regulars.zC(fZ);
            if ("skyblockHiddenWaters" === ZZ) return void pZ.hiddenWaters.zC(fZ);
            if ("skyblockReachLog" === ZZ) return pZ.reachLog.zC(fZ), void(nZ ??= (0, bZ.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: ua
              },
              onClick: pZ.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ZZ) {
              for (const [ZZ, QZ, aZ, sZ] of fZ) XZ.DC(ZZ, QZ, aZ, sZ);
              return
            }
            if ("skyblockHud" === ZZ) pZ.receiveHud(fZ);
            else if ("skyblockMap" === ZZ) pZ.map.zC(fZ);
            else if (ZZ === FZ.e) pZ.skills.zC(fZ);
            else if (ZZ === eZ && "dialogue" === fZ.kind) pZ.dialogue.zC(fZ);
            else if (ZZ === eZ) pZ.quests.zC(fZ);
            else if ("skyblockDungeons" === ZZ) pZ.dungeons.zC(fZ);
            else if ("sbCollections" === ZZ) pZ.collections.zC(fZ);
            else if ("skyblockQuestGraph" === ZZ) pZ.questGraph.zC(fZ);
            else {
              if ("skyblockAutographs" !== ZZ) return;
              pZ.autographs.zC(fZ)
            }
            if (!rZ && pZ.map.getSnapshot().enabled) {
              const ZZ = (0, bZ.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: pZ.map.show
                }),
                fZ = (0, RZ.E)(pZ.map.show);
              rZ = () => {
                ZZ(), fZ()
              }
            }!NZ && pZ.skills.getSnapshot().enabled && (NZ = (0, bZ.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: pZ.skills.show
            })), !oZ && pZ.collections.getSnapshot().enabled && (oZ = (0, bZ.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: pZ.collections.show
            })), !IZ && pZ.quests.getSnapshot().enabled && (IZ = (0, bZ.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: pZ.quests.show
            })), !LZ && pZ.autographs.getSnapshot().enabled && (LZ = (0, bZ.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: pZ.autographs.show
            }));
            const GZ = pZ.dungeons.getSnapshot().enabled;
            var gZ;
            (NZ || IZ || GZ) && vZ !== GZ && (vZ = GZ, null === (gZ = KZ) || void 0 === gZ || gZ(), KZ = (0, bZ.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Uy
              },
              disabled: !GZ,
              panel: !0,
              onClick: pZ.dungeons.show
            }));
            yZ || (yZ = (0, RZ.J)((0, AZ.createElement)(Ky, {
              controller: pZ
            }), {
              content: (0, AZ.createElement)(vy, {
                controller: pZ
              }),
              onClose: pZ.close
            }))
          },
          oC: () => {
            var ZZ;
            for (const fZ of wZ.values()) fZ.oC();
            xZ.oC(), null === (ZZ = dZ) || void 0 === ZZ || ZZ.oC(), pZ.skills.oC(), pZ.quests.oC(), pZ.dailyReward.oC(), pZ.mailbox.oC(), pZ.map.oC()
          }
        }
      }
  },
  66694: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      h: () => sZ
    });
    var aZ = QZ(167);
    const sZ = (0, aZ.zb)([0, 0, -1]),
      GZ = [{
        name: "S",
        bearing: (0, aZ.zb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, aZ.zb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sZ
      }, {
        name: "W",
        bearing: (0, aZ.zb)([1, 0, 0])
      }]
  },
  66228: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ, QZ) {
      const aZ = new Set,
        sZ = new ResizeObserver(QZ),
        GZ = () => {
          const fZ = new Set(document.querySelectorAll(ZZ));
          let GZ = !1;
          for (const ZZ of aZ) fZ.has(ZZ) || (sZ.unobserve(ZZ), aZ.delete(ZZ), GZ = !0);
          for (const ZZ of fZ) aZ.has(ZZ) || (sZ.observe(ZZ), pZ.observe(ZZ, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), aZ.add(ZZ));
          GZ && QZ()
        },
        pZ = new MutationObserver((fZ => {
          fZ.some((ZZ => "attributes" === ZZ.type)) && QZ(), fZ.some((fZ => function(ZZ, fZ, QZ) {
            if ("childList" !== ZZ.type) return !1;
            for (const aZ of ZZ.addedNodes)
              if (aZ instanceof Element && (aZ.matches(fZ) || aZ.querySelector(fZ))) return !0;
            for (const aZ of ZZ.removedNodes)
              if (aZ instanceof Element)
                for (const ZZ of QZ)
                  if (aZ.contains(ZZ)) return !0;
            return !1
          }(fZ, ZZ, aZ))) && GZ()
        }));
      pZ.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const yZ of fZ) sZ.observe(yZ);
      return window.addEventListener("resize", QZ), GZ(), QZ(), () => {
        sZ.disconnect(), pZ.disconnect(), window.removeEventListener("resize", QZ)
      }
    }
    QZ.d(fZ, {
      c: () => aZ
    })
  },
  66703: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      e: () => GZ
    });
    var aZ = QZ(66694);

    function sZ(ZZ, fZ, QZ) {
      return [100 * (QZ.mapMaxX - ZZ) / (QZ.mapMaxX - QZ.mapMinX), 100 * (fZ - QZ.mapMinZ) / (QZ.mapMaxZ - QZ.mapMinZ)]
    }

    function GZ(ZZ, fZ, QZ, GZ) {
      const [pZ, yZ] = sZ(ZZ, fZ, GZ), rZ = aZ.h - QZ;
      return {
        rotation: rZ,
        transform: `rotate(${rZ}rad) translate(-${pZ}%, -${yZ}%)`
      }
    }
  },
  13541: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      f: () => rZ
    });
    var aZ = QZ(20),
      sZ = QZ(1756),
      GZ = QZ(116);
    const pZ = {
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

    function yZ() {
      return (0, GZ.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rZ = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ZZ, fZ) {
        var QZ;
        if (!this.deps.enabled()) return;
        const aZ = pZ[ZZ],
          sZ = null !== fZ && void 0 !== fZ ? fZ : aZ.pattern;
        if (null === sZ) return void console.warn("No vibration pattern for", ZZ);
        const GZ = this.deps.now();
        GZ - this.lastAnyAt < 40 && aZ.priority < this.playingPriority || GZ - (null !== (QZ = this.lastAt.get(ZZ)) && void 0 !== QZ ? QZ : -1 / 0) < aZ.minGapMs || GZ < this.playingUntil && aZ.priority < this.playingPriority || (this.lastAt.set(ZZ, GZ), this.lastAnyAt = GZ, this.playingUntil = GZ + sZ.reduce(((ZZ, fZ) => ZZ + fZ), 0), this.playingPriority = aZ.priority, this.deps.vibrate(sZ))
      }
    }({
      vibrate: ZZ => {
        navigator.vibrate([...ZZ])
      },
      now: () => performance.now(),
      enabled: () => yZ() && aZ.e.get("isTouchScreen") && aZ.e.get("clientEscMenuOptions").vibration && !(0, sZ.f)()
    })
  },
  66234: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => vZ
    });
    var aZ = QZ(913),
      sZ = QZ(54682);
    const GZ = 1.2,
      pZ = {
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
        qI: .5,
        XfZ: !1
      },
      yZ = {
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
        qI: .5,
        XfZ: !1
      },
      rZ = {
        physicsBodyDimensions: {
          width: aZ.h.uv,
          height: aZ.h.qv
        },
        hitBoxDimensions: {
          width: aZ.h.uv + .4,
          height: aZ.h.qv + .6
        },
        eyeHeight: aZ.h.qv * aZ.h.playerEyeToHeightRatio,
        rideHeight: aZ.h.qv - .3,
        qI: .5,
        XfZ: !1
      },
      NZ = {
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
        qI: .5,
        XfZ: !1
      },
      gZ = {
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
        qI: .5,
        XfZ: !1
      },
      IZ = {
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
        qI: .5,
        XfZ: !1
      },
      CZ = {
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
        qI: .5,
        XfZ: !1
      },
      KZ = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: aZ.h.uv,
            height: aZ.h.qv
          },
          hitBoxDimensions: {
            width: aZ.h.uv + .4,
            height: aZ.h.qv + .6
          },
          eyeHeight: aZ.h.qv * aZ.h.playerEyeToHeightRatio,
          rideHeight: aZ.h.qv - .1,
          qI: sZ.d.qI,
          XfZ: !0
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        Camel: {
          modelScale: GZ,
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        "Cave Golem": pZ,
        "Draugr Zombie": {
          ...rZ,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": rZ,
        "Frost Golem": pZ,
        "Frost Zombie": {
          ...rZ,
          defaultPose: "zombie"
        },
        "Frost Skeleton": rZ,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: aZ.h.uv,
            height: aZ.h.qv
          },
          hitBoxDimensions: {
            width: aZ.h.uv + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          qI: .5,
          XfZ: !1
        },
        Wolf: NZ,
        Bear: gZ,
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
          qI: .5,
          XfZ: !1
        },
        Stag: IZ,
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
          qI: .5,
          XfZ: !1
        },
        Gorilla: CZ,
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
          qI: .5,
          XfZ: !1
        },
        "Draugr Huntress": rZ,
        "Magma Golem": pZ,
        "Spirit Golem": pZ,
        "Spirit Wolf": NZ,
        "Spirit Bear": gZ,
        "Spirit Stag": IZ,
        "Spirit Gorilla": CZ,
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: aZ.h.uv,
            height: aZ.h.qv
          },
          hitBoxDimensions: {
            width: aZ.h.uv + .4,
            height: aZ.h.qv + .6
          },
          eyeHeight: aZ.h.qv * aZ.h.playerEyeToHeightRatio,
          rideHeight: aZ.h.qv - .1,
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: aZ.h.uv,
            height: aZ.h.qv
          },
          hitBoxDimensions: {
            width: aZ.h.uv + .4,
            height: aZ.h.qv + .6
          },
          eyeHeight: aZ.h.qv * aZ.h.playerEyeToHeightRatio,
          rideHeight: aZ.h.qv - .1,
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        Zombie: {
          ...rZ,
          defaultPose: "zombie"
        },
        Skeleton: rZ,
        Mummy: {
          ...rZ,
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        "Iron Guardian": yZ,
        "Gold Guardian": yZ,
        "Diamond Guardian": yZ,
        "Moonstone Guardian": yZ,
        "Iron Goofy Golem": yZ,
        "Gold Goofy Golem": yZ,
        "Diamond Goofy Golem": yZ,
        "Moonstone Goofy Golem": yZ,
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
          qI: .5,
          XfZ: !1
        }
      };

    function vZ(ZZ) {
      return KZ[ZZ]
    }
  },
  10393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
  13819: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      e: () => aZ
    });
    const aZ = "skyblockSkills",
      sZ = "skills_test_gym"
  },
  66727: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66733: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66741: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66744: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66752: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66761: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66767: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66776: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66783: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66790: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66793: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66801: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66810: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66812: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);