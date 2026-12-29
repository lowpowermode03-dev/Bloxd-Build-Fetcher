export const id = 33;
export const ids = [33, 70];
export const modules = {
  66677: (hh, bh, Bh) => {
    var xh = {
      "./combat_1.png": 66686,
      "./dungeon_crumbling_crypt.png": 66693,
      "./dungeon_frozen_hollow.png": 66700,
      "./dungeon_wildwood_grove.png": 66706,
      "./dungeons.png": 66708,
      "./farming_1.png": 66714,
      "./fishing_1.png": 66722,
      "./hub.png": 66731,
      "./island.png": 66739,
      "./mining_1.png": 66746,
      "./mining_1_bridge.png": 66753,
      "./mining_1_gallery.png": 66756,
      "./mining_1_hollow.png": 66760,
      "./mining_1_village.png": 66762
    };

    function Vh(hh) {
      var bh = kh(hh);
      return Bh(bh)
    }

    function kh(hh) {
      if (!Bh.o(xh, hh)) {
        var bh = new Error("Cannot find module '" + hh + "'");
        throw bh.code = "MODULE_NOT_FOUND", bh
      }
      return xh[hh]
    }
    Vh.keys = function() {
      return Object.keys(xh)
    }, Vh.resolve = kh, hh.exports = Vh, Vh.id = 66677
  },
  8437: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => fh,
      i: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(1467),
      vh = Bh(8443),
      Zh = Bh(2601),
      Rh = Bh(4869),
      nh = Bh(8451),
      oh = Bh(1364);
    const Wh = new WeakMap;
    let Th = 0;

    function Hh(hh) {
      let bh = Wh.get(hh);
      return void 0 === bh && (bh = Th++, Wh.set(hh, bh)), bh
    }

    function th(hh) {
      let {
        piece: bh
      } = hh;
      return "space" === bh.kind ? (0, oh.jsx)(oh.Fragment, {
        children: bh.text
      }) : (0, oh.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${bh.delayMs}ms`
        },
        children: (0, oh.jsx)(vh.d, {
          text: "icon" === bh.kind ? `[[${bh.icon}]]` : bh.text
        })
      })
    }

    function fh(hh) {
      let {
        display: bh
      } = hh;
      const {
        selectedLanguage: Bh
      } = (0, Oh.D)(), xh = (0, kh.useMemo)((() => (0, nh.d)((0, nh.e)(bh).plan.pieces)), [bh, Bh.code]);
      return (0, oh.jsxs)("div", {
        className: Vh()("Dialogue", {
          DialogueAnimateIn: !1 !== bh.animateIn
        }),
        children: [bh.speakerName && (0, oh.jsx)(Zh.c, {
          text: bh.speakerName,
          className: "DialogueSpeaker"
        }), (0, oh.jsx)("p", {
          className: "DialogueLine",
          children: xh.map(((hh, bh) => 1 === hh.length && "space" === hh[0].kind ? hh[0].text : (0, oh.jsx)("span", {
            className: "DialogueGlue",
            children: hh.map(((hh, bh) => (0, oh.jsx)(th, {
              piece: hh
            }, bh)))
          }, bh)))
        })]
      })
    }
    const Xh = (0, kh.memo)((function() {
      const hh = (0, Rh.h)("dialogue");
      return (0, oh.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: hh && (0, oh.jsx)(fh, {
          display: hh
        }, Hh(hh))
      })
    }))
  },
  8443: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(429),
      kh = Bh(2802),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        text: bh
      } = hh;
      const Bh = [];
      let vh = "";
      return (0, Vh.Hc)(bh).forEach(((hh, bh) => {
        if ("string" === typeof hh || !(0, kh.g)(hh.icon)) return void(vh += "string" === typeof hh ? hh : hh.icon);
        const Vh = Math.max(0, vh.trimEnd().search(/\S{1,12}$/));
        Bh.push((0, Oh.jsxs)(xh.Fragment, {
          children: [vh.slice(0, Vh), (0, Oh.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [vh.slice(Vh), (0, Oh.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": hh.icon,
              children: (0, Oh.jsx)(kh.e, {
                itemName: hh.icon,
                amount: 0
              })
            })]
          })]
        }, bh)), vh = ""
      })), Bh.push(vh), (0, Oh.jsx)(Oh.Fragment, {
        children: Bh
      })
    }
  },
  66376: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    class xh {
      constructor(hh, bh, Bh) {
        this.OW = hh, this.beforeOpen = bh, this.afterClose = Bh, this.open = !1, this.UH = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.UH && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(hh) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(hh)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.UH = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.UH || (this.snapshot = this.buildSnapshot(), this.OW(this.snapshot))
      }
    }
  },
  66040: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      SkyblockEntityFacing: () => vh,
      needsSkyblockEntityFacing: () => Oh
    });
    var xh = Bh(410),
      Vh = Bh(4609),
      kh = Bh(54807);

    function Oh(hh, bh) {
      if (hh.metaInfo === xh.e || "Iron Guardian" === hh.type || "Gold Guardian" === hh.type) return !0;
      if ("Pig" === hh.type) return "sitting" === hh.pose;
      if ("Person" !== hh.meshKind || void 0 === hh.meshOpts) return !1;
      let Bh = null === bh || void 0 === bh ? void 0 : bh.get(hh.meshOpts);
      if (void 0 === Bh) {
        var kh, Oh;
        const xh = (0, Vh.d)(hh);
        Bh = !1, "pig_napoleon" === (null === xh || void 0 === xh || null === (kh = xh.opts.textures) || void 0 === kh ? void 0 : kh.head) ? Bh = !0 : "npc_pig_head" === (null === xh || void 0 === xh || null === (Oh = xh.opts.textures) || void 0 === Oh ? void 0 : Oh.head) && (Bh = "sitting" === xh.opts.pose || "sitting"), bh && (bh.size >= 256 && bh.clear(), bh.set(hh.meshOpts, Bh))
      }
      return "sitting" === Bh ? "sitting" === hh.pose : Bh
    }(0, kh.f)("skyblock", ((hh, bh) => {
      bh.setFacingTolerance(Oh(hh) ? 0 : null)
    }));
    class vh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = hh, this.alsoVisit = bh, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = hh => {
          var bh;
          const Bh = this.api.getEntityInfo(hh);
          Bh && (Oh(Bh, this.meshFacingCache) && (this.api.setFacingTolerance(hh, 0), this.nextFacing.add(hh)), null === (bh = this.alsoVisit) || void 0 === bh || bh.call(this, hh, Bh))
        }
      }
      pW() {
        const {
          api: hh
        } = this, bh = this.nextFacing;
        hh.forEachEntity(this.visit);
        for (const Bh of this.facing) bh.has(Bh) || hh.setFacingTolerance(Bh, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = bh
      }
      dispose() {
        for (const hh of this.facing) this.api.setFacingTolerance(hh, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66669: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => sv
    });
    var xh = Bh(45790);
    const Vh = "island";
    var kh = Bh(66646);

    function Oh(hh, bh, Bh) {
      const xh = "local" === bh,
        Oh = hh.background,
        Zh = bh => Oh ? (0, kh.c)(bh[0] - hh.mapOrigin[0], bh[2] - hh.mapOrigin[2], Oh.bounds) : [50, 50],
        Rh = (hh.insideDungeon ? [] : hh.landmarks).map((hh => {
          var bh, xh;
          return {
            id: hh.id,
            name: Bh(hh.visited && hh.nameKey ? null !== (bh = hh.mapLabelKey) && void 0 !== bh ? bh : hh.nameKey : "skyblockGame:mapUnknown"),
            icon: hh.visited && null !== (xh = hh.icon) && void 0 !== xh ? xh : "unknown",
            visited: hh.visited,
            current: !1,
            position: Zh(hh.position),
            travelKind: "landmark",
            travelId: hh.id
          }
        })),
        nh = hh.zones.map((bh => {
          var xh;
          return {
            id: bh.id,
            name: Bh(bh.visited && bh.nameKey ? bh.nameKey : "skyblockGame:mapUnknown"),
            icon: bh.visited && null !== (xh = bh.icon) && void 0 !== xh ? xh : "unknown",
            visited: bh.visited,
            current: bh.id === hh.zoneId,
            position: bh.position,
            thumbnail: bh.visited ? bh.id : void 0,
            travelKind: "zone",
            travelId: bh.id
          }
        })),
        oh = hh.insideDungeon || !Oh ? [] : hh.portals.map((hh => {
          var bh;
          return {
            id: hh.id,
            name: Bh(null !== (bh = hh.nameKey) && void 0 !== bh ? bh : "skyblockGame:mapUnknown"),
            icon: hh.visited ? "dungeons" === hh.destination ? "portal_orange" : "portal" : "unknown",
            visited: hh.visited,
            current: !1,
            position: Zh(hh.position),
            colour: hh.colour,
            travelKind: "zone",
            travelId: hh.destination
          }
        })),
        Wh = xh ? Rh : nh,
        Th = Wh.filter((hh => hh.visited)).length,
        Hh = Oh ? (Oh.bounds.mapMaxX - Oh.bounds.mapMinX) / (Oh.bounds.mapMaxZ - Oh.bounds.mapMinZ) : 2,
        th = Oh ? JSON.stringify([Oh.bounds, hh.mapOrigin]) : "";
      return {
        local: xh,
        points: Wh,
        portals: xh ? oh : [],
        progress: Wh.length ? Bh("skyblockGame:mapDiscovered", {
          current: String(Th),
          total: String(Wh.length)
        }) : null,
        percent: Wh.length ? 100 * Th / Wh.length : 0,
        canTravel: [...Wh, ...xh ? oh : []].some((hh => hh.visited && !hh.current)),
        noLandmarks: xh && !hh.insideDungeon && 0 === Rh.length,
        background: Oh ? {
          imageKey: Oh.imageKey,
          fallbackImageKey: hh.zoneId,
          geometryKey: th,
          label: Bh(Oh.labelKey),
          colour: Oh.backgroundColour,
          ratio: Hh
        } : null,
        connections: vh(hh.zones),
        minimap: Oh ? {
          imageKey: Oh.imageKey,
          fallbackImageKey: hh.zoneId,
          geometryKey: th,
          label: Bh(Oh.labelKey),
          colour: Oh.backgroundColour,
          caption: Bh(hh.zoneId === Vh ? "skyblockGame:zoneIsland" : Oh.labelKey),
          width: (Oh.bounds.mapMaxX - Oh.bounds.mapMinX) / Oh.minimapSpan * 100 + "%",
          height: (Oh.bounds.mapMaxZ - Oh.bounds.mapMinZ) / Oh.minimapSpan * 100 + "%",
          markers: [...Rh, ...oh]
        } : null
      }
    }

    function vh(hh) {
      const bh = new Set;
      return hh.flatMap((Bh => Bh.connections.flatMap((xh => {
        const Vh = hh.find((hh => hh.id === xh)),
          kh = [Bh.id, xh].sort().join("|");
        return !Vh || bh.has(kh) ? [] : (bh.add(kh), [{
          id: `${Bh.id}-${xh}`,
          start: Bh.position,
          end: Vh.position,
          explored: Bh.visited && Vh.visited
        }])
      }))))
    }
    var Zh = Bh(66376);
    class Rh extends Zh.e {}
    const nh = "skyblockMapView";
    class oh extends Rh {
      constructor(hh, bh, Bh) {
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(hh, Vh, kh), this.requestTravel = bh, this.translate = Bh, this.now = Oh, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = hh => {
          this.tab = hh, this.feedbackKey = "", this.emit()
        }, this.travel = (hh, bh) => {
          if (!this.map || this.pending || this.UH) return;
          const Bh = ("zone" === hh ? this.map.zones : this.map.landmarks).find((hh => hh.id === bh));
          if (Bh) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Bh && !Bh.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Bh.visited)
              if ("zone" === hh && bh === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Bh = ++this.nextRequestId;
                this.pending = {
                  requestId: Bh,
                  expiresAt: this.now() + xh.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: hh,
                  mapTravelTargetId: bh,
                  mapTravelRequestId: Bh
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
      setTranslator(hh) {
        this.translate = hh, this.emit()
      }
      QW(hh) {
        var bh;
        if (!this.UH)
          if ("entities" !== hh.kind)
            if ("open" !== hh.kind) {
              var Bh, xh;
              if ("snapshot" === hh.kind)(null === (Bh = hh.snapshot) || void 0 === Bh ? void 0 : Bh.zoneId) !== (null === (xh = this.map) || void 0 === xh ? void 0 : xh.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = hh.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === hh.kind) {
                var Vh;
                hh.requestId === (null === (Vh = this.pending) || void 0 === Vh ? void 0 : Vh.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (hh.requestId === (null === (bh = this.pending) || void 0 === bh ? void 0 : bh.requestId)) {
                var kh;
                this.pending = null, this.feedbackKey = null !== (kh = hh.errorKey) && void 0 !== kh ? kh : "", null === hh.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = hh.entities
      }
      pW() {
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
          presentation: this.map ? Oh(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Wh = Bh(133);
    const Th = 67.5 * Math.PI / 180;

    function Hh(hh, bh) {
      const Bh = Math.abs(hh);
      if (Bh > Th || !bh) return null;
      const {
        half: xh,
        pixelsPerTan: Vh,
        knee: kh,
        kneeDistance: Oh,
        span: vh,
        bend: Zh
      } = bh;
      let Rh;
      if (Bh <= kh) Rh = Vh * Math.tan(Bh);
      else {
        const hh = (Bh - kh) / vh;
        Rh = Oh + (xh - Oh) * (1 + Zh) * hh / (1 + Zh * hh)
      }
      return 50 + Math.sign(hh) * Rh * 50 / xh
    }
    class th {
      constructor(hh, bh) {
        this.map = hh, this.visited = bh, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = bh ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const hh = this.map.getSnapshot().map;
        return !hh || hh.insideDungeon ? [] : hh.landmarks.filter((hh => hh.visited === this.visited)).map((hh => {
          var bh, Bh;
          return {
            id: `landmark:${hh.id}`,
            position: hh.position,
            icon: null !== (bh = hh.icon) && void 0 !== bh ? bh : "unknown",
            nameKey: null !== (Bh = hh.nameKey) && void 0 !== Bh ? Bh : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class fh {
      constructor(hh, bh, Bh, xh) {
        this.map = hh, this.kind = bh, this.position = Bh, this.alive = xh, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = bh, this.range = "enemy" === bh ? 48 : 64, this.limit = 12
      }
      mC(hh) {
        if ("enemy" !== this.kind || this.alive(hh.Lx)) return this.position(hh.Lx)
      }
      getPoints() {
        const hh = [];
        for (const xh of this.map.getEntities()) {
          if (xh.kind !== this.kind || "enemy" === this.kind && !this.alive(xh.compassEntityId)) continue;
          const Vh = this.position(xh.compassEntityId);
          var bh, Bh;
          if (Vh) hh.push({
            id: `${this.kind}:${xh.compassEntityId}`,
            Lx: xh.compassEntityId,
            kind: this.kind,
            icon: null !== (bh = xh.icon) && void 0 !== bh ? bh : xh.npcSkin ? `npc_${xh.npcSkin}` : this.kind,
            displayName: xh.displayName,
            position: Vh,
            nameKey: null !== (Bh = xh.nameKey) && void 0 !== Bh ? Bh : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return hh
      }
    }
    class Xh {
      constructor(hh) {
        this.map = hh, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const hh = this.map.getSnapshot().map;
        return !hh || hh.insideDungeon ? [] : hh.portals.map((hh => {
          var bh;
          return {
            id: "portal:" + hh.id,
            kind: "portal",
            position: hh.position,
            nameKey: null !== (bh = hh.nameKey) && void 0 !== bh ? bh : "skyblockGame:compassUnvisitedZone",
            icon: hh.visited ? "dungeons" === hh.destination ? "portal_orange" : "portal" : "unknown",
            colour: hh.colour
          }
        }))
      }
    }
    class Kh {
      constructor(hh) {
        this.target = hh, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const hh = this.target();
        return hh ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: hh.position,
          nameKey: hh.nameKey
        }] : []
      }
    }

    function mh(hh, bh, Bh) {
      return Wh.e.computeShortestRotation(Bh, (0, Wh.jb)([hh[0] - bh[0], 0, hh[2] - bh[2]]))
    }

    function wh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hh.position,
        Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mh(xh, bh, Bh);
      return {
        ...hh,
        position: xh,
        offset: Vh,
        distance: Math.hypot(xh[0] - bh[0], xh[1] - bh[1], xh[2] - bh[2])
      }
    }
    let lh;

    function Ch(hh, bh) {
      var Bh;
      return (null === (Bh = lh) || void 0 === Bh ? void 0 : Bh.locale) !== bh && (lh = {
        locale: bh,
        near: new Intl.NumberFormat(bh, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(bh, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (hh < 10 ? lh.near : lh.far).format(hh)
    }
    class ih {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(hh) {
        return this.providers.set(hh.id, hh), this.refreshAt = 0, () => {
          this.providers.get(hh.id) === hh && (this.providers.delete(hh.id), this.refreshAt = 0)
        }
      }
      frame(hh, bh, Bh) {
        if (Bh >= this.refreshAt) {
          this.refreshAt = Bh + 200, this.candidates = [];
          for (const bh of this.providers.values()) {
            if (!bh.enabled) continue;
            const Bh = bh.getPoints().map((bh => {
              const Bh = bh.position;
              return {
                point: bh,
                distance: Math.hypot(Bh[0] - hh[0], Bh[1] - hh[1], Bh[2] - hh[2])
              }
            })).filter((hh => hh.distance <= bh.range)).sort(((hh, bh) => hh.distance - bh.distance)).slice(0, bh.limit);
            for (const {
                point: hh
              }
              of Bh) this.candidates.push({
              provider: bh,
              point: hh
            })
          }
        }
        const xh = [];
        for (const {
            point: Vh,
            provider: kh
          }
          of this.candidates) {
          if (!kh.enabled) continue;
          const Bh = kh.mC ? kh.mC(Vh) : Vh.position;
          if (!Bh) continue;
          const Oh = mh(Bh, hh, bh);
          Math.abs(Oh) <= Th && xh.push(wh(Vh, hh, bh, Bh, Oh))
        }
        return xh
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Yh = Bh(4907),
      Qh = Bh(52);
    const Lh = [{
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
      ph = Lh.length;

    function dh(hh) {
      return hh >= ph ? 1 : hh + 1
    }
    const Ih = "skyblockQuests",
      Jh = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Sh = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function ah(hh) {
      let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Bh = Math.max(0, Math.floor(hh)),
        xh = Math.floor(Bh % 1e3 / 100),
        Vh = Math.floor(Bh / 1e3),
        kh = Vh % 60,
        Oh = Math.floor(Vh / 60),
        vh = Oh % 60,
        Zh = Math.floor(Oh / 60),
        Rh = hh => hh < 10 ? `0${hh}` : String(hh),
        nh = bh ? `.${xh}` : "";
      return Zh > 0 ? `${Zh}:${Rh(vh)}:${Rh(kh)}${nh}` : `${vh}:${Rh(kh)}${nh}`
    }
    const Nh = "skyblockDevQuests",
      gh = "none",
      Fh = {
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
      sh = "Compressed Messy Stone",
      qh = {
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
      zh = ["Stone", "Diorite", "Andesite", "Granite"],
      ch = new Set(zh),
      Dh = (Object.keys(qh), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const jh = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function eh(hh, bh) {
      const Bh = Math.floor(5 * hh / (2 * bh + 1));
      return Math.min(4, Math.max(0, Bh))
    }
    var Gh = Bh(747);
    var yh = Bh(13974);
    var Ph = Bh(65989),
      rh = Bh(4905),
      Uh = Bh(23),
      Ah = Bh(13667);
    const Mh = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Eh = 1e3;

    function uh(hh) {
      return Math.max(0, hh)
    }

    function hb(hh) {
      return 1 + .01 * uh(hh)
    }

    function bb(hh) {
      return 1 + .005 * uh(hh)
    }

    function Bb(hh) {
      return 1 + .005 * uh(hh)
    }

    function xb(hh) {
      return .01 * uh(hh)
    }

    function Vb(hh) {
      return 150 / (150 + uh(hh))
    }

    function kb(hh) {
      return 1 + .002 * uh(hh)
    }

    function Ob(hh) {
      return Math.round(10 * hh) / 10
    }

    function vb(hh, bh) {
      switch (hh) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Ob(100 * (bb(bh) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Ob(100 * (hb(bh) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Ob(100 * (Bb(bh) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Ob(100 * xb(bh))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Ob(100 * (1 - Vb(bh)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Ob(100 * (kb(bh) - 1))
          }
      }
    }

    function Zb(hh) {
      return "farming" === hh ? 200 : 100
    }

    function Rb(hh, bh) {
      if (!Number.isSafeInteger(hh) || hh < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Bh = Zb(bh),
        xh = hh => function(hh, bh) {
          return Zb(hh) * bh * (bh + 1) / 2
        }(bh, hh);
      let Vh = Math.min(Eh, Math.floor((Math.sqrt(8 * hh / Bh + 1) - 1) / 2));
      return Vh < Eh && xh(Vh + 1) <= hh ? Vh++ : xh(Vh) > hh && Vh--, {
        totalXp: hh,
        level: Vh,
        xpIntoLevel: hh - xh(Vh),
        xpForNextLevel: Vh === Eh ? null : Bh * (Vh + 1)
      }
    }
    const nb = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function ob(hh) {
      return nb.has(hh)
    }
    const Wb = new Set(Wh.eb);

    function Tb(hh) {
      return Wb.has(hh)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Hb = {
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
      tb = {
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
      fb = {
        ...tb,
        ...Object.fromEntries(Object.entries(Dh).map((hh => {
          let [bh, Bh] = hh;
          return [bh, 9 * tb[Bh]]
        })))
      },
      Xb = {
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
      Kb = {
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
    const mb = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      wb = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function lb(hh) {
      return `rgb(${wb[hh].join(", ")})`
    }

    function Cb(hh, bh, Bh) {
      if (!Bh) return hh(bh);
      const xh = {};
      for (const [Vh, kh] of Object.entries(Bh)) xh[Vh] = "string" === typeof kh ? kh : hh(kh.translationKey);
      return hh(bh, xh)
    }
    class ib {
      constructor(hh, bh) {
        this.now = hh, this.getJournal = bh, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(hh) {
        const bh = Yb(hh);
        if (bh) this.pending.push(hh);
        else {
          const bh = this.pending.findIndex(Yb);
          this.pending.splice(-1 === bh ? this.pending.length : bh, 0, hh)
        }
        return (null === this.current || null !== this.followUp && !bh) && (this.advance(), !0)
      }
      setHeld(hh) {
        return this.held = hh, !hh && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      pW() {
        const hh = this.getJournal(),
          bh = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === bh ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === bh || void 0 === bh ? void 0 : bh.kind) && hh && hh.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === bh || void 0 === bh ? void 0 : bh.kind)) {
          const hh = this.findFollowUp(this.current);
          if ("step" !== (null === hh || void 0 === hh ? void 0 : hh.kind) || hh.questId !== bh.questId || hh.step.id !== bh.step.id) return this.showFollowUp(hh, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(hh, bh, Bh) {
        var xh, Vh, kh, Oh;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, hh, Bh);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, hh);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, hh, bh);
        const {
          questCompletionKind: vh,
          questCompletionNameKey: Zh
        } = this.current, Rh = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, nh = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, oh = "step" === (null === (xh = this.followUp) || void 0 === xh ? void 0 : xh.kind) ? this.followUp : null, Wh = "explore" === (null === (Vh = this.followUp) || void 0 === Vh ? void 0 : Vh.kind);
        let Th;
        return Th = Wh ? hh("skyblockGame:questExploreTitle") : null !== oh ? "quest" === vh ? hh("skyblockGame:questNextQuestTitle", {
          quest: hh(oh.questNameKey)
        }) : hh("skyblockGame:questNextStepTitle") : hh("started" === vh ? "skyblockGame:questStartedTitle" : "quest" === vh ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? vh : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Th,
          name: Wh ? bh("skyblockGame:questExploreName") : null !== oh ? Cb(bh, oh.step.nameKey, oh.step.nameParams) : Cb(bh, Zh, Rh),
          description: Wh ? bh("skyblockGame:questExploreDescription") : null === oh ? null : Cb(bh, oh.step.descriptionKey, oh.step.descriptionParams),
          reward: null === this.followUp && nh > 0 ? bh("skyblockGame:questCoinRewardSuffix", {
            amount: nh.toLocaleString(Bh)
          }) : null,
          iconItem: null !== (kh = null === oh || void 0 === oh ? void 0 : oh.step.questIconItem) && void 0 !== kh ? kh : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== oh && (null === (Oh = this.getJournal()) || void 0 === Oh ? void 0 : Oh.trackedQuestId) === oh.questId ? oh.step.nameKey : null
        }
      }
      getSkillLevelView(hh, bh, Bh) {
        let {
          skill: xh,
          beforeLevel: Vh,
          level: kh
        } = hh;
        const Oh = vb(xh, Vh),
          vh = vb(xh, kh);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: bh(`skyblockGame:${xh}`),
          name: bh("skyblockGame:skillLevelUp", {
            to: kh.toLocaleString(Bh)
          }),
          description: Oh.percent === vh.percent ? null : bh(`${vh.translationKey}Change`, {
            before: Oh.percent.toLocaleString(Bh),
            after: vh.percent.toLocaleString(Bh)
          }),
          reward: null,
          iconItem: mb[xh],
          accent: lb(xh),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(hh, bh) {
        let {
          landmarkNameKey: Bh
        } = hh;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: bh("skyblockGame:landmarkDiscovered"),
          name: bh(Bh),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(hh, bh, Bh) {
        let {
          titleKey: xh,
          textKey: Vh,
          params: kh = {},
          nameKeys: Oh = {},
          iconItem: vh = null
        } = hh;
        const Zh = {
          ...kh
        };
        for (const [Rh, nh] of Object.entries(Oh)) Zh[Rh] = bh(nh);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: bh(xh),
          name: Bh(Vh, Zh),
          description: null,
          reward: null,
          iconItem: vh,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var hh;
        if (null !== this.followUp) return 5600;
        switch (null === (hh = this.current) || void 0 === hh ? void 0 : hh.questCompletionKind) {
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
      showFollowUp(hh, bh) {
        null === hh || this.held ? this.advance() : (this.followUp = hh, this.token++, this.shownAt = this.now(), this.expiresAt = null !== bh && void 0 !== bh ? bh : this.shownAt + this.durationMs())
      }
      findFollowUp(hh) {
        var bh;
        const Bh = this.getJournal();
        if (!Bh || this.hasPendingQuestPopup() || Yb(hh)) return null;
        const xh = "started" === hh.questCompletionKind ? Bh.active.some((bh => bh.id === hh.questCompletionQuestId)) : "quest" === hh.questCompletionKind ? Bh.completed.some((bh => bh.id === hh.questCompletionQuestId)) : [...Bh.active, ...Bh.completed].some((bh => bh.id === hh.questCompletionQuestId && bh.subquests.some((bh => bh.id === hh.questCompletionStepId && "completed" === bh.status))));
        if (!xh) return null;
        if ("quest" === hh.questCompletionKind && 0 === Bh.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Vh = Bh.active.find((hh => hh.id === Bh.trackedQuestId)),
          kh = null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.subquests.find((hh => "ready" === hh.status))) && void 0 !== bh ? bh : null === Vh || void 0 === Vh ? void 0 : Vh.subquests.find((hh => "active" === hh.status));
        return kh ? {
          kind: "step",
          questId: Vh.id,
          questNameKey: Vh.nameKey,
          step: kh
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((hh => !Yb(hh)))
      }
      advance() {
        var hh;
        this.current = this.held ? null : null !== (hh = this.pending.shift()) && void 0 !== hh ? hh : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Yb(hh) {
      return Qb(hh.questCompletionKind)
    }

    function Qb(hh) {
      return "skillLevel" === hh || "landmark" === hh || "npcNote" === hh
    }
    var Lb = Bh(66420),
      pb = Bh(66473);
    const db = "undefined" !== typeof window && "changed" === new URLSearchParams(window.location.search).get("skyNavWrites");
    class Ib {
      constructor(hh, bh) {
        this.element = hh, this.changedOnly = bh, this.written = new Map
      }
      repeats(hh, bh) {
        return !!this.changedOnly && (this.written.get(hh) === bh || (this.written.set(hh, bh), !1))
      }
      style(hh, bh) {
        this.repeats(hh, bh) || (this.element.style[hh] = bh)
      }
      variable(hh, bh) {
        this.repeats(hh, bh) || this.element.style.setProperty(hh, bh)
      }
      toggleClass(hh, bh) {
        this.repeats(hh, bh) || this.element.classList.toggle(hh, bh)
      }
      hidden(hh) {
        this.repeats("hidden", hh) || this.element.hidden === hh || (this.element.hidden = hh)
      }
      text(hh) {
        this.repeats("text", hh) || this.element.textContent === hh || (this.element.textContent = hh)
      }
      title(hh) {
        this.repeats("title", hh) || this.element.title === hh || (this.element.title = hh)
      }
    }
    var Jb = Bh(66198),
      Sb = Bh(4618);
    const ab = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Nb(hh) {
      const bh = new Sb.l(hh);
      return {
        radius: 45,
        squareness: 3,
        wobbles: ab.map((hh => {
          let {
            lobes: Bh,
            amount: xh
          } = hh;
          return {
            lobes: Bh[Math.floor(bh.next() * Bh.length)],
            amount: xh[0] + bh.next() * (xh[1] - xh[0]),
            phase: 2 * bh.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function gb(hh) {
      let {
        radius: bh,
        squareness: Bh,
        wobbles: xh,
        samples: Vh
      } = hh;
      const kh = [];
      for (let Oh = 0; Oh < Vh; Oh++) {
        const hh = 2 * Math.PI * Oh / Vh,
          vh = Math.cos(hh),
          Zh = Math.sin(hh),
          Rh = bh * (Math.abs(vh) ** Bh + Math.abs(Zh) ** Bh) ** (-1 / Bh) * xh.reduce(((bh, Bh) => {
            let {
              lobes: xh,
              amount: Vh,
              phase: kh
            } = Bh;
            return bh + Vh * Math.sin(xh * hh + kh)
          }), 1);
        kh.push(`${(50+Rh*vh).toFixed(2)} ${(50+Rh*Zh).toFixed(2)}`)
      }
      return `M${kh.join("L")}Z`
    }
    var Fb = Bh(3689);
    const sb = `${Bh(7145).C}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class qb {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : db;
        this.changedOnly = hh, this.compassSpacing = 1, this.compassSize = {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.UH = !1, this.mountCompass = hh => {
          var bh;
          if (null === (bh = this.stopLayout) || void 0 === bh || bh.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !hh || this.UH) return;
          const Bh = hh.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: this.part(hh),
            track: Bh,
            label: this.part(hh.querySelector(".SkyblockCompassLabel"))
          }, Bh.replaceChildren();
          for (let Vh = 0; Vh < 4; Vh++) {
            const hh = document.createElement("span");
            hh.className = "SkyblockCompassCardinal", Bh.appendChild(hh), this.cardinals.push(this.part(hh))
          }
          const xh = (0, Jb.e)(sb, [hh], this.layout);
          this.stopLayout = () => {
            xh(), Bh.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = hh => {
          var bh;
          if (null === (bh = this.stopTerrain) || void 0 === bh || bh.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, hh && !this.UH && (this.terrain = this.part(hh), this.changedOnly)) {
            const bh = new ResizeObserver((() => {
              this.terrainShown = hh.offsetWidth > 0, this.render(this.frame)
            }));
            bh.observe(hh), this.stopTerrain = () => {
              bh.disconnect()
            }
          }
          this.render(this.frame)
        }, this.mountMinimapSearchArea = hh => {
          this.mountSearchArea("minimap", hh)
        }, this.mountMapSearchArea = hh => {
          this.mountSearchArea("map", hh)
        }, this.mountPlayer = hh => {
          this.player = hh && !this.UH ? this.part(hh) : null, this.render(this.frame)
        }, this.mountWaypoint = hh => {
          var bh, Bh;
          if (null === (bh = this.stopWaypoint) || void 0 === bh || bh.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !hh || this.UH) return;
          const xh = hh.querySelector(".SkyblockQuestWaypointMarker");
          xh.replaceChildren((0, pb.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: this.part(hh),
            marker: this.part(xh),
            clip: this.part(hh.querySelector(".SkyblockQuestWaypointTextClip")),
            text: this.part(hh.querySelector(".SkyblockQuestWaypointText")),
            label: this.part(hh.querySelector(".SkyblockQuestWaypointLabel")),
            distance: this.part(hh.querySelector(".SkyblockQuestWaypointDistance")),
            hint: this.part(hh.querySelector(".SkyblockQuestWaypointHint"))
          };
          const Vh = () => {
              this.waypointMarkerSize = {
                width: xh.offsetWidth,
                height: xh.offsetHeight
              }, this.waypointInset = {
                x: xh.offsetWidth / 2 + 8,
                top: xh.offsetHeight + 8,
                bottom: 8
              }
            },
            kh = new ResizeObserver((() => {
              Vh(), this.render(this.frame)
            }));
          kh.observe(xh, {
            box: "border-box"
          });
          const Oh = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Oh), null === (Bh = window.visualViewport) || void 0 === Bh || Bh.addEventListener("resize", Oh), this.stopWaypoint = () => {
            var hh;
            kh.disconnect(), window.removeEventListener("resize", Oh), null === (hh = window.visualViewport) || void 0 === hh || hh.removeEventListener("resize", Oh)
          }, Oh(), Vh(), this.render(this.frame)
        }, this.mountWaypointOrigin = hh => {
          var bh;
          if (null === (bh = this.stopWaypointOrigin) || void 0 === bh || bh.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = hh && !this.UH ? Number(hh.dataset.notificationToken) : null, hh && !this.UH && !(0, Fb.d)()) {
            const bh = {
              nameKey: hh.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = bh;
            const Bh = () => {
                const Bh = hh.getBoundingClientRect();
                bh.x = (Bh.left + Bh.width / 2) / window.innerWidth * 100, bh.y = (Bh.top + Bh.height / 2) / window.innerHeight * 100
              },
              xh = new ResizeObserver(Bh);
            xh.observe(hh.parentElement), xh.observe(hh), window.addEventListener("resize", Bh), this.stopWaypointOrigin = () => {
              xh.disconnect(), window.removeEventListener("resize", Bh)
            }, Bh()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const hh = this.compass.root.element,
            bh = getComputedStyle(hh),
            Bh = getComputedStyle(document.documentElement),
            xh = parseFloat(Bh.fontSize),
            Vh = parseFloat(bh.getPropertyValue("--compass-icon-size")) * xh,
            kh = "1" === bh.getPropertyValue("--compass-fit-top").trim(),
            Oh = kh ? 1 : 8,
            vh = Array.from(document.querySelectorAll(sb), (hh => {
              var bh;
              return (null !== (bh = hh.querySelector(".MiddleTextTop")) && void 0 !== bh ? bh : hh).getBoundingClientRect()
            })).filter((hh => hh.width > 0 && hh.height > 0));
          let Zh = (parseFloat(Bh.getPropertyValue("--notchTop")) || 0) + Oh,
            Rh = "";
          if (kh) {
            const bh = window.innerWidth / 2,
              Bh = hh.getBoundingClientRect().height,
              kh = [Zh, ...vh.map((hh => Math.max(Zh, hh.bottom + Oh)))].sort(((hh, bh) => hh - bh));
            for (const hh of kh) {
              let kh = bh - 8;
              for (const xh of vh) xh.bottom + Oh <= hh || xh.top >= hh + Bh + Oh || (kh = Math.min(kh, xh.right <= bh ? bh - xh.right - 8 : xh.left - bh - 8));
              const nh = 2 * kh - Vh;
              if (nh >= 16 * xh) {
                Rh = `${nh}px`, Zh = hh;
                break
              }
            }
          }
          hh.style.maxWidth !== Rh && (hh.style.maxWidth = Rh);
          const nh = hh.getBoundingClientRect(),
            oh = this.compassSize.trackHalfWidth;
          if (nh.width > 0) {
            const hh = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: hh.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Vh / hh.width
          }
          if (!Rh)
            for (const Wh of vh) Wh.right > nh.left - 8 && Wh.left < nh.right + 8 && (Zh = Math.max(Zh, Wh.bottom + Oh));
          hh.style.top = `${Zh}px`, this.compassSize.trackHalfWidth !== oh && this.render(this.frame)
        }
      }
      part(hh) {
        return new Ib(hh, this.changedOnly)
      }
      mountSearchArea(hh, bh) {
        this.searchAreas[hh] = bh && !this.UH ? this.part(bh) : null, this.render(this.frame)
      }
      render(hh) {
        if (this.UH) return;
        if (this.frame = hh, this.compass && (this.compass.root.hidden(!hh), hh)) {
          const bh = this.compassSize.trackHalfWidth / 50;
          hh.compass.cardinals.forEach(((hh, Bh) => {
            const xh = this.cardinals[Bh];
            xh.text(hh.name), xh.hidden(hh.hidden), hh.hidden || xh.style("translate", hh.left * bh + "px")
          }));
          const Bh = ++this.compassFrames;
          hh.compass.markers.forEach(((xh, Vh) => {
            var kh;
            let Oh = this.markers.get(xh.id);
            if (!Oh) {
              const hh = document.createElement("span");
              hh.className = "SkyblockCompassMarker", Oh = {
                part: this.part(hh),
                icon: "",
                seen: Bh
              }, this.markers.set(xh.id, Oh), this.compass.track.appendChild(hh)
            }
            Oh.seen = Bh;
            const {
              part: vh
            } = Oh;
            Oh.icon !== xh.icon && (Oh.icon = xh.icon, vh.element.dataset.icon = xh.icon, vh.element.replaceChildren((0, pb.e)(xh.icon))), vh.style("color", null !== (kh = xh.colour) && void 0 !== kh ? kh : ""), vh.style("translate", xh.left * bh + "px"), vh.style("zIndex", String(hh.compass.markers.length - Vh)), vh.title(xh.name)
          }));
          for (const [hh, xh] of this.markers) xh.seen !== Bh && (xh.part.element.remove(), this.markers.delete(hh));
          this.compass.label.text(hh.compass.label)
        }
        this.terrain && (this.terrain.hidden(!(null !== hh && void 0 !== hh && hh.player)), null !== hh && void 0 !== hh && hh.player && this.terrainShown && (this.terrain.style("transform", (0, kh.h)(hh.player)), this.terrain.variable("--minimap-icon-rotation", -hh.player.rotation + "rad")));
        const bh = null === hh || void 0 === hh ? void 0 : hh.searchArea;
        for (const Bh of [this.terrainShown ? this.searchAreas.minimap : null, this.searchAreas.map])
          if (Bh && (Bh.hidden(!bh), bh)) {
            this.searchAreaPath.seed !== bh.shapeSeed && (this.searchAreaPath = {
              seed: bh.shapeSeed,
              d: gb(Nb(bh.shapeSeed))
            });
            const {
              element: hh
            } = Bh;
            if (hh.dataset.shapeSeed !== bh.shapeSeed) {
              hh.dataset.shapeSeed = bh.shapeSeed;
              for (const bh of hh.querySelectorAll("path")) bh.setAttribute("d", this.searchAreaPath.d)
            }
            Bh.style("left", `${bh.left}%`), Bh.style("top", `${bh.top}%`), Bh.style("width", `${bh.width}%`), Bh.style("height", `${bh.height}%`)
          } if (this.player && (this.player.hidden(!(null !== hh && void 0 !== hh && hh.player) || hh.player.hidden), null !== hh && void 0 !== hh && hh.player && (this.player.style("left", `${hh.player.left}%`), this.player.style("top", `${hh.player.top}%`), this.player.variable("--map-player-rotation", -hh.player.rotation + "rad"))), this.waypoint) {
          const {
            root: bh,
            marker: Bh,
            clip: xh,
            text: Vh,
            label: kh,
            distance: Oh,
            hint: vh
          } = this.waypoint, Zh = !(null !== hh && void 0 !== hh && hh.waypoint) || null !== hh.waypoint.popupToken && hh.waypoint.popupToken !== this.waypointOriginToken;
          bh.hidden(Zh);
          let Rh = 1;
          const nh = this.waypointLaunch;
          if (!Zh && nh && hh.waypoint.nameKey === nh.nameKey) {
            const hh = performance.now();
            nh.startedAt ??= hh, Rh = Math.min(1, Math.max(0, (hh - nh.startedAt - 450) / 1e3)), Bh.style("opacity", String(Math.min(1, (hh - nh.startedAt) / 150))), 1 === Rh && (this.waypointLaunch = null)
          } else Bh.style("opacity", ""), nh && null !== nh.startedAt && (this.waypointLaunch = null);
          if (bh.toggleClass("Launching", Rh < 1), null !== hh && void 0 !== hh && hh.waypoint) {
            const bh = this.waypointInset,
              Zh = "quest_talk" === hh.waypoint.markerIcon ? function(hh, bh, Bh) {
                if (!hh.text || null === hh.blockHeight || 0 === hh.nearness) return hh;
                const xh = hh.blockHeight / 100 * Bh.height,
                  Vh = -hh.nearness * (zb * xh + bh.width / 2),
                  kh = hh.nearness * (cb * xh + bh.height / 2);
                return {
                  ...hh,
                  text: {
                    x: hh.text.x + Vh / Bh.width * 100,
                    y: hh.text.y + kh / Bh.height * 100
                  }
                }
              }(hh.waypoint, this.waypointMarkerSize, this.viewport) : hh.waypoint,
              oh = (0, Lb.d)(Zh, bh, this.viewport),
              Wh = Rh * Rh * (3 - 2 * Rh),
              Th = Rh < 1 ? nh.x + (oh.x - nh.x) * Wh : oh.x,
              Hh = Rh < 1 ? nh.y + (oh.y - nh.y) * Wh : oh.y;
            Bh.style("translate", `${Th}vw ${Hh}vh`), xh.style("clipPath", `inset(${bh.top}px ${bh.x}px ${bh.bottom}px)`), Vh.hidden(Rh < 1 || !hh.waypoint.text), Vh.style("opacity", String(1 - hh.waypoint.nearness)), hh.waypoint.text && Vh.style("translate", `${hh.waypoint.text.x}vw ${hh.waypoint.text.y}vh`), kh.text(hh.waypoint.name), this.markerIcon !== hh.waypoint.markerIcon && (this.markerIcon = hh.waypoint.markerIcon, Bh.element.replaceChildren((0, pb.e)(this.markerIcon))), Oh.text(hh.waypoint.distance), vh.hidden(null === hh.waypoint.hint), null !== hh.waypoint.hint && vh.text(hh.waypoint.hint)
          }
        }
      }
      dispose() {
        var hh, bh, Bh;
        this.mountWaypointOrigin(null), this.render(null), null === (hh = this.stopLayout) || void 0 === hh || hh.call(this), this.stopLayout = null, null === (bh = this.stopWaypoint) || void 0 === bh || bh.call(this), this.stopWaypoint = null, this.compass = null, null === (Bh = this.stopTerrain) || void 0 === Bh || Bh.call(this), this.stopTerrain = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.UH = !0
      }
    }
    const zb = .55,
      cb = .6;
    var Db = Bh(66642);
    const jb = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class eb {
      constructor(hh, bh, Bh, xh) {
        this.map = hh, this.quests = bh, this.compass = Bh, this.display = new qb, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.UH = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
          metres: new Map,
          tenths: new Map
        }, this.translate = xh
      }
      setTranslator(hh, bh) {
        this.translate = hh, this.locale = bh, this.metresFormat = new Intl.NumberFormat(bh), this.texts.clear(), this.distanceTexts.metres.clear(), this.distanceTexts.tenths.clear()
      }
      translateCached(hh) {
        let bh = this.texts.get(hh);
        return void 0 === bh && (bh = this.translate(hh), this.texts.set(hh, bh)), bh
      }
      distanceText(hh, bh) {
        const Bh = this.distanceTexts[bh],
          xh = Math.round("tenths" === bh ? 10 * hh : hh);
        let Vh = Bh.get(xh);
        if (void 0 === Vh) {
          Bh.size >= 500 && Bh.clear();
          const kh = "tenths" === bh ? Ch(hh, this.locale) : this.metresFormat.format(xh);
          Vh = this.translate("skyblockGame:waypointDistance", {
            distance: kh
          }), Bh.set(xh, Vh)
        }
        return Vh
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(hh, bh, Bh) {
        if (this.UH) return;
        if (!hh) return this.snapshot = null, void this.display.render(null);
        const xh = this.map.getSnapshot().map,
          Vh = Bh.cameraHeading,
          Oh = function(hh) {
            const bh = hh.trackHalfWidth;
            if (bh <= 0) return null;
            const Bh = hh.screenHalfWidth / (hh.tanHalfFovX * Math.max(.5, Math.cos(hh.pitch))),
              xh = Math.min(Math.atan(.6 * bh / Bh), .75 * Th),
              Vh = Bh * Math.tan(xh),
              kh = Th - xh;
            return {
              half: bh,
              pixelsPerTan: Bh,
              knee: xh,
              kneeDistance: Vh,
              span: kh,
              bend: Math.max(0, Bh * kh / (Math.cos(xh) ** 2 * (bh - Vh)) - 1)
            }
          }({
            ...this.display.compassSize,
            tanHalfFovX: Bh.tanHalfFovX,
            pitch: Bh.cameraPitch
          }),
          vh = [];
        if (xh)
          for (const kh of this.compass.frame(hh, Vh, bh)) {
            const hh = Hh(kh.offset, Oh);
            null !== hh && vh.push({
              ...kh,
              left: hh
            })
          }
        const Zh = function(hh, bh) {
            const Bh = [],
              xh = hh => "quest" === hh.kind ? hh.distance - 1 : hh.distance,
              Vh = [...hh].sort(((hh, bh) => xh(hh) - xh(bh) || hh.id.localeCompare(bh.id)));
            for (const kh of Vh) {
              let hh = !1;
              if ("quest" !== kh.kind)
                for (const xh of Bh)
                  if (Math.abs(xh.left - kh.left) < bh) {
                    hh = !0;
                    break
                  } hh || Bh.push(kh)
            }
            return Bh
          }(vh, this.display.compassSpacing),
          Rh = function(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Bh = null;
            for (const xh of hh) Math.abs(xh.offset) <= bh && (!Bh || xh.distance < Bh.distance || xh.distance === Bh.distance && Math.abs(xh.offset) < Math.abs(Bh.offset)) && (Bh = xh);
            return Bh
          }(Zh),
          nh = hh => {
            var bh;
            return null !== (bh = hh.displayName) && void 0 !== bh ? bh : this.translateCached(hh.nameKey)
          },
          oh = {
            compass: {
              markers: Zh.map((hh => ({
                id: hh.id,
                icon: hh.icon,
                colour: hh.colour,
                name: nh(hh),
                left: hh.left
              }))),
              cardinals: Db.c.map((hh => {
                let {
                  name: bh,
                  bearing: Bh
                } = hh;
                const xh = Hh(Wh.e.computeShortestRotation(Vh, Bh), Oh);
                return {
                  name: bh,
                  left: null !== xh && void 0 !== xh ? xh : 0,
                  hidden: null === xh
                }
              })),
              label: Rh ? `${nh(Rh)} \xb7 ${this.distanceText(Rh.distance,Rh.distance<10?"tenths":"metres")}` : ""
            },
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== xh && void 0 !== xh && xh.background) {
          const bh = hh[0] - xh.mapOrigin[0],
            Bh = hh[2] - xh.mapOrigin[2],
            [Oh, vh] = (0, kh.c)(bh, Bh, xh.background.bounds);
          oh.player = {
            left: Oh,
            top: vh,
            hidden: Oh < 0 || vh < 0 || Oh > 100 || vh > 100,
            rotation: (0, kh.d)(Vh)
          }
        }
        const {
          waypoint: th
        } = this.quests.getSnapshot();
        if ("search" === (null === th || void 0 === th ? void 0 : th.questMarkerIcon) && null !== xh && void 0 !== xh && xh.background) {
          const {
            bounds: hh
          } = xh.background, [bh, Bh] = (0, kh.c)(th.position[0] - xh.mapOrigin[0], th.position[2] - xh.mapOrigin[2], hh);
          oh.searchArea = {
            left: bh,
            top: Bh,
            width: 6400 / (hh.mapMaxX - hh.mapMinX),
            height: 6400 / (hh.mapMaxZ - hh.mapMinZ),
            shapeSeed: th.nameKey
          }
        }
        const fh = this.quests.getNotificationSnapshot(),
          Xh = "completion" === (null === fh || void 0 === fh ? void 0 : fh.phase) && !Qb(fh.kind);
        if (th && !Xh) {
          const {
            position: bh
          } = th, xh = Math.hypot(bh[0] - hh[0], bh[1] - hh[1], bh[2] - hh[2]), Vh = "talk" === th.questMarkerIcon ? Math.min(1, Math.max(0, (10 - xh) / 5)) : 0, kh = Bh.projectWorldPosToViewport(bh), Oh = Vh > 0 && kh ? Bh.projectWorldPosToViewport([bh[0], bh[1] - 1, bh[2]]) : null, {
            x: vh,
            y: Zh
          } = null !== kh && void 0 !== kh ? kh : Bh.projectWorldPosToScreenPos(bh);
          oh.waypoint = {
            x: vh,
            y: Zh,
            text: kh,
            nearness: Vh * Vh * (3 - 2 * Vh),
            blockHeight: kh && Oh ? Oh.y - kh.y : null,
            name: this.translateCached(th.nameKey),
            nameKey: th.nameKey,
            markerIcon: th.questMarkerIcon ? jb[th.questMarkerIcon] : "quest",
            popupToken: (null === fh || void 0 === fh ? void 0 : fh.waypointNameKey) === th.nameKey ? fh.token : null,
            distance: this.distanceText(xh, "metres"),
            hint: "search" === th.questMarkerIcon && Math.hypot(bh[0] - hh[0], bh[2] - hh[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = oh, this.display.render(oh)
      }
      dispose() {
        this.UH = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Gb = "skyblockSkillsView";
    class yb extends Rh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Bh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hh => hh,
          xh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Vh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hh => hh;
        super(hh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = bh, this.translate = Bh, this.locale = xh, this.itemName = Vh, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = hh => {
          this.selected = hh, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(hh, bh, Bh) {
        this.translate = hh, bh !== this.locale && (this.numberFormat = new Intl.NumberFormat(bh)), this.locale = bh, this.itemName = Bh, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(hh) {
        let bh = this.skillText.get(hh);
        return bh || (bh = {
          label: this.translate(`skyblockGame:${hh}`),
          description: this.translate(`skyblockGame:${hh}Description`)
        }, this.skillText.set(hh, bh)), bh
      }
      sources(hh) {
        if ("mining" === hh || "fishing" === hh) return this.buildSources(hh);
        let bh = this.sourceText.get(hh);
        return bh || (bh = this.buildSources(hh), this.sourceText.set(hh, bh)), bh
      }
      buildSources(hh) {
        const bh = this.translate;
        return "exploration" === hh ? [bh("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), bh("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === hh ? [bh("skyblockGame:logSource", {
          xp: this.number(Hb["Maple Log"])
        })] : "combat" === hh ? [bh("skyblockGame:creatureKillSource"), bh("skyblockGame:noEnvironmentalXp")] : "farming" === hh ? [bh("skyblockGame:cropSource", {
          xp: this.number(Xb["Wheat|FreshlyGrown"])
        }), bh("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), bh("skyblockGame:noYoungCropXp")] : Object.entries("mining" === hh ? fb : Kb).map((hh => {
          let [Bh, xh] = hh;
          return bh("skyblockGame:itemXpSource", {
            item: this.itemName(Bh),
            xp: this.number(xh)
          })
        }))
      }
      number(hh) {
        return this.numberFormat.format(hh)
      }
      benefit(hh, bh) {
        const Bh = vb(hh, bh);
        return this.translate(Bh.translationKey, {
          bonus: this.number(Bh.percent)
        })
      }
      QW(hh) {
        if (!this.UH) {
          if ("snapshot" === hh.kind) this.progress = hh.progress, this.pending.clear(), this.recent = null;
          else if ("award" === hh.kind && this.progress) {
            const {
              award: bh
            } = hh;
            this.progress = {
              ...this.progress,
              [bh.skill]: bh.after
            };
            for (const [hh, xh] of this.pending) xh.skill === bh.skill && this.pending.delete(hh);
            const Bh = bh.after.level > bh.before.level;
            this.recordGain(bh.skill, bh.amount, Bh ? ++this.nextLevelUpToken : null), Bh && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: bh.skill,
              beforeLevel: bh.before.level,
              level: bh.after.level
            })
          } else {
            if ("rejectBlock" === hh.kind) return void this.rejectBlock(hh.position);
            if ("open" === hh.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(hh, bh, Bh) {
        if (!this.progress || this.UH || Bh) return;
        const xh = function(hh, bh) {
          const Bh = hh.split("|")[0];
          return "Air" === bh || bh === `Barkless ${hh}` ? Object.hasOwn(Hb, Bh) ? {
            skill: "foraging",
            amount: Hb[Bh]
          } : "Air" !== bh ? null : Object.hasOwn(fb, hh) ? {
            skill: "mining",
            amount: fb[hh]
          } : ob(hh) ? {
            skill: "farming",
            amount: 10
          } : Tb(hh) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Xb, hh) ? {
            skill: "farming",
            amount: Xb[hh]
          } : Object.hasOwn(qh, hh) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(bh, "Air");
        if (!xh) return;
        const Vh = hh.join(",");
        if (this.pending.has(Vh)) return;
        const kh = this.predictedProgress(xh.skill).totalXp + xh.amount;
        Number.isSafeInteger(kh) && (this.pending.set(Vh, {
          ...xh,
          expires: this.now() + 2e3
        }), this.recordGain(xh.skill, 0), this.emit())
      }
      rejectBlock(hh) {
        this.pending.delete(hh.join(",")) && this.emit()
      }
      pW() {
        if (this.UH) return;
        let hh = !1;
        for (const [bh, Bh] of this.pending) Bh.expires <= this.now() && (this.pending.delete(bh), hh = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, hh = !0), hh && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(hh, bh) {
        var Bh, xh;
        let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const kh = (null === (Bh = this.recent) || void 0 === Bh ? void 0 : Bh.skill) === hh && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Oh = (null === (xh = this.recent) || void 0 === xh ? void 0 : xh.skill) === hh && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: hh,
          confirmed: kh + bh,
          expires: this.now() + 3e3,
          levelUpToken: null !== Vh && void 0 !== Vh ? Vh : Oh
        }
      }
      pendingXp(hh) {
        let bh = 0;
        for (const Bh of this.pending.values()) Bh.skill === hh && (bh += Bh.amount);
        return bh
      }
      predictedProgress(hh) {
        const bh = this.progress[hh],
          Bh = this.pendingXp(hh);
        return Bh ? Rb(bh.totalXp + Bh, hh) : bh
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var hh, bh, Bh;
        const xh = this.progress ? Mh.map((hh => {
            const bh = this.predictedProgress(hh);
            return {
              ...this.text(hh),
              icon: mb[hh],
              benefit: this.benefit(hh, bh.level),
              sources: this.sources(hh),
              id: hh,
              selected: hh === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(bh.level)
              }),
              xp: null === bh.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(bh.xpIntoLevel),
                target: this.number(bh.xpForNextLevel)
              }),
              percent: null === bh.xpForNextLevel ? 100 : Math.min(100, bh.xpIntoLevel / bh.xpForNextLevel * 100)
            }
          })) : [],
          Vh = xh.find((hh => {
            var bh;
            return hh.id === (null === (bh = this.recent) || void 0 === bh ? void 0 : bh.skill)
          })),
          kh = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: xh,
          detail: null !== (hh = xh.find((hh => hh.selected))) && void 0 !== hh ? hh : null,
          overallLevel: this.progress ? Mh.reduce(((hh, bh) => hh + this.predictedProgress(bh).level), 0) : null,
          hud: Vh && kh > 0 ? {
            skill: Vh,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(kh)
            }),
            levelUpToken: null !== (bh = null === (Bh = this.recent) || void 0 === Bh ? void 0 : Bh.levelUpToken) && void 0 !== bh ? bh : null,
            colour: lb(Vh.id)
          } : null
        }
      }
    }
    const Pb = Math.max(1600, 600, 950) + 400,
      rb = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Ub = "skyblockQuestsView",
      Ab = "skyblockQuestNotificationView";
    class Mb extends Rh {
      constructor(hh, bh, Bh) {
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          vh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(hh, Vh, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = bh, this.translate = Bh, this.now = kh, this.locale = Oh, this.publishNotification = vh, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var hh, bh;
          this.selected = null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.trackedQuestId) && void 0 !== hh ? hh : null, this.show()
        }, this.select = hh => {
          this.selected = hh, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const hh = this.snapshot.detail;
          !this.UH && null !== hh && void 0 !== hh && hh.canTrack && (this.trackReplyDeadline = this.now() + xh.d, this.requestTracking(hh.id), this.emit())
        }, this.viewDialogue = () => {
          const hh = this.snapshot.detail;
          var bh;
          hh && (null === (bh = this.onViewDialogue) || void 0 === bh || bh.call(this, hh.id))
        }, this.notifications = new ib(kh, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var hh, bh;
        return null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.trackedQuestId) && void 0 !== hh ? hh : null
      }
      notify(hh) {
        !this.UH && this.notifications.enqueue(hh) && this.emitNotification()
      }
      setNotificationsHeld(hh) {
        (this.notifications.setHeld(hh) || hh) && this.emitNotification()
      }
      pW() {
        var hh, bh;
        if (this.UH) return;
        this.notifications.pW() && this.emitNotification();
        let Bh = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Bh = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Bh = !0);
        const xh = Eb(this.authoritative);
        null !== xh && void 0 !== xh && null !== (hh = xh.questClock) && void 0 !== hh && hh.running && this.clockText(xh) !== (null === (bh = this.snapshot.tracked) || void 0 === bh ? void 0 : bh.clock) && (Bh = !0), Bh && this.emit()
      }
      setTranslator(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = hh, this.locale = bh, this.emitNotification(), this.emit()
      }
      QW(hh) {
        if (!this.UH)
          if ("completion" === hh.kind) this.notify(hh.questCompletion);
          else if ("landmark" === hh.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: hh.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === hh.kind) {
          var bh, Bh, xh;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: hh.npcNoteTitleKey,
            textKey: hh.npcNoteTextKey,
            params: null !== (bh = hh.npcNoteParams) && void 0 !== bh ? bh : {},
            nameKeys: null !== (Bh = hh.npcNoteNameKeys) && void 0 !== Bh ? Bh : {},
            iconItem: null !== (xh = hh.npcNoteIconItem) && void 0 !== xh ? xh : null
          })
        } else if ("open" === hh.kind) this.show();
        else if ("guidance" === hh.kind) this.waypoint = hh.waypoint, this.compassTarget = hh.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === hh.kind) {
          this.authoritative = hh.snapshot, this.notifications.pW() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const bh = this.trackedStepPulse;
          this.updateTrackedStepPulse(hh.snapshot), this.emit(), this.trackedStepPulse > bh && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.UH || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var hh;
        return null !== (hh = this.translateWithIcons) && void 0 !== hh ? hh : this.translate
      }
      clockText(hh) {
        const bh = hh.questClock;
        if (!bh) return null;
        const Bh = bh.elapsedMs + (bh.running ? this.now() - this.receivedAt : 0);
        return void 0 === bh.countdownFromMs ? ah(Bh, !1) : ah(1e3 * Math.ceil(Math.max(0, bh.countdownFromMs - Bh) / 1e3), !1)
      }
      updateTrackedStepPulse(hh) {
        var bh, Bh, xh;
        const Vh = Eb(hh);
        if (!Vh) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const kh = hh => Vh.subquests.filter((bh => hh(bh.status))).map((hh => hh.id)),
          Oh = kh((hh => "completed" === hh || "skipped" === hh)),
          vh = kh((hh => "locked" !== hh)),
          Zh = (null === (bh = this.trackedSteps) || void 0 === bh ? void 0 : bh.questId) === Vh.id && Vh.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Zh) {
          const hh = Oh.filter((hh => !Zh.finished.has(hh))),
            bh = kh((hh => "active" === hh || "ready" === hh)).filter((hh => !Zh.unlocked.has(hh)));
          hh.length > 0 && this.trackedStepPulse++, (hh.length > 0 || bh.length > 0) && (this.trackedChange = {
            finished: new Set(hh),
            unlocked: new Set(bh),
            expiresAt: this.now() + Pb
          })
        } else {
          var Rh;
          this.trackedStepPulse = (null === (Rh = this.trackedSteps) || void 0 === Rh ? void 0 : Rh.questId) === Vh.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Vh.id,
          progress: Vh.progress,
          finished: new Set([...null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.finished) && void 0 !== Bh ? Bh : [], ...Oh]),
          unlocked: new Set([...null !== (xh = null === Zh || void 0 === Zh ? void 0 : Zh.unlocked) && void 0 !== xh ? xh : [], ...vh])
        }
      }
      entry(hh, bh) {
        var Bh, xh;
        const Vh = hh.id === (null === (Bh = this.authoritative) || void 0 === Bh ? void 0 : Bh.trackedQuestId),
          kh = null !== this.trackReplyDeadline,
          Oh = this.questTextTranslator(),
          vh = hh.subquests.map((bh => {
            var Bh, xh, kh, vh, Zh, Rh;
            const nh = null !== (Bh = bh.handInNpcName) && void 0 !== Bh ? Bh : hh.giverName,
              oh = this.translate("skyblockGame:progress", {
                current: bh.progress.toLocaleString(this.locale),
                target: bh.target.toLocaleString(this.locale)
              }),
              Wh = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: nh ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [bh.status],
              Th = "active" === bh.status || "ready" === bh.status;
            return {
              id: bh.id,
              name: Cb(Oh, bh.nameKey, bh.nameParams),
              description: Cb(Oh, bh.descriptionKey, bh.descriptionParams),
              progress: oh,
              status: bh.status,
              statusLabel: Wh ? this.translate(Wh, {
                npc: nh
              }) : oh,
              iconItem: Th && null !== (xh = bh.questIconItem) && void 0 !== xh ? xh : null,
              barPercent: "active" === bh.status && bh.showsProgressBar ? Math.min(100, 100 * bh.progress / bh.target) : null,
              justFinished: Vh && null !== (kh = null === (vh = this.trackedChange) || void 0 === vh ? void 0 : vh.finished.has(bh.id)) && void 0 !== kh && kh,
              justUnlocked: Vh && null !== (Zh = null === (Rh = this.trackedChange) || void 0 === Rh ? void 0 : Rh.unlocked.has(bh.id)) && void 0 !== Zh && Zh
            }
          }));
        return {
          id: hh.id,
          name: Cb(Oh, hh.nameKey, hh.nameParams),
          description: Cb(Oh, hh.descriptionKey, hh.descriptionParams),
          progress: bh ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: hh.progress.toLocaleString(this.locale),
            target: hh.target.toLocaleString(this.locale)
          }),
          completed: bh,
          tracked: Vh,
          selected: hh.id === this.selected,
          canTrack: !bh && !Vh && !kh,
          trackLabel: this.translate(Vh ? "skyblockGame:trackingQuest" : kh ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== hh.id,
          subquests: vh,
          focusStep: null !== (xh = vh.find((hh => null !== hh.barPercent))) && void 0 !== xh ? xh : null,
          clock: this.clockText(hh)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh;
        const nh = [...null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.active) && void 0 !== hh ? hh : [], ...null !== (Bh = null === (xh = this.authoritative) || void 0 === xh ? void 0 : xh.completed) && void 0 !== Bh ? Bh : []];
        var oh, Wh, Th, Hh;
        nh.some((hh => hh.id === this.selected)) || (this.selected = null !== (oh = null !== (Wh = null === (Th = this.authoritative) || void 0 === Th ? void 0 : Th.trackedQuestId) && void 0 !== Wh ? Wh : null === (Hh = nh[0]) || void 0 === Hh ? void 0 : Hh.id) && void 0 !== oh ? oh : null);
        const th = null !== (Vh = null === (kh = this.authoritative) || void 0 === kh ? void 0 : kh.active.map((hh => this.entry(hh, !1)))) && void 0 !== Vh ? Vh : [];
        th.sort(((hh, bh) => Number(bh.tracked) - Number(hh.tracked)));
        const fh = null !== (Oh = null === (vh = this.authoritative) || void 0 === vh ? void 0 : vh.completed.map((hh => this.entry(hh, !0)))) && void 0 !== Oh ? Oh : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: th,
          completed: fh,
          completedExpanded: this.completedExpanded,
          detail: null !== (Zh = [...th, ...fh].find((hh => hh.selected))) && void 0 !== Zh ? Zh : null,
          tracked: null !== (Rh = th.find((hh => hh.tracked))) && void 0 !== Rh ? Rh : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function Eb(hh) {
      var bh;
      return null !== (bh = null === hh || void 0 === hh ? void 0 : hh.active.find((bh => bh.id === hh.trackedQuestId))) && void 0 !== bh ? bh : null
    }
    const ub = "skyblockDungeonsView";
    class hB extends Rh {
      constructor(hh, bh) {
        let Bh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          xh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(hh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = bh, this.locale = Bh, this.requestEnter = xh, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = hh => {
          this.selected = hh, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const hh = this.pickerEntry(),
            bh = null === hh || void 0 === hh ? void 0 : hh.difficulties[this.pageIndex];
          void 0 !== bh && null !== bh.unlockedBoss && (this.close(), this.requestEnter(hh.id, bh.difficulty))
        }
      }
      setTranslator(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = hh, this.locale = bh, this.emit()
      }
      QW(hh) {
        var bh, Bh;
        if (!this.UH) return "open" === hh.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== hh.kind ? "snapshot" === hh.kind && (this.authoritative = hh.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (bh = null === (Bh = this.pickerEntry()) || void 0 === Bh ? void 0 : Bh.difficulties.length) && void 0 !== bh ? bh : 1) - 1)), null === hh.snapshot && this.open ? this.close() : this.emit()) : this.choose(hh.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(hh) {
        var bh;
        const Bh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.dungeons.find((bh => bh.id === hh));
        void 0 !== Bh ? this.open && this.pickerDungeonId === hh || (this.pickerDungeonId = hh, this.pageIndex = Math.max(0, Bh.difficulties.findLastIndex((hh => null !== hh.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${hh}`)
      }
      turnTo(hh) {
        var bh, Bh;
        const xh = null !== (bh = null === (Bh = this.pickerEntry()) || void 0 === Bh ? void 0 : Bh.difficulties.length) && void 0 !== bh ? bh : 0;
        hh < 0 || hh >= xh || hh === this.pageIndex || (this.pageIndex = hh, this.emit())
      }
      pickerEntry() {
        var hh, bh;
        return null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.dungeons.find((hh => hh.id === this.pickerDungeonId))) && void 0 !== hh ? hh : null
      }
      difficulty(hh) {
        const bh = hh.completions > 0,
          Bh = null === hh.bestMs ? null : ah(hh.bestMs);
        return {
          difficulty: hh.difficulty,
          label: this.translate(Jh[hh.difficulty]),
          colour: Sh[hh.difficulty],
          beaten: bh,
          bestTime: Bh,
          completions: hh.completions,
          summary: bh ? [null === Bh ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Bh
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: hh.completions.toLocaleString(this.locale)
          })].filter((hh => null !== hh)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(hh) {
        const bh = hh.difficulties.map((hh => this.difficulty(hh))),
          Bh = bh.filter((hh => hh.beaten)).length;
        return {
          id: hh.id,
          name: this.translate(hh.nameKey),
          selected: hh.id === this.selected,
          beatenSummary: `${Bh} / ${bh.length}`,
          difficulties: bh
        }
      }
      picker() {
        const hh = this.pickerEntry();
        if (null === hh || 0 === hh.difficulties.length) return null;
        const bh = hh.difficulties.map(((bh, Bh) => {
          var xh, Vh, kh, Oh;
          const vh = bh.unlockedBoss,
            Zh = null === vh ? this.lockedHint(hh, Bh) : null;
          return {
            ...this.difficulty(bh),
            unlocked: null !== vh,
            bossName: null === vh ? null : this.translate(vh.bossNameKey),
            bossMobType: null !== (xh = null === vh || void 0 === vh ? void 0 : vh.bossMobType) && void 0 !== xh ? xh : null,
            bossMobVariation: null !== (Vh = null === vh || void 0 === vh ? void 0 : vh.bossMobVariation) && void 0 !== Vh ? Vh : null,
            lockedHint: null !== (kh = null === Zh || void 0 === Zh ? void 0 : Zh.text) && void 0 !== kh ? kh : null,
            lockedHintHighlight: null !== (Oh = null === Zh || void 0 === Zh ? void 0 : Zh.highlight) && void 0 !== Oh ? Oh : null,
            current: Bh === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(hh.nameKey),
          pages: bh,
          page: bh[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < bh.length - 1
        }
      }
      lockedHint(hh, bh) {
        var Bh, xh, Vh;
        if (0 === bh && "number" === typeof hh.combatLevelLock) {
          const bh = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: hh.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: bh,
            colour: lb("combat"),
            icon: mb.combat
          })
        }
        const kh = null !== (Bh = null === (xh = this.authoritative) || void 0 === xh ? void 0 : xh.dungeons) && void 0 !== Bh ? Bh : [],
          Oh = bh > 0 ? hh : null !== (Vh = kh[kh.indexOf(hh) - 1]) && void 0 !== Vh ? Vh : null,
          vh = bh > 0 ? hh.difficulties[bh - 1] : null === Oh || void 0 === Oh ? void 0 : Oh.difficulties[0];
        if (null === Oh || void 0 === vh) return null;
        const Zh = this.translate(Oh.nameKey);
        if (null === vh.unlockedBoss) return Oh === hh ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, vh.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Zh
        }, vh.difficulty);
        const Rh = this.translate(vh.unlockedBoss.bossNameKey);
        return Oh === hh ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Rh
        }, vh.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Rh,
            dungeon: Zh
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(hh, bh, Bh) {
        return this.hintHighlighting(hh, bh, "difficulty", {
          name: this.translate(Jh[Bh]),
          colour: Sh[Bh],
          icon: null
        })
      }
      hintHighlighting(hh, bh, Bh, xh) {
        let {
          name: Vh,
          colour: kh,
          icon: Oh
        } = xh;
        const vh = this.translate(hh, {
          ...bh,
          [Bh]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(hh, {
            ...bh,
            [Bh]: Vh
          }),
          highlight: 2 === vh.length ? {
            before: vh[0],
            name: Vh,
            after: vh[1],
            colour: kh,
            icon: Oh
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var hh, bh, Bh;
        const xh = null !== (hh = null === (bh = this.authoritative) || void 0 === bh ? void 0 : bh.dungeons) && void 0 !== hh ? hh : [];
        var Vh, kh;
        xh.some((hh => hh.id === this.selected)) || (this.selected = null !== (Vh = null === (kh = xh[0]) || void 0 === kh ? void 0 : kh.id) && void 0 !== Vh ? Vh : null);
        const Oh = xh.map((hh => this.entry(hh)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Oh,
          detail: null !== (Bh = Oh.find((hh => hh.selected))) && void 0 !== Bh ? Bh : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const bB = ["mining", "farming", "foraging", "fishing", "combat"],
      BB = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      xB = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function VB() {
      for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
      return bh.map(((hh, bh) => ({
        amount: hh,
        coins: BB[bh],
        xp: xB[bh]
      })))
    }
    const kB = VB(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      OB = VB(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      vB = VB(50, 100, 250, 500, 1e3, 2500, 5e3),
      ZB = VB(25, 50, 100, 250, 500, 1e3),
      RB = VB(10, 25, 50, 100, 250, 500, 1e3),
      nB = VB(1, 5, 10, 25, 50);

    function oB(hh, bh) {
      return {
        id: hh,
        category: "fishing",
        item: bh,
        drops: [bh],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RB
      }
    }
    const WB = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: OB
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: vB
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: vB
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: ZB
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: ZB
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: OB
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: kB
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: kB
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: kB
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: vB
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: OB
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: OB
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: OB
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: vB
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: vB
      }, oB("wheatfish", "Wheatfish"), oB("darter", "Darter"), oB("sunset_minnow", "Sunset Minnow"), oB("root_flounder", "Root Flounder"), oB("greenfin_loach", "Greenfin Loach"), oB("red_strongfish", "Red Strongfish"), oB("green_strongfish", "Green Strongfish"), oB("boomerang_fish", "Boomerang Fish"), oB("seahorse", "Seahorse"), oB("spined_stickleback", "Spined Stickleback"), oB("moon_strongfish", "Moon Strongfish"), oB("boulder_bass", "Boulder Bass"), oB("grass_snapper", "Grass Snapper"), oB("crystal_wheatfish", "Crystalized Wheatfish", nB), oB("moonstone_pupfish", "Moonstone Pupfish", nB), oB("reedglass_minnow", "Reedglass Minnow"), oB("mangrove_herring", "Mangrove Herring"), oB("mudline_perch", "Mudline Perch"), oB("coastal_mullet", "Coastal Mullet"), oB("reef_sardine", "Reef Sardine"), oB("root_perch", "Root Perch"), oB("driftwood_catfish", "Driftwood Catfish"), oB("aether_minnow", "Aether Minnow"), oB("needlefish", "Tri-Pointed Needlefish"), oB("threadfin_bream", "Threadfin Bream"), oB("mudbelly_tilapia", "Mudbelly Tilapia"), oB("rotslab_eel", "Rotslab Eel"), oB("polarflash_electron", "Polarflash Electron"), oB("mireback_carp", "Mireback Carp"), oB("blackwater_bream", "Blackwater Bream"), oB("stone_grouper", "Stone Grouper"), oB("shadeback_ray", "Shadeback Ray"), oB("glacial_silverfish", "Glacial Silverfish"), oB("hatchetfish", "Hatchetfish"), oB("moonlit_boomerang", "Moonlit Boomerang Fish"), oB("murkborne_ray", "Murkborne Ray"), oB("bamboo_catfish", "Bamboo Catfish"), oB("mossback_arapaima", "Mossback Arapaima"), oB("murk_stingray", "Murk Stingray"), oB("channel_sawfish", "Channel Sawfish"), oB("boned_sturgeon", "Boned Sturgeon"), oB("oarfish", "Oarfish"), oB("snakehead", "Snakehead", nB), oB("eldertide_leviathan", "Eldertide Leviathan", nB), oB("pithead", "Pithead"), oB("electric_eel", "Electric Eel"), oB("shadow_darter", "Shadow Darter"), oB("abyss_carp", "Abyss Carp"), oB("nomai_moray", "Nomai Moray"), oB("silver_dragonfish", "Silver Dragonfish"), oB("giant_moray", "Giant Moray"), oB("coelacanth", "Coelacanth", nB), oB("frost_herring", "Frost Herring"), oB("permafrost_halibut", "Permafrost Halibut"), oB("glacial_lanternfish", "Glacial Lanternfish"), oB("frozen_grenadier", "Frozen Grenadier"), oB("blackfin_icefish", "Blackfin Icefish"), oB("moonfish", "Moonfish"), oB("alpha_strongfish", "Alpha Moon Strongfish"), oB("deep_lanternfish", "Deepwater Lanternfish", nB), oB("pearlescent_moonfish", "Pearlescent Moonfish", nB), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: OB
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: ZB
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: ZB
      }],
      TB = (new Map(WB.map((hh => [hh.id, hh]))), new Map),
      HB = new Map;
    for (const qv of WB) {
      for (const [hh, bh] of Object.entries(null !== (tB = qv.blocks) && void 0 !== tB ? tB : {})) {
        var tB;
        TB.set(hh, {
          collection: qv,
          amount: bh
        })
      }
      for (const hh of null !== (fB = qv.drops) && void 0 !== fB ? fB : []) {
        var fB;
        HB.set(hh, qv)
      }
    }

    function XB(hh, bh) {
      let Bh = 0;
      for (; Bh < hh.tiers.length && bh >= hh.tiers[Bh].amount;) Bh++;
      return Bh
    }
    const KB = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function mB(hh) {
      return KB[hh - 1]
    }
    const wB = "skyblockCollectionsView";
    class lB extends Rh {
      constructor(hh, bh) {
        let Bh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          xh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hh => hh;
        super(hh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = bh, this.locale = Bh, this.itemName = xh, this.counts = null, this.category = "mining", this.selected = WB[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = hh => {
          this.category = hh, this.selected = this.inCategory(hh)[0].id, this.emit()
        }, this.select = hh => {
          this.selected = hh, this.emit()
        }
      }
      setTranslator(hh, bh, Bh) {
        this.translate = hh, this.locale = bh, this.itemName = Bh, this.emit()
      }
      QW(hh) {
        if (!this.UH)
          if ("collOpen" !== hh.kind) {
            (hh.collFull || null === this.counts) && (this.counts = new Map);
            for (const [bh, Bh] of hh.collCounts) this.counts.set(bh, Bh);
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
        var hh;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const bh = this.inCategory(this.category).map((hh => this.collectionView(hh))),
          Bh = WB.reduce(((hh, bh) => hh + this.tierOf(bh)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: bB.map((hh => this.categoryView(hh))),
          collections: bh,
          detail: null !== (hh = bh.find((hh => hh.selected))) && void 0 !== hh ? hh : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Bh)
          })
        }
      }
      categoryView(hh) {
        const bh = this.inCategory(hh),
          Bh = bh.reduce(((hh, bh) => hh + this.tierOf(bh)), 0),
          xh = bh.reduce(((hh, bh) => hh + bh.tiers.length), 0);
        return {
          id: hh,
          label: this.translate(`skyblockGame:${hh}`),
          icon: mb[hh],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Bh),
            target: this.number(xh)
          }),
          selected: hh === this.category
        }
      }
      collectionView(hh) {
        var bh, Bh;
        const xh = null !== (bh = this.counts.get(hh.id)) && void 0 !== bh ? bh : 0,
          Vh = XB(hh, xh),
          kh = null !== (Bh = hh.tiers[Vh]) && void 0 !== Bh ? Bh : null,
          Oh = 0 === Vh ? 0 : hh.tiers[Vh - 1].amount;
        return {
          id: hh.id,
          name: this.itemName(hh.item),
          icon: hh.item,
          selected: hh.id === this.selected,
          locked: 0 === xh,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(xh)
          }),
          tier: 0 === Vh ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Vh),
          percent: null === kh ? 100 : Math.min(100, (xh - Oh) / (kh.amount - Oh) * 100),
          progress: null === kh ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(xh),
            target: this.number(kh.amount)
          }),
          nextReward: null === kh ? null : this.reward(hh, kh.coins, kh.xp)
        }
      }
      reward(hh, bh, Bh) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(bh),
          xp: this.number(Bh),
          skill: this.translate(`skyblockGame:${hh.category}`)
        })
      }
      tierLabel(hh) {
        return this.translate("skyblockGame:collectionTier", {
          tier: mB(hh)
        })
      }
      tierOf(hh) {
        var bh;
        return XB(hh, null !== (bh = this.counts.get(hh.id)) && void 0 !== bh ? bh : 0)
      }
      inCategory(hh) {
        return WB.filter((bh => bh.category === hh))
      }
      number(hh) {
        return hh.toLocaleString(this.locale)
      }
    }
    const CB = "skyblockPortalTransitView",
      iB = "skyblockPortalArrival";
    class YB {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.OW = hh, this.storage = bh, this.now = Bh, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      QW(hh) {
        const bh = {
          zoneNameKey: hh.transitZoneNameKey,
          variation: hh.transitZoneVariation,
          colour: hh.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(iB, bh), this.show("departure", bh.zoneNameKey, bh.colour, hh.transitDurationMs, hh.transitDurationMs + 1500, (() => {
          this.storage.removeItem(iB)
        }))
      }
      resumeArrival(hh) {
        const bh = this.storage.getItem(iB);
        this.storage.removeItem(iB), null === bh || bh.variation !== hh || this.now() - bh.departedAt > 3e4 || this.show("arrival", bh.zoneNameKey, bh.colour, 3200, 2e4)
      }
      finishArrival(hh) {
        var bh;
        "arrival" === (null === (bh = this.view) || void 0 === bh ? void 0 : bh.phase) && this.view.token === hh && (this.clearTimer(), this.view = null, this.OW(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(hh, bh, Bh, xh, Vh, kh) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: hh,
          zoneNameKey: bh,
          colour: Bh,
          durationMs: xh
        }, this.OW(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.OW(null), null === kh || void 0 === kh || kh()
        }), Vh)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const QB = "skyblockDailyRewardView",
      LB = "skyblockDailyRewardCoin";
    class pB {
      constructor(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Oh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          vh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Zh = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.OW = hh, this.isBusy = bh, this.holdQuestPopups = Bh, this.onHeldCoinsChanged = xh, this.onCoinLanded = Vh, this.onStarted = kh, this.onFinished = Oh, this.onItemLanded = vh, this.now = Zh, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var hh, bh;
        return null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null
      }
      getHeldCoins() {
        var hh, bh;
        let Bh = 0;
        for (const xh of this.held) Bh += xh.coins;
        return Bh - (null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.released) && void 0 !== hh ? hh : 0)
      }
      QW(hh) {
        "dailyRewardClaimed" !== hh.kind ? (this.queue.push(hh), this.pW()) : this.held.push({
          coins: hh.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      pW() {
        const hh = this.now();
        if (null === this.playing) return this.releaseUnshown(hh), void this.startNext(hh);
        const bh = this.playing,
          Bh = hh - bh.startedAt,
          xh = bh.view.flyingCoins,
          Vh = function(hh, bh) {
            let Bh = 0;
            for (; Bh < bh && IB(Bh, bh) <= hh;) Bh++;
            return Bh
          }(Bh, xh);
        if (Vh !== bh.landed) {
          for (let hh = Vh - bh.landed > 2 ? Vh - 1 : bh.landed; hh < Vh; hh++) this.onCoinLanded(hh, xh);
          bh.landed = Vh, bh.released = Math.round(bh.view.coins * Vh / xh), this.onHeldCoinsChanged()
        }
        for (; bh.itemsLanded < bh.view.items.length && 2e3 + 160 * bh.itemsLanded + 630 <= Bh;) this.onItemLanded(bh.itemsLanded), bh.itemsLanded++;
        Bh >= bh.view.durationMs && (this.finish(), this.startNext(hh))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.OW(null)
      }
      startNext(hh) {
        if (0 === this.queue.length || this.isBusy()) return;
        const bh = this.queue.shift();
        this.token++;
        const Bh = {
          token: this.token,
          day: bh.dailyRewardDay,
          coins: bh.dailyRewardCoins,
          items: bh.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: bh.dailyRewardDay === ph ? 24 : 14
        };
        this.playing = {
          view: Bh,
          startedAt: hh,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.OW(Bh), this.onStarted(Bh)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.OW(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(hh) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const bh = this.held.length;
        this.held = this.held.filter((bh => hh - bh.receivedAt < 6e4)), this.held.length !== bh && this.onHeldCoinsChanged()
      }
    }

    function dB(hh, bh) {
      return 450 + 715 * hh / (bh - 1)
    }

    function IB(hh, bh) {
      return dB(hh, bh) + 650
    }
    const JB = "skyblockMailboxView";
    class SB {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.OW = hh, this.isBusy = bh, this.onStarted = Bh, this.now = xh, this.waiting = [], this.playing = null, this.token = 0, this.itemName = hh => hh
      }
      getSnapshot() {
        var hh, bh;
        return null !== (hh = null === (bh = this.playing) || void 0 === bh ? void 0 : bh.view) && void 0 !== hh ? hh : null
      }
      setItemName(hh) {
        this.itemName = hh
      }
      QW(hh) {
        this.waiting.push(...hh.mailLetters), this.pW()
      }
      pW() {
        const hh = this.now();
        null !== this.playing && hh - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.OW(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(hh)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.OW(null)
      }
      start(hh) {
        const bh = this.waiting.slice(0, 3);
        this.token++;
        const Bh = {
          token: this.token,
          letters: bh.map((hh => this.toView(hh))),
          more: this.waiting.length - bh.length,
          durationMs: 4500 + 700 * bh.length
        };
        this.waiting = [], this.playing = {
          view: Bh,
          startedAt: hh
        }, this.OW(Bh), this.onStarted(Bh)
      }
      toView(hh) {
        return {
          coins: hh.mailCoins,
          items: hh.mailItems.map((hh => {
            var bh;
            return {
              itemName: hh.mailItemName,
              amount: hh.mailItemAmount,
              label: null !== (bh = hh.mailItemLabel) && void 0 !== bh ? bh : this.itemName(hh.mailItemName)
            }
          })),
          reasonKey: hh.mailReasonKey,
          reasonParams: hh.mailReasonParams
        }
      }
    }
    const aB = "skyblockQuestGraphView",
      NB = "skyblockDevQuestJump";

    function gB(hh) {
      if (0 === hh.length) return "";
      const bh = [`M ${hh[0].x} ${hh[0].y}`];
      for (let xh = 1; xh < hh.length - 1; xh++) {
        const Bh = hh[xh + 1];
        bh.push(`Q ${hh[xh].x} ${hh[xh].y} ${(hh[xh].x+Bh.x)/2} ${(hh[xh].y+Bh.y)/2}`)
      }
      const Bh = hh[hh.length - 1];
      return bh.push(`L ${Bh.x} ${Bh.y}`), bh.join(" ")
    }

    function FB(hh, bh) {
      return hh < bh ? `${hh}|${bh}` : `${bh}|${hh}`
    }
    class sB extends Rh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Oh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          vh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(hh, Bh, xh), this.translate = bh, this.requestJump = Vh, this.requestArrive = kh, this.storage = Oh, this.now = vh, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = hh => {
          hh !== this.hoveredId && (this.hoveredId = hh, this.emit())
        }, this.jump = hh => {
          this.close(), this.requestJump(hh)
        }
      }
      QW(hh) {
        if (!this.UH)
          if ("graph" !== hh.kind) {
            if ("jumping" === hh.kind) {
              const bh = {
                questId: hh.graphQuestId,
                variation: hh.graphVariation,
                completes: hh.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(NB, bh)
            }
          } else {
            const bh = ++this.graphCount;
            Bh.e(168).then((() => Bh(10054))).then((Bh => {
              let {
                default: xh
              } = Bh;
              this.UH || bh !== this.graphCount || (this.layout = function(hh, bh, Bh) {
                var xh, Vh;
                const kh = new hh.graphlib.Graph;
                kh.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), kh.setDefaultEdgeLabel((() => ({})));
                const Oh = new Set;
                for (const nh of bh) Oh.add(nh.graphQuestId), kh.setNode(nh.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const vh = Bh.filter((hh => Oh.has(hh.graphFromId) && Oh.has(hh.graphToId) && hh.graphFromId !== hh.graphToId)),
                  Zh = new Map;
                for (const nh of [...vh].sort(((hh, bh) => Number("awaits" === hh.graphEdgeKind) - Number("awaits" === bh.graphEdgeKind)))) {
                  const hh = FB(nh.graphFromId, nh.graphToId);
                  Zh.has(hh) || (Zh.set(hh, nh), kh.setEdge(nh.graphFromId, nh.graphToId))
                }
                hh.layout(kh);
                const Rh = kh.graph();
                return {
                  width: Math.ceil(null !== (xh = Rh.width) && void 0 !== xh ? xh : 0),
                  height: Math.ceil(null !== (Vh = Rh.height) && void 0 !== Vh ? Vh : 0),
                  nodes: bh.map((hh => {
                    var bh, Bh;
                    const xh = kh.node(hh.graphQuestId);
                    return {
                      node: hh,
                      left: (null !== (bh = xh.x) && void 0 !== bh ? bh : 0) - 95,
                      top: (null !== (Bh = xh.y) && void 0 !== Bh ? Bh : 0) - 26
                    }
                  })),
                  edges: vh.map((hh => {
                    var bh;
                    const Bh = Zh.get(FB(hh.graphFromId, hh.graphToId)),
                      xh = null !== (bh = kh.edge(Bh.graphFromId, Bh.graphToId).points) && void 0 !== bh ? bh : [];
                    return {
                      edge: hh,
                      key: `${hh.graphFromId}|${hh.graphToId}|${hh.graphEdgeKind}`,
                      path: gB(Bh.graphFromId === hh.graphFromId ? xh : [...xh].reverse())
                    }
                  })),
                  plans: new Map(bh.map((hh => [hh.graphQuestId, new Set([hh.graphQuestId, ...hh.graphPlanIds])])))
                }
              }(xh, hh.graphNodes, hh.graphEdges), this.show())
            })).catch((hh => {
              console.error("The quest graph could not be laid out", hh)
            }))
          }
      }
      resumeJump(hh) {
        const bh = this.storage.getItem(NB);
        this.storage.removeItem(NB), null === bh || bh.variation !== hh || this.now() - bh.departedAt > 6e4 || this.requestArrive(bh.questId, bh.completes)
      }
      setTranslator(hh) {
        this.translate = hh, this.emit()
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
        var hh, bh;
        return null !== (hh = null === this.hoveredId || null === (bh = this.layout) || void 0 === bh ? void 0 : bh.plans.get(this.hoveredId)) && void 0 !== hh ? hh : new Set
      }
      buildSnapshot() {
        const hh = this.layout;
        if (null === hh) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const bh = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: hh.width,
          height: hh.height,
          nodes: hh.nodes.map((hh => {
            let {
              node: Bh,
              left: xh,
              top: Vh
            } = hh;
            return {
              id: Bh.graphQuestId,
              name: this.translate(Bh.graphNameKey),
              detail: null === Bh.graphGiverName ? Bh.graphZoneId : `${Bh.graphGiverName} \xb7 ${Bh.graphZoneId}`,
              state: Bh.graphState,
              left: xh,
              top: Vh,
              inPlan: bh.has(Bh.graphQuestId),
              hovered: Bh.graphQuestId === this.hoveredId
            }
          })),
          edges: hh.edges.map((hh => {
            let {
              edge: Bh,
              key: xh,
              path: Vh
            } = hh;
            return {
              key: xh,
              kind: Bh.graphEdgeKind,
              path: Vh,
              inPlan: bh.has(Bh.graphFromId) && bh.has(Bh.graphToId)
            }
          })),
          planning: bh.size > 0
        }
      }
    }
    var qB = Bh(10431);
    const zB = 250,
      cB = 2150,
      DB = -2.8,
      jB = 2.2,
      eB = -27,
      GB = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      yB = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      PB = Math.round(50 + 1e3 * (yB.delay + yB.period / 2)),
      rB = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      UB = Array.from({
        length: 26
      }, ((hh, bh) => {
        const Bh = 2.39996 * bh,
          xh = .5 + .618034 * bh % 1 * .23,
          Vh = bh % 3 !== 2;
        return {
          rune: Vh ? rB[7 * bh % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Bh)*xh).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Bh)*xh).toFixed(3)})`,
            "--spin": 40 * (bh % 5 - 2) + "deg",
            "--size": (Vh ? 1 + bh % 4 * .2 : .3 + bh % 2 * .15) + "rem",
            "--duration": `${(1.8+7*bh%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*bh%3).toFixed(2)}s`
          }
        }
      }));

    function AB(hh, bh) {
      return Array.from({
        length: 30 + 3 * hh + (bh ? 10 : 0)
      }, ((hh, bh) => {
        const Bh = bh < 4,
          xh = Bh ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Vh = Bh ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          kh = Bh ? 2.2 : .6 + Math.random(),
          Oh = Bh ? .3 : Math.random() < .5 ? .16 : .24,
          vh = Bh ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": xh,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Vh.toFixed(2)}rem`,
          "--length": `${kh.toFixed(2)}rem`,
          "--width": `${Oh}rem`,
          "--duration": `${Math.round(vh)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function MB(hh) {
      let {
        zeta: bh,
        period: Bh
      } = hh;
      const xh = 2 * Math.PI / Bh;
      return {
        w: xh,
        decay: bh * xh / Math.sqrt(1 - bh * bh)
      }
    }
    let EB = !1;

    function uB() {
      if (EB) return;
      EB = !0;
      const hh = document.createElement("style");
      hh.textContent = function() {
        const hh = MB(GB),
          bh = MB(yB),
          Bh = bh => Math.exp(-hh.decay * bh) * Math.sin(hh.w * bh),
          xh = Bh(Math.atan(hh.w / hh.decay) / hh.w),
          Vh = .25,
          kh = 2.15,
          Oh = Math.round(215),
          vh = [];
        for (let Zh = 0; Zh <= Oh; Zh++) {
          const hh = Zh / Oh * kh;
          let Rh = Math.sin(Math.min(hh, Vh) / Vh * Math.PI / 2) ** 2,
            nh = 0,
            oh = 1,
            Wh = 1 - .2 * Rh,
            Th = 1;
          if (hh >= Vh) {
            const Oh = hh - Vh,
              vh = Math.max(0, Oh - .05);
            Rh = Math.exp(-vh / .05), nh = Bh(vh + GB.lead * (1 - Math.exp(-vh / GB.rush))) / xh;
            const Zh = vh - yB.delay,
              Hh = Zh <= 0 ? 0 : 1 - Math.exp(-bh.decay * Zh) * (Math.cos(bh.w * Zh) + bh.decay / bh.w * Math.sin(bh.w * Zh)),
              th = Math.max(0, (hh - 1.77) / (kh - 1.77));
            oh = (1 + (yB.to - 1) * Hh) * (1 + .08 * th), Wh = 1.1 + 1.5 * Math.exp(-Oh / .07) + .3 * Math.exp(-(((1e3 * Oh - PB) / 100) ** 2)) + .8 * th, Th = 1 - th ** 1.5
          }
          const Hh = .15 * Rh + DB * nh,
            th = -.1 * Rh + jB * nh,
            fh = 3 * Rh + eB * nh;
          vh.push(`${(Zh/Oh*100).toFixed(3)}% { opacity: ${Th.toFixed(3)}; transform: translate(${Hh.toFixed(3)}rem, ${th.toFixed(3)}rem) rotate(${fh.toFixed(2)}deg) scale(${oh.toFixed(3)}); filter: brightness(${Wh.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${vh.join(" ")} }`
      }(), document.head.append(hh)
    }
    const hx = "skyblockForgeView",
      bx = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Bx extends Rh {
      constructor(hh, bh, Bh, Vh, kh) {
        super(hh, Bh, Vh), this.translate = bh, this.requestForge = kh, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (hh, bh) => {
          var Bh, xh;
          null !== this.forging || (null !== (Bh = this.owned[(0, qB.r)(bh, hh)]) && void 0 !== Bh ? Bh : 0) <= 0 || (this.selected[hh] = this.selected[hh] === bh ? null : bh, this.status = null, null === (xh = this.onPartSelected) || void 0 === xh || xh.call(this), this.emit())
        }, this.forge = hh => {
          var bh, Bh;
          const Vh = this.selectedParts();
          if (null === Vh || this.awaitingReply || null !== this.forging || !this.open) return;
          const kh = (0, qB.q)(Vh);
          if (null === kh || kh.coalCost > this.coal) return;
          const Oh = this.preview(kh),
            vh = null !== (bh = null === (Bh = this.onForgeStarted) || void 0 === Bh ? void 0 : Bh.call(this, Oh.tier, Oh.named, hh)) && void 0 !== bh ? bh : () => {};
          if (this.dropArrival(), hh) {
            const hh = {
              id: ++this.forgeId,
              preview: Oh,
              timers: [],
              stopSounds: vh,
              landed: !1,
              reply: null
            };
            hh.timers.push(setTimeout((() => {
              hh.landed = !0, null !== hh.reply && (this.apply(hh.reply), hh.reply = null, this.emit())
            }), zB), setTimeout((() => {
              this.finishForge(hh)
            }), cB)), this.forging = hh
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), xh.d), this.emit(), this.requestForge(Vh)
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        var bh;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === hh.forgeMessageKind) return this.dropForge(), this.apply(hh), this.status = null, this.show(), void(null === (bh = this.onOpened) || void 0 === bh || bh.call(this));
        const Bh = this.forging;
        if (null !== Bh && null !== hh.forgeRefusalKey) this.dropForge();
        else if (null !== Bh && !Bh.landed) return void(Bh.reply = hh);
        this.apply(hh), this.emit()
      }
      apply(hh) {
        if (this.owned = hh.forgeOwnedParts, this.coal = hh.forgeCoalOwned, this.keepSelectionOwned("open" === hh.forgeMessageKind), null !== hh.forgeForgedSwordId) {
          var bh;
          const Bh = (0, qB.q)(hh.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.displayName) && void 0 !== bh ? bh : ""
            }
          }
        } else null !== hh.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: hh.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(hh) {
        this.translate = hh, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(hh) {
        var bh;
        this.forging = null;
        const Bh = this.selectedParts(),
          xh = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: hh.id,
          sameSword: null !== Bh && (null === (bh = (0, qB.q)(Bh)) || void 0 === bh ? void 0 : bh.displayName) === hh.preview.name,
          timer: xh
        }, this.emit()
      }
      dropForge() {
        const hh = this.forging;
        if (null !== hh) {
          this.forging = null;
          for (const bh of hh.timers) clearTimeout(bh);
          hh.stopSounds(), null !== hh.reply && this.apply(hh.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var hh, bh, Bh;
        const xh = this.selectedParts(),
          Vh = null === xh ? null : (0, qB.q)(xh),
          kh = null !== (hh = null === (bh = this.forging) || void 0 === bh ? void 0 : bh.preview) && void 0 !== hh ? hh : null === Vh ? null : this.preview(Vh);
        return {
          enabled: this.received,
          open: this.open,
          slots: qB.m.map((hh => ({
            kind: hh,
            label: this.translate(bx[hh]),
            parts: this.partsFor(hh)
          }))),
          coalOwned: this.coal,
          preview: kh,
          unformedSword: qB.i[null !== (Bh = this.selected.Blade) && void 0 !== Bh ? Bh : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((hh => hh > 0)),
          canForge: null !== kh && !kh.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(hh) {
        return {
          name: hh.displayName,
          lore: hh.lore,
          baseSword: hh.baseSword,
          enchantmentTier: hh.enchantmentTier,
          tier: Number(hh.enchantmentTier.slice(-1)),
          named: hh.named,
          stats: this.stats(hh),
          effects: hh.effects,
          coalCost: hh.coalCost,
          coalShort: null === this.forging && hh.coalCost > this.coal
        }
      }
      partsFor(hh) {
        const bh = [];
        for (const xh of qB.g) {
          var Bh;
          const Vh = (0, qB.r)(xh, hh),
            kh = null !== (Bh = this.owned[Vh]) && void 0 !== Bh ? Bh : 0;
          kh > 0 && bh.push({
            material: xh,
            itemName: Vh,
            owned: kh,
            selected: this.selected[hh] === xh,
            placeholder: !1
          })
        }
        if (0 === bh.length) {
          const Bh = qB.g[0];
          bh.push({
            material: Bh,
            itemName: (0, qB.r)(Bh, hh),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return bh
      }
      stats(hh) {
        const bh = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${hh.powerMultiplier.toFixed(2)}`,
          better: hh.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${hh.damageMultiplier.toFixed(2)}`,
          better: hh.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/hh.cooldownMultiplier).toFixed(2)}`,
          better: hh.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${hh.knockbackMultiplier.toFixed(2)}`,
          better: hh.knockbackMultiplier > 1
        }];
        return hh.reachBonus > 0 && bh.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${hh.reachBonus.toFixed(1)}`,
          better: !0
        }), hh.damageReduction > 0 && bh.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*hh.damageReduction)}%`,
          better: !0
        }), bh
      }
      selectedParts() {
        const {
          Blade: hh,
          Guard: bh,
          Handle: Bh
        } = this.selected;
        return null === hh || null === bh || null === Bh ? null : {
          blade: hh,
          guard: bh,
          handle: Bh
        }
      }
      keepSelectionOwned(hh) {
        for (const Bh of qB.m) {
          var bh;
          const xh = this.selected[Bh];
          if (null !== xh && (null !== (bh = this.owned[(0, qB.r)(xh, Bh)]) && void 0 !== bh ? bh : 0) > 0) continue;
          if (!hh) {
            this.selected[Bh] = null;
            continue
          }
          const Vh = [...qB.g].reverse().find((hh => {
            var bh;
            return (null !== (bh = this.owned[(0, qB.r)(hh, Bh)]) && void 0 !== bh ? bh : 0) > 0
          }));
          this.selected[Bh] = null !== Vh && void 0 !== Vh ? Vh : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const xx = "skyblockSmugglerView",
      Vx = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class kx extends Rh {
      constructor(hh, bh, Bh, Vh, kh) {
        super(hh, Bh, Vh), this.translate = bh, this.requestBuy = kh, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = hh => hh, this.onBought = null, this.buy = hh => {
          const bh = this.deals[hh];
          void 0 !== bh && !this.awaitingReply && this.open && !this.soldOut.has(hh) && this.canAfford(bh) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), xh.d), this.emit(), this.requestBuy(this.day, hh))
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        if (this.received = !0, this.day = hh.smugglerDay, this.deals = hh.smugglerDeals, this.rivets = hh.smugglerRivetsOwned, this.crests = hh.smugglerCrestsOwned, this.soldOut = new Set(hh.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + hh.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === hh.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = hh.smugglerBoughtSlot, null !== hh.smugglerBoughtSlot) {
          var bh, Bh;
          const xh = this.deals[hh.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === xh ? "" : this.dealName(xh),
              amount: String(null !== (bh = null === xh || void 0 === xh ? void 0 : xh.smugglerDealAmount) && void 0 !== bh ? bh : 0)
            }
          }, this.boughtCount++, null === (Bh = this.onBought) || void 0 === Bh || Bh.call(this)
        } else null !== hh.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: hh.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(hh, bh, Bh) {
        this.translate = hh, void 0 !== Bh && (this.itemName = Bh), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(hh) {
        if (null !== hh.smugglerDealUniqueName) return hh.smugglerDealUniqueName;
        const bh = Vx[hh.smugglerDealItem];
        return void 0 === bh ? this.itemName(hh.smugglerDealItem) : this.translate(bh)
      }
      canAfford(hh) {
        return hh.smugglerDealRivets <= this.rivets && hh.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((hh, bh) => ({
            slot: bh,
            itemName: hh.smugglerDealItem,
            displayName: this.dealName(hh),
            enchantmentTier: hh.smugglerDealEnchantmentTier,
            amount: hh.smugglerDealAmount,
            rivets: hh.smugglerDealRivets,
            crests: hh.smugglerDealCrests,
            soldOut: this.soldOut.has(bh),
            justBought: this.boughtSlot === bh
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
    const Ox = "skyblockPassageView",
      vx = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Zx(hh, bh) {
      return hh(vx[bh])
    }

    function Rx(hh, bh, Bh, xh) {
      const Vh = Math.ceil((Bh - xh) / 864e5),
        kh = Zx(hh, bh);
      return Vh > 1 ? hh("skyblockGame:passageNextDays", {
        phase: kh,
        days: String(Vh)
      }) : hh("skyblockGame:passageNextSoon", {
        phase: kh
      })
    }
    class nx extends Rh {
      constructor(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(hh, Bh, xh), this.translate = bh, this.now = Vh, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = hh => hh, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        this.message = hh, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(hh, bh, Bh) {
        this.translate = hh, void 0 !== Bh && (this.itemName = Bh), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(hh) {
        return {
          itemName: hh.passageFish,
          displayName: this.itemName(hh.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(hh.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const hh = this.message;
        return null === hh ? {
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
          phase: hh.passagePhase,
          phaseName: Zx(this.translate, hh.passagePhase),
          visitors: hh.passageVisitors.map((hh => this.describe(hh))),
          resting: this.describe(hh.passageResting),
          nextPhase: hh.passageNextPhase,
          next: Rx(this.translate, hh.passageNextPhase, hh.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const ox = "skyblockKeepersChairView";
    class Wx extends Rh {
      constructor(hh, bh, Bh, Vh, kh) {
        let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(hh, Bh, Vh), this.translate = bh, this.requestAim = kh, this.now = Oh, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = hh => hh, this.aim = hh => {
          !this.awaitingReply && this.open && this.atChair && hh !== this.favoured && (null === hh || this.islands.some((bh => bh.keepersChairIslandId === hh && bh.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), xh.d), this.emit(), this.requestAim(hh))
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        var bh, Bh;
        this.received = !0;
        const xh = this.favoured,
          Vh = this.atChair;
        var kh;
        return this.islands = hh.keepersChairIslands, this.favoured = hh.keepersChairFavoured, this.passage = null !== (bh = hh.keepersChairPassage) && void 0 !== bh ? bh : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Bh = hh.keepersChairAtChair) || void 0 === Bh || Bh, "place" === hh.keepersChairMessageKind ? (!Vh && this.atChair && "refused" === (null === (kh = this.status) || void 0 === kh ? void 0 : kh.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === hh.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== hh.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: hh.keepersChairRefusalKey,
          island: null
        } : this.favoured !== xh && (this.status = null === this.favoured ? {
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
      receivePassage(hh) {
        this.received && (this.passage = hh, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(hh, bh, Bh) {
        this.translate = hh, void 0 !== Bh && (this.itemName = Bh), this.emit()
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
      islandName(hh) {
        const bh = this.islands.find((bh => bh.keepersChairIslandId === hh));
        return void 0 === bh ? hh : this.translate(bh.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const hh = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          bh = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((hh => {
            const bh = hh.keepersChairFeaturedFish;
            return {
              id: hh.keepersChairIslandId,
              name: this.translate(hh.keepersChairIslandNameKey),
              relit: hh.keepersChairIslandRelit,
              featuredFish: null === bh ? null : {
                itemName: bh,
                displayName: this.itemName(bh)
              },
              favoured: hh.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === hh ? null : {
            tone: hh.tone,
            text: this.translate(hh.key, null === hh.island ? void 0 : {
              island: this.islandName(hh.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === bh ? null : {
            phase: bh.keepersChairPassagePhase,
            phaseName: Zx(this.translate, bh.keepersChairPassagePhase),
            nextPhase: bh.keepersChairPassageNextPhase,
            next: Rx(this.translate, bh.keepersChairPassageNextPhase, bh.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Tx = "skyblockReachLogView",
      Hx = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      tx = "Caught Fish",
      fx = [1, 2, 4];

    function Xx(hh, bh) {
      return hh.map((hh => ({
        ...hh,
        reachLogPageFish: hh.reachLogPageFish.map((hh => ({
          ...hh,
          reachLogFishFresh: bh(hh)
        })))
      })))
    }
    class Kx extends Rh {
      constructor(hh, bh, Bh, Vh, kh) {
        super(hh, Bh, Vh), this.translate = bh, this.requestOpen = kh, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = hh => hh, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), xh.d), this.emit(), this.requestOpen()))
        }, this.selectPage = hh => {
          this.pages.some((bh => bh.reachLogIslandId === hh)) && (this.selected = hh, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        if (this.received = !0, "status" === hh.reachLogMessageKind) return !0 === hh.reachLogNews && this.markNews(), this.serverFresh = hh.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const bh = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== hh.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Xx(hh.reachLogPages, (hh => hh.reachLogFishFresh || this.heldFresh.has(hh.reachLogFishItem))), this.letGoShown = hh.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, bh) this.showPages();
          else {
            for (const hh of this.pages)
              for (const bh of hh.reachLogPageFish) bh.reachLogFishFresh && this.heldFresh.add(bh.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(hh, bh, Bh) {
        this.translate = hh, this.pageViews = null, void 0 !== Bh && (this.itemName = Bh), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Xx(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var hh, bh, Bh, xh;
        const Vh = this.pages.find((hh => hh.reachLogPageFish.some((hh => hh.reachLogFishFresh))));
        if (void 0 !== Vh) return Vh.reachLogIslandId;
        if (null !== this.selected && this.pages.some((hh => hh.reachLogIslandId === this.selected))) return this.selected;
        return null !== (hh = null !== (bh = null === (Bh = this.pages.filter((hh => hh.reachLogIslandAwake)).at(-1)) || void 0 === Bh ? void 0 : Bh.reachLogIslandId) && void 0 !== bh ? bh : null === (xh = this.pages[0]) || void 0 === xh ? void 0 : xh.reachLogIslandId) && void 0 !== hh ? hh : null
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
        return this.pages.map((hh => {
          var bh;
          return {
            id: hh.reachLogIslandId,
            name: this.translate(hh.reachLogIslandNameKey),
            awake: hh.reachLogIslandAwake,
            gold: hh.reachLogPageGold,
            caught: hh.reachLogPageFish.filter((hh => hh.reachLogFishCaught && !hh.reachLogFishVisitor)).length,
            total: hh.reachLogPageFish.filter((hh => !hh.reachLogFishVisitor)).length,
            fish: hh.reachLogPageFish.map((hh => {
              const bh = hh.reachLogFishBestKg;
              return {
                itemName: hh.reachLogFishItem,
                name: hh.reachLogFishCaught ? this.itemName(hh.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: hh.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / hh.reachLogFishChance))
                }),
                best: hh.reachLogFishCaught ? null === bh ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: bh.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: hh.reachLogFishMarks,
                ribbons: fx.map((bh => 0 !== (hh.reachLogFishRibbons & bh))),
                glimmer: 0 !== (8 & hh.reachLogFishRibbons),
                halo: 0 !== (32 & hh.reachLogFishRibbons),
                fresh: hh.reachLogFishFresh,
                visitor: hh.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (bh = hh.reachLogPageReturner) && void 0 !== bh ? bh : null)
          }
        }))
      }
      buildReturner(hh) {
        return null === hh ? null : {
          itemName: hh.reachLogReturnerFishItem,
          line: this.translate(hh.reachLogReturnerLineKey, {
            name: this.translate(hh.reachLogReturnerNameKey),
            trinket: this.translate(hh.reachLogReturnerTrinketKey)
          }),
          back: hh.reachLogReturnerBack
        }
      }
      receivePassagePhase(hh) {
        null !== this.passagePhase && this.passagePhase !== hh && (this.pagesCurrent = !1), this.passagePhase = hh
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const mx = "skyblockLampLightView";
    class wx {
      constructor(hh, bh, Bh) {
        this.OW = hh, this.translate = bh, this.requestCommand = Bh, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.UH = !1, this.getSnapshot = () => this.snapshot, this.setRelease = hh => {
          hh ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = hh => {
          this.send("buy", hh)
        }, this.socket = hh => {
          this.send("socket", null !== hh && void 0 !== hh ? hh : gh)
        }, this.wearTint = hh => {
          this.send("tint", null !== hh && void 0 !== hh ? hh : gh)
        }, this.setSituation = hh => {
          this.situation = hh, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        if (this.message = hh, null !== hh.lampLightShop && (this.shop = hh.lampLightShop), "open" === hh.lampLightKind && (this.refusalKey = null), "reply" === hh.lampLightKind) {
          var bh, Bh;
          const kh = hh.lampLightReplyTag,
            Oh = null !== kh && kh === (null === (bh = this.pendingOff) || void 0 === bh ? void 0 : bh.tag);
          var xh, Vh;
          if (Oh ? this.settleOff() : null !== kh && kh === (null === (Bh = this.pending) || void 0 === Bh ? void 0 : Bh.tag) && this.settleReply(), this.refusalKey = hh.lampLightRefusalKey, null !== hh.lampLightBought && !Oh) this.sparkle = {
            id: hh.lampLightBought,
            count: (null !== (xh = null === (Vh = this.sparkle) || void 0 === Vh ? void 0 : Vh.count) && void 0 !== xh ? xh : 0) + 1
          }
        }
        hh.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === hh.lampLightKind && (this.lastGained = hh.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(hh) {
        hh !== this.atChair && (this.atChair = hh, hh && (this.refusalKey = null), this.emit())
      }
      setTranslator(hh, bh) {
        this.translate = hh, this.locale = null !== bh && void 0 !== bh ? bh : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.UH = !0
      }
      send(hh, bh) {
        var Bh;
        null === this.pending && "ready" === (null === (Bh = this.message) || void 0 === Bh ? void 0 : Bh.lampLightStatus) && this.atChair && (this.pending = this.request(hh, bh, (() => {
          this.pending = null
        })), this.emit())
      }
      request(hh, bh, Bh) {
        const Vh = ++this.lastTag,
          kh = setTimeout((() => {
            Bh(), this.emit()
          }), xh.d);
        return this.requestCommand({
          lampLightVerb: hh,
          lampLightChoice: bh,
          lampLightCommandTag: Vh
        }), {
          tag: Vh,
          timeout: kh
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.UH || (this.snapshot = this.buildSnapshot(), this.OW(this.snapshot))
      }
      formatLight(hh) {
        return Math.floor(hh).toLocaleString(this.locale)
      }
      formatPercent(hh) {
        const bh = 100 * hh;
        return bh >= 10 ? Math.round(bh).toLocaleString(this.locale) : bh.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(hh, bh) {
        if ("bite" === hh) return this.translate("skyblockGame:lampLightBite", {
          seconds: (bh.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === hh) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(bh.lampLightRareChance)
        });
        if ("notice" === hh) return null === bh.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(bh.lampLightNoticeChance)
        });
        const Bh = "meter" === hh ? bh.lampLightMeterCatches : bh.lampLightBloomCatches;
        return null === Bh ? null : this.translate("meter" === hh ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Bh))
        })
      }
      oddsLines(hh, bh) {
        const Bh = (hh, bh) => {
            var Bh;
            return null !== (Bh = {
              bite: bh.lampLightBiteMs,
              rare: bh.lampLightRareChance,
              meter: bh.lampLightMeterCatches,
              bloom: bh.lampLightBloomCatches,
              notice: bh.lampLightNoticeChance
            } [hh]) && void 0 !== Bh ? Bh : 0
          },
          xh = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Vh = [];
        for (const kh of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Oh = this.formatOdds(kh, hh),
            vh = this.formatOdds(kh, bh);
          if (null === Oh || null === vh || "bite" !== kh && "rare" !== kh && Oh === vh) continue;
          const Zh = Bh(kh, bh) - Bh(kh, hh),
            Rh = xh[kh] ? Zh < 0 : Zh > 0;
          Vh.push({
            label: kh,
            before: Oh,
            after: vh,
            tone: Oh === vh ? "same" : Rh ? "better" : "worse"
          })
        }
        return Vh
      }
      charmView(hh, bh, Bh) {
        const xh = hh.lampLightCharmId.charAt(0).toUpperCase() + hh.lampLightCharmId.slice(1),
          Vh = "bloom" === this.situation;
        return {
          id: hh.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${xh}`),
          effect: this.translate(`skyblockGame:lampLightCharm${xh}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(hh.lampLightCharmCost)
          }),
          owned: hh.lampLightCharmOwned,
          affordable: Bh >= hh.lampLightCharmCost,
          socketed: bh.lampLightSocketed === hh.lampLightCharmId,
          lines: this.oddsLines(Vh ? bh.lampLightBareBloom : bh.lampLightBareOpen, Vh ? hh.lampLightCharmBloom : hh.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var hh, bh, Bh, xh;
        const Vh = this.message,
          kh = "ready" === (null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) ? this.shop : null,
          Oh = null !== (hh = null === Vh || void 0 === Vh ? void 0 : Vh.lampLightBalance) && void 0 !== hh ? hh : 0,
          vh = this.atChair,
          Zh = "loading" === (null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Rh = "ready" !== (null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) || vh ? null !== (bh = this.refusalKey) && void 0 !== bh ? bh : Zh : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Vh && "locked" !== Vh.lampLightStatus,
          status: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) && void 0 !== Bh ? Bh : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Oh)
          }),
          releasing: null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.lampLightReleasing) && void 0 !== xh && xh,
          gained: null === Vh || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Vh || void 0 === Vh ? void 0 : Vh.lampLightStatus) && vh && null === this.pending,
          situation: this.situation,
          shop: null === kh ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: kh.lampLightOddsRod,
              island: this.translate(kh.lampLightIslandNameKey)
            }),
            heldRod: null !== kh.lampLightHeldRod,
            charms: kh.lampLightCharms.map((hh => this.charmView(hh, kh, Oh))),
            tints: kh.lampLightTints.map((hh => {
              const bh = hh.lampLightTintId,
                [Bh, xh, Vh] = hh.lampLightTintColour;
              return {
                id: bh,
                name: this.translate(`skyblockGame:lampLightTint${bh.charAt(0).toUpperCase()}${bh.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(hh.lampLightTintCost)
                }),
                owned: hh.lampLightTintOwned,
                affordable: Oh >= hh.lampLightTintCost,
                wearing: kh.lampLightTint === bh,
                colour: `rgb(${Bh}, ${xh}, ${Vh})`
              }
            })),
            wearingIslandColours: null === kh.lampLightTint
          },
          notice: null === Rh ? null : this.translate(Rh),
          sparkle: this.sparkle
        }
      }
    }
    const lx = "skyblockMagmawardView";
    class Cx {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.OW = hh, this.now = bh, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = jh.map((() => 0)), this.wornAt = jh.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      QW(hh) {
        var bh, Bh;
        const xh = jh.map(((bh, Bh) => !0 === hh.magmawardPiecesWorn[Bh]));
        if (!xh.includes(!0)) return this.snapshot = null, void this.OW(null);
        const Vh = this.now(),
          kh = this.snapshot;
        null === kh && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Oh = hh.magmawardFuelCarried,
          vh = !xh.includes(!1);
        let Zh = null !== (bh = null === kh || void 0 === kh ? void 0 : kh.pulse) && void 0 !== bh ? bh : null,
          Rh = null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.flare) && void 0 !== Bh ? Bh : null;
        hh.magmawardFuelBurned ? (Zh = "burn", Rh = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Vh, this.flareAt = Vh) : null !== kh && Oh > kh.fuel && (Zh = "gain", this.pulseToken++, this.pulseAt = Vh), vh && null !== kh && !kh.fullSet && (Rh = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Vh, this.setLitAt = Vh);
        const nh = jh.map(((hh, bh) => (xh[bh] && null !== kh && !kh.pieces[bh].worn && (this.wornTokens[bh]++, this.wornAt[bh] = Vh), {
          itemName: hh,
          worn: xh[bh],
          wornToken: this.wornTokens[bh],
          justWorn: xh[bh] && this.isPlaying(this.wornAt[bh], Vh)
        })));
        this.snapshot = {
          pieces: nh,
          wornCount: xh.filter(Boolean).length,
          fullSet: vh,
          fuel: Oh,
          fuelState: Oh <= 0 ? "empty" : Oh <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Vh) ? Zh : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Vh) ? Rh : null,
          flareToken: this.flareToken,
          setLit: vh && this.isPlaying(this.setLitAt, Vh),
          setLitToken: this.setLitToken
        }, this.OW(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.OW(null)
      }
      isPlaying(hh, bh) {
        return bh - hh < 1200
      }
    }
    const ix = "skyblockGlowtideView";
    class Yx {
      constructor(hh) {
        this.OW = hh, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = hh => {
          this.arrow = hh, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      QW(hh) {
        this.bloom = hh.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.OW(null))
      }
      afterRender(hh, bh) {
        const Bh = this.bloom;
        if (null === Bh || null === hh) return;
        const xh = Bh.glowtideBloomX - hh[0],
          Vh = Bh.glowtideBloomZ - hh[2],
          kh = Math.hypot(xh, Vh),
          Oh = this.snapshot,
          vh = null !== Oh && void 0 !== Oh && Oh.inRange ? 1 : 0,
          Zh = kh <= 12.5 + vh && hh[1] - Bh.glowtideBloomY <= 10 + vh;
        !Zh || null !== Oh && void 0 !== Oh && Oh.inRange || this.inRangeToken++;
        const Rh = {
          colour: Bh.glowtideBloomColour,
          inRange: Zh,
          distance: Math.round(kh),
          inRangeToken: this.inRangeToken
        };
        (null === Oh || Rh.colour !== Oh.colour || Rh.inRange !== Oh.inRange || !Zh && Rh.distance !== Oh.distance) && (this.snapshot = Rh, this.OW(Rh));
        const nh = Wh.e.computeShortestRotation(bh, (0, Wh.jb)([xh, 0, Vh]));
        null === this.arrow || Math.abs(nh - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${nh}rad)`, this.arrowTurn = nh)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.OW(null)
      }
    }
    const Qx = "skyblockGlowMeterView";
    class Lx {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.OW = hh, this.now = bh, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      QW(hh) {
        const bh = this.now(),
          {
            glowMeterFill: Bh,
            glowMeterCapacity: xh
          } = hh,
          Vh = Bh >= xh,
          kh = this.snapshot;
        null !== kh && (Vh && !kh.full && (this.fullToken++, this.fullAt = bh), kh.full && !Vh ? (this.burstToken++, this.burstAt = bh) : Bh > kh.fill && (this.gainToken++, this.gainAt = bh)), this.snapshot = {
          fill: Bh,
          capacity: xh,
          ratio: Math.min(1, Math.max(0, Bh / xh)),
          full: Vh,
          rares: hh.glowMeterRares,
          ready: Vh && this.isPlaying(this.fullAt, bh),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, bh),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, bh),
          gainToken: this.gainToken
        }, this.OW(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.OW(null)
      }
      isPlaying(hh, bh) {
        return bh - hh < 2e3
      }
    }
    const px = "skyblockHushWaitView";
    class dx {
      constructor(hh) {
        this.OW = hh, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      QW(hh) {
        let {
          hushWaitMs: bh,
          hushWaitTotalMs: Bh,
          hushWaitLines: xh
        } = hh;
        if (this.clearTimers(), this.token++, 0 === xh.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (bh <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: xh[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Vh = Math.max(null !== Bh && void 0 !== Bh ? Bh : bh, bh),
          kh = Vh - bh,
          Oh = hh => Vh * hh / xh.length,
          vh = hh => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Vh,
              elapsedMs: kh,
              line: xh[hh],
              lineIndex: hh
            })
          };
        let Zh = 0;
        for (; Zh + 1 < xh.length && Oh(Zh + 1) <= kh;) Zh++;
        vh(Zh);
        for (let Rh = Zh + 1; Rh < xh.length; Rh++) this.later(Oh(Rh) - kh, (() => {
          vh(Rh)
        }));
        this.later(bh, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(hh) {
        this.snapshot = hh, this.OW(hh)
      }
      later(hh, bh) {
        this.timers.push(setTimeout(bh, hh))
      }
      clearTimers() {
        for (const hh of this.timers) clearTimeout(hh);
        this.timers = []
      }
    }
    const Ix = "skyblockTideChartsView",
      Jx = 36e5,
      Sx = 864e5;

    function ax(hh, bh, Bh) {
      const [xh, Vh, kh, Oh] = hh.tideChartArea, vh = Math.floor(bh), Zh = Math.floor(Bh);
      return vh >= xh && vh <= kh && Zh >= Vh && Zh <= Oh
    }

    function Nx(hh, bh, Bh) {
      const [xh, Vh, kh, Oh] = hh.tideChartWater;
      return function(hh, bh, Bh, xh, Vh, kh) {
        const Oh = 4 - eh(Math.floor(Vh) - (hh - Bh), Bh);
        return 5 * eh(Math.floor(kh) - (bh - xh), xh) + Oh
      }(xh, Vh, kh, Oh, bh, Bh)
    }

    function gx(hh, bh, Bh) {
      const xh = hh.tideCharts;
      for (let Vh = 0; Vh < xh.length; Vh++)
        if (ax(xh[Vh], bh, Bh)) return xh[Vh];
      return null
    }

    function Fx(hh, bh, Bh) {
      const xh = Math.max(0, bh - Bh);
      return xh > Sx ? hh("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(xh / Sx))
      }) : xh > Jx ? hh("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(xh / Jx))
      }) : hh("skyblockGame:tideChartsTurnSoon")
    }
    class sx extends Rh {
      constructor(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(hh, Bh, xh), this.translate = bh, this.now = Vh, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.AH = hh => {
          this.picked = hh, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        const bh = this.message;
        if (null !== bh)
          for (const xh of hh.tideCharts) {
            var Bh;
            const hh = bh.tideCharts.find((hh => hh.tideChartIsland === xh.tideChartIsland)),
              Vh = xh.tideChartLit & ~(null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.tideChartLit) && void 0 !== Bh ? Bh : 0);
            void 0 !== hh && 0 !== Vh && (this.pulse = {
              island: xh.tideChartIsland,
              cells: Vh,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = hh, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(hh, bh) {
        var Bh;
        const xh = null === this.message || Number.isNaN(hh) ? null : gx(this.message, hh, bh),
          Vh = null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.tideChartIsland) && void 0 !== Bh ? Bh : null,
          kh = null === xh ? -1 : function(hh, bh, Bh) {
            const [xh, Vh, kh, Oh] = hh.tideChartWater;
            return function(hh, bh, Bh, xh, Vh, kh, Oh) {
              return ((Vh - hh) / (Bh + Oh)) ** 2 + ((kh - bh) / (xh + Oh)) ** 2 <= 1
            }(xh, Vh, kh, Oh, bh, Bh, 2) ? Nx(hh, bh, Bh) : -1
          }(xh, hh, bh);
        return (Vh !== this.hereIsland || kh !== this.hereCell) && (this.hereIsland = Vh, this.hereCell = kh, null !== Vh && (this.lastIsland = Vh), !0)
      }
      afterRender(hh) {
        if (null === this.message) return;
        this.lastX = null === hh ? Number.NaN : hh[0], this.lastZ = null === hh ? Number.NaN : hh[2];
        const bh = this.locate(this.lastX, this.lastZ),
          Bh = this.expirePulses();
        (bh || Bh || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const hh = this.now();
        return !(!this.open || hh - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = hh, Fx(this.translate, this.message.tideChartTurnsInMs, hh - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(hh, bh) {
        const Bh = null === this.message ? null : gx(this.message, hh, bh);
        if (null === Bh) return;
        const xh = Nx(Bh, hh, bh);
        0 === (Bh.tideChartPreBlank & 1 << xh) && (this.cast = {
          island: Bh.tideChartIsland,
          cell: xh,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const hh = this.now();
        let bh = !1;
        return 0 !== this.pulse.cells && hh - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, bh = !0), null !== this.cast && hh - this.cast.atMs >= 1500 && (this.cast = null, bh = !0), bh
      }
      setTranslator(hh) {
        this.translate = hh, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(hh, bh) {
        var Bh;
        return null !== (Bh = hh.tideCharts.find((hh => hh.tideChartIsland === bh))) && void 0 !== Bh ? Bh : null
      }
      describe(hh) {
        var bh, Bh, xh;
        const Vh = hh.tideChartIsland,
          kh = [];
        for (let Th = 0; Th < 25; Th++) {
          const bh = 1 << Th;
          0 !== (hh.tideChartLit & bh) ? kh.push("lit") : 0 !== (hh.tideChartClear & bh) ? kh.push("clear") : 0 !== (hh.tideChartPreBlank & bh) ? kh.push("shore") : kh.push("water")
        }
        const Oh = function(hh) {
            let bh = 0;
            for (let Bh = hh >>> 0; 0 !== Bh; Bh &= Bh - 1) bh++;
            return bh
          }(hh.tideChartLit),
          vh = hh.tideChartInkCount,
          Zh = this.translate(hh.tideChartIslandNameKey),
          Rh = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Oh),
            ink: String(vh)
          }),
          nh = null === hh.tideChartPictureNameKey ? null : this.translate(hh.tideChartPictureNameKey),
          oh = this.hereIsland === Vh && -1 !== this.hereCell ? this.hereCell : null,
          Wh = [`${Zh}: ${Rh}.`];
        if (null !== nh && Wh.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: nh
          })), null !== oh) {
          const hh = Math.floor(oh / 5) + 1,
            bh = oh % 5 + 1;
          Wh.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(hh),
            column: String(bh)
          }))
        }
        return {
          island: Vh,
          islandName: Zh,
          cells: kh,
          hereCell: oh,
          lit: Oh,
          ink: vh,
          litText: Rh,
          pictureName: nh,
          gridLabel: Wh.join(" "),
          pulseCells: this.pulse.island === Vh ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (bh = this.cast) || void 0 === bh ? void 0 : bh.island) === Vh ? this.cast.cell : null,
          castToken: null !== (Bh = null === (xh = this.cast) || void 0 === xh ? void 0 : xh.token) && void 0 !== Bh ? Bh : 0
        }
      }
      buildSnapshot() {
        var hh, bh, Bh;
        const xh = this.message;
        if (null === xh || 0 === xh.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Vh = this.findChart(xh, this.hereIsland),
          kh = null !== (hh = null !== (bh = null !== (Bh = this.findChart(xh, this.open ? this.picked : null)) && void 0 !== Bh ? Bh : Vh) && void 0 !== bh ? bh : this.findChart(xh, this.lastIsland)) && void 0 !== hh ? hh : xh.tideCharts[0],
          Oh = null === Vh ? null : this.describe(Vh);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Oh,
          card: kh === Vh ? Oh : this.describe(kh),
          turnsText: Fx(this.translate, xh.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(xh.tideChartBookCount)
          }),
          tabs: xh.tideCharts.map((hh => ({
            island: hh.tideChartIsland,
            name: this.translate(hh.tideChartIslandNameKey),
            selected: hh.tideChartIsland === kh.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const qx = "skyblockRegularsView",
      zx = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      cx = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Dx(hh, bh) {
      return "given" === hh ? bh.given : "owed" === hh ? bh.owed : bh.goal
    }
    class jx extends Rh {
      constructor(hh, bh, Bh, xh) {
        super(hh, Bh, xh), this.translate = bh, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = hh => hh, this.openIsland = hh => {
          this.selected = hh, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = hh => {
          this.selected = hh, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        this.message = hh, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const hh = this.openedFromReachLog;
        return this.openedFromReachLog = !1, hh
      }
      setTranslator(hh, bh, Bh) {
        this.translate = hh, void 0 !== Bh && (this.itemName = Bh), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(hh, bh, Bh) {
        return {
          text: this.translate(Dx(hh, bh), Bh),
          given: "given" === hh
        }
      }
      describeRegular(hh, bh) {
        const Bh = this.translate,
          xh = null !== hh.regularKg,
          Vh = hh.regularMeetings,
          kh = xh ? 0 === Vh ? Bh("skyblockGame:regularsNotMet") : 1 === Vh ? Bh("skyblockGame:regularsMeetingsOne") : Bh("skyblockGame:regularsMeetings", {
            count: Vh
          }) : "";
        return {
          id: hh.regularId,
          name: Bh(hh.regularNameKey),
          line: Bh(hh.regularLineKey),
          itemName: hh.regularFishItem,
          fishName: this.itemName(hh.regularFishItem),
          tagged: xh,
          size: null === hh.regularKg ? Bh("skyblockGame:regularsNotTagged") : Bh("skyblockGame:regularsSize", {
            kg: hh.regularKg.toFixed(1)
          }),
          meetings: kh,
          chance: Bh("skyblockGame:regularsChance", {
            count: hh.regularOneInCasts
          }),
          resting: hh.regularRestingToday,
          gifts: [{
            text: Bh("skyblockGame:regularsGiftFlare"),
            given: Vh >= 3
          }, this.describeGift(hh.regularTintGift, zx, {
            tint: Bh(hh.regularTintNameKey)
          })],
          history: [...hh.regularHistory].reverse().map((hh => {
            const xh = hh.regularMeetingKg.toFixed(1),
              Vh = bh - hh.regularMeetingDay;
            return Vh <= 0 ? Bh("skyblockGame:regularsToday", {
              kg: xh
            }) : Bh("skyblockGame:regularsDaysAgo", {
              days: Vh,
              kg: xh
            })
          }))
        }
      }
      describeIsland(hh, bh) {
        return {
          id: hh.regularsIslandId,
          name: this.translate(hh.regularsIslandNameKey),
          charm: this.describeGift(hh.regularsCharmGift, cx, {
            charm: this.translate(hh.regularsCharmNameKey)
          }),
          regulars: hh.regularsList.map((hh => this.describeRegular(hh, bh)))
        }
      }
      buildSnapshot() {
        var hh, bh, Bh, xh;
        const Vh = this.message;
        if (null === Vh) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const kh = Vh.regularsIslands.map((hh => this.describeIsland(hh, Vh.regularsToday))),
          Oh = null !== (hh = null !== (bh = null === (Bh = kh.find((hh => hh.id === this.selected))) || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : null === (xh = kh[0]) || void 0 === xh ? void 0 : xh.id) && void 0 !== hh ? hh : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Oh,
          islands: kh
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const ex = "skyblockHiddenWatersView";
    class Gx {
      constructor(hh) {
        this.OW = hh, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      QW(hh) {
        this.snapshot = function(hh) {
          const [bh, Bh] = hh.hiddenWatersMapSize, xh = (hh, xh) => ({
            left: 1 - hh / bh,
            top: xh / Bh
          }), Vh = new Map;
          for (const [Oh, vh] of hh.hiddenWatersGlimpses) {
            var kh;
            const hh = null !== (kh = Vh.get(Oh)) && void 0 !== kh ? kh : [];
            hh.push(vh), Vh.set(Oh, hh)
          }
          return {
            found: hh.hiddenWatersFound,
            total: hh.hiddenWatersTotal,
            aspect: Bh / bh,
            pins: hh.hiddenWatersPins.map((hh => {
              let [bh, Bh] = hh;
              return xh(bh, Bh)
            })),
            islands: hh.hiddenWatersIslands.map((hh => {
              let [Vh, kh, Oh, vh] = hh;
              const {
                left: Zh,
                top: Rh
              } = xh(Oh + 1, kh);
              return {
                left: Zh,
                top: Rh,
                width: (Oh + 1 - Vh) / bh,
                height: (vh + 1 - kh) / Bh
              }
            })),
            glimpses: Vh
          }
        }(hh), this.OW(this.snapshot)
      }
    }
    const yx = "skyblockDialogueView";
    class Px extends Rh {
      constructor(hh, bh, Bh, xh, Vh) {
        super(hh, Bh, xh), this.translate = bh, this.requestDialogue = Vh, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = hh => {
          this.selection = {
            kind: "quest",
            questId: hh
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = hh => {
          this.selection = {
            kind: "character",
            npcId: hh
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      QW(hh) {
        this.received = !0, this.scripts = hh.questDialogueScripts, this.speakers = new Map(hh.questDialogueSpeakers.map((hh => [hh.dialogueSpeakerId, hh]))), this.emit()
      }
      setTranslator(hh) {
        this.translate = hh, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var hh;
        const bh = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...bh,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Bh = this.selection;
        if ("quest" === Bh.kind) {
          const hh = this.scripts.find((hh => hh.dialogueQuestId === Bh.questId));
          return {
            ...bh,
            characters: [],
            questFocus: Bh.questId,
            conversations: hh ? [this.conversation(hh)] : []
          }
        }
        const xh = [];
        for (let kh = this.scripts.length - 1; kh >= 0; kh--) {
          const hh = this.scripts[kh].dialogueLines;
          for (let bh = hh.length - 1; bh >= 0; bh--) xh.includes(hh[bh].dialogueSpeakerId) || xh.push(hh[bh].dialogueSpeakerId)
        }
        const Vh = null !== Bh.npcId && xh.includes(Bh.npcId) ? Bh.npcId : null !== (hh = xh[0]) && void 0 !== hh ? hh : null;
        return {
          ...bh,
          characters: xh.map((hh => {
            var bh, Bh;
            return {
              id: hh,
              styling: null !== (bh = null === (Bh = this.speakers.get(hh)) || void 0 === Bh ? void 0 : Bh.dialogueSpeakerStyling) && void 0 !== bh ? bh : hh,
              selected: hh === Vh
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((hh => hh.dialogueLines.some((hh => hh.dialogueSpeakerId === Vh)))).map((hh => this.conversation(hh))).reverse()
        }
      }
      conversation(hh) {
        let bh = null;
        return {
          questId: hh.dialogueQuestId,
          questName: this.translate(hh.dialogueQuestNameKey),
          completed: hh.dialogueQuestCompleted,
          lines: hh.dialogueLines.map(((hh, Bh) => {
            var xh;
            const Vh = hh.dialogueSpeakerId === bh || null === (xh = this.speakers.get(hh.dialogueSpeakerId)) || void 0 === xh ? void 0 : xh.dialogueSpeakerStyling;
            return bh = hh.dialogueSpeakerId, {
              key: Bh,
              display: {
                line: {
                  translationKey: hh.dialogueLineKey,
                  params: this.params(hh.dialogueLineParams)
                },
                speakerName: Vh,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(hh) {
        if (void 0 !== hh) return Object.fromEntries(Object.entries(hh).map((hh => {
          let [bh, Bh] = hh;
          return [bh, "string" === typeof Bh ? Bh : this.translate(Bh.translationKey)]
        })))
      }
    }
    var rx = Bh(391),
      Ux = Bh(1535),
      Ax = Bh(87);
    const Mx = "skyblockAutographsView";

    function Ex(hh) {
      const bh = rx.f[hh];
      return {
        label: bh.chatTag.map((hh => hh.str)).join(""),
        icon: bh.icon,
        colour: bh.mainRGB
      }
    }
    class ux extends Rh {
      constructor(hh) {
        let bh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = bh, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      QW(hh) {
        this.signatures = hh.autographSignatures, hh.autographOpen ? this.show() : this.emit()
      }
      setTranslator(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = bh, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var hh;
        const bh = null !== (hh = this.signatures) && void 0 !== hh ? hh : [],
          Bh = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          xh = [...bh].sort(((hh, bh) => Number(null !== bh.autographRank) - Number(null !== hh.autographRank) || bh.autographSignedAtMs - hh.autographSignedAtMs)).map((hh => ({
            key: `${hh.autographSignedAtMs}|${hh.autographSignerName}`,
            name: (0, Ux.c)(hh.autographSignerName, !Ax.featureFlags.canSeeRealPlayerNames),
            rank: null === hh.autographRank ? null : Ex(hh.autographRank),
            signedOn: Bh.format(hh.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: xh,
          total: xh.length,
          rankTotal: xh.filter((hh => null !== hh.rank)).length
        }
      }
    }
    const hV = "skyblockHudView",
      bV = () => {},
      BV = {
        getItem: () => null,
        setItem: bV,
        removeItem: bV
      };
    class xV {
      constructor(hh) {
        let {
          translate: bh,
          translateWithIcons: Bh,
          setMenuOpen: xh = bV,
          dismissMenu: Vh = () => {
            xh(!1)
          },
          publishSkills: kh = bV,
          publishQuests: Oh = bV,
          publishQuestNotification: vh = bV,
          publishDungeons: Zh = bV,
          publishCollections: Rh = bV,
          publishMap: nh = bV,
          publishHud: Wh = bV,
          publishPortalTransit: Th = bV,
          publishDailyReward: Hh = bV,
          publishMailbox: th = bV,
          publishQuestGraph: fh = bV,
          publishForge: Xh = bV,
          publishSmuggler: Kh = bV,
          publishKeepersChair: mh = bV,
          publishReachLog: wh = bV,
          publishLampLight: lh = bV,
          publishMagmaward: Ch = bV,
          publishGlowtide: Yh = bV,
          publishGlowMeter: Qh = bV,
          publishHushWait: Lh = bV,
          publishPassage: ph = bV,
          publishTideCharts: dh = bV,
          publishRegulars: Ih = bV,
          publishHiddenWaters: Jh = bV,
          publishDialogue: Sh = bV,
          publishAutographs: ah = bV,
          isLoadingScreenUp: Nh = () => !1,
          onDailyRewardCoinLanded: gh = bV,
          onDailyRewardStarted: Fh = bV,
          onDailyRewardFinished: sh = bV,
          onDailyRewardItemLanded: qh = bV,
          onMailboxStarted: zh = bV,
          journeyStorage: ch = BV,
          requestTracking: Dh = bV,
          requestTravel: jh = bV,
          requestDungeonEnter: eh = bV,
          requestQuestJump: Gh = bV,
          requestQuestArrive: yh = bV,
          requestForge: Ph = bV,
          requestSmuggle: rh = bV,
          requestKeepersChairAim: Uh = bV,
          requestReachLogOpen: Ah = bV,
          requestLampLight: Mh = bV,
          requestDialogue: Eh = bV
        } = hh;
        this.navigation = void 0, this.map = void 0, this.compass = new ih, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = hh => hh, this.close = () => {
          for (const hh of this.panels) hh.close()
        }, this.setMenuOpen = xh, this.publishHud = Wh, this.portalTransit = new YB(Th, ch), this.magmaward = new Cx(Ch), this.glowtide = new Yx(Yh), this.glowMeter = new Lx(Qh), this.hushWait = new dx(Lh), this.dailyReward = new pB(Hh, (() => Nh() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (hh => {
          this.quests.setNotificationsHeld(hh)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), gh, Fh, sh, qh);
        const uh = hh => {
          this.panels.some((hh => hh.isOpen())) || (hh ? Vh() : this.setMenuOpen(!1))
        };
        this.skills = new yb(kh, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), bh, void 0, void 0, uh), this.quests = new Mb(Oh, Dh, bh, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, uh, vh), this.dungeons = new hB(Zh, bh, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, uh, eh), this.collections = new lB(Rh, bh, (() => {
          this.beforePanelOpen(this.collections)
        }), uh), this.map = new oh(nh, jh, bh, (() => {
          this.beforePanelOpen(this.map)
        }), uh), this.questGraph = new sB(fh, bh, (() => {
          this.beforePanelOpen(this.questGraph)
        }), uh, Gh, yh, ch), this.forge = new Bx(Xh, bh, (() => {
          this.beforePanelOpen(this.forge)
        }), uh, Ph), this.smuggler = new kx(Kh, bh, (() => {
          this.beforePanelOpen(this.smuggler)
        }), uh, rh), this.lampLight = new wx(lh, bh, Mh), this.keepersChair = new Wx(mh, bh, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (hh => {
          this.lampLight.onChairClosed(), uh(hh)
        }), Uh), this.reachLog = new Kx(wh, bh, (() => {
          this.beforePanelOpen(this.reachLog)
        }), uh, Ah), this.passage = new nx(ph, bh, (() => {
          this.beforePanelOpen(this.passage)
        }), uh), this.tideCharts = new sx(dh, bh, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), uh), this.regulars = new jx(Ih, bh, (() => {
          this.beforePanelOpen(this.regulars)
        }), (hh => {
          this.regulars.takeReturnToReachLog() && !hh && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), uh(hh)
        })), this.hiddenWaters = new Gx(Jh), this.dialogue = new Px(Sh, bh, (() => {
          this.beforePanelOpen(this.dialogue)
        }), uh, Eh), this.autographs = new ux(ah, (() => {
          this.beforePanelOpen(this.autographs)
        }), uh), this.mailbox = new SB(th, (() => Nh() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), zh), this.quests.translateWithIcons = null !== Bh && void 0 !== Bh ? Bh : null, this.skills.onLevelUp = hh => {
          this.quests.notify(hh)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new eb(this.map, this.quests, this.compass, bh)
      }
      getHudSnapshot() {
        const hh = this.hudSnapshot,
          bh = this.dailyReward.getHeldCoins();
        return null === hh || bh <= 0 || !("hudPurseCoins" in hh) ? hh : {
          ...hh,
          hudPurseCoins: Math.max(0, hh.hudPurseCoins - bh)
        }
      }
      receiveHud(hh) {
        this.hudSnapshot = hh, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(hh) {
        this.setMenuOpen(!0);
        const bh = hh === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = hh;
        for (const Bh of this.panels) Bh === hh || bh && Bh === this.reachLog || Bh.close();
        this.openingPanel = null
      }
      setTranslator(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bh => this.resolveItemName(bh, hh);
        this.quests.translateWithIcons = null !== Bh && void 0 !== Bh ? Bh : null, this.navigation.setTranslator(hh, bh), this.lampLight.setTranslator(hh, bh), this.mailbox.setItemName(xh);
        for (const Vh of this.panels) Vh.setTranslator(hh, bh, xh)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const hh of this.panels) hh.dispose()
      }
    }
    var VV = Bh(1326),
      kV = Bh.n(VV),
      OV = Bh(19),
      vV = Bh(42840),
      ZV = Bh(6915),
      RV = Bh(2802),
      nV = Bh(2601),
      oV = Bh(10503),
      WV = Bh(1467),
      TV = Bh(1910),
      HV = Bh(1364);

    function tV(hh) {
      let {
        controller: bh,
        minimap: Bh,
        children: xh
      } = hh;
      const Vh = (0, TV.i)(hV, bh.getHudSnapshot()),
        [kh, Oh] = (0, Qh.useState)(bh.skills.getSnapshot().overallLevel);
      (0, TV.h)(Gb, (hh => {
        Oh(hh.overallLevel)
      }));
      const vh = (0, Qh.useRef)(null);
      (0, TV.h)(LB, (hh => {
        ! function(hh, bh) {
          if (null === hh || "function" !== typeof hh.animate) return;
          const Bh = bh ? 1.35 : 1.15;
          hh.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Bh})`
          }, {
            transform: "scale(1)"
          }], {
            duration: bh ? 320 : 160,
            easing: "ease-out"
          }), hh.classList.toggle("Receiving", !bh), bh && (hh.classList.remove("Shine"), hh.offsetWidth, hh.classList.add("Shine"))
        }(vh.current, hh)
      }));
      const {
        t: Zh
      } = (0, WV.D)(), {
        isTouchScreen: Rh
      } = (0, OV.m)(["isTouchScreen"]), [nh, oh] = (0, Qh.useState)(null);
      return (0, ZV.u)(nh, ".SkyblockRightHud"), null !== Vh || Bh ? (0, HV.jsx)(vV.g, {
        placement: "topRight",
        children: (0, HV.jsxs)("div", {
          className: kV()("SkyblockRightHud", {
            TouchScreen: Rh
          }),
          children: [Bh, null !== Vh && (0, HV.jsxs)("div", {
            ref: oh,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Vh ? (0, HV.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Vh.hudHelpText
            }) : (0, HV.jsxs)(HV.Fragment, {
              children: [(0, HV.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, HV.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, HV.jsx)("strong", {
                    style: {
                      color: Wh.q.cyanUiText
                    },
                    children: Zh(Vh.hudZoneNameKey)
                  }), null !== kh && (0, HV.jsx)("span", {
                    style: {
                      color: Wh.q.goldUiText
                    },
                    children: Zh("skyblockGame:level", {
                      level: (0, oV.h)(kh)
                    })
                  })]
                }), (0, HV.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: vh,
                  children: [(0, HV.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, HV.jsx)(RV.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, oV.h)(Vh.hudPurseCoins)]
                })]
              }), Vh.hudClockText.length > 0 && (0, HV.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, HV.jsx)(nV.c, {
                  text: Vh.hudClockText
                })
              })]
            }), xh, "hudZoneNameKey" in Vh && (0, HV.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var fV = Bh(66467);

    function XV(hh) {
      let {
        controller: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)();
      return (0, HV.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: bh.display.mountPlayer,
        title: Bh("skyblockGame:mapYouAreHere"),
        children: (0, HV.jsx)(fV.c, {
          icon: "player"
        })
      })
    }
    const KV = Bh(66677),
      mV = Object.fromEntries(KV.keys().map((hh => [hh.replace(/^\.\/(.*)\.png$/, "$1"), KV(hh)])));

    function wV(hh, bh) {
      var Bh;
      return null !== (Bh = mV[hh]) && void 0 !== Bh ? Bh : mV[bh]
    }

    function lV(hh) {
      let {
        imageKey: bh,
        fallbackImageKey: Bh,
        geometryKey: xh,
        alt: Vh,
        className: kh
      } = hh;
      const [Oh, vh] = (0, Qh.useState)((() => function(hh, bh) {
        return [{
          id: 0,
          imageKey: hh,
          geometryKey: bh,
          phase: "shown"
        }]
      }(bh, xh))), Zh = function(hh, bh, Bh) {
        const xh = hh[hh.length - 1];
        if (xh.imageKey === bh && xh.geometryKey === Bh) return hh;
        const Vh = {
          id: xh.id + 1,
          imageKey: bh,
          geometryKey: Bh,
          phase: "entering"
        };
        return xh.geometryKey === Bh ? [{
          ...xh,
          phase: "leaving"
        }, Vh] : [Vh]
      }(Oh, bh, xh);
      return Zh !== Oh && vh(Zh), (0, HV.jsx)(HV.Fragment, {
        children: Zh.map((hh => (0, HV.jsx)("img", {
          className: kV()("SkyblockMapTerrainImage", kh, {
            Entering: "entering" === hh.phase,
            Leaving: "leaving" === hh.phase
          }),
          src: wV(hh.imageKey, Bh),
          alt: "leaving" === hh.phase ? "" : Vh,
          onAnimationEnd: () => {
            vh((bh => function(hh, bh) {
              return hh.flatMap((hh => hh.id !== bh ? [hh] : "leaving" === hh.phase ? [] : [{
                ...hh,
                phase: "shown"
              }]))
            }(bh, hh.id)))
          }
        }, hh.id)))
      })
    }
    var CV = Bh(7498),
      iV = Bh(1924);

    function YV(hh) {
      if ("Tab" !== hh.key) return;
      const bh = Array.from(hh.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Bh = bh.indexOf(document.activeElement);
      var xh;
      if (hh.shiftKey && Bh <= 0) hh.preventDefault(), null === (xh = bh.at(-1)) || void 0 === xh || xh.focus();
      else if (!hh.shiftKey && (-1 === Bh || Bh === bh.length - 1)) {
        var Vh;
        hh.preventDefault(), null === (Vh = bh[0]) || void 0 === Vh || Vh.focus()
      }
    }

    function QV() {
      const hh = (0, Qh.useRef)(null);
      return (0, Qh.useCallback)((bh => {
        var Bh;
        bh ? (hh.current = document.activeElement, bh.focus()) : null === (Bh = hh.current) || void 0 === Bh || Bh.focus()
      }), [])
    }

    function LV(hh) {
      let {
        percent: bh,
        label: Bh,
        levelUpToken: xh,
        colour: Vh
      } = hh;
      return (0, HV.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Bh,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": bh,
        "aria-valuetext": Bh,
        children: [(0, HV.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${bh/100})`
          }
        }), null !== xh && void 0 !== xh && (0, HV.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Vh
          }
        }, xh)]
      })
    }

    function pV(hh) {
      let {
        mount: bh
      } = hh;
      return (0, HV.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: bh,
        hidden: !0,
        children: (0, HV.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, HV.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, HV.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function dV(hh, bh, Bh, xh) {
      (0, Qh.useLayoutEffect)((() => {
        const Vh = hh.current;
        if (!Bh || null === bh || void 0 === bh || !bh.local || !Vh) return;
        const kh = Array.from(Vh.querySelectorAll(".SkyblockMapNode")),
          Oh = [...bh.points, ...bh.portals],
          vh = () => {
            const hh = Vh.clientWidth,
              Bh = Vh.clientHeight,
              vh = kh.map(((Vh, kh) => {
                const vh = Oh[kh];
                return {
                  id: vh.id,
                  portal: kh >= bh.points.length,
                  x: vh.position[0] * hh / 100,
                  y: vh.position[1] * Bh / 100,
                  width: Vh.offsetWidth / xh,
                  height: Vh.offsetHeight / xh
                }
              })),
              Zh = new Map(Oh.map(((hh, bh) => [hh.id, kh[bh]])));
            for (const bh of function(hh, bh, Bh) {
                const xh = [],
                  Vh = [...hh].sort(((hh, bh) => Number(bh.portal) - Number(hh.portal) || hh.id.localeCompare(bh.id)));
                for (const kh of Vh) {
                  const hh = hh => Math.max(kh.width / 2, Math.min(bh - kh.width / 2, hh)),
                    Vh = hh => Math.max(kh.height / 2, Math.min(Bh - kh.height / 2, hh)),
                    Oh = [hh(kh.x)],
                    vh = [Vh(kh.y)];
                  for (const bh of xh) Oh.push(hh(bh.x - (bh.width + kh.width) / 2 - 4), hh(bh.x + (bh.width + kh.width) / 2 + 4)), vh.push(Vh(bh.y - (bh.height + kh.height) / 2 - 4), Vh(bh.y + (bh.height + kh.height) / 2 + 4));
                  let Zh = {
                      ...kh,
                      x: Oh[0],
                      y: vh[0]
                    },
                    Rh = 1 / 0,
                    nh = 1 / 0;
                  for (const bh of new Set(Oh))
                    for (const hh of new Set(vh)) {
                      let Bh = 0;
                      for (const Oh of xh) Bh += Math.max(0, (kh.width + Oh.width) / 2 + 4 - Math.abs(bh - Oh.x)) * Math.max(0, (kh.height + Oh.height) / 2 + 4 - Math.abs(hh - Oh.y));
                      const Vh = (bh - kh.x) ** 2 + (hh - kh.y) ** 2;
                      (Bh < Rh || Bh === Rh && Vh < nh) && (Zh = {
                        ...kh,
                        x: bh,
                        y: hh
                      }, Rh = Bh, nh = Vh)
                    }
                  xh.push(Zh)
                }
                return xh
              }(vh, hh, Bh)) {
              const hh = Zh.get(bh.id);
              hh.style.left = `${bh.x}px`, hh.style.top = `${bh.y}px`
            }
          };
        vh();
        const Zh = new ResizeObserver(vh);
        Zh.observe(Vh);
        for (const hh of kh) Zh.observe(hh);
        return () => {
          Zh.disconnect()
        }
      }), [hh, bh, Bh, xh])
    }
    var IV = Bh(66458),
      JV = Bh(66441);

    function SV(hh) {
      var bh, Bh, xh, Vh;
      let {
        controller: kh,
        navigation: Oh
      } = hh;
      const vh = (0, TV.i)(nh, kh.getSnapshot()),
        {
          t: Zh
        } = (0, WV.D)(),
        Rh = QV(),
        oh = vh.presentation,
        Wh = (0, Qh.useRef)(null),
        Th = (0, Qh.useRef)(null),
        Hh = Boolean(vh.open && (null === oh || void 0 === oh ? void 0 : oh.local) && oh.background),
        th = (0, IV.b)(Wh, Hh, `${vh.open}|${vh.tab}|${null===oh||void 0===oh||null===(bh=oh.background)||void 0===bh?void 0:bh.geometryKey}`, null !== (Bh = null === oh || void 0 === oh || null === (xh = oh.background) || void 0 === xh ? void 0 : xh.ratio) && void 0 !== Bh ? Bh : 2);
      if (dV(Th, oh, vh.open, th.view.zoom), !oh || !vh.open) return null;
      const fh = oh.local ? oh.background : null,
        Xh = {
          "--map-ratio": String(null !== (Vh = null === fh || void 0 === fh ? void 0 : fh.ratio) && void 0 !== Vh ? Vh : 2),
          backgroundColor: null === fh || void 0 === fh ? void 0 : fh.colour
        },
        Kh = {
          "--map-zoom": String(th.view.zoom),
          transform: `translate(${100*th.view.x}%, ${100*th.view.y}%) scale(${th.view.zoom})`
        };
      return (0, HV.jsx)(CV.c, {
        show: vh.open,
        close: kh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Rh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, HV.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, HV.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Zh("skyblockGame:map")
              }), oh.minimap && (0, HV.jsx)("p", {
                children: oh.minimap.caption
              })]
            }), (0, HV.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((hh => (0, HV.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": hh === vh.tab ? "true" : void 0,
                className: kV()({
                  Selected: hh === vh.tab
                }),
                "aria-pressed": hh === vh.tab,
                onClick: () => {
                  kh.selectTab(hh)
                },
                children: Zh("local" === hh ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, hh)))
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              onClick: kh.dismiss
            })]
          }), (0, HV.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, HV.jsxs)("div", {
              ref: Wh,
              className: kV()("SkyblockMapCanvas", {
                Local: oh.local,
                Overview: !oh.local,
                Zoomed: th.view.zoom > 1
              }),
              style: Xh,
              children: [(0, HV.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Hh ? Kh : void 0,
                children: (0, HV.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Th,
                  children: [fh && (0, HV.jsx)(lV, {
                    className: "SkyblockMapTerrain",
                    imageKey: fh.imageKey,
                    fallbackImageKey: fh.fallbackImageKey,
                    geometryKey: fh.geometryKey,
                    alt: fh.label
                  }), oh.local && (0, HV.jsx)(pV, {
                    mount: Oh.display.mountMapSearchArea
                  }), !oh.local && (0, HV.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: oh.connections.map((hh => (0, HV.jsx)("line", {
                      className: kV()({
                        Explored: hh.explored
                      }),
                      x1: hh.start[0],
                      y1: hh.start[1],
                      x2: hh.end[0],
                      y2: hh.end[1]
                    }, hh.id)))
                  }), oh.points.map((hh => {
                    const bh = !oh.local && hh.thumbnail ? mV[hh.thumbnail] : void 0;
                    return (0, HV.jsxs)("div", {
                      className: kV()("SkyblockMapNode", {
                        Current: hh.current
                      }),
                      style: {
                        left: `${hh.position[0]}%`,
                        top: `${hh.position[1]}%`
                      },
                      children: [(0, HV.jsxs)(iV.c, {
                        className: kV()("SkyblockMapPin", {
                          Unknown: !hh.visited,
                          Current: hh.current
                        }),
                        disabled: vh.pending,
                        onClick: () => {
                          kh.travel(hh.travelKind, hh.travelId)
                        },
                        children: [bh && (0, HV.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: bh,
                          alt: ""
                        }), !bh && (0, HV.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, HV.jsx)(fV.c, {
                            icon: hh.icon
                          })
                        }), (0, HV.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: hh.name
                        })]
                      }), hh.current && (0, HV.jsx)("span", {
                        className: kV()("SkyblockMapHereBadge", {
                          Above: hh.position[1] > 50
                        }),
                        children: Zh("skyblockGame:mapYouAreHere")
                      })]
                    }, hh.id)
                  })), oh.portals.map((hh => (0, HV.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${hh.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${hh.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, HV.jsxs)(iV.c, {
                      className: "SkyblockMapPin",
                      disabled: vh.pending,
                      onClick: () => {
                        kh.travel(hh.travelKind, hh.travelId)
                      },
                      children: [(0, HV.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: hh.colour
                        },
                        "aria-hidden": "true",
                        children: (0, HV.jsx)(fV.c, {
                          icon: hh.icon
                        })
                      }), (0, HV.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: hh.name
                      })]
                    })
                  }, hh.id))), oh.local && (0, HV.jsx)(XV, {
                    controller: Oh
                  })]
                })
              }), Hh && (0, HV.jsx)(JV.d, {
                zoom: th,
                zoomInLabel: Zh("skyblockGame:mapZoomIn"),
                zoomOutLabel: Zh("skyblockGame:mapZoomOut")
              }), (0, HV.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: vh.feedback
              })]
            })
          }), (0, HV.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [oh.progress && (0, HV.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, HV.jsx)("span", {
                children: oh.progress
              }), (0, HV.jsx)(LV, {
                percent: oh.percent,
                label: oh.progress
              })]
            }), oh.noLandmarks && (0, HV.jsx)("span", {
              children: Zh("skyblockGame:mapNoLandmarks")
            }), oh.canTravel && (0, HV.jsx)("span", {
              className: "SkyblockMapHint",
              children: Zh("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function aV(hh) {
      let {
        view: bh,
        controller: Bh,
        navigation: xh
      } = hh;
      const {
        t: Vh
      } = (0, WV.D)(), {
        isTouchScreen: kh
      } = (0, OV.m)(["isTouchScreen"]);
      return (0, HV.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Vh("skyblockGame:mapLocal"),
        children: [kh && (0, HV.jsx)(iV.c, {
          className: "SkyblockMinimapOpen",
          onClick: Bh.showLocal,
          children: Vh("skyblockGame:map")
        }), (0, HV.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: bh.colour
          },
          children: [(0, HV.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: xh.display.mountTerrain,
            style: {
              width: bh.width,
              height: bh.height
            },
            children: [(0, HV.jsx)(lV, {
              imageKey: bh.imageKey,
              fallbackImageKey: bh.fallbackImageKey,
              geometryKey: bh.geometryKey,
              alt: bh.label
            }), (0, HV.jsx)(pV, {
              mount: xh.display.mountMinimapSearchArea
            }), bh.markers.map((hh => (0, HV.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${hh.position[0]}%`,
                top: `${hh.position[1]}%`,
                color: hh.colour
              },
              title: hh.name,
              children: (0, HV.jsx)(fV.c, {
                icon: hh.icon
              })
            }, hh.id)))]
          }), (0, HV.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Vh("skyblockGame:mapYouAreHere"),
            children: (0, HV.jsx)(fV.c, {
              icon: "player"
            })
          })]
        }), (0, HV.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: bh.caption
        })]
      })
    }

    function NV(hh) {
      let {
        controller: bh
      } = hh;
      return (0, HV.jsxs)("div", {
        className: "SkyblockCompass",
        ref: bh.display.mountCompass,
        children: [(0, HV.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, HV.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, HV.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function gV(hh) {
      let {
        controller: bh,
        surface: Bh
      } = hh;
      const {
        t: xh
      } = (0, WV.D)(), Vh = (0, TV.i)(Gb, bh.getSnapshot()), kh = QV();
      return Vh.enabled ? (0, HV.jsxs)(HV.Fragment, {
        children: ["hud" === Bh && (0, HV.jsx)(vV.g, {
          placement: "statBars",
          children: Vh.hud && (0, HV.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Vh.hud.colour
            },
            children: [(0, HV.jsx)(LV, {
              percent: Vh.hud.skill.percent,
              label: Vh.hud.skill.xp,
              levelUpToken: Vh.hud.levelUpToken,
              colour: Vh.hud.colour
            }), (0, HV.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, HV.jsxs)("span", {
                children: [Vh.hud.skill.label, " \xb7 ", Vh.hud.skill.level]
              }), (0, HV.jsx)("span", {
                children: Vh.hud.gain
              })]
            })]
          })
        }), "hud" === Bh && (0, HV.jsx)(vV.g, {
          children: Vh.hud && (0, HV.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, HV.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, HV.jsx)("strong", {
                children: Vh.hud.skill.label
              }), (0, HV.jsx)("span", {
                children: Vh.hud.gain
              })]
            }), (0, HV.jsx)(LV, {
              percent: Vh.hud.skill.percent,
              label: Vh.hud.skill.xp,
              levelUpToken: Vh.hud.levelUpToken,
              colour: Vh.hud.colour
            }), (0, HV.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, HV.jsx)("span", {
                children: Vh.hud.skill.level
              }), (0, HV.jsx)("span", {
                children: Vh.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Bh && (0, HV.jsx)(CV.c, {
          show: Vh.open,
          close: bh.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, HV.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: kh,
            onKeyDown: YV,
            children: [(0, HV.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, HV.jsxs)("div", {
                children: [(0, HV.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: xh("skyblockGame:skills")
                }), (0, HV.jsx)("p", {
                  children: xh("skyblockGame:skillsIntro")
                })]
              }), (0, HV.jsx)(iV.j, {
                padIgnore: !0,
                onClick: bh.dismiss
              })]
            }), (0, HV.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, HV.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Vh.skills.map((hh => (0, HV.jsxs)(iV.c, {
                  className: kV()("SkyblockSkillCard", {
                    Selected: hh.selected
                  }),
                  ariaPressed: hh.selected,
                  onClick: () => {
                    bh.select(hh.id)
                  },
                  children: [(0, HV.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, HV.jsx)(RV.e, {
                      itemName: hh.icon,
                      amount: 0
                    })
                  }), (0, HV.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, HV.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, HV.jsx)("strong", {
                        children: hh.label
                      }), (0, HV.jsx)("span", {
                        children: hh.level
                      })]
                    }), (0, HV.jsx)(LV, {
                      percent: hh.percent,
                      label: `${hh.label}: ${hh.xp}`
                    }), (0, HV.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: hh.xp
                    })]
                  })]
                }, hh.id)))
              }), Vh.detail && (0, HV.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, HV.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, HV.jsx)(RV.e, {
                    itemName: Vh.detail.icon,
                    amount: 0
                  })
                }), (0, HV.jsx)("h3", {
                  children: Vh.detail.label
                }), (0, HV.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Vh.detail.level
                }), (0, HV.jsx)("p", {
                  children: Vh.detail.description
                }), (0, HV.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, HV.jsx)("strong", {
                    children: xh("skyblockGame:currentBenefit")
                  }), (0, HV.jsx)("span", {
                    children: Vh.detail.benefit
                  })]
                }), (0, HV.jsx)(LV, {
                  percent: Vh.detail.percent,
                  label: Vh.detail.xp
                }), (0, HV.jsx)("p", {
                  children: Vh.detail.xp
                }), (0, HV.jsx)("h4", {
                  children: xh("skyblockGame:earnXp")
                }), (0, HV.jsx)("ul", {
                  children: Vh.detail.sources.map((hh => (0, HV.jsx)("li", {
                    children: hh
                  }, hh)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var FV = Bh(1815),
      sV = Bh(8443),
      qV = Bh(429);

    function zV(hh) {
      let {
        item: bh
      } = hh;
      return (0, HV.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, HV.jsx)(RV.e, {
          itemName: bh,
          amount: 0
        })
      })
    }

    function cV(hh) {
      let {
        name: bh,
        percent: Bh,
        progress: xh
      } = hh;
      return (0, HV.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, HV.jsx)(LV, {
          percent: Bh,
          label: `${(0,qV.Wb)(bh)}: ${xh}`
        }), (0, HV.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: xh
        })]
      })
    }

    function DV(hh) {
      let {
        subquests: bh,
        showDescriptions: Bh = !1
      } = hh;
      return (0, HV.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: bh.map((hh => {
          const bh = Bh && "completed" === hh.status,
            xh = (0, HV.jsxs)("li", {
              className: kV()("SkyblockQuestStep", hh.status, {
                JustFinished: hh.justFinished,
                JustUnlocked: hh.justUnlocked
              }),
              tabIndex: bh ? 0 : void 0,
              children: [null !== hh.iconItem && (0, HV.jsx)(zV, {
                item: hh.iconItem
              }), null === hh.iconItem && (0, HV.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === hh.status ? "\u2713" : "skipped" === hh.status ? "\u2212" : "\u25cb"
              }), (0, HV.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, HV.jsx)("strong", {
                  children: (0, HV.jsx)(sV.d, {
                    text: hh.name
                  })
                }), Bh && !bh && (0, HV.jsx)("span", {
                  children: (0, HV.jsx)(sV.d, {
                    text: hh.description
                  })
                }), null !== hh.barPercent && (0, HV.jsx)(cV, {
                  name: hh.name,
                  percent: hh.barPercent,
                  progress: hh.progress
                }), null === hh.barPercent && !bh && (0, HV.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: hh.statusLabel
                })]
              })]
            }, hh.id);
          return bh ? (0, HV.jsx)(FV.f, {
            delayShow: 200,
            tooltipInner: (0, HV.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, HV.jsx)("span", {
                children: (0, HV.jsx)(sV.d, {
                  text: hh.description
                })
              }), (0, HV.jsx)("strong", {
                children: hh.statusLabel
              })]
            }),
            children: xh
          }, hh.id) : xh
        }))
      })
    }

    function jV(hh) {
      let {
        quest: bh,
        select: Bh
      } = hh;
      const {
        t: xh
      } = (0, WV.D)(), Vh = bh.focusStep;
      return (0, HV.jsxs)(iV.c, {
        className: kV()("SkyblockQuestCard", {
          Selected: bh.selected,
          Tracked: bh.tracked
        }),
        onClick: () => {
          Bh(bh.id)
        },
        children: [(0, HV.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, HV.jsx)("strong", {
            children: (0, HV.jsx)(sV.d, {
              text: bh.name
            })
          }), bh.tracked && (0, HV.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: xh("skyblockGame:currentQuest")
          })]
        }), Vh && (0, HV.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Vh.iconItem && (0, HV.jsx)(zV, {
            item: Vh.iconItem
          }), (0, HV.jsx)(cV, {
            name: Vh.name,
            percent: Vh.barPercent,
            progress: Vh.progress
          })]
        }), (0, HV.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: bh.progress
        })]
      })
    }

    function eV(hh) {
      let {
        controller: bh,
        surface: Bh
      } = hh;
      const xh = (0, TV.i)(Ub, bh.getSnapshot()),
        {
          t: Vh
        } = (0, WV.D)(),
        kh = QV();
      return xh.enabled ? (0, HV.jsxs)(HV.Fragment, {
        children: ["hud" === Bh && (0, HV.jsx)(HV.Fragment, {
          children: xh.tracked && (0, HV.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: rb,
            children: (0, HV.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [xh.trackedStepPulse > 0 && (0, HV.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, xh.trackedStepPulse), (0, HV.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Vh("skyblockGame:currentQuest")
              }), (0, HV.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, HV.jsx)("strong", {
                  children: (0, HV.jsx)(sV.d, {
                    text: xh.tracked.name
                  })
                }), null !== xh.tracked.clock && (0, HV.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: xh.tracked.clock
                })]
              }), (0, HV.jsx)(DV, {
                subquests: xh.tracked.subquests
              })]
            })
          })
        }), "menu" === Bh && (0, HV.jsx)(CV.c, {
          show: xh.open,
          close: bh.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, HV.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: kh,
            onKeyDown: YV,
            children: [(0, HV.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, HV.jsx)("div", {
                children: (0, HV.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Vh("skyblockGame:quests")
                })
              }), (0, HV.jsx)(iV.j, {
                padIgnore: !0,
                onClick: bh.dismiss
              })]
            }), (0, HV.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, HV.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, HV.jsx)("h3", {
                  children: Vh("skyblockGame:current")
                }), 0 === xh.active.length && (0, HV.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Vh("skyblockGame:noActiveQuests")
                }), xh.active.map((hh => (0, HV.jsx)(jV, {
                  quest: hh,
                  select: bh.select
                }, hh.id))), (0, HV.jsx)("h3", {
                  children: (0, HV.jsxs)("button", {
                    type: "button",
                    className: kV()("SkyblockQuestSectionToggle", {
                      Expanded: xh.completedExpanded
                    }),
                    "aria-expanded": xh.completedExpanded,
                    onClick: bh.toggleCompleted,
                    children: [(0, HV.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Vh("skyblockGame:completed"), (0, HV.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: xh.completed.length
                    })]
                  })
                }), xh.completedExpanded && 0 === xh.completed.length && (0, HV.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Vh("skyblockGame:noCompletedQuests")
                }), xh.completedExpanded && xh.completed.map((hh => (0, HV.jsx)(jV, {
                  quest: hh,
                  select: bh.select
                }, hh.id)))]
              }), xh.detail && (0, HV.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [xh.detail.completed && (0, HV.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Vh("skyblockGame:completedQuest")
                }), (0, HV.jsx)("h3", {
                  children: (0, HV.jsx)(sV.d, {
                    text: xh.detail.name
                  })
                }), (0, HV.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, HV.jsx)(sV.d, {
                    text: xh.detail.description
                  })
                }), (0, HV.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [xh.detail.progress, null !== xh.detail.clock && (0, HV.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: xh.detail.clock
                  })]
                }), (0, HV.jsx)(DV, {
                  subquests: xh.detail.subquests,
                  showDescriptions: !0
                }), xh.detail.tracked && (0, HV.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: xh.detail.trackLabel
                }), !xh.detail.completed && !xh.detail.tracked && (0, HV.jsx)(iV.l, {
                  onClick: bh.trackSelected,
                  disabled: !xh.detail.canTrack,
                  children: xh.detail.trackLabel
                }), xh.detail.canViewDialogue && (0, HV.jsx)(iV.c, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: bh.viewDialogue,
                  children: Vh("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var GV = Bh(1835),
      yV = Bh(1787);

    function PV(hh, bh, Bh, xh, Vh) {
      const kh = hh => "linear" === Vh ? hh : {
          yx: Vh,
          point: hh
        },
        Oh = {};
      for (const [vh, Zh] of xh)
        for (const [bh, Bh] of Object.entries(hh(vh, Zh, kh))) Oh[bh] ??= {
          timeline: []
        }, Oh[bh].timeline.push(Bh);
      return {
        qx: bh,
        loop: Bh,
        Dx: Oh
      }
    }
    const rV = .547,
      UV = .022,
      AV = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      MV = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function EV(hh, bh, Bh) {
      const {
        drop: xh = 0,
        shift: Vh = 0,
        torso: kh = 0,
        nod: Oh = 0,
        tilt: vh = 0,
        legs: Zh = [0, 0],
        arms: Rh = 0,
        spread: nh = 0
      } = bh, oh = rV * Math.cos(kh) - UV * Math.sin(kh), Wh = rV * Math.sin(kh) + UV * Math.cos(kh), Th = Bh([0, -xh, Vh]);
      return {
        LowerBody: {
          timeFraction: hh,
          position: Th,
          rotation: Bh([0, 0, 0])
        },
        UpperBody: {
          timeFraction: hh,
          position: Th,
          rotation: Bh([kh, 0, vh])
        },
        HeadMesh: {
          timeFraction: hh,
          position: Bh([0, oh - rV - xh, Wh - UV + Vh]),
          rotation: Bh([kh + Oh, 0, vh])
        },
        LegLeftMesh: {
          timeFraction: hh,
          rotation: Bh([Zh[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: hh,
          rotation: Bh([Zh[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: hh,
          rotation: Bh([Rh, 0, nh])
        },
        ArmRightMesh: {
          timeFraction: hh,
          rotation: Bh([Rh, 0, -nh])
        }
      }
    }

    function uV(hh, bh, Bh) {
      return PV(EV, hh, bh, Bh, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function hk(hh) {
      return "number" === typeof hh ? [hh, hh] : hh
    }

    function bk(hh, bh, Bh) {
      const {
        rise: xh = 0,
        shift: Vh = 0,
        torso: kh = 0,
        twist: Oh = 0,
        tilt: vh = 0,
        nod: Zh = 0,
        cock: Rh = 0,
        arms: nh = 0,
        spread: oh = 0
      } = bh, [Wh, Th] = hk(nh), [Hh, th] = hk(oh);
      return {
        TorsoNode: {
          timeFraction: hh,
          position: Bh([0, xh, Vh]),
          rotation: Bh([kh, Oh, vh])
        },
        HeadMesh: {
          timeFraction: hh,
          rotation: Bh([Zh, 0, Rh])
        },
        ArmLeftMesh: {
          timeFraction: hh,
          rotation: Bh([Wh, 0, Hh])
        },
        ArmRightMesh: {
          timeFraction: hh,
          rotation: Bh([Th, 0, -th])
        }
      }
    }
    const Bk = [1.0625, -1, 0];

    function xk(hh) {
      return "number" === typeof hh ? [hh, hh] : hh
    }

    function Vk(hh, bh, Bh) {
      const {
        drop: xh = 0,
        shift: Vh = 0,
        torso: kh = 0,
        tilt: Oh = 0,
        nod: vh = 0,
        cock: Zh = 0,
        legs: Rh = [0, 0],
        arms: nh = 0,
        spread: oh = 0
      } = bh, [Wh, Th] = xk(nh), [Hh, th] = xk(oh), fh = -kh, Xh = -Oh, [Kh, mh, wh] = function(hh, bh) {
        const [Bh, xh, Vh] = [-Bk[0], Bk[1], -Bk[2]], kh = Bh * Math.cos(bh) - xh * Math.sin(bh), Oh = Bh * Math.sin(bh) + xh * Math.cos(bh);
        return [kh - Bh, -(Oh * Math.cos(hh) - Vh * Math.sin(hh) - xh), Oh * Math.sin(hh) + Vh * Math.cos(hh) - Vh]
      }(fh, Xh), lh = Bh([0, -xh, Vh]);
      return {
        TorsoNode: {
          timeFraction: hh,
          position: Bh([Kh, mh - xh, wh + Vh]),
          rotation: Bh([fh, 0, Xh])
        },
        HeadMesh: {
          timeFraction: hh,
          rotation: Bh([-vh, 0, -Zh])
        },
        ArmLeftMesh: {
          timeFraction: hh,
          rotation: Bh([-Wh, 0, -Hh])
        },
        ArmRightMesh: {
          timeFraction: hh,
          rotation: Bh([-Th, 0, th])
        },
        LegLeftMesh: {
          timeFraction: hh,
          position: lh,
          rotation: Bh([-Rh[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: hh,
          position: lh,
          rotation: Bh([-Rh[1], 0, 0])
        }
      }
    }
    var kk = Bh(42657),
      Ok = Bh(66204),
      vk = Bh(42648);

    function Zk(hh, bh, Bh) {
      var xh, Vh;
      const kh = function() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return hh + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - hh) * Bh
        },
        [Oh, vh] = null !== (xh = hh.legs) && void 0 !== xh ? xh : [0, 0],
        [Zh, Rh] = null !== (Vh = bh.legs) && void 0 !== Vh ? Vh : [0, 0];
      return {
        drop: kh(hh.drop, bh.drop),
        shift: kh(hh.shift, bh.shift),
        torso: kh(hh.torso, bh.torso),
        nod: kh(hh.nod, bh.nod),
        tilt: kh(hh.tilt, bh.tilt),
        legs: [kh(Oh, Zh), kh(vh, Rh)],
        arms: kh(hh.arms, bh.arms),
        spread: kh(hh.spread, bh.spread)
      }
    }
    const Rk = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      nk = uV(4400, !0, [
        [0, Rk],
        [.16, {
          ...Rk,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Rk],
        [.44, {
          ...Rk,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Zk(Rk, AV, .7)],
        [.66, Zk(Rk, AV, .78)],
        [.74, Zk(Rk, MV, .65)],
        [.86, {
          ...Rk,
          drop: .14
        }],
        [1, Rk]
      ], "catmull-rom-spline"),
      Wk = {
        ...Rk,
        drop: .14,
        torso: .3,
        spread: .4
      },
      Tk = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Hk = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      tk = {
        caveGolem: nk,
        magmaGolem: uV(3600, !0, [
          [0, Wk],
          [.12, {
            ...Wk,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Wk,
            tilt: -.08
          }],
          [.4, {
            ...Wk,
            tilt: .06,
            drop: .11
          }],
          [.52, Zk(Wk, AV, .9)],
          [.62, Zk(Wk, MV, .8)],
          [.7, Zk(Wk, MV, .45)],
          [.78, Zk(Wk, MV, .85)],
          [.9, {
            ...Wk,
            drop: .17
          }],
          [1, Wk]
        ], "catmull-rom-spline"),
        frostWraith: function(hh, bh, Bh) {
          return PV(bk, hh, bh, Bh, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, Tk],
          [.14, {
            ...Tk,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...Tk,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...Tk,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...Tk,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...Tk,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...Tk,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...Tk,
            rise: .16,
            tilt: -.04
          }],
          [1, Tk]
        ], "catmull-rom-spline"),
        tikiTerror: function(hh, bh, Bh) {
          return PV(Vk, hh, bh, Bh, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Hk],
          [.16, {
            ...Hk,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Hk],
          [.44, {
            ...Hk,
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
            ...Hk,
            drop: .1
          }],
          [1, Hk]
        ], "catmull-rom-spline")
      },
      fk = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Xk = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Kk = Object.fromEntries(Object.entries(tk).map((hh => {
        let [bh, Bh] = hh;
        return [bh, (0, vk.c)((0, kk.c)(Bh), bh)]
      })));

    function mk(hh) {
      const bh = function(hh) {
        var bh;
        const Bh = (0, Ok.e)(hh).poseRig;
        return null !== (bh = Xk[hh]) && void 0 !== bh ? bh : void 0 === Bh ? null : fk[Bh]
      }(hh);
      return null === bh ? null : Kk[bh]
    }

    function wk(hh) {
      return {
        "--difficulty-colour": hh
      }
    }
    const lk = (0, Qh.lazy)((() => (0, yV.b)(Bh.e(294).then((() => Bh(68770))), (hh => hh.MobPreview))));

    function Ck(hh) {
      var bh, Bh, xh;
      let {
        picker: Vh,
        controller: kh
      } = hh;
      const {
        t: Oh
      } = (0, WV.D)(), vh = QV(), {
        page: Zh
      } = Vh;
      return (0, HV.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: vh,
        onKeyDown: hh => {
          "ArrowLeft" === hh.key ? (hh.preventDefault(), hh.stopPropagation(), kh.previous()) : "ArrowRight" === hh.key ? (hh.preventDefault(), hh.stopPropagation(), kh.next()) : YV(hh)
        },
        style: wk(Zh.colour),
        children: [(0, HV.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, HV.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Vh.dungeonName
          }), (0, HV.jsx)(iV.j, {
            padIgnore: !0,
            onClick: kh.dismiss
          })]
        }), (0, HV.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, HV.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, HV.jsx)(iV.c, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Vh.canPrevious,
              onClick: kh.previous,
              children: (0, HV.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, HV.jsx)(GV.b, {
                  name: "angle-up"
                })
              })
            }), (0, HV.jsxs)("div", {
              className: kV()("SkyblockBossPickerBoss", {
                Locked: !Zh.unlocked
              }),
              children: [null !== Zh.bossMobType && (0, HV.jsx)(Qh.Suspense, {
                fallback: (0, HV.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, HV.jsx)(lk, {
                  className: "SkyblockBossPickerModel",
                  mobType: Zh.bossMobType,
                  variation: Zh.bossMobVariation,
                  animation: null !== (bh = mk(Zh.bossMobType)) && void 0 !== bh ? bh : void 0
                })
              }), null === Zh.bossMobType && (0, HV.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, HV.jsx)(iV.c, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Vh.canNext,
              onClick: kh.next,
              children: (0, HV.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, HV.jsx)(GV.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, HV.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, HV.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Zh.beaten && (0, HV.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Zh.label]
            }), (0, HV.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Bh = Zh.bossName) && void 0 !== Bh ? Bh : "???"
            }), (0, HV.jsxs)("span", {
              className: kV()("SkyblockBossPickerRecord", {
                Locked: null !== Zh.lockedHint
              }),
              children: [null !== Zh.lockedHintHighlight && (0, HV.jsxs)(HV.Fragment, {
                children: [Zh.lockedHintHighlight.before, (0, HV.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: wk(Zh.lockedHintHighlight.colour),
                  children: [null !== Zh.lockedHintHighlight.icon && (0, HV.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, HV.jsx)(RV.e, {
                      itemName: Zh.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Zh.lockedHintHighlight.name]
                }), Zh.lockedHintHighlight.after]
              }), null === Zh.lockedHintHighlight && (null !== (xh = Zh.lockedHint) && void 0 !== xh ? xh : Zh.summary)]
            })]
          }), (0, HV.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Vh.pages.map((hh => (0, HV.jsx)("span", {
              className: kV()("SkyblockBossPickerDot", {
                Current: hh.current,
                Locked: !hh.unlocked
              }),
              style: wk(hh.colour)
            }, hh.difficulty)))
          }), (0, HV.jsx)(iV.r, {
            className: "SkyblockBossPickerFight",
            disabled: !Zh.unlocked,
            onClick: kh.enter,
            children: Oh("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function ik(hh) {
      let {
        dungeon: bh,
        select: Bh
      } = hh;
      return (0, HV.jsxs)(iV.c, {
        className: kV()("SkyblockDungeonCard", {
          Selected: bh.selected
        }),
        onClick: () => {
          Bh(bh.id)
        },
        children: [(0, HV.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, HV.jsx)("strong", {
            children: bh.name
          }), (0, HV.jsx)("span", {
            children: bh.beatenSummary
          })]
        }), (0, HV.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: bh.difficulties.map((hh => (0, HV.jsxs)("span", {
            className: kV()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: hh.beaten
            }),
            style: wk(hh.colour),
            title: hh.summary,
            children: [hh.beaten && (0, HV.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), hh.label]
          }, hh.difficulty)))
        })]
      })
    }

    function Yk(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(ub, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)(),
        Vh = QV();
      return Bh.enabled ? (0, HV.jsxs)(CV.c, {
        show: Bh.open,
        close: bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Bh.picker && (0, HV.jsx)(Ck, {
          picker: Bh.picker,
          controller: bh
        }), !Bh.picker && (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Vh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: xh("skyblockGame:dungeons")
              }), (0, HV.jsx)("p", {
                children: xh("skyblockGame:dungeonsIntro")
              })]
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              onClick: bh.dismiss
            })]
          }), (0, HV.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, HV.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Bh.dungeons.map((hh => (0, HV.jsx)(ik, {
                dungeon: hh,
                select: bh.select
              }, hh.id)))
            }), Bh.detail && (0, HV.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, HV.jsx)("h3", {
                children: Bh.detail.name
              }), (0, HV.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Bh.detail.difficulties.map((hh => (0, HV.jsxs)("li", {
                  className: kV()("SkyblockDungeonRecord", {
                    Beaten: hh.beaten
                  }),
                  children: [(0, HV.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: wk(hh.colour),
                    children: [hh.beaten && (0, HV.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), hh.label]
                  }), (0, HV.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: hh.summary
                  })]
                }, hh.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Qk(hh) {
      let {
        collection: bh,
        select: Bh
      } = hh;
      return (0, HV.jsxs)(iV.c, {
        className: kV()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: bh.selected,
          Locked: bh.locked
        }),
        ariaPressed: bh.selected,
        onClick: () => {
          Bh(bh.id)
        },
        children: [(0, HV.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, HV.jsx)(RV.e, {
            itemName: bh.icon,
            amount: 0
          })
        }), (0, HV.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, HV.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, HV.jsx)("strong", {
              children: bh.name
            }), (0, HV.jsx)("span", {
              children: bh.tier
            })]
          }), (0, HV.jsx)(LV, {
            percent: bh.percent,
            label: `${bh.name}: ${bh.progress}`
          }), (0, HV.jsx)("span", {
            className: "SkyblockSkillXp",
            children: bh.progress
          })]
        })]
      })
    }

    function Lk(hh) {
      let {
        collection: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)();
      return (0, HV.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, HV.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, HV.jsx)(RV.e, {
            itemName: bh.icon,
            amount: 0
          })
        }), (0, HV.jsx)("h3", {
          children: bh.name
        }), (0, HV.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: bh.tier
        }), (0, HV.jsx)("p", {
          children: bh.locked ? Bh("skyblockGame:collectionLocked") : bh.count
        }), null !== bh.nextReward && (0, HV.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, HV.jsx)("strong", {
            children: Bh("skyblockGame:collectionNextReward")
          }), (0, HV.jsx)("span", {
            children: bh.nextReward
          })]
        }), (0, HV.jsx)(LV, {
          percent: bh.percent,
          label: bh.progress
        }), (0, HV.jsx)("p", {
          children: bh.progress
        })]
      })
    }

    function pk(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(wB, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)(),
        Vh = QV();
      return Bh.enabled ? (0, HV.jsx)(CV.c, {
        show: Bh.open,
        close: bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Vh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: xh("skyblockGame:collections")
              }), (0, HV.jsxs)("p", {
                children: [xh("skyblockGame:collectionsIntro"), " ", Bh.tiersUnlocked]
              })]
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              onClick: bh.dismiss
            })]
          }), (0, HV.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Bh.categories.map((hh => (0, HV.jsxs)(iV.c, {
              className: kV()("SkyblockCollectionCategory", {
                Selected: hh.selected
              }),
              ariaPressed: hh.selected,
              padTabSelected: hh.selected,
              onClick: () => {
                bh.selectCategory(hh.id)
              },
              children: [(0, HV.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, HV.jsx)(RV.e, {
                  itemName: hh.icon,
                  amount: 0
                })
              }), (0, HV.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, HV.jsx)("strong", {
                  children: hh.label
                }), (0, HV.jsx)("span", {
                  children: hh.tiers
                })]
              })]
            }, hh.id)))
          }), (0, HV.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, HV.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Bh.collections.map((hh => (0, HV.jsx)(Qk, {
                collection: hh,
                select: bh.select
              }, hh.id)))
            }), Bh.detail && (0, HV.jsx)(Lk, {
              collection: Bh.detail
            })]
          })]
        })
      }) : null
    }
    const dk = ["completed", "active", "available", "locked"],
      Ik = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Jk(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(aB, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)(),
        Vh = QV();
      return Bh.enabled ? (0, HV.jsx)(CV.c, {
        show: Bh.open,
        close: bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Vh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: xh("skyblockDevQuests:title")
              }), (0, HV.jsx)("p", {
                children: xh("skyblockDevQuests:intro")
              })]
            }), (0, HV.jsx)(iV.j, {
              onClick: bh.dismiss
            })]
          }), (0, HV.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [dk.map((hh => (0, HV.jsx)("span", {
              className: kV()("SkyblockQuestGraphLegendState", hh),
              children: xh(`skyblockDevQuests:state_${hh}`)
            }, hh))), Ik.map((hh => (0, HV.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, HV.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, HV.jsx)("line", {
                  className: kV()("SkyblockQuestGraphEdge", hh),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), xh(`skyblockDevQuests:edge_${hh}`)]
            }, hh)))]
          }), (0, HV.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, HV.jsxs)("div", {
              className: kV()("SkyblockQuestGraphCanvas", {
                Planning: Bh.planning
              }),
              style: {
                width: Bh.width,
                height: Bh.height
              },
              children: [(0, HV.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Bh.width,
                height: Bh.height,
                "aria-hidden": "true",
                children: [(0, HV.jsx)("defs", {
                  children: (0, HV.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, HV.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Bh.edges.map((hh => (0, HV.jsx)("path", {
                  className: kV()("SkyblockQuestGraphEdge", hh.kind, {
                    InPlan: hh.inPlan
                  }),
                  d: hh.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, hh.key)))]
              }), Bh.nodes.map((hh => (0, HV.jsxs)("button", {
                type: "button",
                className: kV()("SkyblockQuestGraphNode", hh.state, {
                  InPlan: hh.inPlan,
                  Hovered: hh.hovered
                }),
                style: {
                  left: hh.left,
                  top: hh.top,
                  width: 190,
                  height: 52
                },
                title: hh.id,
                onMouseEnter: () => {
                  bh.hover(hh.id)
                },
                onMouseLeave: () => {
                  bh.hover(null)
                },
                onFocus: () => {
                  bh.hover(hh.id)
                },
                onBlur: () => {
                  bh.hover(null)
                },
                onClick: () => {
                  bh.jump(hh.id)
                },
                children: [(0, HV.jsx)("strong", {
                  children: hh.name
                }), (0, HV.jsx)("span", {
                  children: hh.detail
                })]
              }, hh.id)))]
            })
          })]
        })
      }) : null
    }
    const Sk = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      ak = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${PB}ms`,
        "--forge-duration": "2150ms"
      },
      Nk = Array.from({
        length: 18
      }, ((hh, bh) => ({
        "--ember-left": `${(4+92*(.618034*bh%1)).toFixed(1)}%`,
        "--ember-size": 3 + bh % 3 * 2 + "px",
        "--ember-drift": 14 * (bh % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*bh%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*bh%8).toFixed(2)}s`
      })));

    function gk(hh) {
      if (hh.style.removeProperty("--part-size"), null === hh.parentElement || "wrap" === getComputedStyle(hh.parentElement).flexWrap) return;
      const bh = [...hh.children],
        Bh = getComputedStyle(hh),
        xh = parseFloat(Bh.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Vh = (hh.clientHeight - parseFloat(Bh.rowGap) * (bh.length - 1)) / bh.length,
        kh = bh.map((hh => {
          const bh = getComputedStyle(hh),
            Bh = hh.querySelector("h3"),
            kh = hh.querySelector(".SkyblockForgeParts");
          if (null === Bh || null === kh) return xh;
          const Oh = Vh - parseFloat(bh.paddingTop) - parseFloat(bh.paddingBottom) - Bh.offsetHeight - parseFloat(getComputedStyle(Bh).marginBottom),
            vh = parseFloat(getComputedStyle(kh).columnGap),
            Zh = kh.children.length;
          let Rh = 0;
          for (let xh = 1; xh <= Zh; xh++) {
            const hh = Math.ceil(Zh / xh);
            Rh = Math.max(Rh, Math.min((kh.clientWidth - vh * (xh - 1)) / xh, (Oh - vh * (hh - 1)) / hh))
          }
          return Rh
        }));
      hh.style.setProperty("--part-size", `${Math.floor(Math.max(xh,Math.min(...kh)))}px`)
    }

    function Fk(hh) {
      var bh, Bh, xh, Vh, kh;
      let {
        controller: Oh
      } = hh;
      const vh = (0, TV.i)(hx, Oh.getSnapshot()),
        {
          t: Zh
        } = (0, WV.D)(),
        Rh = QV(),
        nh = function() {
          const hh = (0, Qh.useRef)(null),
            bh = (0, Qh.useRef)(null);
          return (0, Qh.useLayoutEffect)((() => {
            null !== hh.current && gk(hh.current)
          })), (0, Qh.useCallback)((Bh => {
            var xh;
            null === (xh = bh.current) || void 0 === xh || xh.disconnect(), bh.current = null, hh.current = Bh, null !== Bh && (bh.current = new ResizeObserver((() => {
              gk(Bh)
            })), bh.current.observe(Bh))
          }), [])
        }(),
        oh = function(hh) {
          const bh = (0, Qh.useRef)(null);
          return (0, Qh.useLayoutEffect)((() => {
            const hh = bh.current;
            if (null !== hh) {
              hh.style.removeProperty("font-size");
              for (let bh = 1.7; bh > 1.1 && hh.scrollWidth > hh.clientWidth; bh -= .1) hh.style.fontSize = bh - .1 + "rem"
            }
          }), [hh]), (0, Qh.useCallback)((hh => {
            bh.current = hh
          }), [])
        }(null === (bh = vh.preview) || void 0 === bh ? void 0 : bh.name),
        Th = (0, Qh.useRef)(null),
        Hh = (0, Qh.useRef)({}),
        th = vh.forging,
        fh = null !== (Bh = null === th || void 0 === th ? void 0 : th.preview.tier) && void 0 !== Bh ? Bh : 0,
        Xh = null !== (xh = null === th || void 0 === th ? void 0 : th.preview.named) && void 0 !== xh && xh,
        Kh = (0, Qh.useMemo)((() => {
          return null === th ? null : {
            flames: (hh = fh, bh = Xh, Array.from({
              length: 26 + 6 * hh + (bh ? 20 : 0)
            }, ((hh, bh) => {
              const Bh = bh < 6,
                xh = Math.random() * Math.PI * 2,
                Vh = Bh ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                kh = Math.cos(xh) * Vh,
                Oh = Math.sin(xh) * Vh - 2 - 3 * Math.random(),
                vh = Math.random(),
                [Zh, Rh, nh] = Bh ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : vh < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : vh < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [vh < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Zh,
                "--x0": `${(.15*kh).toFixed(2)}rem`,
                "--y0": `${(.15*Oh).toFixed(2)}rem`,
                "--x": `${kh.toFixed(2)}rem`,
                "--y": `${Oh.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Rh.toFixed(2)}rem`,
                "--duration": `${Math.round(nh)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: AB(fh, Xh)
          };
          var hh, bh
        }), [null === th || void 0 === th ? void 0 : th.id]);
      if (!vh.enabled) return null;
      const mh = vh.preview,
        wh = vh.arriving,
        lh = null !== wh && !wh.sameSword,
        Ch = null !== mh && (0, HV.jsx)(RV.e, {
          itemName: mh.baseSword,
          amount: 0,
          enchantmentTier: mh.enchantmentTier
        });
      return (0, HV.jsx)(CV.c, {
        show: vh.open,
        close: Oh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Rh,
          onKeyDown: YV,
          children: [(0, HV.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Nk.map(((hh, bh) => (0, HV.jsx)("span", {
              style: hh
            }, bh)))
          }), (0, HV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Zh("skyblockGame:forgeTitle")
              }), (0, HV.jsx)("p", {
                children: Zh("skyblockGame:forgeIntro")
              })]
            }), (0, HV.jsx)(iV.j, {
              onClick: Oh.dismiss
            })]
          }), (0, HV.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, HV.jsx)("div", {
              ref: nh,
              className: kV()("SkyblockForgeSlots", {
                Locked: null !== th
              }),
              children: vh.slots.map((hh => (0, HV.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, HV.jsx)("h3", {
                  children: hh.label
                }), (0, HV.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: hh.parts.map((bh => (0, HV.jsx)("button", {
                    type: "button",
                    className: kV()("SkyblockForgePart", {
                      Selected: bh.selected,
                      Missing: bh.placeholder
                    }),
                    disabled: bh.placeholder,
                    title: bh.placeholder ? Zh("skyblockGame:forgePickParts") : bh.itemName,
                    "aria-pressed": bh.selected,
                    onClick: () => {
                      Oh.select(hh.kind, bh.material)
                    },
                    children: (0, HV.jsx)(RV.e, {
                      itemName: bh.itemName,
                      amount: bh.owned
                    })
                  }, bh.material)))
                })]
              }, hh.kind)))
            }), (0, HV.jsxs)("div", {
              className: kV()("SkyblockForgeAnvil", {
                Named: null === mh || void 0 === mh ? void 0 : mh.named
              }),
              style: {
                "--tier": null === mh ? "transparent" : Wh.bb[mh.enchantmentTier]
              },
              children: [(0, HV.jsxs)("div", {
                className: kV()("SkyblockForgeAltar", {
                  Forging: null !== th
                }),
                style: null === th ? void 0 : ak,
                children: [(0, HV.jsxs)("div", {
                  className: kV()("SkyblockForgeMount", {
                    Arrive: null !== wh
                  }),
                  children: [null === mh && (0, HV.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, HV.jsx)(RV.e, {
                      itemName: vh.unformedSword,
                      amount: 0
                    })
                  }), null !== mh && (0, HV.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== mh && null === th && (0, HV.jsx)("div", {
                    ref: Th,
                    className: "SkyblockForgeFloat",
                    children: (0, HV.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Ch
                    })
                  }), null !== mh && (0, HV.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: UB.map(((hh, bh) => (0, HV.jsx)("span", {
                      className: kV()({
                        Rune: "" !== hh.rune
                      }),
                      style: hh.style,
                      children: hh.rune
                    }, bh)))
                  }), null !== th && null !== Kh && (0, HV.jsxs)(HV.Fragment, {
                    children: [(0, HV.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, HV.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Kh.flames.map(((hh, bh) => (0, HV.jsx)("span", {
                        style: hh
                      }, bh)))
                    }), (0, HV.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Hh.current,
                      children: (0, HV.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Ch
                      })
                    }), (0, HV.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, HV.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (fh >= 4 || Xh) && (0, HV.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, HV.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Kh.sparks.map(((hh, bh) => (0, HV.jsx)("span", {
                        style: hh
                      }, bh)))
                    }), (0, HV.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, HV.jsx)("p", {
                  className: kV()("SkyblockForgeStatus", null === (Vh = vh.status) || void 0 === Vh ? void 0 : Vh.tone),
                  children: null === (kh = vh.status) || void 0 === kh ? void 0 : kh.text
                })]
              }), null === mh && (0, HV.jsx)("p", {
                className: kV()("SkyblockForgeName Waiting", {
                  ArriveText: lh
                }),
                children: Zh(vh.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== mh && (0, HV.jsx)("h3", {
                ref: oh,
                className: kV()("SkyblockForgeName", {
                  ArriveText: lh
                }),
                title: mh.name,
                children: mh.name
              }), (null === mh || void 0 === mh ? void 0 : mh.named) && (0, HV.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Zh("skyblockGame:forgeSecret")
              }), (0, HV.jsxs)(iV.r, {
                className: "SkyblockForgeButton",
                disabled: !vh.canForge,
                title: null === mh ? void 0 : Zh("skyblockGame:forgeCoalOwned", {
                  owned: String(vh.coalOwned)
                }),
                onClick: () => {
                  Hh.current = function(hh) {
                    const bh = null === hh ? "none" : getComputedStyle(hh).transform,
                      Bh = new DOMMatrixReadOnly("none" === bh ? void 0 : bh);
                    return {
                      "--settle-y": `${Bh.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Bh.b,Bh.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Th.current), uB(), Oh.forge(!(0, Fb.d)())
                },
                children: [Zh("skyblockGame:forgeButton"), null !== mh && (0, HV.jsxs)("span", {
                  className: kV()("SkyblockForgeCost", {
                    Short: mh.coalShort
                  }),
                  children: [(0, HV.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, HV.jsx)(RV.e, {
                      itemName: qB.e,
                      amount: 0
                    })
                  }), mh.coalCost]
                })]
              })]
            }), (0, HV.jsxs)("div", {
              className: kV()("SkyblockForgeDetails", {
                Named: null === mh || void 0 === mh ? void 0 : mh.named
              }),
              children: [(0, HV.jsx)("p", {
                className: kV()("SkyblockForgeLore", {
                  ArriveText: lh
                }),
                title: null === mh || void 0 === mh ? void 0 : mh.lore,
                children: null === mh || void 0 === mh ? void 0 : mh.lore
              }), (0, HV.jsxs)("dl", {
                className: kV()("SkyblockForgeStats", {
                  ArriveText: lh
                }),
                children: [null === mh && Sk.map((hh => (0, HV.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, HV.jsx)("dt", {
                    children: Zh(hh)
                  }), (0, HV.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, hh))), null === mh || void 0 === mh ? void 0 : mh.stats.map((hh => (0, HV.jsxs)("div", {
                  className: kV()("SkyblockForgeStat", {
                    Better: hh.better
                  }),
                  children: [(0, HV.jsx)("dt", {
                    children: hh.label
                  }), (0, HV.jsx)("dd", {
                    children: hh.value
                  })]
                }, hh.label)))]
              }), (0, HV.jsx)("ul", {
                className: kV()("SkyblockForgeEffects", {
                  ArriveText: lh
                }),
                children: null === mh || void 0 === mh ? void 0 : mh.effects.map((hh => (0, HV.jsx)("li", {
                  children: hh
                }, hh)))
              })]
            })]
          })]
        })
      })
    }
    var sk = Bh(66497);

    function qk(hh) {
      let {
        itemName: bh,
        amount: Bh,
        owned: xh
      } = hh;
      return (0, HV.jsxs)("span", {
        className: kV()("SmugglerPackPrice", {
          Short: Bh > xh
        }),
        children: [(0, HV.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, HV.jsx)(RV.e, {
            itemName: bh,
            amount: 0
          })
        }), (0, HV.jsx)("span", {
          children: (0, oV.h)(Bh)
        })]
      })
    }

    function zk(hh, bh) {
      return bh.justBought ? hh.justBought : bh.soldOut ? hh.soldOut : hh.buy
    }

    function ck(hh) {
      let {
        keys: bh,
        deal: Bh,
        pending: xh,
        boughtCount: Vh,
        onBuy: kh
      } = hh;
      const {
        t: Oh
      } = (0, WV.D)(), vh = function(hh) {
        return hh.prices.every((hh => {
          let {
            amount: bh,
            owned: Bh
          } = hh;
          return bh <= Bh
        }))
      }(Bh);
      return (0, HV.jsxs)("div", {
        className: kV()("SmugglerPackPocket", {
          Bought: Bh.justBought,
          Unaffordable: !vh,
          SoldOut: Bh.soldOut && !Bh.justBought
        }),
        children: [(0, HV.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, HV.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, HV.jsx)(RV.e, {
            itemName: Bh.itemName,
            amount: 0,
            enchantmentTier: Bh.enchantmentTier
          }), Bh.amount > 1 && (0, HV.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Oh(bh.amount, {
              amount: Bh.amount
            })
          })]
        }), (0, HV.jsx)("h3", {
          children: Bh.displayName
        }), (0, HV.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, HV.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Bh.prices.map((hh => (0, HV.jsx)(qk, {
              ...hh
            }, hh.itemName)))
          }), (0, HV.jsx)(iV.c, {
            className: "SmugglerPackBuy",
            disabled: Bh.soldOut || !vh || xh,
            onClick: () => {
              kh(Bh.slot)
            },
            children: Oh(zk(bh, Bh))
          })]
        })]
      }, Bh.justBought ? Vh : 0)
    }

    function Dk(hh) {
      let {
        keys: bh,
        open: Bh,
        onDismiss: xh,
        wallet: Vh,
        deals: kh,
        rotatesAtMs: Oh,
        status: vh,
        pending: Zh,
        boughtCount: Rh,
        onBuy: nh,
        panelRef: oh,
        onKeyDown: Wh
      } = hh;
      const {
        t: Th
      } = (0, WV.D)(), Hh = (0, sk.e)(bh, Oh, Bh);
      return (0, HV.jsx)(CV.c, {
        show: Bh,
        close: xh,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: oh,
          onKeyDown: Wh,
          children: [(0, HV.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, HV.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, HV.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Th(bh.title)
              }), (0, HV.jsx)("p", {
                children: Th(bh.intro)
              })]
            }), (0, HV.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, HV.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Vh.map((hh => {
                  let {
                    itemName: bh,
                    amount: Bh
                  } = hh;
                  return (0, HV.jsx)(qk, {
                    itemName: bh,
                    amount: Bh,
                    owned: Bh
                  }, bh)
                }))
              }), (0, HV.jsx)(iV.j, {
                onClick: xh
              })]
            })]
          }), (0, HV.jsx)("div", {
            className: "SmugglerPackPockets",
            children: kh.map((hh => (0, HV.jsx)(ck, {
              keys: bh,
              deal: hh,
              pending: Zh,
              boughtCount: Rh,
              onBuy: nh
            }, hh.slot)))
          }), (0, HV.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, HV.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Hh
            }), null !== vh && (0, HV.jsx)("span", {
              className: kV()("SmugglerPackStatus", vh.tone),
              children: vh.text
            })]
          })]
        })
      })
    }
    const jk = "Doom Rivet",
      ek = "Doom Crest",
      Gk = {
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

    function yk(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(xx, bh.getSnapshot()),
        xh = QV();
      return Bh.enabled ? (0, HV.jsx)(Dk, {
        keys: Gk,
        open: Bh.open,
        onDismiss: bh.dismiss,
        wallet: [{
          itemName: jk,
          amount: Bh.rivetsOwned
        }, {
          itemName: ek,
          amount: Bh.crestsOwned
        }],
        deals: Bh.deals.map((hh => ({
          ...hh,
          prices: [{
            itemName: jk,
            amount: hh.rivets,
            owned: Bh.rivetsOwned
          }, {
            itemName: ek,
            amount: hh.crests,
            owned: Bh.crestsOwned
          }].filter((hh => {
            let {
              amount: bh
            } = hh;
            return bh > 0
          }))
        }))),
        rotatesAtMs: Bh.rotatesAtMs,
        status: Bh.status,
        pending: Bh.pending,
        boughtCount: Bh.boughtCount,
        onBuy: bh.buy,
        panelRef: xh,
        onKeyDown: YV
      }) : null
    }

    function Pk(hh) {
      let {
        phase: bh,
        className: Bh
      } = hh;
      return (0, HV.jsx)("span", {
        className: kV()("SkyblockMoon", `Moon-${bh}`, Bh),
        "aria-hidden": "true"
      })
    }

    function rk(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(Ox, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)();
      return Bh.enabled ? (0, HV.jsx)(vV.g, {
        placement: "statBars",
        children: (0, HV.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: kV()("SkyblockPassageChip", Bh.open && "Open"),
          "aria-label": xh("skyblockGame:passageChipLabel", {
            phase: Bh.phaseName
          }),
          title: xh("skyblockGame:passageChipLabel", {
            phase: Bh.phaseName
          }),
          onMouseDown: hh => {
            hh.preventDefault()
          },
          onClick: bh.toggle,
          children: (0, HV.jsx)(Pk, {
            phase: Bh.phase
          }, Bh.phase)
        })
      }) : null
    }

    function Uk(hh) {
      let {
        fish: bh
      } = hh;
      return (0, HV.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, HV.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, HV.jsx)(RV.e, {
            itemName: bh.itemName,
            amount: 0
          })
        }), (0, HV.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, HV.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: bh.displayName
          }), (0, HV.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: bh.where
          })]
        })]
      })
    }

    function Ak(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(Ox, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)(),
        Vh = QV();
      return Bh.enabled ? (0, HV.jsx)(CV.c, {
        show: Bh.open,
        close: bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Vh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, HV.jsx)(Pk, {
              phase: Bh.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: xh("skyblockGame:passageTitle")
              }), (0, HV.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Bh.phaseName
              })]
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              onClick: bh.dismiss
            })]
          }), (0, HV.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: xh("skyblockGame:passageIntro")
          }), (0, HV.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, HV.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, HV.jsx)("h3", {
                children: xh("skyblockGame:passageVisiting")
              }), (0, HV.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Bh.visitors.map((hh => (0, HV.jsx)(Uk, {
                  fish: hh
                }, hh.itemName)))
              })]
            }), (0, HV.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Bh.resting && (0, HV.jsxs)(HV.Fragment, {
                children: [(0, HV.jsx)("h3", {
                  children: xh("skyblockGame:passageResting")
                }), (0, HV.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, HV.jsx)(Uk, {
                    fish: Bh.resting
                  })
                })]
              }), (0, HV.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, HV.jsx)(Pk, {
                  phase: Bh.nextPhase
                }), (0, HV.jsx)("span", {
                  children: Bh.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Mk() {
      return (0, HV.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((hh => (0, HV.jsx)("i", {
          style: {
            "--sparkle-index": hh
          }
        }, hh)))
      })
    }

    function Ek(hh) {
      var bh;
      let {
        charm: Bh,
        view: xh,
        controller: Vh
      } = hh;
      const {
        t: kh
      } = (0, WV.D)(), Oh = xh.shop, vh = (null === (bh = xh.sparkle) || void 0 === bh ? void 0 : bh.id) === Bh.id;
      return (0, HV.jsxs)("li", {
        className: kV()("SkyblockLampLightCharm", Bh.owned && "Owned", Bh.socketed && "Socketed"),
        children: [vh && (0, HV.jsx)(Mk, {}, xh.sparkle.count), (0, HV.jsx)("h4", {
          children: Bh.name
        }), (0, HV.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Bh.effect
        }), (0, HV.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Bh.lines.map((hh => (0, HV.jsxs)("li", {
            className: kV()("SkyblockLampLightOddsLine", "better" === hh.tone ? "Better" : "worse" === hh.tone ? "Worse" : "Same"),
            children: [(0, HV.jsx)("span", {
              className: "Before",
              children: hh.before
            }), (0, HV.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, HV.jsx)("span", {
              className: "After",
              children: hh.after
            })]
          }, hh.label)))
        }), (0, HV.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Bh.owned ? Bh.socketed ? (0, HV.jsxs)(HV.Fragment, {
            children: [(0, HV.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: kh("skyblockGame:lampLightSocketed")
            }), (0, HV.jsx)(iV._, {
              disabled: !xh.canCommand,
              ariaLabel: kh("skyblockGame:lampLightRemoveLabel", {
                charm: Bh.name
              }),
              onClick: () => {
                Vh.socket(null)
              },
              children: kh("skyblockGame:lampLightRemove")
            })]
          }) : (0, HV.jsx)(iV.c, {
            disabled: !xh.canCommand || !Oh.heldRod,
            ariaLabel: kh("skyblockGame:lampLightSocketLabel", {
              charm: Bh.name
            }),
            onClick: () => {
              Vh.socket(Bh.id)
            },
            children: kh("skyblockGame:lampLightSocket")
          }) : (0, HV.jsx)(iV.c, {
            disabled: !xh.canCommand || !Bh.affordable,
            ariaLabel: kh("skyblockGame:lampLightBuyLabel", {
              item: Bh.name,
              cost: Bh.cost
            }),
            onClick: () => {
              Vh.buy(Bh.id)
            },
            children: Bh.cost
          })
        })]
      })
    }

    function uk(hh) {
      var bh;
      let {
        tint: Bh,
        view: xh,
        controller: Vh
      } = hh;
      const {
        t: kh
      } = (0, WV.D)();
      return (0, HV.jsxs)("li", {
        className: kV()("SkyblockLampLightTint", Bh.wearing && "Wearing"),
        style: {
          "--tint-colour": Bh.colour
        },
        children: [(null === (bh = xh.sparkle) || void 0 === bh ? void 0 : bh.id) === Bh.id && (0, HV.jsx)(Mk, {}, xh.sparkle.count), (0, HV.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, HV.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Bh.name
        }), Bh.wearing ? (0, HV.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: kh("skyblockGame:lampLightWearing")
        }) : (0, HV.jsx)(iV.c, {
          disabled: !xh.canCommand || !Bh.owned && !Bh.affordable,
          ariaLabel: Bh.owned ? kh("skyblockGame:lampLightWearLabel", {
            tint: Bh.name
          }) : kh("skyblockGame:lampLightBuyLabel", {
            item: Bh.name,
            cost: Bh.cost
          }),
          onClick: () => {
            Bh.owned ? Vh.wearTint(Bh.id) : Vh.buy(Bh.id)
          },
          children: Bh.owned ? kh("skyblockGame:lampLightWear") : Bh.cost
        })]
      })
    }

    function hO(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(mx, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)(),
        Vh = Bh.shop;
      return (0, HV.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, HV.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, HV.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Bh.balance
          }), (0, HV.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Bh.releasing,
            className: kV()("SkyblockLampLightSwitch", Bh.releasing && "On"),
            disabled: Bh.releasing ? "ready" !== Bh.status : !Bh.canCommand,
            onClick: () => {
              bh.setRelease(!Bh.releasing)
            },
            children: [(0, HV.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, HV.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), xh("skyblockGame:lampLightRelease")]
          }), (0, HV.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: xh("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Bh.notice && (0, HV.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Bh.notice
        }), null !== Vh && (0, HV.jsxs)(HV.Fragment, {
          children: [(0, HV.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, HV.jsx)("h3", {
              children: xh("skyblockGame:lampLightCharms")
            }), (0, HV.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Vh.oddsFor
            }), (0, HV.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((hh => (0, HV.jsx)("button", {
                type: "button",
                "aria-pressed": Bh.situation === hh,
                className: kV()("SkyblockLampLightSituation", Bh.situation === hh && "Selected"),
                onClick: () => {
                  bh.setSituation(hh)
                },
                children: xh("open" === hh ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, hh)))
            })]
          }), !Vh.heldRod && (0, HV.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: xh("skyblockGame:lampLightHoldRod")
          }), (0, HV.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Vh.charms.map((hh => (0, HV.jsx)(Ek, {
              charm: hh,
              view: Bh,
              controller: bh
            }, hh.id)))
          }), (0, HV.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, HV.jsx)("h3", {
              children: xh("skyblockGame:lampLightTints")
            })
          }), (0, HV.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, HV.jsxs)("li", {
              className: kV()("SkyblockLampLightTint", "Islands", Vh.wearingIslandColours && "Wearing"),
              children: [(0, HV.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, HV.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: xh("skyblockGame:lampLightIslandColours")
              }), Vh.wearingIslandColours ? (0, HV.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: xh("skyblockGame:lampLightWearing")
              }) : (0, HV.jsx)(iV.c, {
                disabled: !Bh.canCommand,
                ariaLabel: xh("skyblockGame:lampLightWearLabel", {
                  tint: xh("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  bh.wearTint(null)
                },
                children: xh("skyblockGame:lampLightWear")
              })]
            }), Vh.tints.map((hh => (0, HV.jsx)(uk, {
              tint: hh,
              view: Bh,
              controller: bh
            }, hh.id)))]
          })]
        })]
      })
    }

    function bO(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(mx, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)();
      return Bh.releasing ? (0, HV.jsx)(vV.g, {
        children: (0, HV.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            bh.setRelease(!1)
          },
          children: [(0, HV.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, HV.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [xh("skyblockGame:lampLightReleasing"), " \xb7 ", Bh.balance]
          }), (0, HV.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: xh("skyblockGame:lampLightKeepCatches")
          }), null !== Bh.gained && (0, HV.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Bh.gained.text
          }, Bh.gained.count)]
        })
      }) : null
    }

    function BO(hh) {
      let {
        island: bh,
        view: Bh,
        aim: xh
      } = hh;
      const {
        t: Vh
      } = (0, WV.D)(), kh = bh.featuredFish;
      return (0, HV.jsxs)("li", {
        className: kV()("SkyblockKeepersChairIsland", `Island-${bh.id}`, bh.favoured && "Aimed", !bh.relit && "Dark"),
        children: [(0, HV.jsx)("h3", {
          children: bh.name
        }), bh.relit && null !== kh ? (0, HV.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, HV.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Vh("skyblockGame:keepersChairTideNotice")
          }), (0, HV.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, HV.jsx)(RV.e, {
              itemName: kh.itemName,
              amount: 0
            })
          }), (0, HV.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: kh.displayName
          })]
        }) : (0, HV.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, HV.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Vh("skyblockGame:keepersChairDark")
          })
        }), bh.relit && (bh.favoured ? (0, HV.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Vh("skyblockGame:keepersChairAimed")
        }) : (0, HV.jsx)(iV.c, {
          className: "SkyblockKeepersChairAim",
          disabled: !Bh.canAim,
          ariaLabel: Vh("skyblockGame:keepersChairAimLabel", {
            island: bh.name
          }),
          onClick: () => {
            xh(bh.id)
          },
          children: Vh("skyblockGame:keepersChairAim")
        }))]
      }, bh.favoured ? Bh.aimedCount : 0)
    }

    function xO(hh) {
      let {
        controller: bh,
        lampLight: Bh
      } = hh;
      const xh = (0, TV.i)(ox, bh.getSnapshot()),
        Vh = (0, TV.i)(mx, Bh.getSnapshot()),
        [kh, Oh] = (0, Qh.useState)("lamp"),
        {
          t: vh
        } = (0, WV.D)(),
        Zh = QV();
      if (!xh.enabled) return null;
      const Rh = "light" === kh && Vh.enabled;
      return (0, HV.jsx)(CV.c, {
        show: xh.open,
        close: bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: kV()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Rh && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Zh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: vh("skyblockGame:keepersChairTitle")
              }), (0, HV.jsx)("p", {
                children: vh(Rh ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              ariaLabel: vh("skyblockGame:keepersChairClose"),
              onClick: bh.dismiss
            })]
          }), Vh.enabled && (0, HV.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((hh => (0, HV.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === hh === Rh,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === hh === Rh ? "true" : void 0,
              className: kV()("SkyblockKeepersChairTab", "light" === hh === Rh && "Selected"),
              onClick: () => {
                Oh(hh)
              },
              children: [vh("lamp" === hh ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === hh && (0, HV.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Vh.balance
              })]
            }, hh)))
          }), (0, HV.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: Rh ? (0, HV.jsx)(hO, {
              controller: Bh
            }) : (0, HV.jsx)(VO, {
              view: xh,
              controller: bh
            })
          })]
        })
      })
    }

    function VO(hh) {
      let {
        view: bh,
        controller: Bh
      } = hh;
      const {
        t: xh
      } = (0, WV.D)();
      return (0, HV.jsxs)(HV.Fragment, {
        children: [(0, HV.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: bh.islands.map((hh => (0, HV.jsx)(BO, {
            island: hh,
            view: bh,
            aim: Bh.aim
          }, hh.id)))
        }), null !== bh.almanac && (0, HV.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, HV.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: xh("skyblockGame:passageTitle")
          }), (0, HV.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, HV.jsx)(Pk, {
              phase: bh.almanac.phase
            }), bh.almanac.phaseName]
          }), (0, HV.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, HV.jsx)(Pk, {
              phase: bh.almanac.nextPhase
            }), bh.almanac.next]
          })]
        }), (0, HV.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, HV.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: xh("skyblockGame:keepersChairFavour")
          }), bh.aimed && (0, HV.jsx)(iV._, {
            className: "SkyblockKeepersChairRest",
            disabled: !bh.canAim,
            onClick: () => {
              Bh.aim(null)
            },
            children: xh("skyblockGame:keepersChairRest")
          })]
        }), null !== bh.status && (0, HV.jsx)("p", {
          className: kV()("SkyblockKeepersChairStatus", "refused" === bh.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: bh.status.text
        })]
      })
    }

    function kO(hh) {
      let {
        controller: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)(), xh = (0, TV.i)(Tx, bh.getSnapshot());
      if (!xh.enabled) return null;
      const Vh = xh.freshCount > 0 ? Bh("skyblockGame:reachLogOpenNews", {
        count: xh.freshCount
      }) : Bh("skyblockGame:reachLogOpen");
      return (0, HV.jsx)(vV.g, {
        placement: "statBars",
        children: (0, HV.jsxs)("button", {
          type: "button",
          className: kV()("SkyblockReachLogButton", xh.freshCount > 0 && "HasNews", xh.pending && "Pending"),
          "aria-label": Vh,
          title: Vh,
          onClick: bh.ask,
          children: [xh.news && (0, HV.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${xh.newsToken}`), (0, HV.jsx)("span", {
            className: kV()("SkyblockReachLogIcon", xh.news && "Jump"),
            "aria-hidden": "true",
            children: (0, HV.jsx)(RV.e, {
              itemName: tx,
              amount: 0
            })
          }, `icon:${xh.newsToken}`), xh.freshCount > 0 && (0, HV.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: xh.freshCount
          })]
        })
      })
    }

    function OO(hh) {
      let {
        gift: bh
      } = hh;
      return (0, HV.jsx)("li", {
        className: kV()("SkyblockRegularsGift", bh.given && "Given"),
        children: bh.text
      })
    }

    function vO(hh) {
      let {
        regular: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)();
      return (0, HV.jsxs)("li", {
        className: kV()("SkyblockRegularsCard", bh.tagged ? "Tagged" : "Untagged", bh.resting && "Resting"),
        children: [(0, HV.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, HV.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: bh.fishName,
            children: (0, HV.jsx)(RV.e, {
              itemName: bh.itemName,
              amount: 0
            })
          }), (0, HV.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, HV.jsx)("h3", {
              children: bh.name
            }), (0, HV.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: bh.fishName
            })]
          })]
        }), (0, HV.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: bh.line
        }), (0, HV.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, HV.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: bh.size
          }), bh.tagged && (0, HV.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: bh.resting ? Bh("skyblockGame:regularsResting") : bh.meetings
          })]
        }), (0, HV.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: bh.chance
        }), (0, HV.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: bh.gifts.map((hh => (0, HV.jsx)(OO, {
            gift: hh
          }, hh.text)))
        }), bh.history.length > 0 && (0, HV.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: bh.history.map(((hh, bh) => (0, HV.jsx)("li", {
            children: hh
          }, bh)))
        })]
      })
    }

    function ZO(hh) {
      let {
        controller: bh,
        island: Bh
      } = hh;
      const {
        t: xh
      } = (0, WV.D)(), Vh = (0, TV.i)(qx, bh.getSnapshot()), kh = Vh.islands.find((hh => hh.id === Bh));
      if (!Vh.enabled || void 0 === kh) return null;
      const Oh = xh("skyblockGame:regularsOpen");
      return (0, HV.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Oh,
        title: Oh,
        onClick: () => {
          bh.openIsland(Bh)
        },
        children: [(0, HV.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: xh("skyblockGame:regularsTitle")
        }), kh.regulars.map((hh => (0, HV.jsx)("span", {
          className: kV()("SkyblockRegularsStripIcon", hh.tagged && "Tagged"),
          title: hh.name,
          children: (0, HV.jsx)(RV.e, {
            itemName: hh.itemName,
            amount: 0
          })
        }, hh.id)))]
      })
    }

    function RO(hh) {
      var bh;
      let {
        controller: Bh
      } = hh;
      const xh = (0, TV.i)(qx, Bh.getSnapshot()),
        {
          t: Vh
        } = (0, WV.D)(),
        kh = QV();
      if (!xh.enabled) return null;
      const Oh = null !== (bh = xh.islands.find((hh => hh.id === xh.selected))) && void 0 !== bh ? bh : null;
      return (0, HV.jsx)(CV.c, {
        show: xh.open,
        close: Bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: kh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Vh("skyblockGame:regularsTitle")
              }), (0, HV.jsx)("p", {
                children: Vh("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              onClick: Bh.dismiss
            })]
          }), (0, HV.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: xh.islands.map((hh => {
              const bh = hh.id === xh.selected;
              return (0, HV.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": bh,
                "data-pad-tab": !0,
                "data-pad-selected": bh ? "true" : void 0,
                className: kV()("SkyblockReachLogTab", `Island-${hh.id}`, bh && "Selected", hh.charm.given && "GoldPage"),
                onClick: () => {
                  Bh.selectIsland(hh.id)
                },
                children: (0, HV.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: hh.name
                })
              }, hh.id)
            }))
          }), (0, HV.jsxs)("div", {
            className: kV()("SkyblockRegularsPage", null !== Oh && `Island-${Oh.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, HV.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Vh("skyblockGame:regularsHow")
            }), null !== Oh && (0, HV.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Oh.regulars.map((hh => (0, HV.jsx)(vO, {
                regular: hh
              }, hh.id)))
            })]
          }), null !== Oh && (0, HV.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, HV.jsx)("span", {
              className: kV()("SkyblockRegularsCharm", Oh.charm.given && "Given"),
              children: Oh.charm.text
            })
          })]
        })
      })
    }
    const nO = [{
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
      oO = Array.from({
        length: 6
      }, ((hh, bh) => ({
        "--x": `${(88*(.618034*bh%1)).toFixed(1)}%`,
        "--y": `${(10+37*bh%70).toFixed(1)}%`,
        "--size": 7 + bh % 3 * 3 + "rem",
        "--drift-x": 3 * (bh % 3 - 1) + "rem",
        "--drift-y": 2 * (bh % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + bh % 4 * 3 + "s",
        "--delay": 2.5 * -bh + "s"
      }))),
      WO = Array.from({
        length: 14
      }, ((hh, bh) => ({
        "--left": `${(3+94*((.618034*bh+.3)%1)).toFixed(1)}%`,
        "--size": 4 + bh % 4 * 2 + "px",
        "--sway": bh % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*bh%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*bh%12).toFixed(2)}s`
      }))),
      TO = (0, Qh.memo)((function(hh) {
        let {
          island: bh
        } = hh;
        return (0, HV.jsxs)("div", {
          className: kV()("SkyblockReachLogDepths", null !== bh && `Island-${bh}`),
          "aria-hidden": "true",
          children: [nO.map(((hh, bh) => (0, HV.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: hh
          }, `shaft${bh}`))), oO.map(((hh, bh) => (0, HV.jsx)("span", {
            className: kV()("SkyblockReachLogMote", bh % 2 === 1 && "Violet"),
            style: hh
          }, `mote${bh}`))), WO.map(((hh, bh) => (0, HV.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: hh
          }, `bubble${bh}`)))]
        })
      })),
      HO = 100;

    function tO(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)();
      if (null === bh || 0 === bh.total) return null;
      const xh = HO * bh.aspect,
        Vh = Bh("skyblockGame:hiddenWatersCount", {
          found: bh.found,
          total: bh.total
        });
      return (0, HV.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Bh("skyblockGame:hiddenWatersTitle")}: ${Vh}`,
        children: [(0, HV.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${xh}`,
          "aria-hidden": "true",
          children: [bh.islands.map(((hh, bh) => (0, HV.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (hh.left + hh.width / 2) * HO,
            cy: (hh.top + hh.height / 2) * xh,
            rx: hh.width / 2 * HO,
            ry: hh.height / 2 * xh
          }, bh))), bh.pins.map(((hh, bh) => (0, HV.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: hh.left * HO,
            cy: hh.top * xh,
            r: 13
          }, bh)))]
        }), (0, HV.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, HV.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Bh("skyblockGame:hiddenWatersTitle")
          }), (0, HV.jsx)("span", {
            className: bh.found === bh.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Vh
          })]
        })]
      })
    }

    function fO(hh) {
      let {
        view: bh,
        island: Bh
      } = hh;
      const {
        t: xh
      } = (0, WV.D)(), Vh = null === bh || void 0 === bh ? void 0 : bh.glimpses.get(Bh);
      return void 0 === Vh || 0 === Vh.length ? null : (0, HV.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, HV.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: xh("skyblockGame:hiddenWatersGlimpsed")
        }), (0, HV.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Vh.map((hh => (0, HV.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, HV.jsx)(RV.e, {
              itemName: hh,
              amount: 0
            })
          }, hh)))
        })]
      })
    }
    const XO = ["Bronze", "Silver", "Gold"],
      KO = [{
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
      mO = KO.slice(0, 2);

    function wO(hh) {
      return hh ? KO : mO
    }

    function lO(hh) {
      let {
        fish: bh,
        letGoShown: Bh
      } = hh;
      const {
        t: xh
      } = (0, WV.D)();
      return (0, HV.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [XO.map(((hh, Bh) => {
          const Vh = Bh < bh.marks;
          return (0, HV.jsx)("span", {
            className: kV()("SkyblockReachLogPip", hh, Vh && "Earned", Vh && bh.fresh && Bh === bh.marks - 1 && "Newest"),
            title: xh(Hx[Bh])
          }, hh)
        })), (0, HV.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), wO(Bh).map(((hh, Bh) => (0, HV.jsx)("span", {
          className: kV()("SkyblockReachLogRibbon", hh.className, !0 === bh.ribbons[Bh] && "Earned"),
          title: xh(hh.titleKey)
        }, hh.className)))]
      })
    }

    function CO(hh) {
      let {
        letGoShown: bh,
        haloShown: Bh
      } = hh;
      const {
        t: xh
      } = (0, WV.D)();
      return (0, HV.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, HV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: xh("skyblockGame:reachLogMarks"),
          children: [(0, HV.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), xh("skyblockGame:reachLogLegendMarks")]
        }), wO(bh).map((hh => (0, HV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: xh(hh.titleKey),
          children: [(0, HV.jsx)("span", {
            className: kV()("SkyblockReachLogRibbon", hh.className, "Earned")
          }), xh(hh.legendKey)]
        }, hh.className))), (0, HV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: xh("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, HV.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), xh("skyblockGame:reachLogLegendGlimmer")]
        }), Bh && (0, HV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: xh("skyblockGame:reachLogHaloTitle"),
          children: [(0, HV.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), xh("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function iO(hh) {
      let {
        returner: bh
      } = hh;
      return (0, HV.jsxs)("div", {
        className: kV()("SkyblockReachLogReturner", bh.back && "Back"),
        children: [(0, HV.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, HV.jsx)(RV.e, {
            itemName: bh.itemName,
            amount: 0
          })
        }), (0, HV.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: bh.line
        })]
      })
    }

    function YO(hh) {
      let {
        fish: bh,
        letGoShown: Bh
      } = hh;
      const {
        t: xh
      } = (0, WV.D)();
      return (0, HV.jsxs)("li", {
        className: kV()("SkyblockReachLogCard", bh.caught ? "Caught" : "Unknown", bh.marks >= 3 && "GoldCard", bh.fresh && "Fresh", bh.visitor && "Visitor"),
        children: [bh.visitor && (0, HV.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: xh("skyblockGame:reachLogVisitor")
        }), bh.fresh && Array.from({
          length: 4
        }, ((hh, bh) => (0, HV.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, bh))), (0, HV.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [bh.halo && (0, HV.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: xh("skyblockGame:reachLogHaloTitle")
          }), (0, HV.jsx)(RV.e, {
            itemName: bh.itemName,
            amount: 0
          }), bh.glimmer && (0, HV.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: xh("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, HV.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: bh.name
        }), (0, HV.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: bh.chance
        }), (0, HV.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: bh.best
        }), (0, HV.jsx)(lO, {
          fish: bh,
          letGoShown: Bh
        })]
      })
    }

    function QO(hh) {
      let {
        page: bh,
        letGoShown: Bh,
        hiddenWaters: xh
      } = hh;
      const {
        t: Vh
      } = (0, WV.D)();
      return bh.awake ? (0, HV.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: bh.fish.map((hh => (0, HV.jsx)(YO, {
          fish: hh,
          letGoShown: Bh
        }, hh.itemName)))
      }) : (0, HV.jsxs)(HV.Fragment, {
        children: [(0, HV.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Vh("skyblockGame:reachLogAsleep")
        }), (0, HV.jsx)(fO, {
          view: xh,
          island: bh.id
        })]
      })
    }

    function LO(hh) {
      var bh, Bh;
      let {
        controller: xh,
        regulars: Vh,
        hiddenWaters: kh
      } = hh;
      const Oh = (0, TV.i)(Tx, xh.getSnapshot()),
        vh = function(hh) {
          return (0, TV.i)(ex, hh.getSnapshot())
        }(kh),
        Zh = (0, TV.i)(qx, Vh.getSnapshot()),
        {
          t: Rh
        } = (0, WV.D)(),
        nh = QV();
      if (!Oh.enabled) return null;
      const oh = null !== (bh = Oh.pages.find((hh => hh.id === Oh.selected))) && void 0 !== bh ? bh : null;
      return (0, HV.jsx)(CV.c, {
        show: Oh.open,
        close: xh.dismiss,
        togglePointerLock: !1,
        className: kV()("SkyblockSkillsOverlay", Zh.open && "SkyblockReachLogUnderLedger"),
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: nh,
          onKeyDown: YV,
          children: [(0, HV.jsx)(TO, {
            island: null !== (Bh = null === oh || void 0 === oh ? void 0 : oh.id) && void 0 !== Bh ? Bh : null
          }), (0, HV.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Rh("skyblockGame:reachLogTitle")
              }), (0, HV.jsx)("p", {
                children: Rh("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, HV.jsx)(tO, {
              view: vh
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              onClick: xh.dismiss
            })]
          }), (0, HV.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Oh.pages.map((hh => {
              const bh = hh.id === Oh.selected,
                Bh = hh.fish.some((hh => hh.fresh));
              return (0, HV.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": bh,
                "data-pad-tab": !0,
                "data-pad-selected": bh ? "true" : void 0,
                className: kV()("SkyblockReachLogTab", `Island-${hh.id}`, bh && "Selected", !hh.awake && "Asleep", hh.gold && "GoldPage", Bh && "HasNews"),
                onClick: () => {
                  xh.selectPage(hh.id)
                },
                children: [(0, HV.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: hh.name
                }), hh.awake && (0, HV.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Rh("skyblockGame:reachLogCaughtCount", {
                    caught: hh.caught,
                    total: hh.total
                  })
                })]
              }, hh.id)
            }))
          }), (0, HV.jsxs)("div", {
            className: kV()("SkyblockReachLogPage", null !== oh && `Island-${oh.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== oh && (0, HV.jsx)(QO, {
              page: oh,
              letGoShown: Oh.letGoShown,
              hiddenWaters: vh
            }), !0 === (null === oh || void 0 === oh ? void 0 : oh.awake) && null !== oh.returner && (0, HV.jsx)(iO, {
              returner: oh.returner
            }), !0 === (null === oh || void 0 === oh ? void 0 : oh.awake) && (0, HV.jsx)(ZO, {
              controller: Vh,
              island: oh.id
            })]
          }), (0, HV.jsx)("footer", {
            className: kV()("SkyblockReachLogFooter", null !== oh && `Island-${oh.id}`, !0 === (null === oh || void 0 === oh ? void 0 : oh.gold) && "GoldPage"),
            children: !0 === (null === oh || void 0 === oh ? void 0 : oh.gold) ? (0, HV.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Rh("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, HV.jsxs)(HV.Fragment, {
              children: [(0, HV.jsx)(CO, {
                letGoShown: Oh.letGoShown,
                haloShown: !0 === (null === oh || void 0 === oh ? void 0 : oh.fish.some((hh => hh.halo)))
              }), (0, HV.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Rh("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var pO = Bh(8437);

    function dO(hh) {
      let {
        conversation: bh,
        completedLabel: Bh
      } = hh;
      return (0, HV.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, HV.jsxs)("header", {
          children: [(0, HV.jsx)("h3", {
            children: bh.questName
          }), bh.completed && (0, HV.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Bh
          })]
        }), bh.lines.map((hh => (0, HV.jsx)(pO.e, {
          display: hh.display
        }, hh.key)))]
      })
    }

    function IO(hh) {
      let {
        controller: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)(), xh = (0, TV.i)(yx, bh.getSnapshot()), Vh = QV();
      if (!xh.enabled) return null;
      const kh = !xh.loading && 0 === xh.conversations.length;
      return (0, HV.jsx)(CV.c, {
        show: xh.open,
        close: bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Vh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Bh("skyblockDialogue:title")
              }), (0, HV.jsx)("p", {
                children: Bh("skyblockDialogue:intro")
              })]
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              onClick: bh.dismiss
            })]
          }), (0, HV.jsxs)("div", {
            className: kV()("SkyblockDialogueBody", {
              SingleColumn: null !== xh.questFocus || 0 === xh.characters.length
            }),
            children: [null === xh.questFocus && xh.characters.length > 0 && (0, HV.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: xh.characters.map((hh => (0, HV.jsx)(iV.c, {
                className: kV()("SkyblockDialogueCharacter", {
                  Selected: hh.selected
                }),
                onClick: () => {
                  bh.selectCharacter(hh.id)
                },
                children: (0, HV.jsx)(nV.c, {
                  text: hh.styling
                })
              }, hh.id)))
            }), (0, HV.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== xh.questFocus && (0, HV.jsx)(iV.c, {
                className: "SkyblockDialogueBack",
                onClick: bh.showCharacters,
                children: Bh("skyblockDialogue:allCharacters")
              }), xh.loading && (0, HV.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Bh("skyblockDialogue:loading")
              }), kh && (0, HV.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Bh(null === xh.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), xh.conversations.map((hh => (0, HV.jsx)(dO, {
                conversation: hh,
                completedLabel: xh.completedLabel
              }, hh.questId)))]
            })]
          })]
        })
      })
    }

    function JO(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(Mx, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)(),
        Vh = QV();
      return Bh.enabled ? (0, HV.jsx)(CV.c, {
        show: Bh.open,
        close: bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Vh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: xh("skyblockGame:autographBook")
              }), (0, HV.jsx)("p", {
                children: xh("skyblockGame:autographBookIntro")
              })]
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              onClick: bh.dismiss
            })]
          }), (0, HV.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, HV.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, HV.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, HV.jsx)("strong", {
                  children: Bh.total
                }), (0, HV.jsx)("span", {
                  children: xh("skyblockGame:autographTotal")
                })]
              }), (0, HV.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, HV.jsx)("strong", {
                  children: Bh.rankTotal
                }), (0, HV.jsx)("span", {
                  children: xh("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Bh.entries.length ? (0, HV.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: xh("skyblockGame:autographBookEmpty")
            }) : (0, HV.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Bh.entries.map((hh => (0, HV.jsxs)("li", {
                className: kV()("SkyblockAutograph", {
                  Ranked: null !== hh.rank
                }),
                style: null === hh.rank ? void 0 : {
                  color: hh.rank.colour
                },
                children: [null !== hh.rank && (0, HV.jsx)(GV.b, {
                  className: "SkyblockAutographRankIcon",
                  name: hh.rank.icon,
                  kit: (0, GV.d)(hh.rank.icon)
                }), (0, HV.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, HV.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: hh.name
                  }), (0, HV.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== hh.rank && (0, HV.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: hh.rank.label
                    }), (0, HV.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: hh.signedOn
                    })]
                  })]
                })]
              }, hh.key)))
            })]
          })]
        })
      }) : null
    }
    const SO = (0, Qh.memo)((function(hh) {
        let {
          controller: bh
        } = hh;
        return (0, HV.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: bh.display.mountWaypoint,
          children: [(0, HV.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, HV.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, HV.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, HV.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, HV.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, HV.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      aO = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function NO(hh) {
      return "next" === hh.phase ? "\u2192" : aO[hh.kind]
    }
    const gO = (0, Qh.memo)((function(hh) {
      let {
        controller: bh,
        display: Bh
      } = hh;
      const xh = (0, TV.i)(Ab, bh.getNotificationSnapshot()),
        [Vh, kh] = (0, Qh.useState)(!1);
      return (0, TV.h)("qteStateUpdated", (hh => {
        kh(hh.isActive)
      })), (0, HV.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Vh ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [xh && (0, HV.jsxs)("div", {
          className: `SkyblockQuestNotification ${xh.kind} ${xh.phase}`,
          style: {
            "--quest-notification-duration": `${xh.durationMs}ms`,
            ...xh.accent && {
              "--quest-notification-accent": xh.accent
            }
          },
          children: [(0, HV.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (xh.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, HV.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: NO(xh)
            }), xh.iconItem && (0, HV.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, HV.jsx)(RV.e, {
                itemName: xh.iconItem,
                amount: 0
              })
            })]
          }), (0, HV.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, HV.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: xh.title
            }), (0, HV.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, HV.jsx)(sV.d, {
                text: xh.name
              })
            }), xh.description && (0, HV.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, HV.jsx)(sV.d, {
                text: xh.description
              })
            }), xh.reward && (0, HV.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, HV.jsx)(sV.d, {
                text: xh.reward
              })
            })]
          })]
        }, xh.token), (null === xh || void 0 === xh ? void 0 : xh.waypointNameKey) && (0, HV.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": xh.waypointNameKey,
          "data-notification-token": xh.token,
          ref: Bh.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${xh.token}`)]
      })
    }));

    function FO(hh) {
      const bh = parseInt(hh.replace("#", ""), 16);
      return `${bh>>16&255}, ${bh>>8&255}, ${255&bh}`
    }
    const sO = (0, Qh.memo)((function(hh) {
      let {
        controller: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)(), xh = (0, TV.i)(CB, bh.getSnapshot());
      if (!xh) return null;
      const Vh = "arrival" === xh.phase;
      return (0, HV.jsxs)("div", {
        className: kV()("SkyblockPortalTransit", {
          Departure: !Vh,
          Arrival: Vh
        }),
        style: {
          "--portal-rgb": FO(xh.colour),
          "--portal-duration": `${xh.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, HV.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, HV.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            bh.finishArrival(xh.token)
          }
        }), (0, HV.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, HV.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Vh && (0, HV.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Bh("skyblockGame:portalTransitHeading")
          }), (0, HV.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Bh(xh.zoneNameKey)
          })]
        })]
      }, xh.token)
    }));

    function qO() {
      const hh = document.querySelector(".SkyblockHudCoins"),
        bh = null === hh || void 0 === hh ? void 0 : hh.getBoundingClientRect();
      return bh && bh.width > 0 ? {
        x: bh.left + Math.min(bh.width, 24) / 2,
        y: bh.top + bh.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function zO(hh) {
      return {
        x: hh.left + hh.width / 2,
        y: hh.top + hh.height / 2
      }
    }

    function cO() {
      var hh;
      const bh = null === (hh = document.querySelector(".HotBar")) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
      return bh && bh.width > 0 ? zO(bh) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function DO(hh) {
      let {
        items: bh,
        origins: Bh,
        target: xh
      } = hh;
      return (0, HV.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: bh.map(((hh, bh) => {
          const Vh = Bh[bh];
          return (0, HV.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Vh.x}px`,
              top: `${Vh.y}px`,
              "--item-dx": xh.x - Vh.x + "px",
              "--item-dy": xh.y - Vh.y + "px",
              "--item-delay": 2e3 + 160 * bh + "ms",
              "--item-flight": "700ms"
            },
            children: (0, HV.jsx)(RV.e, {
              itemName: hh.dailyRewardItemName,
              amount: 0
            })
          }, hh.dailyRewardItemName)
        }))
      })
    }

    function jO(hh, bh) {
      const Bh = -Math.PI / 2 + 1.25 * (hh / (bh - 1) * 2 - 1),
        xh = 70 + hh % 3 * 22;
      return {
        x: Math.cos(Bh) * xh,
        y: Math.sin(Bh) * xh * .7
      }
    }

    function eO(hh) {
      let {
        origin: bh,
        target: Bh,
        count: xh
      } = hh;
      const Vh = [];
      for (let kh = 0; kh < xh; kh++) {
        const hh = jO(kh, xh);
        Vh.push((0, HV.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${bh.x}px`,
            top: `${bh.y}px`,
            "--coin-bx": `${hh.x}px`,
            "--coin-by": `${hh.y}px`,
            "--coin-dx": Bh.x - bh.x + "px",
            "--coin-dy": Bh.y - bh.y + "px",
            "--coin-delay": `${dB(kh,xh)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, HV.jsx)(RV.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, kh))
      }
      return (0, HV.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Vh
      })
    }

    function GO(hh) {
      let {
        day: bh
      } = hh;
      const Bh = Lh[bh - 1];
      return (0, HV.jsxs)(HV.Fragment, {
        children: [(0, HV.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, HV.jsx)(RV.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, oV.h)(Bh.dailyRewardCoins)]
        }), Bh.dailyRewardItems.map((hh => (0, HV.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, HV.jsx)(RV.e, {
            itemName: hh.dailyRewardItemName,
            amount: 0
          }), "\xd7", hh.dailyRewardItemAmount]
        }, hh.dailyRewardItemName)))]
      })
    }

    function yO(hh) {
      let {
        day: bh
      } = hh;
      const Bh = dh(bh);
      return (0, HV.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Lh.map(((hh, xh) => {
          const Vh = xh + 1;
          return (0, HV.jsxs)("li", {
            className: kV()("SkyblockDailyRewardTile", {
              Claimed: Vh < bh && Vh !== Bh,
              Today: Vh === bh,
              Tomorrow: Vh === Bh,
              Jackpot: Vh === ph
            }),
            children: [(0, HV.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Vh
            }), (0, HV.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, HV.jsx)(RV.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, oV.h)(hh.dailyRewardCoins)]
            }), hh.dailyRewardItems.map((hh => (0, HV.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, HV.jsx)(RV.e, {
                itemName: hh.dailyRewardItemName,
                amount: 0
              }), "\xd7", hh.dailyRewardItemAmount]
            }, hh.dailyRewardItemName)))]
          }, Vh)
        }))
      })
    }

    function PO(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)(), xh = (0, Qh.useRef)(null), Vh = (0, Qh.useRef)(null), [kh, Oh] = (0, Qh.useState)(null);
      (0, Qh.useLayoutEffect)((() => {
        var hh;
        const bh = null === (hh = xh.current) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
        if (bh) {
          var Bh, kh;
          const hh = Array.from(null !== (Bh = null === (kh = Vh.current) || void 0 === kh ? void 0 : kh.children) && void 0 !== Bh ? Bh : [], (hh => zO(hh.getBoundingClientRect())));
          Oh({
            origin: zO(bh),
            target: qO(),
            itemOrigins: hh,
            itemTarget: cO()
          })
        }
      }), []);
      const vh = dh(bh.day),
        Zh = function(hh, bh) {
          const [Bh, xh] = (0, Qh.useState)((() => (0, Fb.d)() ? hh : 0));
          return (0, Qh.useEffect)((() => {
            if ((0, Fb.d)()) return;
            const Bh = performance.now();
            let Vh = 0;
            const kh = Oh => {
              const vh = Math.min(Math.max((Oh - Bh) / bh, 0), 1);
              xh(Math.round(hh * (1 - (1 - vh) ** 3))), vh < 1 && (Vh = requestAnimationFrame(kh))
            };
            return Vh = requestAnimationFrame(kh), () => {
              cancelAnimationFrame(Vh)
            }
          }), [hh, bh]), Bh
        }(bh.coins, 450);
      return (0, HV.jsxs)("div", {
        className: kV()("SkyblockDailyReward", {
          Jackpot: bh.day === ph
        }),
        style: {
          "--daily-duration": `${bh.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, HV.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, HV.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, HV.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, HV.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Bh("skyblockGame:dailyRewardTitle")
            }), (0, HV.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Bh("skyblockGame:dailyRewardDay", {
                day: String(bh.day)
              })
            })]
          }), (0, HV.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: xh,
            children: [(0, HV.jsx)(RV.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, HV.jsxs)("span", {
              children: ["+", (0, oV.h)(Zh)]
            })]
          }), bh.items.length > 0 && (0, HV.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Vh,
            children: bh.items.map((hh => (0, HV.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, HV.jsx)(RV.e, {
                itemName: hh.dailyRewardItemName,
                amount: 0
              }), "\xd7", hh.dailyRewardItemAmount]
            }, hh.dailyRewardItemName)))
          }), (0, HV.jsx)(yO, {
            day: bh.day
          }), (0, HV.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Bh("skyblockGame:dailyRewardComeBack"), (0, HV.jsx)(GO, {
              day: vh
            })]
          })]
        }), null !== kh && (0, HV.jsx)(eO, {
          origin: kh.origin,
          target: kh.target,
          count: bh.flyingCoins
        }), null !== kh && kh.itemOrigins.length === bh.items.length && (0, HV.jsx)(DO, {
          items: bh.items,
          origins: kh.itemOrigins,
          target: kh.itemTarget
        })]
      })
    }
    const rO = (0, Qh.memo)((function(hh) {
        let {
          controller: bh
        } = hh;
        const Bh = (0, TV.i)(QB, bh.getSnapshot());
        return Bh ? (0, HV.jsx)(PO, {
          view: Bh
        }, Bh.token) : null
      })),
      UO = "Gold Coin";

    function AO(hh) {
      return 650 + 220 * hh
    }

    function MO(hh) {
      return {
        "--letter-delay": `${AO(hh)}ms`,
        "--letter-land": `${AO(hh)+300}ms`
      }
    }

    function EO(hh) {
      let {
        letterCount: bh
      } = hh;
      return (0, HV.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, HV.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, HV.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, HV.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: bh
        }, ((hh, bh) => (0, HV.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: MO(bh),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, bh)))]
      })
    }

    function uO(hh) {
      var bh, Bh, xh;
      let {
        letter: Vh,
        index: kh
      } = hh;
      const {
        t: Oh
      } = (0, WV.D)(), vh = null !== (bh = null === (Bh = Vh.items[0]) || void 0 === Bh ? void 0 : Bh.itemName) && void 0 !== bh ? bh : UO;
      return (0, HV.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: MO(kh),
        children: [(0, HV.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, HV.jsx)(RV.e, {
            itemName: vh,
            amount: 0
          })
        }), (0, HV.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Oh(Vh.reasonKey, null !== (xh = Vh.reasonParams) && void 0 !== xh ? xh : void 0)
        }), (0, HV.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Vh.coins > 0 && (0, HV.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, HV.jsx)(RV.e, {
              itemName: UO,
              amount: 0
            }), "+", (0, oV.h)(Vh.coins)]
          }), Vh.items.map(((hh, bh) => (0, HV.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, HV.jsx)(RV.e, {
              itemName: hh.itemName,
              amount: 0
            }), hh.label, " \xd7", hh.amount]
          }, bh)))]
        })]
      })
    }

    function hv(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)();
      return (0, HV.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${bh.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${AO(bh.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, HV.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, HV.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, HV.jsx)(EO, {
              letterCount: bh.letters.length
            }), (0, HV.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Bh("skyblockGame:mailboxTitle")
            })]
          }), (0, HV.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: bh.letters.map(((hh, bh) => (0, HV.jsx)(uO, {
              letter: hh,
              index: bh
            }, bh)))
          }), bh.more > 0 && (0, HV.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Bh("skyblockGame:mailboxMore", {
              count: String(bh.more)
            })
          })]
        })
      })
    }
    const bv = (0, Qh.memo)((function(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(JB, bh.getSnapshot());
      return Bh ? (0, HV.jsx)(hv, {
        view: Bh
      }, Bh.token) : null
    }));

    function Bv(hh) {
      let {
        controller: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)(), xh = (0, TV.i)(lx, bh.getSnapshot());
      if (null === xh) return null;
      const Vh = xh.fullSet ? "empty" === xh.fuelState ? {
        text: Bh("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Bh("skyblockGame:magmawardHudFullSet", {
          worn: String(xh.wornCount)
        }),
        tone: "partial"
      };
      return (0, HV.jsx)(vV.g, {
        placement: "statBars",
        children: (0, HV.jsxs)("div", {
          className: kV()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${xh.fuelState}`, {
            "SkyblockMagmawardHud-partial": !xh.fullSet,
            "SkyblockMagmawardHud-armed": xh.fullSet && "empty" !== xh.fuelState
          }),
          children: [null !== xh.flare && (0, HV.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${xh.flare}`
          }, `flare:${xh.flareToken}`), (0, HV.jsx)("div", {
            className: kV()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: xh.setLit
            }),
            children: xh.pieces.map(((hh, bh) => (0, HV.jsx)("div", {
              className: kV()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: hh.worn,
                SkyblockMagmawardPieceJustWorn: hh.justWorn
              }),
              children: (0, HV.jsx)(RV.e, {
                itemName: hh.itemName,
                amount: 0
              })
            }, `${bh}:${hh.wornToken}`)))
          }, `pieces:${xh.setLitToken}`), (0, HV.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, HV.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, HV.jsxs)("div", {
              className: kV()("SkyblockMagmawardFuelCounter", xh.pulse && `SkyblockMagmawardFuelCounter-${xh.pulse}`),
              children: [(0, HV.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, HV.jsx)(RV.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, HV.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: xh.fuel
              })]
            }, `counter:${xh.pulseToken}`), "burn" === xh.pulse && (0, HV.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${xh.pulseToken}`)]
          }), Vh && (0, HV.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Vh.tone} SmallTextBold`,
            children: Vh.text
          })]
        })
      })
    }

    function xv(hh) {
      let {
        controller: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, WV.D)(), Vh = (0, TV.i)(ix, bh.getSnapshot());
      return null === Vh ? null : (0, HV.jsx)(vV.g, {
        placement: "statBars",
        children: (0, HV.jsxs)("div", {
          className: kV()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Vh.inRange
          }),
          style: {
            "--glowtide-colour": Vh.colour
          },
          "aria-label": Bh("skyblockGame:glowtideChipLabel"),
          children: [(0, HV.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Vh.inRange ? (0, HV.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Bh("skyblockGame:glowtideChipInRange")
          }, `call:${Vh.inRangeToken}`) : (0, HV.jsxs)(HV.Fragment, {
            children: [(0, HV.jsx)("div", {
              ref: bh.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, HV.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Bh("skyblockGame:waypointDistance", {
                distance: Ch(Vh.distance, xh.code)
              })
            })]
          })]
        })
      })
    }

    function Vv(hh) {
      let {
        controller: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)(), xh = (0, TV.i)(Qx, bh.getSnapshot());
      return null === xh ? null : (0, HV.jsx)(vV.g, {
        placement: "statBars",
        children: (0, HV.jsxs)("div", {
          className: kV()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: xh.full
          }),
          "aria-label": Bh("skyblockGame:glowMeterLabel", {
            fill: String(xh.fill),
            capacity: String(xh.capacity)
          }),
          children: [xh.burst && (0, HV.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${xh.burstToken}`), (0, HV.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, HV.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${xh.ratio})`
              }
            }), xh.gained && (0, HV.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${xh.gainToken}`), xh.full && Array.from({
              length: 5
            }, ((hh, bh) => (0, HV.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, bh)))]
          }), xh.full && xh.rares.map((hh => (0, HV.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, HV.jsx)(RV.e, {
              itemName: hh,
              amount: 0
            })
          }, hh))), xh.ready && (0, HV.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, HV.jsx)("span", {
              children: Bh("skyblockGame:glowMeterReady")
            })
          }, `ready:${xh.fullToken}`)]
        })
      })
    }

    function kv(hh) {
      let {
        controller: bh
      } = hh;
      const {
        t: Bh
      } = (0, WV.D)(), xh = (0, TV.i)(px, bh.getSnapshot());
      if (null === xh) return null;
      const Vh = "waiting" === xh.phase,
        kh = {
          animationDuration: `${xh.waitMs}ms`,
          animationDelay: -xh.elapsedMs + "ms"
        },
        Oh = Vh ? void 0 : {
          animationDuration: `${xh.waitMs}ms`
        };
      return (0, HV.jsxs)("div", {
        className: Vh ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Vh && (0, HV.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((hh, bh) => (0, HV.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, bh))), (0, HV.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: kh
          }), (0, HV.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, HV.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, HV.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: kh
            })]
          }), (0, HV.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, HV.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Oh,
          children: Bh(xh.line)
        }, xh.lineIndex)]
      }, xh.token)
    }

    function Ov(hh) {
      let {
        chart: bh,
        showHere: Bh,
        className: xh
      } = hh;
      return (0, HV.jsx)("div", {
        className: kV()("SkyblockTideChartGrid", xh, null !== bh.pictureName && "Complete"),
        "aria-hidden": "true",
        children: bh.cells.map(((hh, xh) => {
          const Vh = 0 !== (bh.pulseCells & 1 << xh),
            kh = bh.castCell === xh;
          return (0, HV.jsx)("span", {
            className: kV()("SkyblockTideChartCell", `Cell-${hh}`, Vh && "Pulse", kh && "Cast", Bh && bh.hereCell === xh && "Here")
          }, `${xh}:${Vh?`p${bh.pulseToken}`:""}:${kh?`c${bh.castToken}`:""}`)
        }))
      })
    }

    function vv(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(Ix, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)(),
        Vh = Bh.chip;
      if (!Bh.enabled || null === Vh) return null;
      const kh = xh("skyblockGame:tideChartsChipLabel", {
        island: Vh.islandName,
        lit: String(Vh.lit),
        ink: String(Vh.ink)
      });
      return (0, HV.jsx)(vV.g, {
        placement: "statBars",
        children: (0, HV.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: kV()("SkyblockTideChartsChip", Bh.open && "Open", null !== Vh.pictureName && "Complete"),
          "aria-label": kh,
          title: kh,
          onMouseDown: hh => {
            hh.preventDefault()
          },
          onClick: bh.toggle,
          children: [(0, HV.jsx)(Ov, {
            chart: Vh,
            showHere: !1,
            className: "Mini"
          }), (0, HV.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Vh.lit, "/", Vh.ink]
          })]
        })
      })
    }

    function Zv(hh) {
      let {
        controller: bh
      } = hh;
      const Bh = (0, TV.i)(Ix, bh.getSnapshot()),
        {
          t: xh
        } = (0, WV.D)(),
        Vh = QV(),
        kh = Bh.card;
      return Bh.enabled && null !== kh ? (0, HV.jsx)(CV.c, {
        show: Bh.open,
        close: bh.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, HV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Vh,
          onKeyDown: YV,
          children: [(0, HV.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, HV.jsxs)("div", {
              children: [(0, HV.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: xh("skyblockGame:tideChartsTitle")
              }), (0, HV.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: xh("skyblockGame:tideChartsIntro")
              })]
            }), (0, HV.jsx)(iV.j, {
              padIgnore: !0,
              ariaLabel: xh("skyblockGame:tideChartsClose"),
              onClick: bh.dismiss
            })]
          }), Bh.tabs.length > 1 && (0, HV.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": xh("skyblockGame:tideChartsIslands"),
            children: Bh.tabs.map((hh => (0, HV.jsx)("button", {
              type: "button",
              className: kV()("SkyblockTideChartsTab", hh.selected && "Selected"),
              "aria-pressed": hh.selected,
              onClick: () => {
                bh.AH(hh.island)
              },
              children: hh.name
            }, hh.island)))
          }), (0, HV.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, HV.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": kh.gridLabel,
              children: (0, HV.jsx)(Ov, {
                chart: kh,
                showHere: !0,
                className: "Large"
              })
            }), (0, HV.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, HV.jsx)("h3", {
                children: kh.islandName
              }), (0, HV.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: kh.litText
              }), null === kh.pictureName ? (0, HV.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: xh("skyblockGame:tideChartsPictureHidden")
              }) : (0, HV.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: xh("skyblockGame:tideChartsPictureRevealed", {
                  picture: kh.pictureName
                })
              }, kh.pictureName), (0, HV.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, HV.jsxs)("li", {
                  children: [(0, HV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), xh("skyblockGame:tideChartsLegendLit")]
                }), (0, HV.jsxs)("li", {
                  children: [(0, HV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), xh("skyblockGame:tideChartsLegendClear")]
                }), null !== kh.hereCell && (0, HV.jsxs)("li", {
                  children: [(0, HV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), xh("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, HV.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, HV.jsx)("span", {
                  children: Bh.turnsText
                }), (0, HV.jsx)("span", {
                  children: Bh.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var Rv = Bh(1334);

    function nv(hh) {
      var bh;
      let {
        controller: Bh
      } = hh;
      const {
        selectedLanguage: xh
      } = (0, WV.D)(), Vh = xh.code;
      (0, Qh.useEffect)((() => {
        Bh.setTranslator(((hh, bh) => (0, WV.w)(Vh, hh, bh)), Vh, ((hh, bh) => (0, WV.u)(Vh, hh, bh)))
      }), [Bh, Vh]);
      const kh = (0, TV.i)(nh, Bh.map.getSnapshot()),
        Oh = null !== (0, Rv.s)();
      return (0, HV.jsxs)(HV.Fragment, {
        children: [(0, HV.jsx)(gO, {
          controller: Bh.quests,
          display: Bh.navigation.display
        }), kh.enabled && !Oh && (0, HV.jsx)(NV, {
          controller: Bh.navigation
        }), (0, HV.jsx)(tV, {
          controller: Bh,
          minimap: kh.enabled && (null === (bh = kh.presentation) || void 0 === bh ? void 0 : bh.minimap) && (0, HV.jsx)(aV, {
            view: kh.presentation.minimap,
            navigation: Bh.navigation,
            controller: Bh.map
          }),
          children: (0, HV.jsx)(eV, {
            controller: Bh.quests,
            surface: "hud"
          })
        }), (0, HV.jsx)(SO, {
          controller: Bh.navigation
        }), (0, HV.jsx)(sO, {
          controller: Bh.portalTransit
        }), (0, HV.jsx)(rO, {
          controller: Bh.dailyReward
        }), (0, HV.jsx)(bv, {
          controller: Bh.mailbox
        }), (0, HV.jsx)(Bv, {
          controller: Bh.magmaward
        }), (0, HV.jsx)(xv, {
          controller: Bh.glowtide
        }), (0, HV.jsx)(rk, {
          controller: Bh.passage
        }), (0, HV.jsx)(vv, {
          controller: Bh.tideCharts
        }), (0, HV.jsx)(Vv, {
          controller: Bh.glowMeter
        }), (0, HV.jsx)(kO, {
          controller: Bh.reachLog
        }), (0, HV.jsx)(kv, {
          controller: Bh.hushWait
        }), (0, HV.jsx)(bO, {
          controller: Bh.lampLight
        }), (0, HV.jsx)(gV, {
          controller: Bh.skills,
          surface: "hud"
        })]
      })
    }

    function ov(hh) {
      let {
        controller: bh
      } = hh;
      return (0, HV.jsxs)(HV.Fragment, {
        children: [(0, HV.jsx)(SV, {
          controller: bh.map,
          navigation: bh.navigation
        }), (0, HV.jsx)(gV, {
          controller: bh.skills,
          surface: "menu"
        }), (0, HV.jsx)(eV, {
          controller: bh.quests,
          surface: "menu"
        }), (0, HV.jsx)(Yk, {
          controller: bh.dungeons
        }), (0, HV.jsx)(pk, {
          controller: bh.collections
        }), (0, HV.jsx)(Jk, {
          controller: bh.questGraph
        }), (0, HV.jsx)(Fk, {
          controller: bh.forge
        }), (0, HV.jsx)(yk, {
          controller: bh.smuggler
        }), (0, HV.jsx)(xO, {
          controller: bh.keepersChair,
          lampLight: bh.lampLight
        }), (0, HV.jsx)(LO, {
          controller: bh.reachLog,
          regulars: bh.regulars,
          hiddenWaters: bh.hiddenWaters
        }), (0, HV.jsx)(RO, {
          controller: bh.regulars
        }), (0, HV.jsx)(Ak, {
          controller: bh.passage
        }), (0, HV.jsx)(Zv, {
          controller: bh.tideCharts
        }), (0, HV.jsx)(IO, {
          controller: bh.dialogue
        }), (0, HV.jsx)(JO, {
          controller: bh.autographs
        })]
      })
    }
    var Wv = Bh(14148);
    const Tv = zB + PB;

    function Hv(hh, bh) {
      const Bh = [{
        sound: "rpgKnifeSlice1",
        beat: zB,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: zB,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: zB,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: zB,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: zB,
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
        AH: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Tv + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        AH: !0,
        beat: Tv + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Tv + 60,
        lead: 180,
        volume: .5 + .06 * hh,
        rate: .82 + .07 * hh
      }];
      return hh >= 4 && Bh.push({
        sound: "exp_levelup",
        beat: Tv + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), bh && Bh.push({
        sound: "trumpetFlare",
        beat: Tv + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Bh.push({
        sound: "harp_pling",
        beat: cB,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Bh
    }
    class tv {
      constructor(hh) {
        this.deps = hh, this.pending = new Map, this.localHook = null
      }
      hookWaiting(hh, bh) {
        this.pending.delete(hh);
        const Bh = this.deps.now();
        if (null === bh) {
          var xh;
          if ((null === (xh = this.localHook) || void 0 === xh ? void 0 : xh.hookId) === hh) {
            const hh = Bh >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(hh)
          }
          return
        }
        const Vh = Bh + bh;
        this.settle(hh, Vh) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(hh, {
          untilMs: Bh + 1e3,
          biteAtMs: Vh
        }))
      }
      getLocalHook() {
        var hh, bh;
        return null !== (hh = null === (bh = this.localHook) || void 0 === bh ? void 0 : bh.hookId) && void 0 !== hh ? hh : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const hh = this.deps.now();
        for (const [bh, {
            untilMs: Bh,
            biteAtMs: xh
          }] of this.pending)(this.settle(bh, xh) || hh > Bh) && this.pending.delete(bh)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(hh, bh) {
        const Bh = this.deps.getLineOwner(hh);
        if (null === Bh) return !1;
        if (!this.deps.isLocalPlayer(Bh)) return !0;
        if (this.localHook = {
            hookId: hh,
            biteAtMs: bh
          }, !this.deps.isHushWaiting()) {
          const [bh, Bh] = this.deps.getHookPosition(hh);
          this.deps.onCastLanded(bh, Bh)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var fv = Bh(4609);
    const Xv = {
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
    class mv {
      constructor(hh) {
        this.deps = hh, this.tell = null
      }
      receiveTell(hh) {
        let {
          biteTellTier: bh
        } = hh;
        this.tell = {
          tier: bh,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(hh) {
        const bh = this.tell;
        if (this.tell = null, !hh) return;
        const Bh = null !== bh && this.deps.now() - bh.atMs <= 3e3 ? bh.tier : 0;
        this.deps.vibrate(Xv[Bh])
      }
      burstAtHook() {
        const hh = this.tell,
          bh = this.deps.getLocalHookPosition();
        null === hh || hh.burst || null === bh || (hh.burst = !0, this.deps.playParticles(function(hh, bh) {
          let [Bh, xh, Vh] = bh;
          const {
            count: kh,
            rise: Oh,
            colour: vh
          } = Kv[hh], [Zh, Rh, nh] = vh;
          return {
            texture: "glint",
            pos1: [Bh - .3, xh, Vh - .3],
            pos2: [Bh + .3, xh + .2, Vh + .3],
            dir1: [-.6, Oh, -.6],
            dir2: [.6, 1.4 * Oh, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: kh,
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
              minColor: [Zh, Rh, nh, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Zh, Rh, nh, 0],
              maxColor: [Zh, Rh, nh, 0]
            }],
            blendMode: fv.b.Add,
            hideDist: 48
          }
        }(hh.tier, bh)))
      }
    }
    var wv = Bh(1514),
      lv = Bh(2647),
      Cv = Bh(34),
      iv = Bh(66436),
      Yv = Bh(889);
    const Qv = Yv.l.DH * Yv.l.playerEyeToHeightRatio;
    class Lv {
      constructor(hh) {
        this.host = hh, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      QW(hh) {
        this.lava = hh, this.nextUpdateAt = 0
      }
      pW() {
        var hh;
        const bh = this.host.now();
        if (bh < this.nextUpdateAt) return;
        this.nextUpdateAt = bh + 250;
        const Bh = this.host.playerPosition(),
          xh = Bh && this.findNearest([Bh[0], Bh[1] + Qv, Bh[2]]);
        if (!xh || xh.distance >= 40) return void this.stop();
        const Vh = .5 * Math.min(1, (40 - xh.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Vh) : this.loop = this.host.play("lavaFlow", Vh, xh.position, 40 + Qv, 9, !0), null === (hh = this.loop) || void 0 === hh || hh.setPosition(xh.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var hh;
        null === (hh = this.loop) || void 0 === hh || hh.stop(), this.loop = null
      }
      findNearest(hh) {
        let bh = -1,
          Bh = 1 / 0;
        for (let xh = 0; xh < this.lava.length; xh += 3) {
          const Vh = this.lava[xh] - hh[0],
            kh = this.lava[xh + 1] - hh[1],
            Oh = this.lava[xh + 2] - hh[2],
            vh = Vh * Vh + kh * kh + Oh * Oh;
          vh < Bh && (Bh = vh, bh = xh)
        }
        return bh < 0 ? null : {
          position: [this.lava[bh], this.lava[bh + 1], this.lava[bh + 2]],
          distance: Math.sqrt(Bh)
        }
      }
    }
    var pv = Bh(2796),
      dv = Bh(66040);
    const Iv = {
      "Grey Portal": "Gray"
    };
    for (const qv of Wh.gc) Iv[`${qv} Portal`] = qv;
    const Jv = Object.keys(Iv),
      Sv = Object.fromEntries(Jv.map((hh => [hh, (0, Wh.D)(Wh.q[`${(0,Wh.hd)(Iv[hh])}Team`])])));
    Object.fromEntries(Jv.map((hh => [hh, Wh.q[`${(0,Wh.hd)(Iv[hh])}UiText`]])));
    class av {
      constructor(hh, bh) {
        this.presentation = hh, this.portal = bh, this.unlocked = void 0
      }
      QW(hh) {
        const bh = !1 === this.unlocked && hh;
        this.unlocked = hh, this.pW();
        const {
          min: Bh,
          max: xh,
          unlockedBlock: Vh
        } = this.portal;
        if (bh && this.presentation.hasChunk(...Bh)) {
          const [hh, bh, kh] = Sv[Vh];
          this.presentation.playParticles({
            pos1: [...Bh],
            pos2: xh.map((hh => hh + 1)),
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
              minColor: [hh, bh, kh, 1],
              maxColor: [Math.min(255, hh + 55), Math.min(255, bh + 55), Math.min(255, kh + 90), 1]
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
      pW() {
        var hh;
        const bh = this.unlocked ? this.portal.unlockedBlock : null !== (hh = this.portal.lockedBlock) && void 0 !== hh ? hh : "Light Gray Portal",
          {
            min: Bh,
            max: xh
          } = this.portal;
        for (let Vh = Bh[0]; Vh <= xh[0]; Vh++)
          for (let hh = Bh[1]; hh <= xh[1]; hh++)
            for (let kh = Bh[2]; kh <= xh[2]; kh++) this.presentation.hasChunk(Vh, hh, kh) && this.presentation.Tm(Vh, hh, kh) !== bh && this.presentation.rW(Vh, hh, kh, bh)
      }
    }
    var Nv = Bh(1342),
      gv = Bh(66494);
    Bh(66477);
    const Fv = {
        farming_1: {
          raises: hh => "NPC" === hh.type && "chef" === hh.variation,
          rise: .4
        },
        fishing_1: {
          raises: hh => "Draugr Warper" === hh.type,
          rise: .4
        }
      },
      sv = (hh, bh, Bh, xh) => {
        let {
          localPlayerId: kh
        } = xh;
        const Oh = new xV({
          translate: (hh, bh) => (0, WV.w)(wv.f.get().getCurrentLanguageCode(), hh, bh),
          translateWithIcons: (hh, bh) => (0, WV.u)(wv.f.get().getCurrentLanguageCode(), hh, bh),
          setMenuOpen: hh => {
            hh ? (0, rh.H)() : (0, rh.l)()
          },
          dismissMenu: rh.p,
          publishSkills: hh => {
            Uh.i.OW(Gb, hh, !0)
          },
          publishQuests: hh => {
            Uh.i.OW(Ub, hh, !0)
          },
          publishQuestNotification: hh => {
            Uh.i.OW(Ab, hh, !0)
          },
          publishDungeons: hh => {
            Uh.i.OW(ub, hh, !0)
          },
          publishCollections: hh => {
            Uh.i.OW(wB, hh, !0)
          },
          publishMap: hh => {
            Uh.i.OW(nh, hh, !0)
          },
          publishHud: hh => {
            Uh.i.OW(hV, hh, !0)
          },
          publishPortalTransit: hh => {
            Uh.i.OW(CB, hh, !0)
          },
          isLoadingScreenUp: () => OV.d.get("loadingOverlayVisible"),
          publishDailyReward: hh => {
            Uh.i.OW(QB, hh, !0)
          },
          publishMailbox: hh => {
            Uh.i.OW(JB, hh, !0)
          },
          publishQuestGraph: hh => {
            Uh.i.OW(aB, hh, !0)
          },
          publishForge: hh => {
            Uh.i.OW(hx, hh, !0)
          },
          publishSmuggler: hh => {
            Uh.i.OW(xx, hh, !0)
          },
          publishKeepersChair: hh => {
            Uh.i.OW(ox, hh, !0)
          },
          publishReachLog: hh => {
            Uh.i.OW(Tx, hh, !0)
          },
          publishLampLight: hh => {
            Uh.i.OW(mx, hh, !0)
          },
          publishMagmaward: hh => {
            Uh.i.OW(lx, hh, !0)
          },
          publishGlowtide: hh => {
            Uh.i.OW(ix, hh, !0)
          },
          publishGlowMeter: hh => {
            Uh.i.OW(Qx, hh, !0)
          },
          publishHushWait: hh => {
            Uh.i.OW(px, hh, !0)
          },
          publishPassage: hh => {
            Uh.i.OW(Ox, hh, !0)
          },
          publishTideCharts: hh => {
            Uh.i.OW(Ix, hh, !0)
          },
          publishRegulars: hh => {
            Uh.i.OW(qx, hh, !0)
          },
          publishHiddenWaters: hh => {
            Uh.i.OW(ex, hh, !0)
          },
          publishDialogue: hh => {
            Uh.i.OW(yx, hh, !0)
          },
          publishAutographs: hh => {
            Uh.i.OW(Mx, hh, !0)
          },
          onDailyRewardStarted: hh => {
            Jh.playSound(kh, hh.day === ph ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (hh, bh) => {
            Jh.playSound(kh, "exp_collect", .35, 1 + .6 * hh / (bh - 1)), Uh.i.OW(LB, hh === bh - 1)
          },
          onDailyRewardItemLanded: hh => {
            Jh.playSound(kh, "pickUp", .6, 1 + .15 * hh)
          },
          onMailboxStarted: () => {
            Jh.playSound(kh, "rpgMetalClick", .6, 1), Jh.playSound(kh, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Jh.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: Cv.g,
          requestTracking: hh => {
            Jh.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: hh
            })
          },
          requestDungeonEnter: (hh, bh) => {
            Jh.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: hh,
              dungeonEnterDifficulty: bh
            })
          },
          requestQuestJump: hh => {
            Jh.sendMessageToServer(Nh, {
              devQuestsAction: "jump",
              devQuestsQuestId: hh
            })
          },
          requestQuestArrive: (hh, bh) => {
            Jh.sendMessageToServer(Nh, {
              devQuestsAction: "arrive",
              devQuestsQuestId: hh,
              devQuestsCompletes: bh
            })
          },
          requestForge: hh => {
            let {
              blade: bh,
              guard: Bh,
              handle: xh
            } = hh;
            Jh.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: bh,
              forgeGuard: Bh,
              forgeHandle: xh
            })
          },
          requestDialogue: () => {
            Jh.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (hh, bh) => {
            Jh.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: hh,
              smugglerSlot: bh
            })
          },
          requestKeepersChairAim: hh => {
            Jh.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: hh
            })
          },
          requestReachLogOpen: () => {
            Jh.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: hh => {
            Jh.sendMessageToServer("skyblockLampLightCommand", hh)
          },
          requestTravel: hh => {
            Jh.sendMessageToServer("skyblockMapTravel", hh)
          }
        });
        let vh, Zh, Rh, oh, Th, Hh, mh, wh, lh, Ch, ih, Lh, dh, Jh, Sh = null;
        const ah = Fv[null !== Bh && void 0 !== Bh ? Bh : ""],
          gh = (hh, bh) => {
            null !== ah && void 0 !== ah && ah.raises(bh) && Jh.setNametagOffset(hh, ah.rise)
          },
          zh = new mv({
            getLocalHookPosition: () => {
              const hh = jh.getLocalHook();
              return null !== hh && Jh.checkValid(hh) ? Jh.mC(hh) : null
            },
            playParticles: hh => {
              Jh.playParticleEffect(hh)
            },
            vibrate: hh => {
              Ah.d.play("fishBite", hh)
            },
            now: () => performance.now()
          }),
          jh = new tv({
            getLineOwner: hh => Jh.checkValid(hh) ? Jh.getLineOwner(hh) : null,
            isLocalPlayer: hh => Jh.isLocalPlayer(hh),
            getHookPosition: hh => {
              const [bh, , Bh] = Jh.mC(hh);
              return [bh, Bh]
            },
            isHushWaiting: () => {
              var hh;
              return "waiting" === (null === (hh = Oh.hushWait.getSnapshot()) || void 0 === hh ? void 0 : hh.phase)
            },
            onCastLanded: (hh, bh) => {
              Oh.tideCharts.castLanded(hh, bh)
            },
            onLocalHookSettled: () => {
              zh.onLocalHookSettled()
            },
            onLocalWaitEnded: hh => {
              zh.onLocalWaitEnded(hh)
            },
            now: () => performance.now()
          }),
          eh = new Lv({
            now: () => performance.now(),
            playerPosition: () => Jh.checkValid(kh) ? Jh.mC(kh) : null,
            play: (hh, bh, Bh, xh, Vh, Oh) => Jh.playSound(kh, hh, bh, 1, {
              AB: Bh,
              maxHearDist: xh,
              refDistance: Vh
            }, Oh)
          }),
          Mh = new Map;
        let Eh;
        return {
          plugins: {
            lavaParticles: (0, Ph.c)(kh, (() => !eh.listsLava))
          },
          onCreate: hh => {
            Jh = hh, Sh = new dv.SkyblockEntityFacing(hh, ah ? gh : null), Oh.portalTransit.resumeArrival(null !== Bh && void 0 !== Bh ? Bh : null), (null !== Bh && void 0 !== Bh ? Bh : Vh) === Vh && (Eh = Uh.i.subscribe("appManagerUpdated|menuStack", (hh => {
              const bh = (0, Nv.G)(hh);
              "inventory" === (null === bh || void 0 === bh ? void 0 : bh.menu) && "Workbench" === bh.opt && "cross_to_hub" === Oh.quests.getTrackedQuestId() && Jh.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [xh, Vh] of Object.entries(null !== (bh = Fh[null !== Bh && void 0 !== Bh ? Bh : ""]) && void 0 !== bh ? bh : {})) {
              var bh;
              Mh.set(xh, new av({
                hasChunk: (bh, Bh, xh) => hh.isBlockInLoadedChunk(bh, Bh, xh),
                Tm: (bh, Bh, xh) => hh.blockIdToBlockName(hh.getBlockId(bh, Bh, xh)),
                rW: (bh, Bh, xh, Vh) => {
                  hh.rW(bh, Bh, xh, Vh)
                },
                playParticles: bh => {
                  hh.playParticleEffect(bh)
                }
              }, Vh))
            }
            dh = (0, pv.e)((hh => (0, pb.f)(hh) ? (0, pb.e)(hh) : null)), Oh.resolveItemName = (bh, Bh) => {
              const xh = hh.getItemStat(kh, bh, "displayName");
              return xh && "object" === typeof xh && "translationKey" in xh ? Bh(xh.translationKey, (0, WV.t)(xh.params, lv.e.shown)) : "string" === typeof xh ? Bh(xh) : bh
            }, Oh.quests.notifications.onShown = hh => {
              "quest" === hh ? Jh.playSound(kh, "magicAccent1", 1, 1) : "skillLevel" === hh ? Jh.playSound(kh, "magicAccent1", 1, .6) : "landmark" === hh ? Jh.playSound(kh, "trumpetFlare", 1, .6) : "npcNote" === hh ? Jh.playSound(kh, "magicAccent2", .8, 1.1) : "started" === hh ? Jh.playSound(kh, (0, Wv.e)("bigDrumSwish"), 1, 1) : Jh.playSound(kh, (0, Wv.e)("rpgHandleSmallLeather"), 1, 1)
            }, Oh.forge.onPartSelected = () => {
              Jh.playSound(kh, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Oh.forge.onOpened = () => {
              ! function(hh) {
                hh.preloadSounds(Hv(4, !0).map((hh => hh.sound)))
              }(hh)
            }, Oh.forge.onForgeStarted = (bh, Bh, xh) => function(hh, bh, Bh, xh, Vh) {
              const kh = [],
                Oh = [],
                vh = Bh => {
                  const xh = hh.playSound(bh, Bh.AH ? (0, Wv.e)(Bh.sound) : Bh.sound, Bh.volume, Bh.rate);
                  xh && (Oh.push(xh), void 0 !== Bh.cutAfter && kh.push(setTimeout((() => {
                    xh.fade(xh.getVolume(), 0, 300)
                  }), Bh.cutAfter)))
                };
              for (const Zh of Hv(Bh, xh)) Vh ? kh.push(setTimeout((() => {
                vh(Zh)
              }), Math.max(0, Zh.beat - Zh.lead / Zh.rate))) : Zh.beat !== zB && "magicAccent2" !== Zh.sound && "trumpetFlare" !== Zh.sound || vh(Zh);
              return () => {
                for (const hh of kh) clearTimeout(hh);
                for (const hh of Oh) hh.fade(hh.getVolume(), 0, 120)
              }
            }(hh, kh, bh, Bh, xh), Oh.smuggler.onBought = () => {
              (0, iv.e)(Jh, kh)
            }, Oh.compass.register(new th(Oh.map, !0)), Oh.compass.register(new th(Oh.map, !1)), Oh.compass.register(new Xh(Oh.map)), Oh.compass.register(new Kh((() => Oh.quests.getSnapshot().compassTarget)));
            for (const Bh of ["enemy", "npc"]) Oh.compass.register(new fh(Oh.map, Bh, (bh => hh.checkValid(bh) ? hh.mC(bh) : void 0), (bh => hh.isAlive(bh))))
          },
          onAfterRender: (hh, bh) => {
            const Bh = Jh.checkValid(kh) ? Jh.mC(kh) : null;
            Oh.navigation.afterRender(Bh, performance.now(), bh), Oh.glowtide.afterRender(Bh, bh.cameraHeading), Oh.tideCharts.afterRender(Bh), jh.afterRender()
          },
          onClose: () => {
            var hh, bh, Bh, xh, Vh, kh, nh, Wh, Hh, th, fh, Xh, Kh, Yh, Qh;
            Eh && Uh.i.unsubscribe(Eh), null === (hh = dh) || void 0 === hh || hh(), eh.dispose(), null === (bh = Sh) || void 0 === bh || bh.dispose(), jh.dispose(), Oh.dispose(), null === (Bh = vh) || void 0 === Bh || Bh(), null === (xh = Zh) || void 0 === xh || xh(), null === (Vh = Rh) || void 0 === Vh || Vh(), null === (kh = oh) || void 0 === kh || kh(), null === (nh = Th) || void 0 === nh || nh(), null === (Wh = mh) || void 0 === Wh || Wh(), null === (Hh = undefined) || void 0 === Hh || Hh(), null === (th = wh) || void 0 === th || th(), null === (fh = lh) || void 0 === fh || fh(), null === (Xh = Ch) || void 0 === Xh || Xh(), null === (Kh = ih) || void 0 === Kh || Kh(), null === (Yh = undefined) || void 0 === Yh || Yh(), null === (Qh = Lh) || void 0 === Qh || Qh()
          },
          onPlayerChangeBlock: (hh, bh, xh, Vh, vh, Zh) => {
            if (hh === kh && "Air" === Zh) {
              const hh = Jh.getClientOption(kh, "creative");
              Oh.skills.predictBlock([bh, xh, Vh], vh, hh);
              const Zh = function(hh, bh) {
                  if ("hub" === bh || "farming_1" === bh || "mining_1" === bh) return !ch.has(hh) || "hub" !== bh && "mining_1" !== bh ? Object.hasOwn(qh, hh) ? qh[hh] : void 0 : sh
                }(vh, Bh),
                Rh = ("hub" === Bh || "mining_1" === Bh) && (Wh.Dc.some((hh => hh === vh)) || Object.hasOwn(Dh, vh) || "mining_1" === Bh && "Block of Coal" === vh);
              hh || void 0 === Zh && !Rh || Jh.rW(bh, xh, Vh, null !== Zh && void 0 !== Zh ? Zh : sh)
            }
          },
          onPlayerAttackEntity: (hh, bh) => {
            if (hh !== kh || "Player" !== Jh.getEntityType(bh)) return;
            const [Bh, xh, Vh] = Jh.mC(bh);
            Jh.burstParticlePreset("critical", [Bh, xh + 1, Vh], 10)
          },
          onChangeBlockFail: hh => {
            for (const {
                eh: bh
              }
              of hh) Oh.skills.rejectBlock(bh)
          },
          onReceivedMessageFromServer: (hh, bh) => {
            if ("skyblockGatedPortal" === hh) {
              var Bh;
              const [hh, xh] = bh;
              return void(null === (Bh = Mh.get(hh)) || void 0 === Bh || Bh.QW(xh))
            }
            if ("skyblockDailyReward" === hh) return void Oh.dailyReward.QW(bh);
            if ("skyblockMailbox" === hh) return void Oh.mailbox.QW(bh);
            if ("skyblockPortalTransit" === hh) return void Oh.portalTransit.QW(bh);
            if ("skyblockLava" === hh) return void eh.QW(bh);
            if ("skyblockForge" === hh) return void Oh.forge.QW(bh);
            if ("skyblockMagmaward" === hh) return void Oh.magmaward.QW(bh);
            if ("skyblockGlowtide" === hh) return void Oh.glowtide.QW(bh);
            if ("skyblockGlowMeter" === hh) return void Oh.glowMeter.QW(bh);
            if ("skyblockHushWait" === hh) return void Oh.hushWait.QW(bh);
            if ("skyblockPassage" === hh) {
              const hh = bh;
              return Oh.passage.QW(hh), Oh.reachLog.receivePassagePhase(hh.passagePhase), Ch ??= (0, Yh.o)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Oh.passage.show
              }), void Oh.keepersChair.receivePassage({
                keepersChairPassagePhase: hh.passagePhase,
                keepersChairPassageNextPhase: hh.passageNextPhase,
                keepersChairPassageTurnsInMs: hh.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === hh) {
              const hh = bh;
              return Oh.tideCharts.QW(hh), void(hh.tideCharts.length > 0 && (ih ??= (0, Yh.o)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Oh.tideCharts.show
              })))
            }
            if (hh === Gh.C) {
              var xh;
              const {
                hookId: hh,
                waiting: Bh
              } = bh;
              return void jh.hookWaiting(hh, null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.remainingMs) && void 0 !== xh ? xh : null)
            }
            if ("skyblockBiteTell" === hh) return void zh.receiveTell(bh);
            if ("skyblockSmuggler" === hh) return void Oh.smuggler.QW(bh);
            if ("skyblockKeepersChair" === hh) return Oh.keepersChair.QW(bh), void Oh.lampLight.setAtChair(Oh.keepersChair.isAtChair());
            if ("skyblockLampLight" === hh) {
              const hh = bh;
              var Vh;
              if (Oh.lampLight.QW(hh), hh.lampLightReleasing) lh ??= (0, Yh.o)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Oh.lampLight.setRelease(!1)
                }
              });
              else null === (Vh = lh) || void 0 === Vh || Vh(), lh = void 0;
              return
            }
            if ("skyblockRegulars" === hh) return void Oh.regulars.QW(bh);
            if ("skyblockHiddenWaters" === hh) return void Oh.hiddenWaters.QW(bh);
            if ("skyblockReachLog" === hh) return Oh.reachLog.QW(bh), void(wh ??= (0, Yh.o)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: tx
              },
              onClick: Oh.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === hh) {
              for (const [hh, Bh, xh, Vh] of bh) Jh.rW(hh, Bh, xh, Vh);
              return
            }
            if ("skyblockHud" === hh) Oh.receiveHud(bh);
            else if ("skyblockMap" === hh) Oh.map.QW(bh);
            else if (hh === yh.g) Oh.skills.QW(bh);
            else if (hh === Ih && "dialogue" === bh.kind) Oh.dialogue.QW(bh);
            else if (hh === Ih) Oh.quests.QW(bh);
            else if ("skyblockDungeons" === hh) Oh.dungeons.QW(bh);
            else if ("sbCollections" === hh) Oh.collections.QW(bh);
            else if ("skyblockQuestGraph" === hh) Oh.questGraph.QW(bh);
            else {
              if ("skyblockAutographs" !== hh) return;
              Oh.autographs.QW(bh)
            }
            if (!Zh && Oh.map.getSnapshot().enabled) {
              const hh = (0, Yh.o)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Oh.map.show
                }),
                bh = (0, rh.O)(Oh.map.show);
              Zh = () => {
                hh(), bh()
              }
            }!Rh && Oh.skills.getSnapshot().enabled && (Rh = (0, Yh.o)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Oh.skills.show
            })), !mh && Oh.collections.getSnapshot().enabled && (mh = (0, Yh.o)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Oh.collections.show
            })), !oh && Oh.quests.getSnapshot().enabled && (oh = (0, Yh.o)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Oh.quests.show
            })), !Lh && Oh.autographs.getSnapshot().enabled && (Lh = (0, Yh.o)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Oh.autographs.show
            }));
            const kh = Oh.dungeons.getSnapshot().enabled;
            var nh;
            (Rh || oh || kh) && Hh !== kh && (Hh = kh, null === (nh = Th) || void 0 === nh || nh(), Th = (0, Yh.o)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: gv
              },
              disabled: !kh,
              panel: !0,
              onClick: Oh.dungeons.show
            }));
            vh || (vh = (0, rh.U)((0, Qh.createElement)(nv, {
              controller: Oh
            }), {
              content: (0, Qh.createElement)(ov, {
                controller: Oh
              }),
              onClose: Oh.close
            }))
          },
          pW: () => {
            var hh;
            for (const bh of Mh.values()) bh.pW();
            eh.pW(), null === (hh = Sh) || void 0 === hh || hh.pW(), Oh.skills.pW(), Oh.quests.pW(), Oh.dailyReward.pW(), Oh.mailbox.pW(), Oh.map.pW()
          }
        }
      }
  },
  66642: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => Vh
    });
    var xh = Bh(133);
    const Vh = (0, xh.jb)([0, 0, -1]),
      kh = [{
        name: "S",
        bearing: (0, xh.jb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, xh.jb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Vh
      }, {
        name: "W",
        bearing: (0, xh.jb)([1, 0, 0])
      }]
  },
  66198: (hh, bh, Bh) => {
    function xh(hh, bh, Bh) {
      const xh = new Set,
        Vh = new ResizeObserver(Bh),
        kh = () => {
          const bh = new Set(document.querySelectorAll(hh));
          let kh = !1;
          for (const hh of xh) bh.has(hh) || (Vh.unobserve(hh), xh.delete(hh), kh = !0);
          for (const hh of bh) xh.has(hh) || (Vh.observe(hh), Oh.observe(hh, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), xh.add(hh));
          kh && Bh()
        },
        Oh = new MutationObserver((bh => {
          bh.some((hh => "attributes" === hh.type)) && Bh(), bh.some((bh => function(hh, bh, Bh) {
            if ("childList" !== hh.type) return !1;
            for (const xh of hh.addedNodes)
              if (xh instanceof Element && (xh.matches(bh) || xh.querySelector(bh))) return !0;
            for (const xh of hh.removedNodes)
              if (xh instanceof Element)
                for (const hh of Bh)
                  if (xh.contains(hh)) return !0;
            return !1
          }(bh, hh, xh))) && kh()
        }));
      Oh.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const vh of bh) Vh.observe(vh);
      return window.addEventListener("resize", Bh), kh(), Bh(), () => {
        Vh.disconnect(), Oh.disconnect(), window.removeEventListener("resize", Bh)
      }
    }
    Bh.d(bh, {
      e: () => xh
    })
  },
  66646: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      d: () => kh,
      h: () => Oh
    });
    var xh = Bh(66642);

    function Vh(hh, bh, Bh) {
      return [100 * (Bh.mapMaxX - hh) / (Bh.mapMaxX - Bh.mapMinX), 100 * (bh - Bh.mapMinZ) / (Bh.mapMaxZ - Bh.mapMinZ)]
    }

    function kh(hh) {
      return xh.e - hh
    }

    function Oh(hh) {
      let {
        left: bh,
        top: Bh,
        rotation: xh
      } = hh;
      return `rotate(${xh}rad) translate(-${bh}%, -${Bh}%)`
    }
  },
  13667: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Zh
    });
    var xh = Bh(19),
      Vh = Bh(1748),
      kh = Bh(87);
    const Oh = {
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

    function vh() {
      return (0, kh.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Zh = new class {
      constructor(hh) {
        this.deps = hh, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(hh, bh) {
        var Bh;
        if (!this.deps.enabled()) return;
        const xh = Oh[hh],
          Vh = null !== bh && void 0 !== bh ? bh : xh.pattern;
        if (null === Vh) return void console.warn("No vibration pattern for", hh);
        const kh = this.deps.now();
        kh - this.lastAnyAt < 40 && xh.priority < this.playingPriority || kh - (null !== (Bh = this.lastAt.get(hh)) && void 0 !== Bh ? Bh : -1 / 0) < xh.minGapMs || kh < this.playingUntil && xh.priority < this.playingPriority || (this.lastAt.set(hh, kh), this.lastAnyAt = kh, this.playingUntil = kh + Vh.reduce(((hh, bh) => hh + bh), 0), this.playingPriority = xh.priority, this.deps.vibrate(Vh))
      }
    }({
      vibrate: hh => {
        navigator.vibrate([...hh])
      },
      now: () => performance.now(),
      enabled: () => vh() && xh.d.get("isTouchScreen") && xh.d.get("clientEscMenuOptions").vibration && !(0, Vh.e)()
    })
  },
  66204: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Hh
    });
    var xh = Bh(889),
      Vh = Bh(54794);
    const kh = 1.2,
      Oh = {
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
        CR: .5,
        iBh: !1
      },
      vh = {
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
        CR: .5,
        iBh: !1
      },
      Zh = {
        physicsBodyDimensions: {
          width: xh.l.cH,
          height: xh.l.DH
        },
        hitBoxDimensions: {
          width: xh.l.cH + .4,
          height: xh.l.DH + .6
        },
        eyeHeight: xh.l.DH * xh.l.playerEyeToHeightRatio,
        rideHeight: xh.l.DH - .3,
        CR: .5,
        iBh: !1
      },
      Rh = {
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
        CR: .5,
        iBh: !1
      },
      nh = {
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
        CR: .5,
        iBh: !1
      },
      oh = {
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
        CR: .5,
        iBh: !1
      },
      Wh = {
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
        CR: .5,
        iBh: !1
      },
      Th = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: xh.l.cH,
            height: xh.l.DH
          },
          hitBoxDimensions: {
            width: xh.l.cH + .4,
            height: xh.l.DH + .6
          },
          eyeHeight: xh.l.DH * xh.l.playerEyeToHeightRatio,
          rideHeight: xh.l.DH - .1,
          CR: Vh.b.CR,
          iBh: !0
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        Camel: {
          modelScale: kh,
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        "Cave Golem": Oh,
        "Draugr Zombie": {
          ...Zh,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Zh,
        "Frost Golem": Oh,
        "Frost Zombie": {
          ...Zh,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Zh,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: xh.l.cH,
            height: xh.l.DH
          },
          hitBoxDimensions: {
            width: xh.l.cH + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          CR: .5,
          iBh: !1
        },
        Wolf: Rh,
        Bear: nh,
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
          CR: .5,
          iBh: !1
        },
        Stag: oh,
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
          CR: .5,
          iBh: !1
        },
        Gorilla: Wh,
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
          CR: .5,
          iBh: !1
        },
        "Draugr Huntress": Zh,
        "Magma Golem": Oh,
        "Spirit Golem": Oh,
        "Spirit Wolf": Rh,
        "Spirit Bear": nh,
        "Spirit Stag": oh,
        "Spirit Gorilla": Wh,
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: xh.l.cH,
            height: xh.l.DH
          },
          hitBoxDimensions: {
            width: xh.l.cH + .4,
            height: xh.l.DH + .6
          },
          eyeHeight: xh.l.DH * xh.l.playerEyeToHeightRatio,
          rideHeight: xh.l.DH - .1,
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: xh.l.cH,
            height: xh.l.DH
          },
          hitBoxDimensions: {
            width: xh.l.cH + .4,
            height: xh.l.DH + .6
          },
          eyeHeight: xh.l.DH * xh.l.playerEyeToHeightRatio,
          rideHeight: xh.l.DH - .1,
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        Zombie: {
          ...Zh,
          defaultPose: "zombie"
        },
        Skeleton: Zh,
        Mummy: {
          ...Zh,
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        "Iron Guardian": vh,
        "Gold Guardian": vh,
        "Diamond Guardian": vh,
        "Moonstone Guardian": vh,
        "Iron Goofy Golem": vh,
        "Gold Goofy Golem": vh,
        "Diamond Goofy Golem": vh,
        "Moonstone Goofy Golem": vh,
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
          CR: .5,
          iBh: !1
        }
      };

    function Hh(hh) {
      return Th[hh]
    }
  },
  10438: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
  13974: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      g: () => xh
    });
    const xh = "skyblockSkills",
      Vh = "skills_test_gym"
  },
  66686: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66693: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66700: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66706: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66708: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66714: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66722: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66731: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66739: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAAoCAYAAADzL6qcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJXSURBVEiJ7Zaxa9RwFMc/v+R+l7ur7bVFcapS6SCWahH8A8TdDl26OYmTo4IoFqRdKv4FQsHNxcEOboK7IJXSOlgUXMQeXC/XXi7Jr0kcjuQuye/SAzfpd0reL+/zXvL75b0nyGhlfTHK2mLJioFyQ94+3RbZtcRQBABwbJ87Vx4xNTXNh/3VxB5DjdMgygs4Kbe5NX2fdqvF4WEzlWHsaxRlASAtE79RSe4//njZD+KGyEoPUcpGlxe60D6XgtXqZbadzeQ65eOGAIjl5wuRtMwEohpVpGUWZqkLWKrVZS9FyyyE/P7exr7c7d0IiA5AGB2uli8CYMSpxd+jSO19D3UUoo7C3FpJ61Ggk+OBwOP9vTp110bVSCDlBdTqZeSYieoEqE5A948iCqE2KWGUV1NegBjvULcmmPk1CYMn4wDUZNAD3Rx7AMAX81Xu/MQq+RMAnL80lluTFRPHVhi23QLg9vjaKG+Zk9NSvHuxI4z11SfCc11ctzuys/IC5nZ9mDjuZw3wufkamvnjP0zSMvk2BzSqSKtnMwC2NvbEIER5QRJNWiaO7Wth0jKTMpIrUEtrs1FV1HFsn9qMn2yA8oIUeGtjL+d7pjP9fxp6zOM2pVNh748Vt+B4YBimLCxVs5fWZpMZIAsZrAg6pUBVUR/6YNxAs5nHyhX/efPeUBi1/uVu8Ca1pO0iYVQ4KmGI/B5pQbs7X9n5tK+FrDxc1tq1oPmFG4UZjQwyhGDh+uK/gbadTe2wdZq0B1J5QeGI041s3j/7mfLV/iJ3H1+LhvU43e8B8Bdv7+UydFCMOgAAAABJRU5ErkJggg=="
  },
  66746: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66753: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANIAAACkCAYAAADi4nCeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABPNSURBVHic7Z17cFzVfce/eqx2F0n7kG29pbWE5aeMhI2NDYN52AHMw47p8GhCafOAlAQ6UCYNzCQzmWlnknYamg5M2kwh6VCY8kji4kChHggNNDxsI1lILrZstF49d9e19yHJe9eyVv1jdVf37t59n5XWu9/PzI7u3ufZq/O9v9/5nd85twRkUfjrH//DXC7P/4MnHy/J5flJYkqXugCEFALlS10Akh9kYzFpDYGivwGLRa5du3ygmAVF124RKAYRFTsUEiECoJAIEQCFRIgAKCRCBEAhESKAog1XLibFGLUrtlA4LRIhAqCQCBEAhUSIACikHFOM7aNihEIiRAAUEiECoJAIEQCFRIgAOLAvBzDAUHzQIhEiAAqJEAFQSIQIgG2kDGE7iCihRcoAiohEQyERIgAKieSEYrPaFBIhAqCQCBFAUQ0HFkWxuS2iKcRh6LRIhAiAQiJEABRSmtCtI1pQSIQIgEIiRAAUEiECoJAIEQCFRIgAKCRCBEAhESIACokQAVBIhAiAQiJEABQSIQKgkAgRAIVEiAAoJEIEQCERIgAKiRABUEiECIBCIkQAFBIhAqCQCBEAhUSIACgkQgRAIREiAAqJEAFQSIQIgEIiRAAUEiECoJAIEQCFRIgAKCRCBFC+1AUQDV+7QpYCWiRCBJCSReJTnpDE0CIRIoCCayPlK3qDAT6fF0FJQunJ9wEA1VftWepiEUFQSDlgS9VhvDPWAZ/Xix3Lh/DJ1HqYLRYY9AYY9Ab4OnbAbLYsdTGJQEpS2YltpPRon30fq1tr8PZYJ3w+L/SGsIBkpKCk+k6y4wdPPp5SPc4lEYtEsYjlrC8AADCbLZCC0lIXh+QYBhtywDKzEe+MdSx1McgiQiHlgLO+AO5dPxp3u0EfDjyQwoHBhhwhu3bxkF2+NWvX480D+yPrOzd2LULptLG1tedNWS41KKQcILt2ZnP4u2yBoiN1uYrcRQtCSTriGOjvS/uYYoVCygGHp7bgzhtn8X7PwjqtoIMUlFDf0KiqqAP9fRi0HMVqbze2vtiJQ/cPCKnInx/9AMu+3oKBHqDpWSt67zqK+0s+Uu3zy7nt2NC9NRKqh0JMJDEUUo7YceXzeL/nIdW66JC33hAbAu/c2AX0h5ffePoN1GJlRtePFt+K2jqc6XEBAHp/0Yu2tnbsKTms2ue9YBPq6uoZZcyAnAjJ7fGovtdarVmfJ51zRF8/23JEk6jfQu5G+K8P79eskGazBUFJghSU4HI58enhT2Iqvfx9oCe8PNDfh+lTh9B+uRm2yuU4dH5ZwvIN9PfFnLOurh51dfWR80Kf2m+Vr69VPrJAToQkqsJmeh5R188WrU5XvcEAs8UKo9EIAHBOjMds93vDET1lhV3dtBybOuvgsku4fc8+OOxDkf2DUnoWZPOWq3H8s8Mp7ImYctDV0yZnrp2WVciXCr4YODyXA5hIul+0CIKSBJPFEhGTFoFA4oggWXyE9iO5PR64PR6UV1bDPTqMuW+fhXt0GG+f/He4R4eX9GkWz93LFT6vBy22toT7xIusYT4QIX+iOfJJOEggJ8KKhv1c6VOeTWqQsnI2NrfC3d+H3Xd8Ga+8/FJ4+69OwzC1AqvQDf/UNExVlXHFJMLvjhaL7slJzPy4Go3Nreg++BR+VX2narupqlL1vba5VfO8mVhSLXdLdtsM9WG3bvOWqzW3I45bGClPfX1EZLnK2ZOjjEFJYoJtCqTt2in7KEwmM/x+HwDAPTqMzo1dKC0twaOhN1GtAwbfDGG1pRRj03M4sumvVP8QKSjh1OCJ8LHjDiADISmfyGvWrkfjwXsBAN53/waWnd/Hi7/YhvsPfwwcBva0lQP23wIAfji4POZc11y/C+7RYdW64e4b0Xr0vaxcUtmiGPQGuF1OVaQunluXjGzEozcY8NmRP6CioiJmW0VFhaq/K5KtPr9uoL8PO790K1zO5C5rsZFRG0m2HrX1DXArbqpcSbbUhj3GtVb5L7DW/veYvKBt/AZLQhhHZmNzDHpD5Lp72spxwH4Rbzz9Bl5tKwfe/DgsoHnk5c21HtzX24yysjLMzs4iFApFolOrVq+BQW8IR76GegCTOaNyRZdPWUH1CYQQlCTNsLiSTMLTjpPHIssVFRX425JXNfdT9nfJ1khZnoH+PoyNDqP7yqvSLkMhk1WwwWg0YthxGttO/DyybgYA2mJP21RZAlRqR40HvaGYdamEvusbGvHPI35848CDkevumRdQZFkDk05dDp1Oh3/9l2dx1bbrVOsNJjOcY6PQdviSU1paoumC+XwevDJVjt0ax8hRuERiSdci2Qf7E4on3vlla6QUkslsht9nSuv6xUBSIZksFow4TgMAOtasw5sH9qvaM9fdcBN2X3g+q0LsaSvHgYNPqdZ9qGjPnFKWZ75dc/PEy5gB8A2FpVGeL10Mej0+/P07WLV6jWp9fVMzPhvox9TkJKqqq3FF58Y0zxtb6a3WGrR8sB96RRtJbh+ZzVYMOHqFt0tSFVE0WtZxctIvoESFRUo1Tv6nGo1GdG7siliL8sozqKmuwtO1j+Iv3c9kVZDoyl85+gamZzRcwUmgUleCnRmIJVPqm5ox5fdjmSU7N0/JyJU70Sn9X+S7sn2Ur4172f0tL9ctdVHyjqxroyQFsK57G3AwOyFFs7O5TOj50kWv12PK70eVSawbIz/hW3rfjQmwBCUJEKfVtPje3D0p7aeV6UDSEJLeYIDVvAwODKnWm81WhEKFN7i2Y/VanBw8DvfoQn9KJhZJ2dZRDpnIhzSbaPG0rU7PbSULJBWS1VqDTw99DAA4eeI4Wm0LSZST86HnhuWx4eRCoGP12sjyQH8ffN7YoRDx0BsMCIXmYtpI11x3fcKUnmBQgq2tPZICFO/cyuVEWRDxkEWUVDx59ozMh/kZtEjJIikrlJILwaDo8iw5Pq8XhvnkTiXpuDRyX5ter9e8d4mE5HZOwNbWnjBqpzw+lZSieChFFJqbQ2lJSWRZZm5+WV53rL8Pd+y9K6HQi5GM2ki1VqsqPF1aWoK3bn5Jtc/ug1/NvnSLjMlkwuuvvYSHHnki63NpuW7OiXH8x8UqzbB3NOmEuNNNWo1GKRzlcjwoolgyzrVT9u047EOqTyg0FyOsfKWsrAwzMzOYnZ3Fnz70KDo3b49YA5PFovpkS31DIzZ8cURAqcUjW6PoZZIaCS2S7KJoPV31BgP0QQlNtSvgsE+qtvl8HlitNeJLKxBZQDqdDqWl4eeJz+eFqaoSbqcTHWvWqtylgf4+XGvywZfC1GUDr/0UzSss8Nl2RNbpDQY4J8Zx3Q03xQydUO6TiYuWLRRO9iR17VatXqPpr1/KkxxWVwAvXeHAfb3NkXVlZWV4+YXn8GcPPoKB/j6Vu+RyOTE21IvRpho04338wZ84emeb/6u8b1JwIfkzniuWaq5dvONEiFAWlfy3RON7o3kE476WrK9VSCQV0qUqlmREpwlhPrvh357/GQKBgMoK19XVo3vbrXC4XXD4k4euB/oR3s+mjq75fF7UNzQmPFYWWbr5dH6vV0g0LwYNY0URxZJQSGPuM0lPcPSVn6BpmfoJfRFA8iOXnunpaTy2+0rNbWOH9sO6dV/ku3KodjI6N3bFjCVK14Jn8gATFc0j6ZN1ZoN16z7UhT7U3HZ65QNY+e4L2V4iZ5hMJvz0rV786NvbY7adv/ymrM6dSAjJsrsDgUDSvqRUCEoS7IP9WZ2DpIaQhLVzvgBe71kIAOr1BnzlmjzryYtCbifd+T9W/PK9hf4wrbLLoX5RQ+W12khSUMJVVT0w6nU47NwCW1t73ONlIabqvmWasCq36+QxXxyPFJ9yZU+xHI1yezxpVZoasxF7Ny3MI7C9azneHu5A8LmnsHIRk0vT5VP3LH7zd3vwUZ9yQN95AEbN/dO9L+kQlCT8/IMRfGt3C25tGkBPoCGuVZKFmK37pgyAaKE1scp77x7E+g1MJYpGWC2vMS9UvhOnz+DWlchrEU1eCI+U/dHpM6qyyyitUHQHdKYkcunMZgtaOq7GeWkYZ30BSOWByExDicikM/Z7c/fgwoULkanB0qG5pRVHe49wYF8UCWu6Vh9RNJ5D+6FVxXqOuNC07EY8EHov2zIKZfICsLc3nC9YWTmDp372Ee7eGutG6eDCTMcNESskwhLVNzTG7ZcDgFbbSvT6LMAU0DIfQ8/VZI22jg0ZiVB+GGhNwVzMpGQyEk2t1X3vE5GMZv/UNHQVOuzc+SVUvfow4NUeLbtUyCKSO2J1Oh1MJhNeO6R2n665flfciVCyJXrCEyVaFiufuh+U45EkSYrMbU5SEFI8l0Z+UjvsQ3ig6zx6Qtvh9njQ2NyKqlcfzmiU6mIgiygUCmF2dhY6nQ4WiwWhUHi4u98fO/rT5XLi6Mdv457usOVSZixg3mrcfc9D+O9/3IWPJrtwrcmnuR+SuGL5GrJWToCi1+vxe7cPd7fmj8DzAc1cu3TcGFtbO17ou0x1XL6KSEYpolAoFBFRPOrq6tHUfiVGz3jhs+1AeWW16lNVswJvvbMfgQ3fwe179mH0TOZCSNfd+vTwJ7CtbMdlX/wu5lN27D9xw817My6LEnlSFL3egG1miiiahDXeYR/Clk2bcbjn07j7eDznVFPoNtWuEF/KHCELSAoG8Rff/T6mgxcxMT4SMy0XIm4N0AngqUe/mXDu7867Hwu3haK2OSfGI2FtkRnUR1/9CTZdVae5zfXuc8Kuk09uZr6RdfZ3UJIiHYiXKqHZWYyMjWNifASYb+tN+f2Y8vvR0tCA2vrwp6XVllL0zjkxjq0vduJ3utcj6+QUoXQElG/31eVy4uCIC7fv2ZfC3sVFUiHJVkmOXCkjWHLl8HkXdzpgkZw/fx7PPLwFwQsLnbKr1q6Dc3wMzvExYH6wnds5AbfLmdI5a+sa8Osf/hq1PSsjqUI+nzfyRA+F5sLZ8xofzA/fgGL+u0QBisWkrq4e28wGjkfSIGWLpJyLWqtyXKpcdtllePiZj2LWr1q7Dsiwn6a0tASrRq5A58auyGyl0fcpKEmqj3KubXmd2zUB58Q4Tp44rjp22HEatfUNWVmrU4MnVBYzmoH+Ptja2mM+JpOZ70/SIOWowKUumESUly/chlPHP8cj15bg7bPaw+tTIRSaw65bbtN8coetuNqCyxkGcYdXBCVUK75fd0N2eYB2ux1f+/PH4PGciztuzNbWjkAgAElSv/nC7/ehtj615N1iQmh4LVkyZiIO2C9C961Xku6XqyHsp45/jj/+yv3YsmkzeuxD2LKpHfrScEzh5OBx7LrltpQTSYNBCUajMebJbdCHU26GHadjMsmVIhro71O1Q8KW5zaEAKy4XH0tOdDTc0j7zRbd9zyBt0q+CUTdO+fEOIKSFDfUnih9iBPrx5KSkBz2IZUbEa8yLTvweNwpi+MhC0iXYiRLHsKeC0HJlQvzr1x5oOs8XjluVVmXdFKFlFZcbk/WpjgUwzkxDrfLiRZb4ldfGgzhNCLlkA/liw7Gfrsfu+/4smpeja/NR1vNFiskKRAjJqWF1BKUJEmorUv/BWeFTMo1XlnJ4z2ZM+0/SqfxGi3qbJmZmcEf/cmDOPbZUVXF6NzYhRf6+qDXpx+qlqRAjEWKNx4p2q0bmH81zojDDswP2EuEH7HbHfahpJE12aUzGo2wWmtifqNSRFqCoYjULGnP6QH7RRxsuC+mv2WxUUbsYrZlMOWY3+uF1VqjKZzot01Ev6kCAE4Ofp51mzQd8Sd6MGkJxixgIphCI+N+pBZbWySSsxS8dfNLqk8iDtgvYu+6f8Le3pWYnp6G+esLE/aXlpbGnZ8v29lQ492b6Gid/NRXDo/w+bxJ3TpRpGrl5bZbqu5pMZGxRZJdj6UQkjLaFK8SHLBfhHvfs+Ev3cDNkg89667A5LZxbPYOY9kj3wUUmRjbr94e+U25QrY+WqFwLfIt5w6c0y4uWbl2bo8HLbbwaFKP51xCy7D74FdjInM6AKdPutCJ6bSvncpT9KzbheCFIE4d/xw7dt2C7TtuwqTPi+raBddkzH0GTbUrUFpaonm+6PZgusMpspm3YbGprW+ILEtSAPLrA/JR0PlGRkKSK7H8ruFkM+Ng3hXTehnIdzrq0n7K+b1emCwWeDznIpU/WsQ6AFfMC6WxuRUXp8PjqozlZZHlhd+TeMxVJsj3aM3a9ZfMU9wdZwh5Pmak5xsZW6SlrhzyPzaf/8HJrGZ0fxHmLWAoNAefz7Nkv02rXFZrjZAJWQqV/B7vUABEJ56eOP6/2GDz4YwUfjNgvlRMpehtbe3weM5FIoyyoPPdNV1KilJIqbyfViSyWGxt7Wg0jeKYoxkbbCdyft10iTfRinLWolz0H+Xrq1rSIeYHJJvXmqSPshFvNBrhOPYbDHxRohrHVcwUgpCK0iItNtGNeNuGu2DbkD9uHckeCmkJoIAKj4wzGwghC1BIhAiAQiJEABQSIQLIKOzIEDkRSSGEv2mRCBFAzp8EtF4kGYVgkZbkB1BcREkhCImuHSECoJAIEcAlYVLpChY2heDaMdeOZEUhiEAEvAm0eFlBIYVhG4kQAfBpkiXFbs1okcKwjURUUBiZQdeOEAFQSIQIgEIiRAAUEiECYMNSAJdy5I7BBTHwJuYZiy1KCkkMdO0IEQCFRIgAKCRCBEAhESIANjQvEXIVhGCwQQy0SIQIgEIiRAAUEiECoJAIEQCFRIgAKCRCBEAhEUIIIYQQQgghhBBCCClA/h8iACLPl06QjQAAAABJRU5ErkJggg=="
  },
  66756: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66760: hh => {
    hh.exports = "data:image/png;base64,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"
  },
  66762: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANIAAACkCAYAAADi4nCeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABxISURBVHic7Z17dBvVnce/dizPyLE18kuS7diynNhOiR0HmgfPAuUZaMOrlLa82t0e2u5hu7Slu2R36bLt6fIop3BaTvfAdhealrMQehYaSGlTHm0ohJCnY4ckdogsO4klP2I9bGvGcuz9YzSTkTSS9Rg9LP0+5+h4HnfuXCX3q9+9v/u79xaByAg/euyp+XTm//BD3ylKZ/5EbIqzXQCCyAdKsl0AIjdIxWKSNQQK/h8gU6S7aZcLFLKgyCJlgAc3/1tGRDQyMZFQelNlZdrKUmiQkDIAxxnTkq9SONU1JhjK9BhyDMT1rCAIIeckqtQgIWUAXuDBMmxKeQgzYsX3TE0DAJhSBtU1Jhw5uBcMw2B+RkBr+8qE3tPfd1TMWxDALS2T8yUSh4SUJQ6N9SWUvt1gRVNTM/668135mmeMxYq2dlk8Q46BhKxfa9tKQCEoInlISFlCX1GOtdNHzp2zOvj5AKb5AM54pkPS8jOzGG+ow+DOd+XKH3Jf4IEUmpCtbSvR29ONuTo9Oqpb436uuKhgfQsRkJCySBWnl4/LWB0QPJ/mDSHpDvU5EVBYkHBSbTYCAMMw0FVXob/vKJqamsELfNr6dvkICSkHsBdfDKb4nBjq8U7KeTIsC4/HHXFd4KMLpJRl0GpwoHcwaN24xN6pdPEXmiuchJQlAsIMyip0AABrfQtO7/oFylgd9KwOYFL7b5FEpGapWEa8F01M1cYymPSWlN5fiFCIUAZQq7SzMzMh58vMBlRxevQ7xvDa7jHM2r6S0jtjNfcYNvJea9tKTPWcSumdhQwJKQMIPB9xraahDh8eGsKf99qxa7gbCPaFTkyUYMujLrzx0s8wXnVDwu+K1qRbCI/HjSmFJ1GyXER8kJDSTKzQoNVtFrClYjPujMeP5Zf/HZaUW3H3Q2ZU1neqClANhmXBCzx4gY/apIsnj2KFM4Nh2bjfT5CQcoYqTo+Jgy+go7MLVQ2daLLa4HG7F2ziKftD0icZWIZFW3kTEGyKDjkGYDJb4PG4446WKGRISDlEtVGMLmiy2gAAnNEI78H/XvA5LdzfAMCyLPRMCSrd76DR2owRlxMA0GhtJjEtAAkpB5jy+jDXchf0TAl0w3+AyWyBxb8TlRM7QsaaMkUVp0el+x2YzBawDBtinQh1SEg5gt8/jf7BcTx9nIFw9EWcdHnw8N6zWStPFadHPf8eLPwHsoi0snz5SEENmmWKeOYeHRrrQ01DHQBg7NQw9BXlWGqogHt0HMbaagAIOa72laKpqRku53BIPok6BaSIBeUzHo8byxqtMHBGnBpygOd57Bk4iOVdqwAA8/PzCAgzmPZNRrjtV9e0qb6HBmSJlAgXUazg1LFT50Th903C75sUg1MrxeBUHYAp5ykIgoDqdvXwIIHnYTAa4XVHNrvUwnyiCc/jcYPneVQYxHCGdbY1OL73GFqD7z3mdaq+X/p+0QRVKJCQ0oxWwan9fUcxOGBXjbfzut2qg6zxWiuOM8LlcsJg4ACIwmMZFh2dXSHBrBSkGh0SUgbQIjg1WsCqRKpjPmazBbzAw+fzgGXEcamKCg41tSaMwJdS3oUACSkJbvtB57yOWSKfB4SzKKqYwujh2M+lIzjV5XKic/Ua6PVlcAycSCqdJJoKAwef1yOfez1uNDY1Y3TvbqA65aLmNSSkJCjjdJj2BGC2S02dIswEyjDv4YEww5HO4FSJQccAOKMRjdbmqGkarc1R3dcsw8Ln88jWCAC8HjcMnBGCwKPWZNaknPkMub+TQBLRTGBO/gBAIPhXidLLNTc/B/5tH/SsDv/yoQ6v7R7DQ4ct+Ob7PPzCLAbeHk24LGazBcf7j8HjduPeS36Ae697BEOOgZBP/7GjuPe6R8BxRvQcOqiaj1pUhCDwMaddEOcgISXJjIpo1FAGp77T9wEAoN8xhsuYUWx51IULJ3sxPzsLPVMCy2XJLUBiCHra/JNngcko5QpeN5vjmyKhDH6VZuAmQiEsP6aEhJQBpOBUXWkpzszwaLXW4N2xEtz9kBl/mRRFcMbjx+SuyWwXFZCael4POM6IwcEBjOn92S5SzkN9pDQz5fVhynobasom4JsfxYpb6qFnSvD4NeXod4zh+vOLAIhNKic/BWuC+btcTnR0rYHX7caPt94NAAj3hLMsi3/9n6+AMzphbW6J6ZSQ4DijHM3g8U2Ss2EBSEgZYMQ5LDaTTEtQxelhL74Y0AMVKwHlMOeKK0X3d6J43W4YjEYMdov9H6/Xg03tU2gyc9hycKl8bUVre9z9HV7gUVNrhjvBRSeVRGve5WPUAwkpRUp1xXDZxPoyXhRfvykabGlJwkIymy1wuZxwuZxoUnjtdrmc2DUBNFnP9YlcLid6Dh2Mq590zpPnBcozHzi72CAhJYGu1o8JSJVrHmODU/jbjU8BqwCHPXaz6aTLC9MasSJfsb4drSuWw+vzYdtb+9Ab5/Jy4bNgOaNoZZROAemacn2GeB0NEizDgmEYUA9pYUhICfKjx56ab6yxodikaJ3EEJDfN4l+nAZYwH9qEmi+BB8P7gcAvD+4H37fJPQV5QCApV3XoNpXCnNTXUhwqjKodGzUlVAk9kKLnSAYfnTpZ64EgJD3StcHB2ku0kKQkJJgyGGPO21IMCcDQADAVIQEs/p9k/LfMQDHeh2oaajDlNeHVqYePO/Hu9tfwAWX3gy9Xp/wdAa1OLxwJLF8z1CuKHwnDh0+gPYYz+2sphWHQELKHgsGs4714gJrDfRzA7DVAsCFmJkRoNdr31+RVlp9pL0VDzsGwbL6cxas2iIHvw467HiivQ2PHnwZ/Mwsbmv4jOZlWayQkLJIvMGsAGA216W1LAzDwGLgsGx8J/wTAfiGz7k9fEGh671+AG1Y3WbBoT71aRWFCgkpB0hHMGuyLDNHiliCxBMdElKWiBXM6gcwzl0DlmVR434z20UFAPiFWUxXXpTtYuQsFCKUJcKnbMN6E+ast0LPlEDPlKDa8ycsdb0OBCtxv3A6Y2XzC7O4tuwO1IxegNd2j+HWyq8CGsx5ymfIImWJmoY6fNjdC35mFjNrD6JOqIAg8OBZ0Q3NGkOtUUCYEb1+GeIvxw7hpVPv4dePuXDP5idx84Ya6D17ABT2lPJokEXKIlIwa0CYAcOwYIJubTY44Dpm3AgA0DMlaGFEN7O0RkO8JLM9i54pgdvUg4ZyHvdsNqOlclYsV2kJnuEDaG+uxe3XdiaUZ75DFilHEBRRCUKw8vPBptShPid8XQHUC8FJd1HWaFAj0VWG/MIs7LsZnO7Tofm8FWBrBrC6TRSxntWB53kcPDYMPx9AF1Yl+C3zFxJSDhCYmQFTwcqWCAB4nocg8EGr9HzEM+nsrwizAQTmizEzO4dWa43oVWRZ1G8wYjC44uo0HwBK01aERQcJKUcQBF62RB6PO8IqZROLfyfgB/TTJfhUKQCUiONeqcXo5hUkpBwgIJyzSDwvTu82mS2yVZoyZs7trGdKsPKSWay8ZA7AbMbeu9jJu3kh6UarKdThK62WlIrtJB1TCl1pKQIzM9CVlkLHiNdrJhnVlVYRnB7hPPERui7aFPV9sdIog1NDYu2CzM3PY0oQMDUjhFwf8XkzEmu3GOYvkUXKAlZbC/r7jmLqjLhDnhgYJDXheHlOUiD4EQQBNe0rMTg4gLb2T4Xk9dYff4+1zAja6o3wxHin1+NGF8eAc+yEx/oZeDxumMwWcMZKMCwrB60+w0ebEbUEKC0LvVRdFiVt4UFCygIO+wlcfV1iu/FJ0zSU0zUYlsXV192A3leexrLahV3cvmkBvmkBHVe0AAD8fj943g+GZcHkQF9sMUNCyhILTQCMB4Hn4bCfQMftD+CtP/4erTHSihHeAjo6uzR5NxEKDcjmCSazBevK9+D6ht6oaRgmg6ERBQZZpDxi3EOTwrMFWaQ8QYp0eOtUrAYekS7IIuUJLMPiY2E9OI521csGZJHyCNqaMnuQkAhCA0hIBKEBJKQ8oPeVp8E5dsZM0993FGuZEfj2bstYuQoJElIBcXJUfaMxInVISHlAx+0PYK9gipmmtW0lHIwVFWujB7YSybNo3N/p2LhqMUQVx8tCmzWDIhvSClmkPGBubh7DpwazXYyChoSUJ1SN/zHbRShoSEh5QHFxEebb7464zgs8OnQfYF35nqyUq5BYNH2kdJAvGwbPzc3j77/9EP7r2acj7o27/ag2Atc39KK/r6D/u9MKWaQ8oLi4CD//2WMR11mGxcHJVZjmZykyPM3E9ROVL7/c+Uy0ODuz2YIDHhaYBEJ3rI2knhsCAHz50tfxv3/9PE57GuVrpz2N2hc6jyBbnwdIU809VvX9ijjOKEc2nNzbFzGWZLLUoaf7AFwucVH/A323QuB5cEY3XC4dOKMRAh97179Ch4SUIay2Fmzf9qp4LDiwrNaI971c7GfC0jEMA0OwMktLd42OuGCNswwnR92or+FwOLjIoyDwMHBGuFzOiP1leYEX95BleYoqjwMSUpqQhHNP1zS2dJeht6cbHZ1dAIDeHsDhhXwuVVrpr0R4OmmVU4HnwbIsOKMRZrMFvT3Aof6juCSGohiGxce+GUzUWuXdz8PfRyQPCSmNdHR2YUt3N1a0tYdU2PDzaISnM1ksqoLr6OyCy2SOmVeTtRmCwMsiWkws1EfPhQgVWUjkUEgPHZ1d4IX0L3UV3jRTo3ERimixQO7vHIZlzi2qT+Q2JKQsEC6QWIKJd/sWLcpBJA8JKQ1YbS3Y99qPY6bhOCN4gYfV1oLenm4MDTpwvO9YXPlrKQCpHMqy9PZ043jfMRJZApCzIU3omjfKx1LFDx+HURuXUUunhiQANdpXnie72sNpbLJG5C+6uSMt39CgAwj286J9B0KEhJQGnMOnsXrNBSFLA6tVfF7gYamrl93bANDb0403l/wWHWfXoes3K3D8ruMh95Uk4ro+cvA9VP9NI7AfOHbNPkz+agp3Fe0KSfP8/EVYtWY9OKNRzru3pzvkO5CY1CEhpYFou+mFV3w1K9DR2QX0iMd/+ulbMKFZrrzxWAUpz3Dx1ZrMGN3vAgBMjk/CZmvBpqLQqPB3hQaYzZYIwSvfmc4+22Im60IamZiQj02VlSnlofa8Mv9U3qEk1riFchhBrenFcUYIvNgncbmc2Ldnd0Sllwdu94vHvT3dOHr8FbQs59BUVoM9g9ULljE8T7PZIrvIe/cj7h3SpfcPQWzm1ZrMYONwtRcaWReSFhU7Vh5a5J8sak0vhmXBGSuh14u7IjmHT0fc97rFTr5SDG0NNbigwwyXnceNm26Rm42JbrYMAJ9etwFHD8U/R+lcREY3WLJIqmRdSIVOuAgEnofBaJTFpIbfT1MilGgZTJBslAS5v9NIo9UW8340zxqCzULpE87e3aKTgGHTMw4Uy73uiSHwQqakUEKDYvWjMoXUbGMtYrPu0+s2qN7HAh45k8UiiyxdQaeSl1HgednRIPWXiEjyvmkX7mzINJJFYRkWIy5niNcrWrNuIVIRD8OyOLT3fZQGN39WUlpaGuKhYxk2xFPY29ONK6++DqOu2BMEC5G8F5KSTFojh/0ErLYWebAzxIUcQwgCzy/oYk4mCNbRf1g+Li0txeNFW1XTKce7JGukLM/HvYdw6uQg1py/NuEy5DN5LSSrrQX1O+4IuXb62kczWga1JpjHM4GXJ0uwUSW95IWLJZZELZK9ryemeKLlL1kjpZAMHIdTJxN6fUGQ986GTbYS+ZMNpOaRksrKKjQeeFvcTTz4kZp0HFeJEZdTfk6rPlC8Igon3DoeOdyDm279oiZlyifyziJZbS0IPCtaoQAAZElACzF0/lXo4Mfkc2X/KFdDcCRnA+2KHklu1rI4iBURkS3ro+SZp3+KL6xrQoulKuLe6Cfv4DaVZ2YBjAMoC7t+4+e/jtG3fwmXXWzulX3yTkJlWbUE2IIrUXuVmE/UdBgFwvIOL8v6MuDon1/Ca/tP4tvffTChcuQz2a9xSVCytAJrdmxWvZdLVshyyRdgnvsg5Xz8R16A2ZZ6E0+rfM4suxnY/0zK+eQTuVHjkiAXrM5CTHz0KlJ1vguBs2i78es4suP5nMhHzOuNlPPINzSrjSVLK2B69X75PNPesVzj/ge+G7IEV9LogbH3/oKpU2Pnglb9CwetKhk57cBdRR8BW/dhVfDab+Yvgqn+3LJD8/PzKCoqko9jsfYzF+Lbl6R/HYrFhKqQRiYmkhpz0X3jZfm4/tk7cHDdP2Y1kkCNZL9bsigDTxmWxWuz5dg4OxbzGautJaRD39vTHRK0Gh7ZvVDgqp0pjpgy8f68Dba2TgDAXFA4xUVF8rGElC/Dsjjc043P3XQrORtU0NT97bCfgMN+AnNz89hR9yUgByILcglLXT1WfbI328VQpbioSPU4HBKROmnpaHg8uS2eVOLurLaWiGhjKb/jR49EfY5hWTiHT+OyKz4bMXVCmSZW1He6iCUcIj5yv8euQoOpNqnnNtlKgD1PyOeP9NVEpLn48qsBlYlxsTBVVoZYXqutBe4/v4DtPeLikAhGOEjjQ9GaYfHG2kV7TgsRSqKS/hYpzotIcFFZlEJKBcnb55sBfnJqKZYsWYKzZ89iyZIlAIADH70Pv9+fkJDUCMzORvSPPB43LHX1MZ+TRJZoPJ3XHRrKk6p16+3pxvqycVx/ZaPiWtLZ5T2qQkq2My4NFM4CmDr+CbCsSfOOvRy5oOL+3mafxbX/9M9gtz6h+qyURnffy7h0+52YmprCAxvPj0hzwnkm4XKZKitxPOyaUgyJTnlIJjRIaem0sFKjnin8+o0D+P69G+Ecp4jvWGjmbGgw1cJsY+VPy3Iubd6xaGNIm2wl2PH4fyz4bOA5MYTIYDDg6TcPhJTbbGOxpGIuqXIZypeGnCvj5ZTCUMbYhX8QnAFrtbUkVQYlAs/D3peaGVnfsQw/+dWbKZcl30m6aaccIzHPH8OLW6bR0CCOSzAMixUG7QqZCPEM1EppXlztwOf/Wonn3xXke5kou1ofiRd4rC3fDz2jwx7nuphCkgQXb/Mt2YDVWm4p2ptr0d6cXJ+0kChRzlFPdLas1AewzU1hRaMfgPhLflFXDZ7cXoZc/+ffN3IW//fEJuzqHlRcnUYVtwyvK2aCeienAABLnIdh/W7sgWarrQVbf7oZV65enlBZBJ7Hs+8N4RsbG3F9Qy/2++sixpOUaaFB803pAFFj1DOFt3d/gjtvuERu2tVzQ7R7nwqaORuqOL18fGxgFA/eWItDv9ysaYRDtP7RNvtsyGBwPFz6xp14pK8Gjw6MhpRdwrSsSfwbbJ5+sCv+mLm2hkhvIBZYE47jjGhs3YBpfhDjHj/4Er+80lAsEl1BCAD+af6LmJmZkZcGi8UyswEv/v59XLVB/GEgEamTspCixZPt3+tCw/JrUL9jM3T3vYzAc3fELSrlVIgQ7ns5atMtkYFCa3MLbjrQjKVLA9j8i124fX1kM0oHFwKtV8iREIbypZiK+w3qWOrqsX3bq1E9gk3WZhzwGIFJoDEYvZOuLWGsratiikicMgHYDwPAUhzYPp2WcuQLSQtJmkpttX0PCK6I452cgq5Uh6uuugblW78FuMX+yLbnVESxAGqC2facurcuYYKNWZ1OB4PBgFc+ChXhxZdfLVskNaIN6EpNwFiEL3iiRM1iZXNHvfAdBWnhk+ikVCuVVuDGTbfIx4Fn7wgRwiZbCbbZZ1N5lZyPVszNzeHs2bPQ6XQwGo2YmxP7d16vNyKty+XEkYPvoa2qPOR6tPCnMoaBrkS9rLGsgJYDq1pC278sjGY1UxKV1daScoV32E/gl2uels+VkQwbd9yZUt4SkogkAcXCbLbgU2suC/mxiMVMIPkfjUT7PPv27MaT97Rg62/VV0799zvWAck57ULgOKO8bDERSdojGyRHgA4AEujHzE755GOHXTzWYmwFAE6NjAJBqwQAvCBg7YWXYc2Fl0aklUSs9KD9/PEfRo2V+fJX7po/77Z/wJtvvIaOsHvO4dPyd9Ay+PNbP3gJN13fjt99OIIvXR4aObH1t3twj0bvUa5rl2rkR76RkcVPpKjwXGVGEHDjpltw+uRgxEcqeyLlH3ENY/1vOvCO7nfyNSlEKJF84h2YbWuogZ4pwU0Xms49K8yixqCL+13x4HI58aGHj9syFxKaWySH/QTevPZF+TxRS5RI3lq8Y3p6Gtd0VWkqdJO5Ds898jgaj7eDbzsXOyc5Dubm5mO6wqXAVWn9u0+v2wDnzoXLp2dKQo6HRrVdI9xstuDCEVdMz2OhkpamXTqtj9Z5l5WV4U/dZ3DfZZH3kg1xKi4uwoqh1WjtXBk1TXhfSC06fIQfBgD0HzuKCkXaQccA1m64CHq9Hr093RACZ1Fj0GHMGwjJU8+UwAv1/trxvmMYuWAAnw3cpHq/t6db1fIMOgbg9Xqifq9CRRZSoawBnm6kYYGrr7tBVfRiEy/U2yeJKOr0CoEPEdJlV3w2NE/dEgyN+kMsUizsdju+9s0HMDFxBpWVkascIdgn9Pv94PlQq0YiUqfgplHEInxeUaqED6ayjDglfNAxIG/6JaEUUbg1EPtJN2AOQG1Y5NGNm27BlcZuPPXsWxHv7zs1hv/84ZfwpvvrQJjH0zl8GgLPR3W1LxQ+RIRSkEKanfLh3vu/Dyi8cpL10DJiPTzi2+NxwxTnbnfO4dPYt2d3XB37Fw5UYM0d3wu5tn3bq1i6ogUPbjmBjZ9bjeLiIrl/+TUAExNnwBkrwfP+CDEpLSQJKj4KUkhQuNcl13o6iGc+UnizrrenGxs/dzOGHPZg+eLrE4anW0iAUpNOr9ejsjLS2aIUUTLxfIVG3q/9nQ2kStm+8ryI+UjSbhPSR9opXDkfqb8v+toPiZRBWogmFUhE8VGwFindSE4HNZSVU+1XX+B5HO87FrJXbLJIlm0hok3ZUKLsu+XyuGA2ICFlEGkdBGk97enlovct2q9+LlbWXCyTliTjvX74oe8UkZDSTLjnzlAv/pOvaa/DHwajPJQlTJY6+Zjn/ZAmCudaEG0uQn2kNOKwnwjpJwHAuHsa118cueBKLjDiHJY/Xrdb/hiMxqgDtIQIWaQMo5xxqlY5pX5VpncPj9WnQzBMKd+bdalAQsoAUgW12lrw+rZXUV3mx5PBGafSwGg42YggUBOK5ITo7emm+LoYaCakVJYBDs8jVXJp4f7wX/r7v9opH9vPrIj6XDxetExwbiZ0bpQnV0l6BSGCIETIa0fkPMrl4pIhUwaCvHYEoQEkJILQABISQWgACYkgNICERBAaQEIiCA2Q3d+JuBlpzIkgQklqHIlERxChpH1AVk10JC4i36DIBiKviXcjvVQjKEhIRMGQqlhikbaMk4WafYSSdFZ+LSH3N0FoQF417cJ/vci6EZkir4QUTqxmAYmM0BJq2hGEBuScRVosnUuCUEIWiSA0gIREEBpAQiIIDSAhEYQGkJAIQgNyzmtH5Df56pUli0QQGkBCIggNyEszmw0o5Cg+qGlHEERU8vLXIdcpZOtFFokgiKiQ+5uIm3y1JlpAFokgNIB+YRYJudCvIosUHbJIBKEBJCSC0AByNhAANdtShv7xCoB4+lckpNSgph1BaAAJiSA0gIREEBpAQiIIDaAOZoGQzi1NCOD/Aeyi0ZFA2iXSAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);