export const id = 295;
export const ids = [295];
export const modules = {
  43914: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      g: () => lE
    });
    var uE = XE(2642);
    let OE = !1;

    function pE() {
      OE = !0
    }

    function lE() {
      OE && (OE = !1, (0, uE.d)())
    }
  },
  41715: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      f: () => lE,
      h: () => UE
    });
    let uE = !1;
    const OE = [];

    function pE() {
      return uE
    }

    function lE(EE) {
      if (uE === EE) return !1;
      uE = EE;
      for (const mE of OE) mE();
      return !0
    }

    function UE(EE) {
      OE.push(EE)
    }
  },
  43906: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => pE,
      k: () => UE
    });
    var uE = XE(43524),
      OE = XE(41428);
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

    function pE(EE) {
      if (EE.queries.drawCensus() < uE.yb.BYTES) return null;
      const mE = EE.memoryData(EE.scratch(), uE.yb.BYTES, 4, "the draw census");
      return null === mE ? null : {
        terrainOpaque: uE.yb.terrainOpaque(mE, 0),
        terrainTransparent: uE.yb.terrainTransparent(mE, 0),
        terrainPack: uE.yb.terrainPack(mE, 0),
        earthSky: uE.yb.earthSky(mE, 0),
        skyMeshes: uE.yb.skyMeshes(mE, 0),
        regular: uE.yb.regular(mE, 0),
        thin: uE.yb.thin(mE, 0),
        line: uE.yb.line(mE, 0),
        text: uE.yb.text(mE, 0),
        particles: uE.yb.particles(mE, 0),
        terrainParts: uE.yb.terrainParts(mE, 0),
        terrainCompiling: uE.yb.terrainCompiling(mE, 0),
        ringCopiesMax: uE.yb.ringCopiesMax(mE, 0),
        ringBusyWrites: uE.yb.ringBusyWrites(mE, 0),
        glCalls: uE.yb.glCalls(mE, 0),
        glDraws: uE.yb.glDraws(mE, 0),
        glBufferBinds: uE.yb.glBufferBinds(mE, 0),
        glRangeBinds: uE.yb.glRangeBinds(mE, 0),
        glAttributes: uE.yb.glAttributes(mE, 0),
        glUniforms: uE.yb.glUniforms(mE, 0),
        glBufferWrites: uE.yb.glBufferWrites(mE, 0),
        glBufferBytes: uE.yb.glBufferBytes(mE, 0),
        glTextureUploads: uE.yb.glTextureUploads(mE, 0),
        glTextureBytes: uE.yb.glTextureBytes(mE, 0),
        glPrograms: uE.yb.glPrograms(mE, 0),
        glTextureBinds: uE.yb.glTextureBinds(mE, 0)
      }
    }

    function lE(EE) {
      const {
        terrainOpaque: mE,
        terrainTransparent: XE,
        earthSky: uE,
        skyMeshes: OE,
        regular: pE,
        thin: lE,
        line: UE,
        text: DE,
        particles: qE
      } = EE;
      return mE + XE + uE + OE + pE + lE + UE + DE + qE
    }

    function UE() {
      const EE = (0, OE.f)();
      return !0 === (null === EE || void 0 === EE ? void 0 : EE.isCoreRunning) ? function(EE) {
        const mE = pE(EE);
        if (null === mE) return [];
        const {
          terrainOpaque: XE,
          terrainTransparent: uE,
          terrainPack: OE,
          earthSky: UE,
          skyMeshes: DE,
          regular: qE,
          thin: CE,
          line: IE,
          text: cE,
          particles: LE
        } = mE;
        return [{
          label: "Drawn",
          value: `${lE(mE)}`
        }, {
          label: "Terrain",
          value: `${XE} opaque / ${uE} transparent (${OE} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${qE} / ${CE}`
        }, {
          label: "Text / Lines",
          value: `${cE} / ${IE}`
        }, {
          label: "Sky / Particles",
          value: `${UE+DE} / ${LE}`
        }]
      }(EE.api) : []
    }
  },
  43883: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => eE,
      e: () => LE,
      h: () => ME
    });
    var uE = XE(2647),
      OE = XE(12553),
      pE = XE(1652),
      lE = XE(41428),
      UE = XE(43546),
      DE = XE(43553),
      qE = XE(43571);
    const CE = new pE.c;
    let IE = !1;

    function cE(EE) {
      const mE = (0, lE.f)();
      return null !== mE && +EE === mE.api.localId
    }

    function LE() {
      IE || (IE = !0, (0, qE.o)(UE.o, (EE => {
        var mE, XE;
        const uE = (0, DE.f)(UE.o, EE);
        if (!(0, DE.b)(uE)) return;
        const pE = uE;
        (0, OE.b)(pE.GE, cE) && ME(pE.vE, {
          icon: pE.VE,
          level: pE.kE,
          displayName: null !== (mE = pE.nE) && void 0 !== mE ? mE : null,
          durationMs: null !== (XE = pE.YE) && void 0 !== XE ? XE : null
        })
      })), (0, qE.o)(UE.T, (EE => {
        const mE = (0, DE.f)(UE.T, EE);
        if (!(0, DE.b)(mE)) return;
        const XE = mE;
        (0, OE.b)(XE.GE, cE) && uE.d.remove(XE.vE)
      })), (0, qE.g)((() => {
        uE.d.clear()
      })), (0, OE.i)((() => {
        uE.d.clear()
      })))
    }

    function ME(EE, mE) {
      uE.d.update(EE, mE), CE.forEach((mE => {
        mE(EE)
      }))
    }
    const eE = {
      localEffectUpdated: {
        watch: EE => CE.add(EE)
      }
    }
  },
  43887: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE
    });
    var uE = XE(7849),
      OE = XE(7843),
      pE = XE(43559),
      lE = XE(43571);
    const UE = new Set(uE._),
      DE = uE._.map((EE => (new TextEncoder).encode(EE))),
      qE = new Map;

    function CE(EE, mE) {
      var XE;
      return null === (XE = qE.get(EE)) || void 0 === XE ? void 0 : XE[mE]
    }(0, lE.o)(uE.Fc.NewOtherEntitySettings, (EE => {
      EE.payloadKind === OE.xc.Msgpack && DE.some((mE => function(EE, mE) {
        const XE = mE[0];
        for (let uE = EE.indexOf(XE); - 1 !== uE && uE + mE.length <= EE.length; uE = EE.indexOf(XE, uE + 1)) {
          let XE = 1;
          for (; XE < mE.length && EE[uE + XE] === mE[XE];) XE++;
          if (XE === mE.length) return !0
        }
        return !1
      }(EE.payload, mE))) && function(EE) {
        if (null === EE || "object" !== typeof EE || null === EE.settings || "object" !== typeof EE.settings) return;
        const mE = String(EE.eId),
          XE = EE.settings;
        let uE = qE.get(mE);
        for (const OE in XE) {
          if (!UE.has(OE)) continue;
          const EE = XE[OE];
          null === EE || void 0 === EE ? uE && delete uE[OE] : (uE ??= {}, uE[OE] = EE)
        }
        uE && qE.set(mE, uE)
      }((0, pE.e)(EE.payload))
    })), (0, lE.g)((() => {
      qE.clear()
    }))
  },
  43876: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE,
      h: () => DE,
      l: () => CE
    });
    var uE = XE(2633),
      OE = XE(1652),
      pE = XE(43546),
      lE = XE(43553),
      UE = XE(43571);
    const DE = new class {
      constructor() {
        this.members = new Map
      }
      apply(EE) {
        const mE = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const uE of EE.hE) {
          let EE = this.members.get(uE.jE);
          if (EE || (EE = {
              name: null,
              settings: {}
            }, this.members.set(uE.jE, EE), mE.added.push(uE.jE)), null !== uE.zE && (EE.name = uE.zE), null !== uE.QE || uE.SE.length > 0) {
            const XE = null === uE.QE ? {} : JSON.parse(uE.QE);
            Object.assign(EE.settings, XE);
            for (const mE of uE.SE) delete EE.settings[mE], XE[mE] = void 0;
            mE.settingChanges.push({
              playerId: uE.jE,
              settings: XE
            })
          }
        }
        for (const uE of EE.iE) {
          const EE = this.members.get(uE);
          var XE;
          if (EE) this.members.delete(uE), mE.removed.push({
            playerId: uE,
            name: null !== (XE = EE.name) && void 0 !== XE ? XE : void 0
          })
        }
        return mE
      }
      has(EE) {
        return this.members.has(EE)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(EE) {
        var mE, XE;
        return null !== (mE = null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : void 0
      }
      getSettings(EE) {
        var mE;
        return null === (mE = this.members.get(EE)) || void 0 === mE ? void 0 : mE.settings
      }
      getSetting(EE, mE) {
        var XE;
        return null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.settings[mE]
      }
      clear() {
        this.members.clear()
      }
    };
    let qE = {};

    function CE(EE) {
      return qE[EE]
    }
    const IE = new OE.c;

    function cE(EE) {
      return IE.add(EE)
    }

    function LE(EE) {
      IE.callEach(EE, "a roster listener")
    }(0, UE.o)(pE.db, (EE => {
      const mE = (0, lE.f)(pE.db, EE);
      if (void 0 === mE) return;
      const XE = mE.hE.some((EE => {
          let {
            jE: mE,
            zE: XE
          } = EE;
          return null !== XE && DE.has(mE) && DE.getName(mE) !== XE
        })),
        {
          added: OE,
          removed: UE,
          settingChanges: qE
        } = DE.apply(mE),
        CE = new Set;
      for (const uE of qE)
        for (const EE in uE.settings) CE.add(EE);
      const IE = XE || OE.length > 0 || UE.length > 0;
      (IE || CE.has("hideNameSeed")) && function() {
        const EE = new Map;
        for (const mE of DE.ids()) {
          const XE = DE.getName(mE),
            uE = DE.getSetting(mE, "hideNameSeed");
          void 0 !== XE && void 0 !== uE && null !== uE && EE.set(XE, uE)
        }
        uE.b.replaceAll(EE)
      }(), LE({
        kind: "roster",
        members: IE,
        settings: CE
      })
    })), (0, UE.o)(pE.P, (EE => {
      const mE = (0, lE.f)(pE.P, EE);
      if (void 0 !== mE) {
        for (const {
            nm: EE,
            Vm: XE,
            Ym: uE
          }
          of mE) qE[EE] = {
          ...qE[EE],
          [XE]: uE
        };
        LE({
          kind: "cosmetics",
          updates: mE
        })
      }
    })), (0, UE.g)((() => {
      DE.clear(), qE = {}, uE.b.clear(), LE({
        kind: "reset",
        resume: !1
      })
    })), (0, UE.k)((() => {
      DE.clear(), LE({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43894: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => QE,
      h: () => AE,
      k: () => RE,
      m: () => BE
    });
    var uE = XE(1595),
      OE = XE(743),
      pE = XE(129),
      lE = XE(7849),
      UE = XE(43524),
      DE = XE(43542),
      qE = XE(41428),
      CE = XE(43887),
      IE = XE(43876),
      cE = XE(43553),
      LE = XE(43571);

    function ME(EE) {
      let {
        deadEId: mE,
        killerEId: XE,
        killerLifeformType: uE,
        withItem: OE,
        killstreak: pE
      } = EE;
      return {
        killer: TE({
          eId: XE,
          lifeformType: uE
        }),
        victim: TE({
          eId: mE
        }),
        withItem: OE,
        killstreak: pE
      }
    }

    function eE(EE) {
      let {
        killer: mE,
        victim: XE,
        withItem: uE
      } = EE;
      return {
        killer: TE(mE),
        victim: TE(XE),
        withItem: uE,
        killstreak: 0
      }
    }

    function AE(EE) {
      hE && zE((() => "killed" === EE.kind ? ME(EE.body) : eE(EE.body)))
    }
    const PE = "#2727f1",
      oE = "#912c2c";

    function JE(EE, mE) {
      var XE;
      return IE.h.has(EE) ? null === (XE = IE.h.getSettings(EE)) || void 0 === XE ? void 0 : XE[mE] : (0, CE.c)(EE, mE)
    }

    function TE(EE) {
      var mE, XE, lE, UE, CE;
      let {
        eId: cE,
        name: LE,
        colour: ME,
        lifeformType: eE
      } = EE;
      if (void 0 === cE || null === cE || "" === cE) {
        const EE = LE || null;
        return {
          id: null,
          shownName: EE,
          lifeformType: null === EE && null !== eE && void 0 !== eE ? eE : null,
          colour: ME || null,
          local: !1,
          realName: null
        }
      }
      const AE = String(cE),
        TE = null === (mE = (0, qE.f)()) || void 0 === mE ? void 0 : mE.api,
        yE = void 0 !== TE && String(TE.localId) === AE,
        bE = null !== (XE = IE.h.getName(AE)) && void 0 !== XE ? XE : null,
        HE = null !== (lE = JE(AE, "hideNameSeed")) && void 0 !== lE ? lE : null;
      let hE = null === bE ? null : (0, uE.e)(bE, !pE.featureFlags.canSeeRealPlayerNames, HE) || null,
        jE = null;
      if (null === hE && void 0 !== TE) {
        const EE = TE.getEntityType(AE);
        "Player" !== EE && (hE = (0, DE.h)(TE, +AE) || null), jE = OE.g.includes(EE) ? EE : null
      }
      return {
        id: AE,
        shownName: hE,
        lifeformType: null === hE && null !== (UE = null !== (CE = jE) && void 0 !== CE ? CE : eE) && void 0 !== UE ? UE : null,
        colour: ME || JE(AE, "killfeedColour") || (yE ? PE : oE),
        local: yE,
        realName: bE
      }
    }
    const yE = 32;
    let bE = [],
      HE = null,
      hE = !1,
      jE = !1;

    function zE(EE) {
      null === HE ? (bE.length === yE && bE.shift(), bE.push(EE)) : HE(EE())
    }

    function QE() {
      jE || (jE = !0, (0, LE.o)(lE.Fc.PlayerKilled, (EE => {
        const mE = (0, cE.g)(EE);
        (0, cE.b)(mE) && zE((() => ME(mE)))
      })), (0, LE.o)(lE.Fc.CustomKillfeed, (EE => {
        const mE = (0, cE.g)(EE);
        (0, cE.b)(mE) && (0, cE.b)(mE.killer) && (0, cE.b)(mE.victim) && zE((() => eE(mE)))
      })), (0, LE.g)((() => {
        bE = []
      })))
    }
    const SE = Object.freeze([0, 0, 0]),
      iE = [0, 0, 0],
      sE = [0, 0, 0],
      RE = {
        kill: {
          watch(EE) {
            if (hE = !0, 0 === bE.length) return HE = EE, () => {
              hE = !1, HE = null
            };
            const mE = setTimeout((() => {
              const mE = bE;
              bE = [], HE = EE;
              for (const uE of mE) try {
                EE(uE())
              } catch (XE) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", XE)
              }
            }), 0);
            return () => {
              clearTimeout(mE), hE = !1, HE = null
            }
          }
        }
      },
      BE = {
        localPos() {
          const EE = (0, qE.f)();
          if (null === EE) return SE;
          const mE = EE.api.apiView;
          for (let XE = 0; XE < 3; XE++) iE[XE] = UE.s.localPos(mE, 0, XE);
          return iE
        },
        targetedBlockPos() {
          const EE = (0, qE.f)();
          if (null === EE || UE.s.targetBlockId(EE.api.apiView, 0) === UE.jd) return null;
          for (let mE = 0; mE < 3; mE++) sE[mE] = UE.s.targetBlock(EE.api.apiView, 0, mE);
          return sE
        }
      }
  },
  41090: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE,
      h: () => pE
    });
    const uE = 1024,
      OE = 1024 * uE;

    function pE(EE) {
      return (EE / OE).toFixed(1)
    }
  },
  43889: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      h: () => OE,
      j: () => lE
    });
    var uE = XE(43704);
    const OE = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let pE = 0;

    function lE() {
      pE++
    }
    class UE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => pE;
        this.menus = EE, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = EE()
      }
      blurred(EE) {
        this.blurAtMs = EE
      }
      focused(EE) {
        this.focusAtMs = EE
      }
      lockChanged(EE, mE, XE) {
        this.lockLostAtMs = !EE && mE ? XE : -1, EE && (this.menusSeen = this.menus())
      }
      shown(EE) {
        this.lastShowMs = EE, this.menusSeen = this.menus()
      }
      causeAt(EE) {
        const mE = mE => mE >= 0 && mE >= this.lastShowMs && EE - mE <= 3e3 ? EE - mE : NaN,
          XE = this.focusAtMs > this.blurAtMs && this.focusAtMs <= EE ? NaN : mE(this.blurAtMs),
          uE = mE(this.lockLostAtMs);
        let OE = "none";
        return Number.isNaN(uE) || this.menus() === this.menusSeen ? !Number.isNaN(uE) && (Number.isNaN(XE) || this.lockLostAtMs <= this.blurAtMs) ? OE = "lock_loss_first" : Number.isNaN(XE) || (OE = "blur") : OE = "lock_loss_menu", {
          reason: OE,
          blurToHideMs: XE,
          lockLossToHideMs: uE
        }
      }
      listen() {
        const EE = EE => {
            this.blurred(EE.timeStamp)
          },
          mE = EE => {
            this.focused(EE.timeStamp)
          };
        window.addEventListener("blur", EE), window.addEventListener("focus", mE);
        const XE = (0, uE.z)(((EE, mE) => {
          this.lockChanged(EE, (0, uE.k)(), mE)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", EE), window.removeEventListener("focus", mE), XE()
        }
      }
      stop() {
        var EE;
        null === (EE = this.unlisten) || void 0 === EE || EE.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);