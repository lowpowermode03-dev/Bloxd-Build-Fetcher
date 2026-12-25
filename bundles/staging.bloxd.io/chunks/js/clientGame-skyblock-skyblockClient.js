export const id = 33;
export const ids = [33, 69];
export const modules = {
  8131: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Wt,
      d: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(1452),
      Lt = Bt(8136),
      Yt = Bt(2532),
      Dt = Bt(4414),
      dt = Bt(8145),
      xt = Bt(1338);
    const nt = new WeakMap;
    let Ut = 0;

    function Mt(tt) {
      let rt = nt.get(tt);
      return void 0 === rt && (rt = Ut++, nt.set(tt, rt)), rt
    }

    function it(tt) {
      let {
        piece: rt
      } = tt;
      return "space" === rt.kind ? (0, xt.jsx)(xt.Fragment, {
        children: rt.text
      }) : (0, xt.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${rt.delayMs}ms`
        },
        children: (0, xt.jsx)(Lt.d, {
          text: "icon" === rt.kind ? `[[${rt.icon}]]` : rt.text
        })
      })
    }

    function Wt(tt) {
      let {
        display: rt
      } = tt;
      const {
        selectedLanguage: Bt
      } = (0, gt.B)(), kt = (0, Nt.useMemo)((() => (0, dt.c)((0, dt.g)(rt).plan.pieces)), [rt, Bt.code]);
      return (0, xt.jsxs)("div", {
        className: St()("Dialogue", {
          DialogueAnimateIn: !1 !== rt.animateIn
        }),
        children: [rt.speakerName && (0, xt.jsx)(Yt.c, {
          text: rt.speakerName,
          className: "DialogueSpeaker"
        }), (0, xt.jsx)("p", {
          className: "DialogueLine",
          children: kt.map(((tt, rt) => 1 === tt.length && "space" === tt[0].kind ? tt[0].text : (0, xt.jsx)("span", {
            className: "DialogueGlue",
            children: tt.map(((tt, rt) => (0, xt.jsx)(it, {
              piece: tt
            }, rt)))
          }, rt)))
        })]
      })
    }
    const ft = (0, Nt.memo)((function() {
      const tt = (0, Dt.n)("dialogue");
      return (0, xt.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: tt && (0, xt.jsx)(Wt, {
          display: tt
        }, Mt(tt))
      })
    }))
  },
  8136: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    var kt = Bt(69),
      St = Bt(471),
      Nt = Bt(2755),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        text: rt
      } = tt;
      const Bt = [];
      let Lt = "";
      return (0, St.Lc)(rt).forEach(((tt, rt) => {
        if ("string" === typeof tt || !(0, Nt.g)(tt.icon)) return void(Lt += "string" === typeof tt ? tt : tt.icon);
        const St = Math.max(0, Lt.trimEnd().search(/\S{1,12}$/));
        Bt.push((0, gt.jsxs)(kt.Fragment, {
          children: [Lt.slice(0, St), (0, gt.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Lt.slice(St), (0, gt.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": tt.icon,
              children: (0, gt.jsx)(Nt.e, {
                itemName: tt.icon,
                amount: 0
              })
            })]
          })]
        }, rt)), Lt = ""
      })), Bt.push(Lt), (0, gt.jsx)(gt.Fragment, {
        children: Bt
      })
    }
  },
  65553: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    class kt {
      constructor(tt, rt, Bt) {
        this.Fx = tt, this.beforeOpen = rt, this.afterClose = Bt, this.open = !1, this.nM = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.nM && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(tt) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(tt)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.nM = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.nM || (this.snapshot = this.buildSnapshot(), this.Fx(this.snapshot))
      }
    }
  },
  65192: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      SkyblockEntityFacing: () => Lt,
      needsSkyblockEntityFacing: () => gt
    });
    var kt = Bt(463),
      St = Bt(3846),
      Nt = Bt(54169);

    function gt(tt, rt) {
      if (tt.metaInfo === kt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
      if ("Pig" === tt.type) return "sitting" === tt.pose;
      if ("Person" !== tt.meshKind || void 0 === tt.meshOpts) return !1;
      let Bt = null === rt || void 0 === rt ? void 0 : rt.get(tt.meshOpts);
      if (void 0 === Bt) {
        var Nt, gt;
        const kt = (0, St.c)(tt);
        Bt = !1, "pig_napoleon" === (null === kt || void 0 === kt || null === (Nt = kt.opts.textures) || void 0 === Nt ? void 0 : Nt.head) ? Bt = !0 : "npc_pig_head" === (null === kt || void 0 === kt || null === (gt = kt.opts.textures) || void 0 === gt ? void 0 : gt.head) && (Bt = "sitting" === kt.opts.pose || "sitting"), rt && (rt.size >= 256 && rt.clear(), rt.set(tt.meshOpts, Bt))
      }
      return "sitting" === Bt ? "sitting" === tt.pose : Bt
    }(0, Nt.g)("skyblock", ((tt, rt) => {
      rt.setFacingTolerance(gt(tt) ? 0 : null)
    }));
    class Lt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = tt, this.alsoVisit = rt, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = tt => {
          var rt;
          const Bt = this.api.getEntityInfo(tt);
          Bt && (gt(Bt, this.meshFacingCache) && (this.api.setFacingTolerance(tt, 0), this.nextFacing.add(tt)), null === (rt = this.alsoVisit) || void 0 === rt || rt.call(this, tt, Bt))
        }
      }
      kn() {
        const {
          api: tt
        } = this, rt = this.nextFacing;
        tt.forEachEntity(this.visit);
        for (const Bt of this.facing) rt.has(Bt) || tt.setFacingTolerance(Bt, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = rt
      }
      dispose() {
        for (const tt of this.facing) this.api.setFacingTolerance(tt, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  65840: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => CL
    });
    var kt = Bt(45343);
    const St = "island";
    var Nt = Bt(65818);

    function gt(tt, rt, Bt) {
      const kt = "local" === rt,
        gt = tt.background,
        Yt = rt => gt ? (0, Nt.b)(rt[0] - tt.mapOrigin[0], rt[2] - tt.mapOrigin[2], gt.bounds) : [50, 50],
        Dt = (tt.insideDungeon ? [] : tt.landmarks).map((tt => {
          var rt, kt;
          return {
            id: tt.id,
            name: Bt(tt.visited && tt.nameKey ? null !== (rt = tt.mapLabelKey) && void 0 !== rt ? rt : tt.nameKey : "skyblockGame:mapUnknown"),
            icon: tt.visited && null !== (kt = tt.icon) && void 0 !== kt ? kt : "unknown",
            visited: tt.visited,
            current: !1,
            position: Yt(tt.position),
            travelKind: "landmark",
            travelId: tt.id
          }
        })),
        dt = tt.zones.map((rt => {
          var kt;
          return {
            id: rt.id,
            name: Bt(rt.visited && rt.nameKey ? rt.nameKey : "skyblockGame:mapUnknown"),
            icon: rt.visited && null !== (kt = rt.icon) && void 0 !== kt ? kt : "unknown",
            visited: rt.visited,
            current: rt.id === tt.zoneId,
            position: rt.position,
            thumbnail: rt.visited ? rt.id : void 0,
            travelKind: "zone",
            travelId: rt.id
          }
        })),
        xt = tt.insideDungeon || !gt ? [] : tt.portals.map((tt => {
          var rt;
          return {
            id: tt.id,
            name: Bt(null !== (rt = tt.nameKey) && void 0 !== rt ? rt : "skyblockGame:mapUnknown"),
            icon: tt.visited ? "dungeons" === tt.destination ? "portal_orange" : "portal" : "unknown",
            visited: tt.visited,
            current: !1,
            position: Yt(tt.position),
            colour: tt.colour,
            travelKind: "zone",
            travelId: tt.destination
          }
        })),
        nt = kt ? Dt : dt,
        Ut = nt.filter((tt => tt.visited)).length,
        Mt = gt ? (gt.bounds.mapMaxX - gt.bounds.mapMinX) / (gt.bounds.mapMaxZ - gt.bounds.mapMinZ) : 2,
        it = gt ? JSON.stringify([gt.bounds, tt.mapOrigin]) : "";
      return {
        local: kt,
        points: nt,
        portals: kt ? xt : [],
        progress: nt.length ? Bt("skyblockGame:mapDiscovered", {
          current: String(Ut),
          total: String(nt.length)
        }) : null,
        percent: nt.length ? 100 * Ut / nt.length : 0,
        canTravel: [...nt, ...kt ? xt : []].some((tt => tt.visited && !tt.current)),
        noLandmarks: kt && !tt.insideDungeon && 0 === Dt.length,
        background: gt ? {
          imageKey: gt.imageKey,
          fallbackImageKey: tt.zoneId,
          geometryKey: it,
          label: Bt(gt.labelKey),
          colour: gt.backgroundColour,
          ratio: Mt
        } : null,
        connections: Lt(tt.zones),
        minimap: gt ? {
          imageKey: gt.imageKey,
          fallbackImageKey: tt.zoneId,
          geometryKey: it,
          label: Bt(gt.labelKey),
          colour: gt.backgroundColour,
          caption: Bt(tt.zoneId === St ? "skyblockGame:zoneIsland" : gt.labelKey),
          width: (gt.bounds.mapMaxX - gt.bounds.mapMinX) / gt.minimapSpan * 100 + "%",
          height: (gt.bounds.mapMaxZ - gt.bounds.mapMinZ) / gt.minimapSpan * 100 + "%",
          markers: [...Dt, ...xt]
        } : null
      }
    }

    function Lt(tt) {
      const rt = new Set;
      return tt.flatMap((Bt => Bt.connections.flatMap((kt => {
        const St = tt.find((tt => tt.id === kt)),
          Nt = [Bt.id, kt].sort().join("|");
        return !St || rt.has(Nt) ? [] : (rt.add(Nt), [{
          id: `${Bt.id}-${kt}`,
          start: Bt.position,
          end: St.position,
          explored: Bt.visited && St.visited
        }])
      }))))
    }
    var Yt = Bt(65553);
    class Dt extends Yt.e {}
    const dt = "skyblockMapView";
    class xt extends Dt {
      constructor(tt, rt, Bt) {
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(tt, St, Nt), this.requestTravel = rt, this.translate = Bt, this.now = gt, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = tt => {
          this.tab = tt, this.feedbackKey = "", this.emit()
        }, this.travel = (tt, rt) => {
          if (!this.map || this.pending || this.nM) return;
          const Bt = ("zone" === tt ? this.map.zones : this.map.landmarks).find((tt => tt.id === rt));
          if (Bt) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Bt && !Bt.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Bt.visited)
              if ("zone" === tt && rt === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Bt = ++this.nextRequestId;
                this.pending = {
                  requestId: Bt,
                  expiresAt: this.now() + kt.e
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: tt,
                  mapTravelTargetId: rt,
                  mapTravelRequestId: Bt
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
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      rn(tt) {
        var rt;
        if (!this.nM)
          if ("entities" !== tt.kind)
            if ("open" !== tt.kind) {
              var Bt, kt;
              if ("snapshot" === tt.kind)(null === (Bt = tt.snapshot) || void 0 === Bt ? void 0 : Bt.zoneId) !== (null === (kt = this.map) || void 0 === kt ? void 0 : kt.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = tt.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === tt.kind) {
                var St;
                tt.requestId === (null === (St = this.pending) || void 0 === St ? void 0 : St.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (tt.requestId === (null === (rt = this.pending) || void 0 === rt ? void 0 : rt.requestId)) {
                var Nt;
                this.pending = null, this.feedbackKey = null !== (Nt = tt.errorKey) && void 0 !== Nt ? Nt : "", null === tt.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = tt.entities
      }
      kn() {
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
          presentation: this.map ? gt(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var nt = Bt(155);
    const Ut = 67.5 * Math.PI / 180;

    function Mt(tt, rt) {
      const Bt = Math.abs(tt);
      if (Bt > Ut || rt.trackHalfWidth <= 0) return null;
      const kt = rt.trackHalfWidth,
        St = rt.screenHalfWidth / (rt.tanHalfFovX * Math.max(.5, Math.cos(rt.pitch))),
        Nt = Math.min(Math.atan(.6 * kt / St), .75 * Ut),
        gt = St * Math.tan(Nt);
      let Lt;
      if (Bt <= Nt) Lt = St * Math.tan(Bt);
      else {
        const tt = Ut - Nt,
          rt = Math.max(0, St * tt / (Math.cos(Nt) ** 2 * (kt - gt)) - 1),
          Yt = (Bt - Nt) / tt;
        Lt = gt + (kt - gt) * (1 + rt) * Yt / (1 + rt * Yt)
      }
      return 50 + Math.sign(tt) * Lt * 50 / kt
    }
    class it {
      constructor(tt, rt) {
        this.map = tt, this.visited = rt, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = rt ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const tt = this.map.getSnapshot().map;
        return !tt || tt.insideDungeon ? [] : tt.landmarks.filter((tt => tt.visited === this.visited)).map((tt => {
          var rt, Bt;
          return {
            id: `landmark:${tt.id}`,
            position: tt.position,
            icon: null !== (rt = tt.icon) && void 0 !== rt ? rt : "unknown",
            nameKey: null !== (Bt = tt.nameKey) && void 0 !== Bt ? Bt : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Wt {
      constructor(tt, rt, Bt, kt) {
        this.map = tt, this.kind = rt, this.position = Bt, this.alive = kt, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = rt, this.range = "enemy" === rt ? 48 : 64, this.limit = 12
      }
      wZ(tt) {
        if ("enemy" !== this.kind || this.alive(tt.Fk)) return this.position(tt.Fk)
      }
      getPoints() {
        const tt = [];
        for (const kt of this.map.getEntities()) {
          if (kt.kind !== this.kind || "enemy" === this.kind && !this.alive(kt.compassEntityId)) continue;
          const St = this.position(kt.compassEntityId);
          var rt, Bt;
          if (St) tt.push({
            id: `${this.kind}:${kt.compassEntityId}`,
            Fk: kt.compassEntityId,
            kind: this.kind,
            icon: null !== (rt = kt.icon) && void 0 !== rt ? rt : kt.npcSkin ? `npc_${kt.npcSkin}` : this.kind,
            displayName: kt.displayName,
            position: St,
            nameKey: null !== (Bt = kt.nameKey) && void 0 !== Bt ? Bt : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return tt
      }
    }
    class ft {
      constructor(tt) {
        this.map = tt, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const tt = this.map.getSnapshot().map;
        return !tt || tt.insideDungeon ? [] : tt.portals.map((tt => {
          var rt;
          return {
            id: "portal:" + tt.id,
            kind: "portal",
            position: tt.position,
            nameKey: null !== (rt = tt.nameKey) && void 0 !== rt ? rt : "skyblockGame:compassUnvisitedZone",
            icon: tt.visited ? "dungeons" === tt.destination ? "portal_orange" : "portal" : "unknown",
            colour: tt.colour
          }
        }))
      }
    }
    class Kt {
      constructor(tt) {
        this.target = tt, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const tt = this.target();
        return tt ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: tt.position,
          nameKey: tt.nameKey
        }] : []
      }
    }

    function Zt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.position;
      const St = kt[0] - rt[0],
        Nt = kt[2] - rt[2];
      return {
        ...tt,
        position: kt,
        offset: nt.c.computeShortestRotation(Bt, (0, nt.ob)([St, 0, Nt])),
        distance: Math.hypot(St, kt[1] - rt[1], Nt)
      }
    }
    let Xt;

    function Qt(tt, rt) {
      var Bt;
      return (null === (Bt = Xt) || void 0 === Bt ? void 0 : Bt.locale) !== rt && (Xt = {
        locale: rt,
        near: new Intl.NumberFormat(rt, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(rt, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (tt < 10 ? Xt.near : Xt.far).format(tt)
    }
    class wt {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(tt) {
        return this.providers.set(tt.id, tt), this.refreshAt = 0, () => {
          this.providers.get(tt.id) === tt && (this.providers.delete(tt.id), this.refreshAt = 0)
        }
      }
      frame(tt, rt, Bt) {
        if (Bt >= this.refreshAt) {
          this.refreshAt = Bt + 200, this.candidates = [];
          for (const rt of this.providers.values()) {
            if (!rt.enabled) continue;
            const Bt = rt.getPoints().map((rt => {
              const Bt = rt.position;
              return {
                point: rt,
                distance: Math.hypot(Bt[0] - tt[0], Bt[1] - tt[1], Bt[2] - tt[2])
              }
            })).filter((tt => tt.distance <= rt.range)).sort(((tt, rt) => tt.distance - rt.distance)).slice(0, rt.limit);
            for (const {
                point: tt
              }
              of Bt) this.candidates.push({
              provider: rt,
              point: tt
            })
          }
        }
        const kt = [];
        for (const {
            point: St,
            provider: Nt
          }
          of this.candidates) {
          if (!Nt.enabled) continue;
          const Bt = Nt.wZ ? Nt.wZ(St) : St.position;
          if (Bt) {
            const Nt = Zt(St, tt, rt, Bt);
            Math.abs(Nt.offset) <= Ut && kt.push(Nt)
          }
        }
        return kt
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var ht = Bt(4461),
      Ot = Bt(69);
    const jt = [{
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
      Pt = jt.length;

    function ct(tt) {
      return tt >= Pt ? 1 : tt + 1
    }
    const bt = "skyblockQuests",
      mt = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      yt = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Ft(tt) {
      let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Bt = Math.max(0, Math.floor(tt)),
        kt = Math.floor(Bt % 1e3 / 100),
        St = Math.floor(Bt / 1e3),
        Nt = St % 60,
        gt = Math.floor(St / 60),
        Lt = gt % 60,
        Yt = Math.floor(gt / 60),
        Dt = tt => tt < 10 ? `0${tt}` : String(tt),
        dt = rt ? `.${kt}` : "";
      return Yt > 0 ? `${Yt}:${Dt(Lt)}:${Dt(Nt)}${dt}` : `${Lt}:${Dt(Nt)}${dt}`
    }
    const pt = "skyblockDevQuests",
      st = "none",
      Ct = {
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
      Vt = "Compressed Messy Stone",
      Tt = {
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
      ut = ["Stone", "Diorite", "Andesite", "Granite"],
      Jt = new Set(ut),
      At = (Object.keys(Tt), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const qt = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function zt(tt, rt) {
      const Bt = Math.floor(5 * tt / (2 * rt + 1));
      return Math.min(4, Math.max(0, Bt))
    }
    var lt = Bt(799);
    var ot = Bt(13545);
    var et = Bt(65144),
      Ht = Bt(4453),
      vt = Bt(19),
      It = Bt(13329);
    const Gt = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Rt = 1e3;

    function Et(tt) {
      return Math.max(0, tt)
    }

    function tr(tt) {
      return 1 + .01 * Et(tt)
    }

    function rr(tt) {
      return 1 + .005 * Et(tt)
    }

    function Br(tt) {
      return 1 + .005 * Et(tt)
    }

    function kr(tt) {
      return .01 * Et(tt)
    }

    function Sr(tt) {
      return 150 / (150 + Et(tt))
    }

    function Nr(tt) {
      return 1 + .002 * Et(tt)
    }

    function gr(tt) {
      return Math.round(10 * tt) / 10
    }

    function Lr(tt, rt) {
      switch (tt) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: gr(100 * (rr(rt) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: gr(100 * (tr(rt) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: gr(100 * (Br(rt) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: gr(100 * kr(rt))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: gr(100 * (1 - Sr(rt)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: gr(100 * (Nr(rt) - 1))
          }
      }
    }

    function Yr(tt) {
      return "farming" === tt ? 200 : 100
    }

    function Dr(tt, rt) {
      if (!Number.isSafeInteger(tt) || tt < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Bt = Yr(rt),
        kt = tt => function(tt, rt) {
          return Yr(tt) * rt * (rt + 1) / 2
        }(rt, tt);
      let St = Math.min(Rt, Math.floor((Math.sqrt(8 * tt / Bt + 1) - 1) / 2));
      return St < Rt && kt(St + 1) <= tt ? St++ : kt(St) > tt && St--, {
        totalXp: tt,
        level: St,
        xpIntoLevel: tt - kt(St),
        xpForNextLevel: St === Rt ? null : Bt * (St + 1)
      }
    }
    const dr = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function xr(tt) {
      return dr.has(tt)
    }
    const nr = new Set(nt.eb);

    function Ur(tt) {
      return nr.has(tt)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Mr = {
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
      ir = {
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
      Wr = {
        ...ir,
        ...Object.fromEntries(Object.entries(At).map((tt => {
          let [rt, Bt] = tt;
          return [rt, 9 * ir[Bt]]
        })))
      },
      fr = {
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
      Kr = {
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
    const Zr = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Xr = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Qr(tt) {
      return `rgb(${Xr[tt].join(", ")})`
    }

    function wr(tt, rt, Bt) {
      if (!Bt) return tt(rt);
      const kt = {};
      for (const [St, Nt] of Object.entries(Bt)) kt[St] = "string" === typeof Nt ? Nt : tt(Nt.translationKey);
      return tt(rt, kt)
    }
    class hr {
      constructor(tt, rt) {
        this.now = tt, this.getJournal = rt, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(tt) {
        const rt = Or(tt);
        if (rt) this.pending.push(tt);
        else {
          const rt = this.pending.findIndex(Or);
          this.pending.splice(-1 === rt ? this.pending.length : rt, 0, tt)
        }
        return (null === this.current || null !== this.followUp && !rt) && (this.advance(), !0)
      }
      setHeld(tt) {
        return this.held = tt, !tt && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      kn() {
        const tt = this.getJournal(),
          rt = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === rt ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === rt || void 0 === rt ? void 0 : rt.kind) && tt && tt.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === rt || void 0 === rt ? void 0 : rt.kind)) {
          const tt = this.findFollowUp(this.current);
          if ("step" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || tt.questId !== rt.questId || tt.step.id !== rt.step.id) return this.showFollowUp(tt, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(tt, rt, Bt) {
        var kt, St, Nt, gt;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, tt, Bt);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, tt);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, tt, rt);
        const {
          questCompletionKind: Lt,
          questCompletionNameKey: Yt
        } = this.current, Dt = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, dt = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, xt = "step" === (null === (kt = this.followUp) || void 0 === kt ? void 0 : kt.kind) ? this.followUp : null, nt = "explore" === (null === (St = this.followUp) || void 0 === St ? void 0 : St.kind);
        let Ut;
        return Ut = nt ? tt("skyblockGame:questExploreTitle") : null !== xt ? "quest" === Lt ? tt("skyblockGame:questNextQuestTitle", {
          quest: tt(xt.questNameKey)
        }) : tt("skyblockGame:questNextStepTitle") : tt("started" === Lt ? "skyblockGame:questStartedTitle" : "quest" === Lt ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Lt : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Ut,
          name: nt ? rt("skyblockGame:questExploreName") : null !== xt ? wr(rt, xt.step.nameKey, xt.step.nameParams) : wr(rt, Yt, Dt),
          description: nt ? rt("skyblockGame:questExploreDescription") : null === xt ? null : wr(rt, xt.step.descriptionKey, xt.step.descriptionParams),
          reward: null === this.followUp && dt > 0 ? rt("skyblockGame:questCoinRewardSuffix", {
            amount: dt.toLocaleString(Bt)
          }) : null,
          iconItem: null !== (Nt = null === xt || void 0 === xt ? void 0 : xt.step.questIconItem) && void 0 !== Nt ? Nt : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== xt && (null === (gt = this.getJournal()) || void 0 === gt ? void 0 : gt.trackedQuestId) === xt.questId ? xt.step.nameKey : null
        }
      }
      getSkillLevelView(tt, rt, Bt) {
        let {
          skill: kt,
          beforeLevel: St,
          level: Nt
        } = tt;
        const gt = Lr(kt, St),
          Lt = Lr(kt, Nt);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: rt(`skyblockGame:${kt}`),
          name: rt("skyblockGame:skillLevelUp", {
            to: Nt.toLocaleString(Bt)
          }),
          description: gt.percent === Lt.percent ? null : rt(`${Lt.translationKey}Change`, {
            before: gt.percent.toLocaleString(Bt),
            after: Lt.percent.toLocaleString(Bt)
          }),
          reward: null,
          iconItem: Zr[kt],
          accent: Qr(kt),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(tt, rt) {
        let {
          landmarkNameKey: Bt
        } = tt;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: rt("skyblockGame:landmarkDiscovered"),
          name: rt(Bt),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(tt, rt, Bt) {
        let {
          titleKey: kt,
          textKey: St,
          params: Nt = {},
          nameKeys: gt = {},
          iconItem: Lt = null
        } = tt;
        const Yt = {
          ...Nt
        };
        for (const [Dt, dt] of Object.entries(gt)) Yt[Dt] = rt(dt);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: rt(kt),
          name: Bt(St, Yt),
          description: null,
          reward: null,
          iconItem: Lt,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var tt;
        if (null !== this.followUp) return 5600;
        switch (null === (tt = this.current) || void 0 === tt ? void 0 : tt.questCompletionKind) {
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
      showFollowUp(tt, rt) {
        null === tt || this.held ? this.advance() : (this.followUp = tt, this.token++, this.shownAt = this.now(), this.expiresAt = null !== rt && void 0 !== rt ? rt : this.shownAt + this.durationMs())
      }
      findFollowUp(tt) {
        var rt;
        const Bt = this.getJournal();
        if (!Bt || this.hasPendingQuestPopup() || Or(tt)) return null;
        const kt = "started" === tt.questCompletionKind ? Bt.active.some((rt => rt.id === tt.questCompletionQuestId)) : "quest" === tt.questCompletionKind ? Bt.completed.some((rt => rt.id === tt.questCompletionQuestId)) : [...Bt.active, ...Bt.completed].some((rt => rt.id === tt.questCompletionQuestId && rt.subquests.some((rt => rt.id === tt.questCompletionStepId && "completed" === rt.status))));
        if (!kt) return null;
        if ("quest" === tt.questCompletionKind && 0 === Bt.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const St = Bt.active.find((tt => tt.id === Bt.trackedQuestId)),
          Nt = null !== (rt = null === St || void 0 === St ? void 0 : St.subquests.find((tt => "ready" === tt.status))) && void 0 !== rt ? rt : null === St || void 0 === St ? void 0 : St.subquests.find((tt => "active" === tt.status));
        return Nt ? {
          kind: "step",
          questId: St.id,
          questNameKey: St.nameKey,
          step: Nt
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((tt => !Or(tt)))
      }
      advance() {
        var tt;
        this.current = this.held ? null : null !== (tt = this.pending.shift()) && void 0 !== tt ? tt : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Or(tt) {
      return jr(tt.questCompletionKind)
    }

    function jr(tt) {
      return "skillLevel" === tt || "landmark" === tt || "npcNote" === tt
    }
    var Pr = Bt(65587),
      cr = Bt(65639),
      br = Bt(65373),
      mr = Bt(3863);
    const yr = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Fr(tt) {
      const rt = new mr.g(tt);
      return {
        radius: 45,
        squareness: 3,
        wobbles: yr.map((tt => {
          let {
            lobes: Bt,
            amount: kt
          } = tt;
          return {
            lobes: Bt[Math.floor(rt.next() * Bt.length)],
            amount: kt[0] + rt.next() * (kt[1] - kt[0]),
            phase: 2 * rt.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function pr(tt) {
      let {
        radius: rt,
        squareness: Bt,
        wobbles: kt,
        samples: St
      } = tt;
      const Nt = [];
      for (let gt = 0; gt < St; gt++) {
        const tt = 2 * Math.PI * gt / St,
          Lt = Math.cos(tt),
          Yt = Math.sin(tt),
          Dt = rt * (Math.abs(Lt) ** Bt + Math.abs(Yt) ** Bt) ** (-1 / Bt) * kt.reduce(((rt, Bt) => {
            let {
              lobes: kt,
              amount: St,
              phase: Nt
            } = Bt;
            return rt + St * Math.sin(kt * tt + Nt)
          }), 1);
        Nt.push(`${(50+Dt*Lt).toFixed(2)} ${(50+Dt*Yt).toFixed(2)}`)
      }
      return `M${Nt.join("L")}Z`
    }
    var ar = Bt(4688);
    const sr = `${Bt(6755).t}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class Cr {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.nM = !1, this.mountCompass = tt => {
          var rt;
          if (null === (rt = this.stopLayout) || void 0 === rt || rt.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !tt || this.nM) return;
          const Bt = tt.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: tt,
            track: Bt,
            label: tt.querySelector(".SkyblockCompassLabel")
          }, Bt.replaceChildren();
          for (let St = 0; St < 4; St++) {
            const tt = document.createElement("span");
            tt.className = "SkyblockCompassCardinal", Bt.appendChild(tt), this.cardinals.push(tt)
          }
          const kt = (0, br.b)(sr, [tt], this.layout);
          this.stopLayout = () => {
            kt(), Bt.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = tt => {
          this.terrain = this.nM ? null : tt, this.render(this.frame)
        }, this.mountMinimapSearchArea = tt => {
          this.mountSearchArea("minimap", tt)
        }, this.mountMapSearchArea = tt => {
          this.mountSearchArea("map", tt)
        }, this.mountPlayer = tt => {
          this.player = this.nM ? null : tt, this.render(this.frame)
        }, this.mountWaypoint = tt => {
          var rt, Bt;
          if (null === (rt = this.stopWaypoint) || void 0 === rt || rt.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !tt || this.nM) return;
          const kt = tt.querySelector(".SkyblockQuestWaypointMarker");
          kt.replaceChildren((0, cr.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: tt,
            marker: kt,
            clip: tt.querySelector(".SkyblockQuestWaypointTextClip"),
            text: tt.querySelector(".SkyblockQuestWaypointText"),
            label: tt.querySelector(".SkyblockQuestWaypointLabel"),
            distance: tt.querySelector(".SkyblockQuestWaypointDistance"),
            hint: tt.querySelector(".SkyblockQuestWaypointHint")
          };
          const St = () => {
              this.waypointMarkerSize = {
                width: kt.offsetWidth,
                height: kt.offsetHeight
              }, this.waypointInset = {
                x: kt.offsetWidth / 2 + 8,
                top: kt.offsetHeight + 8,
                bottom: 8
              }
            },
            Nt = new ResizeObserver((() => {
              St(), this.render(this.frame)
            }));
          Nt.observe(kt, {
            box: "border-box"
          });
          const gt = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", gt), null === (Bt = window.visualViewport) || void 0 === Bt || Bt.addEventListener("resize", gt), this.stopWaypoint = () => {
            var tt;
            Nt.disconnect(), window.removeEventListener("resize", gt), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", gt)
          }, gt(), St(), this.render(this.frame)
        }, this.mountWaypointOrigin = tt => {
          var rt;
          if (null === (rt = this.stopWaypointOrigin) || void 0 === rt || rt.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = tt && !this.nM ? Number(tt.dataset.notificationToken) : null, tt && !this.nM && !(0, ar.d)()) {
            const rt = {
              nameKey: tt.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = rt;
            const Bt = () => {
                const Bt = tt.getBoundingClientRect();
                rt.x = (Bt.left + Bt.width / 2) / window.innerWidth * 100, rt.y = (Bt.top + Bt.height / 2) / window.innerHeight * 100
              },
              kt = new ResizeObserver(Bt);
            kt.observe(tt.parentElement), kt.observe(tt), window.addEventListener("resize", Bt), this.stopWaypointOrigin = () => {
              kt.disconnect(), window.removeEventListener("resize", Bt)
            }, Bt()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const tt = this.compass.root,
            rt = getComputedStyle(tt),
            Bt = getComputedStyle(document.documentElement),
            kt = parseFloat(Bt.fontSize),
            St = parseFloat(rt.getPropertyValue("--compass-icon-size")) * kt,
            Nt = "1" === rt.getPropertyValue("--compass-fit-top").trim(),
            gt = Nt ? 1 : 8,
            Lt = Array.from(document.querySelectorAll(sr), (tt => {
              var rt;
              return (null !== (rt = tt.querySelector(".MiddleTextTop")) && void 0 !== rt ? rt : tt).getBoundingClientRect()
            })).filter((tt => tt.width > 0 && tt.height > 0));
          let Yt = (parseFloat(Bt.getPropertyValue("--notchTop")) || 0) + gt,
            Dt = "";
          if (Nt) {
            const rt = window.innerWidth / 2,
              Bt = tt.getBoundingClientRect().height,
              Nt = [Yt, ...Lt.map((tt => Math.max(Yt, tt.bottom + gt)))].sort(((tt, rt) => tt - rt));
            for (const tt of Nt) {
              let Nt = rt - 8;
              for (const kt of Lt) kt.bottom + gt <= tt || kt.top >= tt + Bt + gt || (Nt = Math.min(Nt, kt.right <= rt ? rt - kt.right - 8 : kt.left - rt - 8));
              const dt = 2 * Nt - St;
              if (dt >= 16 * kt) {
                Dt = `${dt}px`, Yt = tt;
                break
              }
            }
          }
          tt.style.maxWidth !== Dt && (tt.style.maxWidth = Dt);
          const dt = tt.getBoundingClientRect(),
            xt = this.compassSize.trackHalfWidth;
          if (dt.width > 0) {
            const tt = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: tt.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * St / tt.width
          }
          if (!Dt)
            for (const nt of Lt) nt.right > dt.left - 8 && nt.left < dt.right + 8 && (Yt = Math.max(Yt, nt.bottom + gt));
          tt.style.top = `${Yt}px`, this.compassSize.trackHalfWidth !== xt && this.render(this.frame)
        }
      }
      mountSearchArea(tt, rt) {
        this.searchAreas[tt] = this.nM ? null : rt, this.render(this.frame)
      }
      render(tt) {
        if (this.nM) return;
        if (this.frame = tt, this.compass && (Vr(this.compass.root, !tt), tt)) {
          const rt = this.compassSize.trackHalfWidth / 50;
          tt.compass.cardinals.forEach(((tt, Bt) => {
            const kt = this.cardinals[Bt];
            kt.textContent !== tt.name && (kt.textContent = tt.name), Vr(kt, tt.hidden), kt.style.translate = tt.left * rt + "px"
          }));
          const Bt = new Set;
          tt.compass.markers.forEach(((kt, St) => {
            var Nt;
            Bt.add(kt.id);
            let gt = this.markers.get(kt.id);
            gt || (gt = document.createElement("span"), gt.className = "SkyblockCompassMarker", this.markers.set(kt.id, gt), this.compass.track.appendChild(gt)), gt.dataset.icon !== kt.icon && (gt.dataset.icon = kt.icon, gt.replaceChildren((0, cr.b)(kt.icon))), gt.style.color = null !== (Nt = kt.colour) && void 0 !== Nt ? Nt : "", gt.style.translate = kt.left * rt + "px", gt.style.zIndex = String(tt.compass.markers.length - St), gt.title !== kt.name && (gt.title = kt.name)
          }));
          for (const [tt, kt] of this.markers) Bt.has(tt) || (kt.remove(), this.markers.delete(tt));
          this.compass.label.textContent !== tt.compass.label && (this.compass.label.textContent = tt.compass.label)
        }
        this.terrain && (Vr(this.terrain, !(null !== tt && void 0 !== tt && tt.minimap)), null !== tt && void 0 !== tt && tt.minimap && (this.terrain.style.transform = tt.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", tt.minimap.iconRotation)));
        const rt = null === tt || void 0 === tt ? void 0 : tt.searchArea;
        for (const Bt of [this.searchAreas.minimap, this.searchAreas.map])
          if (Bt && (Vr(Bt, !rt), rt)) {
            if (this.searchAreaPath.seed !== rt.shapeSeed && (this.searchAreaPath = {
                seed: rt.shapeSeed,
                d: pr(Fr(rt.shapeSeed))
              }), Bt.dataset.shapeSeed !== rt.shapeSeed) {
              Bt.dataset.shapeSeed = rt.shapeSeed;
              for (const tt of Bt.querySelectorAll("path")) tt.setAttribute("d", this.searchAreaPath.d)
            }
            Bt.style.left = `${rt.left}%`, Bt.style.top = `${rt.top}%`, Bt.style.width = `${rt.width}%`, Bt.style.height = `${rt.height}%`
          } if (this.player && (Vr(this.player, !(null !== tt && void 0 !== tt && tt.player) || tt.player.hidden), null !== tt && void 0 !== tt && tt.player && (this.player.style.left = `${tt.player.left}%`, this.player.style.top = `${tt.player.top}%`, this.player.style.setProperty("--map-player-rotation", tt.player.rotation))), this.waypoint) {
          const {
            root: rt,
            marker: Bt,
            clip: kt,
            text: St,
            label: Nt,
            distance: gt,
            hint: Lt
          } = this.waypoint, Yt = !(null !== tt && void 0 !== tt && tt.waypoint) || null !== tt.waypoint.popupToken && tt.waypoint.popupToken !== this.waypointOriginToken;
          Vr(rt, Yt);
          let Dt = 1;
          const dt = this.waypointLaunch;
          if (!Yt && dt && tt.waypoint.nameKey === dt.nameKey) {
            const tt = performance.now();
            dt.startedAt ??= tt, Dt = Math.min(1, Math.max(0, (tt - dt.startedAt - 450) / 1e3)), Bt.style.opacity = String(Math.min(1, (tt - dt.startedAt) / 150)), 1 === Dt && (this.waypointLaunch = null)
          } else Bt.style.opacity = "", dt && null !== dt.startedAt && (this.waypointLaunch = null);
          if (rt.classList.toggle("Launching", Dt < 1), null !== tt && void 0 !== tt && tt.waypoint) {
            const rt = this.waypointInset,
              Yt = "quest_talk" === tt.waypoint.markerIcon ? function(tt, rt, Bt) {
                if (!tt.text || null === tt.blockHeight || 0 === tt.nearness) return tt;
                const kt = tt.blockHeight / 100 * Bt.height,
                  St = -tt.nearness * (Tr * kt + rt.width / 2),
                  Nt = tt.nearness * (ur * kt + rt.height / 2);
                return {
                  ...tt,
                  text: {
                    x: tt.text.x + St / Bt.width * 100,
                    y: tt.text.y + Nt / Bt.height * 100
                  }
                }
              }(tt.waypoint, this.waypointMarkerSize, this.viewport) : tt.waypoint,
              xt = (0, Pr.e)(Yt, rt, this.viewport),
              nt = Dt * Dt * (3 - 2 * Dt),
              Ut = Dt < 1 ? dt.x + (xt.x - dt.x) * nt : xt.x,
              Mt = Dt < 1 ? dt.y + (xt.y - dt.y) * nt : xt.y;
            Bt.style.translate = `${Ut}vw ${Mt}vh`, kt.style.clipPath = `inset(${rt.top}px ${rt.x}px ${rt.bottom}px)`, Vr(St, Dt < 1 || !tt.waypoint.text), St.style.opacity = String(1 - tt.waypoint.nearness), tt.waypoint.text && (St.style.translate = `${tt.waypoint.text.x}vw ${tt.waypoint.text.y}vh`), Nt.textContent !== tt.waypoint.name && (Nt.textContent = tt.waypoint.name), this.markerIcon !== tt.waypoint.markerIcon && (this.markerIcon = tt.waypoint.markerIcon, Bt.replaceChildren((0, cr.b)(this.markerIcon))), gt.textContent !== tt.waypoint.distance && (gt.textContent = tt.waypoint.distance), Vr(Lt, null === tt.waypoint.hint), null !== tt.waypoint.hint && Lt.textContent !== tt.waypoint.hint && (Lt.textContent = tt.waypoint.hint)
          }
        }
      }
      dispose() {
        var tt, rt;
        this.mountWaypointOrigin(null), this.render(null), null === (tt = this.stopLayout) || void 0 === tt || tt.call(this), this.stopLayout = null, null === (rt = this.stopWaypoint) || void 0 === rt || rt.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.nM = !0
      }
    }

    function Vr(tt, rt) {
      tt.hidden !== rt && (tt.hidden = rt)
    }
    const Tr = .55,
      ur = .6;
    var Jr = Bt(65813);
    const Ar = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class qr {
      constructor(tt, rt, Bt, kt) {
        this.map = tt, this.quests = rt, this.compass = Bt, this.display = new Cr, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.nM = !1, this.snapshot = null, this.texts = new Map, this.translate = kt
      }
      setTranslator(tt, rt) {
        this.translate = tt, this.locale = rt, this.metresFormat = new Intl.NumberFormat(rt), this.texts.clear()
      }
      translateCached(tt, rt) {
        const Bt = void 0 === rt ? tt : `${tt} ${rt}`;
        let kt = this.texts.get(Bt);
        return void 0 === kt && (this.texts.size >= 500 && this.texts.clear(), kt = this.translate(tt, void 0 === rt ? void 0 : {
          distance: rt
        }), this.texts.set(Bt, kt)), kt
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(tt, rt, Bt) {
        if (this.nM) return;
        if (!tt) return this.snapshot = null, void this.display.render(null);
        const kt = this.map.getSnapshot().map,
          St = Bt.cameraHeading,
          gt = {
            ...this.display.compassSize,
            tanHalfFovX: Bt.tanHalfFovX,
            pitch: Bt.cameraPitch
          },
          Lt = [];
        if (kt)
          for (const Nt of this.compass.frame(tt, St, rt)) {
            const tt = Mt(Nt.offset, gt);
            null !== tt && Lt.push({
              ...Nt,
              left: tt
            })
          }
        const Yt = function(tt, rt) {
            const Bt = [],
              kt = tt => "quest" === tt.kind ? tt.distance - 1 : tt.distance,
              St = [...tt].sort(((tt, rt) => kt(tt) - kt(rt) || tt.id.localeCompare(rt.id)));
            for (const Nt of St) {
              let tt = !1;
              if ("quest" !== Nt.kind)
                for (const kt of Bt)
                  if (Math.abs(kt.left - Nt.left) < rt) {
                    tt = !0;
                    break
                  } tt || Bt.push(Nt)
            }
            return Bt
          }(Lt, this.display.compassSpacing),
          Dt = function(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Bt = null;
            for (const kt of tt) Math.abs(kt.offset) <= rt && (!Bt || kt.distance < Bt.distance || kt.distance === Bt.distance && Math.abs(kt.offset) < Math.abs(Bt.offset)) && (Bt = kt);
            return Bt
          }(Yt),
          dt = tt => {
            var rt;
            return null !== (rt = tt.displayName) && void 0 !== rt ? rt : this.translateCached(tt.nameKey)
          },
          xt = {
            compass: {
              markers: Yt.map((tt => ({
                id: tt.id,
                icon: tt.icon,
                colour: tt.colour,
                name: dt(tt),
                left: tt.left
              }))),
              cardinals: Jr.e.map((tt => {
                let {
                  name: rt,
                  bearing: Bt
                } = tt;
                const kt = Mt(nt.c.computeShortestRotation(St, Bt), gt);
                return {
                  name: rt,
                  left: null !== kt && void 0 !== kt ? kt : 0,
                  hidden: null === kt
                }
              })),
              label: Dt ? `${dt(Dt)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Qt(Dt.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== kt && void 0 !== kt && kt.background) {
          const rt = tt[0] - kt.mapOrigin[0],
            Bt = tt[2] - kt.mapOrigin[2],
            {
              rotation: gt,
              transform: Lt
            } = (0, Nt.c)(rt, Bt, St, kt.background.bounds);
          xt.minimap = {
            transform: Lt,
            iconRotation: -gt + "rad"
          };
          const [Yt, Dt] = (0, Nt.b)(rt, Bt, kt.background.bounds);
          xt.player = {
            left: Yt,
            top: Dt,
            hidden: Yt < 0 || Dt < 0 || Yt > 100 || Dt > 100,
            rotation: -gt + "rad"
          }
        }
        const {
          waypoint: Ut
        } = this.quests.getSnapshot();
        if ("search" === (null === Ut || void 0 === Ut ? void 0 : Ut.questMarkerIcon) && null !== kt && void 0 !== kt && kt.background) {
          const {
            bounds: tt
          } = kt.background, [rt, Bt] = (0, Nt.b)(Ut.position[0] - kt.mapOrigin[0], Ut.position[2] - kt.mapOrigin[2], tt);
          xt.searchArea = {
            left: rt,
            top: Bt,
            width: 6400 / (tt.mapMaxX - tt.mapMinX),
            height: 6400 / (tt.mapMaxZ - tt.mapMinZ),
            shapeSeed: Ut.nameKey
          }
        }
        const it = this.quests.getNotificationSnapshot(),
          Wt = "completion" === (null === it || void 0 === it ? void 0 : it.phase) && !jr(it.kind);
        if (Ut && !Wt) {
          const rt = Math.hypot(...Ut.position.map(((rt, Bt) => rt - tt[Bt]))),
            kt = Math.round(rt),
            St = "talk" === Ut.questMarkerIcon ? Math.min(1, Math.max(0, (10 - rt) / 5)) : 0,
            Nt = Bt.projectWorldPosToViewport(Ut.position),
            gt = Nt && Bt.projectWorldPosToViewport([Ut.position[0], Ut.position[1] - 1, Ut.position[2]]);
          xt.waypoint = {
            ...Bt.projectWorldPosToScreenPos(Ut.position),
            text: Nt,
            nearness: St * St * (3 - 2 * St),
            blockHeight: Nt && gt ? gt.y - Nt.y : null,
            name: this.translateCached(Ut.nameKey),
            nameKey: Ut.nameKey,
            markerIcon: Ut.questMarkerIcon ? Ar[Ut.questMarkerIcon] : "quest",
            popupToken: (null === it || void 0 === it ? void 0 : it.waypointNameKey) === Ut.nameKey ? it.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(kt)),
            hint: "search" === Ut.questMarkerIcon && Math.hypot(Ut.position[0] - tt[0], Ut.position[2] - tt[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = xt, this.display.render(xt)
      }
      dispose() {
        this.nM = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const zr = "skyblockSkillsView";
    class lr extends Dt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt,
          kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          St = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => tt;
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = rt, this.translate = Bt, this.locale = kt, this.itemName = St, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(tt, rt, Bt) {
        this.translate = tt, rt !== this.locale && (this.numberFormat = new Intl.NumberFormat(rt)), this.locale = rt, this.itemName = Bt, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(tt) {
        let rt = this.skillText.get(tt);
        return rt || (rt = {
          label: this.translate(`skyblockGame:${tt}`),
          description: this.translate(`skyblockGame:${tt}Description`)
        }, this.skillText.set(tt, rt)), rt
      }
      sources(tt) {
        if ("mining" === tt || "fishing" === tt) return this.buildSources(tt);
        let rt = this.sourceText.get(tt);
        return rt || (rt = this.buildSources(tt), this.sourceText.set(tt, rt)), rt
      }
      buildSources(tt) {
        const rt = this.translate;
        return "exploration" === tt ? [rt("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), rt("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === tt ? [rt("skyblockGame:logSource", {
          xp: this.number(Mr["Maple Log"])
        })] : "combat" === tt ? [rt("skyblockGame:creatureKillSource"), rt("skyblockGame:noEnvironmentalXp")] : "farming" === tt ? [rt("skyblockGame:cropSource", {
          xp: this.number(fr["Wheat|FreshlyGrown"])
        }), rt("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), rt("skyblockGame:noYoungCropXp")] : Object.entries("mining" === tt ? Wr : Kr).map((tt => {
          let [Bt, kt] = tt;
          return rt("skyblockGame:itemXpSource", {
            item: this.itemName(Bt),
            xp: this.number(kt)
          })
        }))
      }
      number(tt) {
        return this.numberFormat.format(tt)
      }
      benefit(tt, rt) {
        const Bt = Lr(tt, rt);
        return this.translate(Bt.translationKey, {
          bonus: this.number(Bt.percent)
        })
      }
      rn(tt) {
        if (!this.nM) {
          if ("snapshot" === tt.kind) this.progress = tt.progress, this.pending.clear(), this.recent = null;
          else if ("award" === tt.kind && this.progress) {
            const {
              award: rt
            } = tt;
            this.progress = {
              ...this.progress,
              [rt.skill]: rt.after
            };
            for (const [tt, kt] of this.pending) kt.skill === rt.skill && this.pending.delete(tt);
            const Bt = rt.after.level > rt.before.level;
            this.recordGain(rt.skill, rt.amount, Bt ? ++this.nextLevelUpToken : null), Bt && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: rt.skill,
              beforeLevel: rt.before.level,
              level: rt.after.level
            })
          } else {
            if ("rejectBlock" === tt.kind) return void this.rejectBlock(tt.position);
            if ("open" === tt.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(tt, rt, Bt) {
        if (!this.progress || this.nM || Bt) return;
        const kt = function(tt, rt) {
          const Bt = tt.split("|")[0];
          return "Air" === rt || rt === `Barkless ${tt}` ? Object.hasOwn(Mr, Bt) ? {
            skill: "foraging",
            amount: Mr[Bt]
          } : "Air" !== rt ? null : Object.hasOwn(Wr, tt) ? {
            skill: "mining",
            amount: Wr[tt]
          } : xr(tt) ? {
            skill: "farming",
            amount: 10
          } : Ur(tt) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(fr, tt) ? {
            skill: "farming",
            amount: fr[tt]
          } : Object.hasOwn(Tt, tt) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(rt, "Air");
        if (!kt) return;
        const St = tt.join(",");
        if (this.pending.has(St)) return;
        const Nt = this.predictedProgress(kt.skill).totalXp + kt.amount;
        Number.isSafeInteger(Nt) && (this.pending.set(St, {
          ...kt,
          expires: this.now() + 2e3
        }), this.recordGain(kt.skill, 0), this.emit())
      }
      rejectBlock(tt) {
        this.pending.delete(tt.join(",")) && this.emit()
      }
      kn() {
        if (this.nM) return;
        let tt = !1;
        for (const [rt, Bt] of this.pending) Bt.expires <= this.now() && (this.pending.delete(rt), tt = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, tt = !0), tt && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(tt, rt) {
        var Bt, kt;
        let St = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Nt = (null === (Bt = this.recent) || void 0 === Bt ? void 0 : Bt.skill) === tt && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          gt = (null === (kt = this.recent) || void 0 === kt ? void 0 : kt.skill) === tt && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: tt,
          confirmed: Nt + rt,
          expires: this.now() + 3e3,
          levelUpToken: null !== St && void 0 !== St ? St : gt
        }
      }
      pendingXp(tt) {
        let rt = 0;
        for (const Bt of this.pending.values()) Bt.skill === tt && (rt += Bt.amount);
        return rt
      }
      predictedProgress(tt) {
        const rt = this.progress[tt],
          Bt = this.pendingXp(tt);
        return Bt ? Dr(rt.totalXp + Bt, tt) : rt
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var tt, rt, Bt;
        const kt = this.progress ? Gt.map((tt => {
            const rt = this.predictedProgress(tt);
            return {
              ...this.text(tt),
              icon: Zr[tt],
              benefit: this.benefit(tt, rt.level),
              sources: this.sources(tt),
              id: tt,
              selected: tt === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(rt.level)
              }),
              xp: null === rt.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(rt.xpIntoLevel),
                target: this.number(rt.xpForNextLevel)
              }),
              percent: null === rt.xpForNextLevel ? 100 : Math.min(100, rt.xpIntoLevel / rt.xpForNextLevel * 100)
            }
          })) : [],
          St = kt.find((tt => {
            var rt;
            return tt.id === (null === (rt = this.recent) || void 0 === rt ? void 0 : rt.skill)
          })),
          Nt = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: kt,
          detail: null !== (tt = kt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
          overallLevel: this.progress ? Gt.reduce(((tt, rt) => tt + this.predictedProgress(rt).level), 0) : null,
          hud: St && Nt > 0 ? {
            skill: St,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Nt)
            }),
            levelUpToken: null !== (rt = null === (Bt = this.recent) || void 0 === Bt ? void 0 : Bt.levelUpToken) && void 0 !== rt ? rt : null,
            colour: Qr(St.id)
          } : null
        }
      }
    }
    const or = Math.max(1600, 600, 950) + 400,
      er = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Hr = "skyblockQuestsView",
      vr = "skyblockQuestNotificationView";
    class Ir extends Dt {
      constructor(tt, rt, Bt) {
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Lt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(tt, St, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = rt, this.translate = Bt, this.now = Nt, this.locale = gt, this.publishNotification = Lt, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var tt, rt;
          this.selected = null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.trackedQuestId) && void 0 !== tt ? tt : null, this.show()
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const tt = this.snapshot.detail;
          !this.nM && null !== tt && void 0 !== tt && tt.canTrack && (this.trackReplyDeadline = this.now() + kt.e, this.requestTracking(tt.id), this.emit())
        }, this.viewDialogue = () => {
          const tt = this.snapshot.detail;
          var rt;
          tt && (null === (rt = this.onViewDialogue) || void 0 === rt || rt.call(this, tt.id))
        }, this.notifications = new hr(Nt, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var tt, rt;
        return null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.trackedQuestId) && void 0 !== tt ? tt : null
      }
      notify(tt) {
        !this.nM && this.notifications.enqueue(tt) && this.emitNotification()
      }
      setNotificationsHeld(tt) {
        (this.notifications.setHeld(tt) || tt) && this.emitNotification()
      }
      kn() {
        var tt, rt;
        if (this.nM) return;
        this.notifications.kn() && this.emitNotification();
        let Bt = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Bt = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Bt = !0);
        const kt = Gr(this.authoritative);
        null !== kt && void 0 !== kt && null !== (tt = kt.questClock) && void 0 !== tt && tt.running && this.clockText(kt) !== (null === (rt = this.snapshot.tracked) || void 0 === rt ? void 0 : rt.clock) && (Bt = !0), Bt && this.emit()
      }
      setTranslator(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = tt, this.locale = rt, this.emitNotification(), this.emit()
      }
      rn(tt) {
        if (!this.nM)
          if ("completion" === tt.kind) this.notify(tt.questCompletion);
          else if ("landmark" === tt.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: tt.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === tt.kind) {
          var rt, Bt, kt;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: tt.npcNoteTitleKey,
            textKey: tt.npcNoteTextKey,
            params: null !== (rt = tt.npcNoteParams) && void 0 !== rt ? rt : {},
            nameKeys: null !== (Bt = tt.npcNoteNameKeys) && void 0 !== Bt ? Bt : {},
            iconItem: null !== (kt = tt.npcNoteIconItem) && void 0 !== kt ? kt : null
          })
        } else if ("open" === tt.kind) this.show();
        else if ("guidance" === tt.kind) this.waypoint = tt.waypoint, this.compassTarget = tt.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === tt.kind) {
          this.authoritative = tt.snapshot, this.notifications.kn() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const rt = this.trackedStepPulse;
          this.updateTrackedStepPulse(tt.snapshot), this.emit(), this.trackedStepPulse > rt && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.nM || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var tt;
        return null !== (tt = this.translateWithIcons) && void 0 !== tt ? tt : this.translate
      }
      clockText(tt) {
        const rt = tt.questClock;
        if (!rt) return null;
        const Bt = rt.elapsedMs + (rt.running ? this.now() - this.receivedAt : 0);
        return void 0 === rt.countdownFromMs ? Ft(Bt, !1) : Ft(1e3 * Math.ceil(Math.max(0, rt.countdownFromMs - Bt) / 1e3), !1)
      }
      updateTrackedStepPulse(tt) {
        var rt, Bt, kt;
        const St = Gr(tt);
        if (!St) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Nt = tt => St.subquests.filter((rt => tt(rt.status))).map((tt => tt.id)),
          gt = Nt((tt => "completed" === tt || "skipped" === tt)),
          Lt = Nt((tt => "locked" !== tt)),
          Yt = (null === (rt = this.trackedSteps) || void 0 === rt ? void 0 : rt.questId) === St.id && St.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Yt) {
          const tt = gt.filter((tt => !Yt.finished.has(tt))),
            rt = Nt((tt => "active" === tt || "ready" === tt)).filter((tt => !Yt.unlocked.has(tt)));
          tt.length > 0 && this.trackedStepPulse++, (tt.length > 0 || rt.length > 0) && (this.trackedChange = {
            finished: new Set(tt),
            unlocked: new Set(rt),
            expiresAt: this.now() + or
          })
        } else {
          var Dt;
          this.trackedStepPulse = (null === (Dt = this.trackedSteps) || void 0 === Dt ? void 0 : Dt.questId) === St.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: St.id,
          progress: St.progress,
          finished: new Set([...null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.finished) && void 0 !== Bt ? Bt : [], ...gt]),
          unlocked: new Set([...null !== (kt = null === Yt || void 0 === Yt ? void 0 : Yt.unlocked) && void 0 !== kt ? kt : [], ...Lt])
        }
      }
      entry(tt, rt) {
        var Bt, kt;
        const St = tt.id === (null === (Bt = this.authoritative) || void 0 === Bt ? void 0 : Bt.trackedQuestId),
          Nt = null !== this.trackReplyDeadline,
          gt = this.questTextTranslator(),
          Lt = tt.subquests.map((rt => {
            var Bt, kt, Nt, Lt, Yt, Dt;
            const dt = null !== (Bt = rt.handInNpcName) && void 0 !== Bt ? Bt : tt.giverName,
              xt = this.translate("skyblockGame:progress", {
                current: rt.progress.toLocaleString(this.locale),
                target: rt.target.toLocaleString(this.locale)
              }),
              nt = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: dt ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [rt.status],
              Ut = "active" === rt.status || "ready" === rt.status;
            return {
              id: rt.id,
              name: wr(gt, rt.nameKey, rt.nameParams),
              description: wr(gt, rt.descriptionKey, rt.descriptionParams),
              progress: xt,
              status: rt.status,
              statusLabel: nt ? this.translate(nt, {
                npc: dt
              }) : xt,
              iconItem: Ut && null !== (kt = rt.questIconItem) && void 0 !== kt ? kt : null,
              barPercent: "active" === rt.status && rt.showsProgressBar ? Math.min(100, 100 * rt.progress / rt.target) : null,
              justFinished: St && null !== (Nt = null === (Lt = this.trackedChange) || void 0 === Lt ? void 0 : Lt.finished.has(rt.id)) && void 0 !== Nt && Nt,
              justUnlocked: St && null !== (Yt = null === (Dt = this.trackedChange) || void 0 === Dt ? void 0 : Dt.unlocked.has(rt.id)) && void 0 !== Yt && Yt
            }
          }));
        return {
          id: tt.id,
          name: wr(gt, tt.nameKey, tt.nameParams),
          description: wr(gt, tt.descriptionKey, tt.descriptionParams),
          progress: rt ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: tt.progress.toLocaleString(this.locale),
            target: tt.target.toLocaleString(this.locale)
          }),
          completed: rt,
          tracked: St,
          selected: tt.id === this.selected,
          canTrack: !rt && !St && !Nt,
          trackLabel: this.translate(St ? "skyblockGame:trackingQuest" : Nt ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== tt.id,
          subquests: Lt,
          focusStep: null !== (kt = Lt.find((tt => null !== tt.barPercent))) && void 0 !== kt ? kt : null,
          clock: this.clockText(tt)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var tt, rt, Bt, kt, St, Nt, gt, Lt, Yt, Dt;
        const dt = [...null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.active) && void 0 !== tt ? tt : [], ...null !== (Bt = null === (kt = this.authoritative) || void 0 === kt ? void 0 : kt.completed) && void 0 !== Bt ? Bt : []];
        var xt, nt, Ut, Mt;
        dt.some((tt => tt.id === this.selected)) || (this.selected = null !== (xt = null !== (nt = null === (Ut = this.authoritative) || void 0 === Ut ? void 0 : Ut.trackedQuestId) && void 0 !== nt ? nt : null === (Mt = dt[0]) || void 0 === Mt ? void 0 : Mt.id) && void 0 !== xt ? xt : null);
        const it = null !== (St = null === (Nt = this.authoritative) || void 0 === Nt ? void 0 : Nt.active.map((tt => this.entry(tt, !1)))) && void 0 !== St ? St : [];
        it.sort(((tt, rt) => Number(rt.tracked) - Number(tt.tracked)));
        const Wt = null !== (gt = null === (Lt = this.authoritative) || void 0 === Lt ? void 0 : Lt.completed.map((tt => this.entry(tt, !0)))) && void 0 !== gt ? gt : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: it,
          completed: Wt,
          completedExpanded: this.completedExpanded,
          detail: null !== (Yt = [...it, ...Wt].find((tt => tt.selected))) && void 0 !== Yt ? Yt : null,
          tracked: null !== (Dt = it.find((tt => tt.tracked))) && void 0 !== Dt ? Dt : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function Gr(tt) {
      var rt;
      return null !== (rt = null === tt || void 0 === tt ? void 0 : tt.active.find((rt => rt.id === tt.trackedQuestId))) && void 0 !== rt ? rt : null
    }
    const Rr = "skyblockDungeonsView";
    class Er extends Dt {
      constructor(tt, rt) {
        let Bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = rt, this.locale = Bt, this.requestEnter = kt, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const tt = this.pickerEntry(),
            rt = null === tt || void 0 === tt ? void 0 : tt.difficulties[this.pageIndex];
          void 0 !== rt && null !== rt.unlockedBoss && (this.close(), this.requestEnter(tt.id, rt.difficulty))
        }
      }
      setTranslator(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = tt, this.locale = rt, this.emit()
      }
      rn(tt) {
        var rt, Bt;
        if (!this.nM) return "open" === tt.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== tt.kind ? "snapshot" === tt.kind && (this.authoritative = tt.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (rt = null === (Bt = this.pickerEntry()) || void 0 === Bt ? void 0 : Bt.difficulties.length) && void 0 !== rt ? rt : 1) - 1)), null === tt.snapshot && this.open ? this.close() : this.emit()) : this.choose(tt.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(tt) {
        var rt;
        const Bt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.dungeons.find((rt => rt.id === tt));
        void 0 !== Bt ? this.open && this.pickerDungeonId === tt || (this.pickerDungeonId = tt, this.pageIndex = Math.max(0, Bt.difficulties.findLastIndex((tt => null !== tt.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${tt}`)
      }
      turnTo(tt) {
        var rt, Bt;
        const kt = null !== (rt = null === (Bt = this.pickerEntry()) || void 0 === Bt ? void 0 : Bt.difficulties.length) && void 0 !== rt ? rt : 0;
        tt < 0 || tt >= kt || tt === this.pageIndex || (this.pageIndex = tt, this.emit())
      }
      pickerEntry() {
        var tt, rt;
        return null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.dungeons.find((tt => tt.id === this.pickerDungeonId))) && void 0 !== tt ? tt : null
      }
      difficulty(tt) {
        const rt = tt.completions > 0,
          Bt = null === tt.bestMs ? null : Ft(tt.bestMs);
        return {
          difficulty: tt.difficulty,
          label: this.translate(mt[tt.difficulty]),
          colour: yt[tt.difficulty],
          beaten: rt,
          bestTime: Bt,
          completions: tt.completions,
          summary: rt ? [null === Bt ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Bt
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: tt.completions.toLocaleString(this.locale)
          })].filter((tt => null !== tt)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(tt) {
        const rt = tt.difficulties.map((tt => this.difficulty(tt))),
          Bt = rt.filter((tt => tt.beaten)).length;
        return {
          id: tt.id,
          name: this.translate(tt.nameKey),
          selected: tt.id === this.selected,
          beatenSummary: `${Bt} / ${rt.length}`,
          difficulties: rt
        }
      }
      picker() {
        const tt = this.pickerEntry();
        if (null === tt || 0 === tt.difficulties.length) return null;
        const rt = tt.difficulties.map(((rt, Bt) => {
          var kt, St, Nt, gt;
          const Lt = rt.unlockedBoss,
            Yt = null === Lt ? this.lockedHint(tt, Bt) : null;
          return {
            ...this.difficulty(rt),
            unlocked: null !== Lt,
            bossName: null === Lt ? null : this.translate(Lt.bossNameKey),
            bossMobType: null !== (kt = null === Lt || void 0 === Lt ? void 0 : Lt.bossMobType) && void 0 !== kt ? kt : null,
            bossMobVariation: null !== (St = null === Lt || void 0 === Lt ? void 0 : Lt.bossMobVariation) && void 0 !== St ? St : null,
            lockedHint: null !== (Nt = null === Yt || void 0 === Yt ? void 0 : Yt.text) && void 0 !== Nt ? Nt : null,
            lockedHintHighlight: null !== (gt = null === Yt || void 0 === Yt ? void 0 : Yt.highlight) && void 0 !== gt ? gt : null,
            current: Bt === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(tt.nameKey),
          pages: rt,
          page: rt[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < rt.length - 1
        }
      }
      lockedHint(tt, rt) {
        var Bt, kt, St;
        if (0 === rt && "number" === typeof tt.combatLevelLock) {
          const rt = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: tt.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: rt,
            colour: Qr("combat"),
            icon: Zr.combat
          })
        }
        const Nt = null !== (Bt = null === (kt = this.authoritative) || void 0 === kt ? void 0 : kt.dungeons) && void 0 !== Bt ? Bt : [],
          gt = rt > 0 ? tt : null !== (St = Nt[Nt.indexOf(tt) - 1]) && void 0 !== St ? St : null,
          Lt = rt > 0 ? tt.difficulties[rt - 1] : null === gt || void 0 === gt ? void 0 : gt.difficulties[0];
        if (null === gt || void 0 === Lt) return null;
        const Yt = this.translate(gt.nameKey);
        if (null === Lt.unlockedBoss) return gt === tt ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Lt.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Yt
        }, Lt.difficulty);
        const Dt = this.translate(Lt.unlockedBoss.bossNameKey);
        return gt === tt ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Dt
        }, Lt.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Dt,
            dungeon: Yt
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(tt, rt, Bt) {
        return this.hintHighlighting(tt, rt, "difficulty", {
          name: this.translate(mt[Bt]),
          colour: yt[Bt],
          icon: null
        })
      }
      hintHighlighting(tt, rt, Bt, kt) {
        let {
          name: St,
          colour: Nt,
          icon: gt
        } = kt;
        const Lt = this.translate(tt, {
          ...rt,
          [Bt]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(tt, {
            ...rt,
            [Bt]: St
          }),
          highlight: 2 === Lt.length ? {
            before: Lt[0],
            name: St,
            after: Lt[1],
            colour: Nt,
            icon: gt
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var tt, rt, Bt;
        const kt = null !== (tt = null === (rt = this.authoritative) || void 0 === rt ? void 0 : rt.dungeons) && void 0 !== tt ? tt : [];
        var St, Nt;
        kt.some((tt => tt.id === this.selected)) || (this.selected = null !== (St = null === (Nt = kt[0]) || void 0 === Nt ? void 0 : Nt.id) && void 0 !== St ? St : null);
        const gt = kt.map((tt => this.entry(tt)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: gt,
          detail: null !== (Bt = gt.find((tt => tt.selected))) && void 0 !== Bt ? Bt : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const tB = ["mining", "farming", "foraging", "fishing", "combat"],
      rB = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      BB = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function kB() {
      for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
      return rt.map(((tt, rt) => ({
        amount: tt,
        coins: rB[rt],
        xp: BB[rt]
      })))
    }
    const SB = kB(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      NB = kB(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      gB = kB(50, 100, 250, 500, 1e3, 2500, 5e3),
      LB = kB(25, 50, 100, 250, 500, 1e3),
      YB = kB(10, 25, 50, 100, 250, 500, 1e3),
      DB = kB(1, 5, 10, 25, 50);

    function dB(tt, rt) {
      return {
        id: tt,
        category: "fishing",
        item: rt,
        drops: [rt],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YB
      }
    }
    const xB = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: NB
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: gB
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: gB
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: LB
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: LB
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: NB
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: SB
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: SB
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: SB
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: gB
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: NB
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: NB
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: NB
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: gB
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: gB
      }, dB("wheatfish", "Wheatfish"), dB("darter", "Darter"), dB("sunset_minnow", "Sunset Minnow"), dB("root_flounder", "Root Flounder"), dB("greenfin_loach", "Greenfin Loach"), dB("red_strongfish", "Red Strongfish"), dB("green_strongfish", "Green Strongfish"), dB("boomerang_fish", "Boomerang Fish"), dB("seahorse", "Seahorse"), dB("spined_stickleback", "Spined Stickleback"), dB("moon_strongfish", "Moon Strongfish"), dB("boulder_bass", "Boulder Bass"), dB("grass_snapper", "Grass Snapper"), dB("crystal_wheatfish", "Crystalized Wheatfish", DB), dB("moonstone_pupfish", "Moonstone Pupfish", DB), dB("reedglass_minnow", "Reedglass Minnow"), dB("mangrove_herring", "Mangrove Herring"), dB("mudline_perch", "Mudline Perch"), dB("coastal_mullet", "Coastal Mullet"), dB("reef_sardine", "Reef Sardine"), dB("root_perch", "Root Perch"), dB("driftwood_catfish", "Driftwood Catfish"), dB("aether_minnow", "Aether Minnow"), dB("needlefish", "Tri-Pointed Needlefish"), dB("threadfin_bream", "Threadfin Bream"), dB("mudbelly_tilapia", "Mudbelly Tilapia"), dB("rotslab_eel", "Rotslab Eel"), dB("polarflash_electron", "Polarflash Electron"), dB("mireback_carp", "Mireback Carp"), dB("blackwater_bream", "Blackwater Bream"), dB("stone_grouper", "Stone Grouper"), dB("shadeback_ray", "Shadeback Ray"), dB("glacial_silverfish", "Glacial Silverfish"), dB("hatchetfish", "Hatchetfish"), dB("moonlit_boomerang", "Moonlit Boomerang Fish"), dB("murkborne_ray", "Murkborne Ray"), dB("bamboo_catfish", "Bamboo Catfish"), dB("mossback_arapaima", "Mossback Arapaima"), dB("murk_stingray", "Murk Stingray"), dB("channel_sawfish", "Channel Sawfish"), dB("boned_sturgeon", "Boned Sturgeon"), dB("oarfish", "Oarfish"), dB("snakehead", "Snakehead", DB), dB("eldertide_leviathan", "Eldertide Leviathan", DB), dB("pithead", "Pithead"), dB("electric_eel", "Electric Eel"), dB("shadow_darter", "Shadow Darter"), dB("abyss_carp", "Abyss Carp"), dB("nomai_moray", "Nomai Moray"), dB("silver_dragonfish", "Silver Dragonfish"), dB("giant_moray", "Giant Moray"), dB("coelacanth", "Coelacanth", DB), dB("frost_herring", "Frost Herring"), dB("permafrost_halibut", "Permafrost Halibut"), dB("glacial_lanternfish", "Glacial Lanternfish"), dB("frozen_grenadier", "Frozen Grenadier"), dB("blackfin_icefish", "Blackfin Icefish"), dB("moonfish", "Moonfish"), dB("alpha_strongfish", "Alpha Moon Strongfish"), dB("deep_lanternfish", "Deepwater Lanternfish", DB), dB("pearlescent_moonfish", "Pearlescent Moonfish", DB), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: NB
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: LB
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: LB
      }],
      nB = (new Map(xB.map((tt => [tt.id, tt]))), new Map),
      UB = new Map;
    for (const VL of xB) {
      for (const [tt, rt] of Object.entries(null !== (MB = VL.blocks) && void 0 !== MB ? MB : {})) {
        var MB;
        nB.set(tt, {
          collection: VL,
          amount: rt
        })
      }
      for (const tt of null !== (iB = VL.drops) && void 0 !== iB ? iB : []) {
        var iB;
        UB.set(tt, VL)
      }
    }

    function WB(tt, rt) {
      let Bt = 0;
      for (; Bt < tt.tiers.length && rt >= tt.tiers[Bt].amount;) Bt++;
      return Bt
    }
    const fB = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function KB(tt) {
      return fB[tt - 1]
    }
    const ZB = "skyblockCollectionsView";
    class XB extends Dt {
      constructor(tt, rt) {
        let Bt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => tt;
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = rt, this.locale = Bt, this.itemName = kt, this.counts = null, this.category = "mining", this.selected = xB[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = tt => {
          this.category = tt, this.selected = this.inCategory(tt)[0].id, this.emit()
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }
      }
      setTranslator(tt, rt, Bt) {
        this.translate = tt, this.locale = rt, this.itemName = Bt, this.emit()
      }
      rn(tt) {
        if (!this.nM)
          if ("collOpen" !== tt.kind) {
            (tt.collFull || null === this.counts) && (this.counts = new Map);
            for (const [rt, Bt] of tt.collCounts) this.counts.set(rt, Bt);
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
        var tt;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const rt = this.inCategory(this.category).map((tt => this.collectionView(tt))),
          Bt = xB.reduce(((tt, rt) => tt + this.tierOf(rt)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: tB.map((tt => this.categoryView(tt))),
          collections: rt,
          detail: null !== (tt = rt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Bt)
          })
        }
      }
      categoryView(tt) {
        const rt = this.inCategory(tt),
          Bt = rt.reduce(((tt, rt) => tt + this.tierOf(rt)), 0),
          kt = rt.reduce(((tt, rt) => tt + rt.tiers.length), 0);
        return {
          id: tt,
          label: this.translate(`skyblockGame:${tt}`),
          icon: Zr[tt],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Bt),
            target: this.number(kt)
          }),
          selected: tt === this.category
        }
      }
      collectionView(tt) {
        var rt, Bt;
        const kt = null !== (rt = this.counts.get(tt.id)) && void 0 !== rt ? rt : 0,
          St = WB(tt, kt),
          Nt = null !== (Bt = tt.tiers[St]) && void 0 !== Bt ? Bt : null,
          gt = 0 === St ? 0 : tt.tiers[St - 1].amount;
        return {
          id: tt.id,
          name: this.itemName(tt.item),
          icon: tt.item,
          selected: tt.id === this.selected,
          locked: 0 === kt,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(kt)
          }),
          tier: 0 === St ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(St),
          percent: null === Nt ? 100 : Math.min(100, (kt - gt) / (Nt.amount - gt) * 100),
          progress: null === Nt ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(kt),
            target: this.number(Nt.amount)
          }),
          nextReward: null === Nt ? null : this.reward(tt, Nt.coins, Nt.xp)
        }
      }
      reward(tt, rt, Bt) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(rt),
          xp: this.number(Bt),
          skill: this.translate(`skyblockGame:${tt.category}`)
        })
      }
      tierLabel(tt) {
        return this.translate("skyblockGame:collectionTier", {
          tier: KB(tt)
        })
      }
      tierOf(tt) {
        var rt;
        return WB(tt, null !== (rt = this.counts.get(tt.id)) && void 0 !== rt ? rt : 0)
      }
      inCategory(tt) {
        return xB.filter((rt => rt.category === tt))
      }
      number(tt) {
        return tt.toLocaleString(this.locale)
      }
    }
    const QB = "skyblockPortalTransitView",
      wB = "skyblockPortalArrival";
    class hB {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Fx = tt, this.storage = rt, this.now = Bt, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      rn(tt) {
        const rt = {
          zoneNameKey: tt.transitZoneNameKey,
          variation: tt.transitZoneVariation,
          colour: tt.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(wB, rt), this.show("departure", rt.zoneNameKey, rt.colour, tt.transitDurationMs, tt.transitDurationMs + 1500, (() => {
          this.storage.removeItem(wB)
        }))
      }
      resumeArrival(tt) {
        const rt = this.storage.getItem(wB);
        this.storage.removeItem(wB), null === rt || rt.variation !== tt || this.now() - rt.departedAt > 3e4 || this.show("arrival", rt.zoneNameKey, rt.colour, 3200, 2e4)
      }
      finishArrival(tt) {
        var rt;
        "arrival" === (null === (rt = this.view) || void 0 === rt ? void 0 : rt.phase) && this.view.token === tt && (this.clearTimer(), this.view = null, this.Fx(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(tt, rt, Bt, kt, St, Nt) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: tt,
          zoneNameKey: rt,
          colour: Bt,
          durationMs: kt
        }, this.Fx(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Fx(null), null === Nt || void 0 === Nt || Nt()
        }), St)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const OB = "skyblockDailyRewardView",
      jB = "skyblockDailyRewardCoin";
    class PB {
      constructor(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          gt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Lt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Yt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Fx = tt, this.isBusy = rt, this.holdQuestPopups = Bt, this.onHeldCoinsChanged = kt, this.onCoinLanded = St, this.onStarted = Nt, this.onFinished = gt, this.onItemLanded = Lt, this.now = Yt, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var tt, rt;
        return null !== (tt = null === (rt = this.playing) || void 0 === rt ? void 0 : rt.view) && void 0 !== tt ? tt : null
      }
      getHeldCoins() {
        var tt, rt;
        let Bt = 0;
        for (const kt of this.held) Bt += kt.coins;
        return Bt - (null !== (tt = null === (rt = this.playing) || void 0 === rt ? void 0 : rt.released) && void 0 !== tt ? tt : 0)
      }
      rn(tt) {
        "dailyRewardClaimed" !== tt.kind ? (this.queue.push(tt), this.kn()) : this.held.push({
          coins: tt.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      kn() {
        const tt = this.now();
        if (null === this.playing) return this.releaseUnshown(tt), void this.startNext(tt);
        const rt = this.playing,
          Bt = tt - rt.startedAt,
          kt = rt.view.flyingCoins,
          St = function(tt, rt) {
            let Bt = 0;
            for (; Bt < rt && bB(Bt, rt) <= tt;) Bt++;
            return Bt
          }(Bt, kt);
        if (St !== rt.landed) {
          for (let tt = St - rt.landed > 2 ? St - 1 : rt.landed; tt < St; tt++) this.onCoinLanded(tt, kt);
          rt.landed = St, rt.released = Math.round(rt.view.coins * St / kt), this.onHeldCoinsChanged()
        }
        for (; rt.itemsLanded < rt.view.items.length && 2e3 + 160 * rt.itemsLanded + 630 <= Bt;) this.onItemLanded(rt.itemsLanded), rt.itemsLanded++;
        Bt >= rt.view.durationMs && (this.finish(), this.startNext(tt))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Fx(null)
      }
      startNext(tt) {
        if (0 === this.queue.length || this.isBusy()) return;
        const rt = this.queue.shift();
        this.token++;
        const Bt = {
          token: this.token,
          day: rt.dailyRewardDay,
          coins: rt.dailyRewardCoins,
          items: rt.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: rt.dailyRewardDay === Pt ? 24 : 14
        };
        this.playing = {
          view: Bt,
          startedAt: tt,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Fx(Bt), this.onStarted(Bt)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Fx(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(tt) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const rt = this.held.length;
        this.held = this.held.filter((rt => tt - rt.receivedAt < 6e4)), this.held.length !== rt && this.onHeldCoinsChanged()
      }
    }

    function cB(tt, rt) {
      return 450 + 715 * tt / (rt - 1)
    }

    function bB(tt, rt) {
      return cB(tt, rt) + 650
    }
    const mB = "skyblockMailboxView";
    class yB {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Fx = tt, this.isBusy = rt, this.onStarted = Bt, this.now = kt, this.waiting = [], this.playing = null, this.token = 0, this.itemName = tt => tt
      }
      getSnapshot() {
        var tt, rt;
        return null !== (tt = null === (rt = this.playing) || void 0 === rt ? void 0 : rt.view) && void 0 !== tt ? tt : null
      }
      setItemName(tt) {
        this.itemName = tt
      }
      rn(tt) {
        this.waiting.push(...tt.mailLetters), this.kn()
      }
      kn() {
        const tt = this.now();
        null !== this.playing && tt - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Fx(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(tt)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Fx(null)
      }
      start(tt) {
        const rt = this.waiting.slice(0, 3);
        this.token++;
        const Bt = {
          token: this.token,
          letters: rt.map((tt => this.toView(tt))),
          more: this.waiting.length - rt.length,
          durationMs: 4500 + 700 * rt.length
        };
        this.waiting = [], this.playing = {
          view: Bt,
          startedAt: tt
        }, this.Fx(Bt), this.onStarted(Bt)
      }
      toView(tt) {
        return {
          coins: tt.mailCoins,
          items: tt.mailItems.map((tt => {
            var rt;
            return {
              itemName: tt.mailItemName,
              amount: tt.mailItemAmount,
              label: null !== (rt = tt.mailItemLabel) && void 0 !== rt ? rt : this.itemName(tt.mailItemName)
            }
          })),
          reasonKey: tt.mailReasonKey,
          reasonParams: tt.mailReasonParams
        }
      }
    }
    const FB = "skyblockQuestGraphView",
      pB = "skyblockDevQuestJump";

    function aB(tt) {
      if (0 === tt.length) return "";
      const rt = [`M ${tt[0].x} ${tt[0].y}`];
      for (let kt = 1; kt < tt.length - 1; kt++) {
        const Bt = tt[kt + 1];
        rt.push(`Q ${tt[kt].x} ${tt[kt].y} ${(tt[kt].x+Bt.x)/2} ${(tt[kt].y+Bt.y)/2}`)
      }
      const Bt = tt[tt.length - 1];
      return rt.push(`L ${Bt.x} ${Bt.y}`), rt.join(" ")
    }

    function sB(tt, rt) {
      return tt < rt ? `${tt}|${rt}` : `${rt}|${tt}`
    }
    class CB extends Dt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          gt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Lt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(tt, Bt, kt), this.translate = rt, this.requestJump = St, this.requestArrive = Nt, this.storage = gt, this.now = Lt, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = tt => {
          tt !== this.hoveredId && (this.hoveredId = tt, this.emit())
        }, this.jump = tt => {
          this.close(), this.requestJump(tt)
        }
      }
      rn(tt) {
        if (!this.nM)
          if ("graph" !== tt.kind) {
            if ("jumping" === tt.kind) {
              const rt = {
                questId: tt.graphQuestId,
                variation: tt.graphVariation,
                completes: tt.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(pB, rt)
            }
          } else {
            const rt = ++this.graphCount;
            Bt.e(168).then((() => Bt(9755))).then((Bt => {
              let {
                default: kt
              } = Bt;
              this.nM || rt !== this.graphCount || (this.layout = function(tt, rt, Bt) {
                var kt, St;
                const Nt = new tt.graphlib.Graph;
                Nt.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Nt.setDefaultEdgeLabel((() => ({})));
                const gt = new Set;
                for (const dt of rt) gt.add(dt.graphQuestId), Nt.setNode(dt.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Lt = Bt.filter((tt => gt.has(tt.graphFromId) && gt.has(tt.graphToId) && tt.graphFromId !== tt.graphToId)),
                  Yt = new Map;
                for (const dt of [...Lt].sort(((tt, rt) => Number("awaits" === tt.graphEdgeKind) - Number("awaits" === rt.graphEdgeKind)))) {
                  const tt = sB(dt.graphFromId, dt.graphToId);
                  Yt.has(tt) || (Yt.set(tt, dt), Nt.setEdge(dt.graphFromId, dt.graphToId))
                }
                tt.layout(Nt);
                const Dt = Nt.graph();
                return {
                  width: Math.ceil(null !== (kt = Dt.width) && void 0 !== kt ? kt : 0),
                  height: Math.ceil(null !== (St = Dt.height) && void 0 !== St ? St : 0),
                  nodes: rt.map((tt => {
                    var rt, Bt;
                    const kt = Nt.node(tt.graphQuestId);
                    return {
                      node: tt,
                      left: (null !== (rt = kt.x) && void 0 !== rt ? rt : 0) - 95,
                      top: (null !== (Bt = kt.y) && void 0 !== Bt ? Bt : 0) - 26
                    }
                  })),
                  edges: Lt.map((tt => {
                    var rt;
                    const Bt = Yt.get(sB(tt.graphFromId, tt.graphToId)),
                      kt = null !== (rt = Nt.edge(Bt.graphFromId, Bt.graphToId).points) && void 0 !== rt ? rt : [];
                    return {
                      edge: tt,
                      key: `${tt.graphFromId}|${tt.graphToId}|${tt.graphEdgeKind}`,
                      path: aB(Bt.graphFromId === tt.graphFromId ? kt : [...kt].reverse())
                    }
                  })),
                  plans: new Map(rt.map((tt => [tt.graphQuestId, new Set([tt.graphQuestId, ...tt.graphPlanIds])])))
                }
              }(kt, tt.graphNodes, tt.graphEdges), this.show())
            })).catch((tt => {
              console.error("The quest graph could not be laid out", tt)
            }))
          }
      }
      resumeJump(tt) {
        const rt = this.storage.getItem(pB);
        this.storage.removeItem(pB), null === rt || rt.variation !== tt || this.now() - rt.departedAt > 6e4 || this.requestArrive(rt.questId, rt.completes)
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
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
        var tt, rt;
        return null !== (tt = null === this.hoveredId || null === (rt = this.layout) || void 0 === rt ? void 0 : rt.plans.get(this.hoveredId)) && void 0 !== tt ? tt : new Set
      }
      buildSnapshot() {
        const tt = this.layout;
        if (null === tt) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const rt = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: tt.width,
          height: tt.height,
          nodes: tt.nodes.map((tt => {
            let {
              node: Bt,
              left: kt,
              top: St
            } = tt;
            return {
              id: Bt.graphQuestId,
              name: this.translate(Bt.graphNameKey),
              detail: null === Bt.graphGiverName ? Bt.graphZoneId : `${Bt.graphGiverName} \xb7 ${Bt.graphZoneId}`,
              state: Bt.graphState,
              left: kt,
              top: St,
              inPlan: rt.has(Bt.graphQuestId),
              hovered: Bt.graphQuestId === this.hoveredId
            }
          })),
          edges: tt.edges.map((tt => {
            let {
              edge: Bt,
              key: kt,
              path: St
            } = tt;
            return {
              key: kt,
              kind: Bt.graphEdgeKind,
              path: St,
              inPlan: rt.has(Bt.graphFromId) && rt.has(Bt.graphToId)
            }
          })),
          planning: rt.size > 0
        }
      }
    }
    var VB = Bt(10137);
    const TB = 250,
      uB = 2150,
      JB = -2.8,
      AB = 2.2,
      qB = -27,
      zB = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      lB = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      oB = Math.round(50 + 1e3 * (lB.delay + lB.period / 2)),
      eB = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      HB = Array.from({
        length: 26
      }, ((tt, rt) => {
        const Bt = 2.39996 * rt,
          kt = .5 + .618034 * rt % 1 * .23,
          St = rt % 3 !== 2;
        return {
          rune: St ? eB[7 * rt % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Bt)*kt).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Bt)*kt).toFixed(3)})`,
            "--spin": 40 * (rt % 5 - 2) + "deg",
            "--size": (St ? 1 + rt % 4 * .2 : .3 + rt % 2 * .15) + "rem",
            "--duration": `${(1.8+7*rt%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*rt%3).toFixed(2)}s`
          }
        }
      }));

    function vB(tt, rt) {
      return Array.from({
        length: 30 + 3 * tt + (rt ? 10 : 0)
      }, ((tt, rt) => {
        const Bt = rt < 4,
          kt = Bt ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          St = Bt ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Nt = Bt ? 2.2 : .6 + Math.random(),
          gt = Bt ? .3 : Math.random() < .5 ? .16 : .24,
          Lt = Bt ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": kt,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${St.toFixed(2)}rem`,
          "--length": `${Nt.toFixed(2)}rem`,
          "--width": `${gt}rem`,
          "--duration": `${Math.round(Lt)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function IB(tt) {
      let {
        zeta: rt,
        period: Bt
      } = tt;
      const kt = 2 * Math.PI / Bt;
      return {
        w: kt,
        decay: rt * kt / Math.sqrt(1 - rt * rt)
      }
    }
    let GB = !1;

    function RB() {
      if (GB) return;
      GB = !0;
      const tt = document.createElement("style");
      tt.textContent = function() {
        const tt = IB(zB),
          rt = IB(lB),
          Bt = rt => Math.exp(-tt.decay * rt) * Math.sin(tt.w * rt),
          kt = Bt(Math.atan(tt.w / tt.decay) / tt.w),
          St = .25,
          Nt = 2.15,
          gt = Math.round(215),
          Lt = [];
        for (let Yt = 0; Yt <= gt; Yt++) {
          const tt = Yt / gt * Nt;
          let Dt = Math.sin(Math.min(tt, St) / St * Math.PI / 2) ** 2,
            dt = 0,
            xt = 1,
            nt = 1 - .2 * Dt,
            Ut = 1;
          if (tt >= St) {
            const gt = tt - St,
              Lt = Math.max(0, gt - .05);
            Dt = Math.exp(-Lt / .05), dt = Bt(Lt + zB.lead * (1 - Math.exp(-Lt / zB.rush))) / kt;
            const Yt = Lt - lB.delay,
              Mt = Yt <= 0 ? 0 : 1 - Math.exp(-rt.decay * Yt) * (Math.cos(rt.w * Yt) + rt.decay / rt.w * Math.sin(rt.w * Yt)),
              it = Math.max(0, (tt - 1.77) / (Nt - 1.77));
            xt = (1 + (lB.to - 1) * Mt) * (1 + .08 * it), nt = 1.1 + 1.5 * Math.exp(-gt / .07) + .3 * Math.exp(-(((1e3 * gt - oB) / 100) ** 2)) + .8 * it, Ut = 1 - it ** 1.5
          }
          const Mt = .15 * Dt + JB * dt,
            it = -.1 * Dt + AB * dt,
            Wt = 3 * Dt + qB * dt;
          Lt.push(`${(Yt/gt*100).toFixed(3)}% { opacity: ${Ut.toFixed(3)}; transform: translate(${Mt.toFixed(3)}rem, ${it.toFixed(3)}rem) rotate(${Wt.toFixed(2)}deg) scale(${xt.toFixed(3)}); filter: brightness(${nt.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Lt.join(" ")} }`
      }(), document.head.append(tt)
    }
    const EB = "skyblockForgeView",
      tk = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class rk extends Dt {
      constructor(tt, rt, Bt, St, Nt) {
        super(tt, Bt, St), this.translate = rt, this.requestForge = Nt, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (tt, rt) => {
          var Bt, kt;
          null !== this.forging || (null !== (Bt = this.owned[(0, VB.p)(rt, tt)]) && void 0 !== Bt ? Bt : 0) <= 0 || (this.selected[tt] = this.selected[tt] === rt ? null : rt, this.status = null, null === (kt = this.onPartSelected) || void 0 === kt || kt.call(this), this.emit())
        }, this.forge = tt => {
          var rt, Bt;
          const St = this.selectedParts();
          if (null === St || this.awaitingReply || null !== this.forging || !this.open) return;
          const Nt = (0, VB.l)(St);
          if (null === Nt || Nt.coalCost > this.coal) return;
          const gt = this.preview(Nt),
            Lt = null !== (rt = null === (Bt = this.onForgeStarted) || void 0 === Bt ? void 0 : Bt.call(this, gt.tier, gt.named, tt)) && void 0 !== rt ? rt : () => {};
          if (this.dropArrival(), tt) {
            const tt = {
              id: ++this.forgeId,
              preview: gt,
              timers: [],
              stopSounds: Lt,
              landed: !1,
              reply: null
            };
            tt.timers.push(setTimeout((() => {
              tt.landed = !0, null !== tt.reply && (this.apply(tt.reply), tt.reply = null, this.emit())
            }), TB), setTimeout((() => {
              this.finishForge(tt)
            }), uB)), this.forging = tt
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kt.e), this.emit(), this.requestForge(St)
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        var rt;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.forgeMessageKind) return this.dropForge(), this.apply(tt), this.status = null, this.show(), void(null === (rt = this.onOpened) || void 0 === rt || rt.call(this));
        const Bt = this.forging;
        if (null !== Bt && null !== tt.forgeRefusalKey) this.dropForge();
        else if (null !== Bt && !Bt.landed) return void(Bt.reply = tt);
        this.apply(tt), this.emit()
      }
      apply(tt) {
        if (this.owned = tt.forgeOwnedParts, this.coal = tt.forgeCoalOwned, this.keepSelectionOwned("open" === tt.forgeMessageKind), null !== tt.forgeForgedSwordId) {
          var rt;
          const Bt = (0, VB.l)(tt.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.displayName) && void 0 !== rt ? rt : ""
            }
          }
        } else null !== tt.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: tt.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(tt) {
        var rt;
        this.forging = null;
        const Bt = this.selectedParts(),
          kt = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: tt.id,
          sameSword: null !== Bt && (null === (rt = (0, VB.l)(Bt)) || void 0 === rt ? void 0 : rt.displayName) === tt.preview.name,
          timer: kt
        }, this.emit()
      }
      dropForge() {
        const tt = this.forging;
        if (null !== tt) {
          this.forging = null;
          for (const rt of tt.timers) clearTimeout(rt);
          tt.stopSounds(), null !== tt.reply && this.apply(tt.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var tt, rt, Bt;
        const kt = this.selectedParts(),
          St = null === kt ? null : (0, VB.l)(kt),
          Nt = null !== (tt = null === (rt = this.forging) || void 0 === rt ? void 0 : rt.preview) && void 0 !== tt ? tt : null === St ? null : this.preview(St);
        return {
          enabled: this.received,
          open: this.open,
          slots: VB.h.map((tt => ({
            kind: tt,
            label: this.translate(tk[tt]),
            parts: this.partsFor(tt)
          }))),
          coalOwned: this.coal,
          preview: Nt,
          unformedSword: VB.g[null !== (Bt = this.selected.Blade) && void 0 !== Bt ? Bt : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((tt => tt > 0)),
          canForge: null !== Nt && !Nt.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(tt) {
        return {
          name: tt.displayName,
          lore: tt.lore,
          baseSword: tt.baseSword,
          enchantmentTier: tt.enchantmentTier,
          tier: Number(tt.enchantmentTier.slice(-1)),
          named: tt.named,
          stats: this.stats(tt),
          effects: tt.effects,
          coalCost: tt.coalCost,
          coalShort: null === this.forging && tt.coalCost > this.coal
        }
      }
      partsFor(tt) {
        const rt = [];
        for (const kt of VB.f) {
          var Bt;
          const St = (0, VB.p)(kt, tt),
            Nt = null !== (Bt = this.owned[St]) && void 0 !== Bt ? Bt : 0;
          Nt > 0 && rt.push({
            material: kt,
            itemName: St,
            owned: Nt,
            selected: this.selected[tt] === kt,
            placeholder: !1
          })
        }
        if (0 === rt.length) {
          const Bt = VB.f[0];
          rt.push({
            material: Bt,
            itemName: (0, VB.p)(Bt, tt),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return rt
      }
      stats(tt) {
        const rt = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${tt.powerMultiplier.toFixed(2)}`,
          better: tt.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${tt.damageMultiplier.toFixed(2)}`,
          better: tt.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/tt.cooldownMultiplier).toFixed(2)}`,
          better: tt.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${tt.knockbackMultiplier.toFixed(2)}`,
          better: tt.knockbackMultiplier > 1
        }];
        return tt.reachBonus > 0 && rt.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${tt.reachBonus.toFixed(1)}`,
          better: !0
        }), tt.damageReduction > 0 && rt.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*tt.damageReduction)}%`,
          better: !0
        }), rt
      }
      selectedParts() {
        const {
          Blade: tt,
          Guard: rt,
          Handle: Bt
        } = this.selected;
        return null === tt || null === rt || null === Bt ? null : {
          blade: tt,
          guard: rt,
          handle: Bt
        }
      }
      keepSelectionOwned(tt) {
        for (const Bt of VB.h) {
          var rt;
          const kt = this.selected[Bt];
          if (null !== kt && (null !== (rt = this.owned[(0, VB.p)(kt, Bt)]) && void 0 !== rt ? rt : 0) > 0) continue;
          if (!tt) {
            this.selected[Bt] = null;
            continue
          }
          const St = [...VB.f].reverse().find((tt => {
            var rt;
            return (null !== (rt = this.owned[(0, VB.p)(tt, Bt)]) && void 0 !== rt ? rt : 0) > 0
          }));
          this.selected[Bt] = null !== St && void 0 !== St ? St : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Bk = "skyblockSmugglerView",
      kk = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Sk extends Dt {
      constructor(tt, rt, Bt, St, Nt) {
        super(tt, Bt, St), this.translate = rt, this.requestBuy = Nt, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = tt => tt, this.onBought = null, this.buy = tt => {
          const rt = this.deals[tt];
          void 0 !== rt && !this.awaitingReply && this.open && !this.soldOut.has(tt) && this.canAfford(rt) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kt.e), this.emit(), this.requestBuy(this.day, tt))
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        if (this.received = !0, this.day = tt.smugglerDay, this.deals = tt.smugglerDeals, this.rivets = tt.smugglerRivetsOwned, this.crests = tt.smugglerCrestsOwned, this.soldOut = new Set(tt.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + tt.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = tt.smugglerBoughtSlot, null !== tt.smugglerBoughtSlot) {
          var rt, Bt;
          const kt = this.deals[tt.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === kt ? "" : this.dealName(kt),
              amount: String(null !== (rt = null === kt || void 0 === kt ? void 0 : kt.smugglerDealAmount) && void 0 !== rt ? rt : 0)
            }
          }, this.boughtCount++, null === (Bt = this.onBought) || void 0 === Bt || Bt.call(this)
        } else null !== tt.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: tt.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(tt, rt, Bt) {
        this.translate = tt, void 0 !== Bt && (this.itemName = Bt), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(tt) {
        if (null !== tt.smugglerDealUniqueName) return tt.smugglerDealUniqueName;
        const rt = kk[tt.smugglerDealItem];
        return void 0 === rt ? this.itemName(tt.smugglerDealItem) : this.translate(rt)
      }
      canAfford(tt) {
        return tt.smugglerDealRivets <= this.rivets && tt.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((tt, rt) => ({
            slot: rt,
            itemName: tt.smugglerDealItem,
            displayName: this.dealName(tt),
            enchantmentTier: tt.smugglerDealEnchantmentTier,
            amount: tt.smugglerDealAmount,
            rivets: tt.smugglerDealRivets,
            crests: tt.smugglerDealCrests,
            soldOut: this.soldOut.has(rt),
            justBought: this.boughtSlot === rt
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
    const Nk = "skyblockPassageView",
      gk = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Lk(tt, rt) {
      return tt(gk[rt])
    }

    function Yk(tt, rt, Bt, kt) {
      const St = Math.ceil((Bt - kt) / 864e5),
        Nt = Lk(tt, rt);
      return St > 1 ? tt("skyblockGame:passageNextDays", {
        phase: Nt,
        days: String(St)
      }) : tt("skyblockGame:passageNextSoon", {
        phase: Nt
      })
    }
    class Dk extends Dt {
      constructor(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(tt, Bt, kt), this.translate = rt, this.now = St, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = tt => tt, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        this.message = tt, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(tt, rt, Bt) {
        this.translate = tt, void 0 !== Bt && (this.itemName = Bt), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(tt) {
        return {
          itemName: tt.passageFish,
          displayName: this.itemName(tt.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(tt.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const tt = this.message;
        return null === tt ? {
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
          phase: tt.passagePhase,
          phaseName: Lk(this.translate, tt.passagePhase),
          visitors: tt.passageVisitors.map((tt => this.describe(tt))),
          resting: this.describe(tt.passageResting),
          nextPhase: tt.passageNextPhase,
          next: Yk(this.translate, tt.passageNextPhase, tt.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const dk = "skyblockKeepersChairView";
    class xk extends Dt {
      constructor(tt, rt, Bt, St, Nt) {
        let gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(tt, Bt, St), this.translate = rt, this.requestAim = Nt, this.now = gt, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = tt => tt, this.aim = tt => {
          !this.awaitingReply && this.open && this.atChair && tt !== this.favoured && (null === tt || this.islands.some((rt => rt.keepersChairIslandId === tt && rt.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kt.e), this.emit(), this.requestAim(tt))
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        var rt, Bt;
        this.received = !0;
        const kt = this.favoured,
          St = this.atChair;
        var Nt;
        return this.islands = tt.keepersChairIslands, this.favoured = tt.keepersChairFavoured, this.passage = null !== (rt = tt.keepersChairPassage) && void 0 !== rt ? rt : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Bt = tt.keepersChairAtChair) || void 0 === Bt || Bt, "place" === tt.keepersChairMessageKind ? (!St && this.atChair && "refused" === (null === (Nt = this.status) || void 0 === Nt ? void 0 : Nt.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== tt.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: tt.keepersChairRefusalKey,
          island: null
        } : this.favoured !== kt && (this.status = null === this.favoured ? {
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
      receivePassage(tt) {
        this.received && (this.passage = tt, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(tt, rt, Bt) {
        this.translate = tt, void 0 !== Bt && (this.itemName = Bt), this.emit()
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
      islandName(tt) {
        const rt = this.islands.find((rt => rt.keepersChairIslandId === tt));
        return void 0 === rt ? tt : this.translate(rt.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const tt = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          rt = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((tt => {
            const rt = tt.keepersChairFeaturedFish;
            return {
              id: tt.keepersChairIslandId,
              name: this.translate(tt.keepersChairIslandNameKey),
              relit: tt.keepersChairIslandRelit,
              featuredFish: null === rt ? null : {
                itemName: rt,
                displayName: this.itemName(rt)
              },
              favoured: tt.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === tt ? null : {
            tone: tt.tone,
            text: this.translate(tt.key, null === tt.island ? void 0 : {
              island: this.islandName(tt.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === rt ? null : {
            phase: rt.keepersChairPassagePhase,
            phaseName: Lk(this.translate, rt.keepersChairPassagePhase),
            nextPhase: rt.keepersChairPassageNextPhase,
            next: Yk(this.translate, rt.keepersChairPassageNextPhase, rt.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const nk = "skyblockReachLogView",
      Uk = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Mk = "Caught Fish",
      ik = [1, 2, 4];

    function Wk(tt, rt) {
      return tt.map((tt => ({
        ...tt,
        reachLogPageFish: tt.reachLogPageFish.map((tt => ({
          ...tt,
          reachLogFishFresh: rt(tt)
        })))
      })))
    }
    class fk extends Dt {
      constructor(tt, rt, Bt, St, Nt) {
        super(tt, Bt, St), this.translate = rt, this.requestOpen = Nt, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = tt => tt, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), kt.e), this.emit(), this.requestOpen()))
        }, this.selectPage = tt => {
          this.pages.some((rt => rt.reachLogIslandId === tt)) && (this.selected = tt, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        if (this.received = !0, "status" === tt.reachLogMessageKind) return !0 === tt.reachLogNews && this.markNews(), this.serverFresh = tt.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const rt = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== tt.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Wk(tt.reachLogPages, (tt => tt.reachLogFishFresh || this.heldFresh.has(tt.reachLogFishItem))), this.letGoShown = tt.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, rt) this.showPages();
          else {
            for (const tt of this.pages)
              for (const rt of tt.reachLogPageFish) rt.reachLogFishFresh && this.heldFresh.add(rt.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(tt, rt, Bt) {
        this.translate = tt, this.pageViews = null, void 0 !== Bt && (this.itemName = Bt), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Wk(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var tt, rt, Bt, kt;
        const St = this.pages.find((tt => tt.reachLogPageFish.some((tt => tt.reachLogFishFresh))));
        if (void 0 !== St) return St.reachLogIslandId;
        if (null !== this.selected && this.pages.some((tt => tt.reachLogIslandId === this.selected))) return this.selected;
        return null !== (tt = null !== (rt = null === (Bt = this.pages.filter((tt => tt.reachLogIslandAwake)).at(-1)) || void 0 === Bt ? void 0 : Bt.reachLogIslandId) && void 0 !== rt ? rt : null === (kt = this.pages[0]) || void 0 === kt ? void 0 : kt.reachLogIslandId) && void 0 !== tt ? tt : null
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
        return this.pages.map((tt => {
          var rt;
          return {
            id: tt.reachLogIslandId,
            name: this.translate(tt.reachLogIslandNameKey),
            awake: tt.reachLogIslandAwake,
            gold: tt.reachLogPageGold,
            caught: tt.reachLogPageFish.filter((tt => tt.reachLogFishCaught && !tt.reachLogFishVisitor)).length,
            total: tt.reachLogPageFish.filter((tt => !tt.reachLogFishVisitor)).length,
            fish: tt.reachLogPageFish.map((tt => {
              const rt = tt.reachLogFishBestKg;
              return {
                itemName: tt.reachLogFishItem,
                name: tt.reachLogFishCaught ? this.itemName(tt.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: tt.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / tt.reachLogFishChance))
                }),
                best: tt.reachLogFishCaught ? null === rt ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: rt.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: tt.reachLogFishMarks,
                ribbons: ik.map((rt => 0 !== (tt.reachLogFishRibbons & rt))),
                glimmer: 0 !== (8 & tt.reachLogFishRibbons),
                halo: 0 !== (32 & tt.reachLogFishRibbons),
                fresh: tt.reachLogFishFresh,
                visitor: tt.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (rt = tt.reachLogPageReturner) && void 0 !== rt ? rt : null)
          }
        }))
      }
      buildReturner(tt) {
        return null === tt ? null : {
          itemName: tt.reachLogReturnerFishItem,
          line: this.translate(tt.reachLogReturnerLineKey, {
            name: this.translate(tt.reachLogReturnerNameKey),
            trinket: this.translate(tt.reachLogReturnerTrinketKey)
          }),
          back: tt.reachLogReturnerBack
        }
      }
      receivePassagePhase(tt) {
        null !== this.passagePhase && this.passagePhase !== tt && (this.pagesCurrent = !1), this.passagePhase = tt
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Kk = "skyblockLampLightView";
    class Zk {
      constructor(tt, rt, Bt) {
        this.Fx = tt, this.translate = rt, this.requestCommand = Bt, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.nM = !1, this.getSnapshot = () => this.snapshot, this.setRelease = tt => {
          tt ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = tt => {
          this.send("buy", tt)
        }, this.socket = tt => {
          this.send("socket", null !== tt && void 0 !== tt ? tt : st)
        }, this.wearTint = tt => {
          this.send("tint", null !== tt && void 0 !== tt ? tt : st)
        }, this.setSituation = tt => {
          this.situation = tt, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        if (this.message = tt, null !== tt.lampLightShop && (this.shop = tt.lampLightShop), "open" === tt.lampLightKind && (this.refusalKey = null), "reply" === tt.lampLightKind) {
          var rt, Bt;
          const Nt = tt.lampLightReplyTag,
            gt = null !== Nt && Nt === (null === (rt = this.pendingOff) || void 0 === rt ? void 0 : rt.tag);
          var kt, St;
          if (gt ? this.settleOff() : null !== Nt && Nt === (null === (Bt = this.pending) || void 0 === Bt ? void 0 : Bt.tag) && this.settleReply(), this.refusalKey = tt.lampLightRefusalKey, null !== tt.lampLightBought && !gt) this.sparkle = {
            id: tt.lampLightBought,
            count: (null !== (kt = null === (St = this.sparkle) || void 0 === St ? void 0 : St.count) && void 0 !== kt ? kt : 0) + 1
          }
        }
        tt.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === tt.lampLightKind && (this.lastGained = tt.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(tt) {
        tt !== this.atChair && (this.atChair = tt, tt && (this.refusalKey = null), this.emit())
      }
      setTranslator(tt, rt) {
        this.translate = tt, this.locale = null !== rt && void 0 !== rt ? rt : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.nM = !0
      }
      send(tt, rt) {
        var Bt;
        null === this.pending && "ready" === (null === (Bt = this.message) || void 0 === Bt ? void 0 : Bt.lampLightStatus) && this.atChair && (this.pending = this.request(tt, rt, (() => {
          this.pending = null
        })), this.emit())
      }
      request(tt, rt, Bt) {
        const St = ++this.lastTag,
          Nt = setTimeout((() => {
            Bt(), this.emit()
          }), kt.e);
        return this.requestCommand({
          lampLightVerb: tt,
          lampLightChoice: rt,
          lampLightCommandTag: St
        }), {
          tag: St,
          timeout: Nt
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.nM || (this.snapshot = this.buildSnapshot(), this.Fx(this.snapshot))
      }
      formatLight(tt) {
        return Math.floor(tt).toLocaleString(this.locale)
      }
      formatPercent(tt) {
        const rt = 100 * tt;
        return rt >= 10 ? Math.round(rt).toLocaleString(this.locale) : rt.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(tt, rt) {
        if ("bite" === tt) return this.translate("skyblockGame:lampLightBite", {
          seconds: (rt.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === tt) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(rt.lampLightRareChance)
        });
        if ("notice" === tt) return null === rt.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(rt.lampLightNoticeChance)
        });
        const Bt = "meter" === tt ? rt.lampLightMeterCatches : rt.lampLightBloomCatches;
        return null === Bt ? null : this.translate("meter" === tt ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Bt))
        })
      }
      oddsLines(tt, rt) {
        const Bt = (tt, rt) => {
            var Bt;
            return null !== (Bt = {
              bite: rt.lampLightBiteMs,
              rare: rt.lampLightRareChance,
              meter: rt.lampLightMeterCatches,
              bloom: rt.lampLightBloomCatches,
              notice: rt.lampLightNoticeChance
            } [tt]) && void 0 !== Bt ? Bt : 0
          },
          kt = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          St = [];
        for (const Nt of ["bite", "rare", "meter", "bloom", "notice"]) {
          const gt = this.formatOdds(Nt, tt),
            Lt = this.formatOdds(Nt, rt);
          if (null === gt || null === Lt || "bite" !== Nt && "rare" !== Nt && gt === Lt) continue;
          const Yt = Bt(Nt, rt) - Bt(Nt, tt),
            Dt = kt[Nt] ? Yt < 0 : Yt > 0;
          St.push({
            label: Nt,
            before: gt,
            after: Lt,
            tone: gt === Lt ? "same" : Dt ? "better" : "worse"
          })
        }
        return St
      }
      charmView(tt, rt, Bt) {
        const kt = tt.lampLightCharmId.charAt(0).toUpperCase() + tt.lampLightCharmId.slice(1),
          St = "bloom" === this.situation;
        return {
          id: tt.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${kt}`),
          effect: this.translate(`skyblockGame:lampLightCharm${kt}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(tt.lampLightCharmCost)
          }),
          owned: tt.lampLightCharmOwned,
          affordable: Bt >= tt.lampLightCharmCost,
          socketed: rt.lampLightSocketed === tt.lampLightCharmId,
          lines: this.oddsLines(St ? rt.lampLightBareBloom : rt.lampLightBareOpen, St ? tt.lampLightCharmBloom : tt.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var tt, rt, Bt, kt;
        const St = this.message,
          Nt = "ready" === (null === St || void 0 === St ? void 0 : St.lampLightStatus) ? this.shop : null,
          gt = null !== (tt = null === St || void 0 === St ? void 0 : St.lampLightBalance) && void 0 !== tt ? tt : 0,
          Lt = this.atChair,
          Yt = "loading" === (null === St || void 0 === St ? void 0 : St.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === St || void 0 === St ? void 0 : St.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Dt = "ready" !== (null === St || void 0 === St ? void 0 : St.lampLightStatus) || Lt ? null !== (rt = this.refusalKey) && void 0 !== rt ? rt : Yt : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== St && "locked" !== St.lampLightStatus,
          status: null !== (Bt = null === St || void 0 === St ? void 0 : St.lampLightStatus) && void 0 !== Bt ? Bt : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(gt)
          }),
          releasing: null !== (kt = null === St || void 0 === St ? void 0 : St.lampLightReleasing) && void 0 !== kt && kt,
          gained: null === St || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === St || void 0 === St ? void 0 : St.lampLightStatus) && Lt && null === this.pending,
          situation: this.situation,
          shop: null === Nt ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Nt.lampLightOddsRod,
              island: this.translate(Nt.lampLightIslandNameKey)
            }),
            heldRod: null !== Nt.lampLightHeldRod,
            charms: Nt.lampLightCharms.map((tt => this.charmView(tt, Nt, gt))),
            tints: Nt.lampLightTints.map((tt => {
              const rt = tt.lampLightTintId,
                [Bt, kt, St] = tt.lampLightTintColour;
              return {
                id: rt,
                name: this.translate(`skyblockGame:lampLightTint${rt.charAt(0).toUpperCase()}${rt.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(tt.lampLightTintCost)
                }),
                owned: tt.lampLightTintOwned,
                affordable: gt >= tt.lampLightTintCost,
                wearing: Nt.lampLightTint === rt,
                colour: `rgb(${Bt}, ${kt}, ${St})`
              }
            })),
            wearingIslandColours: null === Nt.lampLightTint
          },
          notice: null === Dt ? null : this.translate(Dt),
          sparkle: this.sparkle
        }
      }
    }
    const Xk = "skyblockMagmawardView";
    class Qk {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Fx = tt, this.now = rt, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = qt.map((() => 0)), this.wornAt = qt.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      rn(tt) {
        var rt, Bt;
        const kt = qt.map(((rt, Bt) => !0 === tt.magmawardPiecesWorn[Bt]));
        if (!kt.includes(!0)) return this.snapshot = null, void this.Fx(null);
        const St = this.now(),
          Nt = this.snapshot;
        null === Nt && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const gt = tt.magmawardFuelCarried,
          Lt = !kt.includes(!1);
        let Yt = null !== (rt = null === Nt || void 0 === Nt ? void 0 : Nt.pulse) && void 0 !== rt ? rt : null,
          Dt = null !== (Bt = null === Nt || void 0 === Nt ? void 0 : Nt.flare) && void 0 !== Bt ? Bt : null;
        tt.magmawardFuelBurned ? (Yt = "burn", Dt = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = St, this.flareAt = St) : null !== Nt && gt > Nt.fuel && (Yt = "gain", this.pulseToken++, this.pulseAt = St), Lt && null !== Nt && !Nt.fullSet && (Dt = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = St, this.setLitAt = St);
        const dt = qt.map(((tt, rt) => (kt[rt] && null !== Nt && !Nt.pieces[rt].worn && (this.wornTokens[rt]++, this.wornAt[rt] = St), {
          itemName: tt,
          worn: kt[rt],
          wornToken: this.wornTokens[rt],
          justWorn: kt[rt] && this.isPlaying(this.wornAt[rt], St)
        })));
        this.snapshot = {
          pieces: dt,
          wornCount: kt.filter(Boolean).length,
          fullSet: Lt,
          fuel: gt,
          fuelState: gt <= 0 ? "empty" : gt <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, St) ? Yt : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, St) ? Dt : null,
          flareToken: this.flareToken,
          setLit: Lt && this.isPlaying(this.setLitAt, St),
          setLitToken: this.setLitToken
        }, this.Fx(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Fx(null)
      }
      isPlaying(tt, rt) {
        return rt - tt < 1200
      }
    }
    const wk = "skyblockGlowtideView";
    class hk {
      constructor(tt) {
        this.Fx = tt, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = tt => {
          this.arrow = tt, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      rn(tt) {
        this.bloom = tt.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Fx(null))
      }
      afterRender(tt, rt) {
        const Bt = this.bloom;
        if (null === Bt || null === tt) return;
        const kt = Bt.glowtideBloomX - tt[0],
          St = Bt.glowtideBloomZ - tt[2],
          Nt = Math.hypot(kt, St),
          gt = this.snapshot,
          Lt = null !== gt && void 0 !== gt && gt.inRange ? 1 : 0,
          Yt = Nt <= 12.5 + Lt && tt[1] - Bt.glowtideBloomY <= 10 + Lt;
        !Yt || null !== gt && void 0 !== gt && gt.inRange || this.inRangeToken++;
        const Dt = {
          colour: Bt.glowtideBloomColour,
          inRange: Yt,
          distance: Math.round(Nt),
          inRangeToken: this.inRangeToken
        };
        (null === gt || Dt.colour !== gt.colour || Dt.inRange !== gt.inRange || !Yt && Dt.distance !== gt.distance) && (this.snapshot = Dt, this.Fx(Dt));
        const dt = nt.c.computeShortestRotation(rt, (0, nt.ob)([kt, 0, St]));
        null === this.arrow || Math.abs(dt - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${dt}rad)`, this.arrowTurn = dt)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Fx(null)
      }
    }
    const Ok = "skyblockGlowMeterView";
    class jk {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Fx = tt, this.now = rt, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      rn(tt) {
        const rt = this.now(),
          {
            glowMeterFill: Bt,
            glowMeterCapacity: kt
          } = tt,
          St = Bt >= kt,
          Nt = this.snapshot;
        null !== Nt && (St && !Nt.full && (this.fullToken++, this.fullAt = rt), Nt.full && !St ? (this.burstToken++, this.burstAt = rt) : Bt > Nt.fill && (this.gainToken++, this.gainAt = rt)), this.snapshot = {
          fill: Bt,
          capacity: kt,
          ratio: Math.min(1, Math.max(0, Bt / kt)),
          full: St,
          rares: tt.glowMeterRares,
          ready: St && this.isPlaying(this.fullAt, rt),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, rt),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, rt),
          gainToken: this.gainToken
        }, this.Fx(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Fx(null)
      }
      isPlaying(tt, rt) {
        return rt - tt < 2e3
      }
    }
    const Pk = "skyblockHushWaitView";
    class ck {
      constructor(tt) {
        this.Fx = tt, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      rn(tt) {
        let {
          hushWaitMs: rt,
          hushWaitTotalMs: Bt,
          hushWaitLines: kt
        } = tt;
        if (this.clearTimers(), this.token++, 0 === kt.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (rt <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: kt[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const St = Math.max(null !== Bt && void 0 !== Bt ? Bt : rt, rt),
          Nt = St - rt,
          gt = tt => St * tt / kt.length,
          Lt = tt => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: St,
              elapsedMs: Nt,
              line: kt[tt],
              lineIndex: tt
            })
          };
        let Yt = 0;
        for (; Yt + 1 < kt.length && gt(Yt + 1) <= Nt;) Yt++;
        Lt(Yt);
        for (let Dt = Yt + 1; Dt < kt.length; Dt++) this.later(gt(Dt) - Nt, (() => {
          Lt(Dt)
        }));
        this.later(rt, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(tt) {
        this.snapshot = tt, this.Fx(tt)
      }
      later(tt, rt) {
        this.timers.push(setTimeout(rt, tt))
      }
      clearTimers() {
        for (const tt of this.timers) clearTimeout(tt);
        this.timers = []
      }
    }
    const bk = "skyblockTideChartsView",
      mk = 36e5,
      yk = 864e5;

    function Fk(tt, rt, Bt) {
      const [kt, St, Nt, gt] = tt.tideChartArea, Lt = Math.floor(rt), Yt = Math.floor(Bt);
      return Lt >= kt && Lt <= Nt && Yt >= St && Yt <= gt
    }

    function pk(tt, rt, Bt) {
      const [kt, St, Nt, gt] = tt.tideChartWater;
      return function(tt, rt, Bt, kt, St, Nt) {
        const gt = 4 - zt(Math.floor(St) - (tt - Bt), Bt);
        return 5 * zt(Math.floor(Nt) - (rt - kt), kt) + gt
      }(kt, St, Nt, gt, rt, Bt)
    }

    function ak(tt, rt, Bt) {
      const kt = tt.tideCharts;
      for (let St = 0; St < kt.length; St++)
        if (Fk(kt[St], rt, Bt)) return kt[St];
      return null
    }

    function sk(tt, rt, Bt) {
      const kt = Math.max(0, rt - Bt);
      return kt > yk ? tt("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(kt / yk))
      }) : kt > mk ? tt("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(kt / mk))
      }) : tt("skyblockGame:tideChartsTurnSoon")
    }
    class Ck extends Dt {
      constructor(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(tt, Bt, kt), this.translate = rt, this.now = St, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.iM = tt => {
          this.picked = tt, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        const rt = this.message;
        if (null !== rt)
          for (const kt of tt.tideCharts) {
            var Bt;
            const tt = rt.tideCharts.find((tt => tt.tideChartIsland === kt.tideChartIsland)),
              St = kt.tideChartLit & ~(null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.tideChartLit) && void 0 !== Bt ? Bt : 0);
            void 0 !== tt && 0 !== St && (this.pulse = {
              island: kt.tideChartIsland,
              cells: St,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = tt, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(tt, rt) {
        var Bt;
        const kt = null === this.message || Number.isNaN(tt) ? null : ak(this.message, tt, rt),
          St = null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.tideChartIsland) && void 0 !== Bt ? Bt : null,
          Nt = null === kt ? -1 : function(tt, rt, Bt) {
            const [kt, St, Nt, gt] = tt.tideChartWater;
            return function(tt, rt, Bt, kt, St, Nt, gt) {
              return ((St - tt) / (Bt + gt)) ** 2 + ((Nt - rt) / (kt + gt)) ** 2 <= 1
            }(kt, St, Nt, gt, rt, Bt, 2) ? pk(tt, rt, Bt) : -1
          }(kt, tt, rt);
        return (St !== this.hereIsland || Nt !== this.hereCell) && (this.hereIsland = St, this.hereCell = Nt, null !== St && (this.lastIsland = St), !0)
      }
      afterRender(tt) {
        if (null === this.message) return;
        this.lastX = null === tt ? Number.NaN : tt[0], this.lastZ = null === tt ? Number.NaN : tt[2];
        const rt = this.locate(this.lastX, this.lastZ),
          Bt = this.expirePulses();
        (rt || Bt || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const tt = this.now();
        return !(!this.open || tt - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = tt, sk(this.translate, this.message.tideChartTurnsInMs, tt - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(tt, rt) {
        const Bt = null === this.message ? null : ak(this.message, tt, rt);
        if (null === Bt) return;
        const kt = pk(Bt, tt, rt);
        0 === (Bt.tideChartPreBlank & 1 << kt) && (this.cast = {
          island: Bt.tideChartIsland,
          cell: kt,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const tt = this.now();
        let rt = !1;
        return 0 !== this.pulse.cells && tt - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, rt = !0), null !== this.cast && tt - this.cast.atMs >= 1500 && (this.cast = null, rt = !0), rt
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(tt, rt) {
        var Bt;
        return null !== (Bt = tt.tideCharts.find((tt => tt.tideChartIsland === rt))) && void 0 !== Bt ? Bt : null
      }
      describe(tt) {
        var rt, Bt, kt;
        const St = tt.tideChartIsland,
          Nt = [];
        for (let Ut = 0; Ut < 25; Ut++) {
          const rt = 1 << Ut;
          0 !== (tt.tideChartLit & rt) ? Nt.push("lit") : 0 !== (tt.tideChartClear & rt) ? Nt.push("clear") : 0 !== (tt.tideChartPreBlank & rt) ? Nt.push("shore") : Nt.push("water")
        }
        const gt = function(tt) {
            let rt = 0;
            for (let Bt = tt >>> 0; 0 !== Bt; Bt &= Bt - 1) rt++;
            return rt
          }(tt.tideChartLit),
          Lt = tt.tideChartInkCount,
          Yt = this.translate(tt.tideChartIslandNameKey),
          Dt = this.translate("skyblockGame:tideChartsLit", {
            lit: String(gt),
            ink: String(Lt)
          }),
          dt = null === tt.tideChartPictureNameKey ? null : this.translate(tt.tideChartPictureNameKey),
          xt = this.hereIsland === St && -1 !== this.hereCell ? this.hereCell : null,
          nt = [`${Yt}: ${Dt}.`];
        if (null !== dt && nt.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: dt
          })), null !== xt) {
          const tt = Math.floor(xt / 5) + 1,
            rt = xt % 5 + 1;
          nt.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(tt),
            column: String(rt)
          }))
        }
        return {
          island: St,
          islandName: Yt,
          cells: Nt,
          hereCell: xt,
          lit: gt,
          ink: Lt,
          litText: Dt,
          pictureName: dt,
          gridLabel: nt.join(" "),
          pulseCells: this.pulse.island === St ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (rt = this.cast) || void 0 === rt ? void 0 : rt.island) === St ? this.cast.cell : null,
          castToken: null !== (Bt = null === (kt = this.cast) || void 0 === kt ? void 0 : kt.token) && void 0 !== Bt ? Bt : 0
        }
      }
      buildSnapshot() {
        var tt, rt, Bt;
        const kt = this.message;
        if (null === kt || 0 === kt.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const St = this.findChart(kt, this.hereIsland),
          Nt = null !== (tt = null !== (rt = null !== (Bt = this.findChart(kt, this.open ? this.picked : null)) && void 0 !== Bt ? Bt : St) && void 0 !== rt ? rt : this.findChart(kt, this.lastIsland)) && void 0 !== tt ? tt : kt.tideCharts[0],
          gt = null === St ? null : this.describe(St);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: gt,
          card: Nt === St ? gt : this.describe(Nt),
          turnsText: sk(this.translate, kt.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(kt.tideChartBookCount)
          }),
          tabs: kt.tideCharts.map((tt => ({
            island: tt.tideChartIsland,
            name: this.translate(tt.tideChartIslandNameKey),
            selected: tt.tideChartIsland === Nt.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Vk = "skyblockRegularsView",
      Tk = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      uk = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Jk(tt, rt) {
      return "given" === tt ? rt.given : "owed" === tt ? rt.owed : rt.goal
    }
    class Ak extends Dt {
      constructor(tt, rt, Bt, kt) {
        super(tt, Bt, kt), this.translate = rt, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = tt => tt, this.openIsland = tt => {
          this.selected = tt, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = tt => {
          this.selected = tt, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        this.message = tt, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const tt = this.openedFromReachLog;
        return this.openedFromReachLog = !1, tt
      }
      setTranslator(tt, rt, Bt) {
        this.translate = tt, void 0 !== Bt && (this.itemName = Bt), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(tt, rt, Bt) {
        return {
          text: this.translate(Jk(tt, rt), Bt),
          given: "given" === tt
        }
      }
      describeRegular(tt, rt) {
        const Bt = this.translate,
          kt = null !== tt.regularKg,
          St = tt.regularMeetings,
          Nt = kt ? 0 === St ? Bt("skyblockGame:regularsNotMet") : 1 === St ? Bt("skyblockGame:regularsMeetingsOne") : Bt("skyblockGame:regularsMeetings", {
            count: St
          }) : "";
        return {
          id: tt.regularId,
          name: Bt(tt.regularNameKey),
          line: Bt(tt.regularLineKey),
          itemName: tt.regularFishItem,
          fishName: this.itemName(tt.regularFishItem),
          tagged: kt,
          size: null === tt.regularKg ? Bt("skyblockGame:regularsNotTagged") : Bt("skyblockGame:regularsSize", {
            kg: tt.regularKg.toFixed(1)
          }),
          meetings: Nt,
          chance: Bt("skyblockGame:regularsChance", {
            count: tt.regularOneInCasts
          }),
          resting: tt.regularRestingToday,
          gifts: [{
            text: Bt("skyblockGame:regularsGiftFlare"),
            given: St >= 3
          }, this.describeGift(tt.regularTintGift, Tk, {
            tint: Bt(tt.regularTintNameKey)
          })],
          history: [...tt.regularHistory].reverse().map((tt => {
            const kt = tt.regularMeetingKg.toFixed(1),
              St = rt - tt.regularMeetingDay;
            return St <= 0 ? Bt("skyblockGame:regularsToday", {
              kg: kt
            }) : Bt("skyblockGame:regularsDaysAgo", {
              days: St,
              kg: kt
            })
          }))
        }
      }
      describeIsland(tt, rt) {
        return {
          id: tt.regularsIslandId,
          name: this.translate(tt.regularsIslandNameKey),
          charm: this.describeGift(tt.regularsCharmGift, uk, {
            charm: this.translate(tt.regularsCharmNameKey)
          }),
          regulars: tt.regularsList.map((tt => this.describeRegular(tt, rt)))
        }
      }
      buildSnapshot() {
        var tt, rt, Bt, kt;
        const St = this.message;
        if (null === St) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Nt = St.regularsIslands.map((tt => this.describeIsland(tt, St.regularsToday))),
          gt = null !== (tt = null !== (rt = null === (Bt = Nt.find((tt => tt.id === this.selected))) || void 0 === Bt ? void 0 : Bt.id) && void 0 !== rt ? rt : null === (kt = Nt[0]) || void 0 === kt ? void 0 : kt.id) && void 0 !== tt ? tt : "";
        return {
          enabled: !0,
          open: this.open,
          selected: gt,
          islands: Nt
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const qk = "skyblockHiddenWatersView";
    class zk {
      constructor(tt) {
        this.Fx = tt, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      rn(tt) {
        this.snapshot = function(tt) {
          const [rt, Bt] = tt.hiddenWatersMapSize, kt = (tt, kt) => ({
            left: 1 - tt / rt,
            top: kt / Bt
          }), St = new Map;
          for (const [gt, Lt] of tt.hiddenWatersGlimpses) {
            var Nt;
            const tt = null !== (Nt = St.get(gt)) && void 0 !== Nt ? Nt : [];
            tt.push(Lt), St.set(gt, tt)
          }
          return {
            found: tt.hiddenWatersFound,
            total: tt.hiddenWatersTotal,
            aspect: Bt / rt,
            pins: tt.hiddenWatersPins.map((tt => {
              let [rt, Bt] = tt;
              return kt(rt, Bt)
            })),
            islands: tt.hiddenWatersIslands.map((tt => {
              let [St, Nt, gt, Lt] = tt;
              const {
                left: Yt,
                top: Dt
              } = kt(gt + 1, Nt);
              return {
                left: Yt,
                top: Dt,
                width: (gt + 1 - St) / rt,
                height: (Lt + 1 - Nt) / Bt
              }
            })),
            glimpses: St
          }
        }(tt), this.Fx(this.snapshot)
      }
    }
    const lk = "skyblockDialogueView";
    class ek extends Dt {
      constructor(tt, rt, Bt, kt, St) {
        super(tt, Bt, kt), this.translate = rt, this.requestDialogue = St, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = tt => {
          this.selection = {
            kind: "quest",
            questId: tt
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = tt => {
          this.selection = {
            kind: "character",
            npcId: tt
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      rn(tt) {
        this.received = !0, this.scripts = tt.questDialogueScripts, this.speakers = new Map(tt.questDialogueSpeakers.map((tt => [tt.dialogueSpeakerId, tt]))), this.emit()
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var tt;
        const rt = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...rt,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Bt = this.selection;
        if ("quest" === Bt.kind) {
          const tt = this.scripts.find((tt => tt.dialogueQuestId === Bt.questId));
          return {
            ...rt,
            characters: [],
            questFocus: Bt.questId,
            conversations: tt ? [this.conversation(tt)] : []
          }
        }
        const kt = [];
        for (let Nt = this.scripts.length - 1; Nt >= 0; Nt--) {
          const tt = this.scripts[Nt].dialogueLines;
          for (let rt = tt.length - 1; rt >= 0; rt--) kt.includes(tt[rt].dialogueSpeakerId) || kt.push(tt[rt].dialogueSpeakerId)
        }
        const St = null !== Bt.npcId && kt.includes(Bt.npcId) ? Bt.npcId : null !== (tt = kt[0]) && void 0 !== tt ? tt : null;
        return {
          ...rt,
          characters: kt.map((tt => {
            var rt, Bt;
            return {
              id: tt,
              styling: null !== (rt = null === (Bt = this.speakers.get(tt)) || void 0 === Bt ? void 0 : Bt.dialogueSpeakerStyling) && void 0 !== rt ? rt : tt,
              selected: tt === St
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((tt => tt.dialogueLines.some((tt => tt.dialogueSpeakerId === St)))).map((tt => this.conversation(tt))).reverse()
        }
      }
      conversation(tt) {
        let rt = null;
        return {
          questId: tt.dialogueQuestId,
          questName: this.translate(tt.dialogueQuestNameKey),
          completed: tt.dialogueQuestCompleted,
          lines: tt.dialogueLines.map(((tt, Bt) => {
            var kt;
            const St = tt.dialogueSpeakerId === rt || null === (kt = this.speakers.get(tt.dialogueSpeakerId)) || void 0 === kt ? void 0 : kt.dialogueSpeakerStyling;
            return rt = tt.dialogueSpeakerId, {
              key: Bt,
              display: {
                line: {
                  translationKey: tt.dialogueLineKey,
                  params: this.params(tt.dialogueLineParams)
                },
                speakerName: St,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(tt) {
        if (void 0 !== tt) return Object.fromEntries(Object.entries(tt).map((tt => {
          let [rt, Bt] = tt;
          return [rt, "string" === typeof Bt ? Bt : this.translate(Bt.translationKey)]
        })))
      }
    }
    var Hk = Bt(455),
      vk = Bt(1525),
      Ik = Bt(112);
    const Gk = "skyblockAutographsView";

    function Rk(tt) {
      const rt = Hk.i[tt];
      return {
        label: rt.chatTag.map((tt => tt.str)).join(""),
        icon: rt.icon,
        colour: rt.mainRGB
      }
    }
    class Ek extends Dt {
      constructor(tt) {
        let rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = rt, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      rn(tt) {
        this.signatures = tt.autographSignatures, tt.autographOpen ? this.show() : this.emit()
      }
      setTranslator(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = rt, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var tt;
        const rt = null !== (tt = this.signatures) && void 0 !== tt ? tt : [],
          Bt = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          kt = [...rt].sort(((tt, rt) => Number(null !== rt.autographRank) - Number(null !== tt.autographRank) || rt.autographSignedAtMs - tt.autographSignedAtMs)).map((tt => ({
            key: `${tt.autographSignedAtMs}|${tt.autographSignerName}`,
            name: (0, vk.c)(tt.autographSignerName, !Ik.featureFlags.canSeeRealPlayerNames),
            rank: null === tt.autographRank ? null : Rk(tt.autographRank),
            signedOn: Bt.format(tt.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: kt,
          total: kt.length,
          rankTotal: kt.filter((tt => null !== tt.rank)).length
        }
      }
    }
    const tS = "skyblockHudView",
      rS = () => {},
      BS = {
        getItem: () => null,
        setItem: rS,
        removeItem: rS
      };
    class kS {
      constructor(tt) {
        let {
          translate: rt,
          translateWithIcons: Bt,
          setMenuOpen: kt = rS,
          dismissMenu: St = () => {
            kt(!1)
          },
          publishSkills: Nt = rS,
          publishQuests: gt = rS,
          publishQuestNotification: Lt = rS,
          publishDungeons: Yt = rS,
          publishCollections: Dt = rS,
          publishMap: dt = rS,
          publishHud: nt = rS,
          publishPortalTransit: Ut = rS,
          publishDailyReward: Mt = rS,
          publishMailbox: it = rS,
          publishQuestGraph: Wt = rS,
          publishForge: ft = rS,
          publishSmuggler: Kt = rS,
          publishKeepersChair: Zt = rS,
          publishReachLog: Xt = rS,
          publishLampLight: Qt = rS,
          publishMagmaward: ht = rS,
          publishGlowtide: Ot = rS,
          publishGlowMeter: jt = rS,
          publishHushWait: Pt = rS,
          publishPassage: ct = rS,
          publishTideCharts: bt = rS,
          publishRegulars: mt = rS,
          publishHiddenWaters: yt = rS,
          publishDialogue: Ft = rS,
          publishAutographs: pt = rS,
          isLoadingScreenUp: st = () => !1,
          onDailyRewardCoinLanded: Ct = rS,
          onDailyRewardStarted: Vt = rS,
          onDailyRewardFinished: Tt = rS,
          onDailyRewardItemLanded: ut = rS,
          onMailboxStarted: Jt = rS,
          journeyStorage: At = BS,
          requestTracking: qt = rS,
          requestTravel: zt = rS,
          requestDungeonEnter: lt = rS,
          requestQuestJump: ot = rS,
          requestQuestArrive: et = rS,
          requestForge: Ht = rS,
          requestSmuggle: vt = rS,
          requestKeepersChairAim: It = rS,
          requestReachLogOpen: Gt = rS,
          requestLampLight: Rt = rS,
          requestDialogue: Et = rS
        } = tt;
        this.navigation = void 0, this.map = void 0, this.compass = new wt, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = tt => tt, this.close = () => {
          for (const tt of this.panels) tt.close()
        }, this.setMenuOpen = kt, this.publishHud = nt, this.portalTransit = new hB(Ut, At), this.magmaward = new Qk(ht), this.glowtide = new hk(Ot), this.glowMeter = new jk(jt), this.hushWait = new ck(Pt), this.dailyReward = new PB(Mt, (() => st() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (tt => {
          this.quests.setNotificationsHeld(tt)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Ct, Vt, Tt, ut);
        const tr = tt => {
          this.panels.some((tt => tt.isOpen())) || (tt ? St() : this.setMenuOpen(!1))
        };
        this.skills = new lr(Nt, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), rt, void 0, void 0, tr), this.quests = new Ir(gt, qt, rt, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, tr, Lt), this.dungeons = new Er(Yt, rt, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, tr, lt), this.collections = new XB(Dt, rt, (() => {
          this.beforePanelOpen(this.collections)
        }), tr), this.map = new xt(dt, zt, rt, (() => {
          this.beforePanelOpen(this.map)
        }), tr), this.questGraph = new CB(Wt, rt, (() => {
          this.beforePanelOpen(this.questGraph)
        }), tr, ot, et, At), this.forge = new rk(ft, rt, (() => {
          this.beforePanelOpen(this.forge)
        }), tr, Ht), this.smuggler = new Sk(Kt, rt, (() => {
          this.beforePanelOpen(this.smuggler)
        }), tr, vt), this.lampLight = new Zk(Qt, rt, Rt), this.keepersChair = new xk(Zt, rt, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (tt => {
          this.lampLight.onChairClosed(), tr(tt)
        }), It), this.reachLog = new fk(Xt, rt, (() => {
          this.beforePanelOpen(this.reachLog)
        }), tr, Gt), this.passage = new Dk(ct, rt, (() => {
          this.beforePanelOpen(this.passage)
        }), tr), this.tideCharts = new Ck(bt, rt, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), tr), this.regulars = new Ak(mt, rt, (() => {
          this.beforePanelOpen(this.regulars)
        }), (tt => {
          this.regulars.takeReturnToReachLog() && !tt && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), tr(tt)
        })), this.hiddenWaters = new zk(yt), this.dialogue = new ek(Ft, rt, (() => {
          this.beforePanelOpen(this.dialogue)
        }), tr, Et), this.autographs = new Ek(pt, (() => {
          this.beforePanelOpen(this.autographs)
        }), tr), this.mailbox = new yB(it, (() => st() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Jt), this.quests.translateWithIcons = null !== Bt && void 0 !== Bt ? Bt : null, this.skills.onLevelUp = tt => {
          this.quests.notify(tt)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new qr(this.map, this.quests, this.compass, rt)
      }
      getHudSnapshot() {
        const tt = this.hudSnapshot,
          rt = this.dailyReward.getHeldCoins();
        return null === tt || rt <= 0 || !("hudPurseCoins" in tt) ? tt : {
          ...tt,
          hudPurseCoins: Math.max(0, tt.hudPurseCoins - rt)
        }
      }
      receiveHud(tt) {
        this.hudSnapshot = tt, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(tt) {
        this.setMenuOpen(!0);
        const rt = tt === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = tt;
        for (const Bt of this.panels) Bt === tt || rt && Bt === this.reachLog || Bt.close();
        this.openingPanel = null
      }
      setTranslator(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rt => this.resolveItemName(rt, tt);
        this.quests.translateWithIcons = null !== Bt && void 0 !== Bt ? Bt : null, this.navigation.setTranslator(tt, rt), this.lampLight.setTranslator(tt, rt), this.mailbox.setItemName(kt);
        for (const St of this.panels) St.setTranslator(tt, rt, kt)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const tt of this.panels) tt.dispose()
      }
    }
    var SS = Bt(1313),
      NS = Bt.n(SS),
      gS = Bt(13),
      LS = Bt(42447),
      YS = Bt(6548),
      DS = Bt(2755),
      dS = Bt(2532),
      xS = Bt(10212),
      nS = Bt(1452),
      US = Bt(1895),
      MS = Bt(1338);

    function iS(tt) {
      let {
        controller: rt,
        minimap: Bt,
        children: kt
      } = tt;
      const St = (0, US.g)(tS, rt.getHudSnapshot()),
        [Nt, gt] = (0, Ot.useState)(rt.skills.getSnapshot().overallLevel);
      (0, US.e)(zr, (tt => {
        gt(tt.overallLevel)
      }));
      const Lt = (0, Ot.useRef)(null);
      (0, US.e)(jB, (tt => {
        ! function(tt, rt) {
          if (null === tt || "function" !== typeof tt.animate) return;
          const Bt = rt ? 1.35 : 1.15;
          tt.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Bt})`
          }, {
            transform: "scale(1)"
          }], {
            duration: rt ? 320 : 160,
            easing: "ease-out"
          }), tt.classList.toggle("Receiving", !rt), rt && (tt.classList.remove("Shine"), tt.offsetWidth, tt.classList.add("Shine"))
        }(Lt.current, tt)
      }));
      const {
        t: Yt
      } = (0, nS.B)(), {
        isTouchScreen: Dt
      } = (0, gS.j)(["isTouchScreen"]), [dt, xt] = (0, Ot.useState)(null);
      return (0, YS.r)(dt, ".SkyblockRightHud"), null !== St || Bt ? (0, MS.jsx)(LS.i, {
        placement: "topRight",
        children: (0, MS.jsxs)("div", {
          className: NS()("SkyblockRightHud", {
            TouchScreen: Dt
          }),
          children: [Bt, null !== St && (0, MS.jsxs)("div", {
            ref: xt,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in St ? (0, MS.jsx)("div", {
              className: "SkyblockHudHelp",
              children: St.hudHelpText
            }) : (0, MS.jsxs)(MS.Fragment, {
              children: [(0, MS.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, MS.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, MS.jsx)("strong", {
                    style: {
                      color: nt.w.cyanUiText
                    },
                    children: Yt(St.hudZoneNameKey)
                  }), null !== Nt && (0, MS.jsx)("span", {
                    style: {
                      color: nt.w.goldUiText
                    },
                    children: Yt("skyblockGame:level", {
                      level: (0, xS.f)(Nt)
                    })
                  })]
                }), (0, MS.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Lt,
                  children: [(0, MS.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, MS.jsx)(DS.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, xS.f)(St.hudPurseCoins)]
                })]
              }), St.hudClockText.length > 0 && (0, MS.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, MS.jsx)(dS.c, {
                  text: St.hudClockText
                })
              })]
            }), kt, "hudZoneNameKey" in St && (0, MS.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var WS = Bt(65635);

    function fS(tt) {
      let {
        controller: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)();
      return (0, MS.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: rt.display.mountPlayer,
        title: Bt("skyblockGame:mapYouAreHere"),
        children: (0, MS.jsx)(WS.b, {
          icon: "player"
        })
      })
    }
    const KS = Bt(65849),
      ZS = Object.fromEntries(KS.keys().map((tt => [tt.replace(/^\.\/(.*)\.png$/, "$1"), KS(tt)])));

    function XS(tt, rt) {
      var Bt;
      return null !== (Bt = ZS[tt]) && void 0 !== Bt ? Bt : ZS[rt]
    }

    function QS(tt) {
      let {
        imageKey: rt,
        fallbackImageKey: Bt,
        geometryKey: kt,
        alt: St,
        className: Nt
      } = tt;
      const [gt, Lt] = (0, Ot.useState)((() => function(tt, rt) {
        return [{
          id: 0,
          imageKey: tt,
          geometryKey: rt,
          phase: "shown"
        }]
      }(rt, kt))), Yt = function(tt, rt, Bt) {
        const kt = tt[tt.length - 1];
        if (kt.imageKey === rt && kt.geometryKey === Bt) return tt;
        const St = {
          id: kt.id + 1,
          imageKey: rt,
          geometryKey: Bt,
          phase: "entering"
        };
        return kt.geometryKey === Bt ? [{
          ...kt,
          phase: "leaving"
        }, St] : [St]
      }(gt, rt, kt);
      return Yt !== gt && Lt(Yt), (0, MS.jsx)(MS.Fragment, {
        children: Yt.map((tt => (0, MS.jsx)("img", {
          className: NS()("SkyblockMapTerrainImage", Nt, {
            Entering: "entering" === tt.phase,
            Leaving: "leaving" === tt.phase
          }),
          src: XS(tt.imageKey, Bt),
          alt: "leaving" === tt.phase ? "" : St,
          onAnimationEnd: () => {
            Lt((rt => function(tt, rt) {
              return tt.flatMap((tt => tt.id !== rt ? [tt] : "leaving" === tt.phase ? [] : [{
                ...tt,
                phase: "shown"
              }]))
            }(rt, tt.id)))
          }
        }, tt.id)))
      })
    }
    var wS = Bt(7135),
      hS = Bt(1902);

    function OS(tt) {
      if ("Tab" !== tt.key) return;
      const rt = Array.from(tt.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Bt = rt.indexOf(document.activeElement);
      var kt;
      if (tt.shiftKey && Bt <= 0) tt.preventDefault(), null === (kt = rt.at(-1)) || void 0 === kt || kt.focus();
      else if (!tt.shiftKey && (-1 === Bt || Bt === rt.length - 1)) {
        var St;
        tt.preventDefault(), null === (St = rt[0]) || void 0 === St || St.focus()
      }
    }

    function jS() {
      const tt = (0, Ot.useRef)(null);
      return (0, Ot.useCallback)((rt => {
        var Bt;
        rt ? (tt.current = document.activeElement, rt.focus()) : null === (Bt = tt.current) || void 0 === Bt || Bt.focus()
      }), [])
    }

    function PS(tt) {
      let {
        percent: rt,
        label: Bt,
        levelUpToken: kt,
        colour: St
      } = tt;
      return (0, MS.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Bt,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": rt,
        "aria-valuetext": Bt,
        children: [(0, MS.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${rt/100})`
          }
        }), null !== kt && void 0 !== kt && (0, MS.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": St
          }
        }, kt)]
      })
    }

    function cS(tt) {
      let {
        mount: rt
      } = tt;
      return (0, MS.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: rt,
        hidden: !0,
        children: (0, MS.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, MS.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, MS.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function bS(tt, rt, Bt, kt) {
      (0, Ot.useLayoutEffect)((() => {
        const St = tt.current;
        if (!Bt || null === rt || void 0 === rt || !rt.local || !St) return;
        const Nt = Array.from(St.querySelectorAll(".SkyblockMapNode")),
          gt = [...rt.points, ...rt.portals],
          Lt = () => {
            const tt = St.clientWidth,
              Bt = St.clientHeight,
              Lt = Nt.map(((St, Nt) => {
                const Lt = gt[Nt];
                return {
                  id: Lt.id,
                  portal: Nt >= rt.points.length,
                  x: Lt.position[0] * tt / 100,
                  y: Lt.position[1] * Bt / 100,
                  width: St.offsetWidth / kt,
                  height: St.offsetHeight / kt
                }
              })),
              Yt = new Map(gt.map(((tt, rt) => [tt.id, Nt[rt]])));
            for (const rt of function(tt, rt, Bt) {
                const kt = [],
                  St = [...tt].sort(((tt, rt) => Number(rt.portal) - Number(tt.portal) || tt.id.localeCompare(rt.id)));
                for (const Nt of St) {
                  const tt = tt => Math.max(Nt.width / 2, Math.min(rt - Nt.width / 2, tt)),
                    St = tt => Math.max(Nt.height / 2, Math.min(Bt - Nt.height / 2, tt)),
                    gt = [tt(Nt.x)],
                    Lt = [St(Nt.y)];
                  for (const rt of kt) gt.push(tt(rt.x - (rt.width + Nt.width) / 2 - 4), tt(rt.x + (rt.width + Nt.width) / 2 + 4)), Lt.push(St(rt.y - (rt.height + Nt.height) / 2 - 4), St(rt.y + (rt.height + Nt.height) / 2 + 4));
                  let Yt = {
                      ...Nt,
                      x: gt[0],
                      y: Lt[0]
                    },
                    Dt = 1 / 0,
                    dt = 1 / 0;
                  for (const rt of new Set(gt))
                    for (const tt of new Set(Lt)) {
                      let Bt = 0;
                      for (const gt of kt) Bt += Math.max(0, (Nt.width + gt.width) / 2 + 4 - Math.abs(rt - gt.x)) * Math.max(0, (Nt.height + gt.height) / 2 + 4 - Math.abs(tt - gt.y));
                      const St = (rt - Nt.x) ** 2 + (tt - Nt.y) ** 2;
                      (Bt < Dt || Bt === Dt && St < dt) && (Yt = {
                        ...Nt,
                        x: rt,
                        y: tt
                      }, Dt = Bt, dt = St)
                    }
                  kt.push(Yt)
                }
                return kt
              }(Lt, tt, Bt)) {
              const tt = Yt.get(rt.id);
              tt.style.left = `${rt.x}px`, tt.style.top = `${rt.y}px`
            }
          };
        Lt();
        const Yt = new ResizeObserver(Lt);
        Yt.observe(St);
        for (const tt of Nt) Yt.observe(tt);
        return () => {
          Yt.disconnect()
        }
      }), [tt, rt, Bt, kt])
    }
    var mS = Bt(65620),
      yS = Bt(65606);

    function FS(tt) {
      var rt, Bt, kt, St;
      let {
        controller: Nt,
        navigation: gt
      } = tt;
      const Lt = (0, US.g)(dt, Nt.getSnapshot()),
        {
          t: Yt
        } = (0, nS.B)(),
        Dt = jS(),
        xt = Lt.presentation,
        nt = (0, Ot.useRef)(null),
        Ut = (0, Ot.useRef)(null),
        Mt = Boolean(Lt.open && (null === xt || void 0 === xt ? void 0 : xt.local) && xt.background),
        it = (0, mS.d)(nt, Mt, `${Lt.open}|${Lt.tab}|${null===xt||void 0===xt||null===(rt=xt.background)||void 0===rt?void 0:rt.geometryKey}`, null !== (Bt = null === xt || void 0 === xt || null === (kt = xt.background) || void 0 === kt ? void 0 : kt.ratio) && void 0 !== Bt ? Bt : 2);
      if (bS(Ut, xt, Lt.open, it.view.zoom), !xt || !Lt.open) return null;
      const Wt = xt.local ? xt.background : null,
        ft = {
          "--map-ratio": String(null !== (St = null === Wt || void 0 === Wt ? void 0 : Wt.ratio) && void 0 !== St ? St : 2),
          backgroundColor: null === Wt || void 0 === Wt ? void 0 : Wt.colour
        },
        Kt = {
          "--map-zoom": String(it.view.zoom),
          transform: `translate(${100*it.view.x}%, ${100*it.view.y}%) scale(${it.view.zoom})`
        };
      return (0, MS.jsx)(wS.d, {
        show: Lt.open,
        close: Nt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Dt,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, MS.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, MS.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Yt("skyblockGame:map")
              }), xt.minimap && (0, MS.jsx)("p", {
                children: xt.minimap.caption
              })]
            }), (0, MS.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((tt => (0, MS.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": tt === Lt.tab ? "true" : void 0,
                className: NS()({
                  Selected: tt === Lt.tab
                }),
                "aria-pressed": tt === Lt.tab,
                onClick: () => {
                  Nt.selectTab(tt)
                },
                children: Yt("local" === tt ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, tt)))
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              onClick: Nt.dismiss
            })]
          }), (0, MS.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, MS.jsxs)("div", {
              ref: nt,
              className: NS()("SkyblockMapCanvas", {
                Local: xt.local,
                Overview: !xt.local,
                Zoomed: it.view.zoom > 1
              }),
              style: ft,
              children: [(0, MS.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Mt ? Kt : void 0,
                children: (0, MS.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Ut,
                  children: [Wt && (0, MS.jsx)(QS, {
                    className: "SkyblockMapTerrain",
                    imageKey: Wt.imageKey,
                    fallbackImageKey: Wt.fallbackImageKey,
                    geometryKey: Wt.geometryKey,
                    alt: Wt.label
                  }), xt.local && (0, MS.jsx)(cS, {
                    mount: gt.display.mountMapSearchArea
                  }), !xt.local && (0, MS.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: xt.connections.map((tt => (0, MS.jsx)("line", {
                      className: NS()({
                        Explored: tt.explored
                      }),
                      x1: tt.start[0],
                      y1: tt.start[1],
                      x2: tt.end[0],
                      y2: tt.end[1]
                    }, tt.id)))
                  }), xt.points.map((tt => {
                    const rt = !xt.local && tt.thumbnail ? ZS[tt.thumbnail] : void 0;
                    return (0, MS.jsxs)("div", {
                      className: NS()("SkyblockMapNode", {
                        Current: tt.current
                      }),
                      style: {
                        left: `${tt.position[0]}%`,
                        top: `${tt.position[1]}%`
                      },
                      children: [(0, MS.jsxs)(hS.g, {
                        className: NS()("SkyblockMapPin", {
                          Unknown: !tt.visited,
                          Current: tt.current
                        }),
                        disabled: Lt.pending,
                        onClick: () => {
                          Nt.travel(tt.travelKind, tt.travelId)
                        },
                        children: [rt && (0, MS.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: rt,
                          alt: ""
                        }), !rt && (0, MS.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, MS.jsx)(WS.b, {
                            icon: tt.icon
                          })
                        }), (0, MS.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: tt.name
                        })]
                      }), tt.current && (0, MS.jsx)("span", {
                        className: NS()("SkyblockMapHereBadge", {
                          Above: tt.position[1] > 50
                        }),
                        children: Yt("skyblockGame:mapYouAreHere")
                      })]
                    }, tt.id)
                  })), xt.portals.map((tt => (0, MS.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${tt.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${tt.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, MS.jsxs)(hS.g, {
                      className: "SkyblockMapPin",
                      disabled: Lt.pending,
                      onClick: () => {
                        Nt.travel(tt.travelKind, tt.travelId)
                      },
                      children: [(0, MS.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: tt.colour
                        },
                        "aria-hidden": "true",
                        children: (0, MS.jsx)(WS.b, {
                          icon: tt.icon
                        })
                      }), (0, MS.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: tt.name
                      })]
                    })
                  }, tt.id))), xt.local && (0, MS.jsx)(fS, {
                    controller: gt
                  })]
                })
              }), Mt && (0, MS.jsx)(yS.b, {
                zoom: it,
                zoomInLabel: Yt("skyblockGame:mapZoomIn"),
                zoomOutLabel: Yt("skyblockGame:mapZoomOut")
              }), (0, MS.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Lt.feedback
              })]
            })
          }), (0, MS.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [xt.progress && (0, MS.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, MS.jsx)("span", {
                children: xt.progress
              }), (0, MS.jsx)(PS, {
                percent: xt.percent,
                label: xt.progress
              })]
            }), xt.noLandmarks && (0, MS.jsx)("span", {
              children: Yt("skyblockGame:mapNoLandmarks")
            }), xt.canTravel && (0, MS.jsx)("span", {
              className: "SkyblockMapHint",
              children: Yt("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function pS(tt) {
      let {
        view: rt,
        controller: Bt,
        navigation: kt
      } = tt;
      const {
        t: St
      } = (0, nS.B)(), {
        isTouchScreen: Nt
      } = (0, gS.j)(["isTouchScreen"]);
      return (0, MS.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": St("skyblockGame:mapLocal"),
        children: [Nt && (0, MS.jsx)(hS.g, {
          className: "SkyblockMinimapOpen",
          onClick: Bt.showLocal,
          children: St("skyblockGame:map")
        }), (0, MS.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: rt.colour
          },
          children: [(0, MS.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: kt.display.mountTerrain,
            style: {
              width: rt.width,
              height: rt.height
            },
            children: [(0, MS.jsx)(QS, {
              imageKey: rt.imageKey,
              fallbackImageKey: rt.fallbackImageKey,
              geometryKey: rt.geometryKey,
              alt: rt.label
            }), (0, MS.jsx)(cS, {
              mount: kt.display.mountMinimapSearchArea
            }), rt.markers.map((tt => (0, MS.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${tt.position[0]}%`,
                top: `${tt.position[1]}%`,
                color: tt.colour
              },
              title: tt.name,
              children: (0, MS.jsx)(WS.b, {
                icon: tt.icon
              })
            }, tt.id)))]
          }), (0, MS.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: St("skyblockGame:mapYouAreHere"),
            children: (0, MS.jsx)(WS.b, {
              icon: "player"
            })
          })]
        }), (0, MS.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: rt.caption
        })]
      })
    }

    function aS(tt) {
      let {
        controller: rt
      } = tt;
      return (0, MS.jsxs)("div", {
        className: "SkyblockCompass",
        ref: rt.display.mountCompass,
        children: [(0, MS.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, MS.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, MS.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function sS(tt) {
      let {
        controller: rt,
        surface: Bt
      } = tt;
      const {
        t: kt
      } = (0, nS.B)(), St = (0, US.g)(zr, rt.getSnapshot()), Nt = jS();
      return St.enabled ? (0, MS.jsxs)(MS.Fragment, {
        children: ["hud" === Bt && (0, MS.jsx)(LS.i, {
          placement: "statBars",
          children: St.hud && (0, MS.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": St.hud.colour
            },
            children: [(0, MS.jsx)(PS, {
              percent: St.hud.skill.percent,
              label: St.hud.skill.xp,
              levelUpToken: St.hud.levelUpToken,
              colour: St.hud.colour
            }), (0, MS.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, MS.jsxs)("span", {
                children: [St.hud.skill.label, " \xb7 ", St.hud.skill.level]
              }), (0, MS.jsx)("span", {
                children: St.hud.gain
              })]
            })]
          })
        }), "hud" === Bt && (0, MS.jsx)(LS.i, {
          children: St.hud && (0, MS.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, MS.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, MS.jsx)("strong", {
                children: St.hud.skill.label
              }), (0, MS.jsx)("span", {
                children: St.hud.gain
              })]
            }), (0, MS.jsx)(PS, {
              percent: St.hud.skill.percent,
              label: St.hud.skill.xp,
              levelUpToken: St.hud.levelUpToken,
              colour: St.hud.colour
            }), (0, MS.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, MS.jsx)("span", {
                children: St.hud.skill.level
              }), (0, MS.jsx)("span", {
                children: St.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Bt && (0, MS.jsx)(wS.d, {
          show: St.open,
          close: rt.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, MS.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Nt,
            onKeyDown: OS,
            children: [(0, MS.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, MS.jsxs)("div", {
                children: [(0, MS.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: kt("skyblockGame:skills")
                }), (0, MS.jsx)("p", {
                  children: kt("skyblockGame:skillsIntro")
                })]
              }), (0, MS.jsx)(hS.k, {
                padIgnore: !0,
                onClick: rt.dismiss
              })]
            }), (0, MS.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, MS.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: St.skills.map((tt => (0, MS.jsxs)(hS.g, {
                  className: NS()("SkyblockSkillCard", {
                    Selected: tt.selected
                  }),
                  ariaPressed: tt.selected,
                  onClick: () => {
                    rt.select(tt.id)
                  },
                  children: [(0, MS.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, MS.jsx)(DS.e, {
                      itemName: tt.icon,
                      amount: 0
                    })
                  }), (0, MS.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, MS.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, MS.jsx)("strong", {
                        children: tt.label
                      }), (0, MS.jsx)("span", {
                        children: tt.level
                      })]
                    }), (0, MS.jsx)(PS, {
                      percent: tt.percent,
                      label: `${tt.label}: ${tt.xp}`
                    }), (0, MS.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: tt.xp
                    })]
                  })]
                }, tt.id)))
              }), St.detail && (0, MS.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, MS.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, MS.jsx)(DS.e, {
                    itemName: St.detail.icon,
                    amount: 0
                  })
                }), (0, MS.jsx)("h3", {
                  children: St.detail.label
                }), (0, MS.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: St.detail.level
                }), (0, MS.jsx)("p", {
                  children: St.detail.description
                }), (0, MS.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, MS.jsx)("strong", {
                    children: kt("skyblockGame:currentBenefit")
                  }), (0, MS.jsx)("span", {
                    children: St.detail.benefit
                  })]
                }), (0, MS.jsx)(PS, {
                  percent: St.detail.percent,
                  label: St.detail.xp
                }), (0, MS.jsx)("p", {
                  children: St.detail.xp
                }), (0, MS.jsx)("h4", {
                  children: kt("skyblockGame:earnXp")
                }), (0, MS.jsx)("ul", {
                  children: St.detail.sources.map((tt => (0, MS.jsx)("li", {
                    children: tt
                  }, tt)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var CS = Bt(1787),
      VS = Bt(8136),
      TS = Bt(471);

    function uS(tt) {
      let {
        item: rt
      } = tt;
      return (0, MS.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, MS.jsx)(DS.e, {
          itemName: rt,
          amount: 0
        })
      })
    }

    function JS(tt) {
      let {
        name: rt,
        percent: Bt,
        progress: kt
      } = tt;
      return (0, MS.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, MS.jsx)(PS, {
          percent: Bt,
          label: `${(0,TS.Rb)(rt)}: ${kt}`
        }), (0, MS.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: kt
        })]
      })
    }

    function AS(tt) {
      let {
        subquests: rt,
        showDescriptions: Bt = !1
      } = tt;
      return (0, MS.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: rt.map((tt => {
          const rt = Bt && "completed" === tt.status,
            kt = (0, MS.jsxs)("li", {
              className: NS()("SkyblockQuestStep", tt.status, {
                JustFinished: tt.justFinished,
                JustUnlocked: tt.justUnlocked
              }),
              tabIndex: rt ? 0 : void 0,
              children: [null !== tt.iconItem && (0, MS.jsx)(uS, {
                item: tt.iconItem
              }), null === tt.iconItem && (0, MS.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === tt.status ? "\u2713" : "skipped" === tt.status ? "\u2212" : "\u25cb"
              }), (0, MS.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, MS.jsx)("strong", {
                  children: (0, MS.jsx)(VS.d, {
                    text: tt.name
                  })
                }), Bt && !rt && (0, MS.jsx)("span", {
                  children: (0, MS.jsx)(VS.d, {
                    text: tt.description
                  })
                }), null !== tt.barPercent && (0, MS.jsx)(JS, {
                  name: tt.name,
                  percent: tt.barPercent,
                  progress: tt.progress
                }), null === tt.barPercent && !rt && (0, MS.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: tt.statusLabel
                })]
              })]
            }, tt.id);
          return rt ? (0, MS.jsx)(CS.h, {
            delayShow: 200,
            tooltipInner: (0, MS.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, MS.jsx)("span", {
                children: (0, MS.jsx)(VS.d, {
                  text: tt.description
                })
              }), (0, MS.jsx)("strong", {
                children: tt.statusLabel
              })]
            }),
            children: kt
          }, tt.id) : kt
        }))
      })
    }

    function qS(tt) {
      let {
        quest: rt,
        select: Bt
      } = tt;
      const {
        t: kt
      } = (0, nS.B)(), St = rt.focusStep;
      return (0, MS.jsxs)(hS.g, {
        className: NS()("SkyblockQuestCard", {
          Selected: rt.selected,
          Tracked: rt.tracked
        }),
        onClick: () => {
          Bt(rt.id)
        },
        children: [(0, MS.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, MS.jsx)("strong", {
            children: (0, MS.jsx)(VS.d, {
              text: rt.name
            })
          }), rt.tracked && (0, MS.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: kt("skyblockGame:currentQuest")
          })]
        }), St && (0, MS.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== St.iconItem && (0, MS.jsx)(uS, {
            item: St.iconItem
          }), (0, MS.jsx)(JS, {
            name: St.name,
            percent: St.barPercent,
            progress: St.progress
          })]
        }), (0, MS.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: rt.progress
        })]
      })
    }

    function zS(tt) {
      let {
        controller: rt,
        surface: Bt
      } = tt;
      const kt = (0, US.g)(Hr, rt.getSnapshot()),
        {
          t: St
        } = (0, nS.B)(),
        Nt = jS();
      return kt.enabled ? (0, MS.jsxs)(MS.Fragment, {
        children: ["hud" === Bt && (0, MS.jsx)(MS.Fragment, {
          children: kt.tracked && (0, MS.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: er,
            children: (0, MS.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [kt.trackedStepPulse > 0 && (0, MS.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, kt.trackedStepPulse), (0, MS.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: St("skyblockGame:currentQuest")
              }), (0, MS.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, MS.jsx)("strong", {
                  children: (0, MS.jsx)(VS.d, {
                    text: kt.tracked.name
                  })
                }), null !== kt.tracked.clock && (0, MS.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: kt.tracked.clock
                })]
              }), (0, MS.jsx)(AS, {
                subquests: kt.tracked.subquests
              })]
            })
          })
        }), "menu" === Bt && (0, MS.jsx)(wS.d, {
          show: kt.open,
          close: rt.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, MS.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Nt,
            onKeyDown: OS,
            children: [(0, MS.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, MS.jsx)("div", {
                children: (0, MS.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: St("skyblockGame:quests")
                })
              }), (0, MS.jsx)(hS.k, {
                padIgnore: !0,
                onClick: rt.dismiss
              })]
            }), (0, MS.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, MS.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, MS.jsx)("h3", {
                  children: St("skyblockGame:current")
                }), 0 === kt.active.length && (0, MS.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: St("skyblockGame:noActiveQuests")
                }), kt.active.map((tt => (0, MS.jsx)(qS, {
                  quest: tt,
                  select: rt.select
                }, tt.id))), (0, MS.jsx)("h3", {
                  children: (0, MS.jsxs)("button", {
                    type: "button",
                    className: NS()("SkyblockQuestSectionToggle", {
                      Expanded: kt.completedExpanded
                    }),
                    "aria-expanded": kt.completedExpanded,
                    onClick: rt.toggleCompleted,
                    children: [(0, MS.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), St("skyblockGame:completed"), (0, MS.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: kt.completed.length
                    })]
                  })
                }), kt.completedExpanded && 0 === kt.completed.length && (0, MS.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: St("skyblockGame:noCompletedQuests")
                }), kt.completedExpanded && kt.completed.map((tt => (0, MS.jsx)(qS, {
                  quest: tt,
                  select: rt.select
                }, tt.id)))]
              }), kt.detail && (0, MS.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [kt.detail.completed && (0, MS.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: St("skyblockGame:completedQuest")
                }), (0, MS.jsx)("h3", {
                  children: (0, MS.jsx)(VS.d, {
                    text: kt.detail.name
                  })
                }), (0, MS.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, MS.jsx)(VS.d, {
                    text: kt.detail.description
                  })
                }), (0, MS.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [kt.detail.progress, null !== kt.detail.clock && (0, MS.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: kt.detail.clock
                  })]
                }), (0, MS.jsx)(AS, {
                  subquests: kt.detail.subquests,
                  showDescriptions: !0
                }), kt.detail.tracked && (0, MS.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: kt.detail.trackLabel
                }), !kt.detail.completed && !kt.detail.tracked && (0, MS.jsx)(hS.l, {
                  onClick: rt.trackSelected,
                  disabled: !kt.detail.canTrack,
                  children: kt.detail.trackLabel
                }), kt.detail.canViewDialogue && (0, MS.jsx)(hS.g, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: rt.viewDialogue,
                  children: St("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var lS = Bt(1815),
      oS = Bt(4694);

    function eS(tt, rt, Bt, kt, St) {
      const Nt = tt => "linear" === St ? tt : {
          lk: St,
          point: tt
        },
        gt = {};
      for (const [Lt, Yt] of kt)
        for (const [rt, Bt] of Object.entries(tt(Lt, Yt, Nt))) gt[rt] ??= {
          timeline: []
        }, gt[rt].timeline.push(Bt);
      return {
        uk: rt,
        loop: Bt,
        Ak: gt
      }
    }
    const HS = .547,
      vS = .022,
      IS = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      GS = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function RS(tt, rt, Bt) {
      const {
        drop: kt = 0,
        shift: St = 0,
        torso: Nt = 0,
        nod: gt = 0,
        tilt: Lt = 0,
        legs: Yt = [0, 0],
        arms: Dt = 0,
        spread: dt = 0
      } = rt, xt = HS * Math.cos(Nt) - vS * Math.sin(Nt), nt = HS * Math.sin(Nt) + vS * Math.cos(Nt), Ut = Bt([0, -kt, St]);
      return {
        LowerBody: {
          timeFraction: tt,
          position: Ut,
          rotation: Bt([0, 0, 0])
        },
        UpperBody: {
          timeFraction: tt,
          position: Ut,
          rotation: Bt([Nt, 0, Lt])
        },
        HeadMesh: {
          timeFraction: tt,
          position: Bt([0, xt - HS - kt, nt - vS + St]),
          rotation: Bt([Nt + gt, 0, Lt])
        },
        LegLeftMesh: {
          timeFraction: tt,
          rotation: Bt([Yt[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: tt,
          rotation: Bt([Yt[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: Bt([Dt, 0, dt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: Bt([Dt, 0, -dt])
        }
      }
    }

    function ES(tt, rt, Bt) {
      return eS(RS, tt, rt, Bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function tN(tt) {
      return "number" === typeof tt ? [tt, tt] : tt
    }

    function rN(tt, rt, Bt) {
      const {
        rise: kt = 0,
        shift: St = 0,
        torso: Nt = 0,
        twist: gt = 0,
        tilt: Lt = 0,
        nod: Yt = 0,
        cock: Dt = 0,
        arms: dt = 0,
        spread: xt = 0
      } = rt, [nt, Ut] = tN(dt), [Mt, it] = tN(xt);
      return {
        TorsoNode: {
          timeFraction: tt,
          position: Bt([0, kt, St]),
          rotation: Bt([Nt, gt, Lt])
        },
        HeadMesh: {
          timeFraction: tt,
          rotation: Bt([Yt, 0, Dt])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: Bt([nt, 0, Mt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: Bt([Ut, 0, -it])
        }
      }
    }
    const BN = [1.0625, -1, 0];

    function kN(tt) {
      return "number" === typeof tt ? [tt, tt] : tt
    }

    function SN(tt, rt, Bt) {
      const {
        drop: kt = 0,
        shift: St = 0,
        torso: Nt = 0,
        tilt: gt = 0,
        nod: Lt = 0,
        cock: Yt = 0,
        legs: Dt = [0, 0],
        arms: dt = 0,
        spread: xt = 0
      } = rt, [nt, Ut] = kN(dt), [Mt, it] = kN(xt), Wt = -Nt, ft = -gt, [Kt, Zt, Xt] = function(tt, rt) {
        const [Bt, kt, St] = [-BN[0], BN[1], -BN[2]], Nt = Bt * Math.cos(rt) - kt * Math.sin(rt), gt = Bt * Math.sin(rt) + kt * Math.cos(rt);
        return [Nt - Bt, -(gt * Math.cos(tt) - St * Math.sin(tt) - kt), gt * Math.sin(tt) + St * Math.cos(tt) - St]
      }(Wt, ft), Qt = Bt([0, -kt, St]);
      return {
        TorsoNode: {
          timeFraction: tt,
          position: Bt([Kt, Zt - kt, Xt + St]),
          rotation: Bt([Wt, 0, ft])
        },
        HeadMesh: {
          timeFraction: tt,
          rotation: Bt([-Lt, 0, -Yt])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: Bt([-nt, 0, -Mt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: Bt([-Ut, 0, it])
        },
        LegLeftMesh: {
          timeFraction: tt,
          position: Qt,
          rotation: Bt([-Dt[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: tt,
          position: Qt,
          rotation: Bt([-Dt[1], 0, 0])
        }
      }
    }
    var NN = Bt(42243),
      gN = Bt(65378),
      LN = Bt(42239);

    function YN(tt, rt, Bt) {
      var kt, St;
      const Nt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return tt + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - tt) * Bt
        },
        [gt, Lt] = null !== (kt = tt.legs) && void 0 !== kt ? kt : [0, 0],
        [Yt, Dt] = null !== (St = rt.legs) && void 0 !== St ? St : [0, 0];
      return {
        drop: Nt(tt.drop, rt.drop),
        shift: Nt(tt.shift, rt.shift),
        torso: Nt(tt.torso, rt.torso),
        nod: Nt(tt.nod, rt.nod),
        tilt: Nt(tt.tilt, rt.tilt),
        legs: [Nt(gt, Yt), Nt(Lt, Dt)],
        arms: Nt(tt.arms, rt.arms),
        spread: Nt(tt.spread, rt.spread)
      }
    }
    const DN = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      dN = ES(4400, !0, [
        [0, DN],
        [.16, {
          ...DN,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, DN],
        [.44, {
          ...DN,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, YN(DN, IS, .7)],
        [.66, YN(DN, IS, .78)],
        [.74, YN(DN, GS, .65)],
        [.86, {
          ...DN,
          drop: .14
        }],
        [1, DN]
      ], "catmull-rom-spline"),
      xN = {
        ...DN,
        drop: .14,
        torso: .3,
        spread: .4
      },
      nN = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      UN = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      MN = {
        caveGolem: dN,
        magmaGolem: ES(3600, !0, [
          [0, xN],
          [.12, {
            ...xN,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...xN,
            tilt: -.08
          }],
          [.4, {
            ...xN,
            tilt: .06,
            drop: .11
          }],
          [.52, YN(xN, IS, .9)],
          [.62, YN(xN, GS, .8)],
          [.7, YN(xN, GS, .45)],
          [.78, YN(xN, GS, .85)],
          [.9, {
            ...xN,
            drop: .17
          }],
          [1, xN]
        ], "catmull-rom-spline"),
        frostWraith: function(tt, rt, Bt) {
          return eS(rN, tt, rt, Bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, nN],
          [.14, {
            ...nN,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...nN,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...nN,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...nN,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...nN,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...nN,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...nN,
            rise: .16,
            tilt: -.04
          }],
          [1, nN]
        ], "catmull-rom-spline"),
        tikiTerror: function(tt, rt, Bt) {
          return eS(SN, tt, rt, Bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, UN],
          [.16, {
            ...UN,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, UN],
          [.44, {
            ...UN,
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
            ...UN,
            drop: .1
          }],
          [1, UN]
        ], "catmull-rom-spline")
      },
      iN = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      WN = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      fN = Object.fromEntries(Object.entries(MN).map((tt => {
        let [rt, Bt] = tt;
        return [rt, (0, LN.d)((0, NN.d)(Bt), rt)]
      })));

    function KN(tt) {
      const rt = function(tt) {
        var rt;
        const Bt = (0, gN.d)(tt).poseRig;
        return null !== (rt = WN[tt]) && void 0 !== rt ? rt : void 0 === Bt ? null : iN[Bt]
      }(tt);
      return null === rt ? null : fN[rt]
    }

    function ZN(tt) {
      return {
        "--difficulty-colour": tt
      }
    }
    const XN = (0, Ot.lazy)((() => (0, oS.c)(Bt.e(291).then((() => Bt(67906))), (tt => tt.MobPreview))));

    function QN(tt) {
      var rt, Bt, kt;
      let {
        picker: St,
        controller: Nt
      } = tt;
      const {
        t: gt
      } = (0, nS.B)(), Lt = jS(), {
        page: Yt
      } = St;
      return (0, MS.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Lt,
        onKeyDown: tt => {
          "ArrowLeft" === tt.key ? (tt.preventDefault(), tt.stopPropagation(), Nt.previous()) : "ArrowRight" === tt.key ? (tt.preventDefault(), tt.stopPropagation(), Nt.next()) : OS(tt)
        },
        style: ZN(Yt.colour),
        children: [(0, MS.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, MS.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: St.dungeonName
          }), (0, MS.jsx)(hS.k, {
            padIgnore: !0,
            onClick: Nt.dismiss
          })]
        }), (0, MS.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, MS.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, MS.jsx)(hS.g, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !St.canPrevious,
              onClick: Nt.previous,
              children: (0, MS.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, MS.jsx)(lS.b, {
                  name: "angle-up"
                })
              })
            }), (0, MS.jsxs)("div", {
              className: NS()("SkyblockBossPickerBoss", {
                Locked: !Yt.unlocked
              }),
              children: [null !== Yt.bossMobType && (0, MS.jsx)(Ot.Suspense, {
                fallback: (0, MS.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, MS.jsx)(XN, {
                  className: "SkyblockBossPickerModel",
                  mobType: Yt.bossMobType,
                  variation: Yt.bossMobVariation,
                  animation: null !== (rt = KN(Yt.bossMobType)) && void 0 !== rt ? rt : void 0
                })
              }), null === Yt.bossMobType && (0, MS.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, MS.jsx)(hS.g, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !St.canNext,
              onClick: Nt.next,
              children: (0, MS.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, MS.jsx)(lS.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, MS.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, MS.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Yt.beaten && (0, MS.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Yt.label]
            }), (0, MS.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Bt = Yt.bossName) && void 0 !== Bt ? Bt : "???"
            }), (0, MS.jsxs)("span", {
              className: NS()("SkyblockBossPickerRecord", {
                Locked: null !== Yt.lockedHint
              }),
              children: [null !== Yt.lockedHintHighlight && (0, MS.jsxs)(MS.Fragment, {
                children: [Yt.lockedHintHighlight.before, (0, MS.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: ZN(Yt.lockedHintHighlight.colour),
                  children: [null !== Yt.lockedHintHighlight.icon && (0, MS.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, MS.jsx)(DS.e, {
                      itemName: Yt.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Yt.lockedHintHighlight.name]
                }), Yt.lockedHintHighlight.after]
              }), null === Yt.lockedHintHighlight && (null !== (kt = Yt.lockedHint) && void 0 !== kt ? kt : Yt.summary)]
            })]
          }), (0, MS.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: St.pages.map((tt => (0, MS.jsx)("span", {
              className: NS()("SkyblockBossPickerDot", {
                Current: tt.current,
                Locked: !tt.unlocked
              }),
              style: ZN(tt.colour)
            }, tt.difficulty)))
          }), (0, MS.jsx)(hS.n, {
            className: "SkyblockBossPickerFight",
            disabled: !Yt.unlocked,
            onClick: Nt.enter,
            children: gt("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function wN(tt) {
      let {
        dungeon: rt,
        select: Bt
      } = tt;
      return (0, MS.jsxs)(hS.g, {
        className: NS()("SkyblockDungeonCard", {
          Selected: rt.selected
        }),
        onClick: () => {
          Bt(rt.id)
        },
        children: [(0, MS.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, MS.jsx)("strong", {
            children: rt.name
          }), (0, MS.jsx)("span", {
            children: rt.beatenSummary
          })]
        }), (0, MS.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: rt.difficulties.map((tt => (0, MS.jsxs)("span", {
            className: NS()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: tt.beaten
            }),
            style: ZN(tt.colour),
            title: tt.summary,
            children: [tt.beaten && (0, MS.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), tt.label]
          }, tt.difficulty)))
        })]
      })
    }

    function hN(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(Rr, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)(),
        St = jS();
      return Bt.enabled ? (0, MS.jsxs)(wS.d, {
        show: Bt.open,
        close: rt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Bt.picker && (0, MS.jsx)(QN, {
          picker: Bt.picker,
          controller: rt
        }), !Bt.picker && (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: St,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: kt("skyblockGame:dungeons")
              }), (0, MS.jsx)("p", {
                children: kt("skyblockGame:dungeonsIntro")
              })]
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              onClick: rt.dismiss
            })]
          }), (0, MS.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, MS.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Bt.dungeons.map((tt => (0, MS.jsx)(wN, {
                dungeon: tt,
                select: rt.select
              }, tt.id)))
            }), Bt.detail && (0, MS.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, MS.jsx)("h3", {
                children: Bt.detail.name
              }), (0, MS.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Bt.detail.difficulties.map((tt => (0, MS.jsxs)("li", {
                  className: NS()("SkyblockDungeonRecord", {
                    Beaten: tt.beaten
                  }),
                  children: [(0, MS.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: ZN(tt.colour),
                    children: [tt.beaten && (0, MS.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), tt.label]
                  }), (0, MS.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: tt.summary
                  })]
                }, tt.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function ON(tt) {
      let {
        collection: rt,
        select: Bt
      } = tt;
      return (0, MS.jsxs)(hS.g, {
        className: NS()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: rt.selected,
          Locked: rt.locked
        }),
        ariaPressed: rt.selected,
        onClick: () => {
          Bt(rt.id)
        },
        children: [(0, MS.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, MS.jsx)(DS.e, {
            itemName: rt.icon,
            amount: 0
          })
        }), (0, MS.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, MS.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, MS.jsx)("strong", {
              children: rt.name
            }), (0, MS.jsx)("span", {
              children: rt.tier
            })]
          }), (0, MS.jsx)(PS, {
            percent: rt.percent,
            label: `${rt.name}: ${rt.progress}`
          }), (0, MS.jsx)("span", {
            className: "SkyblockSkillXp",
            children: rt.progress
          })]
        })]
      })
    }

    function jN(tt) {
      let {
        collection: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)();
      return (0, MS.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, MS.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, MS.jsx)(DS.e, {
            itemName: rt.icon,
            amount: 0
          })
        }), (0, MS.jsx)("h3", {
          children: rt.name
        }), (0, MS.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: rt.tier
        }), (0, MS.jsx)("p", {
          children: rt.locked ? Bt("skyblockGame:collectionLocked") : rt.count
        }), null !== rt.nextReward && (0, MS.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, MS.jsx)("strong", {
            children: Bt("skyblockGame:collectionNextReward")
          }), (0, MS.jsx)("span", {
            children: rt.nextReward
          })]
        }), (0, MS.jsx)(PS, {
          percent: rt.percent,
          label: rt.progress
        }), (0, MS.jsx)("p", {
          children: rt.progress
        })]
      })
    }

    function PN(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(ZB, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)(),
        St = jS();
      return Bt.enabled ? (0, MS.jsx)(wS.d, {
        show: Bt.open,
        close: rt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: St,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: kt("skyblockGame:collections")
              }), (0, MS.jsxs)("p", {
                children: [kt("skyblockGame:collectionsIntro"), " ", Bt.tiersUnlocked]
              })]
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              onClick: rt.dismiss
            })]
          }), (0, MS.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Bt.categories.map((tt => (0, MS.jsxs)(hS.g, {
              className: NS()("SkyblockCollectionCategory", {
                Selected: tt.selected
              }),
              ariaPressed: tt.selected,
              padTabSelected: tt.selected,
              onClick: () => {
                rt.selectCategory(tt.id)
              },
              children: [(0, MS.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, MS.jsx)(DS.e, {
                  itemName: tt.icon,
                  amount: 0
                })
              }), (0, MS.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, MS.jsx)("strong", {
                  children: tt.label
                }), (0, MS.jsx)("span", {
                  children: tt.tiers
                })]
              })]
            }, tt.id)))
          }), (0, MS.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, MS.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Bt.collections.map((tt => (0, MS.jsx)(ON, {
                collection: tt,
                select: rt.select
              }, tt.id)))
            }), Bt.detail && (0, MS.jsx)(jN, {
              collection: Bt.detail
            })]
          })]
        })
      }) : null
    }
    const cN = ["completed", "active", "available", "locked"],
      bN = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function mN(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(FB, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)(),
        St = jS();
      return Bt.enabled ? (0, MS.jsx)(wS.d, {
        show: Bt.open,
        close: rt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: St,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: kt("skyblockDevQuests:title")
              }), (0, MS.jsx)("p", {
                children: kt("skyblockDevQuests:intro")
              })]
            }), (0, MS.jsx)(hS.k, {
              onClick: rt.dismiss
            })]
          }), (0, MS.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [cN.map((tt => (0, MS.jsx)("span", {
              className: NS()("SkyblockQuestGraphLegendState", tt),
              children: kt(`skyblockDevQuests:state_${tt}`)
            }, tt))), bN.map((tt => (0, MS.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, MS.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, MS.jsx)("line", {
                  className: NS()("SkyblockQuestGraphEdge", tt),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), kt(`skyblockDevQuests:edge_${tt}`)]
            }, tt)))]
          }), (0, MS.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, MS.jsxs)("div", {
              className: NS()("SkyblockQuestGraphCanvas", {
                Planning: Bt.planning
              }),
              style: {
                width: Bt.width,
                height: Bt.height
              },
              children: [(0, MS.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Bt.width,
                height: Bt.height,
                "aria-hidden": "true",
                children: [(0, MS.jsx)("defs", {
                  children: (0, MS.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, MS.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Bt.edges.map((tt => (0, MS.jsx)("path", {
                  className: NS()("SkyblockQuestGraphEdge", tt.kind, {
                    InPlan: tt.inPlan
                  }),
                  d: tt.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, tt.key)))]
              }), Bt.nodes.map((tt => (0, MS.jsxs)("button", {
                type: "button",
                className: NS()("SkyblockQuestGraphNode", tt.state, {
                  InPlan: tt.inPlan,
                  Hovered: tt.hovered
                }),
                style: {
                  left: tt.left,
                  top: tt.top,
                  width: 190,
                  height: 52
                },
                title: tt.id,
                onMouseEnter: () => {
                  rt.hover(tt.id)
                },
                onMouseLeave: () => {
                  rt.hover(null)
                },
                onFocus: () => {
                  rt.hover(tt.id)
                },
                onBlur: () => {
                  rt.hover(null)
                },
                onClick: () => {
                  rt.jump(tt.id)
                },
                children: [(0, MS.jsx)("strong", {
                  children: tt.name
                }), (0, MS.jsx)("span", {
                  children: tt.detail
                })]
              }, tt.id)))]
            })
          })]
        })
      }) : null
    }
    const yN = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      FN = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${oB}ms`,
        "--forge-duration": "2150ms"
      },
      pN = Array.from({
        length: 18
      }, ((tt, rt) => ({
        "--ember-left": `${(4+92*(.618034*rt%1)).toFixed(1)}%`,
        "--ember-size": 3 + rt % 3 * 2 + "px",
        "--ember-drift": 14 * (rt % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*rt%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*rt%8).toFixed(2)}s`
      })));

    function aN(tt) {
      if (tt.style.removeProperty("--part-size"), null === tt.parentElement || "wrap" === getComputedStyle(tt.parentElement).flexWrap) return;
      const rt = [...tt.children],
        Bt = getComputedStyle(tt),
        kt = parseFloat(Bt.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        St = (tt.clientHeight - parseFloat(Bt.rowGap) * (rt.length - 1)) / rt.length,
        Nt = rt.map((tt => {
          const rt = getComputedStyle(tt),
            Bt = tt.querySelector("h3"),
            Nt = tt.querySelector(".SkyblockForgeParts");
          if (null === Bt || null === Nt) return kt;
          const gt = St - parseFloat(rt.paddingTop) - parseFloat(rt.paddingBottom) - Bt.offsetHeight - parseFloat(getComputedStyle(Bt).marginBottom),
            Lt = parseFloat(getComputedStyle(Nt).columnGap),
            Yt = Nt.children.length;
          let Dt = 0;
          for (let kt = 1; kt <= Yt; kt++) {
            const tt = Math.ceil(Yt / kt);
            Dt = Math.max(Dt, Math.min((Nt.clientWidth - Lt * (kt - 1)) / kt, (gt - Lt * (tt - 1)) / tt))
          }
          return Dt
        }));
      tt.style.setProperty("--part-size", `${Math.floor(Math.max(kt,Math.min(...Nt)))}px`)
    }

    function sN(tt) {
      var rt, Bt, kt, St, Nt;
      let {
        controller: gt
      } = tt;
      const Lt = (0, US.g)(EB, gt.getSnapshot()),
        {
          t: Yt
        } = (0, nS.B)(),
        Dt = jS(),
        dt = function() {
          const tt = (0, Ot.useRef)(null),
            rt = (0, Ot.useRef)(null);
          return (0, Ot.useLayoutEffect)((() => {
            null !== tt.current && aN(tt.current)
          })), (0, Ot.useCallback)((Bt => {
            var kt;
            null === (kt = rt.current) || void 0 === kt || kt.disconnect(), rt.current = null, tt.current = Bt, null !== Bt && (rt.current = new ResizeObserver((() => {
              aN(Bt)
            })), rt.current.observe(Bt))
          }), [])
        }(),
        xt = function(tt) {
          const rt = (0, Ot.useRef)(null);
          return (0, Ot.useLayoutEffect)((() => {
            const tt = rt.current;
            if (null !== tt) {
              tt.style.removeProperty("font-size");
              for (let rt = 1.7; rt > 1.1 && tt.scrollWidth > tt.clientWidth; rt -= .1) tt.style.fontSize = rt - .1 + "rem"
            }
          }), [tt]), (0, Ot.useCallback)((tt => {
            rt.current = tt
          }), [])
        }(null === (rt = Lt.preview) || void 0 === rt ? void 0 : rt.name),
        Ut = (0, Ot.useRef)(null),
        Mt = (0, Ot.useRef)({}),
        it = Lt.forging,
        Wt = null !== (Bt = null === it || void 0 === it ? void 0 : it.preview.tier) && void 0 !== Bt ? Bt : 0,
        ft = null !== (kt = null === it || void 0 === it ? void 0 : it.preview.named) && void 0 !== kt && kt,
        Kt = (0, Ot.useMemo)((() => {
          return null === it ? null : {
            flames: (tt = Wt, rt = ft, Array.from({
              length: 26 + 6 * tt + (rt ? 20 : 0)
            }, ((tt, rt) => {
              const Bt = rt < 6,
                kt = Math.random() * Math.PI * 2,
                St = Bt ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Nt = Math.cos(kt) * St,
                gt = Math.sin(kt) * St - 2 - 3 * Math.random(),
                Lt = Math.random(),
                [Yt, Dt, dt] = Bt ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Lt < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Lt < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Lt < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Yt,
                "--x0": `${(.15*Nt).toFixed(2)}rem`,
                "--y0": `${(.15*gt).toFixed(2)}rem`,
                "--x": `${Nt.toFixed(2)}rem`,
                "--y": `${gt.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Dt.toFixed(2)}rem`,
                "--duration": `${Math.round(dt)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: vB(Wt, ft)
          };
          var tt, rt
        }), [null === it || void 0 === it ? void 0 : it.id]);
      if (!Lt.enabled) return null;
      const Zt = Lt.preview,
        Xt = Lt.arriving,
        Qt = null !== Xt && !Xt.sameSword,
        wt = null !== Zt && (0, MS.jsx)(DS.e, {
          itemName: Zt.baseSword,
          amount: 0,
          enchantmentTier: Zt.enchantmentTier
        });
      return (0, MS.jsx)(wS.d, {
        show: Lt.open,
        close: gt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Dt,
          onKeyDown: OS,
          children: [(0, MS.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: pN.map(((tt, rt) => (0, MS.jsx)("span", {
              style: tt
            }, rt)))
          }), (0, MS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Yt("skyblockGame:forgeTitle")
              }), (0, MS.jsx)("p", {
                children: Yt("skyblockGame:forgeIntro")
              })]
            }), (0, MS.jsx)(hS.k, {
              onClick: gt.dismiss
            })]
          }), (0, MS.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, MS.jsx)("div", {
              ref: dt,
              className: NS()("SkyblockForgeSlots", {
                Locked: null !== it
              }),
              children: Lt.slots.map((tt => (0, MS.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, MS.jsx)("h3", {
                  children: tt.label
                }), (0, MS.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: tt.parts.map((rt => (0, MS.jsx)("button", {
                    type: "button",
                    className: NS()("SkyblockForgePart", {
                      Selected: rt.selected,
                      Missing: rt.placeholder
                    }),
                    disabled: rt.placeholder,
                    title: rt.placeholder ? Yt("skyblockGame:forgePickParts") : rt.itemName,
                    "aria-pressed": rt.selected,
                    onClick: () => {
                      gt.select(tt.kind, rt.material)
                    },
                    children: (0, MS.jsx)(DS.e, {
                      itemName: rt.itemName,
                      amount: rt.owned
                    })
                  }, rt.material)))
                })]
              }, tt.kind)))
            }), (0, MS.jsxs)("div", {
              className: NS()("SkyblockForgeAnvil", {
                Named: null === Zt || void 0 === Zt ? void 0 : Zt.named
              }),
              style: {
                "--tier": null === Zt ? "transparent" : nt.Z[Zt.enchantmentTier]
              },
              children: [(0, MS.jsxs)("div", {
                className: NS()("SkyblockForgeAltar", {
                  Forging: null !== it
                }),
                style: null === it ? void 0 : FN,
                children: [(0, MS.jsxs)("div", {
                  className: NS()("SkyblockForgeMount", {
                    Arrive: null !== Xt
                  }),
                  children: [null === Zt && (0, MS.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, MS.jsx)(DS.e, {
                      itemName: Lt.unformedSword,
                      amount: 0
                    })
                  }), null !== Zt && (0, MS.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Zt && null === it && (0, MS.jsx)("div", {
                    ref: Ut,
                    className: "SkyblockForgeFloat",
                    children: (0, MS.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: wt
                    })
                  }), null !== Zt && (0, MS.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: HB.map(((tt, rt) => (0, MS.jsx)("span", {
                      className: NS()({
                        Rune: "" !== tt.rune
                      }),
                      style: tt.style,
                      children: tt.rune
                    }, rt)))
                  }), null !== it && null !== Kt && (0, MS.jsxs)(MS.Fragment, {
                    children: [(0, MS.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, MS.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Kt.flames.map(((tt, rt) => (0, MS.jsx)("span", {
                        style: tt
                      }, rt)))
                    }), (0, MS.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Mt.current,
                      children: (0, MS.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: wt
                      })
                    }), (0, MS.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, MS.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Wt >= 4 || ft) && (0, MS.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, MS.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Kt.sparks.map(((tt, rt) => (0, MS.jsx)("span", {
                        style: tt
                      }, rt)))
                    }), (0, MS.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, MS.jsx)("p", {
                  className: NS()("SkyblockForgeStatus", null === (St = Lt.status) || void 0 === St ? void 0 : St.tone),
                  children: null === (Nt = Lt.status) || void 0 === Nt ? void 0 : Nt.text
                })]
              }), null === Zt && (0, MS.jsx)("p", {
                className: NS()("SkyblockForgeName Waiting", {
                  ArriveText: Qt
                }),
                children: Yt(Lt.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Zt && (0, MS.jsx)("h3", {
                ref: xt,
                className: NS()("SkyblockForgeName", {
                  ArriveText: Qt
                }),
                title: Zt.name,
                children: Zt.name
              }), (null === Zt || void 0 === Zt ? void 0 : Zt.named) && (0, MS.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Yt("skyblockGame:forgeSecret")
              }), (0, MS.jsxs)(hS.n, {
                className: "SkyblockForgeButton",
                disabled: !Lt.canForge,
                title: null === Zt ? void 0 : Yt("skyblockGame:forgeCoalOwned", {
                  owned: String(Lt.coalOwned)
                }),
                onClick: () => {
                  Mt.current = function(tt) {
                    const rt = null === tt ? "none" : getComputedStyle(tt).transform,
                      Bt = new DOMMatrixReadOnly("none" === rt ? void 0 : rt);
                    return {
                      "--settle-y": `${Bt.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Bt.b,Bt.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Ut.current), RB(), gt.forge(!(0, ar.d)())
                },
                children: [Yt("skyblockGame:forgeButton"), null !== Zt && (0, MS.jsxs)("span", {
                  className: NS()("SkyblockForgeCost", {
                    Short: Zt.coalShort
                  }),
                  children: [(0, MS.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, MS.jsx)(DS.e, {
                      itemName: VB.c,
                      amount: 0
                    })
                  }), Zt.coalCost]
                })]
              })]
            }), (0, MS.jsxs)("div", {
              className: NS()("SkyblockForgeDetails", {
                Named: null === Zt || void 0 === Zt ? void 0 : Zt.named
              }),
              children: [(0, MS.jsx)("p", {
                className: NS()("SkyblockForgeLore", {
                  ArriveText: Qt
                }),
                title: null === Zt || void 0 === Zt ? void 0 : Zt.lore,
                children: null === Zt || void 0 === Zt ? void 0 : Zt.lore
              }), (0, MS.jsxs)("dl", {
                className: NS()("SkyblockForgeStats", {
                  ArriveText: Qt
                }),
                children: [null === Zt && yN.map((tt => (0, MS.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, MS.jsx)("dt", {
                    children: Yt(tt)
                  }), (0, MS.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, tt))), null === Zt || void 0 === Zt ? void 0 : Zt.stats.map((tt => (0, MS.jsxs)("div", {
                  className: NS()("SkyblockForgeStat", {
                    Better: tt.better
                  }),
                  children: [(0, MS.jsx)("dt", {
                    children: tt.label
                  }), (0, MS.jsx)("dd", {
                    children: tt.value
                  })]
                }, tt.label)))]
              }), (0, MS.jsx)("ul", {
                className: NS()("SkyblockForgeEffects", {
                  ArriveText: Qt
                }),
                children: null === Zt || void 0 === Zt ? void 0 : Zt.effects.map((tt => (0, MS.jsx)("li", {
                  children: tt
                }, tt)))
              })]
            })]
          })]
        })
      })
    }
    var CN = Bt(65679);

    function VN(tt) {
      let {
        itemName: rt,
        amount: Bt,
        owned: kt
      } = tt;
      return (0, MS.jsxs)("span", {
        className: NS()("SmugglerPackPrice", {
          Short: Bt > kt
        }),
        children: [(0, MS.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, MS.jsx)(DS.e, {
            itemName: rt,
            amount: 0
          })
        }), (0, MS.jsx)("span", {
          children: (0, xS.f)(Bt)
        })]
      })
    }

    function TN(tt, rt) {
      return rt.justBought ? tt.justBought : rt.soldOut ? tt.soldOut : tt.buy
    }

    function uN(tt) {
      let {
        keys: rt,
        deal: Bt,
        pending: kt,
        boughtCount: St,
        onBuy: Nt
      } = tt;
      const {
        t: gt
      } = (0, nS.B)(), Lt = function(tt) {
        return tt.prices.every((tt => {
          let {
            amount: rt,
            owned: Bt
          } = tt;
          return rt <= Bt
        }))
      }(Bt);
      return (0, MS.jsxs)("div", {
        className: NS()("SmugglerPackPocket", {
          Bought: Bt.justBought,
          Unaffordable: !Lt,
          SoldOut: Bt.soldOut && !Bt.justBought
        }),
        children: [(0, MS.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, MS.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, MS.jsx)(DS.e, {
            itemName: Bt.itemName,
            amount: 0,
            enchantmentTier: Bt.enchantmentTier
          }), Bt.amount > 1 && (0, MS.jsx)("span", {
            className: "SmugglerPackAmount",
            children: gt(rt.amount, {
              amount: Bt.amount
            })
          })]
        }), (0, MS.jsx)("h3", {
          children: Bt.displayName
        }), (0, MS.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, MS.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Bt.prices.map((tt => (0, MS.jsx)(VN, {
              ...tt
            }, tt.itemName)))
          }), (0, MS.jsx)(hS.g, {
            className: "SmugglerPackBuy",
            disabled: Bt.soldOut || !Lt || kt,
            onClick: () => {
              Nt(Bt.slot)
            },
            children: gt(TN(rt, Bt))
          })]
        })]
      }, Bt.justBought ? St : 0)
    }

    function JN(tt) {
      let {
        keys: rt,
        open: Bt,
        onDismiss: kt,
        wallet: St,
        deals: Nt,
        rotatesAtMs: gt,
        status: Lt,
        pending: Yt,
        boughtCount: Dt,
        onBuy: dt,
        panelRef: xt,
        onKeyDown: nt
      } = tt;
      const {
        t: Ut
      } = (0, nS.B)(), Mt = (0, CN.d)(rt, gt, Bt);
      return (0, MS.jsx)(wS.d, {
        show: Bt,
        close: kt,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: xt,
          onKeyDown: nt,
          children: [(0, MS.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, MS.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, MS.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Ut(rt.title)
              }), (0, MS.jsx)("p", {
                children: Ut(rt.intro)
              })]
            }), (0, MS.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, MS.jsx)("div", {
                className: "SmugglerPackWallet",
                children: St.map((tt => {
                  let {
                    itemName: rt,
                    amount: Bt
                  } = tt;
                  return (0, MS.jsx)(VN, {
                    itemName: rt,
                    amount: Bt,
                    owned: Bt
                  }, rt)
                }))
              }), (0, MS.jsx)(hS.k, {
                onClick: kt
              })]
            })]
          }), (0, MS.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Nt.map((tt => (0, MS.jsx)(uN, {
              keys: rt,
              deal: tt,
              pending: Yt,
              boughtCount: Dt,
              onBuy: dt
            }, tt.slot)))
          }), (0, MS.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, MS.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Mt
            }), null !== Lt && (0, MS.jsx)("span", {
              className: NS()("SmugglerPackStatus", Lt.tone),
              children: Lt.text
            })]
          })]
        })
      })
    }
    const AN = "Doom Rivet",
      qN = "Doom Crest",
      zN = {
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

    function lN(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(Bk, rt.getSnapshot()),
        kt = jS();
      return Bt.enabled ? (0, MS.jsx)(JN, {
        keys: zN,
        open: Bt.open,
        onDismiss: rt.dismiss,
        wallet: [{
          itemName: AN,
          amount: Bt.rivetsOwned
        }, {
          itemName: qN,
          amount: Bt.crestsOwned
        }],
        deals: Bt.deals.map((tt => ({
          ...tt,
          prices: [{
            itemName: AN,
            amount: tt.rivets,
            owned: Bt.rivetsOwned
          }, {
            itemName: qN,
            amount: tt.crests,
            owned: Bt.crestsOwned
          }].filter((tt => {
            let {
              amount: rt
            } = tt;
            return rt > 0
          }))
        }))),
        rotatesAtMs: Bt.rotatesAtMs,
        status: Bt.status,
        pending: Bt.pending,
        boughtCount: Bt.boughtCount,
        onBuy: rt.buy,
        panelRef: kt,
        onKeyDown: OS
      }) : null
    }

    function oN(tt) {
      let {
        phase: rt,
        className: Bt
      } = tt;
      return (0, MS.jsx)("span", {
        className: NS()("SkyblockMoon", `Moon-${rt}`, Bt),
        "aria-hidden": "true"
      })
    }

    function eN(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(Nk, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)();
      return Bt.enabled ? (0, MS.jsx)(LS.i, {
        placement: "statBars",
        children: (0, MS.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: NS()("SkyblockPassageChip", Bt.open && "Open"),
          "aria-label": kt("skyblockGame:passageChipLabel", {
            phase: Bt.phaseName
          }),
          title: kt("skyblockGame:passageChipLabel", {
            phase: Bt.phaseName
          }),
          onMouseDown: tt => {
            tt.preventDefault()
          },
          onClick: rt.toggle,
          children: (0, MS.jsx)(oN, {
            phase: Bt.phase
          }, Bt.phase)
        })
      }) : null
    }

    function HN(tt) {
      let {
        fish: rt
      } = tt;
      return (0, MS.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, MS.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, MS.jsx)(DS.e, {
            itemName: rt.itemName,
            amount: 0
          })
        }), (0, MS.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, MS.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: rt.displayName
          }), (0, MS.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: rt.where
          })]
        })]
      })
    }

    function vN(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(Nk, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)(),
        St = jS();
      return Bt.enabled ? (0, MS.jsx)(wS.d, {
        show: Bt.open,
        close: rt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: St,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, MS.jsx)(oN, {
              phase: Bt.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: kt("skyblockGame:passageTitle")
              }), (0, MS.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Bt.phaseName
              })]
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              onClick: rt.dismiss
            })]
          }), (0, MS.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: kt("skyblockGame:passageIntro")
          }), (0, MS.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, MS.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, MS.jsx)("h3", {
                children: kt("skyblockGame:passageVisiting")
              }), (0, MS.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Bt.visitors.map((tt => (0, MS.jsx)(HN, {
                  fish: tt
                }, tt.itemName)))
              })]
            }), (0, MS.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Bt.resting && (0, MS.jsxs)(MS.Fragment, {
                children: [(0, MS.jsx)("h3", {
                  children: kt("skyblockGame:passageResting")
                }), (0, MS.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, MS.jsx)(HN, {
                    fish: Bt.resting
                  })
                })]
              }), (0, MS.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, MS.jsx)(oN, {
                  phase: Bt.nextPhase
                }), (0, MS.jsx)("span", {
                  children: Bt.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function IN() {
      return (0, MS.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((tt => (0, MS.jsx)("i", {
          style: {
            "--sparkle-index": tt
          }
        }, tt)))
      })
    }

    function GN(tt) {
      var rt;
      let {
        charm: Bt,
        view: kt,
        controller: St
      } = tt;
      const {
        t: Nt
      } = (0, nS.B)(), gt = kt.shop, Lt = (null === (rt = kt.sparkle) || void 0 === rt ? void 0 : rt.id) === Bt.id;
      return (0, MS.jsxs)("li", {
        className: NS()("SkyblockLampLightCharm", Bt.owned && "Owned", Bt.socketed && "Socketed"),
        children: [Lt && (0, MS.jsx)(IN, {}, kt.sparkle.count), (0, MS.jsx)("h4", {
          children: Bt.name
        }), (0, MS.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Bt.effect
        }), (0, MS.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Bt.lines.map((tt => (0, MS.jsxs)("li", {
            className: NS()("SkyblockLampLightOddsLine", "better" === tt.tone ? "Better" : "worse" === tt.tone ? "Worse" : "Same"),
            children: [(0, MS.jsx)("span", {
              className: "Before",
              children: tt.before
            }), (0, MS.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, MS.jsx)("span", {
              className: "After",
              children: tt.after
            })]
          }, tt.label)))
        }), (0, MS.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Bt.owned ? Bt.socketed ? (0, MS.jsxs)(MS.Fragment, {
            children: [(0, MS.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Nt("skyblockGame:lampLightSocketed")
            }), (0, MS.jsx)(hS.X, {
              disabled: !kt.canCommand,
              ariaLabel: Nt("skyblockGame:lampLightRemoveLabel", {
                charm: Bt.name
              }),
              onClick: () => {
                St.socket(null)
              },
              children: Nt("skyblockGame:lampLightRemove")
            })]
          }) : (0, MS.jsx)(hS.g, {
            disabled: !kt.canCommand || !gt.heldRod,
            ariaLabel: Nt("skyblockGame:lampLightSocketLabel", {
              charm: Bt.name
            }),
            onClick: () => {
              St.socket(Bt.id)
            },
            children: Nt("skyblockGame:lampLightSocket")
          }) : (0, MS.jsx)(hS.g, {
            disabled: !kt.canCommand || !Bt.affordable,
            ariaLabel: Nt("skyblockGame:lampLightBuyLabel", {
              item: Bt.name,
              cost: Bt.cost
            }),
            onClick: () => {
              St.buy(Bt.id)
            },
            children: Bt.cost
          })
        })]
      })
    }

    function RN(tt) {
      var rt;
      let {
        tint: Bt,
        view: kt,
        controller: St
      } = tt;
      const {
        t: Nt
      } = (0, nS.B)();
      return (0, MS.jsxs)("li", {
        className: NS()("SkyblockLampLightTint", Bt.wearing && "Wearing"),
        style: {
          "--tint-colour": Bt.colour
        },
        children: [(null === (rt = kt.sparkle) || void 0 === rt ? void 0 : rt.id) === Bt.id && (0, MS.jsx)(IN, {}, kt.sparkle.count), (0, MS.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, MS.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Bt.name
        }), Bt.wearing ? (0, MS.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Nt("skyblockGame:lampLightWearing")
        }) : (0, MS.jsx)(hS.g, {
          disabled: !kt.canCommand || !Bt.owned && !Bt.affordable,
          ariaLabel: Bt.owned ? Nt("skyblockGame:lampLightWearLabel", {
            tint: Bt.name
          }) : Nt("skyblockGame:lampLightBuyLabel", {
            item: Bt.name,
            cost: Bt.cost
          }),
          onClick: () => {
            Bt.owned ? St.wearTint(Bt.id) : St.buy(Bt.id)
          },
          children: Bt.owned ? Nt("skyblockGame:lampLightWear") : Bt.cost
        })]
      })
    }

    function EN(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(Kk, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)(),
        St = Bt.shop;
      return (0, MS.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, MS.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, MS.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Bt.balance
          }), (0, MS.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Bt.releasing,
            className: NS()("SkyblockLampLightSwitch", Bt.releasing && "On"),
            disabled: Bt.releasing ? "ready" !== Bt.status : !Bt.canCommand,
            onClick: () => {
              rt.setRelease(!Bt.releasing)
            },
            children: [(0, MS.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, MS.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), kt("skyblockGame:lampLightRelease")]
          }), (0, MS.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: kt("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Bt.notice && (0, MS.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Bt.notice
        }), null !== St && (0, MS.jsxs)(MS.Fragment, {
          children: [(0, MS.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, MS.jsx)("h3", {
              children: kt("skyblockGame:lampLightCharms")
            }), (0, MS.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: St.oddsFor
            }), (0, MS.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((tt => (0, MS.jsx)("button", {
                type: "button",
                "aria-pressed": Bt.situation === tt,
                className: NS()("SkyblockLampLightSituation", Bt.situation === tt && "Selected"),
                onClick: () => {
                  rt.setSituation(tt)
                },
                children: kt("open" === tt ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, tt)))
            })]
          }), !St.heldRod && (0, MS.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: kt("skyblockGame:lampLightHoldRod")
          }), (0, MS.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: St.charms.map((tt => (0, MS.jsx)(GN, {
              charm: tt,
              view: Bt,
              controller: rt
            }, tt.id)))
          }), (0, MS.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, MS.jsx)("h3", {
              children: kt("skyblockGame:lampLightTints")
            })
          }), (0, MS.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, MS.jsxs)("li", {
              className: NS()("SkyblockLampLightTint", "Islands", St.wearingIslandColours && "Wearing"),
              children: [(0, MS.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, MS.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: kt("skyblockGame:lampLightIslandColours")
              }), St.wearingIslandColours ? (0, MS.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: kt("skyblockGame:lampLightWearing")
              }) : (0, MS.jsx)(hS.g, {
                disabled: !Bt.canCommand,
                ariaLabel: kt("skyblockGame:lampLightWearLabel", {
                  tint: kt("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  rt.wearTint(null)
                },
                children: kt("skyblockGame:lampLightWear")
              })]
            }), St.tints.map((tt => (0, MS.jsx)(RN, {
              tint: tt,
              view: Bt,
              controller: rt
            }, tt.id)))]
          })]
        })]
      })
    }

    function tg(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(Kk, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)();
      return Bt.releasing ? (0, MS.jsx)(LS.i, {
        children: (0, MS.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            rt.setRelease(!1)
          },
          children: [(0, MS.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, MS.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [kt("skyblockGame:lampLightReleasing"), " \xb7 ", Bt.balance]
          }), (0, MS.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: kt("skyblockGame:lampLightKeepCatches")
          }), null !== Bt.gained && (0, MS.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Bt.gained.text
          }, Bt.gained.count)]
        })
      }) : null
    }

    function rg(tt) {
      let {
        island: rt,
        view: Bt,
        aim: kt
      } = tt;
      const {
        t: St
      } = (0, nS.B)(), Nt = rt.featuredFish;
      return (0, MS.jsxs)("li", {
        className: NS()("SkyblockKeepersChairIsland", `Island-${rt.id}`, rt.favoured && "Aimed", !rt.relit && "Dark"),
        children: [(0, MS.jsx)("h3", {
          children: rt.name
        }), rt.relit && null !== Nt ? (0, MS.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, MS.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: St("skyblockGame:keepersChairTideNotice")
          }), (0, MS.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, MS.jsx)(DS.e, {
              itemName: Nt.itemName,
              amount: 0
            })
          }), (0, MS.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Nt.displayName
          })]
        }) : (0, MS.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, MS.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: St("skyblockGame:keepersChairDark")
          })
        }), rt.relit && (rt.favoured ? (0, MS.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: St("skyblockGame:keepersChairAimed")
        }) : (0, MS.jsx)(hS.g, {
          className: "SkyblockKeepersChairAim",
          disabled: !Bt.canAim,
          ariaLabel: St("skyblockGame:keepersChairAimLabel", {
            island: rt.name
          }),
          onClick: () => {
            kt(rt.id)
          },
          children: St("skyblockGame:keepersChairAim")
        }))]
      }, rt.favoured ? Bt.aimedCount : 0)
    }

    function Bg(tt) {
      let {
        controller: rt,
        lampLight: Bt
      } = tt;
      const kt = (0, US.g)(dk, rt.getSnapshot()),
        St = (0, US.g)(Kk, Bt.getSnapshot()),
        [Nt, gt] = (0, Ot.useState)("lamp"),
        {
          t: Lt
        } = (0, nS.B)(),
        Yt = jS();
      if (!kt.enabled) return null;
      const Dt = "light" === Nt && St.enabled;
      return (0, MS.jsx)(wS.d, {
        show: kt.open,
        close: rt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: NS()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Dt && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Yt,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Lt("skyblockGame:keepersChairTitle")
              }), (0, MS.jsx)("p", {
                children: Lt(Dt ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              ariaLabel: Lt("skyblockGame:keepersChairClose"),
              onClick: rt.dismiss
            })]
          }), St.enabled && (0, MS.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((tt => (0, MS.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === tt === Dt,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === tt === Dt ? "true" : void 0,
              className: NS()("SkyblockKeepersChairTab", "light" === tt === Dt && "Selected"),
              onClick: () => {
                gt(tt)
              },
              children: [Lt("lamp" === tt ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === tt && (0, MS.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: St.balance
              })]
            }, tt)))
          }), (0, MS.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: Dt ? (0, MS.jsx)(EN, {
              controller: Bt
            }) : (0, MS.jsx)(kg, {
              view: kt,
              controller: rt
            })
          })]
        })
      })
    }

    function kg(tt) {
      let {
        view: rt,
        controller: Bt
      } = tt;
      const {
        t: kt
      } = (0, nS.B)();
      return (0, MS.jsxs)(MS.Fragment, {
        children: [(0, MS.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: rt.islands.map((tt => (0, MS.jsx)(rg, {
            island: tt,
            view: rt,
            aim: Bt.aim
          }, tt.id)))
        }), null !== rt.almanac && (0, MS.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, MS.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: kt("skyblockGame:passageTitle")
          }), (0, MS.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, MS.jsx)(oN, {
              phase: rt.almanac.phase
            }), rt.almanac.phaseName]
          }), (0, MS.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, MS.jsx)(oN, {
              phase: rt.almanac.nextPhase
            }), rt.almanac.next]
          })]
        }), (0, MS.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, MS.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: kt("skyblockGame:keepersChairFavour")
          }), rt.aimed && (0, MS.jsx)(hS.X, {
            className: "SkyblockKeepersChairRest",
            disabled: !rt.canAim,
            onClick: () => {
              Bt.aim(null)
            },
            children: kt("skyblockGame:keepersChairRest")
          })]
        }), null !== rt.status && (0, MS.jsx)("p", {
          className: NS()("SkyblockKeepersChairStatus", "refused" === rt.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: rt.status.text
        })]
      })
    }

    function Sg(tt) {
      let {
        controller: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)(), kt = (0, US.g)(nk, rt.getSnapshot());
      if (!kt.enabled) return null;
      const St = kt.freshCount > 0 ? Bt("skyblockGame:reachLogOpenNews", {
        count: kt.freshCount
      }) : Bt("skyblockGame:reachLogOpen");
      return (0, MS.jsx)(LS.i, {
        placement: "statBars",
        children: (0, MS.jsxs)("button", {
          type: "button",
          className: NS()("SkyblockReachLogButton", kt.freshCount > 0 && "HasNews", kt.pending && "Pending"),
          "aria-label": St,
          title: St,
          onClick: rt.ask,
          children: [kt.news && (0, MS.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${kt.newsToken}`), (0, MS.jsx)("span", {
            className: NS()("SkyblockReachLogIcon", kt.news && "Jump"),
            "aria-hidden": "true",
            children: (0, MS.jsx)(DS.e, {
              itemName: Mk,
              amount: 0
            })
          }, `icon:${kt.newsToken}`), kt.freshCount > 0 && (0, MS.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: kt.freshCount
          })]
        })
      })
    }

    function Ng(tt) {
      let {
        gift: rt
      } = tt;
      return (0, MS.jsx)("li", {
        className: NS()("SkyblockRegularsGift", rt.given && "Given"),
        children: rt.text
      })
    }

    function gg(tt) {
      let {
        regular: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)();
      return (0, MS.jsxs)("li", {
        className: NS()("SkyblockRegularsCard", rt.tagged ? "Tagged" : "Untagged", rt.resting && "Resting"),
        children: [(0, MS.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, MS.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: rt.fishName,
            children: (0, MS.jsx)(DS.e, {
              itemName: rt.itemName,
              amount: 0
            })
          }), (0, MS.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, MS.jsx)("h3", {
              children: rt.name
            }), (0, MS.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: rt.fishName
            })]
          })]
        }), (0, MS.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: rt.line
        }), (0, MS.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, MS.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: rt.size
          }), rt.tagged && (0, MS.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: rt.resting ? Bt("skyblockGame:regularsResting") : rt.meetings
          })]
        }), (0, MS.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: rt.chance
        }), (0, MS.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: rt.gifts.map((tt => (0, MS.jsx)(Ng, {
            gift: tt
          }, tt.text)))
        }), rt.history.length > 0 && (0, MS.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: rt.history.map(((tt, rt) => (0, MS.jsx)("li", {
            children: tt
          }, rt)))
        })]
      })
    }

    function Lg(tt) {
      let {
        controller: rt,
        island: Bt
      } = tt;
      const {
        t: kt
      } = (0, nS.B)(), St = (0, US.g)(Vk, rt.getSnapshot()), Nt = St.islands.find((tt => tt.id === Bt));
      if (!St.enabled || void 0 === Nt) return null;
      const gt = kt("skyblockGame:regularsOpen");
      return (0, MS.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": gt,
        title: gt,
        onClick: () => {
          rt.openIsland(Bt)
        },
        children: [(0, MS.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: kt("skyblockGame:regularsTitle")
        }), Nt.regulars.map((tt => (0, MS.jsx)("span", {
          className: NS()("SkyblockRegularsStripIcon", tt.tagged && "Tagged"),
          title: tt.name,
          children: (0, MS.jsx)(DS.e, {
            itemName: tt.itemName,
            amount: 0
          })
        }, tt.id)))]
      })
    }

    function Yg(tt) {
      var rt;
      let {
        controller: Bt
      } = tt;
      const kt = (0, US.g)(Vk, Bt.getSnapshot()),
        {
          t: St
        } = (0, nS.B)(),
        Nt = jS();
      if (!kt.enabled) return null;
      const gt = null !== (rt = kt.islands.find((tt => tt.id === kt.selected))) && void 0 !== rt ? rt : null;
      return (0, MS.jsx)(wS.d, {
        show: kt.open,
        close: Bt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Nt,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: St("skyblockGame:regularsTitle")
              }), (0, MS.jsx)("p", {
                children: St("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              onClick: Bt.dismiss
            })]
          }), (0, MS.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: kt.islands.map((tt => {
              const rt = tt.id === kt.selected;
              return (0, MS.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": rt,
                "data-pad-tab": !0,
                "data-pad-selected": rt ? "true" : void 0,
                className: NS()("SkyblockReachLogTab", `Island-${tt.id}`, rt && "Selected", tt.charm.given && "GoldPage"),
                onClick: () => {
                  Bt.selectIsland(tt.id)
                },
                children: (0, MS.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: tt.name
                })
              }, tt.id)
            }))
          }), (0, MS.jsxs)("div", {
            className: NS()("SkyblockRegularsPage", null !== gt && `Island-${gt.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, MS.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: St("skyblockGame:regularsHow")
            }), null !== gt && (0, MS.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: gt.regulars.map((tt => (0, MS.jsx)(gg, {
                regular: tt
              }, tt.id)))
            })]
          }), null !== gt && (0, MS.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, MS.jsx)("span", {
              className: NS()("SkyblockRegularsCharm", gt.charm.given && "Given"),
              children: gt.charm.text
            })
          })]
        })
      })
    }
    const Dg = [{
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
      dg = Array.from({
        length: 6
      }, ((tt, rt) => ({
        "--x": `${(88*(.618034*rt%1)).toFixed(1)}%`,
        "--y": `${(10+37*rt%70).toFixed(1)}%`,
        "--size": 7 + rt % 3 * 3 + "rem",
        "--drift-x": 3 * (rt % 3 - 1) + "rem",
        "--drift-y": 2 * (rt % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + rt % 4 * 3 + "s",
        "--delay": 2.5 * -rt + "s"
      }))),
      xg = Array.from({
        length: 14
      }, ((tt, rt) => ({
        "--left": `${(3+94*((.618034*rt+.3)%1)).toFixed(1)}%`,
        "--size": 4 + rt % 4 * 2 + "px",
        "--sway": rt % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*rt%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*rt%12).toFixed(2)}s`
      }))),
      ng = (0, Ot.memo)((function(tt) {
        let {
          island: rt
        } = tt;
        return (0, MS.jsxs)("div", {
          className: NS()("SkyblockReachLogDepths", null !== rt && `Island-${rt}`),
          "aria-hidden": "true",
          children: [Dg.map(((tt, rt) => (0, MS.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: tt
          }, `shaft${rt}`))), dg.map(((tt, rt) => (0, MS.jsx)("span", {
            className: NS()("SkyblockReachLogMote", rt % 2 === 1 && "Violet"),
            style: tt
          }, `mote${rt}`))), xg.map(((tt, rt) => (0, MS.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: tt
          }, `bubble${rt}`)))]
        })
      })),
      Ug = 100;

    function Mg(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)();
      if (null === rt || 0 === rt.total) return null;
      const kt = Ug * rt.aspect,
        St = Bt("skyblockGame:hiddenWatersCount", {
          found: rt.found,
          total: rt.total
        });
      return (0, MS.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Bt("skyblockGame:hiddenWatersTitle")}: ${St}`,
        children: [(0, MS.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${kt}`,
          "aria-hidden": "true",
          children: [rt.islands.map(((tt, rt) => (0, MS.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (tt.left + tt.width / 2) * Ug,
            cy: (tt.top + tt.height / 2) * kt,
            rx: tt.width / 2 * Ug,
            ry: tt.height / 2 * kt
          }, rt))), rt.pins.map(((tt, rt) => (0, MS.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: tt.left * Ug,
            cy: tt.top * kt,
            r: 13
          }, rt)))]
        }), (0, MS.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, MS.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Bt("skyblockGame:hiddenWatersTitle")
          }), (0, MS.jsx)("span", {
            className: rt.found === rt.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: St
          })]
        })]
      })
    }

    function ig(tt) {
      let {
        view: rt,
        island: Bt
      } = tt;
      const {
        t: kt
      } = (0, nS.B)(), St = null === rt || void 0 === rt ? void 0 : rt.glimpses.get(Bt);
      return void 0 === St || 0 === St.length ? null : (0, MS.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, MS.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: kt("skyblockGame:hiddenWatersGlimpsed")
        }), (0, MS.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: St.map((tt => (0, MS.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, MS.jsx)(DS.e, {
              itemName: tt,
              amount: 0
            })
          }, tt)))
        })]
      })
    }
    const Wg = ["Bronze", "Silver", "Gold"],
      fg = [{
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
      Kg = fg.slice(0, 2);

    function Zg(tt) {
      return tt ? fg : Kg
    }

    function Xg(tt) {
      let {
        fish: rt,
        letGoShown: Bt
      } = tt;
      const {
        t: kt
      } = (0, nS.B)();
      return (0, MS.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Wg.map(((tt, Bt) => {
          const St = Bt < rt.marks;
          return (0, MS.jsx)("span", {
            className: NS()("SkyblockReachLogPip", tt, St && "Earned", St && rt.fresh && Bt === rt.marks - 1 && "Newest"),
            title: kt(Uk[Bt])
          }, tt)
        })), (0, MS.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Zg(Bt).map(((tt, Bt) => (0, MS.jsx)("span", {
          className: NS()("SkyblockReachLogRibbon", tt.className, !0 === rt.ribbons[Bt] && "Earned"),
          title: kt(tt.titleKey)
        }, tt.className)))]
      })
    }

    function Qg(tt) {
      let {
        letGoShown: rt,
        haloShown: Bt
      } = tt;
      const {
        t: kt
      } = (0, nS.B)();
      return (0, MS.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, MS.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kt("skyblockGame:reachLogMarks"),
          children: [(0, MS.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), kt("skyblockGame:reachLogLegendMarks")]
        }), Zg(rt).map((tt => (0, MS.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kt(tt.titleKey),
          children: [(0, MS.jsx)("span", {
            className: NS()("SkyblockReachLogRibbon", tt.className, "Earned")
          }), kt(tt.legendKey)]
        }, tt.className))), (0, MS.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kt("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, MS.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), kt("skyblockGame:reachLogLegendGlimmer")]
        }), Bt && (0, MS.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: kt("skyblockGame:reachLogHaloTitle"),
          children: [(0, MS.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), kt("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function wg(tt) {
      let {
        returner: rt
      } = tt;
      return (0, MS.jsxs)("div", {
        className: NS()("SkyblockReachLogReturner", rt.back && "Back"),
        children: [(0, MS.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, MS.jsx)(DS.e, {
            itemName: rt.itemName,
            amount: 0
          })
        }), (0, MS.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: rt.line
        })]
      })
    }

    function hg(tt) {
      let {
        fish: rt,
        letGoShown: Bt
      } = tt;
      const {
        t: kt
      } = (0, nS.B)();
      return (0, MS.jsxs)("li", {
        className: NS()("SkyblockReachLogCard", rt.caught ? "Caught" : "Unknown", rt.marks >= 3 && "GoldCard", rt.fresh && "Fresh", rt.visitor && "Visitor"),
        children: [rt.visitor && (0, MS.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: kt("skyblockGame:reachLogVisitor")
        }), rt.fresh && Array.from({
          length: 4
        }, ((tt, rt) => (0, MS.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, rt))), (0, MS.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [rt.halo && (0, MS.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: kt("skyblockGame:reachLogHaloTitle")
          }), (0, MS.jsx)(DS.e, {
            itemName: rt.itemName,
            amount: 0
          }), rt.glimmer && (0, MS.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: kt("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, MS.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: rt.name
        }), (0, MS.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: rt.chance
        }), (0, MS.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: rt.best
        }), (0, MS.jsx)(Xg, {
          fish: rt,
          letGoShown: Bt
        })]
      })
    }

    function Og(tt) {
      let {
        page: rt,
        letGoShown: Bt,
        hiddenWaters: kt
      } = tt;
      const {
        t: St
      } = (0, nS.B)();
      return rt.awake ? (0, MS.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: rt.fish.map((tt => (0, MS.jsx)(hg, {
          fish: tt,
          letGoShown: Bt
        }, tt.itemName)))
      }) : (0, MS.jsxs)(MS.Fragment, {
        children: [(0, MS.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: St("skyblockGame:reachLogAsleep")
        }), (0, MS.jsx)(ig, {
          view: kt,
          island: rt.id
        })]
      })
    }

    function jg(tt) {
      var rt, Bt;
      let {
        controller: kt,
        regulars: St,
        hiddenWaters: Nt
      } = tt;
      const gt = (0, US.g)(nk, kt.getSnapshot()),
        Lt = function(tt) {
          return (0, US.g)(qk, tt.getSnapshot())
        }(Nt),
        Yt = (0, US.g)(Vk, St.getSnapshot()),
        {
          t: Dt
        } = (0, nS.B)(),
        dt = jS();
      if (!gt.enabled) return null;
      const xt = null !== (rt = gt.pages.find((tt => tt.id === gt.selected))) && void 0 !== rt ? rt : null;
      return (0, MS.jsx)(wS.d, {
        show: gt.open,
        close: kt.dismiss,
        togglePointerLock: !1,
        className: NS()("SkyblockSkillsOverlay", Yt.open && "SkyblockReachLogUnderLedger"),
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: dt,
          onKeyDown: OS,
          children: [(0, MS.jsx)(ng, {
            island: null !== (Bt = null === xt || void 0 === xt ? void 0 : xt.id) && void 0 !== Bt ? Bt : null
          }), (0, MS.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Dt("skyblockGame:reachLogTitle")
              }), (0, MS.jsx)("p", {
                children: Dt("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, MS.jsx)(Mg, {
              view: Lt
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              onClick: kt.dismiss
            })]
          }), (0, MS.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: gt.pages.map((tt => {
              const rt = tt.id === gt.selected,
                Bt = tt.fish.some((tt => tt.fresh));
              return (0, MS.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": rt,
                "data-pad-tab": !0,
                "data-pad-selected": rt ? "true" : void 0,
                className: NS()("SkyblockReachLogTab", `Island-${tt.id}`, rt && "Selected", !tt.awake && "Asleep", tt.gold && "GoldPage", Bt && "HasNews"),
                onClick: () => {
                  kt.selectPage(tt.id)
                },
                children: [(0, MS.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: tt.name
                }), tt.awake && (0, MS.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Dt("skyblockGame:reachLogCaughtCount", {
                    caught: tt.caught,
                    total: tt.total
                  })
                })]
              }, tt.id)
            }))
          }), (0, MS.jsxs)("div", {
            className: NS()("SkyblockReachLogPage", null !== xt && `Island-${xt.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== xt && (0, MS.jsx)(Og, {
              page: xt,
              letGoShown: gt.letGoShown,
              hiddenWaters: Lt
            }), !0 === (null === xt || void 0 === xt ? void 0 : xt.awake) && null !== xt.returner && (0, MS.jsx)(wg, {
              returner: xt.returner
            }), !0 === (null === xt || void 0 === xt ? void 0 : xt.awake) && (0, MS.jsx)(Lg, {
              controller: St,
              island: xt.id
            })]
          }), (0, MS.jsx)("footer", {
            className: NS()("SkyblockReachLogFooter", null !== xt && `Island-${xt.id}`, !0 === (null === xt || void 0 === xt ? void 0 : xt.gold) && "GoldPage"),
            children: !0 === (null === xt || void 0 === xt ? void 0 : xt.gold) ? (0, MS.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Dt("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, MS.jsxs)(MS.Fragment, {
              children: [(0, MS.jsx)(Qg, {
                letGoShown: gt.letGoShown,
                haloShown: !0 === (null === xt || void 0 === xt ? void 0 : xt.fish.some((tt => tt.halo)))
              }), (0, MS.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Dt("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Pg = Bt(8131);

    function cg(tt) {
      let {
        conversation: rt,
        completedLabel: Bt
      } = tt;
      return (0, MS.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, MS.jsxs)("header", {
          children: [(0, MS.jsx)("h3", {
            children: rt.questName
          }), rt.completed && (0, MS.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Bt
          })]
        }), rt.lines.map((tt => (0, MS.jsx)(Pg.b, {
          display: tt.display
        }, tt.key)))]
      })
    }

    function bg(tt) {
      let {
        controller: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)(), kt = (0, US.g)(lk, rt.getSnapshot()), St = jS();
      if (!kt.enabled) return null;
      const Nt = !kt.loading && 0 === kt.conversations.length;
      return (0, MS.jsx)(wS.d, {
        show: kt.open,
        close: rt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: St,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Bt("skyblockDialogue:title")
              }), (0, MS.jsx)("p", {
                children: Bt("skyblockDialogue:intro")
              })]
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              onClick: rt.dismiss
            })]
          }), (0, MS.jsxs)("div", {
            className: NS()("SkyblockDialogueBody", {
              SingleColumn: null !== kt.questFocus || 0 === kt.characters.length
            }),
            children: [null === kt.questFocus && kt.characters.length > 0 && (0, MS.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: kt.characters.map((tt => (0, MS.jsx)(hS.g, {
                className: NS()("SkyblockDialogueCharacter", {
                  Selected: tt.selected
                }),
                onClick: () => {
                  rt.selectCharacter(tt.id)
                },
                children: (0, MS.jsx)(dS.c, {
                  text: tt.styling
                })
              }, tt.id)))
            }), (0, MS.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== kt.questFocus && (0, MS.jsx)(hS.g, {
                className: "SkyblockDialogueBack",
                onClick: rt.showCharacters,
                children: Bt("skyblockDialogue:allCharacters")
              }), kt.loading && (0, MS.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Bt("skyblockDialogue:loading")
              }), Nt && (0, MS.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Bt(null === kt.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), kt.conversations.map((tt => (0, MS.jsx)(cg, {
                conversation: tt,
                completedLabel: kt.completedLabel
              }, tt.questId)))]
            })]
          })]
        })
      })
    }

    function mg(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(Gk, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)(),
        St = jS();
      return Bt.enabled ? (0, MS.jsx)(wS.d, {
        show: Bt.open,
        close: rt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: St,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: kt("skyblockGame:autographBook")
              }), (0, MS.jsx)("p", {
                children: kt("skyblockGame:autographBookIntro")
              })]
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              onClick: rt.dismiss
            })]
          }), (0, MS.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, MS.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, MS.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, MS.jsx)("strong", {
                  children: Bt.total
                }), (0, MS.jsx)("span", {
                  children: kt("skyblockGame:autographTotal")
                })]
              }), (0, MS.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, MS.jsx)("strong", {
                  children: Bt.rankTotal
                }), (0, MS.jsx)("span", {
                  children: kt("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Bt.entries.length ? (0, MS.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: kt("skyblockGame:autographBookEmpty")
            }) : (0, MS.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Bt.entries.map((tt => (0, MS.jsxs)("li", {
                className: NS()("SkyblockAutograph", {
                  Ranked: null !== tt.rank
                }),
                style: null === tt.rank ? void 0 : {
                  color: tt.rank.colour
                },
                children: [null !== tt.rank && (0, MS.jsx)(lS.b, {
                  className: "SkyblockAutographRankIcon",
                  name: tt.rank.icon,
                  kit: (0, lS.e)(tt.rank.icon)
                }), (0, MS.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, MS.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: tt.name
                  }), (0, MS.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== tt.rank && (0, MS.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: tt.rank.label
                    }), (0, MS.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: tt.signedOn
                    })]
                  })]
                })]
              }, tt.key)))
            })]
          })]
        })
      }) : null
    }
    const yg = (0, Ot.memo)((function(tt) {
        let {
          controller: rt
        } = tt;
        return (0, MS.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: rt.display.mountWaypoint,
          children: [(0, MS.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, MS.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, MS.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, MS.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, MS.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, MS.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Fg = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function pg(tt) {
      return "next" === tt.phase ? "\u2192" : Fg[tt.kind]
    }
    const ag = (0, Ot.memo)((function(tt) {
      let {
        controller: rt,
        display: Bt
      } = tt;
      const kt = (0, US.g)(vr, rt.getNotificationSnapshot()),
        [St, Nt] = (0, Ot.useState)(!1);
      return (0, US.e)("qteStateUpdated", (tt => {
        Nt(tt.isActive)
      })), (0, MS.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (St ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [kt && (0, MS.jsxs)("div", {
          className: `SkyblockQuestNotification ${kt.kind} ${kt.phase}`,
          style: {
            "--quest-notification-duration": `${kt.durationMs}ms`,
            ...kt.accent && {
              "--quest-notification-accent": kt.accent
            }
          },
          children: [(0, MS.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (kt.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, MS.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: pg(kt)
            }), kt.iconItem && (0, MS.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, MS.jsx)(DS.e, {
                itemName: kt.iconItem,
                amount: 0
              })
            })]
          }), (0, MS.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, MS.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: kt.title
            }), (0, MS.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, MS.jsx)(VS.d, {
                text: kt.name
              })
            }), kt.description && (0, MS.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, MS.jsx)(VS.d, {
                text: kt.description
              })
            }), kt.reward && (0, MS.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, MS.jsx)(VS.d, {
                text: kt.reward
              })
            })]
          })]
        }, kt.token), (null === kt || void 0 === kt ? void 0 : kt.waypointNameKey) && (0, MS.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": kt.waypointNameKey,
          "data-notification-token": kt.token,
          ref: Bt.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${kt.token}`)]
      })
    }));

    function sg(tt) {
      const rt = parseInt(tt.replace("#", ""), 16);
      return `${rt>>16&255}, ${rt>>8&255}, ${255&rt}`
    }
    const Cg = (0, Ot.memo)((function(tt) {
      let {
        controller: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)(), kt = (0, US.g)(QB, rt.getSnapshot());
      if (!kt) return null;
      const St = "arrival" === kt.phase;
      return (0, MS.jsxs)("div", {
        className: NS()("SkyblockPortalTransit", {
          Departure: !St,
          Arrival: St
        }),
        style: {
          "--portal-rgb": sg(kt.colour),
          "--portal-duration": `${kt.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, MS.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, MS.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            rt.finishArrival(kt.token)
          }
        }), (0, MS.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, MS.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !St && (0, MS.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Bt("skyblockGame:portalTransitHeading")
          }), (0, MS.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Bt(kt.zoneNameKey)
          })]
        })]
      }, kt.token)
    }));

    function Vg() {
      const tt = document.querySelector(".SkyblockHudCoins"),
        rt = null === tt || void 0 === tt ? void 0 : tt.getBoundingClientRect();
      return rt && rt.width > 0 ? {
        x: rt.left + Math.min(rt.width, 24) / 2,
        y: rt.top + rt.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Tg(tt) {
      return {
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2
      }
    }

    function ug() {
      var tt;
      const rt = null === (tt = document.querySelector(".HotBar")) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
      return rt && rt.width > 0 ? Tg(rt) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Jg(tt) {
      let {
        items: rt,
        origins: Bt,
        target: kt
      } = tt;
      return (0, MS.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: rt.map(((tt, rt) => {
          const St = Bt[rt];
          return (0, MS.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${St.x}px`,
              top: `${St.y}px`,
              "--item-dx": kt.x - St.x + "px",
              "--item-dy": kt.y - St.y + "px",
              "--item-delay": 2e3 + 160 * rt + "ms",
              "--item-flight": "700ms"
            },
            children: (0, MS.jsx)(DS.e, {
              itemName: tt.dailyRewardItemName,
              amount: 0
            })
          }, tt.dailyRewardItemName)
        }))
      })
    }

    function Ag(tt, rt) {
      const Bt = -Math.PI / 2 + 1.25 * (tt / (rt - 1) * 2 - 1),
        kt = 70 + tt % 3 * 22;
      return {
        x: Math.cos(Bt) * kt,
        y: Math.sin(Bt) * kt * .7
      }
    }

    function qg(tt) {
      let {
        origin: rt,
        target: Bt,
        count: kt
      } = tt;
      const St = [];
      for (let Nt = 0; Nt < kt; Nt++) {
        const tt = Ag(Nt, kt);
        St.push((0, MS.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${rt.x}px`,
            top: `${rt.y}px`,
            "--coin-bx": `${tt.x}px`,
            "--coin-by": `${tt.y}px`,
            "--coin-dx": Bt.x - rt.x + "px",
            "--coin-dy": Bt.y - rt.y + "px",
            "--coin-delay": `${cB(Nt,kt)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, MS.jsx)(DS.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Nt))
      }
      return (0, MS.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: St
      })
    }

    function zg(tt) {
      let {
        day: rt
      } = tt;
      const Bt = jt[rt - 1];
      return (0, MS.jsxs)(MS.Fragment, {
        children: [(0, MS.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, MS.jsx)(DS.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, xS.f)(Bt.dailyRewardCoins)]
        }), Bt.dailyRewardItems.map((tt => (0, MS.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, MS.jsx)(DS.e, {
            itemName: tt.dailyRewardItemName,
            amount: 0
          }), "\xd7", tt.dailyRewardItemAmount]
        }, tt.dailyRewardItemName)))]
      })
    }

    function lg(tt) {
      let {
        day: rt
      } = tt;
      const Bt = ct(rt);
      return (0, MS.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: jt.map(((tt, kt) => {
          const St = kt + 1;
          return (0, MS.jsxs)("li", {
            className: NS()("SkyblockDailyRewardTile", {
              Claimed: St < rt && St !== Bt,
              Today: St === rt,
              Tomorrow: St === Bt,
              Jackpot: St === Pt
            }),
            children: [(0, MS.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: St
            }), (0, MS.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, MS.jsx)(DS.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, xS.f)(tt.dailyRewardCoins)]
            }), tt.dailyRewardItems.map((tt => (0, MS.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, MS.jsx)(DS.e, {
                itemName: tt.dailyRewardItemName,
                amount: 0
              }), "\xd7", tt.dailyRewardItemAmount]
            }, tt.dailyRewardItemName)))]
          }, St)
        }))
      })
    }

    function og(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)(), kt = (0, Ot.useRef)(null), St = (0, Ot.useRef)(null), [Nt, gt] = (0, Ot.useState)(null);
      (0, Ot.useLayoutEffect)((() => {
        var tt;
        const rt = null === (tt = kt.current) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
        if (rt) {
          var Bt, Nt;
          const tt = Array.from(null !== (Bt = null === (Nt = St.current) || void 0 === Nt ? void 0 : Nt.children) && void 0 !== Bt ? Bt : [], (tt => Tg(tt.getBoundingClientRect())));
          gt({
            origin: Tg(rt),
            target: Vg(),
            itemOrigins: tt,
            itemTarget: ug()
          })
        }
      }), []);
      const Lt = ct(rt.day),
        Yt = function(tt, rt) {
          const [Bt, kt] = (0, Ot.useState)((() => (0, ar.d)() ? tt : 0));
          return (0, Ot.useEffect)((() => {
            if ((0, ar.d)()) return;
            const Bt = performance.now();
            let St = 0;
            const Nt = gt => {
              const Lt = Math.min(Math.max((gt - Bt) / rt, 0), 1);
              kt(Math.round(tt * (1 - (1 - Lt) ** 3))), Lt < 1 && (St = requestAnimationFrame(Nt))
            };
            return St = requestAnimationFrame(Nt), () => {
              cancelAnimationFrame(St)
            }
          }), [tt, rt]), Bt
        }(rt.coins, 450);
      return (0, MS.jsxs)("div", {
        className: NS()("SkyblockDailyReward", {
          Jackpot: rt.day === Pt
        }),
        style: {
          "--daily-duration": `${rt.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, MS.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, MS.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, MS.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, MS.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Bt("skyblockGame:dailyRewardTitle")
            }), (0, MS.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Bt("skyblockGame:dailyRewardDay", {
                day: String(rt.day)
              })
            })]
          }), (0, MS.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: kt,
            children: [(0, MS.jsx)(DS.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, MS.jsxs)("span", {
              children: ["+", (0, xS.f)(Yt)]
            })]
          }), rt.items.length > 0 && (0, MS.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: St,
            children: rt.items.map((tt => (0, MS.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, MS.jsx)(DS.e, {
                itemName: tt.dailyRewardItemName,
                amount: 0
              }), "\xd7", tt.dailyRewardItemAmount]
            }, tt.dailyRewardItemName)))
          }), (0, MS.jsx)(lg, {
            day: rt.day
          }), (0, MS.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Bt("skyblockGame:dailyRewardComeBack"), (0, MS.jsx)(zg, {
              day: Lt
            })]
          })]
        }), null !== Nt && (0, MS.jsx)(qg, {
          origin: Nt.origin,
          target: Nt.target,
          count: rt.flyingCoins
        }), null !== Nt && Nt.itemOrigins.length === rt.items.length && (0, MS.jsx)(Jg, {
          items: rt.items,
          origins: Nt.itemOrigins,
          target: Nt.itemTarget
        })]
      })
    }
    const eg = (0, Ot.memo)((function(tt) {
        let {
          controller: rt
        } = tt;
        const Bt = (0, US.g)(OB, rt.getSnapshot());
        return Bt ? (0, MS.jsx)(og, {
          view: Bt
        }, Bt.token) : null
      })),
      Hg = "Gold Coin";

    function vg(tt) {
      return 650 + 220 * tt
    }

    function Ig(tt) {
      return {
        "--letter-delay": `${vg(tt)}ms`,
        "--letter-land": `${vg(tt)+300}ms`
      }
    }

    function Gg(tt) {
      let {
        letterCount: rt
      } = tt;
      return (0, MS.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, MS.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, MS.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, MS.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: rt
        }, ((tt, rt) => (0, MS.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Ig(rt),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, rt)))]
      })
    }

    function Rg(tt) {
      var rt, Bt, kt;
      let {
        letter: St,
        index: Nt
      } = tt;
      const {
        t: gt
      } = (0, nS.B)(), Lt = null !== (rt = null === (Bt = St.items[0]) || void 0 === Bt ? void 0 : Bt.itemName) && void 0 !== rt ? rt : Hg;
      return (0, MS.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Ig(Nt),
        children: [(0, MS.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, MS.jsx)(DS.e, {
            itemName: Lt,
            amount: 0
          })
        }), (0, MS.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: gt(St.reasonKey, null !== (kt = St.reasonParams) && void 0 !== kt ? kt : void 0)
        }), (0, MS.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [St.coins > 0 && (0, MS.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, MS.jsx)(DS.e, {
              itemName: Hg,
              amount: 0
            }), "+", (0, xS.f)(St.coins)]
          }), St.items.map(((tt, rt) => (0, MS.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, MS.jsx)(DS.e, {
              itemName: tt.itemName,
              amount: 0
            }), tt.label, " \xd7", tt.amount]
          }, rt)))]
        })]
      })
    }

    function Eg(tt) {
      let {
        view: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)();
      return (0, MS.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${rt.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${vg(rt.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, MS.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, MS.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, MS.jsx)(Gg, {
              letterCount: rt.letters.length
            }), (0, MS.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Bt("skyblockGame:mailboxTitle")
            })]
          }), (0, MS.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: rt.letters.map(((tt, rt) => (0, MS.jsx)(Rg, {
              letter: tt,
              index: rt
            }, rt)))
          }), rt.more > 0 && (0, MS.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Bt("skyblockGame:mailboxMore", {
              count: String(rt.more)
            })
          })]
        })
      })
    }
    const tL = (0, Ot.memo)((function(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(mB, rt.getSnapshot());
      return Bt ? (0, MS.jsx)(Eg, {
        view: Bt
      }, Bt.token) : null
    }));

    function rL(tt) {
      let {
        controller: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)(), kt = (0, US.g)(Xk, rt.getSnapshot());
      if (null === kt) return null;
      const St = kt.fullSet ? "empty" === kt.fuelState ? {
        text: Bt("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Bt("skyblockGame:magmawardHudFullSet", {
          worn: String(kt.wornCount)
        }),
        tone: "partial"
      };
      return (0, MS.jsx)(LS.i, {
        placement: "statBars",
        children: (0, MS.jsxs)("div", {
          className: NS()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${kt.fuelState}`, {
            "SkyblockMagmawardHud-partial": !kt.fullSet,
            "SkyblockMagmawardHud-armed": kt.fullSet && "empty" !== kt.fuelState
          }),
          children: [null !== kt.flare && (0, MS.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${kt.flare}`
          }, `flare:${kt.flareToken}`), (0, MS.jsx)("div", {
            className: NS()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: kt.setLit
            }),
            children: kt.pieces.map(((tt, rt) => (0, MS.jsx)("div", {
              className: NS()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: tt.worn,
                SkyblockMagmawardPieceJustWorn: tt.justWorn
              }),
              children: (0, MS.jsx)(DS.e, {
                itemName: tt.itemName,
                amount: 0
              })
            }, `${rt}:${tt.wornToken}`)))
          }, `pieces:${kt.setLitToken}`), (0, MS.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, MS.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, MS.jsxs)("div", {
              className: NS()("SkyblockMagmawardFuelCounter", kt.pulse && `SkyblockMagmawardFuelCounter-${kt.pulse}`),
              children: [(0, MS.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, MS.jsx)(DS.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, MS.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: kt.fuel
              })]
            }, `counter:${kt.pulseToken}`), "burn" === kt.pulse && (0, MS.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${kt.pulseToken}`)]
          }), St && (0, MS.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${St.tone} SmallTextBold`,
            children: St.text
          })]
        })
      })
    }

    function BL(tt) {
      let {
        controller: rt
      } = tt;
      const {
        t: Bt,
        selectedLanguage: kt
      } = (0, nS.B)(), St = (0, US.g)(wk, rt.getSnapshot());
      return null === St ? null : (0, MS.jsx)(LS.i, {
        placement: "statBars",
        children: (0, MS.jsxs)("div", {
          className: NS()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: St.inRange
          }),
          style: {
            "--glowtide-colour": St.colour
          },
          "aria-label": Bt("skyblockGame:glowtideChipLabel"),
          children: [(0, MS.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), St.inRange ? (0, MS.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Bt("skyblockGame:glowtideChipInRange")
          }, `call:${St.inRangeToken}`) : (0, MS.jsxs)(MS.Fragment, {
            children: [(0, MS.jsx)("div", {
              ref: rt.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, MS.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Bt("skyblockGame:waypointDistance", {
                distance: Qt(St.distance, kt.code)
              })
            })]
          })]
        })
      })
    }

    function kL(tt) {
      let {
        controller: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)(), kt = (0, US.g)(Ok, rt.getSnapshot());
      return null === kt ? null : (0, MS.jsx)(LS.i, {
        placement: "statBars",
        children: (0, MS.jsxs)("div", {
          className: NS()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: kt.full
          }),
          "aria-label": Bt("skyblockGame:glowMeterLabel", {
            fill: String(kt.fill),
            capacity: String(kt.capacity)
          }),
          children: [kt.burst && (0, MS.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${kt.burstToken}`), (0, MS.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, MS.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${kt.ratio})`
              }
            }), kt.gained && (0, MS.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${kt.gainToken}`), kt.full && Array.from({
              length: 5
            }, ((tt, rt) => (0, MS.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, rt)))]
          }), kt.full && kt.rares.map((tt => (0, MS.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, MS.jsx)(DS.e, {
              itemName: tt,
              amount: 0
            })
          }, tt))), kt.ready && (0, MS.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, MS.jsx)("span", {
              children: Bt("skyblockGame:glowMeterReady")
            })
          }, `ready:${kt.fullToken}`)]
        })
      })
    }

    function SL(tt) {
      let {
        controller: rt
      } = tt;
      const {
        t: Bt
      } = (0, nS.B)(), kt = (0, US.g)(Pk, rt.getSnapshot());
      if (null === kt) return null;
      const St = "waiting" === kt.phase,
        Nt = {
          animationDuration: `${kt.waitMs}ms`,
          animationDelay: -kt.elapsedMs + "ms"
        },
        gt = St ? void 0 : {
          animationDuration: `${kt.waitMs}ms`
        };
      return (0, MS.jsxs)("div", {
        className: St ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [St && (0, MS.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((tt, rt) => (0, MS.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, rt))), (0, MS.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Nt
          }), (0, MS.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, MS.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, MS.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Nt
            })]
          }), (0, MS.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, MS.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: gt,
          children: Bt(kt.line)
        }, kt.lineIndex)]
      }, kt.token)
    }

    function NL(tt) {
      let {
        chart: rt,
        showHere: Bt,
        className: kt
      } = tt;
      return (0, MS.jsx)("div", {
        className: NS()("SkyblockTideChartGrid", kt, null !== rt.pictureName && "Complete"),
        "aria-hidden": "true",
        children: rt.cells.map(((tt, kt) => {
          const St = 0 !== (rt.pulseCells & 1 << kt),
            Nt = rt.castCell === kt;
          return (0, MS.jsx)("span", {
            className: NS()("SkyblockTideChartCell", `Cell-${tt}`, St && "Pulse", Nt && "Cast", Bt && rt.hereCell === kt && "Here")
          }, `${kt}:${St?`p${rt.pulseToken}`:""}:${Nt?`c${rt.castToken}`:""}`)
        }))
      })
    }

    function gL(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(bk, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)(),
        St = Bt.chip;
      if (!Bt.enabled || null === St) return null;
      const Nt = kt("skyblockGame:tideChartsChipLabel", {
        island: St.islandName,
        lit: String(St.lit),
        ink: String(St.ink)
      });
      return (0, MS.jsx)(LS.i, {
        placement: "statBars",
        children: (0, MS.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: NS()("SkyblockTideChartsChip", Bt.open && "Open", null !== St.pictureName && "Complete"),
          "aria-label": Nt,
          title: Nt,
          onMouseDown: tt => {
            tt.preventDefault()
          },
          onClick: rt.toggle,
          children: [(0, MS.jsx)(NL, {
            chart: St,
            showHere: !1,
            className: "Mini"
          }), (0, MS.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [St.lit, "/", St.ink]
          })]
        })
      })
    }

    function LL(tt) {
      let {
        controller: rt
      } = tt;
      const Bt = (0, US.g)(bk, rt.getSnapshot()),
        {
          t: kt
        } = (0, nS.B)(),
        St = jS(),
        Nt = Bt.card;
      return Bt.enabled && null !== Nt ? (0, MS.jsx)(wS.d, {
        show: Bt.open,
        close: rt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, MS.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: St,
          onKeyDown: OS,
          children: [(0, MS.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, MS.jsxs)("div", {
              children: [(0, MS.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: kt("skyblockGame:tideChartsTitle")
              }), (0, MS.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: kt("skyblockGame:tideChartsIntro")
              })]
            }), (0, MS.jsx)(hS.k, {
              padIgnore: !0,
              ariaLabel: kt("skyblockGame:tideChartsClose"),
              onClick: rt.dismiss
            })]
          }), Bt.tabs.length > 1 && (0, MS.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": kt("skyblockGame:tideChartsIslands"),
            children: Bt.tabs.map((tt => (0, MS.jsx)("button", {
              type: "button",
              className: NS()("SkyblockTideChartsTab", tt.selected && "Selected"),
              "aria-pressed": tt.selected,
              onClick: () => {
                rt.iM(tt.island)
              },
              children: tt.name
            }, tt.island)))
          }), (0, MS.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, MS.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Nt.gridLabel,
              children: (0, MS.jsx)(NL, {
                chart: Nt,
                showHere: !0,
                className: "Large"
              })
            }), (0, MS.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, MS.jsx)("h3", {
                children: Nt.islandName
              }), (0, MS.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Nt.litText
              }), null === Nt.pictureName ? (0, MS.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: kt("skyblockGame:tideChartsPictureHidden")
              }) : (0, MS.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: kt("skyblockGame:tideChartsPictureRevealed", {
                  picture: Nt.pictureName
                })
              }, Nt.pictureName), (0, MS.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, MS.jsxs)("li", {
                  children: [(0, MS.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), kt("skyblockGame:tideChartsLegendLit")]
                }), (0, MS.jsxs)("li", {
                  children: [(0, MS.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), kt("skyblockGame:tideChartsLegendClear")]
                }), null !== Nt.hereCell && (0, MS.jsxs)("li", {
                  children: [(0, MS.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), kt("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, MS.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, MS.jsx)("span", {
                  children: Bt.turnsText
                }), (0, MS.jsx)("span", {
                  children: Bt.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var YL = Bt(1316);

    function DL(tt) {
      var rt;
      let {
        controller: Bt
      } = tt;
      const {
        selectedLanguage: kt
      } = (0, nS.B)(), St = kt.code;
      (0, Ot.useEffect)((() => {
        Bt.setTranslator(((tt, rt) => (0, nS.w)(St, tt, rt)), St, ((tt, rt) => (0, nS.r)(St, tt, rt)))
      }), [Bt, St]);
      const Nt = (0, US.g)(dt, Bt.map.getSnapshot()),
        gt = null !== (0, YL.r)();
      return (0, MS.jsxs)(MS.Fragment, {
        children: [(0, MS.jsx)(ag, {
          controller: Bt.quests,
          display: Bt.navigation.display
        }), Nt.enabled && !gt && (0, MS.jsx)(aS, {
          controller: Bt.navigation
        }), (0, MS.jsx)(iS, {
          controller: Bt,
          minimap: Nt.enabled && (null === (rt = Nt.presentation) || void 0 === rt ? void 0 : rt.minimap) && (0, MS.jsx)(pS, {
            view: Nt.presentation.minimap,
            navigation: Bt.navigation,
            controller: Bt.map
          }),
          children: (0, MS.jsx)(zS, {
            controller: Bt.quests,
            surface: "hud"
          })
        }), (0, MS.jsx)(yg, {
          controller: Bt.navigation
        }), (0, MS.jsx)(Cg, {
          controller: Bt.portalTransit
        }), (0, MS.jsx)(eg, {
          controller: Bt.dailyReward
        }), (0, MS.jsx)(tL, {
          controller: Bt.mailbox
        }), (0, MS.jsx)(rL, {
          controller: Bt.magmaward
        }), (0, MS.jsx)(BL, {
          controller: Bt.glowtide
        }), (0, MS.jsx)(eN, {
          controller: Bt.passage
        }), (0, MS.jsx)(gL, {
          controller: Bt.tideCharts
        }), (0, MS.jsx)(kL, {
          controller: Bt.glowMeter
        }), (0, MS.jsx)(Sg, {
          controller: Bt.reachLog
        }), (0, MS.jsx)(SL, {
          controller: Bt.hushWait
        }), (0, MS.jsx)(tg, {
          controller: Bt.lampLight
        }), (0, MS.jsx)(sS, {
          controller: Bt.skills,
          surface: "hud"
        })]
      })
    }

    function dL(tt) {
      let {
        controller: rt
      } = tt;
      return (0, MS.jsxs)(MS.Fragment, {
        children: [(0, MS.jsx)(FS, {
          controller: rt.map,
          navigation: rt.navigation
        }), (0, MS.jsx)(sS, {
          controller: rt.skills,
          surface: "menu"
        }), (0, MS.jsx)(zS, {
          controller: rt.quests,
          surface: "menu"
        }), (0, MS.jsx)(hN, {
          controller: rt.dungeons
        }), (0, MS.jsx)(PN, {
          controller: rt.collections
        }), (0, MS.jsx)(mN, {
          controller: rt.questGraph
        }), (0, MS.jsx)(sN, {
          controller: rt.forge
        }), (0, MS.jsx)(lN, {
          controller: rt.smuggler
        }), (0, MS.jsx)(Bg, {
          controller: rt.keepersChair,
          lampLight: rt.lampLight
        }), (0, MS.jsx)(jg, {
          controller: rt.reachLog,
          regulars: rt.regulars,
          hiddenWaters: rt.hiddenWaters
        }), (0, MS.jsx)(Yg, {
          controller: rt.regulars
        }), (0, MS.jsx)(vN, {
          controller: rt.passage
        }), (0, MS.jsx)(LL, {
          controller: rt.tideCharts
        }), (0, MS.jsx)(bg, {
          controller: rt.dialogue
        }), (0, MS.jsx)(mg, {
          controller: rt.autographs
        })]
      })
    }
    var xL = Bt(13672);
    const nL = TB + oB;

    function UL(tt, rt) {
      const Bt = [{
        sound: "rpgKnifeSlice1",
        beat: TB,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: TB,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: TB,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: TB,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: TB,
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
        iM: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: nL + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        iM: !0,
        beat: nL + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: nL + 60,
        lead: 180,
        volume: .5 + .06 * tt,
        rate: .82 + .07 * tt
      }];
      return tt >= 4 && Bt.push({
        sound: "exp_levelup",
        beat: nL + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), rt && Bt.push({
        sound: "trumpetFlare",
        beat: nL + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Bt.push({
        sound: "harp_pling",
        beat: uB,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Bt
    }
    class ML {
      constructor(tt) {
        this.deps = tt, this.pending = new Map, this.localHook = null
      }
      hookWaiting(tt, rt) {
        this.pending.delete(tt);
        const Bt = this.deps.now();
        if (null === rt) {
          var kt;
          if ((null === (kt = this.localHook) || void 0 === kt ? void 0 : kt.hookId) === tt) {
            const tt = Bt >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(tt)
          }
          return
        }
        const St = Bt + rt;
        this.settle(tt, St) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(tt, {
          untilMs: Bt + 1e3,
          biteAtMs: St
        }))
      }
      getLocalHook() {
        var tt, rt;
        return null !== (tt = null === (rt = this.localHook) || void 0 === rt ? void 0 : rt.hookId) && void 0 !== tt ? tt : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const tt = this.deps.now();
        for (const [rt, {
            untilMs: Bt,
            biteAtMs: kt
          }] of this.pending)(this.settle(rt, kt) || tt > Bt) && this.pending.delete(rt)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(tt, rt) {
        const Bt = this.deps.getLineOwner(tt);
        if (null === Bt) return !1;
        if (!this.deps.isLocalPlayer(Bt)) return !0;
        if (this.localHook = {
            hookId: tt,
            biteAtMs: rt
          }, !this.deps.isHushWaiting()) {
          const [rt, Bt] = this.deps.getHookPosition(tt);
          this.deps.onCastLanded(rt, Bt)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var iL = Bt(3846);
    const WL = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      fL = {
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
    class KL {
      constructor(tt) {
        this.deps = tt, this.tell = null
      }
      receiveTell(tt) {
        let {
          biteTellTier: rt
        } = tt;
        this.tell = {
          tier: rt,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(tt) {
        const rt = this.tell;
        if (this.tell = null, !tt) return;
        const Bt = null !== rt && this.deps.now() - rt.atMs <= 3e3 ? rt.tier : 0;
        this.deps.vibrate(WL[Bt])
      }
      burstAtHook() {
        const tt = this.tell,
          rt = this.deps.getLocalHookPosition();
        null === tt || tt.burst || null === rt || (tt.burst = !0, this.deps.playParticles(function(tt, rt) {
          let [Bt, kt, St] = rt;
          const {
            count: Nt,
            rise: gt,
            colour: Lt
          } = fL[tt], [Yt, Dt, dt] = Lt;
          return {
            texture: "glint",
            pos1: [Bt - .3, kt, St - .3],
            pos2: [Bt + .3, kt + .2, St + .3],
            dir1: [-.6, gt, -.6],
            dir2: [.6, 1.4 * gt, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Nt,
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
              minColor: [Yt, Dt, dt, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Yt, Dt, dt, 0],
              maxColor: [Yt, Dt, dt, 0]
            }],
            blendMode: iL.b.Add,
            hideDist: 48
          }
        }(tt.tier, rt)))
      }
    }
    var ZL = Bt(1503),
      XL = Bt(2579),
      QL = Bt(31),
      wL = Bt(65596),
      hL = Bt(931);
    const OL = hL.h.gM * hL.h.playerEyeToHeightRatio;
    class jL {
      constructor(tt) {
        this.host = tt, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      rn(tt) {
        this.lava = tt, this.nextUpdateAt = 0
      }
      kn() {
        var tt;
        const rt = this.host.now();
        if (rt < this.nextUpdateAt) return;
        this.nextUpdateAt = rt + 250;
        const Bt = this.host.playerPosition(),
          kt = Bt && this.findNearest([Bt[0], Bt[1] + OL, Bt[2]]);
        if (!kt || kt.distance >= 40) return void this.stop();
        const St = .5 * Math.min(1, (40 - kt.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(St) : this.loop = this.host.play("lavaFlow", St, kt.position, 40 + OL, 9, !0), null === (tt = this.loop) || void 0 === tt || tt.setPosition(kt.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var tt;
        null === (tt = this.loop) || void 0 === tt || tt.stop(), this.loop = null
      }
      findNearest(tt) {
        let rt = -1,
          Bt = 1 / 0;
        for (let kt = 0; kt < this.lava.length; kt += 3) {
          const St = this.lava[kt] - tt[0],
            Nt = this.lava[kt + 1] - tt[1],
            gt = this.lava[kt + 2] - tt[2],
            Lt = St * St + Nt * Nt + gt * gt;
          Lt < Bt && (Bt = Lt, rt = kt)
        }
        return rt < 0 ? null : {
          position: [this.lava[rt], this.lava[rt + 1], this.lava[rt + 2]],
          distance: Math.sqrt(Bt)
        }
      }
    }
    var PL = Bt(2747),
      cL = Bt(65192);
    const bL = {
      "Grey Portal": "Gray"
    };
    for (const VL of nt.sc) bL[`${VL} Portal`] = VL;
    const mL = Object.keys(bL),
      yL = Object.fromEntries(mL.map((tt => [tt, (0, nt.E)(nt.w[`${(0,nt.md)(bL[tt])}Team`])])));
    Object.fromEntries(mL.map((tt => [tt, nt.w[`${(0,nt.md)(bL[tt])}UiText`]])));
    class FL {
      constructor(tt, rt) {
        this.presentation = tt, this.portal = rt, this.unlocked = void 0
      }
      rn(tt) {
        const rt = !1 === this.unlocked && tt;
        this.unlocked = tt, this.kn();
        const {
          min: Bt,
          max: kt,
          unlockedBlock: St
        } = this.portal;
        if (rt && this.presentation.hasChunk(...Bt)) {
          const [tt, rt, Nt] = yL[St];
          this.presentation.playParticles({
            pos1: [...Bt],
            pos2: kt.map((tt => tt + 1)),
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
              minColor: [tt, rt, Nt, 1],
              maxColor: [Math.min(255, tt + 55), Math.min(255, rt + 55), Math.min(255, Nt + 90), 1]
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
      kn() {
        var tt;
        const rt = this.unlocked ? this.portal.unlockedBlock : null !== (tt = this.portal.lockedBlock) && void 0 !== tt ? tt : "Light Gray Portal",
          {
            min: Bt,
            max: kt
          } = this.portal;
        for (let St = Bt[0]; St <= kt[0]; St++)
          for (let tt = Bt[1]; tt <= kt[1]; tt++)
            for (let Nt = Bt[2]; Nt <= kt[2]; Nt++) this.presentation.hasChunk(St, tt, Nt) && this.presentation.WK(St, tt, Nt) !== rt && this.presentation.wn(St, tt, Nt, rt)
      }
    }
    var pL = Bt(1326),
      aL = Bt(65659);
    Bt(65645);
    const sL = {
        farming_1: {
          raises: tt => "NPC" === tt.type && "chef" === tt.variation,
          rise: .4
        },
        fishing_1: {
          raises: tt => "Draugr Warper" === tt.type,
          rise: .4
        }
      },
      CL = (tt, rt, Bt, kt) => {
        let {
          localPlayerId: Nt
        } = kt;
        const gt = new kS({
          translate: (tt, rt) => (0, nS.w)(ZL.d.get().getCurrentLanguageCode(), tt, rt),
          translateWithIcons: (tt, rt) => (0, nS.r)(ZL.d.get().getCurrentLanguageCode(), tt, rt),
          setMenuOpen: tt => {
            tt ? (0, Ht.F)() : (0, Ht.p)()
          },
          dismissMenu: Ht.r,
          publishSkills: tt => {
            vt.g.Fx(zr, tt, !0)
          },
          publishQuests: tt => {
            vt.g.Fx(Hr, tt, !0)
          },
          publishQuestNotification: tt => {
            vt.g.Fx(vr, tt, !0)
          },
          publishDungeons: tt => {
            vt.g.Fx(Rr, tt, !0)
          },
          publishCollections: tt => {
            vt.g.Fx(ZB, tt, !0)
          },
          publishMap: tt => {
            vt.g.Fx(dt, tt, !0)
          },
          publishHud: tt => {
            vt.g.Fx(tS, tt, !0)
          },
          publishPortalTransit: tt => {
            vt.g.Fx(QB, tt, !0)
          },
          isLoadingScreenUp: () => gS.e.get("loadingOverlayVisible"),
          publishDailyReward: tt => {
            vt.g.Fx(OB, tt, !0)
          },
          publishMailbox: tt => {
            vt.g.Fx(mB, tt, !0)
          },
          publishQuestGraph: tt => {
            vt.g.Fx(FB, tt, !0)
          },
          publishForge: tt => {
            vt.g.Fx(EB, tt, !0)
          },
          publishSmuggler: tt => {
            vt.g.Fx(Bk, tt, !0)
          },
          publishKeepersChair: tt => {
            vt.g.Fx(dk, tt, !0)
          },
          publishReachLog: tt => {
            vt.g.Fx(nk, tt, !0)
          },
          publishLampLight: tt => {
            vt.g.Fx(Kk, tt, !0)
          },
          publishMagmaward: tt => {
            vt.g.Fx(Xk, tt, !0)
          },
          publishGlowtide: tt => {
            vt.g.Fx(wk, tt, !0)
          },
          publishGlowMeter: tt => {
            vt.g.Fx(Ok, tt, !0)
          },
          publishHushWait: tt => {
            vt.g.Fx(Pk, tt, !0)
          },
          publishPassage: tt => {
            vt.g.Fx(Nk, tt, !0)
          },
          publishTideCharts: tt => {
            vt.g.Fx(bk, tt, !0)
          },
          publishRegulars: tt => {
            vt.g.Fx(Vk, tt, !0)
          },
          publishHiddenWaters: tt => {
            vt.g.Fx(qk, tt, !0)
          },
          publishDialogue: tt => {
            vt.g.Fx(lk, tt, !0)
          },
          publishAutographs: tt => {
            vt.g.Fx(Gk, tt, !0)
          },
          onDailyRewardStarted: tt => {
            yt.playSound(Nt, tt.day === Pt ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (tt, rt) => {
            yt.playSound(Nt, "exp_collect", .35, 1 + .6 * tt / (rt - 1)), vt.g.Fx(jB, tt === rt - 1)
          },
          onDailyRewardItemLanded: tt => {
            yt.playSound(Nt, "pickUp", .6, 1 + .15 * tt)
          },
          onMailboxStarted: () => {
            yt.playSound(Nt, "rpgMetalClick", .6, 1), yt.playSound(Nt, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            yt.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: QL.m,
          requestTracking: tt => {
            yt.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: tt
            })
          },
          requestDungeonEnter: (tt, rt) => {
            yt.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: tt,
              dungeonEnterDifficulty: rt
            })
          },
          requestQuestJump: tt => {
            yt.sendMessageToServer(pt, {
              devQuestsAction: "jump",
              devQuestsQuestId: tt
            })
          },
          requestQuestArrive: (tt, rt) => {
            yt.sendMessageToServer(pt, {
              devQuestsAction: "arrive",
              devQuestsQuestId: tt,
              devQuestsCompletes: rt
            })
          },
          requestForge: tt => {
            let {
              blade: rt,
              guard: Bt,
              handle: kt
            } = tt;
            yt.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: rt,
              forgeGuard: Bt,
              forgeHandle: kt
            })
          },
          requestDialogue: () => {
            yt.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (tt, rt) => {
            yt.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: tt,
              smugglerSlot: rt
            })
          },
          requestKeepersChairAim: tt => {
            yt.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: tt
            })
          },
          requestReachLogOpen: () => {
            yt.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: tt => {
            yt.sendMessageToServer("skyblockLampLightCommand", tt)
          },
          requestTravel: tt => {
            yt.sendMessageToServer("skyblockMapTravel", tt)
          }
        });
        let Lt, Yt, Dt, xt, Ut, Mt, Zt, Xt, Qt, wt, jt, ct, mt, yt, Ft = null;
        const st = sL[null !== Bt && void 0 !== Bt ? Bt : ""],
          ut = (tt, rt) => {
            null !== st && void 0 !== st && st.raises(rt) && yt.setNametagOffset(tt, st.rise)
          },
          qt = new KL({
            getLocalHookPosition: () => {
              const tt = zt.getLocalHook();
              return null !== tt && yt.checkValid(tt) ? yt.wZ(tt) : null
            },
            playParticles: tt => {
              yt.playParticleEffect(tt)
            },
            vibrate: tt => {
              It.f.play("fishBite", tt)
            },
            now: () => performance.now()
          }),
          zt = new ML({
            getLineOwner: tt => yt.checkValid(tt) ? yt.getLineOwner(tt) : null,
            isLocalPlayer: tt => yt.isLocalPlayer(tt),
            getHookPosition: tt => {
              const [rt, , Bt] = yt.wZ(tt);
              return [rt, Bt]
            },
            isHushWaiting: () => {
              var tt;
              return "waiting" === (null === (tt = gt.hushWait.getSnapshot()) || void 0 === tt ? void 0 : tt.phase)
            },
            onCastLanded: (tt, rt) => {
              gt.tideCharts.castLanded(tt, rt)
            },
            onLocalHookSettled: () => {
              qt.onLocalHookSettled()
            },
            onLocalWaitEnded: tt => {
              qt.onLocalWaitEnded(tt)
            },
            now: () => performance.now()
          }),
          Gt = new jL({
            now: () => performance.now(),
            playerPosition: () => yt.checkValid(Nt) ? yt.wZ(Nt) : null,
            play: (tt, rt, Bt, kt, St, gt) => yt.playSound(Nt, tt, rt, 1, {
              ut: Bt,
              maxHearDist: kt,
              refDistance: St
            }, gt)
          }),
          Rt = new Map;
        let Et;
        return {
          plugins: {
            lavaParticles: (0, et.b)(Nt, (() => !Gt.listsLava))
          },
          onCreate: tt => {
            yt = tt, Ft = new cL.SkyblockEntityFacing(tt, st ? ut : null), gt.portalTransit.resumeArrival(null !== Bt && void 0 !== Bt ? Bt : null), (null !== Bt && void 0 !== Bt ? Bt : St) === St && (Et = vt.g.subscribe("appManagerUpdated|menuStack", (tt => {
              const rt = (0, pL.O)(tt);
              "inventory" === (null === rt || void 0 === rt ? void 0 : rt.menu) && "Workbench" === rt.opt && "cross_to_hub" === gt.quests.getTrackedQuestId() && yt.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [kt, St] of Object.entries(null !== (rt = Ct[null !== Bt && void 0 !== Bt ? Bt : ""]) && void 0 !== rt ? rt : {})) {
              var rt;
              Rt.set(kt, new FL({
                hasChunk: (rt, Bt, kt) => tt.isBlockInLoadedChunk(rt, Bt, kt),
                WK: (rt, Bt, kt) => tt.blockIdToBlockName(tt.getBlockId(rt, Bt, kt)),
                wn: (rt, Bt, kt, St) => {
                  tt.wn(rt, Bt, kt, St)
                },
                playParticles: rt => {
                  tt.playParticleEffect(rt)
                }
              }, St))
            }
            mt = (0, PL.f)((tt => (0, cr.f)(tt) ? (0, cr.b)(tt) : null)), gt.resolveItemName = (rt, Bt) => {
              const kt = tt.getItemStat(Nt, rt, "displayName");
              return kt && "object" === typeof kt && "translationKey" in kt ? Bt(kt.translationKey, (0, nS.n)(kt.params, XL.c.shown)) : "string" === typeof kt ? Bt(kt) : rt
            }, gt.quests.notifications.onShown = tt => {
              "quest" === tt ? yt.playSound(Nt, "magicAccent1", 1, 1) : "skillLevel" === tt ? yt.playSound(Nt, "magicAccent1", 1, .6) : "landmark" === tt ? yt.playSound(Nt, "trumpetFlare", 1, .6) : "npcNote" === tt ? yt.playSound(Nt, "magicAccent2", .8, 1.1) : "started" === tt ? yt.playSound(Nt, (0, xL.g)("bigDrumSwish"), 1, 1) : yt.playSound(Nt, (0, xL.g)("rpgHandleSmallLeather"), 1, 1)
            }, gt.forge.onPartSelected = () => {
              yt.playSound(Nt, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, gt.forge.onOpened = () => {
              ! function(tt) {
                tt.preloadSounds(UL(4, !0).map((tt => tt.sound)))
              }(tt)
            }, gt.forge.onForgeStarted = (rt, Bt, kt) => function(tt, rt, Bt, kt, St) {
              const Nt = [],
                gt = [],
                Lt = Bt => {
                  const kt = tt.playSound(rt, Bt.iM ? (0, xL.g)(Bt.sound) : Bt.sound, Bt.volume, Bt.rate);
                  kt && (gt.push(kt), void 0 !== Bt.cutAfter && Nt.push(setTimeout((() => {
                    kt.fade(kt.getVolume(), 0, 300)
                  }), Bt.cutAfter)))
                };
              for (const Yt of UL(Bt, kt)) St ? Nt.push(setTimeout((() => {
                Lt(Yt)
              }), Math.max(0, Yt.beat - Yt.lead / Yt.rate))) : Yt.beat !== TB && "magicAccent2" !== Yt.sound && "trumpetFlare" !== Yt.sound || Lt(Yt);
              return () => {
                for (const tt of Nt) clearTimeout(tt);
                for (const tt of gt) tt.fade(tt.getVolume(), 0, 120)
              }
            }(tt, Nt, rt, Bt, kt), gt.smuggler.onBought = () => {
              (0, wL.c)(yt, Nt)
            }, gt.compass.register(new it(gt.map, !0)), gt.compass.register(new it(gt.map, !1)), gt.compass.register(new ft(gt.map)), gt.compass.register(new Kt((() => gt.quests.getSnapshot().compassTarget)));
            for (const Bt of ["enemy", "npc"]) gt.compass.register(new Wt(gt.map, Bt, (rt => tt.checkValid(rt) ? tt.wZ(rt) : void 0), (rt => tt.isAlive(rt))))
          },
          onAfterRender: (tt, rt) => {
            const Bt = yt.checkValid(Nt) ? yt.wZ(Nt) : null;
            gt.navigation.afterRender(Bt, performance.now(), rt), gt.glowtide.afterRender(Bt, rt.cameraHeading), gt.tideCharts.afterRender(Bt), zt.afterRender()
          },
          onClose: () => {
            var tt, rt, Bt, kt, St, Nt, dt, nt, Mt, it, Wt, ft, Kt, ht, Ot;
            Et && vt.g.unsubscribe(Et), null === (tt = mt) || void 0 === tt || tt(), Gt.dispose(), null === (rt = Ft) || void 0 === rt || rt.dispose(), zt.dispose(), gt.dispose(), null === (Bt = Lt) || void 0 === Bt || Bt(), null === (kt = Yt) || void 0 === kt || kt(), null === (St = Dt) || void 0 === St || St(), null === (Nt = xt) || void 0 === Nt || Nt(), null === (dt = Ut) || void 0 === dt || dt(), null === (nt = Zt) || void 0 === nt || nt(), null === (Mt = undefined) || void 0 === Mt || Mt(), null === (it = Xt) || void 0 === it || it(), null === (Wt = Qt) || void 0 === Wt || Wt(), null === (ft = wt) || void 0 === ft || ft(), null === (Kt = jt) || void 0 === Kt || Kt(), null === (ht = undefined) || void 0 === ht || ht(), null === (Ot = ct) || void 0 === Ot || Ot()
          },
          onPlayerChangeBlock: (tt, rt, kt, St, Lt, Yt) => {
            if (tt === Nt && "Air" === Yt) {
              const tt = yt.getClientOption(Nt, "creative");
              gt.skills.predictBlock([rt, kt, St], Lt, tt);
              const Yt = function(tt, rt) {
                  if ("hub" === rt || "farming_1" === rt || "mining_1" === rt) return !Jt.has(tt) || "hub" !== rt && "mining_1" !== rt ? Object.hasOwn(Tt, tt) ? Tt[tt] : void 0 : Vt
                }(Lt, Bt),
                Dt = ("hub" === Bt || "mining_1" === Bt) && (nt.Oc.some((tt => tt === Lt)) || Object.hasOwn(At, Lt) || "mining_1" === Bt && "Block of Coal" === Lt);
              tt || void 0 === Yt && !Dt || yt.wn(rt, kt, St, null !== Yt && void 0 !== Yt ? Yt : Vt)
            }
          },
          onPlayerAttackEntity: (tt, rt) => {
            if (tt !== Nt || "Player" !== yt.getEntityType(rt)) return;
            const [Bt, kt, St] = yt.wZ(rt);
            yt.burstParticlePreset("critical", [Bt, kt + 1, St], 10)
          },
          onChangeBlockFail: tt => {
            for (const {
                Rk: rt
              }
              of tt) gt.skills.rejectBlock(rt)
          },
          onReceivedMessageFromServer: (tt, rt) => {
            if ("skyblockGatedPortal" === tt) {
              var Bt;
              const [tt, kt] = rt;
              return void(null === (Bt = Rt.get(tt)) || void 0 === Bt || Bt.rn(kt))
            }
            if ("skyblockDailyReward" === tt) return void gt.dailyReward.rn(rt);
            if ("skyblockMailbox" === tt) return void gt.mailbox.rn(rt);
            if ("skyblockPortalTransit" === tt) return void gt.portalTransit.rn(rt);
            if ("skyblockLava" === tt) return void Gt.rn(rt);
            if ("skyblockForge" === tt) return void gt.forge.rn(rt);
            if ("skyblockMagmaward" === tt) return void gt.magmaward.rn(rt);
            if ("skyblockGlowtide" === tt) return void gt.glowtide.rn(rt);
            if ("skyblockGlowMeter" === tt) return void gt.glowMeter.rn(rt);
            if ("skyblockHushWait" === tt) return void gt.hushWait.rn(rt);
            if ("skyblockPassage" === tt) {
              const tt = rt;
              return gt.passage.rn(tt), gt.reachLog.receivePassagePhase(tt.passagePhase), wt ??= (0, ht.v)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: gt.passage.show
              }), void gt.keepersChair.receivePassage({
                keepersChairPassagePhase: tt.passagePhase,
                keepersChairPassageNextPhase: tt.passageNextPhase,
                keepersChairPassageTurnsInMs: tt.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === tt) {
              const tt = rt;
              return gt.tideCharts.rn(tt), void(tt.tideCharts.length > 0 && (jt ??= (0, ht.v)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: gt.tideCharts.show
              })))
            }
            if (tt === lt.x) {
              var kt;
              const {
                hookId: tt,
                waiting: Bt
              } = rt;
              return void zt.hookWaiting(tt, null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.remainingMs) && void 0 !== kt ? kt : null)
            }
            if ("skyblockBiteTell" === tt) return void qt.receiveTell(rt);
            if ("skyblockSmuggler" === tt) return void gt.smuggler.rn(rt);
            if ("skyblockKeepersChair" === tt) return gt.keepersChair.rn(rt), void gt.lampLight.setAtChair(gt.keepersChair.isAtChair());
            if ("skyblockLampLight" === tt) {
              const tt = rt;
              var St;
              if (gt.lampLight.rn(tt), tt.lampLightReleasing) Qt ??= (0, ht.v)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  gt.lampLight.setRelease(!1)
                }
              });
              else null === (St = Qt) || void 0 === St || St(), Qt = void 0;
              return
            }
            if ("skyblockRegulars" === tt) return void gt.regulars.rn(rt);
            if ("skyblockHiddenWaters" === tt) return void gt.hiddenWaters.rn(rt);
            if ("skyblockReachLog" === tt) return gt.reachLog.rn(rt), void(Xt ??= (0, ht.v)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Mk
              },
              onClick: gt.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === tt) {
              for (const [tt, Bt, kt, St] of rt) yt.wn(tt, Bt, kt, St);
              return
            }
            if ("skyblockHud" === tt) gt.receiveHud(rt);
            else if ("skyblockMap" === tt) gt.map.rn(rt);
            else if (tt === ot.e) gt.skills.rn(rt);
            else if (tt === bt && "dialogue" === rt.kind) gt.dialogue.rn(rt);
            else if (tt === bt) gt.quests.rn(rt);
            else if ("skyblockDungeons" === tt) gt.dungeons.rn(rt);
            else if ("sbCollections" === tt) gt.collections.rn(rt);
            else if ("skyblockQuestGraph" === tt) gt.questGraph.rn(rt);
            else {
              if ("skyblockAutographs" !== tt) return;
              gt.autographs.rn(rt)
            }
            if (!Yt && gt.map.getSnapshot().enabled) {
              const tt = (0, ht.v)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: gt.map.show
                }),
                rt = (0, Ht.N)(gt.map.show);
              Yt = () => {
                tt(), rt()
              }
            }!Dt && gt.skills.getSnapshot().enabled && (Dt = (0, ht.v)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: gt.skills.show
            })), !Zt && gt.collections.getSnapshot().enabled && (Zt = (0, ht.v)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: gt.collections.show
            })), !xt && gt.quests.getSnapshot().enabled && (xt = (0, ht.v)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: gt.quests.show
            })), !ct && gt.autographs.getSnapshot().enabled && (ct = (0, ht.v)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: gt.autographs.show
            }));
            const Nt = gt.dungeons.getSnapshot().enabled;
            var dt;
            (Dt || xt || Nt) && Mt !== Nt && (Mt = Nt, null === (dt = Ut) || void 0 === dt || dt(), Ut = (0, ht.v)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: aL
              },
              disabled: !Nt,
              panel: !0,
              onClick: gt.dungeons.show
            }));
            Lt || (Lt = (0, Ht.R)((0, Ot.createElement)(DL, {
              controller: gt
            }), {
              content: (0, Ot.createElement)(dL, {
                controller: gt
              }),
              onClose: gt.close
            }))
          },
          kn: () => {
            var tt;
            for (const rt of Rt.values()) rt.kn();
            Gt.kn(), null === (tt = Ft) || void 0 === tt || tt.kn(), gt.skills.kn(), gt.quests.kn(), gt.dailyReward.kn(), gt.mailbox.kn(), gt.map.kn()
          }
        }
      }
  },
  65813: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      f: () => St
    });
    var kt = Bt(155);
    const St = (0, kt.ob)([0, 0, -1]),
      Nt = [{
        name: "S",
        bearing: (0, kt.ob)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, kt.ob)([-1, 0, 0])
      }, {
        name: "N",
        bearing: St
      }, {
        name: "W",
        bearing: (0, kt.ob)([1, 0, 0])
      }]
  },
  65373: (tt, rt, Bt) => {
    function kt(tt, rt, Bt) {
      const kt = new Set,
        St = new ResizeObserver(Bt),
        Nt = () => {
          const rt = new Set(document.querySelectorAll(tt));
          let Nt = !1;
          for (const tt of kt) rt.has(tt) || (St.unobserve(tt), kt.delete(tt), Nt = !0);
          for (const tt of rt) kt.has(tt) || (St.observe(tt), gt.observe(tt, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), kt.add(tt));
          Nt && Bt()
        },
        gt = new MutationObserver((rt => {
          rt.some((tt => "attributes" === tt.type)) && Bt(), rt.some((rt => function(tt, rt, Bt) {
            if ("childList" !== tt.type) return !1;
            for (const kt of tt.addedNodes)
              if (kt instanceof Element && (kt.matches(rt) || kt.querySelector(rt))) return !0;
            for (const kt of tt.removedNodes)
              if (kt instanceof Element)
                for (const tt of Bt)
                  if (kt.contains(tt)) return !0;
            return !1
          }(rt, tt, kt))) && Nt()
        }));
      gt.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Lt of rt) St.observe(Lt);
      return window.addEventListener("resize", Bt), Nt(), Bt(), () => {
        St.disconnect(), gt.disconnect(), window.removeEventListener("resize", Bt)
      }
    }
    Bt.d(rt, {
      b: () => kt
    })
  },
  65818: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      c: () => Nt
    });
    var kt = Bt(65813);

    function St(tt, rt, Bt) {
      return [100 * (Bt.mapMaxX - tt) / (Bt.mapMaxX - Bt.mapMinX), 100 * (rt - Bt.mapMinZ) / (Bt.mapMaxZ - Bt.mapMinZ)]
    }

    function Nt(tt, rt, Bt, Nt) {
      const [gt, Lt] = St(tt, rt, Nt), Yt = kt.f - Bt;
      return {
        rotation: Yt,
        transform: `rotate(${Yt}rad) translate(-${gt}%, -${Lt}%)`
      }
    }
  },
  13329: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => Yt
    });
    var kt = Bt(13),
      St = Bt(1759),
      Nt = Bt(112);
    const gt = {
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

    function Lt() {
      return (0, Nt.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Yt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, rt) {
        var Bt;
        if (!this.deps.enabled()) return;
        const kt = gt[tt],
          St = null !== rt && void 0 !== rt ? rt : kt.pattern;
        if (null === St) return void console.warn("No vibration pattern for", tt);
        const Nt = this.deps.now();
        Nt - this.lastAnyAt < 40 && kt.priority < this.playingPriority || Nt - (null !== (Bt = this.lastAt.get(tt)) && void 0 !== Bt ? Bt : -1 / 0) < kt.minGapMs || Nt < this.playingUntil && kt.priority < this.playingPriority || (this.lastAt.set(tt, Nt), this.lastAnyAt = Nt, this.playingUntil = Nt + St.reduce(((tt, rt) => tt + rt), 0), this.playingPriority = kt.priority, this.deps.vibrate(St))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Lt() && kt.e.get("isTouchScreen") && kt.e.get("clientEscMenuOptions").vibration && !(0, St.e)()
    })
  },
  65378: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Mt
    });
    var kt = Bt(931),
      St = Bt(54158);
    const Nt = 1.2,
      gt = {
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
        gd: .5,
        Ert: !1
      },
      Lt = {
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
        gd: .5,
        Ert: !1
      },
      Yt = {
        physicsBodyDimensions: {
          width: kt.h.NM,
          height: kt.h.gM
        },
        hitBoxDimensions: {
          width: kt.h.NM + .4,
          height: kt.h.gM + .6
        },
        eyeHeight: kt.h.gM * kt.h.playerEyeToHeightRatio,
        rideHeight: kt.h.gM - .3,
        gd: .5,
        Ert: !1
      },
      Dt = {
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
        gd: .5,
        Ert: !1
      },
      dt = {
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
        gd: .5,
        Ert: !1
      },
      xt = {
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
        gd: .5,
        Ert: !1
      },
      nt = {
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
        gd: .5,
        Ert: !1
      },
      Ut = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: kt.h.NM,
            height: kt.h.gM
          },
          hitBoxDimensions: {
            width: kt.h.NM + .4,
            height: kt.h.gM + .6
          },
          eyeHeight: kt.h.gM * kt.h.playerEyeToHeightRatio,
          rideHeight: kt.h.gM - .1,
          gd: St.d.gd,
          Ert: !0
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
        },
        Camel: {
          modelScale: Nt,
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
        },
        "Cave Golem": gt,
        "Draugr Zombie": {
          ...Yt,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Yt,
        "Frost Golem": gt,
        "Frost Zombie": {
          ...Yt,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Yt,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: kt.h.NM,
            height: kt.h.gM
          },
          hitBoxDimensions: {
            width: kt.h.NM + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          gd: .5,
          Ert: !1
        },
        Wolf: Dt,
        Bear: dt,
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
          gd: .5,
          Ert: !1
        },
        Stag: xt,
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
          gd: .5,
          Ert: !1
        },
        Gorilla: nt,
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
          gd: .5,
          Ert: !1
        },
        "Draugr Huntress": Yt,
        "Magma Golem": gt,
        "Spirit Golem": gt,
        "Spirit Wolf": Dt,
        "Spirit Bear": dt,
        "Spirit Stag": xt,
        "Spirit Gorilla": nt,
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: kt.h.NM,
            height: kt.h.gM
          },
          hitBoxDimensions: {
            width: kt.h.NM + .4,
            height: kt.h.gM + .6
          },
          eyeHeight: kt.h.gM * kt.h.playerEyeToHeightRatio,
          rideHeight: kt.h.gM - .1,
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: kt.h.NM,
            height: kt.h.gM
          },
          hitBoxDimensions: {
            width: kt.h.NM + .4,
            height: kt.h.gM + .6
          },
          eyeHeight: kt.h.gM * kt.h.playerEyeToHeightRatio,
          rideHeight: kt.h.gM - .1,
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
        },
        Zombie: {
          ...Yt,
          defaultPose: "zombie"
        },
        Skeleton: Yt,
        Mummy: {
          ...Yt,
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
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
          gd: .5,
          Ert: !1
        },
        "Iron Guardian": Lt,
        "Gold Guardian": Lt,
        "Diamond Guardian": Lt,
        "Moonstone Guardian": Lt,
        "Iron Goofy Golem": Lt,
        "Gold Goofy Golem": Lt,
        "Diamond Goofy Golem": Lt,
        "Moonstone Goofy Golem": Lt,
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
          gd: .5,
          Ert: !1
        }
      };

    function Mt(tt) {
      return Ut[tt]
    }
  },
  10144: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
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
  13545: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      e: () => kt
    });
    const kt = "skyblockSkills",
      St = "skills_test_gym"
  },
  65849: (tt, rt, Bt) => {
    var kt = {
      "./combat_1.png": 65854,
      "./dungeon_crumbling_crypt.png": 65859,
      "./dungeon_frozen_hollow.png": 65862,
      "./dungeon_wildwood_grove.png": 65866,
      "./dungeons.png": 65868,
      "./farming_1.png": 65872,
      "./fishing_1.png": 65874,
      "./hub.png": 65876,
      "./island.png": 65882,
      "./mining_1.png": 65887,
      "./mining_1_bridge.png": 65896,
      "./mining_1_gallery.png": 65902,
      "./mining_1_hollow.png": 65904,
      "./mining_1_village.png": 65910
    };

    function St(tt) {
      var rt = Nt(tt);
      return Bt(rt)
    }

    function Nt(tt) {
      if (!Bt.o(kt, tt)) {
        var rt = new Error("Cannot find module '" + tt + "'");
        throw rt.code = "MODULE_NOT_FOUND", rt
      }
      return kt[tt]
    }
    St.keys = function() {
      return Object.keys(kt)
    }, St.resolve = Nt, tt.exports = St, St.id = 65849
  },
  65854: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  65859: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  65862: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  65866: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  65868: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  65872: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  65874: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  65876: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  65882: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  65887: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  65896: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  65902: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  65904: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  65910: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);