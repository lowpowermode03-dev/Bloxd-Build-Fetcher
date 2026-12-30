export const id = 309;
export const ids = [309];
export const modules = {
  45206: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      e: () => TD
    });
    var cD = aD(2779);
    let mD = !1;

    function kD() {
      mD = !0
    }

    function TD() {
      mD && (mD = !1, (0, cD.e)())
    }
  },
  42997: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => TD,
      h: () => vD
    });
    let cD = !1;
    const mD = [];

    function kD() {
      return cD
    }

    function TD(DD) {
      if (cD === DD) return !1;
      cD = DD;
      for (const ED of mD) ED();
      return !0
    }

    function vD(DD) {
      mD.push(DD)
    }
  },
  45198: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      g: () => kD,
      k: () => vD
    });
    var cD = aD(44745),
      mD = aD(42683);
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

    function kD(DD) {
      if (DD.queries.drawCensus() < cD.tb.BYTES) return null;
      const ED = DD.memoryData(DD.scratch(), cD.tb.BYTES, 4, "the draw census");
      return null === ED ? null : {
        terrainOpaque: cD.tb.terrainOpaque(ED, 0),
        terrainTransparent: cD.tb.terrainTransparent(ED, 0),
        terrainPack: cD.tb.terrainPack(ED, 0),
        earthSky: cD.tb.earthSky(ED, 0),
        skyMeshes: cD.tb.skyMeshes(ED, 0),
        regular: cD.tb.regular(ED, 0),
        thin: cD.tb.thin(ED, 0),
        line: cD.tb.line(ED, 0),
        text: cD.tb.text(ED, 0),
        particles: cD.tb.particles(ED, 0),
        terrainParts: cD.tb.terrainParts(ED, 0),
        terrainCompiling: cD.tb.terrainCompiling(ED, 0),
        ringCopiesMax: cD.tb.ringCopiesMax(ED, 0),
        ringBusyWrites: cD.tb.ringBusyWrites(ED, 0),
        glCalls: cD.tb.glCalls(ED, 0),
        glDraws: cD.tb.glDraws(ED, 0),
        glBufferBinds: cD.tb.glBufferBinds(ED, 0),
        glRangeBinds: cD.tb.glRangeBinds(ED, 0),
        glAttributes: cD.tb.glAttributes(ED, 0),
        glUniforms: cD.tb.glUniforms(ED, 0),
        glBufferWrites: cD.tb.glBufferWrites(ED, 0),
        glBufferBytes: cD.tb.glBufferBytes(ED, 0),
        glTextureUploads: cD.tb.glTextureUploads(ED, 0),
        glTextureBytes: cD.tb.glTextureBytes(ED, 0),
        glPrograms: cD.tb.glPrograms(ED, 0),
        glTextureBinds: cD.tb.glTextureBinds(ED, 0)
      }
    }

    function TD(DD) {
      const {
        terrainOpaque: ED,
        terrainTransparent: aD,
        earthSky: cD,
        skyMeshes: mD,
        regular: kD,
        thin: TD,
        line: vD,
        text: nD,
        particles: sD
      } = DD;
      return ED + aD + cD + mD + kD + TD + vD + nD + sD
    }

    function vD() {
      const DD = (0, mD.e)();
      return !0 === (null === DD || void 0 === DD ? void 0 : DD.isCoreRunning) ? function(DD) {
        const ED = kD(DD);
        if (null === ED) return [];
        const {
          terrainOpaque: aD,
          terrainTransparent: cD,
          terrainPack: mD,
          earthSky: vD,
          skyMeshes: nD,
          regular: sD,
          thin: ID,
          line: uD,
          text: yD,
          particles: SD
        } = ED;
        return [{
          label: "Drawn",
          value: `${TD(ED)}`
        }, {
          label: "Terrain",
          value: `${aD} opaque / ${cD} transparent (${mD} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${sD} / ${ID}`
        }, {
          label: "Text / Lines",
          value: `${yD} / ${uD}`
        }, {
          label: "Sky / Particles",
          value: `${vD+nD} / ${SD}`
        }]
      }(DD.api) : []
    }
  },
  45173: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => CD,
      g: () => yD,
      j: () => SD
    });
    var cD = aD(2783),
      mD = aD(13624),
      kD = aD(1647),
      TD = aD(44781),
      vD = aD(45180),
      nD = aD(44790),
      sD = aD(44804);
    const ID = new kD.b;
    let uD = !1;

    function yD() {
      uD || (uD = !0, (0, sD.j)(TD.o, (DD => {
        var ED, aD;
        const cD = (0, nD.f)(TD.o, DD);
        if (!(0, nD.d)(cD)) return;
        const kD = cD;
        (0, mD.c)(kD.OD, vD.e) && SD(kD.dD, {
          icon: kD.EE,
          level: kD.cE,
          displayName: null !== (ED = kD.DE) && void 0 !== ED ? ED : null,
          durationMs: null !== (aD = kD.aE) && void 0 !== aD ? aD : null
        })
      })), (0, sD.j)(TD.S, (DD => {
        const ED = (0, nD.f)(TD.S, DD);
        if (!(0, nD.d)(ED)) return;
        const aD = ED;
        (0, mD.c)(aD.OD, vD.e) && cD.b.remove(aD.dD)
      })), (0, sD.e)((() => {
        cD.b.clear()
      })), (0, mD.m)((() => {
        cD.b.clear()
      })))
    }

    function SD(DD, ED) {
      cD.b.update(DD, ED), ID.forEach((ED => {
        ED(DD)
      }))
    }
    const CD = {
      localEffectUpdated: {
        watch: DD => ID.add(DD)
      }
    }
  },
  45182: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID
    });
    var cD = aD(8578),
      mD = aD(8576),
      kD = aD(44792),
      TD = aD(44804);
    const vD = new Set(cD.qb),
      nD = cD.qb.map((DD => (new TextEncoder).encode(DD))),
      sD = new Map;

    function ID(DD, ED) {
      var aD;
      return null === (aD = sD.get(DD)) || void 0 === aD ? void 0 : aD[ED]
    }(0, TD.j)(cD.bd.NewOtherEntitySettings, (DD => {
      DD.payloadKind === mD.Jc.Msgpack && nD.some((ED => function(DD, ED) {
        const aD = ED[0];
        for (let cD = DD.indexOf(aD); - 1 !== cD && cD + ED.length <= DD.length; cD = DD.indexOf(aD, cD + 1)) {
          let aD = 1;
          for (; aD < ED.length && DD[cD + aD] === ED[aD];) aD++;
          if (aD === ED.length) return !0
        }
        return !1
      }(DD.payload, ED))) && function(DD) {
        if (null === DD || "object" !== typeof DD || null === DD.settings || "object" !== typeof DD.settings) return;
        const ED = String(DD.eId),
          aD = DD.settings;
        let cD = sD.get(ED);
        for (const mD in aD) {
          if (!vD.has(mD)) continue;
          const DD = aD[mD];
          null === DD || void 0 === DD ? cD && delete cD[mD] : (cD ??= {}, cD[mD] = DD)
        }
        cD && sD.set(ED, cD)
      }((0, kD.c)(DD.payload))
    })), (0, TD.e)((() => {
      sD.clear()
    }))
  },
  45180: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(42683);

    function mD(DD) {
      const ED = (0, cD.e)();
      return null !== ED && String(DD) === String(ED.api.localId)
    }
  },
  45166: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      f: () => nD,
      i: () => ID
    });
    var cD = aD(2775),
      mD = aD(1647),
      kD = aD(44781),
      TD = aD(44790),
      vD = aD(44804);
    const nD = new class {
      constructor() {
        this.members = new Map
      }
      apply(DD) {
        const ED = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const cD of DD.Tm) {
          let DD = this.members.get(cD.nm);
          if (DD || (DD = {
              name: null,
              settings: {}
            }, this.members.set(cD.nm, DD), ED.added.push(cD.nm)), null !== cD.sm && (DD.name = cD.sm), null !== cD.Im || cD.um.length > 0) {
            const aD = null === cD.Im ? {} : JSON.parse(cD.Im);
            Object.assign(DD.settings, aD);
            for (const ED of cD.um) delete DD.settings[ED], aD[ED] = void 0;
            ED.settingChanges.push({
              playerId: cD.nm,
              settings: aD
            })
          }
        }
        for (const cD of DD.ym) {
          const DD = this.members.get(cD);
          var aD;
          if (DD) this.members.delete(cD), ED.removed.push({
            playerId: cD,
            name: null !== (aD = DD.name) && void 0 !== aD ? aD : void 0
          })
        }
        return ED
      }
      has(DD) {
        return this.members.has(DD)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(DD) {
        var ED, aD;
        return null !== (ED = null === (aD = this.members.get(DD)) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : void 0
      }
      getSettings(DD) {
        var ED;
        return null === (ED = this.members.get(DD)) || void 0 === ED ? void 0 : ED.settings
      }
      getSetting(DD, ED) {
        var aD;
        return null === (aD = this.members.get(DD)) || void 0 === aD ? void 0 : aD.settings[ED]
      }
      clear() {
        this.members.clear()
      }
    };
    let sD = {};

    function ID(DD) {
      return sD[DD]
    }
    const uD = new mD.b;

    function yD(DD) {
      return uD.add(DD)
    }

    function SD(DD) {
      uD.callEach(DD, "a roster listener")
    }(0, vD.j)(kD.$, (DD => {
      const ED = (0, TD.f)(kD.$, DD);
      if (void 0 === ED) return;
      const aD = ED.Tm.some((DD => {
          let {
            nm: ED,
            sm: aD
          } = DD;
          return null !== aD && nD.has(ED) && nD.getName(ED) !== aD
        })),
        {
          added: mD,
          removed: vD,
          settingChanges: sD
        } = nD.apply(ED),
        ID = new Set;
      for (const cD of sD)
        for (const DD in cD.settings) ID.add(DD);
      const uD = aD || mD.length > 0 || vD.length > 0;
      (uD || ID.has("hideNameSeed")) && function() {
        const DD = new Map;
        for (const ED of nD.ids()) {
          const aD = nD.getName(ED),
            cD = nD.getSetting(ED, "hideNameSeed");
          void 0 !== aD && void 0 !== cD && null !== cD && DD.set(aD, cD)
        }
        cD.d.replaceAll(DD)
      }(), SD({
        kind: "roster",
        members: uD,
        settings: ID
      })
    })), (0, vD.j)(kD.P, (DD => {
      const ED = (0, TD.f)(kD.P, DD);
      if (void 0 !== ED) {
        for (const {
            oa: DD,
            La: aD,
            xa: cD
          }
          of ED) sD[DD] = {
          ...sD[DD],
          [aD]: cD
        };
        SD({
          kind: "cosmetics",
          updates: ED
        })
      }
    })), (0, vD.e)((() => {
      nD.clear(), sD = {}, cD.d.clear(), SD({
        kind: "reset",
        resume: !1
      })
    })), (0, vD.f)((() => {
      nD.clear(), SD({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45190: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => qD,
      e: () => VD,
      i: () => XD,
      l: () => oD
    });
    var cD = aD(421),
      mD = aD(1574),
      kD = aD(104),
      TD = aD(8578),
      vD = aD(44745),
      nD = aD(44772),
      sD = aD(42683),
      ID = aD(45182),
      uD = aD(45180),
      yD = aD(45166),
      SD = aD(44790),
      CD = aD(44804);

    function FD(DD, ED) {
      let {
        deadEId: aD,
        killerEId: cD,
        killerLifeformType: mD,
        withItem: kD,
        killstreak: TD
      } = DD;
      return {
        killer: ED({
          eId: cD,
          lifeformType: mD
        }),
        victim: ED({
          eId: aD
        }),
        withItem: kD,
        killstreak: TD
      }
    }

    function jD(DD, ED) {
      let {
        killer: aD,
        victim: cD,
        withItem: mD
      } = DD;
      return {
        killer: ED(aD),
        victim: ED(cD),
        withItem: mD,
        killstreak: 0
      }
    }

    function VD(DD) {
      HD && rD((() => "killed" === DD.kind ? FD(DD.body, PD) : jD(DD.body, PD)))
    }
    const eD = "#2727f1",
      bD = "#912c2c";

    function WD(DD, ED) {
      var aD;
      return yD.f.has(DD) ? null === (aD = yD.f.getSettings(DD)) || void 0 === aD ? void 0 : aD[ED] : (0, ID.b)(DD, ED)
    }

    function wD(DD) {
      return void 0 !== DD && null !== DD && "" !== DD
    }

    function MD(DD) {
      let {
        name: ED,
        colour: aD,
        lifeformType: cD
      } = DD;
      const mD = ED || null;
      return {
        id: null,
        shownName: mD,
        lifeformType: null === mD && null !== cD && void 0 !== cD ? cD : null,
        colour: aD || null,
        local: !1,
        realName: null
      }
    }

    function AD(DD) {
      return cD.k.includes(DD) ? DD : null
    }

    function PD(DD) {
      var ED, aD;
      if (!wD(DD.eId)) return MD(DD);
      const cD = String(DD.eId),
        mD = null === (ED = (0, sD.e)()) || void 0 === ED ? void 0 : ED.api,
        TD = AD(null === mD || void 0 === mD ? void 0 : mD.getEntityType(cD)),
        vD = null !== TD && !kD.featureFlags.canSeeRealPlayerNames,
        ID = mD && (0, nD.i)(mD, +cD, vD) || null;
      return {
        id: cD,
        shownName: ID,
        lifeformType: null === ID && null !== (aD = null !== TD && void 0 !== TD ? TD : DD.lifeformType) && void 0 !== aD ? aD : null,
        colour: DD.colour || bD,
        local: !1,
        realName: null
      }
    }

    function ND(DD) {
      var ED, aD, cD, TD, vD;
      const {
        eId: ID,
        colour: SD,
        lifeformType: CD
      } = DD;
      if (!wD(ID)) return MD(DD);
      const FD = String(ID),
        jD = null === (ED = (0, sD.e)()) || void 0 === ED ? void 0 : ED.api,
        VD = (0, uD.e)(FD),
        PD = null !== (aD = yD.f.getName(FD)) && void 0 !== aD ? aD : null,
        ND = null !== (cD = WD(FD, "hideNameSeed")) && void 0 !== cD ? cD : null;
      let GD = null === PD ? null : (0, mD.e)(PD, !kD.featureFlags.canSeeRealPlayerNames, ND) || null,
        tD = null;
      if (null === GD && void 0 !== jD) {
        const DD = jD.getEntityType(FD);
        "Player" !== DD && (GD = (0, nD.i)(jD, +FD) || null), tD = AD(DD)
      }
      return {
        id: FD,
        shownName: GD,
        lifeformType: null === GD && null !== (TD = null !== (vD = tD) && void 0 !== vD ? vD : CD) && void 0 !== TD ? TD : null,
        colour: SD || WD(FD, "killfeedColour") || (VD ? eD : bD),
        local: VD,
        realName: PD
      }
    }
    const GD = 32;
    let tD = [],
      KD = null,
      HD = !1,
      QD = !1;

    function rD(DD) {
      null === KD ? (tD.length === GD && tD.shift(), tD.push(DD)) : KD(DD())
    }

    function qD() {
      QD || (QD = !0, (0, CD.j)(TD.bd.PlayerKilled, (DD => {
        const ED = (0, SD.j)(DD);
        (0, SD.d)(ED) && rD((() => FD(ED, ND)))
      })), (0, CD.j)(TD.bd.CustomKillfeed, (DD => {
        const ED = (0, SD.j)(DD);
        (0, SD.d)(ED) && (0, SD.d)(ED.killer) && (0, SD.d)(ED.victim) && rD((() => jD(ED, ND)))
      })), (0, CD.e)((() => {
        tD = []
      })))
    }
    const BD = Object.freeze([0, 0, 0]),
      JD = [0, 0, 0],
      RD = [0, 0, 0],
      XD = {
        kill: {
          watch(DD) {
            if (HD = !0, 0 === tD.length) return KD = DD, () => {
              HD = !1, KD = null
            };
            const ED = setTimeout((() => {
              const ED = tD;
              tD = [], KD = DD;
              for (const cD of ED) try {
                DD(cD())
              } catch (aD) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", aD)
              }
            }), 0);
            return () => {
              clearTimeout(ED), HD = !1, KD = null
            }
          }
        }
      },
      oD = {
        localPos() {
          const DD = (0, sD.e)();
          if (null === DD) return BD;
          const ED = DD.api.apiView;
          for (let aD = 0; aD < 3; aD++) JD[aD] = vD.r.localPos(ED, 0, aD);
          return JD
        },
        targetedBlockPos() {
          const DD = (0, sD.e)();
          if (null === DD || vD.r.targetBlockId(DD.api.apiView, 0) === vD.Sc) return null;
          for (let ED = 0; ED < 3; ED++) RD[ED] = vD.r.targetBlock(DD.api.apiView, 0, ED);
          return RD
        }
      }
  },
  42308: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => mD,
      g: () => kD
    });
    const cD = 1024,
      mD = 1024 * cD;

    function kD(DD) {
      return (DD / mD).toFixed(1)
    }
  },
  45186: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      g: () => mD,
      j: () => TD
    });
    var cD = aD(44964);
    const mD = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let kD = 0;

    function TD() {
      kD++
    }
    class vD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => kD;
        this.menus = DD, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = DD()
      }
      blurred(DD) {
        this.blurAtMs = DD
      }
      focused(DD) {
        this.focusAtMs = DD
      }
      lockChanged(DD, ED, aD) {
        this.lockLostAtMs = !DD && ED ? aD : -1, DD && (this.menusSeen = this.menus())
      }
      shown(DD) {
        this.lastShowMs = DD, this.menusSeen = this.menus()
      }
      causeAt(DD) {
        const ED = ED => ED >= 0 && ED >= this.lastShowMs && DD - ED <= 3e3 ? DD - ED : NaN,
          aD = this.focusAtMs > this.blurAtMs && this.focusAtMs <= DD ? NaN : ED(this.blurAtMs),
          cD = ED(this.lockLostAtMs);
        let mD = "none";
        return Number.isNaN(cD) || this.menus() === this.menusSeen ? !Number.isNaN(cD) && (Number.isNaN(aD) || this.lockLostAtMs <= this.blurAtMs) ? mD = "lock_loss_first" : Number.isNaN(aD) || (mD = "blur") : mD = "lock_loss_menu", {
          reason: mD,
          blurToHideMs: aD,
          lockLossToHideMs: cD
        }
      }
      listen() {
        const DD = DD => {
            this.blurred(DD.timeStamp)
          },
          ED = DD => {
            this.focused(DD.timeStamp)
          };
        window.addEventListener("blur", DD), window.addEventListener("focus", ED);
        const aD = (0, cD.D)(((DD, ED) => {
          this.lockChanged(DD, (0, cD.i)(), ED)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", DD), window.removeEventListener("focus", ED), aD()
        }
      }
      stop() {
        var DD;
        null === (DD = this.unlisten) || void 0 === DD || DD.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);