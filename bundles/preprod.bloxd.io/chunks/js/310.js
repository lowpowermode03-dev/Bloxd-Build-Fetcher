export const id = 310;
export const ids = [310];
export const modules = {
  45367: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      e: () => dU
    });
    var EU = aU(2770);
    let cU = !1;

    function XU() {
      cU = !0
    }

    function dU() {
      cU && (cU = !1, (0, EU.c)())
    }
  },
  43256: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      f: () => dU,
      g: () => HU
    });
    let EU = !1;
    const cU = [];

    function XU() {
      return EU
    }

    function dU(UU) {
      if (EU === UU) return !1;
      EU = UU;
      for (const pU of cU) pU();
      return !0
    }

    function HU(UU) {
      cU.push(UU)
    }
  },
  45358: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU,
      g: () => XU,
      k: () => sU
    });
    var EU = aU(44920),
      cU = aU(42927);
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

    function XU(UU) {
      if (UU.queries.drawCensus() < EU.yb.BYTES) return null;
      const pU = UU.memoryData(UU.scratch(), EU.yb.BYTES, 4, "the draw census");
      return null === pU ? null : {
        terrainOpaque: EU.yb.terrainOpaque(pU, 0),
        terrainTransparent: EU.yb.terrainTransparent(pU, 0),
        terrainPack: EU.yb.terrainPack(pU, 0),
        earthSky: EU.yb.earthSky(pU, 0),
        skyMeshes: EU.yb.skyMeshes(pU, 0),
        regular: EU.yb.regular(pU, 0),
        thin: EU.yb.thin(pU, 0),
        line: EU.yb.line(pU, 0),
        text: EU.yb.text(pU, 0),
        particles: EU.yb.particles(pU, 0),
        terrainParts: EU.yb.terrainParts(pU, 0),
        terrainCompiling: EU.yb.terrainCompiling(pU, 0),
        ringCopiesMax: EU.yb.ringCopiesMax(pU, 0),
        ringBusyWrites: EU.yb.ringBusyWrites(pU, 0),
        glCalls: EU.yb.glCalls(pU, 0),
        glDraws: EU.yb.glDraws(pU, 0),
        glBufferBinds: EU.yb.glBufferBinds(pU, 0),
        glRangeBinds: EU.yb.glRangeBinds(pU, 0),
        glAttributes: EU.yb.glAttributes(pU, 0),
        glUniforms: EU.yb.glUniforms(pU, 0),
        glBufferWrites: EU.yb.glBufferWrites(pU, 0),
        glBufferBytes: EU.yb.glBufferBytes(pU, 0),
        glTextureUploads: EU.yb.glTextureUploads(pU, 0),
        glTextureBytes: EU.yb.glTextureBytes(pU, 0),
        glPrograms: EU.yb.glPrograms(pU, 0),
        glTextureBinds: EU.yb.glTextureBinds(pU, 0)
      }
    }

    function dU(UU) {
      const {
        terrainOpaque: pU,
        terrainTransparent: aU,
        earthSky: EU,
        skyMeshes: cU,
        regular: XU,
        thin: dU,
        line: HU,
        text: sU,
        particles: hU
      } = UU;
      return pU + aU + EU + cU + XU + dU + HU + sU + hU
    }

    function HU(UU) {
      const pU = XU(UU);
      if (null === pU) return [];
      const {
        terrainOpaque: aU,
        terrainTransparent: EU,
        terrainPack: cU,
        earthSky: HU,
        skyMeshes: sU,
        regular: hU,
        thin: DU,
        line: vU,
        text: AU,
        particles: nU
      } = pU;
      return [{
        label: "Drawn",
        value: `${dU(pU)}`
      }, {
        label: "Terrain",
        value: `${aU} opaque / ${EU} transparent (${cU} shader pack)`
      }, {
        label: "Meshes / Thin bases",
        value: `${hU} / ${DU}`
      }, {
        label: "Text / Lines",
        value: `${AU} / ${vU}`
      }, {
        label: "Sky / Particles",
        value: `${HU+sU} / ${nU}`
      }]
    }

    function sU() {
      const UU = (0, cU.j)();
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? HU(UU.api) : []
    }
  },
  45324: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => MU,
      g: () => AU,
      h: () => nU
    });
    var EU = aU(2779),
      cU = aU(13798),
      XU = aU(1709),
      dU = aU(44940),
      HU = aU(45330),
      sU = aU(44945),
      hU = aU(44963);
    const DU = new XU.b;
    let vU = !1;

    function AU() {
      vU || (vU = !0, (0, hU.p)(dU.k, (UU => {
        var pU, aU;
        const EU = (0, sU.f)(dU.k, UU);
        if (!(0, sU.e)(EU)) return;
        const XU = EU;
        (0, cU.e)(XU.za, HU.d) && nU(XU.Ba, {
          icon: XU.Ya,
          level: XU.La,
          displayName: null !== (pU = XU.ua) && void 0 !== pU ? pU : null,
          durationMs: null !== (aU = XU.Na) && void 0 !== aU ? aU : null
        })
      })), (0, hU.p)(dU.W, (UU => {
        const pU = (0, sU.f)(dU.W, UU);
        if (!(0, sU.e)(pU)) return;
        const aU = pU;
        (0, cU.e)(aU.za, HU.d) && EU.c.remove(aU.Ba)
      })), (0, hU.i)((() => {
        EU.c.clear()
      })), (0, cU.l)((() => {
        EU.c.clear()
      })))
    }

    function nU(UU, pU) {
      EU.c.update(UU, pU), DU.forEach((pU => {
        pU(UU)
      }))
    }
    const MU = {
      localEffectUpdated: {
        watch: UU => DU.add(UU)
      }
    }
  },
  45338: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU
    });
    var EU = aU(8673),
      cU = aU(8668),
      XU = aU(44951),
      dU = aU(44963);
    const HU = new Set(EU.tb),
      sU = EU.tb.map((UU => (new TextEncoder).encode(UU))),
      hU = new Map;

    function DU(UU, pU) {
      var aU;
      return null === (aU = hU.get(UU)) || void 0 === aU ? void 0 : aU[pU]
    }

    function vU(UU) {
      if (null === UU || "object" !== typeof UU || null === UU.settings || "object" !== typeof UU.settings) return;
      const pU = String(UU.eId),
        aU = UU.settings;
      let EU = hU.get(pU);
      for (const cU in aU) {
        if (!HU.has(cU)) continue;
        const UU = aU[cU];
        null === UU || void 0 === UU ? EU && delete EU[cU] : (EU ??= {}, EU[cU] = UU)
      }
      EU && hU.set(pU, EU)
    }

    function AU(UU, pU) {
      const aU = pU[0];
      for (let EU = UU.indexOf(aU); - 1 !== EU && EU + pU.length <= UU.length; EU = UU.indexOf(aU, EU + 1)) {
        let aU = 1;
        for (; aU < pU.length && UU[EU + aU] === pU[aU];) aU++;
        if (aU === pU.length) return !0
      }
      return !1
    }(0, dU.p)(EU.Tc.NewOtherEntitySettings, (UU => {
      UU.payloadKind === cU.Fc.Msgpack && sU.some((pU => AU(UU.payload, pU))) && vU((0, XU.e)(UU.payload))
    })), (0, dU.i)((() => {
      hU.clear()
    }))
  },
  45330: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU
    });
    var EU = aU(42927);

    function cU(UU) {
      const pU = (0, EU.j)();
      return null !== pU && String(UU) === String(pU.api.localId)
    }
  },
  45322: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => AU,
      f: () => sU,
      j: () => DU
    });
    var EU = aU(2766),
      cU = aU(1709),
      XU = aU(44940),
      dU = aU(44945),
      HU = aU(44963);
    const sU = new class {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const pU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const EU of UU.Xd) {
          let UU = this.members.get(EU.dd);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(EU.dd, UU), pU.added.push(EU.dd)), null !== EU.Hd && (UU.name = EU.Hd), null !== EU.sd || EU.hd.length > 0) {
            const aU = null === EU.sd ? {} : JSON.parse(EU.sd);
            Object.assign(UU.settings, aU);
            for (const pU of EU.hd) delete UU.settings[pU], aU[pU] = void 0;
            pU.settingChanges.push({
              playerId: EU.dd,
              settings: aU
            })
          }
        }
        for (const EU of UU.Dd) {
          const UU = this.members.get(EU);
          var aU;
          if (UU) this.members.delete(EU), pU.removed.push({
            playerId: EU,
            name: null !== (aU = UU.name) && void 0 !== aU ? aU : void 0
          })
        }
        return pU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var pU, aU;
        return null !== (pU = null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : void 0
      }
      getSettings(UU) {
        var pU;
        return null === (pU = this.members.get(UU)) || void 0 === pU ? void 0 : pU.settings
      }
      getSetting(UU, pU) {
        var aU;
        return null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.settings[pU]
      }
      clear() {
        this.members.clear()
      }
    };
    let hU = {};

    function DU(UU) {
      return hU[UU]
    }
    const vU = new cU.b;

    function AU(UU) {
      return vU.add(UU)
    }

    function nU(UU) {
      vU.callEach(UU, "a roster listener")
    }

    function MU() {
      const UU = new Map;
      for (const pU of sU.ids()) {
        const aU = sU.getName(pU),
          EU = sU.getSetting(pU, "hideNameSeed");
        void 0 !== aU && void 0 !== EU && null !== EU && UU.set(aU, EU)
      }
      EU.c.replaceAll(UU)
    }(0, HU.p)(XU.eb, (UU => {
      const pU = (0, dU.f)(XU.eb, UU);
      if (void 0 === pU) return;
      const aU = pU.Xd.some((UU => {
          let {
            dd: pU,
            Hd: aU
          } = UU;
          return null !== aU && sU.has(pU) && sU.getName(pU) !== aU
        })),
        {
          added: EU,
          removed: cU,
          settingChanges: HU
        } = sU.apply(pU),
        hU = new Set;
      for (const XU of HU)
        for (const UU in XU.settings) hU.add(UU);
      const DU = aU || EU.length > 0 || cU.length > 0;
      (DU || hU.has("hideNameSeed")) && MU(), nU({
        kind: "roster",
        members: DU,
        settings: hU
      })
    })), (0, HU.p)(XU.S, (UU => {
      const pU = (0, dU.f)(XU.S, UU);
      if (void 0 !== pU) {
        for (const {
            CX: UU,
            rX: aU,
            TX: EU
          }
          of pU) hU[UU] = {
          ...hU[UU],
          [aU]: EU
        };
        nU({
          kind: "cosmetics",
          updates: pU
        })
      }
    })), (0, HU.i)((() => {
      sU.clear(), hU = {}, EU.c.clear(), nU({
        kind: "reset",
        resume: !1
      })
    })), (0, HU.l)((() => {
      sU.clear(), nU({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45350: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => BU,
      e: () => bU,
      h: () => LU,
      i: () => GU
    });
    var EU = aU(438),
      cU = aU(1641),
      XU = aU(106),
      dU = aU(8673),
      HU = aU(44920),
      sU = aU(44936),
      hU = aU(42927),
      DU = aU(45338),
      vU = aU(45330),
      AU = aU(45322),
      nU = aU(44945),
      MU = aU(44963);

    function KU(UU, pU) {
      let {
        deadEId: aU,
        killerEId: EU,
        killerLifeformType: cU,
        withItem: XU,
        killstreak: dU
      } = UU;
      return {
        killer: pU({
          eId: EU,
          lifeformType: cU
        }),
        victim: pU({
          eId: aU
        }),
        withItem: XU,
        killstreak: dU
      }
    }

    function VU(UU, pU) {
      let {
        killer: aU,
        victim: EU,
        withItem: cU
      } = UU;
      return {
        killer: pU(aU),
        victim: pU(EU),
        withItem: cU,
        killstreak: 0
      }
    }

    function bU(UU) {
      ZU && zU((() => "killed" === UU.kind ? KU(UU.body, lU) : VU(UU.body, lU)))
    }
    const CU = "#2727f1",
      rU = "#912c2c";

    function TU(UU, pU) {
      var aU;
      return AU.f.has(UU) ? null === (aU = AU.f.getSettings(UU)) || void 0 === aU ? void 0 : aU[pU] : (0, DU.e)(UU, pU)
    }

    function fU(UU) {
      return void 0 !== UU && null !== UU && "" !== UU
    }

    function WU(UU) {
      let {
        name: pU,
        colour: aU,
        lifeformType: EU
      } = UU;
      const cU = pU || null;
      return {
        id: null,
        shownName: cU,
        lifeformType: null === cU && null !== EU && void 0 !== EU ? EU : null,
        colour: aU || null,
        local: !1,
        realName: null
      }
    }

    function qU(UU) {
      return EU.d.includes(UU) ? UU : null
    }

    function lU(UU) {
      var pU, aU;
      if (!fU(UU.eId)) return WU(UU);
      const EU = String(UU.eId),
        cU = null === (pU = (0, hU.j)()) || void 0 === pU ? void 0 : pU.api,
        dU = qU(null === cU || void 0 === cU ? void 0 : cU.getEntityType(EU)),
        HU = null !== dU && !XU.featureFlags.canSeeRealPlayerNames,
        DU = cU && (0, sU.i)(cU, +EU, HU) || null;
      return {
        id: EU,
        shownName: DU,
        lifeformType: null === DU && null !== (aU = null !== dU && void 0 !== dU ? dU : UU.lifeformType) && void 0 !== aU ? aU : null,
        colour: UU.colour || rU,
        local: !1,
        realName: null
      }
    }

    function RU(UU) {
      var pU, aU, EU, dU, HU;
      const {
        eId: DU,
        colour: nU,
        lifeformType: MU
      } = UU;
      if (!fU(DU)) return WU(UU);
      const KU = String(DU),
        VU = null === (pU = (0, hU.j)()) || void 0 === pU ? void 0 : pU.api,
        bU = (0, vU.d)(KU),
        lU = null !== (aU = AU.f.getName(KU)) && void 0 !== aU ? aU : null,
        RU = null !== (EU = TU(KU, "hideNameSeed")) && void 0 !== EU ? EU : null;
      let FU = null === lU ? null : (0, cU.b)(lU, !XU.featureFlags.canSeeRealPlayerNames, RU) || null,
        PU = null;
      if (null === FU && void 0 !== VU) {
        const UU = VU.getEntityType(KU);
        "Player" !== UU && (FU = (0, sU.i)(VU, +KU) || null), PU = qU(UU)
      }
      return {
        id: KU,
        shownName: FU,
        lifeformType: null === FU && null !== (dU = null !== (HU = PU) && void 0 !== HU ? HU : MU) && void 0 !== dU ? dU : null,
        colour: nU || TU(KU, "killfeedColour") || (bU ? CU : rU),
        local: bU,
        realName: lU
      }
    }
    const FU = 32;
    let PU = [],
      IU = null,
      ZU = !1,
      xU = !1;

    function zU(UU) {
      null === IU ? (PU.length === FU && PU.shift(), PU.push(UU)) : IU(UU())
    }

    function BU() {
      xU || (xU = !0, (0, MU.p)(dU.Tc.PlayerKilled, (UU => {
        const pU = (0, nU.h)(UU);
        (0, nU.e)(pU) && zU((() => KU(pU, RU)))
      })), (0, MU.p)(dU.Tc.CustomKillfeed, (UU => {
        const pU = (0, nU.h)(UU);
        (0, nU.e)(pU) && (0, nU.e)(pU.killer) && (0, nU.e)(pU.victim) && zU((() => VU(pU, RU)))
      })), (0, MU.i)((() => {
        PU = []
      })))
    }
    const uU = Object.freeze([0, 0, 0]),
      YU = [0, 0, 0],
      NU = [0, 0, 0],
      LU = {
        kill: {
          watch(UU) {
            if (ZU = !0, 0 === PU.length) return IU = UU, () => {
              ZU = !1, IU = null
            };
            const pU = setTimeout((() => {
              const pU = PU;
              PU = [], IU = UU;
              for (const EU of pU) try {
                UU(EU())
              } catch (aU) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", aU)
              }
            }), 0);
            return () => {
              clearTimeout(pU), ZU = !1, IU = null
            }
          }
        }
      },
      GU = {
        localPos() {
          const UU = (0, hU.j)();
          if (null === UU) return uU;
          const pU = UU.api.apiView;
          for (let aU = 0; aU < 3; aU++) YU[aU] = HU.x.localPos(pU, 0, aU);
          return YU
        },
        targetedBlockPos() {
          const UU = (0, hU.j)();
          if (null === UU || HU.x.targetBlockId(UU.api.apiView, 0) === HU.ld) return null;
          for (let pU = 0; pU < 3; pU++) NU[pU] = HU.x.targetBlock(UU.api.apiView, 0, pU);
          return NU
        }
      }
  },
  42514: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      i: () => XU
    });
    const EU = 1024,
      cU = 1024 * EU;

    function XU(UU) {
      return (UU / cU).toFixed(1)
    }
  },
  45345: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      g: () => cU,
      i: () => dU
    });
    var EU = aU(45120);
    const cU = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let XU = 0;

    function dU() {
      XU++
    }
    class HU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => XU;
        this.menus = UU, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = UU()
      }
      blurred(UU) {
        this.blurAtMs = UU
      }
      focused(UU) {
        this.focusAtMs = UU
      }
      lockChanged(UU, pU, aU) {
        this.lockLostAtMs = !UU && pU ? aU : -1, UU && (this.menusSeen = this.menus())
      }
      shown(UU) {
        this.lastShowMs = UU, this.menusSeen = this.menus()
      }
      causeAt(UU) {
        const pU = pU => pU >= 0 && pU >= this.lastShowMs && UU - pU <= 3e3 ? UU - pU : NaN,
          aU = this.focusAtMs > this.blurAtMs && this.focusAtMs <= UU ? NaN : pU(this.blurAtMs),
          EU = pU(this.lockLostAtMs);
        let cU = "none";
        return Number.isNaN(EU) || this.menus() === this.menusSeen ? !Number.isNaN(EU) && (Number.isNaN(aU) || this.lockLostAtMs <= this.blurAtMs) ? cU = "lock_loss_first" : Number.isNaN(aU) || (cU = "blur") : cU = "lock_loss_menu", {
          reason: cU,
          blurToHideMs: aU,
          lockLossToHideMs: EU
        }
      }
      listen() {
        const UU = UU => {
            this.blurred(UU.timeStamp)
          },
          pU = UU => {
            this.focused(UU.timeStamp)
          };
        window.addEventListener("blur", UU), window.addEventListener("focus", pU);
        const aU = (0, EU.D)(((UU, pU) => {
          this.lockChanged(UU, (0, EU.h)(), pU)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", UU), window.removeEventListener("focus", pU), aU()
        }
      }
      stop() {
        var UU;
        null === (UU = this.unlisten) || void 0 === UU || UU.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);