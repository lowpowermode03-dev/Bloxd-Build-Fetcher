export const id = 302;
export const ids = [302];
export const modules = {
  44365: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      f: () => gt
    });
    var kt = Bt(2582);
    let St = !1;

    function Nt() {
      St = !0
    }

    function gt() {
      St && (St = !1, (0, kt.c)())
    }
  },
  42306: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      g: () => gt,
      h: () => Lt
    });
    let kt = !1;
    const St = [];

    function Nt() {
      return kt
    }

    function gt(tt) {
      if (kt === tt) return !1;
      kt = tt;
      for (const rt of St) rt();
      return !0
    }

    function Lt(tt) {
      St.push(tt)
    }
  },
  44362: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      d: () => Nt,
      g: () => Lt
    });
    var kt = Bt(43977),
      St = Bt(41968);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function Nt(tt) {
      if (tt.queries.drawCensus() < kt.Ab.BYTES) return null;
      const rt = tt.memoryData(tt.scratch(), kt.Ab.BYTES, 4, "the draw census");
      return null === rt ? null : {
        terrainOpaque: kt.Ab.terrainOpaque(rt, 0),
        terrainTransparent: kt.Ab.terrainTransparent(rt, 0),
        terrainPack: kt.Ab.terrainPack(rt, 0),
        earthSky: kt.Ab.earthSky(rt, 0),
        skyMeshes: kt.Ab.skyMeshes(rt, 0),
        regular: kt.Ab.regular(rt, 0),
        thin: kt.Ab.thin(rt, 0),
        line: kt.Ab.line(rt, 0),
        text: kt.Ab.text(rt, 0),
        particles: kt.Ab.particles(rt, 0),
        terrainParts: kt.Ab.terrainParts(rt, 0),
        terrainCompiling: kt.Ab.terrainCompiling(rt, 0),
        ringCopiesMax: kt.Ab.ringCopiesMax(rt, 0),
        ringBusyWrites: kt.Ab.ringBusyWrites(rt, 0),
        glCalls: kt.Ab.glCalls(rt, 0),
        glDraws: kt.Ab.glDraws(rt, 0),
        glBufferBinds: kt.Ab.glBufferBinds(rt, 0),
        glRangeBinds: kt.Ab.glRangeBinds(rt, 0),
        glAttributes: kt.Ab.glAttributes(rt, 0),
        glUniforms: kt.Ab.glUniforms(rt, 0),
        glBufferWrites: kt.Ab.glBufferWrites(rt, 0),
        glBufferBytes: kt.Ab.glBufferBytes(rt, 0),
        glTextureUploads: kt.Ab.glTextureUploads(rt, 0),
        glTextureBytes: kt.Ab.glTextureBytes(rt, 0),
        glPrograms: kt.Ab.glPrograms(rt, 0),
        glTextureBinds: kt.Ab.glTextureBinds(rt, 0)
      }
    }

    function gt(tt) {
      const {
        terrainOpaque: rt,
        terrainTransparent: Bt,
        earthSky: kt,
        skyMeshes: St,
        regular: Nt,
        thin: gt,
        line: Lt,
        text: Yt,
        particles: Dt
      } = tt;
      return rt + Bt + kt + St + Nt + gt + Lt + Yt + Dt
    }

    function Lt() {
      const tt = (0, St.l)();
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isCoreRunning) ? function(tt) {
        const rt = Nt(tt);
        if (null === rt) return [];
        const {
          terrainOpaque: Bt,
          terrainTransparent: kt,
          terrainPack: St,
          earthSky: Lt,
          skyMeshes: Yt,
          regular: Dt,
          thin: dt,
          line: xt,
          text: nt,
          particles: Ut
        } = rt;
        return [{
          label: "Drawn",
          value: `${gt(rt)}`
        }, {
          label: "Terrain",
          value: `${Bt} opaque / ${kt} transparent (${St} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Dt} / ${dt}`
        }, {
          label: "Text / Lines",
          value: `${nt} / ${xt}`
        }, {
          label: "Sky / Particles",
          value: `${Lt+Yt} / ${Ut}`
        }]
      }(tt.api) : []
    }
  },
  44352: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => it,
      g: () => Ut,
      j: () => Mt
    });
    var kt = Bt(2589),
      St = Bt(13083),
      Nt = Bt(1588),
      gt = Bt(41968),
      Lt = Bt(44e3),
      Yt = Bt(44005),
      Dt = Bt(44019);
    const dt = new Nt.d;
    let xt = !1;

    function nt(tt) {
      const rt = (0, gt.l)();
      return null !== rt && +tt === rt.api.localId
    }

    function Ut() {
      xt || (xt = !0, (0, Dt.h)(Lt.r, (tt => {
        var rt, Bt;
        const kt = (0, Yt.e)(Lt.r, tt);
        if (!(0, Yt.c)(kt)) return;
        const Nt = kt;
        (0, St.d)(Nt.yB, nt) && Mt(Nt.FB, {
          icon: Nt.aB,
          level: Nt.CB,
          displayName: null !== (rt = Nt.pB) && void 0 !== rt ? rt : null,
          durationMs: null !== (Bt = Nt.sB) && void 0 !== Bt ? Bt : null
        })
      })), (0, Dt.h)(Lt.X, (tt => {
        const rt = (0, Yt.e)(Lt.X, tt);
        if (!(0, Yt.c)(rt)) return;
        const Bt = rt;
        (0, St.d)(Bt.yB, nt) && kt.c.remove(Bt.FB)
      })), (0, Dt.c)((() => {
        kt.c.clear()
      })), (0, St.i)((() => {
        kt.c.clear()
      })))
    }

    function Mt(tt, rt) {
      kt.c.update(tt, rt), dt.forEach((rt => {
        rt(tt)
      }))
    }
    const it = {
      localEffectUpdated: {
        watch: tt => dt.add(tt)
      }
    }
  },
  44356: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt
    });
    var kt = Bt(8095),
      St = Bt(8087),
      Nt = Bt(44007),
      gt = Bt(44019);
    const Lt = new Set(kt.eb),
      Yt = kt.eb.map((tt => (new TextEncoder).encode(tt))),
      Dt = new Map;

    function dt(tt, rt) {
      var Bt;
      return null === (Bt = Dt.get(tt)) || void 0 === Bt ? void 0 : Bt[rt]
    }(0, gt.h)(kt.Pc.NewOtherEntitySettings, (tt => {
      tt.payloadKind === St.oc.Msgpack && Yt.some((rt => function(tt, rt) {
        const Bt = rt[0];
        for (let kt = tt.indexOf(Bt); - 1 !== kt && kt + rt.length <= tt.length; kt = tt.indexOf(Bt, kt + 1)) {
          let Bt = 1;
          for (; Bt < rt.length && tt[kt + Bt] === rt[Bt];) Bt++;
          if (Bt === rt.length) return !0
        }
        return !1
      }(tt.payload, rt))) && function(tt) {
        if (null === tt || "object" !== typeof tt || null === tt.settings || "object" !== typeof tt.settings) return;
        const rt = String(tt.eId),
          Bt = tt.settings;
        let kt = Dt.get(rt);
        for (const St in Bt) {
          if (!Lt.has(St)) continue;
          const tt = Bt[St];
          null === tt || void 0 === tt ? kt && delete kt[St] : (kt ??= {}, kt[St] = tt)
        }
        kt && Dt.set(rt, kt)
      }((0, Nt.c)(tt.payload))
    })), (0, gt.c)((() => {
      Dt.clear()
    }))
  },
  44349: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      g: () => Yt,
      j: () => dt
    });
    var kt = Bt(2579),
      St = Bt(1588),
      Nt = Bt(44e3),
      gt = Bt(44005),
      Lt = Bt(44019);
    const Yt = new class {
      constructor() {
        this.members = new Map
      }
      apply(tt) {
        const rt = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kt of tt.qS) {
          let tt = this.members.get(kt.zS);
          if (tt || (tt = {
              name: null,
              settings: {}
            }, this.members.set(kt.zS, tt), rt.added.push(kt.zS)), null !== kt.lS && (tt.name = kt.lS), null !== kt.oS || kt.eS.length > 0) {
            const Bt = null === kt.oS ? {} : JSON.parse(kt.oS);
            Object.assign(tt.settings, Bt);
            for (const rt of kt.eS) delete tt.settings[rt], Bt[rt] = void 0;
            rt.settingChanges.push({
              playerId: kt.zS,
              settings: Bt
            })
          }
        }
        for (const kt of tt.HS) {
          const tt = this.members.get(kt);
          var Bt;
          if (tt) this.members.delete(kt), rt.removed.push({
            playerId: kt,
            name: null !== (Bt = tt.name) && void 0 !== Bt ? Bt : void 0
          })
        }
        return rt
      }
      has(tt) {
        return this.members.has(tt)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(tt) {
        var rt, Bt;
        return null !== (rt = null === (Bt = this.members.get(tt)) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : void 0
      }
      getSettings(tt) {
        var rt;
        return null === (rt = this.members.get(tt)) || void 0 === rt ? void 0 : rt.settings
      }
      getSetting(tt, rt) {
        var Bt;
        return null === (Bt = this.members.get(tt)) || void 0 === Bt ? void 0 : Bt.settings[rt]
      }
      clear() {
        this.members.clear()
      }
    };
    let Dt = {};

    function dt(tt) {
      return Dt[tt]
    }
    const xt = new St.d;

    function nt(tt) {
      return xt.add(tt)
    }

    function Ut(tt) {
      xt.callEach(tt, "a roster listener")
    }(0, Lt.h)(Nt.eb, (tt => {
      const rt = (0, gt.e)(Nt.eb, tt);
      if (void 0 === rt) return;
      const Bt = rt.qS.some((tt => {
          let {
            zS: rt,
            lS: Bt
          } = tt;
          return null !== Bt && Yt.has(rt) && Yt.getName(rt) !== Bt
        })),
        {
          added: St,
          removed: Lt,
          settingChanges: Dt
        } = Yt.apply(rt),
        dt = new Set;
      for (const kt of Dt)
        for (const tt in kt.settings) dt.add(tt);
      const xt = Bt || St.length > 0 || Lt.length > 0;
      (xt || dt.has("hideNameSeed")) && function() {
        const tt = new Map;
        for (const rt of Yt.ids()) {
          const Bt = Yt.getName(rt),
            kt = Yt.getSetting(rt, "hideNameSeed");
          void 0 !== Bt && void 0 !== kt && null !== kt && tt.set(Bt, kt)
        }
        kt.c.replaceAll(tt)
      }(), Ut({
        kind: "roster",
        members: xt,
        settings: dt
      })
    })), (0, Lt.h)(Nt.T, (tt => {
      const rt = (0, gt.e)(Nt.T, tt);
      if (void 0 !== rt) {
        for (const {
            nB: tt,
            UB: Bt,
            iB: kt
          }
          of rt) Dt[tt] = {
          ...Dt[tt],
          [Bt]: kt
        };
        Ut({
          kind: "cosmetics",
          updates: rt
        })
      }
    })), (0, Lt.c)((() => {
      Yt.clear(), Dt = {}, kt.c.clear(), Ut({
        kind: "reset",
        resume: !1
      })
    })), (0, Lt.e)((() => {
      Yt.clear(), Ut({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44360: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => ct,
      i: () => Wt,
      j: () => Ft,
      k: () => pt
    });
    var kt = Bt(1525),
      St = Bt(461),
      Nt = Bt(112),
      gt = Bt(8095),
      Lt = Bt(43977),
      Yt = Bt(43997),
      Dt = Bt(41968),
      dt = Bt(44356),
      xt = Bt(44349),
      nt = Bt(44005),
      Ut = Bt(44019);

    function Mt(tt) {
      let {
        deadEId: rt,
        killerEId: Bt,
        killerLifeformType: kt,
        withItem: St,
        killstreak: Nt
      } = tt;
      return {
        killer: Xt({
          eId: Bt,
          lifeformType: kt
        }),
        victim: Xt({
          eId: rt
        }),
        withItem: St,
        killstreak: Nt
      }
    }

    function it(tt) {
      let {
        killer: rt,
        victim: Bt,
        withItem: kt
      } = tt;
      return {
        killer: Xt(rt),
        victim: Xt(Bt),
        withItem: kt,
        killstreak: 0
      }
    }

    function Wt(tt) {
      Ot && Pt((() => "killed" === tt.kind ? Mt(tt.body) : it(tt.body)))
    }
    const ft = "#2727f1",
      Kt = "#912c2c";

    function Zt(tt, rt) {
      var Bt;
      return xt.g.has(tt) ? null === (Bt = xt.g.getSettings(tt)) || void 0 === Bt ? void 0 : Bt[rt] : (0, dt.e)(tt, rt)
    }

    function Xt(tt) {
      var rt, Bt, gt, Lt, dt;
      let {
        eId: nt,
        name: Ut,
        colour: Mt,
        lifeformType: it
      } = tt;
      if (void 0 === nt || null === nt || "" === nt) {
        const tt = Ut || null;
        return {
          id: null,
          shownName: tt,
          lifeformType: null === tt && null !== it && void 0 !== it ? it : null,
          colour: Mt || null,
          local: !1,
          realName: null
        }
      }
      const Wt = String(nt),
        Xt = null === (rt = (0, Dt.l)()) || void 0 === rt ? void 0 : rt.api,
        Qt = void 0 !== Xt && String(Xt.localId) === Wt,
        wt = null !== (Bt = xt.g.getName(Wt)) && void 0 !== Bt ? Bt : null,
        ht = null !== (gt = Zt(Wt, "hideNameSeed")) && void 0 !== gt ? gt : null;
      let Ot = null === wt ? null : (0, kt.c)(wt, !Nt.featureFlags.canSeeRealPlayerNames, ht) || null,
        jt = null;
      if (null === Ot && void 0 !== Xt) {
        const tt = Xt.getEntityType(Wt);
        "Player" !== tt && (Ot = (0, Yt.k)(Xt, +Wt) || null), jt = St.g.includes(tt) ? tt : null
      }
      return {
        id: Wt,
        shownName: Ot,
        lifeformType: null === Ot && null !== (Lt = null !== (dt = jt) && void 0 !== dt ? dt : it) && void 0 !== Lt ? Lt : null,
        colour: Mt || Zt(Wt, "killfeedColour") || (Qt ? ft : Kt),
        local: Qt,
        realName: wt
      }
    }
    const Qt = 32;
    let wt = [],
      ht = null,
      Ot = !1,
      jt = !1;

    function Pt(tt) {
      null === ht ? (wt.length === Qt && wt.shift(), wt.push(tt)) : ht(tt())
    }

    function ct() {
      jt || (jt = !0, (0, Ut.h)(gt.Pc.PlayerKilled, (tt => {
        const rt = (0, nt.f)(tt);
        (0, nt.c)(rt) && Pt((() => Mt(rt)))
      })), (0, Ut.h)(gt.Pc.CustomKillfeed, (tt => {
        const rt = (0, nt.f)(tt);
        (0, nt.c)(rt) && (0, nt.c)(rt.killer) && (0, nt.c)(rt.victim) && Pt((() => it(rt)))
      })), (0, Ut.c)((() => {
        wt = []
      })))
    }
    const bt = Object.freeze([0, 0, 0]),
      mt = [0, 0, 0],
      yt = [0, 0, 0],
      Ft = {
        kill: {
          watch(tt) {
            if (Ot = !0, 0 === wt.length) return ht = tt, () => {
              Ot = !1, ht = null
            };
            const rt = setTimeout((() => {
              const rt = wt;
              wt = [], ht = tt;
              for (const kt of rt) try {
                tt(kt())
              } catch (Bt) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Bt)
              }
            }), 0);
            return () => {
              clearTimeout(rt), Ot = !1, ht = null
            }
          }
        }
      },
      pt = {
        localPos() {
          const tt = (0, Dt.l)();
          if (null === tt) return bt;
          const rt = tt.api.apiView;
          for (let Bt = 0; Bt < 3; Bt++) mt[Bt] = Lt.u.localPos(rt, 0, Bt);
          return mt
        },
        targetedBlockPos() {
          const tt = (0, Dt.l)();
          if (null === tt || Lt.u.targetBlockId(tt.api.apiView, 0) === Lt.cd) return null;
          for (let rt = 0; rt < 3; rt++) yt[rt] = Lt.u.targetBlock(tt.api.apiView, 0, rt);
          return yt
        }
      }
  },
  41610: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      f: () => St,
      g: () => Nt
    });
    const kt = 1024,
      St = 1024 * kt;

    function Nt(tt) {
      return (tt / St).toFixed(1)
    }
  },
  44358: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      f: () => St,
      g: () => gt
    });
    var kt = Bt(44170);
    const St = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let Nt = 0;

    function gt() {
      Nt++
    }
    class Lt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Nt;
        this.menus = tt, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = tt()
      }
      blurred(tt) {
        this.blurAtMs = tt
      }
      focused(tt) {
        this.focusAtMs = tt
      }
      lockChanged(tt, rt, Bt) {
        this.lockLostAtMs = !tt && rt ? Bt : -1, tt && (this.menusSeen = this.menus())
      }
      shown(tt) {
        this.lastShowMs = tt, this.menusSeen = this.menus()
      }
      causeAt(tt) {
        const rt = rt => rt >= 0 && rt >= this.lastShowMs && tt - rt <= 3e3 ? tt - rt : NaN,
          Bt = this.focusAtMs > this.blurAtMs && this.focusAtMs <= tt ? NaN : rt(this.blurAtMs),
          kt = rt(this.lockLostAtMs);
        let St = "none";
        return Number.isNaN(kt) || this.menus() === this.menusSeen ? !Number.isNaN(kt) && (Number.isNaN(Bt) || this.lockLostAtMs <= this.blurAtMs) ? St = "lock_loss_first" : Number.isNaN(Bt) || (St = "blur") : St = "lock_loss_menu", {
          reason: St,
          blurToHideMs: Bt,
          lockLossToHideMs: kt
        }
      }
      listen() {
        const tt = tt => {
            this.blurred(tt.timeStamp)
          },
          rt = tt => {
            this.focused(tt.timeStamp)
          };
        window.addEventListener("blur", tt), window.addEventListener("focus", rt);
        const Bt = (0, kt.F)(((tt, rt) => {
          this.lockChanged(tt, (0, kt.k)(), rt)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", tt), window.removeEventListener("focus", rt), Bt()
        }
      }
      stop() {
        var tt;
        null === (tt = this.unlisten) || void 0 === tt || tt.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);