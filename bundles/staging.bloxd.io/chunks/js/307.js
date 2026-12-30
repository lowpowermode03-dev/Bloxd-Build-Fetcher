export const id = 307;
export const ids = [307];
export const modules = {
  44862: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => XK
    });
    var pK = iK(2751);
    let aK = !1;

    function AK() {
      aK = !0
    }

    function XK() {
      aK && (aK = !1, (0, pK.b)())
    }
  },
  42693: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      c: () => XK,
      g: () => VK
    });
    let pK = !1;
    const aK = [];

    function AK() {
      return pK
    }

    function XK(KK) {
      if (pK === KK) return !1;
      pK = KK;
      for (const wK of aK) wK();
      return !0
    }

    function VK(KK) {
      aK.push(KK)
    }
  },
  44858: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      i: () => AK,
      j: () => VK
    });
    var pK = iK(44404),
      aK = iK(42387);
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

    function AK(KK) {
      if (KK.queries.drawCensus() < pK.yb.BYTES) return null;
      const wK = KK.memoryData(KK.scratch(), pK.yb.BYTES, 4, "the draw census");
      return null === wK ? null : {
        terrainOpaque: pK.yb.terrainOpaque(wK, 0),
        terrainTransparent: pK.yb.terrainTransparent(wK, 0),
        terrainPack: pK.yb.terrainPack(wK, 0),
        earthSky: pK.yb.earthSky(wK, 0),
        skyMeshes: pK.yb.skyMeshes(wK, 0),
        regular: pK.yb.regular(wK, 0),
        thin: pK.yb.thin(wK, 0),
        line: pK.yb.line(wK, 0),
        text: pK.yb.text(wK, 0),
        particles: pK.yb.particles(wK, 0),
        terrainParts: pK.yb.terrainParts(wK, 0),
        terrainCompiling: pK.yb.terrainCompiling(wK, 0),
        ringCopiesMax: pK.yb.ringCopiesMax(wK, 0),
        ringBusyWrites: pK.yb.ringBusyWrites(wK, 0),
        glCalls: pK.yb.glCalls(wK, 0),
        glDraws: pK.yb.glDraws(wK, 0),
        glBufferBinds: pK.yb.glBufferBinds(wK, 0),
        glRangeBinds: pK.yb.glRangeBinds(wK, 0),
        glAttributes: pK.yb.glAttributes(wK, 0),
        glUniforms: pK.yb.glUniforms(wK, 0),
        glBufferWrites: pK.yb.glBufferWrites(wK, 0),
        glBufferBytes: pK.yb.glBufferBytes(wK, 0),
        glTextureUploads: pK.yb.glTextureUploads(wK, 0),
        glTextureBytes: pK.yb.glTextureBytes(wK, 0),
        glPrograms: pK.yb.glPrograms(wK, 0),
        glTextureBinds: pK.yb.glTextureBinds(wK, 0)
      }
    }

    function XK(KK) {
      const {
        terrainOpaque: wK,
        terrainTransparent: iK,
        earthSky: pK,
        skyMeshes: aK,
        regular: AK,
        thin: XK,
        line: VK,
        text: rK,
        particles: QK
      } = KK;
      return wK + iK + pK + aK + AK + XK + VK + rK + QK
    }

    function VK() {
      const KK = (0, aK.j)();
      return !0 === (null === KK || void 0 === KK ? void 0 : KK.isCoreRunning) ? function(KK) {
        const wK = AK(KK);
        if (null === wK) return [];
        const {
          terrainOpaque: iK,
          terrainTransparent: pK,
          terrainPack: aK,
          earthSky: VK,
          skyMeshes: rK,
          regular: QK,
          thin: WK,
          line: UK,
          text: vK,
          particles: sK
        } = wK;
        return [{
          label: "Drawn",
          value: `${XK(wK)}`
        }, {
          label: "Terrain",
          value: `${iK} opaque / ${pK} transparent (${aK} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${QK} / ${WK}`
        }, {
          label: "Text / Lines",
          value: `${vK} / ${UK}`
        }, {
          label: "Sky / Particles",
          value: `${VK+rK} / ${sK}`
        }]
      }(KK.api) : []
    }
  },
  44829: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => jK,
      e: () => vK,
      g: () => sK
    });
    var pK = iK(2760),
      aK = iK(13733),
      AK = iK(1612),
      XK = iK(44434),
      VK = iK(44835),
      rK = iK(44436),
      QK = iK(44453);
    const WK = new AK.b;
    let UK = !1;

    function vK() {
      UK || (UK = !0, (0, QK.g)(XK.m, (KK => {
        var wK, iK;
        const pK = (0, rK.g)(XK.m, KK);
        if (!(0, rK.e)(pK)) return;
        const AK = pK;
        (0, aK.d)(AK.Wi, VK.d) && sK(AK.Ui, {
          icon: AK.ji,
          level: AK.Ri,
          displayName: null !== (wK = AK.si) && void 0 !== wK ? wK : null,
          durationMs: null !== (iK = AK.ti) && void 0 !== iK ? iK : null
        })
      })), (0, QK.g)(XK.T, (KK => {
        const wK = (0, rK.g)(XK.T, KK);
        if (!(0, rK.e)(wK)) return;
        const iK = wK;
        (0, aK.d)(iK.Wi, VK.d) && pK.c.remove(iK.Ui)
      })), (0, QK.c)((() => {
        pK.c.clear()
      })), (0, aK.j)((() => {
        pK.c.clear()
      })))
    }

    function sK(KK, wK) {
      pK.c.update(KK, wK), WK.forEach((wK => {
        wK(KK)
      }))
    }
    const jK = {
      localEffectUpdated: {
        watch: KK => WK.add(KK)
      }
    }
  },
  44837: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK
    });
    var pK = iK(8645),
      aK = iK(8638),
      AK = iK(44443),
      XK = iK(44453);
    const VK = new Set(pK.ob),
      rK = pK.ob.map((KK => (new TextEncoder).encode(KK))),
      QK = new Map;

    function WK(KK, wK) {
      var iK;
      return null === (iK = QK.get(KK)) || void 0 === iK ? void 0 : iK[wK]
    }(0, XK.g)(pK.Qc.NewOtherEntitySettings, (KK => {
      KK.payloadKind === aK.Gc.Msgpack && rK.some((wK => function(KK, wK) {
        const iK = wK[0];
        for (let pK = KK.indexOf(iK); - 1 !== pK && pK + wK.length <= KK.length; pK = KK.indexOf(iK, pK + 1)) {
          let iK = 1;
          for (; iK < wK.length && KK[pK + iK] === wK[iK];) iK++;
          if (iK === wK.length) return !0
        }
        return !1
      }(KK.payload, wK))) && function(KK) {
        if (null === KK || "object" !== typeof KK || null === KK.settings || "object" !== typeof KK.settings) return;
        const wK = String(KK.eId),
          iK = KK.settings;
        let pK = QK.get(wK);
        for (const aK in iK) {
          if (!VK.has(aK)) continue;
          const KK = iK[aK];
          null === KK || void 0 === KK ? pK && delete pK[aK] : (pK ??= {}, pK[aK] = KK)
        }
        pK && QK.set(wK, pK)
      }((0, AK.e)(KK.payload))
    })), (0, XK.c)((() => {
      QK.clear()
    }))
  },
  44835: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(42387);

    function aK(KK) {
      const wK = (0, pK.j)();
      return null !== wK && String(KK) === String(wK.api.localId)
    }
  },
  44826: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => vK,
      f: () => rK,
      j: () => WK
    });
    var pK = iK(2745),
      aK = iK(1612),
      AK = iK(44434),
      XK = iK(44436),
      VK = iK(44453);
    const rK = new class {
      constructor() {
        this.members = new Map
      }
      apply(KK) {
        const wK = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const pK of KK.aX) {
          let KK = this.members.get(pK.AX);
          if (KK || (KK = {
              name: null,
              settings: {}
            }, this.members.set(pK.AX, KK), wK.added.push(pK.AX)), null !== pK.XX && (KK.name = pK.XX), null !== pK.VX || pK.rX.length > 0) {
            const iK = null === pK.VX ? {} : JSON.parse(pK.VX);
            Object.assign(KK.settings, iK);
            for (const wK of pK.rX) delete KK.settings[wK], iK[wK] = void 0;
            wK.settingChanges.push({
              playerId: pK.AX,
              settings: iK
            })
          }
        }
        for (const pK of KK.QX) {
          const KK = this.members.get(pK);
          var iK;
          if (KK) this.members.delete(pK), wK.removed.push({
            playerId: pK,
            name: null !== (iK = KK.name) && void 0 !== iK ? iK : void 0
          })
        }
        return wK
      }
      has(KK) {
        return this.members.has(KK)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(KK) {
        var wK, iK;
        return null !== (wK = null === (iK = this.members.get(KK)) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : void 0
      }
      getSettings(KK) {
        var wK;
        return null === (wK = this.members.get(KK)) || void 0 === wK ? void 0 : wK.settings
      }
      getSetting(KK, wK) {
        var iK;
        return null === (iK = this.members.get(KK)) || void 0 === iK ? void 0 : iK.settings[wK]
      }
      clear() {
        this.members.clear()
      }
    };
    let QK = {};

    function WK(KK) {
      return QK[KK]
    }
    const UK = new aK.b;

    function vK(KK) {
      return UK.add(KK)
    }

    function sK(KK) {
      UK.callEach(KK, "a roster listener")
    }(0, VK.g)(AK.fb, (KK => {
      const wK = (0, XK.g)(AK.fb, KK);
      if (void 0 === wK) return;
      const iK = wK.aX.some((KK => {
          let {
            AX: wK,
            XX: iK
          } = KK;
          return null !== iK && rK.has(wK) && rK.getName(wK) !== iK
        })),
        {
          added: aK,
          removed: VK,
          settingChanges: QK
        } = rK.apply(wK),
        WK = new Set;
      for (const pK of QK)
        for (const KK in pK.settings) WK.add(KK);
      const UK = iK || aK.length > 0 || VK.length > 0;
      (UK || WK.has("hideNameSeed")) && function() {
        const KK = new Map;
        for (const wK of rK.ids()) {
          const iK = rK.getName(wK),
            pK = rK.getSetting(wK, "hideNameSeed");
          void 0 !== iK && void 0 !== pK && null !== pK && KK.set(iK, pK)
        }
        pK.b.replaceAll(KK)
      }(), sK({
        kind: "roster",
        members: UK,
        settings: WK
      })
    })), (0, VK.g)(AK.S, (KK => {
      const wK = (0, XK.g)(AK.S, KK);
      if (void 0 !== wK) {
        for (const {
            Ka: KK,
            wa: iK,
            ia: pK
          }
          of wK) QK[KK] = {
          ...QK[KK],
          [iK]: pK
        };
        sK({
          kind: "cosmetics",
          updates: wK
        })
      }
    })), (0, VK.c)((() => {
      rK.clear(), QK = {}, pK.b.clear(), sK({
        kind: "reset",
        resume: !1
      })
    })), (0, VK.f)((() => {
      rK.clear(), sK({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44853: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => bK,
      f: () => cK,
      g: () => MK,
      i: () => OK
    });
    var pK = iK(1561),
      aK = iK(420),
      AK = iK(96),
      XK = iK(8645),
      VK = iK(44404),
      rK = iK(44427),
      QK = iK(42387),
      WK = iK(44837),
      UK = iK(44835),
      vK = iK(44826),
      sK = iK(44436),
      jK = iK(44453);

    function tK(KK) {
      let {
        deadEId: wK,
        killerEId: iK,
        killerLifeformType: pK,
        withItem: aK,
        killstreak: AK
      } = KK;
      return {
        killer: qK({
          eId: iK,
          lifeformType: pK
        }),
        victim: qK({
          eId: wK
        }),
        withItem: aK,
        killstreak: AK
      }
    }

    function RK(KK) {
      let {
        killer: wK,
        victim: iK,
        withItem: pK
      } = KK;
      return {
        killer: qK(wK),
        victim: qK(iK),
        withItem: pK,
        killstreak: 0
      }
    }

    function cK(KK) {
      HK && NK((() => "killed" === KK.kind ? tK(KK.body) : RK(KK.body)))
    }
    const PK = "#2727f1",
      uK = "#912c2c";

    function YK(KK, wK) {
      var iK;
      return vK.f.has(KK) ? null === (iK = vK.f.getSettings(KK)) || void 0 === iK ? void 0 : iK[wK] : (0, WK.b)(KK, wK)
    }

    function qK(KK) {
      var wK, iK, XK, VK, WK;
      let {
        eId: sK,
        name: jK,
        colour: tK,
        lifeformType: RK
      } = KK;
      if (void 0 === sK || null === sK || "" === sK) {
        const KK = jK || null;
        return {
          id: null,
          shownName: KK,
          lifeformType: null === KK && null !== RK && void 0 !== RK ? RK : null,
          colour: tK || null,
          local: !1,
          realName: null
        }
      }
      const cK = String(sK),
        qK = null === (wK = (0, QK.j)()) || void 0 === wK ? void 0 : wK.api,
        gK = (0, UK.d)(cK),
        IK = null !== (iK = vK.f.getName(cK)) && void 0 !== iK ? iK : null,
        LK = null !== (XK = YK(cK, "hideNameSeed")) && void 0 !== XK ? XK : null;
      let HK = null === IK ? null : (0, pK.c)(IK, !AK.featureFlags.canSeeRealPlayerNames, LK) || null,
        hK = null;
      if (null === HK && void 0 !== qK) {
        const KK = qK.getEntityType(cK);
        "Player" !== KK && (HK = (0, rK.h)(qK, +cK) || null), hK = aK.j.includes(KK) ? KK : null
      }
      return {
        id: cK,
        shownName: HK,
        lifeformType: null === HK && null !== (VK = null !== (WK = hK) && void 0 !== WK ? WK : RK) && void 0 !== VK ? VK : null,
        colour: tK || YK(cK, "killfeedColour") || (gK ? PK : uK),
        local: gK,
        realName: IK
      }
    }
    const gK = 32;
    let IK = [],
      LK = null,
      HK = !1,
      hK = !1;

    function NK(KK) {
      null === LK ? (IK.length === gK && IK.shift(), IK.push(KK)) : LK(KK())
    }

    function bK() {
      hK || (hK = !0, (0, jK.g)(XK.Qc.PlayerKilled, (KK => {
        const wK = (0, sK.i)(KK);
        (0, sK.e)(wK) && NK((() => tK(wK)))
      })), (0, jK.g)(XK.Qc.CustomKillfeed, (KK => {
        const wK = (0, sK.i)(KK);
        (0, sK.e)(wK) && (0, sK.e)(wK.killer) && (0, sK.e)(wK.victim) && NK((() => RK(wK)))
      })), (0, jK.c)((() => {
        IK = []
      })))
    }
    const CK = Object.freeze([0, 0, 0]),
      DK = [0, 0, 0],
      JK = [0, 0, 0],
      MK = {
        kill: {
          watch(KK) {
            if (HK = !0, 0 === IK.length) return LK = KK, () => {
              HK = !1, LK = null
            };
            const wK = setTimeout((() => {
              const wK = IK;
              IK = [], LK = KK;
              for (const pK of wK) try {
                KK(pK())
              } catch (iK) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", iK)
              }
            }), 0);
            return () => {
              clearTimeout(wK), HK = !1, LK = null
            }
          }
        }
      },
      OK = {
        localPos() {
          const KK = (0, QK.j)();
          if (null === KK) return CK;
          const wK = KK.api.apiView;
          for (let iK = 0; iK < 3; iK++) DK[iK] = VK.r.localPos(wK, 0, iK);
          return DK
        },
        targetedBlockPos() {
          const KK = (0, QK.j)();
          if (null === KK || VK.r.targetBlockId(KK.api.apiView, 0) === VK.Qc) return null;
          for (let wK = 0; wK < 3; wK++) JK[wK] = VK.r.targetBlock(KK.api.apiView, 0, wK);
          return JK
        }
      }
  },
  42027: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      e: () => aK,
      h: () => AK
    });
    const pK = 1024,
      aK = 1024 * pK;

    function AK(KK) {
      return (KK / aK).toFixed(1)
    }
  },
  44845: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      e: () => aK,
      g: () => XK
    });
    var pK = iK(44618);
    const aK = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let AK = 0;

    function XK() {
      AK++
    }
    class VK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => AK;
        this.menus = KK, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = KK()
      }
      blurred(KK) {
        this.blurAtMs = KK
      }
      focused(KK) {
        this.focusAtMs = KK
      }
      lockChanged(KK, wK, iK) {
        this.lockLostAtMs = !KK && wK ? iK : -1, KK && (this.menusSeen = this.menus())
      }
      shown(KK) {
        this.lastShowMs = KK, this.menusSeen = this.menus()
      }
      causeAt(KK) {
        const wK = wK => wK >= 0 && wK >= this.lastShowMs && KK - wK <= 3e3 ? KK - wK : NaN,
          iK = this.focusAtMs > this.blurAtMs && this.focusAtMs <= KK ? NaN : wK(this.blurAtMs),
          pK = wK(this.lockLostAtMs);
        let aK = "none";
        return Number.isNaN(pK) || this.menus() === this.menusSeen ? !Number.isNaN(pK) && (Number.isNaN(iK) || this.lockLostAtMs <= this.blurAtMs) ? aK = "lock_loss_first" : Number.isNaN(iK) || (aK = "blur") : aK = "lock_loss_menu", {
          reason: aK,
          blurToHideMs: iK,
          lockLossToHideMs: pK
        }
      }
      listen() {
        const KK = KK => {
            this.blurred(KK.timeStamp)
          },
          wK = KK => {
            this.focused(KK.timeStamp)
          };
        window.addEventListener("blur", KK), window.addEventListener("focus", wK);
        const iK = (0, pK.K)(((KK, wK) => {
          this.lockChanged(KK, (0, pK.h)(), wK)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", KK), window.removeEventListener("focus", wK), iK()
        }
      }
      stop() {
        var KK;
        null === (KK = this.unlisten) || void 0 === KK || KK.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);