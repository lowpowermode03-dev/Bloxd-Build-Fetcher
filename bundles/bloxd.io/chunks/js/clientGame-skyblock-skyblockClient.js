export const id = 33;
export const ids = [33, 70];
export const modules = {
  66876: (DD, ED, aD) => {
    var cD = {
      "./combat_1.png": 66885,
      "./dungeon_crumbling_crypt.png": 66892,
      "./dungeon_frozen_hollow.png": 66894,
      "./dungeon_wildwood_grove.png": 66902,
      "./dungeons.png": 66906,
      "./farming_1.png": 66912,
      "./fishing_1.png": 66920,
      "./hub.png": 66928,
      "./island.png": 66934,
      "./mining_1.png": 66943,
      "./mining_1_bridge.png": 66947,
      "./mining_1_gallery.png": 66955,
      "./mining_1_hollow.png": 66962,
      "./mining_1_village.png": 66970
    };

    function mD(DD) {
      var ED = kD(DD);
      return aD(ED)
    }

    function kD(DD) {
      if (!aD.o(cD, DD)) {
        var ED = new Error("Cannot find module '" + DD + "'");
        throw ED.code = "MODULE_NOT_FOUND", ED
      }
      return cD[DD]
    }
    mD.keys = function() {
      return Object.keys(cD)
    }, mD.resolve = kD, DD.exports = mD, mD.id = 66876
  },
  8624: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      e: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(1522),
      vD = aD(8630),
      nD = aD(2729),
      sD = aD(4967),
      ID = aD(8639),
      uD = aD(1435);
    const yD = new WeakMap;
    let SD = 0;

    function CD(DD) {
      let ED = yD.get(DD);
      return void 0 === ED && (ED = SD++, yD.set(DD, ED)), ED
    }

    function FD(DD) {
      let {
        piece: ED
      } = DD;
      return "space" === ED.kind ? (0, uD.jsx)(uD.Fragment, {
        children: ED.text
      }) : (0, uD.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${ED.delayMs}ms`
        },
        children: (0, uD.jsx)(vD.c, {
          text: "icon" === ED.kind ? `[[${ED.icon}]]` : ED.text
        })
      })
    }

    function jD(DD) {
      let {
        display: ED
      } = DD;
      const {
        selectedLanguage: aD
      } = (0, TD.H)(), cD = (0, kD.useMemo)((() => (0, ID.c)((0, ID.e)(ED).plan.pieces)), [ED, aD.code]);
      return (0, uD.jsxs)("div", {
        className: mD()("Dialogue", {
          DialogueAnimateIn: !1 !== ED.animateIn
        }),
        children: [ED.speakerName && (0, uD.jsx)(nD.c, {
          text: ED.speakerName,
          className: "DialogueSpeaker"
        }), (0, uD.jsx)("p", {
          className: "DialogueLine",
          children: cD.map(((DD, ED) => 1 === DD.length && "space" === DD[0].kind ? DD[0].text : (0, uD.jsx)("span", {
            className: "DialogueGlue",
            children: DD.map(((DD, ED) => (0, uD.jsx)(FD, {
              piece: DD
            }, ED)))
          }, ED)))
        })]
      })
    }
    const VD = (0, kD.memo)((function() {
      const DD = (0, sD.l)("dialogue");
      return (0, uD.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: DD && (0, uD.jsx)(jD, {
          display: DD
        }, CD(DD))
      })
    }))
  },
  8630: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD
    });
    var cD = aD(70),
      mD = aD(442),
      kD = aD(2915),
      TD = aD(1435);

    function vD(DD) {
      let {
        text: ED
      } = DD;
      const aD = [];
      let vD = "";
      return (0, mD.wc)(ED).forEach(((DD, ED) => {
        if ("string" === typeof DD || !(0, kD.g)(DD.icon)) return void(vD += "string" === typeof DD ? DD : DD.icon);
        const mD = Math.max(0, vD.trimEnd().search(/\S{1,12}$/));
        aD.push((0, TD.jsxs)(cD.Fragment, {
          children: [vD.slice(0, mD), (0, TD.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [vD.slice(mD), (0, TD.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": DD.icon,
              children: (0, TD.jsx)(kD.e, {
                itemName: DD.icon,
                amount: 0
              })
            })]
          })]
        }, ED)), vD = ""
      })), aD.push(vD), (0, TD.jsx)(TD.Fragment, {
        children: aD
      })
    }
  },
  66577: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    class cD {
      constructor(DD, ED, aD) {
        this.Ou = DD, this.beforeOpen = ED, this.afterClose = aD, this.open = !1, this.ZC = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.ZC && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(DD) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(DD)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.ZC = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.ZC || (this.snapshot = this.buildSnapshot(), this.Ou(this.snapshot))
      }
    }
  },
  66253: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      SkyblockEntityFacing: () => vD,
      needsSkyblockEntityFacing: () => TD
    });
    var cD = aD(428),
      mD = aD(4700),
      kD = aD(55094);

    function TD(DD, ED) {
      if (DD.metaInfo === cD.b || "Iron Guardian" === DD.type || "Gold Guardian" === DD.type) return !0;
      if ("Pig" === DD.type) return "sitting" === DD.pose;
      if ("Person" !== DD.meshKind || void 0 === DD.meshOpts) return !1;
      let aD = null === ED || void 0 === ED ? void 0 : ED.get(DD.meshOpts);
      if (void 0 === aD) {
        var kD, TD;
        const cD = (0, mD.e)(DD);
        aD = !1, "pig_napoleon" === (null === cD || void 0 === cD || null === (kD = cD.opts.textures) || void 0 === kD ? void 0 : kD.head) ? aD = !0 : "npc_pig_head" === (null === cD || void 0 === cD || null === (TD = cD.opts.textures) || void 0 === TD ? void 0 : TD.head) && (aD = "sitting" === cD.opts.pose || "sitting"), ED && (ED.size >= 256 && ED.clear(), ED.set(DD.meshOpts, aD))
      }
      return "sitting" === aD ? "sitting" === DD.pose : aD
    }(0, kD.h)("skyblock", ((DD, ED) => {
      ED.setFacingTolerance(TD(DD) ? 0 : null)
    }));
    class vD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = DD, this.alsoVisit = ED, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = DD => {
          var ED;
          const aD = this.api.getEntityInfo(DD);
          aD && (TD(aD, this.meshFacingCache) && (this.api.setFacingTolerance(DD, 0), this.nextFacing.add(DD)), null === (ED = this.alsoVisit) || void 0 === ED || ED.call(this, DD, aD))
        }
      }
      My() {
        const {
          api: DD
        } = this, ED = this.nextFacing;
        DD.forEachEntity(this.visit);
        for (const aD of this.facing) ED.has(aD) || DD.setFacingTolerance(aD, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ED
      }
      dispose() {
        for (const DD of this.facing) this.api.setFacingTolerance(DD, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66874: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => Uv
    });
    var cD = aD(46164);
    const mD = "island";
    var kD = aD(66851);

    function TD(DD, ED, aD) {
      const cD = "local" === ED,
        TD = DD.background,
        nD = ED => TD ? (0, kD.b)(ED[0] - DD.mapOrigin[0], ED[2] - DD.mapOrigin[2], TD.bounds) : [50, 50],
        sD = (DD.insideDungeon ? [] : DD.landmarks).map((DD => {
          var ED, cD;
          return {
            id: DD.id,
            name: aD(DD.visited && DD.nameKey ? null !== (ED = DD.mapLabelKey) && void 0 !== ED ? ED : DD.nameKey : "skyblockGame:mapUnknown"),
            icon: DD.visited && null !== (cD = DD.icon) && void 0 !== cD ? cD : "unknown",
            visited: DD.visited,
            current: !1,
            position: nD(DD.position),
            travelKind: "landmark",
            travelId: DD.id
          }
        })),
        ID = DD.zones.map((ED => {
          var cD;
          return {
            id: ED.id,
            name: aD(ED.visited && ED.nameKey ? ED.nameKey : "skyblockGame:mapUnknown"),
            icon: ED.visited && null !== (cD = ED.icon) && void 0 !== cD ? cD : "unknown",
            visited: ED.visited,
            current: ED.id === DD.zoneId,
            position: ED.position,
            thumbnail: ED.visited ? ED.id : void 0,
            travelKind: "zone",
            travelId: ED.id
          }
        })),
        uD = DD.insideDungeon || !TD ? [] : DD.portals.map((DD => {
          var ED;
          return {
            id: DD.id,
            name: aD(null !== (ED = DD.nameKey) && void 0 !== ED ? ED : "skyblockGame:mapUnknown"),
            icon: DD.visited ? "dungeons" === DD.destination ? "portal_orange" : "portal" : "unknown",
            visited: DD.visited,
            current: !1,
            position: nD(DD.position),
            colour: DD.colour,
            travelKind: "zone",
            travelId: DD.destination
          }
        })),
        yD = cD ? sD : ID,
        SD = yD.filter((DD => DD.visited)).length,
        CD = TD ? (TD.bounds.mapMaxX - TD.bounds.mapMinX) / (TD.bounds.mapMaxZ - TD.bounds.mapMinZ) : 2,
        FD = TD ? JSON.stringify([TD.bounds, DD.mapOrigin]) : "";
      return {
        local: cD,
        points: yD,
        portals: cD ? uD : [],
        progress: yD.length ? aD("skyblockGame:mapDiscovered", {
          current: String(SD),
          total: String(yD.length)
        }) : null,
        percent: yD.length ? 100 * SD / yD.length : 0,
        canTravel: [...yD, ...cD ? uD : []].some((DD => DD.visited && !DD.current)),
        noLandmarks: cD && !DD.insideDungeon && 0 === sD.length,
        background: TD ? {
          imageKey: TD.imageKey,
          fallbackImageKey: DD.zoneId,
          geometryKey: FD,
          label: aD(TD.labelKey),
          colour: TD.backgroundColour,
          ratio: CD
        } : null,
        connections: vD(DD.zones),
        minimap: TD ? {
          imageKey: TD.imageKey,
          fallbackImageKey: DD.zoneId,
          geometryKey: FD,
          label: aD(TD.labelKey),
          colour: TD.backgroundColour,
          caption: aD(DD.zoneId === mD ? "skyblockGame:zoneIsland" : TD.labelKey),
          width: (TD.bounds.mapMaxX - TD.bounds.mapMinX) / TD.minimapSpan * 100 + "%",
          height: (TD.bounds.mapMaxZ - TD.bounds.mapMinZ) / TD.minimapSpan * 100 + "%",
          markers: [...sD, ...uD]
        } : null
      }
    }

    function vD(DD) {
      const ED = new Set;
      return DD.flatMap((aD => aD.connections.flatMap((cD => {
        const mD = DD.find((DD => DD.id === cD)),
          kD = [aD.id, cD].sort().join("|");
        return !mD || ED.has(kD) ? [] : (ED.add(kD), [{
          id: `${aD.id}-${cD}`,
          start: aD.position,
          end: mD.position,
          explored: aD.visited && mD.visited
        }])
      }))))
    }
    var nD = aD(66577);
    class sD extends nD.b {}
    const ID = "skyblockMapView";
    class uD extends sD {
      constructor(DD, ED, aD) {
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(DD, mD, kD), this.requestTravel = ED, this.translate = aD, this.now = TD, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = DD => {
          this.tab = DD, this.feedbackKey = "", this.emit()
        }, this.travel = (DD, ED) => {
          if (!this.map || this.pending || this.ZC) return;
          const aD = ("zone" === DD ? this.map.zones : this.map.landmarks).find((DD => DD.id === ED));
          if (aD) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in aD && !aD.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (aD.visited)
              if ("zone" === DD && ED === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const aD = ++this.nextRequestId;
                this.pending = {
                  requestId: aD,
                  expiresAt: this.now() + cD.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: DD,
                  mapTravelTargetId: ED,
                  mapTravelRequestId: aD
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
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      Wy(DD) {
        var ED;
        if (!this.ZC)
          if ("entities" !== DD.kind)
            if ("open" !== DD.kind) {
              var aD, cD;
              if ("snapshot" === DD.kind)(null === (aD = DD.snapshot) || void 0 === aD ? void 0 : aD.zoneId) !== (null === (cD = this.map) || void 0 === cD ? void 0 : cD.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = DD.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === DD.kind) {
                var mD;
                DD.requestId === (null === (mD = this.pending) || void 0 === mD ? void 0 : mD.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (DD.requestId === (null === (ED = this.pending) || void 0 === ED ? void 0 : ED.requestId)) {
                var kD;
                this.pending = null, this.feedbackKey = null !== (kD = DD.errorKey) && void 0 !== kD ? kD : "", null === DD.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = DD.entities
      }
      My() {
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
          presentation: this.map ? TD(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var yD = aD(148);
    const SD = 67.5 * Math.PI / 180;

    function CD(DD, ED) {
      const aD = Math.abs(DD);
      if (aD > SD || !ED) return null;
      const {
        half: cD,
        pixelsPerTan: mD,
        knee: kD,
        kneeDistance: TD,
        span: vD,
        bend: nD
      } = ED;
      let sD;
      if (aD <= kD) sD = mD * Math.tan(aD);
      else {
        const DD = (aD - kD) / vD;
        sD = TD + (cD - TD) * (1 + nD) * DD / (1 + nD * DD)
      }
      return 50 + Math.sign(DD) * sD * 50 / cD
    }
    class FD {
      constructor(DD, ED) {
        this.map = DD, this.visited = ED, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = ED ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const DD = this.map.getSnapshot().map;
        return !DD || DD.insideDungeon ? [] : DD.landmarks.filter((DD => DD.visited === this.visited)).map((DD => {
          var ED, aD;
          return {
            id: `landmark:${DD.id}`,
            position: DD.position,
            icon: null !== (ED = DD.icon) && void 0 !== ED ? ED : "unknown",
            nameKey: null !== (aD = DD.nameKey) && void 0 !== aD ? aD : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class jD {
      constructor(DD, ED, aD, cD) {
        this.map = DD, this.kind = ED, this.position = aD, this.alive = cD, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = ED, this.range = "enemy" === ED ? 48 : 64, this.limit = 12
      }
      xW(DD) {
        if ("enemy" !== this.kind || this.alive(DD.ND)) return this.position(DD.ND)
      }
      getPoints() {
        const DD = [];
        for (const cD of this.map.getEntities()) {
          if (cD.kind !== this.kind || "enemy" === this.kind && !this.alive(cD.compassEntityId)) continue;
          const mD = this.position(cD.compassEntityId);
          var ED, aD;
          if (mD) DD.push({
            id: `${this.kind}:${cD.compassEntityId}`,
            ND: cD.compassEntityId,
            kind: this.kind,
            icon: null !== (ED = cD.icon) && void 0 !== ED ? ED : cD.npcSkin ? `npc_${cD.npcSkin}` : this.kind,
            displayName: cD.displayName,
            position: mD,
            nameKey: null !== (aD = cD.nameKey) && void 0 !== aD ? aD : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return DD
      }
    }
    class VD {
      constructor(DD) {
        this.map = DD, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const DD = this.map.getSnapshot().map;
        return !DD || DD.insideDungeon ? [] : DD.portals.map((DD => {
          var ED;
          return {
            id: "portal:" + DD.id,
            kind: "portal",
            position: DD.position,
            nameKey: null !== (ED = DD.nameKey) && void 0 !== ED ? ED : "skyblockGame:compassUnvisitedZone",
            icon: DD.visited ? "dungeons" === DD.destination ? "portal_orange" : "portal" : "unknown",
            colour: DD.colour
          }
        }))
      }
    }
    class eD {
      constructor(DD) {
        this.target = DD, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const DD = this.target();
        return DD ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: DD.position,
          nameKey: DD.nameKey
        }] : []
      }
    }

    function bD(DD, ED, aD) {
      return yD.c.computeShortestRotation(aD, (0, yD.vb)([DD[0] - ED[0], 0, DD[2] - ED[2]]))
    }

    function WD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD.position,
        mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bD(cD, ED, aD);
      return {
        ...DD,
        position: cD,
        offset: mD,
        distance: Math.hypot(cD[0] - ED[0], cD[1] - ED[1], cD[2] - ED[2])
      }
    }
    let wD;

    function MD(DD, ED) {
      var aD;
      return (null === (aD = wD) || void 0 === aD ? void 0 : aD.locale) !== ED && (wD = {
        locale: ED,
        near: new Intl.NumberFormat(ED, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(ED, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (DD < 10 ? wD.near : wD.far).format(DD)
    }
    class AD {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(DD) {
        return this.providers.set(DD.id, DD), this.refreshAt = 0, () => {
          this.providers.get(DD.id) === DD && (this.providers.delete(DD.id), this.refreshAt = 0)
        }
      }
      frame(DD, ED, aD) {
        if (aD >= this.refreshAt) {
          this.refreshAt = aD + 200, this.candidates = [];
          for (const ED of this.providers.values()) {
            if (!ED.enabled) continue;
            const aD = ED.getPoints().map((ED => {
              const aD = ED.position;
              return {
                point: ED,
                distance: Math.hypot(aD[0] - DD[0], aD[1] - DD[1], aD[2] - DD[2])
              }
            })).filter((DD => DD.distance <= ED.range)).sort(((DD, ED) => DD.distance - ED.distance)).slice(0, ED.limit);
            for (const {
                point: DD
              }
              of aD) this.candidates.push({
              provider: ED,
              point: DD
            })
          }
        }
        const cD = [];
        for (const {
            point: mD,
            provider: kD
          }
          of this.candidates) {
          if (!kD.enabled) continue;
          const aD = kD.xW ? kD.xW(mD) : mD.position;
          if (!aD) continue;
          const TD = bD(aD, DD, ED);
          Math.abs(TD) <= SD && cD.push(WD(mD, DD, ED, aD, TD))
        }
        return cD
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var PD = aD(5e3),
      ND = aD(70);
    const GD = [{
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
      tD = GD.length;

    function KD(DD) {
      return DD >= tD ? 1 : DD + 1
    }
    const HD = "skyblockQuests",
      QD = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      rD = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function qD(DD) {
      let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const aD = Math.max(0, Math.floor(DD)),
        cD = Math.floor(aD % 1e3 / 100),
        mD = Math.floor(aD / 1e3),
        kD = mD % 60,
        TD = Math.floor(mD / 60),
        vD = TD % 60,
        nD = Math.floor(TD / 60),
        sD = DD => DD < 10 ? `0${DD}` : String(DD),
        ID = ED ? `.${cD}` : "";
      return nD > 0 ? `${nD}:${sD(vD)}:${sD(kD)}${ID}` : `${vD}:${sD(kD)}${ID}`
    }
    const BD = "skyblockDevQuests",
      JD = "none",
      RD = {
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
      XD = "Compressed Messy Stone",
      oD = {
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
      LD = ["Stone", "Diorite", "Andesite", "Granite"],
      xD = new Set(LD),
      iD = (Object.keys(oD), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const zD = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function fD(DD, ED) {
      const aD = Math.floor(5 * DD / (2 * ED + 1));
      return Math.min(4, Math.max(0, aD))
    }
    var lD = aD(727);
    var hD = aD(14089);
    var YD = aD(66217),
      UD = aD(66211),
      pD = aD(4997),
      gD = aD(28),
      ZD = aD(13822);
    const OD = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      dD = 1e3;

    function DE(DD) {
      return Math.max(0, DD)
    }

    function EE(DD) {
      return 1 + .01 * DE(DD)
    }

    function aE(DD) {
      return 1 + .005 * DE(DD)
    }

    function cE(DD) {
      return 1 + .005 * DE(DD)
    }

    function mE(DD) {
      return .01 * DE(DD)
    }

    function kE(DD) {
      return 150 / (150 + DE(DD))
    }

    function TE(DD) {
      return 1 + .002 * DE(DD)
    }

    function vE(DD) {
      return Math.round(10 * DD) / 10
    }

    function nE(DD, ED) {
      switch (DD) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: vE(100 * (aE(ED) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: vE(100 * (EE(ED) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: vE(100 * (cE(ED) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: vE(100 * mE(ED))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: vE(100 * (1 - kE(ED)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: vE(100 * (TE(ED) - 1))
          }
      }
    }

    function sE(DD) {
      return "farming" === DD ? 200 : 100
    }

    function IE(DD, ED) {
      if (!Number.isSafeInteger(DD) || DD < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const aD = sE(ED),
        cD = DD => function(DD, ED) {
          return sE(DD) * ED * (ED + 1) / 2
        }(ED, DD);
      let mD = Math.min(dD, Math.floor((Math.sqrt(8 * DD / aD + 1) - 1) / 2));
      return mD < dD && cD(mD + 1) <= DD ? mD++ : cD(mD) > DD && mD--, {
        totalXp: DD,
        level: mD,
        xpIntoLevel: DD - cD(mD),
        xpForNextLevel: mD === dD ? null : aD * (mD + 1)
      }
    }
    const uE = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function yE(DD) {
      return uE.has(DD)
    }
    const SE = new Set(yD.ib);

    function CE(DD) {
      return SE.has(DD)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const FE = {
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
      jE = {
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
      VE = {
        ...jE,
        ...Object.fromEntries(Object.entries(iD).map((DD => {
          let [ED, aD] = DD;
          return [ED, 9 * jE[aD]]
        })))
      },
      eE = {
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
      bE = {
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
    const WE = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      wE = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function ME(DD) {
      return `rgb(${wE[DD].join(", ")})`
    }

    function AE(DD, ED, aD) {
      if (!aD) return DD(ED);
      const cD = {};
      for (const [mD, kD] of Object.entries(aD)) cD[mD] = "string" === typeof kD ? kD : DD(kD.translationKey);
      return DD(ED, cD)
    }
    class PE {
      constructor(DD, ED) {
        this.now = DD, this.getJournal = ED, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(DD) {
        const ED = NE(DD);
        if (ED) this.pending.push(DD);
        else {
          const ED = this.pending.findIndex(NE);
          this.pending.splice(-1 === ED ? this.pending.length : ED, 0, DD)
        }
        return (null === this.current || null !== this.followUp && !ED) && (this.advance(), !0)
      }
      setHeld(DD) {
        return this.held = DD, !DD && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      My() {
        const DD = this.getJournal(),
          ED = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === ED ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === ED || void 0 === ED ? void 0 : ED.kind) && DD && DD.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === ED || void 0 === ED ? void 0 : ED.kind)) {
          const DD = this.findFollowUp(this.current);
          if ("step" !== (null === DD || void 0 === DD ? void 0 : DD.kind) || DD.questId !== ED.questId || DD.step.id !== ED.step.id) return this.showFollowUp(DD, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(DD, ED, aD) {
        var cD, mD, kD, TD;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, DD, aD);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, DD);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, DD, ED);
        const {
          questCompletionKind: vD,
          questCompletionNameKey: nD
        } = this.current, sD = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, ID = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, uD = "step" === (null === (cD = this.followUp) || void 0 === cD ? void 0 : cD.kind) ? this.followUp : null, yD = "explore" === (null === (mD = this.followUp) || void 0 === mD ? void 0 : mD.kind);
        let SD;
        return SD = yD ? DD("skyblockGame:questExploreTitle") : null !== uD ? "quest" === vD ? DD("skyblockGame:questNextQuestTitle", {
          quest: DD(uD.questNameKey)
        }) : DD("skyblockGame:questNextStepTitle") : DD("started" === vD ? "skyblockGame:questStartedTitle" : "quest" === vD ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? vD : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: SD,
          name: yD ? ED("skyblockGame:questExploreName") : null !== uD ? AE(ED, uD.step.nameKey, uD.step.nameParams) : AE(ED, nD, sD),
          description: yD ? ED("skyblockGame:questExploreDescription") : null === uD ? null : AE(ED, uD.step.descriptionKey, uD.step.descriptionParams),
          reward: null === this.followUp && ID > 0 ? ED("skyblockGame:questCoinRewardSuffix", {
            amount: ID.toLocaleString(aD)
          }) : null,
          iconItem: null !== (kD = null === uD || void 0 === uD ? void 0 : uD.step.questIconItem) && void 0 !== kD ? kD : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== uD && (null === (TD = this.getJournal()) || void 0 === TD ? void 0 : TD.trackedQuestId) === uD.questId ? uD.step.nameKey : null
        }
      }
      getSkillLevelView(DD, ED, aD) {
        let {
          skill: cD,
          beforeLevel: mD,
          level: kD
        } = DD;
        const TD = nE(cD, mD),
          vD = nE(cD, kD);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: ED(`skyblockGame:${cD}`),
          name: ED("skyblockGame:skillLevelUp", {
            to: kD.toLocaleString(aD)
          }),
          description: TD.percent === vD.percent ? null : ED(`${vD.translationKey}Change`, {
            before: TD.percent.toLocaleString(aD),
            after: vD.percent.toLocaleString(aD)
          }),
          reward: null,
          iconItem: WE[cD],
          accent: ME(cD),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(DD, ED) {
        let {
          landmarkNameKey: aD
        } = DD;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: ED("skyblockGame:landmarkDiscovered"),
          name: ED(aD),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(DD, ED, aD) {
        let {
          titleKey: cD,
          textKey: mD,
          params: kD = {},
          nameKeys: TD = {},
          iconItem: vD = null
        } = DD;
        const nD = {
          ...kD
        };
        for (const [sD, ID] of Object.entries(TD)) nD[sD] = ED(ID);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: ED(cD),
          name: aD(mD, nD),
          description: null,
          reward: null,
          iconItem: vD,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var DD;
        if (null !== this.followUp) return 5600;
        switch (null === (DD = this.current) || void 0 === DD ? void 0 : DD.questCompletionKind) {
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
      showFollowUp(DD, ED) {
        null === DD || this.held ? this.advance() : (this.followUp = DD, this.token++, this.shownAt = this.now(), this.expiresAt = null !== ED && void 0 !== ED ? ED : this.shownAt + this.durationMs())
      }
      findFollowUp(DD) {
        var ED;
        const aD = this.getJournal();
        if (!aD || this.hasPendingQuestPopup() || NE(DD)) return null;
        const cD = "started" === DD.questCompletionKind ? aD.active.some((ED => ED.id === DD.questCompletionQuestId)) : "quest" === DD.questCompletionKind ? aD.completed.some((ED => ED.id === DD.questCompletionQuestId)) : [...aD.active, ...aD.completed].some((ED => ED.id === DD.questCompletionQuestId && ED.subquests.some((ED => ED.id === DD.questCompletionStepId && "completed" === ED.status))));
        if (!cD) return null;
        if ("quest" === DD.questCompletionKind && 0 === aD.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const mD = aD.active.find((DD => DD.id === aD.trackedQuestId)),
          kD = null !== (ED = null === mD || void 0 === mD ? void 0 : mD.subquests.find((DD => "ready" === DD.status))) && void 0 !== ED ? ED : null === mD || void 0 === mD ? void 0 : mD.subquests.find((DD => "active" === DD.status));
        return kD ? {
          kind: "step",
          questId: mD.id,
          questNameKey: mD.nameKey,
          step: kD
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((DD => !NE(DD)))
      }
      advance() {
        var DD;
        this.current = this.held ? null : null !== (DD = this.pending.shift()) && void 0 !== DD ? DD : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function NE(DD) {
      return GE(DD.questCompletionKind)
    }

    function GE(DD) {
      return "skillLevel" === DD || "landmark" === DD || "npcNote" === DD
    }
    var tE = aD(66619),
      KE = aD(66686);
    const HE = "undefined" !== typeof window && "changed" === new URLSearchParams(window.location.search).get("skyNavWrites");
    class QE {
      constructor(DD, ED) {
        this.element = DD, this.changedOnly = ED, this.written = new Map
      }
      repeats(DD, ED) {
        return !!this.changedOnly && (this.written.get(DD) === ED || (this.written.set(DD, ED), !1))
      }
      style(DD, ED) {
        this.repeats(DD, ED) || (this.element.style[DD] = ED)
      }
      variable(DD, ED) {
        this.repeats(DD, ED) || this.element.style.setProperty(DD, ED)
      }
      toggleClass(DD, ED) {
        this.repeats(DD, ED) || this.element.classList.toggle(DD, ED)
      }
      hidden(DD) {
        this.repeats("hidden", DD) || this.element.hidden === DD || (this.element.hidden = DD)
      }
      text(DD) {
        this.repeats("text", DD) || this.element.textContent === DD || (this.element.textContent = DD)
      }
      title(DD) {
        this.repeats("title", DD) || this.element.title === DD || (this.element.title = DD)
      }
    }
    var rE = aD(66421),
      qE = aD(4707);
    const BE = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function JE(DD) {
      const ED = new qE.f(DD);
      return {
        radius: 45,
        squareness: 3,
        wobbles: BE.map((DD => {
          let {
            lobes: aD,
            amount: cD
          } = DD;
          return {
            lobes: aD[Math.floor(ED.next() * aD.length)],
            amount: cD[0] + ED.next() * (cD[1] - cD[0]),
            phase: 2 * ED.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function RE(DD) {
      let {
        radius: ED,
        squareness: aD,
        wobbles: cD,
        samples: mD
      } = DD;
      const kD = [];
      for (let TD = 0; TD < mD; TD++) {
        const DD = 2 * Math.PI * TD / mD,
          vD = Math.cos(DD),
          nD = Math.sin(DD),
          sD = ED * (Math.abs(vD) ** aD + Math.abs(nD) ** aD) ** (-1 / aD) * cD.reduce(((ED, aD) => {
            let {
              lobes: cD,
              amount: mD,
              phase: kD
            } = aD;
            return ED + mD * Math.sin(cD * DD + kD)
          }), 1);
        kD.push(`${(50+sD*vD).toFixed(2)} ${(50+sD*nD).toFixed(2)}`)
      }
      return `M${kD.join("L")}Z`
    }
    var XE = aD(3836);
    const oE = `${aD(7400).x}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class LE {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HE;
        this.changedOnly = DD, this.compassSpacing = 1, this.compassSize = {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.ZC = !1, this.mountCompass = DD => {
          var ED;
          if (null === (ED = this.stopLayout) || void 0 === ED || ED.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !DD || this.ZC) return;
          const aD = DD.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: this.part(DD),
            track: aD,
            label: this.part(DD.querySelector(".SkyblockCompassLabel"))
          }, aD.replaceChildren();
          for (let mD = 0; mD < 4; mD++) {
            const DD = document.createElement("span");
            DD.className = "SkyblockCompassCardinal", aD.appendChild(DD), this.cardinals.push(this.part(DD))
          }
          const cD = (0, rE.b)(oE, [DD], this.layout);
          this.stopLayout = () => {
            cD(), aD.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = DD => {
          var ED;
          if (null === (ED = this.stopTerrain) || void 0 === ED || ED.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, DD && !this.ZC && (this.terrain = this.part(DD), this.changedOnly)) {
            const ED = new ResizeObserver((() => {
              this.terrainShown = DD.offsetWidth > 0, this.render(this.frame)
            }));
            ED.observe(DD), this.stopTerrain = () => {
              ED.disconnect()
            }
          }
          this.render(this.frame)
        }, this.mountMinimapSearchArea = DD => {
          this.mountSearchArea("minimap", DD)
        }, this.mountMapSearchArea = DD => {
          this.mountSearchArea("map", DD)
        }, this.mountPlayer = DD => {
          this.player = DD && !this.ZC ? this.part(DD) : null, this.render(this.frame)
        }, this.mountWaypoint = DD => {
          var ED, aD;
          if (null === (ED = this.stopWaypoint) || void 0 === ED || ED.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !DD || this.ZC) return;
          const cD = DD.querySelector(".SkyblockQuestWaypointMarker");
          cD.replaceChildren((0, KE.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: this.part(DD),
            marker: this.part(cD),
            clip: this.part(DD.querySelector(".SkyblockQuestWaypointTextClip")),
            text: this.part(DD.querySelector(".SkyblockQuestWaypointText")),
            label: this.part(DD.querySelector(".SkyblockQuestWaypointLabel")),
            distance: this.part(DD.querySelector(".SkyblockQuestWaypointDistance")),
            hint: this.part(DD.querySelector(".SkyblockQuestWaypointHint"))
          };
          const mD = () => {
              this.waypointMarkerSize = {
                width: cD.offsetWidth,
                height: cD.offsetHeight
              }, this.waypointInset = {
                x: cD.offsetWidth / 2 + 8,
                top: cD.offsetHeight + 8,
                bottom: 8
              }
            },
            kD = new ResizeObserver((() => {
              mD(), this.render(this.frame)
            }));
          kD.observe(cD, {
            box: "border-box"
          });
          const TD = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", TD), null === (aD = window.visualViewport) || void 0 === aD || aD.addEventListener("resize", TD), this.stopWaypoint = () => {
            var DD;
            kD.disconnect(), window.removeEventListener("resize", TD), null === (DD = window.visualViewport) || void 0 === DD || DD.removeEventListener("resize", TD)
          }, TD(), mD(), this.render(this.frame)
        }, this.mountWaypointOrigin = DD => {
          var ED;
          if (null === (ED = this.stopWaypointOrigin) || void 0 === ED || ED.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = DD && !this.ZC ? Number(DD.dataset.notificationToken) : null, DD && !this.ZC && !(0, XE.e)()) {
            const ED = {
              nameKey: DD.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = ED;
            const aD = () => {
                const aD = DD.getBoundingClientRect();
                ED.x = (aD.left + aD.width / 2) / window.innerWidth * 100, ED.y = (aD.top + aD.height / 2) / window.innerHeight * 100
              },
              cD = new ResizeObserver(aD);
            cD.observe(DD.parentElement), cD.observe(DD), window.addEventListener("resize", aD), this.stopWaypointOrigin = () => {
              cD.disconnect(), window.removeEventListener("resize", aD)
            }, aD()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const DD = this.compass.root.element,
            ED = getComputedStyle(DD),
            aD = getComputedStyle(document.documentElement),
            cD = parseFloat(aD.fontSize),
            mD = parseFloat(ED.getPropertyValue("--compass-icon-size")) * cD,
            kD = "1" === ED.getPropertyValue("--compass-fit-top").trim(),
            TD = kD ? 1 : 8,
            vD = Array.from(document.querySelectorAll(oE), (DD => {
              var ED;
              return (null !== (ED = DD.querySelector(".MiddleTextTop")) && void 0 !== ED ? ED : DD).getBoundingClientRect()
            })).filter((DD => DD.width > 0 && DD.height > 0));
          let nD = (parseFloat(aD.getPropertyValue("--notchTop")) || 0) + TD,
            sD = "";
          if (kD) {
            const ED = window.innerWidth / 2,
              aD = DD.getBoundingClientRect().height,
              kD = [nD, ...vD.map((DD => Math.max(nD, DD.bottom + TD)))].sort(((DD, ED) => DD - ED));
            for (const DD of kD) {
              let kD = ED - 8;
              for (const cD of vD) cD.bottom + TD <= DD || cD.top >= DD + aD + TD || (kD = Math.min(kD, cD.right <= ED ? ED - cD.right - 8 : cD.left - ED - 8));
              const ID = 2 * kD - mD;
              if (ID >= 16 * cD) {
                sD = `${ID}px`, nD = DD;
                break
              }
            }
          }
          DD.style.maxWidth !== sD && (DD.style.maxWidth = sD);
          const ID = DD.getBoundingClientRect(),
            uD = this.compassSize.trackHalfWidth;
          if (ID.width > 0) {
            const DD = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: DD.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * mD / DD.width
          }
          if (!sD)
            for (const yD of vD) yD.right > ID.left - 8 && yD.left < ID.right + 8 && (nD = Math.max(nD, yD.bottom + TD));
          DD.style.top = `${nD}px`, this.compassSize.trackHalfWidth !== uD && this.render(this.frame)
        }
      }
      part(DD) {
        return new QE(DD, this.changedOnly)
      }
      mountSearchArea(DD, ED) {
        this.searchAreas[DD] = ED && !this.ZC ? this.part(ED) : null, this.render(this.frame)
      }
      render(DD) {
        if (this.ZC) return;
        if (this.frame = DD, this.compass && (this.compass.root.hidden(!DD), DD)) {
          const ED = this.compassSize.trackHalfWidth / 50;
          DD.compass.cardinals.forEach(((DD, aD) => {
            const cD = this.cardinals[aD];
            cD.text(DD.name), cD.hidden(DD.hidden), DD.hidden || cD.style("translate", DD.left * ED + "px")
          }));
          const aD = ++this.compassFrames;
          DD.compass.markers.forEach(((cD, mD) => {
            var kD;
            let TD = this.markers.get(cD.id);
            if (!TD) {
              const DD = document.createElement("span");
              DD.className = "SkyblockCompassMarker", TD = {
                part: this.part(DD),
                icon: "",
                seen: aD
              }, this.markers.set(cD.id, TD), this.compass.track.appendChild(DD)
            }
            TD.seen = aD;
            const {
              part: vD
            } = TD;
            TD.icon !== cD.icon && (TD.icon = cD.icon, vD.element.dataset.icon = cD.icon, vD.element.replaceChildren((0, KE.c)(cD.icon))), vD.style("color", null !== (kD = cD.colour) && void 0 !== kD ? kD : ""), vD.style("translate", cD.left * ED + "px"), vD.style("zIndex", String(DD.compass.markers.length - mD)), vD.title(cD.name)
          }));
          for (const [DD, cD] of this.markers) cD.seen !== aD && (cD.part.element.remove(), this.markers.delete(DD));
          this.compass.label.text(DD.compass.label)
        }
        this.terrain && (this.terrain.hidden(!(null !== DD && void 0 !== DD && DD.player)), null !== DD && void 0 !== DD && DD.player && this.terrainShown && (this.terrain.style("transform", (0, kD.f)(DD.player)), this.terrain.variable("--minimap-icon-rotation", -DD.player.rotation + "rad")));
        const ED = null === DD || void 0 === DD ? void 0 : DD.searchArea;
        for (const aD of [this.terrainShown ? this.searchAreas.minimap : null, this.searchAreas.map])
          if (aD && (aD.hidden(!ED), ED)) {
            this.searchAreaPath.seed !== ED.shapeSeed && (this.searchAreaPath = {
              seed: ED.shapeSeed,
              d: RE(JE(ED.shapeSeed))
            });
            const {
              element: DD
            } = aD;
            if (DD.dataset.shapeSeed !== ED.shapeSeed) {
              DD.dataset.shapeSeed = ED.shapeSeed;
              for (const ED of DD.querySelectorAll("path")) ED.setAttribute("d", this.searchAreaPath.d)
            }
            aD.style("left", `${ED.left}%`), aD.style("top", `${ED.top}%`), aD.style("width", `${ED.width}%`), aD.style("height", `${ED.height}%`)
          } if (this.player && (this.player.hidden(!(null !== DD && void 0 !== DD && DD.player) || DD.player.hidden), null !== DD && void 0 !== DD && DD.player && (this.player.style("left", `${DD.player.left}%`), this.player.style("top", `${DD.player.top}%`), this.player.variable("--map-player-rotation", -DD.player.rotation + "rad"))), this.waypoint) {
          const {
            root: ED,
            marker: aD,
            clip: cD,
            text: mD,
            label: kD,
            distance: TD,
            hint: vD
          } = this.waypoint, nD = !(null !== DD && void 0 !== DD && DD.waypoint) || null !== DD.waypoint.popupToken && DD.waypoint.popupToken !== this.waypointOriginToken;
          ED.hidden(nD);
          let sD = 1;
          const ID = this.waypointLaunch;
          if (!nD && ID && DD.waypoint.nameKey === ID.nameKey) {
            const DD = performance.now();
            ID.startedAt ??= DD, sD = Math.min(1, Math.max(0, (DD - ID.startedAt - 450) / 1e3)), aD.style("opacity", String(Math.min(1, (DD - ID.startedAt) / 150))), 1 === sD && (this.waypointLaunch = null)
          } else aD.style("opacity", ""), ID && null !== ID.startedAt && (this.waypointLaunch = null);
          if (ED.toggleClass("Launching", sD < 1), null !== DD && void 0 !== DD && DD.waypoint) {
            const ED = this.waypointInset,
              nD = "quest_talk" === DD.waypoint.markerIcon ? function(DD, ED, aD) {
                if (!DD.text || null === DD.blockHeight || 0 === DD.nearness) return DD;
                const cD = DD.blockHeight / 100 * aD.height,
                  mD = -DD.nearness * (xE * cD + ED.width / 2),
                  kD = DD.nearness * (iE * cD + ED.height / 2);
                return {
                  ...DD,
                  text: {
                    x: DD.text.x + mD / aD.width * 100,
                    y: DD.text.y + kD / aD.height * 100
                  }
                }
              }(DD.waypoint, this.waypointMarkerSize, this.viewport) : DD.waypoint,
              uD = (0, tE.c)(nD, ED, this.viewport),
              yD = sD * sD * (3 - 2 * sD),
              SD = sD < 1 ? ID.x + (uD.x - ID.x) * yD : uD.x,
              CD = sD < 1 ? ID.y + (uD.y - ID.y) * yD : uD.y;
            aD.style("translate", `${SD}vw ${CD}vh`), cD.style("clipPath", `inset(${ED.top}px ${ED.x}px ${ED.bottom}px)`), mD.hidden(sD < 1 || !DD.waypoint.text), mD.style("opacity", String(1 - DD.waypoint.nearness)), DD.waypoint.text && mD.style("translate", `${DD.waypoint.text.x}vw ${DD.waypoint.text.y}vh`), kD.text(DD.waypoint.name), this.markerIcon !== DD.waypoint.markerIcon && (this.markerIcon = DD.waypoint.markerIcon, aD.element.replaceChildren((0, KE.c)(this.markerIcon))), TD.text(DD.waypoint.distance), vD.hidden(null === DD.waypoint.hint), null !== DD.waypoint.hint && vD.text(DD.waypoint.hint)
          }
        }
      }
      dispose() {
        var DD, ED, aD;
        this.mountWaypointOrigin(null), this.render(null), null === (DD = this.stopLayout) || void 0 === DD || DD.call(this), this.stopLayout = null, null === (ED = this.stopWaypoint) || void 0 === ED || ED.call(this), this.stopWaypoint = null, this.compass = null, null === (aD = this.stopTerrain) || void 0 === aD || aD.call(this), this.stopTerrain = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.ZC = !0
      }
    }
    const xE = .55,
      iE = .6;
    var zE = aD(66848);
    const fE = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class lE {
      constructor(DD, ED, aD, cD) {
        this.map = DD, this.quests = ED, this.compass = aD, this.display = new LE, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.ZC = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
          metres: new Map,
          tenths: new Map
        }, this.translate = cD
      }
      setTranslator(DD, ED) {
        this.translate = DD, this.locale = ED, this.metresFormat = new Intl.NumberFormat(ED), this.texts.clear(), this.distanceTexts.metres.clear(), this.distanceTexts.tenths.clear()
      }
      translateCached(DD) {
        let ED = this.texts.get(DD);
        return void 0 === ED && (ED = this.translate(DD), this.texts.set(DD, ED)), ED
      }
      distanceText(DD, ED) {
        const aD = this.distanceTexts[ED],
          cD = Math.round("tenths" === ED ? 10 * DD : DD);
        let mD = aD.get(cD);
        if (void 0 === mD) {
          aD.size >= 500 && aD.clear();
          const kD = "tenths" === ED ? MD(DD, this.locale) : this.metresFormat.format(cD);
          mD = this.translate("skyblockGame:waypointDistance", {
            distance: kD
          }), aD.set(cD, mD)
        }
        return mD
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(DD, ED, aD) {
        if (this.ZC) return;
        if (!DD) return this.snapshot = null, void this.display.render(null);
        const cD = this.map.getSnapshot().map,
          mD = aD.cameraHeading,
          TD = function(DD) {
            const ED = DD.trackHalfWidth;
            if (ED <= 0) return null;
            const aD = DD.screenHalfWidth / (DD.tanHalfFovX * Math.max(.5, Math.cos(DD.pitch))),
              cD = Math.min(Math.atan(.6 * ED / aD), .75 * SD),
              mD = aD * Math.tan(cD),
              kD = SD - cD;
            return {
              half: ED,
              pixelsPerTan: aD,
              knee: cD,
              kneeDistance: mD,
              span: kD,
              bend: Math.max(0, aD * kD / (Math.cos(cD) ** 2 * (ED - mD)) - 1)
            }
          }({
            ...this.display.compassSize,
            tanHalfFovX: aD.tanHalfFovX,
            pitch: aD.cameraPitch
          }),
          vD = [];
        if (cD)
          for (const kD of this.compass.frame(DD, mD, ED)) {
            const DD = CD(kD.offset, TD);
            null !== DD && vD.push({
              ...kD,
              left: DD
            })
          }
        const nD = function(DD, ED) {
            const aD = [],
              cD = DD => "quest" === DD.kind ? DD.distance - 1 : DD.distance,
              mD = [...DD].sort(((DD, ED) => cD(DD) - cD(ED) || DD.id.localeCompare(ED.id)));
            for (const kD of mD) {
              let DD = !1;
              if ("quest" !== kD.kind)
                for (const cD of aD)
                  if (Math.abs(cD.left - kD.left) < ED) {
                    DD = !0;
                    break
                  } DD || aD.push(kD)
            }
            return aD
          }(vD, this.display.compassSpacing),
          sD = function(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              aD = null;
            for (const cD of DD) Math.abs(cD.offset) <= ED && (!aD || cD.distance < aD.distance || cD.distance === aD.distance && Math.abs(cD.offset) < Math.abs(aD.offset)) && (aD = cD);
            return aD
          }(nD),
          ID = DD => {
            var ED;
            return null !== (ED = DD.displayName) && void 0 !== ED ? ED : this.translateCached(DD.nameKey)
          },
          uD = {
            compass: {
              markers: nD.map((DD => ({
                id: DD.id,
                icon: DD.icon,
                colour: DD.colour,
                name: ID(DD),
                left: DD.left
              }))),
              cardinals: zE.d.map((DD => {
                let {
                  name: ED,
                  bearing: aD
                } = DD;
                const cD = CD(yD.c.computeShortestRotation(mD, aD), TD);
                return {
                  name: ED,
                  left: null !== cD && void 0 !== cD ? cD : 0,
                  hidden: null === cD
                }
              })),
              label: sD ? `${ID(sD)} \xb7 ${this.distanceText(sD.distance,sD.distance<10?"tenths":"metres")}` : ""
            },
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== cD && void 0 !== cD && cD.background) {
          const ED = DD[0] - cD.mapOrigin[0],
            aD = DD[2] - cD.mapOrigin[2],
            [TD, vD] = (0, kD.b)(ED, aD, cD.background.bounds);
          uD.player = {
            left: TD,
            top: vD,
            hidden: TD < 0 || vD < 0 || TD > 100 || vD > 100,
            rotation: (0, kD.d)(mD)
          }
        }
        const {
          waypoint: FD
        } = this.quests.getSnapshot();
        if ("search" === (null === FD || void 0 === FD ? void 0 : FD.questMarkerIcon) && null !== cD && void 0 !== cD && cD.background) {
          const {
            bounds: DD
          } = cD.background, [ED, aD] = (0, kD.b)(FD.position[0] - cD.mapOrigin[0], FD.position[2] - cD.mapOrigin[2], DD);
          uD.searchArea = {
            left: ED,
            top: aD,
            width: 6400 / (DD.mapMaxX - DD.mapMinX),
            height: 6400 / (DD.mapMaxZ - DD.mapMinZ),
            shapeSeed: FD.nameKey
          }
        }
        const jD = this.quests.getNotificationSnapshot(),
          VD = "completion" === (null === jD || void 0 === jD ? void 0 : jD.phase) && !GE(jD.kind);
        if (FD && !VD) {
          const {
            position: ED
          } = FD, cD = Math.hypot(ED[0] - DD[0], ED[1] - DD[1], ED[2] - DD[2]), mD = "talk" === FD.questMarkerIcon ? Math.min(1, Math.max(0, (10 - cD) / 5)) : 0, kD = aD.projectWorldPosToViewport(ED), TD = mD > 0 && kD ? aD.projectWorldPosToViewport([ED[0], ED[1] - 1, ED[2]]) : null, {
            x: vD,
            y: nD
          } = null !== kD && void 0 !== kD ? kD : aD.projectWorldPosToScreenPos(ED);
          uD.waypoint = {
            x: vD,
            y: nD,
            text: kD,
            nearness: mD * mD * (3 - 2 * mD),
            blockHeight: kD && TD ? TD.y - kD.y : null,
            name: this.translateCached(FD.nameKey),
            nameKey: FD.nameKey,
            markerIcon: FD.questMarkerIcon ? fE[FD.questMarkerIcon] : "quest",
            popupToken: (null === jD || void 0 === jD ? void 0 : jD.waypointNameKey) === FD.nameKey ? jD.token : null,
            distance: this.distanceText(cD, "metres"),
            hint: "search" === FD.questMarkerIcon && Math.hypot(ED[0] - DD[0], ED[2] - DD[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = uD, this.display.render(uD)
      }
      dispose() {
        this.ZC = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const hE = "skyblockSkillsView";
    class YE extends sD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          aD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD => DD,
          cD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          mD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD => DD;
        super(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = ED, this.translate = aD, this.locale = cD, this.itemName = mD, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = DD => {
          this.selected = DD, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(DD, ED, aD) {
        this.translate = DD, ED !== this.locale && (this.numberFormat = new Intl.NumberFormat(ED)), this.locale = ED, this.itemName = aD, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(DD) {
        let ED = this.skillText.get(DD);
        return ED || (ED = {
          label: this.translate(`skyblockGame:${DD}`),
          description: this.translate(`skyblockGame:${DD}Description`)
        }, this.skillText.set(DD, ED)), ED
      }
      sources(DD) {
        if ("mining" === DD || "fishing" === DD) return this.buildSources(DD);
        let ED = this.sourceText.get(DD);
        return ED || (ED = this.buildSources(DD), this.sourceText.set(DD, ED)), ED
      }
      buildSources(DD) {
        const ED = this.translate;
        return "exploration" === DD ? [ED("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), ED("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === DD ? [ED("skyblockGame:logSource", {
          xp: this.number(FE["Maple Log"])
        })] : "combat" === DD ? [ED("skyblockGame:creatureKillSource"), ED("skyblockGame:noEnvironmentalXp")] : "farming" === DD ? [ED("skyblockGame:cropSource", {
          xp: this.number(eE["Wheat|FreshlyGrown"])
        }), ED("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), ED("skyblockGame:noYoungCropXp")] : Object.entries("mining" === DD ? VE : bE).map((DD => {
          let [aD, cD] = DD;
          return ED("skyblockGame:itemXpSource", {
            item: this.itemName(aD),
            xp: this.number(cD)
          })
        }))
      }
      number(DD) {
        return this.numberFormat.format(DD)
      }
      benefit(DD, ED) {
        const aD = nE(DD, ED);
        return this.translate(aD.translationKey, {
          bonus: this.number(aD.percent)
        })
      }
      Wy(DD) {
        if (!this.ZC) {
          if ("snapshot" === DD.kind) this.progress = DD.progress, this.pending.clear(), this.recent = null;
          else if ("award" === DD.kind && this.progress) {
            const {
              award: ED
            } = DD;
            this.progress = {
              ...this.progress,
              [ED.skill]: ED.after
            };
            for (const [DD, cD] of this.pending) cD.skill === ED.skill && this.pending.delete(DD);
            const aD = ED.after.level > ED.before.level;
            this.recordGain(ED.skill, ED.amount, aD ? ++this.nextLevelUpToken : null), aD && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: ED.skill,
              beforeLevel: ED.before.level,
              level: ED.after.level
            })
          } else {
            if ("rejectBlock" === DD.kind) return void this.rejectBlock(DD.position);
            if ("open" === DD.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(DD, ED, aD) {
        if (!this.progress || this.ZC || aD) return;
        const cD = function(DD, ED) {
          const aD = DD.split("|")[0];
          return "Air" === ED || ED === `Barkless ${DD}` ? Object.hasOwn(FE, aD) ? {
            skill: "foraging",
            amount: FE[aD]
          } : "Air" !== ED ? null : Object.hasOwn(VE, DD) ? {
            skill: "mining",
            amount: VE[DD]
          } : yE(DD) ? {
            skill: "farming",
            amount: 10
          } : CE(DD) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(eE, DD) ? {
            skill: "farming",
            amount: eE[DD]
          } : Object.hasOwn(oD, DD) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(ED, "Air");
        if (!cD) return;
        const mD = DD.join(",");
        if (this.pending.has(mD)) return;
        const kD = this.predictedProgress(cD.skill).totalXp + cD.amount;
        Number.isSafeInteger(kD) && (this.pending.set(mD, {
          ...cD,
          expires: this.now() + 2e3
        }), this.recordGain(cD.skill, 0), this.emit())
      }
      rejectBlock(DD) {
        this.pending.delete(DD.join(",")) && this.emit()
      }
      My() {
        if (this.ZC) return;
        let DD = !1;
        for (const [ED, aD] of this.pending) aD.expires <= this.now() && (this.pending.delete(ED), DD = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, DD = !0), DD && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(DD, ED) {
        var aD, cD;
        let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kD = (null === (aD = this.recent) || void 0 === aD ? void 0 : aD.skill) === DD && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          TD = (null === (cD = this.recent) || void 0 === cD ? void 0 : cD.skill) === DD && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: DD,
          confirmed: kD + ED,
          expires: this.now() + 3e3,
          levelUpToken: null !== mD && void 0 !== mD ? mD : TD
        }
      }
      pendingXp(DD) {
        let ED = 0;
        for (const aD of this.pending.values()) aD.skill === DD && (ED += aD.amount);
        return ED
      }
      predictedProgress(DD) {
        const ED = this.progress[DD],
          aD = this.pendingXp(DD);
        return aD ? IE(ED.totalXp + aD, DD) : ED
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var DD, ED, aD;
        const cD = this.progress ? OD.map((DD => {
            const ED = this.predictedProgress(DD);
            return {
              ...this.text(DD),
              icon: WE[DD],
              benefit: this.benefit(DD, ED.level),
              sources: this.sources(DD),
              id: DD,
              selected: DD === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(ED.level)
              }),
              xp: null === ED.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(ED.xpIntoLevel),
                target: this.number(ED.xpForNextLevel)
              }),
              percent: null === ED.xpForNextLevel ? 100 : Math.min(100, ED.xpIntoLevel / ED.xpForNextLevel * 100)
            }
          })) : [],
          mD = cD.find((DD => {
            var ED;
            return DD.id === (null === (ED = this.recent) || void 0 === ED ? void 0 : ED.skill)
          })),
          kD = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: cD,
          detail: null !== (DD = cD.find((DD => DD.selected))) && void 0 !== DD ? DD : null,
          overallLevel: this.progress ? OD.reduce(((DD, ED) => DD + this.predictedProgress(ED).level), 0) : null,
          hud: mD && kD > 0 ? {
            skill: mD,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(kD)
            }),
            levelUpToken: null !== (ED = null === (aD = this.recent) || void 0 === aD ? void 0 : aD.levelUpToken) && void 0 !== ED ? ED : null,
            colour: ME(mD.id)
          } : null
        }
      }
    }
    const UE = Math.max(1600, 600, 950) + 400,
      pE = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      gE = "skyblockQuestsView",
      ZE = "skyblockQuestNotificationView";
    class OE extends sD {
      constructor(DD, ED, aD) {
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          vD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(DD, mD, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = ED, this.translate = aD, this.now = kD, this.locale = TD, this.publishNotification = vD, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var DD, ED;
          this.selected = null !== (DD = null === (ED = this.authoritative) || void 0 === ED ? void 0 : ED.trackedQuestId) && void 0 !== DD ? DD : null, this.show()
        }, this.select = DD => {
          this.selected = DD, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const DD = this.snapshot.detail;
          !this.ZC && null !== DD && void 0 !== DD && DD.canTrack && (this.trackReplyDeadline = this.now() + cD.b, this.requestTracking(DD.id), this.emit())
        }, this.viewDialogue = () => {
          const DD = this.snapshot.detail;
          var ED;
          DD && (null === (ED = this.onViewDialogue) || void 0 === ED || ED.call(this, DD.id))
        }, this.notifications = new PE(kD, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var DD, ED;
        return null !== (DD = null === (ED = this.authoritative) || void 0 === ED ? void 0 : ED.trackedQuestId) && void 0 !== DD ? DD : null
      }
      notify(DD) {
        !this.ZC && this.notifications.enqueue(DD) && this.emitNotification()
      }
      setNotificationsHeld(DD) {
        (this.notifications.setHeld(DD) || DD) && this.emitNotification()
      }
      My() {
        var DD, ED;
        if (this.ZC) return;
        this.notifications.My() && this.emitNotification();
        let aD = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, aD = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, aD = !0);
        const cD = dE(this.authoritative);
        null !== cD && void 0 !== cD && null !== (DD = cD.questClock) && void 0 !== DD && DD.running && this.clockText(cD) !== (null === (ED = this.snapshot.tracked) || void 0 === ED ? void 0 : ED.clock) && (aD = !0), aD && this.emit()
      }
      setTranslator(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = DD, this.locale = ED, this.emitNotification(), this.emit()
      }
      Wy(DD) {
        if (!this.ZC)
          if ("completion" === DD.kind) this.notify(DD.questCompletion);
          else if ("landmark" === DD.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: DD.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === DD.kind) {
          var ED, aD, cD;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: DD.npcNoteTitleKey,
            textKey: DD.npcNoteTextKey,
            params: null !== (ED = DD.npcNoteParams) && void 0 !== ED ? ED : {},
            nameKeys: null !== (aD = DD.npcNoteNameKeys) && void 0 !== aD ? aD : {},
            iconItem: null !== (cD = DD.npcNoteIconItem) && void 0 !== cD ? cD : null
          })
        } else if ("open" === DD.kind) this.show();
        else if ("guidance" === DD.kind) this.waypoint = DD.waypoint, this.compassTarget = DD.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === DD.kind) {
          this.authoritative = DD.snapshot, this.notifications.My() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const ED = this.trackedStepPulse;
          this.updateTrackedStepPulse(DD.snapshot), this.emit(), this.trackedStepPulse > ED && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.ZC || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var DD;
        return null !== (DD = this.translateWithIcons) && void 0 !== DD ? DD : this.translate
      }
      clockText(DD) {
        const ED = DD.questClock;
        if (!ED) return null;
        const aD = ED.elapsedMs + (ED.running ? this.now() - this.receivedAt : 0);
        return void 0 === ED.countdownFromMs ? qD(aD, !1) : qD(1e3 * Math.ceil(Math.max(0, ED.countdownFromMs - aD) / 1e3), !1)
      }
      updateTrackedStepPulse(DD) {
        var ED, aD, cD;
        const mD = dE(DD);
        if (!mD) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const kD = DD => mD.subquests.filter((ED => DD(ED.status))).map((DD => DD.id)),
          TD = kD((DD => "completed" === DD || "skipped" === DD)),
          vD = kD((DD => "locked" !== DD)),
          nD = (null === (ED = this.trackedSteps) || void 0 === ED ? void 0 : ED.questId) === mD.id && mD.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (nD) {
          const DD = TD.filter((DD => !nD.finished.has(DD))),
            ED = kD((DD => "active" === DD || "ready" === DD)).filter((DD => !nD.unlocked.has(DD)));
          DD.length > 0 && this.trackedStepPulse++, (DD.length > 0 || ED.length > 0) && (this.trackedChange = {
            finished: new Set(DD),
            unlocked: new Set(ED),
            expiresAt: this.now() + UE
          })
        } else {
          var sD;
          this.trackedStepPulse = (null === (sD = this.trackedSteps) || void 0 === sD ? void 0 : sD.questId) === mD.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: mD.id,
          progress: mD.progress,
          finished: new Set([...null !== (aD = null === nD || void 0 === nD ? void 0 : nD.finished) && void 0 !== aD ? aD : [], ...TD]),
          unlocked: new Set([...null !== (cD = null === nD || void 0 === nD ? void 0 : nD.unlocked) && void 0 !== cD ? cD : [], ...vD])
        }
      }
      entry(DD, ED) {
        var aD, cD;
        const mD = DD.id === (null === (aD = this.authoritative) || void 0 === aD ? void 0 : aD.trackedQuestId),
          kD = null !== this.trackReplyDeadline,
          TD = this.questTextTranslator(),
          vD = DD.subquests.map((ED => {
            var aD, cD, kD, vD, nD, sD;
            const ID = null !== (aD = ED.handInNpcName) && void 0 !== aD ? aD : DD.giverName,
              uD = this.translate("skyblockGame:progress", {
                current: ED.progress.toLocaleString(this.locale),
                target: ED.target.toLocaleString(this.locale)
              }),
              yD = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: ID ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [ED.status],
              SD = "active" === ED.status || "ready" === ED.status;
            return {
              id: ED.id,
              name: AE(TD, ED.nameKey, ED.nameParams),
              description: AE(TD, ED.descriptionKey, ED.descriptionParams),
              progress: uD,
              status: ED.status,
              statusLabel: yD ? this.translate(yD, {
                npc: ID
              }) : uD,
              iconItem: SD && null !== (cD = ED.questIconItem) && void 0 !== cD ? cD : null,
              barPercent: "active" === ED.status && ED.showsProgressBar ? Math.min(100, 100 * ED.progress / ED.target) : null,
              justFinished: mD && null !== (kD = null === (vD = this.trackedChange) || void 0 === vD ? void 0 : vD.finished.has(ED.id)) && void 0 !== kD && kD,
              justUnlocked: mD && null !== (nD = null === (sD = this.trackedChange) || void 0 === sD ? void 0 : sD.unlocked.has(ED.id)) && void 0 !== nD && nD
            }
          }));
        return {
          id: DD.id,
          name: AE(TD, DD.nameKey, DD.nameParams),
          description: AE(TD, DD.descriptionKey, DD.descriptionParams),
          progress: ED ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: DD.progress.toLocaleString(this.locale),
            target: DD.target.toLocaleString(this.locale)
          }),
          completed: ED,
          tracked: mD,
          selected: DD.id === this.selected,
          canTrack: !ED && !mD && !kD,
          trackLabel: this.translate(mD ? "skyblockGame:trackingQuest" : kD ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== DD.id,
          subquests: vD,
          focusStep: null !== (cD = vD.find((DD => null !== DD.barPercent))) && void 0 !== cD ? cD : null,
          clock: this.clockText(DD)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var DD, ED, aD, cD, mD, kD, TD, vD, nD, sD;
        const ID = [...null !== (DD = null === (ED = this.authoritative) || void 0 === ED ? void 0 : ED.active) && void 0 !== DD ? DD : [], ...null !== (aD = null === (cD = this.authoritative) || void 0 === cD ? void 0 : cD.completed) && void 0 !== aD ? aD : []];
        var uD, yD, SD, CD;
        ID.some((DD => DD.id === this.selected)) || (this.selected = null !== (uD = null !== (yD = null === (SD = this.authoritative) || void 0 === SD ? void 0 : SD.trackedQuestId) && void 0 !== yD ? yD : null === (CD = ID[0]) || void 0 === CD ? void 0 : CD.id) && void 0 !== uD ? uD : null);
        const FD = null !== (mD = null === (kD = this.authoritative) || void 0 === kD ? void 0 : kD.active.map((DD => this.entry(DD, !1)))) && void 0 !== mD ? mD : [];
        FD.sort(((DD, ED) => Number(ED.tracked) - Number(DD.tracked)));
        const jD = null !== (TD = null === (vD = this.authoritative) || void 0 === vD ? void 0 : vD.completed.map((DD => this.entry(DD, !0)))) && void 0 !== TD ? TD : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: FD,
          completed: jD,
          completedExpanded: this.completedExpanded,
          detail: null !== (nD = [...FD, ...jD].find((DD => DD.selected))) && void 0 !== nD ? nD : null,
          tracked: null !== (sD = FD.find((DD => DD.tracked))) && void 0 !== sD ? sD : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function dE(DD) {
      var ED;
      return null !== (ED = null === DD || void 0 === DD ? void 0 : DD.active.find((ED => ED.id === DD.trackedQuestId))) && void 0 !== ED ? ED : null
    }
    const Da = "skyblockDungeonsView";
    class Ea extends sD {
      constructor(DD, ED) {
        let aD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          cD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = ED, this.locale = aD, this.requestEnter = cD, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = DD => {
          this.selected = DD, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const DD = this.pickerEntry(),
            ED = null === DD || void 0 === DD ? void 0 : DD.difficulties[this.pageIndex];
          void 0 !== ED && null !== ED.unlockedBoss && (this.close(), this.requestEnter(DD.id, ED.difficulty))
        }
      }
      setTranslator(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = DD, this.locale = ED, this.emit()
      }
      Wy(DD) {
        var ED, aD;
        if (!this.ZC) return "open" === DD.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== DD.kind ? "snapshot" === DD.kind && (this.authoritative = DD.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (ED = null === (aD = this.pickerEntry()) || void 0 === aD ? void 0 : aD.difficulties.length) && void 0 !== ED ? ED : 1) - 1)), null === DD.snapshot && this.open ? this.close() : this.emit()) : this.choose(DD.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(DD) {
        var ED;
        const aD = null === (ED = this.authoritative) || void 0 === ED ? void 0 : ED.dungeons.find((ED => ED.id === DD));
        void 0 !== aD ? this.open && this.pickerDungeonId === DD || (this.pickerDungeonId = DD, this.pageIndex = Math.max(0, aD.difficulties.findLastIndex((DD => null !== DD.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${DD}`)
      }
      turnTo(DD) {
        var ED, aD;
        const cD = null !== (ED = null === (aD = this.pickerEntry()) || void 0 === aD ? void 0 : aD.difficulties.length) && void 0 !== ED ? ED : 0;
        DD < 0 || DD >= cD || DD === this.pageIndex || (this.pageIndex = DD, this.emit())
      }
      pickerEntry() {
        var DD, ED;
        return null !== (DD = null === (ED = this.authoritative) || void 0 === ED ? void 0 : ED.dungeons.find((DD => DD.id === this.pickerDungeonId))) && void 0 !== DD ? DD : null
      }
      difficulty(DD) {
        const ED = DD.completions > 0,
          aD = null === DD.bestMs ? null : qD(DD.bestMs);
        return {
          difficulty: DD.difficulty,
          label: this.translate(QD[DD.difficulty]),
          colour: rD[DD.difficulty],
          beaten: ED,
          bestTime: aD,
          completions: DD.completions,
          summary: ED ? [null === aD ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: aD
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: DD.completions.toLocaleString(this.locale)
          })].filter((DD => null !== DD)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(DD) {
        const ED = DD.difficulties.map((DD => this.difficulty(DD))),
          aD = ED.filter((DD => DD.beaten)).length;
        return {
          id: DD.id,
          name: this.translate(DD.nameKey),
          selected: DD.id === this.selected,
          beatenSummary: `${aD} / ${ED.length}`,
          difficulties: ED
        }
      }
      picker() {
        const DD = this.pickerEntry();
        if (null === DD || 0 === DD.difficulties.length) return null;
        const ED = DD.difficulties.map(((ED, aD) => {
          var cD, mD, kD, TD;
          const vD = ED.unlockedBoss,
            nD = null === vD ? this.lockedHint(DD, aD) : null;
          return {
            ...this.difficulty(ED),
            unlocked: null !== vD,
            bossName: null === vD ? null : this.translate(vD.bossNameKey),
            bossMobType: null !== (cD = null === vD || void 0 === vD ? void 0 : vD.bossMobType) && void 0 !== cD ? cD : null,
            bossMobVariation: null !== (mD = null === vD || void 0 === vD ? void 0 : vD.bossMobVariation) && void 0 !== mD ? mD : null,
            lockedHint: null !== (kD = null === nD || void 0 === nD ? void 0 : nD.text) && void 0 !== kD ? kD : null,
            lockedHintHighlight: null !== (TD = null === nD || void 0 === nD ? void 0 : nD.highlight) && void 0 !== TD ? TD : null,
            current: aD === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(DD.nameKey),
          pages: ED,
          page: ED[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < ED.length - 1
        }
      }
      lockedHint(DD, ED) {
        var aD, cD, mD;
        if (0 === ED && "number" === typeof DD.combatLevelLock) {
          const ED = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: DD.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: ED,
            colour: ME("combat"),
            icon: WE.combat
          })
        }
        const kD = null !== (aD = null === (cD = this.authoritative) || void 0 === cD ? void 0 : cD.dungeons) && void 0 !== aD ? aD : [],
          TD = ED > 0 ? DD : null !== (mD = kD[kD.indexOf(DD) - 1]) && void 0 !== mD ? mD : null,
          vD = ED > 0 ? DD.difficulties[ED - 1] : null === TD || void 0 === TD ? void 0 : TD.difficulties[0];
        if (null === TD || void 0 === vD) return null;
        const nD = this.translate(TD.nameKey);
        if (null === vD.unlockedBoss) return TD === DD ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, vD.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: nD
        }, vD.difficulty);
        const sD = this.translate(vD.unlockedBoss.bossNameKey);
        return TD === DD ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: sD
        }, vD.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: sD,
            dungeon: nD
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(DD, ED, aD) {
        return this.hintHighlighting(DD, ED, "difficulty", {
          name: this.translate(QD[aD]),
          colour: rD[aD],
          icon: null
        })
      }
      hintHighlighting(DD, ED, aD, cD) {
        let {
          name: mD,
          colour: kD,
          icon: TD
        } = cD;
        const vD = this.translate(DD, {
          ...ED,
          [aD]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(DD, {
            ...ED,
            [aD]: mD
          }),
          highlight: 2 === vD.length ? {
            before: vD[0],
            name: mD,
            after: vD[1],
            colour: kD,
            icon: TD
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var DD, ED, aD;
        const cD = null !== (DD = null === (ED = this.authoritative) || void 0 === ED ? void 0 : ED.dungeons) && void 0 !== DD ? DD : [];
        var mD, kD;
        cD.some((DD => DD.id === this.selected)) || (this.selected = null !== (mD = null === (kD = cD[0]) || void 0 === kD ? void 0 : kD.id) && void 0 !== mD ? mD : null);
        const TD = cD.map((DD => this.entry(DD)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: TD,
          detail: null !== (aD = TD.find((DD => DD.selected))) && void 0 !== aD ? aD : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const aa = ["mining", "farming", "foraging", "fishing", "combat"],
      ca = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      ma = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function ka() {
      for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
      return ED.map(((DD, ED) => ({
        amount: DD,
        coins: ca[ED],
        xp: ma[ED]
      })))
    }
    const Ta = ka(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      va = ka(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      na = ka(50, 100, 250, 500, 1e3, 2500, 5e3),
      sa = ka(25, 50, 100, 250, 500, 1e3),
      Ia = ka(10, 25, 50, 100, 250, 500, 1e3),
      ua = ka(1, 5, 10, 25, 50);

    function ya(DD, ED) {
      return {
        id: DD,
        category: "fishing",
        item: ED,
        drops: [ED],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ia
      }
    }
    const Sa = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: va
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: na
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: na
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: sa
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: sa
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: va
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Ta
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Ta
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Ta
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: na
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: va
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: va
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: va
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: na
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: na
      }, ya("wheatfish", "Wheatfish"), ya("darter", "Darter"), ya("sunset_minnow", "Sunset Minnow"), ya("root_flounder", "Root Flounder"), ya("greenfin_loach", "Greenfin Loach"), ya("red_strongfish", "Red Strongfish"), ya("green_strongfish", "Green Strongfish"), ya("boomerang_fish", "Boomerang Fish"), ya("seahorse", "Seahorse"), ya("spined_stickleback", "Spined Stickleback"), ya("moon_strongfish", "Moon Strongfish"), ya("boulder_bass", "Boulder Bass"), ya("grass_snapper", "Grass Snapper"), ya("crystal_wheatfish", "Crystalized Wheatfish", ua), ya("moonstone_pupfish", "Moonstone Pupfish", ua), ya("reedglass_minnow", "Reedglass Minnow"), ya("mangrove_herring", "Mangrove Herring"), ya("mudline_perch", "Mudline Perch"), ya("coastal_mullet", "Coastal Mullet"), ya("reef_sardine", "Reef Sardine"), ya("root_perch", "Root Perch"), ya("driftwood_catfish", "Driftwood Catfish"), ya("aether_minnow", "Aether Minnow"), ya("needlefish", "Tri-Pointed Needlefish"), ya("threadfin_bream", "Threadfin Bream"), ya("mudbelly_tilapia", "Mudbelly Tilapia"), ya("rotslab_eel", "Rotslab Eel"), ya("polarflash_electron", "Polarflash Electron"), ya("mireback_carp", "Mireback Carp"), ya("blackwater_bream", "Blackwater Bream"), ya("stone_grouper", "Stone Grouper"), ya("shadeback_ray", "Shadeback Ray"), ya("glacial_silverfish", "Glacial Silverfish"), ya("hatchetfish", "Hatchetfish"), ya("moonlit_boomerang", "Moonlit Boomerang Fish"), ya("murkborne_ray", "Murkborne Ray"), ya("bamboo_catfish", "Bamboo Catfish"), ya("mossback_arapaima", "Mossback Arapaima"), ya("murk_stingray", "Murk Stingray"), ya("channel_sawfish", "Channel Sawfish"), ya("boned_sturgeon", "Boned Sturgeon"), ya("oarfish", "Oarfish"), ya("snakehead", "Snakehead", ua), ya("eldertide_leviathan", "Eldertide Leviathan", ua), ya("pithead", "Pithead"), ya("electric_eel", "Electric Eel"), ya("shadow_darter", "Shadow Darter"), ya("abyss_carp", "Abyss Carp"), ya("nomai_moray", "Nomai Moray"), ya("silver_dragonfish", "Silver Dragonfish"), ya("giant_moray", "Giant Moray"), ya("coelacanth", "Coelacanth", ua), ya("frost_herring", "Frost Herring"), ya("permafrost_halibut", "Permafrost Halibut"), ya("glacial_lanternfish", "Glacial Lanternfish"), ya("frozen_grenadier", "Frozen Grenadier"), ya("blackfin_icefish", "Blackfin Icefish"), ya("moonfish", "Moonfish"), ya("alpha_strongfish", "Alpha Moon Strongfish"), ya("deep_lanternfish", "Deepwater Lanternfish", ua), ya("pearlescent_moonfish", "Pearlescent Moonfish", ua), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: va
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: sa
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: sa
      }],
      Ca = (new Map(Sa.map((DD => [DD.id, DD]))), new Map),
      Fa = new Map;
    for (const pv of Sa) {
      for (const [DD, ED] of Object.entries(null !== (ja = pv.blocks) && void 0 !== ja ? ja : {})) {
        var ja;
        Ca.set(DD, {
          collection: pv,
          amount: ED
        })
      }
      for (const DD of null !== (Va = pv.drops) && void 0 !== Va ? Va : []) {
        var Va;
        Fa.set(DD, pv)
      }
    }

    function ea(DD, ED) {
      let aD = 0;
      for (; aD < DD.tiers.length && ED >= DD.tiers[aD].amount;) aD++;
      return aD
    }
    const ba = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Wa(DD) {
      return ba[DD - 1]
    }
    const wa = "skyblockCollectionsView";
    class Ma extends sD {
      constructor(DD, ED) {
        let aD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          cD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD => DD;
        super(DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = ED, this.locale = aD, this.itemName = cD, this.counts = null, this.category = "mining", this.selected = Sa[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = DD => {
          this.category = DD, this.selected = this.inCategory(DD)[0].id, this.emit()
        }, this.select = DD => {
          this.selected = DD, this.emit()
        }
      }
      setTranslator(DD, ED, aD) {
        this.translate = DD, this.locale = ED, this.itemName = aD, this.emit()
      }
      Wy(DD) {
        if (!this.ZC)
          if ("collOpen" !== DD.kind) {
            (DD.collFull || null === this.counts) && (this.counts = new Map);
            for (const [ED, aD] of DD.collCounts) this.counts.set(ED, aD);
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
        var DD;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const ED = this.inCategory(this.category).map((DD => this.collectionView(DD))),
          aD = Sa.reduce(((DD, ED) => DD + this.tierOf(ED)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: aa.map((DD => this.categoryView(DD))),
          collections: ED,
          detail: null !== (DD = ED.find((DD => DD.selected))) && void 0 !== DD ? DD : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(aD)
          })
        }
      }
      categoryView(DD) {
        const ED = this.inCategory(DD),
          aD = ED.reduce(((DD, ED) => DD + this.tierOf(ED)), 0),
          cD = ED.reduce(((DD, ED) => DD + ED.tiers.length), 0);
        return {
          id: DD,
          label: this.translate(`skyblockGame:${DD}`),
          icon: WE[DD],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(aD),
            target: this.number(cD)
          }),
          selected: DD === this.category
        }
      }
      collectionView(DD) {
        var ED, aD;
        const cD = null !== (ED = this.counts.get(DD.id)) && void 0 !== ED ? ED : 0,
          mD = ea(DD, cD),
          kD = null !== (aD = DD.tiers[mD]) && void 0 !== aD ? aD : null,
          TD = 0 === mD ? 0 : DD.tiers[mD - 1].amount;
        return {
          id: DD.id,
          name: this.itemName(DD.item),
          icon: DD.item,
          selected: DD.id === this.selected,
          locked: 0 === cD,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(cD)
          }),
          tier: 0 === mD ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(mD),
          percent: null === kD ? 100 : Math.min(100, (cD - TD) / (kD.amount - TD) * 100),
          progress: null === kD ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(cD),
            target: this.number(kD.amount)
          }),
          nextReward: null === kD ? null : this.reward(DD, kD.coins, kD.xp)
        }
      }
      reward(DD, ED, aD) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(ED),
          xp: this.number(aD),
          skill: this.translate(`skyblockGame:${DD.category}`)
        })
      }
      tierLabel(DD) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Wa(DD)
        })
      }
      tierOf(DD) {
        var ED;
        return ea(DD, null !== (ED = this.counts.get(DD.id)) && void 0 !== ED ? ED : 0)
      }
      inCategory(DD) {
        return Sa.filter((ED => ED.category === DD))
      }
      number(DD) {
        return DD.toLocaleString(this.locale)
      }
    }
    const Aa = "skyblockPortalTransitView",
      Pa = "skyblockPortalArrival";
    class Na {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Ou = DD, this.storage = ED, this.now = aD, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Wy(DD) {
        const ED = {
          zoneNameKey: DD.transitZoneNameKey,
          variation: DD.transitZoneVariation,
          colour: DD.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Pa, ED), this.show("departure", ED.zoneNameKey, ED.colour, DD.transitDurationMs, DD.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Pa)
        }))
      }
      resumeArrival(DD) {
        const ED = this.storage.getItem(Pa);
        this.storage.removeItem(Pa), null === ED || ED.variation !== DD || this.now() - ED.departedAt > 3e4 || this.show("arrival", ED.zoneNameKey, ED.colour, 3200, 2e4)
      }
      finishArrival(DD) {
        var ED;
        "arrival" === (null === (ED = this.view) || void 0 === ED ? void 0 : ED.phase) && this.view.token === DD && (this.clearTimer(), this.view = null, this.Ou(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(DD, ED, aD, cD, mD, kD) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: DD,
          zoneNameKey: ED,
          colour: aD,
          durationMs: cD
        }, this.Ou(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Ou(null), null === kD || void 0 === kD || kD()
        }), mD)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Ga = "skyblockDailyRewardView",
      ta = "skyblockDailyRewardCoin";
    class Ka {
      constructor(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          TD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          vD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          nD = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Ou = DD, this.isBusy = ED, this.holdQuestPopups = aD, this.onHeldCoinsChanged = cD, this.onCoinLanded = mD, this.onStarted = kD, this.onFinished = TD, this.onItemLanded = vD, this.now = nD, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var DD, ED;
        return null !== (DD = null === (ED = this.playing) || void 0 === ED ? void 0 : ED.view) && void 0 !== DD ? DD : null
      }
      getHeldCoins() {
        var DD, ED;
        let aD = 0;
        for (const cD of this.held) aD += cD.coins;
        return aD - (null !== (DD = null === (ED = this.playing) || void 0 === ED ? void 0 : ED.released) && void 0 !== DD ? DD : 0)
      }
      Wy(DD) {
        "dailyRewardClaimed" !== DD.kind ? (this.queue.push(DD), this.My()) : this.held.push({
          coins: DD.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      My() {
        const DD = this.now();
        if (null === this.playing) return this.releaseUnshown(DD), void this.startNext(DD);
        const ED = this.playing,
          aD = DD - ED.startedAt,
          cD = ED.view.flyingCoins,
          mD = function(DD, ED) {
            let aD = 0;
            for (; aD < ED && Qa(aD, ED) <= DD;) aD++;
            return aD
          }(aD, cD);
        if (mD !== ED.landed) {
          for (let DD = mD - ED.landed > 2 ? mD - 1 : ED.landed; DD < mD; DD++) this.onCoinLanded(DD, cD);
          ED.landed = mD, ED.released = Math.round(ED.view.coins * mD / cD), this.onHeldCoinsChanged()
        }
        for (; ED.itemsLanded < ED.view.items.length && 2e3 + 160 * ED.itemsLanded + 630 <= aD;) this.onItemLanded(ED.itemsLanded), ED.itemsLanded++;
        aD >= ED.view.durationMs && (this.finish(), this.startNext(DD))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Ou(null)
      }
      startNext(DD) {
        if (0 === this.queue.length || this.isBusy()) return;
        const ED = this.queue.shift();
        this.token++;
        const aD = {
          token: this.token,
          day: ED.dailyRewardDay,
          coins: ED.dailyRewardCoins,
          items: ED.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: ED.dailyRewardDay === tD ? 24 : 14
        };
        this.playing = {
          view: aD,
          startedAt: DD,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Ou(aD), this.onStarted(aD)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Ou(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(DD) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const ED = this.held.length;
        this.held = this.held.filter((ED => DD - ED.receivedAt < 6e4)), this.held.length !== ED && this.onHeldCoinsChanged()
      }
    }

    function Ha(DD, ED) {
      return 450 + 715 * DD / (ED - 1)
    }

    function Qa(DD, ED) {
      return Ha(DD, ED) + 650
    }

    function ra(DD, ED) {
      const aD = Ha(DD, ED) + Qa(DD, ED);
      return Math.ceil(aD / 420)
    }
    const qa = "skyblockMailboxView";
    class Ba {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Ou = DD, this.isBusy = ED, this.onStarted = aD, this.now = cD, this.waiting = [], this.playing = null, this.token = 0, this.itemName = DD => DD
      }
      getSnapshot() {
        var DD, ED;
        return null !== (DD = null === (ED = this.playing) || void 0 === ED ? void 0 : ED.view) && void 0 !== DD ? DD : null
      }
      setItemName(DD) {
        this.itemName = DD
      }
      Wy(DD) {
        this.waiting.push(...DD.mailLetters), this.My()
      }
      My() {
        const DD = this.now();
        null !== this.playing && DD - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Ou(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(DD)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Ou(null)
      }
      start(DD) {
        const ED = this.waiting.slice(0, 3);
        this.token++;
        const aD = {
          token: this.token,
          letters: ED.map((DD => this.toView(DD))),
          more: this.waiting.length - ED.length,
          durationMs: 4500 + 700 * ED.length
        };
        this.waiting = [], this.playing = {
          view: aD,
          startedAt: DD
        }, this.Ou(aD), this.onStarted(aD)
      }
      toView(DD) {
        return {
          coins: DD.mailCoins,
          items: DD.mailItems.map((DD => {
            var ED;
            return {
              itemName: DD.mailItemName,
              amount: DD.mailItemAmount,
              label: null !== (ED = DD.mailItemLabel) && void 0 !== ED ? ED : this.itemName(DD.mailItemName)
            }
          })),
          reasonKey: DD.mailReasonKey,
          reasonParams: DD.mailReasonParams
        }
      }
    }
    const Ja = "skyblockQuestGraphView",
      Ra = "skyblockDevQuestJump";

    function Xa(DD) {
      if (0 === DD.length) return "";
      const ED = [`M ${DD[0].x} ${DD[0].y}`];
      for (let cD = 1; cD < DD.length - 1; cD++) {
        const aD = DD[cD + 1];
        ED.push(`Q ${DD[cD].x} ${DD[cD].y} ${(DD[cD].x+aD.x)/2} ${(DD[cD].y+aD.y)/2}`)
      }
      const aD = DD[DD.length - 1];
      return ED.push(`L ${aD.x} ${aD.y}`), ED.join(" ")
    }

    function oa(DD, ED) {
      return DD < ED ? `${DD}|${ED}` : `${ED}|${DD}`
    }
    class La extends sD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          TD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          vD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(DD, aD, cD), this.translate = ED, this.requestJump = mD, this.requestArrive = kD, this.storage = TD, this.now = vD, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = DD => {
          DD !== this.hoveredId && (this.hoveredId = DD, this.emit())
        }, this.jump = DD => {
          this.close(), this.requestJump(DD)
        }
      }
      Wy(DD) {
        if (!this.ZC)
          if ("graph" !== DD.kind) {
            if ("jumping" === DD.kind) {
              const ED = {
                questId: DD.graphQuestId,
                variation: DD.graphVariation,
                completes: DD.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Ra, ED)
            }
          } else {
            const ED = ++this.graphCount;
            aD.e(169).then((() => aD(10260))).then((aD => {
              let {
                default: cD
              } = aD;
              this.ZC || ED !== this.graphCount || (this.layout = function(DD, ED, aD) {
                var cD, mD;
                const kD = new DD.graphlib.Graph;
                kD.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), kD.setDefaultEdgeLabel((() => ({})));
                const TD = new Set;
                for (const ID of ED) TD.add(ID.graphQuestId), kD.setNode(ID.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const vD = aD.filter((DD => TD.has(DD.graphFromId) && TD.has(DD.graphToId) && DD.graphFromId !== DD.graphToId)),
                  nD = new Map;
                for (const ID of [...vD].sort(((DD, ED) => Number("awaits" === DD.graphEdgeKind) - Number("awaits" === ED.graphEdgeKind)))) {
                  const DD = oa(ID.graphFromId, ID.graphToId);
                  nD.has(DD) || (nD.set(DD, ID), kD.setEdge(ID.graphFromId, ID.graphToId))
                }
                DD.layout(kD);
                const sD = kD.graph();
                return {
                  width: Math.ceil(null !== (cD = sD.width) && void 0 !== cD ? cD : 0),
                  height: Math.ceil(null !== (mD = sD.height) && void 0 !== mD ? mD : 0),
                  nodes: ED.map((DD => {
                    var ED, aD;
                    const cD = kD.node(DD.graphQuestId);
                    return {
                      node: DD,
                      left: (null !== (ED = cD.x) && void 0 !== ED ? ED : 0) - 95,
                      top: (null !== (aD = cD.y) && void 0 !== aD ? aD : 0) - 26
                    }
                  })),
                  edges: vD.map((DD => {
                    var ED;
                    const aD = nD.get(oa(DD.graphFromId, DD.graphToId)),
                      cD = null !== (ED = kD.edge(aD.graphFromId, aD.graphToId).points) && void 0 !== ED ? ED : [];
                    return {
                      edge: DD,
                      key: `${DD.graphFromId}|${DD.graphToId}|${DD.graphEdgeKind}`,
                      path: Xa(aD.graphFromId === DD.graphFromId ? cD : [...cD].reverse())
                    }
                  })),
                  plans: new Map(ED.map((DD => [DD.graphQuestId, new Set([DD.graphQuestId, ...DD.graphPlanIds])])))
                }
              }(cD, DD.graphNodes, DD.graphEdges), this.show())
            })).catch((DD => {
              console.error("The quest graph could not be laid out", DD)
            }))
          }
      }
      resumeJump(DD) {
        const ED = this.storage.getItem(Ra);
        this.storage.removeItem(Ra), null === ED || ED.variation !== DD || this.now() - ED.departedAt > 6e4 || this.requestArrive(ED.questId, ED.completes)
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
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
        var DD, ED;
        return null !== (DD = null === this.hoveredId || null === (ED = this.layout) || void 0 === ED ? void 0 : ED.plans.get(this.hoveredId)) && void 0 !== DD ? DD : new Set
      }
      buildSnapshot() {
        const DD = this.layout;
        if (null === DD) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const ED = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: DD.width,
          height: DD.height,
          nodes: DD.nodes.map((DD => {
            let {
              node: aD,
              left: cD,
              top: mD
            } = DD;
            return {
              id: aD.graphQuestId,
              name: this.translate(aD.graphNameKey),
              detail: null === aD.graphGiverName ? aD.graphZoneId : `${aD.graphGiverName} \xb7 ${aD.graphZoneId}`,
              state: aD.graphState,
              left: cD,
              top: mD,
              inPlan: ED.has(aD.graphQuestId),
              hovered: aD.graphQuestId === this.hoveredId
            }
          })),
          edges: DD.edges.map((DD => {
            let {
              edge: aD,
              key: cD,
              path: mD
            } = DD;
            return {
              key: cD,
              kind: aD.graphEdgeKind,
              path: mD,
              inPlan: ED.has(aD.graphFromId) && ED.has(aD.graphToId)
            }
          })),
          planning: ED.size > 0
        }
      }
    }
    var xa = aD(10647);
    const ia = 250,
      za = 2150,
      fa = -2.8,
      la = 2.2,
      ha = -27,
      Ya = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Ua = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      pa = Math.round(50 + 1e3 * (Ua.delay + Ua.period / 2)),
      ga = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Za = Array.from({
        length: 26
      }, ((DD, ED) => {
        const aD = 2.39996 * ED,
          cD = .5 + .618034 * ED % 1 * .23,
          mD = ED % 3 !== 2;
        return {
          rune: mD ? ga[7 * ED % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(aD)*cD).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(aD)*cD).toFixed(3)})`,
            "--spin": 40 * (ED % 5 - 2) + "deg",
            "--size": (mD ? 1 + ED % 4 * .2 : .3 + ED % 2 * .15) + "rem",
            "--duration": `${(1.8+7*ED%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*ED%3).toFixed(2)}s`
          }
        }
      }));

    function Oa(DD, ED) {
      return Array.from({
        length: 30 + 3 * DD + (ED ? 10 : 0)
      }, ((DD, ED) => {
        const aD = ED < 4,
          cD = aD ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          mD = aD ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          kD = aD ? 2.2 : .6 + Math.random(),
          TD = aD ? .3 : Math.random() < .5 ? .16 : .24,
          vD = aD ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": cD,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${mD.toFixed(2)}rem`,
          "--length": `${kD.toFixed(2)}rem`,
          "--width": `${TD}rem`,
          "--duration": `${Math.round(vD)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function da(DD) {
      let {
        zeta: ED,
        period: aD
      } = DD;
      const cD = 2 * Math.PI / aD;
      return {
        w: cD,
        decay: ED * cD / Math.sqrt(1 - ED * ED)
      }
    }
    let Dc = !1;

    function Ec() {
      if (Dc) return;
      Dc = !0;
      const DD = document.createElement("style");
      DD.textContent = function() {
        const DD = da(Ya),
          ED = da(Ua),
          aD = ED => Math.exp(-DD.decay * ED) * Math.sin(DD.w * ED),
          cD = aD(Math.atan(DD.w / DD.decay) / DD.w),
          mD = .25,
          kD = 2.15,
          TD = Math.round(215),
          vD = [];
        for (let nD = 0; nD <= TD; nD++) {
          const DD = nD / TD * kD;
          let sD = Math.sin(Math.min(DD, mD) / mD * Math.PI / 2) ** 2,
            ID = 0,
            uD = 1,
            yD = 1 - .2 * sD,
            SD = 1;
          if (DD >= mD) {
            const TD = DD - mD,
              vD = Math.max(0, TD - .05);
            sD = Math.exp(-vD / .05), ID = aD(vD + Ya.lead * (1 - Math.exp(-vD / Ya.rush))) / cD;
            const nD = vD - Ua.delay,
              CD = nD <= 0 ? 0 : 1 - Math.exp(-ED.decay * nD) * (Math.cos(ED.w * nD) + ED.decay / ED.w * Math.sin(ED.w * nD)),
              FD = Math.max(0, (DD - 1.77) / (kD - 1.77));
            uD = (1 + (Ua.to - 1) * CD) * (1 + .08 * FD), yD = 1.1 + 1.5 * Math.exp(-TD / .07) + .3 * Math.exp(-(((1e3 * TD - pa) / 100) ** 2)) + .8 * FD, SD = 1 - FD ** 1.5
          }
          const CD = .15 * sD + fa * ID,
            FD = -.1 * sD + la * ID,
            jD = 3 * sD + ha * ID;
          vD.push(`${(nD/TD*100).toFixed(3)}% { opacity: ${SD.toFixed(3)}; transform: translate(${CD.toFixed(3)}rem, ${FD.toFixed(3)}rem) rotate(${jD.toFixed(2)}deg) scale(${uD.toFixed(3)}); filter: brightness(${yD.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${vD.join(" ")} }`
      }(), document.head.append(DD)
    }
    const ac = "skyblockForgeView",
      cc = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class mc extends sD {
      constructor(DD, ED, aD, mD, kD) {
        super(DD, aD, mD), this.translate = ED, this.requestForge = kD, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (DD, ED) => {
          var aD, cD;
          null !== this.forging || (null !== (aD = this.owned[(0, xa.s)(ED, DD)]) && void 0 !== aD ? aD : 0) <= 0 || (this.selected[DD] = this.selected[DD] === ED ? null : ED, this.status = null, null === (cD = this.onPartSelected) || void 0 === cD || cD.call(this), this.emit())
        }, this.forge = DD => {
          var ED, aD;
          const mD = this.selectedParts();
          if (null === mD || this.awaitingReply || null !== this.forging || !this.open) return;
          const kD = (0, xa.p)(mD);
          if (null === kD || kD.coalCost > this.coal) return;
          const TD = this.preview(kD),
            vD = null !== (ED = null === (aD = this.onForgeStarted) || void 0 === aD ? void 0 : aD.call(this, TD.tier, TD.named, DD)) && void 0 !== ED ? ED : () => {};
          if (this.dropArrival(), DD) {
            const DD = {
              id: ++this.forgeId,
              preview: TD,
              timers: [],
              stopSounds: vD,
              landed: !1,
              reply: null
            };
            DD.timers.push(setTimeout((() => {
              DD.landed = !0, null !== DD.reply && (this.apply(DD.reply), DD.reply = null, this.emit())
            }), ia), setTimeout((() => {
              this.finishForge(DD)
            }), za)), this.forging = DD
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), cD.b), this.emit(), this.requestForge(mD)
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        var ED;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === DD.forgeMessageKind) return this.dropForge(), this.apply(DD), this.status = null, this.show(), void(null === (ED = this.onOpened) || void 0 === ED || ED.call(this));
        const aD = this.forging;
        if (null !== aD && null !== DD.forgeRefusalKey) this.dropForge();
        else if (null !== aD && !aD.landed) return void(aD.reply = DD);
        this.apply(DD), this.emit()
      }
      apply(DD) {
        if (this.owned = DD.forgeOwnedParts, this.coal = DD.forgeCoalOwned, this.keepSelectionOwned("open" === DD.forgeMessageKind), null !== DD.forgeForgedSwordId) {
          var ED;
          const aD = (0, xa.p)(DD.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (ED = null === aD || void 0 === aD ? void 0 : aD.displayName) && void 0 !== ED ? ED : ""
            }
          }
        } else null !== DD.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: DD.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(DD) {
        var ED;
        this.forging = null;
        const aD = this.selectedParts(),
          cD = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: DD.id,
          sameSword: null !== aD && (null === (ED = (0, xa.p)(aD)) || void 0 === ED ? void 0 : ED.displayName) === DD.preview.name,
          timer: cD
        }, this.emit()
      }
      dropForge() {
        const DD = this.forging;
        if (null !== DD) {
          this.forging = null;
          for (const ED of DD.timers) clearTimeout(ED);
          DD.stopSounds(), null !== DD.reply && this.apply(DD.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var DD, ED, aD;
        const cD = this.selectedParts(),
          mD = null === cD ? null : (0, xa.p)(cD),
          kD = null !== (DD = null === (ED = this.forging) || void 0 === ED ? void 0 : ED.preview) && void 0 !== DD ? DD : null === mD ? null : this.preview(mD);
        return {
          enabled: this.received,
          open: this.open,
          slots: xa.n.map((DD => ({
            kind: DD,
            label: this.translate(cc[DD]),
            parts: this.partsFor(DD)
          }))),
          coalOwned: this.coal,
          preview: kD,
          unformedSword: xa.j[null !== (aD = this.selected.Blade) && void 0 !== aD ? aD : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((DD => DD > 0)),
          canForge: null !== kD && !kD.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(DD) {
        return {
          name: DD.displayName,
          lore: DD.lore,
          baseSword: DD.baseSword,
          enchantmentTier: DD.enchantmentTier,
          tier: Number(DD.enchantmentTier.slice(-1)),
          named: DD.named,
          stats: this.stats(DD),
          effects: DD.effects,
          coalCost: DD.coalCost,
          coalShort: null === this.forging && DD.coalCost > this.coal
        }
      }
      partsFor(DD) {
        const ED = [];
        for (const cD of xa.f) {
          var aD;
          const mD = (0, xa.s)(cD, DD),
            kD = null !== (aD = this.owned[mD]) && void 0 !== aD ? aD : 0;
          kD > 0 && ED.push({
            material: cD,
            itemName: mD,
            owned: kD,
            selected: this.selected[DD] === cD,
            placeholder: !1
          })
        }
        if (0 === ED.length) {
          const aD = xa.f[0];
          ED.push({
            material: aD,
            itemName: (0, xa.s)(aD, DD),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return ED
      }
      stats(DD) {
        const ED = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${DD.powerMultiplier.toFixed(2)}`,
          better: DD.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${DD.damageMultiplier.toFixed(2)}`,
          better: DD.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/DD.cooldownMultiplier).toFixed(2)}`,
          better: DD.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${DD.knockbackMultiplier.toFixed(2)}`,
          better: DD.knockbackMultiplier > 1
        }];
        return DD.reachBonus > 0 && ED.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${DD.reachBonus.toFixed(1)}`,
          better: !0
        }), DD.damageReduction > 0 && ED.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*DD.damageReduction)}%`,
          better: !0
        }), ED
      }
      selectedParts() {
        const {
          Blade: DD,
          Guard: ED,
          Handle: aD
        } = this.selected;
        return null === DD || null === ED || null === aD ? null : {
          blade: DD,
          guard: ED,
          handle: aD
        }
      }
      keepSelectionOwned(DD) {
        for (const aD of xa.n) {
          var ED;
          const cD = this.selected[aD];
          if (null !== cD && (null !== (ED = this.owned[(0, xa.s)(cD, aD)]) && void 0 !== ED ? ED : 0) > 0) continue;
          if (!DD) {
            this.selected[aD] = null;
            continue
          }
          const mD = [...xa.f].reverse().find((DD => {
            var ED;
            return (null !== (ED = this.owned[(0, xa.s)(DD, aD)]) && void 0 !== ED ? ED : 0) > 0
          }));
          this.selected[aD] = null !== mD && void 0 !== mD ? mD : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const kc = "skyblockSmugglerView",
      Tc = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class vc extends sD {
      constructor(DD, ED, aD, mD, kD) {
        super(DD, aD, mD), this.translate = ED, this.requestBuy = kD, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = DD => DD, this.onBought = null, this.buy = DD => {
          const ED = this.deals[DD];
          void 0 !== ED && !this.awaitingReply && this.open && !this.soldOut.has(DD) && this.canAfford(ED) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), cD.b), this.emit(), this.requestBuy(this.day, DD))
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        if (this.received = !0, this.day = DD.smugglerDay, this.deals = DD.smugglerDeals, this.rivets = DD.smugglerRivetsOwned, this.crests = DD.smugglerCrestsOwned, this.soldOut = new Set(DD.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + DD.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === DD.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = DD.smugglerBoughtSlot, null !== DD.smugglerBoughtSlot) {
          var ED, aD;
          const cD = this.deals[DD.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === cD ? "" : this.dealName(cD),
              amount: String(null !== (ED = null === cD || void 0 === cD ? void 0 : cD.smugglerDealAmount) && void 0 !== ED ? ED : 0)
            }
          }, this.boughtCount++, null === (aD = this.onBought) || void 0 === aD || aD.call(this)
        } else null !== DD.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: DD.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(DD, ED, aD) {
        this.translate = DD, void 0 !== aD && (this.itemName = aD), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(DD) {
        if (null !== DD.smugglerDealUniqueName) return DD.smugglerDealUniqueName;
        const ED = Tc[DD.smugglerDealItem];
        return void 0 === ED ? this.itemName(DD.smugglerDealItem) : this.translate(ED)
      }
      canAfford(DD) {
        return DD.smugglerDealRivets <= this.rivets && DD.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((DD, ED) => ({
            slot: ED,
            itemName: DD.smugglerDealItem,
            displayName: this.dealName(DD),
            enchantmentTier: DD.smugglerDealEnchantmentTier,
            amount: DD.smugglerDealAmount,
            rivets: DD.smugglerDealRivets,
            crests: DD.smugglerDealCrests,
            soldOut: this.soldOut.has(ED),
            justBought: this.boughtSlot === ED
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
    const nc = "skyblockPassageView",
      sc = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Ic(DD, ED) {
      return DD(sc[ED])
    }

    function uc(DD, ED, aD, cD) {
      const mD = Math.ceil((aD - cD) / 864e5),
        kD = Ic(DD, ED);
      return mD > 1 ? DD("skyblockGame:passageNextDays", {
        phase: kD,
        days: String(mD)
      }) : DD("skyblockGame:passageNextSoon", {
        phase: kD
      })
    }
    class yc extends sD {
      constructor(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(DD, aD, cD), this.translate = ED, this.now = mD, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = DD => DD, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        this.message = DD, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(DD, ED, aD) {
        this.translate = DD, void 0 !== aD && (this.itemName = aD), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(DD) {
        return {
          itemName: DD.passageFish,
          displayName: this.itemName(DD.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(DD.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const DD = this.message;
        return null === DD ? {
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
          phase: DD.passagePhase,
          phaseName: Ic(this.translate, DD.passagePhase),
          visitors: DD.passageVisitors.map((DD => this.describe(DD))),
          resting: this.describe(DD.passageResting),
          nextPhase: DD.passageNextPhase,
          next: uc(this.translate, DD.passageNextPhase, DD.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Sc = "skyblockKeepersChairView";
    class Cc extends sD {
      constructor(DD, ED, aD, mD, kD) {
        let TD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(DD, aD, mD), this.translate = ED, this.requestAim = kD, this.now = TD, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = DD => DD, this.aim = DD => {
          !this.awaitingReply && this.open && this.atChair && DD !== this.favoured && (null === DD || this.islands.some((ED => ED.keepersChairIslandId === DD && ED.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), cD.b), this.emit(), this.requestAim(DD))
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        var ED, aD;
        this.received = !0;
        const cD = this.favoured,
          mD = this.atChair;
        var kD;
        return this.islands = DD.keepersChairIslands, this.favoured = DD.keepersChairFavoured, this.passage = null !== (ED = DD.keepersChairPassage) && void 0 !== ED ? ED : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (aD = DD.keepersChairAtChair) || void 0 === aD || aD, "place" === DD.keepersChairMessageKind ? (!mD && this.atChair && "refused" === (null === (kD = this.status) || void 0 === kD ? void 0 : kD.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === DD.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== DD.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: DD.keepersChairRefusalKey,
          island: null
        } : this.favoured !== cD && (this.status = null === this.favoured ? {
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
      receivePassage(DD) {
        this.received && (this.passage = DD, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(DD, ED, aD) {
        this.translate = DD, void 0 !== aD && (this.itemName = aD), this.emit()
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
      islandName(DD) {
        const ED = this.islands.find((ED => ED.keepersChairIslandId === DD));
        return void 0 === ED ? DD : this.translate(ED.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const DD = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          ED = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((DD => {
            const ED = DD.keepersChairFeaturedFish;
            return {
              id: DD.keepersChairIslandId,
              name: this.translate(DD.keepersChairIslandNameKey),
              relit: DD.keepersChairIslandRelit,
              featuredFish: null === ED ? null : {
                itemName: ED,
                displayName: this.itemName(ED)
              },
              favoured: DD.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === DD ? null : {
            tone: DD.tone,
            text: this.translate(DD.key, null === DD.island ? void 0 : {
              island: this.islandName(DD.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === ED ? null : {
            phase: ED.keepersChairPassagePhase,
            phaseName: Ic(this.translate, ED.keepersChairPassagePhase),
            nextPhase: ED.keepersChairPassageNextPhase,
            next: uc(this.translate, ED.keepersChairPassageNextPhase, ED.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Fc = "skyblockReachLogView",
      jc = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Vc = "Caught Fish",
      ec = [1, 2, 4];

    function bc(DD, ED) {
      return DD.map((DD => ({
        ...DD,
        reachLogPageFish: DD.reachLogPageFish.map((DD => ({
          ...DD,
          reachLogFishFresh: ED(DD)
        })))
      })))
    }
    class Wc extends sD {
      constructor(DD, ED, aD, mD, kD) {
        super(DD, aD, mD), this.translate = ED, this.requestOpen = kD, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = DD => DD, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), cD.b), this.emit(), this.requestOpen()))
        }, this.selectPage = DD => {
          this.pages.some((ED => ED.reachLogIslandId === DD)) && (this.selected = DD, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        if (this.received = !0, "status" === DD.reachLogMessageKind) return !0 === DD.reachLogNews && this.markNews(), this.serverFresh = DD.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const ED = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== DD.reachLogMessageKind)
          if (this.pageViews = null, this.pages = bc(DD.reachLogPages, (DD => DD.reachLogFishFresh || this.heldFresh.has(DD.reachLogFishItem))), this.letGoShown = DD.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, ED) this.showPages();
          else {
            for (const DD of this.pages)
              for (const ED of DD.reachLogPageFish) ED.reachLogFishFresh && this.heldFresh.add(ED.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(DD, ED, aD) {
        this.translate = DD, this.pageViews = null, void 0 !== aD && (this.itemName = aD), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = bc(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var DD, ED, aD, cD;
        const mD = this.pages.find((DD => DD.reachLogPageFish.some((DD => DD.reachLogFishFresh))));
        if (void 0 !== mD) return mD.reachLogIslandId;
        if (null !== this.selected && this.pages.some((DD => DD.reachLogIslandId === this.selected))) return this.selected;
        return null !== (DD = null !== (ED = null === (aD = this.pages.filter((DD => DD.reachLogIslandAwake)).at(-1)) || void 0 === aD ? void 0 : aD.reachLogIslandId) && void 0 !== ED ? ED : null === (cD = this.pages[0]) || void 0 === cD ? void 0 : cD.reachLogIslandId) && void 0 !== DD ? DD : null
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
        return this.pages.map((DD => {
          var ED;
          return {
            id: DD.reachLogIslandId,
            name: this.translate(DD.reachLogIslandNameKey),
            awake: DD.reachLogIslandAwake,
            gold: DD.reachLogPageGold,
            caught: DD.reachLogPageFish.filter((DD => DD.reachLogFishCaught && !DD.reachLogFishVisitor)).length,
            total: DD.reachLogPageFish.filter((DD => !DD.reachLogFishVisitor)).length,
            fish: DD.reachLogPageFish.map((DD => {
              const ED = DD.reachLogFishBestKg;
              return {
                itemName: DD.reachLogFishItem,
                name: DD.reachLogFishCaught ? this.itemName(DD.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: DD.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / DD.reachLogFishChance))
                }),
                best: DD.reachLogFishCaught ? null === ED ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: ED.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: DD.reachLogFishMarks,
                ribbons: ec.map((ED => 0 !== (DD.reachLogFishRibbons & ED))),
                glimmer: 0 !== (8 & DD.reachLogFishRibbons),
                halo: 0 !== (32 & DD.reachLogFishRibbons),
                fresh: DD.reachLogFishFresh,
                visitor: DD.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (ED = DD.reachLogPageReturner) && void 0 !== ED ? ED : null)
          }
        }))
      }
      buildReturner(DD) {
        return null === DD ? null : {
          itemName: DD.reachLogReturnerFishItem,
          line: this.translate(DD.reachLogReturnerLineKey, {
            name: this.translate(DD.reachLogReturnerNameKey),
            trinket: this.translate(DD.reachLogReturnerTrinketKey)
          }),
          back: DD.reachLogReturnerBack
        }
      }
      receivePassagePhase(DD) {
        null !== this.passagePhase && this.passagePhase !== DD && (this.pagesCurrent = !1), this.passagePhase = DD
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const wc = "skyblockLampLightView";
    class Mc {
      constructor(DD, ED, aD) {
        this.Ou = DD, this.translate = ED, this.requestCommand = aD, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.ZC = !1, this.getSnapshot = () => this.snapshot, this.setRelease = DD => {
          DD ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = DD => {
          this.send("buy", DD)
        }, this.socket = DD => {
          this.send("socket", null !== DD && void 0 !== DD ? DD : JD)
        }, this.wearTint = DD => {
          this.send("tint", null !== DD && void 0 !== DD ? DD : JD)
        }, this.setSituation = DD => {
          this.situation = DD, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        if (this.message = DD, null !== DD.lampLightShop && (this.shop = DD.lampLightShop), "open" === DD.lampLightKind && (this.refusalKey = null), "reply" === DD.lampLightKind) {
          var ED, aD;
          const kD = DD.lampLightReplyTag,
            TD = null !== kD && kD === (null === (ED = this.pendingOff) || void 0 === ED ? void 0 : ED.tag);
          var cD, mD;
          if (TD ? this.settleOff() : null !== kD && kD === (null === (aD = this.pending) || void 0 === aD ? void 0 : aD.tag) && this.settleReply(), this.refusalKey = DD.lampLightRefusalKey, null !== DD.lampLightBought && !TD) this.sparkle = {
            id: DD.lampLightBought,
            count: (null !== (cD = null === (mD = this.sparkle) || void 0 === mD ? void 0 : mD.count) && void 0 !== cD ? cD : 0) + 1
          }
        }
        DD.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === DD.lampLightKind && (this.lastGained = DD.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(DD) {
        DD !== this.atChair && (this.atChair = DD, DD && (this.refusalKey = null), this.emit())
      }
      setTranslator(DD, ED) {
        this.translate = DD, this.locale = null !== ED && void 0 !== ED ? ED : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.ZC = !0
      }
      send(DD, ED) {
        var aD;
        null === this.pending && "ready" === (null === (aD = this.message) || void 0 === aD ? void 0 : aD.lampLightStatus) && this.atChair && (this.pending = this.request(DD, ED, (() => {
          this.pending = null
        })), this.emit())
      }
      request(DD, ED, aD) {
        const mD = ++this.lastTag,
          kD = setTimeout((() => {
            aD(), this.emit()
          }), cD.b);
        return this.requestCommand({
          lampLightVerb: DD,
          lampLightChoice: ED,
          lampLightCommandTag: mD
        }), {
          tag: mD,
          timeout: kD
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.ZC || (this.snapshot = this.buildSnapshot(), this.Ou(this.snapshot))
      }
      formatLight(DD) {
        return Math.floor(DD).toLocaleString(this.locale)
      }
      formatPercent(DD) {
        const ED = 100 * DD;
        return ED >= 10 ? Math.round(ED).toLocaleString(this.locale) : ED.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(DD, ED) {
        if ("bite" === DD) return this.translate("skyblockGame:lampLightBite", {
          seconds: (ED.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === DD) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(ED.lampLightRareChance)
        });
        if ("notice" === DD) return null === ED.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(ED.lampLightNoticeChance)
        });
        const aD = "meter" === DD ? ED.lampLightMeterCatches : ED.lampLightBloomCatches;
        return null === aD ? null : this.translate("meter" === DD ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(aD))
        })
      }
      oddsLines(DD, ED) {
        const aD = (DD, ED) => {
            var aD;
            return null !== (aD = {
              bite: ED.lampLightBiteMs,
              rare: ED.lampLightRareChance,
              meter: ED.lampLightMeterCatches,
              bloom: ED.lampLightBloomCatches,
              notice: ED.lampLightNoticeChance
            } [DD]) && void 0 !== aD ? aD : 0
          },
          cD = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          mD = [];
        for (const kD of ["bite", "rare", "meter", "bloom", "notice"]) {
          const TD = this.formatOdds(kD, DD),
            vD = this.formatOdds(kD, ED);
          if (null === TD || null === vD || "bite" !== kD && "rare" !== kD && TD === vD) continue;
          const nD = aD(kD, ED) - aD(kD, DD),
            sD = cD[kD] ? nD < 0 : nD > 0;
          mD.push({
            label: kD,
            before: TD,
            after: vD,
            tone: TD === vD ? "same" : sD ? "better" : "worse"
          })
        }
        return mD
      }
      charmView(DD, ED, aD) {
        const cD = DD.lampLightCharmId.charAt(0).toUpperCase() + DD.lampLightCharmId.slice(1),
          mD = "bloom" === this.situation;
        return {
          id: DD.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${cD}`),
          effect: this.translate(`skyblockGame:lampLightCharm${cD}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(DD.lampLightCharmCost)
          }),
          owned: DD.lampLightCharmOwned,
          affordable: aD >= DD.lampLightCharmCost,
          socketed: ED.lampLightSocketed === DD.lampLightCharmId,
          lines: this.oddsLines(mD ? ED.lampLightBareBloom : ED.lampLightBareOpen, mD ? DD.lampLightCharmBloom : DD.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var DD, ED, aD, cD;
        const mD = this.message,
          kD = "ready" === (null === mD || void 0 === mD ? void 0 : mD.lampLightStatus) ? this.shop : null,
          TD = null !== (DD = null === mD || void 0 === mD ? void 0 : mD.lampLightBalance) && void 0 !== DD ? DD : 0,
          vD = this.atChair,
          nD = "loading" === (null === mD || void 0 === mD ? void 0 : mD.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === mD || void 0 === mD ? void 0 : mD.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          sD = "ready" !== (null === mD || void 0 === mD ? void 0 : mD.lampLightStatus) || vD ? null !== (ED = this.refusalKey) && void 0 !== ED ? ED : nD : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== mD && "locked" !== mD.lampLightStatus,
          status: null !== (aD = null === mD || void 0 === mD ? void 0 : mD.lampLightStatus) && void 0 !== aD ? aD : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(TD)
          }),
          releasing: null !== (cD = null === mD || void 0 === mD ? void 0 : mD.lampLightReleasing) && void 0 !== cD && cD,
          gained: null === mD || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === mD || void 0 === mD ? void 0 : mD.lampLightStatus) && vD && null === this.pending,
          situation: this.situation,
          shop: null === kD ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: kD.lampLightOddsRod,
              island: this.translate(kD.lampLightIslandNameKey)
            }),
            heldRod: null !== kD.lampLightHeldRod,
            charms: kD.lampLightCharms.map((DD => this.charmView(DD, kD, TD))),
            tints: kD.lampLightTints.map((DD => {
              const ED = DD.lampLightTintId,
                [aD, cD, mD] = DD.lampLightTintColour;
              return {
                id: ED,
                name: this.translate(`skyblockGame:lampLightTint${ED.charAt(0).toUpperCase()}${ED.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(DD.lampLightTintCost)
                }),
                owned: DD.lampLightTintOwned,
                affordable: TD >= DD.lampLightTintCost,
                wearing: kD.lampLightTint === ED,
                colour: `rgb(${aD}, ${cD}, ${mD})`
              }
            })),
            wearingIslandColours: null === kD.lampLightTint
          },
          notice: null === sD ? null : this.translate(sD),
          sparkle: this.sparkle
        }
      }
    }
    const Ac = "skyblockMagmawardView";
    class Pc {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Ou = DD, this.now = ED, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = zD.map((() => 0)), this.wornAt = zD.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Wy(DD) {
        var ED, aD;
        const cD = zD.map(((ED, aD) => !0 === DD.magmawardPiecesWorn[aD]));
        if (!cD.includes(!0)) return this.snapshot = null, void this.Ou(null);
        const mD = this.now(),
          kD = this.snapshot;
        null === kD && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const TD = DD.magmawardFuelCarried,
          vD = !cD.includes(!1);
        let nD = null !== (ED = null === kD || void 0 === kD ? void 0 : kD.pulse) && void 0 !== ED ? ED : null,
          sD = null !== (aD = null === kD || void 0 === kD ? void 0 : kD.flare) && void 0 !== aD ? aD : null;
        DD.magmawardFuelBurned ? (nD = "burn", sD = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = mD, this.flareAt = mD) : null !== kD && TD > kD.fuel && (nD = "gain", this.pulseToken++, this.pulseAt = mD), vD && null !== kD && !kD.fullSet && (sD = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = mD, this.setLitAt = mD);
        const ID = zD.map(((DD, ED) => (cD[ED] && null !== kD && !kD.pieces[ED].worn && (this.wornTokens[ED]++, this.wornAt[ED] = mD), {
          itemName: DD,
          worn: cD[ED],
          wornToken: this.wornTokens[ED],
          justWorn: cD[ED] && this.isPlaying(this.wornAt[ED], mD)
        })));
        this.snapshot = {
          pieces: ID,
          wornCount: cD.filter(Boolean).length,
          fullSet: vD,
          fuel: TD,
          fuelState: TD <= 0 ? "empty" : TD <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, mD) ? nD : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, mD) ? sD : null,
          flareToken: this.flareToken,
          setLit: vD && this.isPlaying(this.setLitAt, mD),
          setLitToken: this.setLitToken
        }, this.Ou(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Ou(null)
      }
      isPlaying(DD, ED) {
        return ED - DD < 1200
      }
    }
    const Nc = "skyblockGlowtideView";
    class Gc {
      constructor(DD) {
        this.Ou = DD, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = DD => {
          this.arrow = DD, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Wy(DD) {
        this.bloom = DD.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Ou(null))
      }
      afterRender(DD, ED) {
        const aD = this.bloom;
        if (null === aD || null === DD) return;
        const cD = aD.glowtideBloomX - DD[0],
          mD = aD.glowtideBloomZ - DD[2],
          kD = Math.hypot(cD, mD),
          TD = this.snapshot,
          vD = null !== TD && void 0 !== TD && TD.inRange ? 1 : 0,
          nD = kD <= 12.5 + vD && DD[1] - aD.glowtideBloomY <= 10 + vD;
        !nD || null !== TD && void 0 !== TD && TD.inRange || this.inRangeToken++;
        const sD = {
          colour: aD.glowtideBloomColour,
          inRange: nD,
          distance: Math.round(kD),
          inRangeToken: this.inRangeToken
        };
        (null === TD || sD.colour !== TD.colour || sD.inRange !== TD.inRange || !nD && sD.distance !== TD.distance) && (this.snapshot = sD, this.Ou(sD));
        const ID = yD.c.computeShortestRotation(ED, (0, yD.vb)([cD, 0, mD]));
        null === this.arrow || Math.abs(ID - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${ID}rad)`, this.arrowTurn = ID)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Ou(null)
      }
    }
    const tc = "skyblockGlowMeterView";
    class Kc {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Ou = DD, this.now = ED, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Wy(DD) {
        const ED = this.now(),
          {
            glowMeterFill: aD,
            glowMeterCapacity: cD
          } = DD,
          mD = aD >= cD,
          kD = this.snapshot;
        null !== kD && (mD && !kD.full && (this.fullToken++, this.fullAt = ED), kD.full && !mD ? (this.burstToken++, this.burstAt = ED) : aD > kD.fill && (this.gainToken++, this.gainAt = ED)), this.snapshot = {
          fill: aD,
          capacity: cD,
          ratio: Math.min(1, Math.max(0, aD / cD)),
          full: mD,
          rares: DD.glowMeterRares,
          ready: mD && this.isPlaying(this.fullAt, ED),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, ED),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, ED),
          gainToken: this.gainToken
        }, this.Ou(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Ou(null)
      }
      isPlaying(DD, ED) {
        return ED - DD < 2e3
      }
    }
    const Hc = "skyblockHushWaitView";
    class Qc {
      constructor(DD) {
        this.Ou = DD, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Wy(DD) {
        let {
          hushWaitMs: ED,
          hushWaitTotalMs: aD,
          hushWaitLines: cD
        } = DD;
        if (this.clearTimers(), this.token++, 0 === cD.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (ED <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: cD[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const mD = Math.max(null !== aD && void 0 !== aD ? aD : ED, ED),
          kD = mD - ED,
          TD = DD => mD * DD / cD.length,
          vD = DD => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: mD,
              elapsedMs: kD,
              line: cD[DD],
              lineIndex: DD
            })
          };
        let nD = 0;
        for (; nD + 1 < cD.length && TD(nD + 1) <= kD;) nD++;
        vD(nD);
        for (let sD = nD + 1; sD < cD.length; sD++) this.later(TD(sD) - kD, (() => {
          vD(sD)
        }));
        this.later(ED, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(DD) {
        this.snapshot = DD, this.Ou(DD)
      }
      later(DD, ED) {
        this.timers.push(setTimeout(ED, DD))
      }
      clearTimers() {
        for (const DD of this.timers) clearTimeout(DD);
        this.timers = []
      }
    }
    const rc = "skyblockTideChartsView",
      qc = 36e5,
      Bc = 864e5;

    function Jc(DD, ED, aD) {
      const [cD, mD, kD, TD] = DD.tideChartArea, vD = Math.floor(ED), nD = Math.floor(aD);
      return vD >= cD && vD <= kD && nD >= mD && nD <= TD
    }

    function Rc(DD, ED, aD) {
      const [cD, mD, kD, TD] = DD.tideChartWater;
      return function(DD, ED, aD, cD, mD, kD) {
        const TD = 4 - fD(Math.floor(mD) - (DD - aD), aD);
        return 5 * fD(Math.floor(kD) - (ED - cD), cD) + TD
      }(cD, mD, kD, TD, ED, aD)
    }

    function Xc(DD, ED, aD) {
      const cD = DD.tideCharts;
      for (let mD = 0; mD < cD.length; mD++)
        if (Jc(cD[mD], ED, aD)) return cD[mD];
      return null
    }

    function oc(DD, ED, aD) {
      const cD = Math.max(0, ED - aD);
      return cD > Bc ? DD("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(cD / Bc))
      }) : cD > qc ? DD("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(cD / qc))
      }) : DD("skyblockGame:tideChartsTurnSoon")
    }
    class Lc extends sD {
      constructor(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(DD, aD, cD), this.translate = ED, this.now = mD, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.OC = DD => {
          this.picked = DD, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        const ED = this.message;
        if (null !== ED)
          for (const cD of DD.tideCharts) {
            var aD;
            const DD = ED.tideCharts.find((DD => DD.tideChartIsland === cD.tideChartIsland)),
              mD = cD.tideChartLit & ~(null !== (aD = null === DD || void 0 === DD ? void 0 : DD.tideChartLit) && void 0 !== aD ? aD : 0);
            void 0 !== DD && 0 !== mD && (this.pulse = {
              island: cD.tideChartIsland,
              cells: mD,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = DD, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(DD, ED) {
        var aD;
        const cD = null === this.message || Number.isNaN(DD) ? null : Xc(this.message, DD, ED),
          mD = null !== (aD = null === cD || void 0 === cD ? void 0 : cD.tideChartIsland) && void 0 !== aD ? aD : null,
          kD = null === cD ? -1 : function(DD, ED, aD) {
            const [cD, mD, kD, TD] = DD.tideChartWater;
            return function(DD, ED, aD, cD, mD, kD, TD) {
              return ((mD - DD) / (aD + TD)) ** 2 + ((kD - ED) / (cD + TD)) ** 2 <= 1
            }(cD, mD, kD, TD, ED, aD, 2) ? Rc(DD, ED, aD) : -1
          }(cD, DD, ED);
        return (mD !== this.hereIsland || kD !== this.hereCell) && (this.hereIsland = mD, this.hereCell = kD, null !== mD && (this.lastIsland = mD), !0)
      }
      afterRender(DD) {
        if (null === this.message) return;
        this.lastX = null === DD ? Number.NaN : DD[0], this.lastZ = null === DD ? Number.NaN : DD[2];
        const ED = this.locate(this.lastX, this.lastZ),
          aD = this.expirePulses();
        (ED || aD || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const DD = this.now();
        return !(!this.open || DD - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = DD, oc(this.translate, this.message.tideChartTurnsInMs, DD - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(DD, ED) {
        const aD = null === this.message ? null : Xc(this.message, DD, ED);
        if (null === aD) return;
        const cD = Rc(aD, DD, ED);
        0 === (aD.tideChartPreBlank & 1 << cD) && (this.cast = {
          island: aD.tideChartIsland,
          cell: cD,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const DD = this.now();
        let ED = !1;
        return 0 !== this.pulse.cells && DD - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, ED = !0), null !== this.cast && DD - this.cast.atMs >= 1500 && (this.cast = null, ED = !0), ED
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(DD, ED) {
        var aD;
        return null !== (aD = DD.tideCharts.find((DD => DD.tideChartIsland === ED))) && void 0 !== aD ? aD : null
      }
      describe(DD) {
        var ED, aD, cD;
        const mD = DD.tideChartIsland,
          kD = [];
        for (let SD = 0; SD < 25; SD++) {
          const ED = 1 << SD;
          0 !== (DD.tideChartLit & ED) ? kD.push("lit") : 0 !== (DD.tideChartClear & ED) ? kD.push("clear") : 0 !== (DD.tideChartPreBlank & ED) ? kD.push("shore") : kD.push("water")
        }
        const TD = function(DD) {
            let ED = 0;
            for (let aD = DD >>> 0; 0 !== aD; aD &= aD - 1) ED++;
            return ED
          }(DD.tideChartLit),
          vD = DD.tideChartInkCount,
          nD = this.translate(DD.tideChartIslandNameKey),
          sD = this.translate("skyblockGame:tideChartsLit", {
            lit: String(TD),
            ink: String(vD)
          }),
          ID = null === DD.tideChartPictureNameKey ? null : this.translate(DD.tideChartPictureNameKey),
          uD = this.hereIsland === mD && -1 !== this.hereCell ? this.hereCell : null,
          yD = [`${nD}: ${sD}.`];
        if (null !== ID && yD.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: ID
          })), null !== uD) {
          const DD = Math.floor(uD / 5) + 1,
            ED = uD % 5 + 1;
          yD.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(DD),
            column: String(ED)
          }))
        }
        return {
          island: mD,
          islandName: nD,
          cells: kD,
          hereCell: uD,
          lit: TD,
          ink: vD,
          litText: sD,
          pictureName: ID,
          gridLabel: yD.join(" "),
          pulseCells: this.pulse.island === mD ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (ED = this.cast) || void 0 === ED ? void 0 : ED.island) === mD ? this.cast.cell : null,
          castToken: null !== (aD = null === (cD = this.cast) || void 0 === cD ? void 0 : cD.token) && void 0 !== aD ? aD : 0
        }
      }
      buildSnapshot() {
        var DD, ED, aD;
        const cD = this.message;
        if (null === cD || 0 === cD.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const mD = this.findChart(cD, this.hereIsland),
          kD = null !== (DD = null !== (ED = null !== (aD = this.findChart(cD, this.open ? this.picked : null)) && void 0 !== aD ? aD : mD) && void 0 !== ED ? ED : this.findChart(cD, this.lastIsland)) && void 0 !== DD ? DD : cD.tideCharts[0],
          TD = null === mD ? null : this.describe(mD);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: TD,
          card: kD === mD ? TD : this.describe(kD),
          turnsText: oc(this.translate, cD.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(cD.tideChartBookCount)
          }),
          tabs: cD.tideCharts.map((DD => ({
            island: DD.tideChartIsland,
            name: this.translate(DD.tideChartIslandNameKey),
            selected: DD.tideChartIsland === kD.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const xc = "skyblockRegularsView",
      ic = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      zc = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function fc(DD, ED) {
      return "given" === DD ? ED.given : "owed" === DD ? ED.owed : ED.goal
    }
    class lc extends sD {
      constructor(DD, ED, aD, cD) {
        super(DD, aD, cD), this.translate = ED, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = DD => DD, this.openIsland = DD => {
          this.selected = DD, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = DD => {
          this.selected = DD, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        this.message = DD, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const DD = this.openedFromReachLog;
        return this.openedFromReachLog = !1, DD
      }
      setTranslator(DD, ED, aD) {
        this.translate = DD, void 0 !== aD && (this.itemName = aD), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(DD, ED, aD) {
        return {
          text: this.translate(fc(DD, ED), aD),
          given: "given" === DD
        }
      }
      describeRegular(DD, ED) {
        const aD = this.translate,
          cD = null !== DD.regularKg,
          mD = DD.regularMeetings,
          kD = cD ? 0 === mD ? aD("skyblockGame:regularsNotMet") : 1 === mD ? aD("skyblockGame:regularsMeetingsOne") : aD("skyblockGame:regularsMeetings", {
            count: mD
          }) : "";
        return {
          id: DD.regularId,
          name: aD(DD.regularNameKey),
          line: aD(DD.regularLineKey),
          itemName: DD.regularFishItem,
          fishName: this.itemName(DD.regularFishItem),
          tagged: cD,
          size: null === DD.regularKg ? aD("skyblockGame:regularsNotTagged") : aD("skyblockGame:regularsSize", {
            kg: DD.regularKg.toFixed(1)
          }),
          meetings: kD,
          chance: aD("skyblockGame:regularsChance", {
            count: DD.regularOneInCasts
          }),
          resting: DD.regularRestingToday,
          gifts: [{
            text: aD("skyblockGame:regularsGiftFlare"),
            given: mD >= 3
          }, this.describeGift(DD.regularTintGift, ic, {
            tint: aD(DD.regularTintNameKey)
          })],
          history: [...DD.regularHistory].reverse().map((DD => {
            const cD = DD.regularMeetingKg.toFixed(1),
              mD = ED - DD.regularMeetingDay;
            return mD <= 0 ? aD("skyblockGame:regularsToday", {
              kg: cD
            }) : aD("skyblockGame:regularsDaysAgo", {
              days: mD,
              kg: cD
            })
          }))
        }
      }
      describeIsland(DD, ED) {
        return {
          id: DD.regularsIslandId,
          name: this.translate(DD.regularsIslandNameKey),
          charm: this.describeGift(DD.regularsCharmGift, zc, {
            charm: this.translate(DD.regularsCharmNameKey)
          }),
          regulars: DD.regularsList.map((DD => this.describeRegular(DD, ED)))
        }
      }
      buildSnapshot() {
        var DD, ED, aD, cD;
        const mD = this.message;
        if (null === mD) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const kD = mD.regularsIslands.map((DD => this.describeIsland(DD, mD.regularsToday))),
          TD = null !== (DD = null !== (ED = null === (aD = kD.find((DD => DD.id === this.selected))) || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : null === (cD = kD[0]) || void 0 === cD ? void 0 : cD.id) && void 0 !== DD ? DD : "";
        return {
          enabled: !0,
          open: this.open,
          selected: TD,
          islands: kD
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const hc = "skyblockHiddenWatersView";
    class Yc {
      constructor(DD) {
        this.Ou = DD, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Wy(DD) {
        this.snapshot = function(DD) {
          const [ED, aD] = DD.hiddenWatersMapSize, cD = (DD, cD) => ({
            left: 1 - DD / ED,
            top: cD / aD
          }), mD = new Map;
          for (const [TD, vD] of DD.hiddenWatersGlimpses) {
            var kD;
            const DD = null !== (kD = mD.get(TD)) && void 0 !== kD ? kD : [];
            DD.push(vD), mD.set(TD, DD)
          }
          return {
            found: DD.hiddenWatersFound,
            total: DD.hiddenWatersTotal,
            aspect: aD / ED,
            pins: DD.hiddenWatersPins.map((DD => {
              let [ED, aD] = DD;
              return cD(ED, aD)
            })),
            islands: DD.hiddenWatersIslands.map((DD => {
              let [mD, kD, TD, vD] = DD;
              const {
                left: nD,
                top: sD
              } = cD(TD + 1, kD);
              return {
                left: nD,
                top: sD,
                width: (TD + 1 - mD) / ED,
                height: (vD + 1 - kD) / aD
              }
            })),
            glimpses: mD
          }
        }(DD), this.Ou(this.snapshot)
      }
    }
    const Uc = "skyblockDialogueView";
    class pc extends sD {
      constructor(DD, ED, aD, cD, mD) {
        super(DD, aD, cD), this.translate = ED, this.requestDialogue = mD, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = DD => {
          this.selection = {
            kind: "quest",
            questId: DD
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = DD => {
          this.selection = {
            kind: "character",
            npcId: DD
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Wy(DD) {
        this.received = !0, this.scripts = DD.questDialogueScripts, this.speakers = new Map(DD.questDialogueSpeakers.map((DD => [DD.dialogueSpeakerId, DD]))), this.emit()
      }
      setTranslator(DD) {
        this.translate = DD, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var DD;
        const ED = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...ED,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const aD = this.selection;
        if ("quest" === aD.kind) {
          const DD = this.scripts.find((DD => DD.dialogueQuestId === aD.questId));
          return {
            ...ED,
            characters: [],
            questFocus: aD.questId,
            conversations: DD ? [this.conversation(DD)] : []
          }
        }
        const cD = [];
        for (let kD = this.scripts.length - 1; kD >= 0; kD--) {
          const DD = this.scripts[kD].dialogueLines;
          for (let ED = DD.length - 1; ED >= 0; ED--) cD.includes(DD[ED].dialogueSpeakerId) || cD.push(DD[ED].dialogueSpeakerId)
        }
        const mD = null !== aD.npcId && cD.includes(aD.npcId) ? aD.npcId : null !== (DD = cD[0]) && void 0 !== DD ? DD : null;
        return {
          ...ED,
          characters: cD.map((DD => {
            var ED, aD;
            return {
              id: DD,
              styling: null !== (ED = null === (aD = this.speakers.get(DD)) || void 0 === aD ? void 0 : aD.dialogueSpeakerStyling) && void 0 !== ED ? ED : DD,
              selected: DD === mD
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((DD => DD.dialogueLines.some((DD => DD.dialogueSpeakerId === mD)))).map((DD => this.conversation(DD))).reverse()
        }
      }
      conversation(DD) {
        let ED = null;
        return {
          questId: DD.dialogueQuestId,
          questName: this.translate(DD.dialogueQuestNameKey),
          completed: DD.dialogueQuestCompleted,
          lines: DD.dialogueLines.map(((DD, aD) => {
            var cD;
            const mD = DD.dialogueSpeakerId === ED || null === (cD = this.speakers.get(DD.dialogueSpeakerId)) || void 0 === cD ? void 0 : cD.dialogueSpeakerStyling;
            return ED = DD.dialogueSpeakerId, {
              key: aD,
              display: {
                line: {
                  translationKey: DD.dialogueLineKey,
                  params: this.params(DD.dialogueLineParams)
                },
                speakerName: mD,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(DD) {
        if (void 0 !== DD) return Object.fromEntries(Object.entries(DD).map((DD => {
          let [ED, aD] = DD;
          return [ED, "string" === typeof aD ? aD : this.translate(aD.translationKey)]
        })))
      }
    }
    var gc = aD(409),
      Zc = aD(1574),
      Oc = aD(104);
    const dc = "skyblockAutographsView";

    function Dm(DD) {
      const ED = gc.n[DD];
      return {
        label: ED.chatTag.map((DD => DD.str)).join(""),
        icon: ED.icon,
        colour: ED.mainRGB
      }
    }
    class Em extends sD {
      constructor(DD) {
        let ED = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = ED, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Wy(DD) {
        this.signatures = DD.autographSignatures, DD.autographOpen ? this.show() : this.emit()
      }
      setTranslator(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = ED, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var DD;
        const ED = null !== (DD = this.signatures) && void 0 !== DD ? DD : [],
          aD = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          cD = [...ED].sort(((DD, ED) => Number(null !== ED.autographRank) - Number(null !== DD.autographRank) || ED.autographSignedAtMs - DD.autographSignedAtMs)).map((DD => ({
            key: `${DD.autographSignedAtMs}|${DD.autographSignerName}`,
            name: (0, Zc.e)(DD.autographSignerName, !Oc.featureFlags.canSeeRealPlayerNames),
            rank: null === DD.autographRank ? null : Dm(DD.autographRank),
            signedOn: aD.format(DD.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: cD,
          total: cD.length,
          rankTotal: cD.filter((DD => null !== DD.rank)).length
        }
      }
    }
    const am = "skyblockHudView",
      cm = () => {},
      mm = {
        getItem: () => null,
        setItem: cm,
        removeItem: cm
      };
    class km {
      constructor(DD) {
        let {
          translate: ED,
          translateWithIcons: aD,
          setMenuOpen: cD = cm,
          dismissMenu: mD = () => {
            cD(!1)
          },
          publishSkills: kD = cm,
          publishQuests: TD = cm,
          publishQuestNotification: vD = cm,
          publishDungeons: nD = cm,
          publishCollections: sD = cm,
          publishMap: ID = cm,
          publishHud: yD = cm,
          publishPortalTransit: SD = cm,
          publishDailyReward: CD = cm,
          publishMailbox: FD = cm,
          publishQuestGraph: jD = cm,
          publishForge: VD = cm,
          publishSmuggler: eD = cm,
          publishKeepersChair: bD = cm,
          publishReachLog: WD = cm,
          publishLampLight: wD = cm,
          publishMagmaward: MD = cm,
          publishGlowtide: PD = cm,
          publishGlowMeter: ND = cm,
          publishHushWait: GD = cm,
          publishPassage: tD = cm,
          publishTideCharts: KD = cm,
          publishRegulars: HD = cm,
          publishHiddenWaters: QD = cm,
          publishDialogue: rD = cm,
          publishAutographs: qD = cm,
          isLoadingScreenUp: BD = () => !1,
          onDailyRewardCoinLanded: JD = cm,
          onDailyRewardStarted: RD = cm,
          onDailyRewardFinished: XD = cm,
          onDailyRewardItemLanded: oD = cm,
          onMailboxStarted: LD = cm,
          journeyStorage: xD = mm,
          requestTracking: iD = cm,
          requestTravel: zD = cm,
          requestDungeonEnter: fD = cm,
          requestQuestJump: lD = cm,
          requestQuestArrive: hD = cm,
          requestForge: YD = cm,
          requestSmuggle: UD = cm,
          requestKeepersChairAim: pD = cm,
          requestReachLogOpen: gD = cm,
          requestLampLight: ZD = cm,
          requestDialogue: OD = cm
        } = DD;
        this.navigation = void 0, this.map = void 0, this.compass = new AD, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = DD => DD, this.close = () => {
          for (const DD of this.panels) DD.close()
        }, this.setMenuOpen = cD, this.publishHud = yD, this.portalTransit = new Na(SD, xD), this.magmaward = new Pc(MD), this.glowtide = new Gc(PD), this.glowMeter = new Kc(ND), this.hushWait = new Qc(GD), this.dailyReward = new Ka(CD, (() => BD() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (DD => {
          this.quests.setNotificationsHeld(DD)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), JD, RD, XD, oD);
        const dD = DD => {
          this.panels.some((DD => DD.isOpen())) || (DD ? mD() : this.setMenuOpen(!1))
        };
        this.skills = new YE(kD, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), ED, void 0, void 0, dD), this.quests = new OE(TD, iD, ED, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, dD, vD), this.dungeons = new Ea(nD, ED, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, dD, fD), this.collections = new Ma(sD, ED, (() => {
          this.beforePanelOpen(this.collections)
        }), dD), this.map = new uD(ID, zD, ED, (() => {
          this.beforePanelOpen(this.map)
        }), dD), this.questGraph = new La(jD, ED, (() => {
          this.beforePanelOpen(this.questGraph)
        }), dD, lD, hD, xD), this.forge = new mc(VD, ED, (() => {
          this.beforePanelOpen(this.forge)
        }), dD, YD), this.smuggler = new vc(eD, ED, (() => {
          this.beforePanelOpen(this.smuggler)
        }), dD, UD), this.lampLight = new Mc(wD, ED, ZD), this.keepersChair = new Cc(bD, ED, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (DD => {
          this.lampLight.onChairClosed(), dD(DD)
        }), pD), this.reachLog = new Wc(WD, ED, (() => {
          this.beforePanelOpen(this.reachLog)
        }), dD, gD), this.passage = new yc(tD, ED, (() => {
          this.beforePanelOpen(this.passage)
        }), dD), this.tideCharts = new Lc(KD, ED, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), dD), this.regulars = new lc(HD, ED, (() => {
          this.beforePanelOpen(this.regulars)
        }), (DD => {
          this.regulars.takeReturnToReachLog() && !DD && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), dD(DD)
        })), this.hiddenWaters = new Yc(QD), this.dialogue = new pc(rD, ED, (() => {
          this.beforePanelOpen(this.dialogue)
        }), dD, OD), this.autographs = new Em(qD, (() => {
          this.beforePanelOpen(this.autographs)
        }), dD), this.mailbox = new Ba(FD, (() => BD() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), LD), this.quests.translateWithIcons = null !== aD && void 0 !== aD ? aD : null, this.skills.onLevelUp = DD => {
          this.quests.notify(DD)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new lE(this.map, this.quests, this.compass, ED)
      }
      getHudSnapshot() {
        const DD = this.hudSnapshot,
          ED = this.dailyReward.getHeldCoins();
        return null === DD || ED <= 0 || !("hudPurseCoins" in DD) ? DD : {
          ...DD,
          hudPurseCoins: Math.max(0, DD.hudPurseCoins - ED)
        }
      }
      receiveHud(DD) {
        this.hudSnapshot = DD, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(DD) {
        this.setMenuOpen(!0);
        const ED = DD === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = DD;
        for (const aD of this.panels) aD === DD || ED && aD === this.reachLog || aD.close();
        this.openingPanel = null
      }
      setTranslator(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ED => this.resolveItemName(ED, DD);
        this.quests.translateWithIcons = null !== aD && void 0 !== aD ? aD : null, this.navigation.setTranslator(DD, ED), this.lampLight.setTranslator(DD, ED), this.mailbox.setItemName(cD);
        for (const mD of this.panels) mD.setTranslator(DD, ED, cD)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const DD of this.panels) DD.dispose()
      }
    }
    var Tm = aD(1399),
      nm = aD.n(Tm),
      sm = aD(25),
      Im = aD(43128),
      um = aD(7116),
      ym = aD(2915),
      Sm = aD(2729),
      Cm = aD(10724),
      Fm = aD(1522),
      jm = aD(2e3),
      Vm = aD(2371);
    const em = ".SkyblockQuestChecklist",
      bm = "data-tight",
      Wm = "--steps-spare",
      wm = [null, "address", "clock"];

    function Mm(DD) {
      const ED = () => {
        var ED, aD;
        const cD = DD.querySelector(em),
          mD = [...null !== (ED = null === cD || void 0 === cD ? void 0 : cD.querySelectorAll(".SkyblockQuestStep.active, .SkyblockQuestStep.ready")) && void 0 !== ED ? ED : []],
          kD = null !== (aD = null === cD || void 0 === cD ? void 0 : cD.querySelector(".SkyblockQuestStep.ready")) && void 0 !== aD ? aD : mD[0];
        if (DD.removeAttribute(bm), !cD) return;
        const TD = (ED, aD) => {
          cD.style.removeProperty(Wm);
          const mD = wm.some((mD => (null !== mD && DD.setAttribute(bm, mD), aD.getBoundingClientRect().bottom - ED.getBoundingClientRect().top <= cD.clientHeight + 1))),
            kD = cD.getBoundingClientRect().top - cD.scrollTop,
            TD = aD.getBoundingClientRect().bottom - kD - cD.clientHeight,
            vD = DD => DD.getBoundingClientRect().top - kD,
            nD = [...cD.children].map(vD).filter((DD => DD >= TD)),
            sD = TD > Vm.d ? Math.min(vD(ED), ...nD) : 0,
            ID = Math.ceil(sD - (cD.scrollHeight - cD.clientHeight));
          return sD > 0 && ID > 0 && cD.style.setProperty(Wm, `${ID}px`), cD.scrollTop = sD, mD
        };
        kD ? TD(mD[0], mD[mD.length - 1]) || TD(kD, mD[mD.length - 1]) : (cD.style.removeProperty(Wm), cD.scrollTop = 0)
      };
      let aD = 0;
      const cD = new MutationObserver((() => {
          cancelAnimationFrame(aD), aD = requestAnimationFrame(ED)
        })),
        mD = new ResizeObserver(ED);
      return mD.observe(DD.parentElement), cD.observe(DD, {
        subtree: !0,
        childList: !0,
        characterData: !0,
        attributeFilter: ["class"]
      }), {
        layout: ED,
        clear: () => {
          cD.disconnect(), mD.disconnect(), cancelAnimationFrame(aD), DD.removeAttribute(bm);
          const ED = DD.querySelector(em);
          null === ED || void 0 === ED || ED.style.removeProperty(Wm), null === ED || void 0 === ED || ED.scrollTo(0, 0)
        }
      }
    }
    var Am = aD(1435);
    const Pm = {
      leastRem: 14,
      leastWidthShare: .75,
      belowSelector: ".SkyblockMinimap",
      belowMenuIconsRem: 22
    };

    function Nm(DD) {
      let {
        controller: ED,
        minimap: aD,
        children: cD
      } = DD;
      const mD = (0, jm.i)(am, ED.getHudSnapshot()),
        [kD, TD] = (0, ND.useState)(ED.skills.getSnapshot().overallLevel);
      (0, jm.e)(hE, (DD => {
        TD(DD.overallLevel)
      }));
      const vD = (0, ND.useRef)(null);
      (0, jm.e)(ta, (DD => {
        ! function(DD, ED) {
          if (null === DD || "function" !== typeof DD.animate) return;
          const aD = ED ? 1.35 : 1.15;
          DD.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${aD})`
          }, {
            transform: "scale(1)"
          }], {
            duration: ED ? 320 : 160,
            easing: "ease-out"
          }), DD.classList.toggle("Receiving", !ED), ED && (DD.classList.remove("Shine"), DD.offsetWidth, DD.classList.add("Shine"))
        }(vD.current, DD)
      }));
      const {
        t: nD
      } = (0, Fm.H)(), {
        isTouchScreen: sD
      } = (0, sm.n)(["isTouchScreen"]), [ID, uD] = (0, ND.useState)(null);
      return (0, um.v)(ID, ".SkyblockRightHud", ".SkyblockRightHud", Pm), (0, um.z)(ID, Mm), null !== mD || aD ? (0, Am.jsx)(Im.e, {
        placement: "topRight",
        children: (0, Am.jsxs)("div", {
          className: nm()("SkyblockRightHud", {
            TouchScreen: sD
          }),
          children: [aD, null !== mD && (0, Am.jsxs)("div", {
            ref: uD,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in mD ? (0, Am.jsx)("div", {
              className: "SkyblockHudHelp",
              children: mD.hudHelpText
            }) : (0, Am.jsxs)(Am.Fragment, {
              children: [(0, Am.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Am.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Am.jsx)("strong", {
                    style: {
                      color: yD.w.cyanUiText
                    },
                    children: nD(mD.hudZoneNameKey)
                  }), null !== kD && (0, Am.jsx)("span", {
                    style: {
                      color: yD.w.goldUiText
                    },
                    children: nD("skyblockGame:level", {
                      level: (0, Cm.f)(kD)
                    })
                  })]
                }), (0, Am.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: vD,
                  children: [(0, Am.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Am.jsx)(ym.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Cm.f)(mD.hudPurseCoins)]
                })]
              }), mD.hudClockText.length > 0 && (0, Am.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Am.jsx)(Sm.c, {
                  text: mD.hudClockText
                })
              })]
            }), cD, "hudZoneNameKey" in mD && (0, Am.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Gm = aD(66684);

    function tm(DD) {
      let {
        controller: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)();
      return (0, Am.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: ED.display.mountPlayer,
        title: aD("skyblockGame:mapYouAreHere"),
        children: (0, Am.jsx)(Gm.e, {
          icon: "player"
        })
      })
    }
    const Km = aD(66876),
      Hm = Object.fromEntries(Km.keys().map((DD => [DD.replace(/^\.\/(.*)\.png$/, "$1"), Km(DD)])));

    function Qm(DD, ED) {
      var aD;
      return null !== (aD = Hm[DD]) && void 0 !== aD ? aD : Hm[ED]
    }

    function rm(DD) {
      let {
        imageKey: ED,
        fallbackImageKey: aD,
        geometryKey: cD,
        alt: mD,
        className: kD
      } = DD;
      const [TD, vD] = (0, ND.useState)((() => function(DD, ED) {
        return [{
          id: 0,
          imageKey: DD,
          geometryKey: ED,
          phase: "shown"
        }]
      }(ED, cD))), nD = function(DD, ED, aD) {
        const cD = DD[DD.length - 1];
        if (cD.imageKey === ED && cD.geometryKey === aD) return DD;
        const mD = {
          id: cD.id + 1,
          imageKey: ED,
          geometryKey: aD,
          phase: "entering"
        };
        return cD.geometryKey === aD ? [{
          ...cD,
          phase: "leaving"
        }, mD] : [mD]
      }(TD, ED, cD);
      return nD !== TD && vD(nD), (0, Am.jsx)(Am.Fragment, {
        children: nD.map((DD => (0, Am.jsx)("img", {
          className: nm()("SkyblockMapTerrainImage", kD, {
            Entering: "entering" === DD.phase,
            Leaving: "leaving" === DD.phase
          }),
          src: Qm(DD.imageKey, aD),
          alt: "leaving" === DD.phase ? "" : mD,
          onAnimationEnd: () => {
            vD((ED => function(DD, ED) {
              return DD.flatMap((DD => DD.id !== ED ? [DD] : "leaving" === DD.phase ? [] : [{
                ...DD,
                phase: "shown"
              }]))
            }(ED, DD.id)))
          }
        }, DD.id)))
      })
    }
    var qm = aD(7696),
      Bm = aD(2012);

    function Jm(DD) {
      if ("Tab" !== DD.key) return;
      const ED = Array.from(DD.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        aD = ED.indexOf(document.activeElement);
      var cD;
      if (DD.shiftKey && aD <= 0) DD.preventDefault(), null === (cD = ED.at(-1)) || void 0 === cD || cD.focus();
      else if (!DD.shiftKey && (-1 === aD || aD === ED.length - 1)) {
        var mD;
        DD.preventDefault(), null === (mD = ED[0]) || void 0 === mD || mD.focus()
      }
    }

    function Rm() {
      const DD = (0, ND.useRef)(null);
      return (0, ND.useCallback)((ED => {
        var aD;
        ED ? (DD.current = document.activeElement, ED.focus()) : null === (aD = DD.current) || void 0 === aD || aD.focus()
      }), [])
    }

    function Xm(DD) {
      let {
        percent: ED,
        label: aD,
        levelUpToken: cD,
        colour: mD
      } = DD;
      return (0, Am.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": aD,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ED,
        "aria-valuetext": aD,
        children: [(0, Am.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${ED/100})`
          }
        }), null !== cD && void 0 !== cD && (0, Am.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": mD
          }
        }, cD)]
      })
    }

    function om(DD) {
      let {
        mount: ED
      } = DD;
      return (0, Am.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: ED,
        hidden: !0,
        children: (0, Am.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Am.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Am.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Lm(DD, ED, aD, cD) {
      (0, ND.useLayoutEffect)((() => {
        const mD = DD.current;
        if (!aD || null === ED || void 0 === ED || !ED.local || !mD) return;
        const kD = Array.from(mD.querySelectorAll(".SkyblockMapNode")),
          TD = [...ED.points, ...ED.portals],
          vD = () => {
            const DD = mD.clientWidth,
              aD = mD.clientHeight,
              vD = kD.map(((mD, kD) => {
                const vD = TD[kD];
                return {
                  id: vD.id,
                  portal: kD >= ED.points.length,
                  x: vD.position[0] * DD / 100,
                  y: vD.position[1] * aD / 100,
                  width: mD.offsetWidth / cD,
                  height: mD.offsetHeight / cD
                }
              })),
              nD = new Map(TD.map(((DD, ED) => [DD.id, kD[ED]])));
            for (const ED of function(DD, ED, aD) {
                const cD = [],
                  mD = [...DD].sort(((DD, ED) => Number(ED.portal) - Number(DD.portal) || DD.id.localeCompare(ED.id)));
                for (const kD of mD) {
                  const DD = DD => Math.max(kD.width / 2, Math.min(ED - kD.width / 2, DD)),
                    mD = DD => Math.max(kD.height / 2, Math.min(aD - kD.height / 2, DD)),
                    TD = [DD(kD.x)],
                    vD = [mD(kD.y)];
                  for (const ED of cD) TD.push(DD(ED.x - (ED.width + kD.width) / 2 - 4), DD(ED.x + (ED.width + kD.width) / 2 + 4)), vD.push(mD(ED.y - (ED.height + kD.height) / 2 - 4), mD(ED.y + (ED.height + kD.height) / 2 + 4));
                  let nD = {
                      ...kD,
                      x: TD[0],
                      y: vD[0]
                    },
                    sD = 1 / 0,
                    ID = 1 / 0;
                  for (const ED of new Set(TD))
                    for (const DD of new Set(vD)) {
                      let aD = 0;
                      for (const TD of cD) aD += Math.max(0, (kD.width + TD.width) / 2 + 4 - Math.abs(ED - TD.x)) * Math.max(0, (kD.height + TD.height) / 2 + 4 - Math.abs(DD - TD.y));
                      const mD = (ED - kD.x) ** 2 + (DD - kD.y) ** 2;
                      (aD < sD || aD === sD && mD < ID) && (nD = {
                        ...kD,
                        x: ED,
                        y: DD
                      }, sD = aD, ID = mD)
                    }
                  cD.push(nD)
                }
                return cD
              }(vD, DD, aD)) {
              const DD = nD.get(ED.id);
              DD.style.left = `${ED.x}px`, DD.style.top = `${ED.y}px`
            }
          };
        vD();
        const nD = new ResizeObserver(vD);
        nD.observe(mD);
        for (const DD of kD) nD.observe(DD);
        return () => {
          nD.disconnect()
        }
      }), [DD, ED, aD, cD])
    }
    var xm = aD(66670),
      im = aD(66658);

    function zm(DD) {
      var ED, aD, cD, mD;
      let {
        controller: kD,
        navigation: TD
      } = DD;
      const vD = (0, jm.i)(ID, kD.getSnapshot()),
        {
          t: nD
        } = (0, Fm.H)(),
        sD = Rm(),
        uD = vD.presentation,
        yD = (0, ND.useRef)(null),
        SD = (0, ND.useRef)(null),
        CD = Boolean(vD.open && (null === uD || void 0 === uD ? void 0 : uD.local) && uD.background),
        FD = (0, xm.b)(yD, CD, `${vD.open}|${vD.tab}|${null===uD||void 0===uD||null===(ED=uD.background)||void 0===ED?void 0:ED.geometryKey}`, null !== (aD = null === uD || void 0 === uD || null === (cD = uD.background) || void 0 === cD ? void 0 : cD.ratio) && void 0 !== aD ? aD : 2);
      if (Lm(SD, uD, vD.open, FD.view.zoom), !uD || !vD.open) return null;
      const jD = uD.local ? uD.background : null,
        VD = {
          "--map-ratio": String(null !== (mD = null === jD || void 0 === jD ? void 0 : jD.ratio) && void 0 !== mD ? mD : 2),
          backgroundColor: null === jD || void 0 === jD ? void 0 : jD.colour
        },
        eD = {
          "--map-zoom": String(FD.view.zoom),
          transform: `translate(${100*FD.view.x}%, ${100*FD.view.y}%) scale(${FD.view.zoom})`
        };
      return (0, Am.jsx)(qm.c, {
        show: vD.open,
        close: kD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Am.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Am.jsx)("h2", {
                id: "skyblockMapTitle",
                children: nD("skyblockGame:map")
              }), uD.minimap && (0, Am.jsx)("p", {
                children: uD.minimap.caption
              })]
            }), (0, Am.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((DD => (0, Am.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": DD === vD.tab ? "true" : void 0,
                className: nm()({
                  Selected: DD === vD.tab
                }),
                "aria-pressed": DD === vD.tab,
                onClick: () => {
                  kD.selectTab(DD)
                },
                children: nD("local" === DD ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, DD)))
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              onClick: kD.dismiss
            })]
          }), (0, Am.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, Am.jsxs)("div", {
              ref: yD,
              className: nm()("SkyblockMapCanvas", {
                Local: uD.local,
                Overview: !uD.local,
                Zoomed: FD.view.zoom > 1
              }),
              style: VD,
              children: [(0, Am.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: CD ? eD : void 0,
                children: (0, Am.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: SD,
                  children: [jD && (0, Am.jsx)(rm, {
                    className: "SkyblockMapTerrain",
                    imageKey: jD.imageKey,
                    fallbackImageKey: jD.fallbackImageKey,
                    geometryKey: jD.geometryKey,
                    alt: jD.label
                  }), uD.local && (0, Am.jsx)(om, {
                    mount: TD.display.mountMapSearchArea
                  }), !uD.local && (0, Am.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: uD.connections.map((DD => (0, Am.jsx)("line", {
                      className: nm()({
                        Explored: DD.explored
                      }),
                      x1: DD.start[0],
                      y1: DD.start[1],
                      x2: DD.end[0],
                      y2: DD.end[1]
                    }, DD.id)))
                  }), uD.points.map((DD => {
                    const ED = !uD.local && DD.thumbnail ? Hm[DD.thumbnail] : void 0;
                    return (0, Am.jsxs)("div", {
                      className: nm()("SkyblockMapNode", {
                        Current: DD.current
                      }),
                      style: {
                        left: `${DD.position[0]}%`,
                        top: `${DD.position[1]}%`
                      },
                      children: [(0, Am.jsxs)(Bm.h, {
                        className: nm()("SkyblockMapPin", {
                          Unknown: !DD.visited,
                          Current: DD.current
                        }),
                        disabled: vD.pending,
                        onClick: () => {
                          kD.travel(DD.travelKind, DD.travelId)
                        },
                        children: [ED && (0, Am.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: ED,
                          alt: ""
                        }), !ED && (0, Am.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Am.jsx)(Gm.e, {
                            icon: DD.icon
                          })
                        }), (0, Am.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: DD.name
                        })]
                      }), DD.current && (0, Am.jsx)("span", {
                        className: nm()("SkyblockMapHereBadge", {
                          Above: DD.position[1] > 50
                        }),
                        children: nD("skyblockGame:mapYouAreHere")
                      })]
                    }, DD.id)
                  })), uD.portals.map((DD => (0, Am.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${DD.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${DD.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Am.jsxs)(Bm.h, {
                      className: "SkyblockMapPin",
                      disabled: vD.pending,
                      onClick: () => {
                        kD.travel(DD.travelKind, DD.travelId)
                      },
                      children: [(0, Am.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: DD.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Am.jsx)(Gm.e, {
                          icon: DD.icon
                        })
                      }), (0, Am.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: DD.name
                      })]
                    })
                  }, DD.id))), uD.local && (0, Am.jsx)(tm, {
                    controller: TD
                  })]
                })
              }), CD && (0, Am.jsx)(im.b, {
                zoom: FD,
                zoomInLabel: nD("skyblockGame:mapZoomIn"),
                zoomOutLabel: nD("skyblockGame:mapZoomOut")
              }), (0, Am.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: vD.feedback
              })]
            })
          }), (0, Am.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [uD.progress && (0, Am.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Am.jsx)("span", {
                children: uD.progress
              }), (0, Am.jsx)(Xm, {
                percent: uD.percent,
                label: uD.progress
              })]
            }), uD.noLandmarks && (0, Am.jsx)("span", {
              children: nD("skyblockGame:mapNoLandmarks")
            }), uD.canTravel && (0, Am.jsx)("span", {
              className: "SkyblockMapHint",
              children: nD("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function fm(DD) {
      let {
        view: ED,
        controller: aD,
        navigation: cD
      } = DD;
      const {
        t: mD
      } = (0, Fm.H)(), {
        isTouchScreen: kD
      } = (0, sm.n)(["isTouchScreen"]);
      return (0, Am.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": mD("skyblockGame:mapLocal"),
        children: [kD && (0, Am.jsx)(Bm.h, {
          className: "SkyblockMinimapOpen",
          onClick: aD.showLocal,
          children: mD("skyblockGame:map")
        }), (0, Am.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: ED.colour
          },
          children: [(0, Am.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: cD.display.mountTerrain,
            style: {
              width: ED.width,
              height: ED.height
            },
            children: [(0, Am.jsx)(rm, {
              imageKey: ED.imageKey,
              fallbackImageKey: ED.fallbackImageKey,
              geometryKey: ED.geometryKey,
              alt: ED.label
            }), (0, Am.jsx)(om, {
              mount: cD.display.mountMinimapSearchArea
            }), ED.markers.map((DD => (0, Am.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${DD.position[0]}%`,
                top: `${DD.position[1]}%`,
                color: DD.colour
              },
              title: DD.name,
              children: (0, Am.jsx)(Gm.e, {
                icon: DD.icon
              })
            }, DD.id)))]
          }), (0, Am.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: mD("skyblockGame:mapYouAreHere"),
            children: (0, Am.jsx)(Gm.e, {
              icon: "player"
            })
          })]
        }), (0, Am.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: ED.caption
        })]
      })
    }

    function lm(DD) {
      let {
        controller: ED
      } = DD;
      return (0, Am.jsxs)("div", {
        className: "SkyblockCompass",
        ref: ED.display.mountCompass,
        children: [(0, Am.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Am.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Am.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function hm(DD) {
      let {
        controller: ED,
        surface: aD
      } = DD;
      const {
        t: cD
      } = (0, Fm.H)(), mD = (0, jm.i)(hE, ED.getSnapshot()), kD = Rm();
      return mD.enabled ? (0, Am.jsxs)(Am.Fragment, {
        children: ["hud" === aD && (0, Am.jsx)(Im.e, {
          placement: "statBars",
          children: mD.hud && (0, Am.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": mD.hud.colour
            },
            children: [(0, Am.jsx)(Xm, {
              percent: mD.hud.skill.percent,
              label: mD.hud.skill.xp,
              levelUpToken: mD.hud.levelUpToken,
              colour: mD.hud.colour
            }), (0, Am.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Am.jsxs)("span", {
                children: [mD.hud.skill.label, " \xb7 ", mD.hud.skill.level]
              }), (0, Am.jsx)("span", {
                children: mD.hud.gain
              })]
            })]
          })
        }), "hud" === aD && (0, Am.jsx)(Im.e, {
          children: mD.hud && (0, Am.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Am.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Am.jsx)("strong", {
                children: mD.hud.skill.label
              }), (0, Am.jsx)("span", {
                children: mD.hud.gain
              })]
            }), (0, Am.jsx)(Xm, {
              percent: mD.hud.skill.percent,
              label: mD.hud.skill.xp,
              levelUpToken: mD.hud.levelUpToken,
              colour: mD.hud.colour
            }), (0, Am.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Am.jsx)("span", {
                children: mD.hud.skill.level
              }), (0, Am.jsx)("span", {
                children: mD.hud.skill.xp
              })]
            })]
          })
        }), "menu" === aD && (0, Am.jsx)(qm.c, {
          show: mD.open,
          close: ED.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Am.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: kD,
            onKeyDown: Jm,
            children: [(0, Am.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Am.jsxs)("div", {
                children: [(0, Am.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: cD("skyblockGame:skills")
                }), (0, Am.jsx)("p", {
                  children: cD("skyblockGame:skillsIntro")
                })]
              }), (0, Am.jsx)(Bm.l, {
                padIgnore: !0,
                onClick: ED.dismiss
              })]
            }), (0, Am.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Am.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: mD.skills.map((DD => (0, Am.jsxs)(Bm.h, {
                  className: nm()("SkyblockSkillCard", {
                    Selected: DD.selected
                  }),
                  ariaPressed: DD.selected,
                  onClick: () => {
                    ED.select(DD.id)
                  },
                  children: [(0, Am.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Am.jsx)(ym.e, {
                      itemName: DD.icon,
                      amount: 0
                    })
                  }), (0, Am.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Am.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Am.jsx)("strong", {
                        children: DD.label
                      }), (0, Am.jsx)("span", {
                        children: DD.level
                      })]
                    }), (0, Am.jsx)(Xm, {
                      percent: DD.percent,
                      label: `${DD.label}: ${DD.xp}`
                    }), (0, Am.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: DD.xp
                    })]
                  })]
                }, DD.id)))
              }), mD.detail && (0, Am.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Am.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Am.jsx)(ym.e, {
                    itemName: mD.detail.icon,
                    amount: 0
                  })
                }), (0, Am.jsx)("h3", {
                  children: mD.detail.label
                }), (0, Am.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: mD.detail.level
                }), (0, Am.jsx)("p", {
                  children: mD.detail.description
                }), (0, Am.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Am.jsx)("strong", {
                    children: cD("skyblockGame:currentBenefit")
                  }), (0, Am.jsx)("span", {
                    children: mD.detail.benefit
                  })]
                }), (0, Am.jsx)(Xm, {
                  percent: mD.detail.percent,
                  label: mD.detail.xp
                }), (0, Am.jsx)("p", {
                  children: mD.detail.xp
                }), (0, Am.jsx)("h4", {
                  children: cD("skyblockGame:earnXp")
                }), (0, Am.jsx)("ul", {
                  children: mD.detail.sources.map((DD => (0, Am.jsx)("li", {
                    children: DD
                  }, DD)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ym = aD(1883),
      Um = aD(8630),
      pm = aD(442);

    function gm(DD) {
      let {
        item: ED
      } = DD;
      return (0, Am.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Am.jsx)(ym.e, {
          itemName: ED,
          amount: 0
        })
      })
    }

    function Zm(DD) {
      let {
        name: ED,
        percent: aD,
        progress: cD
      } = DD;
      return (0, Am.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Am.jsx)(Xm, {
          percent: aD,
          label: `${(0,pm.Fb)(ED)}: ${cD}`
        }), (0, Am.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: cD
        })]
      })
    }

    function Om(DD) {
      let {
        subquests: ED,
        showDescriptions: aD = !1
      } = DD;
      return (0, Am.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: ED.map((DD => {
          const ED = aD && "completed" === DD.status,
            cD = (0, Am.jsxs)("li", {
              className: nm()("SkyblockQuestStep", DD.status, {
                JustFinished: DD.justFinished,
                JustUnlocked: DD.justUnlocked
              }),
              tabIndex: ED ? 0 : void 0,
              children: [null !== DD.iconItem && (0, Am.jsx)(gm, {
                item: DD.iconItem
              }), null === DD.iconItem && (0, Am.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === DD.status ? "\u2713" : "skipped" === DD.status ? "\u2212" : "\u25cb"
              }), (0, Am.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Am.jsx)("strong", {
                  children: (0, Am.jsx)(Um.c, {
                    text: DD.name
                  })
                }), aD && !ED && (0, Am.jsx)("span", {
                  children: (0, Am.jsx)(Um.c, {
                    text: DD.description
                  })
                }), null !== DD.barPercent && (0, Am.jsx)(Zm, {
                  name: DD.name,
                  percent: DD.barPercent,
                  progress: DD.progress
                }), null === DD.barPercent && !ED && (0, Am.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: DD.statusLabel
                })]
              })]
            }, DD.id);
          return ED ? (0, Am.jsx)(Ym.d, {
            delayShow: 200,
            tooltipInner: (0, Am.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Am.jsx)("span", {
                children: (0, Am.jsx)(Um.c, {
                  text: DD.description
                })
              }), (0, Am.jsx)("strong", {
                children: DD.statusLabel
              })]
            }),
            children: cD
          }, DD.id) : cD
        }))
      })
    }

    function dm(DD) {
      let {
        quest: ED,
        select: aD
      } = DD;
      const {
        t: cD
      } = (0, Fm.H)(), mD = ED.focusStep;
      return (0, Am.jsxs)(Bm.h, {
        className: nm()("SkyblockQuestCard", {
          Selected: ED.selected,
          Tracked: ED.tracked
        }),
        onClick: () => {
          aD(ED.id)
        },
        children: [(0, Am.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Am.jsx)("strong", {
            children: (0, Am.jsx)(Um.c, {
              text: ED.name
            })
          }), ED.tracked && (0, Am.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: cD("skyblockGame:currentQuest")
          })]
        }), mD && (0, Am.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== mD.iconItem && (0, Am.jsx)(gm, {
            item: mD.iconItem
          }), (0, Am.jsx)(Zm, {
            name: mD.name,
            percent: mD.barPercent,
            progress: mD.progress
          })]
        }), (0, Am.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: ED.progress
        })]
      })
    }

    function Dk(DD) {
      let {
        controller: ED,
        surface: aD
      } = DD;
      const cD = (0, jm.i)(gE, ED.getSnapshot()),
        {
          t: mD
        } = (0, Fm.H)(),
        kD = Rm();
      return cD.enabled ? (0, Am.jsxs)(Am.Fragment, {
        children: ["hud" === aD && (0, Am.jsx)(Am.Fragment, {
          children: cD.tracked && (0, Am.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: pE,
            children: (0, Am.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [cD.trackedStepPulse > 0 && (0, Am.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, cD.trackedStepPulse), (0, Am.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: mD("skyblockGame:currentQuest")
              }), (0, Am.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Am.jsx)("strong", {
                  children: (0, Am.jsx)(Um.c, {
                    text: cD.tracked.name
                  })
                }), null !== cD.tracked.clock && (0, Am.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: cD.tracked.clock
                })]
              }), (0, Am.jsx)(Om, {
                subquests: cD.tracked.subquests
              })]
            })
          })
        }), "menu" === aD && (0, Am.jsx)(qm.c, {
          show: cD.open,
          close: ED.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Am.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: kD,
            onKeyDown: Jm,
            children: [(0, Am.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Am.jsx)("div", {
                children: (0, Am.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: mD("skyblockGame:quests")
                })
              }), (0, Am.jsx)(Bm.l, {
                padIgnore: !0,
                onClick: ED.dismiss
              })]
            }), (0, Am.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Am.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Am.jsx)("h3", {
                  children: mD("skyblockGame:current")
                }), 0 === cD.active.length && (0, Am.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: mD("skyblockGame:noActiveQuests")
                }), cD.active.map((DD => (0, Am.jsx)(dm, {
                  quest: DD,
                  select: ED.select
                }, DD.id))), (0, Am.jsx)("h3", {
                  children: (0, Am.jsxs)("button", {
                    type: "button",
                    className: nm()("SkyblockQuestSectionToggle", {
                      Expanded: cD.completedExpanded
                    }),
                    "aria-expanded": cD.completedExpanded,
                    onClick: ED.toggleCompleted,
                    children: [(0, Am.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), mD("skyblockGame:completed"), (0, Am.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: cD.completed.length
                    })]
                  })
                }), cD.completedExpanded && 0 === cD.completed.length && (0, Am.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: mD("skyblockGame:noCompletedQuests")
                }), cD.completedExpanded && cD.completed.map((DD => (0, Am.jsx)(dm, {
                  quest: DD,
                  select: ED.select
                }, DD.id)))]
              }), cD.detail && (0, Am.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [cD.detail.completed && (0, Am.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: mD("skyblockGame:completedQuest")
                }), (0, Am.jsx)("h3", {
                  children: (0, Am.jsx)(Um.c, {
                    text: cD.detail.name
                  })
                }), (0, Am.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Am.jsx)(Um.c, {
                    text: cD.detail.description
                  })
                }), (0, Am.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [cD.detail.progress, null !== cD.detail.clock && (0, Am.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: cD.detail.clock
                  })]
                }), (0, Am.jsx)(Om, {
                  subquests: cD.detail.subquests,
                  showDescriptions: !0
                }), cD.detail.tracked && (0, Am.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: cD.detail.trackLabel
                }), !cD.detail.completed && !cD.detail.tracked && (0, Am.jsx)(Bm.m, {
                  onClick: ED.trackSelected,
                  disabled: !cD.detail.canTrack,
                  children: cD.detail.trackLabel
                }), cD.detail.canViewDialogue && (0, Am.jsx)(Bm.h, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: ED.viewDialogue,
                  children: mD("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ek = aD(1911),
      ak = aD(1854);

    function ck(DD, ED, aD, cD, mD) {
      const kD = DD => "linear" === mD ? DD : {
          LD: mD,
          point: DD
        },
        TD = {};
      for (const [vD, nD] of cD)
        for (const [ED, aD] of Object.entries(DD(vD, nD, kD))) TD[ED] ??= {
          timeline: []
        }, TD[ED].timeline.push(aD);
      return {
        BD: ED,
        loop: aD,
        RD: TD
      }
    }
    const mk = .547,
      kk = .022,
      Tk = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      vk = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function nk(DD, ED, aD) {
      const {
        drop: cD = 0,
        shift: mD = 0,
        torso: kD = 0,
        nod: TD = 0,
        tilt: vD = 0,
        legs: nD = [0, 0],
        arms: sD = 0,
        spread: ID = 0
      } = ED, uD = mk * Math.cos(kD) - kk * Math.sin(kD), yD = mk * Math.sin(kD) + kk * Math.cos(kD), SD = aD([0, -cD, mD]);
      return {
        LowerBody: {
          timeFraction: DD,
          position: SD,
          rotation: aD([0, 0, 0])
        },
        UpperBody: {
          timeFraction: DD,
          position: SD,
          rotation: aD([kD, 0, vD])
        },
        HeadMesh: {
          timeFraction: DD,
          position: aD([0, uD - mk - cD, yD - kk + mD]),
          rotation: aD([kD + TD, 0, vD])
        },
        LegLeftMesh: {
          timeFraction: DD,
          rotation: aD([nD[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: DD,
          rotation: aD([nD[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: DD,
          rotation: aD([sD, 0, ID])
        },
        ArmRightMesh: {
          timeFraction: DD,
          rotation: aD([sD, 0, -ID])
        }
      }
    }

    function sk(DD, ED, aD) {
      return ck(nk, DD, ED, aD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Ik(DD) {
      return "number" === typeof DD ? [DD, DD] : DD
    }

    function uk(DD, ED, aD) {
      const {
        rise: cD = 0,
        shift: mD = 0,
        torso: kD = 0,
        twist: TD = 0,
        tilt: vD = 0,
        nod: nD = 0,
        cock: sD = 0,
        arms: ID = 0,
        spread: uD = 0
      } = ED, [yD, SD] = Ik(ID), [CD, FD] = Ik(uD);
      return {
        TorsoNode: {
          timeFraction: DD,
          position: aD([0, cD, mD]),
          rotation: aD([kD, TD, vD])
        },
        HeadMesh: {
          timeFraction: DD,
          rotation: aD([nD, 0, sD])
        },
        ArmLeftMesh: {
          timeFraction: DD,
          rotation: aD([yD, 0, CD])
        },
        ArmRightMesh: {
          timeFraction: DD,
          rotation: aD([SD, 0, -FD])
        }
      }
    }
    const yk = [1.0625, -1, 0];

    function Sk(DD) {
      return "number" === typeof DD ? [DD, DD] : DD
    }

    function Ck(DD, ED, aD) {
      const {
        drop: cD = 0,
        shift: mD = 0,
        torso: kD = 0,
        tilt: TD = 0,
        nod: vD = 0,
        cock: nD = 0,
        legs: sD = [0, 0],
        arms: ID = 0,
        spread: uD = 0
      } = ED, [yD, SD] = Sk(ID), [CD, FD] = Sk(uD), jD = -kD, VD = -TD, [eD, bD, WD] = function(DD, ED) {
        const [aD, cD, mD] = [-yk[0], yk[1], -yk[2]], kD = aD * Math.cos(ED) - cD * Math.sin(ED), TD = aD * Math.sin(ED) + cD * Math.cos(ED);
        return [kD - aD, -(TD * Math.cos(DD) - mD * Math.sin(DD) - cD), TD * Math.sin(DD) + mD * Math.cos(DD) - mD]
      }(jD, VD), wD = aD([0, -cD, mD]);
      return {
        TorsoNode: {
          timeFraction: DD,
          position: aD([eD, bD - cD, WD + mD]),
          rotation: aD([jD, 0, VD])
        },
        HeadMesh: {
          timeFraction: DD,
          rotation: aD([-vD, 0, -nD])
        },
        ArmLeftMesh: {
          timeFraction: DD,
          rotation: aD([-yD, 0, -CD])
        },
        ArmRightMesh: {
          timeFraction: DD,
          rotation: aD([-SD, 0, FD])
        },
        LegLeftMesh: {
          timeFraction: DD,
          position: wD,
          rotation: aD([-sD[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: DD,
          position: wD,
          rotation: aD([-sD[1], 0, 0])
        }
      }
    }
    var Fk = aD(42934),
      jk = aD(66428),
      Vk = aD(42930);

    function ek(DD, ED, aD) {
      var cD, mD;
      const kD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return DD + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - DD) * aD
        },
        [TD, vD] = null !== (cD = DD.legs) && void 0 !== cD ? cD : [0, 0],
        [nD, sD] = null !== (mD = ED.legs) && void 0 !== mD ? mD : [0, 0];
      return {
        drop: kD(DD.drop, ED.drop),
        shift: kD(DD.shift, ED.shift),
        torso: kD(DD.torso, ED.torso),
        nod: kD(DD.nod, ED.nod),
        tilt: kD(DD.tilt, ED.tilt),
        legs: [kD(TD, nD), kD(vD, sD)],
        arms: kD(DD.arms, ED.arms),
        spread: kD(DD.spread, ED.spread)
      }
    }
    const bk = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Wk = sk(4400, !0, [
        [0, bk],
        [.16, {
          ...bk,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, bk],
        [.44, {
          ...bk,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, ek(bk, Tk, .7)],
        [.66, ek(bk, Tk, .78)],
        [.74, ek(bk, vk, .65)],
        [.86, {
          ...bk,
          drop: .14
        }],
        [1, bk]
      ], "catmull-rom-spline"),
      wk = {
        ...bk,
        drop: .14,
        torso: .3,
        spread: .4
      },
      Mk = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Ak = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Pk = {
        caveGolem: Wk,
        magmaGolem: sk(3600, !0, [
          [0, wk],
          [.12, {
            ...wk,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...wk,
            tilt: -.08
          }],
          [.4, {
            ...wk,
            tilt: .06,
            drop: .11
          }],
          [.52, ek(wk, Tk, .9)],
          [.62, ek(wk, vk, .8)],
          [.7, ek(wk, vk, .45)],
          [.78, ek(wk, vk, .85)],
          [.9, {
            ...wk,
            drop: .17
          }],
          [1, wk]
        ], "catmull-rom-spline"),
        frostWraith: function(DD, ED, aD) {
          return ck(uk, DD, ED, aD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, Mk],
          [.14, {
            ...Mk,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...Mk,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...Mk,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...Mk,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...Mk,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...Mk,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...Mk,
            rise: .16,
            tilt: -.04
          }],
          [1, Mk]
        ], "catmull-rom-spline"),
        tikiTerror: function(DD, ED, aD) {
          return ck(Ck, DD, ED, aD, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Ak],
          [.16, {
            ...Ak,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Ak],
          [.44, {
            ...Ak,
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
            ...Ak,
            drop: .1
          }],
          [1, Ak]
        ], "catmull-rom-spline")
      },
      Nk = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Gk = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      tk = Object.fromEntries(Object.entries(Pk).map((DD => {
        let [ED, aD] = DD;
        return [ED, (0, Vk.d)((0, Fk.b)(aD), ED)]
      })));

    function Kk(DD) {
      const ED = function(DD) {
        var ED;
        const aD = (0, jk.e)(DD).poseRig;
        return null !== (ED = Gk[DD]) && void 0 !== ED ? ED : void 0 === aD ? null : Nk[aD]
      }(DD);
      return null === ED ? null : tk[ED]
    }

    function Hk(DD) {
      return {
        "--difficulty-colour": DD
      }
    }
    const Qk = (0, ND.lazy)((() => (0, ak.c)(aD.e(296).then((() => aD(68943))), (DD => DD.MobPreview))));

    function rk(DD) {
      var ED, aD, cD;
      let {
        picker: mD,
        controller: kD
      } = DD;
      const {
        t: TD
      } = (0, Fm.H)(), vD = Rm(), {
        page: nD
      } = mD;
      return (0, Am.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: vD,
        onKeyDown: DD => {
          "ArrowLeft" === DD.key ? (DD.preventDefault(), DD.stopPropagation(), kD.previous()) : "ArrowRight" === DD.key ? (DD.preventDefault(), DD.stopPropagation(), kD.next()) : Jm(DD)
        },
        style: Hk(nD.colour),
        children: [(0, Am.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Am.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: mD.dungeonName
          }), (0, Am.jsx)(Bm.l, {
            padIgnore: !0,
            onClick: kD.dismiss
          })]
        }), (0, Am.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Am.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Am.jsx)(Bm.h, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !mD.canPrevious,
              onClick: kD.previous,
              children: (0, Am.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Am.jsx)(Ek.e, {
                  name: "angle-up"
                })
              })
            }), (0, Am.jsxs)("div", {
              className: nm()("SkyblockBossPickerBoss", {
                Locked: !nD.unlocked
              }),
              children: [null !== nD.bossMobType && (0, Am.jsx)(ND.Suspense, {
                fallback: (0, Am.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Am.jsx)(Qk, {
                  className: "SkyblockBossPickerModel",
                  mobType: nD.bossMobType,
                  variation: nD.bossMobVariation,
                  animation: null !== (ED = Kk(nD.bossMobType)) && void 0 !== ED ? ED : void 0
                })
              }), null === nD.bossMobType && (0, Am.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Am.jsx)(Bm.h, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !mD.canNext,
              onClick: kD.next,
              children: (0, Am.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Am.jsx)(Ek.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Am.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Am.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [nD.beaten && (0, Am.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), nD.label]
            }), (0, Am.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (aD = nD.bossName) && void 0 !== aD ? aD : "???"
            }), (0, Am.jsxs)("span", {
              className: nm()("SkyblockBossPickerRecord", {
                Locked: null !== nD.lockedHint
              }),
              children: [null !== nD.lockedHintHighlight && (0, Am.jsxs)(Am.Fragment, {
                children: [nD.lockedHintHighlight.before, (0, Am.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Hk(nD.lockedHintHighlight.colour),
                  children: [null !== nD.lockedHintHighlight.icon && (0, Am.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Am.jsx)(ym.e, {
                      itemName: nD.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), nD.lockedHintHighlight.name]
                }), nD.lockedHintHighlight.after]
              }), null === nD.lockedHintHighlight && (null !== (cD = nD.lockedHint) && void 0 !== cD ? cD : nD.summary)]
            })]
          }), (0, Am.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: mD.pages.map((DD => (0, Am.jsx)("span", {
              className: nm()("SkyblockBossPickerDot", {
                Current: DD.current,
                Locked: !DD.unlocked
              }),
              style: Hk(DD.colour)
            }, DD.difficulty)))
          }), (0, Am.jsx)(Bm.s, {
            className: "SkyblockBossPickerFight",
            disabled: !nD.unlocked,
            onClick: kD.enter,
            children: TD("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function qk(DD) {
      let {
        dungeon: ED,
        select: aD
      } = DD;
      return (0, Am.jsxs)(Bm.h, {
        className: nm()("SkyblockDungeonCard", {
          Selected: ED.selected
        }),
        onClick: () => {
          aD(ED.id)
        },
        children: [(0, Am.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Am.jsx)("strong", {
            children: ED.name
          }), (0, Am.jsx)("span", {
            children: ED.beatenSummary
          })]
        }), (0, Am.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: ED.difficulties.map((DD => (0, Am.jsxs)("span", {
            className: nm()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: DD.beaten
            }),
            style: Hk(DD.colour),
            title: DD.summary,
            children: [DD.beaten && (0, Am.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), DD.label]
          }, DD.difficulty)))
        })]
      })
    }

    function Bk(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(Da, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)(),
        mD = Rm();
      return aD.enabled ? (0, Am.jsxs)(qm.c, {
        show: aD.open,
        close: ED.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [aD.picker && (0, Am.jsx)(rk, {
          picker: aD.picker,
          controller: ED
        }), !aD.picker && (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: mD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: cD("skyblockGame:dungeons")
              }), (0, Am.jsx)("p", {
                children: cD("skyblockGame:dungeonsIntro")
              })]
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              onClick: ED.dismiss
            })]
          }), (0, Am.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Am.jsx)("div", {
              className: "SkyblockDungeonList",
              children: aD.dungeons.map((DD => (0, Am.jsx)(qk, {
                dungeon: DD,
                select: ED.select
              }, DD.id)))
            }), aD.detail && (0, Am.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Am.jsx)("h3", {
                children: aD.detail.name
              }), (0, Am.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: aD.detail.difficulties.map((DD => (0, Am.jsxs)("li", {
                  className: nm()("SkyblockDungeonRecord", {
                    Beaten: DD.beaten
                  }),
                  children: [(0, Am.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Hk(DD.colour),
                    children: [DD.beaten && (0, Am.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), DD.label]
                  }), (0, Am.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: DD.summary
                  })]
                }, DD.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Jk(DD) {
      let {
        collection: ED,
        select: aD
      } = DD;
      return (0, Am.jsxs)(Bm.h, {
        className: nm()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: ED.selected,
          Locked: ED.locked
        }),
        ariaPressed: ED.selected,
        onClick: () => {
          aD(ED.id)
        },
        children: [(0, Am.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Am.jsx)(ym.e, {
            itemName: ED.icon,
            amount: 0
          })
        }), (0, Am.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Am.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Am.jsx)("strong", {
              children: ED.name
            }), (0, Am.jsx)("span", {
              children: ED.tier
            })]
          }), (0, Am.jsx)(Xm, {
            percent: ED.percent,
            label: `${ED.name}: ${ED.progress}`
          }), (0, Am.jsx)("span", {
            className: "SkyblockSkillXp",
            children: ED.progress
          })]
        })]
      })
    }

    function Rk(DD) {
      let {
        collection: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)();
      return (0, Am.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Am.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Am.jsx)(ym.e, {
            itemName: ED.icon,
            amount: 0
          })
        }), (0, Am.jsx)("h3", {
          children: ED.name
        }), (0, Am.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: ED.tier
        }), (0, Am.jsx)("p", {
          children: ED.locked ? aD("skyblockGame:collectionLocked") : ED.count
        }), null !== ED.nextReward && (0, Am.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Am.jsx)("strong", {
            children: aD("skyblockGame:collectionNextReward")
          }), (0, Am.jsx)("span", {
            children: ED.nextReward
          })]
        }), (0, Am.jsx)(Xm, {
          percent: ED.percent,
          label: ED.progress
        }), (0, Am.jsx)("p", {
          children: ED.progress
        })]
      })
    }

    function Xk(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(wa, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)(),
        mD = Rm();
      return aD.enabled ? (0, Am.jsx)(qm.c, {
        show: aD.open,
        close: ED.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: mD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: cD("skyblockGame:collections")
              }), (0, Am.jsxs)("p", {
                children: [cD("skyblockGame:collectionsIntro"), " ", aD.tiersUnlocked]
              })]
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              onClick: ED.dismiss
            })]
          }), (0, Am.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: aD.categories.map((DD => (0, Am.jsxs)(Bm.h, {
              className: nm()("SkyblockCollectionCategory", {
                Selected: DD.selected
              }),
              ariaPressed: DD.selected,
              padTabSelected: DD.selected,
              onClick: () => {
                ED.selectCategory(DD.id)
              },
              children: [(0, Am.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Am.jsx)(ym.e, {
                  itemName: DD.icon,
                  amount: 0
                })
              }), (0, Am.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Am.jsx)("strong", {
                  children: DD.label
                }), (0, Am.jsx)("span", {
                  children: DD.tiers
                })]
              })]
            }, DD.id)))
          }), (0, Am.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, Am.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: aD.collections.map((DD => (0, Am.jsx)(Jk, {
                collection: DD,
                select: ED.select
              }, DD.id)))
            }), aD.detail && (0, Am.jsx)(Rk, {
              collection: aD.detail
            })]
          })]
        })
      }) : null
    }
    const Lk = ["completed", "active", "available", "locked"],
      xk = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function ik(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(Ja, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)(),
        mD = Rm();
      return aD.enabled ? (0, Am.jsx)(qm.c, {
        show: aD.open,
        close: ED.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: mD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: cD("skyblockDevQuests:title")
              }), (0, Am.jsx)("p", {
                children: cD("skyblockDevQuests:intro")
              })]
            }), (0, Am.jsx)(Bm.l, {
              onClick: ED.dismiss
            })]
          }), (0, Am.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Lk.map((DD => (0, Am.jsx)("span", {
              className: nm()("SkyblockQuestGraphLegendState", DD),
              children: cD(`skyblockDevQuests:state_${DD}`)
            }, DD))), xk.map((DD => (0, Am.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Am.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Am.jsx)("line", {
                  className: nm()("SkyblockQuestGraphEdge", DD),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), cD(`skyblockDevQuests:edge_${DD}`)]
            }, DD)))]
          }), (0, Am.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Am.jsxs)("div", {
              className: nm()("SkyblockQuestGraphCanvas", {
                Planning: aD.planning
              }),
              style: {
                width: aD.width,
                height: aD.height
              },
              children: [(0, Am.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: aD.width,
                height: aD.height,
                "aria-hidden": "true",
                children: [(0, Am.jsx)("defs", {
                  children: (0, Am.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Am.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), aD.edges.map((DD => (0, Am.jsx)("path", {
                  className: nm()("SkyblockQuestGraphEdge", DD.kind, {
                    InPlan: DD.inPlan
                  }),
                  d: DD.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, DD.key)))]
              }), aD.nodes.map((DD => (0, Am.jsxs)("button", {
                type: "button",
                className: nm()("SkyblockQuestGraphNode", DD.state, {
                  InPlan: DD.inPlan,
                  Hovered: DD.hovered
                }),
                style: {
                  left: DD.left,
                  top: DD.top,
                  width: 190,
                  height: 52
                },
                title: DD.id,
                onMouseEnter: () => {
                  ED.hover(DD.id)
                },
                onMouseLeave: () => {
                  ED.hover(null)
                },
                onFocus: () => {
                  ED.hover(DD.id)
                },
                onBlur: () => {
                  ED.hover(null)
                },
                onClick: () => {
                  ED.jump(DD.id)
                },
                children: [(0, Am.jsx)("strong", {
                  children: DD.name
                }), (0, Am.jsx)("span", {
                  children: DD.detail
                })]
              }, DD.id)))]
            })
          })]
        })
      }) : null
    }
    const zk = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      fk = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${pa}ms`,
        "--forge-duration": "2150ms"
      },
      lk = Array.from({
        length: 18
      }, ((DD, ED) => ({
        "--ember-left": `${(4+92*(.618034*ED%1)).toFixed(1)}%`,
        "--ember-size": 3 + ED % 3 * 2 + "px",
        "--ember-drift": 14 * (ED % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*ED%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*ED%8).toFixed(2)}s`
      })));

    function hk(DD) {
      if (DD.style.removeProperty("--part-size"), null === DD.parentElement || "wrap" === getComputedStyle(DD.parentElement).flexWrap) return;
      const ED = [...DD.children],
        aD = getComputedStyle(DD),
        cD = parseFloat(aD.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        mD = (DD.clientHeight - parseFloat(aD.rowGap) * (ED.length - 1)) / ED.length,
        kD = ED.map((DD => {
          const ED = getComputedStyle(DD),
            aD = DD.querySelector("h3"),
            kD = DD.querySelector(".SkyblockForgeParts");
          if (null === aD || null === kD) return cD;
          const TD = mD - parseFloat(ED.paddingTop) - parseFloat(ED.paddingBottom) - aD.offsetHeight - parseFloat(getComputedStyle(aD).marginBottom),
            vD = parseFloat(getComputedStyle(kD).columnGap),
            nD = kD.children.length;
          let sD = 0;
          for (let cD = 1; cD <= nD; cD++) {
            const DD = Math.ceil(nD / cD);
            sD = Math.max(sD, Math.min((kD.clientWidth - vD * (cD - 1)) / cD, (TD - vD * (DD - 1)) / DD))
          }
          return sD
        }));
      DD.style.setProperty("--part-size", `${Math.floor(Math.max(cD,Math.min(...kD)))}px`)
    }

    function Yk(DD) {
      var ED, aD, cD, mD, kD;
      let {
        controller: TD
      } = DD;
      const vD = (0, jm.i)(ac, TD.getSnapshot()),
        {
          t: nD
        } = (0, Fm.H)(),
        sD = Rm(),
        ID = function() {
          const DD = (0, ND.useRef)(null),
            ED = (0, ND.useRef)(null);
          return (0, ND.useLayoutEffect)((() => {
            null !== DD.current && hk(DD.current)
          })), (0, ND.useCallback)((aD => {
            var cD;
            null === (cD = ED.current) || void 0 === cD || cD.disconnect(), ED.current = null, DD.current = aD, null !== aD && (ED.current = new ResizeObserver((() => {
              hk(aD)
            })), ED.current.observe(aD))
          }), [])
        }(),
        uD = function(DD) {
          const ED = (0, ND.useRef)(null);
          return (0, ND.useLayoutEffect)((() => {
            const DD = ED.current;
            if (null !== DD) {
              DD.style.removeProperty("font-size");
              for (let ED = 1.7; ED > 1.1 && DD.scrollWidth > DD.clientWidth; ED -= .1) DD.style.fontSize = ED - .1 + "rem"
            }
          }), [DD]), (0, ND.useCallback)((DD => {
            ED.current = DD
          }), [])
        }(null === (ED = vD.preview) || void 0 === ED ? void 0 : ED.name),
        SD = (0, ND.useRef)(null),
        CD = (0, ND.useRef)({}),
        FD = vD.forging,
        jD = null !== (aD = null === FD || void 0 === FD ? void 0 : FD.preview.tier) && void 0 !== aD ? aD : 0,
        VD = null !== (cD = null === FD || void 0 === FD ? void 0 : FD.preview.named) && void 0 !== cD && cD,
        eD = (0, ND.useMemo)((() => {
          return null === FD ? null : {
            flames: (DD = jD, ED = VD, Array.from({
              length: 26 + 6 * DD + (ED ? 20 : 0)
            }, ((DD, ED) => {
              const aD = ED < 6,
                cD = Math.random() * Math.PI * 2,
                mD = aD ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                kD = Math.cos(cD) * mD,
                TD = Math.sin(cD) * mD - 2 - 3 * Math.random(),
                vD = Math.random(),
                [nD, sD, ID] = aD ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : vD < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : vD < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [vD < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": nD,
                "--x0": `${(.15*kD).toFixed(2)}rem`,
                "--y0": `${(.15*TD).toFixed(2)}rem`,
                "--x": `${kD.toFixed(2)}rem`,
                "--y": `${TD.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${sD.toFixed(2)}rem`,
                "--duration": `${Math.round(ID)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: Oa(jD, VD)
          };
          var DD, ED
        }), [null === FD || void 0 === FD ? void 0 : FD.id]);
      if (!vD.enabled) return null;
      const bD = vD.preview,
        WD = vD.arriving,
        wD = null !== WD && !WD.sameSword,
        MD = null !== bD && (0, Am.jsx)(ym.e, {
          itemName: bD.baseSword,
          amount: 0,
          enchantmentTier: bD.enchantmentTier
        });
      return (0, Am.jsx)(qm.c, {
        show: vD.open,
        close: TD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: sD,
          onKeyDown: Jm,
          children: [(0, Am.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: lk.map(((DD, ED) => (0, Am.jsx)("span", {
              style: DD
            }, ED)))
          }), (0, Am.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: nD("skyblockGame:forgeTitle")
              }), (0, Am.jsx)("p", {
                children: nD("skyblockGame:forgeIntro")
              })]
            }), (0, Am.jsx)(Bm.l, {
              onClick: TD.dismiss
            })]
          }), (0, Am.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Am.jsx)("div", {
              ref: ID,
              className: nm()("SkyblockForgeSlots", {
                Locked: null !== FD
              }),
              children: vD.slots.map((DD => (0, Am.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Am.jsx)("h3", {
                  children: DD.label
                }), (0, Am.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: DD.parts.map((ED => (0, Am.jsx)("button", {
                    type: "button",
                    className: nm()("SkyblockForgePart", {
                      Selected: ED.selected,
                      Missing: ED.placeholder
                    }),
                    disabled: ED.placeholder,
                    title: ED.placeholder ? nD("skyblockGame:forgePickParts") : ED.itemName,
                    "aria-pressed": ED.selected,
                    onClick: () => {
                      TD.select(DD.kind, ED.material)
                    },
                    children: (0, Am.jsx)(ym.e, {
                      itemName: ED.itemName,
                      amount: ED.owned
                    })
                  }, ED.material)))
                })]
              }, DD.kind)))
            }), (0, Am.jsxs)("div", {
              className: nm()("SkyblockForgeAnvil", {
                Named: null === bD || void 0 === bD ? void 0 : bD.named
              }),
              style: {
                "--tier": null === bD ? "transparent" : yD.eb[bD.enchantmentTier]
              },
              children: [(0, Am.jsxs)("div", {
                className: nm()("SkyblockForgeAltar", {
                  Forging: null !== FD
                }),
                style: null === FD ? void 0 : fk,
                children: [(0, Am.jsxs)("div", {
                  className: nm()("SkyblockForgeMount", {
                    Arrive: null !== WD
                  }),
                  children: [null === bD && (0, Am.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Am.jsx)(ym.e, {
                      itemName: vD.unformedSword,
                      amount: 0
                    })
                  }), null !== bD && (0, Am.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== bD && null === FD && (0, Am.jsx)("div", {
                    ref: SD,
                    className: "SkyblockForgeFloat",
                    children: (0, Am.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: MD
                    })
                  }), null !== bD && (0, Am.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Za.map(((DD, ED) => (0, Am.jsx)("span", {
                      className: nm()({
                        Rune: "" !== DD.rune
                      }),
                      style: DD.style,
                      children: DD.rune
                    }, ED)))
                  }), null !== FD && null !== eD && (0, Am.jsxs)(Am.Fragment, {
                    children: [(0, Am.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Am.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: eD.flames.map(((DD, ED) => (0, Am.jsx)("span", {
                        style: DD
                      }, ED)))
                    }), (0, Am.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: CD.current,
                      children: (0, Am.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: MD
                      })
                    }), (0, Am.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Am.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (jD >= 4 || VD) && (0, Am.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Am.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: eD.sparks.map(((DD, ED) => (0, Am.jsx)("span", {
                        style: DD
                      }, ED)))
                    }), (0, Am.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Am.jsx)("p", {
                  className: nm()("SkyblockForgeStatus", null === (mD = vD.status) || void 0 === mD ? void 0 : mD.tone),
                  children: null === (kD = vD.status) || void 0 === kD ? void 0 : kD.text
                })]
              }), null === bD && (0, Am.jsx)("p", {
                className: nm()("SkyblockForgeName Waiting", {
                  ArriveText: wD
                }),
                children: nD(vD.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== bD && (0, Am.jsx)("h3", {
                ref: uD,
                className: nm()("SkyblockForgeName", {
                  ArriveText: wD
                }),
                title: bD.name,
                children: bD.name
              }), (null === bD || void 0 === bD ? void 0 : bD.named) && (0, Am.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: nD("skyblockGame:forgeSecret")
              }), (0, Am.jsxs)(Bm.s, {
                className: "SkyblockForgeButton",
                disabled: !vD.canForge,
                title: null === bD ? void 0 : nD("skyblockGame:forgeCoalOwned", {
                  owned: String(vD.coalOwned)
                }),
                onClick: () => {
                  CD.current = function(DD) {
                    const ED = null === DD ? "none" : getComputedStyle(DD).transform,
                      aD = new DOMMatrixReadOnly("none" === ED ? void 0 : ED);
                    return {
                      "--settle-y": `${aD.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(aD.b,aD.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(SD.current), Ec(), TD.forge(!(0, XE.e)())
                },
                children: [nD("skyblockGame:forgeButton"), null !== bD && (0, Am.jsxs)("span", {
                  className: nm()("SkyblockForgeCost", {
                    Short: bD.coalShort
                  }),
                  children: [(0, Am.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Am.jsx)(ym.e, {
                      itemName: xa.d,
                      amount: 0
                    })
                  }), bD.coalCost]
                })]
              })]
            }), (0, Am.jsxs)("div", {
              className: nm()("SkyblockForgeDetails", {
                Named: null === bD || void 0 === bD ? void 0 : bD.named
              }),
              children: [(0, Am.jsx)("p", {
                className: nm()("SkyblockForgeLore", {
                  ArriveText: wD
                }),
                title: null === bD || void 0 === bD ? void 0 : bD.lore,
                children: null === bD || void 0 === bD ? void 0 : bD.lore
              }), (0, Am.jsxs)("dl", {
                className: nm()("SkyblockForgeStats", {
                  ArriveText: wD
                }),
                children: [null === bD && zk.map((DD => (0, Am.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Am.jsx)("dt", {
                    children: nD(DD)
                  }), (0, Am.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, DD))), null === bD || void 0 === bD ? void 0 : bD.stats.map((DD => (0, Am.jsxs)("div", {
                  className: nm()("SkyblockForgeStat", {
                    Better: DD.better
                  }),
                  children: [(0, Am.jsx)("dt", {
                    children: DD.label
                  }), (0, Am.jsx)("dd", {
                    children: DD.value
                  })]
                }, DD.label)))]
              }), (0, Am.jsx)("ul", {
                className: nm()("SkyblockForgeEffects", {
                  ArriveText: wD
                }),
                children: null === bD || void 0 === bD ? void 0 : bD.effects.map((DD => (0, Am.jsx)("li", {
                  children: DD
                }, DD)))
              })]
            })]
          })]
        })
      })
    }
    var Uk = aD(66714);

    function pk(DD) {
      let {
        itemName: ED,
        amount: aD,
        owned: cD
      } = DD;
      return (0, Am.jsxs)("span", {
        className: nm()("SmugglerPackPrice", {
          Short: aD > cD
        }),
        children: [(0, Am.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Am.jsx)(ym.e, {
            itemName: ED,
            amount: 0
          })
        }), (0, Am.jsx)("span", {
          children: (0, Cm.f)(aD)
        })]
      })
    }

    function gk(DD, ED) {
      return ED.justBought ? DD.justBought : ED.soldOut ? DD.soldOut : DD.buy
    }

    function Zk(DD) {
      let {
        keys: ED,
        deal: aD,
        pending: cD,
        boughtCount: mD,
        onBuy: kD
      } = DD;
      const {
        t: TD
      } = (0, Fm.H)(), vD = function(DD) {
        return DD.prices.every((DD => {
          let {
            amount: ED,
            owned: aD
          } = DD;
          return ED <= aD
        }))
      }(aD);
      return (0, Am.jsxs)("div", {
        className: nm()("SmugglerPackPocket", {
          Bought: aD.justBought,
          Unaffordable: !vD,
          SoldOut: aD.soldOut && !aD.justBought
        }),
        children: [(0, Am.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Am.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Am.jsx)(ym.e, {
            itemName: aD.itemName,
            amount: 0,
            enchantmentTier: aD.enchantmentTier
          }), aD.amount > 1 && (0, Am.jsx)("span", {
            className: "SmugglerPackAmount",
            children: TD(ED.amount, {
              amount: aD.amount
            })
          })]
        }), (0, Am.jsx)("h3", {
          children: aD.displayName
        }), (0, Am.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Am.jsx)("div", {
            className: "SmugglerPackPrices",
            children: aD.prices.map((DD => (0, Am.jsx)(pk, {
              ...DD
            }, DD.itemName)))
          }), (0, Am.jsx)(Bm.h, {
            className: "SmugglerPackBuy",
            disabled: aD.soldOut || !vD || cD,
            onClick: () => {
              kD(aD.slot)
            },
            children: TD(gk(ED, aD))
          })]
        })]
      }, aD.justBought ? mD : 0)
    }

    function Ok(DD) {
      let {
        keys: ED,
        open: aD,
        onDismiss: cD,
        wallet: mD,
        deals: kD,
        rotatesAtMs: TD,
        status: vD,
        pending: nD,
        boughtCount: sD,
        onBuy: ID,
        panelRef: uD,
        onKeyDown: yD
      } = DD;
      const {
        t: SD
      } = (0, Fm.H)(), CD = (0, Uk.c)(ED, TD, aD);
      return (0, Am.jsx)(qm.c, {
        show: aD,
        close: cD,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: uD,
          onKeyDown: yD,
          children: [(0, Am.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Am.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Am.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "smugglerPackTitle",
                children: SD(ED.title)
              }), (0, Am.jsx)("p", {
                children: SD(ED.intro)
              })]
            }), (0, Am.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Am.jsx)("div", {
                className: "SmugglerPackWallet",
                children: mD.map((DD => {
                  let {
                    itemName: ED,
                    amount: aD
                  } = DD;
                  return (0, Am.jsx)(pk, {
                    itemName: ED,
                    amount: aD,
                    owned: aD
                  }, ED)
                }))
              }), (0, Am.jsx)(Bm.l, {
                onClick: cD
              })]
            })]
          }), (0, Am.jsx)("div", {
            className: "SmugglerPackPockets",
            children: kD.map((DD => (0, Am.jsx)(Zk, {
              keys: ED,
              deal: DD,
              pending: nD,
              boughtCount: sD,
              onBuy: ID
            }, DD.slot)))
          }), (0, Am.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Am.jsx)("span", {
              className: "SmugglerPackRotates",
              children: CD
            }), null !== vD && (0, Am.jsx)("span", {
              className: nm()("SmugglerPackStatus", vD.tone),
              children: vD.text
            })]
          })]
        })
      })
    }
    const dk = "Doom Rivet",
      DT = "Doom Crest",
      ET = {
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

    function aT(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(kc, ED.getSnapshot()),
        cD = Rm();
      return aD.enabled ? (0, Am.jsx)(Ok, {
        keys: ET,
        open: aD.open,
        onDismiss: ED.dismiss,
        wallet: [{
          itemName: dk,
          amount: aD.rivetsOwned
        }, {
          itemName: DT,
          amount: aD.crestsOwned
        }],
        deals: aD.deals.map((DD => ({
          ...DD,
          prices: [{
            itemName: dk,
            amount: DD.rivets,
            owned: aD.rivetsOwned
          }, {
            itemName: DT,
            amount: DD.crests,
            owned: aD.crestsOwned
          }].filter((DD => {
            let {
              amount: ED
            } = DD;
            return ED > 0
          }))
        }))),
        rotatesAtMs: aD.rotatesAtMs,
        status: aD.status,
        pending: aD.pending,
        boughtCount: aD.boughtCount,
        onBuy: ED.buy,
        panelRef: cD,
        onKeyDown: Jm
      }) : null
    }

    function cT(DD) {
      let {
        phase: ED,
        className: aD
      } = DD;
      return (0, Am.jsx)("span", {
        className: nm()("SkyblockMoon", `Moon-${ED}`, aD),
        "aria-hidden": "true"
      })
    }

    function mT(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(nc, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)();
      return aD.enabled ? (0, Am.jsx)(Im.e, {
        placement: "statBars",
        children: (0, Am.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: nm()("SkyblockPassageChip", aD.open && "Open"),
          "aria-label": cD("skyblockGame:passageChipLabel", {
            phase: aD.phaseName
          }),
          title: cD("skyblockGame:passageChipLabel", {
            phase: aD.phaseName
          }),
          onMouseDown: DD => {
            DD.preventDefault()
          },
          onClick: ED.toggle,
          children: (0, Am.jsx)(cT, {
            phase: aD.phase
          }, aD.phase)
        })
      }) : null
    }

    function kT(DD) {
      let {
        fish: ED
      } = DD;
      return (0, Am.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Am.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Am.jsx)(ym.e, {
            itemName: ED.itemName,
            amount: 0
          })
        }), (0, Am.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Am.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: ED.displayName
          }), (0, Am.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: ED.where
          })]
        })]
      })
    }

    function TT(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(nc, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)(),
        mD = Rm();
      return aD.enabled ? (0, Am.jsx)(qm.c, {
        show: aD.open,
        close: ED.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: mD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Am.jsx)(cT, {
              phase: aD.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: cD("skyblockGame:passageTitle")
              }), (0, Am.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: aD.phaseName
              })]
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              onClick: ED.dismiss
            })]
          }), (0, Am.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: cD("skyblockGame:passageIntro")
          }), (0, Am.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Am.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Am.jsx)("h3", {
                children: cD("skyblockGame:passageVisiting")
              }), (0, Am.jsx)("ul", {
                className: "SkyblockPassageList",
                children: aD.visitors.map((DD => (0, Am.jsx)(kT, {
                  fish: DD
                }, DD.itemName)))
              })]
            }), (0, Am.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== aD.resting && (0, Am.jsxs)(Am.Fragment, {
                children: [(0, Am.jsx)("h3", {
                  children: cD("skyblockGame:passageResting")
                }), (0, Am.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Am.jsx)(kT, {
                    fish: aD.resting
                  })
                })]
              }), (0, Am.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Am.jsx)(cT, {
                  phase: aD.nextPhase
                }), (0, Am.jsx)("span", {
                  children: aD.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function vT() {
      return (0, Am.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((DD => (0, Am.jsx)("i", {
          style: {
            "--sparkle-index": DD
          }
        }, DD)))
      })
    }

    function nT(DD) {
      var ED;
      let {
        charm: aD,
        view: cD,
        controller: mD
      } = DD;
      const {
        t: kD
      } = (0, Fm.H)(), TD = cD.shop, vD = (null === (ED = cD.sparkle) || void 0 === ED ? void 0 : ED.id) === aD.id;
      return (0, Am.jsxs)("li", {
        className: nm()("SkyblockLampLightCharm", aD.owned && "Owned", aD.socketed && "Socketed"),
        children: [vD && (0, Am.jsx)(vT, {}, cD.sparkle.count), (0, Am.jsx)("h4", {
          children: aD.name
        }), (0, Am.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: aD.effect
        }), (0, Am.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: aD.lines.map((DD => (0, Am.jsxs)("li", {
            className: nm()("SkyblockLampLightOddsLine", "better" === DD.tone ? "Better" : "worse" === DD.tone ? "Worse" : "Same"),
            children: [(0, Am.jsx)("span", {
              className: "Before",
              children: DD.before
            }), (0, Am.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Am.jsx)("span", {
              className: "After",
              children: DD.after
            })]
          }, DD.label)))
        }), (0, Am.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: aD.owned ? aD.socketed ? (0, Am.jsxs)(Am.Fragment, {
            children: [(0, Am.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: kD("skyblockGame:lampLightSocketed")
            }), (0, Am.jsx)(Bm.Y, {
              disabled: !cD.canCommand,
              ariaLabel: kD("skyblockGame:lampLightRemoveLabel", {
                charm: aD.name
              }),
              onClick: () => {
                mD.socket(null)
              },
              children: kD("skyblockGame:lampLightRemove")
            })]
          }) : (0, Am.jsx)(Bm.h, {
            disabled: !cD.canCommand || !TD.heldRod,
            ariaLabel: kD("skyblockGame:lampLightSocketLabel", {
              charm: aD.name
            }),
            onClick: () => {
              mD.socket(aD.id)
            },
            children: kD("skyblockGame:lampLightSocket")
          }) : (0, Am.jsx)(Bm.h, {
            disabled: !cD.canCommand || !aD.affordable,
            ariaLabel: kD("skyblockGame:lampLightBuyLabel", {
              item: aD.name,
              cost: aD.cost
            }),
            onClick: () => {
              mD.buy(aD.id)
            },
            children: aD.cost
          })
        })]
      })
    }

    function sT(DD) {
      var ED;
      let {
        tint: aD,
        view: cD,
        controller: mD
      } = DD;
      const {
        t: kD
      } = (0, Fm.H)();
      return (0, Am.jsxs)("li", {
        className: nm()("SkyblockLampLightTint", aD.wearing && "Wearing"),
        style: {
          "--tint-colour": aD.colour
        },
        children: [(null === (ED = cD.sparkle) || void 0 === ED ? void 0 : ED.id) === aD.id && (0, Am.jsx)(vT, {}, cD.sparkle.count), (0, Am.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Am.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: aD.name
        }), aD.wearing ? (0, Am.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: kD("skyblockGame:lampLightWearing")
        }) : (0, Am.jsx)(Bm.h, {
          disabled: !cD.canCommand || !aD.owned && !aD.affordable,
          ariaLabel: aD.owned ? kD("skyblockGame:lampLightWearLabel", {
            tint: aD.name
          }) : kD("skyblockGame:lampLightBuyLabel", {
            item: aD.name,
            cost: aD.cost
          }),
          onClick: () => {
            aD.owned ? mD.wearTint(aD.id) : mD.buy(aD.id)
          },
          children: aD.owned ? kD("skyblockGame:lampLightWear") : aD.cost
        })]
      })
    }

    function IT(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(wc, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)(),
        mD = aD.shop;
      return (0, Am.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Am.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Am.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: aD.balance
          }), (0, Am.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": aD.releasing,
            className: nm()("SkyblockLampLightSwitch", aD.releasing && "On"),
            disabled: aD.releasing ? "ready" !== aD.status : !aD.canCommand,
            onClick: () => {
              ED.setRelease(!aD.releasing)
            },
            children: [(0, Am.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Am.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), cD("skyblockGame:lampLightRelease")]
          }), (0, Am.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: cD("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== aD.notice && (0, Am.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: aD.notice
        }), null !== mD && (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Am.jsx)("h3", {
              children: cD("skyblockGame:lampLightCharms")
            }), (0, Am.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: mD.oddsFor
            }), (0, Am.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((DD => (0, Am.jsx)("button", {
                type: "button",
                "aria-pressed": aD.situation === DD,
                className: nm()("SkyblockLampLightSituation", aD.situation === DD && "Selected"),
                onClick: () => {
                  ED.setSituation(DD)
                },
                children: cD("open" === DD ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, DD)))
            })]
          }), !mD.heldRod && (0, Am.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: cD("skyblockGame:lampLightHoldRod")
          }), (0, Am.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: mD.charms.map((DD => (0, Am.jsx)(nT, {
              charm: DD,
              view: aD,
              controller: ED
            }, DD.id)))
          }), (0, Am.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Am.jsx)("h3", {
              children: cD("skyblockGame:lampLightTints")
            })
          }), (0, Am.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Am.jsxs)("li", {
              className: nm()("SkyblockLampLightTint", "Islands", mD.wearingIslandColours && "Wearing"),
              children: [(0, Am.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Am.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: cD("skyblockGame:lampLightIslandColours")
              }), mD.wearingIslandColours ? (0, Am.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: cD("skyblockGame:lampLightWearing")
              }) : (0, Am.jsx)(Bm.h, {
                disabled: !aD.canCommand,
                ariaLabel: cD("skyblockGame:lampLightWearLabel", {
                  tint: cD("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  ED.wearTint(null)
                },
                children: cD("skyblockGame:lampLightWear")
              })]
            }), mD.tints.map((DD => (0, Am.jsx)(sT, {
              tint: DD,
              view: aD,
              controller: ED
            }, DD.id)))]
          })]
        })]
      })
    }

    function uT(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(wc, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)();
      return aD.releasing ? (0, Am.jsx)(Im.e, {
        children: (0, Am.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            ED.setRelease(!1)
          },
          children: [(0, Am.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Am.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [cD("skyblockGame:lampLightReleasing"), " \xb7 ", aD.balance]
          }), (0, Am.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: cD("skyblockGame:lampLightKeepCatches")
          }), null !== aD.gained && (0, Am.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: aD.gained.text
          }, aD.gained.count)]
        })
      }) : null
    }

    function yT(DD) {
      let {
        island: ED,
        view: aD,
        aim: cD
      } = DD;
      const {
        t: mD
      } = (0, Fm.H)(), kD = ED.featuredFish;
      return (0, Am.jsxs)("li", {
        className: nm()("SkyblockKeepersChairIsland", `Island-${ED.id}`, ED.favoured && "Aimed", !ED.relit && "Dark"),
        children: [(0, Am.jsx)("h3", {
          children: ED.name
        }), ED.relit && null !== kD ? (0, Am.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Am.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: mD("skyblockGame:keepersChairTideNotice")
          }), (0, Am.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Am.jsx)(ym.e, {
              itemName: kD.itemName,
              amount: 0
            })
          }), (0, Am.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: kD.displayName
          })]
        }) : (0, Am.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Am.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: mD("skyblockGame:keepersChairDark")
          })
        }), ED.relit && (ED.favoured ? (0, Am.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: mD("skyblockGame:keepersChairAimed")
        }) : (0, Am.jsx)(Bm.h, {
          className: "SkyblockKeepersChairAim",
          disabled: !aD.canAim,
          ariaLabel: mD("skyblockGame:keepersChairAimLabel", {
            island: ED.name
          }),
          onClick: () => {
            cD(ED.id)
          },
          children: mD("skyblockGame:keepersChairAim")
        }))]
      }, ED.favoured ? aD.aimedCount : 0)
    }

    function ST(DD) {
      let {
        controller: ED,
        lampLight: aD
      } = DD;
      const cD = (0, jm.i)(Sc, ED.getSnapshot()),
        mD = (0, jm.i)(wc, aD.getSnapshot()),
        [kD, TD] = (0, ND.useState)("lamp"),
        {
          t: vD
        } = (0, Fm.H)(),
        nD = Rm();
      if (!cD.enabled) return null;
      const sD = "light" === kD && mD.enabled;
      return (0, Am.jsx)(qm.c, {
        show: cD.open,
        close: ED.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: nm()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", sD && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: nD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: vD("skyblockGame:keepersChairTitle")
              }), (0, Am.jsx)("p", {
                children: vD(sD ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              ariaLabel: vD("skyblockGame:keepersChairClose"),
              onClick: ED.dismiss
            })]
          }), mD.enabled && (0, Am.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((DD => (0, Am.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === DD === sD,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === DD === sD ? "true" : void 0,
              className: nm()("SkyblockKeepersChairTab", "light" === DD === sD && "Selected"),
              onClick: () => {
                TD(DD)
              },
              children: [vD("lamp" === DD ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === DD && (0, Am.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: mD.balance
              })]
            }, DD)))
          }), (0, Am.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: sD ? (0, Am.jsx)(IT, {
              controller: aD
            }) : (0, Am.jsx)(CT, {
              view: cD,
              controller: ED
            })
          })]
        })
      })
    }

    function CT(DD) {
      let {
        view: ED,
        controller: aD
      } = DD;
      const {
        t: cD
      } = (0, Fm.H)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: ED.islands.map((DD => (0, Am.jsx)(yT, {
            island: DD,
            view: ED,
            aim: aD.aim
          }, DD.id)))
        }), null !== ED.almanac && (0, Am.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Am.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: cD("skyblockGame:passageTitle")
          }), (0, Am.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Am.jsx)(cT, {
              phase: ED.almanac.phase
            }), ED.almanac.phaseName]
          }), (0, Am.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Am.jsx)(cT, {
              phase: ED.almanac.nextPhase
            }), ED.almanac.next]
          })]
        }), (0, Am.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Am.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: cD("skyblockGame:keepersChairFavour")
          }), ED.aimed && (0, Am.jsx)(Bm.Y, {
            className: "SkyblockKeepersChairRest",
            disabled: !ED.canAim,
            onClick: () => {
              aD.aim(null)
            },
            children: cD("skyblockGame:keepersChairRest")
          })]
        }), null !== ED.status && (0, Am.jsx)("p", {
          className: nm()("SkyblockKeepersChairStatus", "refused" === ED.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: ED.status.text
        })]
      })
    }

    function FT(DD) {
      let {
        controller: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)(), cD = (0, jm.i)(Fc, ED.getSnapshot());
      if (!cD.enabled) return null;
      const mD = cD.freshCount > 0 ? aD("skyblockGame:reachLogOpenNews", {
        count: cD.freshCount
      }) : aD("skyblockGame:reachLogOpen");
      return (0, Am.jsx)(Im.e, {
        placement: "statBars",
        children: (0, Am.jsxs)("button", {
          type: "button",
          className: nm()("SkyblockReachLogButton", cD.freshCount > 0 && "HasNews", cD.pending && "Pending"),
          "aria-label": mD,
          title: mD,
          onClick: ED.ask,
          children: [cD.news && (0, Am.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${cD.newsToken}`), (0, Am.jsx)("span", {
            className: nm()("SkyblockReachLogIcon", cD.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Am.jsx)(ym.e, {
              itemName: Vc,
              amount: 0
            })
          }, `icon:${cD.newsToken}`), cD.freshCount > 0 && (0, Am.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: cD.freshCount
          })]
        })
      })
    }

    function jT(DD) {
      let {
        gift: ED
      } = DD;
      return (0, Am.jsx)("li", {
        className: nm()("SkyblockRegularsGift", ED.given && "Given"),
        children: ED.text
      })
    }

    function VT(DD) {
      let {
        regular: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)();
      return (0, Am.jsxs)("li", {
        className: nm()("SkyblockRegularsCard", ED.tagged ? "Tagged" : "Untagged", ED.resting && "Resting"),
        children: [(0, Am.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Am.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: ED.fishName,
            children: (0, Am.jsx)(ym.e, {
              itemName: ED.itemName,
              amount: 0
            })
          }), (0, Am.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Am.jsx)("h3", {
              children: ED.name
            }), (0, Am.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: ED.fishName
            })]
          })]
        }), (0, Am.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: ED.line
        }), (0, Am.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Am.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: ED.size
          }), ED.tagged && (0, Am.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: ED.resting ? aD("skyblockGame:regularsResting") : ED.meetings
          })]
        }), (0, Am.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: ED.chance
        }), (0, Am.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: ED.gifts.map((DD => (0, Am.jsx)(jT, {
            gift: DD
          }, DD.text)))
        }), ED.history.length > 0 && (0, Am.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: ED.history.map(((DD, ED) => (0, Am.jsx)("li", {
            children: DD
          }, ED)))
        })]
      })
    }

    function eT(DD) {
      let {
        controller: ED,
        island: aD
      } = DD;
      const {
        t: cD
      } = (0, Fm.H)(), mD = (0, jm.i)(xc, ED.getSnapshot()), kD = mD.islands.find((DD => DD.id === aD));
      if (!mD.enabled || void 0 === kD) return null;
      const TD = cD("skyblockGame:regularsOpen");
      return (0, Am.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": TD,
        title: TD,
        onClick: () => {
          ED.openIsland(aD)
        },
        children: [(0, Am.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: cD("skyblockGame:regularsTitle")
        }), kD.regulars.map((DD => (0, Am.jsx)("span", {
          className: nm()("SkyblockRegularsStripIcon", DD.tagged && "Tagged"),
          title: DD.name,
          children: (0, Am.jsx)(ym.e, {
            itemName: DD.itemName,
            amount: 0
          })
        }, DD.id)))]
      })
    }

    function bT(DD) {
      var ED;
      let {
        controller: aD
      } = DD;
      const cD = (0, jm.i)(xc, aD.getSnapshot()),
        {
          t: mD
        } = (0, Fm.H)(),
        kD = Rm();
      if (!cD.enabled) return null;
      const TD = null !== (ED = cD.islands.find((DD => DD.id === cD.selected))) && void 0 !== ED ? ED : null;
      return (0, Am.jsx)(qm.c, {
        show: cD.open,
        close: aD.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: kD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: mD("skyblockGame:regularsTitle")
              }), (0, Am.jsx)("p", {
                children: mD("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              onClick: aD.dismiss
            })]
          }), (0, Am.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: cD.islands.map((DD => {
              const ED = DD.id === cD.selected;
              return (0, Am.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ED,
                "data-pad-tab": !0,
                "data-pad-selected": ED ? "true" : void 0,
                className: nm()("SkyblockReachLogTab", `Island-${DD.id}`, ED && "Selected", DD.charm.given && "GoldPage"),
                onClick: () => {
                  aD.selectIsland(DD.id)
                },
                children: (0, Am.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: DD.name
                })
              }, DD.id)
            }))
          }), (0, Am.jsxs)("div", {
            className: nm()("SkyblockRegularsPage", null !== TD && `Island-${TD.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, Am.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: mD("skyblockGame:regularsHow")
            }), null !== TD && (0, Am.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: TD.regulars.map((DD => (0, Am.jsx)(VT, {
                regular: DD
              }, DD.id)))
            })]
          }), null !== TD && (0, Am.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Am.jsx)("span", {
              className: nm()("SkyblockRegularsCharm", TD.charm.given && "Given"),
              children: TD.charm.text
            })
          })]
        })
      })
    }
    const WT = [{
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
      wT = Array.from({
        length: 6
      }, ((DD, ED) => ({
        "--x": `${(88*(.618034*ED%1)).toFixed(1)}%`,
        "--y": `${(10+37*ED%70).toFixed(1)}%`,
        "--size": 7 + ED % 3 * 3 + "rem",
        "--drift-x": 3 * (ED % 3 - 1) + "rem",
        "--drift-y": 2 * (ED % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + ED % 4 * 3 + "s",
        "--delay": 2.5 * -ED + "s"
      }))),
      MT = Array.from({
        length: 14
      }, ((DD, ED) => ({
        "--left": `${(3+94*((.618034*ED+.3)%1)).toFixed(1)}%`,
        "--size": 4 + ED % 4 * 2 + "px",
        "--sway": ED % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*ED%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*ED%12).toFixed(2)}s`
      }))),
      AT = (0, ND.memo)((function(DD) {
        let {
          island: ED
        } = DD;
        return (0, Am.jsxs)("div", {
          className: nm()("SkyblockReachLogDepths", null !== ED && `Island-${ED}`),
          "aria-hidden": "true",
          children: [WT.map(((DD, ED) => (0, Am.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: DD
          }, `shaft${ED}`))), wT.map(((DD, ED) => (0, Am.jsx)("span", {
            className: nm()("SkyblockReachLogMote", ED % 2 === 1 && "Violet"),
            style: DD
          }, `mote${ED}`))), MT.map(((DD, ED) => (0, Am.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: DD
          }, `bubble${ED}`)))]
        })
      })),
      PT = 100;

    function NT(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)();
      if (null === ED || 0 === ED.total) return null;
      const cD = PT * ED.aspect,
        mD = aD("skyblockGame:hiddenWatersCount", {
          found: ED.found,
          total: ED.total
        });
      return (0, Am.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${aD("skyblockGame:hiddenWatersTitle")}: ${mD}`,
        children: [(0, Am.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${cD}`,
          "aria-hidden": "true",
          children: [ED.islands.map(((DD, ED) => (0, Am.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (DD.left + DD.width / 2) * PT,
            cy: (DD.top + DD.height / 2) * cD,
            rx: DD.width / 2 * PT,
            ry: DD.height / 2 * cD
          }, ED))), ED.pins.map(((DD, ED) => (0, Am.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: DD.left * PT,
            cy: DD.top * cD,
            r: 13
          }, ED)))]
        }), (0, Am.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Am.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: aD("skyblockGame:hiddenWatersTitle")
          }), (0, Am.jsx)("span", {
            className: ED.found === ED.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: mD
          })]
        })]
      })
    }

    function GT(DD) {
      let {
        view: ED,
        island: aD
      } = DD;
      const {
        t: cD
      } = (0, Fm.H)(), mD = null === ED || void 0 === ED ? void 0 : ED.glimpses.get(aD);
      return void 0 === mD || 0 === mD.length ? null : (0, Am.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Am.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: cD("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Am.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: mD.map((DD => (0, Am.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Am.jsx)(ym.e, {
              itemName: DD,
              amount: 0
            })
          }, DD)))
        })]
      })
    }
    const tT = ["Bronze", "Silver", "Gold"],
      KT = [{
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
      HT = KT.slice(0, 2);

    function QT(DD) {
      return DD ? KT : HT
    }

    function rT(DD) {
      let {
        fish: ED,
        letGoShown: aD
      } = DD;
      const {
        t: cD
      } = (0, Fm.H)();
      return (0, Am.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [tT.map(((DD, aD) => {
          const mD = aD < ED.marks;
          return (0, Am.jsx)("span", {
            className: nm()("SkyblockReachLogPip", DD, mD && "Earned", mD && ED.fresh && aD === ED.marks - 1 && "Newest"),
            title: cD(jc[aD])
          }, DD)
        })), (0, Am.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), QT(aD).map(((DD, aD) => (0, Am.jsx)("span", {
          className: nm()("SkyblockReachLogRibbon", DD.className, !0 === ED.ribbons[aD] && "Earned"),
          title: cD(DD.titleKey)
        }, DD.className)))]
      })
    }

    function qT(DD) {
      let {
        letGoShown: ED,
        haloShown: aD
      } = DD;
      const {
        t: cD
      } = (0, Fm.H)();
      return (0, Am.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Am.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: cD("skyblockGame:reachLogMarks"),
          children: [(0, Am.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), cD("skyblockGame:reachLogLegendMarks")]
        }), QT(ED).map((DD => (0, Am.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: cD(DD.titleKey),
          children: [(0, Am.jsx)("span", {
            className: nm()("SkyblockReachLogRibbon", DD.className, "Earned")
          }), cD(DD.legendKey)]
        }, DD.className))), (0, Am.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: cD("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Am.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), cD("skyblockGame:reachLogLegendGlimmer")]
        }), aD && (0, Am.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: cD("skyblockGame:reachLogHaloTitle"),
          children: [(0, Am.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), cD("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function BT(DD) {
      let {
        returner: ED
      } = DD;
      return (0, Am.jsxs)("div", {
        className: nm()("SkyblockReachLogReturner", ED.back && "Back"),
        children: [(0, Am.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Am.jsx)(ym.e, {
            itemName: ED.itemName,
            amount: 0
          })
        }), (0, Am.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: ED.line
        })]
      })
    }

    function JT(DD) {
      let {
        fish: ED,
        letGoShown: aD
      } = DD;
      const {
        t: cD
      } = (0, Fm.H)();
      return (0, Am.jsxs)("li", {
        className: nm()("SkyblockReachLogCard", ED.caught ? "Caught" : "Unknown", ED.marks >= 3 && "GoldCard", ED.fresh && "Fresh", ED.visitor && "Visitor"),
        children: [ED.visitor && (0, Am.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: cD("skyblockGame:reachLogVisitor")
        }), ED.fresh && Array.from({
          length: 4
        }, ((DD, ED) => (0, Am.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, ED))), (0, Am.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [ED.halo && (0, Am.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: cD("skyblockGame:reachLogHaloTitle")
          }), (0, Am.jsx)(ym.e, {
            itemName: ED.itemName,
            amount: 0
          }), ED.glimmer && (0, Am.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: cD("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Am.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: ED.name
        }), (0, Am.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: ED.chance
        }), (0, Am.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: ED.best
        }), (0, Am.jsx)(rT, {
          fish: ED,
          letGoShown: aD
        })]
      })
    }

    function RT(DD) {
      let {
        page: ED,
        letGoShown: aD,
        hiddenWaters: cD
      } = DD;
      const {
        t: mD
      } = (0, Fm.H)();
      return ED.awake ? (0, Am.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: ED.fish.map((DD => (0, Am.jsx)(JT, {
          fish: DD,
          letGoShown: aD
        }, DD.itemName)))
      }) : (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: mD("skyblockGame:reachLogAsleep")
        }), (0, Am.jsx)(GT, {
          view: cD,
          island: ED.id
        })]
      })
    }

    function XT(DD) {
      var ED, aD;
      let {
        controller: cD,
        regulars: mD,
        hiddenWaters: kD
      } = DD;
      const TD = (0, jm.i)(Fc, cD.getSnapshot()),
        vD = function(DD) {
          return (0, jm.i)(hc, DD.getSnapshot())
        }(kD),
        nD = (0, jm.i)(xc, mD.getSnapshot()),
        {
          t: sD
        } = (0, Fm.H)(),
        ID = Rm();
      if (!TD.enabled) return null;
      const uD = null !== (ED = TD.pages.find((DD => DD.id === TD.selected))) && void 0 !== ED ? ED : null;
      return (0, Am.jsx)(qm.c, {
        show: TD.open,
        close: cD.dismiss,
        togglePointerLock: !1,
        className: nm()("SkyblockSkillsOverlay", nD.open && "SkyblockReachLogUnderLedger"),
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: ID,
          onKeyDown: Jm,
          children: [(0, Am.jsx)(AT, {
            island: null !== (aD = null === uD || void 0 === uD ? void 0 : uD.id) && void 0 !== aD ? aD : null
          }), (0, Am.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: sD("skyblockGame:reachLogTitle")
              }), (0, Am.jsx)("p", {
                children: sD("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Am.jsx)(NT, {
              view: vD
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              onClick: cD.dismiss
            })]
          }), (0, Am.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: TD.pages.map((DD => {
              const ED = DD.id === TD.selected,
                aD = DD.fish.some((DD => DD.fresh));
              return (0, Am.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ED,
                "data-pad-tab": !0,
                "data-pad-selected": ED ? "true" : void 0,
                className: nm()("SkyblockReachLogTab", `Island-${DD.id}`, ED && "Selected", !DD.awake && "Asleep", DD.gold && "GoldPage", aD && "HasNews"),
                onClick: () => {
                  cD.selectPage(DD.id)
                },
                children: [(0, Am.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: DD.name
                }), DD.awake && (0, Am.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: sD("skyblockGame:reachLogCaughtCount", {
                    caught: DD.caught,
                    total: DD.total
                  })
                })]
              }, DD.id)
            }))
          }), (0, Am.jsxs)("div", {
            className: nm()("SkyblockReachLogPage", null !== uD && `Island-${uD.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== uD && (0, Am.jsx)(RT, {
              page: uD,
              letGoShown: TD.letGoShown,
              hiddenWaters: vD
            }), !0 === (null === uD || void 0 === uD ? void 0 : uD.awake) && null !== uD.returner && (0, Am.jsx)(BT, {
              returner: uD.returner
            }), !0 === (null === uD || void 0 === uD ? void 0 : uD.awake) && (0, Am.jsx)(eT, {
              controller: mD,
              island: uD.id
            })]
          }), (0, Am.jsx)("footer", {
            className: nm()("SkyblockReachLogFooter", null !== uD && `Island-${uD.id}`, !0 === (null === uD || void 0 === uD ? void 0 : uD.gold) && "GoldPage"),
            children: !0 === (null === uD || void 0 === uD ? void 0 : uD.gold) ? (0, Am.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: sD("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Am.jsxs)(Am.Fragment, {
              children: [(0, Am.jsx)(qT, {
                letGoShown: TD.letGoShown,
                haloShown: !0 === (null === uD || void 0 === uD ? void 0 : uD.fish.some((DD => DD.halo)))
              }), (0, Am.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: sD("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var oT = aD(8624);

    function LT(DD) {
      let {
        conversation: ED,
        completedLabel: aD
      } = DD;
      return (0, Am.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Am.jsxs)("header", {
          children: [(0, Am.jsx)("h3", {
            children: ED.questName
          }), ED.completed && (0, Am.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: aD
          })]
        }), ED.lines.map((DD => (0, Am.jsx)(oT.c, {
          display: DD.display
        }, DD.key)))]
      })
    }

    function xT(DD) {
      let {
        controller: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)(), cD = (0, jm.i)(Uc, ED.getSnapshot()), mD = Rm();
      if (!cD.enabled) return null;
      const kD = !cD.loading && 0 === cD.conversations.length;
      return (0, Am.jsx)(qm.c, {
        show: cD.open,
        close: ED.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: mD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: aD("skyblockDialogue:title")
              }), (0, Am.jsx)("p", {
                children: aD("skyblockDialogue:intro")
              })]
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              onClick: ED.dismiss
            })]
          }), (0, Am.jsxs)("div", {
            className: nm()("SkyblockDialogueBody", {
              SingleColumn: null !== cD.questFocus || 0 === cD.characters.length
            }),
            children: [null === cD.questFocus && cD.characters.length > 0 && (0, Am.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: cD.characters.map((DD => (0, Am.jsx)(Bm.h, {
                className: nm()("SkyblockDialogueCharacter", {
                  Selected: DD.selected
                }),
                onClick: () => {
                  ED.selectCharacter(DD.id)
                },
                children: (0, Am.jsx)(Sm.c, {
                  text: DD.styling
                })
              }, DD.id)))
            }), (0, Am.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== cD.questFocus && (0, Am.jsx)(Bm.h, {
                className: "SkyblockDialogueBack",
                onClick: ED.showCharacters,
                children: aD("skyblockDialogue:allCharacters")
              }), cD.loading && (0, Am.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: aD("skyblockDialogue:loading")
              }), kD && (0, Am.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: aD(null === cD.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), cD.conversations.map((DD => (0, Am.jsx)(LT, {
                conversation: DD,
                completedLabel: cD.completedLabel
              }, DD.questId)))]
            })]
          })]
        })
      })
    }

    function iT(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(dc, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)(),
        mD = Rm();
      return aD.enabled ? (0, Am.jsx)(qm.c, {
        show: aD.open,
        close: ED.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: mD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: cD("skyblockGame:autographBook")
              }), (0, Am.jsx)("p", {
                children: cD("skyblockGame:autographBookIntro")
              })]
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              onClick: ED.dismiss
            })]
          }), (0, Am.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Am.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Am.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Am.jsx)("strong", {
                  children: aD.total
                }), (0, Am.jsx)("span", {
                  children: cD("skyblockGame:autographTotal")
                })]
              }), (0, Am.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Am.jsx)("strong", {
                  children: aD.rankTotal
                }), (0, Am.jsx)("span", {
                  children: cD("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === aD.entries.length ? (0, Am.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: cD("skyblockGame:autographBookEmpty")
            }) : (0, Am.jsx)("ul", {
              className: "SkyblockAutographList",
              children: aD.entries.map((DD => (0, Am.jsxs)("li", {
                className: nm()("SkyblockAutograph", {
                  Ranked: null !== DD.rank
                }),
                style: null === DD.rank ? void 0 : {
                  color: DD.rank.colour
                },
                children: [null !== DD.rank && (0, Am.jsx)(Ek.e, {
                  className: "SkyblockAutographRankIcon",
                  name: DD.rank.icon,
                  kit: (0, Ek.h)(DD.rank.icon)
                }), (0, Am.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Am.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: DD.name
                  }), (0, Am.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== DD.rank && (0, Am.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: DD.rank.label
                    }), (0, Am.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: DD.signedOn
                    })]
                  })]
                })]
              }, DD.key)))
            })]
          })]
        })
      }) : null
    }
    const zT = (0, ND.memo)((function(DD) {
        let {
          controller: ED
        } = DD;
        return (0, Am.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: ED.display.mountWaypoint,
          children: [(0, Am.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Am.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Am.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Am.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Am.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Am.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      fT = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function lT(DD) {
      return "next" === DD.phase ? "\u2192" : fT[DD.kind]
    }
    const hT = (0, ND.memo)((function(DD) {
      let {
        controller: ED,
        display: aD
      } = DD;
      const cD = (0, jm.i)(ZE, ED.getNotificationSnapshot()),
        [mD, kD] = (0, ND.useState)(!1);
      return (0, jm.e)("qteStateUpdated", (DD => {
        kD(DD.isActive)
      })), (0, Am.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (mD ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [cD && (0, Am.jsxs)("div", {
          className: `SkyblockQuestNotification ${cD.kind} ${cD.phase}`,
          style: {
            "--quest-notification-duration": `${cD.durationMs}ms`,
            ...cD.accent && {
              "--quest-notification-accent": cD.accent
            }
          },
          children: [(0, Am.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (cD.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Am.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: lT(cD)
            }), cD.iconItem && (0, Am.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Am.jsx)(ym.e, {
                itemName: cD.iconItem,
                amount: 0
              })
            })]
          }), (0, Am.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Am.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: cD.title
            }), (0, Am.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Am.jsx)(Um.c, {
                text: cD.name
              })
            }), cD.description && (0, Am.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Am.jsx)(Um.c, {
                text: cD.description
              })
            }), cD.reward && (0, Am.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Am.jsx)(Um.c, {
                text: cD.reward
              })
            })]
          })]
        }, cD.token), (null === cD || void 0 === cD ? void 0 : cD.waypointNameKey) && (0, Am.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": cD.waypointNameKey,
          "data-notification-token": cD.token,
          ref: aD.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${cD.token}`)]
      })
    }));

    function YT(DD) {
      const ED = parseInt(DD.replace("#", ""), 16);
      return `${ED>>16&255}, ${ED>>8&255}, ${255&ED}`
    }
    const UT = (0, ND.memo)((function(DD) {
      let {
        controller: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)(), cD = (0, jm.i)(Aa, ED.getSnapshot());
      if (!cD) return null;
      const mD = "arrival" === cD.phase;
      return (0, Am.jsxs)("div", {
        className: nm()("SkyblockPortalTransit", {
          Departure: !mD,
          Arrival: mD
        }),
        style: {
          "--portal-rgb": YT(cD.colour),
          "--portal-duration": `${cD.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Am.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Am.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            ED.finishArrival(cD.token)
          }
        }), (0, Am.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Am.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !mD && (0, Am.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: aD("skyblockGame:portalTransitHeading")
          }), (0, Am.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: aD(cD.zoneNameKey)
          })]
        })]
      }, cD.token)
    }));

    function pT() {
      const DD = document.querySelector(".SkyblockHudCoins"),
        ED = null === DD || void 0 === DD ? void 0 : DD.getBoundingClientRect();
      return ED && ED.width > 0 ? {
        x: ED.left + Math.min(ED.width, 24) / 2,
        y: ED.top + ED.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function gT(DD) {
      return {
        x: DD.left + DD.width / 2,
        y: DD.top + DD.height / 2
      }
    }

    function ZT() {
      var DD;
      const ED = null === (DD = document.querySelector(".HotBar")) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
      return ED && ED.width > 0 ? gT(ED) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function OT(DD) {
      let {
        items: ED,
        origins: aD,
        target: cD
      } = DD;
      return (0, Am.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: ED.map(((DD, ED) => {
          const mD = aD[ED];
          return (0, Am.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${mD.x}px`,
              top: `${mD.y}px`,
              "--item-dx": cD.x - mD.x + "px",
              "--item-dy": cD.y - mD.y + "px",
              "--item-delay": 2e3 + 160 * ED + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Am.jsx)(ym.e, {
              itemName: DD.dailyRewardItemName,
              amount: 0
            })
          }, DD.dailyRewardItemName)
        }))
      })
    }

    function dT(DD, ED) {
      const aD = -Math.PI / 2 + 1.25 * (DD / (ED - 1) * 2 - 1),
        cD = 70 + DD % 3 * 22;
      return {
        x: Math.cos(aD) * cD,
        y: Math.sin(aD) * cD * .7
      }
    }

    function Dv(DD) {
      let {
        origin: ED,
        target: aD,
        count: cD
      } = DD;
      const mD = [];
      for (let kD = 0; kD < cD; kD++) {
        const DD = dT(kD, cD);
        mD.push((0, Am.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${ED.x}px`,
            top: `${ED.y}px`,
            "--coin-bx": `${DD.x}px`,
            "--coin-by": `${DD.y}px`,
            "--coin-dx": aD.x - ED.x + "px",
            "--coin-dy": aD.y - ED.y + "px",
            "--coin-delay": `${Ha(kD,cD)}ms`,
            "--coin-flight": "650ms",
            "--coin-spin": "420ms",
            "--coin-spins": ra(kD, cD)
          },
          children: (0, Am.jsx)(ym.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, kD))
      }
      return (0, Am.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: mD
      })
    }

    function Ev(DD) {
      let {
        day: ED
      } = DD;
      const aD = GD[ED - 1];
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Am.jsx)(ym.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Cm.f)(aD.dailyRewardCoins)]
        }), aD.dailyRewardItems.map((DD => (0, Am.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Am.jsx)(ym.e, {
            itemName: DD.dailyRewardItemName,
            amount: 0
          }), "\xd7", DD.dailyRewardItemAmount]
        }, DD.dailyRewardItemName)))]
      })
    }

    function av(DD) {
      let {
        day: ED
      } = DD;
      const aD = KD(ED);
      return (0, Am.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: GD.map(((DD, cD) => {
          const mD = cD + 1;
          return (0, Am.jsxs)("li", {
            className: nm()("SkyblockDailyRewardTile", {
              Claimed: mD < ED && mD !== aD,
              Today: mD === ED,
              Tomorrow: mD === aD,
              Jackpot: mD === tD
            }),
            children: [(0, Am.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: mD
            }), (0, Am.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Am.jsx)(ym.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Cm.f)(DD.dailyRewardCoins)]
            }), DD.dailyRewardItems.map((DD => (0, Am.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Am.jsx)(ym.e, {
                itemName: DD.dailyRewardItemName,
                amount: 0
              }), "\xd7", DD.dailyRewardItemAmount]
            }, DD.dailyRewardItemName)))]
          }, mD)
        }))
      })
    }

    function cv(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)(), cD = (0, ND.useRef)(null), mD = (0, ND.useRef)(null), [kD, TD] = (0, ND.useState)(null);
      (0, ND.useLayoutEffect)((() => {
        var DD;
        const ED = null === (DD = cD.current) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
        if (ED) {
          var aD, kD;
          const DD = Array.from(null !== (aD = null === (kD = mD.current) || void 0 === kD ? void 0 : kD.children) && void 0 !== aD ? aD : [], (DD => gT(DD.getBoundingClientRect())));
          TD({
            origin: gT(ED),
            target: pT(),
            itemOrigins: DD,
            itemTarget: ZT()
          })
        }
      }), []);
      const vD = KD(ED.day),
        nD = function(DD, ED) {
          const [aD, cD] = (0, ND.useState)((() => (0, XE.e)() ? DD : 0));
          return (0, ND.useEffect)((() => {
            if ((0, XE.e)()) return;
            const aD = performance.now();
            let mD = 0;
            const kD = TD => {
              const vD = Math.min(Math.max((TD - aD) / ED, 0), 1);
              cD(Math.round(DD * (1 - (1 - vD) ** 3))), vD < 1 && (mD = requestAnimationFrame(kD))
            };
            return mD = requestAnimationFrame(kD), () => {
              cancelAnimationFrame(mD)
            }
          }), [DD, ED]), aD
        }(ED.coins, 450);
      return (0, Am.jsxs)("div", {
        className: nm()("SkyblockDailyReward", {
          Jackpot: ED.day === tD
        }),
        style: {
          "--daily-duration": `${ED.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Am.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Am.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Am.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Am.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: aD("skyblockGame:dailyRewardTitle")
            }), (0, Am.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: aD("skyblockGame:dailyRewardDay", {
                day: String(ED.day)
              })
            })]
          }), (0, Am.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: cD,
            children: [(0, Am.jsx)(ym.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Am.jsxs)("span", {
              children: ["+", (0, Cm.f)(nD)]
            })]
          }), ED.items.length > 0 && (0, Am.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: mD,
            children: ED.items.map((DD => (0, Am.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Am.jsx)(ym.e, {
                itemName: DD.dailyRewardItemName,
                amount: 0
              }), "\xd7", DD.dailyRewardItemAmount]
            }, DD.dailyRewardItemName)))
          }), (0, Am.jsx)(av, {
            day: ED.day
          }), (0, Am.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [aD("skyblockGame:dailyRewardComeBack"), (0, Am.jsx)(Ev, {
              day: vD
            })]
          })]
        }), null !== kD && (0, Am.jsx)(Dv, {
          origin: kD.origin,
          target: kD.target,
          count: ED.flyingCoins
        }), null !== kD && kD.itemOrigins.length === ED.items.length && (0, Am.jsx)(OT, {
          items: ED.items,
          origins: kD.itemOrigins,
          target: kD.itemTarget
        })]
      })
    }
    const mv = (0, ND.memo)((function(DD) {
        let {
          controller: ED
        } = DD;
        const aD = (0, jm.i)(Ga, ED.getSnapshot());
        return aD ? (0, Am.jsx)(cv, {
          view: aD
        }, aD.token) : null
      })),
      kv = "Gold Coin";

    function Tv(DD) {
      return 650 + 220 * DD
    }

    function vv(DD) {
      return {
        "--letter-delay": `${Tv(DD)}ms`,
        "--letter-land": `${Tv(DD)+300}ms`
      }
    }

    function nv(DD) {
      let {
        letterCount: ED
      } = DD;
      return (0, Am.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Am.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Am.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Am.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: ED
        }, ((DD, ED) => (0, Am.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: vv(ED),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, ED)))]
      })
    }

    function sv(DD) {
      var ED, aD, cD;
      let {
        letter: mD,
        index: kD
      } = DD;
      const {
        t: TD
      } = (0, Fm.H)(), vD = null !== (ED = null === (aD = mD.items[0]) || void 0 === aD ? void 0 : aD.itemName) && void 0 !== ED ? ED : kv;
      return (0, Am.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: vv(kD),
        children: [(0, Am.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Am.jsx)(ym.e, {
            itemName: vD,
            amount: 0
          })
        }), (0, Am.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: TD(mD.reasonKey, null !== (cD = mD.reasonParams) && void 0 !== cD ? cD : void 0)
        }), (0, Am.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [mD.coins > 0 && (0, Am.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Am.jsx)(ym.e, {
              itemName: kv,
              amount: 0
            }), "+", (0, Cm.f)(mD.coins)]
          }), mD.items.map(((DD, ED) => (0, Am.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Am.jsx)(ym.e, {
              itemName: DD.itemName,
              amount: 0
            }), DD.label, " \xd7", DD.amount]
          }, ED)))]
        })]
      })
    }

    function Iv(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)();
      return (0, Am.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${ED.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Tv(ED.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Am.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Am.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Am.jsx)(nv, {
              letterCount: ED.letters.length
            }), (0, Am.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: aD("skyblockGame:mailboxTitle")
            })]
          }), (0, Am.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: ED.letters.map(((DD, ED) => (0, Am.jsx)(sv, {
              letter: DD,
              index: ED
            }, ED)))
          }), ED.more > 0 && (0, Am.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: aD("skyblockGame:mailboxMore", {
              count: String(ED.more)
            })
          })]
        })
      })
    }
    const uv = (0, ND.memo)((function(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(qa, ED.getSnapshot());
      return aD ? (0, Am.jsx)(Iv, {
        view: aD
      }, aD.token) : null
    }));

    function yv(DD) {
      let {
        controller: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)(), cD = (0, jm.i)(Ac, ED.getSnapshot());
      if (null === cD) return null;
      const mD = cD.fullSet ? "empty" === cD.fuelState ? {
        text: aD("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: aD("skyblockGame:magmawardHudFullSet", {
          worn: String(cD.wornCount)
        }),
        tone: "partial"
      };
      return (0, Am.jsx)(Im.e, {
        placement: "statBars",
        children: (0, Am.jsxs)("div", {
          className: nm()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${cD.fuelState}`, {
            "SkyblockMagmawardHud-partial": !cD.fullSet,
            "SkyblockMagmawardHud-armed": cD.fullSet && "empty" !== cD.fuelState
          }),
          children: [null !== cD.flare && (0, Am.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${cD.flare}`
          }, `flare:${cD.flareToken}`), (0, Am.jsx)("div", {
            className: nm()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: cD.setLit
            }),
            children: cD.pieces.map(((DD, ED) => (0, Am.jsx)("div", {
              className: nm()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: DD.worn,
                SkyblockMagmawardPieceJustWorn: DD.justWorn
              }),
              children: (0, Am.jsx)(ym.e, {
                itemName: DD.itemName,
                amount: 0
              })
            }, `${ED}:${DD.wornToken}`)))
          }, `pieces:${cD.setLitToken}`), (0, Am.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Am.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Am.jsxs)("div", {
              className: nm()("SkyblockMagmawardFuelCounter", cD.pulse && `SkyblockMagmawardFuelCounter-${cD.pulse}`),
              children: [(0, Am.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Am.jsx)(ym.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Am.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: cD.fuel
              })]
            }, `counter:${cD.pulseToken}`), "burn" === cD.pulse && (0, Am.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${cD.pulseToken}`)]
          }), mD && (0, Am.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${mD.tone} SmallTextBold`,
            children: mD.text
          })]
        })
      })
    }

    function Sv(DD) {
      let {
        controller: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, Fm.H)(), mD = (0, jm.i)(Nc, ED.getSnapshot());
      return null === mD ? null : (0, Am.jsx)(Im.e, {
        placement: "statBars",
        children: (0, Am.jsxs)("div", {
          className: nm()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: mD.inRange
          }),
          style: {
            "--glowtide-colour": mD.colour
          },
          "aria-label": aD("skyblockGame:glowtideChipLabel"),
          children: [(0, Am.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), mD.inRange ? (0, Am.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: aD("skyblockGame:glowtideChipInRange")
          }, `call:${mD.inRangeToken}`) : (0, Am.jsxs)(Am.Fragment, {
            children: [(0, Am.jsx)("div", {
              ref: ED.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Am.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: aD("skyblockGame:waypointDistance", {
                distance: MD(mD.distance, cD.code)
              })
            })]
          })]
        })
      })
    }

    function Cv(DD) {
      let {
        controller: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)(), cD = (0, jm.i)(tc, ED.getSnapshot());
      return null === cD ? null : (0, Am.jsx)(Im.e, {
        placement: "statBars",
        children: (0, Am.jsxs)("div", {
          className: nm()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: cD.full
          }),
          "aria-label": aD("skyblockGame:glowMeterLabel", {
            fill: String(cD.fill),
            capacity: String(cD.capacity)
          }),
          children: [cD.burst && (0, Am.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${cD.burstToken}`), (0, Am.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Am.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${cD.ratio})`
              }
            }), cD.gained && (0, Am.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${cD.gainToken}`), cD.full && Array.from({
              length: 5
            }, ((DD, ED) => (0, Am.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, ED)))]
          }), cD.full && cD.rares.map((DD => (0, Am.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Am.jsx)(ym.e, {
              itemName: DD,
              amount: 0
            })
          }, DD))), cD.ready && (0, Am.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Am.jsx)("span", {
              children: aD("skyblockGame:glowMeterReady")
            })
          }, `ready:${cD.fullToken}`)]
        })
      })
    }

    function Fv(DD) {
      let {
        controller: ED
      } = DD;
      const {
        t: aD
      } = (0, Fm.H)(), cD = (0, jm.i)(Hc, ED.getSnapshot());
      if (null === cD) return null;
      const mD = "waiting" === cD.phase,
        kD = {
          animationDuration: `${cD.waitMs}ms`,
          animationDelay: -cD.elapsedMs + "ms"
        },
        TD = mD ? void 0 : {
          animationDuration: `${cD.waitMs}ms`
        };
      return (0, Am.jsxs)("div", {
        className: mD ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [mD && (0, Am.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((DD, ED) => (0, Am.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, ED))), (0, Am.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: kD
          }), (0, Am.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Am.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Am.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: kD
            })]
          }), (0, Am.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Am.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: TD,
          children: aD(cD.line)
        }, cD.lineIndex)]
      }, cD.token)
    }

    function jv(DD) {
      let {
        chart: ED,
        showHere: aD,
        className: cD
      } = DD;
      return (0, Am.jsx)("div", {
        className: nm()("SkyblockTideChartGrid", cD, null !== ED.pictureName && "Complete"),
        "aria-hidden": "true",
        children: ED.cells.map(((DD, cD) => {
          const mD = 0 !== (ED.pulseCells & 1 << cD),
            kD = ED.castCell === cD;
          return (0, Am.jsx)("span", {
            className: nm()("SkyblockTideChartCell", `Cell-${DD}`, mD && "Pulse", kD && "Cast", aD && ED.hereCell === cD && "Here")
          }, `${cD}:${mD?`p${ED.pulseToken}`:""}:${kD?`c${ED.castToken}`:""}`)
        }))
      })
    }

    function Vv(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(rc, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)(),
        mD = aD.chip;
      if (!aD.enabled || null === mD) return null;
      const kD = cD("skyblockGame:tideChartsChipLabel", {
        island: mD.islandName,
        lit: String(mD.lit),
        ink: String(mD.ink)
      });
      return (0, Am.jsx)(Im.e, {
        placement: "statBars",
        children: (0, Am.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: nm()("SkyblockTideChartsChip", aD.open && "Open", null !== mD.pictureName && "Complete"),
          "aria-label": kD,
          title: kD,
          onMouseDown: DD => {
            DD.preventDefault()
          },
          onClick: ED.toggle,
          children: [(0, Am.jsx)(jv, {
            chart: mD,
            showHere: !1,
            className: "Mini"
          }), (0, Am.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [mD.lit, "/", mD.ink]
          })]
        })
      })
    }

    function ev(DD) {
      let {
        controller: ED
      } = DD;
      const aD = (0, jm.i)(rc, ED.getSnapshot()),
        {
          t: cD
        } = (0, Fm.H)(),
        mD = Rm(),
        kD = aD.card;
      return aD.enabled && null !== kD ? (0, Am.jsx)(qm.c, {
        show: aD.open,
        close: ED.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Am.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: mD,
          onKeyDown: Jm,
          children: [(0, Am.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Am.jsxs)("div", {
              children: [(0, Am.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: cD("skyblockGame:tideChartsTitle")
              }), (0, Am.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: cD("skyblockGame:tideChartsIntro")
              })]
            }), (0, Am.jsx)(Bm.l, {
              padIgnore: !0,
              ariaLabel: cD("skyblockGame:tideChartsClose"),
              onClick: ED.dismiss
            })]
          }), aD.tabs.length > 1 && (0, Am.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": cD("skyblockGame:tideChartsIslands"),
            children: aD.tabs.map((DD => (0, Am.jsx)("button", {
              type: "button",
              className: nm()("SkyblockTideChartsTab", DD.selected && "Selected"),
              "aria-pressed": DD.selected,
              onClick: () => {
                ED.OC(DD.island)
              },
              children: DD.name
            }, DD.island)))
          }), (0, Am.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Am.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": kD.gridLabel,
              children: (0, Am.jsx)(jv, {
                chart: kD,
                showHere: !0,
                className: "Large"
              })
            }), (0, Am.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Am.jsx)("h3", {
                children: kD.islandName
              }), (0, Am.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: kD.litText
              }), null === kD.pictureName ? (0, Am.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: cD("skyblockGame:tideChartsPictureHidden")
              }) : (0, Am.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: cD("skyblockGame:tideChartsPictureRevealed", {
                  picture: kD.pictureName
                })
              }, kD.pictureName), (0, Am.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Am.jsxs)("li", {
                  children: [(0, Am.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), cD("skyblockGame:tideChartsLegendLit")]
                }), (0, Am.jsxs)("li", {
                  children: [(0, Am.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), cD("skyblockGame:tideChartsLegendClear")]
                }), null !== kD.hereCell && (0, Am.jsxs)("li", {
                  children: [(0, Am.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), cD("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Am.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Am.jsx)("span", {
                  children: aD.turnsText
                }), (0, Am.jsx)("span", {
                  children: aD.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var bv = aD(1407);

    function Wv(DD) {
      var ED;
      let {
        controller: aD
      } = DD;
      const {
        selectedLanguage: cD
      } = (0, Fm.H)(), mD = cD.code;
      (0, ND.useEffect)((() => {
        aD.setTranslator(((DD, ED) => (0, Fm.z)(mD, DD, ED)), mD, ((DD, ED) => (0, Fm.u)(mD, DD, ED)))
      }), [aD, mD]);
      const kD = (0, jm.i)(ID, aD.map.getSnapshot()),
        TD = null !== (0, bv.w)();
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(hT, {
          controller: aD.quests,
          display: aD.navigation.display
        }), kD.enabled && !TD && (0, Am.jsx)(lm, {
          controller: aD.navigation
        }), (0, Am.jsx)(Nm, {
          controller: aD,
          minimap: kD.enabled && (null === (ED = kD.presentation) || void 0 === ED ? void 0 : ED.minimap) && (0, Am.jsx)(fm, {
            view: kD.presentation.minimap,
            navigation: aD.navigation,
            controller: aD.map
          }),
          children: (0, Am.jsx)(Dk, {
            controller: aD.quests,
            surface: "hud"
          })
        }), (0, Am.jsx)(zT, {
          controller: aD.navigation
        }), (0, Am.jsx)(UT, {
          controller: aD.portalTransit
        }), (0, Am.jsx)(mv, {
          controller: aD.dailyReward
        }), (0, Am.jsx)(uv, {
          controller: aD.mailbox
        }), (0, Am.jsx)(yv, {
          controller: aD.magmaward
        }), (0, Am.jsx)(Sv, {
          controller: aD.glowtide
        }), (0, Am.jsx)(mT, {
          controller: aD.passage
        }), (0, Am.jsx)(Vv, {
          controller: aD.tideCharts
        }), (0, Am.jsx)(Cv, {
          controller: aD.glowMeter
        }), (0, Am.jsx)(FT, {
          controller: aD.reachLog
        }), (0, Am.jsx)(Fv, {
          controller: aD.hushWait
        }), (0, Am.jsx)(uT, {
          controller: aD.lampLight
        }), (0, Am.jsx)(hm, {
          controller: aD.skills,
          surface: "hud"
        })]
      })
    }

    function wv(DD) {
      let {
        controller: ED
      } = DD;
      return (0, Am.jsxs)(Am.Fragment, {
        children: [(0, Am.jsx)(zm, {
          controller: ED.map,
          navigation: ED.navigation
        }), (0, Am.jsx)(hm, {
          controller: ED.skills,
          surface: "menu"
        }), (0, Am.jsx)(Dk, {
          controller: ED.quests,
          surface: "menu"
        }), (0, Am.jsx)(Bk, {
          controller: ED.dungeons
        }), (0, Am.jsx)(Xk, {
          controller: ED.collections
        }), (0, Am.jsx)(ik, {
          controller: ED.questGraph
        }), (0, Am.jsx)(Yk, {
          controller: ED.forge
        }), (0, Am.jsx)(aT, {
          controller: ED.smuggler
        }), (0, Am.jsx)(ST, {
          controller: ED.keepersChair,
          lampLight: ED.lampLight
        }), (0, Am.jsx)(XT, {
          controller: ED.reachLog,
          regulars: ED.regulars,
          hiddenWaters: ED.hiddenWaters
        }), (0, Am.jsx)(bT, {
          controller: ED.regulars
        }), (0, Am.jsx)(TT, {
          controller: ED.passage
        }), (0, Am.jsx)(ev, {
          controller: ED.tideCharts
        }), (0, Am.jsx)(xT, {
          controller: ED.dialogue
        }), (0, Am.jsx)(iT, {
          controller: ED.autographs
        })]
      })
    }
    var Mv = aD(14255);
    const Av = ia + pa;

    function Pv(DD, ED) {
      const aD = [{
        sound: "rpgKnifeSlice1",
        beat: ia,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: ia,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: ia,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: ia,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: ia,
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
        OC: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Av + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        OC: !0,
        beat: Av + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Av + 60,
        lead: 180,
        volume: .5 + .06 * DD,
        rate: .82 + .07 * DD
      }];
      return DD >= 4 && aD.push({
        sound: "exp_levelup",
        beat: Av + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), ED && aD.push({
        sound: "trumpetFlare",
        beat: Av + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), aD.push({
        sound: "harp_pling",
        beat: za,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), aD
    }
    class Nv {
      constructor(DD) {
        this.deps = DD, this.pending = new Map, this.localHook = null
      }
      hookWaiting(DD, ED) {
        this.pending.delete(DD);
        const aD = this.deps.now();
        if (null === ED) {
          var cD;
          if ((null === (cD = this.localHook) || void 0 === cD ? void 0 : cD.hookId) === DD) {
            const DD = aD >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(DD)
          }
          return
        }
        const mD = aD + ED;
        this.settle(DD, mD) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(DD, {
          untilMs: aD + 1e3,
          biteAtMs: mD
        }))
      }
      getLocalHook() {
        var DD, ED;
        return null !== (DD = null === (ED = this.localHook) || void 0 === ED ? void 0 : ED.hookId) && void 0 !== DD ? DD : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const DD = this.deps.now();
        for (const [ED, {
            untilMs: aD,
            biteAtMs: cD
          }] of this.pending)(this.settle(ED, cD) || DD > aD) && this.pending.delete(ED)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(DD, ED) {
        const aD = this.deps.getLineOwner(DD);
        if (null === aD) return !1;
        if (!this.deps.isLocalPlayer(aD)) return !0;
        if (this.localHook = {
            hookId: DD,
            biteAtMs: ED
          }, !this.deps.isHushWaiting()) {
          const [ED, aD] = this.deps.getHookPosition(DD);
          this.deps.onCastLanded(ED, aD)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Gv = aD(4700);
    const tv = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Kv = {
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
    class Hv {
      constructor(DD) {
        this.deps = DD, this.tell = null
      }
      receiveTell(DD) {
        let {
          biteTellTier: ED
        } = DD;
        this.tell = {
          tier: ED,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(DD) {
        const ED = this.tell;
        if (this.tell = null, !DD) return;
        const aD = null !== ED && this.deps.now() - ED.atMs <= 3e3 ? ED.tier : 0;
        this.deps.vibrate(tv[aD])
      }
      burstAtHook() {
        const DD = this.tell,
          ED = this.deps.getLocalHookPosition();
        null === DD || DD.burst || null === ED || (DD.burst = !0, this.deps.playParticles(function(DD, ED) {
          let [aD, cD, mD] = ED;
          const {
            count: kD,
            rise: TD,
            colour: vD
          } = Kv[DD], [nD, sD, ID] = vD;
          return {
            texture: "glint",
            pos1: [aD - .3, cD, mD - .3],
            pos2: [aD + .3, cD + .2, mD + .3],
            dir1: [-.6, TD, -.6],
            dir2: [.6, 1.4 * TD, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: kD,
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
              minColor: [nD, sD, ID, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [nD, sD, ID, 0],
              maxColor: [nD, sD, ID, 0]
            }],
            blendMode: Gv.d.Add,
            hideDist: 48
          }
        }(DD.tier, ED)))
      }
    }
    var Qv = aD(1559),
      rv = aD(2775),
      qv = aD(44),
      Bv = aD(66643),
      Jv = aD(879);
    const Rv = Jv.f.hC * Jv.f.playerEyeToHeightRatio;
    class Xv {
      constructor(DD) {
        this.host = DD, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Wy(DD) {
        this.lava = DD, this.nextUpdateAt = 0
      }
      My() {
        var DD;
        const ED = this.host.now();
        if (ED < this.nextUpdateAt) return;
        this.nextUpdateAt = ED + 250;
        const aD = this.host.playerPosition(),
          cD = aD && this.findNearest([aD[0], aD[1] + Rv, aD[2]]);
        if (!cD || cD.distance >= 40) return void this.stop();
        const mD = .5 * Math.min(1, (40 - cD.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(mD) : this.loop = this.host.play("lavaFlow", mD, cD.position, 40 + Rv, 9, !0), null === (DD = this.loop) || void 0 === DD || DD.setPosition(cD.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var DD;
        null === (DD = this.loop) || void 0 === DD || DD.stop(), this.loop = null
      }
      findNearest(DD) {
        let ED = -1,
          aD = 1 / 0;
        for (let cD = 0; cD < this.lava.length; cD += 3) {
          const mD = this.lava[cD] - DD[0],
            kD = this.lava[cD + 1] - DD[1],
            TD = this.lava[cD + 2] - DD[2],
            vD = mD * mD + kD * kD + TD * TD;
          vD < aD && (aD = vD, ED = cD)
        }
        return ED < 0 ? null : {
          position: [this.lava[ED], this.lava[ED + 1], this.lava[ED + 2]],
          distance: Math.sqrt(aD)
        }
      }
    }
    var ov = aD(2911),
      Lv = aD(66253);
    const xv = {
      "Grey Portal": "Gray"
    };
    for (const pv of yD.yc) xv[`${pv} Portal`] = pv;
    const iv = Object.keys(xv),
      zv = Object.fromEntries(iv.map((DD => [DD, (0, yD.G)(yD.w[`${(0,yD.nd)(xv[DD])}Team`])])));
    Object.fromEntries(iv.map((DD => [DD, yD.w[`${(0,yD.nd)(xv[DD])}UiText`]])));
    class fv {
      constructor(DD, ED) {
        this.presentation = DD, this.portal = ED, this.unlocked = void 0
      }
      Wy(DD) {
        const ED = !1 === this.unlocked && DD;
        this.unlocked = DD, this.My();
        const {
          min: aD,
          max: cD,
          unlockedBlock: mD
        } = this.portal;
        if (ED && this.presentation.hasChunk(...aD)) {
          const [DD, ED, kD] = zv[mD];
          this.presentation.playParticles({
            pos1: [...aD],
            pos2: cD.map((DD => DD + 1)),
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
              minColor: [DD, ED, kD, 1],
              maxColor: [Math.min(255, DD + 55), Math.min(255, ED + 55), Math.min(255, kD + 90), 1]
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
      My() {
        var DD;
        const ED = this.unlocked ? this.portal.unlockedBlock : null !== (DD = this.portal.lockedBlock) && void 0 !== DD ? DD : "Light Gray Portal",
          {
            min: aD,
            max: cD
          } = this.portal;
        for (let mD = aD[0]; mD <= cD[0]; mD++)
          for (let DD = aD[1]; DD <= cD[1]; DD++)
            for (let kD = aD[2]; kD <= cD[2]; kD++) this.presentation.hasChunk(mD, DD, kD) && this.presentation.oV(mD, DD, kD) !== ED && this.presentation.Uy(mD, DD, kD, ED)
      }
    }
    var lv = aD(1415),
      hv = aD(66698);
    aD(66691);
    const Yv = {
        farming_1: {
          raises: DD => "NPC" === DD.type && "chef" === DD.variation,
          rise: .4
        },
        fishing_1: {
          raises: DD => "Draugr Warper" === DD.type,
          rise: .4
        }
      },
      Uv = (DD, ED, aD, cD) => {
        let {
          localPlayerId: kD
        } = cD;
        const TD = new km({
          translate: (DD, ED) => (0, Fm.z)(Qv.g.get().getCurrentLanguageCode(), DD, ED),
          translateWithIcons: (DD, ED) => (0, Fm.u)(Qv.g.get().getCurrentLanguageCode(), DD, ED),
          setMenuOpen: DD => {
            DD ? (0, pD.F)() : (0, pD.n)()
          },
          dismissMenu: pD.r,
          publishSkills: DD => {
            gD.l.Ou(hE, DD, !0)
          },
          publishQuests: DD => {
            gD.l.Ou(gE, DD, !0)
          },
          publishQuestNotification: DD => {
            gD.l.Ou(ZE, DD, !0)
          },
          publishDungeons: DD => {
            gD.l.Ou(Da, DD, !0)
          },
          publishCollections: DD => {
            gD.l.Ou(wa, DD, !0)
          },
          publishMap: DD => {
            gD.l.Ou(ID, DD, !0)
          },
          publishHud: DD => {
            gD.l.Ou(am, DD, !0)
          },
          publishPortalTransit: DD => {
            gD.l.Ou(Aa, DD, !0)
          },
          isLoadingScreenUp: () => sm.d.get("loadingOverlayVisible"),
          publishDailyReward: DD => {
            gD.l.Ou(Ga, DD, !0)
          },
          publishMailbox: DD => {
            gD.l.Ou(qa, DD, !0)
          },
          publishQuestGraph: DD => {
            gD.l.Ou(Ja, DD, !0)
          },
          publishForge: DD => {
            gD.l.Ou(ac, DD, !0)
          },
          publishSmuggler: DD => {
            gD.l.Ou(kc, DD, !0)
          },
          publishKeepersChair: DD => {
            gD.l.Ou(Sc, DD, !0)
          },
          publishReachLog: DD => {
            gD.l.Ou(Fc, DD, !0)
          },
          publishLampLight: DD => {
            gD.l.Ou(wc, DD, !0)
          },
          publishMagmaward: DD => {
            gD.l.Ou(Ac, DD, !0)
          },
          publishGlowtide: DD => {
            gD.l.Ou(Nc, DD, !0)
          },
          publishGlowMeter: DD => {
            gD.l.Ou(tc, DD, !0)
          },
          publishHushWait: DD => {
            gD.l.Ou(Hc, DD, !0)
          },
          publishPassage: DD => {
            gD.l.Ou(nc, DD, !0)
          },
          publishTideCharts: DD => {
            gD.l.Ou(rc, DD, !0)
          },
          publishRegulars: DD => {
            gD.l.Ou(xc, DD, !0)
          },
          publishHiddenWaters: DD => {
            gD.l.Ou(hc, DD, !0)
          },
          publishDialogue: DD => {
            gD.l.Ou(Uc, DD, !0)
          },
          publishAutographs: DD => {
            gD.l.Ou(dc, DD, !0)
          },
          onDailyRewardStarted: DD => {
            QD.playSound(kD, DD.day === tD ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (DD, ED) => {
            QD.playSound(kD, "exp_collect", .35, 1 + .6 * DD / (ED - 1)), gD.l.Ou(ta, DD === ED - 1)
          },
          onDailyRewardItemLanded: DD => {
            QD.playSound(kD, "pickUp", .6, 1 + .15 * DD)
          },
          onMailboxStarted: () => {
            QD.playSound(kD, "rpgMetalClick", .6, 1), QD.playSound(kD, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            QD.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: qv.j,
          requestTracking: DD => {
            QD.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: DD
            })
          },
          requestDungeonEnter: (DD, ED) => {
            QD.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: DD,
              dungeonEnterDifficulty: ED
            })
          },
          requestQuestJump: DD => {
            QD.sendMessageToServer(BD, {
              devQuestsAction: "jump",
              devQuestsQuestId: DD
            })
          },
          requestQuestArrive: (DD, ED) => {
            QD.sendMessageToServer(BD, {
              devQuestsAction: "arrive",
              devQuestsQuestId: DD,
              devQuestsCompletes: ED
            })
          },
          requestForge: DD => {
            let {
              blade: ED,
              guard: aD,
              handle: cD
            } = DD;
            QD.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: ED,
              forgeGuard: aD,
              forgeHandle: cD
            })
          },
          requestDialogue: () => {
            QD.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (DD, ED) => {
            QD.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: DD,
              smugglerSlot: ED
            })
          },
          requestKeepersChairAim: DD => {
            QD.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: DD
            })
          },
          requestReachLogOpen: () => {
            QD.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: DD => {
            QD.sendMessageToServer("skyblockLampLightCommand", DD)
          },
          requestTravel: DD => {
            QD.sendMessageToServer("skyblockMapTravel", DD)
          }
        });
        let vD, nD, sD, uD, SD, CD, bD, WD, wD, MD, AD, GD, KD, QD, rD = null;
        const qD = Yv[null !== aD && void 0 !== aD ? aD : ""],
          JD = (DD, ED) => {
            null !== qD && void 0 !== qD && qD.raises(ED) && QD.setNametagOffset(DD, qD.rise)
          },
          LD = new Hv({
            getLocalHookPosition: () => {
              const DD = zD.getLocalHook();
              return null !== DD && QD.checkValid(DD) ? QD.xW(DD) : null
            },
            playParticles: DD => {
              QD.playParticleEffect(DD)
            },
            vibrate: DD => {
              ZD.i.play("fishBite", DD)
            },
            now: () => performance.now()
          }),
          zD = new Nv({
            getLineOwner: DD => QD.checkValid(DD) ? QD.getLineOwner(DD) : null,
            isLocalPlayer: DD => QD.isLocalPlayer(DD),
            getHookPosition: DD => {
              const [ED, , aD] = QD.xW(DD);
              return [ED, aD]
            },
            isHushWaiting: () => {
              var DD;
              return "waiting" === (null === (DD = TD.hushWait.getSnapshot()) || void 0 === DD ? void 0 : DD.phase)
            },
            onCastLanded: (DD, ED) => {
              TD.tideCharts.castLanded(DD, ED)
            },
            onLocalHookSettled: () => {
              LD.onLocalHookSettled()
            },
            onLocalWaitEnded: DD => {
              LD.onLocalWaitEnded(DD)
            },
            now: () => performance.now()
          }),
          fD = new Xv({
            now: () => performance.now(),
            playerPosition: () => QD.checkValid(kD) ? QD.xW(kD) : null,
            play: (DD, ED, aD, cD, mD, TD) => QD.playSound(kD, DD, ED, 1, {
              Oc: aD,
              maxHearDist: cD,
              refDistance: mD
            }, TD)
          }),
          OD = new Map;
        let dD;
        return {
          plugins: {
            lavaParticles: (0, YD.e)(kD, (() => !fD.listsLava)),
            magnetLoot: (0, UD.c)((() => !1))
          },
          onCreate: DD => {
            QD = DD, rD = new Lv.SkyblockEntityFacing(DD, qD ? JD : null), TD.portalTransit.resumeArrival(null !== aD && void 0 !== aD ? aD : null), (null !== aD && void 0 !== aD ? aD : mD) === mD && (dD = gD.l.subscribe("appManagerUpdated|menuStack", (DD => {
              const ED = (0, lv.K)(DD);
              "inventory" === (null === ED || void 0 === ED ? void 0 : ED.menu) && "Workbench" === ED.opt && "cross_to_hub" === TD.quests.getTrackedQuestId() && QD.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [cD, mD] of Object.entries(null !== (ED = RD[null !== aD && void 0 !== aD ? aD : ""]) && void 0 !== ED ? ED : {})) {
              var ED;
              OD.set(cD, new fv({
                hasChunk: (ED, aD, cD) => DD.isBlockInLoadedChunk(ED, aD, cD),
                oV: (ED, aD, cD) => DD.blockIdToBlockName(DD.getBlockId(ED, aD, cD)),
                Uy: (ED, aD, cD, mD) => {
                  DD.Uy(ED, aD, cD, mD)
                },
                playParticles: ED => {
                  DD.playParticleEffect(ED)
                }
              }, mD))
            }
            KD = (0, ov.e)((DD => (0, KE.f)(DD) ? (0, KE.c)(DD) : null)), TD.resolveItemName = (ED, aD) => {
              const cD = DD.getItemStat(kD, ED, "displayName");
              return cD && "object" === typeof cD && "translationKey" in cD ? aD(cD.translationKey, (0, Fm.r)(cD.params, rv.d.shown)) : "string" === typeof cD ? aD(cD) : ED
            }, TD.quests.notifications.onShown = DD => {
              "quest" === DD ? QD.playSound(kD, "magicAccent1", 1, 1) : "skillLevel" === DD ? QD.playSound(kD, "magicAccent1", 1, .6) : "landmark" === DD ? QD.playSound(kD, "trumpetFlare", 1, .6) : "npcNote" === DD ? QD.playSound(kD, "magicAccent2", .8, 1.1) : "started" === DD ? QD.playSound(kD, (0, Mv.h)("bigDrumSwish"), 1, 1) : QD.playSound(kD, (0, Mv.h)("rpgHandleSmallLeather"), 1, 1)
            }, TD.forge.onPartSelected = () => {
              QD.playSound(kD, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, TD.forge.onOpened = () => {
              ! function(DD) {
                DD.preloadSounds(Pv(4, !0).map((DD => DD.sound)))
              }(DD)
            }, TD.forge.onForgeStarted = (ED, aD, cD) => function(DD, ED, aD, cD, mD) {
              const kD = [],
                TD = [],
                vD = aD => {
                  const cD = DD.playSound(ED, aD.OC ? (0, Mv.h)(aD.sound) : aD.sound, aD.volume, aD.rate);
                  cD && (TD.push(cD), void 0 !== aD.cutAfter && kD.push(setTimeout((() => {
                    cD.fade(cD.getVolume(), 0, 300)
                  }), aD.cutAfter)))
                };
              for (const nD of Pv(aD, cD)) mD ? kD.push(setTimeout((() => {
                vD(nD)
              }), Math.max(0, nD.beat - nD.lead / nD.rate))) : nD.beat !== ia && "magicAccent2" !== nD.sound && "trumpetFlare" !== nD.sound || vD(nD);
              return () => {
                for (const DD of kD) clearTimeout(DD);
                for (const DD of TD) DD.fade(DD.getVolume(), 0, 120)
              }
            }(DD, kD, ED, aD, cD), TD.smuggler.onBought = () => {
              (0, Bv.d)(QD, kD)
            }, TD.compass.register(new FD(TD.map, !0)), TD.compass.register(new FD(TD.map, !1)), TD.compass.register(new VD(TD.map)), TD.compass.register(new eD((() => TD.quests.getSnapshot().compassTarget)));
            for (const aD of ["enemy", "npc"]) TD.compass.register(new jD(TD.map, aD, (ED => DD.checkValid(ED) ? DD.xW(ED) : void 0), (ED => DD.isAlive(ED))))
          },
          onAfterRender: (DD, ED) => {
            const aD = QD.checkValid(kD) ? QD.xW(kD) : null;
            TD.navigation.afterRender(aD, performance.now(), ED), TD.glowtide.afterRender(aD, ED.cameraHeading), TD.tideCharts.afterRender(aD), zD.afterRender()
          },
          onClose: () => {
            var DD, ED, aD, cD, mD, kD, ID, yD, CD, FD, jD, VD, eD, PD, ND;
            dD && gD.l.unsubscribe(dD), null === (DD = KD) || void 0 === DD || DD(), fD.dispose(), null === (ED = rD) || void 0 === ED || ED.dispose(), zD.dispose(), TD.dispose(), null === (aD = vD) || void 0 === aD || aD(), null === (cD = nD) || void 0 === cD || cD(), null === (mD = sD) || void 0 === mD || mD(), null === (kD = uD) || void 0 === kD || kD(), null === (ID = SD) || void 0 === ID || ID(), null === (yD = bD) || void 0 === yD || yD(), null === (CD = undefined) || void 0 === CD || CD(), null === (FD = WD) || void 0 === FD || FD(), null === (jD = wD) || void 0 === jD || jD(), null === (VD = MD) || void 0 === VD || VD(), null === (eD = AD) || void 0 === eD || eD(), null === (PD = undefined) || void 0 === PD || PD(), null === (ND = GD) || void 0 === ND || ND()
          },
          onPlayerChangeBlock: (DD, ED, cD, mD, vD, nD) => {
            if (DD === kD && "Air" === nD) {
              const DD = QD.getClientOption(kD, "creative");
              TD.skills.predictBlock([ED, cD, mD], vD, DD);
              const nD = function(DD, ED) {
                  if ("hub" === ED || "farming_1" === ED || "mining_1" === ED) return !xD.has(DD) || "hub" !== ED && "mining_1" !== ED ? Object.hasOwn(oD, DD) ? oD[DD] : void 0 : XD
                }(vD, aD),
                sD = ("hub" === aD || "mining_1" === aD) && (yD.Nc.some((DD => DD === vD)) || Object.hasOwn(iD, vD) || "mining_1" === aD && "Block of Coal" === vD);
              DD || void 0 === nD && !sD || QD.Uy(ED, cD, mD, null !== nD && void 0 !== nD ? nD : XD)
            }
          },
          onPlayerAttackEntity: (DD, ED) => {
            if (DD !== kD || "Player" !== QD.getEntityType(ED)) return;
            const [aD, cD, mD] = QD.xW(ED);
            QD.burstParticlePreset("critical", [aD, cD + 1, mD], 10)
          },
          onChangeBlockFail: DD => {
            for (const {
                DD: ED
              }
              of DD) TD.skills.rejectBlock(ED)
          },
          onReceivedMessageFromServer: (DD, ED) => {
            if ("skyblockGatedPortal" === DD) {
              var aD;
              const [DD, cD] = ED;
              return void(null === (aD = OD.get(DD)) || void 0 === aD || aD.Wy(cD))
            }
            if ("skyblockDailyReward" === DD) return void TD.dailyReward.Wy(ED);
            if ("skyblockMailbox" === DD) return void TD.mailbox.Wy(ED);
            if ("skyblockPortalTransit" === DD) return void TD.portalTransit.Wy(ED);
            if ("skyblockLava" === DD) return void fD.Wy(ED);
            if ("skyblockForge" === DD) return void TD.forge.Wy(ED);
            if ("skyblockMagmaward" === DD) return void TD.magmaward.Wy(ED);
            if ("skyblockGlowtide" === DD) return void TD.glowtide.Wy(ED);
            if ("skyblockGlowMeter" === DD) return void TD.glowMeter.Wy(ED);
            if ("skyblockHushWait" === DD) return void TD.hushWait.Wy(ED);
            if ("skyblockPassage" === DD) {
              const DD = ED;
              return TD.passage.Wy(DD), TD.reachLog.receivePassagePhase(DD.passagePhase), MD ??= (0, PD.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: TD.passage.show
              }), void TD.keepersChair.receivePassage({
                keepersChairPassagePhase: DD.passagePhase,
                keepersChairPassageNextPhase: DD.passageNextPhase,
                keepersChairPassageTurnsInMs: DD.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === DD) {
              const DD = ED;
              return TD.tideCharts.Wy(DD), void(DD.tideCharts.length > 0 && (AD ??= (0, PD.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: TD.tideCharts.show
              })))
            }
            if (DD === lD.y) {
              var cD;
              const {
                hookId: DD,
                waiting: aD
              } = ED;
              return void zD.hookWaiting(DD, null !== (cD = null === aD || void 0 === aD ? void 0 : aD.remainingMs) && void 0 !== cD ? cD : null)
            }
            if ("skyblockBiteTell" === DD) return void LD.receiveTell(ED);
            if ("skyblockSmuggler" === DD) return void TD.smuggler.Wy(ED);
            if ("skyblockKeepersChair" === DD) return TD.keepersChair.Wy(ED), void TD.lampLight.setAtChair(TD.keepersChair.isAtChair());
            if ("skyblockLampLight" === DD) {
              const DD = ED;
              var mD;
              if (TD.lampLight.Wy(DD), DD.lampLightReleasing) wD ??= (0, PD.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  TD.lampLight.setRelease(!1)
                }
              });
              else null === (mD = wD) || void 0 === mD || mD(), wD = void 0;
              return
            }
            if ("skyblockRegulars" === DD) return void TD.regulars.Wy(ED);
            if ("skyblockHiddenWaters" === DD) return void TD.hiddenWaters.Wy(ED);
            if ("skyblockReachLog" === DD) return TD.reachLog.Wy(ED), void(WD ??= (0, PD.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Vc
              },
              onClick: TD.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === DD) {
              for (const [DD, aD, cD, mD] of ED) QD.Uy(DD, aD, cD, mD);
              return
            }
            if ("skyblockHud" === DD) TD.receiveHud(ED);
            else if ("skyblockMap" === DD) TD.map.Wy(ED);
            else if (DD === hD.f) TD.skills.Wy(ED);
            else if (DD === HD && "dialogue" === ED.kind) TD.dialogue.Wy(ED);
            else if (DD === HD) TD.quests.Wy(ED);
            else if ("skyblockDungeons" === DD) TD.dungeons.Wy(ED);
            else if ("sbCollections" === DD) TD.collections.Wy(ED);
            else if ("skyblockQuestGraph" === DD) TD.questGraph.Wy(ED);
            else {
              if ("skyblockAutographs" !== DD) return;
              TD.autographs.Wy(ED)
            }
            if (!nD && TD.map.getSnapshot().enabled) {
              const DD = (0, PD.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: TD.map.show
                }),
                ED = (0, pD.N)(TD.map.show);
              nD = () => {
                DD(), ED()
              }
            }!sD && TD.skills.getSnapshot().enabled && (sD = (0, PD.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: TD.skills.show
            })), !bD && TD.collections.getSnapshot().enabled && (bD = (0, PD.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: TD.collections.show
            })), !uD && TD.quests.getSnapshot().enabled && (uD = (0, PD.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: TD.quests.show
            })), !GD && TD.autographs.getSnapshot().enabled && (GD = (0, PD.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: TD.autographs.show
            }));
            const kD = TD.dungeons.getSnapshot().enabled;
            var ID;
            (sD || uD || kD) && CD !== kD && (CD = kD, null === (ID = SD) || void 0 === ID || ID(), SD = (0, PD.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: hv
              },
              disabled: !kD,
              panel: !0,
              onClick: TD.dungeons.show
            }));
            vD || (vD = (0, pD.S)((0, ND.createElement)(Wv, {
              controller: TD
            }), {
              content: (0, ND.createElement)(wv, {
                controller: TD
              }),
              onClose: TD.close
            }))
          },
          My: () => {
            var DD;
            for (const ED of OD.values()) ED.My();
            fD.My(), null === (DD = rD) || void 0 === DD || DD.My(), TD.skills.My(), TD.quests.My(), TD.dailyReward.My(), TD.mailbox.My(), TD.map.My()
          }
        }
      }
  },
  66848: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => mD
    });
    var cD = aD(148);
    const mD = (0, cD.vb)([0, 0, -1]),
      kD = [{
        name: "S",
        bearing: (0, cD.vb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, cD.vb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: mD
      }, {
        name: "W",
        bearing: (0, cD.vb)([1, 0, 0])
      }]
  },
  66421: (DD, ED, aD) => {
    function cD(DD, ED, aD) {
      const cD = new Set,
        mD = new ResizeObserver(aD),
        kD = () => {
          const ED = new Set(document.querySelectorAll(DD));
          let kD = !1;
          for (const DD of cD) ED.has(DD) || (mD.unobserve(DD), cD.delete(DD), kD = !0);
          for (const DD of ED) cD.has(DD) || (mD.observe(DD), TD.observe(DD, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), cD.add(DD));
          kD && aD()
        },
        TD = new MutationObserver((ED => {
          ED.some((DD => "attributes" === DD.type)) && aD(), ED.some((ED => function(DD, ED, aD) {
            if ("childList" !== DD.type) return !1;
            for (const cD of DD.addedNodes)
              if (cD instanceof Element && (cD.matches(ED) || cD.querySelector(ED))) return !0;
            for (const cD of DD.removedNodes)
              if (cD instanceof Element)
                for (const DD of aD)
                  if (cD.contains(DD)) return !0;
            return !1
          }(ED, DD, cD))) && kD()
        }));
      TD.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const vD of ED) mD.observe(vD);
      return window.addEventListener("resize", aD), kD(), aD(), () => {
        mD.disconnect(), TD.disconnect(), window.removeEventListener("resize", aD)
      }
    }
    aD.d(ED, {
      b: () => cD
    })
  },
  66851: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      d: () => kD,
      f: () => TD
    });
    var cD = aD(66848);

    function mD(DD, ED, aD) {
      return [100 * (aD.mapMaxX - DD) / (aD.mapMaxX - aD.mapMinX), 100 * (ED - aD.mapMinZ) / (aD.mapMaxZ - aD.mapMinZ)]
    }

    function kD(DD) {
      return cD.f - DD
    }

    function TD(DD) {
      let {
        left: ED,
        top: aD,
        rotation: cD
      } = DD;
      return `rotate(${cD}rad) translate(-${ED}%, -${aD}%)`
    }
  },
  13822: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => nD
    });
    var cD = aD(25),
      mD = aD(1815),
      kD = aD(104);
    const TD = {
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

    function vD() {
      return (0, kD.isMobile)() && "function" === typeof navigator.vibrate
    }
    const nD = new class {
      constructor(DD) {
        this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(DD, ED) {
        var aD;
        if (!this.deps.enabled()) return;
        const cD = TD[DD],
          mD = null !== ED && void 0 !== ED ? ED : cD.pattern;
        if (null === mD) return void console.warn("No vibration pattern for", DD);
        const kD = this.deps.now();
        kD - this.lastAnyAt < 40 && cD.priority < this.playingPriority || kD - (null !== (aD = this.lastAt.get(DD)) && void 0 !== aD ? aD : -1 / 0) < cD.minGapMs || kD < this.playingUntil && cD.priority < this.playingPriority || (this.lastAt.set(DD, kD), this.lastAnyAt = kD, this.playingUntil = kD + mD.reduce(((DD, ED) => DD + ED), 0), this.playingPriority = cD.priority, this.deps.vibrate(mD))
      }
    }({
      vibrate: DD => {
        navigator.vibrate([...DD])
      },
      now: () => performance.now(),
      enabled: () => vD() && cD.d.get("isTouchScreen") && cD.d.get("clientEscMenuOptions").vibration && !(0, mD.f)()
    })
  },
  66428: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => CD
    });
    var cD = aD(879),
      mD = aD(55086);
    const kD = 1.2,
      TD = {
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
        Rn: .5,
        aaD: !1
      },
      vD = {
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
        Rn: .5,
        aaD: !1
      },
      nD = {
        physicsBodyDimensions: {
          width: cD.f.lC,
          height: cD.f.hC
        },
        hitBoxDimensions: {
          width: cD.f.lC + .4,
          height: cD.f.hC + .6
        },
        eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
        rideHeight: cD.f.hC - .3,
        Rn: .5,
        aaD: !1
      },
      sD = {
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
        Rn: .5,
        aaD: !1
      },
      ID = {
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
        Rn: .5,
        aaD: !1
      },
      uD = {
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
        Rn: .5,
        aaD: !1
      },
      yD = {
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
        Rn: .5,
        aaD: !1
      },
      SD = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: cD.f.lC,
            height: cD.f.hC
          },
          hitBoxDimensions: {
            width: cD.f.lC + .4,
            height: cD.f.hC + .6
          },
          eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
          rideHeight: cD.f.hC - .1,
          Rn: mD.d.Rn,
          aaD: !0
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        Camel: {
          modelScale: kD,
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        "Cave Golem": TD,
        "Draugr Zombie": {
          ...nD,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": nD,
        "Frost Golem": TD,
        "Frost Zombie": {
          ...nD,
          defaultPose: "zombie"
        },
        "Frost Skeleton": nD,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: cD.f.lC,
            height: cD.f.hC
          },
          hitBoxDimensions: {
            width: cD.f.lC + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Rn: .5,
          aaD: !1
        },
        Wolf: sD,
        Bear: ID,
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
          Rn: .5,
          aaD: !1
        },
        Stag: uD,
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
          Rn: .5,
          aaD: !1
        },
        Gorilla: yD,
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
          Rn: .5,
          aaD: !1
        },
        "Draugr Huntress": nD,
        "Magma Golem": TD,
        "Spirit Golem": TD,
        "Spirit Wolf": sD,
        "Spirit Bear": ID,
        "Spirit Stag": uD,
        "Spirit Gorilla": yD,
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: cD.f.lC,
            height: cD.f.hC
          },
          hitBoxDimensions: {
            width: cD.f.lC + .4,
            height: cD.f.hC + .6
          },
          eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
          rideHeight: cD.f.hC - .1,
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: cD.f.lC,
            height: cD.f.hC
          },
          hitBoxDimensions: {
            width: cD.f.lC + .4,
            height: cD.f.hC + .6
          },
          eyeHeight: cD.f.hC * cD.f.playerEyeToHeightRatio,
          rideHeight: cD.f.hC - .1,
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        Zombie: {
          ...nD,
          defaultPose: "zombie"
        },
        Skeleton: nD,
        Mummy: {
          ...nD,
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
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
          Rn: .5,
          aaD: !1
        },
        "Iron Guardian": vD,
        "Gold Guardian": vD,
        "Diamond Guardian": vD,
        "Moonstone Guardian": vD,
        "Iron Goofy Golem": vD,
        "Gold Goofy Golem": vD,
        "Diamond Goofy Golem": vD,
        "Moonstone Goofy Golem": vD,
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
          Rn: .5,
          aaD: !1
        }
      };

    function CD(DD) {
      return SD[DD]
    }
  },
  10649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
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
  14089: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      f: () => cD
    });
    const cD = "skyblockSkills",
      mD = "skills_test_gym"
  },
  66885: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  66892: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  66894: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  66902: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  66906: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  66912: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  66920: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  66928: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  66934: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  66943: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  66947: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  66955: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  66962: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  66970: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);