export const id = 302;
export const ids = [302];
export const modules = {
  44355: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => xk
    });
    var Qk = Gk(2586);
    let hk = !1;

    function ck() {
      hk = !0
    }

    function xk() {
      hk && (hk = !1, (0, Qk.b)())
    }
  },
  42099: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => xk,
      i: () => Hk
    });
    let Qk = !1;
    const hk = [];

    function ck() {
      return Qk
    }

    function xk(kk) {
      if (Qk === kk) return !1;
      Qk = kk;
      for (const mk of hk) mk();
      return !0
    }

    function Hk(kk) {
      hk.push(kk)
    }
  },
  44352: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      d: () => ck,
      g: () => Hk
    });
    var Qk = Gk(43969),
      hk = Gk(41787);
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

    function ck(kk) {
      if (kk.queries.drawCensus() < Qk.Eb.BYTES) return null;
      const mk = kk.memoryData(kk.scratch(), Qk.Eb.BYTES, 4, "the draw census");
      return null === mk ? null : {
        terrainOpaque: Qk.Eb.terrainOpaque(mk, 0),
        terrainTransparent: Qk.Eb.terrainTransparent(mk, 0),
        terrainPack: Qk.Eb.terrainPack(mk, 0),
        earthSky: Qk.Eb.earthSky(mk, 0),
        skyMeshes: Qk.Eb.skyMeshes(mk, 0),
        regular: Qk.Eb.regular(mk, 0),
        thin: Qk.Eb.thin(mk, 0),
        line: Qk.Eb.line(mk, 0),
        text: Qk.Eb.text(mk, 0),
        particles: Qk.Eb.particles(mk, 0),
        terrainParts: Qk.Eb.terrainParts(mk, 0),
        terrainCompiling: Qk.Eb.terrainCompiling(mk, 0),
        ringCopiesMax: Qk.Eb.ringCopiesMax(mk, 0),
        ringBusyWrites: Qk.Eb.ringBusyWrites(mk, 0),
        glCalls: Qk.Eb.glCalls(mk, 0),
        glDraws: Qk.Eb.glDraws(mk, 0),
        glBufferBinds: Qk.Eb.glBufferBinds(mk, 0),
        glRangeBinds: Qk.Eb.glRangeBinds(mk, 0),
        glAttributes: Qk.Eb.glAttributes(mk, 0),
        glUniforms: Qk.Eb.glUniforms(mk, 0),
        glBufferWrites: Qk.Eb.glBufferWrites(mk, 0),
        glBufferBytes: Qk.Eb.glBufferBytes(mk, 0),
        glTextureUploads: Qk.Eb.glTextureUploads(mk, 0),
        glTextureBytes: Qk.Eb.glTextureBytes(mk, 0),
        glPrograms: Qk.Eb.glPrograms(mk, 0),
        glTextureBinds: Qk.Eb.glTextureBinds(mk, 0)
      }
    }

    function xk(kk) {
      const {
        terrainOpaque: mk,
        terrainTransparent: Gk,
        earthSky: Qk,
        skyMeshes: hk,
        regular: ck,
        thin: xk,
        line: Hk,
        text: Jk,
        particles: dk
      } = kk;
      return mk + Gk + Qk + hk + ck + xk + Hk + Jk + dk
    }

    function Hk() {
      const kk = (0, hk.i)();
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isCoreRunning) ? function(kk) {
        const mk = ck(kk);
        if (null === mk) return [];
        const {
          terrainOpaque: Gk,
          terrainTransparent: Qk,
          terrainPack: hk,
          earthSky: Hk,
          skyMeshes: Jk,
          regular: dk,
          thin: Zk,
          line: jk,
          text: Mk,
          particles: nk
        } = mk;
        return [{
          label: "Drawn",
          value: `${xk(mk)}`
        }, {
          label: "Terrain",
          value: `${Gk} opaque / ${Qk} transparent (${hk} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${dk} / ${Zk}`
        }, {
          label: "Text / Lines",
          value: `${Mk} / ${jk}`
        }, {
          label: "Sky / Particles",
          value: `${Hk+Jk} / ${nk}`
        }]
      }(kk.api) : []
    }
  },
  44323: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk,
      h: () => nk,
      j: () => ek
    });
    var Qk = Gk(2590),
      hk = Gk(12781),
      ck = Gk(1544),
      xk = Gk(41787),
      Hk = Gk(43995),
      Jk = Gk(44002),
      dk = Gk(44010);
    const Zk = new ck.e;
    let jk = !1;

    function Mk(kk) {
      const mk = (0, xk.i)();
      return null !== mk && +kk === mk.api.localId
    }

    function nk() {
      jk || (jk = !0, (0, dk.p)(Hk.m, (kk => {
        var mk, Gk;
        const Qk = (0, Jk.d)(Hk.m, kk);
        if (!(0, Jk.b)(Qk)) return;
        const ck = Qk;
        (0, hk.e)(ck.Lk, Mk) && ek(ck.ik, {
          icon: ck.Tk,
          level: ck.Sk,
          displayName: null !== (mk = ck.Ik) && void 0 !== mk ? mk : null,
          durationMs: null !== (Gk = ck.vk) && void 0 !== Gk ? Gk : null
        })
      })), (0, dk.p)(Hk.O, (kk => {
        const mk = (0, Jk.d)(Hk.O, kk);
        if (!(0, Jk.b)(mk)) return;
        const Gk = mk;
        (0, hk.e)(Gk.Lk, Mk) && Qk.e.remove(Gk.ik)
      })), (0, dk.h)((() => {
        Qk.e.clear()
      })), (0, hk.m)((() => {
        Qk.e.clear()
      })))
    }

    function ek(kk, mk) {
      Qk.e.update(kk, mk), Zk.forEach((mk => {
        mk(kk)
      }))
    }
    const Xk = {
      localEffectUpdated: {
        watch: kk => Zk.add(kk)
      }
    }
  },
  44330: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk
    });
    var Qk = Gk(7791),
      hk = Gk(7786),
      ck = Gk(44004),
      xk = Gk(44010);
    const Hk = new Set(Qk.X),
      Jk = Qk.X.map((kk => (new TextEncoder).encode(kk))),
      dk = new Map;

    function Zk(kk, mk) {
      var Gk;
      return null === (Gk = dk.get(kk)) || void 0 === Gk ? void 0 : Gk[mk]
    }(0, xk.p)(Qk.rc.NewOtherEntitySettings, (kk => {
      kk.payloadKind === hk.Dc.Msgpack && Jk.some((mk => function(kk, mk) {
        const Gk = mk[0];
        for (let Qk = kk.indexOf(Gk); - 1 !== Qk && Qk + mk.length <= kk.length; Qk = kk.indexOf(Gk, Qk + 1)) {
          let Gk = 1;
          for (; Gk < mk.length && kk[Qk + Gk] === mk[Gk];) Gk++;
          if (Gk === mk.length) return !0
        }
        return !1
      }(kk.payload, mk))) && function(kk) {
        if (null === kk || "object" !== typeof kk || null === kk.settings || "object" !== typeof kk.settings) return;
        const mk = String(kk.eId),
          Gk = kk.settings;
        let Qk = dk.get(mk);
        for (const hk in Gk) {
          if (!Hk.has(hk)) continue;
          const kk = Gk[hk];
          null === kk || void 0 === kk ? Qk && delete Qk[hk] : (Qk ??= {}, Qk[hk] = kk)
        }
        Qk && dk.set(mk, Qk)
      }((0, ck.e)(kk.payload))
    })), (0, xk.h)((() => {
      dk.clear()
    }))
  },
  44317: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      h: () => Jk,
      i: () => Zk
    });
    var Qk = Gk(2581),
      hk = Gk(1544),
      ck = Gk(43995),
      xk = Gk(44002),
      Hk = Gk(44010);
    const Jk = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const mk = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Qk of kk.OQ) {
          let kk = this.members.get(Qk.KQ);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(Qk.KQ, kk), mk.added.push(Qk.KQ)), null !== Qk.bQ && (kk.name = Qk.bQ), null !== Qk.tQ || Qk.BQ.length > 0) {
            const Gk = null === Qk.tQ ? {} : JSON.parse(Qk.tQ);
            Object.assign(kk.settings, Gk);
            for (const mk of Qk.BQ) delete kk.settings[mk], Gk[mk] = void 0;
            mk.settingChanges.push({
              playerId: Qk.KQ,
              settings: Gk
            })
          }
        }
        for (const Qk of kk.NQ) {
          const kk = this.members.get(Qk);
          var Gk;
          if (kk) this.members.delete(Qk), mk.removed.push({
            playerId: Qk,
            name: null !== (Gk = kk.name) && void 0 !== Gk ? Gk : void 0
          })
        }
        return mk
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var mk, Gk;
        return null !== (mk = null === (Gk = this.members.get(kk)) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : void 0
      }
      getSettings(kk) {
        var mk;
        return null === (mk = this.members.get(kk)) || void 0 === mk ? void 0 : mk.settings
      }
      getSetting(kk, mk) {
        var Gk;
        return null === (Gk = this.members.get(kk)) || void 0 === Gk ? void 0 : Gk.settings[mk]
      }
      clear() {
        this.members.clear()
      }
    };
    let dk = {};

    function Zk(kk) {
      return dk[kk]
    }
    const jk = new hk.e;

    function Mk(kk) {
      return jk.add(kk)
    }

    function nk(kk) {
      jk.callEach(kk, "a roster listener")
    }(0, Hk.p)(ck.V, (kk => {
      const mk = (0, xk.d)(ck.V, kk);
      if (void 0 === mk) return;
      const Gk = mk.OQ.some((kk => {
          let {
            KQ: mk,
            bQ: Gk
          } = kk;
          return null !== Gk && Jk.has(mk) && Jk.getName(mk) !== Gk
        })),
        {
          added: hk,
          removed: Hk,
          settingChanges: dk
        } = Jk.apply(mk),
        Zk = new Set;
      for (const Qk of dk)
        for (const kk in Qk.settings) Zk.add(kk);
      const jk = Gk || hk.length > 0 || Hk.length > 0;
      (jk || Zk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const mk of Jk.ids()) {
          const Gk = Jk.getName(mk),
            Qk = Jk.getSetting(mk, "hideNameSeed");
          void 0 !== Gk && void 0 !== Qk && null !== Qk && kk.set(Gk, Qk)
        }
        Qk.d.replaceAll(kk)
      }(), nk({
        kind: "roster",
        members: jk,
        settings: Zk
      })
    })), (0, Hk.p)(ck.L, (kk => {
      const mk = (0, xk.d)(ck.L, kk);
      if (void 0 !== mk) {
        for (const {
            Wk: kk,
            Vk: Gk,
            zk: Qk
          }
          of mk) dk[kk] = {
          ...dk[kk],
          [Gk]: Qk
        };
        nk({
          kind: "cosmetics",
          updates: mk
        })
      }
    })), (0, Hk.h)((() => {
      Jk.clear(), dk = {}, Qk.d.clear(), nk({
        kind: "reset",
        resume: !1
      })
    })), (0, Hk.l)((() => {
      Jk.clear(), nk({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44346: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Tk,
      f: () => Uk,
      g: () => Dk,
      h: () => ak
    });
    var Qk = Gk(1494),
      hk = Gk(732),
      ck = Gk(110),
      xk = Gk(7791),
      Hk = Gk(43969),
      Jk = Gk(43988),
      dk = Gk(41787),
      Zk = Gk(44330),
      jk = Gk(44317),
      Mk = Gk(44002),
      nk = Gk(44010);

    function ek(kk) {
      let {
        deadEId: mk,
        killerEId: Gk,
        killerLifeformType: Qk,
        withItem: hk,
        killstreak: ck
      } = kk;
      return {
        killer: qk({
          eId: Gk,
          lifeformType: Qk
        }),
        victim: qk({
          eId: mk
        }),
        withItem: hk,
        killstreak: ck
      }
    }

    function Xk(kk) {
      let {
        killer: mk,
        victim: Gk,
        withItem: Qk
      } = kk;
      return {
        killer: qk(mk),
        victim: qk(Gk),
        withItem: Qk,
        killstreak: 0
      }
    }

    function Uk(kk) {
      Lk && Ik((() => "killed" === kk.kind ? ek(kk.body) : Xk(kk.body)))
    }
    const gk = "#2727f1",
      lk = "#912c2c";

    function pk(kk, mk) {
      var Gk;
      return jk.h.has(kk) ? null === (Gk = jk.h.getSettings(kk)) || void 0 === Gk ? void 0 : Gk[mk] : (0, Zk.e)(kk, mk)
    }

    function qk(kk) {
      var mk, Gk, xk, Hk, Zk;
      let {
        eId: Mk,
        name: nk,
        colour: ek,
        lifeformType: Xk
      } = kk;
      if (void 0 === Mk || null === Mk || "" === Mk) {
        const kk = nk || null;
        return {
          id: null,
          shownName: kk,
          lifeformType: null === kk && null !== Xk && void 0 !== Xk ? Xk : null,
          colour: ek || null,
          local: !1,
          realName: null
        }
      }
      const Uk = String(Mk),
        qk = null === (mk = (0, dk.i)()) || void 0 === mk ? void 0 : mk.api,
        Ck = void 0 !== qk && String(qk.localId) === Uk,
        Rk = null !== (Gk = jk.h.getName(Uk)) && void 0 !== Gk ? Gk : null,
        Pk = null !== (xk = pk(Uk, "hideNameSeed")) && void 0 !== xk ? xk : null;
      let Lk = null === Rk ? null : (0, Qk.c)(Rk, !ck.featureFlags.canSeeRealPlayerNames, Pk) || null,
        ik = null;
      if (null === Lk && void 0 !== qk) {
        const kk = qk.getEntityType(Uk);
        "Player" !== kk && (Lk = (0, Jk.g)(qk, +Uk) || null), ik = hk.g.includes(kk) ? kk : null
      }
      return {
        id: Uk,
        shownName: Lk,
        lifeformType: null === Lk && null !== (Hk = null !== (Zk = ik) && void 0 !== Zk ? Zk : Xk) && void 0 !== Hk ? Hk : null,
        colour: ek || pk(Uk, "killfeedColour") || (Ck ? gk : lk),
        local: Ck,
        realName: Rk
      }
    }
    const Ck = 32;
    let Rk = [],
      Pk = null,
      Lk = !1,
      ik = !1;

    function Ik(kk) {
      null === Pk ? (Rk.length === Ck && Rk.shift(), Rk.push(kk)) : Pk(kk())
    }

    function Tk() {
      ik || (ik = !0, (0, nk.p)(xk.rc.PlayerKilled, (kk => {
        const mk = (0, Mk.h)(kk);
        (0, Mk.b)(mk) && Ik((() => ek(mk)))
      })), (0, nk.p)(xk.rc.CustomKillfeed, (kk => {
        const mk = (0, Mk.h)(kk);
        (0, Mk.b)(mk) && (0, Mk.b)(mk.killer) && (0, Mk.b)(mk.victim) && Ik((() => Xk(mk)))
      })), (0, nk.h)((() => {
        Rk = []
      })))
    }
    const vk = Object.freeze([0, 0, 0]),
      Sk = [0, 0, 0],
      uk = [0, 0, 0],
      Dk = {
        kill: {
          watch(kk) {
            if (Lk = !0, 0 === Rk.length) return Pk = kk, () => {
              Lk = !1, Pk = null
            };
            const mk = setTimeout((() => {
              const mk = Rk;
              Rk = [], Pk = kk;
              for (const Qk of mk) try {
                kk(Qk())
              } catch (Gk) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Gk)
              }
            }), 0);
            return () => {
              clearTimeout(mk), Lk = !1, Pk = null
            }
          }
        }
      },
      ak = {
        localPos() {
          const kk = (0, dk.i)();
          if (null === kk) return vk;
          const mk = kk.api.apiView;
          for (let Gk = 0; Gk < 3; Gk++) Sk[Gk] = Hk.r.localPos(mk, 0, Gk);
          return Sk
        },
        targetedBlockPos() {
          const kk = (0, dk.i)();
          if (null === kk || Hk.r.targetBlockId(kk.api.apiView, 0) === Hk.bd) return null;
          for (let mk = 0; mk < 3; mk++) uk[mk] = Hk.r.targetBlock(kk.api.apiView, 0, mk);
          return uk
        }
      }
  },
  41412: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      f: () => hk,
      h: () => ck
    });
    const Qk = 1024,
      hk = 1024 * Qk;

    function ck(kk) {
      return (kk / hk).toFixed(1)
    }
  },
  44338: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      i: () => hk,
      l: () => xk
    });
    var Qk = Gk(44150);
    const hk = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let ck = 0;

    function xk() {
      ck++
    }
    class Hk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => ck;
        this.menus = kk, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = kk()
      }
      blurred(kk) {
        this.blurAtMs = kk
      }
      focused(kk) {
        this.focusAtMs = kk
      }
      lockChanged(kk, mk, Gk) {
        this.lockLostAtMs = !kk && mk ? Gk : -1, kk && (this.menusSeen = this.menus())
      }
      shown(kk) {
        this.lastShowMs = kk, this.menusSeen = this.menus()
      }
      causeAt(kk) {
        const mk = mk => mk >= 0 && mk >= this.lastShowMs && kk - mk <= 3e3 ? kk - mk : NaN,
          Gk = this.focusAtMs > this.blurAtMs && this.focusAtMs <= kk ? NaN : mk(this.blurAtMs),
          Qk = mk(this.lockLostAtMs);
        let hk = "none";
        return Number.isNaN(Qk) || this.menus() === this.menusSeen ? !Number.isNaN(Qk) && (Number.isNaN(Gk) || this.lockLostAtMs <= this.blurAtMs) ? hk = "lock_loss_first" : Number.isNaN(Gk) || (hk = "blur") : hk = "lock_loss_menu", {
          reason: hk,
          blurToHideMs: Gk,
          lockLossToHideMs: Qk
        }
      }
      listen() {
        const kk = kk => {
            this.blurred(kk.timeStamp)
          },
          mk = kk => {
            this.focused(kk.timeStamp)
          };
        window.addEventListener("blur", kk), window.addEventListener("focus", mk);
        const Gk = (0, Qk.y)(((kk, mk) => {
          this.lockChanged(kk, (0, Qk.h)(), mk)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", kk), window.removeEventListener("focus", mk), Gk()
        }
      }
      stop() {
        var kk;
        null === (kk = this.unlisten) || void 0 === kk || kk.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);