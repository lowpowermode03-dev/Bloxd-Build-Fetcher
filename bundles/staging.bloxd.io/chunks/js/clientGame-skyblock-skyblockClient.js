export const id = 33;
export const ids = [33, 70];
export const modules = {
  8565: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => tw,
      f: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(1567),
      Ow = xw(8573),
      Ww = xw(2797),
      Sw = xw(4993),
      Cw = xw(8580),
      Hw = xw(1446);
    const bw = new WeakMap;
    let mw = 0;

    function Dw(ww) {
      let dw = bw.get(ww);
      return void 0 === dw && (dw = mw++, bw.set(ww, dw)), dw
    }

    function Yw(ww) {
      let {
        piece: dw
      } = ww;
      return "space" === dw.kind ? (0, Hw.jsx)(Hw.Fragment, {
        children: dw.text
      }) : (0, Hw.jsx)("span", {
        className: "DialogueWord",
        style: {
          "--word-delay": `${dw.delayMs}ms`
        },
        children: (0, Hw.jsx)(Ow.b, {
          text: "icon" === dw.kind ? `[[${dw.icon}]]` : dw.text
        })
      })
    }

    function tw(ww) {
      let {
        display: dw
      } = ww;
      const {
        selectedLanguage: xw
      } = (0, vw.I)(), sw = (0, ow.useMemo)((() => (0, Cw.c)((0, Cw.e)(dw).plan.pieces)), [dw, xw.code]);
      return (0, Hw.jsxs)("div", {
        className: Kw()("Dialogue", {
          DialogueAnimateIn: !1 !== dw.animateIn
        }),
        children: [dw.speakerName && (0, Hw.jsx)(Ww.c, {
          text: dw.speakerName,
          className: "DialogueSpeaker"
        }), (0, Hw.jsx)("p", {
          className: "DialogueLine",
          children: sw.map(((ww, dw) => 1 === ww.length && "space" === ww[0].kind ? ww[0].text : (0, Hw.jsx)("span", {
            className: "DialogueGlue",
            children: ww.map(((ww, dw) => (0, Hw.jsx)(Yw, {
              piece: ww
            }, dw)))
          }, dw)))
        })]
      })
    }
    const Mw = (0, ow.memo)((function() {
      const ww = (0, Sw.l)("dialogue");
      return (0, Hw.jsx)("div", {
        className: "DialogueAnchor",
        "data-camera-keeper": "",
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: ww && (0, Hw.jsx)(tw, {
          display: ww
        }, Dw(ww))
      })
    }))
  },
  8573: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow
    });
    var sw = xw(66),
      Kw = xw(486),
      ow = xw(2991),
      vw = xw(1446);

    function Ow(ww) {
      let {
        text: dw
      } = ww;
      const xw = [];
      let Ow = "";
      return (0, Kw._c)(dw).forEach(((ww, dw) => {
        if ("string" === typeof ww || !(0, ow.g)(ww.icon)) return void(Ow += "string" === typeof ww ? ww : ww.icon);
        const Kw = Math.max(0, Ow.trimEnd().search(/\S{1,12}$/));
        xw.push((0, vw.jsxs)(sw.Fragment, {
          children: [Ow.slice(0, Kw), (0, vw.jsxs)("span", {
            className: "InlineIconTextGlue",
            children: [Ow.slice(Kw), (0, vw.jsx)("span", {
              className: "InlineIconTextIcon",
              role: "img",
              "aria-label": ww.icon,
              children: (0, vw.jsx)(ow.e, {
                itemName: ww.icon,
                amount: 0
              })
            })]
          })]
        }, dw)), Ow = ""
      })), xw.push(Ow), (0, vw.jsx)(vw.Fragment, {
        children: xw
      })
    }
  },
  65991: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw
    });
    class sw {
      constructor(ww, dw, xw) {
        this.Mb = ww, this.beforeOpen = dw, this.afterClose = xw, this.open = !1, this.kD = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.kD && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ww) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ww)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.kD = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.kD || (this.snapshot = this.buildSnapshot(), this.Mb(this.snapshot))
      }
    }
  },
  65649: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      SkyblockEntityFacing: () => Ow,
      needsSkyblockEntityFacing: () => vw
    });
    var sw = xw(469),
      Kw = xw(4770),
      ow = xw(54737);

    function vw(ww, dw) {
      if (ww.metaInfo === sw.b || "Iron Guardian" === ww.type || "Gold Guardian" === ww.type) return !0;
      if ("Pig" === ww.type) return "sitting" === ww.pose;
      if ("Person" !== ww.meshKind || void 0 === ww.meshOpts) return !1;
      let xw = null === dw || void 0 === dw ? void 0 : dw.get(ww.meshOpts);
      if (void 0 === xw) {
        var ow, vw;
        const sw = (0, Kw.e)(ww);
        xw = !1, "pig_napoleon" === (null === sw || void 0 === sw || null === (ow = sw.opts.textures) || void 0 === ow ? void 0 : ow.head) ? xw = !0 : "npc_pig_head" === (null === sw || void 0 === sw || null === (vw = sw.opts.textures) || void 0 === vw ? void 0 : vw.head) && (xw = "sitting" === sw.opts.pose || "sitting"), dw && (dw.size >= 256 && dw.clear(), dw.set(ww.meshOpts, xw))
      }
      return "sitting" === xw ? "sitting" === ww.pose : xw
    }(0, ow.g)("skyblock", ((ww, dw) => {
      dw.setFacingTolerance(vw(ww) ? 0 : null)
    }));
    class Ow {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ww, this.alsoVisit = dw, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ww => {
          var dw;
          const xw = this.api.getEntityInfo(ww);
          xw && (vw(xw, this.meshFacingCache) && (this.api.setFacingTolerance(ww, 0), this.nextFacing.add(ww)), null === (dw = this.alsoVisit) || void 0 === dw || dw.call(this, ww, xw))
        }
      }
      rb() {
        const {
          api: ww
        } = this, dw = this.nextFacing;
        ww.forEachEntity(this.visit);
        for (const xw of this.facing) dw.has(xw) || ww.setFacingTolerance(xw, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = dw
      }
      dispose() {
        for (const ww of this.facing) this.api.setFacingTolerance(ww, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  66260: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => zO
    });
    var sw = xw(45842);
    const Kw = "island";
    var ow = xw(66245);

    function vw(ww, dw, xw) {
      const sw = "local" === dw,
        vw = ww.background,
        Ww = dw => vw ? (0, ow.c)(dw[0] - ww.mapOrigin[0], dw[2] - ww.mapOrigin[2], vw.bounds) : [50, 50],
        Sw = (ww.insideDungeon ? [] : ww.landmarks).map((ww => {
          var dw, sw;
          return {
            id: ww.id,
            name: xw(ww.visited && ww.nameKey ? null !== (dw = ww.mapLabelKey) && void 0 !== dw ? dw : ww.nameKey : "skyblockGame:mapUnknown"),
            icon: ww.visited && null !== (sw = ww.icon) && void 0 !== sw ? sw : "unknown",
            visited: ww.visited,
            current: !1,
            position: Ww(ww.position),
            travelKind: "landmark",
            travelId: ww.id
          }
        })),
        Cw = ww.zones.map((dw => {
          var sw;
          return {
            id: dw.id,
            name: xw(dw.visited && dw.nameKey ? dw.nameKey : "skyblockGame:mapUnknown"),
            icon: dw.visited && null !== (sw = dw.icon) && void 0 !== sw ? sw : "unknown",
            visited: dw.visited,
            current: dw.id === ww.zoneId,
            position: dw.position,
            thumbnail: dw.visited ? dw.id : void 0,
            travelKind: "zone",
            travelId: dw.id
          }
        })),
        Hw = ww.insideDungeon || !vw ? [] : ww.portals.map((ww => {
          var dw;
          return {
            id: ww.id,
            name: xw(null !== (dw = ww.nameKey) && void 0 !== dw ? dw : "skyblockGame:mapUnknown"),
            icon: ww.visited ? "dungeons" === ww.destination ? "portal_orange" : "portal" : "unknown",
            visited: ww.visited,
            current: !1,
            position: Ww(ww.position),
            colour: ww.colour,
            travelKind: "zone",
            travelId: ww.destination
          }
        })),
        bw = sw ? Sw : Cw,
        mw = bw.filter((ww => ww.visited)).length,
        Dw = vw ? (vw.bounds.mapMaxX - vw.bounds.mapMinX) / (vw.bounds.mapMaxZ - vw.bounds.mapMinZ) : 2,
        Yw = vw ? JSON.stringify([vw.bounds, ww.mapOrigin]) : "";
      return {
        local: sw,
        points: bw,
        portals: sw ? Hw : [],
        progress: bw.length ? xw("skyblockGame:mapDiscovered", {
          current: String(mw),
          total: String(bw.length)
        }) : null,
        percent: bw.length ? 100 * mw / bw.length : 0,
        canTravel: [...bw, ...sw ? Hw : []].some((ww => ww.visited && !ww.current)),
        noLandmarks: sw && !ww.insideDungeon && 0 === Sw.length,
        background: vw ? {
          imageKey: vw.imageKey,
          fallbackImageKey: ww.zoneId,
          geometryKey: Yw,
          label: xw(vw.labelKey),
          colour: vw.backgroundColour,
          ratio: Dw
        } : null,
        connections: Ow(ww.zones),
        minimap: vw ? {
          imageKey: vw.imageKey,
          fallbackImageKey: ww.zoneId,
          geometryKey: Yw,
          label: xw(vw.labelKey),
          colour: vw.backgroundColour,
          caption: xw(ww.zoneId === Kw ? "skyblockGame:zoneIsland" : vw.labelKey),
          width: (vw.bounds.mapMaxX - vw.bounds.mapMinX) / vw.minimapSpan * 100 + "%",
          height: (vw.bounds.mapMaxZ - vw.bounds.mapMinZ) / vw.minimapSpan * 100 + "%",
          markers: [...Sw, ...Hw]
        } : null
      }
    }

    function Ow(ww) {
      const dw = new Set;
      return ww.flatMap((xw => xw.connections.flatMap((sw => {
        const Kw = ww.find((ww => ww.id === sw)),
          ow = [xw.id, sw].sort().join("|");
        return !Kw || dw.has(ow) ? [] : (dw.add(ow), [{
          id: `${xw.id}-${sw}`,
          start: xw.position,
          end: Kw.position,
          explored: xw.visited && Kw.visited
        }])
      }))))
    }
    var Ww = xw(65991);
    class Sw extends Ww.d {}
    const Cw = "skyblockMapView";
    class Hw extends Sw {
      constructor(ww, dw, xw) {
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ww, Kw, ow), this.requestTravel = dw, this.translate = xw, this.now = vw, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = ww => {
          this.tab = ww, this.feedbackKey = "", this.emit()
        }, this.travel = (ww, dw) => {
          if (!this.map || this.pending || this.kD) return;
          const xw = ("zone" === ww ? this.map.zones : this.map.landmarks).find((ww => ww.id === dw));
          if (xw) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in xw && !xw.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (xw.visited)
              if ("zone" === ww && dw === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const xw = ++this.nextRequestId;
                this.pending = {
                  requestId: xw,
                  expiresAt: this.now() + sw.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ww,
                  mapTravelTargetId: dw,
                  mapTravelRequestId: xw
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
      setTranslator(ww) {
        this.translate = ww, this.emit()
      }
      qb(ww) {
        var dw;
        if (!this.kD)
          if ("entities" !== ww.kind)
            if ("open" !== ww.kind) {
              var xw, sw;
              if ("snapshot" === ww.kind)(null === (xw = ww.snapshot) || void 0 === xw ? void 0 : xw.zoneId) !== (null === (sw = this.map) || void 0 === sw ? void 0 : sw.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ww.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ww.kind) {
                var Kw;
                ww.requestId === (null === (Kw = this.pending) || void 0 === Kw ? void 0 : Kw.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ww.requestId === (null === (dw = this.pending) || void 0 === dw ? void 0 : dw.requestId)) {
                var ow;
                this.pending = null, this.feedbackKey = null !== (ow = ww.errorKey) && void 0 !== ow ? ow : "", null === ww.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ww.entities
      }
      rb() {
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
          presentation: this.map ? vw(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var bw = xw(161);
    const mw = 67.5 * Math.PI / 180;

    function Dw(ww, dw) {
      const xw = Math.abs(ww);
      if (xw > mw || !dw) return null;
      const {
        half: sw,
        pixelsPerTan: Kw,
        knee: ow,
        kneeDistance: vw,
        span: Ow,
        bend: Ww
      } = dw;
      let Sw;
      if (xw <= ow) Sw = Kw * Math.tan(xw);
      else {
        const ww = (xw - ow) / Ow;
        Sw = vw + (sw - vw) * (1 + Ww) * ww / (1 + Ww * ww)
      }
      return 50 + Math.sign(ww) * Sw * 50 / sw
    }
    class Yw {
      constructor(ww, dw) {
        this.map = ww, this.visited = dw, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = dw ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ww = this.map.getSnapshot().map;
        return !ww || ww.insideDungeon ? [] : ww.landmarks.filter((ww => ww.visited === this.visited)).map((ww => {
          var dw, xw;
          return {
            id: `landmark:${ww.id}`,
            position: ww.position,
            icon: null !== (dw = ww.icon) && void 0 !== dw ? dw : "unknown",
            nameKey: null !== (xw = ww.nameKey) && void 0 !== xw ? xw : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class tw {
      constructor(ww, dw, xw, sw) {
        this.map = ww, this.kind = dw, this.position = xw, this.alive = sw, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = dw, this.range = "enemy" === dw ? 48 : 64, this.limit = 12
      }
      yI(ww) {
        if ("enemy" !== this.kind || this.alive(ww.Rs)) return this.position(ww.Rs)
      }
      getPoints() {
        const ww = [];
        for (const sw of this.map.getEntities()) {
          if (sw.kind !== this.kind || "enemy" === this.kind && !this.alive(sw.compassEntityId)) continue;
          const Kw = this.position(sw.compassEntityId);
          var dw, xw;
          if (Kw) ww.push({
            id: `${this.kind}:${sw.compassEntityId}`,
            Rs: sw.compassEntityId,
            kind: this.kind,
            icon: null !== (dw = sw.icon) && void 0 !== dw ? dw : sw.npcSkin ? `npc_${sw.npcSkin}` : this.kind,
            displayName: sw.displayName,
            position: Kw,
            nameKey: null !== (xw = sw.nameKey) && void 0 !== xw ? xw : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ww
      }
    }
    class Mw {
      constructor(ww) {
        this.map = ww, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ww = this.map.getSnapshot().map;
        return !ww || ww.insideDungeon ? [] : ww.portals.map((ww => {
          var dw;
          return {
            id: "portal:" + ww.id,
            kind: "portal",
            position: ww.position,
            nameKey: null !== (dw = ww.nameKey) && void 0 !== dw ? dw : "skyblockGame:compassUnvisitedZone",
            icon: ww.visited ? "dungeons" === ww.destination ? "portal_orange" : "portal" : "unknown",
            colour: ww.colour
          }
        }))
      }
    }
    class nw {
      constructor(ww) {
        this.target = ww, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const ww = this.target();
        return ww ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: ww.position,
          nameKey: ww.nameKey
        }] : []
      }
    }

    function Vw(ww, dw, xw) {
      return bw.d.computeShortestRotation(xw, (0, bw.xb)([ww[0] - dw[0], 0, ww[2] - dw[2]]))
    }

    function Iw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.position,
        Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Vw(sw, dw, xw);
      return {
        ...ww,
        position: sw,
        offset: Kw,
        distance: Math.hypot(sw[0] - dw[0], sw[1] - dw[1], sw[2] - dw[2])
      }
    }
    let Nw;

    function Pw(ww, dw) {
      var xw;
      return (null === (xw = Nw) || void 0 === xw ? void 0 : xw.locale) !== dw && (Nw = {
        locale: dw,
        near: new Intl.NumberFormat(dw, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(dw, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ww < 10 ? Nw.near : Nw.far).format(ww)
    }
    class yw {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ww) {
        return this.providers.set(ww.id, ww), this.refreshAt = 0, () => {
          this.providers.get(ww.id) === ww && (this.providers.delete(ww.id), this.refreshAt = 0)
        }
      }
      frame(ww, dw, xw) {
        if (xw >= this.refreshAt) {
          this.refreshAt = xw + 200, this.candidates = [];
          for (const dw of this.providers.values()) {
            if (!dw.enabled) continue;
            const xw = dw.getPoints().map((dw => {
              const xw = dw.position;
              return {
                point: dw,
                distance: Math.hypot(xw[0] - ww[0], xw[1] - ww[1], xw[2] - ww[2])
              }
            })).filter((ww => ww.distance <= dw.range)).sort(((ww, dw) => ww.distance - dw.distance)).slice(0, dw.limit);
            for (const {
                point: ww
              }
              of xw) this.candidates.push({
              provider: dw,
              point: ww
            })
          }
        }
        const sw = [];
        for (const {
            point: Kw,
            provider: ow
          }
          of this.candidates) {
          if (!ow.enabled) continue;
          const xw = ow.yI ? ow.yI(Kw) : Kw.position;
          if (!xw) continue;
          const vw = Vw(xw, ww, dw);
          Math.abs(vw) <= mw && sw.push(Iw(Kw, ww, dw, xw, vw))
        }
        return sw
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Ew = xw(5035),
      fw = xw(66);
    const Jw = [{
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
      pw = Jw.length;

    function Tw(ww) {
      return ww >= pw ? 1 : ww + 1
    }
    const Uw = "skyblockQuests",
      iw = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      aw = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Aw(ww) {
      let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const xw = Math.max(0, Math.floor(ww)),
        sw = Math.floor(xw % 1e3 / 100),
        Kw = Math.floor(xw / 1e3),
        ow = Kw % 60,
        vw = Math.floor(Kw / 60),
        Ow = vw % 60,
        Ww = Math.floor(vw / 60),
        Sw = ww => ww < 10 ? `0${ww}` : String(ww),
        Cw = dw ? `.${sw}` : "";
      return Ww > 0 ? `${Ww}:${Sw(Ow)}:${Sw(ow)}${Cw}` : `${Ow}:${Sw(ow)}${Cw}`
    }
    const jw = "skyblockDevQuests",
      hw = "none",
      qw = {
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
      uw = "Compressed Messy Stone",
      rw = {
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
      lw = ["Stone", "Diorite", "Andesite", "Granite"],
      kw = new Set(lw),
      Qw = (Object.keys(rw), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Rw = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function zw(ww, dw) {
      const xw = Math.floor(5 * ww / (2 * dw + 1));
      return Math.min(4, Math.max(0, xw))
    }
    var ew = xw(821);
    var Gw = xw(13960);
    var Fw = xw(65595),
      Zw = xw(5027),
      Xw = xw(17),
      Bw = xw(13685);
    const Lw = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      gw = 1e3;

    function wd(ww) {
      return Math.max(0, ww)
    }

    function dd(ww) {
      return 1 + .01 * wd(ww)
    }

    function xd(ww) {
      return 1 + .005 * wd(ww)
    }

    function sd(ww) {
      return 1 + .005 * wd(ww)
    }

    function Kd(ww) {
      return .01 * wd(ww)
    }

    function od(ww) {
      return 150 / (150 + wd(ww))
    }

    function vd(ww) {
      return 1 + .002 * wd(ww)
    }

    function Od(ww) {
      return Math.round(10 * ww) / 10
    }

    function Wd(ww, dw) {
      switch (ww) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Od(100 * (xd(dw) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Od(100 * (dd(dw) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Od(100 * (sd(dw) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Od(100 * Kd(dw))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Od(100 * (1 - od(dw)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Od(100 * (vd(dw) - 1))
          }
      }
    }

    function Sd(ww) {
      return "farming" === ww ? 200 : 100
    }

    function Cd(ww, dw) {
      if (!Number.isSafeInteger(ww) || ww < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const xw = Sd(dw),
        sw = ww => function(ww, dw) {
          return Sd(ww) * dw * (dw + 1) / 2
        }(dw, ww);
      let Kw = Math.min(gw, Math.floor((Math.sqrt(8 * ww / xw + 1) - 1) / 2));
      return Kw < gw && sw(Kw + 1) <= ww ? Kw++ : sw(Kw) > ww && Kw--, {
        totalXp: ww,
        level: Kw,
        xpIntoLevel: ww - sw(Kw),
        xpForNextLevel: Kw === gw ? null : xw * (Kw + 1)
      }
    }
    const Hd = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function bd(ww) {
      return Hd.has(ww)
    }
    const md = new Set(bw.kb);

    function Dd(ww) {
      return md.has(ww)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Yd = {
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
      td = {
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
      cd = {
        ...td,
        ...Object.fromEntries(Object.entries(Qw).map((ww => {
          let [dw, xw] = ww;
          return [dw, 9 * td[xw]]
        })))
      },
      Md = {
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
      nd = {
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
    const Vd = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Id = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Nd(ww) {
      return `rgb(${Id[ww].join(", ")})`
    }

    function Pd(ww, dw, xw) {
      if (!xw) return ww(dw);
      const sw = {};
      for (const [Kw, ow] of Object.entries(xw)) sw[Kw] = "string" === typeof ow ? ow : ww(ow.translationKey);
      return ww(dw, sw)
    }
    class yd {
      constructor(ww, dw) {
        this.now = ww, this.getJournal = dw, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(ww) {
        const dw = Ed(ww);
        if (dw) this.pending.push(ww);
        else {
          const dw = this.pending.findIndex(Ed);
          this.pending.splice(-1 === dw ? this.pending.length : dw, 0, ww)
        }
        return (null === this.current || null !== this.followUp && !dw) && (this.advance(), !0)
      }
      setHeld(ww) {
        return this.held = ww, !ww && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      rb() {
        const ww = this.getJournal(),
          dw = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === dw ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === dw || void 0 === dw ? void 0 : dw.kind) && ww && ww.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === dw || void 0 === dw ? void 0 : dw.kind)) {
          const ww = this.findFollowUp(this.current);
          if ("step" !== (null === ww || void 0 === ww ? void 0 : ww.kind) || ww.questId !== dw.questId || ww.step.id !== dw.step.id) return this.showFollowUp(ww, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ww, dw, xw) {
        var sw, Kw, ow, vw;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ww, xw);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ww);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ww, dw);
        const {
          questCompletionKind: Ow,
          questCompletionNameKey: Ww
        } = this.current, Sw = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Cw = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Hw = "step" === (null === (sw = this.followUp) || void 0 === sw ? void 0 : sw.kind) ? this.followUp : null, bw = "explore" === (null === (Kw = this.followUp) || void 0 === Kw ? void 0 : Kw.kind);
        let mw;
        return mw = bw ? ww("skyblockGame:questExploreTitle") : null !== Hw ? "quest" === Ow ? ww("skyblockGame:questNextQuestTitle", {
          quest: ww(Hw.questNameKey)
        }) : ww("skyblockGame:questNextStepTitle") : ww("started" === Ow ? "skyblockGame:questStartedTitle" : "quest" === Ow ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Ow : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: mw,
          name: bw ? dw("skyblockGame:questExploreName") : null !== Hw ? Pd(dw, Hw.step.nameKey, Hw.step.nameParams) : Pd(dw, Ww, Sw),
          description: bw ? dw("skyblockGame:questExploreDescription") : null === Hw ? null : Pd(dw, Hw.step.descriptionKey, Hw.step.descriptionParams),
          reward: null === this.followUp && Cw > 0 ? dw("skyblockGame:questCoinRewardSuffix", {
            amount: Cw.toLocaleString(xw)
          }) : null,
          iconItem: null !== (ow = null === Hw || void 0 === Hw ? void 0 : Hw.step.questIconItem) && void 0 !== ow ? ow : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Hw && (null === (vw = this.getJournal()) || void 0 === vw ? void 0 : vw.trackedQuestId) === Hw.questId ? Hw.step.nameKey : null
        }
      }
      getSkillLevelView(ww, dw, xw) {
        let {
          skill: sw,
          beforeLevel: Kw,
          level: ow
        } = ww;
        const vw = Wd(sw, Kw),
          Ow = Wd(sw, ow);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: dw(`skyblockGame:${sw}`),
          name: dw("skyblockGame:skillLevelUp", {
            to: ow.toLocaleString(xw)
          }),
          description: vw.percent === Ow.percent ? null : dw(`${Ow.translationKey}Change`, {
            before: vw.percent.toLocaleString(xw),
            after: Ow.percent.toLocaleString(xw)
          }),
          reward: null,
          iconItem: Vd[sw],
          accent: Nd(sw),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ww, dw) {
        let {
          landmarkNameKey: xw
        } = ww;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: dw("skyblockGame:landmarkDiscovered"),
          name: dw(xw),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ww, dw, xw) {
        let {
          titleKey: sw,
          textKey: Kw,
          params: ow = {},
          nameKeys: vw = {},
          iconItem: Ow = null
        } = ww;
        const Ww = {
          ...ow
        };
        for (const [Sw, Cw] of Object.entries(vw)) Ww[Sw] = dw(Cw);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: dw(sw),
          name: xw(Kw, Ww),
          description: null,
          reward: null,
          iconItem: Ow,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var ww;
        if (null !== this.followUp) return 5600;
        switch (null === (ww = this.current) || void 0 === ww ? void 0 : ww.questCompletionKind) {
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
      showFollowUp(ww, dw) {
        null === ww || this.held ? this.advance() : (this.followUp = ww, this.token++, this.shownAt = this.now(), this.expiresAt = null !== dw && void 0 !== dw ? dw : this.shownAt + this.durationMs())
      }
      findFollowUp(ww) {
        var dw;
        const xw = this.getJournal();
        if (!xw || this.hasPendingQuestPopup() || Ed(ww)) return null;
        const sw = "started" === ww.questCompletionKind ? xw.active.some((dw => dw.id === ww.questCompletionQuestId)) : "quest" === ww.questCompletionKind ? xw.completed.some((dw => dw.id === ww.questCompletionQuestId)) : [...xw.active, ...xw.completed].some((dw => dw.id === ww.questCompletionQuestId && dw.subquests.some((dw => dw.id === ww.questCompletionStepId && "completed" === dw.status))));
        if (!sw) return null;
        if ("quest" === ww.questCompletionKind && 0 === xw.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Kw = xw.active.find((ww => ww.id === xw.trackedQuestId)),
          ow = null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.subquests.find((ww => "ready" === ww.status))) && void 0 !== dw ? dw : null === Kw || void 0 === Kw ? void 0 : Kw.subquests.find((ww => "active" === ww.status));
        return ow ? {
          kind: "step",
          questId: Kw.id,
          questNameKey: Kw.nameKey,
          step: ow
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ww => !Ed(ww)))
      }
      advance() {
        var ww;
        this.current = this.held ? null : null !== (ww = this.pending.shift()) && void 0 !== ww ? ww : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Ed(ww) {
      return fd(ww.questCompletionKind)
    }

    function fd(ww) {
      return "skillLevel" === ww || "landmark" === ww || "npcNote" === ww
    }
    var Jd = xw(66037),
      pd = xw(66088);
    const Td = "undefined" !== typeof window && "changed" === new URLSearchParams(window.location.search).get("skyNavWrites");
    class Ud {
      constructor(ww, dw) {
        this.element = ww, this.changedOnly = dw, this.written = new Map
      }
      repeats(ww, dw) {
        return !!this.changedOnly && (this.written.get(ww) === dw || (this.written.set(ww, dw), !1))
      }
      style(ww, dw) {
        this.repeats(ww, dw) || (this.element.style[ww] = dw)
      }
      variable(ww, dw) {
        this.repeats(ww, dw) || this.element.style.setProperty(ww, dw)
      }
      toggleClass(ww, dw) {
        this.repeats(ww, dw) || this.element.classList.toggle(ww, dw)
      }
      hidden(ww) {
        this.repeats("hidden", ww) || this.element.hidden === ww || (this.element.hidden = ww)
      }
      text(ww) {
        this.repeats("text", ww) || this.element.textContent === ww || (this.element.textContent = ww)
      }
      title(ww) {
        this.repeats("title", ww) || this.element.title === ww || (this.element.title = ww)
      }
    }
    var Ad = xw(65810),
      jd = xw(4778);
    const hd = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function qd(ww) {
      const dw = new jd.i(ww);
      return {
        radius: 45,
        squareness: 3,
        wobbles: hd.map((ww => {
          let {
            lobes: xw,
            amount: sw
          } = ww;
          return {
            lobes: xw[Math.floor(dw.next() * xw.length)],
            amount: sw[0] + dw.next() * (sw[1] - sw[0]),
            phase: 2 * dw.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function ud(ww) {
      let {
        radius: dw,
        squareness: xw,
        wobbles: sw,
        samples: Kw
      } = ww;
      const ow = [];
      for (let vw = 0; vw < Kw; vw++) {
        const ww = 2 * Math.PI * vw / Kw,
          Ow = Math.cos(ww),
          Ww = Math.sin(ww),
          Sw = dw * (Math.abs(Ow) ** xw + Math.abs(Ww) ** xw) ** (-1 / xw) * sw.reduce(((dw, xw) => {
            let {
              lobes: sw,
              amount: Kw,
              phase: ow
            } = xw;
            return dw + Kw * Math.sin(sw * ww + ow)
          }), 1);
        ow.push(`${(50+Sw*Ow).toFixed(2)} ${(50+Sw*Ww).toFixed(2)}`)
      }
      return `M${ow.join("L")}Z`
    }
    var rd = xw(3823);
    const ld = `${xw(7265).B}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
    class kd {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Td;
        this.changedOnly = ww, this.compassSpacing = 1, this.compassSize = {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.compassFrames = 0, this.cardinals = [], this.frame = null, this.kD = !1, this.mountCompass = ww => {
          var dw;
          if (null === (dw = this.stopLayout) || void 0 === dw || dw.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ww || this.kD) return;
          const xw = ww.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: this.part(ww),
            track: xw,
            label: this.part(ww.querySelector(".SkyblockCompassLabel"))
          }, xw.replaceChildren();
          for (let Kw = 0; Kw < 4; Kw++) {
            const ww = document.createElement("span");
            ww.className = "SkyblockCompassCardinal", xw.appendChild(ww), this.cardinals.push(this.part(ww))
          }
          const sw = (0, Ad.c)(ld, [ww], this.layout);
          this.stopLayout = () => {
            sw(), xw.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ww => {
          var dw;
          if (null === (dw = this.stopTerrain) || void 0 === dw || dw.call(this), this.stopTerrain = null, this.terrain = null, this.terrainShown = !this.changedOnly, ww && !this.kD && (this.terrain = this.part(ww), this.changedOnly)) {
            const dw = new ResizeObserver((() => {
              this.terrainShown = ww.offsetWidth > 0, this.render(this.frame)
            }));
            dw.observe(ww), this.stopTerrain = () => {
              dw.disconnect()
            }
          }
          this.render(this.frame)
        }, this.mountMinimapSearchArea = ww => {
          this.mountSearchArea("minimap", ww)
        }, this.mountMapSearchArea = ww => {
          this.mountSearchArea("map", ww)
        }, this.mountPlayer = ww => {
          this.player = ww && !this.kD ? this.part(ww) : null, this.render(this.frame)
        }, this.mountWaypoint = ww => {
          var dw, xw;
          if (null === (dw = this.stopWaypoint) || void 0 === dw || dw.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ww || this.kD) return;
          const sw = ww.querySelector(".SkyblockQuestWaypointMarker");
          sw.replaceChildren((0, pd.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: this.part(ww),
            marker: this.part(sw),
            clip: this.part(ww.querySelector(".SkyblockQuestWaypointTextClip")),
            text: this.part(ww.querySelector(".SkyblockQuestWaypointText")),
            label: this.part(ww.querySelector(".SkyblockQuestWaypointLabel")),
            distance: this.part(ww.querySelector(".SkyblockQuestWaypointDistance")),
            hint: this.part(ww.querySelector(".SkyblockQuestWaypointHint"))
          };
          const Kw = () => {
              this.waypointMarkerSize = {
                width: sw.offsetWidth,
                height: sw.offsetHeight
              }, this.waypointInset = {
                x: sw.offsetWidth / 2 + 8,
                top: sw.offsetHeight + 8,
                bottom: 8
              }
            },
            ow = new ResizeObserver((() => {
              Kw(), this.render(this.frame)
            }));
          ow.observe(sw, {
            box: "border-box"
          });
          const vw = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", vw), null === (xw = window.visualViewport) || void 0 === xw || xw.addEventListener("resize", vw), this.stopWaypoint = () => {
            var ww;
            ow.disconnect(), window.removeEventListener("resize", vw), null === (ww = window.visualViewport) || void 0 === ww || ww.removeEventListener("resize", vw)
          }, vw(), Kw(), this.render(this.frame)
        }, this.mountWaypointOrigin = ww => {
          var dw;
          if (null === (dw = this.stopWaypointOrigin) || void 0 === dw || dw.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ww && !this.kD ? Number(ww.dataset.notificationToken) : null, ww && !this.kD && !(0, rd.b)()) {
            const dw = {
              nameKey: ww.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = dw;
            const xw = () => {
                const xw = ww.getBoundingClientRect();
                dw.x = (xw.left + xw.width / 2) / window.innerWidth * 100, dw.y = (xw.top + xw.height / 2) / window.innerHeight * 100
              },
              sw = new ResizeObserver(xw);
            sw.observe(ww.parentElement), sw.observe(ww), window.addEventListener("resize", xw), this.stopWaypointOrigin = () => {
              sw.disconnect(), window.removeEventListener("resize", xw)
            }, xw()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ww = this.compass.root.element,
            dw = getComputedStyle(ww),
            xw = getComputedStyle(document.documentElement),
            sw = parseFloat(xw.fontSize),
            Kw = parseFloat(dw.getPropertyValue("--compass-icon-size")) * sw,
            ow = "1" === dw.getPropertyValue("--compass-fit-top").trim(),
            vw = ow ? 1 : 8,
            Ow = Array.from(document.querySelectorAll(ld), (ww => {
              var dw;
              return (null !== (dw = ww.querySelector(".MiddleTextTop")) && void 0 !== dw ? dw : ww).getBoundingClientRect()
            })).filter((ww => ww.width > 0 && ww.height > 0));
          let Ww = (parseFloat(xw.getPropertyValue("--notchTop")) || 0) + vw,
            Sw = "";
          if (ow) {
            const dw = window.innerWidth / 2,
              xw = ww.getBoundingClientRect().height,
              ow = [Ww, ...Ow.map((ww => Math.max(Ww, ww.bottom + vw)))].sort(((ww, dw) => ww - dw));
            for (const ww of ow) {
              let ow = dw - 8;
              for (const sw of Ow) sw.bottom + vw <= ww || sw.top >= ww + xw + vw || (ow = Math.min(ow, sw.right <= dw ? dw - sw.right - 8 : sw.left - dw - 8));
              const Cw = 2 * ow - Kw;
              if (Cw >= 16 * sw) {
                Sw = `${Cw}px`, Ww = ww;
                break
              }
            }
          }
          ww.style.maxWidth !== Sw && (ww.style.maxWidth = Sw);
          const Cw = ww.getBoundingClientRect(),
            Hw = this.compassSize.trackHalfWidth;
          if (Cw.width > 0) {
            const ww = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ww.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Kw / ww.width
          }
          if (!Sw)
            for (const bw of Ow) bw.right > Cw.left - 8 && bw.left < Cw.right + 8 && (Ww = Math.max(Ww, bw.bottom + vw));
          ww.style.top = `${Ww}px`, this.compassSize.trackHalfWidth !== Hw && this.render(this.frame)
        }
      }
      part(ww) {
        return new Ud(ww, this.changedOnly)
      }
      mountSearchArea(ww, dw) {
        this.searchAreas[ww] = dw && !this.kD ? this.part(dw) : null, this.render(this.frame)
      }
      render(ww) {
        if (this.kD) return;
        if (this.frame = ww, this.compass && (this.compass.root.hidden(!ww), ww)) {
          const dw = this.compassSize.trackHalfWidth / 50;
          ww.compass.cardinals.forEach(((ww, xw) => {
            const sw = this.cardinals[xw];
            sw.text(ww.name), sw.hidden(ww.hidden), ww.hidden || sw.style("translate", ww.left * dw + "px")
          }));
          const xw = ++this.compassFrames;
          ww.compass.markers.forEach(((sw, Kw) => {
            var ow;
            let vw = this.markers.get(sw.id);
            if (!vw) {
              const ww = document.createElement("span");
              ww.className = "SkyblockCompassMarker", vw = {
                part: this.part(ww),
                icon: "",
                seen: xw
              }, this.markers.set(sw.id, vw), this.compass.track.appendChild(ww)
            }
            vw.seen = xw;
            const {
              part: Ow
            } = vw;
            vw.icon !== sw.icon && (vw.icon = sw.icon, Ow.element.dataset.icon = sw.icon, Ow.element.replaceChildren((0, pd.c)(sw.icon))), Ow.style("color", null !== (ow = sw.colour) && void 0 !== ow ? ow : ""), Ow.style("translate", sw.left * dw + "px"), Ow.style("zIndex", String(ww.compass.markers.length - Kw)), Ow.title(sw.name)
          }));
          for (const [ww, sw] of this.markers) sw.seen !== xw && (sw.part.element.remove(), this.markers.delete(ww));
          this.compass.label.text(ww.compass.label)
        }
        this.terrain && (this.terrain.hidden(!(null !== ww && void 0 !== ww && ww.player)), null !== ww && void 0 !== ww && ww.player && this.terrainShown && (this.terrain.style("transform", (0, ow.k)(ww.player)), this.terrain.variable("--minimap-icon-rotation", -ww.player.rotation + "rad")));
        const dw = null === ww || void 0 === ww ? void 0 : ww.searchArea;
        for (const xw of [this.terrainShown ? this.searchAreas.minimap : null, this.searchAreas.map])
          if (xw && (xw.hidden(!dw), dw)) {
            this.searchAreaPath.seed !== dw.shapeSeed && (this.searchAreaPath = {
              seed: dw.shapeSeed,
              d: ud(qd(dw.shapeSeed))
            });
            const {
              element: ww
            } = xw;
            if (ww.dataset.shapeSeed !== dw.shapeSeed) {
              ww.dataset.shapeSeed = dw.shapeSeed;
              for (const dw of ww.querySelectorAll("path")) dw.setAttribute("d", this.searchAreaPath.d)
            }
            xw.style("left", `${dw.left}%`), xw.style("top", `${dw.top}%`), xw.style("width", `${dw.width}%`), xw.style("height", `${dw.height}%`)
          } if (this.player && (this.player.hidden(!(null !== ww && void 0 !== ww && ww.player) || ww.player.hidden), null !== ww && void 0 !== ww && ww.player && (this.player.style("left", `${ww.player.left}%`), this.player.style("top", `${ww.player.top}%`), this.player.variable("--map-player-rotation", -ww.player.rotation + "rad"))), this.waypoint) {
          const {
            root: dw,
            marker: xw,
            clip: sw,
            text: Kw,
            label: ow,
            distance: vw,
            hint: Ow
          } = this.waypoint, Ww = !(null !== ww && void 0 !== ww && ww.waypoint) || null !== ww.waypoint.popupToken && ww.waypoint.popupToken !== this.waypointOriginToken;
          dw.hidden(Ww);
          let Sw = 1;
          const Cw = this.waypointLaunch;
          if (!Ww && Cw && ww.waypoint.nameKey === Cw.nameKey) {
            const ww = performance.now();
            Cw.startedAt ??= ww, Sw = Math.min(1, Math.max(0, (ww - Cw.startedAt - 450) / 1e3)), xw.style("opacity", String(Math.min(1, (ww - Cw.startedAt) / 150))), 1 === Sw && (this.waypointLaunch = null)
          } else xw.style("opacity", ""), Cw && null !== Cw.startedAt && (this.waypointLaunch = null);
          if (dw.toggleClass("Launching", Sw < 1), null !== ww && void 0 !== ww && ww.waypoint) {
            const dw = this.waypointInset,
              Ww = "quest_talk" === ww.waypoint.markerIcon ? function(ww, dw, xw) {
                if (!ww.text || null === ww.blockHeight || 0 === ww.nearness) return ww;
                const sw = ww.blockHeight / 100 * xw.height,
                  Kw = -ww.nearness * (Qd * sw + dw.width / 2),
                  ow = ww.nearness * (Rd * sw + dw.height / 2);
                return {
                  ...ww,
                  text: {
                    x: ww.text.x + Kw / xw.width * 100,
                    y: ww.text.y + ow / xw.height * 100
                  }
                }
              }(ww.waypoint, this.waypointMarkerSize, this.viewport) : ww.waypoint,
              Hw = (0, Jd.e)(Ww, dw, this.viewport),
              bw = Sw * Sw * (3 - 2 * Sw),
              mw = Sw < 1 ? Cw.x + (Hw.x - Cw.x) * bw : Hw.x,
              Dw = Sw < 1 ? Cw.y + (Hw.y - Cw.y) * bw : Hw.y;
            xw.style("translate", `${mw}vw ${Dw}vh`), sw.style("clipPath", `inset(${dw.top}px ${dw.x}px ${dw.bottom}px)`), Kw.hidden(Sw < 1 || !ww.waypoint.text), Kw.style("opacity", String(1 - ww.waypoint.nearness)), ww.waypoint.text && Kw.style("translate", `${ww.waypoint.text.x}vw ${ww.waypoint.text.y}vh`), ow.text(ww.waypoint.name), this.markerIcon !== ww.waypoint.markerIcon && (this.markerIcon = ww.waypoint.markerIcon, xw.element.replaceChildren((0, pd.c)(this.markerIcon))), vw.text(ww.waypoint.distance), Ow.hidden(null === ww.waypoint.hint), null !== ww.waypoint.hint && Ow.text(ww.waypoint.hint)
          }
        }
      }
      dispose() {
        var ww, dw, xw;
        this.mountWaypointOrigin(null), this.render(null), null === (ww = this.stopLayout) || void 0 === ww || ww.call(this), this.stopLayout = null, null === (dw = this.stopWaypoint) || void 0 === dw || dw.call(this), this.stopWaypoint = null, this.compass = null, null === (xw = this.stopTerrain) || void 0 === xw || xw.call(this), this.stopTerrain = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.kD = !0
      }
    }
    const Qd = .55,
      Rd = .6;
    var zd = xw(66239);
    const ed = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Gd {
      constructor(ww, dw, xw, sw) {
        this.map = ww, this.quests = dw, this.compass = xw, this.display = new kd, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.kD = !1, this.snapshot = null, this.texts = new Map, this.distanceTexts = {
          metres: new Map,
          tenths: new Map
        }, this.translate = sw
      }
      setTranslator(ww, dw) {
        this.translate = ww, this.locale = dw, this.metresFormat = new Intl.NumberFormat(dw), this.texts.clear(), this.distanceTexts.metres.clear(), this.distanceTexts.tenths.clear()
      }
      translateCached(ww) {
        let dw = this.texts.get(ww);
        return void 0 === dw && (dw = this.translate(ww), this.texts.set(ww, dw)), dw
      }
      distanceText(ww, dw) {
        const xw = this.distanceTexts[dw],
          sw = Math.round("tenths" === dw ? 10 * ww : ww);
        let Kw = xw.get(sw);
        if (void 0 === Kw) {
          xw.size >= 500 && xw.clear();
          const ow = "tenths" === dw ? Pw(ww, this.locale) : this.metresFormat.format(sw);
          Kw = this.translate("skyblockGame:waypointDistance", {
            distance: ow
          }), xw.set(sw, Kw)
        }
        return Kw
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ww, dw, xw) {
        if (this.kD) return;
        if (!ww) return this.snapshot = null, void this.display.render(null);
        const sw = this.map.getSnapshot().map,
          Kw = xw.cameraHeading,
          vw = function(ww) {
            const dw = ww.trackHalfWidth;
            if (dw <= 0) return null;
            const xw = ww.screenHalfWidth / (ww.tanHalfFovX * Math.max(.5, Math.cos(ww.pitch))),
              sw = Math.min(Math.atan(.6 * dw / xw), .75 * mw),
              Kw = xw * Math.tan(sw),
              ow = mw - sw;
            return {
              half: dw,
              pixelsPerTan: xw,
              knee: sw,
              kneeDistance: Kw,
              span: ow,
              bend: Math.max(0, xw * ow / (Math.cos(sw) ** 2 * (dw - Kw)) - 1)
            }
          }({
            ...this.display.compassSize,
            tanHalfFovX: xw.tanHalfFovX,
            pitch: xw.cameraPitch
          }),
          Ow = [];
        if (sw)
          for (const ow of this.compass.frame(ww, Kw, dw)) {
            const ww = Dw(ow.offset, vw);
            null !== ww && Ow.push({
              ...ow,
              left: ww
            })
          }
        const Ww = function(ww, dw) {
            const xw = [],
              sw = ww => "quest" === ww.kind ? ww.distance - 1 : ww.distance,
              Kw = [...ww].sort(((ww, dw) => sw(ww) - sw(dw) || ww.id.localeCompare(dw.id)));
            for (const ow of Kw) {
              let ww = !1;
              if ("quest" !== ow.kind)
                for (const sw of xw)
                  if (Math.abs(sw.left - ow.left) < dw) {
                    ww = !0;
                    break
                  } ww || xw.push(ow)
            }
            return xw
          }(Ow, this.display.compassSpacing),
          Sw = function(ww) {
            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              xw = null;
            for (const sw of ww) Math.abs(sw.offset) <= dw && (!xw || sw.distance < xw.distance || sw.distance === xw.distance && Math.abs(sw.offset) < Math.abs(xw.offset)) && (xw = sw);
            return xw
          }(Ww),
          Cw = ww => {
            var dw;
            return null !== (dw = ww.displayName) && void 0 !== dw ? dw : this.translateCached(ww.nameKey)
          },
          Hw = {
            compass: {
              markers: Ww.map((ww => ({
                id: ww.id,
                icon: ww.icon,
                colour: ww.colour,
                name: Cw(ww),
                left: ww.left
              }))),
              cardinals: zd.b.map((ww => {
                let {
                  name: dw,
                  bearing: xw
                } = ww;
                const sw = Dw(bw.d.computeShortestRotation(Kw, xw), vw);
                return {
                  name: dw,
                  left: null !== sw && void 0 !== sw ? sw : 0,
                  hidden: null === sw
                }
              })),
              label: Sw ? `${Cw(Sw)} \xb7 ${this.distanceText(Sw.distance,Sw.distance<10?"tenths":"metres")}` : ""
            },
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== sw && void 0 !== sw && sw.background) {
          const dw = ww[0] - sw.mapOrigin[0],
            xw = ww[2] - sw.mapOrigin[2],
            [vw, Ow] = (0, ow.c)(dw, xw, sw.background.bounds);
          Hw.player = {
            left: vw,
            top: Ow,
            hidden: vw < 0 || Ow < 0 || vw > 100 || Ow > 100,
            rotation: (0, ow.g)(Kw)
          }
        }
        const {
          waypoint: Yw
        } = this.quests.getSnapshot();
        if ("search" === (null === Yw || void 0 === Yw ? void 0 : Yw.questMarkerIcon) && null !== sw && void 0 !== sw && sw.background) {
          const {
            bounds: ww
          } = sw.background, [dw, xw] = (0, ow.c)(Yw.position[0] - sw.mapOrigin[0], Yw.position[2] - sw.mapOrigin[2], ww);
          Hw.searchArea = {
            left: dw,
            top: xw,
            width: 6400 / (ww.mapMaxX - ww.mapMinX),
            height: 6400 / (ww.mapMaxZ - ww.mapMinZ),
            shapeSeed: Yw.nameKey
          }
        }
        const tw = this.quests.getNotificationSnapshot(),
          Mw = "completion" === (null === tw || void 0 === tw ? void 0 : tw.phase) && !fd(tw.kind);
        if (Yw && !Mw) {
          const {
            position: dw
          } = Yw, sw = Math.hypot(dw[0] - ww[0], dw[1] - ww[1], dw[2] - ww[2]), Kw = "talk" === Yw.questMarkerIcon ? Math.min(1, Math.max(0, (10 - sw) / 5)) : 0, ow = xw.projectWorldPosToViewport(dw), vw = Kw > 0 && ow ? xw.projectWorldPosToViewport([dw[0], dw[1] - 1, dw[2]]) : null, {
            x: Ow,
            y: Ww
          } = null !== ow && void 0 !== ow ? ow : xw.projectWorldPosToScreenPos(dw);
          Hw.waypoint = {
            x: Ow,
            y: Ww,
            text: ow,
            nearness: Kw * Kw * (3 - 2 * Kw),
            blockHeight: ow && vw ? vw.y - ow.y : null,
            name: this.translateCached(Yw.nameKey),
            nameKey: Yw.nameKey,
            markerIcon: Yw.questMarkerIcon ? ed[Yw.questMarkerIcon] : "quest",
            popupToken: (null === tw || void 0 === tw ? void 0 : tw.waypointNameKey) === Yw.nameKey ? tw.token : null,
            distance: this.distanceText(sw, "metres"),
            hint: "search" === Yw.questMarkerIcon && Math.hypot(dw[0] - ww[0], dw[2] - ww[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Hw, this.display.render(Hw)
      }
      dispose() {
        this.kD = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Fd = "skyblockSkillsView";
    class Zd extends Sw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          xw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww => ww,
          sw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Kw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww => ww;
        super(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = dw, this.translate = xw, this.locale = sw, this.itemName = Kw, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ww => {
          this.selected = ww, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(ww, dw, xw) {
        this.translate = ww, dw !== this.locale && (this.numberFormat = new Intl.NumberFormat(dw)), this.locale = dw, this.itemName = xw, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ww) {
        let dw = this.skillText.get(ww);
        return dw || (dw = {
          label: this.translate(`skyblockGame:${ww}`),
          description: this.translate(`skyblockGame:${ww}Description`)
        }, this.skillText.set(ww, dw)), dw
      }
      sources(ww) {
        if ("mining" === ww || "fishing" === ww) return this.buildSources(ww);
        let dw = this.sourceText.get(ww);
        return dw || (dw = this.buildSources(ww), this.sourceText.set(ww, dw)), dw
      }
      buildSources(ww) {
        const dw = this.translate;
        return "exploration" === ww ? [dw("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), dw("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ww ? [dw("skyblockGame:logSource", {
          xp: this.number(Yd["Maple Log"])
        })] : "combat" === ww ? [dw("skyblockGame:creatureKillSource"), dw("skyblockGame:noEnvironmentalXp")] : "farming" === ww ? [dw("skyblockGame:cropSource", {
          xp: this.number(Md["Wheat|FreshlyGrown"])
        }), dw("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), dw("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ww ? cd : nd).map((ww => {
          let [xw, sw] = ww;
          return dw("skyblockGame:itemXpSource", {
            item: this.itemName(xw),
            xp: this.number(sw)
          })
        }))
      }
      number(ww) {
        return this.numberFormat.format(ww)
      }
      benefit(ww, dw) {
        const xw = Wd(ww, dw);
        return this.translate(xw.translationKey, {
          bonus: this.number(xw.percent)
        })
      }
      qb(ww) {
        if (!this.kD) {
          if ("snapshot" === ww.kind) this.progress = ww.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ww.kind && this.progress) {
            const {
              award: dw
            } = ww;
            this.progress = {
              ...this.progress,
              [dw.skill]: dw.after
            };
            for (const [ww, sw] of this.pending) sw.skill === dw.skill && this.pending.delete(ww);
            const xw = dw.after.level > dw.before.level;
            this.recordGain(dw.skill, dw.amount, xw ? ++this.nextLevelUpToken : null), xw && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: dw.skill,
              beforeLevel: dw.before.level,
              level: dw.after.level
            })
          } else {
            if ("rejectBlock" === ww.kind) return void this.rejectBlock(ww.position);
            if ("open" === ww.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ww, dw, xw) {
        if (!this.progress || this.kD || xw) return;
        const sw = function(ww, dw) {
          const xw = ww.split("|")[0];
          return "Air" === dw || dw === `Barkless ${ww}` ? Object.hasOwn(Yd, xw) ? {
            skill: "foraging",
            amount: Yd[xw]
          } : "Air" !== dw ? null : Object.hasOwn(cd, ww) ? {
            skill: "mining",
            amount: cd[ww]
          } : bd(ww) ? {
            skill: "farming",
            amount: 10
          } : Dd(ww) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Md, ww) ? {
            skill: "farming",
            amount: Md[ww]
          } : Object.hasOwn(rw, ww) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(dw, "Air");
        if (!sw) return;
        const Kw = ww.join(",");
        if (this.pending.has(Kw)) return;
        const ow = this.predictedProgress(sw.skill).totalXp + sw.amount;
        Number.isSafeInteger(ow) && (this.pending.set(Kw, {
          ...sw,
          expires: this.now() + 2e3
        }), this.recordGain(sw.skill, 0), this.emit())
      }
      rejectBlock(ww) {
        this.pending.delete(ww.join(",")) && this.emit()
      }
      rb() {
        if (this.kD) return;
        let ww = !1;
        for (const [dw, xw] of this.pending) xw.expires <= this.now() && (this.pending.delete(dw), ww = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ww = !0), ww && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ww, dw) {
        var xw, sw;
        let Kw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const ow = (null === (xw = this.recent) || void 0 === xw ? void 0 : xw.skill) === ww && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          vw = (null === (sw = this.recent) || void 0 === sw ? void 0 : sw.skill) === ww && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ww,
          confirmed: ow + dw,
          expires: this.now() + 3e3,
          levelUpToken: null !== Kw && void 0 !== Kw ? Kw : vw
        }
      }
      pendingXp(ww) {
        let dw = 0;
        for (const xw of this.pending.values()) xw.skill === ww && (dw += xw.amount);
        return dw
      }
      predictedProgress(ww) {
        const dw = this.progress[ww],
          xw = this.pendingXp(ww);
        return xw ? Cd(dw.totalXp + xw, ww) : dw
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ww, dw, xw;
        const sw = this.progress ? Lw.map((ww => {
            const dw = this.predictedProgress(ww);
            return {
              ...this.text(ww),
              icon: Vd[ww],
              benefit: this.benefit(ww, dw.level),
              sources: this.sources(ww),
              id: ww,
              selected: ww === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(dw.level)
              }),
              xp: null === dw.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(dw.xpIntoLevel),
                target: this.number(dw.xpForNextLevel)
              }),
              percent: null === dw.xpForNextLevel ? 100 : Math.min(100, dw.xpIntoLevel / dw.xpForNextLevel * 100)
            }
          })) : [],
          Kw = sw.find((ww => {
            var dw;
            return ww.id === (null === (dw = this.recent) || void 0 === dw ? void 0 : dw.skill)
          })),
          ow = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: sw,
          detail: null !== (ww = sw.find((ww => ww.selected))) && void 0 !== ww ? ww : null,
          overallLevel: this.progress ? Lw.reduce(((ww, dw) => ww + this.predictedProgress(dw).level), 0) : null,
          hud: Kw && ow > 0 ? {
            skill: Kw,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(ow)
            }),
            levelUpToken: null !== (dw = null === (xw = this.recent) || void 0 === xw ? void 0 : xw.levelUpToken) && void 0 !== dw ? dw : null,
            colour: Nd(Kw.id)
          } : null
        }
      }
    }
    const Xd = Math.max(1600, 600, 950) + 400,
      Bd = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Ld = "skyblockQuestsView",
      gd = "skyblockQuestNotificationView";
    class wx extends Sw {
      constructor(ww, dw, xw) {
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Ow = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ww, Kw, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = dw, this.translate = xw, this.now = ow, this.locale = vw, this.publishNotification = Ow, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ww, dw;
          this.selected = null !== (ww = null === (dw = this.authoritative) || void 0 === dw ? void 0 : dw.trackedQuestId) && void 0 !== ww ? ww : null, this.show()
        }, this.select = ww => {
          this.selected = ww, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ww = this.snapshot.detail;
          !this.kD && null !== ww && void 0 !== ww && ww.canTrack && (this.trackReplyDeadline = this.now() + sw.b, this.requestTracking(ww.id), this.emit())
        }, this.viewDialogue = () => {
          const ww = this.snapshot.detail;
          var dw;
          ww && (null === (dw = this.onViewDialogue) || void 0 === dw || dw.call(this, ww.id))
        }, this.notifications = new yd(ow, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ww, dw;
        return null !== (ww = null === (dw = this.authoritative) || void 0 === dw ? void 0 : dw.trackedQuestId) && void 0 !== ww ? ww : null
      }
      notify(ww) {
        !this.kD && this.notifications.enqueue(ww) && this.emitNotification()
      }
      setNotificationsHeld(ww) {
        (this.notifications.setHeld(ww) || ww) && this.emitNotification()
      }
      rb() {
        var ww, dw;
        if (this.kD) return;
        this.notifications.rb() && this.emitNotification();
        let xw = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, xw = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, xw = !0);
        const sw = dx(this.authoritative);
        null !== sw && void 0 !== sw && null !== (ww = sw.questClock) && void 0 !== ww && ww.running && this.clockText(sw) !== (null === (dw = this.snapshot.tracked) || void 0 === dw ? void 0 : dw.clock) && (xw = !0), xw && this.emit()
      }
      setTranslator(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ww, this.locale = dw, this.emitNotification(), this.emit()
      }
      qb(ww) {
        if (!this.kD)
          if ("completion" === ww.kind) this.notify(ww.questCompletion);
          else if ("landmark" === ww.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ww.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ww.kind) {
          var dw, xw, sw;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ww.npcNoteTitleKey,
            textKey: ww.npcNoteTextKey,
            params: null !== (dw = ww.npcNoteParams) && void 0 !== dw ? dw : {},
            nameKeys: null !== (xw = ww.npcNoteNameKeys) && void 0 !== xw ? xw : {},
            iconItem: null !== (sw = ww.npcNoteIconItem) && void 0 !== sw ? sw : null
          })
        } else if ("open" === ww.kind) this.show();
        else if ("guidance" === ww.kind) this.waypoint = ww.waypoint, this.compassTarget = ww.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ww.kind) {
          this.authoritative = ww.snapshot, this.notifications.rb() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const dw = this.trackedStepPulse;
          this.updateTrackedStepPulse(ww.snapshot), this.emit(), this.trackedStepPulse > dw && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.kD || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ww;
        return null !== (ww = this.translateWithIcons) && void 0 !== ww ? ww : this.translate
      }
      clockText(ww) {
        const dw = ww.questClock;
        if (!dw) return null;
        const xw = dw.elapsedMs + (dw.running ? this.now() - this.receivedAt : 0);
        return void 0 === dw.countdownFromMs ? Aw(xw, !1) : Aw(1e3 * Math.ceil(Math.max(0, dw.countdownFromMs - xw) / 1e3), !1)
      }
      updateTrackedStepPulse(ww) {
        var dw, xw, sw;
        const Kw = dx(ww);
        if (!Kw) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const ow = ww => Kw.subquests.filter((dw => ww(dw.status))).map((ww => ww.id)),
          vw = ow((ww => "completed" === ww || "skipped" === ww)),
          Ow = ow((ww => "locked" !== ww)),
          Ww = (null === (dw = this.trackedSteps) || void 0 === dw ? void 0 : dw.questId) === Kw.id && Kw.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Ww) {
          const ww = vw.filter((ww => !Ww.finished.has(ww))),
            dw = ow((ww => "active" === ww || "ready" === ww)).filter((ww => !Ww.unlocked.has(ww)));
          ww.length > 0 && this.trackedStepPulse++, (ww.length > 0 || dw.length > 0) && (this.trackedChange = {
            finished: new Set(ww),
            unlocked: new Set(dw),
            expiresAt: this.now() + Xd
          })
        } else {
          var Sw;
          this.trackedStepPulse = (null === (Sw = this.trackedSteps) || void 0 === Sw ? void 0 : Sw.questId) === Kw.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Kw.id,
          progress: Kw.progress,
          finished: new Set([...null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.finished) && void 0 !== xw ? xw : [], ...vw]),
          unlocked: new Set([...null !== (sw = null === Ww || void 0 === Ww ? void 0 : Ww.unlocked) && void 0 !== sw ? sw : [], ...Ow])
        }
      }
      entry(ww, dw) {
        var xw, sw;
        const Kw = ww.id === (null === (xw = this.authoritative) || void 0 === xw ? void 0 : xw.trackedQuestId),
          ow = null !== this.trackReplyDeadline,
          vw = this.questTextTranslator(),
          Ow = ww.subquests.map((dw => {
            var xw, sw, ow, Ow, Ww, Sw;
            const Cw = null !== (xw = dw.handInNpcName) && void 0 !== xw ? xw : ww.giverName,
              Hw = this.translate("skyblockGame:progress", {
                current: dw.progress.toLocaleString(this.locale),
                target: dw.target.toLocaleString(this.locale)
              }),
              bw = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Cw ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [dw.status],
              mw = "active" === dw.status || "ready" === dw.status;
            return {
              id: dw.id,
              name: Pd(vw, dw.nameKey, dw.nameParams),
              description: Pd(vw, dw.descriptionKey, dw.descriptionParams),
              progress: Hw,
              status: dw.status,
              statusLabel: bw ? this.translate(bw, {
                npc: Cw
              }) : Hw,
              iconItem: mw && null !== (sw = dw.questIconItem) && void 0 !== sw ? sw : null,
              barPercent: "active" === dw.status && dw.showsProgressBar ? Math.min(100, 100 * dw.progress / dw.target) : null,
              justFinished: Kw && null !== (ow = null === (Ow = this.trackedChange) || void 0 === Ow ? void 0 : Ow.finished.has(dw.id)) && void 0 !== ow && ow,
              justUnlocked: Kw && null !== (Ww = null === (Sw = this.trackedChange) || void 0 === Sw ? void 0 : Sw.unlocked.has(dw.id)) && void 0 !== Ww && Ww
            }
          }));
        return {
          id: ww.id,
          name: Pd(vw, ww.nameKey, ww.nameParams),
          description: Pd(vw, ww.descriptionKey, ww.descriptionParams),
          progress: dw ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ww.progress.toLocaleString(this.locale),
            target: ww.target.toLocaleString(this.locale)
          }),
          completed: dw,
          tracked: Kw,
          selected: ww.id === this.selected,
          canTrack: !dw && !Kw && !ow,
          trackLabel: this.translate(Kw ? "skyblockGame:trackingQuest" : ow ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ww.id,
          subquests: Ow,
          focusStep: null !== (sw = Ow.find((ww => null !== ww.barPercent))) && void 0 !== sw ? sw : null,
          clock: this.clockText(ww)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ww, dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw;
        const Cw = [...null !== (ww = null === (dw = this.authoritative) || void 0 === dw ? void 0 : dw.active) && void 0 !== ww ? ww : [], ...null !== (xw = null === (sw = this.authoritative) || void 0 === sw ? void 0 : sw.completed) && void 0 !== xw ? xw : []];
        var Hw, bw, mw, Dw;
        Cw.some((ww => ww.id === this.selected)) || (this.selected = null !== (Hw = null !== (bw = null === (mw = this.authoritative) || void 0 === mw ? void 0 : mw.trackedQuestId) && void 0 !== bw ? bw : null === (Dw = Cw[0]) || void 0 === Dw ? void 0 : Dw.id) && void 0 !== Hw ? Hw : null);
        const Yw = null !== (Kw = null === (ow = this.authoritative) || void 0 === ow ? void 0 : ow.active.map((ww => this.entry(ww, !1)))) && void 0 !== Kw ? Kw : [];
        Yw.sort(((ww, dw) => Number(dw.tracked) - Number(ww.tracked)));
        const tw = null !== (vw = null === (Ow = this.authoritative) || void 0 === Ow ? void 0 : Ow.completed.map((ww => this.entry(ww, !0)))) && void 0 !== vw ? vw : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Yw,
          completed: tw,
          completedExpanded: this.completedExpanded,
          detail: null !== (Ww = [...Yw, ...tw].find((ww => ww.selected))) && void 0 !== Ww ? Ww : null,
          tracked: null !== (Sw = Yw.find((ww => ww.tracked))) && void 0 !== Sw ? Sw : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function dx(ww) {
      var dw;
      return null !== (dw = null === ww || void 0 === ww ? void 0 : ww.active.find((dw => dw.id === ww.trackedQuestId))) && void 0 !== dw ? dw : null
    }
    const xx = "skyblockDungeonsView";
    class sx extends Sw {
      constructor(ww, dw) {
        let xw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          sw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = dw, this.locale = xw, this.requestEnter = sw, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = ww => {
          this.selected = ww, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const ww = this.pickerEntry(),
            dw = null === ww || void 0 === ww ? void 0 : ww.difficulties[this.pageIndex];
          void 0 !== dw && null !== dw.unlockedBoss && (this.close(), this.requestEnter(ww.id, dw.difficulty))
        }
      }
      setTranslator(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ww, this.locale = dw, this.emit()
      }
      qb(ww) {
        var dw, xw;
        if (!this.kD) return "open" === ww.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ww.kind ? "snapshot" === ww.kind && (this.authoritative = ww.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (dw = null === (xw = this.pickerEntry()) || void 0 === xw ? void 0 : xw.difficulties.length) && void 0 !== dw ? dw : 1) - 1)), null === ww.snapshot && this.open ? this.close() : this.emit()) : this.choose(ww.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ww) {
        var dw;
        const xw = null === (dw = this.authoritative) || void 0 === dw ? void 0 : dw.dungeons.find((dw => dw.id === ww));
        void 0 !== xw ? this.open && this.pickerDungeonId === ww || (this.pickerDungeonId = ww, this.pageIndex = Math.max(0, xw.difficulties.findLastIndex((ww => null !== ww.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ww}`)
      }
      turnTo(ww) {
        var dw, xw;
        const sw = null !== (dw = null === (xw = this.pickerEntry()) || void 0 === xw ? void 0 : xw.difficulties.length) && void 0 !== dw ? dw : 0;
        ww < 0 || ww >= sw || ww === this.pageIndex || (this.pageIndex = ww, this.emit())
      }
      pickerEntry() {
        var ww, dw;
        return null !== (ww = null === (dw = this.authoritative) || void 0 === dw ? void 0 : dw.dungeons.find((ww => ww.id === this.pickerDungeonId))) && void 0 !== ww ? ww : null
      }
      difficulty(ww) {
        const dw = ww.completions > 0,
          xw = null === ww.bestMs ? null : Aw(ww.bestMs);
        return {
          difficulty: ww.difficulty,
          label: this.translate(iw[ww.difficulty]),
          colour: aw[ww.difficulty],
          beaten: dw,
          bestTime: xw,
          completions: ww.completions,
          summary: dw ? [null === xw ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: xw
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ww.completions.toLocaleString(this.locale)
          })].filter((ww => null !== ww)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ww) {
        const dw = ww.difficulties.map((ww => this.difficulty(ww))),
          xw = dw.filter((ww => ww.beaten)).length;
        return {
          id: ww.id,
          name: this.translate(ww.nameKey),
          selected: ww.id === this.selected,
          beatenSummary: `${xw} / ${dw.length}`,
          difficulties: dw
        }
      }
      picker() {
        const ww = this.pickerEntry();
        if (null === ww || 0 === ww.difficulties.length) return null;
        const dw = ww.difficulties.map(((dw, xw) => {
          var sw, Kw, ow, vw;
          const Ow = dw.unlockedBoss,
            Ww = null === Ow ? this.lockedHint(ww, xw) : null;
          return {
            ...this.difficulty(dw),
            unlocked: null !== Ow,
            bossName: null === Ow ? null : this.translate(Ow.bossNameKey),
            bossMobType: null !== (sw = null === Ow || void 0 === Ow ? void 0 : Ow.bossMobType) && void 0 !== sw ? sw : null,
            bossMobVariation: null !== (Kw = null === Ow || void 0 === Ow ? void 0 : Ow.bossMobVariation) && void 0 !== Kw ? Kw : null,
            lockedHint: null !== (ow = null === Ww || void 0 === Ww ? void 0 : Ww.text) && void 0 !== ow ? ow : null,
            lockedHintHighlight: null !== (vw = null === Ww || void 0 === Ww ? void 0 : Ww.highlight) && void 0 !== vw ? vw : null,
            current: xw === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ww.nameKey),
          pages: dw,
          page: dw[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < dw.length - 1
        }
      }
      lockedHint(ww, dw) {
        var xw, sw, Kw;
        if (0 === dw && "number" === typeof ww.combatLevelLock) {
          const dw = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ww.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: dw,
            colour: Nd("combat"),
            icon: Vd.combat
          })
        }
        const ow = null !== (xw = null === (sw = this.authoritative) || void 0 === sw ? void 0 : sw.dungeons) && void 0 !== xw ? xw : [],
          vw = dw > 0 ? ww : null !== (Kw = ow[ow.indexOf(ww) - 1]) && void 0 !== Kw ? Kw : null,
          Ow = dw > 0 ? ww.difficulties[dw - 1] : null === vw || void 0 === vw ? void 0 : vw.difficulties[0];
        if (null === vw || void 0 === Ow) return null;
        const Ww = this.translate(vw.nameKey);
        if (null === Ow.unlockedBoss) return vw === ww ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Ow.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Ww
        }, Ow.difficulty);
        const Sw = this.translate(Ow.unlockedBoss.bossNameKey);
        return vw === ww ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Sw
        }, Ow.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Sw,
            dungeon: Ww
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ww, dw, xw) {
        return this.hintHighlighting(ww, dw, "difficulty", {
          name: this.translate(iw[xw]),
          colour: aw[xw],
          icon: null
        })
      }
      hintHighlighting(ww, dw, xw, sw) {
        let {
          name: Kw,
          colour: ow,
          icon: vw
        } = sw;
        const Ow = this.translate(ww, {
          ...dw,
          [xw]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ww, {
            ...dw,
            [xw]: Kw
          }),
          highlight: 2 === Ow.length ? {
            before: Ow[0],
            name: Kw,
            after: Ow[1],
            colour: ow,
            icon: vw
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ww, dw, xw;
        const sw = null !== (ww = null === (dw = this.authoritative) || void 0 === dw ? void 0 : dw.dungeons) && void 0 !== ww ? ww : [];
        var Kw, ow;
        sw.some((ww => ww.id === this.selected)) || (this.selected = null !== (Kw = null === (ow = sw[0]) || void 0 === ow ? void 0 : ow.id) && void 0 !== Kw ? Kw : null);
        const vw = sw.map((ww => this.entry(ww)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: vw,
          detail: null !== (xw = vw.find((ww => ww.selected))) && void 0 !== xw ? xw : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const Kx = ["mining", "farming", "foraging", "fishing", "combat"],
      ox = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      vx = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Ox() {
      for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
      return dw.map(((ww, dw) => ({
        amount: ww,
        coins: ox[dw],
        xp: vx[dw]
      })))
    }
    const Wx = Ox(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Sx = Ox(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Cx = Ox(50, 100, 250, 500, 1e3, 2500, 5e3),
      Hx = Ox(25, 50, 100, 250, 500, 1e3),
      bx = Ox(10, 25, 50, 100, 250, 500, 1e3),
      mx = Ox(1, 5, 10, 25, 50);

    function Dx(ww, dw) {
      return {
        id: ww,
        category: "fishing",
        item: dw,
        drops: [dw],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bx
      }
    }
    const Yx = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Sx
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Cx
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Cx
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Hx
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Hx
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Sx
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Wx
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Wx
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Wx
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Cx
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Sx
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Sx
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Sx
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Cx
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Cx
      }, Dx("wheatfish", "Wheatfish"), Dx("darter", "Darter"), Dx("sunset_minnow", "Sunset Minnow"), Dx("root_flounder", "Root Flounder"), Dx("greenfin_loach", "Greenfin Loach"), Dx("red_strongfish", "Red Strongfish"), Dx("green_strongfish", "Green Strongfish"), Dx("boomerang_fish", "Boomerang Fish"), Dx("seahorse", "Seahorse"), Dx("spined_stickleback", "Spined Stickleback"), Dx("moon_strongfish", "Moon Strongfish"), Dx("boulder_bass", "Boulder Bass"), Dx("grass_snapper", "Grass Snapper"), Dx("crystal_wheatfish", "Crystalized Wheatfish", mx), Dx("moonstone_pupfish", "Moonstone Pupfish", mx), Dx("reedglass_minnow", "Reedglass Minnow"), Dx("mangrove_herring", "Mangrove Herring"), Dx("mudline_perch", "Mudline Perch"), Dx("coastal_mullet", "Coastal Mullet"), Dx("reef_sardine", "Reef Sardine"), Dx("root_perch", "Root Perch"), Dx("driftwood_catfish", "Driftwood Catfish"), Dx("aether_minnow", "Aether Minnow"), Dx("needlefish", "Tri-Pointed Needlefish"), Dx("threadfin_bream", "Threadfin Bream"), Dx("mudbelly_tilapia", "Mudbelly Tilapia"), Dx("rotslab_eel", "Rotslab Eel"), Dx("polarflash_electron", "Polarflash Electron"), Dx("mireback_carp", "Mireback Carp"), Dx("blackwater_bream", "Blackwater Bream"), Dx("stone_grouper", "Stone Grouper"), Dx("shadeback_ray", "Shadeback Ray"), Dx("glacial_silverfish", "Glacial Silverfish"), Dx("hatchetfish", "Hatchetfish"), Dx("moonlit_boomerang", "Moonlit Boomerang Fish"), Dx("murkborne_ray", "Murkborne Ray"), Dx("bamboo_catfish", "Bamboo Catfish"), Dx("mossback_arapaima", "Mossback Arapaima"), Dx("murk_stingray", "Murk Stingray"), Dx("channel_sawfish", "Channel Sawfish"), Dx("boned_sturgeon", "Boned Sturgeon"), Dx("oarfish", "Oarfish"), Dx("snakehead", "Snakehead", mx), Dx("eldertide_leviathan", "Eldertide Leviathan", mx), Dx("pithead", "Pithead"), Dx("electric_eel", "Electric Eel"), Dx("shadow_darter", "Shadow Darter"), Dx("abyss_carp", "Abyss Carp"), Dx("nomai_moray", "Nomai Moray"), Dx("silver_dragonfish", "Silver Dragonfish"), Dx("giant_moray", "Giant Moray"), Dx("coelacanth", "Coelacanth", mx), Dx("frost_herring", "Frost Herring"), Dx("permafrost_halibut", "Permafrost Halibut"), Dx("glacial_lanternfish", "Glacial Lanternfish"), Dx("frozen_grenadier", "Frozen Grenadier"), Dx("blackfin_icefish", "Blackfin Icefish"), Dx("moonfish", "Moonfish"), Dx("alpha_strongfish", "Alpha Moon Strongfish"), Dx("deep_lanternfish", "Deepwater Lanternfish", mx), Dx("pearlescent_moonfish", "Pearlescent Moonfish", mx), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Sx
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Hx
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Hx
      }],
      tx = (new Map(Yx.map((ww => [ww.id, ww]))), new Map),
      cx = new Map;
    for (const eO of Yx) {
      for (const [ww, dw] of Object.entries(null !== (Mx = eO.blocks) && void 0 !== Mx ? Mx : {})) {
        var Mx;
        tx.set(ww, {
          collection: eO,
          amount: dw
        })
      }
      for (const ww of null !== (nx = eO.drops) && void 0 !== nx ? nx : []) {
        var nx;
        cx.set(ww, eO)
      }
    }

    function Vx(ww, dw) {
      let xw = 0;
      for (; xw < ww.tiers.length && dw >= ww.tiers[xw].amount;) xw++;
      return xw
    }
    const Ix = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Nx(ww) {
      return Ix[ww - 1]
    }
    const Px = "skyblockCollectionsView";
    class yx extends Sw {
      constructor(ww, dw) {
        let xw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          sw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww => ww;
        super(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = dw, this.locale = xw, this.itemName = sw, this.counts = null, this.category = "mining", this.selected = Yx[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = ww => {
          this.category = ww, this.selected = this.inCategory(ww)[0].id, this.emit()
        }, this.select = ww => {
          this.selected = ww, this.emit()
        }
      }
      setTranslator(ww, dw, xw) {
        this.translate = ww, this.locale = dw, this.itemName = xw, this.emit()
      }
      qb(ww) {
        if (!this.kD)
          if ("collOpen" !== ww.kind) {
            (ww.collFull || null === this.counts) && (this.counts = new Map);
            for (const [dw, xw] of ww.collCounts) this.counts.set(dw, xw);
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
        var ww;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const dw = this.inCategory(this.category).map((ww => this.collectionView(ww))),
          xw = Yx.reduce(((ww, dw) => ww + this.tierOf(dw)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: Kx.map((ww => this.categoryView(ww))),
          collections: dw,
          detail: null !== (ww = dw.find((ww => ww.selected))) && void 0 !== ww ? ww : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(xw)
          })
        }
      }
      categoryView(ww) {
        const dw = this.inCategory(ww),
          xw = dw.reduce(((ww, dw) => ww + this.tierOf(dw)), 0),
          sw = dw.reduce(((ww, dw) => ww + dw.tiers.length), 0);
        return {
          id: ww,
          label: this.translate(`skyblockGame:${ww}`),
          icon: Vd[ww],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(xw),
            target: this.number(sw)
          }),
          selected: ww === this.category
        }
      }
      collectionView(ww) {
        var dw, xw;
        const sw = null !== (dw = this.counts.get(ww.id)) && void 0 !== dw ? dw : 0,
          Kw = Vx(ww, sw),
          ow = null !== (xw = ww.tiers[Kw]) && void 0 !== xw ? xw : null,
          vw = 0 === Kw ? 0 : ww.tiers[Kw - 1].amount;
        return {
          id: ww.id,
          name: this.itemName(ww.item),
          icon: ww.item,
          selected: ww.id === this.selected,
          locked: 0 === sw,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(sw)
          }),
          tier: 0 === Kw ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Kw),
          percent: null === ow ? 100 : Math.min(100, (sw - vw) / (ow.amount - vw) * 100),
          progress: null === ow ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(sw),
            target: this.number(ow.amount)
          }),
          nextReward: null === ow ? null : this.reward(ww, ow.coins, ow.xp)
        }
      }
      reward(ww, dw, xw) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(dw),
          xp: this.number(xw),
          skill: this.translate(`skyblockGame:${ww.category}`)
        })
      }
      tierLabel(ww) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Nx(ww)
        })
      }
      tierOf(ww) {
        var dw;
        return Vx(ww, null !== (dw = this.counts.get(ww.id)) && void 0 !== dw ? dw : 0)
      }
      inCategory(ww) {
        return Yx.filter((dw => dw.category === ww))
      }
      number(ww) {
        return ww.toLocaleString(this.locale)
      }
    }
    const Ex = "skyblockPortalTransitView",
      fx = "skyblockPortalArrival";
    class Jx {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Mb = ww, this.storage = dw, this.now = xw, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      qb(ww) {
        const dw = {
          zoneNameKey: ww.transitZoneNameKey,
          variation: ww.transitZoneVariation,
          colour: ww.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(fx, dw), this.show("departure", dw.zoneNameKey, dw.colour, ww.transitDurationMs, ww.transitDurationMs + 1500, (() => {
          this.storage.removeItem(fx)
        }))
      }
      resumeArrival(ww) {
        const dw = this.storage.getItem(fx);
        this.storage.removeItem(fx), null === dw || dw.variation !== ww || this.now() - dw.departedAt > 3e4 || this.show("arrival", dw.zoneNameKey, dw.colour, 3200, 2e4)
      }
      finishArrival(ww) {
        var dw;
        "arrival" === (null === (dw = this.view) || void 0 === dw ? void 0 : dw.phase) && this.view.token === ww && (this.clearTimer(), this.view = null, this.Mb(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ww, dw, xw, sw, Kw, ow) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ww,
          zoneNameKey: dw,
          colour: xw,
          durationMs: sw
        }, this.Mb(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Mb(null), null === ow || void 0 === ow || ow()
        }), Kw)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const px = "skyblockDailyRewardView",
      Tx = "skyblockDailyRewardCoin";
    class Ux {
      constructor(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          vw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Ow = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Ww = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Mb = ww, this.isBusy = dw, this.holdQuestPopups = xw, this.onHeldCoinsChanged = sw, this.onCoinLanded = Kw, this.onStarted = ow, this.onFinished = vw, this.onItemLanded = Ow, this.now = Ww, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ww, dw;
        return null !== (ww = null === (dw = this.playing) || void 0 === dw ? void 0 : dw.view) && void 0 !== ww ? ww : null
      }
      getHeldCoins() {
        var ww, dw;
        let xw = 0;
        for (const sw of this.held) xw += sw.coins;
        return xw - (null !== (ww = null === (dw = this.playing) || void 0 === dw ? void 0 : dw.released) && void 0 !== ww ? ww : 0)
      }
      qb(ww) {
        "dailyRewardClaimed" !== ww.kind ? (this.queue.push(ww), this.rb()) : this.held.push({
          coins: ww.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      rb() {
        const ww = this.now();
        if (null === this.playing) return this.releaseUnshown(ww), void this.startNext(ww);
        const dw = this.playing,
          xw = ww - dw.startedAt,
          sw = dw.view.flyingCoins,
          Kw = function(ww, dw) {
            let xw = 0;
            for (; xw < dw && ax(xw, dw) <= ww;) xw++;
            return xw
          }(xw, sw);
        if (Kw !== dw.landed) {
          for (let ww = Kw - dw.landed > 2 ? Kw - 1 : dw.landed; ww < Kw; ww++) this.onCoinLanded(ww, sw);
          dw.landed = Kw, dw.released = Math.round(dw.view.coins * Kw / sw), this.onHeldCoinsChanged()
        }
        for (; dw.itemsLanded < dw.view.items.length && 2e3 + 160 * dw.itemsLanded + 630 <= xw;) this.onItemLanded(dw.itemsLanded), dw.itemsLanded++;
        xw >= dw.view.durationMs && (this.finish(), this.startNext(ww))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Mb(null)
      }
      startNext(ww) {
        if (0 === this.queue.length || this.isBusy()) return;
        const dw = this.queue.shift();
        this.token++;
        const xw = {
          token: this.token,
          day: dw.dailyRewardDay,
          coins: dw.dailyRewardCoins,
          items: dw.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: dw.dailyRewardDay === pw ? 24 : 14
        };
        this.playing = {
          view: xw,
          startedAt: ww,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Mb(xw), this.onStarted(xw)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Mb(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ww) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const dw = this.held.length;
        this.held = this.held.filter((dw => ww - dw.receivedAt < 6e4)), this.held.length !== dw && this.onHeldCoinsChanged()
      }
    }

    function ix(ww, dw) {
      return 450 + 715 * ww / (dw - 1)
    }

    function ax(ww, dw) {
      return ix(ww, dw) + 650
    }
    const Ax = "skyblockMailboxView";
    class jx {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Mb = ww, this.isBusy = dw, this.onStarted = xw, this.now = sw, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ww => ww
      }
      getSnapshot() {
        var ww, dw;
        return null !== (ww = null === (dw = this.playing) || void 0 === dw ? void 0 : dw.view) && void 0 !== ww ? ww : null
      }
      setItemName(ww) {
        this.itemName = ww
      }
      qb(ww) {
        this.waiting.push(...ww.mailLetters), this.rb()
      }
      rb() {
        const ww = this.now();
        null !== this.playing && ww - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Mb(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ww)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Mb(null)
      }
      start(ww) {
        const dw = this.waiting.slice(0, 3);
        this.token++;
        const xw = {
          token: this.token,
          letters: dw.map((ww => this.toView(ww))),
          more: this.waiting.length - dw.length,
          durationMs: 4500 + 700 * dw.length
        };
        this.waiting = [], this.playing = {
          view: xw,
          startedAt: ww
        }, this.Mb(xw), this.onStarted(xw)
      }
      toView(ww) {
        return {
          coins: ww.mailCoins,
          items: ww.mailItems.map((ww => {
            var dw;
            return {
              itemName: ww.mailItemName,
              amount: ww.mailItemAmount,
              label: null !== (dw = ww.mailItemLabel) && void 0 !== dw ? dw : this.itemName(ww.mailItemName)
            }
          })),
          reasonKey: ww.mailReasonKey,
          reasonParams: ww.mailReasonParams
        }
      }
    }
    const hx = "skyblockQuestGraphView",
      qx = "skyblockDevQuestJump";

    function ux(ww) {
      if (0 === ww.length) return "";
      const dw = [`M ${ww[0].x} ${ww[0].y}`];
      for (let sw = 1; sw < ww.length - 1; sw++) {
        const xw = ww[sw + 1];
        dw.push(`Q ${ww[sw].x} ${ww[sw].y} ${(ww[sw].x+xw.x)/2} ${(ww[sw].y+xw.y)/2}`)
      }
      const xw = ww[ww.length - 1];
      return dw.push(`L ${xw.x} ${xw.y}`), dw.join(" ")
    }

    function rx(ww, dw) {
      return ww < dw ? `${ww}|${dw}` : `${dw}|${ww}`
    }
    class lx extends Sw {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          vw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Ow = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ww, xw, sw), this.translate = dw, this.requestJump = Kw, this.requestArrive = ow, this.storage = vw, this.now = Ow, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = ww => {
          ww !== this.hoveredId && (this.hoveredId = ww, this.emit())
        }, this.jump = ww => {
          this.close(), this.requestJump(ww)
        }
      }
      qb(ww) {
        if (!this.kD)
          if ("graph" !== ww.kind) {
            if ("jumping" === ww.kind) {
              const dw = {
                questId: ww.graphQuestId,
                variation: ww.graphVariation,
                completes: ww.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(qx, dw)
            }
          } else {
            const dw = ++this.graphCount;
            xw.e(168).then((() => xw(10130))).then((xw => {
              let {
                default: sw
              } = xw;
              this.kD || dw !== this.graphCount || (this.layout = function(ww, dw, xw) {
                var sw, Kw;
                const ow = new ww.graphlib.Graph;
                ow.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), ow.setDefaultEdgeLabel((() => ({})));
                const vw = new Set;
                for (const Cw of dw) vw.add(Cw.graphQuestId), ow.setNode(Cw.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Ow = xw.filter((ww => vw.has(ww.graphFromId) && vw.has(ww.graphToId) && ww.graphFromId !== ww.graphToId)),
                  Ww = new Map;
                for (const Cw of [...Ow].sort(((ww, dw) => Number("awaits" === ww.graphEdgeKind) - Number("awaits" === dw.graphEdgeKind)))) {
                  const ww = rx(Cw.graphFromId, Cw.graphToId);
                  Ww.has(ww) || (Ww.set(ww, Cw), ow.setEdge(Cw.graphFromId, Cw.graphToId))
                }
                ww.layout(ow);
                const Sw = ow.graph();
                return {
                  width: Math.ceil(null !== (sw = Sw.width) && void 0 !== sw ? sw : 0),
                  height: Math.ceil(null !== (Kw = Sw.height) && void 0 !== Kw ? Kw : 0),
                  nodes: dw.map((ww => {
                    var dw, xw;
                    const sw = ow.node(ww.graphQuestId);
                    return {
                      node: ww,
                      left: (null !== (dw = sw.x) && void 0 !== dw ? dw : 0) - 95,
                      top: (null !== (xw = sw.y) && void 0 !== xw ? xw : 0) - 26
                    }
                  })),
                  edges: Ow.map((ww => {
                    var dw;
                    const xw = Ww.get(rx(ww.graphFromId, ww.graphToId)),
                      sw = null !== (dw = ow.edge(xw.graphFromId, xw.graphToId).points) && void 0 !== dw ? dw : [];
                    return {
                      edge: ww,
                      key: `${ww.graphFromId}|${ww.graphToId}|${ww.graphEdgeKind}`,
                      path: ux(xw.graphFromId === ww.graphFromId ? sw : [...sw].reverse())
                    }
                  })),
                  plans: new Map(dw.map((ww => [ww.graphQuestId, new Set([ww.graphQuestId, ...ww.graphPlanIds])])))
                }
              }(sw, ww.graphNodes, ww.graphEdges), this.show())
            })).catch((ww => {
              console.error("The quest graph could not be laid out", ww)
            }))
          }
      }
      resumeJump(ww) {
        const dw = this.storage.getItem(qx);
        this.storage.removeItem(qx), null === dw || dw.variation !== ww || this.now() - dw.departedAt > 6e4 || this.requestArrive(dw.questId, dw.completes)
      }
      setTranslator(ww) {
        this.translate = ww, this.emit()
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
        var ww, dw;
        return null !== (ww = null === this.hoveredId || null === (dw = this.layout) || void 0 === dw ? void 0 : dw.plans.get(this.hoveredId)) && void 0 !== ww ? ww : new Set
      }
      buildSnapshot() {
        const ww = this.layout;
        if (null === ww) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const dw = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ww.width,
          height: ww.height,
          nodes: ww.nodes.map((ww => {
            let {
              node: xw,
              left: sw,
              top: Kw
            } = ww;
            return {
              id: xw.graphQuestId,
              name: this.translate(xw.graphNameKey),
              detail: null === xw.graphGiverName ? xw.graphZoneId : `${xw.graphGiverName} \xb7 ${xw.graphZoneId}`,
              state: xw.graphState,
              left: sw,
              top: Kw,
              inPlan: dw.has(xw.graphQuestId),
              hovered: xw.graphQuestId === this.hoveredId
            }
          })),
          edges: ww.edges.map((ww => {
            let {
              edge: xw,
              key: sw,
              path: Kw
            } = ww;
            return {
              key: sw,
              kind: xw.graphEdgeKind,
              path: Kw,
              inPlan: dw.has(xw.graphFromId) && dw.has(xw.graphToId)
            }
          })),
          planning: dw.size > 0
        }
      }
    }
    var kx = xw(10525);
    const Qx = 250,
      Rx = 2150,
      zx = -2.8,
      ex = 2.2,
      Gx = -27,
      Fx = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Zx = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Xx = Math.round(50 + 1e3 * (Zx.delay + Zx.period / 2)),
      Bx = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Lx = Array.from({
        length: 26
      }, ((ww, dw) => {
        const xw = 2.39996 * dw,
          sw = .5 + .618034 * dw % 1 * .23,
          Kw = dw % 3 !== 2;
        return {
          rune: Kw ? Bx[7 * dw % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(xw)*sw).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(xw)*sw).toFixed(3)})`,
            "--spin": 40 * (dw % 5 - 2) + "deg",
            "--size": (Kw ? 1 + dw % 4 * .2 : .3 + dw % 2 * .15) + "rem",
            "--duration": `${(1.8+7*dw%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*dw%3).toFixed(2)}s`
          }
        }
      }));

    function gx(ww, dw) {
      return Array.from({
        length: 30 + 3 * ww + (dw ? 10 : 0)
      }, ((ww, dw) => {
        const xw = dw < 4,
          sw = xw ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Kw = xw ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          ow = xw ? 2.2 : .6 + Math.random(),
          vw = xw ? .3 : Math.random() < .5 ? .16 : .24,
          Ow = xw ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": sw,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Kw.toFixed(2)}rem`,
          "--length": `${ow.toFixed(2)}rem`,
          "--width": `${vw}rem`,
          "--duration": `${Math.round(Ow)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function ws(ww) {
      let {
        zeta: dw,
        period: xw
      } = ww;
      const sw = 2 * Math.PI / xw;
      return {
        w: sw,
        decay: dw * sw / Math.sqrt(1 - dw * dw)
      }
    }
    let ds = !1;

    function xs() {
      if (ds) return;
      ds = !0;
      const ww = document.createElement("style");
      ww.textContent = function() {
        const ww = ws(Fx),
          dw = ws(Zx),
          xw = dw => Math.exp(-ww.decay * dw) * Math.sin(ww.w * dw),
          sw = xw(Math.atan(ww.w / ww.decay) / ww.w),
          Kw = .25,
          ow = 2.15,
          vw = Math.round(215),
          Ow = [];
        for (let Ww = 0; Ww <= vw; Ww++) {
          const ww = Ww / vw * ow;
          let Sw = Math.sin(Math.min(ww, Kw) / Kw * Math.PI / 2) ** 2,
            Cw = 0,
            Hw = 1,
            bw = 1 - .2 * Sw,
            mw = 1;
          if (ww >= Kw) {
            const vw = ww - Kw,
              Ow = Math.max(0, vw - .05);
            Sw = Math.exp(-Ow / .05), Cw = xw(Ow + Fx.lead * (1 - Math.exp(-Ow / Fx.rush))) / sw;
            const Ww = Ow - Zx.delay,
              Dw = Ww <= 0 ? 0 : 1 - Math.exp(-dw.decay * Ww) * (Math.cos(dw.w * Ww) + dw.decay / dw.w * Math.sin(dw.w * Ww)),
              Yw = Math.max(0, (ww - 1.77) / (ow - 1.77));
            Hw = (1 + (Zx.to - 1) * Dw) * (1 + .08 * Yw), bw = 1.1 + 1.5 * Math.exp(-vw / .07) + .3 * Math.exp(-(((1e3 * vw - Xx) / 100) ** 2)) + .8 * Yw, mw = 1 - Yw ** 1.5
          }
          const Dw = .15 * Sw + zx * Cw,
            Yw = -.1 * Sw + ex * Cw,
            tw = 3 * Sw + Gx * Cw;
          Ow.push(`${(Ww/vw*100).toFixed(3)}% { opacity: ${mw.toFixed(3)}; transform: translate(${Dw.toFixed(3)}rem, ${Yw.toFixed(3)}rem) rotate(${tw.toFixed(2)}deg) scale(${Hw.toFixed(3)}); filter: brightness(${bw.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Ow.join(" ")} }`
      }(), document.head.append(ww)
    }
    const ss = "skyblockForgeView",
      Ks = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class os extends Sw {
      constructor(ww, dw, xw, Kw, ow) {
        super(ww, xw, Kw), this.translate = dw, this.requestForge = ow, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ww, dw) => {
          var xw, sw;
          null !== this.forging || (null !== (xw = this.owned[(0, kx.s)(dw, ww)]) && void 0 !== xw ? xw : 0) <= 0 || (this.selected[ww] = this.selected[ww] === dw ? null : dw, this.status = null, null === (sw = this.onPartSelected) || void 0 === sw || sw.call(this), this.emit())
        }, this.forge = ww => {
          var dw, xw;
          const Kw = this.selectedParts();
          if (null === Kw || this.awaitingReply || null !== this.forging || !this.open) return;
          const ow = (0, kx.p)(Kw);
          if (null === ow || ow.coalCost > this.coal) return;
          const vw = this.preview(ow),
            Ow = null !== (dw = null === (xw = this.onForgeStarted) || void 0 === xw ? void 0 : xw.call(this, vw.tier, vw.named, ww)) && void 0 !== dw ? dw : () => {};
          if (this.dropArrival(), ww) {
            const ww = {
              id: ++this.forgeId,
              preview: vw,
              timers: [],
              stopSounds: Ow,
              landed: !1,
              reply: null
            };
            ww.timers.push(setTimeout((() => {
              ww.landed = !0, null !== ww.reply && (this.apply(ww.reply), ww.reply = null, this.emit())
            }), Qx), setTimeout((() => {
              this.finishForge(ww)
            }), Rx)), this.forging = ww
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), sw.b), this.emit(), this.requestForge(Kw)
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        var dw;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ww.forgeMessageKind) return this.dropForge(), this.apply(ww), this.status = null, this.show(), void(null === (dw = this.onOpened) || void 0 === dw || dw.call(this));
        const xw = this.forging;
        if (null !== xw && null !== ww.forgeRefusalKey) this.dropForge();
        else if (null !== xw && !xw.landed) return void(xw.reply = ww);
        this.apply(ww), this.emit()
      }
      apply(ww) {
        if (this.owned = ww.forgeOwnedParts, this.coal = ww.forgeCoalOwned, this.keepSelectionOwned("open" === ww.forgeMessageKind), null !== ww.forgeForgedSwordId) {
          var dw;
          const xw = (0, kx.p)(ww.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (dw = null === xw || void 0 === xw ? void 0 : xw.displayName) && void 0 !== dw ? dw : ""
            }
          }
        } else null !== ww.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: ww.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(ww) {
        this.translate = ww, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(ww) {
        var dw;
        this.forging = null;
        const xw = this.selectedParts(),
          sw = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ww.id,
          sameSword: null !== xw && (null === (dw = (0, kx.p)(xw)) || void 0 === dw ? void 0 : dw.displayName) === ww.preview.name,
          timer: sw
        }, this.emit()
      }
      dropForge() {
        const ww = this.forging;
        if (null !== ww) {
          this.forging = null;
          for (const dw of ww.timers) clearTimeout(dw);
          ww.stopSounds(), null !== ww.reply && this.apply(ww.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var ww, dw, xw;
        const sw = this.selectedParts(),
          Kw = null === sw ? null : (0, kx.p)(sw),
          ow = null !== (ww = null === (dw = this.forging) || void 0 === dw ? void 0 : dw.preview) && void 0 !== ww ? ww : null === Kw ? null : this.preview(Kw);
        return {
          enabled: this.received,
          open: this.open,
          slots: kx.m.map((ww => ({
            kind: ww,
            label: this.translate(Ks[ww]),
            parts: this.partsFor(ww)
          }))),
          coalOwned: this.coal,
          preview: ow,
          unformedSword: kx.i[null !== (xw = this.selected.Blade) && void 0 !== xw ? xw : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ww => ww > 0)),
          canForge: null !== ow && !ow.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(ww) {
        return {
          name: ww.displayName,
          lore: ww.lore,
          baseSword: ww.baseSword,
          enchantmentTier: ww.enchantmentTier,
          tier: Number(ww.enchantmentTier.slice(-1)),
          named: ww.named,
          stats: this.stats(ww),
          effects: ww.effects,
          coalCost: ww.coalCost,
          coalShort: null === this.forging && ww.coalCost > this.coal
        }
      }
      partsFor(ww) {
        const dw = [];
        for (const sw of kx.f) {
          var xw;
          const Kw = (0, kx.s)(sw, ww),
            ow = null !== (xw = this.owned[Kw]) && void 0 !== xw ? xw : 0;
          ow > 0 && dw.push({
            material: sw,
            itemName: Kw,
            owned: ow,
            selected: this.selected[ww] === sw,
            placeholder: !1
          })
        }
        if (0 === dw.length) {
          const xw = kx.f[0];
          dw.push({
            material: xw,
            itemName: (0, kx.s)(xw, ww),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return dw
      }
      stats(ww) {
        const dw = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${ww.powerMultiplier.toFixed(2)}`,
          better: ww.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${ww.damageMultiplier.toFixed(2)}`,
          better: ww.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/ww.cooldownMultiplier).toFixed(2)}`,
          better: ww.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${ww.knockbackMultiplier.toFixed(2)}`,
          better: ww.knockbackMultiplier > 1
        }];
        return ww.reachBonus > 0 && dw.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ww.reachBonus.toFixed(1)}`,
          better: !0
        }), ww.damageReduction > 0 && dw.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ww.damageReduction)}%`,
          better: !0
        }), dw
      }
      selectedParts() {
        const {
          Blade: ww,
          Guard: dw,
          Handle: xw
        } = this.selected;
        return null === ww || null === dw || null === xw ? null : {
          blade: ww,
          guard: dw,
          handle: xw
        }
      }
      keepSelectionOwned(ww) {
        for (const xw of kx.m) {
          var dw;
          const sw = this.selected[xw];
          if (null !== sw && (null !== (dw = this.owned[(0, kx.s)(sw, xw)]) && void 0 !== dw ? dw : 0) > 0) continue;
          if (!ww) {
            this.selected[xw] = null;
            continue
          }
          const Kw = [...kx.f].reverse().find((ww => {
            var dw;
            return (null !== (dw = this.owned[(0, kx.s)(ww, xw)]) && void 0 !== dw ? dw : 0) > 0
          }));
          this.selected[xw] = null !== Kw && void 0 !== Kw ? Kw : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const vs = "skyblockSmugglerView",
      Os = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Ws extends Sw {
      constructor(ww, dw, xw, Kw, ow) {
        super(ww, xw, Kw), this.translate = dw, this.requestBuy = ow, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ww => ww, this.onBought = null, this.buy = ww => {
          const dw = this.deals[ww];
          void 0 !== dw && !this.awaitingReply && this.open && !this.soldOut.has(ww) && this.canAfford(dw) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), sw.b), this.emit(), this.requestBuy(this.day, ww))
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        if (this.received = !0, this.day = ww.smugglerDay, this.deals = ww.smugglerDeals, this.rivets = ww.smugglerRivetsOwned, this.crests = ww.smugglerCrestsOwned, this.soldOut = new Set(ww.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ww.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ww.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ww.smugglerBoughtSlot, null !== ww.smugglerBoughtSlot) {
          var dw, xw;
          const sw = this.deals[ww.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === sw ? "" : this.dealName(sw),
              amount: String(null !== (dw = null === sw || void 0 === sw ? void 0 : sw.smugglerDealAmount) && void 0 !== dw ? dw : 0)
            }
          }, this.boughtCount++, null === (xw = this.onBought) || void 0 === xw || xw.call(this)
        } else null !== ww.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ww.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ww, dw, xw) {
        this.translate = ww, void 0 !== xw && (this.itemName = xw), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ww) {
        if (null !== ww.smugglerDealUniqueName) return ww.smugglerDealUniqueName;
        const dw = Os[ww.smugglerDealItem];
        return void 0 === dw ? this.itemName(ww.smugglerDealItem) : this.translate(dw)
      }
      canAfford(ww) {
        return ww.smugglerDealRivets <= this.rivets && ww.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((ww, dw) => ({
            slot: dw,
            itemName: ww.smugglerDealItem,
            displayName: this.dealName(ww),
            enchantmentTier: ww.smugglerDealEnchantmentTier,
            amount: ww.smugglerDealAmount,
            rivets: ww.smugglerDealRivets,
            crests: ww.smugglerDealCrests,
            soldOut: this.soldOut.has(dw),
            justBought: this.boughtSlot === dw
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
    const Ss = "skyblockPassageView",
      Cs = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Hs(ww, dw) {
      return ww(Cs[dw])
    }

    function bs(ww, dw, xw, sw) {
      const Kw = Math.ceil((xw - sw) / 864e5),
        ow = Hs(ww, dw);
      return Kw > 1 ? ww("skyblockGame:passageNextDays", {
        phase: ow,
        days: String(Kw)
      }) : ww("skyblockGame:passageNextSoon", {
        phase: ow
      })
    }
    class ms extends Sw {
      constructor(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ww, xw, sw), this.translate = dw, this.now = Kw, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ww => ww, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        this.message = ww, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ww, dw, xw) {
        this.translate = ww, void 0 !== xw && (this.itemName = xw), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(ww) {
        return {
          itemName: ww.passageFish,
          displayName: this.itemName(ww.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(ww.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const ww = this.message;
        return null === ww ? {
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
          phase: ww.passagePhase,
          phaseName: Hs(this.translate, ww.passagePhase),
          visitors: ww.passageVisitors.map((ww => this.describe(ww))),
          resting: this.describe(ww.passageResting),
          nextPhase: ww.passageNextPhase,
          next: bs(this.translate, ww.passageNextPhase, ww.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Ds = "skyblockKeepersChairView";
    class Ys extends Sw {
      constructor(ww, dw, xw, Kw, ow) {
        let vw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ww, xw, Kw), this.translate = dw, this.requestAim = ow, this.now = vw, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ww => ww, this.aim = ww => {
          !this.awaitingReply && this.open && this.atChair && ww !== this.favoured && (null === ww || this.islands.some((dw => dw.keepersChairIslandId === ww && dw.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), sw.b), this.emit(), this.requestAim(ww))
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        var dw, xw;
        this.received = !0;
        const sw = this.favoured,
          Kw = this.atChair;
        var ow;
        return this.islands = ww.keepersChairIslands, this.favoured = ww.keepersChairFavoured, this.passage = null !== (dw = ww.keepersChairPassage) && void 0 !== dw ? dw : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (xw = ww.keepersChairAtChair) || void 0 === xw || xw, "place" === ww.keepersChairMessageKind ? (!Kw && this.atChair && "refused" === (null === (ow = this.status) || void 0 === ow ? void 0 : ow.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ww.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ww.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ww.keepersChairRefusalKey,
          island: null
        } : this.favoured !== sw && (this.status = null === this.favoured ? {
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
      receivePassage(ww) {
        this.received && (this.passage = ww, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(ww, dw, xw) {
        this.translate = ww, void 0 !== xw && (this.itemName = xw), this.emit()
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
      islandName(ww) {
        const dw = this.islands.find((dw => dw.keepersChairIslandId === ww));
        return void 0 === dw ? ww : this.translate(dw.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ww = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          dw = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ww => {
            const dw = ww.keepersChairFeaturedFish;
            return {
              id: ww.keepersChairIslandId,
              name: this.translate(ww.keepersChairIslandNameKey),
              relit: ww.keepersChairIslandRelit,
              featuredFish: null === dw ? null : {
                itemName: dw,
                displayName: this.itemName(dw)
              },
              favoured: ww.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === ww ? null : {
            tone: ww.tone,
            text: this.translate(ww.key, null === ww.island ? void 0 : {
              island: this.islandName(ww.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === dw ? null : {
            phase: dw.keepersChairPassagePhase,
            phaseName: Hs(this.translate, dw.keepersChairPassagePhase),
            nextPhase: dw.keepersChairPassageNextPhase,
            next: bs(this.translate, dw.keepersChairPassageNextPhase, dw.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const ts = "skyblockReachLogView",
      cs = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Ms = "Caught Fish",
      ns = [1, 2, 4];

    function Vs(ww, dw) {
      return ww.map((ww => ({
        ...ww,
        reachLogPageFish: ww.reachLogPageFish.map((ww => ({
          ...ww,
          reachLogFishFresh: dw(ww)
        })))
      })))
    }
    class Is extends Sw {
      constructor(ww, dw, xw, Kw, ow) {
        super(ww, xw, Kw), this.translate = dw, this.requestOpen = ow, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ww => ww, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), sw.b), this.emit(), this.requestOpen()))
        }, this.selectPage = ww => {
          this.pages.some((dw => dw.reachLogIslandId === ww)) && (this.selected = ww, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        if (this.received = !0, "status" === ww.reachLogMessageKind) return !0 === ww.reachLogNews && this.markNews(), this.serverFresh = ww.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const dw = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ww.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Vs(ww.reachLogPages, (ww => ww.reachLogFishFresh || this.heldFresh.has(ww.reachLogFishItem))), this.letGoShown = ww.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, dw) this.showPages();
          else {
            for (const ww of this.pages)
              for (const dw of ww.reachLogPageFish) dw.reachLogFishFresh && this.heldFresh.add(dw.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ww, dw, xw) {
        this.translate = ww, this.pageViews = null, void 0 !== xw && (this.itemName = xw), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Vs(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ww, dw, xw, sw;
        const Kw = this.pages.find((ww => ww.reachLogPageFish.some((ww => ww.reachLogFishFresh))));
        if (void 0 !== Kw) return Kw.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ww => ww.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ww = null !== (dw = null === (xw = this.pages.filter((ww => ww.reachLogIslandAwake)).at(-1)) || void 0 === xw ? void 0 : xw.reachLogIslandId) && void 0 !== dw ? dw : null === (sw = this.pages[0]) || void 0 === sw ? void 0 : sw.reachLogIslandId) && void 0 !== ww ? ww : null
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
        return this.pages.map((ww => {
          var dw;
          return {
            id: ww.reachLogIslandId,
            name: this.translate(ww.reachLogIslandNameKey),
            awake: ww.reachLogIslandAwake,
            gold: ww.reachLogPageGold,
            caught: ww.reachLogPageFish.filter((ww => ww.reachLogFishCaught && !ww.reachLogFishVisitor)).length,
            total: ww.reachLogPageFish.filter((ww => !ww.reachLogFishVisitor)).length,
            fish: ww.reachLogPageFish.map((ww => {
              const dw = ww.reachLogFishBestKg;
              return {
                itemName: ww.reachLogFishItem,
                name: ww.reachLogFishCaught ? this.itemName(ww.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ww.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ww.reachLogFishChance))
                }),
                best: ww.reachLogFishCaught ? null === dw ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: dw.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ww.reachLogFishMarks,
                ribbons: ns.map((dw => 0 !== (ww.reachLogFishRibbons & dw))),
                glimmer: 0 !== (8 & ww.reachLogFishRibbons),
                halo: 0 !== (32 & ww.reachLogFishRibbons),
                fresh: ww.reachLogFishFresh,
                visitor: ww.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (dw = ww.reachLogPageReturner) && void 0 !== dw ? dw : null)
          }
        }))
      }
      buildReturner(ww) {
        return null === ww ? null : {
          itemName: ww.reachLogReturnerFishItem,
          line: this.translate(ww.reachLogReturnerLineKey, {
            name: this.translate(ww.reachLogReturnerNameKey),
            trinket: this.translate(ww.reachLogReturnerTrinketKey)
          }),
          back: ww.reachLogReturnerBack
        }
      }
      receivePassagePhase(ww) {
        null !== this.passagePhase && this.passagePhase !== ww && (this.pagesCurrent = !1), this.passagePhase = ww
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Ns = "skyblockLampLightView";
    class Ps {
      constructor(ww, dw, xw) {
        this.Mb = ww, this.translate = dw, this.requestCommand = xw, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.kD = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ww => {
          ww ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ww => {
          this.send("buy", ww)
        }, this.socket = ww => {
          this.send("socket", null !== ww && void 0 !== ww ? ww : hw)
        }, this.wearTint = ww => {
          this.send("tint", null !== ww && void 0 !== ww ? ww : hw)
        }, this.setSituation = ww => {
          this.situation = ww, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        if (this.message = ww, null !== ww.lampLightShop && (this.shop = ww.lampLightShop), "open" === ww.lampLightKind && (this.refusalKey = null), "reply" === ww.lampLightKind) {
          var dw, xw;
          const ow = ww.lampLightReplyTag,
            vw = null !== ow && ow === (null === (dw = this.pendingOff) || void 0 === dw ? void 0 : dw.tag);
          var sw, Kw;
          if (vw ? this.settleOff() : null !== ow && ow === (null === (xw = this.pending) || void 0 === xw ? void 0 : xw.tag) && this.settleReply(), this.refusalKey = ww.lampLightRefusalKey, null !== ww.lampLightBought && !vw) this.sparkle = {
            id: ww.lampLightBought,
            count: (null !== (sw = null === (Kw = this.sparkle) || void 0 === Kw ? void 0 : Kw.count) && void 0 !== sw ? sw : 0) + 1
          }
        }
        ww.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ww.lampLightKind && (this.lastGained = ww.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ww) {
        ww !== this.atChair && (this.atChair = ww, ww && (this.refusalKey = null), this.emit())
      }
      setTranslator(ww, dw) {
        this.translate = ww, this.locale = null !== dw && void 0 !== dw ? dw : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.kD = !0
      }
      send(ww, dw) {
        var xw;
        null === this.pending && "ready" === (null === (xw = this.message) || void 0 === xw ? void 0 : xw.lampLightStatus) && this.atChair && (this.pending = this.request(ww, dw, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ww, dw, xw) {
        const Kw = ++this.lastTag,
          ow = setTimeout((() => {
            xw(), this.emit()
          }), sw.b);
        return this.requestCommand({
          lampLightVerb: ww,
          lampLightChoice: dw,
          lampLightCommandTag: Kw
        }), {
          tag: Kw,
          timeout: ow
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.kD || (this.snapshot = this.buildSnapshot(), this.Mb(this.snapshot))
      }
      formatLight(ww) {
        return Math.floor(ww).toLocaleString(this.locale)
      }
      formatPercent(ww) {
        const dw = 100 * ww;
        return dw >= 10 ? Math.round(dw).toLocaleString(this.locale) : dw.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ww, dw) {
        if ("bite" === ww) return this.translate("skyblockGame:lampLightBite", {
          seconds: (dw.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ww) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(dw.lampLightRareChance)
        });
        if ("notice" === ww) return null === dw.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(dw.lampLightNoticeChance)
        });
        const xw = "meter" === ww ? dw.lampLightMeterCatches : dw.lampLightBloomCatches;
        return null === xw ? null : this.translate("meter" === ww ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(xw))
        })
      }
      oddsLines(ww, dw) {
        const xw = (ww, dw) => {
            var xw;
            return null !== (xw = {
              bite: dw.lampLightBiteMs,
              rare: dw.lampLightRareChance,
              meter: dw.lampLightMeterCatches,
              bloom: dw.lampLightBloomCatches,
              notice: dw.lampLightNoticeChance
            } [ww]) && void 0 !== xw ? xw : 0
          },
          sw = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Kw = [];
        for (const ow of ["bite", "rare", "meter", "bloom", "notice"]) {
          const vw = this.formatOdds(ow, ww),
            Ow = this.formatOdds(ow, dw);
          if (null === vw || null === Ow || "bite" !== ow && "rare" !== ow && vw === Ow) continue;
          const Ww = xw(ow, dw) - xw(ow, ww),
            Sw = sw[ow] ? Ww < 0 : Ww > 0;
          Kw.push({
            label: ow,
            before: vw,
            after: Ow,
            tone: vw === Ow ? "same" : Sw ? "better" : "worse"
          })
        }
        return Kw
      }
      charmView(ww, dw, xw) {
        const sw = ww.lampLightCharmId.charAt(0).toUpperCase() + ww.lampLightCharmId.slice(1),
          Kw = "bloom" === this.situation;
        return {
          id: ww.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${sw}`),
          effect: this.translate(`skyblockGame:lampLightCharm${sw}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ww.lampLightCharmCost)
          }),
          owned: ww.lampLightCharmOwned,
          affordable: xw >= ww.lampLightCharmCost,
          socketed: dw.lampLightSocketed === ww.lampLightCharmId,
          lines: this.oddsLines(Kw ? dw.lampLightBareBloom : dw.lampLightBareOpen, Kw ? ww.lampLightCharmBloom : ww.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ww, dw, xw, sw;
        const Kw = this.message,
          ow = "ready" === (null === Kw || void 0 === Kw ? void 0 : Kw.lampLightStatus) ? this.shop : null,
          vw = null !== (ww = null === Kw || void 0 === Kw ? void 0 : Kw.lampLightBalance) && void 0 !== ww ? ww : 0,
          Ow = this.atChair,
          Ww = "loading" === (null === Kw || void 0 === Kw ? void 0 : Kw.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Kw || void 0 === Kw ? void 0 : Kw.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Sw = "ready" !== (null === Kw || void 0 === Kw ? void 0 : Kw.lampLightStatus) || Ow ? null !== (dw = this.refusalKey) && void 0 !== dw ? dw : Ww : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Kw && "locked" !== Kw.lampLightStatus,
          status: null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.lampLightStatus) && void 0 !== xw ? xw : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(vw)
          }),
          releasing: null !== (sw = null === Kw || void 0 === Kw ? void 0 : Kw.lampLightReleasing) && void 0 !== sw && sw,
          gained: null === Kw || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Kw || void 0 === Kw ? void 0 : Kw.lampLightStatus) && Ow && null === this.pending,
          situation: this.situation,
          shop: null === ow ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: ow.lampLightOddsRod,
              island: this.translate(ow.lampLightIslandNameKey)
            }),
            heldRod: null !== ow.lampLightHeldRod,
            charms: ow.lampLightCharms.map((ww => this.charmView(ww, ow, vw))),
            tints: ow.lampLightTints.map((ww => {
              const dw = ww.lampLightTintId,
                [xw, sw, Kw] = ww.lampLightTintColour;
              return {
                id: dw,
                name: this.translate(`skyblockGame:lampLightTint${dw.charAt(0).toUpperCase()}${dw.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ww.lampLightTintCost)
                }),
                owned: ww.lampLightTintOwned,
                affordable: vw >= ww.lampLightTintCost,
                wearing: ow.lampLightTint === dw,
                colour: `rgb(${xw}, ${sw}, ${Kw})`
              }
            })),
            wearingIslandColours: null === ow.lampLightTint
          },
          notice: null === Sw ? null : this.translate(Sw),
          sparkle: this.sparkle
        }
      }
    }
    const ys = "skyblockMagmawardView";
    class Es {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Mb = ww, this.now = dw, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Rw.map((() => 0)), this.wornAt = Rw.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      qb(ww) {
        var dw, xw;
        const sw = Rw.map(((dw, xw) => !0 === ww.magmawardPiecesWorn[xw]));
        if (!sw.includes(!0)) return this.snapshot = null, void this.Mb(null);
        const Kw = this.now(),
          ow = this.snapshot;
        null === ow && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const vw = ww.magmawardFuelCarried,
          Ow = !sw.includes(!1);
        let Ww = null !== (dw = null === ow || void 0 === ow ? void 0 : ow.pulse) && void 0 !== dw ? dw : null,
          Sw = null !== (xw = null === ow || void 0 === ow ? void 0 : ow.flare) && void 0 !== xw ? xw : null;
        ww.magmawardFuelBurned ? (Ww = "burn", Sw = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Kw, this.flareAt = Kw) : null !== ow && vw > ow.fuel && (Ww = "gain", this.pulseToken++, this.pulseAt = Kw), Ow && null !== ow && !ow.fullSet && (Sw = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Kw, this.setLitAt = Kw);
        const Cw = Rw.map(((ww, dw) => (sw[dw] && null !== ow && !ow.pieces[dw].worn && (this.wornTokens[dw]++, this.wornAt[dw] = Kw), {
          itemName: ww,
          worn: sw[dw],
          wornToken: this.wornTokens[dw],
          justWorn: sw[dw] && this.isPlaying(this.wornAt[dw], Kw)
        })));
        this.snapshot = {
          pieces: Cw,
          wornCount: sw.filter(Boolean).length,
          fullSet: Ow,
          fuel: vw,
          fuelState: vw <= 0 ? "empty" : vw <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Kw) ? Ww : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Kw) ? Sw : null,
          flareToken: this.flareToken,
          setLit: Ow && this.isPlaying(this.setLitAt, Kw),
          setLitToken: this.setLitToken
        }, this.Mb(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Mb(null)
      }
      isPlaying(ww, dw) {
        return dw - ww < 1200
      }
    }
    const fs = "skyblockGlowtideView";
    class ps {
      constructor(ww) {
        this.Mb = ww, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ww => {
          this.arrow = ww, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      qb(ww) {
        this.bloom = ww.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Mb(null))
      }
      afterRender(ww, dw) {
        const xw = this.bloom;
        if (null === xw || null === ww) return;
        const sw = xw.glowtideBloomX - ww[0],
          Kw = xw.glowtideBloomZ - ww[2],
          ow = Math.hypot(sw, Kw),
          vw = this.snapshot,
          Ow = null !== vw && void 0 !== vw && vw.inRange ? 1 : 0,
          Ww = ow <= 12.5 + Ow && ww[1] - xw.glowtideBloomY <= 10 + Ow;
        !Ww || null !== vw && void 0 !== vw && vw.inRange || this.inRangeToken++;
        const Sw = {
          colour: xw.glowtideBloomColour,
          inRange: Ww,
          distance: Math.round(ow),
          inRangeToken: this.inRangeToken
        };
        (null === vw || Sw.colour !== vw.colour || Sw.inRange !== vw.inRange || !Ww && Sw.distance !== vw.distance) && (this.snapshot = Sw, this.Mb(Sw));
        const Cw = bw.d.computeShortestRotation(dw, (0, bw.xb)([sw, 0, Kw]));
        null === this.arrow || Math.abs(Cw - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Cw}rad)`, this.arrowTurn = Cw)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Mb(null)
      }
    }
    const Ts = "skyblockGlowMeterView";
    class Us {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Mb = ww, this.now = dw, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      qb(ww) {
        const dw = this.now(),
          {
            glowMeterFill: xw,
            glowMeterCapacity: sw
          } = ww,
          Kw = xw >= sw,
          ow = this.snapshot;
        null !== ow && (Kw && !ow.full && (this.fullToken++, this.fullAt = dw), ow.full && !Kw ? (this.burstToken++, this.burstAt = dw) : xw > ow.fill && (this.gainToken++, this.gainAt = dw)), this.snapshot = {
          fill: xw,
          capacity: sw,
          ratio: Math.min(1, Math.max(0, xw / sw)),
          full: Kw,
          rares: ww.glowMeterRares,
          ready: Kw && this.isPlaying(this.fullAt, dw),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, dw),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, dw),
          gainToken: this.gainToken
        }, this.Mb(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Mb(null)
      }
      isPlaying(ww, dw) {
        return dw - ww < 2e3
      }
    }
    const as = "skyblockHushWaitView";
    class As {
      constructor(ww) {
        this.Mb = ww, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      qb(ww) {
        let {
          hushWaitMs: dw,
          hushWaitTotalMs: xw,
          hushWaitLines: sw
        } = ww;
        if (this.clearTimers(), this.token++, 0 === sw.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (dw <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: sw[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Kw = Math.max(null !== xw && void 0 !== xw ? xw : dw, dw),
          ow = Kw - dw,
          vw = ww => Kw * ww / sw.length,
          Ow = ww => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Kw,
              elapsedMs: ow,
              line: sw[ww],
              lineIndex: ww
            })
          };
        let Ww = 0;
        for (; Ww + 1 < sw.length && vw(Ww + 1) <= ow;) Ww++;
        Ow(Ww);
        for (let Sw = Ww + 1; Sw < sw.length; Sw++) this.later(vw(Sw) - ow, (() => {
          Ow(Sw)
        }));
        this.later(dw, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ww) {
        this.snapshot = ww, this.Mb(ww)
      }
      later(ww, dw) {
        this.timers.push(setTimeout(dw, ww))
      }
      clearTimers() {
        for (const ww of this.timers) clearTimeout(ww);
        this.timers = []
      }
    }
    const hs = "skyblockTideChartsView",
      qs = 36e5,
      us = 864e5;

    function rs(ww, dw, xw) {
      const [sw, Kw, ow, vw] = ww.tideChartArea, Ow = Math.floor(dw), Ww = Math.floor(xw);
      return Ow >= sw && Ow <= ow && Ww >= Kw && Ww <= vw
    }

    function ls(ww, dw, xw) {
      const [sw, Kw, ow, vw] = ww.tideChartWater;
      return function(ww, dw, xw, sw, Kw, ow) {
        const vw = 4 - zw(Math.floor(Kw) - (ww - xw), xw);
        return 5 * zw(Math.floor(ow) - (dw - sw), sw) + vw
      }(sw, Kw, ow, vw, dw, xw)
    }

    function ks(ww, dw, xw) {
      const sw = ww.tideCharts;
      for (let Kw = 0; Kw < sw.length; Kw++)
        if (rs(sw[Kw], dw, xw)) return sw[Kw];
      return null
    }

    function Qs(ww, dw, xw) {
      const sw = Math.max(0, dw - xw);
      return sw > us ? ww("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(sw / us))
      }) : sw > qs ? ww("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(sw / qs))
      }) : ww("skyblockGame:tideChartsTurnSoon")
    }
    class Rs extends Sw {
      constructor(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ww, xw, sw), this.translate = dw, this.now = Kw, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.QD = ww => {
          this.picked = ww, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        const dw = this.message;
        if (null !== dw)
          for (const sw of ww.tideCharts) {
            var xw;
            const ww = dw.tideCharts.find((ww => ww.tideChartIsland === sw.tideChartIsland)),
              Kw = sw.tideChartLit & ~(null !== (xw = null === ww || void 0 === ww ? void 0 : ww.tideChartLit) && void 0 !== xw ? xw : 0);
            void 0 !== ww && 0 !== Kw && (this.pulse = {
              island: sw.tideChartIsland,
              cells: Kw,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ww, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ww, dw) {
        var xw;
        const sw = null === this.message || Number.isNaN(ww) ? null : ks(this.message, ww, dw),
          Kw = null !== (xw = null === sw || void 0 === sw ? void 0 : sw.tideChartIsland) && void 0 !== xw ? xw : null,
          ow = null === sw ? -1 : function(ww, dw, xw) {
            const [sw, Kw, ow, vw] = ww.tideChartWater;
            return function(ww, dw, xw, sw, Kw, ow, vw) {
              return ((Kw - ww) / (xw + vw)) ** 2 + ((ow - dw) / (sw + vw)) ** 2 <= 1
            }(sw, Kw, ow, vw, dw, xw, 2) ? ls(ww, dw, xw) : -1
          }(sw, ww, dw);
        return (Kw !== this.hereIsland || ow !== this.hereCell) && (this.hereIsland = Kw, this.hereCell = ow, null !== Kw && (this.lastIsland = Kw), !0)
      }
      afterRender(ww) {
        if (null === this.message) return;
        this.lastX = null === ww ? Number.NaN : ww[0], this.lastZ = null === ww ? Number.NaN : ww[2];
        const dw = this.locate(this.lastX, this.lastZ),
          xw = this.expirePulses();
        (dw || xw || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ww = this.now();
        return !(!this.open || ww - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ww, Qs(this.translate, this.message.tideChartTurnsInMs, ww - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ww, dw) {
        const xw = null === this.message ? null : ks(this.message, ww, dw);
        if (null === xw) return;
        const sw = ls(xw, ww, dw);
        0 === (xw.tideChartPreBlank & 1 << sw) && (this.cast = {
          island: xw.tideChartIsland,
          cell: sw,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ww = this.now();
        let dw = !1;
        return 0 !== this.pulse.cells && ww - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, dw = !0), null !== this.cast && ww - this.cast.atMs >= 1500 && (this.cast = null, dw = !0), dw
      }
      setTranslator(ww) {
        this.translate = ww, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(ww, dw) {
        var xw;
        return null !== (xw = ww.tideCharts.find((ww => ww.tideChartIsland === dw))) && void 0 !== xw ? xw : null
      }
      describe(ww) {
        var dw, xw, sw;
        const Kw = ww.tideChartIsland,
          ow = [];
        for (let mw = 0; mw < 25; mw++) {
          const dw = 1 << mw;
          0 !== (ww.tideChartLit & dw) ? ow.push("lit") : 0 !== (ww.tideChartClear & dw) ? ow.push("clear") : 0 !== (ww.tideChartPreBlank & dw) ? ow.push("shore") : ow.push("water")
        }
        const vw = function(ww) {
            let dw = 0;
            for (let xw = ww >>> 0; 0 !== xw; xw &= xw - 1) dw++;
            return dw
          }(ww.tideChartLit),
          Ow = ww.tideChartInkCount,
          Ww = this.translate(ww.tideChartIslandNameKey),
          Sw = this.translate("skyblockGame:tideChartsLit", {
            lit: String(vw),
            ink: String(Ow)
          }),
          Cw = null === ww.tideChartPictureNameKey ? null : this.translate(ww.tideChartPictureNameKey),
          Hw = this.hereIsland === Kw && -1 !== this.hereCell ? this.hereCell : null,
          bw = [`${Ww}: ${Sw}.`];
        if (null !== Cw && bw.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Cw
          })), null !== Hw) {
          const ww = Math.floor(Hw / 5) + 1,
            dw = Hw % 5 + 1;
          bw.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ww),
            column: String(dw)
          }))
        }
        return {
          island: Kw,
          islandName: Ww,
          cells: ow,
          hereCell: Hw,
          lit: vw,
          ink: Ow,
          litText: Sw,
          pictureName: Cw,
          gridLabel: bw.join(" "),
          pulseCells: this.pulse.island === Kw ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (dw = this.cast) || void 0 === dw ? void 0 : dw.island) === Kw ? this.cast.cell : null,
          castToken: null !== (xw = null === (sw = this.cast) || void 0 === sw ? void 0 : sw.token) && void 0 !== xw ? xw : 0
        }
      }
      buildSnapshot() {
        var ww, dw, xw;
        const sw = this.message;
        if (null === sw || 0 === sw.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Kw = this.findChart(sw, this.hereIsland),
          ow = null !== (ww = null !== (dw = null !== (xw = this.findChart(sw, this.open ? this.picked : null)) && void 0 !== xw ? xw : Kw) && void 0 !== dw ? dw : this.findChart(sw, this.lastIsland)) && void 0 !== ww ? ww : sw.tideCharts[0],
          vw = null === Kw ? null : this.describe(Kw);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: vw,
          card: ow === Kw ? vw : this.describe(ow),
          turnsText: Qs(this.translate, sw.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(sw.tideChartBookCount)
          }),
          tabs: sw.tideCharts.map((ww => ({
            island: ww.tideChartIsland,
            name: this.translate(ww.tideChartIslandNameKey),
            selected: ww.tideChartIsland === ow.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const zs = "skyblockRegularsView",
      es = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Gs = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Fs(ww, dw) {
      return "given" === ww ? dw.given : "owed" === ww ? dw.owed : dw.goal
    }
    class Zs extends Sw {
      constructor(ww, dw, xw, sw) {
        super(ww, xw, sw), this.translate = dw, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ww => ww, this.openIsland = ww => {
          this.selected = ww, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ww => {
          this.selected = ww, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        this.message = ww, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ww = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ww
      }
      setTranslator(ww, dw, xw) {
        this.translate = ww, void 0 !== xw && (this.itemName = xw), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ww, dw, xw) {
        return {
          text: this.translate(Fs(ww, dw), xw),
          given: "given" === ww
        }
      }
      describeRegular(ww, dw) {
        const xw = this.translate,
          sw = null !== ww.regularKg,
          Kw = ww.regularMeetings,
          ow = sw ? 0 === Kw ? xw("skyblockGame:regularsNotMet") : 1 === Kw ? xw("skyblockGame:regularsMeetingsOne") : xw("skyblockGame:regularsMeetings", {
            count: Kw
          }) : "";
        return {
          id: ww.regularId,
          name: xw(ww.regularNameKey),
          line: xw(ww.regularLineKey),
          itemName: ww.regularFishItem,
          fishName: this.itemName(ww.regularFishItem),
          tagged: sw,
          size: null === ww.regularKg ? xw("skyblockGame:regularsNotTagged") : xw("skyblockGame:regularsSize", {
            kg: ww.regularKg.toFixed(1)
          }),
          meetings: ow,
          chance: xw("skyblockGame:regularsChance", {
            count: ww.regularOneInCasts
          }),
          resting: ww.regularRestingToday,
          gifts: [{
            text: xw("skyblockGame:regularsGiftFlare"),
            given: Kw >= 3
          }, this.describeGift(ww.regularTintGift, es, {
            tint: xw(ww.regularTintNameKey)
          })],
          history: [...ww.regularHistory].reverse().map((ww => {
            const sw = ww.regularMeetingKg.toFixed(1),
              Kw = dw - ww.regularMeetingDay;
            return Kw <= 0 ? xw("skyblockGame:regularsToday", {
              kg: sw
            }) : xw("skyblockGame:regularsDaysAgo", {
              days: Kw,
              kg: sw
            })
          }))
        }
      }
      describeIsland(ww, dw) {
        return {
          id: ww.regularsIslandId,
          name: this.translate(ww.regularsIslandNameKey),
          charm: this.describeGift(ww.regularsCharmGift, Gs, {
            charm: this.translate(ww.regularsCharmNameKey)
          }),
          regulars: ww.regularsList.map((ww => this.describeRegular(ww, dw)))
        }
      }
      buildSnapshot() {
        var ww, dw, xw, sw;
        const Kw = this.message;
        if (null === Kw) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const ow = Kw.regularsIslands.map((ww => this.describeIsland(ww, Kw.regularsToday))),
          vw = null !== (ww = null !== (dw = null === (xw = ow.find((ww => ww.id === this.selected))) || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : null === (sw = ow[0]) || void 0 === sw ? void 0 : sw.id) && void 0 !== ww ? ww : "";
        return {
          enabled: !0,
          open: this.open,
          selected: vw,
          islands: ow
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Xs = "skyblockHiddenWatersView";
    class Bs {
      constructor(ww) {
        this.Mb = ww, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      qb(ww) {
        this.snapshot = function(ww) {
          const [dw, xw] = ww.hiddenWatersMapSize, sw = (ww, sw) => ({
            left: 1 - ww / dw,
            top: sw / xw
          }), Kw = new Map;
          for (const [vw, Ow] of ww.hiddenWatersGlimpses) {
            var ow;
            const ww = null !== (ow = Kw.get(vw)) && void 0 !== ow ? ow : [];
            ww.push(Ow), Kw.set(vw, ww)
          }
          return {
            found: ww.hiddenWatersFound,
            total: ww.hiddenWatersTotal,
            aspect: xw / dw,
            pins: ww.hiddenWatersPins.map((ww => {
              let [dw, xw] = ww;
              return sw(dw, xw)
            })),
            islands: ww.hiddenWatersIslands.map((ww => {
              let [Kw, ow, vw, Ow] = ww;
              const {
                left: Ww,
                top: Sw
              } = sw(vw + 1, ow);
              return {
                left: Ww,
                top: Sw,
                width: (vw + 1 - Kw) / dw,
                height: (Ow + 1 - ow) / xw
              }
            })),
            glimpses: Kw
          }
        }(ww), this.Mb(this.snapshot)
      }
    }
    const Ls = "skyblockDialogueView";
    class gs extends Sw {
      constructor(ww, dw, xw, sw, Kw) {
        super(ww, xw, sw), this.translate = dw, this.requestDialogue = Kw, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = ww => {
          this.selection = {
            kind: "quest",
            questId: ww
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = ww => {
          this.selection = {
            kind: "character",
            npcId: ww
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      qb(ww) {
        this.received = !0, this.scripts = ww.questDialogueScripts, this.speakers = new Map(ww.questDialogueSpeakers.map((ww => [ww.dialogueSpeakerId, ww]))), this.emit()
      }
      setTranslator(ww) {
        this.translate = ww, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var ww;
        const dw = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...dw,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const xw = this.selection;
        if ("quest" === xw.kind) {
          const ww = this.scripts.find((ww => ww.dialogueQuestId === xw.questId));
          return {
            ...dw,
            characters: [],
            questFocus: xw.questId,
            conversations: ww ? [this.conversation(ww)] : []
          }
        }
        const sw = [];
        for (let ow = this.scripts.length - 1; ow >= 0; ow--) {
          const ww = this.scripts[ow].dialogueLines;
          for (let dw = ww.length - 1; dw >= 0; dw--) sw.includes(ww[dw].dialogueSpeakerId) || sw.push(ww[dw].dialogueSpeakerId)
        }
        const Kw = null !== xw.npcId && sw.includes(xw.npcId) ? xw.npcId : null !== (ww = sw[0]) && void 0 !== ww ? ww : null;
        return {
          ...dw,
          characters: sw.map((ww => {
            var dw, xw;
            return {
              id: ww,
              styling: null !== (dw = null === (xw = this.speakers.get(ww)) || void 0 === xw ? void 0 : xw.dialogueSpeakerStyling) && void 0 !== dw ? dw : ww,
              selected: ww === Kw
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ww => ww.dialogueLines.some((ww => ww.dialogueSpeakerId === Kw)))).map((ww => this.conversation(ww))).reverse()
        }
      }
      conversation(ww) {
        let dw = null;
        return {
          questId: ww.dialogueQuestId,
          questName: this.translate(ww.dialogueQuestNameKey),
          completed: ww.dialogueQuestCompleted,
          lines: ww.dialogueLines.map(((ww, xw) => {
            var sw;
            const Kw = ww.dialogueSpeakerId === dw || null === (sw = this.speakers.get(ww.dialogueSpeakerId)) || void 0 === sw ? void 0 : sw.dialogueSpeakerStyling;
            return dw = ww.dialogueSpeakerId, {
              key: xw,
              display: {
                line: {
                  translationKey: ww.dialogueLineKey,
                  params: this.params(ww.dialogueLineParams)
                },
                speakerName: Kw,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ww) {
        if (void 0 !== ww) return Object.fromEntries(Object.entries(ww).map((ww => {
          let [dw, xw] = ww;
          return [dw, "string" === typeof xw ? xw : this.translate(xw.translationKey)]
        })))
      }
    }
    var wK = xw(448),
      dK = xw(1635),
      xK = xw(106);
    const sK = "skyblockAutographsView";

    function KK(ww) {
      const dw = wK.h[ww];
      return {
        label: dw.chatTag.map((ww => ww.str)).join(""),
        icon: dw.icon,
        colour: dw.mainRGB
      }
    }
    class oK extends Sw {
      constructor(ww) {
        let dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = dw, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      qb(ww) {
        this.signatures = ww.autographSignatures, ww.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = dw, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ww;
        const dw = null !== (ww = this.signatures) && void 0 !== ww ? ww : [],
          xw = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          sw = [...dw].sort(((ww, dw) => Number(null !== dw.autographRank) - Number(null !== ww.autographRank) || dw.autographSignedAtMs - ww.autographSignedAtMs)).map((ww => ({
            key: `${ww.autographSignedAtMs}|${ww.autographSignerName}`,
            name: (0, dK.d)(ww.autographSignerName, !xK.featureFlags.canSeeRealPlayerNames),
            rank: null === ww.autographRank ? null : KK(ww.autographRank),
            signedOn: xw.format(ww.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: sw,
          total: sw.length,
          rankTotal: sw.filter((ww => null !== ww.rank)).length
        }
      }
    }
    const vK = "skyblockHudView",
      OK = () => {},
      WK = {
        getItem: () => null,
        setItem: OK,
        removeItem: OK
      };
    class SK {
      constructor(ww) {
        let {
          translate: dw,
          translateWithIcons: xw,
          setMenuOpen: sw = OK,
          dismissMenu: Kw = () => {
            sw(!1)
          },
          publishSkills: ow = OK,
          publishQuests: vw = OK,
          publishQuestNotification: Ow = OK,
          publishDungeons: Ww = OK,
          publishCollections: Sw = OK,
          publishMap: Cw = OK,
          publishHud: bw = OK,
          publishPortalTransit: mw = OK,
          publishDailyReward: Dw = OK,
          publishMailbox: Yw = OK,
          publishQuestGraph: tw = OK,
          publishForge: Mw = OK,
          publishSmuggler: nw = OK,
          publishKeepersChair: Vw = OK,
          publishReachLog: Iw = OK,
          publishLampLight: Nw = OK,
          publishMagmaward: Pw = OK,
          publishGlowtide: Ew = OK,
          publishGlowMeter: fw = OK,
          publishHushWait: Jw = OK,
          publishPassage: pw = OK,
          publishTideCharts: Tw = OK,
          publishRegulars: Uw = OK,
          publishHiddenWaters: iw = OK,
          publishDialogue: aw = OK,
          publishAutographs: Aw = OK,
          isLoadingScreenUp: jw = () => !1,
          onDailyRewardCoinLanded: hw = OK,
          onDailyRewardStarted: qw = OK,
          onDailyRewardFinished: uw = OK,
          onDailyRewardItemLanded: rw = OK,
          onMailboxStarted: lw = OK,
          journeyStorage: kw = WK,
          requestTracking: Qw = OK,
          requestTravel: Rw = OK,
          requestDungeonEnter: zw = OK,
          requestQuestJump: ew = OK,
          requestQuestArrive: Gw = OK,
          requestForge: Fw = OK,
          requestSmuggle: Zw = OK,
          requestKeepersChairAim: Xw = OK,
          requestReachLogOpen: Bw = OK,
          requestLampLight: Lw = OK,
          requestDialogue: gw = OK
        } = ww;
        this.navigation = void 0, this.map = void 0, this.compass = new yw, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ww => ww, this.close = () => {
          for (const ww of this.panels) ww.close()
        }, this.setMenuOpen = sw, this.publishHud = bw, this.portalTransit = new Jx(mw, kw), this.magmaward = new Es(Pw), this.glowtide = new ps(Ew), this.glowMeter = new Us(fw), this.hushWait = new As(Jw), this.dailyReward = new Ux(Dw, (() => jw() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ww => {
          this.quests.setNotificationsHeld(ww)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), hw, qw, uw, rw);
        const wd = ww => {
          this.panels.some((ww => ww.isOpen())) || (ww ? Kw() : this.setMenuOpen(!1))
        };
        this.skills = new Zd(ow, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), dw, void 0, void 0, wd), this.quests = new wx(vw, Qw, dw, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, wd, Ow), this.dungeons = new sx(Ww, dw, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, wd, zw), this.collections = new yx(Sw, dw, (() => {
          this.beforePanelOpen(this.collections)
        }), wd), this.map = new Hw(Cw, Rw, dw, (() => {
          this.beforePanelOpen(this.map)
        }), wd), this.questGraph = new lx(tw, dw, (() => {
          this.beforePanelOpen(this.questGraph)
        }), wd, ew, Gw, kw), this.forge = new os(Mw, dw, (() => {
          this.beforePanelOpen(this.forge)
        }), wd, Fw), this.smuggler = new Ws(nw, dw, (() => {
          this.beforePanelOpen(this.smuggler)
        }), wd, Zw), this.lampLight = new Ps(Nw, dw, Lw), this.keepersChair = new Ys(Vw, dw, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ww => {
          this.lampLight.onChairClosed(), wd(ww)
        }), Xw), this.reachLog = new Is(Iw, dw, (() => {
          this.beforePanelOpen(this.reachLog)
        }), wd, Bw), this.passage = new ms(pw, dw, (() => {
          this.beforePanelOpen(this.passage)
        }), wd), this.tideCharts = new Rs(Tw, dw, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), wd), this.regulars = new Zs(Uw, dw, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ww => {
          this.regulars.takeReturnToReachLog() && !ww && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), wd(ww)
        })), this.hiddenWaters = new Bs(iw), this.dialogue = new gs(aw, dw, (() => {
          this.beforePanelOpen(this.dialogue)
        }), wd, gw), this.autographs = new oK(Aw, (() => {
          this.beforePanelOpen(this.autographs)
        }), wd), this.mailbox = new jx(Yw, (() => jw() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), lw), this.quests.translateWithIcons = null !== xw && void 0 !== xw ? xw : null, this.skills.onLevelUp = ww => {
          this.quests.notify(ww)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Gd(this.map, this.quests, this.compass, dw)
      }
      getHudSnapshot() {
        const ww = this.hudSnapshot,
          dw = this.dailyReward.getHeldCoins();
        return null === ww || dw <= 0 || !("hudPurseCoins" in ww) ? ww : {
          ...ww,
          hudPurseCoins: Math.max(0, ww.hudPurseCoins - dw)
        }
      }
      receiveHud(ww) {
        this.hudSnapshot = ww, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ww) {
        this.setMenuOpen(!0);
        const dw = ww === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ww;
        for (const xw of this.panels) xw === ww || dw && xw === this.reachLog || xw.close();
        this.openingPanel = null
      }
      setTranslator(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dw => this.resolveItemName(dw, ww);
        this.quests.translateWithIcons = null !== xw && void 0 !== xw ? xw : null, this.navigation.setTranslator(ww, dw), this.lampLight.setTranslator(ww, dw), this.mailbox.setItemName(sw);
        for (const Kw of this.panels) Kw.setTranslator(ww, dw, sw)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ww of this.panels) ww.dispose()
      }
    }
    var CK = xw(1412),
      HK = xw.n(CK),
      bK = xw(14),
      mK = xw(42888),
      DK = xw(6990),
      YK = xw(2991),
      tK = xw(2797),
      cK = xw(10608),
      MK = xw(1567),
      nK = xw(2038),
      VK = xw(1446);

    function IK(ww) {
      let {
        controller: dw,
        minimap: xw,
        children: sw
      } = ww;
      const Kw = (0, nK.j)(vK, dw.getHudSnapshot()),
        [ow, vw] = (0, fw.useState)(dw.skills.getSnapshot().overallLevel);
      (0, nK.h)(Fd, (ww => {
        vw(ww.overallLevel)
      }));
      const Ow = (0, fw.useRef)(null);
      (0, nK.h)(Tx, (ww => {
        ! function(ww, dw) {
          if (null === ww || "function" !== typeof ww.animate) return;
          const xw = dw ? 1.35 : 1.15;
          ww.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${xw})`
          }, {
            transform: "scale(1)"
          }], {
            duration: dw ? 320 : 160,
            easing: "ease-out"
          }), ww.classList.toggle("Receiving", !dw), dw && (ww.classList.remove("Shine"), ww.offsetWidth, ww.classList.add("Shine"))
        }(Ow.current, ww)
      }));
      const {
        t: Ww
      } = (0, MK.I)(), {
        isTouchScreen: Sw
      } = (0, bK.o)(["isTouchScreen"]), [Cw, Hw] = (0, fw.useState)(null);
      return (0, DK.l)(Cw, ".SkyblockRightHud"), null !== Kw || xw ? (0, VK.jsx)(mK.h, {
        placement: "topRight",
        children: (0, VK.jsxs)("div", {
          className: HK()("SkyblockRightHud", {
            TouchScreen: Sw
          }),
          children: [xw, null !== Kw && (0, VK.jsxs)("div", {
            ref: Hw,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Kw ? (0, VK.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Kw.hudHelpText
            }) : (0, VK.jsxs)(VK.Fragment, {
              children: [(0, VK.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, VK.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, VK.jsx)("strong", {
                    style: {
                      color: bw.w.cyanUiText
                    },
                    children: Ww(Kw.hudZoneNameKey)
                  }), null !== ow && (0, VK.jsx)("span", {
                    style: {
                      color: bw.w.goldUiText
                    },
                    children: Ww("skyblockGame:level", {
                      level: (0, cK.c)(ow)
                    })
                  })]
                }), (0, VK.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Ow,
                  children: [(0, VK.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, VK.jsx)(YK.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, cK.c)(Kw.hudPurseCoins)]
                })]
              }), Kw.hudClockText.length > 0 && (0, VK.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, VK.jsx)(tK.c, {
                  text: Kw.hudClockText
                })
              })]
            }), sw, "hudZoneNameKey" in Kw && (0, VK.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var NK = xw(66082);

    function PK(ww) {
      let {
        controller: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)();
      return (0, VK.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: dw.display.mountPlayer,
        title: xw("skyblockGame:mapYouAreHere"),
        children: (0, VK.jsx)(NK.b, {
          icon: "player"
        })
      })
    }
    const yK = xw(66268),
      EK = Object.fromEntries(yK.keys().map((ww => [ww.replace(/^\.\/(.*)\.png$/, "$1"), yK(ww)])));

    function fK(ww, dw) {
      var xw;
      return null !== (xw = EK[ww]) && void 0 !== xw ? xw : EK[dw]
    }

    function JK(ww) {
      let {
        imageKey: dw,
        fallbackImageKey: xw,
        geometryKey: sw,
        alt: Kw,
        className: ow
      } = ww;
      const [vw, Ow] = (0, fw.useState)((() => function(ww, dw) {
        return [{
          id: 0,
          imageKey: ww,
          geometryKey: dw,
          phase: "shown"
        }]
      }(dw, sw))), Ww = function(ww, dw, xw) {
        const sw = ww[ww.length - 1];
        if (sw.imageKey === dw && sw.geometryKey === xw) return ww;
        const Kw = {
          id: sw.id + 1,
          imageKey: dw,
          geometryKey: xw,
          phase: "entering"
        };
        return sw.geometryKey === xw ? [{
          ...sw,
          phase: "leaving"
        }, Kw] : [Kw]
      }(vw, dw, sw);
      return Ww !== vw && Ow(Ww), (0, VK.jsx)(VK.Fragment, {
        children: Ww.map((ww => (0, VK.jsx)("img", {
          className: HK()("SkyblockMapTerrainImage", ow, {
            Entering: "entering" === ww.phase,
            Leaving: "leaving" === ww.phase
          }),
          src: fK(ww.imageKey, xw),
          alt: "leaving" === ww.phase ? "" : Kw,
          onAnimationEnd: () => {
            Ow((dw => function(ww, dw) {
              return ww.flatMap((ww => ww.id !== dw ? [ww] : "leaving" === ww.phase ? [] : [{
                ...ww,
                phase: "shown"
              }]))
            }(dw, ww.id)))
          }
        }, ww.id)))
      })
    }
    var pK = xw(7621),
      TK = xw(2053);

    function UK(ww) {
      if ("Tab" !== ww.key) return;
      const dw = Array.from(ww.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        xw = dw.indexOf(document.activeElement);
      var sw;
      if (ww.shiftKey && xw <= 0) ww.preventDefault(), null === (sw = dw.at(-1)) || void 0 === sw || sw.focus();
      else if (!ww.shiftKey && (-1 === xw || xw === dw.length - 1)) {
        var Kw;
        ww.preventDefault(), null === (Kw = dw[0]) || void 0 === Kw || Kw.focus()
      }
    }

    function iK() {
      const ww = (0, fw.useRef)(null);
      return (0, fw.useCallback)((dw => {
        var xw;
        dw ? (ww.current = document.activeElement, dw.focus()) : null === (xw = ww.current) || void 0 === xw || xw.focus()
      }), [])
    }

    function aK(ww) {
      let {
        percent: dw,
        label: xw,
        levelUpToken: sw,
        colour: Kw
      } = ww;
      return (0, VK.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": xw,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": dw,
        "aria-valuetext": xw,
        children: [(0, VK.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${dw/100})`
          }
        }), null !== sw && void 0 !== sw && (0, VK.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Kw
          }
        }, sw)]
      })
    }

    function AK(ww) {
      let {
        mount: dw
      } = ww;
      return (0, VK.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: dw,
        hidden: !0,
        children: (0, VK.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, VK.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, VK.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function jK(ww, dw, xw, sw) {
      (0, fw.useLayoutEffect)((() => {
        const Kw = ww.current;
        if (!xw || null === dw || void 0 === dw || !dw.local || !Kw) return;
        const ow = Array.from(Kw.querySelectorAll(".SkyblockMapNode")),
          vw = [...dw.points, ...dw.portals],
          Ow = () => {
            const ww = Kw.clientWidth,
              xw = Kw.clientHeight,
              Ow = ow.map(((Kw, ow) => {
                const Ow = vw[ow];
                return {
                  id: Ow.id,
                  portal: ow >= dw.points.length,
                  x: Ow.position[0] * ww / 100,
                  y: Ow.position[1] * xw / 100,
                  width: Kw.offsetWidth / sw,
                  height: Kw.offsetHeight / sw
                }
              })),
              Ww = new Map(vw.map(((ww, dw) => [ww.id, ow[dw]])));
            for (const dw of function(ww, dw, xw) {
                const sw = [],
                  Kw = [...ww].sort(((ww, dw) => Number(dw.portal) - Number(ww.portal) || ww.id.localeCompare(dw.id)));
                for (const ow of Kw) {
                  const ww = ww => Math.max(ow.width / 2, Math.min(dw - ow.width / 2, ww)),
                    Kw = ww => Math.max(ow.height / 2, Math.min(xw - ow.height / 2, ww)),
                    vw = [ww(ow.x)],
                    Ow = [Kw(ow.y)];
                  for (const dw of sw) vw.push(ww(dw.x - (dw.width + ow.width) / 2 - 4), ww(dw.x + (dw.width + ow.width) / 2 + 4)), Ow.push(Kw(dw.y - (dw.height + ow.height) / 2 - 4), Kw(dw.y + (dw.height + ow.height) / 2 + 4));
                  let Ww = {
                      ...ow,
                      x: vw[0],
                      y: Ow[0]
                    },
                    Sw = 1 / 0,
                    Cw = 1 / 0;
                  for (const dw of new Set(vw))
                    for (const ww of new Set(Ow)) {
                      let xw = 0;
                      for (const vw of sw) xw += Math.max(0, (ow.width + vw.width) / 2 + 4 - Math.abs(dw - vw.x)) * Math.max(0, (ow.height + vw.height) / 2 + 4 - Math.abs(ww - vw.y));
                      const Kw = (dw - ow.x) ** 2 + (ww - ow.y) ** 2;
                      (xw < Sw || xw === Sw && Kw < Cw) && (Ww = {
                        ...ow,
                        x: dw,
                        y: ww
                      }, Sw = xw, Cw = Kw)
                    }
                  sw.push(Ww)
                }
                return sw
              }(Ow, ww, xw)) {
              const ww = Ww.get(dw.id);
              ww.style.left = `${dw.x}px`, ww.style.top = `${dw.y}px`
            }
          };
        Ow();
        const Ww = new ResizeObserver(Ow);
        Ww.observe(Kw);
        for (const ww of ow) Ww.observe(ww);
        return () => {
          Ww.disconnect()
        }
      }), [ww, dw, xw, sw])
    }
    var hK = xw(66076),
      qK = xw(66065);

    function uK(ww) {
      var dw, xw, sw, Kw;
      let {
        controller: ow,
        navigation: vw
      } = ww;
      const Ow = (0, nK.j)(Cw, ow.getSnapshot()),
        {
          t: Ww
        } = (0, MK.I)(),
        Sw = iK(),
        Hw = Ow.presentation,
        bw = (0, fw.useRef)(null),
        mw = (0, fw.useRef)(null),
        Dw = Boolean(Ow.open && (null === Hw || void 0 === Hw ? void 0 : Hw.local) && Hw.background),
        Yw = (0, hK.e)(bw, Dw, `${Ow.open}|${Ow.tab}|${null===Hw||void 0===Hw||null===(dw=Hw.background)||void 0===dw?void 0:dw.geometryKey}`, null !== (xw = null === Hw || void 0 === Hw || null === (sw = Hw.background) || void 0 === sw ? void 0 : sw.ratio) && void 0 !== xw ? xw : 2);
      if (jK(mw, Hw, Ow.open, Yw.view.zoom), !Hw || !Ow.open) return null;
      const tw = Hw.local ? Hw.background : null,
        Mw = {
          "--map-ratio": String(null !== (Kw = null === tw || void 0 === tw ? void 0 : tw.ratio) && void 0 !== Kw ? Kw : 2),
          backgroundColor: null === tw || void 0 === tw ? void 0 : tw.colour
        },
        nw = {
          "--map-zoom": String(Yw.view.zoom),
          transform: `translate(${100*Yw.view.x}%, ${100*Yw.view.y}%) scale(${Yw.view.zoom})`
        };
      return (0, VK.jsx)(pK.d, {
        show: Ow.open,
        close: ow.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Sw,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, VK.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, VK.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Ww("skyblockGame:map")
              }), Hw.minimap && (0, VK.jsx)("p", {
                children: Hw.minimap.caption
              })]
            }), (0, VK.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ww => (0, VK.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ww === Ow.tab ? "true" : void 0,
                className: HK()({
                  Selected: ww === Ow.tab
                }),
                "aria-pressed": ww === Ow.tab,
                onClick: () => {
                  ow.selectTab(ww)
                },
                children: Ww("local" === ww ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ww)))
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              onClick: ow.dismiss
            })]
          }), (0, VK.jsx)("div", {
            className: "SkyblockMapBody",
            "data-pad-tab-panel": !0,
            children: (0, VK.jsxs)("div", {
              ref: bw,
              className: HK()("SkyblockMapCanvas", {
                Local: Hw.local,
                Overview: !Hw.local,
                Zoomed: Yw.view.zoom > 1
              }),
              style: Mw,
              children: [(0, VK.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Dw ? nw : void 0,
                children: (0, VK.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: mw,
                  children: [tw && (0, VK.jsx)(JK, {
                    className: "SkyblockMapTerrain",
                    imageKey: tw.imageKey,
                    fallbackImageKey: tw.fallbackImageKey,
                    geometryKey: tw.geometryKey,
                    alt: tw.label
                  }), Hw.local && (0, VK.jsx)(AK, {
                    mount: vw.display.mountMapSearchArea
                  }), !Hw.local && (0, VK.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Hw.connections.map((ww => (0, VK.jsx)("line", {
                      className: HK()({
                        Explored: ww.explored
                      }),
                      x1: ww.start[0],
                      y1: ww.start[1],
                      x2: ww.end[0],
                      y2: ww.end[1]
                    }, ww.id)))
                  }), Hw.points.map((ww => {
                    const dw = !Hw.local && ww.thumbnail ? EK[ww.thumbnail] : void 0;
                    return (0, VK.jsxs)("div", {
                      className: HK()("SkyblockMapNode", {
                        Current: ww.current
                      }),
                      style: {
                        left: `${ww.position[0]}%`,
                        top: `${ww.position[1]}%`
                      },
                      children: [(0, VK.jsxs)(TK.f, {
                        className: HK()("SkyblockMapPin", {
                          Unknown: !ww.visited,
                          Current: ww.current
                        }),
                        disabled: Ow.pending,
                        onClick: () => {
                          ow.travel(ww.travelKind, ww.travelId)
                        },
                        children: [dw && (0, VK.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: dw,
                          alt: ""
                        }), !dw && (0, VK.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, VK.jsx)(NK.b, {
                            icon: ww.icon
                          })
                        }), (0, VK.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ww.name
                        })]
                      }), ww.current && (0, VK.jsx)("span", {
                        className: HK()("SkyblockMapHereBadge", {
                          Above: ww.position[1] > 50
                        }),
                        children: Ww("skyblockGame:mapYouAreHere")
                      })]
                    }, ww.id)
                  })), Hw.portals.map((ww => (0, VK.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ww.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ww.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, VK.jsxs)(TK.f, {
                      className: "SkyblockMapPin",
                      disabled: Ow.pending,
                      onClick: () => {
                        ow.travel(ww.travelKind, ww.travelId)
                      },
                      children: [(0, VK.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ww.colour
                        },
                        "aria-hidden": "true",
                        children: (0, VK.jsx)(NK.b, {
                          icon: ww.icon
                        })
                      }), (0, VK.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ww.name
                      })]
                    })
                  }, ww.id))), Hw.local && (0, VK.jsx)(PK, {
                    controller: vw
                  })]
                })
              }), Dw && (0, VK.jsx)(qK.c, {
                zoom: Yw,
                zoomInLabel: Ww("skyblockGame:mapZoomIn"),
                zoomOutLabel: Ww("skyblockGame:mapZoomOut")
              }), (0, VK.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Ow.feedback
              })]
            })
          }), (0, VK.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Hw.progress && (0, VK.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, VK.jsx)("span", {
                children: Hw.progress
              }), (0, VK.jsx)(aK, {
                percent: Hw.percent,
                label: Hw.progress
              })]
            }), Hw.noLandmarks && (0, VK.jsx)("span", {
              children: Ww("skyblockGame:mapNoLandmarks")
            }), Hw.canTravel && (0, VK.jsx)("span", {
              className: "SkyblockMapHint",
              children: Ww("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function rK(ww) {
      let {
        view: dw,
        controller: xw,
        navigation: sw
      } = ww;
      const {
        t: Kw
      } = (0, MK.I)(), {
        isTouchScreen: ow
      } = (0, bK.o)(["isTouchScreen"]);
      return (0, VK.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Kw("skyblockGame:mapLocal"),
        children: [ow && (0, VK.jsx)(TK.f, {
          className: "SkyblockMinimapOpen",
          onClick: xw.showLocal,
          children: Kw("skyblockGame:map")
        }), (0, VK.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: dw.colour
          },
          children: [(0, VK.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: sw.display.mountTerrain,
            style: {
              width: dw.width,
              height: dw.height
            },
            children: [(0, VK.jsx)(JK, {
              imageKey: dw.imageKey,
              fallbackImageKey: dw.fallbackImageKey,
              geometryKey: dw.geometryKey,
              alt: dw.label
            }), (0, VK.jsx)(AK, {
              mount: sw.display.mountMinimapSearchArea
            }), dw.markers.map((ww => (0, VK.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ww.position[0]}%`,
                top: `${ww.position[1]}%`,
                color: ww.colour
              },
              title: ww.name,
              children: (0, VK.jsx)(NK.b, {
                icon: ww.icon
              })
            }, ww.id)))]
          }), (0, VK.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Kw("skyblockGame:mapYouAreHere"),
            children: (0, VK.jsx)(NK.b, {
              icon: "player"
            })
          })]
        }), (0, VK.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: dw.caption
        })]
      })
    }

    function lK(ww) {
      let {
        controller: dw
      } = ww;
      return (0, VK.jsxs)("div", {
        className: "SkyblockCompass",
        ref: dw.display.mountCompass,
        children: [(0, VK.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, VK.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, VK.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function kK(ww) {
      let {
        controller: dw,
        surface: xw
      } = ww;
      const {
        t: sw
      } = (0, MK.I)(), Kw = (0, nK.j)(Fd, dw.getSnapshot()), ow = iK();
      return Kw.enabled ? (0, VK.jsxs)(VK.Fragment, {
        children: ["hud" === xw && (0, VK.jsx)(mK.h, {
          placement: "statBars",
          children: Kw.hud && (0, VK.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Kw.hud.colour
            },
            children: [(0, VK.jsx)(aK, {
              percent: Kw.hud.skill.percent,
              label: Kw.hud.skill.xp,
              levelUpToken: Kw.hud.levelUpToken,
              colour: Kw.hud.colour
            }), (0, VK.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, VK.jsxs)("span", {
                children: [Kw.hud.skill.label, " \xb7 ", Kw.hud.skill.level]
              }), (0, VK.jsx)("span", {
                children: Kw.hud.gain
              })]
            })]
          })
        }), "hud" === xw && (0, VK.jsx)(mK.h, {
          children: Kw.hud && (0, VK.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, VK.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, VK.jsx)("strong", {
                children: Kw.hud.skill.label
              }), (0, VK.jsx)("span", {
                children: Kw.hud.gain
              })]
            }), (0, VK.jsx)(aK, {
              percent: Kw.hud.skill.percent,
              label: Kw.hud.skill.xp,
              levelUpToken: Kw.hud.levelUpToken,
              colour: Kw.hud.colour
            }), (0, VK.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, VK.jsx)("span", {
                children: Kw.hud.skill.level
              }), (0, VK.jsx)("span", {
                children: Kw.hud.skill.xp
              })]
            })]
          })
        }), "menu" === xw && (0, VK.jsx)(pK.d, {
          show: Kw.open,
          close: dw.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, VK.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: ow,
            onKeyDown: UK,
            children: [(0, VK.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, VK.jsxs)("div", {
                children: [(0, VK.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: sw("skyblockGame:skills")
                }), (0, VK.jsx)("p", {
                  children: sw("skyblockGame:skillsIntro")
                })]
              }), (0, VK.jsx)(TK.i, {
                padIgnore: !0,
                onClick: dw.dismiss
              })]
            }), (0, VK.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, VK.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Kw.skills.map((ww => (0, VK.jsxs)(TK.f, {
                  className: HK()("SkyblockSkillCard", {
                    Selected: ww.selected
                  }),
                  ariaPressed: ww.selected,
                  onClick: () => {
                    dw.select(ww.id)
                  },
                  children: [(0, VK.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, VK.jsx)(YK.e, {
                      itemName: ww.icon,
                      amount: 0
                    })
                  }), (0, VK.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, VK.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, VK.jsx)("strong", {
                        children: ww.label
                      }), (0, VK.jsx)("span", {
                        children: ww.level
                      })]
                    }), (0, VK.jsx)(aK, {
                      percent: ww.percent,
                      label: `${ww.label}: ${ww.xp}`
                    }), (0, VK.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ww.xp
                    })]
                  })]
                }, ww.id)))
              }), Kw.detail && (0, VK.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, VK.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, VK.jsx)(YK.e, {
                    itemName: Kw.detail.icon,
                    amount: 0
                  })
                }), (0, VK.jsx)("h3", {
                  children: Kw.detail.label
                }), (0, VK.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Kw.detail.level
                }), (0, VK.jsx)("p", {
                  children: Kw.detail.description
                }), (0, VK.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, VK.jsx)("strong", {
                    children: sw("skyblockGame:currentBenefit")
                  }), (0, VK.jsx)("span", {
                    children: Kw.detail.benefit
                  })]
                }), (0, VK.jsx)(aK, {
                  percent: Kw.detail.percent,
                  label: Kw.detail.xp
                }), (0, VK.jsx)("p", {
                  children: Kw.detail.xp
                }), (0, VK.jsx)("h4", {
                  children: sw("skyblockGame:earnXp")
                }), (0, VK.jsx)("ul", {
                  children: Kw.detail.sources.map((ww => (0, VK.jsx)("li", {
                    children: ww
                  }, ww)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var QK = xw(1912),
      RK = xw(8573),
      zK = xw(486);

    function eK(ww) {
      let {
        item: dw
      } = ww;
      return (0, VK.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, VK.jsx)(YK.e, {
          itemName: dw,
          amount: 0
        })
      })
    }

    function GK(ww) {
      let {
        name: dw,
        percent: xw,
        progress: sw
      } = ww;
      return (0, VK.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, VK.jsx)(aK, {
          percent: xw,
          label: `${(0,zK.$b)(dw)}: ${sw}`
        }), (0, VK.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: sw
        })]
      })
    }

    function FK(ww) {
      let {
        subquests: dw,
        showDescriptions: xw = !1
      } = ww;
      return (0, VK.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: dw.map((ww => {
          const dw = xw && "completed" === ww.status,
            sw = (0, VK.jsxs)("li", {
              className: HK()("SkyblockQuestStep", ww.status, {
                JustFinished: ww.justFinished,
                JustUnlocked: ww.justUnlocked
              }),
              tabIndex: dw ? 0 : void 0,
              children: [null !== ww.iconItem && (0, VK.jsx)(eK, {
                item: ww.iconItem
              }), null === ww.iconItem && (0, VK.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ww.status ? "\u2713" : "skipped" === ww.status ? "\u2212" : "\u25cb"
              }), (0, VK.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, VK.jsx)("strong", {
                  children: (0, VK.jsx)(RK.b, {
                    text: ww.name
                  })
                }), xw && !dw && (0, VK.jsx)("span", {
                  children: (0, VK.jsx)(RK.b, {
                    text: ww.description
                  })
                }), null !== ww.barPercent && (0, VK.jsx)(GK, {
                  name: ww.name,
                  percent: ww.barPercent,
                  progress: ww.progress
                }), null === ww.barPercent && !dw && (0, VK.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ww.statusLabel
                })]
              })]
            }, ww.id);
          return dw ? (0, VK.jsx)(QK.g, {
            delayShow: 200,
            tooltipInner: (0, VK.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, VK.jsx)("span", {
                children: (0, VK.jsx)(RK.b, {
                  text: ww.description
                })
              }), (0, VK.jsx)("strong", {
                children: ww.statusLabel
              })]
            }),
            children: sw
          }, ww.id) : sw
        }))
      })
    }

    function ZK(ww) {
      let {
        quest: dw,
        select: xw
      } = ww;
      const {
        t: sw
      } = (0, MK.I)(), Kw = dw.focusStep;
      return (0, VK.jsxs)(TK.f, {
        className: HK()("SkyblockQuestCard", {
          Selected: dw.selected,
          Tracked: dw.tracked
        }),
        onClick: () => {
          xw(dw.id)
        },
        children: [(0, VK.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, VK.jsx)("strong", {
            children: (0, VK.jsx)(RK.b, {
              text: dw.name
            })
          }), dw.tracked && (0, VK.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: sw("skyblockGame:currentQuest")
          })]
        }), Kw && (0, VK.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Kw.iconItem && (0, VK.jsx)(eK, {
            item: Kw.iconItem
          }), (0, VK.jsx)(GK, {
            name: Kw.name,
            percent: Kw.barPercent,
            progress: Kw.progress
          })]
        }), (0, VK.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: dw.progress
        })]
      })
    }

    function XK(ww) {
      let {
        controller: dw,
        surface: xw
      } = ww;
      const sw = (0, nK.j)(Ld, dw.getSnapshot()),
        {
          t: Kw
        } = (0, MK.I)(),
        ow = iK();
      return sw.enabled ? (0, VK.jsxs)(VK.Fragment, {
        children: ["hud" === xw && (0, VK.jsx)(VK.Fragment, {
          children: sw.tracked && (0, VK.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Bd,
            children: (0, VK.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [sw.trackedStepPulse > 0 && (0, VK.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, sw.trackedStepPulse), (0, VK.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Kw("skyblockGame:currentQuest")
              }), (0, VK.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, VK.jsx)("strong", {
                  children: (0, VK.jsx)(RK.b, {
                    text: sw.tracked.name
                  })
                }), null !== sw.tracked.clock && (0, VK.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: sw.tracked.clock
                })]
              }), (0, VK.jsx)(FK, {
                subquests: sw.tracked.subquests
              })]
            })
          })
        }), "menu" === xw && (0, VK.jsx)(pK.d, {
          show: sw.open,
          close: dw.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, VK.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: ow,
            onKeyDown: UK,
            children: [(0, VK.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, VK.jsx)("div", {
                children: (0, VK.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Kw("skyblockGame:quests")
                })
              }), (0, VK.jsx)(TK.i, {
                padIgnore: !0,
                onClick: dw.dismiss
              })]
            }), (0, VK.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, VK.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, VK.jsx)("h3", {
                  children: Kw("skyblockGame:current")
                }), 0 === sw.active.length && (0, VK.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Kw("skyblockGame:noActiveQuests")
                }), sw.active.map((ww => (0, VK.jsx)(ZK, {
                  quest: ww,
                  select: dw.select
                }, ww.id))), (0, VK.jsx)("h3", {
                  children: (0, VK.jsxs)("button", {
                    type: "button",
                    className: HK()("SkyblockQuestSectionToggle", {
                      Expanded: sw.completedExpanded
                    }),
                    "aria-expanded": sw.completedExpanded,
                    onClick: dw.toggleCompleted,
                    children: [(0, VK.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Kw("skyblockGame:completed"), (0, VK.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: sw.completed.length
                    })]
                  })
                }), sw.completedExpanded && 0 === sw.completed.length && (0, VK.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Kw("skyblockGame:noCompletedQuests")
                }), sw.completedExpanded && sw.completed.map((ww => (0, VK.jsx)(ZK, {
                  quest: ww,
                  select: dw.select
                }, ww.id)))]
              }), sw.detail && (0, VK.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [sw.detail.completed && (0, VK.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Kw("skyblockGame:completedQuest")
                }), (0, VK.jsx)("h3", {
                  children: (0, VK.jsx)(RK.b, {
                    text: sw.detail.name
                  })
                }), (0, VK.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, VK.jsx)(RK.b, {
                    text: sw.detail.description
                  })
                }), (0, VK.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [sw.detail.progress, null !== sw.detail.clock && (0, VK.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: sw.detail.clock
                  })]
                }), (0, VK.jsx)(FK, {
                  subquests: sw.detail.subquests,
                  showDescriptions: !0
                }), sw.detail.tracked && (0, VK.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: sw.detail.trackLabel
                }), !sw.detail.completed && !sw.detail.tracked && (0, VK.jsx)(TK.m, {
                  onClick: dw.trackSelected,
                  disabled: !sw.detail.canTrack,
                  children: sw.detail.trackLabel
                }), sw.detail.canViewDialogue && (0, VK.jsx)(TK.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: dw.viewDialogue,
                  children: Kw("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var BK = xw(1943),
      LK = xw(1878);

    function gK(ww, dw, xw, sw, Kw) {
      const ow = ww => "linear" === Kw ? ww : {
          xK: Kw,
          point: ww
        },
        vw = {};
      for (const [Ow, Ww] of sw)
        for (const [dw, xw] of Object.entries(ww(Ow, Ww, ow))) vw[dw] ??= {
          timeline: []
        }, vw[dw].timeline.push(xw);
      return {
        Bs: dw,
        loop: xw,
        gs: vw
      }
    }
    const wo = .547,
      xo = .022,
      so = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      Ko = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function oo(ww, dw, xw) {
      const {
        drop: sw = 0,
        shift: Kw = 0,
        torso: ow = 0,
        nod: vw = 0,
        tilt: Ow = 0,
        legs: Ww = [0, 0],
        arms: Sw = 0,
        spread: Cw = 0
      } = dw, Hw = wo * Math.cos(ow) - xo * Math.sin(ow), bw = wo * Math.sin(ow) + xo * Math.cos(ow), mw = xw([0, -sw, Kw]);
      return {
        LowerBody: {
          timeFraction: ww,
          position: mw,
          rotation: xw([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ww,
          position: mw,
          rotation: xw([ow, 0, Ow])
        },
        HeadMesh: {
          timeFraction: ww,
          position: xw([0, Hw - wo - sw, bw - xo + Kw]),
          rotation: xw([ow + vw, 0, Ow])
        },
        LegLeftMesh: {
          timeFraction: ww,
          rotation: xw([Ww[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ww,
          rotation: xw([Ww[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ww,
          rotation: xw([Sw, 0, Cw])
        },
        ArmRightMesh: {
          timeFraction: ww,
          rotation: xw([Sw, 0, -Cw])
        }
      }
    }

    function vo(ww, dw, xw) {
      return gK(oo, ww, dw, xw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Oo(ww) {
      return "number" === typeof ww ? [ww, ww] : ww
    }

    function Wo(ww, dw, xw) {
      const {
        rise: sw = 0,
        shift: Kw = 0,
        torso: ow = 0,
        twist: vw = 0,
        tilt: Ow = 0,
        nod: Ww = 0,
        cock: Sw = 0,
        arms: Cw = 0,
        spread: Hw = 0
      } = dw, [bw, mw] = Oo(Cw), [Dw, Yw] = Oo(Hw);
      return {
        TorsoNode: {
          timeFraction: ww,
          position: xw([0, sw, Kw]),
          rotation: xw([ow, vw, Ow])
        },
        HeadMesh: {
          timeFraction: ww,
          rotation: xw([Ww, 0, Sw])
        },
        ArmLeftMesh: {
          timeFraction: ww,
          rotation: xw([bw, 0, Dw])
        },
        ArmRightMesh: {
          timeFraction: ww,
          rotation: xw([mw, 0, -Yw])
        }
      }
    }
    const So = [1.0625, -1, 0];

    function Co(ww) {
      return "number" === typeof ww ? [ww, ww] : ww
    }

    function Ho(ww, dw, xw) {
      const {
        drop: sw = 0,
        shift: Kw = 0,
        torso: ow = 0,
        tilt: vw = 0,
        nod: Ow = 0,
        cock: Ww = 0,
        legs: Sw = [0, 0],
        arms: Cw = 0,
        spread: Hw = 0
      } = dw, [bw, mw] = Co(Cw), [Dw, Yw] = Co(Hw), tw = -ow, Mw = -vw, [nw, Vw, Iw] = function(ww, dw) {
        const [xw, sw, Kw] = [-So[0], So[1], -So[2]], ow = xw * Math.cos(dw) - sw * Math.sin(dw), vw = xw * Math.sin(dw) + sw * Math.cos(dw);
        return [ow - xw, -(vw * Math.cos(ww) - Kw * Math.sin(ww) - sw), vw * Math.sin(ww) + Kw * Math.cos(ww) - Kw]
      }(tw, Mw), Nw = xw([0, -sw, Kw]);
      return {
        TorsoNode: {
          timeFraction: ww,
          position: xw([nw, Vw - sw, Iw + Kw]),
          rotation: xw([tw, 0, Mw])
        },
        HeadMesh: {
          timeFraction: ww,
          rotation: xw([-Ow, 0, -Ww])
        },
        ArmLeftMesh: {
          timeFraction: ww,
          rotation: xw([-bw, 0, -Dw])
        },
        ArmRightMesh: {
          timeFraction: ww,
          rotation: xw([-mw, 0, Yw])
        },
        LegLeftMesh: {
          timeFraction: ww,
          position: Nw,
          rotation: xw([-Sw[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ww,
          position: Nw,
          rotation: xw([-Sw[1], 0, 0])
        }
      }
    }
    var bo = xw(42707),
      mo = xw(65816),
      Do = xw(42702);

    function Yo(ww, dw, xw) {
      var sw, Kw;
      const ow = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ww + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ww) * xw
        },
        [vw, Ow] = null !== (sw = ww.legs) && void 0 !== sw ? sw : [0, 0],
        [Ww, Sw] = null !== (Kw = dw.legs) && void 0 !== Kw ? Kw : [0, 0];
      return {
        drop: ow(ww.drop, dw.drop),
        shift: ow(ww.shift, dw.shift),
        torso: ow(ww.torso, dw.torso),
        nod: ow(ww.nod, dw.nod),
        tilt: ow(ww.tilt, dw.tilt),
        legs: [ow(vw, Ww), ow(Ow, Sw)],
        arms: ow(ww.arms, dw.arms),
        spread: ow(ww.spread, dw.spread)
      }
    }
    const to = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      co = vo(4400, !0, [
        [0, to],
        [.16, {
          ...to,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, to],
        [.44, {
          ...to,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Yo(to, so, .7)],
        [.66, Yo(to, so, .78)],
        [.74, Yo(to, Ko, .65)],
        [.86, {
          ...to,
          drop: .14
        }],
        [1, to]
      ], "catmull-rom-spline"),
      Mo = {
        ...to,
        drop: .14,
        torso: .3,
        spread: .4
      },
      no = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Vo = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Io = {
        caveGolem: co,
        magmaGolem: vo(3600, !0, [
          [0, Mo],
          [.12, {
            ...Mo,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Mo,
            tilt: -.08
          }],
          [.4, {
            ...Mo,
            tilt: .06,
            drop: .11
          }],
          [.52, Yo(Mo, so, .9)],
          [.62, Yo(Mo, Ko, .8)],
          [.7, Yo(Mo, Ko, .45)],
          [.78, Yo(Mo, Ko, .85)],
          [.9, {
            ...Mo,
            drop: .17
          }],
          [1, Mo]
        ], "catmull-rom-spline"),
        frostWraith: function(ww, dw, xw) {
          return gK(Wo, ww, dw, xw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, no],
          [.14, {
            ...no,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...no,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...no,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...no,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...no,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...no,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...no,
            rise: .16,
            tilt: -.04
          }],
          [1, no]
        ], "catmull-rom-spline"),
        tikiTerror: function(ww, dw, xw) {
          return gK(Ho, ww, dw, xw, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Vo],
          [.16, {
            ...Vo,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Vo],
          [.44, {
            ...Vo,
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
            ...Vo,
            drop: .1
          }],
          [1, Vo]
        ], "catmull-rom-spline")
      },
      No = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Po = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      yo = Object.fromEntries(Object.entries(Io).map((ww => {
        let [dw, xw] = ww;
        return [dw, (0, Do.c)((0, bo.b)(xw), dw)]
      })));

    function Eo(ww) {
      const dw = function(ww) {
        var dw;
        const xw = (0, mo.b)(ww).poseRig;
        return null !== (dw = Po[ww]) && void 0 !== dw ? dw : void 0 === xw ? null : No[xw]
      }(ww);
      return null === dw ? null : yo[dw]
    }

    function fo(ww) {
      return {
        "--difficulty-colour": ww
      }
    }
    const Jo = (0, fw.lazy)((() => (0, LK.c)(xw.e(294).then((() => xw(68364))), (ww => ww.MobPreview))));

    function po(ww) {
      var dw, xw, sw;
      let {
        picker: Kw,
        controller: ow
      } = ww;
      const {
        t: vw
      } = (0, MK.I)(), Ow = iK(), {
        page: Ww
      } = Kw;
      return (0, VK.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Ow,
        onKeyDown: ww => {
          "ArrowLeft" === ww.key ? (ww.preventDefault(), ww.stopPropagation(), ow.previous()) : "ArrowRight" === ww.key ? (ww.preventDefault(), ww.stopPropagation(), ow.next()) : UK(ww)
        },
        style: fo(Ww.colour),
        children: [(0, VK.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, VK.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Kw.dungeonName
          }), (0, VK.jsx)(TK.i, {
            padIgnore: !0,
            onClick: ow.dismiss
          })]
        }), (0, VK.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, VK.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, VK.jsx)(TK.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Kw.canPrevious,
              onClick: ow.previous,
              children: (0, VK.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, VK.jsx)(BK.b, {
                  name: "angle-up"
                })
              })
            }), (0, VK.jsxs)("div", {
              className: HK()("SkyblockBossPickerBoss", {
                Locked: !Ww.unlocked
              }),
              children: [null !== Ww.bossMobType && (0, VK.jsx)(fw.Suspense, {
                fallback: (0, VK.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, VK.jsx)(Jo, {
                  className: "SkyblockBossPickerModel",
                  mobType: Ww.bossMobType,
                  variation: Ww.bossMobVariation,
                  animation: null !== (dw = Eo(Ww.bossMobType)) && void 0 !== dw ? dw : void 0
                })
              }), null === Ww.bossMobType && (0, VK.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, VK.jsx)(TK.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Kw.canNext,
              onClick: ow.next,
              children: (0, VK.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, VK.jsx)(BK.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, VK.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, VK.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Ww.beaten && (0, VK.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Ww.label]
            }), (0, VK.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (xw = Ww.bossName) && void 0 !== xw ? xw : "???"
            }), (0, VK.jsxs)("span", {
              className: HK()("SkyblockBossPickerRecord", {
                Locked: null !== Ww.lockedHint
              }),
              children: [null !== Ww.lockedHintHighlight && (0, VK.jsxs)(VK.Fragment, {
                children: [Ww.lockedHintHighlight.before, (0, VK.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: fo(Ww.lockedHintHighlight.colour),
                  children: [null !== Ww.lockedHintHighlight.icon && (0, VK.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, VK.jsx)(YK.e, {
                      itemName: Ww.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Ww.lockedHintHighlight.name]
                }), Ww.lockedHintHighlight.after]
              }), null === Ww.lockedHintHighlight && (null !== (sw = Ww.lockedHint) && void 0 !== sw ? sw : Ww.summary)]
            })]
          }), (0, VK.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Kw.pages.map((ww => (0, VK.jsx)("span", {
              className: HK()("SkyblockBossPickerDot", {
                Current: ww.current,
                Locked: !ww.unlocked
              }),
              style: fo(ww.colour)
            }, ww.difficulty)))
          }), (0, VK.jsx)(TK.r, {
            className: "SkyblockBossPickerFight",
            disabled: !Ww.unlocked,
            onClick: ow.enter,
            children: vw("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function To(ww) {
      let {
        dungeon: dw,
        select: xw
      } = ww;
      return (0, VK.jsxs)(TK.f, {
        className: HK()("SkyblockDungeonCard", {
          Selected: dw.selected
        }),
        onClick: () => {
          xw(dw.id)
        },
        children: [(0, VK.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, VK.jsx)("strong", {
            children: dw.name
          }), (0, VK.jsx)("span", {
            children: dw.beatenSummary
          })]
        }), (0, VK.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: dw.difficulties.map((ww => (0, VK.jsxs)("span", {
            className: HK()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ww.beaten
            }),
            style: fo(ww.colour),
            title: ww.summary,
            children: [ww.beaten && (0, VK.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ww.label]
          }, ww.difficulty)))
        })]
      })
    }

    function Uo(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(xx, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)(),
        Kw = iK();
      return xw.enabled ? (0, VK.jsxs)(pK.d, {
        show: xw.open,
        close: dw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [xw.picker && (0, VK.jsx)(po, {
          picker: xw.picker,
          controller: dw
        }), !xw.picker && (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Kw,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: sw("skyblockGame:dungeons")
              }), (0, VK.jsx)("p", {
                children: sw("skyblockGame:dungeonsIntro")
              })]
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              onClick: dw.dismiss
            })]
          }), (0, VK.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, VK.jsx)("div", {
              className: "SkyblockDungeonList",
              children: xw.dungeons.map((ww => (0, VK.jsx)(To, {
                dungeon: ww,
                select: dw.select
              }, ww.id)))
            }), xw.detail && (0, VK.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, VK.jsx)("h3", {
                children: xw.detail.name
              }), (0, VK.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: xw.detail.difficulties.map((ww => (0, VK.jsxs)("li", {
                  className: HK()("SkyblockDungeonRecord", {
                    Beaten: ww.beaten
                  }),
                  children: [(0, VK.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: fo(ww.colour),
                    children: [ww.beaten && (0, VK.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ww.label]
                  }), (0, VK.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: ww.summary
                  })]
                }, ww.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function io(ww) {
      let {
        collection: dw,
        select: xw
      } = ww;
      return (0, VK.jsxs)(TK.f, {
        className: HK()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: dw.selected,
          Locked: dw.locked
        }),
        ariaPressed: dw.selected,
        onClick: () => {
          xw(dw.id)
        },
        children: [(0, VK.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, VK.jsx)(YK.e, {
            itemName: dw.icon,
            amount: 0
          })
        }), (0, VK.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, VK.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, VK.jsx)("strong", {
              children: dw.name
            }), (0, VK.jsx)("span", {
              children: dw.tier
            })]
          }), (0, VK.jsx)(aK, {
            percent: dw.percent,
            label: `${dw.name}: ${dw.progress}`
          }), (0, VK.jsx)("span", {
            className: "SkyblockSkillXp",
            children: dw.progress
          })]
        })]
      })
    }

    function ao(ww) {
      let {
        collection: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)();
      return (0, VK.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, VK.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, VK.jsx)(YK.e, {
            itemName: dw.icon,
            amount: 0
          })
        }), (0, VK.jsx)("h3", {
          children: dw.name
        }), (0, VK.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: dw.tier
        }), (0, VK.jsx)("p", {
          children: dw.locked ? xw("skyblockGame:collectionLocked") : dw.count
        }), null !== dw.nextReward && (0, VK.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, VK.jsx)("strong", {
            children: xw("skyblockGame:collectionNextReward")
          }), (0, VK.jsx)("span", {
            children: dw.nextReward
          })]
        }), (0, VK.jsx)(aK, {
          percent: dw.percent,
          label: dw.progress
        }), (0, VK.jsx)("p", {
          children: dw.progress
        })]
      })
    }

    function Ao(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(Px, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)(),
        Kw = iK();
      return xw.enabled ? (0, VK.jsx)(pK.d, {
        show: xw.open,
        close: dw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Kw,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: sw("skyblockGame:collections")
              }), (0, VK.jsxs)("p", {
                children: [sw("skyblockGame:collectionsIntro"), " ", xw.tiersUnlocked]
              })]
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              onClick: dw.dismiss
            })]
          }), (0, VK.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: xw.categories.map((ww => (0, VK.jsxs)(TK.f, {
              className: HK()("SkyblockCollectionCategory", {
                Selected: ww.selected
              }),
              ariaPressed: ww.selected,
              padTabSelected: ww.selected,
              onClick: () => {
                dw.selectCategory(ww.id)
              },
              children: [(0, VK.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, VK.jsx)(YK.e, {
                  itemName: ww.icon,
                  amount: 0
                })
              }), (0, VK.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, VK.jsx)("strong", {
                  children: ww.label
                }), (0, VK.jsx)("span", {
                  children: ww.tiers
                })]
              })]
            }, ww.id)))
          }), (0, VK.jsxs)("div", {
            className: "SkyblockSkillsBody",
            "data-pad-tab-panel": !0,
            children: [(0, VK.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: xw.collections.map((ww => (0, VK.jsx)(io, {
                collection: ww,
                select: dw.select
              }, ww.id)))
            }), xw.detail && (0, VK.jsx)(ao, {
              collection: xw.detail
            })]
          })]
        })
      }) : null
    }
    const jo = ["completed", "active", "available", "locked"],
      ho = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function qo(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(hx, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)(),
        Kw = iK();
      return xw.enabled ? (0, VK.jsx)(pK.d, {
        show: xw.open,
        close: dw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Kw,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: sw("skyblockDevQuests:title")
              }), (0, VK.jsx)("p", {
                children: sw("skyblockDevQuests:intro")
              })]
            }), (0, VK.jsx)(TK.i, {
              onClick: dw.dismiss
            })]
          }), (0, VK.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [jo.map((ww => (0, VK.jsx)("span", {
              className: HK()("SkyblockQuestGraphLegendState", ww),
              children: sw(`skyblockDevQuests:state_${ww}`)
            }, ww))), ho.map((ww => (0, VK.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, VK.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, VK.jsx)("line", {
                  className: HK()("SkyblockQuestGraphEdge", ww),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), sw(`skyblockDevQuests:edge_${ww}`)]
            }, ww)))]
          }), (0, VK.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, VK.jsxs)("div", {
              className: HK()("SkyblockQuestGraphCanvas", {
                Planning: xw.planning
              }),
              style: {
                width: xw.width,
                height: xw.height
              },
              children: [(0, VK.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: xw.width,
                height: xw.height,
                "aria-hidden": "true",
                children: [(0, VK.jsx)("defs", {
                  children: (0, VK.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, VK.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), xw.edges.map((ww => (0, VK.jsx)("path", {
                  className: HK()("SkyblockQuestGraphEdge", ww.kind, {
                    InPlan: ww.inPlan
                  }),
                  d: ww.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ww.key)))]
              }), xw.nodes.map((ww => (0, VK.jsxs)("button", {
                type: "button",
                className: HK()("SkyblockQuestGraphNode", ww.state, {
                  InPlan: ww.inPlan,
                  Hovered: ww.hovered
                }),
                style: {
                  left: ww.left,
                  top: ww.top,
                  width: 190,
                  height: 52
                },
                title: ww.id,
                onMouseEnter: () => {
                  dw.hover(ww.id)
                },
                onMouseLeave: () => {
                  dw.hover(null)
                },
                onFocus: () => {
                  dw.hover(ww.id)
                },
                onBlur: () => {
                  dw.hover(null)
                },
                onClick: () => {
                  dw.jump(ww.id)
                },
                children: [(0, VK.jsx)("strong", {
                  children: ww.name
                }), (0, VK.jsx)("span", {
                  children: ww.detail
                })]
              }, ww.id)))]
            })
          })]
        })
      }) : null
    }
    const uo = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      ro = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Xx}ms`,
        "--forge-duration": "2150ms"
      },
      ko = Array.from({
        length: 18
      }, ((ww, dw) => ({
        "--ember-left": `${(4+92*(.618034*dw%1)).toFixed(1)}%`,
        "--ember-size": 3 + dw % 3 * 2 + "px",
        "--ember-drift": 14 * (dw % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*dw%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*dw%8).toFixed(2)}s`
      })));

    function Qo(ww) {
      if (ww.style.removeProperty("--part-size"), null === ww.parentElement || "wrap" === getComputedStyle(ww.parentElement).flexWrap) return;
      const dw = [...ww.children],
        xw = getComputedStyle(ww),
        sw = parseFloat(xw.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Kw = (ww.clientHeight - parseFloat(xw.rowGap) * (dw.length - 1)) / dw.length,
        ow = dw.map((ww => {
          const dw = getComputedStyle(ww),
            xw = ww.querySelector("h3"),
            ow = ww.querySelector(".SkyblockForgeParts");
          if (null === xw || null === ow) return sw;
          const vw = Kw - parseFloat(dw.paddingTop) - parseFloat(dw.paddingBottom) - xw.offsetHeight - parseFloat(getComputedStyle(xw).marginBottom),
            Ow = parseFloat(getComputedStyle(ow).columnGap),
            Ww = ow.children.length;
          let Sw = 0;
          for (let sw = 1; sw <= Ww; sw++) {
            const ww = Math.ceil(Ww / sw);
            Sw = Math.max(Sw, Math.min((ow.clientWidth - Ow * (sw - 1)) / sw, (vw - Ow * (ww - 1)) / ww))
          }
          return Sw
        }));
      ww.style.setProperty("--part-size", `${Math.floor(Math.max(sw,Math.min(...ow)))}px`)
    }

    function Ro(ww) {
      var dw, xw, sw, Kw, ow;
      let {
        controller: vw
      } = ww;
      const Ow = (0, nK.j)(ss, vw.getSnapshot()),
        {
          t: Ww
        } = (0, MK.I)(),
        Sw = iK(),
        Cw = function() {
          const ww = (0, fw.useRef)(null),
            dw = (0, fw.useRef)(null);
          return (0, fw.useLayoutEffect)((() => {
            null !== ww.current && Qo(ww.current)
          })), (0, fw.useCallback)((xw => {
            var sw;
            null === (sw = dw.current) || void 0 === sw || sw.disconnect(), dw.current = null, ww.current = xw, null !== xw && (dw.current = new ResizeObserver((() => {
              Qo(xw)
            })), dw.current.observe(xw))
          }), [])
        }(),
        Hw = function(ww) {
          const dw = (0, fw.useRef)(null);
          return (0, fw.useLayoutEffect)((() => {
            const ww = dw.current;
            if (null !== ww) {
              ww.style.removeProperty("font-size");
              for (let dw = 1.7; dw > 1.1 && ww.scrollWidth > ww.clientWidth; dw -= .1) ww.style.fontSize = dw - .1 + "rem"
            }
          }), [ww]), (0, fw.useCallback)((ww => {
            dw.current = ww
          }), [])
        }(null === (dw = Ow.preview) || void 0 === dw ? void 0 : dw.name),
        mw = (0, fw.useRef)(null),
        Dw = (0, fw.useRef)({}),
        Yw = Ow.forging,
        tw = null !== (xw = null === Yw || void 0 === Yw ? void 0 : Yw.preview.tier) && void 0 !== xw ? xw : 0,
        Mw = null !== (sw = null === Yw || void 0 === Yw ? void 0 : Yw.preview.named) && void 0 !== sw && sw,
        nw = (0, fw.useMemo)((() => {
          return null === Yw ? null : {
            flames: (ww = tw, dw = Mw, Array.from({
              length: 26 + 6 * ww + (dw ? 20 : 0)
            }, ((ww, dw) => {
              const xw = dw < 6,
                sw = Math.random() * Math.PI * 2,
                Kw = xw ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                ow = Math.cos(sw) * Kw,
                vw = Math.sin(sw) * Kw - 2 - 3 * Math.random(),
                Ow = Math.random(),
                [Ww, Sw, Cw] = xw ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Ow < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Ow < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Ow < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Ww,
                "--x0": `${(.15*ow).toFixed(2)}rem`,
                "--y0": `${(.15*vw).toFixed(2)}rem`,
                "--x": `${ow.toFixed(2)}rem`,
                "--y": `${vw.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Sw.toFixed(2)}rem`,
                "--duration": `${Math.round(Cw)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: gx(tw, Mw)
          };
          var ww, dw
        }), [null === Yw || void 0 === Yw ? void 0 : Yw.id]);
      if (!Ow.enabled) return null;
      const Vw = Ow.preview,
        Iw = Ow.arriving,
        Nw = null !== Iw && !Iw.sameSword,
        Pw = null !== Vw && (0, VK.jsx)(YK.e, {
          itemName: Vw.baseSword,
          amount: 0,
          enchantmentTier: Vw.enchantmentTier
        });
      return (0, VK.jsx)(pK.d, {
        show: Ow.open,
        close: vw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Sw,
          onKeyDown: UK,
          children: [(0, VK.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: ko.map(((ww, dw) => (0, VK.jsx)("span", {
              style: ww
            }, dw)))
          }), (0, VK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Ww("skyblockGame:forgeTitle")
              }), (0, VK.jsx)("p", {
                children: Ww("skyblockGame:forgeIntro")
              })]
            }), (0, VK.jsx)(TK.i, {
              onClick: vw.dismiss
            })]
          }), (0, VK.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, VK.jsx)("div", {
              ref: Cw,
              className: HK()("SkyblockForgeSlots", {
                Locked: null !== Yw
              }),
              children: Ow.slots.map((ww => (0, VK.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, VK.jsx)("h3", {
                  children: ww.label
                }), (0, VK.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ww.parts.map((dw => (0, VK.jsx)("button", {
                    type: "button",
                    className: HK()("SkyblockForgePart", {
                      Selected: dw.selected,
                      Missing: dw.placeholder
                    }),
                    disabled: dw.placeholder,
                    title: dw.placeholder ? Ww("skyblockGame:forgePickParts") : dw.itemName,
                    "aria-pressed": dw.selected,
                    onClick: () => {
                      vw.select(ww.kind, dw.material)
                    },
                    children: (0, VK.jsx)(YK.e, {
                      itemName: dw.itemName,
                      amount: dw.owned
                    })
                  }, dw.material)))
                })]
              }, ww.kind)))
            }), (0, VK.jsxs)("div", {
              className: HK()("SkyblockForgeAnvil", {
                Named: null === Vw || void 0 === Vw ? void 0 : Vw.named
              }),
              style: {
                "--tier": null === Vw ? "transparent" : bw.fb[Vw.enchantmentTier]
              },
              children: [(0, VK.jsxs)("div", {
                className: HK()("SkyblockForgeAltar", {
                  Forging: null !== Yw
                }),
                style: null === Yw ? void 0 : ro,
                children: [(0, VK.jsxs)("div", {
                  className: HK()("SkyblockForgeMount", {
                    Arrive: null !== Iw
                  }),
                  children: [null === Vw && (0, VK.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, VK.jsx)(YK.e, {
                      itemName: Ow.unformedSword,
                      amount: 0
                    })
                  }), null !== Vw && (0, VK.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Vw && null === Yw && (0, VK.jsx)("div", {
                    ref: mw,
                    className: "SkyblockForgeFloat",
                    children: (0, VK.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Pw
                    })
                  }), null !== Vw && (0, VK.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Lx.map(((ww, dw) => (0, VK.jsx)("span", {
                      className: HK()({
                        Rune: "" !== ww.rune
                      }),
                      style: ww.style,
                      children: ww.rune
                    }, dw)))
                  }), null !== Yw && null !== nw && (0, VK.jsxs)(VK.Fragment, {
                    children: [(0, VK.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, VK.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: nw.flames.map(((ww, dw) => (0, VK.jsx)("span", {
                        style: ww
                      }, dw)))
                    }), (0, VK.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Dw.current,
                      children: (0, VK.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Pw
                      })
                    }), (0, VK.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, VK.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (tw >= 4 || Mw) && (0, VK.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, VK.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: nw.sparks.map(((ww, dw) => (0, VK.jsx)("span", {
                        style: ww
                      }, dw)))
                    }), (0, VK.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, VK.jsx)("p", {
                  className: HK()("SkyblockForgeStatus", null === (Kw = Ow.status) || void 0 === Kw ? void 0 : Kw.tone),
                  children: null === (ow = Ow.status) || void 0 === ow ? void 0 : ow.text
                })]
              }), null === Vw && (0, VK.jsx)("p", {
                className: HK()("SkyblockForgeName Waiting", {
                  ArriveText: Nw
                }),
                children: Ww(Ow.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Vw && (0, VK.jsx)("h3", {
                ref: Hw,
                className: HK()("SkyblockForgeName", {
                  ArriveText: Nw
                }),
                title: Vw.name,
                children: Vw.name
              }), (null === Vw || void 0 === Vw ? void 0 : Vw.named) && (0, VK.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Ww("skyblockGame:forgeSecret")
              }), (0, VK.jsxs)(TK.r, {
                className: "SkyblockForgeButton",
                disabled: !Ow.canForge,
                title: null === Vw ? void 0 : Ww("skyblockGame:forgeCoalOwned", {
                  owned: String(Ow.coalOwned)
                }),
                onClick: () => {
                  Dw.current = function(ww) {
                    const dw = null === ww ? "none" : getComputedStyle(ww).transform,
                      xw = new DOMMatrixReadOnly("none" === dw ? void 0 : dw);
                    return {
                      "--settle-y": `${xw.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(xw.b,xw.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(mw.current), xs(), vw.forge(!(0, rd.b)())
                },
                children: [Ww("skyblockGame:forgeButton"), null !== Vw && (0, VK.jsxs)("span", {
                  className: HK()("SkyblockForgeCost", {
                    Short: Vw.coalShort
                  }),
                  children: [(0, VK.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, VK.jsx)(YK.e, {
                      itemName: kx.c,
                      amount: 0
                    })
                  }), Vw.coalCost]
                })]
              })]
            }), (0, VK.jsxs)("div", {
              className: HK()("SkyblockForgeDetails", {
                Named: null === Vw || void 0 === Vw ? void 0 : Vw.named
              }),
              children: [(0, VK.jsx)("p", {
                className: HK()("SkyblockForgeLore", {
                  ArriveText: Nw
                }),
                title: null === Vw || void 0 === Vw ? void 0 : Vw.lore,
                children: null === Vw || void 0 === Vw ? void 0 : Vw.lore
              }), (0, VK.jsxs)("dl", {
                className: HK()("SkyblockForgeStats", {
                  ArriveText: Nw
                }),
                children: [null === Vw && uo.map((ww => (0, VK.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, VK.jsx)("dt", {
                    children: Ww(ww)
                  }), (0, VK.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ww))), null === Vw || void 0 === Vw ? void 0 : Vw.stats.map((ww => (0, VK.jsxs)("div", {
                  className: HK()("SkyblockForgeStat", {
                    Better: ww.better
                  }),
                  children: [(0, VK.jsx)("dt", {
                    children: ww.label
                  }), (0, VK.jsx)("dd", {
                    children: ww.value
                  })]
                }, ww.label)))]
              }), (0, VK.jsx)("ul", {
                className: HK()("SkyblockForgeEffects", {
                  ArriveText: Nw
                }),
                children: null === Vw || void 0 === Vw ? void 0 : Vw.effects.map((ww => (0, VK.jsx)("li", {
                  children: ww
                }, ww)))
              })]
            })]
          })]
        })
      })
    }
    var zo = xw(66112);

    function eo(ww) {
      let {
        itemName: dw,
        amount: xw,
        owned: sw
      } = ww;
      return (0, VK.jsxs)("span", {
        className: HK()("SmugglerPackPrice", {
          Short: xw > sw
        }),
        children: [(0, VK.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, VK.jsx)(YK.e, {
            itemName: dw,
            amount: 0
          })
        }), (0, VK.jsx)("span", {
          children: (0, cK.c)(xw)
        })]
      })
    }

    function Go(ww, dw) {
      return dw.justBought ? ww.justBought : dw.soldOut ? ww.soldOut : ww.buy
    }

    function Fo(ww) {
      let {
        keys: dw,
        deal: xw,
        pending: sw,
        boughtCount: Kw,
        onBuy: ow
      } = ww;
      const {
        t: vw
      } = (0, MK.I)(), Ow = function(ww) {
        return ww.prices.every((ww => {
          let {
            amount: dw,
            owned: xw
          } = ww;
          return dw <= xw
        }))
      }(xw);
      return (0, VK.jsxs)("div", {
        className: HK()("SmugglerPackPocket", {
          Bought: xw.justBought,
          Unaffordable: !Ow,
          SoldOut: xw.soldOut && !xw.justBought
        }),
        children: [(0, VK.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, VK.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, VK.jsx)(YK.e, {
            itemName: xw.itemName,
            amount: 0,
            enchantmentTier: xw.enchantmentTier
          }), xw.amount > 1 && (0, VK.jsx)("span", {
            className: "SmugglerPackAmount",
            children: vw(dw.amount, {
              amount: xw.amount
            })
          })]
        }), (0, VK.jsx)("h3", {
          children: xw.displayName
        }), (0, VK.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, VK.jsx)("div", {
            className: "SmugglerPackPrices",
            children: xw.prices.map((ww => (0, VK.jsx)(eo, {
              ...ww
            }, ww.itemName)))
          }), (0, VK.jsx)(TK.f, {
            className: "SmugglerPackBuy",
            disabled: xw.soldOut || !Ow || sw,
            onClick: () => {
              ow(xw.slot)
            },
            children: vw(Go(dw, xw))
          })]
        })]
      }, xw.justBought ? Kw : 0)
    }

    function Zo(ww) {
      let {
        keys: dw,
        open: xw,
        onDismiss: sw,
        wallet: Kw,
        deals: ow,
        rotatesAtMs: vw,
        status: Ow,
        pending: Ww,
        boughtCount: Sw,
        onBuy: Cw,
        panelRef: Hw,
        onKeyDown: bw
      } = ww;
      const {
        t: mw
      } = (0, MK.I)(), Dw = (0, zo.d)(dw, vw, xw);
      return (0, VK.jsx)(pK.d, {
        show: xw,
        close: sw,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Hw,
          onKeyDown: bw,
          children: [(0, VK.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, VK.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, VK.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "smugglerPackTitle",
                children: mw(dw.title)
              }), (0, VK.jsx)("p", {
                children: mw(dw.intro)
              })]
            }), (0, VK.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, VK.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Kw.map((ww => {
                  let {
                    itemName: dw,
                    amount: xw
                  } = ww;
                  return (0, VK.jsx)(eo, {
                    itemName: dw,
                    amount: xw,
                    owned: xw
                  }, dw)
                }))
              }), (0, VK.jsx)(TK.i, {
                onClick: sw
              })]
            })]
          }), (0, VK.jsx)("div", {
            className: "SmugglerPackPockets",
            children: ow.map((ww => (0, VK.jsx)(Fo, {
              keys: dw,
              deal: ww,
              pending: Ww,
              boughtCount: Sw,
              onBuy: Cw
            }, ww.slot)))
          }), (0, VK.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, VK.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Dw
            }), null !== Ow && (0, VK.jsx)("span", {
              className: HK()("SmugglerPackStatus", Ow.tone),
              children: Ow.text
            })]
          })]
        })
      })
    }
    const Xo = "Doom Rivet",
      Bo = "Doom Crest",
      Lo = {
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

    function go(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(vs, dw.getSnapshot()),
        sw = iK();
      return xw.enabled ? (0, VK.jsx)(Zo, {
        keys: Lo,
        open: xw.open,
        onDismiss: dw.dismiss,
        wallet: [{
          itemName: Xo,
          amount: xw.rivetsOwned
        }, {
          itemName: Bo,
          amount: xw.crestsOwned
        }],
        deals: xw.deals.map((ww => ({
          ...ww,
          prices: [{
            itemName: Xo,
            amount: ww.rivets,
            owned: xw.rivetsOwned
          }, {
            itemName: Bo,
            amount: ww.crests,
            owned: xw.crestsOwned
          }].filter((ww => {
            let {
              amount: dw
            } = ww;
            return dw > 0
          }))
        }))),
        rotatesAtMs: xw.rotatesAtMs,
        status: xw.status,
        pending: xw.pending,
        boughtCount: xw.boughtCount,
        onBuy: dw.buy,
        panelRef: sw,
        onKeyDown: UK
      }) : null
    }

    function wv(ww) {
      let {
        phase: dw,
        className: xw
      } = ww;
      return (0, VK.jsx)("span", {
        className: HK()("SkyblockMoon", `Moon-${dw}`, xw),
        "aria-hidden": "true"
      })
    }

    function dv(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(Ss, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)();
      return xw.enabled ? (0, VK.jsx)(mK.h, {
        placement: "statBars",
        children: (0, VK.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: HK()("SkyblockPassageChip", xw.open && "Open"),
          "aria-label": sw("skyblockGame:passageChipLabel", {
            phase: xw.phaseName
          }),
          title: sw("skyblockGame:passageChipLabel", {
            phase: xw.phaseName
          }),
          onMouseDown: ww => {
            ww.preventDefault()
          },
          onClick: dw.toggle,
          children: (0, VK.jsx)(wv, {
            phase: xw.phase
          }, xw.phase)
        })
      }) : null
    }

    function xv(ww) {
      let {
        fish: dw
      } = ww;
      return (0, VK.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, VK.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, VK.jsx)(YK.e, {
            itemName: dw.itemName,
            amount: 0
          })
        }), (0, VK.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, VK.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: dw.displayName
          }), (0, VK.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: dw.where
          })]
        })]
      })
    }

    function sv(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(Ss, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)(),
        Kw = iK();
      return xw.enabled ? (0, VK.jsx)(pK.d, {
        show: xw.open,
        close: dw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Kw,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, VK.jsx)(wv, {
              phase: xw.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: sw("skyblockGame:passageTitle")
              }), (0, VK.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: xw.phaseName
              })]
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              onClick: dw.dismiss
            })]
          }), (0, VK.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: sw("skyblockGame:passageIntro")
          }), (0, VK.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, VK.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, VK.jsx)("h3", {
                children: sw("skyblockGame:passageVisiting")
              }), (0, VK.jsx)("ul", {
                className: "SkyblockPassageList",
                children: xw.visitors.map((ww => (0, VK.jsx)(xv, {
                  fish: ww
                }, ww.itemName)))
              })]
            }), (0, VK.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== xw.resting && (0, VK.jsxs)(VK.Fragment, {
                children: [(0, VK.jsx)("h3", {
                  children: sw("skyblockGame:passageResting")
                }), (0, VK.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, VK.jsx)(xv, {
                    fish: xw.resting
                  })
                })]
              }), (0, VK.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, VK.jsx)(wv, {
                  phase: xw.nextPhase
                }), (0, VK.jsx)("span", {
                  children: xw.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Kv() {
      return (0, VK.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ww => (0, VK.jsx)("i", {
          style: {
            "--sparkle-index": ww
          }
        }, ww)))
      })
    }

    function ov(ww) {
      var dw;
      let {
        charm: xw,
        view: sw,
        controller: Kw
      } = ww;
      const {
        t: ow
      } = (0, MK.I)(), vw = sw.shop, Ow = (null === (dw = sw.sparkle) || void 0 === dw ? void 0 : dw.id) === xw.id;
      return (0, VK.jsxs)("li", {
        className: HK()("SkyblockLampLightCharm", xw.owned && "Owned", xw.socketed && "Socketed"),
        children: [Ow && (0, VK.jsx)(Kv, {}, sw.sparkle.count), (0, VK.jsx)("h4", {
          children: xw.name
        }), (0, VK.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: xw.effect
        }), (0, VK.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: xw.lines.map((ww => (0, VK.jsxs)("li", {
            className: HK()("SkyblockLampLightOddsLine", "better" === ww.tone ? "Better" : "worse" === ww.tone ? "Worse" : "Same"),
            children: [(0, VK.jsx)("span", {
              className: "Before",
              children: ww.before
            }), (0, VK.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, VK.jsx)("span", {
              className: "After",
              children: ww.after
            })]
          }, ww.label)))
        }), (0, VK.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: xw.owned ? xw.socketed ? (0, VK.jsxs)(VK.Fragment, {
            children: [(0, VK.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: ow("skyblockGame:lampLightSocketed")
            }), (0, VK.jsx)(TK.Y, {
              disabled: !sw.canCommand,
              ariaLabel: ow("skyblockGame:lampLightRemoveLabel", {
                charm: xw.name
              }),
              onClick: () => {
                Kw.socket(null)
              },
              children: ow("skyblockGame:lampLightRemove")
            })]
          }) : (0, VK.jsx)(TK.f, {
            disabled: !sw.canCommand || !vw.heldRod,
            ariaLabel: ow("skyblockGame:lampLightSocketLabel", {
              charm: xw.name
            }),
            onClick: () => {
              Kw.socket(xw.id)
            },
            children: ow("skyblockGame:lampLightSocket")
          }) : (0, VK.jsx)(TK.f, {
            disabled: !sw.canCommand || !xw.affordable,
            ariaLabel: ow("skyblockGame:lampLightBuyLabel", {
              item: xw.name,
              cost: xw.cost
            }),
            onClick: () => {
              Kw.buy(xw.id)
            },
            children: xw.cost
          })
        })]
      })
    }

    function vv(ww) {
      var dw;
      let {
        tint: xw,
        view: sw,
        controller: Kw
      } = ww;
      const {
        t: ow
      } = (0, MK.I)();
      return (0, VK.jsxs)("li", {
        className: HK()("SkyblockLampLightTint", xw.wearing && "Wearing"),
        style: {
          "--tint-colour": xw.colour
        },
        children: [(null === (dw = sw.sparkle) || void 0 === dw ? void 0 : dw.id) === xw.id && (0, VK.jsx)(Kv, {}, sw.sparkle.count), (0, VK.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, VK.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: xw.name
        }), xw.wearing ? (0, VK.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: ow("skyblockGame:lampLightWearing")
        }) : (0, VK.jsx)(TK.f, {
          disabled: !sw.canCommand || !xw.owned && !xw.affordable,
          ariaLabel: xw.owned ? ow("skyblockGame:lampLightWearLabel", {
            tint: xw.name
          }) : ow("skyblockGame:lampLightBuyLabel", {
            item: xw.name,
            cost: xw.cost
          }),
          onClick: () => {
            xw.owned ? Kw.wearTint(xw.id) : Kw.buy(xw.id)
          },
          children: xw.owned ? ow("skyblockGame:lampLightWear") : xw.cost
        })]
      })
    }

    function Ov(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(Ns, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)(),
        Kw = xw.shop;
      return (0, VK.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, VK.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, VK.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: xw.balance
          }), (0, VK.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": xw.releasing,
            className: HK()("SkyblockLampLightSwitch", xw.releasing && "On"),
            disabled: xw.releasing ? "ready" !== xw.status : !xw.canCommand,
            onClick: () => {
              dw.setRelease(!xw.releasing)
            },
            children: [(0, VK.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, VK.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), sw("skyblockGame:lampLightRelease")]
          }), (0, VK.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: sw("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== xw.notice && (0, VK.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: xw.notice
        }), null !== Kw && (0, VK.jsxs)(VK.Fragment, {
          children: [(0, VK.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, VK.jsx)("h3", {
              children: sw("skyblockGame:lampLightCharms")
            }), (0, VK.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Kw.oddsFor
            }), (0, VK.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ww => (0, VK.jsx)("button", {
                type: "button",
                "aria-pressed": xw.situation === ww,
                className: HK()("SkyblockLampLightSituation", xw.situation === ww && "Selected"),
                onClick: () => {
                  dw.setSituation(ww)
                },
                children: sw("open" === ww ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ww)))
            })]
          }), !Kw.heldRod && (0, VK.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: sw("skyblockGame:lampLightHoldRod")
          }), (0, VK.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Kw.charms.map((ww => (0, VK.jsx)(ov, {
              charm: ww,
              view: xw,
              controller: dw
            }, ww.id)))
          }), (0, VK.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, VK.jsx)("h3", {
              children: sw("skyblockGame:lampLightTints")
            })
          }), (0, VK.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, VK.jsxs)("li", {
              className: HK()("SkyblockLampLightTint", "Islands", Kw.wearingIslandColours && "Wearing"),
              children: [(0, VK.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, VK.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: sw("skyblockGame:lampLightIslandColours")
              }), Kw.wearingIslandColours ? (0, VK.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: sw("skyblockGame:lampLightWearing")
              }) : (0, VK.jsx)(TK.f, {
                disabled: !xw.canCommand,
                ariaLabel: sw("skyblockGame:lampLightWearLabel", {
                  tint: sw("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  dw.wearTint(null)
                },
                children: sw("skyblockGame:lampLightWear")
              })]
            }), Kw.tints.map((ww => (0, VK.jsx)(vv, {
              tint: ww,
              view: xw,
              controller: dw
            }, ww.id)))]
          })]
        })]
      })
    }

    function Wv(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(Ns, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)();
      return xw.releasing ? (0, VK.jsx)(mK.h, {
        children: (0, VK.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            dw.setRelease(!1)
          },
          children: [(0, VK.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, VK.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [sw("skyblockGame:lampLightReleasing"), " \xb7 ", xw.balance]
          }), (0, VK.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: sw("skyblockGame:lampLightKeepCatches")
          }), null !== xw.gained && (0, VK.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: xw.gained.text
          }, xw.gained.count)]
        })
      }) : null
    }

    function Sv(ww) {
      let {
        island: dw,
        view: xw,
        aim: sw
      } = ww;
      const {
        t: Kw
      } = (0, MK.I)(), ow = dw.featuredFish;
      return (0, VK.jsxs)("li", {
        className: HK()("SkyblockKeepersChairIsland", `Island-${dw.id}`, dw.favoured && "Aimed", !dw.relit && "Dark"),
        children: [(0, VK.jsx)("h3", {
          children: dw.name
        }), dw.relit && null !== ow ? (0, VK.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, VK.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Kw("skyblockGame:keepersChairTideNotice")
          }), (0, VK.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, VK.jsx)(YK.e, {
              itemName: ow.itemName,
              amount: 0
            })
          }), (0, VK.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: ow.displayName
          })]
        }) : (0, VK.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, VK.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Kw("skyblockGame:keepersChairDark")
          })
        }), dw.relit && (dw.favoured ? (0, VK.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Kw("skyblockGame:keepersChairAimed")
        }) : (0, VK.jsx)(TK.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !xw.canAim,
          ariaLabel: Kw("skyblockGame:keepersChairAimLabel", {
            island: dw.name
          }),
          onClick: () => {
            sw(dw.id)
          },
          children: Kw("skyblockGame:keepersChairAim")
        }))]
      }, dw.favoured ? xw.aimedCount : 0)
    }

    function Cv(ww) {
      let {
        controller: dw,
        lampLight: xw
      } = ww;
      const sw = (0, nK.j)(Ds, dw.getSnapshot()),
        Kw = (0, nK.j)(Ns, xw.getSnapshot()),
        [ow, vw] = (0, fw.useState)("lamp"),
        {
          t: Ow
        } = (0, MK.I)(),
        Ww = iK();
      if (!sw.enabled) return null;
      const Sw = "light" === ow && Kw.enabled;
      return (0, VK.jsx)(pK.d, {
        show: sw.open,
        close: dw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: HK()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Sw && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Ww,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Ow("skyblockGame:keepersChairTitle")
              }), (0, VK.jsx)("p", {
                children: Ow(Sw ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              ariaLabel: Ow("skyblockGame:keepersChairClose"),
              onClick: dw.dismiss
            })]
          }), Kw.enabled && (0, VK.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ww => (0, VK.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ww === Sw,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ww === Sw ? "true" : void 0,
              className: HK()("SkyblockKeepersChairTab", "light" === ww === Sw && "Selected"),
              onClick: () => {
                vw(ww)
              },
              children: [Ow("lamp" === ww ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ww && (0, VK.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Kw.balance
              })]
            }, ww)))
          }), (0, VK.jsx)("div", {
            className: "SkyblockKeepersChairTabPanel",
            "data-pad-tab-panel": !0,
            children: Sw ? (0, VK.jsx)(Ov, {
              controller: xw
            }) : (0, VK.jsx)(Hv, {
              view: sw,
              controller: dw
            })
          })]
        })
      })
    }

    function Hv(ww) {
      let {
        view: dw,
        controller: xw
      } = ww;
      const {
        t: sw
      } = (0, MK.I)();
      return (0, VK.jsxs)(VK.Fragment, {
        children: [(0, VK.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: dw.islands.map((ww => (0, VK.jsx)(Sv, {
            island: ww,
            view: dw,
            aim: xw.aim
          }, ww.id)))
        }), null !== dw.almanac && (0, VK.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, VK.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: sw("skyblockGame:passageTitle")
          }), (0, VK.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, VK.jsx)(wv, {
              phase: dw.almanac.phase
            }), dw.almanac.phaseName]
          }), (0, VK.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, VK.jsx)(wv, {
              phase: dw.almanac.nextPhase
            }), dw.almanac.next]
          })]
        }), (0, VK.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, VK.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: sw("skyblockGame:keepersChairFavour")
          }), dw.aimed && (0, VK.jsx)(TK.Y, {
            className: "SkyblockKeepersChairRest",
            disabled: !dw.canAim,
            onClick: () => {
              xw.aim(null)
            },
            children: sw("skyblockGame:keepersChairRest")
          })]
        }), null !== dw.status && (0, VK.jsx)("p", {
          className: HK()("SkyblockKeepersChairStatus", "refused" === dw.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: dw.status.text
        })]
      })
    }

    function bv(ww) {
      let {
        controller: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)(), sw = (0, nK.j)(ts, dw.getSnapshot());
      if (!sw.enabled) return null;
      const Kw = sw.freshCount > 0 ? xw("skyblockGame:reachLogOpenNews", {
        count: sw.freshCount
      }) : xw("skyblockGame:reachLogOpen");
      return (0, VK.jsx)(mK.h, {
        placement: "statBars",
        children: (0, VK.jsxs)("button", {
          type: "button",
          className: HK()("SkyblockReachLogButton", sw.freshCount > 0 && "HasNews", sw.pending && "Pending"),
          "aria-label": Kw,
          title: Kw,
          onClick: dw.ask,
          children: [sw.news && (0, VK.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${sw.newsToken}`), (0, VK.jsx)("span", {
            className: HK()("SkyblockReachLogIcon", sw.news && "Jump"),
            "aria-hidden": "true",
            children: (0, VK.jsx)(YK.e, {
              itemName: Ms,
              amount: 0
            })
          }, `icon:${sw.newsToken}`), sw.freshCount > 0 && (0, VK.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: sw.freshCount
          })]
        })
      })
    }

    function mv(ww) {
      let {
        gift: dw
      } = ww;
      return (0, VK.jsx)("li", {
        className: HK()("SkyblockRegularsGift", dw.given && "Given"),
        children: dw.text
      })
    }

    function Dv(ww) {
      let {
        regular: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)();
      return (0, VK.jsxs)("li", {
        className: HK()("SkyblockRegularsCard", dw.tagged ? "Tagged" : "Untagged", dw.resting && "Resting"),
        children: [(0, VK.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, VK.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: dw.fishName,
            children: (0, VK.jsx)(YK.e, {
              itemName: dw.itemName,
              amount: 0
            })
          }), (0, VK.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, VK.jsx)("h3", {
              children: dw.name
            }), (0, VK.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: dw.fishName
            })]
          })]
        }), (0, VK.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: dw.line
        }), (0, VK.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, VK.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: dw.size
          }), dw.tagged && (0, VK.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: dw.resting ? xw("skyblockGame:regularsResting") : dw.meetings
          })]
        }), (0, VK.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: dw.chance
        }), (0, VK.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: dw.gifts.map((ww => (0, VK.jsx)(mv, {
            gift: ww
          }, ww.text)))
        }), dw.history.length > 0 && (0, VK.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: dw.history.map(((ww, dw) => (0, VK.jsx)("li", {
            children: ww
          }, dw)))
        })]
      })
    }

    function Yv(ww) {
      let {
        controller: dw,
        island: xw
      } = ww;
      const {
        t: sw
      } = (0, MK.I)(), Kw = (0, nK.j)(zs, dw.getSnapshot()), ow = Kw.islands.find((ww => ww.id === xw));
      if (!Kw.enabled || void 0 === ow) return null;
      const vw = sw("skyblockGame:regularsOpen");
      return (0, VK.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": vw,
        title: vw,
        onClick: () => {
          dw.openIsland(xw)
        },
        children: [(0, VK.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: sw("skyblockGame:regularsTitle")
        }), ow.regulars.map((ww => (0, VK.jsx)("span", {
          className: HK()("SkyblockRegularsStripIcon", ww.tagged && "Tagged"),
          title: ww.name,
          children: (0, VK.jsx)(YK.e, {
            itemName: ww.itemName,
            amount: 0
          })
        }, ww.id)))]
      })
    }

    function tv(ww) {
      var dw;
      let {
        controller: xw
      } = ww;
      const sw = (0, nK.j)(zs, xw.getSnapshot()),
        {
          t: Kw
        } = (0, MK.I)(),
        ow = iK();
      if (!sw.enabled) return null;
      const vw = null !== (dw = sw.islands.find((ww => ww.id === sw.selected))) && void 0 !== dw ? dw : null;
      return (0, VK.jsx)(pK.d, {
        show: sw.open,
        close: xw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: ow,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Kw("skyblockGame:regularsTitle")
              }), (0, VK.jsx)("p", {
                children: Kw("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              onClick: xw.dismiss
            })]
          }), (0, VK.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: sw.islands.map((ww => {
              const dw = ww.id === sw.selected;
              return (0, VK.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": dw,
                "data-pad-tab": !0,
                "data-pad-selected": dw ? "true" : void 0,
                className: HK()("SkyblockReachLogTab", `Island-${ww.id}`, dw && "Selected", ww.charm.given && "GoldPage"),
                onClick: () => {
                  xw.selectIsland(ww.id)
                },
                children: (0, VK.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ww.name
                })
              }, ww.id)
            }))
          }), (0, VK.jsxs)("div", {
            className: HK()("SkyblockRegularsPage", null !== vw && `Island-${vw.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [(0, VK.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Kw("skyblockGame:regularsHow")
            }), null !== vw && (0, VK.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: vw.regulars.map((ww => (0, VK.jsx)(Dv, {
                regular: ww
              }, ww.id)))
            })]
          }), null !== vw && (0, VK.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, VK.jsx)("span", {
              className: HK()("SkyblockRegularsCharm", vw.charm.given && "Given"),
              children: vw.charm.text
            })
          })]
        })
      })
    }
    const cv = [{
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
      Mv = Array.from({
        length: 6
      }, ((ww, dw) => ({
        "--x": `${(88*(.618034*dw%1)).toFixed(1)}%`,
        "--y": `${(10+37*dw%70).toFixed(1)}%`,
        "--size": 7 + dw % 3 * 3 + "rem",
        "--drift-x": 3 * (dw % 3 - 1) + "rem",
        "--drift-y": 2 * (dw % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + dw % 4 * 3 + "s",
        "--delay": 2.5 * -dw + "s"
      }))),
      nv = Array.from({
        length: 14
      }, ((ww, dw) => ({
        "--left": `${(3+94*((.618034*dw+.3)%1)).toFixed(1)}%`,
        "--size": 4 + dw % 4 * 2 + "px",
        "--sway": dw % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*dw%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*dw%12).toFixed(2)}s`
      }))),
      Vv = (0, fw.memo)((function(ww) {
        let {
          island: dw
        } = ww;
        return (0, VK.jsxs)("div", {
          className: HK()("SkyblockReachLogDepths", null !== dw && `Island-${dw}`),
          "aria-hidden": "true",
          children: [cv.map(((ww, dw) => (0, VK.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ww
          }, `shaft${dw}`))), Mv.map(((ww, dw) => (0, VK.jsx)("span", {
            className: HK()("SkyblockReachLogMote", dw % 2 === 1 && "Violet"),
            style: ww
          }, `mote${dw}`))), nv.map(((ww, dw) => (0, VK.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ww
          }, `bubble${dw}`)))]
        })
      })),
      Iv = 100;

    function Nv(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)();
      if (null === dw || 0 === dw.total) return null;
      const sw = Iv * dw.aspect,
        Kw = xw("skyblockGame:hiddenWatersCount", {
          found: dw.found,
          total: dw.total
        });
      return (0, VK.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${xw("skyblockGame:hiddenWatersTitle")}: ${Kw}`,
        children: [(0, VK.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${sw}`,
          "aria-hidden": "true",
          children: [dw.islands.map(((ww, dw) => (0, VK.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ww.left + ww.width / 2) * Iv,
            cy: (ww.top + ww.height / 2) * sw,
            rx: ww.width / 2 * Iv,
            ry: ww.height / 2 * sw
          }, dw))), dw.pins.map(((ww, dw) => (0, VK.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ww.left * Iv,
            cy: ww.top * sw,
            r: 13
          }, dw)))]
        }), (0, VK.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, VK.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: xw("skyblockGame:hiddenWatersTitle")
          }), (0, VK.jsx)("span", {
            className: dw.found === dw.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Kw
          })]
        })]
      })
    }

    function Pv(ww) {
      let {
        view: dw,
        island: xw
      } = ww;
      const {
        t: sw
      } = (0, MK.I)(), Kw = null === dw || void 0 === dw ? void 0 : dw.glimpses.get(xw);
      return void 0 === Kw || 0 === Kw.length ? null : (0, VK.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, VK.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: sw("skyblockGame:hiddenWatersGlimpsed")
        }), (0, VK.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Kw.map((ww => (0, VK.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, VK.jsx)(YK.e, {
              itemName: ww,
              amount: 0
            })
          }, ww)))
        })]
      })
    }
    const yv = ["Bronze", "Silver", "Gold"],
      Ev = [{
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
      fv = Ev.slice(0, 2);

    function Jv(ww) {
      return ww ? Ev : fv
    }

    function pv(ww) {
      let {
        fish: dw,
        letGoShown: xw
      } = ww;
      const {
        t: sw
      } = (0, MK.I)();
      return (0, VK.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [yv.map(((ww, xw) => {
          const Kw = xw < dw.marks;
          return (0, VK.jsx)("span", {
            className: HK()("SkyblockReachLogPip", ww, Kw && "Earned", Kw && dw.fresh && xw === dw.marks - 1 && "Newest"),
            title: sw(cs[xw])
          }, ww)
        })), (0, VK.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Jv(xw).map(((ww, xw) => (0, VK.jsx)("span", {
          className: HK()("SkyblockReachLogRibbon", ww.className, !0 === dw.ribbons[xw] && "Earned"),
          title: sw(ww.titleKey)
        }, ww.className)))]
      })
    }

    function Tv(ww) {
      let {
        letGoShown: dw,
        haloShown: xw
      } = ww;
      const {
        t: sw
      } = (0, MK.I)();
      return (0, VK.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, VK.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: sw("skyblockGame:reachLogMarks"),
          children: [(0, VK.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), sw("skyblockGame:reachLogLegendMarks")]
        }), Jv(dw).map((ww => (0, VK.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: sw(ww.titleKey),
          children: [(0, VK.jsx)("span", {
            className: HK()("SkyblockReachLogRibbon", ww.className, "Earned")
          }), sw(ww.legendKey)]
        }, ww.className))), (0, VK.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: sw("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, VK.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), sw("skyblockGame:reachLogLegendGlimmer")]
        }), xw && (0, VK.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: sw("skyblockGame:reachLogHaloTitle"),
          children: [(0, VK.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), sw("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Uv(ww) {
      let {
        returner: dw
      } = ww;
      return (0, VK.jsxs)("div", {
        className: HK()("SkyblockReachLogReturner", dw.back && "Back"),
        children: [(0, VK.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, VK.jsx)(YK.e, {
            itemName: dw.itemName,
            amount: 0
          })
        }), (0, VK.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: dw.line
        })]
      })
    }

    function iv(ww) {
      let {
        fish: dw,
        letGoShown: xw
      } = ww;
      const {
        t: sw
      } = (0, MK.I)();
      return (0, VK.jsxs)("li", {
        className: HK()("SkyblockReachLogCard", dw.caught ? "Caught" : "Unknown", dw.marks >= 3 && "GoldCard", dw.fresh && "Fresh", dw.visitor && "Visitor"),
        children: [dw.visitor && (0, VK.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: sw("skyblockGame:reachLogVisitor")
        }), dw.fresh && Array.from({
          length: 4
        }, ((ww, dw) => (0, VK.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, dw))), (0, VK.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [dw.halo && (0, VK.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: sw("skyblockGame:reachLogHaloTitle")
          }), (0, VK.jsx)(YK.e, {
            itemName: dw.itemName,
            amount: 0
          }), dw.glimmer && (0, VK.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: sw("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, VK.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: dw.name
        }), (0, VK.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: dw.chance
        }), (0, VK.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: dw.best
        }), (0, VK.jsx)(pv, {
          fish: dw,
          letGoShown: xw
        })]
      })
    }

    function av(ww) {
      let {
        page: dw,
        letGoShown: xw,
        hiddenWaters: sw
      } = ww;
      const {
        t: Kw
      } = (0, MK.I)();
      return dw.awake ? (0, VK.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: dw.fish.map((ww => (0, VK.jsx)(iv, {
          fish: ww,
          letGoShown: xw
        }, ww.itemName)))
      }) : (0, VK.jsxs)(VK.Fragment, {
        children: [(0, VK.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Kw("skyblockGame:reachLogAsleep")
        }), (0, VK.jsx)(Pv, {
          view: sw,
          island: dw.id
        })]
      })
    }

    function Av(ww) {
      var dw, xw;
      let {
        controller: sw,
        regulars: Kw,
        hiddenWaters: ow
      } = ww;
      const vw = (0, nK.j)(ts, sw.getSnapshot()),
        Ow = function(ww) {
          return (0, nK.j)(Xs, ww.getSnapshot())
        }(ow),
        Ww = (0, nK.j)(zs, Kw.getSnapshot()),
        {
          t: Sw
        } = (0, MK.I)(),
        Cw = iK();
      if (!vw.enabled) return null;
      const Hw = null !== (dw = vw.pages.find((ww => ww.id === vw.selected))) && void 0 !== dw ? dw : null;
      return (0, VK.jsx)(pK.d, {
        show: vw.open,
        close: sw.dismiss,
        togglePointerLock: !1,
        className: HK()("SkyblockSkillsOverlay", Ww.open && "SkyblockReachLogUnderLedger"),
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Cw,
          onKeyDown: UK,
          children: [(0, VK.jsx)(Vv, {
            island: null !== (xw = null === Hw || void 0 === Hw ? void 0 : Hw.id) && void 0 !== xw ? xw : null
          }), (0, VK.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Sw("skyblockGame:reachLogTitle")
              }), (0, VK.jsx)("p", {
                children: Sw("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, VK.jsx)(Nv, {
              view: Ow
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              onClick: sw.dismiss
            })]
          }), (0, VK.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: vw.pages.map((ww => {
              const dw = ww.id === vw.selected,
                xw = ww.fish.some((ww => ww.fresh));
              return (0, VK.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": dw,
                "data-pad-tab": !0,
                "data-pad-selected": dw ? "true" : void 0,
                className: HK()("SkyblockReachLogTab", `Island-${ww.id}`, dw && "Selected", !ww.awake && "Asleep", ww.gold && "GoldPage", xw && "HasNews"),
                onClick: () => {
                  sw.selectPage(ww.id)
                },
                children: [(0, VK.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ww.name
                }), ww.awake && (0, VK.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Sw("skyblockGame:reachLogCaughtCount", {
                    caught: ww.caught,
                    total: ww.total
                  })
                })]
              }, ww.id)
            }))
          }), (0, VK.jsxs)("div", {
            className: HK()("SkyblockReachLogPage", null !== Hw && `Island-${Hw.id}`),
            role: "tabpanel",
            "data-pad-tab-panel": !0,
            children: [null !== Hw && (0, VK.jsx)(av, {
              page: Hw,
              letGoShown: vw.letGoShown,
              hiddenWaters: Ow
            }), !0 === (null === Hw || void 0 === Hw ? void 0 : Hw.awake) && null !== Hw.returner && (0, VK.jsx)(Uv, {
              returner: Hw.returner
            }), !0 === (null === Hw || void 0 === Hw ? void 0 : Hw.awake) && (0, VK.jsx)(Yv, {
              controller: Kw,
              island: Hw.id
            })]
          }), (0, VK.jsx)("footer", {
            className: HK()("SkyblockReachLogFooter", null !== Hw && `Island-${Hw.id}`, !0 === (null === Hw || void 0 === Hw ? void 0 : Hw.gold) && "GoldPage"),
            children: !0 === (null === Hw || void 0 === Hw ? void 0 : Hw.gold) ? (0, VK.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Sw("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, VK.jsxs)(VK.Fragment, {
              children: [(0, VK.jsx)(Tv, {
                letGoShown: vw.letGoShown,
                haloShown: !0 === (null === Hw || void 0 === Hw ? void 0 : Hw.fish.some((ww => ww.halo)))
              }), (0, VK.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Sw("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var jv = xw(8565);

    function hv(ww) {
      let {
        conversation: dw,
        completedLabel: xw
      } = ww;
      return (0, VK.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, VK.jsxs)("header", {
          children: [(0, VK.jsx)("h3", {
            children: dw.questName
          }), dw.completed && (0, VK.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: xw
          })]
        }), dw.lines.map((ww => (0, VK.jsx)(jv.d, {
          display: ww.display
        }, ww.key)))]
      })
    }

    function qv(ww) {
      let {
        controller: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)(), sw = (0, nK.j)(Ls, dw.getSnapshot()), Kw = iK();
      if (!sw.enabled) return null;
      const ow = !sw.loading && 0 === sw.conversations.length;
      return (0, VK.jsx)(pK.d, {
        show: sw.open,
        close: dw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Kw,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: xw("skyblockDialogue:title")
              }), (0, VK.jsx)("p", {
                children: xw("skyblockDialogue:intro")
              })]
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              onClick: dw.dismiss
            })]
          }), (0, VK.jsxs)("div", {
            className: HK()("SkyblockDialogueBody", {
              SingleColumn: null !== sw.questFocus || 0 === sw.characters.length
            }),
            children: [null === sw.questFocus && sw.characters.length > 0 && (0, VK.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: sw.characters.map((ww => (0, VK.jsx)(TK.f, {
                className: HK()("SkyblockDialogueCharacter", {
                  Selected: ww.selected
                }),
                onClick: () => {
                  dw.selectCharacter(ww.id)
                },
                children: (0, VK.jsx)(tK.c, {
                  text: ww.styling
                })
              }, ww.id)))
            }), (0, VK.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== sw.questFocus && (0, VK.jsx)(TK.f, {
                className: "SkyblockDialogueBack",
                onClick: dw.showCharacters,
                children: xw("skyblockDialogue:allCharacters")
              }), sw.loading && (0, VK.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: xw("skyblockDialogue:loading")
              }), ow && (0, VK.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: xw(null === sw.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), sw.conversations.map((ww => (0, VK.jsx)(hv, {
                conversation: ww,
                completedLabel: sw.completedLabel
              }, ww.questId)))]
            })]
          })]
        })
      })
    }

    function uv(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(sK, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)(),
        Kw = iK();
      return xw.enabled ? (0, VK.jsx)(pK.d, {
        show: xw.open,
        close: dw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Kw,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: sw("skyblockGame:autographBook")
              }), (0, VK.jsx)("p", {
                children: sw("skyblockGame:autographBookIntro")
              })]
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              onClick: dw.dismiss
            })]
          }), (0, VK.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, VK.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, VK.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, VK.jsx)("strong", {
                  children: xw.total
                }), (0, VK.jsx)("span", {
                  children: sw("skyblockGame:autographTotal")
                })]
              }), (0, VK.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, VK.jsx)("strong", {
                  children: xw.rankTotal
                }), (0, VK.jsx)("span", {
                  children: sw("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === xw.entries.length ? (0, VK.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: sw("skyblockGame:autographBookEmpty")
            }) : (0, VK.jsx)("ul", {
              className: "SkyblockAutographList",
              children: xw.entries.map((ww => (0, VK.jsxs)("li", {
                className: HK()("SkyblockAutograph", {
                  Ranked: null !== ww.rank
                }),
                style: null === ww.rank ? void 0 : {
                  color: ww.rank.colour
                },
                children: [null !== ww.rank && (0, VK.jsx)(BK.b, {
                  className: "SkyblockAutographRankIcon",
                  name: ww.rank.icon,
                  kit: (0, BK.d)(ww.rank.icon)
                }), (0, VK.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, VK.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ww.name
                  }), (0, VK.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ww.rank && (0, VK.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ww.rank.label
                    }), (0, VK.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: ww.signedOn
                    })]
                  })]
                })]
              }, ww.key)))
            })]
          })]
        })
      }) : null
    }
    const rv = (0, fw.memo)((function(ww) {
        let {
          controller: dw
        } = ww;
        return (0, VK.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: dw.display.mountWaypoint,
          children: [(0, VK.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, VK.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, VK.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, VK.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, VK.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, VK.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      lv = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function kv(ww) {
      return "next" === ww.phase ? "\u2192" : lv[ww.kind]
    }
    const Qv = (0, fw.memo)((function(ww) {
      let {
        controller: dw,
        display: xw
      } = ww;
      const sw = (0, nK.j)(gd, dw.getNotificationSnapshot()),
        [Kw, ow] = (0, fw.useState)(!1);
      return (0, nK.h)("qteStateUpdated", (ww => {
        ow(ww.isActive)
      })), (0, VK.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Kw ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [sw && (0, VK.jsxs)("div", {
          className: `SkyblockQuestNotification ${sw.kind} ${sw.phase}`,
          style: {
            "--quest-notification-duration": `${sw.durationMs}ms`,
            ...sw.accent && {
              "--quest-notification-accent": sw.accent
            }
          },
          children: [(0, VK.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (sw.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, VK.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: kv(sw)
            }), sw.iconItem && (0, VK.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, VK.jsx)(YK.e, {
                itemName: sw.iconItem,
                amount: 0
              })
            })]
          }), (0, VK.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, VK.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: sw.title
            }), (0, VK.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, VK.jsx)(RK.b, {
                text: sw.name
              })
            }), sw.description && (0, VK.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, VK.jsx)(RK.b, {
                text: sw.description
              })
            }), sw.reward && (0, VK.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, VK.jsx)(RK.b, {
                text: sw.reward
              })
            })]
          })]
        }, sw.token), (null === sw || void 0 === sw ? void 0 : sw.waypointNameKey) && (0, VK.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": sw.waypointNameKey,
          "data-notification-token": sw.token,
          ref: xw.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${sw.token}`)]
      })
    }));

    function Rv(ww) {
      const dw = parseInt(ww.replace("#", ""), 16);
      return `${dw>>16&255}, ${dw>>8&255}, ${255&dw}`
    }
    const zv = (0, fw.memo)((function(ww) {
      let {
        controller: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)(), sw = (0, nK.j)(Ex, dw.getSnapshot());
      if (!sw) return null;
      const Kw = "arrival" === sw.phase;
      return (0, VK.jsxs)("div", {
        className: HK()("SkyblockPortalTransit", {
          Departure: !Kw,
          Arrival: Kw
        }),
        style: {
          "--portal-rgb": Rv(sw.colour),
          "--portal-duration": `${sw.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, VK.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, VK.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            dw.finishArrival(sw.token)
          }
        }), (0, VK.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, VK.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Kw && (0, VK.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: xw("skyblockGame:portalTransitHeading")
          }), (0, VK.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: xw(sw.zoneNameKey)
          })]
        })]
      }, sw.token)
    }));

    function ev() {
      const ww = document.querySelector(".SkyblockHudCoins"),
        dw = null === ww || void 0 === ww ? void 0 : ww.getBoundingClientRect();
      return dw && dw.width > 0 ? {
        x: dw.left + Math.min(dw.width, 24) / 2,
        y: dw.top + dw.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Gv(ww) {
      return {
        x: ww.left + ww.width / 2,
        y: ww.top + ww.height / 2
      }
    }

    function Fv() {
      var ww;
      const dw = null === (ww = document.querySelector(".HotBar")) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
      return dw && dw.width > 0 ? Gv(dw) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Zv(ww) {
      let {
        items: dw,
        origins: xw,
        target: sw
      } = ww;
      return (0, VK.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: dw.map(((ww, dw) => {
          const Kw = xw[dw];
          return (0, VK.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Kw.x}px`,
              top: `${Kw.y}px`,
              "--item-dx": sw.x - Kw.x + "px",
              "--item-dy": sw.y - Kw.y + "px",
              "--item-delay": 2e3 + 160 * dw + "ms",
              "--item-flight": "700ms"
            },
            children: (0, VK.jsx)(YK.e, {
              itemName: ww.dailyRewardItemName,
              amount: 0
            })
          }, ww.dailyRewardItemName)
        }))
      })
    }

    function Xv(ww, dw) {
      const xw = -Math.PI / 2 + 1.25 * (ww / (dw - 1) * 2 - 1),
        sw = 70 + ww % 3 * 22;
      return {
        x: Math.cos(xw) * sw,
        y: Math.sin(xw) * sw * .7
      }
    }

    function Bv(ww) {
      let {
        origin: dw,
        target: xw,
        count: sw
      } = ww;
      const Kw = [];
      for (let ow = 0; ow < sw; ow++) {
        const ww = Xv(ow, sw);
        Kw.push((0, VK.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${dw.x}px`,
            top: `${dw.y}px`,
            "--coin-bx": `${ww.x}px`,
            "--coin-by": `${ww.y}px`,
            "--coin-dx": xw.x - dw.x + "px",
            "--coin-dy": xw.y - dw.y + "px",
            "--coin-delay": `${ix(ow,sw)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, VK.jsx)(YK.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, ow))
      }
      return (0, VK.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Kw
      })
    }

    function Lv(ww) {
      let {
        day: dw
      } = ww;
      const xw = Jw[dw - 1];
      return (0, VK.jsxs)(VK.Fragment, {
        children: [(0, VK.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, VK.jsx)(YK.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, cK.c)(xw.dailyRewardCoins)]
        }), xw.dailyRewardItems.map((ww => (0, VK.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, VK.jsx)(YK.e, {
            itemName: ww.dailyRewardItemName,
            amount: 0
          }), "\xd7", ww.dailyRewardItemAmount]
        }, ww.dailyRewardItemName)))]
      })
    }

    function gv(ww) {
      let {
        day: dw
      } = ww;
      const xw = Tw(dw);
      return (0, VK.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Jw.map(((ww, sw) => {
          const Kw = sw + 1;
          return (0, VK.jsxs)("li", {
            className: HK()("SkyblockDailyRewardTile", {
              Claimed: Kw < dw && Kw !== xw,
              Today: Kw === dw,
              Tomorrow: Kw === xw,
              Jackpot: Kw === pw
            }),
            children: [(0, VK.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Kw
            }), (0, VK.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, VK.jsx)(YK.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, cK.c)(ww.dailyRewardCoins)]
            }), ww.dailyRewardItems.map((ww => (0, VK.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, VK.jsx)(YK.e, {
                itemName: ww.dailyRewardItemName,
                amount: 0
              }), "\xd7", ww.dailyRewardItemAmount]
            }, ww.dailyRewardItemName)))]
          }, Kw)
        }))
      })
    }

    function wO(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)(), sw = (0, fw.useRef)(null), Kw = (0, fw.useRef)(null), [ow, vw] = (0, fw.useState)(null);
      (0, fw.useLayoutEffect)((() => {
        var ww;
        const dw = null === (ww = sw.current) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
        if (dw) {
          var xw, ow;
          const ww = Array.from(null !== (xw = null === (ow = Kw.current) || void 0 === ow ? void 0 : ow.children) && void 0 !== xw ? xw : [], (ww => Gv(ww.getBoundingClientRect())));
          vw({
            origin: Gv(dw),
            target: ev(),
            itemOrigins: ww,
            itemTarget: Fv()
          })
        }
      }), []);
      const Ow = Tw(dw.day),
        Ww = function(ww, dw) {
          const [xw, sw] = (0, fw.useState)((() => (0, rd.b)() ? ww : 0));
          return (0, fw.useEffect)((() => {
            if ((0, rd.b)()) return;
            const xw = performance.now();
            let Kw = 0;
            const ow = vw => {
              const Ow = Math.min(Math.max((vw - xw) / dw, 0), 1);
              sw(Math.round(ww * (1 - (1 - Ow) ** 3))), Ow < 1 && (Kw = requestAnimationFrame(ow))
            };
            return Kw = requestAnimationFrame(ow), () => {
              cancelAnimationFrame(Kw)
            }
          }), [ww, dw]), xw
        }(dw.coins, 450);
      return (0, VK.jsxs)("div", {
        className: HK()("SkyblockDailyReward", {
          Jackpot: dw.day === pw
        }),
        style: {
          "--daily-duration": `${dw.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, VK.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, VK.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, VK.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, VK.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: xw("skyblockGame:dailyRewardTitle")
            }), (0, VK.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: xw("skyblockGame:dailyRewardDay", {
                day: String(dw.day)
              })
            })]
          }), (0, VK.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: sw,
            children: [(0, VK.jsx)(YK.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, VK.jsxs)("span", {
              children: ["+", (0, cK.c)(Ww)]
            })]
          }), dw.items.length > 0 && (0, VK.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Kw,
            children: dw.items.map((ww => (0, VK.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, VK.jsx)(YK.e, {
                itemName: ww.dailyRewardItemName,
                amount: 0
              }), "\xd7", ww.dailyRewardItemAmount]
            }, ww.dailyRewardItemName)))
          }), (0, VK.jsx)(gv, {
            day: dw.day
          }), (0, VK.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [xw("skyblockGame:dailyRewardComeBack"), (0, VK.jsx)(Lv, {
              day: Ow
            })]
          })]
        }), null !== ow && (0, VK.jsx)(Bv, {
          origin: ow.origin,
          target: ow.target,
          count: dw.flyingCoins
        }), null !== ow && ow.itemOrigins.length === dw.items.length && (0, VK.jsx)(Zv, {
          items: dw.items,
          origins: ow.itemOrigins,
          target: ow.itemTarget
        })]
      })
    }
    const dO = (0, fw.memo)((function(ww) {
        let {
          controller: dw
        } = ww;
        const xw = (0, nK.j)(px, dw.getSnapshot());
        return xw ? (0, VK.jsx)(wO, {
          view: xw
        }, xw.token) : null
      })),
      xO = "Gold Coin";

    function sO(ww) {
      return 650 + 220 * ww
    }

    function KO(ww) {
      return {
        "--letter-delay": `${sO(ww)}ms`,
        "--letter-land": `${sO(ww)+300}ms`
      }
    }

    function oO(ww) {
      let {
        letterCount: dw
      } = ww;
      return (0, VK.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, VK.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, VK.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, VK.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: dw
        }, ((ww, dw) => (0, VK.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: KO(dw),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, dw)))]
      })
    }

    function vO(ww) {
      var dw, xw, sw;
      let {
        letter: Kw,
        index: ow
      } = ww;
      const {
        t: vw
      } = (0, MK.I)(), Ow = null !== (dw = null === (xw = Kw.items[0]) || void 0 === xw ? void 0 : xw.itemName) && void 0 !== dw ? dw : xO;
      return (0, VK.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: KO(ow),
        children: [(0, VK.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, VK.jsx)(YK.e, {
            itemName: Ow,
            amount: 0
          })
        }), (0, VK.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: vw(Kw.reasonKey, null !== (sw = Kw.reasonParams) && void 0 !== sw ? sw : void 0)
        }), (0, VK.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Kw.coins > 0 && (0, VK.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, VK.jsx)(YK.e, {
              itemName: xO,
              amount: 0
            }), "+", (0, cK.c)(Kw.coins)]
          }), Kw.items.map(((ww, dw) => (0, VK.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, VK.jsx)(YK.e, {
              itemName: ww.itemName,
              amount: 0
            }), ww.label, " \xd7", ww.amount]
          }, dw)))]
        })]
      })
    }

    function OO(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)();
      return (0, VK.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${dw.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${sO(dw.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, VK.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, VK.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, VK.jsx)(oO, {
              letterCount: dw.letters.length
            }), (0, VK.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: xw("skyblockGame:mailboxTitle")
            })]
          }), (0, VK.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: dw.letters.map(((ww, dw) => (0, VK.jsx)(vO, {
              letter: ww,
              index: dw
            }, dw)))
          }), dw.more > 0 && (0, VK.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: xw("skyblockGame:mailboxMore", {
              count: String(dw.more)
            })
          })]
        })
      })
    }
    const WO = (0, fw.memo)((function(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(Ax, dw.getSnapshot());
      return xw ? (0, VK.jsx)(OO, {
        view: xw
      }, xw.token) : null
    }));

    function SO(ww) {
      let {
        controller: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)(), sw = (0, nK.j)(ys, dw.getSnapshot());
      if (null === sw) return null;
      const Kw = sw.fullSet ? "empty" === sw.fuelState ? {
        text: xw("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: xw("skyblockGame:magmawardHudFullSet", {
          worn: String(sw.wornCount)
        }),
        tone: "partial"
      };
      return (0, VK.jsx)(mK.h, {
        placement: "statBars",
        children: (0, VK.jsxs)("div", {
          className: HK()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${sw.fuelState}`, {
            "SkyblockMagmawardHud-partial": !sw.fullSet,
            "SkyblockMagmawardHud-armed": sw.fullSet && "empty" !== sw.fuelState
          }),
          children: [null !== sw.flare && (0, VK.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${sw.flare}`
          }, `flare:${sw.flareToken}`), (0, VK.jsx)("div", {
            className: HK()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: sw.setLit
            }),
            children: sw.pieces.map(((ww, dw) => (0, VK.jsx)("div", {
              className: HK()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ww.worn,
                SkyblockMagmawardPieceJustWorn: ww.justWorn
              }),
              children: (0, VK.jsx)(YK.e, {
                itemName: ww.itemName,
                amount: 0
              })
            }, `${dw}:${ww.wornToken}`)))
          }, `pieces:${sw.setLitToken}`), (0, VK.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, VK.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, VK.jsxs)("div", {
              className: HK()("SkyblockMagmawardFuelCounter", sw.pulse && `SkyblockMagmawardFuelCounter-${sw.pulse}`),
              children: [(0, VK.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, VK.jsx)(YK.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, VK.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: sw.fuel
              })]
            }, `counter:${sw.pulseToken}`), "burn" === sw.pulse && (0, VK.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${sw.pulseToken}`)]
          }), Kw && (0, VK.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Kw.tone} SmallTextBold`,
            children: Kw.text
          })]
        })
      })
    }

    function CO(ww) {
      let {
        controller: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, MK.I)(), Kw = (0, nK.j)(fs, dw.getSnapshot());
      return null === Kw ? null : (0, VK.jsx)(mK.h, {
        placement: "statBars",
        children: (0, VK.jsxs)("div", {
          className: HK()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Kw.inRange
          }),
          style: {
            "--glowtide-colour": Kw.colour
          },
          "aria-label": xw("skyblockGame:glowtideChipLabel"),
          children: [(0, VK.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Kw.inRange ? (0, VK.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: xw("skyblockGame:glowtideChipInRange")
          }, `call:${Kw.inRangeToken}`) : (0, VK.jsxs)(VK.Fragment, {
            children: [(0, VK.jsx)("div", {
              ref: dw.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, VK.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: xw("skyblockGame:waypointDistance", {
                distance: Pw(Kw.distance, sw.code)
              })
            })]
          })]
        })
      })
    }

    function HO(ww) {
      let {
        controller: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)(), sw = (0, nK.j)(Ts, dw.getSnapshot());
      return null === sw ? null : (0, VK.jsx)(mK.h, {
        placement: "statBars",
        children: (0, VK.jsxs)("div", {
          className: HK()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: sw.full
          }),
          "aria-label": xw("skyblockGame:glowMeterLabel", {
            fill: String(sw.fill),
            capacity: String(sw.capacity)
          }),
          children: [sw.burst && (0, VK.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${sw.burstToken}`), (0, VK.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, VK.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${sw.ratio})`
              }
            }), sw.gained && (0, VK.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${sw.gainToken}`), sw.full && Array.from({
              length: 5
            }, ((ww, dw) => (0, VK.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, dw)))]
          }), sw.full && sw.rares.map((ww => (0, VK.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, VK.jsx)(YK.e, {
              itemName: ww,
              amount: 0
            })
          }, ww))), sw.ready && (0, VK.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, VK.jsx)("span", {
              children: xw("skyblockGame:glowMeterReady")
            })
          }, `ready:${sw.fullToken}`)]
        })
      })
    }

    function bO(ww) {
      let {
        controller: dw
      } = ww;
      const {
        t: xw
      } = (0, MK.I)(), sw = (0, nK.j)(as, dw.getSnapshot());
      if (null === sw) return null;
      const Kw = "waiting" === sw.phase,
        ow = {
          animationDuration: `${sw.waitMs}ms`,
          animationDelay: -sw.elapsedMs + "ms"
        },
        vw = Kw ? void 0 : {
          animationDuration: `${sw.waitMs}ms`
        };
      return (0, VK.jsxs)("div", {
        className: Kw ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Kw && (0, VK.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ww, dw) => (0, VK.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, dw))), (0, VK.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: ow
          }), (0, VK.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, VK.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, VK.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: ow
            })]
          }), (0, VK.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, VK.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: vw,
          children: xw(sw.line)
        }, sw.lineIndex)]
      }, sw.token)
    }

    function mO(ww) {
      let {
        chart: dw,
        showHere: xw,
        className: sw
      } = ww;
      return (0, VK.jsx)("div", {
        className: HK()("SkyblockTideChartGrid", sw, null !== dw.pictureName && "Complete"),
        "aria-hidden": "true",
        children: dw.cells.map(((ww, sw) => {
          const Kw = 0 !== (dw.pulseCells & 1 << sw),
            ow = dw.castCell === sw;
          return (0, VK.jsx)("span", {
            className: HK()("SkyblockTideChartCell", `Cell-${ww}`, Kw && "Pulse", ow && "Cast", xw && dw.hereCell === sw && "Here")
          }, `${sw}:${Kw?`p${dw.pulseToken}`:""}:${ow?`c${dw.castToken}`:""}`)
        }))
      })
    }

    function DO(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(hs, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)(),
        Kw = xw.chip;
      if (!xw.enabled || null === Kw) return null;
      const ow = sw("skyblockGame:tideChartsChipLabel", {
        island: Kw.islandName,
        lit: String(Kw.lit),
        ink: String(Kw.ink)
      });
      return (0, VK.jsx)(mK.h, {
        placement: "statBars",
        children: (0, VK.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: HK()("SkyblockTideChartsChip", xw.open && "Open", null !== Kw.pictureName && "Complete"),
          "aria-label": ow,
          title: ow,
          onMouseDown: ww => {
            ww.preventDefault()
          },
          onClick: dw.toggle,
          children: [(0, VK.jsx)(mO, {
            chart: Kw,
            showHere: !1,
            className: "Mini"
          }), (0, VK.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Kw.lit, "/", Kw.ink]
          })]
        })
      })
    }

    function YO(ww) {
      let {
        controller: dw
      } = ww;
      const xw = (0, nK.j)(hs, dw.getSnapshot()),
        {
          t: sw
        } = (0, MK.I)(),
        Kw = iK(),
        ow = xw.card;
      return xw.enabled && null !== ow ? (0, VK.jsx)(pK.d, {
        show: xw.open,
        close: dw.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, VK.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Kw,
          onKeyDown: UK,
          children: [(0, VK.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, VK.jsxs)("div", {
              children: [(0, VK.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: sw("skyblockGame:tideChartsTitle")
              }), (0, VK.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: sw("skyblockGame:tideChartsIntro")
              })]
            }), (0, VK.jsx)(TK.i, {
              padIgnore: !0,
              ariaLabel: sw("skyblockGame:tideChartsClose"),
              onClick: dw.dismiss
            })]
          }), xw.tabs.length > 1 && (0, VK.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": sw("skyblockGame:tideChartsIslands"),
            children: xw.tabs.map((ww => (0, VK.jsx)("button", {
              type: "button",
              className: HK()("SkyblockTideChartsTab", ww.selected && "Selected"),
              "aria-pressed": ww.selected,
              onClick: () => {
                dw.QD(ww.island)
              },
              children: ww.name
            }, ww.island)))
          }), (0, VK.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, VK.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": ow.gridLabel,
              children: (0, VK.jsx)(mO, {
                chart: ow,
                showHere: !0,
                className: "Large"
              })
            }), (0, VK.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, VK.jsx)("h3", {
                children: ow.islandName
              }), (0, VK.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: ow.litText
              }), null === ow.pictureName ? (0, VK.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: sw("skyblockGame:tideChartsPictureHidden")
              }) : (0, VK.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: sw("skyblockGame:tideChartsPictureRevealed", {
                  picture: ow.pictureName
                })
              }, ow.pictureName), (0, VK.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, VK.jsxs)("li", {
                  children: [(0, VK.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), sw("skyblockGame:tideChartsLegendLit")]
                }), (0, VK.jsxs)("li", {
                  children: [(0, VK.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), sw("skyblockGame:tideChartsLegendClear")]
                }), null !== ow.hereCell && (0, VK.jsxs)("li", {
                  children: [(0, VK.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), sw("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, VK.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, VK.jsx)("span", {
                  children: xw.turnsText
                }), (0, VK.jsx)("span", {
                  children: xw.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }
    var tO = xw(1417);

    function cO(ww) {
      var dw;
      let {
        controller: xw
      } = ww;
      const {
        selectedLanguage: sw
      } = (0, MK.I)(), Kw = sw.code;
      (0, fw.useEffect)((() => {
        xw.setTranslator(((ww, dw) => (0, MK.D)(Kw, ww, dw)), Kw, ((ww, dw) => (0, MK.B)(Kw, ww, dw)))
      }), [xw, Kw]);
      const ow = (0, nK.j)(Cw, xw.map.getSnapshot()),
        vw = null !== (0, tO.t)();
      return (0, VK.jsxs)(VK.Fragment, {
        children: [(0, VK.jsx)(Qv, {
          controller: xw.quests,
          display: xw.navigation.display
        }), ow.enabled && !vw && (0, VK.jsx)(lK, {
          controller: xw.navigation
        }), (0, VK.jsx)(IK, {
          controller: xw,
          minimap: ow.enabled && (null === (dw = ow.presentation) || void 0 === dw ? void 0 : dw.minimap) && (0, VK.jsx)(rK, {
            view: ow.presentation.minimap,
            navigation: xw.navigation,
            controller: xw.map
          }),
          children: (0, VK.jsx)(XK, {
            controller: xw.quests,
            surface: "hud"
          })
        }), (0, VK.jsx)(rv, {
          controller: xw.navigation
        }), (0, VK.jsx)(zv, {
          controller: xw.portalTransit
        }), (0, VK.jsx)(dO, {
          controller: xw.dailyReward
        }), (0, VK.jsx)(WO, {
          controller: xw.mailbox
        }), (0, VK.jsx)(SO, {
          controller: xw.magmaward
        }), (0, VK.jsx)(CO, {
          controller: xw.glowtide
        }), (0, VK.jsx)(dv, {
          controller: xw.passage
        }), (0, VK.jsx)(DO, {
          controller: xw.tideCharts
        }), (0, VK.jsx)(HO, {
          controller: xw.glowMeter
        }), (0, VK.jsx)(bv, {
          controller: xw.reachLog
        }), (0, VK.jsx)(bO, {
          controller: xw.hushWait
        }), (0, VK.jsx)(Wv, {
          controller: xw.lampLight
        }), (0, VK.jsx)(kK, {
          controller: xw.skills,
          surface: "hud"
        })]
      })
    }

    function MO(ww) {
      let {
        controller: dw
      } = ww;
      return (0, VK.jsxs)(VK.Fragment, {
        children: [(0, VK.jsx)(uK, {
          controller: dw.map,
          navigation: dw.navigation
        }), (0, VK.jsx)(kK, {
          controller: dw.skills,
          surface: "menu"
        }), (0, VK.jsx)(XK, {
          controller: dw.quests,
          surface: "menu"
        }), (0, VK.jsx)(Uo, {
          controller: dw.dungeons
        }), (0, VK.jsx)(Ao, {
          controller: dw.collections
        }), (0, VK.jsx)(qo, {
          controller: dw.questGraph
        }), (0, VK.jsx)(Ro, {
          controller: dw.forge
        }), (0, VK.jsx)(go, {
          controller: dw.smuggler
        }), (0, VK.jsx)(Cv, {
          controller: dw.keepersChair,
          lampLight: dw.lampLight
        }), (0, VK.jsx)(Av, {
          controller: dw.reachLog,
          regulars: dw.regulars,
          hiddenWaters: dw.hiddenWaters
        }), (0, VK.jsx)(tv, {
          controller: dw.regulars
        }), (0, VK.jsx)(sv, {
          controller: dw.passage
        }), (0, VK.jsx)(YO, {
          controller: dw.tideCharts
        }), (0, VK.jsx)(qv, {
          controller: dw.dialogue
        }), (0, VK.jsx)(uv, {
          controller: dw.autographs
        })]
      })
    }
    var nO = xw(14125);
    const VO = Qx + Xx;

    function IO(ww, dw) {
      const xw = [{
        sound: "rpgKnifeSlice1",
        beat: Qx,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Qx,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Qx,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Qx,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Qx,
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
        QD: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: VO + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        QD: !0,
        beat: VO + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: VO + 60,
        lead: 180,
        volume: .5 + .06 * ww,
        rate: .82 + .07 * ww
      }];
      return ww >= 4 && xw.push({
        sound: "exp_levelup",
        beat: VO + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), dw && xw.push({
        sound: "trumpetFlare",
        beat: VO + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), xw.push({
        sound: "harp_pling",
        beat: Rx,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), xw
    }
    class NO {
      constructor(ww) {
        this.deps = ww, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ww, dw) {
        this.pending.delete(ww);
        const xw = this.deps.now();
        if (null === dw) {
          var sw;
          if ((null === (sw = this.localHook) || void 0 === sw ? void 0 : sw.hookId) === ww) {
            const ww = xw >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ww)
          }
          return
        }
        const Kw = xw + dw;
        this.settle(ww, Kw) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ww, {
          untilMs: xw + 1e3,
          biteAtMs: Kw
        }))
      }
      getLocalHook() {
        var ww, dw;
        return null !== (ww = null === (dw = this.localHook) || void 0 === dw ? void 0 : dw.hookId) && void 0 !== ww ? ww : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ww = this.deps.now();
        for (const [dw, {
            untilMs: xw,
            biteAtMs: sw
          }] of this.pending)(this.settle(dw, sw) || ww > xw) && this.pending.delete(dw)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ww, dw) {
        const xw = this.deps.getLineOwner(ww);
        if (null === xw) return !1;
        if (!this.deps.isLocalPlayer(xw)) return !0;
        if (this.localHook = {
            hookId: ww,
            biteAtMs: dw
          }, !this.deps.isHushWaiting()) {
          const [dw, xw] = this.deps.getHookPosition(ww);
          this.deps.onCastLanded(dw, xw)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var PO = xw(4770);
    const yO = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      EO = {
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
    class fO {
      constructor(ww) {
        this.deps = ww, this.tell = null
      }
      receiveTell(ww) {
        let {
          biteTellTier: dw
        } = ww;
        this.tell = {
          tier: dw,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ww) {
        const dw = this.tell;
        if (this.tell = null, !ww) return;
        const xw = null !== dw && this.deps.now() - dw.atMs <= 3e3 ? dw.tier : 0;
        this.deps.vibrate(yO[xw])
      }
      burstAtHook() {
        const ww = this.tell,
          dw = this.deps.getLocalHookPosition();
        null === ww || ww.burst || null === dw || (ww.burst = !0, this.deps.playParticles(function(ww, dw) {
          let [xw, sw, Kw] = dw;
          const {
            count: ow,
            rise: vw,
            colour: Ow
          } = EO[ww], [Ww, Sw, Cw] = Ow;
          return {
            texture: "glint",
            pos1: [xw - .3, sw, Kw - .3],
            pos2: [xw + .3, sw + .2, Kw + .3],
            dir1: [-.6, vw, -.6],
            dir2: [.6, 1.4 * vw, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: ow,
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
              minColor: [Ww, Sw, Cw, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Ww, Sw, Cw, 0],
              maxColor: [Ww, Sw, Cw, 0]
            }],
            blendMode: PO.b.Add,
            hideDist: 48
          }
        }(ww.tier, dw)))
      }
    }
    var JO = xw(1619),
      pO = xw(2831),
      TO = xw(30),
      UO = xw(66058),
      iO = xw(952);
    const aO = iO.f.hD * iO.f.playerEyeToHeightRatio;
    class AO {
      constructor(ww) {
        this.host = ww, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      qb(ww) {
        this.lava = ww, this.nextUpdateAt = 0
      }
      rb() {
        var ww;
        const dw = this.host.now();
        if (dw < this.nextUpdateAt) return;
        this.nextUpdateAt = dw + 250;
        const xw = this.host.playerPosition(),
          sw = xw && this.findNearest([xw[0], xw[1] + aO, xw[2]]);
        if (!sw || sw.distance >= 40) return void this.stop();
        const Kw = .5 * Math.min(1, (40 - sw.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Kw) : this.loop = this.host.play("lavaFlow", Kw, sw.position, 40 + aO, 9, !0), null === (ww = this.loop) || void 0 === ww || ww.setPosition(sw.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ww;
        null === (ww = this.loop) || void 0 === ww || ww.stop(), this.loop = null
      }
      findNearest(ww) {
        let dw = -1,
          xw = 1 / 0;
        for (let sw = 0; sw < this.lava.length; sw += 3) {
          const Kw = this.lava[sw] - ww[0],
            ow = this.lava[sw + 1] - ww[1],
            vw = this.lava[sw + 2] - ww[2],
            Ow = Kw * Kw + ow * ow + vw * vw;
          Ow < xw && (xw = Ow, dw = sw)
        }
        return dw < 0 ? null : {
          position: [this.lava[dw], this.lava[dw + 1], this.lava[dw + 2]],
          distance: Math.sqrt(xw)
        }
      }
    }
    var jO = xw(2985),
      hO = xw(65649);
    const qO = {
      "Grey Portal": "Gray"
    };
    for (const eO of bw.oc) qO[`${eO} Portal`] = eO;
    const uO = Object.keys(qO),
      rO = Object.fromEntries(uO.map((ww => [ww, (0, bw.H)(bw.w[`${(0,bw.od)(qO[ww])}Team`])])));
    Object.fromEntries(uO.map((ww => [ww, bw.w[`${(0,bw.od)(qO[ww])}UiText`]])));
    class lO {
      constructor(ww, dw) {
        this.presentation = ww, this.portal = dw, this.unlocked = void 0
      }
      qb(ww) {
        const dw = !1 === this.unlocked && ww;
        this.unlocked = ww, this.rb();
        const {
          min: xw,
          max: sw,
          unlockedBlock: Kw
        } = this.portal;
        if (dw && this.presentation.hasChunk(...xw)) {
          const [ww, dw, ow] = rO[Kw];
          this.presentation.playParticles({
            pos1: [...xw],
            pos2: sw.map((ww => ww + 1)),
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
              minColor: [ww, dw, ow, 1],
              maxColor: [Math.min(255, ww + 55), Math.min(255, dw + 55), Math.min(255, ow + 90), 1]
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
      rb() {
        var ww;
        const dw = this.unlocked ? this.portal.unlockedBlock : null !== (ww = this.portal.lockedBlock) && void 0 !== ww ? ww : "Light Gray Portal",
          {
            min: xw,
            max: sw
          } = this.portal;
        for (let Kw = xw[0]; Kw <= sw[0]; Kw++)
          for (let ww = xw[1]; ww <= sw[1]; ww++)
            for (let ow = xw[2]; ow <= sw[2]; ow++) this.presentation.hasChunk(Kw, ww, ow) && this.presentation.rM(Kw, ww, ow) !== dw && this.presentation.Lb(Kw, ww, ow, dw)
      }
    }
    var kO = xw(1428),
      QO = xw(66103);
    xw(66092);
    const RO = {
        farming_1: {
          raises: ww => "NPC" === ww.type && "chef" === ww.variation,
          rise: .4
        },
        fishing_1: {
          raises: ww => "Draugr Warper" === ww.type,
          rise: .4
        }
      },
      zO = (ww, dw, xw, sw) => {
        let {
          localPlayerId: ow
        } = sw;
        const vw = new SK({
          translate: (ww, dw) => (0, MK.D)(JO.f.get().getCurrentLanguageCode(), ww, dw),
          translateWithIcons: (ww, dw) => (0, MK.B)(JO.f.get().getCurrentLanguageCode(), ww, dw),
          setMenuOpen: ww => {
            ww ? (0, Zw.B)() : (0, Zw.m)()
          },
          dismissMenu: Zw.n,
          publishSkills: ww => {
            Xw.m.Mb(Fd, ww, !0)
          },
          publishQuests: ww => {
            Xw.m.Mb(Ld, ww, !0)
          },
          publishQuestNotification: ww => {
            Xw.m.Mb(gd, ww, !0)
          },
          publishDungeons: ww => {
            Xw.m.Mb(xx, ww, !0)
          },
          publishCollections: ww => {
            Xw.m.Mb(Px, ww, !0)
          },
          publishMap: ww => {
            Xw.m.Mb(Cw, ww, !0)
          },
          publishHud: ww => {
            Xw.m.Mb(vK, ww, !0)
          },
          publishPortalTransit: ww => {
            Xw.m.Mb(Ex, ww, !0)
          },
          isLoadingScreenUp: () => bK.c.get("loadingOverlayVisible"),
          publishDailyReward: ww => {
            Xw.m.Mb(px, ww, !0)
          },
          publishMailbox: ww => {
            Xw.m.Mb(Ax, ww, !0)
          },
          publishQuestGraph: ww => {
            Xw.m.Mb(hx, ww, !0)
          },
          publishForge: ww => {
            Xw.m.Mb(ss, ww, !0)
          },
          publishSmuggler: ww => {
            Xw.m.Mb(vs, ww, !0)
          },
          publishKeepersChair: ww => {
            Xw.m.Mb(Ds, ww, !0)
          },
          publishReachLog: ww => {
            Xw.m.Mb(ts, ww, !0)
          },
          publishLampLight: ww => {
            Xw.m.Mb(Ns, ww, !0)
          },
          publishMagmaward: ww => {
            Xw.m.Mb(ys, ww, !0)
          },
          publishGlowtide: ww => {
            Xw.m.Mb(fs, ww, !0)
          },
          publishGlowMeter: ww => {
            Xw.m.Mb(Ts, ww, !0)
          },
          publishHushWait: ww => {
            Xw.m.Mb(as, ww, !0)
          },
          publishPassage: ww => {
            Xw.m.Mb(Ss, ww, !0)
          },
          publishTideCharts: ww => {
            Xw.m.Mb(hs, ww, !0)
          },
          publishRegulars: ww => {
            Xw.m.Mb(zs, ww, !0)
          },
          publishHiddenWaters: ww => {
            Xw.m.Mb(Xs, ww, !0)
          },
          publishDialogue: ww => {
            Xw.m.Mb(Ls, ww, !0)
          },
          publishAutographs: ww => {
            Xw.m.Mb(sK, ww, !0)
          },
          onDailyRewardStarted: ww => {
            iw.playSound(ow, ww.day === pw ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ww, dw) => {
            iw.playSound(ow, "exp_collect", .35, 1 + .6 * ww / (dw - 1)), Xw.m.Mb(Tx, ww === dw - 1)
          },
          onDailyRewardItemLanded: ww => {
            iw.playSound(ow, "pickUp", .6, 1 + .15 * ww)
          },
          onMailboxStarted: () => {
            iw.playSound(ow, "rpgMetalClick", .6, 1), iw.playSound(ow, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            iw.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: TO.n,
          requestTracking: ww => {
            iw.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ww
            })
          },
          requestDungeonEnter: (ww, dw) => {
            iw.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ww,
              dungeonEnterDifficulty: dw
            })
          },
          requestQuestJump: ww => {
            iw.sendMessageToServer(jw, {
              devQuestsAction: "jump",
              devQuestsQuestId: ww
            })
          },
          requestQuestArrive: (ww, dw) => {
            iw.sendMessageToServer(jw, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ww,
              devQuestsCompletes: dw
            })
          },
          requestForge: ww => {
            let {
              blade: dw,
              guard: xw,
              handle: sw
            } = ww;
            iw.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: dw,
              forgeGuard: xw,
              forgeHandle: sw
            })
          },
          requestDialogue: () => {
            iw.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ww, dw) => {
            iw.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ww,
              smugglerSlot: dw
            })
          },
          requestKeepersChairAim: ww => {
            iw.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ww
            })
          },
          requestReachLogOpen: () => {
            iw.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ww => {
            iw.sendMessageToServer("skyblockLampLightCommand", ww)
          },
          requestTravel: ww => {
            iw.sendMessageToServer("skyblockMapTravel", ww)
          }
        });
        let Ow, Ww, Sw, Hw, mw, Dw, Vw, Iw, Nw, Pw, yw, Jw, Tw, iw, aw = null;
        const Aw = RO[null !== xw && void 0 !== xw ? xw : ""],
          hw = (ww, dw) => {
            null !== Aw && void 0 !== Aw && Aw.raises(dw) && iw.setNametagOffset(ww, Aw.rise)
          },
          lw = new fO({
            getLocalHookPosition: () => {
              const ww = Rw.getLocalHook();
              return null !== ww && iw.checkValid(ww) ? iw.yI(ww) : null
            },
            playParticles: ww => {
              iw.playParticleEffect(ww)
            },
            vibrate: ww => {
              Bw.h.play("fishBite", ww)
            },
            now: () => performance.now()
          }),
          Rw = new NO({
            getLineOwner: ww => iw.checkValid(ww) ? iw.getLineOwner(ww) : null,
            isLocalPlayer: ww => iw.isLocalPlayer(ww),
            getHookPosition: ww => {
              const [dw, , xw] = iw.yI(ww);
              return [dw, xw]
            },
            isHushWaiting: () => {
              var ww;
              return "waiting" === (null === (ww = vw.hushWait.getSnapshot()) || void 0 === ww ? void 0 : ww.phase)
            },
            onCastLanded: (ww, dw) => {
              vw.tideCharts.castLanded(ww, dw)
            },
            onLocalHookSettled: () => {
              lw.onLocalHookSettled()
            },
            onLocalWaitEnded: ww => {
              lw.onLocalWaitEnded(ww)
            },
            now: () => performance.now()
          }),
          zw = new AO({
            now: () => performance.now(),
            playerPosition: () => iw.checkValid(ow) ? iw.yI(ow) : null,
            play: (ww, dw, xw, sw, Kw, vw) => iw.playSound(ow, ww, dw, 1, {
              vs: xw,
              maxHearDist: sw,
              refDistance: Kw
            }, vw)
          }),
          Lw = new Map;
        let gw;
        return {
          plugins: {
            lavaParticles: (0, Fw.d)(ow, (() => !zw.listsLava))
          },
          onCreate: ww => {
            iw = ww, aw = new hO.SkyblockEntityFacing(ww, Aw ? hw : null), vw.portalTransit.resumeArrival(null !== xw && void 0 !== xw ? xw : null), (null !== xw && void 0 !== xw ? xw : Kw) === Kw && (gw = Xw.m.subscribe("appManagerUpdated|menuStack", (ww => {
              const dw = (0, kO.U)(ww);
              "inventory" === (null === dw || void 0 === dw ? void 0 : dw.menu) && "Workbench" === dw.opt && "cross_to_hub" === vw.quests.getTrackedQuestId() && iw.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [sw, Kw] of Object.entries(null !== (dw = qw[null !== xw && void 0 !== xw ? xw : ""]) && void 0 !== dw ? dw : {})) {
              var dw;
              Lw.set(sw, new lO({
                hasChunk: (dw, xw, sw) => ww.isBlockInLoadedChunk(dw, xw, sw),
                rM: (dw, xw, sw) => ww.blockIdToBlockName(ww.getBlockId(dw, xw, sw)),
                Lb: (dw, xw, sw, Kw) => {
                  ww.Lb(dw, xw, sw, Kw)
                },
                playParticles: dw => {
                  ww.playParticleEffect(dw)
                }
              }, Kw))
            }
            Tw = (0, jO.e)((ww => (0, pd.e)(ww) ? (0, pd.c)(ww) : null)), vw.resolveItemName = (dw, xw) => {
              const sw = ww.getItemStat(ow, dw, "displayName");
              return sw && "object" === typeof sw && "translationKey" in sw ? xw(sw.translationKey, (0, MK.x)(sw.params, pO.d.shown)) : "string" === typeof sw ? xw(sw) : dw
            }, vw.quests.notifications.onShown = ww => {
              "quest" === ww ? iw.playSound(ow, "magicAccent1", 1, 1) : "skillLevel" === ww ? iw.playSound(ow, "magicAccent1", 1, .6) : "landmark" === ww ? iw.playSound(ow, "trumpetFlare", 1, .6) : "npcNote" === ww ? iw.playSound(ow, "magicAccent2", .8, 1.1) : "started" === ww ? iw.playSound(ow, (0, nO.g)("bigDrumSwish"), 1, 1) : iw.playSound(ow, (0, nO.g)("rpgHandleSmallLeather"), 1, 1)
            }, vw.forge.onPartSelected = () => {
              iw.playSound(ow, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, vw.forge.onOpened = () => {
              ! function(ww) {
                ww.preloadSounds(IO(4, !0).map((ww => ww.sound)))
              }(ww)
            }, vw.forge.onForgeStarted = (dw, xw, sw) => function(ww, dw, xw, sw, Kw) {
              const ow = [],
                vw = [],
                Ow = xw => {
                  const sw = ww.playSound(dw, xw.QD ? (0, nO.g)(xw.sound) : xw.sound, xw.volume, xw.rate);
                  sw && (vw.push(sw), void 0 !== xw.cutAfter && ow.push(setTimeout((() => {
                    sw.fade(sw.getVolume(), 0, 300)
                  }), xw.cutAfter)))
                };
              for (const Ww of IO(xw, sw)) Kw ? ow.push(setTimeout((() => {
                Ow(Ww)
              }), Math.max(0, Ww.beat - Ww.lead / Ww.rate))) : Ww.beat !== Qx && "magicAccent2" !== Ww.sound && "trumpetFlare" !== Ww.sound || Ow(Ww);
              return () => {
                for (const ww of ow) clearTimeout(ww);
                for (const ww of vw) ww.fade(ww.getVolume(), 0, 120)
              }
            }(ww, ow, dw, xw, sw), vw.smuggler.onBought = () => {
              (0, UO.b)(iw, ow)
            }, vw.compass.register(new Yw(vw.map, !0)), vw.compass.register(new Yw(vw.map, !1)), vw.compass.register(new Mw(vw.map)), vw.compass.register(new nw((() => vw.quests.getSnapshot().compassTarget)));
            for (const xw of ["enemy", "npc"]) vw.compass.register(new tw(vw.map, xw, (dw => ww.checkValid(dw) ? ww.yI(dw) : void 0), (dw => ww.isAlive(dw))))
          },
          onAfterRender: (ww, dw) => {
            const xw = iw.checkValid(ow) ? iw.yI(ow) : null;
            vw.navigation.afterRender(xw, performance.now(), dw), vw.glowtide.afterRender(xw, dw.cameraHeading), vw.tideCharts.afterRender(xw), Rw.afterRender()
          },
          onClose: () => {
            var ww, dw, xw, sw, Kw, ow, Cw, bw, Dw, Yw, tw, Mw, nw, Ew, fw;
            gw && Xw.m.unsubscribe(gw), null === (ww = Tw) || void 0 === ww || ww(), zw.dispose(), null === (dw = aw) || void 0 === dw || dw.dispose(), Rw.dispose(), vw.dispose(), null === (xw = Ow) || void 0 === xw || xw(), null === (sw = Ww) || void 0 === sw || sw(), null === (Kw = Sw) || void 0 === Kw || Kw(), null === (ow = Hw) || void 0 === ow || ow(), null === (Cw = mw) || void 0 === Cw || Cw(), null === (bw = Vw) || void 0 === bw || bw(), null === (Dw = undefined) || void 0 === Dw || Dw(), null === (Yw = Iw) || void 0 === Yw || Yw(), null === (tw = Nw) || void 0 === tw || tw(), null === (Mw = Pw) || void 0 === Mw || Mw(), null === (nw = yw) || void 0 === nw || nw(), null === (Ew = undefined) || void 0 === Ew || Ew(), null === (fw = Jw) || void 0 === fw || fw()
          },
          onPlayerChangeBlock: (ww, dw, sw, Kw, Ow, Ww) => {
            if (ww === ow && "Air" === Ww) {
              const ww = iw.getClientOption(ow, "creative");
              vw.skills.predictBlock([dw, sw, Kw], Ow, ww);
              const Ww = function(ww, dw) {
                  if ("hub" === dw || "farming_1" === dw || "mining_1" === dw) return !kw.has(ww) || "hub" !== dw && "mining_1" !== dw ? Object.hasOwn(rw, ww) ? rw[ww] : void 0 : uw
                }(Ow, xw),
                Sw = ("hub" === xw || "mining_1" === xw) && (bw.Ic.some((ww => ww === Ow)) || Object.hasOwn(Qw, Ow) || "mining_1" === xw && "Block of Coal" === Ow);
              ww || void 0 === Ww && !Sw || iw.Lb(dw, sw, Kw, null !== Ww && void 0 !== Ww ? Ww : uw)
            }
          },
          onPlayerAttackEntity: (ww, dw) => {
            if (ww !== ow || "Player" !== iw.getEntityType(dw)) return;
            const [xw, sw, Kw] = iw.yI(dw);
            iw.burstParticlePreset("critical", [xw, sw + 1, Kw], 10)
          },
          onChangeBlockFail: ww => {
            for (const {
                kw: dw
              }
              of ww) vw.skills.rejectBlock(dw)
          },
          onReceivedMessageFromServer: (ww, dw) => {
            if ("skyblockGatedPortal" === ww) {
              var xw;
              const [ww, sw] = dw;
              return void(null === (xw = Lw.get(ww)) || void 0 === xw || xw.qb(sw))
            }
            if ("skyblockDailyReward" === ww) return void vw.dailyReward.qb(dw);
            if ("skyblockMailbox" === ww) return void vw.mailbox.qb(dw);
            if ("skyblockPortalTransit" === ww) return void vw.portalTransit.qb(dw);
            if ("skyblockLava" === ww) return void zw.qb(dw);
            if ("skyblockForge" === ww) return void vw.forge.qb(dw);
            if ("skyblockMagmaward" === ww) return void vw.magmaward.qb(dw);
            if ("skyblockGlowtide" === ww) return void vw.glowtide.qb(dw);
            if ("skyblockGlowMeter" === ww) return void vw.glowMeter.qb(dw);
            if ("skyblockHushWait" === ww) return void vw.hushWait.qb(dw);
            if ("skyblockPassage" === ww) {
              const ww = dw;
              return vw.passage.qb(ww), vw.reachLog.receivePassagePhase(ww.passagePhase), Pw ??= (0, Ew.r)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: vw.passage.show
              }), void vw.keepersChair.receivePassage({
                keepersChairPassagePhase: ww.passagePhase,
                keepersChairPassageNextPhase: ww.passageNextPhase,
                keepersChairPassageTurnsInMs: ww.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ww) {
              const ww = dw;
              return vw.tideCharts.qb(ww), void(ww.tideCharts.length > 0 && (yw ??= (0, Ew.r)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: vw.tideCharts.show
              })))
            }
            if (ww === ew.E) {
              var sw;
              const {
                hookId: ww,
                waiting: xw
              } = dw;
              return void Rw.hookWaiting(ww, null !== (sw = null === xw || void 0 === xw ? void 0 : xw.remainingMs) && void 0 !== sw ? sw : null)
            }
            if ("skyblockBiteTell" === ww) return void lw.receiveTell(dw);
            if ("skyblockSmuggler" === ww) return void vw.smuggler.qb(dw);
            if ("skyblockKeepersChair" === ww) return vw.keepersChair.qb(dw), void vw.lampLight.setAtChair(vw.keepersChair.isAtChair());
            if ("skyblockLampLight" === ww) {
              const ww = dw;
              var Kw;
              if (vw.lampLight.qb(ww), ww.lampLightReleasing) Nw ??= (0, Ew.r)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  vw.lampLight.setRelease(!1)
                }
              });
              else null === (Kw = Nw) || void 0 === Kw || Kw(), Nw = void 0;
              return
            }
            if ("skyblockRegulars" === ww) return void vw.regulars.qb(dw);
            if ("skyblockHiddenWaters" === ww) return void vw.hiddenWaters.qb(dw);
            if ("skyblockReachLog" === ww) return vw.reachLog.qb(dw), void(Iw ??= (0, Ew.r)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Ms
              },
              onClick: vw.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ww) {
              for (const [ww, xw, sw, Kw] of dw) iw.Lb(ww, xw, sw, Kw);
              return
            }
            if ("skyblockHud" === ww) vw.receiveHud(dw);
            else if ("skyblockMap" === ww) vw.map.qb(dw);
            else if (ww === Gw.d) vw.skills.qb(dw);
            else if (ww === Uw && "dialogue" === dw.kind) vw.dialogue.qb(dw);
            else if (ww === Uw) vw.quests.qb(dw);
            else if ("skyblockDungeons" === ww) vw.dungeons.qb(dw);
            else if ("sbCollections" === ww) vw.collections.qb(dw);
            else if ("skyblockQuestGraph" === ww) vw.questGraph.qb(dw);
            else {
              if ("skyblockAutographs" !== ww) return;
              vw.autographs.qb(dw)
            }
            if (!Ww && vw.map.getSnapshot().enabled) {
              const ww = (0, Ew.r)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: vw.map.show
                }),
                dw = (0, Zw.I)(vw.map.show);
              Ww = () => {
                ww(), dw()
              }
            }!Sw && vw.skills.getSnapshot().enabled && (Sw = (0, Ew.r)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: vw.skills.show
            })), !Vw && vw.collections.getSnapshot().enabled && (Vw = (0, Ew.r)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: vw.collections.show
            })), !Hw && vw.quests.getSnapshot().enabled && (Hw = (0, Ew.r)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: vw.quests.show
            })), !Jw && vw.autographs.getSnapshot().enabled && (Jw = (0, Ew.r)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: vw.autographs.show
            }));
            const ow = vw.dungeons.getSnapshot().enabled;
            var Cw;
            (Sw || Hw || ow) && Dw !== ow && (Dw = ow, null === (Cw = mw) || void 0 === Cw || Cw(), mw = (0, Ew.r)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: QO
              },
              disabled: !ow,
              panel: !0,
              onClick: vw.dungeons.show
            }));
            Ow || (Ow = (0, Zw.O)((0, fw.createElement)(cO, {
              controller: vw
            }), {
              content: (0, fw.createElement)(MO, {
                controller: vw
              }),
              onClose: vw.close
            }))
          },
          rb: () => {
            var ww;
            for (const dw of Lw.values()) dw.rb();
            zw.rb(), null === (ww = aw) || void 0 === ww || ww.rb(), vw.skills.rb(), vw.quests.rb(), vw.dailyReward.rb(), vw.mailbox.rb(), vw.map.rb()
          }
        }
      }
  },
  66239: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      d: () => Kw
    });
    var sw = xw(161);
    const Kw = (0, sw.xb)([0, 0, -1]),
      ow = [{
        name: "S",
        bearing: (0, sw.xb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, sw.xb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Kw
      }, {
        name: "W",
        bearing: (0, sw.xb)([1, 0, 0])
      }]
  },
  65810: (ww, dw, xw) => {
    function sw(ww, dw, xw) {
      const sw = new Set,
        Kw = new ResizeObserver(xw),
        ow = () => {
          const dw = new Set(document.querySelectorAll(ww));
          let ow = !1;
          for (const ww of sw) dw.has(ww) || (Kw.unobserve(ww), sw.delete(ww), ow = !0);
          for (const ww of dw) sw.has(ww) || (Kw.observe(ww), vw.observe(ww, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), sw.add(ww));
          ow && xw()
        },
        vw = new MutationObserver((dw => {
          dw.some((ww => "attributes" === ww.type)) && xw(), dw.some((dw => function(ww, dw, xw) {
            if ("childList" !== ww.type) return !1;
            for (const sw of ww.addedNodes)
              if (sw instanceof Element && (sw.matches(dw) || sw.querySelector(dw))) return !0;
            for (const sw of ww.removedNodes)
              if (sw instanceof Element)
                for (const ww of xw)
                  if (sw.contains(ww)) return !0;
            return !1
          }(dw, ww, sw))) && ow()
        }));
      vw.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Ow of dw) Kw.observe(Ow);
      return window.addEventListener("resize", xw), ow(), xw(), () => {
        Kw.disconnect(), vw.disconnect(), window.removeEventListener("resize", xw)
      }
    }
    xw.d(dw, {
      c: () => sw
    })
  },
  66245: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      g: () => ow,
      k: () => vw
    });
    var sw = xw(66239);

    function Kw(ww, dw, xw) {
      return [100 * (xw.mapMaxX - ww) / (xw.mapMaxX - xw.mapMinX), 100 * (dw - xw.mapMinZ) / (xw.mapMaxZ - xw.mapMinZ)]
    }

    function ow(ww) {
      return sw.d - ww
    }

    function vw(ww) {
      let {
        left: dw,
        top: xw,
        rotation: sw
      } = ww;
      return `rotate(${sw}rad) translate(-${dw}%, -${xw}%)`
    }
  },
  13685: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      h: () => Ww
    });
    var sw = xw(14),
      Kw = xw(1847),
      ow = xw(106);
    const vw = {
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

    function Ow() {
      return (0, ow.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ww = new class {
      constructor(ww) {
        this.deps = ww, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ww, dw) {
        var xw;
        if (!this.deps.enabled()) return;
        const sw = vw[ww],
          Kw = null !== dw && void 0 !== dw ? dw : sw.pattern;
        if (null === Kw) return void console.warn("No vibration pattern for", ww);
        const ow = this.deps.now();
        ow - this.lastAnyAt < 40 && sw.priority < this.playingPriority || ow - (null !== (xw = this.lastAt.get(ww)) && void 0 !== xw ? xw : -1 / 0) < sw.minGapMs || ow < this.playingUntil && sw.priority < this.playingPriority || (this.lastAt.set(ww, ow), this.lastAnyAt = ow, this.playingUntil = ow + Kw.reduce(((ww, dw) => ww + dw), 0), this.playingPriority = sw.priority, this.deps.vibrate(Kw))
      }
    }({
      vibrate: ww => {
        navigator.vibrate([...ww])
      },
      now: () => performance.now(),
      enabled: () => Ow() && sw.c.get("isTouchScreen") && sw.c.get("clientEscMenuOptions").vibration && !(0, Kw.f)()
    })
  },
  65816: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Dw
    });
    var sw = xw(952),
      Kw = xw(54730);
    const ow = 1.2,
      vw = {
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
        XS: .5,
        nxw: !1
      },
      Ow = {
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
        XS: .5,
        nxw: !1
      },
      Ww = {
        physicsBodyDimensions: {
          width: sw.f.jD,
          height: sw.f.hD
        },
        hitBoxDimensions: {
          width: sw.f.jD + .4,
          height: sw.f.hD + .6
        },
        eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
        rideHeight: sw.f.hD - .3,
        XS: .5,
        nxw: !1
      },
      Sw = {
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
        XS: .5,
        nxw: !1
      },
      Cw = {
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
        XS: .5,
        nxw: !1
      },
      Hw = {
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
        XS: .5,
        nxw: !1
      },
      bw = {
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
        XS: .5,
        nxw: !1
      },
      mw = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: sw.f.jD,
            height: sw.f.hD
          },
          hitBoxDimensions: {
            width: sw.f.jD + .4,
            height: sw.f.hD + .6
          },
          eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
          rideHeight: sw.f.hD - .1,
          XS: Kw.b.XS,
          nxw: !0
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        Camel: {
          modelScale: ow,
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        "Cave Golem": vw,
        "Draugr Zombie": {
          ...Ww,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Ww,
        "Frost Golem": vw,
        "Frost Zombie": {
          ...Ww,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Ww,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: sw.f.jD,
            height: sw.f.hD
          },
          hitBoxDimensions: {
            width: sw.f.jD + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          XS: .5,
          nxw: !1
        },
        Wolf: Sw,
        Bear: Cw,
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
          XS: .5,
          nxw: !1
        },
        Stag: Hw,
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
          XS: .5,
          nxw: !1
        },
        Gorilla: bw,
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
          XS: .5,
          nxw: !1
        },
        "Draugr Huntress": Ww,
        "Magma Golem": vw,
        "Spirit Golem": vw,
        "Spirit Wolf": Sw,
        "Spirit Bear": Cw,
        "Spirit Stag": Hw,
        "Spirit Gorilla": bw,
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: sw.f.jD,
            height: sw.f.hD
          },
          hitBoxDimensions: {
            width: sw.f.jD + .4,
            height: sw.f.hD + .6
          },
          eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
          rideHeight: sw.f.hD - .1,
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: sw.f.jD,
            height: sw.f.hD
          },
          hitBoxDimensions: {
            width: sw.f.jD + .4,
            height: sw.f.hD + .6
          },
          eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
          rideHeight: sw.f.hD - .1,
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        Zombie: {
          ...Ww,
          defaultPose: "zombie"
        },
        Skeleton: Ww,
        Mummy: {
          ...Ww,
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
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
          XS: .5,
          nxw: !1
        },
        "Iron Guardian": Ow,
        "Gold Guardian": Ow,
        "Diamond Guardian": Ow,
        "Moonstone Guardian": Ow,
        "Iron Goofy Golem": Ow,
        "Gold Goofy Golem": Ow,
        "Diamond Goofy Golem": Ow,
        "Moonstone Goofy Golem": Ow,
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
          XS: .5,
          nxw: !1
        }
      };

    function Dw(ww) {
      return mw[ww]
    }
  },
  10532: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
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
  13960: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      d: () => sw
    });
    const sw = "skyblockSkills",
      Kw = "skills_test_gym"
  },
  66268: (ww, dw, xw) => {
    var sw = {
      "./combat_1.png": 66277,
      "./dungeon_crumbling_crypt.png": 66283,
      "./dungeon_frozen_hollow.png": 66289,
      "./dungeon_wildwood_grove.png": 66296,
      "./dungeons.png": 66299,
      "./farming_1.png": 66301,
      "./fishing_1.png": 66303,
      "./hub.png": 66309,
      "./island.png": 66315,
      "./mining_1.png": 66320,
      "./mining_1_bridge.png": 66323,
      "./mining_1_gallery.png": 66330,
      "./mining_1_hollow.png": 66338,
      "./mining_1_village.png": 66343
    };

    function Kw(ww) {
      var dw = ow(ww);
      return xw(dw)
    }

    function ow(ww) {
      if (!xw.o(sw, ww)) {
        var dw = new Error("Cannot find module '" + ww + "'");
        throw dw.code = "MODULE_NOT_FOUND", dw
      }
      return sw[ww]
    }
    Kw.keys = function() {
      return Object.keys(sw)
    }, Kw.resolve = ow, ww.exports = Kw, Kw.id = 66268
  },
  66277: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66283: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66289: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66296: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66299: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66301: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66303: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66309: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66315: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAAoCAYAAADzL6qcAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJXSURBVEiJ7Zaxa9RwFMc/v+R+l7ur7bVFcapS6SCWahH8A8TdDl26OYmTo4IoFqRdKv4FQsHNxcEOboK7IJXSOlgUXMQeXC/XXi7Jr0kcjuQuye/SAzfpd0reL+/zXvL75b0nyGhlfTHK2mLJioFyQ94+3RbZtcRQBABwbJ87Vx4xNTXNh/3VxB5DjdMgygs4Kbe5NX2fdqvF4WEzlWHsaxRlASAtE79RSe4//njZD+KGyEoPUcpGlxe60D6XgtXqZbadzeQ65eOGAIjl5wuRtMwEohpVpGUWZqkLWKrVZS9FyyyE/P7exr7c7d0IiA5AGB2uli8CYMSpxd+jSO19D3UUoo7C3FpJ61Ggk+OBwOP9vTp110bVSCDlBdTqZeSYieoEqE5A948iCqE2KWGUV1NegBjvULcmmPk1CYMn4wDUZNAD3Rx7AMAX81Xu/MQq+RMAnL80lluTFRPHVhi23QLg9vjaKG+Zk9NSvHuxI4z11SfCc11ctzuys/IC5nZ9mDjuZw3wufkamvnjP0zSMvk2BzSqSKtnMwC2NvbEIER5QRJNWiaO7Wth0jKTMpIrUEtrs1FV1HFsn9qMn2yA8oIUeGtjL+d7pjP9fxp6zOM2pVNh748Vt+B4YBimLCxVs5fWZpMZIAsZrAg6pUBVUR/6YNxAs5nHyhX/efPeUBi1/uVu8Ca1pO0iYVQ4KmGI/B5pQbs7X9n5tK+FrDxc1tq1oPmFG4UZjQwyhGDh+uK/gbadTe2wdZq0B1J5QeGI041s3j/7mfLV/iJ3H1+LhvU43e8B8Bdv7+UydFCMOgAAAABJRU5ErkJggg=="
  },
  66320: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66323: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66330: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66338: ww => {
    ww.exports = "data:image/png;base64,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"
  },
  66343: ww => {
    ww.exports = "data:image/png;base64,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"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);