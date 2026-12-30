export const id = 33;
export const ids = [33, 70];
export const modules = {
  8620: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm,
      i: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(1471),
      Bm = Um(8628),
      Pm = Um(2660),
      Lm = Um(4965),
      Fm = Um(8635),
      hm = Um(1361);
    const bm = new WeakMap;
    let am = 0;

    function km(mm) {
      let Hm = bm.get(mm);
      return void 0 === Hm && (Hm = am++, bm.set(mm, Hm)), Hm
    }

    function Rm(mm) {
      let {
        piece: Hm
      } = mm;
      return "space" === Hm.kind ? (0, hm.jsx)(hm.Fragment, {
        children: Hm.text
      }) : (0, hm.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${Hm.delayMs}ms`
        },
        children: (0, hm.jsx)(Bm.b, {
          text: "icon" === Hm.kind ? `[[${Hm.icon}]]` : Hm.text
        })
      })
    }

    function lm(mm) {
      let {
        display: Hm
      } = mm;
      const {
        selectedLanguage: Um
      } = (0, Dm.I)(), dm = (0, Am.useMemo)((() => (0, Fm.d)((0, Fm.g)(Hm).plan.pieces)), [Hm, Um.code]);
      return (0, hm.jsxs)("div", {
        className: xm()("Dialogue", {
          DialogueAnimateIn: !1 !== Hm.animateIn
        }),
        children: [Hm.speakerName && (0, hm.jsx)(Pm.d, {
          text: Hm.speakerName,
          className: "DialogueSpeaker"
        }), (0, hm.jsx)("p", {
          className: "DialogueLine",
          children: dm.map(((mm, Hm) => 1 === mm.length && "space" === mm[0].kind ? mm[0].text : (0, hm.jsx)("span", {
            className: "DialogueGlue",
            children: mm.map(((mm, Hm) => (0, hm.jsx)(Rm, {
              piece: mm
            }, Hm)))
          }, Hm)))
        })]
      })
    }
    const Im = (0, Am.memo)((function() {
      const mm = (0, Lm.n)("dialogue");
      return (0, hm.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: mm && (0, hm.jsx)(lm, {
          display: mm
        }, km(mm))
      })
    }))
  },
  8628: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm
    });
    var dm = Um(50),
      xm = Um(483),
      Am = Um(2888),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        text: Hm
      } = mm;
      const Um = [];
      let Bm = "";
      return (0, xm.Jc)(Hm).forEach(((mm, Hm) => {
        if ("string" === typeof mm || !(0, Am.e)(mm.icon)) return void(Bm += "string" === typeof mm ? mm : mm.icon);
        const xm = Math.max(0, Bm.trimEnd().search(/\S{1,12}$/));
        Um.push((0, Dm.jsxs)(dm.Fragment, {
          children: [Bm.slice(0, xm), (0, Dm.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Bm.slice(xm), (0, Dm.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": mm.icon,
              children: (0, Dm.jsx)(Am.c, {
                itemName: mm.icon,
                amount: 0
              })
            })]
          })]
        }, Hm)), Bm = ""
      })), Um.push(Bm), (0, Dm.jsx)(Dm.Fragment, {
        children: Um
      })
    }
  },
  66415: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm
    });
    class dm {
      constructor(mm, Hm, Um) {
        this.Oh = mm, this.beforeOpen = Hm, this.afterClose = Um, this.open = !1, this.pk = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.pk && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.pk = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.pk || (this.snapshot = this.buildSnapshot(), this.Oh(this.snapshot))
      }
    }
  },
  66094: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      SkyblockEntityFacing: () => Bm,
      needsSkyblockEntityFacing: () => Dm
    });
    var dm = Um(462),
      xm = Um(4714),
      Am = Um(54914);

    function Dm(mm, Hm) {
      if (mm.metaInfo === dm.c || "Iron Guardian" === mm.type || "Gold Guardian" === mm.type) return !0;
      if ("Pig" === mm.type) return "sitting" === mm.pose;
      if ("Person" !== mm.meshKind || void 0 === mm.meshOpts) return !1;
      let Um = null === Hm || void 0 === Hm ? void 0 : Hm.get(mm.meshOpts);
      if (void 0 === Um) {
        var Am, Dm;
        const dm = (0, xm.e)(mm);
        Um = !1, "pig_napoleon" === (null === dm || void 0 === dm || null === (Am = dm.opts.textures) || void 0 === Am ? void 0 : Am.head) ? Um = !0 : "npc_pig_head" === (null === dm || void 0 === dm || null === (Dm = dm.opts.textures) || void 0 === Dm ? void 0 : Dm.head) && (Um = "sitting" === dm.opts.pose || "sitting"), Hm && (Hm.size >= 256 && Hm.clear(), Hm.set(mm.meshOpts, Um))
      }
      return "sitting" === Um ? "sitting" === mm.pose : Um
    }(0, Am.g)("skyblock", ((mm, Hm) => {
      Hm.setFacingTolerance(Dm(mm) ? 0 : null)
    }));
    class Bm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = mm, this.alsoVisit = Hm, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = mm => {
          var Hm;
          const Um = this.api.getEntityInfo(mm);
          Um && (Dm(Um, this.meshFacingCache) && (this.api.setFacingTolerance(mm, 0), this.nextFacing.add(mm)), null === (Hm = this.alsoVisit) || void 0 === Hm || Hm.call(this, mm, Um))
        }
      }
      Rb() {
        const {
          api: mm
        } = this, Hm = this.nextFacing;
        mm.forEachEntity(this.visit);
        for (const Um of this.facing) Hm.has(Um) || mm.setFacingTolerance(Um, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Hm
      }
      dispose() {
        for (const mm of this.facing) this.api.setFacingTolerance(mm, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66673: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => eB
    });
    var dm = Um(46133);
    const xm = "island";
    var Am = Um(66657);

    function Dm(mm, Hm, Um) {
      const dm = "local" === Hm,
        Dm = mm.background,
        Pm = Hm => Dm ? (0, Am.b)(Hm[0] - mm.mapOrigin[0], Hm[2] - mm.mapOrigin[2], Dm.bounds) : [50, 50],
        Lm = (mm.insideDungeon ? [] : mm.landmarks).map((mm => {
          var Hm, dm;
          return {
            id: mm.id,
            name: Um(mm.visited && mm.nameKey ? null !== (Hm = mm.mapLabelKey) && void 0 !== Hm ? Hm : mm.nameKey : "skyblockGame:mapUnknown"),
            icon: mm.visited && null !== (dm = mm.icon) && void 0 !== dm ? dm : "unknown",
            visited: mm.visited,
            current: !1,
            position: Pm(mm.position),
            travelKind: "landmark",
            travelId: mm.id
          }
        })),
        Fm = mm.zones.map((Hm => {
          var dm;
          return {
            id: Hm.id,
            name: Um(Hm.visited && Hm.nameKey ? Hm.nameKey : "skyblockGame:mapUnknown"),
            icon: Hm.visited && null !== (dm = Hm.icon) && void 0 !== dm ? dm : "unknown",
            visited: Hm.visited,
            current: Hm.id === mm.zoneId,
            position: Hm.position,
            thumbnail: Hm.visited ? Hm.id : void 0,
            travelKind: "zone",
            travelId: Hm.id
          }
        })),
        hm = mm.insideDungeon || !Dm ? [] : mm.portals.map((mm => {
          var Hm;
          return {
            id: mm.id,
            name: Um(null !== (Hm = mm.nameKey) && void 0 !== Hm ? Hm : "skyblockGame:mapUnknown"),
            icon: mm.visited ? "dungeons" === mm.destination ? "portal_orange" : "portal" : "unknown",
            visited: mm.visited,
            current: !1,
            position: Pm(mm.position),
            colour: mm.colour,
            travelKind: "zone",
            travelId: mm.destination
          }
        })),
        bm = dm ? Lm : Fm,
        am = bm.filter((mm => mm.visited)).length,
        km = Dm ? (Dm.bounds.mapMaxX - Dm.bounds.mapMinX) / (Dm.bounds.mapMaxZ - Dm.bounds.mapMinZ) : 2,
        Rm = Dm ? JSON.stringify([Dm.bounds, mm.mapOrigin]) : "";
      return {
        local: dm,
        points: bm,
        portals: dm ? hm : [],
        progress: bm.length ? Um("skyblockGame:mapDiscovered", {
          current: String(am),
          total: String(bm.length)
        }) : null,
        percent: bm.length ? 100 * am / bm.length : 0,
        canTravel: [...bm, ...dm ? hm : []].some((mm => mm.visited && !mm.current)),
        noLandmarks: dm && !mm.insideDungeon && 0 === Lm.length,
        background: Dm ? {
          imageKey: Dm.imageKey,
          fallbackImageKey: mm.zoneId,
          geometryKey: Rm,
          label: Um(Dm.labelKey),
          colour: Dm.backgroundColour,
          ratio: km
        } : null,
        connections: Bm(mm.zones),
        minimap: Dm ? {
          imageKey: Dm.imageKey,
          fallbackImageKey: mm.zoneId,
          geometryKey: Rm,
          label: Um(Dm.labelKey),
          colour: Dm.backgroundColour,
          caption: Um(mm.zoneId === xm ? "skyblockGame:zoneIsland" : Dm.labelKey),
          width: (Dm.bounds.mapMaxX - Dm.bounds.mapMinX) / Dm.minimapSpan * 100 + "%",
          height: (Dm.bounds.mapMaxZ - Dm.bounds.mapMinZ) / Dm.minimapSpan * 100 + "%",
          markers: [...Lm, ...hm]
        } : null
      }
    }

    function Bm(mm) {
      const Hm = new Set;
      return mm.flatMap((Um => Um.connections.flatMap((dm => {
        const xm = mm.find((mm => mm.id === dm)),
          Am = [Um.id, dm].sort().join("|");
        return !xm || Hm.has(Am) ? [] : (Hm.add(Am), [{
          id: `${Um.id}-${dm}`,
          start: Um.position,
          end: xm.position,
          explored: Um.visited && xm.visited
        }])
      }))))
    }
    var Pm = Um(66415);
    class Lm extends Pm.d {}
    const Fm = "skyblockMapView";
    class hm extends Lm {
      constructor(mm, Hm, Um) {
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(mm, xm, Am), this.requestTravel = Hm, this.translate = Um, this.now = Dm, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (mm, Hm) => {
          if (!this.map || this.pending || this.pk) return;
          const Um = ("zone" === mm ? this.map.zones : this.map.landmarks).find((mm => mm.id === Hm));
          if (Um) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Um && !Um.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Um.visited)
              if ("zone" === mm && Hm === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Um = ++this.nextRequestId;
                this.pending = {
                  requestId: Um,
                  expiresAt: this.now() + dm.e
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: mm,
                  mapTravelTargetId: Hm,
                  mapTravelRequestId: Um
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
      ab(mm) {
        var Hm;
        if (!this.pk)
          if ("entities" !== mm.kind)
            if ("open" !== mm.kind) {
              var Um, dm;
              if ("snapshot" === mm.kind)(null === (Um = mm.snapshot) || void 0 === Um ? void 0 : Um.zoneId) !== (null === (dm = this.map) || void 0 === dm ? void 0 : dm.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = mm.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === mm.kind) {
                var xm;
                mm.requestId === (null === (xm = this.pending) || void 0 === xm ? void 0 : xm.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (mm.requestId === (null === (Hm = this.pending) || void 0 === Hm ? void 0 : Hm.requestId)) {
                var Am;
                this.pending = null, this.feedbackKey = null !== (Am = mm.errorKey) && void 0 !== Am ? Am : "", null === mm.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = mm.entities
      }
      Rb() {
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
          presentation: this.map ? Dm(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var bm = Um(151);
    const am = 67.5 * Math.PI / 180;

    function km(mm, Hm) {
      const Um = Math.abs(mm);
      if (Um > am || !Hm) return null;
      const {
        half: dm,
        pixelsPerTan: xm,
        knee: Am,
        kneeDistance: Dm,
        span: Bm,
        bend: Pm
      } = Hm;
      let Lm;
      if (Um <= Am) Lm = xm * Math.tan(Um);
      else {
        const mm = (Um - Am) / Bm;
        Lm = Dm + (dm - Dm) * (1 + Pm) * mm / (1 + Pm * mm)
      }
      return 50 + Math.sign(mm) * Lm * 50 / dm
    }
    class Rm {
      constructor(mm, Hm) {
        this.map = mm, this.visited = Hm, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Hm ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const mm = this.map.getSnapshot().map;
        return !mm || mm.insideDungeon ? [] : mm.landmarks.filter((mm => mm.visited === this.visited)).map((mm => {
          var Hm, Um;
          return {
            id: `landmark:${mm.id}`,
            position: mm.position,
            icon: null !== (Hm = mm.icon) && void 0 !== Hm ? Hm : "unknown",
            nameKey: null !== (Um = mm.nameKey) && void 0 !== Um ? Um : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class lm {
      constructor(mm, Hm, Um, dm) {
        this.map = mm, this.kind = Hm, this.position = Um, this.alive = dm, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Hm, this.range = "enemy" === Hm ? 48 : 64, this.limit = 12
      }
      zN(mm) {
        if ("enemy" !== this.kind || this.alive(mm.Kd)) return this.position(mm.Kd)
      }
      getPoints() {
        const mm = [];
        for (const dm of this.map.getEntities()) {
          if (dm.kind !== this.kind || "enemy" === this.kind && !this.alive(dm.compassEntityId)) continue;
          const xm = this.position(dm.compassEntityId);
          var Hm, Um;
          if (xm) mm.push({
            id: `${this.kind}:${dm.compassEntityId}`,
            Kd: dm.compassEntityId,
            kind: this.kind,
            icon: null !== (Hm = dm.icon) && void 0 !== Hm ? Hm : dm.npcSkin ? `npc_${dm.npcSkin}` : this.kind,
            displayName: dm.displayName,
            position: xm,
            nameKey: null !== (Um = dm.nameKey) && void 0 !== Um ? Um : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return mm
      }
    }
    class Im {
      constructor(mm) {
        this.map = mm, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const mm = this.map.getSnapshot().map;
        return !mm || mm.insideDungeon ? [] : mm.portals.map((mm => {
          var Hm;
          return {
            id: "portal:" + mm.id,
            kind: "portal",
            position: mm.position,
            nameKey: null !== (Hm = mm.nameKey) && void 0 !== Hm ? Hm : "skyblockGame:compassUnvisitedZone",
            icon: mm.visited ? "dungeons" === mm.destination ? "portal_orange" : "portal" : "unknown",
            colour: mm.colour
          }
        }))
      }
    }
    class Nm {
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

    function sm(mm, Hm, Um) {
      return bm.d.computeShortestRotation(Um, (0, bm.pb)([mm[0] - Hm[0], 0, mm[2] - Hm[2]]))
    }

    function pm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.position,
        xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sm(dm, Hm, Um);
      return {
        ...mm,
        position: dm,
        offset: xm,
        distance: Math.hypot(dm[0] - Hm[0], dm[1] - Hm[1], dm[2] - Hm[2])
      }
    }
    let Mm;

    function Km(mm, Hm) {
      var Um;
      return (null === (Um = Mm) || void 0 === Um ? void 0 : Um.locale) !== Hm && (Mm = {
        locale: Hm,
        near: new Intl.NumberFormat(Hm, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Hm, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (mm < 10 ? Mm.near : Mm.far).format(mm)
    }
    class Qm {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(mm) {
        return this.providers.set(mm.id, mm), this.refreshAt = 0, () => {
          this.providers.get(mm.id) === mm && (this.providers.delete(mm.id), this.refreshAt = 0)
        }
      }
      frame(mm, Hm, Um) {
        if (Um >= this.refreshAt) {
          this.refreshAt = Um + 200, this.candidates = [];
          for (const Hm of this.providers.values()) {
            if (!Hm.enabled) continue;
            const Um = Hm.getPoints().map((Hm => {
              const Um = Hm.position;
              return {
                point: Hm,
                distance: Math.hypot(Um[0] - mm[0], Um[1] - mm[1], Um[2] - mm[2])
              }
            })).filter((mm => mm.distance <= Hm.range)).sort(((mm, Hm) => mm.distance - Hm.distance)).slice(0, Hm.limit);
            for (const {
                point: mm
              }
              of Um) this.candidates.push({
              provider: Hm,
              point: mm
            })
          }
        }
        const dm = [];
        for (const {
            point: xm,
            provider: Am
          }
          of this.candidates) {
          if (!Am.enabled) continue;
          const Um = Am.zN ? Am.zN(xm) : xm.position;
          if (!Um) continue;
          const Dm = sm(Um, mm, Hm);
          Math.abs(Dm) <= am && dm.push(pm(xm, mm, Hm, Um, Dm))
        }
        return dm
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var qm = Um(5002),
      cm = Um(50);
    const Xm = [{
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
      tm = Xm.length;

    function jm(mm) {
      return mm >= tm ? 1 : mm + 1
    }
    const Zm = "skyblockQuests",
      Cm = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      nm = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function om(mm) {
      let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Um = Math.max(0, Math.floor(mm)),
        dm = Math.floor(Um % 1e3 / 100),
        xm = Math.floor(Um / 1e3),
        Am = xm % 60,
        Dm = Math.floor(xm / 60),
        Bm = Dm % 60,
        Pm = Math.floor(Dm / 60),
        Lm = mm => mm < 10 ? `0${mm}` : String(mm),
        Fm = Hm ? `.${dm}` : "";
      return Pm > 0 ? `${Pm}:${Lm(Bm)}:${Lm(Am)}${Fm}` : `${Bm}:${Lm(Am)}${Fm}`
    }
    const zm = "skyblockDevQuests",
      Jm = "none",
      um = {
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
      Tm = "Compressed Messy Stone",
      em = {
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
      Sm = ["Stone", "Diorite", "Andesite", "Granite"],
      rm = new Set(Sm),
      gm = (Object.keys(em), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const ym = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Em(mm, Hm) {
      const Um = Math.floor(5 * mm / (2 * Hm + 1));
      return Math.min(4, Math.max(0, Um))
    }
    var Vm = Um(793);
    var Wm = Um(14050);
    var Om = Um(66051),
      fm = Um(5e3),
      Gm = Um(17),
      wm = Um(13804);
    const Ym = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      im = 1e3;

    function mH(mm) {
      return Math.max(0, mm)
    }

    function HH(mm) {
      return 1 + .01 * mH(mm)
    }

    function UH(mm) {
      return 1 + .005 * mH(mm)
    }

    function dH(mm) {
      return 1 + .005 * mH(mm)
    }

    function xH(mm) {
      return .01 * mH(mm)
    }

    function AH(mm) {
      return 150 / (150 + mH(mm))
    }

    function DH(mm) {
      return 1 + .002 * mH(mm)
    }

    function BH(mm) {
      return Math.round(10 * mm) / 10
    }

    function PH(mm, Hm) {
      switch (mm) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: BH(100 * (UH(Hm) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: BH(100 * (HH(Hm) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: BH(100 * (dH(Hm) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: BH(100 * xH(Hm))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: BH(100 * (1 - AH(Hm)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: BH(100 * (DH(Hm) - 1))
          }
      }
    }

    function LH(mm) {
      return "farming" === mm ? 200 : 100
    }

    function FH(mm, Hm) {
      if (!Number.isSafeInteger(mm) || mm < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Um = LH(Hm),
        dm = mm => function(mm, Hm) {
          return LH(mm) * Hm * (Hm + 1) / 2
        }(Hm, mm);
      let xm = Math.min(im, Math.floor((Math.sqrt(8 * mm / Um + 1) - 1) / 2));
      return xm < im && dm(xm + 1) <= mm ? xm++ : dm(xm) > mm && xm--, {
        totalXp: mm,
        level: xm,
        xpIntoLevel: mm - dm(xm),
        xpForNextLevel: xm === im ? null : Um * (xm + 1)
      }
    }
    const hH = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function bH(mm) {
      return hH.has(mm)
    }
    const aH = new Set(bm.db);

    function kH(mm) {
      return aH.has(mm)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const RH = {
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
      lH = {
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
      IH = {
        ...lH,
        ...Object.fromEntries(Object.entries(gm).map((mm => {
          let [Hm, Um] = mm;
          return [Hm, 9 * lH[Um]]
        })))
      },
      NH = {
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
      sH = {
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
    const pH = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      MH = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function KH(mm) {
      return `rgb(${MH[mm].join(", ")})`
    }

    function QH(mm, Hm, Um) {
      if (!Um) return mm(Hm);
      const dm = {};
      for (const [xm, Am] of Object.entries(Um)) dm[xm] = "string" === typeof Am ? Am : mm(Am.translationKey);
      return mm(Hm, dm)
    }
    class qH {
      constructor(mm, Hm) {
        this.now = mm, this.getJournal = Hm, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(mm) {
        const Hm = cH(mm);
        if (Hm) this.pending.push(mm);
        else {
          const Hm = this.pending.findIndex(cH);
          this.pending.splice(-1 === Hm ? this.pending.length : Hm, 0, mm)
        }
        return (null === this.current || null !== this.followUp && !Hm) && (this.advance(), !0)
      }
      setHeld(mm) {
        return this.held = mm, !mm && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Rb() {
        const mm = this.getJournal(),
          Hm = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Hm ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Hm || void 0 === Hm ? void 0 : Hm.kind) && mm && mm.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Hm || void 0 === Hm ? void 0 : Hm.kind)) {
          const mm = this.findFollowUp(this.current);
          if ("step" !== (null === mm || void 0 === mm ? void 0 : mm.kind) || mm.questId !== Hm.questId || mm.step.id !== Hm.step.id) return this.showFollowUp(mm, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(mm, Hm, Um) {
        var dm, xm, Am, Dm;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, mm, Um);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, mm);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, mm, Hm);
        const {
          questCompletionKind: Bm,
          questCompletionNameKey: Pm
        } = this.current, Lm = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Fm = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, hm = "step" === (null === (dm = this.followUp) || void 0 === dm ? void 0 : dm.kind) ? this.followUp : null, bm = "explore" === (null === (xm = this.followUp) || void 0 === xm ? void 0 : xm.kind);
        let am;
        return am = bm ? mm("skyblockGame:questExploreTitle") : null !== hm ? "quest" === Bm ? mm("skyblockGame:questNextQuestTitle", {
          quest: mm(hm.questNameKey)
        }) : mm("skyblockGame:questNextStepTitle") : mm("started" === Bm ? "skyblockGame:questStartedTitle" : "quest" === Bm ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Bm : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: am,
          name: bm ? Hm("skyblockGame:questExploreName") : null !== hm ? QH(Hm, hm.step.nameKey, hm.step.nameParams) : QH(Hm, Pm, Lm),
          description: bm ? Hm("skyblockGame:questExploreDescription") : null === hm ? null : QH(Hm, hm.step.descriptionKey, hm.step.descriptionParams),
          reward: null === this.followUp && Fm > 0 ? Hm("skyblockGame:questCoinRewardSuffix", {
            amount: Fm.toLocaleString(Um)
          }) : null,
          iconItem: null !== (Am = null === hm || void 0 === hm ? void 0 : hm.step.questIconItem) && void 0 !== Am ? Am : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== hm && (null === (Dm = this.getJournal()) || void 0 === Dm ? void 0 : Dm.trackedQuestId) === hm.questId ? hm.step.nameKey : null
        }
      }
      getSkillLevelView(mm, Hm, Um) {
        let {
          skill: dm,
          beforeLevel: xm,
          level: Am
        } = mm;
        const Dm = PH(dm, xm),
          Bm = PH(dm, Am);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Hm(`skyblockGame:${dm}`),
          name: Hm("skyblockGame:skillLevelUp", {
            to: Am.toLocaleString(Um)
          }),
          description: Dm.percent === Bm.percent ? null : Hm(`${Bm.translationKey}Change`, {
            before: Dm.percent.toLocaleString(Um),
            after: Bm.percent.toLocaleString(Um)
          }),
          reward: null,
          iconItem: pH[dm],
          accent: KH(dm),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(mm, Hm) {
        let {
          landmarkNameKey: Um
        } = mm;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Hm("skyblockGame:landmarkDiscovered"),
          name: Hm(Um),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(mm, Hm, Um) {
        let {
          titleKey: dm,
          textKey: xm,
          params: Am = {},
          nameKeys: Dm = {},
          iconItem: Bm = null
        } = mm;
        const Pm = {
          ...Am
        };
        for (const [Lm, Fm] of Object.entries(Dm)) Pm[Lm] = Hm(Fm);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Hm(dm),
          name: Um(xm, Pm),
          description: null,
          reward: null,
          iconItem: Bm,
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
      showFollowUp(mm, Hm) {
        null === mm || this.held ? this.advance() : (this.followUp = mm, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Hm && void 0 !== Hm ? Hm : this.shownAt + this.durationMs())
      }
      findFollowUp(mm) {
        var Hm;
        const Um = this.getJournal();
        if (!Um || this.hasPendingQuestPopup() || cH(mm)) return null;
        const dm = "started" === mm.questCompletionKind ? Um.active.some((Hm => Hm.id === mm.questCompletionQuestId)) : "quest" === mm.questCompletionKind ? Um.completed.some((Hm => Hm.id === mm.questCompletionQuestId)) : [...Um.active, ...Um.completed].some((Hm => Hm.id === mm.questCompletionQuestId && Hm.subquests.some((Hm => Hm.id === mm.questCompletionStepId && "completed" === Hm.status))));
        if (!dm) return null;
        if ("quest" === mm.questCompletionKind && 0 === Um.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const xm = Um.active.find((mm => mm.id === Um.trackedQuestId)),
          Am = null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.subquests.find((mm => "ready" === mm.status))) && void 0 !== Hm ? Hm : null === xm || void 0 === xm ? void 0 : xm.subquests.find((mm => "active" === mm.status));
        return Am ? {
          kind: "step",
          questId: xm.id,
          questNameKey: xm.nameKey,
          step: Am
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((mm => !cH(mm)))
      }
      advance() {
        var mm;
        this.current = this.held ? null : null !== (mm = this.pending.shift()) && void 0 !== mm ? mm : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function cH(mm) {
      return vH(mm.questCompletionKind)
    }

    function vH(mm) {
      return "skillLevel" === mm || "landmark" === mm || "npcNote" === mm
    }
    var XH = Um(66454),
      tH = Um(66492);
    const jH = "undefined" !== typeof window && "changed" === new URLSearchParams(window.location.search).get("skyNavWrites");
    class ZH {
      constructor(mm, Hm) {
        this.element = mm, this.changedOnly = Hm, this.written = new Map
      }
      repeats(mm, Hm) {
        return !!this.changedOnly && (this.written.get(mm) === Hm || (this.written.set(mm, Hm), !1))
      }
      style(mm, Hm) {
        this.repeats(mm, Hm) || (this.element.style[mm] = Hm)
      }
      variable(mm, Hm) {
        this.repeats(mm, Hm) || this.element.style.setProperty(mm, Hm)
      }
      toggleClass(mm, Hm) {
        this.repeats(mm, Hm) || this.element.classList.toggle(mm, Hm)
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
    var CH = Um(66254),
      nH = Um(4732);
    const oH = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function zH(mm) {
      const Hm = new nH.i(mm);
      return {
        radius: 45,
        squareness: 3,
        wobbles: oH.map((mm => {
          let {
            lobes: Um,
            amount: dm
          } = mm;
          return {
            lobes: Um[Math.floor(Hm.next() * Um.length)],
            amount: dm[0] + Hm.next() * (dm[1] - dm[0]),
            phase: 2 * Hm.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function JH(mm) {
      let {
        radius: Hm,
        squareness: Um,
        wobbles: dm,
        samples: xm
      } = mm;
      const Am = [];
      for (let Dm = 0; Dm < xm; Dm++) {
        const mm = 2 * Math.PI * Dm / xm,
          Bm = Math.cos(mm),
          Pm = Math.sin(mm),
          Lm = Hm * (Math.abs(Bm) ** Um + Math.abs(Pm) ** Um) ** (-1 / Um) * dm.reduce(((Hm, Um) => {
            let {
              lobes: dm,
              amount: xm,
              phase: Am
            } = Um;
            return Hm + xm * Math.sin(dm * mm + Am)
          }), 1);
        Am.push(`${(50+Lm*Bm).toFixed(2)} ${(50+Lm*Pm).toFixed(2)}`)
      }
      return `M${Am.join("L")}Z`
    }
    var uH = Um(3805);
    const TH = `${Um(7279).x}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class eH {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jH;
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.pk = !1, this.mountCompass = mm => {
          var Hm;
          if (null === (Hm = this.stopLayout) || void 0 === Hm || Hm.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !mm || this.pk) return;
          const Um = mm.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: this.part(mm),
            track: Um,
            label: this.part(mm.querySelector(".SkyblockCompassLabel"))
          }, Um.replaceChildren();
          for (let xm = 0; xm < 4; xm++) {
            const mm = document.createElement("span");
            mm.className = "SkyblockCompassCardinal", Um.appendChild(mm), this.cardinals.push(this.part(mm))
          }
          const dm = (0, CH.c)(TH, [mm], this.layout);
          this.stopLayout = () => {
            dm(), Um.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = mm => {
          var Hm;
          if (null === (Hm = this.stopTerrain) || void 0 === Hm || Hm.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, mm && !this.pk && (this.terrain = this.part(mm), this.changedOnly)) {
            const Hm = new ResizeObserver((() => {
              this.terrainShown = mm.offsetWidth > 0, this.render(this.frame)
            }));
            Hm.observe(mm), this.stopTerrain = () => {
              Hm.disconnect()
            }
          }
          this.render(this.frame)
        }, this.mountMinimapSearchArea = mm => {
          this.mountSearchArea("minimap", mm)
        }, this.mountMapSearchArea = mm => {
          this.mountSearchArea("map", mm)
        }, this.mountPlayer = mm => {
          this.player = mm && !this.pk ? this.part(mm) : null, this.render(this.frame)
        }, this.mountWaypoint = mm => {
          var Hm, Um;
          if (null === (Hm = this.stopWaypoint) || void 0 === Hm || Hm.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !mm || this.pk) return;
          const dm = mm.querySelector(".SkyblockQuestWaypointMarker");
          dm.replaceChildren((0, tH.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: this.part(mm),
            marker: this.part(dm),
            clip: this.part(mm.querySelector(".SkyblockQuestWaypointTextClip")),
            text: this.part(mm.querySelector(".SkyblockQuestWaypointText")),
            label: this.part(mm.querySelector(".SkyblockQuestWaypointLabel")),
            distance: this.part(mm.querySelector(".SkyblockQuestWaypointDistance")),
            hint: this.part(mm.querySelector(".SkyblockQuestWaypointHint"))
          };
          const xm = () => {
              this.waypointMarkerSize = {
                width: dm.offsetWidth,
                height: dm.offsetHeight
              }, this.waypointInset = {
                x: dm.offsetWidth / 2 + 8,
                top: dm.offsetHeight + 8,
                bottom: 8
              }
            },
            Am = new ResizeObserver((() => {
              xm(), this.render(this.frame)
            }));
          Am.observe(dm, {
            box: "border-box"
          });
          const Dm = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Dm), null === (Um = window.visualViewport) || void 0 === Um || Um.addEventListener("resize", Dm), this.stopWaypoint = () => {
            var mm;
            Am.disconnect(), window.removeEventListener("resize", Dm), null === (mm = window.visualViewport) || void 0 === mm || mm.removeEventListener("resize", Dm)
          }, Dm(), xm(), this.render(this.frame)
        }, this.mountWaypointOrigin = mm => {
          var Hm;
          if (null === (Hm = this.stopWaypointOrigin) || void 0 === Hm || Hm.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = mm && !this.pk ? Number(mm.dataset.notificationToken) : null, mm && !this.pk && !(0, uH.c)()) {
            const Hm = {
              nameKey: mm.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Hm;
            const Um = () => {
                const Um = mm.getBoundingClientRect();
                Hm.x = (Um.left + Um.width / 2) / window.innerWidth * 100, Hm.y = (Um.top + Um.height / 2) / window.innerHeight * 100
              },
              dm = new ResizeObserver(Um);
            dm.observe(mm.parentElement), dm.observe(mm), window.addEventListener("resize", Um), this.stopWaypointOrigin = () => {
              dm.disconnect(), window.removeEventListener("resize", Um)
            }, Um()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const mm = this.compass.root.element,
            Hm = getComputedStyle(mm),
            Um = getComputedStyle(document.documentElement),
            dm = parseFloat(Um.fontSize),
            xm = parseFloat(Hm.getPropertyValue("--compass-icon-size")) * dm,
            Am = "1" === Hm.getPropertyValue("--compass-fit-top").trim(),
            Dm = Am ? 1 : 8,
            Bm = Array.from(document.querySelectorAll(TH), (mm => {
              var Hm;
              return (null !== (Hm = mm.querySelector(".MiddleTextTop")) && void 0 !== Hm ? Hm : mm).getBoundingClientRect()
            })).filter((mm => mm.width > 0 && mm.height > 0));
          let Pm = (parseFloat(Um.getPropertyValue("--notchTop")) || 0) + Dm,
            Lm = "";
          if (Am) {
            const Hm = window.innerWidth / 2,
              Um = mm.getBoundingClientRect().height,
              Am = [Pm, ...Bm.map((mm => Math.max(Pm, mm.bottom + Dm)))].sort(((mm, Hm) => mm - Hm));
            for (const mm of Am) {
              let Am = Hm - 8;
              for (const dm of Bm) dm.bottom + Dm <= mm || dm.top >= mm + Um + Dm || (Am = Math.min(Am, dm.right <= Hm ? Hm - dm.right - 8 : dm.left - Hm - 8));
              const Fm = 2 * Am - xm;
              if (Fm >= 16 * dm) {
                Lm = `${Fm}px`, Pm = mm;
                break
              }
            }
          }
          mm.style.maxWidth !== Lm && (mm.style.maxWidth = Lm);
          const Fm = mm.getBoundingClientRect(),
            hm = this.compassSize.trackHalfWidth;
          if (Fm.width > 0) {
            const mm = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: mm.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * xm / mm.width
          }
          if (!Lm)
            for (const bm of Bm) bm.right > Fm.left - 8 && bm.left < Fm.right + 8 && (Pm = Math.max(Pm, bm.bottom + Dm));
          mm.style.top = `${Pm}px`, this.compassSize.trackHalfWidth !== hm && this.render(this.frame)
        }
      }
      part(mm) {
        return new ZH(mm, this.changedOnly)
      }
      mountSearchArea(mm, Hm) {
        this.searchAreas[mm] = Hm && !this.pk ? this.part(Hm) : null, this.render(this.frame)
      }
      render(mm) {
        if (this.pk) return;
        if (this.frame = mm, this.compass && (this.compass.root.hidden(!mm), mm)) {
          const Hm = this.compassSize.trackHalfWidth / 50;
          mm.compass.cardinals.forEach(((mm, Um) => {
            const dm = this.cardinals[Um];
            dm.text(mm.name), dm.hidden(mm.hidden), mm.hidden || dm.style("translate", mm.left * Hm + "px")
          }));
          const Um = ++this.compassFrames;
          mm.compass.markers.forEach(((dm, xm) => {
            var Am;
            let Dm = this.markers.get(dm.id);
            if (!Dm) {
              const mm = document.createElement("span");
              mm.className = "SkyblockCompassMarker", Dm = {
                part: this.part(mm),
                icon: "",
                seen: Um
              }, this.markers.set(dm.id, Dm), this.compass.track.appendChild(mm)
            }
            Dm.seen = Um;
            const {
              part: Bm
            } = Dm;
            Dm.icon !== dm.icon && (Dm.icon = dm.icon, Bm.element.dataset.icon = dm.icon, Bm.element.replaceChildren((0, tH.d)(dm.icon))), Bm.style("color", null !== (Am = dm.colour) && void 0 !== Am ? Am : ""), Bm.style("translate", dm.left * Hm + "px"), Bm.style("zIndex", String(mm.compass.markers.length - xm)), Bm.title(dm.name)
          }));
          for (const [mm, dm] of this.markers) dm.seen !== Um && (dm.part.element.remove(), this.markers.delete(mm));
          this.compass.label.text(mm.compass.label)
        }
        this.terrain && (this.terrain.hidden(!(null !== mm && void 0 !== mm && mm.player)), null !== mm && void 0 !== mm && mm.player && this.terrainShown && (this.terrain.style("transform", (0, Am.f)(mm.player)), this.terrain.variable("--minimap-icon-rotation", -mm.player.rotation + "rad")));
        const Hm = null === mm || void 0 === mm ? void 0 : mm.searchArea;
        for (const Um of [this.terrainShown ? this.searchAreas.minimap : null, this.searchAreas.map])
          if (Um && (Um.hidden(!Hm), Hm)) {
            this.searchAreaPath.seed !== Hm.shapeSeed && (this.searchAreaPath = {
              seed: Hm.shapeSeed,
              d: JH(zH(Hm.shapeSeed))
            });
            const {
              element: mm
            } = Um;
            if (mm.dataset.shapeSeed !== Hm.shapeSeed) {
              mm.dataset.shapeSeed = Hm.shapeSeed;
              for (const Hm of mm.querySelectorAll("path")) Hm.setAttribute("d", this.searchAreaPath.d)
            }
            Um.style("left", `${Hm.left}%`), Um.style("top", `${Hm.top}%`), Um.style("width", `${Hm.width}%`), Um.style("height", `${Hm.height}%`)
          } if (this.player && (this.player.hidden(!(null !== mm && void 0 !== mm && mm.player) || mm.player.hidden), null !== mm && void 0 !== mm && mm.player && (this.player.style("left", `${mm.player.left}%`), this.player.style("top", `${mm.player.top}%`), this.player.variable("--map-player-rotation", -mm.player.rotation + "rad"))), this.waypoint) {
          const {
            root: Hm,
            marker: Um,
            clip: dm,
            text: xm,
            label: Am,
            distance: Dm,
            hint: Bm
          } = this.waypoint, Pm = !(null !== mm && void 0 !== mm && mm.waypoint) || null !== mm.waypoint.popupToken && mm.waypoint.popupToken !== this.waypointOriginToken;
          Hm.hidden(Pm);
          let Lm = 1;
          const Fm = this.waypointLaunch;
          if (!Pm && Fm && mm.waypoint.nameKey === Fm.nameKey) {
            const mm = performance.now();
            Fm.startedAt ??= mm, Lm = Math.min(1, Math.max(0, (mm - Fm.startedAt - 450) / 1e3)), Um.style("opacity", String(Math.min(1, (mm - Fm.startedAt) / 150))), 1 === Lm && (this.waypointLaunch = null)
          } else Um.style("opacity", ""), Fm && null !== Fm.startedAt && (this.waypointLaunch = null);
          if (Hm.toggleClass("Launching", Lm < 1), null !== mm && void 0 !== mm && mm.waypoint) {
            const Hm = this.waypointInset,
              Pm = "quest_talk" === mm.waypoint.markerIcon ? function(mm, Hm, Um) {
                if (!mm.text || null === mm.blockHeight || 0 === mm.nearness) return mm;
                const dm = mm.blockHeight / 100 * Um.height,
                  xm = -mm.nearness * (SH * dm + Hm.width / 2),
                  Am = mm.nearness * (rH * dm + Hm.height / 2);
                return {
                  ...mm,
                  text: {
                    x: mm.text.x + xm / Um.width * 100,
                    y: mm.text.y + Am / Um.height * 100
                  }
                }
              }(mm.waypoint, this.waypointMarkerSize, this.viewport) : mm.waypoint,
              hm = (0, XH.e)(Pm, Hm, this.viewport),
              bm = Lm * Lm * (3 - 2 * Lm),
              am = Lm < 1 ? Fm.x + (hm.x - Fm.x) * bm : hm.x,
              km = Lm < 1 ? Fm.y + (hm.y - Fm.y) * bm : hm.y;
            Um.style("translate", `${am}vw ${km}vh`), dm.style("clipPath", `inset(${Hm.top}px ${Hm.x}px ${Hm.bottom}px)`), xm.hidden(Lm < 1 || !mm.waypoint.text), xm.style("opacity", String(1 - mm.waypoint.nearness)), mm.waypoint.text && xm.style("translate", `${mm.waypoint.text.x}vw ${mm.waypoint.text.y}vh`), Am.text(mm.waypoint.name), this.markerIcon !== mm.waypoint.markerIcon && (this.markerIcon = mm.waypoint.markerIcon, Um.element.replaceChildren((0, tH.d)(this.markerIcon))), Dm.text(mm.waypoint.distance), Bm.hidden(null === mm.waypoint.hint), null !== mm.waypoint.hint && Bm.text(mm.waypoint.hint)
          }
        }
      }
      dispose() {
        var mm, Hm, Um;
        this.mountWaypointOrigin(null), this.render(null), null === (mm = this.stopLayout) || void 0 === mm || mm.call(this), this.stopLayout = null, null === (Hm = this.stopWaypoint) || void 0 === Hm || Hm.call(this), this.stopWaypoint = null, this.compass = null, null === (Um = this.stopTerrain) || void 0 === Um || Um.call(this), this.stopTerrain = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.pk = !0
      }
    }
    const SH = .55,
      rH = .6;
    var gH = Um(66651);
    const yH = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class EH {
      constructor(mm, Hm, Um, dm) {
        this.map = mm, this.quests = Hm, this.compass = Um, this.display = new eH, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.pk = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
          metres: new Map,
          tenths: new Map
        }, this.translate = dm
      }
      setTranslator(mm, Hm) {
        this.translate = mm, this.locale = Hm, this.metresFormat = new Intl.NumberFormat(Hm), this.texts.clear(), this.distanceTexts.metres.clear(), this.distanceTexts.tenths.clear()
      }
      translateCached(mm) {
        let Hm = this.texts.get(mm);
        return void 0 === Hm && (Hm = this.translate(mm), this.texts.set(mm, Hm)), Hm
      }
      distanceText(mm, Hm) {
        const Um = this.distanceTexts[Hm],
          dm = Math.round("tenths" === Hm ? 10 * mm : mm);
        let xm = Um.get(dm);
        if (void 0 === xm) {
          Um.size >= 500 && Um.clear();
          const Am = "tenths" === Hm ? Km(mm, this.locale) : this.metresFormat.format(dm);
          xm = this.translate("skyblockGame:waypointDistance", {
            distance: Am
          }), Um.set(dm, xm)
        }
        return xm
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(mm, Hm, Um) {
        if (this.pk) return;
        if (!mm) return this.snapshot = null, void this.display.render(null);
        const dm = this.map.getSnapshot().map,
          xm = Um.cameraHeading,
          Dm = function(mm) {
            const Hm = mm.trackHalfWidth;
            if (Hm <= 0) return null;
            const Um = mm.screenHalfWidth / (mm.tanHalfFovX * Math.max(.5, Math.cos(mm.pitch))),
              dm = Math.min(Math.atan(.6 * Hm / Um), .75 * am),
              xm = Um * Math.tan(dm),
              Am = am - dm;
            return {
              half: Hm,
              pixelsPerTan: Um,
              knee: dm,
              kneeDistance: xm,
              span: Am,
              bend: Math.max(0, Um * Am / (Math.cos(dm) ** 2 * (Hm - xm)) - 1)
            }
          }({
            ...this.display.compassSize,
            tanHalfFovX: Um.tanHalfFovX,
            pitch: Um.cameraPitch
          }),
          Bm = [];
        if (dm)
          for (const Am of this.compass.frame(mm, xm, Hm)) {
            const mm = km(Am.offset, Dm);
            null !== mm && Bm.push({
              ...Am,
              left: mm
            })
          }
        const Pm = function(mm, Hm) {
            const Um = [],
              dm = mm => "quest" === mm.kind ? mm.distance - 1 : mm.distance,
              xm = [...mm].sort(((mm, Hm) => dm(mm) - dm(Hm) || mm.id.localeCompare(Hm.id)));
            for (const Am of xm) {
              let mm = !1;
              if ("quest" !== Am.kind)
                for (const dm of Um)
                  if (Math.abs(dm.left - Am.left) < Hm) {
                    mm = !0;
                    break
                  } mm || Um.push(Am)
            }
            return Um
          }(Bm, this.display.compassSpacing),
          Lm = function(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Um = null;
            for (const dm of mm) Math.abs(dm.offset) <= Hm && (!Um || dm.distance < Um.distance || dm.distance === Um.distance && Math.abs(dm.offset) < Math.abs(Um.offset)) && (Um = dm);
            return Um
          }(Pm),
          Fm = mm => {
            var Hm;
            return null !== (Hm = mm.displayName) && void 0 !== Hm ? Hm : this.translateCached(mm.nameKey)
          },
          hm = {
            compass: {
              markers: Pm.map((mm => ({
                id: mm.id,
                icon: mm.icon,
                colour: mm.colour,
                name: Fm(mm),
                left: mm.left
              }))),
              cardinals: gH.e.map((mm => {
                let {
                  name: Hm,
                  bearing: Um
                } = mm;
                const dm = km(bm.d.computeShortestRotation(xm, Um), Dm);
                return {
                  name: Hm,
                  left: null !== dm && void 0 !== dm ? dm : 0,
                  hidden: null === dm
                }
              })),
              label: Lm ? `${Fm(Lm)} \xb7 ${this.distanceText(Lm.distance,Lm.distance<10?"tenths":"metres")}` : ""
            },
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== dm && void 0 !== dm && dm.background) {
          const Hm = mm[0] - dm.mapOrigin[0],
            Um = mm[2] - dm.mapOrigin[2],
            [Dm, Bm] = (0, Am.b)(Hm, Um, dm.background.bounds);
          hm.player = {
            left: Dm,
            top: Bm,
            hidden: Dm < 0 || Bm < 0 || Dm > 100 || Bm > 100,
            rotation: (0, Am.d)(xm)
          }
        }
        const {
          waypoint: Rm
        } = this.quests.getSnapshot();
        if ("search" === (null === Rm || void 0 === Rm ? void 0 : Rm.questMarkerIcon) && null !== dm && void 0 !== dm && dm.background) {
          const {
            bounds: mm
          } = dm.background, [Hm, Um] = (0, Am.b)(Rm.position[0] - dm.mapOrigin[0], Rm.position[2] - dm.mapOrigin[2], mm);
          hm.searchArea = {
            left: Hm,
            top: Um,
            width: 6400 / (mm.mapMaxX - mm.mapMinX),
            height: 6400 / (mm.mapMaxZ - mm.mapMinZ),
            shapeSeed: Rm.nameKey
          }
        }
        const lm = this.quests.getNotificationSnapshot(),
          Im = "completion" === (null === lm || void 0 === lm ? void 0 : lm.phase) && !vH(lm.kind);
        if (Rm && !Im) {
          const {
            position: Hm
          } = Rm, dm = Math.hypot(Hm[0] - mm[0], Hm[1] - mm[1], Hm[2] - mm[2]), xm = "talk" === Rm.questMarkerIcon ? Math.min(1, Math.max(0, (10 - dm) / 5)) : 0, Am = Um.projectWorldPosToViewport(Hm), Dm = xm > 0 && Am ? Um.projectWorldPosToViewport([Hm[0], Hm[1] - 1, Hm[2]]) : null, {
            x: Bm,
            y: Pm
          } = null !== Am && void 0 !== Am ? Am : Um.projectWorldPosToScreenPos(Hm);
          hm.waypoint = {
            x: Bm,
            y: Pm,
            text: Am,
            nearness: xm * xm * (3 - 2 * xm),
            blockHeight: Am && Dm ? Dm.y - Am.y : null,
            name: this.translateCached(Rm.nameKey),
            nameKey: Rm.nameKey,
            markerIcon: Rm.questMarkerIcon ? yH[Rm.questMarkerIcon] : "quest",
            popupToken: (null === lm || void 0 === lm ? void 0 : lm.waypointNameKey) === Rm.nameKey ? lm.token : null,
            distance: this.distanceText(dm, "metres"),
            hint: "search" === Rm.questMarkerIcon && Math.hypot(Hm[0] - mm[0], Hm[2] - mm[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = hm, this.display.render(hm)
      }
      dispose() {
        this.pk = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const VH = "skyblockSkillsView";
    class WH extends Lm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Um = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm => mm,
          dm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          xm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm => mm;
        super(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Hm, this.translate = Um, this.locale = dm, this.itemName = xm, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(mm, Hm, Um) {
        this.translate = mm, Hm !== this.locale && (this.numberFormat = new Intl.NumberFormat(Hm)), this.locale = Hm, this.itemName = Um, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(mm) {
        let Hm = this.skillText.get(mm);
        return Hm || (Hm = {
          label: this.translate(`skyblockGame:${mm}`),
          description: this.translate(`skyblockGame:${mm}Description`)
        }, this.skillText.set(mm, Hm)), Hm
      }
      sources(mm) {
        if ("mining" === mm || "fishing" === mm) return this.buildSources(mm);
        let Hm = this.sourceText.get(mm);
        return Hm || (Hm = this.buildSources(mm), this.sourceText.set(mm, Hm)), Hm
      }
      buildSources(mm) {
        const Hm = this.translate;
        return "exploration" === mm ? [Hm("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Hm("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === mm ? [Hm("skyblockGame:logSource", {
          xp: this.number(RH["Maple Log"])
        })] : "combat" === mm ? [Hm("skyblockGame:creatureKillSource"), Hm("skyblockGame:noEnvironmentalXp")] : "farming" === mm ? [Hm("skyblockGame:cropSource", {
          xp: this.number(NH["Wheat|FreshlyGrown"])
        }), Hm("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Hm("skyblockGame:noYoungCropXp")] : Object.entries("mining" === mm ? IH : sH).map((mm => {
          let [Um, dm] = mm;
          return Hm("skyblockGame:itemXpSource", {
            item: this.itemName(Um),
            xp: this.number(dm)
          })
        }))
      }
      number(mm) {
        return this.numberFormat.format(mm)
      }
      benefit(mm, Hm) {
        const Um = PH(mm, Hm);
        return this.translate(Um.translationKey, {
          bonus: this.number(Um.percent)
        })
      }
      ab(mm) {
        if (!this.pk) {
          if ("snapshot" === mm.kind) this.progress = mm.progress, this.pending.clear(), this.recent = null;
          else if ("award" === mm.kind && this.progress) {
            const {
              award: Hm
            } = mm;
            this.progress = {
              ...this.progress,
              [Hm.skill]: Hm.after
            };
            for (const [mm, dm] of this.pending) dm.skill === Hm.skill && this.pending.delete(mm);
            const Um = Hm.after.level > Hm.before.level;
            this.recordGain(Hm.skill, Hm.amount, Um ? ++this.nextLevelUpToken : null), Um && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Hm.skill,
              beforeLevel: Hm.before.level,
              level: Hm.after.level
            })
          } else {
            if ("rejectBlock" === mm.kind) return void this.rejectBlock(mm.position);
            if ("open" === mm.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(mm, Hm, Um) {
        if (!this.progress || this.pk || Um) return;
        const dm = function(mm, Hm) {
          const Um = mm.split("|")[0];
          return "Air" === Hm || Hm === `Barkless ${mm}` ? Object.hasOwn(RH, Um) ? {
            skill: "foraging",
            amount: RH[Um]
          } : "Air" !== Hm ? null : Object.hasOwn(IH, mm) ? {
            skill: "mining",
            amount: IH[mm]
          } : bH(mm) ? {
            skill: "farming",
            amount: 10
          } : kH(mm) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(NH, mm) ? {
            skill: "farming",
            amount: NH[mm]
          } : Object.hasOwn(em, mm) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Hm, "Air");
        if (!dm) return;
        const xm = mm.join(",");
        if (this.pending.has(xm)) return;
        const Am = this.predictedProgress(dm.skill).totalXp + dm.amount;
        Number.isSafeInteger(Am) && (this.pending.set(xm, {
          ...dm,
          expires: this.now() + 2e3
        }), this.recordGain(dm.skill, 0), this.emit())
      }
      rejectBlock(mm) {
        this.pending.delete(mm.join(",")) && this.emit()
      }
      Rb() {
        if (this.pk) return;
        let mm = !1;
        for (const [Hm, Um] of this.pending) Um.expires <= this.now() && (this.pending.delete(Hm), mm = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, mm = !0), mm && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(mm, Hm) {
        var Um, dm;
        let xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Am = (null === (Um = this.recent) || void 0 === Um ? void 0 : Um.skill) === mm && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Dm = (null === (dm = this.recent) || void 0 === dm ? void 0 : dm.skill) === mm && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: mm,
          confirmed: Am + Hm,
          expires: this.now() + 3e3,
          levelUpToken: null !== xm && void 0 !== xm ? xm : Dm
        }
      }
      pendingXp(mm) {
        let Hm = 0;
        for (const Um of this.pending.values()) Um.skill === mm && (Hm += Um.amount);
        return Hm
      }
      predictedProgress(mm) {
        const Hm = this.progress[mm],
          Um = this.pendingXp(mm);
        return Um ? FH(Hm.totalXp + Um, mm) : Hm
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var mm, Hm, Um;
        const dm = this.progress ? Ym.map((mm => {
            const Hm = this.predictedProgress(mm);
            return {
              ...this.text(mm),
              icon: pH[mm],
              benefit: this.benefit(mm, Hm.level),
              sources: this.sources(mm),
              id: mm,
              selected: mm === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Hm.level)
              }),
              xp: null === Hm.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Hm.xpIntoLevel),
                target: this.number(Hm.xpForNextLevel)
              }),
              percent: null === Hm.xpForNextLevel ? 100 : Math.min(100, Hm.xpIntoLevel / Hm.xpForNextLevel * 100)
            }
          })) : [],
          xm = dm.find((mm => {
            var Hm;
            return mm.id === (null === (Hm = this.recent) || void 0 === Hm ? void 0 : Hm.skill)
          })),
          Am = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: dm,
          detail: null !== (mm = dm.find((mm => mm.selected))) && void 0 !== mm ? mm : null,
          overallLevel: this.progress ? Ym.reduce(((mm, Hm) => mm + this.predictedProgress(Hm).level), 0) : null,
          hud: xm && Am > 0 ? {
            skill: xm,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Am)
            }),
            levelUpToken: null !== (Hm = null === (Um = this.recent) || void 0 === Um ? void 0 : Um.levelUpToken) && void 0 !== Hm ? Hm : null,
            colour: KH(xm.id)
          } : null
        }
      }
    }
    const OH = Math.max(1600, 600, 950) + 400,
      fH = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      GH = "skyblockQuestsView",
      wH = "skyblockQuestNotificationView";
    class YH extends Lm {
      constructor(mm, Hm, Um) {
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Bm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(mm, xm, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Hm, this.translate = Um, this.now = Am, this.locale = Dm, this.publishNotification = Bm, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var mm, Hm;
          this.selected = null !== (mm = null === (Hm = this.authoritative) || void 0 === Hm ? void 0 : Hm.trackedQuestId) && void 0 !== mm ? mm : null, this.show()
        }, this.select = mm => {
          this.selected = mm, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const mm = this.snapshot.detail;
          !this.pk && null !== mm && void 0 !== mm && mm.canTrack && (this.trackReplyDeadline = this.now() + dm.e, this.requestTracking(mm.id), this.emit())
        }, this.viewDialogue = () => {
          const mm = this.snapshot.detail;
          var Hm;
          mm && (null === (Hm = this.onViewDialogue) || void 0 === Hm || Hm.call(this, mm.id))
        }, this.notifications = new qH(Am, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.authoritative) || void 0 === Hm ? void 0 : Hm.trackedQuestId) && void 0 !== mm ? mm : null
      }
      notify(mm) {
        !this.pk && this.notifications.enqueue(mm) && this.emitNotification()
      }
      setNotificationsHeld(mm) {
        (this.notifications.setHeld(mm) || mm) && this.emitNotification()
      }
      Rb() {
        var mm, Hm;
        if (this.pk) return;
        this.notifications.Rb() && this.emitNotification();
        let Um = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Um = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Um = !0);
        const dm = iH(this.authoritative);
        null !== dm && void 0 !== dm && null !== (mm = dm.questClock) && void 0 !== mm && mm.running && this.clockText(dm) !== (null === (Hm = this.snapshot.tracked) || void 0 === Hm ? void 0 : Hm.clock) && (Um = !0), Um && this.emit()
      }
      setTranslator(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = mm, this.locale = Hm, this.emitNotification(), this.emit()
      }
      ab(mm) {
        if (!this.pk)
          if ("completion" === mm.kind) this.notify(mm.questCompletion);
          else if ("landmark" === mm.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: mm.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === mm.kind) {
          var Hm, Um, dm;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: mm.npcNoteTitleKey,
            textKey: mm.npcNoteTextKey,
            params: null !== (Hm = mm.npcNoteParams) && void 0 !== Hm ? Hm : {},
            nameKeys: null !== (Um = mm.npcNoteNameKeys) && void 0 !== Um ? Um : {},
            iconItem: null !== (dm = mm.npcNoteIconItem) && void 0 !== dm ? dm : null
          })
        } else if ("open" === mm.kind) this.show();
        else if ("guidance" === mm.kind) this.waypoint = mm.waypoint, this.compassTarget = mm.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === mm.kind) {
          this.authoritative = mm.snapshot, this.notifications.Rb() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Hm = this.trackedStepPulse;
          this.updateTrackedStepPulse(mm.snapshot), this.emit(), this.trackedStepPulse > Hm && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.pk || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var mm;
        return null !== (mm = this.translateWithIcons) && void 0 !== mm ? mm : this.translate
      }
      clockText(mm) {
        const Hm = mm.questClock;
        if (!Hm) return null;
        const Um = Hm.elapsedMs + (Hm.running ? this.now() - this.receivedAt : 0);
        return void 0 === Hm.countdownFromMs ? om(Um, !1) : om(1e3 * Math.ceil(Math.max(0, Hm.countdownFromMs - Um) / 1e3), !1)
      }
      updateTrackedStepPulse(mm) {
        var Hm, Um, dm;
        const xm = iH(mm);
        if (!xm) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Am = mm => xm.subquests.filter((Hm => mm(Hm.status))).map((mm => mm.id)),
          Dm = Am((mm => "completed" === mm || "skipped" === mm)),
          Bm = Am((mm => "locked" !== mm)),
          Pm = (null === (Hm = this.trackedSteps) || void 0 === Hm ? void 0 : Hm.questId) === xm.id && xm.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Pm) {
          const mm = Dm.filter((mm => !Pm.finished.has(mm))),
            Hm = Am((mm => "active" === mm || "ready" === mm)).filter((mm => !Pm.unlocked.has(mm)));
          mm.length > 0 && this.trackedStepPulse++, (mm.length > 0 || Hm.length > 0) && (this.trackedChange = {
            finished: new Set(mm),
            unlocked: new Set(Hm),
            expiresAt: this.now() + OH
          })
        } else {
          var Lm;
          this.trackedStepPulse = (null === (Lm = this.trackedSteps) || void 0 === Lm ? void 0 : Lm.questId) === xm.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: xm.id,
          progress: xm.progress,
          finished: new Set([...null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.finished) && void 0 !== Um ? Um : [], ...Dm]),
          unlocked: new Set([...null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.unlocked) && void 0 !== dm ? dm : [], ...Bm])
        }
      }
      entry(mm, Hm) {
        var Um, dm;
        const xm = mm.id === (null === (Um = this.authoritative) || void 0 === Um ? void 0 : Um.trackedQuestId),
          Am = null !== this.trackReplyDeadline,
          Dm = this.questTextTranslator(),
          Bm = mm.subquests.map((Hm => {
            var Um, dm, Am, Bm, Pm, Lm;
            const Fm = null !== (Um = Hm.handInNpcName) && void 0 !== Um ? Um : mm.giverName,
              hm = this.translate("skyblockGame:progress", {
                current: Hm.progress.toLocaleString(this.locale),
                target: Hm.target.toLocaleString(this.locale)
              }),
              bm = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Fm ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Hm.status],
              am = "active" === Hm.status || "ready" === Hm.status;
            return {
              id: Hm.id,
              name: QH(Dm, Hm.nameKey, Hm.nameParams),
              description: QH(Dm, Hm.descriptionKey, Hm.descriptionParams),
              progress: hm,
              status: Hm.status,
              statusLabel: bm ? this.translate(bm, {
                npc: Fm
              }) : hm,
              iconItem: am && null !== (dm = Hm.questIconItem) && void 0 !== dm ? dm : null,
              barPercent: "active" === Hm.status && Hm.showsProgressBar ? Math.min(100, 100 * Hm.progress / Hm.target) : null,
              justFinished: xm && null !== (Am = null === (Bm = this.trackedChange) || void 0 === Bm ? void 0 : Bm.finished.has(Hm.id)) && void 0 !== Am && Am,
              justUnlocked: xm && null !== (Pm = null === (Lm = this.trackedChange) || void 0 === Lm ? void 0 : Lm.unlocked.has(Hm.id)) && void 0 !== Pm && Pm
            }
          }));
        return {
          id: mm.id,
          name: QH(Dm, mm.nameKey, mm.nameParams),
          description: QH(Dm, mm.descriptionKey, mm.descriptionParams),
          progress: Hm ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: mm.progress.toLocaleString(this.locale),
            target: mm.target.toLocaleString(this.locale)
          }),
          completed: Hm,
          tracked: xm,
          selected: mm.id === this.selected,
          canTrack: !Hm && !xm && !Am,
          trackLabel: this.translate(xm ? "skyblockGame:trackingQuest" : Am ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== mm.id,
          subquests: Bm,
          focusStep: null !== (dm = Bm.find((mm => null !== mm.barPercent))) && void 0 !== dm ? dm : null,
          clock: this.clockText(mm)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm;
        const Fm = [...null !== (mm = null === (Hm = this.authoritative) || void 0 === Hm ? void 0 : Hm.active) && void 0 !== mm ? mm : [], ...null !== (Um = null === (dm = this.authoritative) || void 0 === dm ? void 0 : dm.completed) && void 0 !== Um ? Um : []];
        var hm, bm, am, km;
        Fm.some((mm => mm.id === this.selected)) || (this.selected = null !== (hm = null !== (bm = null === (am = this.authoritative) || void 0 === am ? void 0 : am.trackedQuestId) && void 0 !== bm ? bm : null === (km = Fm[0]) || void 0 === km ? void 0 : km.id) && void 0 !== hm ? hm : null);
        const Rm = null !== (xm = null === (Am = this.authoritative) || void 0 === Am ? void 0 : Am.active.map((mm => this.entry(mm, !1)))) && void 0 !== xm ? xm : [];
        Rm.sort(((mm, Hm) => Number(Hm.tracked) - Number(mm.tracked)));
        const lm = null !== (Dm = null === (Bm = this.authoritative) || void 0 === Bm ? void 0 : Bm.completed.map((mm => this.entry(mm, !0)))) && void 0 !== Dm ? Dm : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Rm,
          completed: lm,
          completedExpanded: this.completedExpanded,
          detail: null !== (Pm = [...Rm, ...lm].find((mm => mm.selected))) && void 0 !== Pm ? Pm : null,
          tracked: null !== (Lm = Rm.find((mm => mm.tracked))) && void 0 !== Lm ? Lm : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function iH(mm) {
      var Hm;
      return null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.active.find((Hm => Hm.id === mm.trackedQuestId))) && void 0 !== Hm ? Hm : null
    }
    const mU = "skyblockDungeonsView";
    class HU extends Lm {
      constructor(mm, Hm) {
        let Um = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Hm, this.locale = Um, this.requestEnter = dm, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            Hm = null === mm || void 0 === mm ? void 0 : mm.difficulties[this.pageIndex];
          void 0 !== Hm && null !== Hm.unlockedBoss && (this.close(), this.requestEnter(mm.id, Hm.difficulty))
        }
      }
      setTranslator(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = mm, this.locale = Hm, this.emit()
      }
      ab(mm) {
        var Hm, Um;
        if (!this.pk) return "open" === mm.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== mm.kind ? "snapshot" === mm.kind && (this.authoritative = mm.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Hm = null === (Um = this.pickerEntry()) || void 0 === Um ? void 0 : Um.difficulties.length) && void 0 !== Hm ? Hm : 1) - 1)), null === mm.snapshot && this.open ? this.close() : this.emit()) : this.choose(mm.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(mm) {
        var Hm;
        const Um = null === (Hm = this.authoritative) || void 0 === Hm ? void 0 : Hm.dungeons.find((Hm => Hm.id === mm));
        void 0 !== Um ? this.open && this.pickerDungeonId === mm || (this.pickerDungeonId = mm, this.pageIndex = Math.max(0, Um.difficulties.findLastIndex((mm => null !== mm.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${mm}`)
      }
      turnTo(mm) {
        var Hm, Um;
        const dm = null !== (Hm = null === (Um = this.pickerEntry()) || void 0 === Um ? void 0 : Um.difficulties.length) && void 0 !== Hm ? Hm : 0;
        mm < 0 || mm >= dm || mm === this.pageIndex || (this.pageIndex = mm, this.emit())
      }
      pickerEntry() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.authoritative) || void 0 === Hm ? void 0 : Hm.dungeons.find((mm => mm.id === this.pickerDungeonId))) && void 0 !== mm ? mm : null
      }
      difficulty(mm) {
        const Hm = mm.completions > 0,
          Um = null === mm.bestMs ? null : om(mm.bestMs);
        return {
          difficulty: mm.difficulty,
          label: this.translate(Cm[mm.difficulty]),
          colour: nm[mm.difficulty],
          beaten: Hm,
          bestTime: Um,
          completions: mm.completions,
          summary: Hm ? [null === Um ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Um
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: mm.completions.toLocaleString(this.locale)
          })].filter((mm => null !== mm)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(mm) {
        const Hm = mm.difficulties.map((mm => this.difficulty(mm))),
          Um = Hm.filter((mm => mm.beaten)).length;
        return {
          id: mm.id,
          name: this.translate(mm.nameKey),
          selected: mm.id === this.selected,
          beatenSummary: `${Um} / ${Hm.length}`,
          difficulties: Hm
        }
      }
      picker() {
        const mm = this.pickerEntry();
        if (null === mm || 0 === mm.difficulties.length) return null;
        const Hm = mm.difficulties.map(((Hm, Um) => {
          var dm, xm, Am, Dm;
          const Bm = Hm.unlockedBoss,
            Pm = null === Bm ? this.lockedHint(mm, Um) : null;
          return {
            ...this.difficulty(Hm),
            unlocked: null !== Bm,
            bossName: null === Bm ? null : this.translate(Bm.bossNameKey),
            bossMobType: null !== (dm = null === Bm || void 0 === Bm ? void 0 : Bm.bossMobType) && void 0 !== dm ? dm : null,
            bossMobVariation: null !== (xm = null === Bm || void 0 === Bm ? void 0 : Bm.bossMobVariation) && void 0 !== xm ? xm : null,
            lockedHint: null !== (Am = null === Pm || void 0 === Pm ? void 0 : Pm.text) && void 0 !== Am ? Am : null,
            lockedHintHighlight: null !== (Dm = null === Pm || void 0 === Pm ? void 0 : Pm.highlight) && void 0 !== Dm ? Dm : null,
            current: Um === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(mm.nameKey),
          pages: Hm,
          page: Hm[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Hm.length - 1
        }
      }
      lockedHint(mm, Hm) {
        var Um, dm, xm;
        if (0 === Hm && "number" === typeof mm.combatLevelLock) {
          const Hm = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: mm.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Hm,
            colour: KH("combat"),
            icon: pH.combat
          })
        }
        const Am = null !== (Um = null === (dm = this.authoritative) || void 0 === dm ? void 0 : dm.dungeons) && void 0 !== Um ? Um : [],
          Dm = Hm > 0 ? mm : null !== (xm = Am[Am.indexOf(mm) - 1]) && void 0 !== xm ? xm : null,
          Bm = Hm > 0 ? mm.difficulties[Hm - 1] : null === Dm || void 0 === Dm ? void 0 : Dm.difficulties[0];
        if (null === Dm || void 0 === Bm) return null;
        const Pm = this.translate(Dm.nameKey);
        if (null === Bm.unlockedBoss) return Dm === mm ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Bm.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Pm
        }, Bm.difficulty);
        const Lm = this.translate(Bm.unlockedBoss.bossNameKey);
        return Dm === mm ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Lm
        }, Bm.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Lm,
            dungeon: Pm
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(mm, Hm, Um) {
        return this.hintHighlighting(mm, Hm, "difficulty", {
          name: this.translate(Cm[Um]),
          colour: nm[Um],
          icon: null
        })
      }
      hintHighlighting(mm, Hm, Um, dm) {
        let {
          name: xm,
          colour: Am,
          icon: Dm
        } = dm;
        const Bm = this.translate(mm, {
          ...Hm,
          [Um]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(mm, {
            ...Hm,
            [Um]: xm
          }),
          highlight: 2 === Bm.length ? {
            before: Bm[0],
            name: xm,
            after: Bm[1],
            colour: Am,
            icon: Dm
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var mm, Hm, Um;
        const dm = null !== (mm = null === (Hm = this.authoritative) || void 0 === Hm ? void 0 : Hm.dungeons) && void 0 !== mm ? mm : [];
        var xm, Am;
        dm.some((mm => mm.id === this.selected)) || (this.selected = null !== (xm = null === (Am = dm[0]) || void 0 === Am ? void 0 : Am.id) && void 0 !== xm ? xm : null);
        const Dm = dm.map((mm => this.entry(mm)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Dm,
          detail: null !== (Um = Dm.find((mm => mm.selected))) && void 0 !== Um ? Um : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const UU = ["mining", "farming", "foraging", "fishing", "combat"],
      dU = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      xU = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function AU() {
      for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
      return Hm.map(((mm, Hm) => ({
        amount: mm,
        coins: dU[Hm],
        xp: xU[Hm]
      })))
    }
    const DU = AU(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      BU = AU(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      PU = AU(50, 100, 250, 500, 1e3, 2500, 5e3),
      LU = AU(25, 50, 100, 250, 500, 1e3),
      FU = AU(10, 25, 50, 100, 250, 500, 1e3),
      hU = AU(1, 5, 10, 25, 50);

    function bU(mm, Hm) {
      return {
        id: mm,
        category: "fishing",
        item: Hm,
        drops: [Hm],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FU
      }
    }
    const aU = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: BU
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: PU
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: PU
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: LU
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: LU
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: BU
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: DU
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: DU
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: DU
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: PU
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: BU
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: BU
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: BU
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: PU
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: PU
      }, bU("wheatfish", "Wheatfish"), bU("darter", "Darter"), bU("sunset_minnow", "Sunset Minnow"), bU("root_flounder", "Root Flounder"), bU("greenfin_loach", "Greenfin Loach"), bU("red_strongfish", "Red Strongfish"), bU("green_strongfish", "Green Strongfish"), bU("boomerang_fish", "Boomerang Fish"), bU("seahorse", "Seahorse"), bU("spined_stickleback", "Spined Stickleback"), bU("moon_strongfish", "Moon Strongfish"), bU("boulder_bass", "Boulder Bass"), bU("grass_snapper", "Grass Snapper"), bU("crystal_wheatfish", "Crystalized Wheatfish", hU), bU("moonstone_pupfish", "Moonstone Pupfish", hU), bU("reedglass_minnow", "Reedglass Minnow"), bU("mangrove_herring", "Mangrove Herring"), bU("mudline_perch", "Mudline Perch"), bU("coastal_mullet", "Coastal Mullet"), bU("reef_sardine", "Reef Sardine"), bU("root_perch", "Root Perch"), bU("driftwood_catfish", "Driftwood Catfish"), bU("aether_minnow", "Aether Minnow"), bU("needlefish", "Tri-Pointed Needlefish"), bU("threadfin_bream", "Threadfin Bream"), bU("mudbelly_tilapia", "Mudbelly Tilapia"), bU("rotslab_eel", "Rotslab Eel"), bU("polarflash_electron", "Polarflash Electron"), bU("mireback_carp", "Mireback Carp"), bU("blackwater_bream", "Blackwater Bream"), bU("stone_grouper", "Stone Grouper"), bU("shadeback_ray", "Shadeback Ray"), bU("glacial_silverfish", "Glacial Silverfish"), bU("hatchetfish", "Hatchetfish"), bU("moonlit_boomerang", "Moonlit Boomerang Fish"), bU("murkborne_ray", "Murkborne Ray"), bU("bamboo_catfish", "Bamboo Catfish"), bU("mossback_arapaima", "Mossback Arapaima"), bU("murk_stingray", "Murk Stingray"), bU("channel_sawfish", "Channel Sawfish"), bU("boned_sturgeon", "Boned Sturgeon"), bU("oarfish", "Oarfish"), bU("snakehead", "Snakehead", hU), bU("eldertide_leviathan", "Eldertide Leviathan", hU), bU("pithead", "Pithead"), bU("electric_eel", "Electric Eel"), bU("shadow_darter", "Shadow Darter"), bU("abyss_carp", "Abyss Carp"), bU("nomai_moray", "Nomai Moray"), bU("silver_dragonfish", "Silver Dragonfish"), bU("giant_moray", "Giant Moray"), bU("coelacanth", "Coelacanth", hU), bU("frost_herring", "Frost Herring"), bU("permafrost_halibut", "Permafrost Halibut"), bU("glacial_lanternfish", "Glacial Lanternfish"), bU("frozen_grenadier", "Frozen Grenadier"), bU("blackfin_icefish", "Blackfin Icefish"), bU("moonfish", "Moonfish"), bU("alpha_strongfish", "Alpha Moon Strongfish"), bU("deep_lanternfish", "Deepwater Lanternfish", hU), bU("pearlescent_moonfish", "Pearlescent Moonfish", hU), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: BU
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: LU
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: LU
      }],
      kU = (new Map(aU.map((mm => [mm.id, mm]))), new Map),
      RU = new Map;
    for (const SB of aU) {
      for (const [mm, Hm] of Object.entries(null !== (lU = SB.blocks) && void 0 !== lU ? lU : {})) {
        var lU;
        kU.set(mm, {
          collection: SB,
          amount: Hm
        })
      }
      for (const mm of null !== (IU = SB.drops) && void 0 !== IU ? IU : []) {
        var IU;
        RU.set(mm, SB)
      }
    }

    function NU(mm, Hm) {
      let Um = 0;
      for (; Um < mm.tiers.length && Hm >= mm.tiers[Um].amount;) Um++;
      return Um
    }
    const sU = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function pU(mm) {
      return sU[mm - 1]
    }
    const MU = "skyblockCollectionsView";
    class KU extends Lm {
      constructor(mm, Hm) {
        let Um = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mm => mm;
        super(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Hm, this.locale = Um, this.itemName = dm, this.counts = null, this.category = "mining", this.selected = aU[0].id, this.snapshot = {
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
      setTranslator(mm, Hm, Um) {
        this.translate = mm, this.locale = Hm, this.itemName = Um, this.emit()
      }
      ab(mm) {
        if (!this.pk)
          if ("collOpen" !== mm.kind) {
            (mm.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Hm, Um] of mm.collCounts) this.counts.set(Hm, Um);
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
        const Hm = this.inCategory(this.category).map((mm => this.collectionView(mm))),
          Um = aU.reduce(((mm, Hm) => mm + this.tierOf(Hm)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: UU.map((mm => this.categoryView(mm))),
          collections: Hm,
          detail: null !== (mm = Hm.find((mm => mm.selected))) && void 0 !== mm ? mm : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Um)
          })
        }
      }
      categoryView(mm) {
        const Hm = this.inCategory(mm),
          Um = Hm.reduce(((mm, Hm) => mm + this.tierOf(Hm)), 0),
          dm = Hm.reduce(((mm, Hm) => mm + Hm.tiers.length), 0);
        return {
          id: mm,
          label: this.translate(`skyblockGame:${mm}`),
          icon: pH[mm],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Um),
            target: this.number(dm)
          }),
          selected: mm === this.category
        }
      }
      collectionView(mm) {
        var Hm, Um;
        const dm = null !== (Hm = this.counts.get(mm.id)) && void 0 !== Hm ? Hm : 0,
          xm = NU(mm, dm),
          Am = null !== (Um = mm.tiers[xm]) && void 0 !== Um ? Um : null,
          Dm = 0 === xm ? 0 : mm.tiers[xm - 1].amount;
        return {
          id: mm.id,
          name: this.itemName(mm.item),
          icon: mm.item,
          selected: mm.id === this.selected,
          locked: 0 === dm,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(dm)
          }),
          tier: 0 === xm ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(xm),
          percent: null === Am ? 100 : Math.min(100, (dm - Dm) / (Am.amount - Dm) * 100),
          progress: null === Am ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(dm),
            target: this.number(Am.amount)
          }),
          nextReward: null === Am ? null : this.reward(mm, Am.coins, Am.xp)
        }
      }
      reward(mm, Hm, Um) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Hm),
          xp: this.number(Um),
          skill: this.translate(`skyblockGame:${mm.category}`)
        })
      }
      tierLabel(mm) {
        return this.translate("skyblockGame:collectionTier", {
          tier: pU(mm)
        })
      }
      tierOf(mm) {
        var Hm;
        return NU(mm, null !== (Hm = this.counts.get(mm.id)) && void 0 !== Hm ? Hm : 0)
      }
      inCategory(mm) {
        return aU.filter((Hm => Hm.category === mm))
      }
      number(mm) {
        return mm.toLocaleString(this.locale)
      }
    }
    const QU = "skyblockPortalTransitView",
      qU = "skyblockPortalArrival";
    class cU {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Oh = mm, this.storage = Hm, this.now = Um, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      ab(mm) {
        const Hm = {
          zoneNameKey: mm.transitZoneNameKey,
          variation: mm.transitZoneVariation,
          colour: mm.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(qU, Hm), this.show("departure", Hm.zoneNameKey, Hm.colour, mm.transitDurationMs, mm.transitDurationMs + 1500, (() => {
          this.storage.removeItem(qU)
        }))
      }
      resumeArrival(mm) {
        const Hm = this.storage.getItem(qU);
        this.storage.removeItem(qU), null === Hm || Hm.variation !== mm || this.now() - Hm.departedAt > 3e4 || this.show("arrival", Hm.zoneNameKey, Hm.colour, 3200, 2e4)
      }
      finishArrival(mm) {
        var Hm;
        "arrival" === (null === (Hm = this.view) || void 0 === Hm ? void 0 : Hm.phase) && this.view.token === mm && (this.clearTimer(), this.view = null, this.Oh(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(mm, Hm, Um, dm, xm, Am) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: mm,
          zoneNameKey: Hm,
          colour: Um,
          durationMs: dm
        }, this.Oh(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Oh(null), null === Am || void 0 === Am || Am()
        }), xm)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const vU = "skyblockDailyRewardView",
      XU = "skyblockDailyRewardCoin";
    class tU {
      constructor(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Dm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Bm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Pm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Oh = mm, this.isBusy = Hm, this.holdQuestPopups = Um, this.onHeldCoinsChanged = dm, this.onCoinLanded = xm, this.onStarted = Am, this.onFinished = Dm, this.onItemLanded = Bm, this.now = Pm, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.playing) || void 0 === Hm ? void 0 : Hm.view) && void 0 !== mm ? mm : null
      }
      getHeldCoins() {
        var mm, Hm;
        let Um = 0;
        for (const dm of this.held) Um += dm.coins;
        return Um - (null !== (mm = null === (Hm = this.playing) || void 0 === Hm ? void 0 : Hm.released) && void 0 !== mm ? mm : 0)
      }
      ab(mm) {
        "dailyRewardClaimed" !== mm.kind ? (this.queue.push(mm), this.Rb()) : this.held.push({
          coins: mm.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Rb() {
        const mm = this.now();
        if (null === this.playing) return this.releaseUnshown(mm), void this.startNext(mm);
        const Hm = this.playing,
          Um = mm - Hm.startedAt,
          dm = Hm.view.flyingCoins,
          xm = function(mm, Hm) {
            let Um = 0;
            for (; Um < Hm && ZU(Um, Hm) <= mm;) Um++;
            return Um
          }(Um, dm);
        if (xm !== Hm.landed) {
          for (let mm = xm - Hm.landed > 2 ? xm - 1 : Hm.landed; mm < xm; mm++) this.onCoinLanded(mm, dm);
          Hm.landed = xm, Hm.released = Math.round(Hm.view.coins * xm / dm), this.onHeldCoinsChanged()
        }
        for (; Hm.itemsLanded < Hm.view.items.length && 2e3 + 160 * Hm.itemsLanded + 630 <= Um;) this.onItemLanded(Hm.itemsLanded), Hm.itemsLanded++;
        Um >= Hm.view.durationMs && (this.finish(), this.startNext(mm))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Oh(null)
      }
      startNext(mm) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Hm = this.queue.shift();
        this.token++;
        const Um = {
          token: this.token,
          day: Hm.dailyRewardDay,
          coins: Hm.dailyRewardCoins,
          items: Hm.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Hm.dailyRewardDay === tm ? 24 : 14
        };
        this.playing = {
          view: Um,
          startedAt: mm,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Oh(Um), this.onStarted(Um)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Oh(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(mm) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const Hm = this.held.length;
        this.held = this.held.filter((Hm => mm - Hm.receivedAt < 6e4)), this.held.length !== Hm && this.onHeldCoinsChanged()
      }
    }

    function jU(mm, Hm) {
      return 450 + 715 * mm / (Hm - 1)
    }

    function ZU(mm, Hm) {
      return jU(mm, Hm) + 650
    }
    const CU = "skyblockMailboxView";
    class nU {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Oh = mm, this.isBusy = Hm, this.onStarted = Um, this.now = dm, this.waiting = [], this.playing = null, this.token = 0, this.itemName = mm => mm
      }
      getSnapshot() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.playing) || void 0 === Hm ? void 0 : Hm.view) && void 0 !== mm ? mm : null
      }
      setItemName(mm) {
        this.itemName = mm
      }
      ab(mm) {
        this.waiting.push(...mm.mailLetters), this.Rb()
      }
      Rb() {
        const mm = this.now();
        null !== this.playing && mm - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Oh(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(mm)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Oh(null)
      }
      start(mm) {
        const Hm = this.waiting.slice(0, 3);
        this.token++;
        const Um = {
          token: this.token,
          letters: Hm.map((mm => this.toView(mm))),
          more: this.waiting.length - Hm.length,
          durationMs: 4500 + 700 * Hm.length
        };
        this.waiting = [], this.playing = {
          view: Um,
          startedAt: mm
        }, this.Oh(Um), this.onStarted(Um)
      }
      toView(mm) {
        return {
          coins: mm.mailCoins,
          items: mm.mailItems.map((mm => {
            var Hm;
            return {
              itemName: mm.mailItemName,
              amount: mm.mailItemAmount,
              label: null !== (Hm = mm.mailItemLabel) && void 0 !== Hm ? Hm : this.itemName(mm.mailItemName)
            }
          })),
          reasonKey: mm.mailReasonKey,
          reasonParams: mm.mailReasonParams
        }
      }
    }
    const oU = "skyblockQuestGraphView",
      zU = "skyblockDevQuestJump";

    function JU(mm) {
      if (0 === mm.length) return "";
      const Hm = [`M ${mm[0].x} ${mm[0].y}`];
      for (let dm = 1; dm < mm.length - 1; dm++) {
        const Um = mm[dm + 1];
        Hm.push(`Q ${mm[dm].x} ${mm[dm].y} ${(mm[dm].x+Um.x)/2} ${(mm[dm].y+Um.y)/2}`)
      }
      const Um = mm[mm.length - 1];
      return Hm.push(`L ${Um.x} ${Um.y}`), Hm.join(" ")
    }

    function uU(mm, Hm) {
      return mm < Hm ? `${mm}|${Hm}` : `${Hm}|${mm}`
    }
    class TU extends Lm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Dm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Bm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(mm, Um, dm), this.translate = Hm, this.requestJump = xm, this.requestArrive = Am, this.storage = Dm, this.now = Bm, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      ab(mm) {
        if (!this.pk)
          if ("graph" !== mm.kind) {
            if ("jumping" === mm.kind) {
              const Hm = {
                questId: mm.graphQuestId,
                variation: mm.graphVariation,
                completes: mm.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(zU, Hm)
            }
          } else {
            const Hm = ++this.graphCount;
            Um.e(168).then((() => Um(10223))).then((Um => {
              let {
                default: dm
              } = Um;
              this.pk || Hm !== this.graphCount || (this.layout = function(mm, Hm, Um) {
                var dm, xm;
                const Am = new mm.graphlib.Graph;
                Am.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Am.setDefaultEdgeLabel((() => ({})));
                const Dm = new Set;
                for (const Fm of Hm) Dm.add(Fm.graphQuestId), Am.setNode(Fm.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Bm = Um.filter((mm => Dm.has(mm.graphFromId) && Dm.has(mm.graphToId) && mm.graphFromId !== mm.graphToId)),
                  Pm = new Map;
                for (const Fm of [...Bm].sort(((mm, Hm) => Number("awaits" === mm.graphEdgeKind) - Number("awaits" === Hm.graphEdgeKind)))) {
                  const mm = uU(Fm.graphFromId, Fm.graphToId);
                  Pm.has(mm) || (Pm.set(mm, Fm), Am.setEdge(Fm.graphFromId, Fm.graphToId))
                }
                mm.layout(Am);
                const Lm = Am.graph();
                return {
                  width: Math.ceil(null !== (dm = Lm.width) && void 0 !== dm ? dm : 0),
                  height: Math.ceil(null !== (xm = Lm.height) && void 0 !== xm ? xm : 0),
                  nodes: Hm.map((mm => {
                    var Hm, Um;
                    const dm = Am.node(mm.graphQuestId);
                    return {
                      node: mm,
                      left: (null !== (Hm = dm.x) && void 0 !== Hm ? Hm : 0) - 95,
                      top: (null !== (Um = dm.y) && void 0 !== Um ? Um : 0) - 26
                    }
                  })),
                  edges: Bm.map((mm => {
                    var Hm;
                    const Um = Pm.get(uU(mm.graphFromId, mm.graphToId)),
                      dm = null !== (Hm = Am.edge(Um.graphFromId, Um.graphToId).points) && void 0 !== Hm ? Hm : [];
                    return {
                      edge: mm,
                      key: `${mm.graphFromId}|${mm.graphToId}|${mm.graphEdgeKind}`,
                      path: JU(Um.graphFromId === mm.graphFromId ? dm : [...dm].reverse())
                    }
                  })),
                  plans: new Map(Hm.map((mm => [mm.graphQuestId, new Set([mm.graphQuestId, ...mm.graphPlanIds])])))
                }
              }(dm, mm.graphNodes, mm.graphEdges), this.show())
            })).catch((mm => {
              console.error("The quest graph could not be laid out", mm)
            }))
          }
      }
      resumeJump(mm) {
        const Hm = this.storage.getItem(zU);
        this.storage.removeItem(zU), null === Hm || Hm.variation !== mm || this.now() - Hm.departedAt > 6e4 || this.requestArrive(Hm.questId, Hm.completes)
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
        var mm, Hm;
        return null !== (mm = null === this.hoveredId || null === (Hm = this.layout) || void 0 === Hm ? void 0 : Hm.plans.get(this.hoveredId)) && void 0 !== mm ? mm : new Set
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
        const Hm = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: mm.width,
          height: mm.height,
          nodes: mm.nodes.map((mm => {
            let {
              node: Um,
              left: dm,
              top: xm
            } = mm;
            return {
              id: Um.graphQuestId,
              name: this.translate(Um.graphNameKey),
              detail: null === Um.graphGiverName ? Um.graphZoneId : `${Um.graphGiverName} \xb7 ${Um.graphZoneId}`,
              state: Um.graphState,
              left: dm,
              top: xm,
              inPlan: Hm.has(Um.graphQuestId),
              hovered: Um.graphQuestId === this.hoveredId
            }
          })),
          edges: mm.edges.map((mm => {
            let {
              edge: Um,
              key: dm,
              path: xm
            } = mm;
            return {
              key: dm,
              kind: Um.graphEdgeKind,
              path: xm,
              inPlan: Hm.has(Um.graphFromId) && Hm.has(Um.graphToId)
            }
          })),
          planning: Hm.size > 0
        }
      }
    }
    var eU = Um(10606);
    const SU = 250,
      rU = 2150,
      gU = -2.8,
      yU = 2.2,
      EU = -27,
      VU = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      WU = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      OU = Math.round(50 + 1e3 * (WU.delay + WU.period / 2)),
      fU = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      GU = Array.from({
        length: 26
      }, ((mm, Hm) => {
        const Um = 2.39996 * Hm,
          dm = .5 + .618034 * Hm % 1 * .23,
          xm = Hm % 3 !== 2;
        return {
          rune: xm ? fU[7 * Hm % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Um)*dm).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Um)*dm).toFixed(3)})`,
            "--spin": 40 * (Hm % 5 - 2) + "deg",
            "--size": (xm ? 1 + Hm % 4 * .2 : .3 + Hm % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Hm%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Hm%3).toFixed(2)}s`
          }
        }
      }));

    function wU(mm, Hm) {
      return Array.from({
        length: 30 + 3 * mm + (Hm ? 10 : 0)
      }, ((mm, Hm) => {
        const Um = Hm < 4,
          dm = Um ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          xm = Um ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Am = Um ? 2.2 : .6 + Math.random(),
          Dm = Um ? .3 : Math.random() < .5 ? .16 : .24,
          Bm = Um ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": dm,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${xm.toFixed(2)}rem`,
          "--length": `${Am.toFixed(2)}rem`,
          "--width": `${Dm}rem`,
          "--duration": `${Math.round(Bm)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function YU(mm) {
      let {
        zeta: Hm,
        period: Um
      } = mm;
      const dm = 2 * Math.PI / Um;
      return {
        w: dm,
        decay: Hm * dm / Math.sqrt(1 - Hm * Hm)
      }
    }
    let iU = !1;

    function md() {
      if (iU) return;
      iU = !0;
      const mm = document.createElement("style");
      mm.textContent = function() {
        const mm = YU(VU),
          Hm = YU(WU),
          Um = Hm => Math.exp(-mm.decay * Hm) * Math.sin(mm.w * Hm),
          dm = Um(Math.atan(mm.w / mm.decay) / mm.w),
          xm = .25,
          Am = 2.15,
          Dm = Math.round(215),
          Bm = [];
        for (let Pm = 0; Pm <= Dm; Pm++) {
          const mm = Pm / Dm * Am;
          let Lm = Math.sin(Math.min(mm, xm) / xm * Math.PI / 2) ** 2,
            Fm = 0,
            hm = 1,
            bm = 1 - .2 * Lm,
            am = 1;
          if (mm >= xm) {
            const Dm = mm - xm,
              Bm = Math.max(0, Dm - .05);
            Lm = Math.exp(-Bm / .05), Fm = Um(Bm + VU.lead * (1 - Math.exp(-Bm / VU.rush))) / dm;
            const Pm = Bm - WU.delay,
              km = Pm <= 0 ? 0 : 1 - Math.exp(-Hm.decay * Pm) * (Math.cos(Hm.w * Pm) + Hm.decay / Hm.w * Math.sin(Hm.w * Pm)),
              Rm = Math.max(0, (mm - 1.77) / (Am - 1.77));
            hm = (1 + (WU.to - 1) * km) * (1 + .08 * Rm), bm = 1.1 + 1.5 * Math.exp(-Dm / .07) + .3 * Math.exp(-(((1e3 * Dm - OU) / 100) ** 2)) + .8 * Rm, am = 1 - Rm ** 1.5
          }
          const km = .15 * Lm + gU * Fm,
            Rm = -.1 * Lm + yU * Fm,
            lm = 3 * Lm + EU * Fm;
          Bm.push(`${(Pm/Dm*100).toFixed(3)}% { opacity: ${am.toFixed(3)}; transform: translate(${km.toFixed(3)}rem, ${Rm.toFixed(3)}rem) rotate(${lm.toFixed(2)}deg) scale(${hm.toFixed(3)}); filter: brightness(${bm.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Bm.join(" ")} }`
      }(), document.head.append(mm)
    }
    const Hd = "skyblockForgeView",
      Ud = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class dd extends Lm {
      constructor(mm, Hm, Um, xm, Am) {
        super(mm, Um, xm), this.translate = Hm, this.requestForge = Am, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (mm, Hm) => {
          var Um, dm;
          null !== this.forging || (null !== (Um = this.owned[(0, eU.o)(Hm, mm)]) && void 0 !== Um ? Um : 0) <= 0 || (this.selected[mm] = this.selected[mm] === Hm ? null : Hm, this.status = null, null === (dm = this.onPartSelected) || void 0 === dm || dm.call(this), this.emit())
        }, this.forge = mm => {
          var Hm, Um;
          const xm = this.selectedParts();
          if (null === xm || this.awaitingReply || null !== this.forging || !this.open) return;
          const Am = (0, eU.n)(xm);
          if (null === Am || Am.coalCost > this.coal) return;
          const Dm = this.preview(Am),
            Bm = null !== (Hm = null === (Um = this.onForgeStarted) || void 0 === Um ? void 0 : Um.call(this, Dm.tier, Dm.named, mm)) && void 0 !== Hm ? Hm : () => {};
          if (this.dropArrival(), mm) {
            const mm = {
              id: ++this.forgeId,
              preview: Dm,
              timers: [],
              stopSounds: Bm,
              landed: !1,
              reply: null
            };
            mm.timers.push(setTimeout((() => {
              mm.landed = !0, null !== mm.reply && (this.apply(mm.reply), mm.reply = null, this.emit())
            }), SU), setTimeout((() => {
              this.finishForge(mm)
            }), rU)), this.forging = mm
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), dm.e), this.emit(), this.requestForge(xm)
        }, this.snapshot = this.buildSnapshot()
      }
      ab(mm) {
        var Hm;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === mm.forgeMessageKind) return this.dropForge(), this.apply(mm), this.status = null, this.show(), void(null === (Hm = this.onOpened) || void 0 === Hm || Hm.call(this));
        const Um = this.forging;
        if (null !== Um && null !== mm.forgeRefusalKey) this.dropForge();
        else if (null !== Um && !Um.landed) return void(Um.reply = mm);
        this.apply(mm), this.emit()
      }
      apply(mm) {
        if (this.owned = mm.forgeOwnedParts, this.coal = mm.forgeCoalOwned, this.keepSelectionOwned("open" === mm.forgeMessageKind), null !== mm.forgeForgedSwordId) {
          var Hm;
          const Um = (0, eU.n)(mm.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.displayName) && void 0 !== Hm ? Hm : ""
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
        var Hm;
        this.forging = null;
        const Um = this.selectedParts(),
          dm = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: mm.id,
          sameSword: null !== Um && (null === (Hm = (0, eU.n)(Um)) || void 0 === Hm ? void 0 : Hm.displayName) === mm.preview.name,
          timer: dm
        }, this.emit()
      }
      dropForge() {
        const mm = this.forging;
        if (null !== mm) {
          this.forging = null;
          for (const Hm of mm.timers) clearTimeout(Hm);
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
        var mm, Hm, Um;
        const dm = this.selectedParts(),
          xm = null === dm ? null : (0, eU.n)(dm),
          Am = null !== (mm = null === (Hm = this.forging) || void 0 === Hm ? void 0 : Hm.preview) && void 0 !== mm ? mm : null === xm ? null : this.preview(xm);
        return {
          enabled: this.received,
          open: this.open,
          slots: eU.k.map((mm => ({
            kind: mm,
            label: this.translate(Ud[mm]),
            parts: this.partsFor(mm)
          }))),
          coalOwned: this.coal,
          preview: Am,
          unformedSword: eU.h[null !== (Um = this.selected.Blade) && void 0 !== Um ? Um : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((mm => mm > 0)),
          canForge: null !== Am && !Am.coalShort && !this.awaitingReply && null === this.forging,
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
        const Hm = [];
        for (const dm of eU.f) {
          var Um;
          const xm = (0, eU.o)(dm, mm),
            Am = null !== (Um = this.owned[xm]) && void 0 !== Um ? Um : 0;
          Am > 0 && Hm.push({
            material: dm,
            itemName: xm,
            owned: Am,
            selected: this.selected[mm] === dm,
            placeholder: !1
          })
        }
        if (0 === Hm.length) {
          const Um = eU.f[0];
          Hm.push({
            material: Um,
            itemName: (0, eU.o)(Um, mm),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Hm
      }
      stats(mm) {
        const Hm = [{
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
        return mm.reachBonus > 0 && Hm.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${mm.reachBonus.toFixed(1)}`,
          better: !0
        }), mm.damageReduction > 0 && Hm.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*mm.damageReduction)}%`,
          better: !0
        }), Hm
      }
      selectedParts() {
        const {
          Blade: mm,
          Guard: Hm,
          Handle: Um
        } = this.selected;
        return null === mm || null === Hm || null === Um ? null : {
          blade: mm,
          guard: Hm,
          handle: Um
        }
      }
      keepSelectionOwned(mm) {
        for (const Um of eU.k) {
          var Hm;
          const dm = this.selected[Um];
          if (null !== dm && (null !== (Hm = this.owned[(0, eU.o)(dm, Um)]) && void 0 !== Hm ? Hm : 0) > 0) continue;
          if (!mm) {
            this.selected[Um] = null;
            continue
          }
          const xm = [...eU.f].reverse().find((mm => {
            var Hm;
            return (null !== (Hm = this.owned[(0, eU.o)(mm, Um)]) && void 0 !== Hm ? Hm : 0) > 0
          }));
          this.selected[Um] = null !== xm && void 0 !== xm ? xm : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const xd = "skyblockSmugglerView",
      Ad = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Dd extends Lm {
      constructor(mm, Hm, Um, xm, Am) {
        super(mm, Um, xm), this.translate = Hm, this.requestBuy = Am, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = mm => mm, this.onBought = null, this.buy = mm => {
          const Hm = this.deals[mm];
          void 0 !== Hm && !this.awaitingReply && this.open && !this.soldOut.has(mm) && this.canAfford(Hm) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), dm.e), this.emit(), this.requestBuy(this.day, mm))
        }, this.snapshot = this.buildSnapshot()
      }
      ab(mm) {
        if (this.received = !0, this.day = mm.smugglerDay, this.deals = mm.smugglerDeals, this.rivets = mm.smugglerRivetsOwned, this.crests = mm.smugglerCrestsOwned, this.soldOut = new Set(mm.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + mm.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === mm.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = mm.smugglerBoughtSlot, null !== mm.smugglerBoughtSlot) {
          var Hm, Um;
          const dm = this.deals[mm.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === dm ? "" : this.dealName(dm),
              amount: String(null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.smugglerDealAmount) && void 0 !== Hm ? Hm : 0)
            }
          }, this.boughtCount++, null === (Um = this.onBought) || void 0 === Um || Um.call(this)
        } else null !== mm.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: mm.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(mm, Hm, Um) {
        this.translate = mm, void 0 !== Um && (this.itemName = Um), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(mm) {
        if (null !== mm.smugglerDealUniqueName) return mm.smugglerDealUniqueName;
        const Hm = Ad[mm.smugglerDealItem];
        return void 0 === Hm ? this.itemName(mm.smugglerDealItem) : this.translate(Hm)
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
          deals: this.deals.map(((mm, Hm) => ({
            slot: Hm,
            itemName: mm.smugglerDealItem,
            displayName: this.dealName(mm),
            enchantmentTier: mm.smugglerDealEnchantmentTier,
            amount: mm.smugglerDealAmount,
            rivets: mm.smugglerDealRivets,
            crests: mm.smugglerDealCrests,
            soldOut: this.soldOut.has(Hm),
            justBought: this.boughtSlot === Hm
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
    const Bd = "skyblockPassageView",
      Pd = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Ld(mm, Hm) {
      return mm(Pd[Hm])
    }

    function Fd(mm, Hm, Um, dm) {
      const xm = Math.ceil((Um - dm) / 864e5),
        Am = Ld(mm, Hm);
      return xm > 1 ? mm("skyblockGame:passageNextDays", {
        phase: Am,
        days: String(xm)
      }) : mm("skyblockGame:passageNextSoon", {
        phase: Am
      })
    }
    class hd extends Lm {
      constructor(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(mm, Um, dm), this.translate = Hm, this.now = xm, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = mm => mm, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      ab(mm) {
        this.message = mm, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(mm, Hm, Um) {
        this.translate = mm, void 0 !== Um && (this.itemName = Um), this.emit()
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
          phaseName: Ld(this.translate, mm.passagePhase),
          visitors: mm.passageVisitors.map((mm => this.describe(mm))),
          resting: this.describe(mm.passageResting),
          nextPhase: mm.passageNextPhase,
          next: Fd(this.translate, mm.passageNextPhase, mm.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const bd = "skyblockKeepersChairView";
    class kd extends Lm {
      constructor(mm, Hm, Um, xm, Am) {
        let Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(mm, Um, xm), this.translate = Hm, this.requestAim = Am, this.now = Dm, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = mm => mm, this.aim = mm => {
          !this.awaitingReply && this.open && this.atChair && mm !== this.favoured && (null === mm || this.islands.some((Hm => Hm.keepersChairIslandId === mm && Hm.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), dm.e), this.emit(), this.requestAim(mm))
        }, this.snapshot = this.buildSnapshot()
      }
      ab(mm) {
        var Hm, Um;
        this.received = !0;
        const dm = this.favoured,
          xm = this.atChair;
        var Am;
        return this.islands = mm.keepersChairIslands, this.favoured = mm.keepersChairFavoured, this.passage = null !== (Hm = mm.keepersChairPassage) && void 0 !== Hm ? Hm : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Um = mm.keepersChairAtChair) || void 0 === Um || Um, "place" === mm.keepersChairMessageKind ? (!xm && this.atChair && "refused" === (null === (Am = this.status) || void 0 === Am ? void 0 : Am.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === mm.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== mm.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: mm.keepersChairRefusalKey,
          island: null
        } : this.favoured !== dm && (this.status = null === this.favoured ? {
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
      setTranslator(mm, Hm, Um) {
        this.translate = mm, void 0 !== Um && (this.itemName = Um), this.emit()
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
        const Hm = this.islands.find((Hm => Hm.keepersChairIslandId === mm));
        return void 0 === Hm ? mm : this.translate(Hm.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const mm = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Hm = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((mm => {
            const Hm = mm.keepersChairFeaturedFish;
            return {
              id: mm.keepersChairIslandId,
              name: this.translate(mm.keepersChairIslandNameKey),
              relit: mm.keepersChairIslandRelit,
              featuredFish: null === Hm ? null : {
                itemName: Hm,
                displayName: this.itemName(Hm)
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
          almanac: null === Hm ? null : {
            phase: Hm.keepersChairPassagePhase,
            phaseName: Ld(this.translate, Hm.keepersChairPassagePhase),
            nextPhase: Hm.keepersChairPassageNextPhase,
            next: Fd(this.translate, Hm.keepersChairPassageNextPhase, Hm.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Rd = "skyblockReachLogView",
      ld = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Id = "Caught Fish",
      Nd = [1, 2, 4];

    function sd(mm, Hm) {
      return mm.map((mm => ({
        ...mm,
        reachLogPageFish: mm.reachLogPageFish.map((mm => ({
          ...mm,
          reachLogFishFresh: Hm(mm)
        })))
      })))
    }
    class pd extends Lm {
      constructor(mm, Hm, Um, xm, Am) {
        super(mm, Um, xm), this.translate = Hm, this.requestOpen = Am, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = mm => mm, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), dm.e), this.emit(), this.requestOpen()))
        }, this.selectPage = mm => {
          this.pages.some((Hm => Hm.reachLogIslandId === mm)) && (this.selected = mm, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      ab(mm) {
        if (this.received = !0, "status" === mm.reachLogMessageKind) return !0 === mm.reachLogNews && this.markNews(), this.serverFresh = mm.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Hm = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== mm.reachLogMessageKind)
          if (this.pageViews = null, this.pages = sd(mm.reachLogPages, (mm => mm.reachLogFishFresh || this.heldFresh.has(mm.reachLogFishItem))), this.letGoShown = mm.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Hm) this.showPages();
          else {
            for (const mm of this.pages)
              for (const Hm of mm.reachLogPageFish) Hm.reachLogFishFresh && this.heldFresh.add(Hm.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(mm, Hm, Um) {
        this.translate = mm, this.pageViews = null, void 0 !== Um && (this.itemName = Um), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = sd(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var mm, Hm, Um, dm;
        const xm = this.pages.find((mm => mm.reachLogPageFish.some((mm => mm.reachLogFishFresh))));
        if (void 0 !== xm) return xm.reachLogIslandId;
        if (null !== this.selected && this.pages.some((mm => mm.reachLogIslandId === this.selected))) return this.selected;
        return null !== (mm = null !== (Hm = null === (Um = this.pages.filter((mm => mm.reachLogIslandAwake)).at(-1)) || void 0 === Um ? void 0 : Um.reachLogIslandId) && void 0 !== Hm ? Hm : null === (dm = this.pages[0]) || void 0 === dm ? void 0 : dm.reachLogIslandId) && void 0 !== mm ? mm : null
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
          var Hm;
          return {
            id: mm.reachLogIslandId,
            name: this.translate(mm.reachLogIslandNameKey),
            awake: mm.reachLogIslandAwake,
            gold: mm.reachLogPageGold,
            caught: mm.reachLogPageFish.filter((mm => mm.reachLogFishCaught && !mm.reachLogFishVisitor)).length,
            total: mm.reachLogPageFish.filter((mm => !mm.reachLogFishVisitor)).length,
            fish: mm.reachLogPageFish.map((mm => {
              const Hm = mm.reachLogFishBestKg;
              return {
                itemName: mm.reachLogFishItem,
                name: mm.reachLogFishCaught ? this.itemName(mm.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: mm.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / mm.reachLogFishChance))
                }),
                best: mm.reachLogFishCaught ? null === Hm ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Hm.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: mm.reachLogFishMarks,
                ribbons: Nd.map((Hm => 0 !== (mm.reachLogFishRibbons & Hm))),
                glimmer: 0 !== (8 & mm.reachLogFishRibbons),
                halo: 0 !== (32 & mm.reachLogFishRibbons),
                fresh: mm.reachLogFishFresh,
                visitor: mm.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Hm = mm.reachLogPageReturner) && void 0 !== Hm ? Hm : null)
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
    const Md = "skyblockLampLightView";
    class Kd {
      constructor(mm, Hm, Um) {
        this.Oh = mm, this.translate = Hm, this.requestCommand = Um, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.pk = !1, this.getSnapshot = () => this.snapshot, this.setRelease = mm => {
          mm ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = mm => {
          this.send("buy", mm)
        }, this.socket = mm => {
          this.send("socket", null !== mm && void 0 !== mm ? mm : Jm)
        }, this.wearTint = mm => {
          this.send("tint", null !== mm && void 0 !== mm ? mm : Jm)
        }, this.setSituation = mm => {
          this.situation = mm, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ab(mm) {
        if (this.message = mm, null !== mm.lampLightShop && (this.shop = mm.lampLightShop), "open" === mm.lampLightKind && (this.refusalKey = null), "reply" === mm.lampLightKind) {
          var Hm, Um;
          const Am = mm.lampLightReplyTag,
            Dm = null !== Am && Am === (null === (Hm = this.pendingOff) || void 0 === Hm ? void 0 : Hm.tag);
          var dm, xm;
          if (Dm ? this.settleOff() : null !== Am && Am === (null === (Um = this.pending) || void 0 === Um ? void 0 : Um.tag) && this.settleReply(), this.refusalKey = mm.lampLightRefusalKey, null !== mm.lampLightBought && !Dm) this.sparkle = {
            id: mm.lampLightBought,
            count: (null !== (dm = null === (xm = this.sparkle) || void 0 === xm ? void 0 : xm.count) && void 0 !== dm ? dm : 0) + 1
          }
        }
        mm.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === mm.lampLightKind && (this.lastGained = mm.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(mm) {
        mm !== this.atChair && (this.atChair = mm, mm && (this.refusalKey = null), this.emit())
      }
      setTranslator(mm, Hm) {
        this.translate = mm, this.locale = null !== Hm && void 0 !== Hm ? Hm : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.pk = !0
      }
      send(mm, Hm) {
        var Um;
        null === this.pending && "ready" === (null === (Um = this.message) || void 0 === Um ? void 0 : Um.lampLightStatus) && this.atChair && (this.pending = this.request(mm, Hm, (() => {
          this.pending = null
        })), this.emit())
      }
      request(mm, Hm, Um) {
        const xm = ++this.lastTag,
          Am = setTimeout((() => {
            Um(), this.emit()
          }), dm.e);
        return this.requestCommand({
          lampLightVerb: mm,
          lampLightChoice: Hm,
          lampLightCommandTag: xm
        }), {
          tag: xm,
          timeout: Am
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.pk || (this.snapshot = this.buildSnapshot(), this.Oh(this.snapshot))
      }
      formatLight(mm) {
        return Math.floor(mm).toLocaleString(this.locale)
      }
      formatPercent(mm) {
        const Hm = 100 * mm;
        return Hm >= 10 ? Math.round(Hm).toLocaleString(this.locale) : Hm.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(mm, Hm) {
        if ("bite" === mm) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Hm.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === mm) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Hm.lampLightRareChance)
        });
        if ("notice" === mm) return null === Hm.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Hm.lampLightNoticeChance)
        });
        const Um = "meter" === mm ? Hm.lampLightMeterCatches : Hm.lampLightBloomCatches;
        return null === Um ? null : this.translate("meter" === mm ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Um))
        })
      }
      oddsLines(mm, Hm) {
        const Um = (mm, Hm) => {
            var Um;
            return null !== (Um = {
              bite: Hm.lampLightBiteMs,
              rare: Hm.lampLightRareChance,
              meter: Hm.lampLightMeterCatches,
              bloom: Hm.lampLightBloomCatches,
              notice: Hm.lampLightNoticeChance
            } [mm]) && void 0 !== Um ? Um : 0
          },
          dm = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          xm = [];
        for (const Am of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Dm = this.formatOdds(Am, mm),
            Bm = this.formatOdds(Am, Hm);
          if (null === Dm || null === Bm || "bite" !== Am && "rare" !== Am && Dm === Bm) continue;
          const Pm = Um(Am, Hm) - Um(Am, mm),
            Lm = dm[Am] ? Pm < 0 : Pm > 0;
          xm.push({
            label: Am,
            before: Dm,
            after: Bm,
            tone: Dm === Bm ? "same" : Lm ? "better" : "worse"
          })
        }
        return xm
      }
      charmView(mm, Hm, Um) {
        const dm = mm.lampLightCharmId.charAt(0).toUpperCase() + mm.lampLightCharmId.slice(1),
          xm = "bloom" === this.situation;
        return {
          id: mm.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${dm}`),
          effect: this.translate(`skyblockGame:lampLightCharm${dm}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(mm.lampLightCharmCost)
          }),
          owned: mm.lampLightCharmOwned,
          affordable: Um >= mm.lampLightCharmCost,
          socketed: Hm.lampLightSocketed === mm.lampLightCharmId,
          lines: this.oddsLines(xm ? Hm.lampLightBareBloom : Hm.lampLightBareOpen, xm ? mm.lampLightCharmBloom : mm.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var mm, Hm, Um, dm;
        const xm = this.message,
          Am = "ready" === (null === xm || void 0 === xm ? void 0 : xm.lampLightStatus) ? this.shop : null,
          Dm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.lampLightBalance) && void 0 !== mm ? mm : 0,
          Bm = this.atChair,
          Pm = "loading" === (null === xm || void 0 === xm ? void 0 : xm.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === xm || void 0 === xm ? void 0 : xm.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Lm = "ready" !== (null === xm || void 0 === xm ? void 0 : xm.lampLightStatus) || Bm ? null !== (Hm = this.refusalKey) && void 0 !== Hm ? Hm : Pm : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== xm && "locked" !== xm.lampLightStatus,
          status: null !== (Um = null === xm || void 0 === xm ? void 0 : xm.lampLightStatus) && void 0 !== Um ? Um : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Dm)
          }),
          releasing: null !== (dm = null === xm || void 0 === xm ? void 0 : xm.lampLightReleasing) && void 0 !== dm && dm,
          gained: null === xm || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === xm || void 0 === xm ? void 0 : xm.lampLightStatus) && Bm && null === this.pending,
          situation: this.situation,
          shop: null === Am ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Am.lampLightOddsRod,
              island: this.translate(Am.lampLightIslandNameKey)
            }),
            heldRod: null !== Am.lampLightHeldRod,
            charms: Am.lampLightCharms.map((mm => this.charmView(mm, Am, Dm))),
            tints: Am.lampLightTints.map((mm => {
              const Hm = mm.lampLightTintId,
                [Um, dm, xm] = mm.lampLightTintColour;
              return {
                id: Hm,
                name: this.translate(`skyblockGame:lampLightTint${Hm.charAt(0).toUpperCase()}${Hm.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(mm.lampLightTintCost)
                }),
                owned: mm.lampLightTintOwned,
                affordable: Dm >= mm.lampLightTintCost,
                wearing: Am.lampLightTint === Hm,
                colour: `rgb(${Um}, ${dm}, ${xm})`
              }
            })),
            wearingIslandColours: null === Am.lampLightTint
          },
          notice: null === Lm ? null : this.translate(Lm),
          sparkle: this.sparkle
        }
      }
    }
    const Qd = "skyblockMagmawardView";
    class qd {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Oh = mm, this.now = Hm, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = ym.map((() => 0)), this.wornAt = ym.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      ab(mm) {
        var Hm, Um;
        const dm = ym.map(((Hm, Um) => !0 === mm.magmawardPiecesWorn[Um]));
        if (!dm.includes(!0)) return this.snapshot = null, void this.Oh(null);
        const xm = this.now(),
          Am = this.snapshot;
        null === Am && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Dm = mm.magmawardFuelCarried,
          Bm = !dm.includes(!1);
        let Pm = null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.pulse) && void 0 !== Hm ? Hm : null,
          Lm = null !== (Um = null === Am || void 0 === Am ? void 0 : Am.flare) && void 0 !== Um ? Um : null;
        mm.magmawardFuelBurned ? (Pm = "burn", Lm = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = xm, this.flareAt = xm) : null !== Am && Dm > Am.fuel && (Pm = "gain", this.pulseToken++, this.pulseAt = xm), Bm && null !== Am && !Am.fullSet && (Lm = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = xm, this.setLitAt = xm);
        const Fm = ym.map(((mm, Hm) => (dm[Hm] && null !== Am && !Am.pieces[Hm].worn && (this.wornTokens[Hm]++, this.wornAt[Hm] = xm), {
          itemName: mm,
          worn: dm[Hm],
          wornToken: this.wornTokens[Hm],
          justWorn: dm[Hm] && this.isPlaying(this.wornAt[Hm], xm)
        })));
        this.snapshot = {
          pieces: Fm,
          wornCount: dm.filter(Boolean).length,
          fullSet: Bm,
          fuel: Dm,
          fuelState: Dm <= 0 ? "empty" : Dm <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, xm) ? Pm : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, xm) ? Lm : null,
          flareToken: this.flareToken,
          setLit: Bm && this.isPlaying(this.setLitAt, xm),
          setLitToken: this.setLitToken
        }, this.Oh(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Oh(null)
      }
      isPlaying(mm, Hm) {
        return Hm - mm < 1200
      }
    }
    const cd = "skyblockGlowtideView";
    class vd {
      constructor(mm) {
        this.Oh = mm, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = mm => {
          this.arrow = mm, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      ab(mm) {
        this.bloom = mm.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Oh(null))
      }
      afterRender(mm, Hm) {
        const Um = this.bloom;
        if (null === Um || null === mm) return;
        const dm = Um.glowtideBloomX - mm[0],
          xm = Um.glowtideBloomZ - mm[2],
          Am = Math.hypot(dm, xm),
          Dm = this.snapshot,
          Bm = null !== Dm && void 0 !== Dm && Dm.inRange ? 1 : 0,
          Pm = Am <= 12.5 + Bm && mm[1] - Um.glowtideBloomY <= 10 + Bm;
        !Pm || null !== Dm && void 0 !== Dm && Dm.inRange || this.inRangeToken++;
        const Lm = {
          colour: Um.glowtideBloomColour,
          inRange: Pm,
          distance: Math.round(Am),
          inRangeToken: this.inRangeToken
        };
        (null === Dm || Lm.colour !== Dm.colour || Lm.inRange !== Dm.inRange || !Pm && Lm.distance !== Dm.distance) && (this.snapshot = Lm, this.Oh(Lm));
        const Fm = bm.d.computeShortestRotation(Hm, (0, bm.pb)([dm, 0, xm]));
        null === this.arrow || Math.abs(Fm - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Fm}rad)`, this.arrowTurn = Fm)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Oh(null)
      }
    }
    const Xd = "skyblockGlowMeterView";
    class td {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Oh = mm, this.now = Hm, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      ab(mm) {
        const Hm = this.now(),
          {
            glowMeterFill: Um,
            glowMeterCapacity: dm
          } = mm,
          xm = Um >= dm,
          Am = this.snapshot;
        null !== Am && (xm && !Am.full && (this.fullToken++, this.fullAt = Hm), Am.full && !xm ? (this.burstToken++, this.burstAt = Hm) : Um > Am.fill && (this.gainToken++, this.gainAt = Hm)), this.snapshot = {
          fill: Um,
          capacity: dm,
          ratio: Math.min(1, Math.max(0, Um / dm)),
          full: xm,
          rares: mm.glowMeterRares,
          ready: xm && this.isPlaying(this.fullAt, Hm),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Hm),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Hm),
          gainToken: this.gainToken
        }, this.Oh(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Oh(null)
      }
      isPlaying(mm, Hm) {
        return Hm - mm < 2e3
      }
    }
    const jd = "skyblockHushWaitView";
    class Zd {
      constructor(mm) {
        this.Oh = mm, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      ab(mm) {
        let {
          hushWaitMs: Hm,
          hushWaitTotalMs: Um,
          hushWaitLines: dm
        } = mm;
        if (this.clearTimers(), this.token++, 0 === dm.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Hm <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: dm[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const xm = Math.max(null !== Um && void 0 !== Um ? Um : Hm, Hm),
          Am = xm - Hm,
          Dm = mm => xm * mm / dm.length,
          Bm = mm => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: xm,
              elapsedMs: Am,
              line: dm[mm],
              lineIndex: mm
            })
          };
        let Pm = 0;
        for (; Pm + 1 < dm.length && Dm(Pm + 1) <= Am;) Pm++;
        Bm(Pm);
        for (let Lm = Pm + 1; Lm < dm.length; Lm++) this.later(Dm(Lm) - Am, (() => {
          Bm(Lm)
        }));
        this.later(Hm, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(mm) {
        this.snapshot = mm, this.Oh(mm)
      }
      later(mm, Hm) {
        this.timers.push(setTimeout(Hm, mm))
      }
      clearTimers() {
        for (const mm of this.timers) clearTimeout(mm);
        this.timers = []
      }
    }
    const Cd = "skyblockTideChartsView",
      nd = 36e5,
      od = 864e5;

    function zd(mm, Hm, Um) {
      const [dm, xm, Am, Dm] = mm.tideChartArea, Bm = Math.floor(Hm), Pm = Math.floor(Um);
      return Bm >= dm && Bm <= Am && Pm >= xm && Pm <= Dm
    }

    function Jd(mm, Hm, Um) {
      const [dm, xm, Am, Dm] = mm.tideChartWater;
      return function(mm, Hm, Um, dm, xm, Am) {
        const Dm = 4 - Em(Math.floor(xm) - (mm - Um), Um);
        return 5 * Em(Math.floor(Am) - (Hm - dm), dm) + Dm
      }(dm, xm, Am, Dm, Hm, Um)
    }

    function ud(mm, Hm, Um) {
      const dm = mm.tideCharts;
      for (let xm = 0; xm < dm.length; xm++)
        if (zd(dm[xm], Hm, Um)) return dm[xm];
      return null
    }

    function Td(mm, Hm, Um) {
      const dm = Math.max(0, Hm - Um);
      return dm > od ? mm("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(dm / od))
      }) : dm > nd ? mm("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(dm / nd))
      }) : mm("skyblockGame:tideChartsTurnSoon")
    }
    class ed extends Lm {
      constructor(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(mm, Um, dm), this.translate = Hm, this.now = xm, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Mk = mm => {
          this.picked = mm, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ab(mm) {
        const Hm = this.message;
        if (null !== Hm)
          for (const dm of mm.tideCharts) {
            var Um;
            const mm = Hm.tideCharts.find((mm => mm.tideChartIsland === dm.tideChartIsland)),
              xm = dm.tideChartLit & ~(null !== (Um = null === mm || void 0 === mm ? void 0 : mm.tideChartLit) && void 0 !== Um ? Um : 0);
            void 0 !== mm && 0 !== xm && (this.pulse = {
              island: dm.tideChartIsland,
              cells: xm,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = mm, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(mm, Hm) {
        var Um;
        const dm = null === this.message || Number.isNaN(mm) ? null : ud(this.message, mm, Hm),
          xm = null !== (Um = null === dm || void 0 === dm ? void 0 : dm.tideChartIsland) && void 0 !== Um ? Um : null,
          Am = null === dm ? -1 : function(mm, Hm, Um) {
            const [dm, xm, Am, Dm] = mm.tideChartWater;
            return function(mm, Hm, Um, dm, xm, Am, Dm) {
              return ((xm - mm) / (Um + Dm)) ** 2 + ((Am - Hm) / (dm + Dm)) ** 2 <= 1
            }(dm, xm, Am, Dm, Hm, Um, 2) ? Jd(mm, Hm, Um) : -1
          }(dm, mm, Hm);
        return (xm !== this.hereIsland || Am !== this.hereCell) && (this.hereIsland = xm, this.hereCell = Am, null !== xm && (this.lastIsland = xm), !0)
      }
      afterRender(mm) {
        if (null === this.message) return;
        this.lastX = null === mm ? Number.NaN : mm[0], this.lastZ = null === mm ? Number.NaN : mm[2];
        const Hm = this.locate(this.lastX, this.lastZ),
          Um = this.expirePulses();
        (Hm || Um || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const mm = this.now();
        return !(!this.open || mm - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = mm, Td(this.translate, this.message.tideChartTurnsInMs, mm - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(mm, Hm) {
        const Um = null === this.message ? null : ud(this.message, mm, Hm);
        if (null === Um) return;
        const dm = Jd(Um, mm, Hm);
        0 === (Um.tideChartPreBlank & 1 << dm) && (this.cast = {
          island: Um.tideChartIsland,
          cell: dm,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const mm = this.now();
        let Hm = !1;
        return 0 !== this.pulse.cells && mm - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Hm = !0), null !== this.cast && mm - this.cast.atMs >= 1500 && (this.cast = null, Hm = !0), Hm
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
      findChart(mm, Hm) {
        var Um;
        return null !== (Um = mm.tideCharts.find((mm => mm.tideChartIsland === Hm))) && void 0 !== Um ? Um : null
      }
      describe(mm) {
        var Hm, Um, dm;
        const xm = mm.tideChartIsland,
          Am = [];
        for (let am = 0; am < 25; am++) {
          const Hm = 1 << am;
          0 !== (mm.tideChartLit & Hm) ? Am.push("lit") : 0 !== (mm.tideChartClear & Hm) ? Am.push("clear") : 0 !== (mm.tideChartPreBlank & Hm) ? Am.push("shore") : Am.push("water")
        }
        const Dm = function(mm) {
            let Hm = 0;
            for (let Um = mm >>> 0; 0 !== Um; Um &= Um - 1) Hm++;
            return Hm
          }(mm.tideChartLit),
          Bm = mm.tideChartInkCount,
          Pm = this.translate(mm.tideChartIslandNameKey),
          Lm = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Dm),
            ink: String(Bm)
          }),
          Fm = null === mm.tideChartPictureNameKey ? null : this.translate(mm.tideChartPictureNameKey),
          hm = this.hereIsland === xm && -1 !== this.hereCell ? this.hereCell : null,
          bm = [`${Pm}: ${Lm}.`];
        if (null !== Fm && bm.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Fm
          })), null !== hm) {
          const mm = Math.floor(hm / 5) + 1,
            Hm = hm % 5 + 1;
          bm.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(mm),
            column: String(Hm)
          }))
        }
        return {
          island: xm,
          islandName: Pm,
          cells: Am,
          hereCell: hm,
          lit: Dm,
          ink: Bm,
          litText: Lm,
          pictureName: Fm,
          gridLabel: bm.join(" "),
          pulseCells: this.pulse.island === xm ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Hm = this.cast) || void 0 === Hm ? void 0 : Hm.island) === xm ? this.cast.cell : null,
          castToken: null !== (Um = null === (dm = this.cast) || void 0 === dm ? void 0 : dm.token) && void 0 !== Um ? Um : 0
        }
      }
      buildSnapshot() {
        var mm, Hm, Um;
        const dm = this.message;
        if (null === dm || 0 === dm.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const xm = this.findChart(dm, this.hereIsland),
          Am = null !== (mm = null !== (Hm = null !== (Um = this.findChart(dm, this.open ? this.picked : null)) && void 0 !== Um ? Um : xm) && void 0 !== Hm ? Hm : this.findChart(dm, this.lastIsland)) && void 0 !== mm ? mm : dm.tideCharts[0],
          Dm = null === xm ? null : this.describe(xm);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Dm,
          card: Am === xm ? Dm : this.describe(Am),
          turnsText: Td(this.translate, dm.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(dm.tideChartBookCount)
          }),
          tabs: dm.tideCharts.map((mm => ({
            island: mm.tideChartIsland,
            name: this.translate(mm.tideChartIslandNameKey),
            selected: mm.tideChartIsland === Am.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Sd = "skyblockRegularsView",
      rd = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      gd = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function yd(mm, Hm) {
      return "given" === mm ? Hm.given : "owed" === mm ? Hm.owed : Hm.goal
    }
    class Ed extends Lm {
      constructor(mm, Hm, Um, dm) {
        super(mm, Um, dm), this.translate = Hm, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = mm => mm, this.openIsland = mm => {
          this.selected = mm, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = mm => {
          this.selected = mm, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ab(mm) {
        this.message = mm, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const mm = this.openedFromReachLog;
        return this.openedFromReachLog = !1, mm
      }
      setTranslator(mm, Hm, Um) {
        this.translate = mm, void 0 !== Um && (this.itemName = Um), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(mm, Hm, Um) {
        return {
          text: this.translate(yd(mm, Hm), Um),
          given: "given" === mm
        }
      }
      describeRegular(mm, Hm) {
        const Um = this.translate,
          dm = null !== mm.regularKg,
          xm = mm.regularMeetings,
          Am = dm ? 0 === xm ? Um("skyblockGame:regularsNotMet") : 1 === xm ? Um("skyblockGame:regularsMeetingsOne") : Um("skyblockGame:regularsMeetings", {
            count: xm
          }) : "";
        return {
          id: mm.regularId,
          name: Um(mm.regularNameKey),
          line: Um(mm.regularLineKey),
          itemName: mm.regularFishItem,
          fishName: this.itemName(mm.regularFishItem),
          tagged: dm,
          size: null === mm.regularKg ? Um("skyblockGame:regularsNotTagged") : Um("skyblockGame:regularsSize", {
            kg: mm.regularKg.toFixed(1)
          }),
          meetings: Am,
          chance: Um("skyblockGame:regularsChance", {
            count: mm.regularOneInCasts
          }),
          resting: mm.regularRestingToday,
          gifts: [{
            text: Um("skyblockGame:regularsGiftFlare"),
            given: xm >= 3
          }, this.describeGift(mm.regularTintGift, rd, {
            tint: Um(mm.regularTintNameKey)
          })],
          history: [...mm.regularHistory].reverse().map((mm => {
            const dm = mm.regularMeetingKg.toFixed(1),
              xm = Hm - mm.regularMeetingDay;
            return xm <= 0 ? Um("skyblockGame:regularsToday", {
              kg: dm
            }) : Um("skyblockGame:regularsDaysAgo", {
              days: xm,
              kg: dm
            })
          }))
        }
      }
      describeIsland(mm, Hm) {
        return {
          id: mm.regularsIslandId,
          name: this.translate(mm.regularsIslandNameKey),
          charm: this.describeGift(mm.regularsCharmGift, gd, {
            charm: this.translate(mm.regularsCharmNameKey)
          }),
          regulars: mm.regularsList.map((mm => this.describeRegular(mm, Hm)))
        }
      }
      buildSnapshot() {
        var mm, Hm, Um, dm;
        const xm = this.message;
        if (null === xm) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Am = xm.regularsIslands.map((mm => this.describeIsland(mm, xm.regularsToday))),
          Dm = null !== (mm = null !== (Hm = null === (Um = Am.find((mm => mm.id === this.selected))) || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : null === (dm = Am[0]) || void 0 === dm ? void 0 : dm.id) && void 0 !== mm ? mm : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Dm,
          islands: Am
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Vd = "skyblockHiddenWatersView";
    class Wd {
      constructor(mm) {
        this.Oh = mm, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      ab(mm) {
        this.snapshot = function(mm) {
          const [Hm, Um] = mm.hiddenWatersMapSize, dm = (mm, dm) => ({
            left: 1 - mm / Hm,
            top: dm / Um
          }), xm = new Map;
          for (const [Dm, Bm] of mm.hiddenWatersGlimpses) {
            var Am;
            const mm = null !== (Am = xm.get(Dm)) && void 0 !== Am ? Am : [];
            mm.push(Bm), xm.set(Dm, mm)
          }
          return {
            found: mm.hiddenWatersFound,
            total: mm.hiddenWatersTotal,
            aspect: Um / Hm,
            pins: mm.hiddenWatersPins.map((mm => {
              let [Hm, Um] = mm;
              return dm(Hm, Um)
            })),
            islands: mm.hiddenWatersIslands.map((mm => {
              let [xm, Am, Dm, Bm] = mm;
              const {
                left: Pm,
                top: Lm
              } = dm(Dm + 1, Am);
              return {
                left: Pm,
                top: Lm,
                width: (Dm + 1 - xm) / Hm,
                height: (Bm + 1 - Am) / Um
              }
            })),
            glimpses: xm
          }
        }(mm), this.Oh(this.snapshot)
      }
    }
    const Od = "skyblockDialogueView";
    class fd extends Lm {
      constructor(mm, Hm, Um, dm, xm) {
        super(mm, Um, dm), this.translate = Hm, this.requestDialogue = xm, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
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
      ab(mm) {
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
        const Hm = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Hm,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Um = this.selection;
        if ("quest" === Um.kind) {
          const mm = this.scripts.find((mm => mm.dialogueQuestId === Um.questId));
          return {
            ...Hm,
            characters: [],
            questFocus: Um.questId,
            conversations: mm ? [this.conversation(mm)] : []
          }
        }
        const dm = [];
        for (let Am = this.scripts.length - 1; Am >= 0; Am--) {
          const mm = this.scripts[Am].dialogueLines;
          for (let Hm = mm.length - 1; Hm >= 0; Hm--) dm.includes(mm[Hm].dialogueSpeakerId) || dm.push(mm[Hm].dialogueSpeakerId)
        }
        const xm = null !== Um.npcId && dm.includes(Um.npcId) ? Um.npcId : null !== (mm = dm[0]) && void 0 !== mm ? mm : null;
        return {
          ...Hm,
          characters: dm.map((mm => {
            var Hm, Um;
            return {
              id: mm,
              styling: null !== (Hm = null === (Um = this.speakers.get(mm)) || void 0 === Um ? void 0 : Um.dialogueSpeakerStyling) && void 0 !== Hm ? Hm : mm,
              selected: mm === xm
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((mm => mm.dialogueLines.some((mm => mm.dialogueSpeakerId === xm)))).map((mm => this.conversation(mm))).reverse()
        }
      }
      conversation(mm) {
        let Hm = null;
        return {
          questId: mm.dialogueQuestId,
          questName: this.translate(mm.dialogueQuestNameKey),
          completed: mm.dialogueQuestCompleted,
          lines: mm.dialogueLines.map(((mm, Um) => {
            var dm;
            const xm = mm.dialogueSpeakerId === Hm || null === (dm = this.speakers.get(mm.dialogueSpeakerId)) || void 0 === dm ? void 0 : dm.dialogueSpeakerStyling;
            return Hm = mm.dialogueSpeakerId, {
              key: Um,
              display: {
                line: {
                  translationKey: mm.dialogueLineKey,
                  params: this.params(mm.dialogueLineParams)
                },
                speakerName: xm,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(mm) {
        if (void 0 !== mm) return Object.fromEntries(Object.entries(mm).map((mm => {
          let [Hm, Um] = mm;
          return [Hm, "string" === typeof Um ? Um : this.translate(Um.translationKey)]
        })))
      }
    }
    var Gd = Um(451),
      wd = Um(1533),
      Yd = Um(92);
    const mx = "skyblockAutographsView";

    function Hx(mm) {
      const Hm = Gd.k[mm];
      return {
        label: Hm.chatTag.map((mm => mm.str)).join(""),
        icon: Hm.icon,
        colour: Hm.mainRGB
      }
    }
    class Ux extends Lm {
      constructor(mm) {
        let Hm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Hm, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      ab(mm) {
        this.signatures = mm.autographSignatures, mm.autographOpen ? this.show() : this.emit()
      }
      setTranslator(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Hm, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var mm;
        const Hm = null !== (mm = this.signatures) && void 0 !== mm ? mm : [],
          Um = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          dm = [...Hm].sort(((mm, Hm) => Number(null !== Hm.autographRank) - Number(null !== mm.autographRank) || Hm.autographSignedAtMs - mm.autographSignedAtMs)).map((mm => ({
            key: `${mm.autographSignedAtMs}|${mm.autographSignerName}`,
            name: (0, wd.c)(mm.autographSignerName, !Yd.featureFlags.canSeeRealPlayerNames),
            rank: null === mm.autographRank ? null : Hx(mm.autographRank),
            signedOn: Um.format(mm.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: dm,
          total: dm.length,
          rankTotal: dm.filter((mm => null !== mm.rank)).length
        }
      }
    }
    const dx = "skyblockHudView",
      xx = () => {},
      Ax = {
        getItem: () => null,
        setItem: xx,
        removeItem: xx
      };
    class Dx {
      constructor(mm) {
        let {
          translate: Hm,
          translateWithIcons: Um,
          setMenuOpen: dm = xx,
          dismissMenu: xm = () => {
            dm(!1)
          },
          publishSkills: Am = xx,
          publishQuests: Dm = xx,
          publishQuestNotification: Bm = xx,
          publishDungeons: Pm = xx,
          publishCollections: Lm = xx,
          publishMap: Fm = xx,
          publishHud: bm = xx,
          publishPortalTransit: am = xx,
          publishDailyReward: km = xx,
          publishMailbox: Rm = xx,
          publishQuestGraph: lm = xx,
          publishForge: Im = xx,
          publishSmuggler: Nm = xx,
          publishKeepersChair: sm = xx,
          publishReachLog: pm = xx,
          publishLampLight: Mm = xx,
          publishMagmaward: Km = xx,
          publishGlowtide: qm = xx,
          publishGlowMeter: cm = xx,
          publishHushWait: Xm = xx,
          publishPassage: tm = xx,
          publishTideCharts: jm = xx,
          publishRegulars: Zm = xx,
          publishHiddenWaters: Cm = xx,
          publishDialogue: nm = xx,
          publishAutographs: om = xx,
          isLoadingScreenUp: zm = () => !1,
          onDailyRewardCoinLanded: Jm = xx,
          onDailyRewardStarted: um = xx,
          onDailyRewardFinished: Tm = xx,
          onDailyRewardItemLanded: em = xx,
          onMailboxStarted: Sm = xx,
          journeyStorage: rm = Ax,
          requestTracking: gm = xx,
          requestTravel: ym = xx,
          requestDungeonEnter: Em = xx,
          requestQuestJump: Vm = xx,
          requestQuestArrive: Wm = xx,
          requestForge: Om = xx,
          requestSmuggle: fm = xx,
          requestKeepersChairAim: Gm = xx,
          requestReachLogOpen: wm = xx,
          requestLampLight: Ym = xx,
          requestDialogue: im = xx
        } = mm;
        this.navigation = void 0, this.map = void 0, this.compass = new Qm, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = mm => mm, this.close = () => {
          for (const mm of this.panels) mm.close()
        }, this.setMenuOpen = dm, this.publishHud = bm, this.portalTransit = new cU(am, rm), this.magmaward = new qd(Km), this.glowtide = new vd(qm), this.glowMeter = new td(cm), this.hushWait = new Zd(Xm), this.dailyReward = new tU(km, (() => zm() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (mm => {
          this.quests.setNotificationsHeld(mm)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Jm, um, Tm, em);
        const mH = mm => {
          this.panels.some((mm => mm.isOpen())) || (mm ? xm() : this.setMenuOpen(!1))
        };
        this.skills = new WH(Am, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Hm, void 0, void 0, mH), this.quests = new YH(Dm, gm, Hm, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, mH, Bm), this.dungeons = new HU(Pm, Hm, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, mH, Em), this.collections = new KU(Lm, Hm, (() => {
          this.beforePanelOpen(this.collections)
        }), mH), this.map = new hm(Fm, ym, Hm, (() => {
          this.beforePanelOpen(this.map)
        }), mH), this.questGraph = new TU(lm, Hm, (() => {
          this.beforePanelOpen(this.questGraph)
        }), mH, Vm, Wm, rm), this.forge = new dd(Im, Hm, (() => {
          this.beforePanelOpen(this.forge)
        }), mH, Om), this.smuggler = new Dd(Nm, Hm, (() => {
          this.beforePanelOpen(this.smuggler)
        }), mH, fm), this.lampLight = new Kd(Mm, Hm, Ym), this.keepersChair = new kd(sm, Hm, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (mm => {
          this.lampLight.onChairClosed(), mH(mm)
        }), Gm), this.reachLog = new pd(pm, Hm, (() => {
          this.beforePanelOpen(this.reachLog)
        }), mH, wm), this.passage = new hd(tm, Hm, (() => {
          this.beforePanelOpen(this.passage)
        }), mH), this.tideCharts = new ed(jm, Hm, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), mH), this.regulars = new Ed(Zm, Hm, (() => {
          this.beforePanelOpen(this.regulars)
        }), (mm => {
          this.regulars.takeReturnToReachLog() && !mm && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), mH(mm)
        })), this.hiddenWaters = new Wd(Cm), this.dialogue = new fd(nm, Hm, (() => {
          this.beforePanelOpen(this.dialogue)
        }), mH, im), this.autographs = new Ux(om, (() => {
          this.beforePanelOpen(this.autographs)
        }), mH), this.mailbox = new nU(Rm, (() => zm() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Sm), this.quests.translateWithIcons = null !== Um && void 0 !== Um ? Um : null, this.skills.onLevelUp = mm => {
          this.quests.notify(mm)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new EH(this.map, this.quests, this.compass, Hm)
      }
      getHudSnapshot() {
        const mm = this.hudSnapshot,
          Hm = this.dailyReward.getHeldCoins();
        return null === mm || Hm <= 0 || !("hudPurseCoins" in mm) ? mm : {
          ...mm,
          hudPurseCoins: Math.max(0, mm.hudPurseCoins - Hm)
        }
      }
      receiveHud(mm) {
        this.hudSnapshot = mm, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(mm) {
        this.setMenuOpen(!0);
        const Hm = mm === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = mm;
        for (const Um of this.panels) Um === mm || Hm && Um === this.reachLog || Um.close();
        this.openingPanel = null
      }
      setTranslator(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hm => this.resolveItemName(Hm, mm);
        this.quests.translateWithIcons = null !== Um && void 0 !== Um ? Um : null, this.navigation.setTranslator(mm, Hm), this.lampLight.setTranslator(mm, Hm), this.mailbox.setItemName(dm);
        for (const xm of this.panels) xm.setTranslator(mm, Hm, dm)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const mm of this.panels) mm.dispose()
      }
    }
    var Bx = Um(1319),
      Px = Um.n(Bx),
      Lx = Um(14),
      Fx = Um(43162),
      hx = Um(7033),
      bx = Um(2888),
      ax = Um(2660),
      kx = Um(10687),
      Rx = Um(1471),
      lx = Um(1934),
      Ix = Um(1361);

    function Nx(mm) {
      let {
        controller: Hm,
        minimap: Um,
        children: dm
      } = mm;
      const xm = (0, lx.h)(dx, Hm.getHudSnapshot()),
        [Am, Dm] = (0, cm.useState)(Hm.skills.getSnapshot().overallLevel);
      (0, lx.e)(VH, (mm => {
        Dm(mm.overallLevel)
      }));
      const Bm = (0, cm.useRef)(null);
      (0, lx.e)(XU, (mm => {
        ! function(mm, Hm) {
          if (null === mm || "function" !== typeof mm.animate) return;
          const Um = Hm ? 1.35 : 1.15;
          mm.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Um})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Hm ? 320 : 160,
            easing: "ease-out"
          }), mm.classList.toggle("Receiving", !Hm), Hm && (mm.classList.remove("Shine"), mm.offsetWidth, mm.classList.add("Shine"))
        }(Bm.current, mm)
      }));
      const {
        t: Pm
      } = (0, Rx.I)(), {
        isTouchScreen: Lm
      } = (0, Lx.l)(["isTouchScreen"]), [Fm, hm] = (0, cm.useState)(null);
      return (0, hx.s)(Fm, ".SkyblockRightHud"), null !== xm || Um ? (0, Ix.jsx)(Fx.c, {
        placement: "topRight",
        children: (0, Ix.jsxs)("div", {
          className: Px()("SkyblockRightHud", {
            TouchScreen: Lm
          }),
          children: [Um, null !== xm && (0, Ix.jsxs)("div", {
            ref: hm,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in xm ? (0, Ix.jsx)("div", {
              className: "SkyblockHudHelp",
              children: xm.hudHelpText
            }) : (0, Ix.jsxs)(Ix.Fragment, {
              children: [(0, Ix.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Ix.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Ix.jsx)("strong", {
                    style: {
                      color: bm.q.cyanUiText
                    },
                    children: Pm(xm.hudZoneNameKey)
                  }), null !== Am && (0, Ix.jsx)("span", {
                    style: {
                      color: bm.q.goldUiText
                    },
                    children: Pm("skyblockGame:level", {
                      level: (0, kx.g)(Am)
                    })
                  })]
                }), (0, Ix.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Bm,
                  children: [(0, Ix.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Ix.jsx)(bx.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, kx.g)(xm.hudPurseCoins)]
                })]
              }), xm.hudClockText.length > 0 && (0, Ix.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Ix.jsx)(ax.d, {
                  text: xm.hudClockText
                })
              })]
            }), dm, "hudZoneNameKey" in xm && (0, Ix.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var sx = Um(66490);

    function px(mm) {
      let {
        controller: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)();
      return (0, Ix.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Hm.display.mountPlayer,
        title: Um("skyblockGame:mapYouAreHere"),
        children: (0, Ix.jsx)(sx.b, {
          icon: "player"
        })
      })
    }
    const Mx = Um(66680),
      Kx = Object.fromEntries(Mx.keys().map((mm => [mm.replace(/^\.\/(.*)\.png$/, "$1"), Mx(mm)])));

    function Qx(mm, Hm) {
      var Um;
      return null !== (Um = Kx[mm]) && void 0 !== Um ? Um : Kx[Hm]
    }

    function qx(mm) {
      let {
        imageKey: Hm,
        fallbackImageKey: Um,
        geometryKey: dm,
        alt: xm,
        className: Am
      } = mm;
      const [Dm, Bm] = (0, cm.useState)((() => function(mm, Hm) {
        return [{
          id: 0,
          imageKey: mm,
          geometryKey: Hm,
          phase: "shown"
        }]
      }(Hm, dm))), Pm = function(mm, Hm, Um) {
        const dm = mm[mm.length - 1];
        if (dm.imageKey === Hm && dm.geometryKey === Um) return mm;
        const xm = {
          id: dm.id + 1,
          imageKey: Hm,
          geometryKey: Um,
          phase: "entering"
        };
        return dm.geometryKey === Um ? [{
          ...dm,
          phase: "leaving"
        }, xm] : [xm]
      }(Dm, Hm, dm);
      return Pm !== Dm && Bm(Pm), (0, Ix.jsx)(Ix.Fragment, {
        children: Pm.map((mm => (0, Ix.jsx)("img", {
          className: Px()("SkyblockMapTerrainImage", Am, {
            Entering: "entering" === mm.phase,
            Leaving: "leaving" === mm.phase
          }),
          src: Qx(mm.imageKey, Um),
          alt: "leaving" === mm.phase ? "" : xm,
          onAnimationEnd: () => {
            Bm((Hm => function(mm, Hm) {
              return mm.flatMap((mm => mm.id !== Hm ? [mm] : "leaving" === mm.phase ? [] : [{
                ...mm,
                phase: "shown"
              }]))
            }(Hm, mm.id)))
          }
        }, mm.id)))
      })
    }
    var cx = Um(7639),
      vx = Um(1946);

    function Xx(mm) {
      if ("Tab" !== mm.key) return;
      const Hm = Array.from(mm.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Um = Hm.indexOf(document.activeElement);
      var dm;
      if (mm.shiftKey && Um <= 0) mm.preventDefault(), null === (dm = Hm.at(-1)) || void 0 === dm || dm.focus();
      else if (!mm.shiftKey && (-1 === Um || Um === Hm.length - 1)) {
        var xm;
        mm.preventDefault(), null === (xm = Hm[0]) || void 0 === xm || xm.focus()
      }
    }

    function tx() {
      const mm = (0, cm.useRef)(null);
      return (0, cm.useCallback)((Hm => {
        var Um;
        Hm ? (mm.current = document.activeElement, Hm.focus()) : null === (Um = mm.current) || void 0 === Um || Um.focus()
      }), [])
    }

    function jx(mm) {
      let {
        percent: Hm,
        label: Um,
        levelUpToken: dm,
        colour: xm
      } = mm;
      return (0, Ix.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Um,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Hm,
        "aria-valuetext": Um,
        children: [(0, Ix.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Hm/100})`
          }
        }), null !== dm && void 0 !== dm && (0, Ix.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": xm
          }
        }, dm)]
      })
    }

    function Zx(mm) {
      let {
        mount: Hm
      } = mm;
      return (0, Ix.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Hm,
        hidden: !0,
        children: (0, Ix.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Ix.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Ix.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Cx(mm, Hm, Um, dm) {
      (0, cm.useLayoutEffect)((() => {
        const xm = mm.current;
        if (!Um || null === Hm || void 0 === Hm || !Hm.local || !xm) return;
        const Am = Array.from(xm.querySelectorAll(".SkyblockMapNode")),
          Dm = [...Hm.points, ...Hm.portals],
          Bm = () => {
            const mm = xm.clientWidth,
              Um = xm.clientHeight,
              Bm = Am.map(((xm, Am) => {
                const Bm = Dm[Am];
                return {
                  id: Bm.id,
                  portal: Am >= Hm.points.length,
                  x: Bm.position[0] * mm / 100,
                  y: Bm.position[1] * Um / 100,
                  width: xm.offsetWidth / dm,
                  height: xm.offsetHeight / dm
                }
              })),
              Pm = new Map(Dm.map(((mm, Hm) => [mm.id, Am[Hm]])));
            for (const Hm of function(mm, Hm, Um) {
                const dm = [],
                  xm = [...mm].sort(((mm, Hm) => Number(Hm.portal) - Number(mm.portal) || mm.id.localeCompare(Hm.id)));
                for (const Am of xm) {
                  const mm = mm => Math.max(Am.width / 2, Math.min(Hm - Am.width / 2, mm)),
                    xm = mm => Math.max(Am.height / 2, Math.min(Um - Am.height / 2, mm)),
                    Dm = [mm(Am.x)],
                    Bm = [xm(Am.y)];
                  for (const Hm of dm) Dm.push(mm(Hm.x - (Hm.width + Am.width) / 2 - 4), mm(Hm.x + (Hm.width + Am.width) / 2 + 4)), Bm.push(xm(Hm.y - (Hm.height + Am.height) / 2 - 4), xm(Hm.y + (Hm.height + Am.height) / 2 + 4));
                  let Pm = {
                      ...Am,
                      x: Dm[0],
                      y: Bm[0]
                    },
                    Lm = 1 / 0,
                    Fm = 1 / 0;
                  for (const Hm of new Set(Dm))
                    for (const mm of new Set(Bm)) {
                      let Um = 0;
                      for (const Dm of dm) Um += Math.max(0, (Am.width + Dm.width) / 2 + 4 - Math.abs(Hm - Dm.x)) * Math.max(0, (Am.height + Dm.height) / 2 + 4 - Math.abs(mm - Dm.y));
                      const xm = (Hm - Am.x) ** 2 + (mm - Am.y) ** 2;
                      (Um < Lm || Um === Lm && xm < Fm) && (Pm = {
                        ...Am,
                        x: Hm,
                        y: mm
                      }, Lm = Um, Fm = xm)
                    }
                  dm.push(Pm)
                }
                return dm
              }(Bm, mm, Um)) {
              const mm = Pm.get(Hm.id);
              mm.style.left = `${Hm.x}px`, mm.style.top = `${Hm.y}px`
            }
          };
        Bm();
        const Pm = new ResizeObserver(Bm);
        Pm.observe(xm);
        for (const mm of Am) Pm.observe(mm);
        return () => {
          Pm.disconnect()
        }
      }), [mm, Hm, Um, dm])
    }
    var nx = Um(66488),
      ox = Um(66479);

    function zx(mm) {
      var Hm, Um, dm, xm;
      let {
        controller: Am,
        navigation: Dm
      } = mm;
      const Bm = (0, lx.h)(Fm, Am.getSnapshot()),
        {
          t: Pm
        } = (0, Rx.I)(),
        Lm = tx(),
        hm = Bm.presentation,
        bm = (0, cm.useRef)(null),
        am = (0, cm.useRef)(null),
        km = Boolean(Bm.open && (null === hm || void 0 === hm ? void 0 : hm.local) && hm.background),
        Rm = (0, nx.d)(bm, km, `${Bm.open}|${Bm.tab}|${null===hm||void 0===hm||null===(Hm=hm.background)||void 0===Hm?void 0:Hm.geometryKey}`, null !== (Um = null === hm || void 0 === hm || null === (dm = hm.background) || void 0 === dm ? void 0 : dm.ratio) && void 0 !== Um ? Um : 2);
      if (Cx(am, hm, Bm.open, Rm.view.zoom), !hm || !Bm.open) return null;
      const lm = hm.local ? hm.background : null,
        Im = {
          "--map-ratio": String(null !== (xm = null === lm || void 0 === lm ? void 0 : lm.ratio) && void 0 !== xm ? xm : 2),
          backgroundColor: null === lm || void 0 === lm ? void 0 : lm.colour
        },
        Nm = {
          "--map-zoom": String(Rm.view.zoom),
          transform: `translate(${100*Rm.view.x}%, ${100*Rm.view.y}%) scale(${Rm.view.zoom})`
        };
      return (0, Ix.jsx)(cx.d, {
        show: Bm.open,
        close: Am.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Lm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ix.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Pm("skyblockGame:map")
              }), hm.minimap && (0, Ix.jsx)("p", {
                children: hm.minimap.caption
              })]
            }), (0, Ix.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((mm => (0, Ix.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": mm === Bm.tab ? "true" : void 0,
                className: Px()({
                  Selected: mm === Bm.tab
                }),
                "aria-pressed": mm === Bm.tab,
                onClick: () => {
                  Am.selectTab(mm)
                },
                children: Pm("local" === mm ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, mm)))
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              onClick: Am.dismiss
            })]
          }), (0, Ix.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, Ix.jsxs)("div", {
              ref: bm,
              className: Px()("SkyblockMapCanvas", {
                Local: hm.local,
                Overview: !hm.local,
                Zoomed: Rm.view.zoom > 1
              }),
              style: Im,
              children: [(0, Ix.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: km ? Nm : void 0,
                children: (0, Ix.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: am,
                  children: [lm && (0, Ix.jsx)(qx, {
                    className: "SkyblockMapTerrain",
                    imageKey: lm.imageKey,
                    fallbackImageKey: lm.fallbackImageKey,
                    geometryKey: lm.geometryKey,
                    alt: lm.label
                  }), hm.local && (0, Ix.jsx)(Zx, {
                    mount: Dm.display.mountMapSearchArea
                  }), !hm.local && (0, Ix.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: hm.connections.map((mm => (0, Ix.jsx)("line", {
                      className: Px()({
                        Explored: mm.explored
                      }),
                      x1: mm.start[0],
                      y1: mm.start[1],
                      x2: mm.end[0],
                      y2: mm.end[1]
                    }, mm.id)))
                  }), hm.points.map((mm => {
                    const Hm = !hm.local && mm.thumbnail ? Kx[mm.thumbnail] : void 0;
                    return (0, Ix.jsxs)("div", {
                      className: Px()("SkyblockMapNode", {
                        Current: mm.current
                      }),
                      style: {
                        left: `${mm.position[0]}%`,
                        top: `${mm.position[1]}%`
                      },
                      children: [(0, Ix.jsxs)(vx.d, {
                        className: Px()("SkyblockMapPin", {
                          Unknown: !mm.visited,
                          Current: mm.current
                        }),
                        disabled: Bm.pending,
                        onClick: () => {
                          Am.travel(mm.travelKind, mm.travelId)
                        },
                        children: [Hm && (0, Ix.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Hm,
                          alt: ""
                        }), !Hm && (0, Ix.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Ix.jsx)(sx.b, {
                            icon: mm.icon
                          })
                        }), (0, Ix.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: mm.name
                        })]
                      }), mm.current && (0, Ix.jsx)("span", {
                        className: Px()("SkyblockMapHereBadge", {
                          Above: mm.position[1] > 50
                        }),
                        children: Pm("skyblockGame:mapYouAreHere")
                      })]
                    }, mm.id)
                  })), hm.portals.map((mm => (0, Ix.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${mm.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${mm.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Ix.jsxs)(vx.d, {
                      className: "SkyblockMapPin",
                      disabled: Bm.pending,
                      onClick: () => {
                        Am.travel(mm.travelKind, mm.travelId)
                      },
                      children: [(0, Ix.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: mm.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Ix.jsx)(sx.b, {
                          icon: mm.icon
                        })
                      }), (0, Ix.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: mm.name
                      })]
                    })
                  }, mm.id))), hm.local && (0, Ix.jsx)(px, {
                    controller: Dm
                  })]
                })
              }), km && (0, Ix.jsx)(ox.e, {
                zoom: Rm,
                zoomInLabel: Pm("skyblockGame:mapZoomIn"),
                zoomOutLabel: Pm("skyblockGame:mapZoomOut")
              }), (0, Ix.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Bm.feedback
              })]
            })
          }), (0, Ix.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [hm.progress && (0, Ix.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Ix.jsx)("span", {
                children: hm.progress
              }), (0, Ix.jsx)(jx, {
                percent: hm.percent,
                label: hm.progress
              })]
            }), hm.noLandmarks && (0, Ix.jsx)("span", {
              children: Pm("skyblockGame:mapNoLandmarks")
            }), hm.canTravel && (0, Ix.jsx)("span", {
              className: "SkyblockMapHint",
              children: Pm("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Jx(mm) {
      let {
        view: Hm,
        controller: Um,
        navigation: dm
      } = mm;
      const {
        t: xm
      } = (0, Rx.I)(), {
        isTouchScreen: Am
      } = (0, Lx.l)(["isTouchScreen"]);
      return (0, Ix.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": xm("skyblockGame:mapLocal"),
        children: [Am && (0, Ix.jsx)(vx.d, {
          className: "SkyblockMinimapOpen",
          onClick: Um.showLocal,
          children: xm("skyblockGame:map")
        }), (0, Ix.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Hm.colour
          },
          children: [(0, Ix.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: dm.display.mountTerrain,
            style: {
              width: Hm.width,
              height: Hm.height
            },
            children: [(0, Ix.jsx)(qx, {
              imageKey: Hm.imageKey,
              fallbackImageKey: Hm.fallbackImageKey,
              geometryKey: Hm.geometryKey,
              alt: Hm.label
            }), (0, Ix.jsx)(Zx, {
              mount: dm.display.mountMinimapSearchArea
            }), Hm.markers.map((mm => (0, Ix.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${mm.position[0]}%`,
                top: `${mm.position[1]}%`,
                color: mm.colour
              },
              title: mm.name,
              children: (0, Ix.jsx)(sx.b, {
                icon: mm.icon
              })
            }, mm.id)))]
          }), (0, Ix.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: xm("skyblockGame:mapYouAreHere"),
            children: (0, Ix.jsx)(sx.b, {
              icon: "player"
            })
          })]
        }), (0, Ix.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Hm.caption
        })]
      })
    }

    function ux(mm) {
      let {
        controller: Hm
      } = mm;
      return (0, Ix.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Hm.display.mountCompass,
        children: [(0, Ix.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Ix.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Ix.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Tx(mm) {
      let {
        controller: Hm,
        surface: Um
      } = mm;
      const {
        t: dm
      } = (0, Rx.I)(), xm = (0, lx.h)(VH, Hm.getSnapshot()), Am = tx();
      return xm.enabled ? (0, Ix.jsxs)(Ix.Fragment, {
        children: ["hud" === Um && (0, Ix.jsx)(Fx.c, {
          placement: "statBars",
          children: xm.hud && (0, Ix.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": xm.hud.colour
            },
            children: [(0, Ix.jsx)(jx, {
              percent: xm.hud.skill.percent,
              label: xm.hud.skill.xp,
              levelUpToken: xm.hud.levelUpToken,
              colour: xm.hud.colour
            }), (0, Ix.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Ix.jsxs)("span", {
                children: [xm.hud.skill.label, " \xb7 ", xm.hud.skill.level]
              }), (0, Ix.jsx)("span", {
                children: xm.hud.gain
              })]
            })]
          })
        }), "hud" === Um && (0, Ix.jsx)(Fx.c, {
          children: xm.hud && (0, Ix.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Ix.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Ix.jsx)("strong", {
                children: xm.hud.skill.label
              }), (0, Ix.jsx)("span", {
                children: xm.hud.gain
              })]
            }), (0, Ix.jsx)(jx, {
              percent: xm.hud.skill.percent,
              label: xm.hud.skill.xp,
              levelUpToken: xm.hud.levelUpToken,
              colour: xm.hud.colour
            }), (0, Ix.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Ix.jsx)("span", {
                children: xm.hud.skill.level
              }), (0, Ix.jsx)("span", {
                children: xm.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Um && (0, Ix.jsx)(cx.d, {
          show: xm.open,
          close: Hm.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Ix.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Am,
            onKeyDown: Xx,
            children: [(0, Ix.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Ix.jsxs)("div", {
                children: [(0, Ix.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: dm("skyblockGame:skills")
                }), (0, Ix.jsx)("p", {
                  children: dm("skyblockGame:skillsIntro")
                })]
              }), (0, Ix.jsx)(vx.f, {
                padIgnore: !0,
                onClick: Hm.dismiss
              })]
            }), (0, Ix.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Ix.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: xm.skills.map((mm => (0, Ix.jsxs)(vx.d, {
                  className: Px()("SkyblockSkillCard", {
                    Selected: mm.selected
                  }),
                  ariaPressed: mm.selected,
                  onClick: () => {
                    Hm.select(mm.id)
                  },
                  children: [(0, Ix.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Ix.jsx)(bx.c, {
                      itemName: mm.icon,
                      amount: 0
                    })
                  }), (0, Ix.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Ix.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Ix.jsx)("strong", {
                        children: mm.label
                      }), (0, Ix.jsx)("span", {
                        children: mm.level
                      })]
                    }), (0, Ix.jsx)(jx, {
                      percent: mm.percent,
                      label: `${mm.label}: ${mm.xp}`
                    }), (0, Ix.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: mm.xp
                    })]
                  })]
                }, mm.id)))
              }), xm.detail && (0, Ix.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Ix.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Ix.jsx)(bx.c, {
                    itemName: xm.detail.icon,
                    amount: 0
                  })
                }), (0, Ix.jsx)("h3", {
                  children: xm.detail.label
                }), (0, Ix.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: xm.detail.level
                }), (0, Ix.jsx)("p", {
                  children: xm.detail.description
                }), (0, Ix.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Ix.jsx)("strong", {
                    children: dm("skyblockGame:currentBenefit")
                  }), (0, Ix.jsx)("span", {
                    children: xm.detail.benefit
                  })]
                }), (0, Ix.jsx)(jx, {
                  percent: xm.detail.percent,
                  label: xm.detail.xp
                }), (0, Ix.jsx)("p", {
                  children: xm.detail.xp
                }), (0, Ix.jsx)("h4", {
                  children: dm("skyblockGame:earnXp")
                }), (0, Ix.jsx)("ul", {
                  children: xm.detail.sources.map((mm => (0, Ix.jsx)("li", {
                    children: mm
                  }, mm)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var ex = Um(1822),
      Sx = Um(8628),
      rx = Um(483);

    function gx(mm) {
      let {
        item: Hm
      } = mm;
      return (0, Ix.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Ix.jsx)(bx.c, {
          itemName: Hm,
          amount: 0
        })
      })
    }

    function yx(mm) {
      let {
        name: Hm,
        percent: Um,
        progress: dm
      } = mm;
      return (0, Ix.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Ix.jsx)(jx, {
          percent: Um,
          label: `${(0,rx.Qb)(Hm)}: ${dm}`
        }), (0, Ix.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: dm
        })]
      })
    }

    function Ex(mm) {
      let {
        subquests: Hm,
        showDescriptions: Um = !1
      } = mm;
      return (0, Ix.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Hm.map((mm => {
          const Hm = Um && "completed" === mm.status,
            dm = (0, Ix.jsxs)("li", {
              className: Px()("SkyblockQuestStep", mm.status, {
                JustFinished: mm.justFinished,
                JustUnlocked: mm.justUnlocked
              }),
              tabIndex: Hm ? 0 : void 0,
              children: [null !== mm.iconItem && (0, Ix.jsx)(gx, {
                item: mm.iconItem
              }), null === mm.iconItem && (0, Ix.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === mm.status ? "\u2713" : "skipped" === mm.status ? "\u2212" : "\u25cb"
              }), (0, Ix.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Ix.jsx)("strong", {
                  children: (0, Ix.jsx)(Sx.b, {
                    text: mm.name
                  })
                }), Um && !Hm && (0, Ix.jsx)("span", {
                  children: (0, Ix.jsx)(Sx.b, {
                    text: mm.description
                  })
                }), null !== mm.barPercent && (0, Ix.jsx)(yx, {
                  name: mm.name,
                  percent: mm.barPercent,
                  progress: mm.progress
                }), null === mm.barPercent && !Hm && (0, Ix.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: mm.statusLabel
                })]
              })]
            }, mm.id);
          return Hm ? (0, Ix.jsx)(ex.d, {
            delayShow: 200,
            tooltipInner: (0, Ix.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Ix.jsx)("span", {
                children: (0, Ix.jsx)(Sx.b, {
                  text: mm.description
                })
              }), (0, Ix.jsx)("strong", {
                children: mm.statusLabel
              })]
            }),
            children: dm
          }, mm.id) : dm
        }))
      })
    }

    function Vx(mm) {
      let {
        quest: Hm,
        select: Um
      } = mm;
      const {
        t: dm
      } = (0, Rx.I)(), xm = Hm.focusStep;
      return (0, Ix.jsxs)(vx.d, {
        className: Px()("SkyblockQuestCard", {
          Selected: Hm.selected,
          Tracked: Hm.tracked
        }),
        onClick: () => {
          Um(Hm.id)
        },
        children: [(0, Ix.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Ix.jsx)("strong", {
            children: (0, Ix.jsx)(Sx.b, {
              text: Hm.name
            })
          }), Hm.tracked && (0, Ix.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: dm("skyblockGame:currentQuest")
          })]
        }), xm && (0, Ix.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== xm.iconItem && (0, Ix.jsx)(gx, {
            item: xm.iconItem
          }), (0, Ix.jsx)(yx, {
            name: xm.name,
            percent: xm.barPercent,
            progress: xm.progress
          })]
        }), (0, Ix.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Hm.progress
        })]
      })
    }

    function Wx(mm) {
      let {
        controller: Hm,
        surface: Um
      } = mm;
      const dm = (0, lx.h)(GH, Hm.getSnapshot()),
        {
          t: xm
        } = (0, Rx.I)(),
        Am = tx();
      return dm.enabled ? (0, Ix.jsxs)(Ix.Fragment, {
        children: ["hud" === Um && (0, Ix.jsx)(Ix.Fragment, {
          children: dm.tracked && (0, Ix.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: fH,
            children: (0, Ix.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [dm.trackedStepPulse > 0 && (0, Ix.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, dm.trackedStepPulse), (0, Ix.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: xm("skyblockGame:currentQuest")
              }), (0, Ix.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Ix.jsx)("strong", {
                  children: (0, Ix.jsx)(Sx.b, {
                    text: dm.tracked.name
                  })
                }), null !== dm.tracked.clock && (0, Ix.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: dm.tracked.clock
                })]
              }), (0, Ix.jsx)(Ex, {
                subquests: dm.tracked.subquests
              })]
            })
          })
        }), "menu" === Um && (0, Ix.jsx)(cx.d, {
          show: dm.open,
          close: Hm.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Ix.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Am,
            onKeyDown: Xx,
            children: [(0, Ix.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Ix.jsx)("div", {
                children: (0, Ix.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: xm("skyblockGame:quests")
                })
              }), (0, Ix.jsx)(vx.f, {
                padIgnore: !0,
                onClick: Hm.dismiss
              })]
            }), (0, Ix.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Ix.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Ix.jsx)("h3", {
                  children: xm("skyblockGame:current")
                }), 0 === dm.active.length && (0, Ix.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: xm("skyblockGame:noActiveQuests")
                }), dm.active.map((mm => (0, Ix.jsx)(Vx, {
                  quest: mm,
                  select: Hm.select
                }, mm.id))), (0, Ix.jsx)("h3", {
                  children: (0, Ix.jsxs)("button", {
                    type: "button",
                    className: Px()("SkyblockQuestSectionToggle", {
                      Expanded: dm.completedExpanded
                    }),
                    "aria-expanded": dm.completedExpanded,
                    onClick: Hm.toggleCompleted,
                    children: [(0, Ix.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), xm("skyblockGame:completed"), (0, Ix.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: dm.completed.length
                    })]
                  })
                }), dm.completedExpanded && 0 === dm.completed.length && (0, Ix.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: xm("skyblockGame:noCompletedQuests")
                }), dm.completedExpanded && dm.completed.map((mm => (0, Ix.jsx)(Vx, {
                  quest: mm,
                  select: Hm.select
                }, mm.id)))]
              }), dm.detail && (0, Ix.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [dm.detail.completed && (0, Ix.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: xm("skyblockGame:completedQuest")
                }), (0, Ix.jsx)("h3", {
                  children: (0, Ix.jsx)(Sx.b, {
                    text: dm.detail.name
                  })
                }), (0, Ix.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Ix.jsx)(Sx.b, {
                    text: dm.detail.description
                  })
                }), (0, Ix.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [dm.detail.progress, null !== dm.detail.clock && (0, Ix.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: dm.detail.clock
                  })]
                }), (0, Ix.jsx)(Ex, {
                  subquests: dm.detail.subquests,
                  showDescriptions: !0
                }), dm.detail.tracked && (0, Ix.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: dm.detail.trackLabel
                }), !dm.detail.completed && !dm.detail.tracked && (0, Ix.jsx)(vx.h, {
                  onClick: Hm.trackSelected,
                  disabled: !dm.detail.canTrack,
                  children: dm.detail.trackLabel
                }), dm.detail.canViewDialogue && (0, Ix.jsx)(vx.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Hm.viewDialogue,
                  children: xm("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ox = Um(1844),
      fx = Um(1801);

    function Gx(mm, Hm, Um, dm, xm) {
      const Am = mm => "linear" === xm ? mm : {
          ud: xm,
          point: mm
        },
        Dm = {};
      for (const [Bm, Pm] of dm)
        for (const [Hm, Um] of Object.entries(mm(Bm, Pm, Am))) Dm[Hm] ??= {
          timeline: []
        }, Dm[Hm].timeline.push(Um);
      return {
        Cd: Hm,
        loop: Um,
        od: Dm
      }
    }
    const wx = .547,
      Yx = .022,
      ix = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      mA = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function HA(mm, Hm, Um) {
      const {
        drop: dm = 0,
        shift: xm = 0,
        torso: Am = 0,
        nod: Dm = 0,
        tilt: Bm = 0,
        legs: Pm = [0, 0],
        arms: Lm = 0,
        spread: Fm = 0
      } = Hm, hm = wx * Math.cos(Am) - Yx * Math.sin(Am), bm = wx * Math.sin(Am) + Yx * Math.cos(Am), am = Um([0, -dm, xm]);
      return {
        LowerBody: {
          timeFraction: mm,
          position: am,
          rotation: Um([0, 0, 0])
        },
        UpperBody: {
          timeFraction: mm,
          position: am,
          rotation: Um([Am, 0, Bm])
        },
        HeadMesh: {
          timeFraction: mm,
          position: Um([0, hm - wx - dm, bm - Yx + xm]),
          rotation: Um([Am + Dm, 0, Bm])
        },
        LegLeftMesh: {
          timeFraction: mm,
          rotation: Um([Pm[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: mm,
          rotation: Um([Pm[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: mm,
          rotation: Um([Lm, 0, Fm])
        },
        ArmRightMesh: {
          timeFraction: mm,
          rotation: Um([Lm, 0, -Fm])
        }
      }
    }

    function UA(mm, Hm, Um) {
      return Gx(HA, mm, Hm, Um, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function dA(mm) {
      return "number" === typeof mm ? [mm, mm] : mm
    }

    function xA(mm, Hm, Um) {
      const {
        rise: dm = 0,
        shift: xm = 0,
        torso: Am = 0,
        twist: Dm = 0,
        tilt: Bm = 0,
        nod: Pm = 0,
        cock: Lm = 0,
        arms: Fm = 0,
        spread: hm = 0
      } = Hm, [bm, am] = dA(Fm), [km, Rm] = dA(hm);
      return {
        TorsoNode: {
          timeFraction: mm,
          position: Um([0, dm, xm]),
          rotation: Um([Am, Dm, Bm])
        },
        HeadMesh: {
          timeFraction: mm,
          rotation: Um([Pm, 0, Lm])
        },
        ArmLeftMesh: {
          timeFraction: mm,
          rotation: Um([bm, 0, km])
        },
        ArmRightMesh: {
          timeFraction: mm,
          rotation: Um([am, 0, -Rm])
        }
      }
    }
    const AA = [1.0625, -1, 0];

    function DA(mm) {
      return "number" === typeof mm ? [mm, mm] : mm
    }

    function BA(mm, Hm, Um) {
      const {
        drop: dm = 0,
        shift: xm = 0,
        torso: Am = 0,
        tilt: Dm = 0,
        nod: Bm = 0,
        cock: Pm = 0,
        legs: Lm = [0, 0],
        arms: Fm = 0,
        spread: hm = 0
      } = Hm, [bm, am] = DA(Fm), [km, Rm] = DA(hm), lm = -Am, Im = -Dm, [Nm, sm, pm] = function(mm, Hm) {
        const [Um, dm, xm] = [-AA[0], AA[1], -AA[2]], Am = Um * Math.cos(Hm) - dm * Math.sin(Hm), Dm = Um * Math.sin(Hm) + dm * Math.cos(Hm);
        return [Am - Um, -(Dm * Math.cos(mm) - xm * Math.sin(mm) - dm), Dm * Math.sin(mm) + xm * Math.cos(mm) - xm]
      }(lm, Im), Mm = Um([0, -dm, xm]);
      return {
        TorsoNode: {
          timeFraction: mm,
          position: Um([Nm, sm - dm, pm + xm]),
          rotation: Um([lm, 0, Im])
        },
        HeadMesh: {
          timeFraction: mm,
          rotation: Um([-Bm, 0, -Pm])
        },
        ArmLeftMesh: {
          timeFraction: mm,
          rotation: Um([-bm, 0, -km])
        },
        ArmRightMesh: {
          timeFraction: mm,
          rotation: Um([-am, 0, Rm])
        },
        LegLeftMesh: {
          timeFraction: mm,
          position: Mm,
          rotation: Um([-Lm[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: mm,
          position: Mm,
          rotation: Um([-Lm[1], 0, 0])
        }
      }
    }
    var PA = Um(42983),
      LA = Um(66256),
      FA = Um(42975);

    function hA(mm, Hm, Um) {
      var dm, xm;
      const Am = function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return mm + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - mm) * Um
        },
        [Dm, Bm] = null !== (dm = mm.legs) && void 0 !== dm ? dm : [0, 0],
        [Pm, Lm] = null !== (xm = Hm.legs) && void 0 !== xm ? xm : [0, 0];
      return {
        drop: Am(mm.drop, Hm.drop),
        shift: Am(mm.shift, Hm.shift),
        torso: Am(mm.torso, Hm.torso),
        nod: Am(mm.nod, Hm.nod),
        tilt: Am(mm.tilt, Hm.tilt),
        legs: [Am(Dm, Pm), Am(Bm, Lm)],
        arms: Am(mm.arms, Hm.arms),
        spread: Am(mm.spread, Hm.spread)
      }
    }
    const bA = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      aA = UA(4400, !0, [
        [0, bA],
        [.16, {
          ...bA,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, bA],
        [.44, {
          ...bA,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, hA(bA, ix, .7)],
        [.66, hA(bA, ix, .78)],
        [.74, hA(bA, mA, .65)],
        [.86, {
          ...bA,
          drop: .14
        }],
        [1, bA]
      ], "catmull-rom-spline"),
      kA = {
        ...bA,
        drop: .14,
        torso: .3,
        spread: .4
      },
      RA = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      lA = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      IA = {
        caveGolem: aA,
        magmaGolem: UA(3600, !0, [
          [0, kA],
          [.12, {
            ...kA,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...kA,
            tilt: -.08
          }],
          [.4, {
            ...kA,
            tilt: .06,
            drop: .11
          }],
          [.52, hA(kA, ix, .9)],
          [.62, hA(kA, mA, .8)],
          [.7, hA(kA, mA, .45)],
          [.78, hA(kA, mA, .85)],
          [.9, {
            ...kA,
            drop: .17
          }],
          [1, kA]
        ], "catmull-rom-spline"),
        frostWraith: function(mm, Hm, Um) {
          return Gx(xA, mm, Hm, Um, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, RA],
          [.14, {
            ...RA,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...RA,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...RA,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...RA,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...RA,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...RA,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...RA,
            rise: .16,
            tilt: -.04
          }],
          [1, RA]
        ], "catmull-rom-spline"),
        tikiTerror: function(mm, Hm, Um) {
          return Gx(BA, mm, Hm, Um, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, lA],
          [.16, {
            ...lA,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, lA],
          [.44, {
            ...lA,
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
            ...lA,
            drop: .1
          }],
          [1, lA]
        ], "catmull-rom-spline")
      },
      NA = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      sA = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      pA = Object.fromEntries(Object.entries(IA).map((mm => {
        let [Hm, Um] = mm;
        return [Hm, (0, FA.c)((0, PA.d)(Um), Hm)]
      })));

    function MA(mm) {
      const Hm = function(mm) {
        var Hm;
        const Um = (0, LA.b)(mm).poseRig;
        return null !== (Hm = sA[mm]) && void 0 !== Hm ? Hm : void 0 === Um ? null : NA[Um]
      }(mm);
      return null === Hm ? null : pA[Hm]
    }

    function KA(mm) {
      return {
        "--difficulty-colour": mm
      }
    }
    const QA = (0, cm.lazy)((() => (0, fx.d)(Um.e(294).then((() => Um(68754))), (mm => mm.MobPreview))));

    function qA(mm) {
      var Hm, Um, dm;
      let {
        picker: xm,
        controller: Am
      } = mm;
      const {
        t: Dm
      } = (0, Rx.I)(), Bm = tx(), {
        page: Pm
      } = xm;
      return (0, Ix.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Bm,
        onKeyDown: mm => {
          "ArrowLeft" === mm.key ? (mm.preventDefault(), mm.stopPropagation(), Am.previous()) : "ArrowRight" === mm.key ? (mm.preventDefault(), mm.stopPropagation(), Am.next()) : Xx(mm)
        },
        style: KA(Pm.colour),
        children: [(0, Ix.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Ix.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: xm.dungeonName
          }), (0, Ix.jsx)(vx.f, {
            padIgnore: !0,
            onClick: Am.dismiss
          })]
        }), (0, Ix.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Ix.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Ix.jsx)(vx.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !xm.canPrevious,
              onClick: Am.previous,
              children: (0, Ix.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Ix.jsx)(Ox.d, {
                  name: "angle-up"
                })
              })
            }), (0, Ix.jsxs)("div", {
              className: Px()("SkyblockBossPickerBoss", {
                Locked: !Pm.unlocked
              }),
              children: [null !== Pm.bossMobType && (0, Ix.jsx)(cm.Suspense, {
                fallback: (0, Ix.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Ix.jsx)(QA, {
                  className: "SkyblockBossPickerModel",
                  mobType: Pm.bossMobType,
                  variation: Pm.bossMobVariation,
                  animation: null !== (Hm = MA(Pm.bossMobType)) && void 0 !== Hm ? Hm : void 0
                })
              }), null === Pm.bossMobType && (0, Ix.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Ix.jsx)(vx.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !xm.canNext,
              onClick: Am.next,
              children: (0, Ix.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Ix.jsx)(Ox.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Ix.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Pm.beaten && (0, Ix.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Pm.label]
            }), (0, Ix.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Um = Pm.bossName) && void 0 !== Um ? Um : "???"
            }), (0, Ix.jsxs)("span", {
              className: Px()("SkyblockBossPickerRecord", {
                Locked: null !== Pm.lockedHint
              }),
              children: [null !== Pm.lockedHintHighlight && (0, Ix.jsxs)(Ix.Fragment, {
                children: [Pm.lockedHintHighlight.before, (0, Ix.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: KA(Pm.lockedHintHighlight.colour),
                  children: [null !== Pm.lockedHintHighlight.icon && (0, Ix.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Ix.jsx)(bx.c, {
                      itemName: Pm.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Pm.lockedHintHighlight.name]
                }), Pm.lockedHintHighlight.after]
              }), null === Pm.lockedHintHighlight && (null !== (dm = Pm.lockedHint) && void 0 !== dm ? dm : Pm.summary)]
            })]
          }), (0, Ix.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: xm.pages.map((mm => (0, Ix.jsx)("span", {
              className: Px()("SkyblockBossPickerDot", {
                Current: mm.current,
                Locked: !mm.unlocked
              }),
              style: KA(mm.colour)
            }, mm.difficulty)))
          }), (0, Ix.jsx)(vx.k, {
            className: "SkyblockBossPickerFight",
            disabled: !Pm.unlocked,
            onClick: Am.enter,
            children: Dm("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function cA(mm) {
      let {
        dungeon: Hm,
        select: Um
      } = mm;
      return (0, Ix.jsxs)(vx.d, {
        className: Px()("SkyblockDungeonCard", {
          Selected: Hm.selected
        }),
        onClick: () => {
          Um(Hm.id)
        },
        children: [(0, Ix.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Ix.jsx)("strong", {
            children: Hm.name
          }), (0, Ix.jsx)("span", {
            children: Hm.beatenSummary
          })]
        }), (0, Ix.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Hm.difficulties.map((mm => (0, Ix.jsxs)("span", {
            className: Px()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: mm.beaten
            }),
            style: KA(mm.colour),
            title: mm.summary,
            children: [mm.beaten && (0, Ix.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), mm.label]
          }, mm.difficulty)))
        })]
      })
    }

    function vA(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(mU, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)(),
        xm = tx();
      return Um.enabled ? (0, Ix.jsxs)(cx.d, {
        show: Um.open,
        close: Hm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Um.picker && (0, Ix.jsx)(qA, {
          picker: Um.picker,
          controller: Hm
        }), !Um.picker && (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: xm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: dm("skyblockGame:dungeons")
              }), (0, Ix.jsx)("p", {
                children: dm("skyblockGame:dungeonsIntro")
              })]
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              onClick: Hm.dismiss
            })]
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Ix.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Um.dungeons.map((mm => (0, Ix.jsx)(cA, {
                dungeon: mm,
                select: Hm.select
              }, mm.id)))
            }), Um.detail && (0, Ix.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Ix.jsx)("h3", {
                children: Um.detail.name
              }), (0, Ix.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Um.detail.difficulties.map((mm => (0, Ix.jsxs)("li", {
                  className: Px()("SkyblockDungeonRecord", {
                    Beaten: mm.beaten
                  }),
                  children: [(0, Ix.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: KA(mm.colour),
                    children: [mm.beaten && (0, Ix.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), mm.label]
                  }), (0, Ix.jsx)("span", {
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

    function XA(mm) {
      let {
        collection: Hm,
        select: Um
      } = mm;
      return (0, Ix.jsxs)(vx.d, {
        className: Px()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Hm.selected,
          Locked: Hm.locked
        }),
        ariaPressed: Hm.selected,
        onClick: () => {
          Um(Hm.id)
        },
        children: [(0, Ix.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Ix.jsx)(bx.c, {
            itemName: Hm.icon,
            amount: 0
          })
        }), (0, Ix.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Ix.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Ix.jsx)("strong", {
              children: Hm.name
            }), (0, Ix.jsx)("span", {
              children: Hm.tier
            })]
          }), (0, Ix.jsx)(jx, {
            percent: Hm.percent,
            label: `${Hm.name}: ${Hm.progress}`
          }), (0, Ix.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Hm.progress
          })]
        })]
      })
    }

    function tA(mm) {
      let {
        collection: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)();
      return (0, Ix.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Ix.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Ix.jsx)(bx.c, {
            itemName: Hm.icon,
            amount: 0
          })
        }), (0, Ix.jsx)("h3", {
          children: Hm.name
        }), (0, Ix.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Hm.tier
        }), (0, Ix.jsx)("p", {
          children: Hm.locked ? Um("skyblockGame:collectionLocked") : Hm.count
        }), null !== Hm.nextReward && (0, Ix.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Ix.jsx)("strong", {
            children: Um("skyblockGame:collectionNextReward")
          }), (0, Ix.jsx)("span", {
            children: Hm.nextReward
          })]
        }), (0, Ix.jsx)(jx, {
          percent: Hm.percent,
          label: Hm.progress
        }), (0, Ix.jsx)("p", {
          children: Hm.progress
        })]
      })
    }

    function jA(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(MU, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)(),
        xm = tx();
      return Um.enabled ? (0, Ix.jsx)(cx.d, {
        show: Um.open,
        close: Hm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: xm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: dm("skyblockGame:collections")
              }), (0, Ix.jsxs)("p", {
                children: [dm("skyblockGame:collectionsIntro"), " ", Um.tiersUnlocked]
              })]
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              onClick: Hm.dismiss
            })]
          }), (0, Ix.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Um.categories.map((mm => (0, Ix.jsxs)(vx.d, {
              className: Px()("SkyblockCollectionCategory", {
                Selected: mm.selected
              }),
              ariaPressed: mm.selected,
              padTabSelected: mm.selected,
              onClick: () => {
                Hm.selectCategory(mm.id)
              },
              children: [(0, Ix.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Ix.jsx)(bx.c, {
                  itemName: mm.icon,
                  amount: 0
                })
              }), (0, Ix.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Ix.jsx)("strong", {
                  children: mm.label
                }), (0, Ix.jsx)("span", {
                  children: mm.tiers
                })]
              })]
            }, mm.id)))
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, Ix.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Um.collections.map((mm => (0, Ix.jsx)(XA, {
                collection: mm,
                select: Hm.select
              }, mm.id)))
            }), Um.detail && (0, Ix.jsx)(tA, {
              collection: Um.detail
            })]
          })]
        })
      }) : null
    }
    const ZA = ["completed", "active", "available", "locked"],
      CA = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function nA(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(oU, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)(),
        xm = tx();
      return Um.enabled ? (0, Ix.jsx)(cx.d, {
        show: Um.open,
        close: Hm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: xm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: dm("skyblockDevQuests:title")
              }), (0, Ix.jsx)("p", {
                children: dm("skyblockDevQuests:intro")
              })]
            }), (0, Ix.jsx)(vx.f, {
              onClick: Hm.dismiss
            })]
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [ZA.map((mm => (0, Ix.jsx)("span", {
              className: Px()("SkyblockQuestGraphLegendState", mm),
              children: dm(`skyblockDevQuests:state_${mm}`)
            }, mm))), CA.map((mm => (0, Ix.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Ix.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Ix.jsx)("line", {
                  className: Px()("SkyblockQuestGraphEdge", mm),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), dm(`skyblockDevQuests:edge_${mm}`)]
            }, mm)))]
          }), (0, Ix.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Ix.jsxs)("div", {
              className: Px()("SkyblockQuestGraphCanvas", {
                Planning: Um.planning
              }),
              style: {
                width: Um.width,
                height: Um.height
              },
              children: [(0, Ix.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Um.width,
                height: Um.height,
                "aria-hidden": "true",
                children: [(0, Ix.jsx)("defs", {
                  children: (0, Ix.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Ix.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Um.edges.map((mm => (0, Ix.jsx)("path", {
                  className: Px()("SkyblockQuestGraphEdge", mm.kind, {
                    InPlan: mm.inPlan
                  }),
                  d: mm.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, mm.key)))]
              }), Um.nodes.map((mm => (0, Ix.jsxs)("button", {
                type: "button",
                className: Px()("SkyblockQuestGraphNode", mm.state, {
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
                  Hm.hover(mm.id)
                },
                onMouseLeave: () => {
                  Hm.hover(null)
                },
                onFocus: () => {
                  Hm.hover(mm.id)
                },
                onBlur: () => {
                  Hm.hover(null)
                },
                onClick: () => {
                  Hm.jump(mm.id)
                },
                children: [(0, Ix.jsx)("strong", {
                  children: mm.name
                }), (0, Ix.jsx)("span", {
                  children: mm.detail
                })]
              }, mm.id)))]
            })
          })]
        })
      }) : null
    }
    const oA = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      zA = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${OU}ms`,
        "--forge-duration": "2150ms"
      },
      JA = Array.from({
        length: 18
      }, ((mm, Hm) => ({
        "--ember-left": `${(4+92*(.618034*Hm%1)).toFixed(1)}%`,
        "--ember-size": 3 + Hm % 3 * 2 + "px",
        "--ember-drift": 14 * (Hm % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Hm%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Hm%8).toFixed(2)}s`
      })));

    function uA(mm) {
      if (mm.style.removeProperty("--part-size"), null === mm.parentElement || "wrap" === getComputedStyle(mm.parentElement).flexWrap) return;
      const Hm = [...mm.children],
        Um = getComputedStyle(mm),
        dm = parseFloat(Um.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        xm = (mm.clientHeight - parseFloat(Um.rowGap) * (Hm.length - 1)) / Hm.length,
        Am = Hm.map((mm => {
          const Hm = getComputedStyle(mm),
            Um = mm.querySelector("h3"),
            Am = mm.querySelector(".SkyblockForgeParts");
          if (null === Um || null === Am) return dm;
          const Dm = xm - parseFloat(Hm.paddingTop) - parseFloat(Hm.paddingBottom) - Um.offsetHeight - parseFloat(getComputedStyle(Um).marginBottom),
            Bm = parseFloat(getComputedStyle(Am).columnGap),
            Pm = Am.children.length;
          let Lm = 0;
          for (let dm = 1; dm <= Pm; dm++) {
            const mm = Math.ceil(Pm / dm);
            Lm = Math.max(Lm, Math.min((Am.clientWidth - Bm * (dm - 1)) / dm, (Dm - Bm * (mm - 1)) / mm))
          }
          return Lm
        }));
      mm.style.setProperty("--part-size", `${Math.floor(Math.max(dm,Math.min(...Am)))}px`)
    }

    function TA(mm) {
      var Hm, Um, dm, xm, Am;
      let {
        controller: Dm
      } = mm;
      const Bm = (0, lx.h)(Hd, Dm.getSnapshot()),
        {
          t: Pm
        } = (0, Rx.I)(),
        Lm = tx(),
        Fm = function() {
          const mm = (0, cm.useRef)(null),
            Hm = (0, cm.useRef)(null);
          return (0, cm.useLayoutEffect)((() => {
            null !== mm.current && uA(mm.current)
          })), (0, cm.useCallback)((Um => {
            var dm;
            null === (dm = Hm.current) || void 0 === dm || dm.disconnect(), Hm.current = null, mm.current = Um, null !== Um && (Hm.current = new ResizeObserver((() => {
              uA(Um)
            })), Hm.current.observe(Um))
          }), [])
        }(),
        hm = function(mm) {
          const Hm = (0, cm.useRef)(null);
          return (0, cm.useLayoutEffect)((() => {
            const mm = Hm.current;
            if (null !== mm) {
              mm.style.removeProperty("font-size");
              for (let Hm = 1.7; Hm > 1.1 && mm.scrollWidth > mm.clientWidth; Hm -= .1) mm.style.fontSize = Hm - .1 + "rem"
            }
          }), [mm]), (0, cm.useCallback)((mm => {
            Hm.current = mm
          }), [])
        }(null === (Hm = Bm.preview) || void 0 === Hm ? void 0 : Hm.name),
        am = (0, cm.useRef)(null),
        km = (0, cm.useRef)({}),
        Rm = Bm.forging,
        lm = null !== (Um = null === Rm || void 0 === Rm ? void 0 : Rm.preview.tier) && void 0 !== Um ? Um : 0,
        Im = null !== (dm = null === Rm || void 0 === Rm ? void 0 : Rm.preview.named) && void 0 !== dm && dm,
        Nm = (0, cm.useMemo)((() => {
          return null === Rm ? null : {
            flames: (mm = lm, Hm = Im, Array.from({
              length: 26 + 6 * mm + (Hm ? 20 : 0)
            }, ((mm, Hm) => {
              const Um = Hm < 6,
                dm = Math.random() * Math.PI * 2,
                xm = Um ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Am = Math.cos(dm) * xm,
                Dm = Math.sin(dm) * xm - 2 - 3 * Math.random(),
                Bm = Math.random(),
                [Pm, Lm, Fm] = Um ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Bm < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Bm < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Bm < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Pm,
                "--x0": `${(.15*Am).toFixed(2)}rem`,
                "--y0": `${(.15*Dm).toFixed(2)}rem`,
                "--x": `${Am.toFixed(2)}rem`,
                "--y": `${Dm.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Lm.toFixed(2)}rem`,
                "--duration": `${Math.round(Fm)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: wU(lm, Im)
          };
          var mm, Hm
        }), [null === Rm || void 0 === Rm ? void 0 : Rm.id]);
      if (!Bm.enabled) return null;
      const sm = Bm.preview,
        pm = Bm.arriving,
        Mm = null !== pm && !pm.sameSword,
        Km = null !== sm && (0, Ix.jsx)(bx.c, {
          itemName: sm.baseSword,
          amount: 0,
          enchantmentTier: sm.enchantmentTier
        });
      return (0, Ix.jsx)(cx.d, {
        show: Bm.open,
        close: Dm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Lm,
          onKeyDown: Xx,
          children: [(0, Ix.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: JA.map(((mm, Hm) => (0, Ix.jsx)("span", {
              style: mm
            }, Hm)))
          }), (0, Ix.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Pm("skyblockGame:forgeTitle")
              }), (0, Ix.jsx)("p", {
                children: Pm("skyblockGame:forgeIntro")
              })]
            }), (0, Ix.jsx)(vx.f, {
              onClick: Dm.dismiss
            })]
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Ix.jsx)("div", {
              ref: Fm,
              className: Px()("SkyblockForgeSlots", {
                Locked: null !== Rm
              }),
              children: Bm.slots.map((mm => (0, Ix.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Ix.jsx)("h3", {
                  children: mm.label
                }), (0, Ix.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: mm.parts.map((Hm => (0, Ix.jsx)("button", {
                    type: "button",
                    className: Px()("SkyblockForgePart", {
                      Selected: Hm.selected,
                      Missing: Hm.placeholder
                    }),
                    disabled: Hm.placeholder,
                    title: Hm.placeholder ? Pm("skyblockGame:forgePickParts") : Hm.itemName,
                    "aria-pressed": Hm.selected,
                    onClick: () => {
                      Dm.select(mm.kind, Hm.material)
                    },
                    children: (0, Ix.jsx)(bx.c, {
                      itemName: Hm.itemName,
                      amount: Hm.owned
                    })
                  }, Hm.material)))
                })]
              }, mm.kind)))
            }), (0, Ix.jsxs)("div", {
              className: Px()("SkyblockForgeAnvil", {
                Named: null === sm || void 0 === sm ? void 0 : sm.named
              }),
              style: {
                "--tier": null === sm ? "transparent" : bm.Y[sm.enchantmentTier]
              },
              children: [(0, Ix.jsxs)("div", {
                className: Px()("SkyblockForgeAltar", {
                  Forging: null !== Rm
                }),
                style: null === Rm ? void 0 : zA,
                children: [(0, Ix.jsxs)("div", {
                  className: Px()("SkyblockForgeMount", {
                    Arrive: null !== pm
                  }),
                  children: [null === sm && (0, Ix.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Ix.jsx)(bx.c, {
                      itemName: Bm.unformedSword,
                      amount: 0
                    })
                  }), null !== sm && (0, Ix.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== sm && null === Rm && (0, Ix.jsx)("div", {
                    ref: am,
                    className: "SkyblockForgeFloat",
                    children: (0, Ix.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Km
                    })
                  }), null !== sm && (0, Ix.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: GU.map(((mm, Hm) => (0, Ix.jsx)("span", {
                      className: Px()({
                        Rune: "" !== mm.rune
                      }),
                      style: mm.style,
                      children: mm.rune
                    }, Hm)))
                  }), null !== Rm && null !== Nm && (0, Ix.jsxs)(Ix.Fragment, {
                    children: [(0, Ix.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Ix.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Nm.flames.map(((mm, Hm) => (0, Ix.jsx)("span", {
                        style: mm
                      }, Hm)))
                    }), (0, Ix.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: km.current,
                      children: (0, Ix.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Km
                      })
                    }), (0, Ix.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Ix.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (lm >= 4 || Im) && (0, Ix.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Ix.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Nm.sparks.map(((mm, Hm) => (0, Ix.jsx)("span", {
                        style: mm
                      }, Hm)))
                    }), (0, Ix.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Ix.jsx)("p", {
                  className: Px()("SkyblockForgeStatus", null === (xm = Bm.status) || void 0 === xm ? void 0 : xm.tone),
                  children: null === (Am = Bm.status) || void 0 === Am ? void 0 : Am.text
                })]
              }), null === sm && (0, Ix.jsx)("p", {
                className: Px()("SkyblockForgeName Waiting", {
                  ArriveText: Mm
                }),
                children: Pm(Bm.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== sm && (0, Ix.jsx)("h3", {
                ref: hm,
                className: Px()("SkyblockForgeName", {
                  ArriveText: Mm
                }),
                title: sm.name,
                children: sm.name
              }), (null === sm || void 0 === sm ? void 0 : sm.named) && (0, Ix.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Pm("skyblockGame:forgeSecret")
              }), (0, Ix.jsxs)(vx.k, {
                className: "SkyblockForgeButton",
                disabled: !Bm.canForge,
                title: null === sm ? void 0 : Pm("skyblockGame:forgeCoalOwned", {
                  owned: String(Bm.coalOwned)
                }),
                onClick: () => {
                  km.current = function(mm) {
                    const Hm = null === mm ? "none" : getComputedStyle(mm).transform,
                      Um = new DOMMatrixReadOnly("none" === Hm ? void 0 : Hm);
                    return {
                      "--settle-y": `${Um.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Um.b,Um.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(am.current), md(), Dm.forge(!(0, uH.c)())
                },
                children: [Pm("skyblockGame:forgeButton"), null !== sm && (0, Ix.jsxs)("span", {
                  className: Px()("SkyblockForgeCost", {
                    Short: sm.coalShort
                  }),
                  children: [(0, Ix.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Ix.jsx)(bx.c, {
                      itemName: eU.e,
                      amount: 0
                    })
                  }), sm.coalCost]
                })]
              })]
            }), (0, Ix.jsxs)("div", {
              className: Px()("SkyblockForgeDetails", {
                Named: null === sm || void 0 === sm ? void 0 : sm.named
              }),
              children: [(0, Ix.jsx)("p", {
                className: Px()("SkyblockForgeLore", {
                  ArriveText: Mm
                }),
                title: null === sm || void 0 === sm ? void 0 : sm.lore,
                children: null === sm || void 0 === sm ? void 0 : sm.lore
              }), (0, Ix.jsxs)("dl", {
                className: Px()("SkyblockForgeStats", {
                  ArriveText: Mm
                }),
                children: [null === sm && oA.map((mm => (0, Ix.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Ix.jsx)("dt", {
                    children: Pm(mm)
                  }), (0, Ix.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, mm))), null === sm || void 0 === sm ? void 0 : sm.stats.map((mm => (0, Ix.jsxs)("div", {
                  className: Px()("SkyblockForgeStat", {
                    Better: mm.better
                  }),
                  children: [(0, Ix.jsx)("dt", {
                    children: mm.label
                  }), (0, Ix.jsx)("dd", {
                    children: mm.value
                  })]
                }, mm.label)))]
              }), (0, Ix.jsx)("ul", {
                className: Px()("SkyblockForgeEffects", {
                  ArriveText: Mm
                }),
                children: null === sm || void 0 === sm ? void 0 : sm.effects.map((mm => (0, Ix.jsx)("li", {
                  children: mm
                }, mm)))
              })]
            })]
          })]
        })
      })
    }
    var eA = Um(66512);

    function SA(mm) {
      let {
        itemName: Hm,
        amount: Um,
        owned: dm
      } = mm;
      return (0, Ix.jsxs)("span", {
        className: Px()("SmugglerPackPrice", {
          Short: Um > dm
        }),
        children: [(0, Ix.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Ix.jsx)(bx.c, {
            itemName: Hm,
            amount: 0
          })
        }), (0, Ix.jsx)("span", {
          children: (0, kx.g)(Um)
        })]
      })
    }

    function rA(mm, Hm) {
      return Hm.justBought ? mm.justBought : Hm.soldOut ? mm.soldOut : mm.buy
    }

    function gA(mm) {
      let {
        keys: Hm,
        deal: Um,
        pending: dm,
        boughtCount: xm,
        onBuy: Am
      } = mm;
      const {
        t: Dm
      } = (0, Rx.I)(), Bm = function(mm) {
        return mm.prices.every((mm => {
          let {
            amount: Hm,
            owned: Um
          } = mm;
          return Hm <= Um
        }))
      }(Um);
      return (0, Ix.jsxs)("div", {
        className: Px()("SmugglerPackPocket", {
          Bought: Um.justBought,
          Unaffordable: !Bm,
          SoldOut: Um.soldOut && !Um.justBought
        }),
        children: [(0, Ix.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Ix.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Ix.jsx)(bx.c, {
            itemName: Um.itemName,
            amount: 0,
            enchantmentTier: Um.enchantmentTier
          }), Um.amount > 1 && (0, Ix.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Dm(Hm.amount, {
              amount: Um.amount
            })
          })]
        }), (0, Ix.jsx)("h3", {
          children: Um.displayName
        }), (0, Ix.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Ix.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Um.prices.map((mm => (0, Ix.jsx)(SA, {
              ...mm
            }, mm.itemName)))
          }), (0, Ix.jsx)(vx.d, {
            className: "SmugglerPackBuy",
            disabled: Um.soldOut || !Bm || dm,
            onClick: () => {
              Am(Um.slot)
            },
            children: Dm(rA(Hm, Um))
          })]
        })]
      }, Um.justBought ? xm : 0)
    }

    function yA(mm) {
      let {
        keys: Hm,
        open: Um,
        onDismiss: dm,
        wallet: xm,
        deals: Am,
        rotatesAtMs: Dm,
        status: Bm,
        pending: Pm,
        boughtCount: Lm,
        onBuy: Fm,
        panelRef: hm,
        onKeyDown: bm
      } = mm;
      const {
        t: am
      } = (0, Rx.I)(), km = (0, eA.d)(Hm, Dm, Um);
      return (0, Ix.jsx)(cx.d, {
        show: Um,
        close: dm,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: hm,
          onKeyDown: bm,
          children: [(0, Ix.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Ix.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Ix.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "smugglerPackTitle",
                children: am(Hm.title)
              }), (0, Ix.jsx)("p", {
                children: am(Hm.intro)
              })]
            }), (0, Ix.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Ix.jsx)("div", {
                className: "SmugglerPackWallet",
                children: xm.map((mm => {
                  let {
                    itemName: Hm,
                    amount: Um
                  } = mm;
                  return (0, Ix.jsx)(SA, {
                    itemName: Hm,
                    amount: Um,
                    owned: Um
                  }, Hm)
                }))
              }), (0, Ix.jsx)(vx.f, {
                onClick: dm
              })]
            })]
          }), (0, Ix.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Am.map((mm => (0, Ix.jsx)(gA, {
              keys: Hm,
              deal: mm,
              pending: Pm,
              boughtCount: Lm,
              onBuy: Fm
            }, mm.slot)))
          }), (0, Ix.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Ix.jsx)("span", {
              className: "SmugglerPackRotates",
              children: km
            }), null !== Bm && (0, Ix.jsx)("span", {
              className: Px()("SmugglerPackStatus", Bm.tone),
              children: Bm.text
            })]
          })]
        })
      })
    }
    const EA = "Doom Rivet",
      VA = "Doom Crest",
      WA = {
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

    function OA(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(xd, Hm.getSnapshot()),
        dm = tx();
      return Um.enabled ? (0, Ix.jsx)(yA, {
        keys: WA,
        open: Um.open,
        onDismiss: Hm.dismiss,
        wallet: [{
          itemName: EA,
          amount: Um.rivetsOwned
        }, {
          itemName: VA,
          amount: Um.crestsOwned
        }],
        deals: Um.deals.map((mm => ({
          ...mm,
          prices: [{
            itemName: EA,
            amount: mm.rivets,
            owned: Um.rivetsOwned
          }, {
            itemName: VA,
            amount: mm.crests,
            owned: Um.crestsOwned
          }].filter((mm => {
            let {
              amount: Hm
            } = mm;
            return Hm > 0
          }))
        }))),
        rotatesAtMs: Um.rotatesAtMs,
        status: Um.status,
        pending: Um.pending,
        boughtCount: Um.boughtCount,
        onBuy: Hm.buy,
        panelRef: dm,
        onKeyDown: Xx
      }) : null
    }

    function fA(mm) {
      let {
        phase: Hm,
        className: Um
      } = mm;
      return (0, Ix.jsx)("span", {
        className: Px()("SkyblockMoon", `Moon-${Hm}`, Um),
        "aria-hidden": "true"
      })
    }

    function GA(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(Bd, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)();
      return Um.enabled ? (0, Ix.jsx)(Fx.c, {
        placement: "statBars",
        children: (0, Ix.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Px()("SkyblockPassageChip", Um.open && "Open"),
          "aria-label": dm("skyblockGame:passageChipLabel", {
            phase: Um.phaseName
          }),
          title: dm("skyblockGame:passageChipLabel", {
            phase: Um.phaseName
          }),
          onMouseDown: mm => {
            mm.preventDefault()
          },
          onClick: Hm.toggle,
          children: (0, Ix.jsx)(fA, {
            phase: Um.phase
          }, Um.phase)
        })
      }) : null
    }

    function wA(mm) {
      let {
        fish: Hm
      } = mm;
      return (0, Ix.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Ix.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Ix.jsx)(bx.c, {
            itemName: Hm.itemName,
            amount: 0
          })
        }), (0, Ix.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Hm.displayName
          }), (0, Ix.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Hm.where
          })]
        })]
      })
    }

    function YA(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(Bd, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)(),
        xm = tx();
      return Um.enabled ? (0, Ix.jsx)(cx.d, {
        show: Um.open,
        close: Hm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: xm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Ix.jsx)(fA, {
              phase: Um.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: dm("skyblockGame:passageTitle")
              }), (0, Ix.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Um.phaseName
              })]
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              onClick: Hm.dismiss
            })]
          }), (0, Ix.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: dm("skyblockGame:passageIntro")
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Ix.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Ix.jsx)("h3", {
                children: dm("skyblockGame:passageVisiting")
              }), (0, Ix.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Um.visitors.map((mm => (0, Ix.jsx)(wA, {
                  fish: mm
                }, mm.itemName)))
              })]
            }), (0, Ix.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Um.resting && (0, Ix.jsxs)(Ix.Fragment, {
                children: [(0, Ix.jsx)("h3", {
                  children: dm("skyblockGame:passageResting")
                }), (0, Ix.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Ix.jsx)(wA, {
                    fish: Um.resting
                  })
                })]
              }), (0, Ix.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Ix.jsx)(fA, {
                  phase: Um.nextPhase
                }), (0, Ix.jsx)("span", {
                  children: Um.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function iA() {
      return (0, Ix.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((mm => (0, Ix.jsx)("i", {
          style: {
            "--sparkle-index": mm
          }
        }, mm)))
      })
    }

    function mD(mm) {
      var Hm;
      let {
        charm: Um,
        view: dm,
        controller: xm
      } = mm;
      const {
        t: Am
      } = (0, Rx.I)(), Dm = dm.shop, Bm = (null === (Hm = dm.sparkle) || void 0 === Hm ? void 0 : Hm.id) === Um.id;
      return (0, Ix.jsxs)("li", {
        className: Px()("SkyblockLampLightCharm", Um.owned && "Owned", Um.socketed && "Socketed"),
        children: [Bm && (0, Ix.jsx)(iA, {}, dm.sparkle.count), (0, Ix.jsx)("h4", {
          children: Um.name
        }), (0, Ix.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Um.effect
        }), (0, Ix.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Um.lines.map((mm => (0, Ix.jsxs)("li", {
            className: Px()("SkyblockLampLightOddsLine", "better" === mm.tone ? "Better" : "worse" === mm.tone ? "Worse" : "Same"),
            children: [(0, Ix.jsx)("span", {
              className: "Before",
              children: mm.before
            }), (0, Ix.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Ix.jsx)("span", {
              className: "After",
              children: mm.after
            })]
          }, mm.label)))
        }), (0, Ix.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Um.owned ? Um.socketed ? (0, Ix.jsxs)(Ix.Fragment, {
            children: [(0, Ix.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Am("skyblockGame:lampLightSocketed")
            }), (0, Ix.jsx)(vx.X, {
              disabled: !dm.canCommand,
              ariaLabel: Am("skyblockGame:lampLightRemoveLabel", {
                charm: Um.name
              }),
              onClick: () => {
                xm.socket(null)
              },
              children: Am("skyblockGame:lampLightRemove")
            })]
          }) : (0, Ix.jsx)(vx.d, {
            disabled: !dm.canCommand || !Dm.heldRod,
            ariaLabel: Am("skyblockGame:lampLightSocketLabel", {
              charm: Um.name
            }),
            onClick: () => {
              xm.socket(Um.id)
            },
            children: Am("skyblockGame:lampLightSocket")
          }) : (0, Ix.jsx)(vx.d, {
            disabled: !dm.canCommand || !Um.affordable,
            ariaLabel: Am("skyblockGame:lampLightBuyLabel", {
              item: Um.name,
              cost: Um.cost
            }),
            onClick: () => {
              xm.buy(Um.id)
            },
            children: Um.cost
          })
        })]
      })
    }

    function HD(mm) {
      var Hm;
      let {
        tint: Um,
        view: dm,
        controller: xm
      } = mm;
      const {
        t: Am
      } = (0, Rx.I)();
      return (0, Ix.jsxs)("li", {
        className: Px()("SkyblockLampLightTint", Um.wearing && "Wearing"),
        style: {
          "--tint-colour": Um.colour
        },
        children: [(null === (Hm = dm.sparkle) || void 0 === Hm ? void 0 : Hm.id) === Um.id && (0, Ix.jsx)(iA, {}, dm.sparkle.count), (0, Ix.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Ix.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Um.name
        }), Um.wearing ? (0, Ix.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Am("skyblockGame:lampLightWearing")
        }) : (0, Ix.jsx)(vx.d, {
          disabled: !dm.canCommand || !Um.owned && !Um.affordable,
          ariaLabel: Um.owned ? Am("skyblockGame:lampLightWearLabel", {
            tint: Um.name
          }) : Am("skyblockGame:lampLightBuyLabel", {
            item: Um.name,
            cost: Um.cost
          }),
          onClick: () => {
            Um.owned ? xm.wearTint(Um.id) : xm.buy(Um.id)
          },
          children: Um.owned ? Am("skyblockGame:lampLightWear") : Um.cost
        })]
      })
    }

    function UD(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(Md, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)(),
        xm = Um.shop;
      return (0, Ix.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Ix.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Um.balance
          }), (0, Ix.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Um.releasing,
            className: Px()("SkyblockLampLightSwitch", Um.releasing && "On"),
            disabled: Um.releasing ? "ready" !== Um.status : !Um.canCommand,
            onClick: () => {
              Hm.setRelease(!Um.releasing)
            },
            children: [(0, Ix.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Ix.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), dm("skyblockGame:lampLightRelease")]
          }), (0, Ix.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: dm("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Um.notice && (0, Ix.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Um.notice
        }), null !== xm && (0, Ix.jsxs)(Ix.Fragment, {
          children: [(0, Ix.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Ix.jsx)("h3", {
              children: dm("skyblockGame:lampLightCharms")
            }), (0, Ix.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: xm.oddsFor
            }), (0, Ix.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((mm => (0, Ix.jsx)("button", {
                type: "button",
                "aria-pressed": Um.situation === mm,
                className: Px()("SkyblockLampLightSituation", Um.situation === mm && "Selected"),
                onClick: () => {
                  Hm.setSituation(mm)
                },
                children: dm("open" === mm ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, mm)))
            })]
          }), !xm.heldRod && (0, Ix.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: dm("skyblockGame:lampLightHoldRod")
          }), (0, Ix.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: xm.charms.map((mm => (0, Ix.jsx)(mD, {
              charm: mm,
              view: Um,
              controller: Hm
            }, mm.id)))
          }), (0, Ix.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Ix.jsx)("h3", {
              children: dm("skyblockGame:lampLightTints")
            })
          }), (0, Ix.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Ix.jsxs)("li", {
              className: Px()("SkyblockLampLightTint", "Islands", xm.wearingIslandColours && "Wearing"),
              children: [(0, Ix.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Ix.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: dm("skyblockGame:lampLightIslandColours")
              }), xm.wearingIslandColours ? (0, Ix.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: dm("skyblockGame:lampLightWearing")
              }) : (0, Ix.jsx)(vx.d, {
                disabled: !Um.canCommand,
                ariaLabel: dm("skyblockGame:lampLightWearLabel", {
                  tint: dm("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Hm.wearTint(null)
                },
                children: dm("skyblockGame:lampLightWear")
              })]
            }), xm.tints.map((mm => (0, Ix.jsx)(HD, {
              tint: mm,
              view: Um,
              controller: Hm
            }, mm.id)))]
          })]
        })]
      })
    }

    function dD(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(Md, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)();
      return Um.releasing ? (0, Ix.jsx)(Fx.c, {
        children: (0, Ix.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Hm.setRelease(!1)
          },
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Ix.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [dm("skyblockGame:lampLightReleasing"), " \xb7 ", Um.balance]
          }), (0, Ix.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: dm("skyblockGame:lampLightKeepCatches")
          }), null !== Um.gained && (0, Ix.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Um.gained.text
          }, Um.gained.count)]
        })
      }) : null
    }

    function xD(mm) {
      let {
        island: Hm,
        view: Um,
        aim: dm
      } = mm;
      const {
        t: xm
      } = (0, Rx.I)(), Am = Hm.featuredFish;
      return (0, Ix.jsxs)("li", {
        className: Px()("SkyblockKeepersChairIsland", `Island-${Hm.id}`, Hm.favoured && "Aimed", !Hm.relit && "Dark"),
        children: [(0, Ix.jsx)("h3", {
          children: Hm.name
        }), Hm.relit && null !== Am ? (0, Ix.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: xm("skyblockGame:keepersChairTideNotice")
          }), (0, Ix.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Ix.jsx)(bx.c, {
              itemName: Am.itemName,
              amount: 0
            })
          }), (0, Ix.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Am.displayName
          })]
        }) : (0, Ix.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Ix.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: xm("skyblockGame:keepersChairDark")
          })
        }), Hm.relit && (Hm.favoured ? (0, Ix.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: xm("skyblockGame:keepersChairAimed")
        }) : (0, Ix.jsx)(vx.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !Um.canAim,
          ariaLabel: xm("skyblockGame:keepersChairAimLabel", {
            island: Hm.name
          }),
          onClick: () => {
            dm(Hm.id)
          },
          children: xm("skyblockGame:keepersChairAim")
        }))]
      }, Hm.favoured ? Um.aimedCount : 0)
    }

    function AD(mm) {
      let {
        controller: Hm,
        lampLight: Um
      } = mm;
      const dm = (0, lx.h)(bd, Hm.getSnapshot()),
        xm = (0, lx.h)(Md, Um.getSnapshot()),
        [Am, Dm] = (0, cm.useState)("lamp"),
        {
          t: Bm
        } = (0, Rx.I)(),
        Pm = tx();
      if (!dm.enabled) return null;
      const Lm = "light" === Am && xm.enabled;
      return (0, Ix.jsx)(cx.d, {
        show: dm.open,
        close: Hm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: Px()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Lm && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Pm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Bm("skyblockGame:keepersChairTitle")
              }), (0, Ix.jsx)("p", {
                children: Bm(Lm ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              ariaLabel: Bm("skyblockGame:keepersChairClose"),
              onClick: Hm.dismiss
            })]
          }), xm.enabled && (0, Ix.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((mm => (0, Ix.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === mm === Lm,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === mm === Lm ? "true" : void 0,
              className: Px()("SkyblockKeepersChairTab", "light" === mm === Lm && "Selected"),
              onClick: () => {
                Dm(mm)
              },
              children: [Bm("lamp" === mm ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === mm && (0, Ix.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: xm.balance
              })]
            }, mm)))
          }), (0, Ix.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: Lm ? (0, Ix.jsx)(UD, {
              controller: Um
            }) : (0, Ix.jsx)(DD, {
              view: dm,
              controller: Hm
            })
          })]
        })
      })
    }

    function DD(mm) {
      let {
        view: Hm,
        controller: Um
      } = mm;
      const {
        t: dm
      } = (0, Rx.I)();
      return (0, Ix.jsxs)(Ix.Fragment, {
        children: [(0, Ix.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Hm.islands.map((mm => (0, Ix.jsx)(xD, {
            island: mm,
            view: Hm,
            aim: Um.aim
          }, mm.id)))
        }), null !== Hm.almanac && (0, Ix.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: dm("skyblockGame:passageTitle")
          }), (0, Ix.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Ix.jsx)(fA, {
              phase: Hm.almanac.phase
            }), Hm.almanac.phaseName]
          }), (0, Ix.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Ix.jsx)(fA, {
              phase: Hm.almanac.nextPhase
            }), Hm.almanac.next]
          })]
        }), (0, Ix.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: dm("skyblockGame:keepersChairFavour")
          }), Hm.aimed && (0, Ix.jsx)(vx.X, {
            className: "SkyblockKeepersChairRest",
            disabled: !Hm.canAim,
            onClick: () => {
              Um.aim(null)
            },
            children: dm("skyblockGame:keepersChairRest")
          })]
        }), null !== Hm.status && (0, Ix.jsx)("p", {
          className: Px()("SkyblockKeepersChairStatus", "refused" === Hm.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Hm.status.text
        })]
      })
    }

    function BD(mm) {
      let {
        controller: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)(), dm = (0, lx.h)(Rd, Hm.getSnapshot());
      if (!dm.enabled) return null;
      const xm = dm.freshCount > 0 ? Um("skyblockGame:reachLogOpenNews", {
        count: dm.freshCount
      }) : Um("skyblockGame:reachLogOpen");
      return (0, Ix.jsx)(Fx.c, {
        placement: "statBars",
        children: (0, Ix.jsxs)("button", {
          type: "button",
          className: Px()("SkyblockReachLogButton", dm.freshCount > 0 && "HasNews", dm.pending && "Pending"),
          "aria-label": xm,
          title: xm,
          onClick: Hm.ask,
          children: [dm.news && (0, Ix.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${dm.newsToken}`), (0, Ix.jsx)("span", {
            className: Px()("SkyblockReachLogIcon", dm.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Ix.jsx)(bx.c, {
              itemName: Id,
              amount: 0
            })
          }, `icon:${dm.newsToken}`), dm.freshCount > 0 && (0, Ix.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: dm.freshCount
          })]
        })
      })
    }

    function PD(mm) {
      let {
        gift: Hm
      } = mm;
      return (0, Ix.jsx)("li", {
        className: Px()("SkyblockRegularsGift", Hm.given && "Given"),
        children: Hm.text
      })
    }

    function LD(mm) {
      let {
        regular: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)();
      return (0, Ix.jsxs)("li", {
        className: Px()("SkyblockRegularsCard", Hm.tagged ? "Tagged" : "Untagged", Hm.resting && "Resting"),
        children: [(0, Ix.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Hm.fishName,
            children: (0, Ix.jsx)(bx.c, {
              itemName: Hm.itemName,
              amount: 0
            })
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Ix.jsx)("h3", {
              children: Hm.name
            }), (0, Ix.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Hm.fishName
            })]
          })]
        }), (0, Ix.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Hm.line
        }), (0, Ix.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Hm.size
          }), Hm.tagged && (0, Ix.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Hm.resting ? Um("skyblockGame:regularsResting") : Hm.meetings
          })]
        }), (0, Ix.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Hm.chance
        }), (0, Ix.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Hm.gifts.map((mm => (0, Ix.jsx)(PD, {
            gift: mm
          }, mm.text)))
        }), Hm.history.length > 0 && (0, Ix.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Hm.history.map(((mm, Hm) => (0, Ix.jsx)("li", {
            children: mm
          }, Hm)))
        })]
      })
    }

    function FD(mm) {
      let {
        controller: Hm,
        island: Um
      } = mm;
      const {
        t: dm
      } = (0, Rx.I)(), xm = (0, lx.h)(Sd, Hm.getSnapshot()), Am = xm.islands.find((mm => mm.id === Um));
      if (!xm.enabled || void 0 === Am) return null;
      const Dm = dm("skyblockGame:regularsOpen");
      return (0, Ix.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Dm,
        title: Dm,
        onClick: () => {
          Hm.openIsland(Um)
        },
        children: [(0, Ix.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: dm("skyblockGame:regularsTitle")
        }), Am.regulars.map((mm => (0, Ix.jsx)("span", {
          className: Px()("SkyblockRegularsStripIcon", mm.tagged && "Tagged"),
          title: mm.name,
          children: (0, Ix.jsx)(bx.c, {
            itemName: mm.itemName,
            amount: 0
          })
        }, mm.id)))]
      })
    }

    function hD(mm) {
      var Hm;
      let {
        controller: Um
      } = mm;
      const dm = (0, lx.h)(Sd, Um.getSnapshot()),
        {
          t: xm
        } = (0, Rx.I)(),
        Am = tx();
      if (!dm.enabled) return null;
      const Dm = null !== (Hm = dm.islands.find((mm => mm.id === dm.selected))) && void 0 !== Hm ? Hm : null;
      return (0, Ix.jsx)(cx.d, {
        show: dm.open,
        close: Um.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Am,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: xm("skyblockGame:regularsTitle")
              }), (0, Ix.jsx)("p", {
                children: xm("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              onClick: Um.dismiss
            })]
          }), (0, Ix.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: dm.islands.map((mm => {
              const Hm = mm.id === dm.selected;
              return (0, Ix.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Hm,
                "data-pad-tab": !0,
                "data-pad-selected": Hm ? "true" : void 0,
                className: Px()("SkyblockReachLogTab", `Island-${mm.id}`, Hm && "Selected", mm.charm.given && "GoldPage"),
                onClick: () => {
                  Um.selectIsland(mm.id)
                },
                children: (0, Ix.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: mm.name
                })
              }, mm.id)
            }))
          }), (0, Ix.jsxs)("div", {
            className: Px()("SkyblockRegularsPage", null !== Dm && `Island-${Dm.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, Ix.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: xm("skyblockGame:regularsHow")
            }), null !== Dm && (0, Ix.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Dm.regulars.map((mm => (0, Ix.jsx)(LD, {
                regular: mm
              }, mm.id)))
            })]
          }), null !== Dm && (0, Ix.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Ix.jsx)("span", {
              className: Px()("SkyblockRegularsCharm", Dm.charm.given && "Given"),
              children: Dm.charm.text
            })
          })]
        })
      })
    }
    const bD = [{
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
      aD = Array.from({
        length: 6
      }, ((mm, Hm) => ({
        "--x": `${(88*(.618034*Hm%1)).toFixed(1)}%`,
        "--y": `${(10+37*Hm%70).toFixed(1)}%`,
        "--size": 7 + Hm % 3 * 3 + "rem",
        "--drift-x": 3 * (Hm % 3 - 1) + "rem",
        "--drift-y": 2 * (Hm % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Hm % 4 * 3 + "s",
        "--delay": 2.5 * -Hm + "s"
      }))),
      kD = Array.from({
        length: 14
      }, ((mm, Hm) => ({
        "--left": `${(3+94*((.618034*Hm+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Hm % 4 * 2 + "px",
        "--sway": Hm % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Hm%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Hm%12).toFixed(2)}s`
      }))),
      RD = (0, cm.memo)((function(mm) {
        let {
          island: Hm
        } = mm;
        return (0, Ix.jsxs)("div", {
          className: Px()("SkyblockReachLogDepths", null !== Hm && `Island-${Hm}`),
          "aria-hidden": "true",
          children: [bD.map(((mm, Hm) => (0, Ix.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: mm
          }, `shaft${Hm}`))), aD.map(((mm, Hm) => (0, Ix.jsx)("span", {
            className: Px()("SkyblockReachLogMote", Hm % 2 === 1 && "Violet"),
            style: mm
          }, `mote${Hm}`))), kD.map(((mm, Hm) => (0, Ix.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: mm
          }, `bubble${Hm}`)))]
        })
      })),
      lD = 100;

    function ID(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)();
      if (null === Hm || 0 === Hm.total) return null;
      const dm = lD * Hm.aspect,
        xm = Um("skyblockGame:hiddenWatersCount", {
          found: Hm.found,
          total: Hm.total
        });
      return (0, Ix.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Um("skyblockGame:hiddenWatersTitle")}: ${xm}`,
        children: [(0, Ix.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${dm}`,
          "aria-hidden": "true",
          children: [Hm.islands.map(((mm, Hm) => (0, Ix.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (mm.left + mm.width / 2) * lD,
            cy: (mm.top + mm.height / 2) * dm,
            rx: mm.width / 2 * lD,
            ry: mm.height / 2 * dm
          }, Hm))), Hm.pins.map(((mm, Hm) => (0, Ix.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: mm.left * lD,
            cy: mm.top * dm,
            r: 13
          }, Hm)))]
        }), (0, Ix.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Um("skyblockGame:hiddenWatersTitle")
          }), (0, Ix.jsx)("span", {
            className: Hm.found === Hm.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: xm
          })]
        })]
      })
    }

    function ND(mm) {
      let {
        view: Hm,
        island: Um
      } = mm;
      const {
        t: dm
      } = (0, Rx.I)(), xm = null === Hm || void 0 === Hm ? void 0 : Hm.glimpses.get(Um);
      return void 0 === xm || 0 === xm.length ? null : (0, Ix.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Ix.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: dm("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Ix.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: xm.map((mm => (0, Ix.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Ix.jsx)(bx.c, {
              itemName: mm,
              amount: 0
            })
          }, mm)))
        })]
      })
    }
    const sD = ["Bronze", "Silver", "Gold"],
      pD = [{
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
      MD = pD.slice(0, 2);

    function KD(mm) {
      return mm ? pD : MD
    }

    function QD(mm) {
      let {
        fish: Hm,
        letGoShown: Um
      } = mm;
      const {
        t: dm
      } = (0, Rx.I)();
      return (0, Ix.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [sD.map(((mm, Um) => {
          const xm = Um < Hm.marks;
          return (0, Ix.jsx)("span", {
            className: Px()("SkyblockReachLogPip", mm, xm && "Earned", xm && Hm.fresh && Um === Hm.marks - 1 && "Newest"),
            title: dm(ld[Um])
          }, mm)
        })), (0, Ix.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), KD(Um).map(((mm, Um) => (0, Ix.jsx)("span", {
          className: Px()("SkyblockReachLogRibbon", mm.className, !0 === Hm.ribbons[Um] && "Earned"),
          title: dm(mm.titleKey)
        }, mm.className)))]
      })
    }

    function qD(mm) {
      let {
        letGoShown: Hm,
        haloShown: Um
      } = mm;
      const {
        t: dm
      } = (0, Rx.I)();
      return (0, Ix.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Ix.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dm("skyblockGame:reachLogMarks"),
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), dm("skyblockGame:reachLogLegendMarks")]
        }), KD(Hm).map((mm => (0, Ix.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dm(mm.titleKey),
          children: [(0, Ix.jsx)("span", {
            className: Px()("SkyblockReachLogRibbon", mm.className, "Earned")
          }), dm(mm.legendKey)]
        }, mm.className))), (0, Ix.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dm("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), dm("skyblockGame:reachLogLegendGlimmer")]
        }), Um && (0, Ix.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: dm("skyblockGame:reachLogHaloTitle"),
          children: [(0, Ix.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), dm("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function cD(mm) {
      let {
        returner: Hm
      } = mm;
      return (0, Ix.jsxs)("div", {
        className: Px()("SkyblockReachLogReturner", Hm.back && "Back"),
        children: [(0, Ix.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Ix.jsx)(bx.c, {
            itemName: Hm.itemName,
            amount: 0
          })
        }), (0, Ix.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Hm.line
        })]
      })
    }

    function vD(mm) {
      let {
        fish: Hm,
        letGoShown: Um
      } = mm;
      const {
        t: dm
      } = (0, Rx.I)();
      return (0, Ix.jsxs)("li", {
        className: Px()("SkyblockReachLogCard", Hm.caught ? "Caught" : "Unknown", Hm.marks >= 3 && "GoldCard", Hm.fresh && "Fresh", Hm.visitor && "Visitor"),
        children: [Hm.visitor && (0, Ix.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: dm("skyblockGame:reachLogVisitor")
        }), Hm.fresh && Array.from({
          length: 4
        }, ((mm, Hm) => (0, Ix.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Hm))), (0, Ix.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Hm.halo && (0, Ix.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: dm("skyblockGame:reachLogHaloTitle")
          }), (0, Ix.jsx)(bx.c, {
            itemName: Hm.itemName,
            amount: 0
          }), Hm.glimmer && (0, Ix.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: dm("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Ix.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Hm.name
        }), (0, Ix.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Hm.chance
        }), (0, Ix.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Hm.best
        }), (0, Ix.jsx)(QD, {
          fish: Hm,
          letGoShown: Um
        })]
      })
    }

    function XD(mm) {
      let {
        page: Hm,
        letGoShown: Um,
        hiddenWaters: dm
      } = mm;
      const {
        t: xm
      } = (0, Rx.I)();
      return Hm.awake ? (0, Ix.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Hm.fish.map((mm => (0, Ix.jsx)(vD, {
          fish: mm,
          letGoShown: Um
        }, mm.itemName)))
      }) : (0, Ix.jsxs)(Ix.Fragment, {
        children: [(0, Ix.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: xm("skyblockGame:reachLogAsleep")
        }), (0, Ix.jsx)(ND, {
          view: dm,
          island: Hm.id
        })]
      })
    }

    function tD(mm) {
      var Hm, Um;
      let {
        controller: dm,
        regulars: xm,
        hiddenWaters: Am
      } = mm;
      const Dm = (0, lx.h)(Rd, dm.getSnapshot()),
        Bm = function(mm) {
          return (0, lx.h)(Vd, mm.getSnapshot())
        }(Am),
        Pm = (0, lx.h)(Sd, xm.getSnapshot()),
        {
          t: Lm
        } = (0, Rx.I)(),
        Fm = tx();
      if (!Dm.enabled) return null;
      const hm = null !== (Hm = Dm.pages.find((mm => mm.id === Dm.selected))) && void 0 !== Hm ? Hm : null;
      return (0, Ix.jsx)(cx.d, {
        show: Dm.open,
        close: dm.dismiss,
        togglePointerLock: !1,
        className: Px()("SkyblockSkillsOverlay", Pm.open && "SkyblockReachLogUnderLedger"),
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Fm,
          onKeyDown: Xx,
          children: [(0, Ix.jsx)(RD, {
            island: null !== (Um = null === hm || void 0 === hm ? void 0 : hm.id) && void 0 !== Um ? Um : null
          }), (0, Ix.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Lm("skyblockGame:reachLogTitle")
              }), (0, Ix.jsx)("p", {
                children: Lm("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Ix.jsx)(ID, {
              view: Bm
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              onClick: dm.dismiss
            })]
          }), (0, Ix.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Dm.pages.map((mm => {
              const Hm = mm.id === Dm.selected,
                Um = mm.fish.some((mm => mm.fresh));
              return (0, Ix.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Hm,
                "data-pad-tab": !0,
                "data-pad-selected": Hm ? "true" : void 0,
                className: Px()("SkyblockReachLogTab", `Island-${mm.id}`, Hm && "Selected", !mm.awake && "Asleep", mm.gold && "GoldPage", Um && "HasNews"),
                onClick: () => {
                  dm.selectPage(mm.id)
                },
                children: [(0, Ix.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: mm.name
                }), mm.awake && (0, Ix.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Lm("skyblockGame:reachLogCaughtCount", {
                    caught: mm.caught,
                    total: mm.total
                  })
                })]
              }, mm.id)
            }))
          }), (0, Ix.jsxs)("div", {
            className: Px()("SkyblockReachLogPage", null !== hm && `Island-${hm.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== hm && (0, Ix.jsx)(XD, {
              page: hm,
              letGoShown: Dm.letGoShown,
              hiddenWaters: Bm
            }), !0 === (null === hm || void 0 === hm ? void 0 : hm.awake) && null !== hm.returner && (0, Ix.jsx)(cD, {
              returner: hm.returner
            }), !0 === (null === hm || void 0 === hm ? void 0 : hm.awake) && (0, Ix.jsx)(FD, {
              controller: xm,
              island: hm.id
            })]
          }), (0, Ix.jsx)("footer", {
            className: Px()("SkyblockReachLogFooter", null !== hm && `Island-${hm.id}`, !0 === (null === hm || void 0 === hm ? void 0 : hm.gold) && "GoldPage"),
            children: !0 === (null === hm || void 0 === hm ? void 0 : hm.gold) ? (0, Ix.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Lm("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Ix.jsxs)(Ix.Fragment, {
              children: [(0, Ix.jsx)(qD, {
                letGoShown: Dm.letGoShown,
                haloShown: !0 === (null === hm || void 0 === hm ? void 0 : hm.fish.some((mm => mm.halo)))
              }), (0, Ix.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Lm("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var jD = Um(8620);

    function ZD(mm) {
      let {
        conversation: Hm,
        completedLabel: Um
      } = mm;
      return (0, Ix.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Ix.jsxs)("header", {
          children: [(0, Ix.jsx)("h3", {
            children: Hm.questName
          }), Hm.completed && (0, Ix.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Um
          })]
        }), Hm.lines.map((mm => (0, Ix.jsx)(jD.e, {
          display: mm.display
        }, mm.key)))]
      })
    }

    function CD(mm) {
      let {
        controller: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)(), dm = (0, lx.h)(Od, Hm.getSnapshot()), xm = tx();
      if (!dm.enabled) return null;
      const Am = !dm.loading && 0 === dm.conversations.length;
      return (0, Ix.jsx)(cx.d, {
        show: dm.open,
        close: Hm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: xm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Um("skyblockDialogue:title")
              }), (0, Ix.jsx)("p", {
                children: Um("skyblockDialogue:intro")
              })]
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              onClick: Hm.dismiss
            })]
          }), (0, Ix.jsxs)("div", {
            className: Px()("SkyblockDialogueBody", {
              SingleColumn: null !== dm.questFocus || 0 === dm.characters.length
            }),
            children: [null === dm.questFocus && dm.characters.length > 0 && (0, Ix.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: dm.characters.map((mm => (0, Ix.jsx)(vx.d, {
                className: Px()("SkyblockDialogueCharacter", {
                  Selected: mm.selected
                }),
                onClick: () => {
                  Hm.selectCharacter(mm.id)
                },
                children: (0, Ix.jsx)(ax.d, {
                  text: mm.styling
                })
              }, mm.id)))
            }), (0, Ix.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== dm.questFocus && (0, Ix.jsx)(vx.d, {
                className: "SkyblockDialogueBack",
                onClick: Hm.showCharacters,
                children: Um("skyblockDialogue:allCharacters")
              }), dm.loading && (0, Ix.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Um("skyblockDialogue:loading")
              }), Am && (0, Ix.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Um(null === dm.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), dm.conversations.map((mm => (0, Ix.jsx)(ZD, {
                conversation: mm,
                completedLabel: dm.completedLabel
              }, mm.questId)))]
            })]
          })]
        })
      })
    }

    function nD(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(mx, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)(),
        xm = tx();
      return Um.enabled ? (0, Ix.jsx)(cx.d, {
        show: Um.open,
        close: Hm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: xm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: dm("skyblockGame:autographBook")
              }), (0, Ix.jsx)("p", {
                children: dm("skyblockGame:autographBookIntro")
              })]
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              onClick: Hm.dismiss
            })]
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Ix.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Ix.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Ix.jsx)("strong", {
                  children: Um.total
                }), (0, Ix.jsx)("span", {
                  children: dm("skyblockGame:autographTotal")
                })]
              }), (0, Ix.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Ix.jsx)("strong", {
                  children: Um.rankTotal
                }), (0, Ix.jsx)("span", {
                  children: dm("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Um.entries.length ? (0, Ix.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: dm("skyblockGame:autographBookEmpty")
            }) : (0, Ix.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Um.entries.map((mm => (0, Ix.jsxs)("li", {
                className: Px()("SkyblockAutograph", {
                  Ranked: null !== mm.rank
                }),
                style: null === mm.rank ? void 0 : {
                  color: mm.rank.colour
                },
                children: [null !== mm.rank && (0, Ix.jsx)(Ox.d, {
                  className: "SkyblockAutographRankIcon",
                  name: mm.rank.icon,
                  kit: (0, Ox.h)(mm.rank.icon)
                }), (0, Ix.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Ix.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: mm.name
                  }), (0, Ix.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== mm.rank && (0, Ix.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: mm.rank.label
                    }), (0, Ix.jsx)("span", {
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
    const oD = (0, cm.memo)((function(mm) {
        let {
          controller: Hm
        } = mm;
        return (0, Ix.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Hm.display.mountWaypoint,
          children: [(0, Ix.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Ix.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Ix.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Ix.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Ix.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Ix.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      zD = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function JD(mm) {
      return "next" === mm.phase ? "\u2192" : zD[mm.kind]
    }
    const uD = (0, cm.memo)((function(mm) {
      let {
        controller: Hm,
        display: Um
      } = mm;
      const dm = (0, lx.h)(wH, Hm.getNotificationSnapshot()),
        [xm, Am] = (0, cm.useState)(!1);
      return (0, lx.e)("qteStateUpdated", (mm => {
        Am(mm.isActive)
      })), (0, Ix.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (xm ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [dm && (0, Ix.jsxs)("div", {
          className: `SkyblockQuestNotification ${dm.kind} ${dm.phase}`,
          style: {
            "--quest-notification-duration": `${dm.durationMs}ms`,
            ...dm.accent && {
              "--quest-notification-accent": dm.accent
            }
          },
          children: [(0, Ix.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (dm.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Ix.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: JD(dm)
            }), dm.iconItem && (0, Ix.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Ix.jsx)(bx.c, {
                itemName: dm.iconItem,
                amount: 0
              })
            })]
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Ix.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: dm.title
            }), (0, Ix.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Ix.jsx)(Sx.b, {
                text: dm.name
              })
            }), dm.description && (0, Ix.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Ix.jsx)(Sx.b, {
                text: dm.description
              })
            }), dm.reward && (0, Ix.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Ix.jsx)(Sx.b, {
                text: dm.reward
              })
            })]
          })]
        }, dm.token), (null === dm || void 0 === dm ? void 0 : dm.waypointNameKey) && (0, Ix.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": dm.waypointNameKey,
          "data-notification-token": dm.token,
          ref: Um.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${dm.token}`)]
      })
    }));

    function TD(mm) {
      const Hm = parseInt(mm.replace("#", ""), 16);
      return `${Hm>>16&255}, ${Hm>>8&255}, ${255&Hm}`
    }
    const eD = (0, cm.memo)((function(mm) {
      let {
        controller: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)(), dm = (0, lx.h)(QU, Hm.getSnapshot());
      if (!dm) return null;
      const xm = "arrival" === dm.phase;
      return (0, Ix.jsxs)("div", {
        className: Px()("SkyblockPortalTransit", {
          Departure: !xm,
          Arrival: xm
        }),
        style: {
          "--portal-rgb": TD(dm.colour),
          "--portal-duration": `${dm.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ix.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Ix.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Hm.finishArrival(dm.token)
          }
        }), (0, Ix.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Ix.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !xm && (0, Ix.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Um("skyblockGame:portalTransitHeading")
          }), (0, Ix.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Um(dm.zoneNameKey)
          })]
        })]
      }, dm.token)
    }));

    function SD() {
      const mm = document.querySelector(".SkyblockHudCoins"),
        Hm = null === mm || void 0 === mm ? void 0 : mm.getBoundingClientRect();
      return Hm && Hm.width > 0 ? {
        x: Hm.left + Math.min(Hm.width, 24) / 2,
        y: Hm.top + Hm.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function rD(mm) {
      return {
        x: mm.left + mm.width / 2,
        y: mm.top + mm.height / 2
      }
    }

    function gD() {
      var mm;
      const Hm = null === (mm = document.querySelector(".HotBar")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
      return Hm && Hm.width > 0 ? rD(Hm) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function yD(mm) {
      let {
        items: Hm,
        origins: Um,
        target: dm
      } = mm;
      return (0, Ix.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Hm.map(((mm, Hm) => {
          const xm = Um[Hm];
          return (0, Ix.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${xm.x}px`,
              top: `${xm.y}px`,
              "--item-dx": dm.x - xm.x + "px",
              "--item-dy": dm.y - xm.y + "px",
              "--item-delay": 2e3 + 160 * Hm + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Ix.jsx)(bx.c, {
              itemName: mm.dailyRewardItemName,
              amount: 0
            })
          }, mm.dailyRewardItemName)
        }))
      })
    }

    function ED(mm, Hm) {
      const Um = -Math.PI / 2 + 1.25 * (mm / (Hm - 1) * 2 - 1),
        dm = 70 + mm % 3 * 22;
      return {
        x: Math.cos(Um) * dm,
        y: Math.sin(Um) * dm * .7
      }
    }

    function VD(mm) {
      let {
        origin: Hm,
        target: Um,
        count: dm
      } = mm;
      const xm = [];
      for (let Am = 0; Am < dm; Am++) {
        const mm = ED(Am, dm);
        xm.push((0, Ix.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Hm.x}px`,
            top: `${Hm.y}px`,
            "--coin-bx": `${mm.x}px`,
            "--coin-by": `${mm.y}px`,
            "--coin-dx": Um.x - Hm.x + "px",
            "--coin-dy": Um.y - Hm.y + "px",
            "--coin-delay": `${jU(Am,dm)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Ix.jsx)(bx.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Am))
      }
      return (0, Ix.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: xm
      })
    }

    function WD(mm) {
      let {
        day: Hm
      } = mm;
      const Um = Xm[Hm - 1];
      return (0, Ix.jsxs)(Ix.Fragment, {
        children: [(0, Ix.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Ix.jsx)(bx.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, kx.g)(Um.dailyRewardCoins)]
        }), Um.dailyRewardItems.map((mm => (0, Ix.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Ix.jsx)(bx.c, {
            itemName: mm.dailyRewardItemName,
            amount: 0
          }), "\xd7", mm.dailyRewardItemAmount]
        }, mm.dailyRewardItemName)))]
      })
    }

    function OD(mm) {
      let {
        day: Hm
      } = mm;
      const Um = jm(Hm);
      return (0, Ix.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Xm.map(((mm, dm) => {
          const xm = dm + 1;
          return (0, Ix.jsxs)("li", {
            className: Px()("SkyblockDailyRewardTile", {
              Claimed: xm < Hm && xm !== Um,
              Today: xm === Hm,
              Tomorrow: xm === Um,
              Jackpot: xm === tm
            }),
            children: [(0, Ix.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: xm
            }), (0, Ix.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Ix.jsx)(bx.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, kx.g)(mm.dailyRewardCoins)]
            }), mm.dailyRewardItems.map((mm => (0, Ix.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Ix.jsx)(bx.c, {
                itemName: mm.dailyRewardItemName,
                amount: 0
              }), "\xd7", mm.dailyRewardItemAmount]
            }, mm.dailyRewardItemName)))]
          }, xm)
        }))
      })
    }

    function fD(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)(), dm = (0, cm.useRef)(null), xm = (0, cm.useRef)(null), [Am, Dm] = (0, cm.useState)(null);
      (0, cm.useLayoutEffect)((() => {
        var mm;
        const Hm = null === (mm = dm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
        if (Hm) {
          var Um, Am;
          const mm = Array.from(null !== (Um = null === (Am = xm.current) || void 0 === Am ? void 0 : Am.children) && void 0 !== Um ? Um : [], (mm => rD(mm.getBoundingClientRect())));
          Dm({
            origin: rD(Hm),
            target: SD(),
            itemOrigins: mm,
            itemTarget: gD()
          })
        }
      }), []);
      const Bm = jm(Hm.day),
        Pm = function(mm, Hm) {
          const [Um, dm] = (0, cm.useState)((() => (0, uH.c)() ? mm : 0));
          return (0, cm.useEffect)((() => {
            if ((0, uH.c)()) return;
            const Um = performance.now();
            let xm = 0;
            const Am = Dm => {
              const Bm = Math.min(Math.max((Dm - Um) / Hm, 0), 1);
              dm(Math.round(mm * (1 - (1 - Bm) ** 3))), Bm < 1 && (xm = requestAnimationFrame(Am))
            };
            return xm = requestAnimationFrame(Am), () => {
              cancelAnimationFrame(xm)
            }
          }), [mm, Hm]), Um
        }(Hm.coins, 450);
      return (0, Ix.jsxs)("div", {
        className: Px()("SkyblockDailyReward", {
          Jackpot: Hm.day === tm
        }),
        style: {
          "--daily-duration": `${Hm.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ix.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Ix.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Ix.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Ix.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Um("skyblockGame:dailyRewardTitle")
            }), (0, Ix.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Um("skyblockGame:dailyRewardDay", {
                day: String(Hm.day)
              })
            })]
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: dm,
            children: [(0, Ix.jsx)(bx.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Ix.jsxs)("span", {
              children: ["+", (0, kx.g)(Pm)]
            })]
          }), Hm.items.length > 0 && (0, Ix.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: xm,
            children: Hm.items.map((mm => (0, Ix.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Ix.jsx)(bx.c, {
                itemName: mm.dailyRewardItemName,
                amount: 0
              }), "\xd7", mm.dailyRewardItemAmount]
            }, mm.dailyRewardItemName)))
          }), (0, Ix.jsx)(OD, {
            day: Hm.day
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Um("skyblockGame:dailyRewardComeBack"), (0, Ix.jsx)(WD, {
              day: Bm
            })]
          })]
        }), null !== Am && (0, Ix.jsx)(VD, {
          origin: Am.origin,
          target: Am.target,
          count: Hm.flyingCoins
        }), null !== Am && Am.itemOrigins.length === Hm.items.length && (0, Ix.jsx)(yD, {
          items: Hm.items,
          origins: Am.itemOrigins,
          target: Am.itemTarget
        })]
      })
    }
    const GD = (0, cm.memo)((function(mm) {
        let {
          controller: Hm
        } = mm;
        const Um = (0, lx.h)(vU, Hm.getSnapshot());
        return Um ? (0, Ix.jsx)(fD, {
          view: Um
        }, Um.token) : null
      })),
      wD = "Gold Coin";

    function YD(mm) {
      return 650 + 220 * mm
    }

    function iD(mm) {
      return {
        "--letter-delay": `${YD(mm)}ms`,
        "--letter-land": `${YD(mm)+300}ms`
      }
    }

    function mB(mm) {
      let {
        letterCount: Hm
      } = mm;
      return (0, Ix.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Ix.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Ix.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Ix.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Hm
        }, ((mm, Hm) => (0, Ix.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: iD(Hm),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Hm)))]
      })
    }

    function HB(mm) {
      var Hm, Um, dm;
      let {
        letter: xm,
        index: Am
      } = mm;
      const {
        t: Dm
      } = (0, Rx.I)(), Bm = null !== (Hm = null === (Um = xm.items[0]) || void 0 === Um ? void 0 : Um.itemName) && void 0 !== Hm ? Hm : wD;
      return (0, Ix.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: iD(Am),
        children: [(0, Ix.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Ix.jsx)(bx.c, {
            itemName: Bm,
            amount: 0
          })
        }), (0, Ix.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Dm(xm.reasonKey, null !== (dm = xm.reasonParams) && void 0 !== dm ? dm : void 0)
        }), (0, Ix.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [xm.coins > 0 && (0, Ix.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Ix.jsx)(bx.c, {
              itemName: wD,
              amount: 0
            }), "+", (0, kx.g)(xm.coins)]
          }), xm.items.map(((mm, Hm) => (0, Ix.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Ix.jsx)(bx.c, {
              itemName: mm.itemName,
              amount: 0
            }), mm.label, " \xd7", mm.amount]
          }, Hm)))]
        })]
      })
    }

    function UB(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)();
      return (0, Ix.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Hm.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${YD(Hm.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Ix.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Ix.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Ix.jsx)(mB, {
              letterCount: Hm.letters.length
            }), (0, Ix.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Um("skyblockGame:mailboxTitle")
            })]
          }), (0, Ix.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Hm.letters.map(((mm, Hm) => (0, Ix.jsx)(HB, {
              letter: mm,
              index: Hm
            }, Hm)))
          }), Hm.more > 0 && (0, Ix.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Um("skyblockGame:mailboxMore", {
              count: String(Hm.more)
            })
          })]
        })
      })
    }
    const dB = (0, cm.memo)((function(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(CU, Hm.getSnapshot());
      return Um ? (0, Ix.jsx)(UB, {
        view: Um
      }, Um.token) : null
    }));

    function xB(mm) {
      let {
        controller: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)(), dm = (0, lx.h)(Qd, Hm.getSnapshot());
      if (null === dm) return null;
      const xm = dm.fullSet ? "empty" === dm.fuelState ? {
        text: Um("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Um("skyblockGame:magmawardHudFullSet", {
          worn: String(dm.wornCount)
        }),
        tone: "partial"
      };
      return (0, Ix.jsx)(Fx.c, {
        placement: "statBars",
        children: (0, Ix.jsxs)("div", {
          className: Px()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${dm.fuelState}`, {
            "SkyblockMagmawardHud-partial": !dm.fullSet,
            "SkyblockMagmawardHud-armed": dm.fullSet && "empty" !== dm.fuelState
          }),
          children: [null !== dm.flare && (0, Ix.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${dm.flare}`
          }, `flare:${dm.flareToken}`), (0, Ix.jsx)("div", {
            className: Px()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: dm.setLit
            }),
            children: dm.pieces.map(((mm, Hm) => (0, Ix.jsx)("div", {
              className: Px()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: mm.worn,
                SkyblockMagmawardPieceJustWorn: mm.justWorn
              }),
              children: (0, Ix.jsx)(bx.c, {
                itemName: mm.itemName,
                amount: 0
              })
            }, `${Hm}:${mm.wornToken}`)))
          }, `pieces:${dm.setLitToken}`), (0, Ix.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Ix.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Ix.jsxs)("div", {
              className: Px()("SkyblockMagmawardFuelCounter", dm.pulse && `SkyblockMagmawardFuelCounter-${dm.pulse}`),
              children: [(0, Ix.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Ix.jsx)(bx.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Ix.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: dm.fuel
              })]
            }, `counter:${dm.pulseToken}`), "burn" === dm.pulse && (0, Ix.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${dm.pulseToken}`)]
          }), xm && (0, Ix.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${xm.tone} SmallTextBold`,
            children: xm.text
          })]
        })
      })
    }

    function AB(mm) {
      let {
        controller: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Rx.I)(), xm = (0, lx.h)(cd, Hm.getSnapshot());
      return null === xm ? null : (0, Ix.jsx)(Fx.c, {
        placement: "statBars",
        children: (0, Ix.jsxs)("div", {
          className: Px()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: xm.inRange
          }),
          style: {
            "--glowtide-colour": xm.colour
          },
          "aria-label": Um("skyblockGame:glowtideChipLabel"),
          children: [(0, Ix.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), xm.inRange ? (0, Ix.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Um("skyblockGame:glowtideChipInRange")
          }, `call:${xm.inRangeToken}`) : (0, Ix.jsxs)(Ix.Fragment, {
            children: [(0, Ix.jsx)("div", {
              ref: Hm.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Ix.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Um("skyblockGame:waypointDistance", {
                distance: Km(xm.distance, dm.code)
              })
            })]
          })]
        })
      })
    }

    function DB(mm) {
      let {
        controller: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)(), dm = (0, lx.h)(Xd, Hm.getSnapshot());
      return null === dm ? null : (0, Ix.jsx)(Fx.c, {
        placement: "statBars",
        children: (0, Ix.jsxs)("div", {
          className: Px()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: dm.full
          }),
          "aria-label": Um("skyblockGame:glowMeterLabel", {
            fill: String(dm.fill),
            capacity: String(dm.capacity)
          }),
          children: [dm.burst && (0, Ix.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${dm.burstToken}`), (0, Ix.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Ix.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${dm.ratio})`
              }
            }), dm.gained && (0, Ix.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${dm.gainToken}`), dm.full && Array.from({
              length: 5
            }, ((mm, Hm) => (0, Ix.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Hm)))]
          }), dm.full && dm.rares.map((mm => (0, Ix.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Ix.jsx)(bx.c, {
              itemName: mm,
              amount: 0
            })
          }, mm))), dm.ready && (0, Ix.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Ix.jsx)("span", {
              children: Um("skyblockGame:glowMeterReady")
            })
          }, `ready:${dm.fullToken}`)]
        })
      })
    }

    function BB(mm) {
      let {
        controller: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rx.I)(), dm = (0, lx.h)(jd, Hm.getSnapshot());
      if (null === dm) return null;
      const xm = "waiting" === dm.phase,
        Am = {
          animationDuration: `${dm.waitMs}ms`,
          animationDelay: -dm.elapsedMs + "ms"
        },
        Dm = xm ? void 0 : {
          animationDuration: `${dm.waitMs}ms`
        };
      return (0, Ix.jsxs)("div", {
        className: xm ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [xm && (0, Ix.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((mm, Hm) => (0, Ix.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Hm))), (0, Ix.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Am
          }), (0, Ix.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Ix.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Ix.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Am
            })]
          }), (0, Ix.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Ix.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Dm,
          children: Um(dm.line)
        }, dm.lineIndex)]
      }, dm.token)
    }

    function PB(mm) {
      let {
        chart: Hm,
        showHere: Um,
        className: dm
      } = mm;
      return (0, Ix.jsx)("div", {
        className: Px()("SkyblockTideChartGrid", dm, null !== Hm.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Hm.cells.map(((mm, dm) => {
          const xm = 0 !== (Hm.pulseCells & 1 << dm),
            Am = Hm.castCell === dm;
          return (0, Ix.jsx)("span", {
            className: Px()("SkyblockTideChartCell", `Cell-${mm}`, xm && "Pulse", Am && "Cast", Um && Hm.hereCell === dm && "Here")
          }, `${dm}:${xm?`p${Hm.pulseToken}`:""}:${Am?`c${Hm.castToken}`:""}`)
        }))
      })
    }

    function LB(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(Cd, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)(),
        xm = Um.chip;
      if (!Um.enabled || null === xm) return null;
      const Am = dm("skyblockGame:tideChartsChipLabel", {
        island: xm.islandName,
        lit: String(xm.lit),
        ink: String(xm.ink)
      });
      return (0, Ix.jsx)(Fx.c, {
        placement: "statBars",
        children: (0, Ix.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Px()("SkyblockTideChartsChip", Um.open && "Open", null !== xm.pictureName && "Complete"),
          "aria-label": Am,
          title: Am,
          onMouseDown: mm => {
            mm.preventDefault()
          },
          onClick: Hm.toggle,
          children: [(0, Ix.jsx)(PB, {
            chart: xm,
            showHere: !1,
            className: "Mini"
          }), (0, Ix.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [xm.lit, "/", xm.ink]
          })]
        })
      })
    }

    function FB(mm) {
      let {
        controller: Hm
      } = mm;
      const Um = (0, lx.h)(Cd, Hm.getSnapshot()),
        {
          t: dm
        } = (0, Rx.I)(),
        xm = tx(),
        Am = Um.card;
      return Um.enabled && null !== Am ? (0, Ix.jsx)(cx.d, {
        show: Um.open,
        close: Hm.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ix.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: xm,
          onKeyDown: Xx,
          children: [(0, Ix.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Ix.jsxs)("div", {
              children: [(0, Ix.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: dm("skyblockGame:tideChartsTitle")
              }), (0, Ix.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: dm("skyblockGame:tideChartsIntro")
              })]
            }), (0, Ix.jsx)(vx.f, {
              padIgnore: !0,
              ariaLabel: dm("skyblockGame:tideChartsClose"),
              onClick: Hm.dismiss
            })]
          }), Um.tabs.length > 1 && (0, Ix.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": dm("skyblockGame:tideChartsIslands"),
            children: Um.tabs.map((mm => (0, Ix.jsx)("button", {
              type: "button",
              className: Px()("SkyblockTideChartsTab", mm.selected && "Selected"),
              "aria-pressed": mm.selected,
              onClick: () => {
                Hm.Mk(mm.island)
              },
              children: mm.name
            }, mm.island)))
          }), (0, Ix.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Ix.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Am.gridLabel,
              children: (0, Ix.jsx)(PB, {
                chart: Am,
                showHere: !0,
                className: "Large"
              })
            }), (0, Ix.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Ix.jsx)("h3", {
                children: Am.islandName
              }), (0, Ix.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Am.litText
              }), null === Am.pictureName ? (0, Ix.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: dm("skyblockGame:tideChartsPictureHidden")
              }) : (0, Ix.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: dm("skyblockGame:tideChartsPictureRevealed", {
                  picture: Am.pictureName
                })
              }, Am.pictureName), (0, Ix.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Ix.jsxs)("li", {
                  children: [(0, Ix.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), dm("skyblockGame:tideChartsLegendLit")]
                }), (0, Ix.jsxs)("li", {
                  children: [(0, Ix.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), dm("skyblockGame:tideChartsLegendClear")]
                }), null !== Am.hereCell && (0, Ix.jsxs)("li", {
                  children: [(0, Ix.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), dm("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Ix.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Ix.jsx)("span", {
                  children: Um.turnsText
                }), (0, Ix.jsx)("span", {
                  children: Um.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var hB = Um(1321);

    function bB(mm) {
      var Hm;
      let {
        controller: Um
      } = mm;
      const {
        selectedLanguage: dm
      } = (0, Rx.I)(), xm = dm.code;
      (0, cm.useEffect)((() => {
        Um.setTranslator(((mm, Hm) => (0, Rx.F)(xm, mm, Hm)), xm, ((mm, Hm) => (0, Rx.z)(xm, mm, Hm)))
      }), [Um, xm]);
      const Am = (0, lx.h)(Fm, Um.map.getSnapshot()),
        Dm = null !== (0, hB.q)();
      return (0, Ix.jsxs)(Ix.Fragment, {
        children: [(0, Ix.jsx)(uD, {
          controller: Um.quests,
          display: Um.navigation.display
        }), Am.enabled && !Dm && (0, Ix.jsx)(ux, {
          controller: Um.navigation
        }), (0, Ix.jsx)(Nx, {
          controller: Um,
          minimap: Am.enabled && (null === (Hm = Am.presentation) || void 0 === Hm ? void 0 : Hm.minimap) && (0, Ix.jsx)(Jx, {
            view: Am.presentation.minimap,
            navigation: Um.navigation,
            controller: Um.map
          }),
          children: (0, Ix.jsx)(Wx, {
            controller: Um.quests,
            surface: "hud"
          })
        }), (0, Ix.jsx)(oD, {
          controller: Um.navigation
        }), (0, Ix.jsx)(eD, {
          controller: Um.portalTransit
        }), (0, Ix.jsx)(GD, {
          controller: Um.dailyReward
        }), (0, Ix.jsx)(dB, {
          controller: Um.mailbox
        }), (0, Ix.jsx)(xB, {
          controller: Um.magmaward
        }), (0, Ix.jsx)(AB, {
          controller: Um.glowtide
        }), (0, Ix.jsx)(GA, {
          controller: Um.passage
        }), (0, Ix.jsx)(LB, {
          controller: Um.tideCharts
        }), (0, Ix.jsx)(DB, {
          controller: Um.glowMeter
        }), (0, Ix.jsx)(BD, {
          controller: Um.reachLog
        }), (0, Ix.jsx)(BB, {
          controller: Um.hushWait
        }), (0, Ix.jsx)(dD, {
          controller: Um.lampLight
        }), (0, Ix.jsx)(Tx, {
          controller: Um.skills,
          surface: "hud"
        })]
      })
    }

    function aB(mm) {
      let {
        controller: Hm
      } = mm;
      return (0, Ix.jsxs)(Ix.Fragment, {
        children: [(0, Ix.jsx)(zx, {
          controller: Hm.map,
          navigation: Hm.navigation
        }), (0, Ix.jsx)(Tx, {
          controller: Hm.skills,
          surface: "menu"
        }), (0, Ix.jsx)(Wx, {
          controller: Hm.quests,
          surface: "menu"
        }), (0, Ix.jsx)(vA, {
          controller: Hm.dungeons
        }), (0, Ix.jsx)(jA, {
          controller: Hm.collections
        }), (0, Ix.jsx)(nA, {
          controller: Hm.questGraph
        }), (0, Ix.jsx)(TA, {
          controller: Hm.forge
        }), (0, Ix.jsx)(OA, {
          controller: Hm.smuggler
        }), (0, Ix.jsx)(AD, {
          controller: Hm.keepersChair,
          lampLight: Hm.lampLight
        }), (0, Ix.jsx)(tD, {
          controller: Hm.reachLog,
          regulars: Hm.regulars,
          hiddenWaters: Hm.hiddenWaters
        }), (0, Ix.jsx)(hD, {
          controller: Hm.regulars
        }), (0, Ix.jsx)(YA, {
          controller: Hm.passage
        }), (0, Ix.jsx)(FB, {
          controller: Hm.tideCharts
        }), (0, Ix.jsx)(CD, {
          controller: Hm.dialogue
        }), (0, Ix.jsx)(nD, {
          controller: Hm.autographs
        })]
      })
    }
    var kB = Um(14223);
    const RB = SU + OU;

    function lB(mm, Hm) {
      const Um = [{
        sound: "rpgKnifeSlice1",
        beat: SU,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: SU,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: SU,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: SU,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: SU,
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
        Mk: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: RB + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Mk: !0,
        beat: RB + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: RB + 60,
        lead: 180,
        volume: .5 + .06 * mm,
        rate: .82 + .07 * mm
      }];
      return mm >= 4 && Um.push({
        sound: "exp_levelup",
        beat: RB + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Hm && Um.push({
        sound: "trumpetFlare",
        beat: RB + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Um.push({
        sound: "harp_pling",
        beat: rU,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Um
    }
    class IB {
      constructor(mm) {
        this.deps = mm, this.pending = new Map, this.localHook = null
      }
      hookWaiting(mm, Hm) {
        this.pending.delete(mm);
        const Um = this.deps.now();
        if (null === Hm) {
          var dm;
          if ((null === (dm = this.localHook) || void 0 === dm ? void 0 : dm.hookId) === mm) {
            const mm = Um >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(mm)
          }
          return
        }
        const xm = Um + Hm;
        this.settle(mm, xm) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(mm, {
          untilMs: Um + 1e3,
          biteAtMs: xm
        }))
      }
      getLocalHook() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.localHook) || void 0 === Hm ? void 0 : Hm.hookId) && void 0 !== mm ? mm : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const mm = this.deps.now();
        for (const [Hm, {
            untilMs: Um,
            biteAtMs: dm
          }] of this.pending)(this.settle(Hm, dm) || mm > Um) && this.pending.delete(Hm)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(mm, Hm) {
        const Um = this.deps.getLineOwner(mm);
        if (null === Um) return !1;
        if (!this.deps.isLocalPlayer(Um)) return !0;
        if (this.localHook = {
            hookId: mm,
            biteAtMs: Hm
          }, !this.deps.isHushWaiting()) {
          const [Hm, Um] = this.deps.getHookPosition(mm);
          this.deps.onCastLanded(Hm, Um)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var NB = Um(4714);
    const sB = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      pB = {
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
    class MB {
      constructor(mm) {
        this.deps = mm, this.tell = null
      }
      receiveTell(mm) {
        let {
          biteTellTier: Hm
        } = mm;
        this.tell = {
          tier: Hm,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(mm) {
        const Hm = this.tell;
        if (this.tell = null, !mm) return;
        const Um = null !== Hm && this.deps.now() - Hm.atMs <= 3e3 ? Hm.tier : 0;
        this.deps.vibrate(sB[Um])
      }
      burstAtHook() {
        const mm = this.tell,
          Hm = this.deps.getLocalHookPosition();
        null === mm || mm.burst || null === Hm || (mm.burst = !0, this.deps.playParticles(function(mm, Hm) {
          let [Um, dm, xm] = Hm;
          const {
            count: Am,
            rise: Dm,
            colour: Bm
          } = pB[mm], [Pm, Lm, Fm] = Bm;
          return {
            texture: "glint",
            pos1: [Um - .3, dm, xm - .3],
            pos2: [Um + .3, dm + .2, xm + .3],
            dir1: [-.6, Dm, -.6],
            dir2: [.6, 1.4 * Dm, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Am,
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
              minColor: [Pm, Lm, Fm, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Pm, Lm, Fm, 0],
              maxColor: [Pm, Lm, Fm, 0]
            }],
            blendMode: NB.d.Add,
            hideDist: 48
          }
        }(mm.tier, Hm)))
      }
    }
    var KB = Um(1511),
      QB = Um(2711),
      qB = Um(25),
      cB = Um(66469),
      vB = Um(911);
    const XB = vB.h.Rk * vB.h.playerEyeToHeightRatio;
    class tB {
      constructor(mm) {
        this.host = mm, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      ab(mm) {
        this.lava = mm, this.nextUpdateAt = 0
      }
      Rb() {
        var mm;
        const Hm = this.host.now();
        if (Hm < this.nextUpdateAt) return;
        this.nextUpdateAt = Hm + 250;
        const Um = this.host.playerPosition(),
          dm = Um && this.findNearest([Um[0], Um[1] + XB, Um[2]]);
        if (!dm || dm.distance >= 40) return void this.stop();
        const xm = .5 * Math.min(1, (40 - dm.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(xm) : this.loop = this.host.play("lavaFlow", xm, dm.position, 40 + XB, 9, !0), null === (mm = this.loop) || void 0 === mm || mm.setPosition(dm.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var mm;
        null === (mm = this.loop) || void 0 === mm || mm.stop(), this.loop = null
      }
      findNearest(mm) {
        let Hm = -1,
          Um = 1 / 0;
        for (let dm = 0; dm < this.lava.length; dm += 3) {
          const xm = this.lava[dm] - mm[0],
            Am = this.lava[dm + 1] - mm[1],
            Dm = this.lava[dm + 2] - mm[2],
            Bm = xm * xm + Am * Am + Dm * Dm;
          Bm < Um && (Um = Bm, Hm = dm)
        }
        return Hm < 0 ? null : {
          position: [this.lava[Hm], this.lava[Hm + 1], this.lava[Hm + 2]],
          distance: Math.sqrt(Um)
        }
      }
    }
    var jB = Um(2879),
      ZB = Um(66094);
    const CB = {
      "Grey Portal": "Gray"
    };
    for (const SB of bm.tc) CB[`${SB} Portal`] = SB;
    const nB = Object.keys(CB),
      oB = Object.fromEntries(nB.map((mm => [mm, (0, bm.z)(bm.q[`${(0,bm.fd)(CB[mm])}Team`])])));
    Object.fromEntries(nB.map((mm => [mm, bm.q[`${(0,bm.fd)(CB[mm])}UiText`]])));
    class zB {
      constructor(mm, Hm) {
        this.presentation = mm, this.portal = Hm, this.unlocked = void 0
      }
      ab(mm) {
        const Hm = !1 === this.unlocked && mm;
        this.unlocked = mm, this.Rb();
        const {
          min: Um,
          max: dm,
          unlockedBlock: xm
        } = this.portal;
        if (Hm && this.presentation.hasChunk(...Um)) {
          const [mm, Hm, Am] = oB[xm];
          this.presentation.playParticles({
            pos1: [...Um],
            pos2: dm.map((mm => mm + 1)),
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
              minColor: [mm, Hm, Am, 1],
              maxColor: [Math.min(255, mm + 55), Math.min(255, Hm + 55), Math.min(255, Am + 90), 1]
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
      Rb() {
        var mm;
        const Hm = this.unlocked ? this.portal.unlockedBlock : null !== (mm = this.portal.lockedBlock) && void 0 !== mm ? mm : "Light Gray Portal",
          {
            min: Um,
            max: dm
          } = this.portal;
        for (let xm = Um[0]; xm <= dm[0]; xm++)
          for (let mm = Um[1]; mm <= dm[1]; mm++)
            for (let Am = Um[2]; Am <= dm[2]; Am++) this.presentation.hasChunk(xm, mm, Am) && this.presentation.gI(xm, mm, Am) !== Hm && this.presentation.rb(xm, mm, Am, Hm)
      }
    }
    var JB = Um(1336),
      uB = Um(66504);
    Um(66495);
    const TB = {
        farming_1: {
          raises: mm => "NPC" === mm.type && "chef" === mm.variation,
          rise: .4
        },
        fishing_1: {
          raises: mm => "Draugr Warper" === mm.type,
          rise: .4
        }
      },
      eB = (mm, Hm, Um, dm) => {
        let {
          localPlayerId: Am
        } = dm;
        const Dm = new Dx({
          translate: (mm, Hm) => (0, Rx.F)(KB.f.get().getCurrentLanguageCode(), mm, Hm),
          translateWithIcons: (mm, Hm) => (0, Rx.z)(KB.f.get().getCurrentLanguageCode(), mm, Hm),
          setMenuOpen: mm => {
            mm ? (0, fm.F)() : (0, fm.n)()
          },
          dismissMenu: fm.p,
          publishSkills: mm => {
            Gm.l.Oh(VH, mm, !0)
          },
          publishQuests: mm => {
            Gm.l.Oh(GH, mm, !0)
          },
          publishQuestNotification: mm => {
            Gm.l.Oh(wH, mm, !0)
          },
          publishDungeons: mm => {
            Gm.l.Oh(mU, mm, !0)
          },
          publishCollections: mm => {
            Gm.l.Oh(MU, mm, !0)
          },
          publishMap: mm => {
            Gm.l.Oh(Fm, mm, !0)
          },
          publishHud: mm => {
            Gm.l.Oh(dx, mm, !0)
          },
          publishPortalTransit: mm => {
            Gm.l.Oh(QU, mm, !0)
          },
          isLoadingScreenUp: () => Lx.d.get("loadingOverlayVisible"),
          publishDailyReward: mm => {
            Gm.l.Oh(vU, mm, !0)
          },
          publishMailbox: mm => {
            Gm.l.Oh(CU, mm, !0)
          },
          publishQuestGraph: mm => {
            Gm.l.Oh(oU, mm, !0)
          },
          publishForge: mm => {
            Gm.l.Oh(Hd, mm, !0)
          },
          publishSmuggler: mm => {
            Gm.l.Oh(xd, mm, !0)
          },
          publishKeepersChair: mm => {
            Gm.l.Oh(bd, mm, !0)
          },
          publishReachLog: mm => {
            Gm.l.Oh(Rd, mm, !0)
          },
          publishLampLight: mm => {
            Gm.l.Oh(Md, mm, !0)
          },
          publishMagmaward: mm => {
            Gm.l.Oh(Qd, mm, !0)
          },
          publishGlowtide: mm => {
            Gm.l.Oh(cd, mm, !0)
          },
          publishGlowMeter: mm => {
            Gm.l.Oh(Xd, mm, !0)
          },
          publishHushWait: mm => {
            Gm.l.Oh(jd, mm, !0)
          },
          publishPassage: mm => {
            Gm.l.Oh(Bd, mm, !0)
          },
          publishTideCharts: mm => {
            Gm.l.Oh(Cd, mm, !0)
          },
          publishRegulars: mm => {
            Gm.l.Oh(Sd, mm, !0)
          },
          publishHiddenWaters: mm => {
            Gm.l.Oh(Vd, mm, !0)
          },
          publishDialogue: mm => {
            Gm.l.Oh(Od, mm, !0)
          },
          publishAutographs: mm => {
            Gm.l.Oh(mx, mm, !0)
          },
          onDailyRewardStarted: mm => {
            Cm.playSound(Am, mm.day === tm ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (mm, Hm) => {
            Cm.playSound(Am, "exp_collect", .35, 1 + .6 * mm / (Hm - 1)), Gm.l.Oh(XU, mm === Hm - 1)
          },
          onDailyRewardItemLanded: mm => {
            Cm.playSound(Am, "pickUp", .6, 1 + .15 * mm)
          },
          onMailboxStarted: () => {
            Cm.playSound(Am, "rpgMetalClick", .6, 1), Cm.playSound(Am, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Cm.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: qB.i,
          requestTracking: mm => {
            Cm.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: mm
            })
          },
          requestDungeonEnter: (mm, Hm) => {
            Cm.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: mm,
              dungeonEnterDifficulty: Hm
            })
          },
          requestQuestJump: mm => {
            Cm.sendMessageToServer(zm, {
              devQuestsAction: "jump",
              devQuestsQuestId: mm
            })
          },
          requestQuestArrive: (mm, Hm) => {
            Cm.sendMessageToServer(zm, {
              devQuestsAction: "arrive",
              devQuestsQuestId: mm,
              devQuestsCompletes: Hm
            })
          },
          requestForge: mm => {
            let {
              blade: Hm,
              guard: Um,
              handle: dm
            } = mm;
            Cm.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Hm,
              forgeGuard: Um,
              forgeHandle: dm
            })
          },
          requestDialogue: () => {
            Cm.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (mm, Hm) => {
            Cm.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: mm,
              smugglerSlot: Hm
            })
          },
          requestKeepersChairAim: mm => {
            Cm.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: mm
            })
          },
          requestReachLogOpen: () => {
            Cm.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: mm => {
            Cm.sendMessageToServer("skyblockLampLightCommand", mm)
          },
          requestTravel: mm => {
            Cm.sendMessageToServer("skyblockMapTravel", mm)
          }
        });
        let Bm, Pm, Lm, hm, am, km, sm, pm, Mm, Km, Qm, Xm, jm, Cm, nm = null;
        const om = TB[null !== Um && void 0 !== Um ? Um : ""],
          Jm = (mm, Hm) => {
            null !== om && void 0 !== om && om.raises(Hm) && Cm.setNametagOffset(mm, om.rise)
          },
          Sm = new MB({
            getLocalHookPosition: () => {
              const mm = ym.getLocalHook();
              return null !== mm && Cm.checkValid(mm) ? Cm.zN(mm) : null
            },
            playParticles: mm => {
              Cm.playParticleEffect(mm)
            },
            vibrate: mm => {
              wm.g.play("fishBite", mm)
            },
            now: () => performance.now()
          }),
          ym = new IB({
            getLineOwner: mm => Cm.checkValid(mm) ? Cm.getLineOwner(mm) : null,
            isLocalPlayer: mm => Cm.isLocalPlayer(mm),
            getHookPosition: mm => {
              const [Hm, , Um] = Cm.zN(mm);
              return [Hm, Um]
            },
            isHushWaiting: () => {
              var mm;
              return "waiting" === (null === (mm = Dm.hushWait.getSnapshot()) || void 0 === mm ? void 0 : mm.phase)
            },
            onCastLanded: (mm, Hm) => {
              Dm.tideCharts.castLanded(mm, Hm)
            },
            onLocalHookSettled: () => {
              Sm.onLocalHookSettled()
            },
            onLocalWaitEnded: mm => {
              Sm.onLocalWaitEnded(mm)
            },
            now: () => performance.now()
          }),
          Em = new tB({
            now: () => performance.now(),
            playerPosition: () => Cm.checkValid(Am) ? Cm.zN(Am) : null,
            play: (mm, Hm, Um, dm, xm, Dm) => Cm.playSound(Am, mm, Hm, 1, {
              OU: Um,
              maxHearDist: dm,
              refDistance: xm
            }, Dm)
          }),
          Ym = new Map;
        let im;
        return {
          plugins: {
            lavaParticles: (0, Om.b)(Am, (() => !Em.listsLava))
          },
          onCreate: mm => {
            Cm = mm, nm = new ZB.SkyblockEntityFacing(mm, om ? Jm : null), Dm.portalTransit.resumeArrival(null !== Um && void 0 !== Um ? Um : null), (null !== Um && void 0 !== Um ? Um : xm) === xm && (im = Gm.l.subscribe("appManagerUpdated|menuStack", (mm => {
              const Hm = (0, JB.Q)(mm);
              "inventory" === (null === Hm || void 0 === Hm ? void 0 : Hm.menu) && "Workbench" === Hm.opt && "cross_to_hub" === Dm.quests.getTrackedQuestId() && Cm.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [dm, xm] of Object.entries(null !== (Hm = um[null !== Um && void 0 !== Um ? Um : ""]) && void 0 !== Hm ? Hm : {})) {
              var Hm;
              Ym.set(dm, new zB({
                hasChunk: (Hm, Um, dm) => mm.isBlockInLoadedChunk(Hm, Um, dm),
                gI: (Hm, Um, dm) => mm.blockIdToBlockName(mm.getBlockId(Hm, Um, dm)),
                rb: (Hm, Um, dm, xm) => {
                  mm.rb(Hm, Um, dm, xm)
                },
                playParticles: Hm => {
                  mm.playParticleEffect(Hm)
                }
              }, xm))
            }
            jm = (0, jB.g)((mm => (0, tH.f)(mm) ? (0, tH.d)(mm) : null)), Dm.resolveItemName = (Hm, Um) => {
              const dm = mm.getItemStat(Am, Hm, "displayName");
              return dm && "object" === typeof dm && "translationKey" in dm ? Um(dm.translationKey, (0, Rx.v)(dm.params, QB.d.shown)) : "string" === typeof dm ? Um(dm) : Hm
            }, Dm.quests.notifications.onShown = mm => {
              "quest" === mm ? Cm.playSound(Am, "magicAccent1", 1, 1) : "skillLevel" === mm ? Cm.playSound(Am, "magicAccent1", 1, .6) : "landmark" === mm ? Cm.playSound(Am, "trumpetFlare", 1, .6) : "npcNote" === mm ? Cm.playSound(Am, "magicAccent2", .8, 1.1) : "started" === mm ? Cm.playSound(Am, (0, kB.e)("bigDrumSwish"), 1, 1) : Cm.playSound(Am, (0, kB.e)("rpgHandleSmallLeather"), 1, 1)
            }, Dm.forge.onPartSelected = () => {
              Cm.playSound(Am, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Dm.forge.onOpened = () => {
              ! function(mm) {
                mm.preloadSounds(lB(4, !0).map((mm => mm.sound)))
              }(mm)
            }, Dm.forge.onForgeStarted = (Hm, Um, dm) => function(mm, Hm, Um, dm, xm) {
              const Am = [],
                Dm = [],
                Bm = Um => {
                  const dm = mm.playSound(Hm, Um.Mk ? (0, kB.e)(Um.sound) : Um.sound, Um.volume, Um.rate);
                  dm && (Dm.push(dm), void 0 !== Um.cutAfter && Am.push(setTimeout((() => {
                    dm.fade(dm.getVolume(), 0, 300)
                  }), Um.cutAfter)))
                };
              for (const Pm of lB(Um, dm)) xm ? Am.push(setTimeout((() => {
                Bm(Pm)
              }), Math.max(0, Pm.beat - Pm.lead / Pm.rate))) : Pm.beat !== SU && "magicAccent2" !== Pm.sound && "trumpetFlare" !== Pm.sound || Bm(Pm);
              return () => {
                for (const mm of Am) clearTimeout(mm);
                for (const mm of Dm) mm.fade(mm.getVolume(), 0, 120)
              }
            }(mm, Am, Hm, Um, dm), Dm.smuggler.onBought = () => {
              (0, cB.b)(Cm, Am)
            }, Dm.compass.register(new Rm(Dm.map, !0)), Dm.compass.register(new Rm(Dm.map, !1)), Dm.compass.register(new Im(Dm.map)), Dm.compass.register(new Nm((() => Dm.quests.getSnapshot().compassTarget)));
            for (const Um of ["enemy", "npc"]) Dm.compass.register(new lm(Dm.map, Um, (Hm => mm.checkValid(Hm) ? mm.zN(Hm) : void 0), (Hm => mm.isAlive(Hm))))
          },
          onAfterRender: (mm, Hm) => {
            const Um = Cm.checkValid(Am) ? Cm.zN(Am) : null;
            Dm.navigation.afterRender(Um, performance.now(), Hm), Dm.glowtide.afterRender(Um, Hm.cameraHeading), Dm.tideCharts.afterRender(Um), ym.afterRender()
          },
          onClose: () => {
            var mm, Hm, Um, dm, xm, Am, Fm, bm, km, Rm, lm, Im, Nm, qm, cm;
            im && Gm.l.unsubscribe(im), null === (mm = jm) || void 0 === mm || mm(), Em.dispose(), null === (Hm = nm) || void 0 === Hm || Hm.dispose(), ym.dispose(), Dm.dispose(), null === (Um = Bm) || void 0 === Um || Um(), null === (dm = Pm) || void 0 === dm || dm(), null === (xm = Lm) || void 0 === xm || xm(), null === (Am = hm) || void 0 === Am || Am(), null === (Fm = am) || void 0 === Fm || Fm(), null === (bm = sm) || void 0 === bm || bm(), null === (km = undefined) || void 0 === km || km(), null === (Rm = pm) || void 0 === Rm || Rm(), null === (lm = Mm) || void 0 === lm || lm(), null === (Im = Km) || void 0 === Im || Im(), null === (Nm = Qm) || void 0 === Nm || Nm(), null === (qm = undefined) || void 0 === qm || qm(), null === (cm = Xm) || void 0 === cm || cm()
          },
          onPlayerChangeBlock: (mm, Hm, dm, xm, Bm, Pm) => {
            if (mm === Am && "Air" === Pm) {
              const mm = Cm.getClientOption(Am, "creative");
              Dm.skills.predictBlock([Hm, dm, xm], Bm, mm);
              const Pm = function(mm, Hm) {
                  if ("hub" === Hm || "farming_1" === Hm || "mining_1" === Hm) return !rm.has(mm) || "hub" !== Hm && "mining_1" !== Hm ? Object.hasOwn(em, mm) ? em[mm] : void 0 : Tm
                }(Bm, Um),
                Lm = ("hub" === Um || "mining_1" === Um) && (bm.Kc.some((mm => mm === Bm)) || Object.hasOwn(gm, Bm) || "mining_1" === Um && "Block of Coal" === Bm);
              mm || void 0 === Pm && !Lm || Cm.rb(Hm, dm, xm, null !== Pm && void 0 !== Pm ? Pm : Tm)
            }
          },
          onPlayerAttackEntity: (mm, Hm) => {
            if (mm !== Am || "Player" !== Cm.getEntityType(Hm)) return;
            const [Um, dm, xm] = Cm.zN(Hm);
            Cm.burstParticlePreset("critical", [Um, dm + 1, xm], 10)
          },
          onChangeBlockFail: mm => {
            for (const {
                gm: Hm
              }
              of mm) Dm.skills.rejectBlock(Hm)
          },
          onReceivedMessageFromServer: (mm, Hm) => {
            if ("skyblockGatedPortal" === mm) {
              var Um;
              const [mm, dm] = Hm;
              return void(null === (Um = Ym.get(mm)) || void 0 === Um || Um.ab(dm))
            }
            if ("skyblockDailyReward" === mm) return void Dm.dailyReward.ab(Hm);
            if ("skyblockMailbox" === mm) return void Dm.mailbox.ab(Hm);
            if ("skyblockPortalTransit" === mm) return void Dm.portalTransit.ab(Hm);
            if ("skyblockLava" === mm) return void Em.ab(Hm);
            if ("skyblockForge" === mm) return void Dm.forge.ab(Hm);
            if ("skyblockMagmaward" === mm) return void Dm.magmaward.ab(Hm);
            if ("skyblockGlowtide" === mm) return void Dm.glowtide.ab(Hm);
            if ("skyblockGlowMeter" === mm) return void Dm.glowMeter.ab(Hm);
            if ("skyblockHushWait" === mm) return void Dm.hushWait.ab(Hm);
            if ("skyblockPassage" === mm) {
              const mm = Hm;
              return Dm.passage.ab(mm), Dm.reachLog.receivePassagePhase(mm.passagePhase), Km ??= (0, qm.x)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Dm.passage.show
              }), void Dm.keepersChair.receivePassage({
                keepersChairPassagePhase: mm.passagePhase,
                keepersChairPassageNextPhase: mm.passageNextPhase,
                keepersChairPassageTurnsInMs: mm.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === mm) {
              const mm = Hm;
              return Dm.tideCharts.ab(mm), void(mm.tideCharts.length > 0 && (Qm ??= (0, qm.x)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Dm.tideCharts.show
              })))
            }
            if (mm === Vm.w) {
              var dm;
              const {
                hookId: mm,
                waiting: Um
              } = Hm;
              return void ym.hookWaiting(mm, null !== (dm = null === Um || void 0 === Um ? void 0 : Um.remainingMs) && void 0 !== dm ? dm : null)
            }
            if ("skyblockBiteTell" === mm) return void Sm.receiveTell(Hm);
            if ("skyblockSmuggler" === mm) return void Dm.smuggler.ab(Hm);
            if ("skyblockKeepersChair" === mm) return Dm.keepersChair.ab(Hm), void Dm.lampLight.setAtChair(Dm.keepersChair.isAtChair());
            if ("skyblockLampLight" === mm) {
              const mm = Hm;
              var xm;
              if (Dm.lampLight.ab(mm), mm.lampLightReleasing) Mm ??= (0, qm.x)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Dm.lampLight.setRelease(!1)
                }
              });
              else null === (xm = Mm) || void 0 === xm || xm(), Mm = void 0;
              return
            }
            if ("skyblockRegulars" === mm) return void Dm.regulars.ab(Hm);
            if ("skyblockHiddenWaters" === mm) return void Dm.hiddenWaters.ab(Hm);
            if ("skyblockReachLog" === mm) return Dm.reachLog.ab(Hm), void(pm ??= (0, qm.x)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Id
              },
              onClick: Dm.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === mm) {
              for (const [mm, Um, dm, xm] of Hm) Cm.rb(mm, Um, dm, xm);
              return
            }
            if ("skyblockHud" === mm) Dm.receiveHud(Hm);
            else if ("skyblockMap" === mm) Dm.map.ab(Hm);
            else if (mm === Wm.f) Dm.skills.ab(Hm);
            else if (mm === Zm && "dialogue" === Hm.kind) Dm.dialogue.ab(Hm);
            else if (mm === Zm) Dm.quests.ab(Hm);
            else if ("skyblockDungeons" === mm) Dm.dungeons.ab(Hm);
            else if ("sbCollections" === mm) Dm.collections.ab(Hm);
            else if ("skyblockQuestGraph" === mm) Dm.questGraph.ab(Hm);
            else {
              if ("skyblockAutographs" !== mm) return;
              Dm.autographs.ab(Hm)
            }
            if (!Pm && Dm.map.getSnapshot().enabled) {
              const mm = (0, qm.x)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Dm.map.show
                }),
                Hm = (0, fm.N)(Dm.map.show);
              Pm = () => {
                mm(), Hm()
              }
            }!Lm && Dm.skills.getSnapshot().enabled && (Lm = (0, qm.x)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Dm.skills.show
            })), !sm && Dm.collections.getSnapshot().enabled && (sm = (0, qm.x)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Dm.collections.show
            })), !hm && Dm.quests.getSnapshot().enabled && (hm = (0, qm.x)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Dm.quests.show
            })), !Xm && Dm.autographs.getSnapshot().enabled && (Xm = (0, qm.x)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Dm.autographs.show
            }));
            const Am = Dm.dungeons.getSnapshot().enabled;
            var Fm;
            (Lm || hm || Am) && km !== Am && (km = Am, null === (Fm = am) || void 0 === Fm || Fm(), am = (0, qm.x)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: uB
              },
              disabled: !Am,
              panel: !0,
              onClick: Dm.dungeons.show
            }));
            Bm || (Bm = (0, fm.R)((0, cm.createElement)(bB, {
              controller: Dm
            }), {
              content: (0, cm.createElement)(aB, {
                controller: Dm
              }),
              onClose: Dm.close
            }))
          },
          Rb: () => {
            var mm;
            for (const Hm of Ym.values()) Hm.Rb();
            Em.Rb(), null === (mm = nm) || void 0 === mm || mm.Rb(), Dm.skills.Rb(), Dm.quests.Rb(), Dm.dailyReward.Rb(), Dm.mailbox.Rb(), Dm.map.Rb()
          }
        }
      }
  },
  66651: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => xm
    });
    var dm = Um(151);
    const xm = (0, dm.pb)([0, 0, -1]),
      Am = [{
        name: "S",
        bearing: (0, dm.pb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, dm.pb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: xm
      }, {
        name: "W",
        bearing: (0, dm.pb)([1, 0, 0])
      }]
  },
  66254: (mm, Hm, Um) => {
    function dm(mm, Hm, Um) {
      const dm = new Set,
        xm = new ResizeObserver(Um),
        Am = () => {
          const Hm = new Set(document.querySelectorAll(mm));
          let Am = !1;
          for (const mm of dm) Hm.has(mm) || (xm.unobserve(mm), dm.delete(mm), Am = !0);
          for (const mm of Hm) dm.has(mm) || (xm.observe(mm), Dm.observe(mm, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), dm.add(mm));
          Am && Um()
        },
        Dm = new MutationObserver((Hm => {
          Hm.some((mm => "attributes" === mm.type)) && Um(), Hm.some((Hm => function(mm, Hm, Um) {
            if ("childList" !== mm.type) return !1;
            for (const dm of mm.addedNodes)
              if (dm instanceof Element && (dm.matches(Hm) || dm.querySelector(Hm))) return !0;
            for (const dm of mm.removedNodes)
              if (dm instanceof Element)
                for (const mm of Um)
                  if (dm.contains(mm)) return !0;
            return !1
          }(Hm, mm, dm))) && Am()
        }));
      Dm.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Bm of Hm) xm.observe(Bm);
      return window.addEventListener("resize", Um), Am(), Um(), () => {
        xm.disconnect(), Dm.disconnect(), window.removeEventListener("resize", Um)
      }
    }
    Um.d(Hm, {
      c: () => dm
    })
  },
  66657: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(66651);

    function xm(mm, Hm, Um) {
      return [100 * (Um.mapMaxX - mm) / (Um.mapMaxX - Um.mapMinX), 100 * (Hm - Um.mapMinZ) / (Um.mapMaxZ - Um.mapMinZ)]
    }

    function Am(mm) {
      return dm.g - mm
    }

    function Dm(mm) {
      let {
        left: Hm,
        top: Um,
        rotation: dm
      } = mm;
      return `rotate(${dm}rad) translate(-${Hm}%, -${Um}%)`
    }
  },
  13804: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      g: () => Pm
    });
    var dm = Um(14),
      xm = Um(1762),
      Am = Um(92);
    const Dm = {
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

    function Bm() {
      return (0, Am.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Pm = new class {
      constructor(mm) {
        this.deps = mm, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(mm, Hm) {
        var Um;
        if (!this.deps.enabled()) return;
        const dm = Dm[mm],
          xm = null !== Hm && void 0 !== Hm ? Hm : dm.pattern;
        if (null === xm) return void console.warn("No vibration pattern for", mm);
        const Am = this.deps.now();
        Am - this.lastAnyAt < 40 && dm.priority < this.playingPriority || Am - (null !== (Um = this.lastAt.get(mm)) && void 0 !== Um ? Um : -1 / 0) < dm.minGapMs || Am < this.playingUntil && dm.priority < this.playingPriority || (this.lastAt.set(mm, Am), this.lastAnyAt = Am, this.playingUntil = Am + xm.reduce(((mm, Hm) => mm + Hm), 0), this.playingPriority = dm.priority, this.deps.vibrate(xm))
      }
    }({
      vibrate: mm => {
        navigator.vibrate([...mm])
      },
      now: () => performance.now(),
      enabled: () => Bm() && dm.d.get("isTouchScreen") && dm.d.get("clientEscMenuOptions").vibration && !(0, xm.d)()
    })
  },
  66256: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => km
    });
    var dm = Um(911),
      xm = Um(54902);
    const Am = 1.2,
      Dm = {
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
        cL: .5,
        LUm: !1
      },
      Bm = {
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
        cL: .5,
        LUm: !1
      },
      Pm = {
        physicsBodyDimensions: {
          width: dm.h.kk,
          height: dm.h.Rk
        },
        hitBoxDimensions: {
          width: dm.h.kk + .4,
          height: dm.h.Rk + .6
        },
        eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
        rideHeight: dm.h.Rk - .3,
        cL: .5,
        LUm: !1
      },
      Lm = {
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
        cL: .5,
        LUm: !1
      },
      Fm = {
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
        cL: .5,
        LUm: !1
      },
      hm = {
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
        cL: .5,
        LUm: !1
      },
      bm = {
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
        cL: .5,
        LUm: !1
      },
      am = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: dm.h.kk,
            height: dm.h.Rk
          },
          hitBoxDimensions: {
            width: dm.h.kk + .4,
            height: dm.h.Rk + .6
          },
          eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
          rideHeight: dm.h.Rk - .1,
          cL: xm.e.cL,
          LUm: !0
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        Camel: {
          modelScale: Am,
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        "Cave Golem": Dm,
        "Draugr Zombie": {
          ...Pm,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Pm,
        "Frost Golem": Dm,
        "Frost Zombie": {
          ...Pm,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Pm,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: dm.h.kk,
            height: dm.h.Rk
          },
          hitBoxDimensions: {
            width: dm.h.kk + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          cL: .5,
          LUm: !1
        },
        Wolf: Lm,
        Bear: Fm,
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
          cL: .5,
          LUm: !1
        },
        Stag: hm,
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
          cL: .5,
          LUm: !1
        },
        Gorilla: bm,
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
          cL: .5,
          LUm: !1
        },
        "Draugr Huntress": Pm,
        "Magma Golem": Dm,
        "Spirit Golem": Dm,
        "Spirit Wolf": Lm,
        "Spirit Bear": Fm,
        "Spirit Stag": hm,
        "Spirit Gorilla": bm,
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: dm.h.kk,
            height: dm.h.Rk
          },
          hitBoxDimensions: {
            width: dm.h.kk + .4,
            height: dm.h.Rk + .6
          },
          eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
          rideHeight: dm.h.Rk - .1,
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: dm.h.kk,
            height: dm.h.Rk
          },
          hitBoxDimensions: {
            width: dm.h.kk + .4,
            height: dm.h.Rk + .6
          },
          eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
          rideHeight: dm.h.Rk - .1,
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        Zombie: {
          ...Pm,
          defaultPose: "zombie"
        },
        Skeleton: Pm,
        Mummy: {
          ...Pm,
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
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
          cL: .5,
          LUm: !1
        },
        "Iron Guardian": Bm,
        "Gold Guardian": Bm,
        "Diamond Guardian": Bm,
        "Moonstone Guardian": Bm,
        "Iron Goofy Golem": Bm,
        "Gold Goofy Golem": Bm,
        "Diamond Goofy Golem": Bm,
        "Moonstone Goofy Golem": Bm,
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
          cL: .5,
          LUm: !1
        }
      };

    function km(mm) {
      return am[mm]
    }
  },
  10612: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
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
  14050: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    });
    const dm = "skyblockSkills",
      xm = "skills_test_gym"
  },
  66680: (mm, Hm, Um) => {
    var dm = {
      "./combat_1.png": 66687,
      "./dungeon_crumbling_crypt.png": 66690,
      "./dungeon_frozen_hollow.png": 66694,
      "./dungeon_wildwood_grove.png": 66700,
      "./dungeons.png": 66706,
      "./farming_1.png": 66715,
      "./fishing_1.png": 66724,
      "./hub.png": 66726,
      "./island.png": 66730,
      "./mining_1.png": 66733,
      "./mining_1_bridge.png": 66740,
      "./mining_1_gallery.png": 66742,
      "./mining_1_hollow.png": 66746,
      "./mining_1_village.png": 66750
    };

    function xm(mm) {
      var Hm = Am(mm);
      return Um(Hm)
    }

    function Am(mm) {
      if (!Um.o(dm, mm)) {
        var Hm = new Error("Cannot find module '" + mm + "'");
        throw Hm.code = "MODULE_NOT_FOUND", Hm
      }
      return dm[mm]
    }
    xm.keys = function() {
      return Object.keys(dm)
    }, xm.resolve = Am, mm.exports = xm, xm.id = 66680
  },
  66687: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66690: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66694: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66700: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66706: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66715: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66724: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66726: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66730: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAAoCAYAAADzL6qcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJXSURBVEiJ7Zaxa9RwFMc/v+R+l7ur7bVFcapS6SCWahH8A8TdDl26OYmTo4IoFqRdKv4FQsHNxcEOboK7IJXSOlgUXMQeXC/XXi7Jr0kcjuQuye/SAzfpd0reL+/zXvL75b0nyGhlfTHK2mLJioFyQ94+3RbZtcRQBABwbJ87Vx4xNTXNh/3VxB5DjdMgygs4Kbe5NX2fdqvF4WEzlWHsaxRlASAtE79RSe4//njZD+KGyEoPUcpGlxe60D6XgtXqZbadzeQ65eOGAIjl5wuRtMwEohpVpGUWZqkLWKrVZS9FyyyE/P7exr7c7d0IiA5AGB2uli8CYMSpxd+jSO19D3UUoo7C3FpJ61Ggk+OBwOP9vTp110bVSCDlBdTqZeSYieoEqE5A948iCqE2KWGUV1NegBjvULcmmPk1CYMn4wDUZNAD3Rx7AMAX81Xu/MQq+RMAnL80lluTFRPHVhi23QLg9vjaKG+Zk9NSvHuxI4z11SfCc11ctzuys/IC5nZ9mDjuZw3wufkamvnjP0zSMvk2BzSqSKtnMwC2NvbEIER5QRJNWiaO7Wth0jKTMpIrUEtrs1FV1HFsn9qMn2yA8oIUeGtjL+d7pjP9fxp6zOM2pVNh748Vt+B4YBimLCxVs5fWZpMZIAsZrAg6pUBVUR/6YNxAs5nHyhX/efPeUBi1/uVu8Ca1pO0iYVQ4KmGI/B5pQbs7X9n5tK+FrDxc1tq1oPmFG4UZjQwyhGDh+uK/gbadTe2wdZq0B1J5QeGI041s3j/7mfLV/iJ3H1+LhvU43e8B8Bdv7+UydFCMOgAAAABJRU5ErkJggg=="
  },
  66733: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66740: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANIAAACkCAYAAADi4nCeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAABPNSURBVHic7Z17cFzVfce/eqx2F0n7kG29pbWE5aeMhI2NDYN52AHMw47p8GhCafOAlAQ6UCYNzCQzmWlnknYamg5M2kwh6VCY8kji4kChHggNNDxsI1lILrZstF49d9e19yHJe9eyVv1jdVf37t59n5XWu9/PzI7u3ufZq/O9v9/5nd85twRkUfjrH//DXC7P/4MnHy/J5flJYkqXugCEFALlS10Akh9kYzFpDYGivwGLRa5du3ygmAVF124RKAYRFTsUEiECoJAIEQCFRIgAKCRCBEAhESKAog1XLibFGLUrtlA4LRIhAqCQCBEAhUSIACikHFOM7aNihEIiRAAUEiECoJAIEQCFRIgAOLAvBzDAUHzQIhEiAAqJEAFQSIQIgG2kDGE7iCihRcoAiohEQyERIgAKieSEYrPaFBIhAqCQCBFAUQ0HFkWxuS2iKcRh6LRIhAiAQiJEABRSmtCtI1pQSIQIgEIiRAAUEiECoJAIEQCFRIgAKCRCBEAhESIACokQAVBIhAiAQiJEABQSIQKgkAgRAIVEiAAoJEIEQCERIgAKiRABUEiECIBCIkQAFBIhAqCQCBEAhUSIACgkQgRAIREiAAqJEAFQSIQIgEIiRAAUEiECoJAIEQCFRIgAKCRCBFC+1AUQDV+7QpYCWiRCBJCSReJTnpDE0CIRIoCCayPlK3qDAT6fF0FJQunJ9wEA1VftWepiEUFQSDlgS9VhvDPWAZ/Xix3Lh/DJ1HqYLRYY9AYY9Ab4OnbAbLYsdTGJQEpS2YltpPRon30fq1tr8PZYJ3w+L/SGsIBkpKCk+k6y4wdPPp5SPc4lEYtEsYjlrC8AADCbLZCC0lIXh+QYBhtywDKzEe+MdSx1McgiQiHlgLO+AO5dPxp3u0EfDjyQwoHBhhwhu3bxkF2+NWvX480D+yPrOzd2LULptLG1tedNWS41KKQcILt2ZnP4u2yBoiN1uYrcRQtCSTriGOjvS/uYYoVCygGHp7bgzhtn8X7PwjqtoIMUlFDf0KiqqAP9fRi0HMVqbze2vtiJQ/cPCKnInx/9AMu+3oKBHqDpWSt67zqK+0s+Uu3zy7nt2NC9NRKqh0JMJDEUUo7YceXzeL/nIdW66JC33hAbAu/c2AX0h5ffePoN1GJlRtePFt+K2jqc6XEBAHp/0Yu2tnbsKTms2ue9YBPq6uoZZcyAnAjJ7fGovtdarVmfJ51zRF8/23JEk6jfQu5G+K8P79eskGazBUFJghSU4HI58enhT2Iqvfx9oCe8PNDfh+lTh9B+uRm2yuU4dH5ZwvIN9PfFnLOurh51dfWR80Kf2m+Vr69VPrJAToQkqsJmeh5R188WrU5XvcEAs8UKo9EIAHBOjMds93vDET1lhV3dtBybOuvgsku4fc8+OOxDkf2DUnoWZPOWq3H8s8Mp7ImYctDV0yZnrp2WVciXCr4YODyXA5hIul+0CIKSBJPFEhGTFoFA4oggWXyE9iO5PR64PR6UV1bDPTqMuW+fhXt0GG+f/He4R4eX9GkWz93LFT6vBy22toT7xIusYT4QIX+iOfJJOEggJ8KKhv1c6VOeTWqQsnI2NrfC3d+H3Xd8Ga+8/FJ4+69OwzC1AqvQDf/UNExVlXHFJMLvjhaL7slJzPy4Go3Nreg++BR+VX2narupqlL1vba5VfO8mVhSLXdLdtsM9WG3bvOWqzW3I45bGClPfX1EZLnK2ZOjjEFJYoJtCqTt2in7KEwmM/x+HwDAPTqMzo1dKC0twaOhN1GtAwbfDGG1pRRj03M4sumvVP8QKSjh1OCJ8LHjDiADISmfyGvWrkfjwXsBAN53/waWnd/Hi7/YhvsPfwwcBva0lQP23wIAfji4POZc11y/C+7RYdW64e4b0Xr0vaxcUtmiGPQGuF1OVaQunluXjGzEozcY8NmRP6CioiJmW0VFhaq/K5KtPr9uoL8PO790K1zO5C5rsZFRG0m2HrX1DXArbqpcSbbUhj3GtVb5L7DW/veYvKBt/AZLQhhHZmNzDHpD5Lp72spxwH4Rbzz9Bl5tKwfe/DgsoHnk5c21HtzX24yysjLMzs4iFApFolOrVq+BQW8IR76GegCTOaNyRZdPWUH1CYQQlCTNsLiSTMLTjpPHIssVFRX425JXNfdT9nfJ1khZnoH+PoyNDqP7yqvSLkMhk1WwwWg0YthxGttO/DyybgYA2mJP21RZAlRqR40HvaGYdamEvusbGvHPI35848CDkevumRdQZFkDk05dDp1Oh3/9l2dx1bbrVOsNJjOcY6PQdviSU1paoumC+XwevDJVjt0ax8hRuERiSdci2Qf7E4on3vlla6QUkslsht9nSuv6xUBSIZksFow4TgMAOtasw5sH9qvaM9fdcBN2X3g+q0LsaSvHgYNPqdZ9qGjPnFKWZ75dc/PEy5gB8A2FpVGeL10Mej0+/P07WLV6jWp9fVMzPhvox9TkJKqqq3FF58Y0zxtb6a3WGrR8sB96RRtJbh+ZzVYMOHqFt0tSFVE0WtZxctIvoESFRUo1Tv6nGo1GdG7siliL8sozqKmuwtO1j+Iv3c9kVZDoyl85+gamZzRcwUmgUleCnRmIJVPqm5ox5fdjmSU7N0/JyJU70Sn9X+S7sn2Ur4172f0tL9ctdVHyjqxroyQFsK57G3AwOyFFs7O5TOj50kWv12PK70eVSawbIz/hW3rfjQmwBCUJEKfVtPje3D0p7aeV6UDSEJLeYIDVvAwODKnWm81WhEKFN7i2Y/VanBw8DvfoQn9KJhZJ2dZRDpnIhzSbaPG0rU7PbSULJBWS1VqDTw99DAA4eeI4Wm0LSZST86HnhuWx4eRCoGP12sjyQH8ffN7YoRDx0BsMCIXmYtpI11x3fcKUnmBQgq2tPZICFO/cyuVEWRDxkEWUVDx59ozMh/kZtEjJIikrlJILwaDo8iw5Pq8XhvnkTiXpuDRyX5ter9e8d4mE5HZOwNbWnjBqpzw+lZSieChFFJqbQ2lJSWRZZm5+WV53rL8Pd+y9K6HQi5GM2ki1VqsqPF1aWoK3bn5Jtc/ug1/NvnSLjMlkwuuvvYSHHnki63NpuW7OiXH8x8UqzbB3NOmEuNNNWo1GKRzlcjwoolgyzrVT9u047EOqTyg0FyOsfKWsrAwzMzOYnZ3Fnz70KDo3b49YA5PFovpkS31DIzZ8cURAqcUjW6PoZZIaCS2S7KJoPV31BgP0QQlNtSvgsE+qtvl8HlitNeJLKxBZQDqdDqWl4eeJz+eFqaoSbqcTHWvWqtylgf4+XGvywZfC1GUDr/0UzSss8Nl2RNbpDQY4J8Zx3Q03xQydUO6TiYuWLRRO9iR17VatXqPpr1/KkxxWVwAvXeHAfb3NkXVlZWV4+YXn8GcPPoKB/j6Vu+RyOTE21IvRpho04338wZ84emeb/6u8b1JwIfkzniuWaq5dvONEiFAWlfy3RON7o3kE476WrK9VSCQV0qUqlmREpwlhPrvh357/GQKBgMoK19XVo3vbrXC4XXD4k4euB/oR3s+mjq75fF7UNzQmPFYWWbr5dH6vV0g0LwYNY0URxZJQSGPuM0lPcPSVn6BpmfoJfRFA8iOXnunpaTy2+0rNbWOH9sO6dV/ku3KodjI6N3bFjCVK14Jn8gATFc0j6ZN1ZoN16z7UhT7U3HZ65QNY+e4L2V4iZ5hMJvz0rV786NvbY7adv/ymrM6dSAjJsrsDgUDSvqRUCEoS7IP9WZ2DpIaQhLVzvgBe71kIAOr1BnzlmjzryYtCbifd+T9W/PK9hf4wrbLLoX5RQ+W12khSUMJVVT0w6nU47NwCW1t73ONlIabqvmWasCq36+QxXxyPFJ9yZU+xHI1yezxpVZoasxF7Ny3MI7C9azneHu5A8LmnsHIRk0vT5VP3LH7zd3vwUZ9yQN95AEbN/dO9L+kQlCT8/IMRfGt3C25tGkBPoCGuVZKFmK37pgyAaKE1scp77x7E+g1MJYpGWC2vMS9UvhOnz+DWlchrEU1eCI+U/dHpM6qyyyitUHQHdKYkcunMZgtaOq7GeWkYZ30BSOWByExDicikM/Z7c/fgwoULkanB0qG5pRVHe49wYF8UCWu6Vh9RNJ5D+6FVxXqOuNC07EY8EHov2zIKZfICsLc3nC9YWTmDp372Ee7eGutG6eDCTMcNESskwhLVNzTG7ZcDgFbbSvT6LMAU0DIfQ8/VZI22jg0ZiVB+GGhNwVzMpGQyEk2t1X3vE5GMZv/UNHQVOuzc+SVUvfow4NUeLbtUyCKSO2J1Oh1MJhNeO6R2n665flfciVCyJXrCEyVaFiufuh+U45EkSYrMbU5SEFI8l0Z+UjvsQ3ig6zx6Qtvh9njQ2NyKqlcfzmiU6mIgiygUCmF2dhY6nQ4WiwWhUHi4u98fO/rT5XLi6Mdv457usOVSZixg3mrcfc9D+O9/3IWPJrtwrcmnuR+SuGL5GrJWToCi1+vxe7cPd7fmj8DzAc1cu3TcGFtbO17ou0x1XL6KSEYpolAoFBFRPOrq6tHUfiVGz3jhs+1AeWW16lNVswJvvbMfgQ3fwe179mH0TOZCSNfd+vTwJ7CtbMdlX/wu5lN27D9xw817My6LEnlSFL3egG1miiiahDXeYR/Clk2bcbjn07j7eDznVFPoNtWuEF/KHCELSAoG8Rff/T6mgxcxMT4SMy0XIm4N0AngqUe/mXDu7867Hwu3haK2OSfGI2FtkRnUR1/9CTZdVae5zfXuc8Kuk09uZr6RdfZ3UJIiHYiXKqHZWYyMjWNifASYb+tN+f2Y8vvR0tCA2vrwp6XVllL0zjkxjq0vduJ3utcj6+QUoXQElG/31eVy4uCIC7fv2ZfC3sVFUiHJVkmOXCkjWHLl8HkXdzpgkZw/fx7PPLwFwQsLnbKr1q6Dc3wMzvExYH6wnds5AbfLmdI5a+sa8Osf/hq1PSsjqUI+nzfyRA+F5sLZ8xofzA/fgGL+u0QBisWkrq4e28wGjkfSIGWLpJyLWqtyXKpcdtllePiZj2LWr1q7Dsiwn6a0tASrRq5A58auyGyl0fcpKEmqj3KubXmd2zUB58Q4Tp44rjp22HEatfUNWVmrU4MnVBYzmoH+Ptja2mM+JpOZ70/SIOWowKUumESUly/chlPHP8cj15bg7bPaw+tTIRSaw65bbtN8coetuNqCyxkGcYdXBCVUK75fd0N2eYB2ux1f+/PH4PGciztuzNbWjkAgAElSv/nC7/ehtj615N1iQmh4LVkyZiIO2C9C961Xku6XqyHsp45/jj/+yv3YsmkzeuxD2LKpHfrScEzh5OBx7LrltpQTSYNBCUajMebJbdCHU26GHadjMsmVIhro71O1Q8KW5zaEAKy4XH0tOdDTc0j7zRbd9zyBt0q+CUTdO+fEOIKSFDfUnih9iBPrx5KSkBz2IZUbEa8yLTvweNwpi+MhC0iXYiRLHsKeC0HJlQvzr1x5oOs8XjluVVmXdFKFlFZcbk/WpjgUwzkxDrfLiRZb4ldfGgzhNCLlkA/liw7Gfrsfu+/4smpeja/NR1vNFiskKRAjJqWF1BKUJEmorUv/BWeFTMo1XlnJ4z2ZM+0/SqfxGi3qbJmZmcEf/cmDOPbZUVXF6NzYhRf6+qDXpx+qlqRAjEWKNx4p2q0bmH81zojDDswP2EuEH7HbHfahpJE12aUzGo2wWmtifqNSRFqCoYjULGnP6QH7RRxsuC+mv2WxUUbsYrZlMOWY3+uF1VqjKZzot01Ev6kCAE4Ofp51mzQd8Sd6MGkJxixgIphCI+N+pBZbWySSsxS8dfNLqk8iDtgvYu+6f8Le3pWYnp6G+esLE/aXlpbGnZ8v29lQ492b6Gid/NRXDo/w+bxJ3TpRpGrl5bZbqu5pMZGxRZJdj6UQkjLaFK8SHLBfhHvfs+Ev3cDNkg89667A5LZxbPYOY9kj3wUUmRjbr94e+U25QrY+WqFwLfIt5w6c0y4uWbl2bo8HLbbwaFKP51xCy7D74FdjInM6AKdPutCJ6bSvncpT9KzbheCFIE4d/xw7dt2C7TtuwqTPi+raBddkzH0GTbUrUFpaonm+6PZgusMpspm3YbGprW+ILEtSAPLrA/JR0PlGRkKSK7H8ruFkM+Ng3hXTehnIdzrq0n7K+b1emCwWeDznIpU/WsQ6AFfMC6WxuRUXp8PjqozlZZHlhd+TeMxVJsj3aM3a9ZfMU9wdZwh5Pmak5xsZW6SlrhzyPzaf/8HJrGZ0fxHmLWAoNAefz7Nkv02rXFZrjZAJWQqV/B7vUABEJ56eOP6/2GDz4YwUfjNgvlRMpehtbe3weM5FIoyyoPPdNV1KilJIqbyfViSyWGxt7Wg0jeKYoxkbbCdyft10iTfRinLWolz0H+Xrq1rSIeYHJJvXmqSPshFvNBrhOPYbDHxRohrHVcwUgpCK0iItNtGNeNuGu2DbkD9uHckeCmkJoIAKj4wzGwghC1BIhAiAQiJEABQSIQLIKOzIEDkRSSGEv2mRCBFAzp8EtF4kGYVgkZbkB1BcREkhCImuHSECoJAIEcAlYVLpChY2heDaMdeOZEUhiEAEvAm0eFlBIYVhG4kQAfBpkiXFbs1okcKwjURUUBiZQdeOEAFQSIQIgEIiRAAUEiECYMNSAJdy5I7BBTHwJuYZiy1KCkkMdO0IEQCFRIgAKCRCBEAhESIANjQvEXIVhGCwQQy0SIQIgEIiRAAUEiECoJAIEQCFRIgAKCRCBEAhEUIIIYQQQgghhBBCCClA/h8iACLPl06QjQAAAABJRU5ErkJggg=="
  },
  66742: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66746: mm => {
    mm.exports = "data:image/png;base64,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"
  },
  66750: mm => {
    mm.exports = "data:image/png;base64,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"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);