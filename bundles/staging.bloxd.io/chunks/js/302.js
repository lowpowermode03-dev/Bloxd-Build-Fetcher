export const id = 302;
export const ids = [302];
export const modules = {
  44310: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      f: () => KI
    });
    var AI = eI(2544);
    let XI = !1;

    function aI() {
      XI = !0
    }

    function KI() {
      XI && (XI = !1, (0, AI.c)())
    }
  },
  42105: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => KI,
      h: () => SI
    });
    let AI = !1;
    const XI = [];

    function aI() {
      return AI
    }

    function KI(II) {
      if (AI === II) return !1;
      AI = II;
      for (const LI of XI) LI();
      return !0
    }

    function SI(II) {
      XI.push(II)
    }
  },
  44307: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      f: () => aI,
      h: () => SI
    });
    var AI = eI(43890),
      XI = eI(41814);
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

    function aI(II) {
      if (II.queries.drawCensus() < AI.Db.BYTES) return null;
      const LI = II.memoryData(II.scratch(), AI.Db.BYTES, 4, "the draw census");
      return null === LI ? null : {
        terrainOpaque: AI.Db.terrainOpaque(LI, 0),
        terrainTransparent: AI.Db.terrainTransparent(LI, 0),
        terrainPack: AI.Db.terrainPack(LI, 0),
        earthSky: AI.Db.earthSky(LI, 0),
        skyMeshes: AI.Db.skyMeshes(LI, 0),
        regular: AI.Db.regular(LI, 0),
        thin: AI.Db.thin(LI, 0),
        line: AI.Db.line(LI, 0),
        text: AI.Db.text(LI, 0),
        particles: AI.Db.particles(LI, 0),
        terrainParts: AI.Db.terrainParts(LI, 0),
        terrainCompiling: AI.Db.terrainCompiling(LI, 0),
        ringCopiesMax: AI.Db.ringCopiesMax(LI, 0),
        ringBusyWrites: AI.Db.ringBusyWrites(LI, 0),
        glCalls: AI.Db.glCalls(LI, 0),
        glDraws: AI.Db.glDraws(LI, 0),
        glBufferBinds: AI.Db.glBufferBinds(LI, 0),
        glRangeBinds: AI.Db.glRangeBinds(LI, 0),
        glAttributes: AI.Db.glAttributes(LI, 0),
        glUniforms: AI.Db.glUniforms(LI, 0),
        glBufferWrites: AI.Db.glBufferWrites(LI, 0),
        glBufferBytes: AI.Db.glBufferBytes(LI, 0),
        glTextureUploads: AI.Db.glTextureUploads(LI, 0),
        glTextureBytes: AI.Db.glTextureBytes(LI, 0),
        glPrograms: AI.Db.glPrograms(LI, 0),
        glTextureBinds: AI.Db.glTextureBinds(LI, 0)
      }
    }

    function KI(II) {
      const {
        terrainOpaque: LI,
        terrainTransparent: eI,
        earthSky: AI,
        skyMeshes: XI,
        regular: aI,
        thin: KI,
        line: SI,
        text: fI,
        particles: GI
      } = II;
      return LI + eI + AI + XI + aI + KI + SI + fI + GI
    }

    function SI() {
      const II = (0, XI.l)();
      return !0 === (null === II || void 0 === II ? void 0 : II.isCoreRunning) ? function(II) {
        const LI = aI(II);
        if (null === LI) return [];
        const {
          terrainOpaque: eI,
          terrainTransparent: AI,
          terrainPack: XI,
          earthSky: SI,
          skyMeshes: fI,
          regular: GI,
          thin: uI,
          line: yI,
          text: TI,
          particles: HI
        } = LI;
        return [{
          label: "Drawn",
          value: `${KI(LI)}`
        }, {
          label: "Terrain",
          value: `${eI} opaque / ${AI} transparent (${XI} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${GI} / ${uI}`
        }, {
          label: "Text / Lines",
          value: `${TI} / ${yI}`
        }, {
          label: "Sky / Particles",
          value: `${SI+fI} / ${HI}`
        }]
      }(II.api) : []
    }
  },
  44273: (II, LI, eI) => {
    eI.d(LI, {
      b: () => cI,
      e: () => HI,
      g: () => vI
    });
    var AI = eI(2548),
      XI = eI(12602),
      aI = eI(1570),
      KI = eI(41814),
      SI = eI(43921),
      fI = eI(43926),
      GI = eI(43942);
    const uI = new aI.d;
    let yI = !1;

    function TI(II) {
      const LI = (0, KI.l)();
      return null !== LI && +II === LI.api.localId
    }

    function HI() {
      yI || (yI = !0, (0, GI.n)(SI.n, (II => {
        var LI, eI;
        const AI = (0, fI.c)(SI.n, II);
        if (!(0, fI.b)(AI)) return;
        const aI = AI;
        (0, XI.d)(aI.mI, TI) && vI(aI.UI, {
          icon: aI.WI,
          level: aI.lI,
          displayName: null !== (LI = aI.sI) && void 0 !== LI ? LI : null,
          durationMs: null !== (eI = aI.FI) && void 0 !== eI ? eI : null
        })
      })), (0, GI.n)(SI.P, (II => {
        const LI = (0, fI.c)(SI.P, II);
        if (!(0, fI.b)(LI)) return;
        const eI = LI;
        (0, XI.d)(eI.mI, TI) && AI.e.remove(eI.UI)
      })), (0, GI.i)((() => {
        AI.e.clear()
      })), (0, XI.l)((() => {
        AI.e.clear()
      })))
    }

    function vI(II, LI) {
      AI.e.update(II, LI), uI.forEach((LI => {
        LI(II)
      }))
    }
    const cI = {
      localEffectUpdated: {
        watch: II => uI.add(II)
      }
    }
  },
  44277: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI
    });
    var AI = eI(7679),
      XI = eI(7670),
      aI = eI(43934),
      KI = eI(43942);
    const SI = new Set(AI.U),
      fI = AI.U.map((II => (new TextEncoder).encode(II))),
      GI = new Map;

    function uI(II, LI) {
      var eI;
      return null === (eI = GI.get(II)) || void 0 === eI ? void 0 : eI[LI]
    }(0, KI.n)(AI.Bc.NewOtherEntitySettings, (II => {
      II.payloadKind === XI.oc.Msgpack && fI.some((LI => function(II, LI) {
        const eI = LI[0];
        for (let AI = II.indexOf(eI); - 1 !== AI && AI + LI.length <= II.length; AI = II.indexOf(eI, AI + 1)) {
          let eI = 1;
          for (; eI < LI.length && II[AI + eI] === LI[eI];) eI++;
          if (eI === LI.length) return !0
        }
        return !1
      }(II.payload, LI))) && function(II) {
        if (null === II || "object" !== typeof II || null === II.settings || "object" !== typeof II.settings) return;
        const LI = String(II.eId),
          eI = II.settings;
        let AI = GI.get(LI);
        for (const XI in eI) {
          if (!SI.has(XI)) continue;
          const II = eI[XI];
          null === II || void 0 === II ? AI && delete AI[XI] : (AI ??= {}, AI[XI] = II)
        }
        AI && GI.set(LI, AI)
      }((0, aI.b)(II.payload))
    })), (0, KI.i)((() => {
      GI.clear()
    }))
  },
  44271: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      c: () => fI,
      d: () => uI
    });
    var AI = eI(2538),
      XI = eI(1570),
      aI = eI(43921),
      KI = eI(43926),
      SI = eI(43942);
    const fI = new class {
      constructor() {
        this.members = new Map
      }
      apply(II) {
        const LI = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const AI of II.jA) {
          let II = this.members.get(AI.QA);
          if (II || (II = {
              name: null,
              settings: {}
            }, this.members.set(AI.QA, II), LI.added.push(AI.QA)), null !== AI.iA && (II.name = AI.iA), null !== AI.VA || AI.EA.length > 0) {
            const eI = null === AI.VA ? {} : JSON.parse(AI.VA);
            Object.assign(II.settings, eI);
            for (const LI of AI.EA) delete II.settings[LI], eI[LI] = void 0;
            LI.settingChanges.push({
              playerId: AI.QA,
              settings: eI
            })
          }
        }
        for (const AI of II.xA) {
          const II = this.members.get(AI);
          var eI;
          if (II) this.members.delete(AI), LI.removed.push({
            playerId: AI,
            name: null !== (eI = II.name) && void 0 !== eI ? eI : void 0
          })
        }
        return LI
      }
      has(II) {
        return this.members.has(II)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(II) {
        var LI, eI;
        return null !== (LI = null === (eI = this.members.get(II)) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : void 0
      }
      getSettings(II) {
        var LI;
        return null === (LI = this.members.get(II)) || void 0 === LI ? void 0 : LI.settings
      }
      getSetting(II, LI) {
        var eI;
        return null === (eI = this.members.get(II)) || void 0 === eI ? void 0 : eI.settings[LI]
      }
      clear() {
        this.members.clear()
      }
    };
    let GI = {};

    function uI(II) {
      return GI[II]
    }
    const yI = new XI.d;

    function TI(II) {
      return yI.add(II)
    }

    function HI(II) {
      yI.callEach(II, "a roster listener")
    }(0, SI.n)(aI._, (II => {
      const LI = (0, KI.c)(aI._, II);
      if (void 0 === LI) return;
      const eI = LI.jA.some((II => {
          let {
            QA: LI,
            iA: eI
          } = II;
          return null !== eI && fI.has(LI) && fI.getName(LI) !== eI
        })),
        {
          added: XI,
          removed: SI,
          settingChanges: GI
        } = fI.apply(LI),
        uI = new Set;
      for (const AI of GI)
        for (const II in AI.settings) uI.add(II);
      const yI = eI || XI.length > 0 || SI.length > 0;
      (yI || uI.has("hideNameSeed")) && function() {
        const II = new Map;
        for (const LI of fI.ids()) {
          const eI = fI.getName(LI),
            AI = fI.getSetting(LI, "hideNameSeed");
          void 0 !== eI && void 0 !== AI && null !== AI && II.set(eI, AI)
        }
        AI.c.replaceAll(II)
      }(), HI({
        kind: "roster",
        members: yI,
        settings: uI
      })
    })), (0, SI.n)(aI.M, (II => {
      const LI = (0, KI.c)(aI.M, II);
      if (void 0 !== LI) {
        for (const {
            YI: II,
            rI: eI,
            RI: AI
          }
          of LI) GI[II] = {
          ...GI[II],
          [eI]: AI
        };
        HI({
          kind: "cosmetics",
          updates: LI
        })
      }
    })), (0, SI.i)((() => {
      fI.clear(), GI = {}, AI.c.clear(), HI({
        kind: "reset",
        resume: !1
      })
    })), (0, SI.j)((() => {
      fI.clear(), HI({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44288: (II, LI, eI) => {
    eI.d(LI, {
      d: () => WI,
      e: () => JI,
      g: () => DI,
      k: () => OI
    });
    var AI = eI(1518),
      XI = eI(716),
      aI = eI(121),
      KI = eI(7679),
      SI = eI(43890),
      fI = eI(43913),
      GI = eI(41814),
      uI = eI(44277),
      yI = eI(44271),
      TI = eI(43926),
      HI = eI(43942);

    function vI(II) {
      let {
        deadEId: LI,
        killerEId: eI,
        killerLifeformType: AI,
        withItem: XI,
        killstreak: aI
      } = II;
      return {
        killer: zI({
          eId: eI,
          lifeformType: AI
        }),
        victim: zI({
          eId: LI
        }),
        withItem: XI,
        killstreak: aI
      }
    }

    function cI(II) {
      let {
        killer: LI,
        victim: eI,
        withItem: AI
      } = II;
      return {
        killer: zI(LI),
        victim: zI(eI),
        withItem: AI,
        killstreak: 0
      }
    }

    function JI(II) {
      mI && sI((() => "killed" === II.kind ? vI(II.body) : cI(II.body)))
    }
    const BI = "#2727f1",
      hI = "#912c2c";

    function pI(II, LI) {
      var eI;
      return yI.c.has(II) ? null === (eI = yI.c.getSettings(II)) || void 0 === eI ? void 0 : eI[LI] : (0, uI.e)(II, LI)
    }

    function zI(II) {
      var LI, eI, KI, SI, uI;
      let {
        eId: TI,
        name: HI,
        colour: vI,
        lifeformType: cI
      } = II;
      if (void 0 === TI || null === TI || "" === TI) {
        const II = HI || null;
        return {
          id: null,
          shownName: II,
          lifeformType: null === II && null !== cI && void 0 !== cI ? cI : null,
          colour: vI || null,
          local: !1,
          realName: null
        }
      }
      const JI = String(TI),
        zI = null === (LI = (0, GI.l)()) || void 0 === LI ? void 0 : LI.api,
        dI = void 0 !== zI && String(zI.localId) === JI,
        CI = null !== (eI = yI.c.getName(JI)) && void 0 !== eI ? eI : null,
        wI = null !== (KI = pI(JI, "hideNameSeed")) && void 0 !== KI ? KI : null;
      let mI = null === CI ? null : (0, AI.d)(CI, !aI.featureFlags.canSeeRealPlayerNames, wI) || null,
        UI = null;
      if (null === mI && void 0 !== zI) {
        const II = zI.getEntityType(JI);
        "Player" !== II && (mI = (0, fI.h)(zI, +JI) || null), UI = XI.i.includes(II) ? II : null
      }
      return {
        id: JI,
        shownName: mI,
        lifeformType: null === mI && null !== (SI = null !== (uI = UI) && void 0 !== uI ? uI : cI) && void 0 !== SI ? SI : null,
        colour: vI || pI(JI, "killfeedColour") || (dI ? BI : hI),
        local: dI,
        realName: CI
      }
    }
    const dI = 32;
    let CI = [],
      wI = null,
      mI = !1,
      UI = !1;

    function sI(II) {
      null === wI ? (CI.length === dI && CI.shift(), CI.push(II)) : wI(II())
    }

    function WI() {
      UI || (UI = !0, (0, HI.n)(KI.Bc.PlayerKilled, (II => {
        const LI = (0, TI.e)(II);
        (0, TI.b)(LI) && sI((() => vI(LI)))
      })), (0, HI.n)(KI.Bc.CustomKillfeed, (II => {
        const LI = (0, TI.e)(II);
        (0, TI.b)(LI) && (0, TI.b)(LI.killer) && (0, TI.b)(LI.victim) && sI((() => cI(LI)))
      })), (0, HI.i)((() => {
        CI = []
      })))
    }
    const FI = Object.freeze([0, 0, 0]),
      lI = [0, 0, 0],
      nI = [0, 0, 0],
      DI = {
        kill: {
          watch(II) {
            if (mI = !0, 0 === CI.length) return wI = II, () => {
              mI = !1, wI = null
            };
            const LI = setTimeout((() => {
              const LI = CI;
              CI = [], wI = II;
              for (const AI of LI) try {
                II(AI())
              } catch (eI) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", eI)
              }
            }), 0);
            return () => {
              clearTimeout(LI), mI = !1, wI = null
            }
          }
        }
      },
      OI = {
        localPos() {
          const II = (0, GI.l)();
          if (null === II) return FI;
          const LI = II.api.apiView;
          for (let eI = 0; eI < 3; eI++) lI[eI] = SI.u.localPos(LI, 0, eI);
          return lI
        },
        targetedBlockPos() {
          const II = (0, GI.l)();
          if (null === II || SI.u.targetBlockId(II.api.apiView, 0) === SI.md) return null;
          for (let LI = 0; LI < 3; LI++) nI[LI] = SI.u.targetBlock(II.api.apiView, 0, LI);
          return nI
        }
      }
  },
  41442: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      g: () => XI,
      i: () => aI
    });
    const AI = 1024,
      XI = 1024 * AI;

    function aI(II) {
      return (II / XI).toFixed(1)
    }
  },
  44286: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      e: () => XI,
      i: () => KI
    });
    var AI = eI(44082);
    const XI = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let aI = 0;

    function KI() {
      aI++
    }
    class SI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => aI;
        this.menus = II, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = II()
      }
      blurred(II) {
        this.blurAtMs = II
      }
      focused(II) {
        this.focusAtMs = II
      }
      lockChanged(II, LI, eI) {
        this.lockLostAtMs = !II && LI ? eI : -1, II && (this.menusSeen = this.menus())
      }
      shown(II) {
        this.lastShowMs = II, this.menusSeen = this.menus()
      }
      causeAt(II) {
        const LI = LI => LI >= 0 && LI >= this.lastShowMs && II - LI <= 3e3 ? II - LI : NaN,
          eI = this.focusAtMs > this.blurAtMs && this.focusAtMs <= II ? NaN : LI(this.blurAtMs),
          AI = LI(this.lockLostAtMs);
        let XI = "none";
        return Number.isNaN(AI) || this.menus() === this.menusSeen ? !Number.isNaN(AI) && (Number.isNaN(eI) || this.lockLostAtMs <= this.blurAtMs) ? XI = "lock_loss_first" : Number.isNaN(eI) || (XI = "blur") : XI = "lock_loss_menu", {
          reason: XI,
          blurToHideMs: eI,
          lockLossToHideMs: AI
        }
      }
      listen() {
        const II = II => {
            this.blurred(II.timeStamp)
          },
          LI = II => {
            this.focused(II.timeStamp)
          };
        window.addEventListener("blur", II), window.addEventListener("focus", LI);
        const eI = (0, AI.C)(((II, LI) => {
          this.lockChanged(II, (0, AI.g)(), LI)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", II), window.removeEventListener("focus", LI), eI()
        }
      }
      stop() {
        var II;
        null === (II = this.unlisten) || void 0 === II || II.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);