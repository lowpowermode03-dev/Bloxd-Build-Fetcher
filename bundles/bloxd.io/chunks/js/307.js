export const id = 307;
export const ids = [307];
export const modules = {
  44894: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      h: () => vw
    });
    var sw = xw(2838);
    let Kw = !1;

    function ow() {
      Kw = !0
    }

    function vw() {
      Kw && (Kw = !1, (0, sw.d)())
    }
  },
  42768: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      h: () => vw,
      k: () => Ow
    });
    let sw = !1;
    const Kw = [];

    function ow() {
      return sw
    }

    function vw(ww) {
      if (sw === ww) return !1;
      sw = ww;
      for (const dw of Kw) dw();
      return !0
    }

    function Ow(ww) {
      Kw.push(ww)
    }
  },
  44885: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      e: () => ow,
      h: () => Ow
    });
    var sw = xw(44435),
      Kw = xw(42468);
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

    function ow(ww) {
      if (ww.queries.drawCensus() < sw.Cb.BYTES) return null;
      const dw = ww.memoryData(ww.scratch(), sw.Cb.BYTES, 4, "the draw census");
      return null === dw ? null : {
        terrainOpaque: sw.Cb.terrainOpaque(dw, 0),
        terrainTransparent: sw.Cb.terrainTransparent(dw, 0),
        terrainPack: sw.Cb.terrainPack(dw, 0),
        earthSky: sw.Cb.earthSky(dw, 0),
        skyMeshes: sw.Cb.skyMeshes(dw, 0),
        regular: sw.Cb.regular(dw, 0),
        thin: sw.Cb.thin(dw, 0),
        line: sw.Cb.line(dw, 0),
        text: sw.Cb.text(dw, 0),
        particles: sw.Cb.particles(dw, 0),
        terrainParts: sw.Cb.terrainParts(dw, 0),
        terrainCompiling: sw.Cb.terrainCompiling(dw, 0),
        ringCopiesMax: sw.Cb.ringCopiesMax(dw, 0),
        ringBusyWrites: sw.Cb.ringBusyWrites(dw, 0),
        glCalls: sw.Cb.glCalls(dw, 0),
        glDraws: sw.Cb.glDraws(dw, 0),
        glBufferBinds: sw.Cb.glBufferBinds(dw, 0),
        glRangeBinds: sw.Cb.glRangeBinds(dw, 0),
        glAttributes: sw.Cb.glAttributes(dw, 0),
        glUniforms: sw.Cb.glUniforms(dw, 0),
        glBufferWrites: sw.Cb.glBufferWrites(dw, 0),
        glBufferBytes: sw.Cb.glBufferBytes(dw, 0),
        glTextureUploads: sw.Cb.glTextureUploads(dw, 0),
        glTextureBytes: sw.Cb.glTextureBytes(dw, 0),
        glPrograms: sw.Cb.glPrograms(dw, 0),
        glTextureBinds: sw.Cb.glTextureBinds(dw, 0)
      }
    }

    function vw(ww) {
      const {
        terrainOpaque: dw,
        terrainTransparent: xw,
        earthSky: sw,
        skyMeshes: Kw,
        regular: ow,
        thin: vw,
        line: Ow,
        text: Ww,
        particles: Sw
      } = ww;
      return dw + xw + sw + Kw + ow + vw + Ow + Ww + Sw
    }

    function Ow() {
      const ww = (0, Kw.i)();
      return !0 === (null === ww || void 0 === ww ? void 0 : ww.isCoreRunning) ? function(ww) {
        const dw = ow(ww);
        if (null === dw) return [];
        const {
          terrainOpaque: xw,
          terrainTransparent: sw,
          terrainPack: Kw,
          earthSky: Ow,
          skyMeshes: Ww,
          regular: Sw,
          thin: Cw,
          line: Hw,
          text: bw,
          particles: mw
        } = dw;
        return [{
          label: "Drawn",
          value: `${vw(dw)}`
        }, {
          label: "Terrain",
          value: `${xw} opaque / ${sw} transparent (${Kw} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Sw} / ${Cw}`
        }, {
          label: "Text / Lines",
          value: `${bw} / ${Hw}`
        }, {
          label: "Sky / Particles",
          value: `${Ow+Ww} / ${mw}`
        }]
      }(ww.api) : []
    }
  },
  44855: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Dw,
      e: () => bw,
      i: () => mw
    });
    var sw = xw(2844),
      Kw = xw(13484),
      ow = xw(1691),
      vw = xw(44466),
      Ow = xw(44862),
      Ww = xw(44471),
      Sw = xw(44487);
    const Cw = new ow.e;
    let Hw = !1;

    function bw() {
      Hw || (Hw = !0, (0, Sw.l)(vw.i, (ww => {
        var dw, xw;
        const sw = (0, Ww.d)(vw.i, ww);
        if (!(0, Ww.b)(sw)) return;
        const ow = sw;
        (0, Kw.e)(ow.Mx, Ow.b) && mw(ow.nx, {
          icon: ow.Ix,
          level: ow.Px,
          displayName: null !== (dw = ow.Vx) && void 0 !== dw ? dw : null,
          durationMs: null !== (xw = ow.Nx) && void 0 !== xw ? xw : null
        })
      })), (0, Sw.l)(vw.M, (ww => {
        const dw = (0, Ww.d)(vw.M, ww);
        if (!(0, Ww.b)(dw)) return;
        const xw = dw;
        (0, Kw.e)(xw.Mx, Ow.b) && sw.e.remove(xw.nx)
      })), (0, Sw.h)((() => {
        sw.e.clear()
      })), (0, Kw.p)((() => {
        sw.e.clear()
      })))
    }

    function mw(ww, dw) {
      sw.e.update(ww, dw), Cw.forEach((dw => {
        dw(ww)
      }))
    }
    const Dw = {
      localEffectUpdated: {
        watch: ww => Cw.add(ww)
      }
    }
  },
  44864: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw
    });
    var sw = xw(8527),
      Kw = xw(8524),
      ow = xw(44478),
      vw = xw(44487);
    const Ow = new Set(sw.nb),
      Ww = sw.nb.map((ww => (new TextEncoder).encode(ww))),
      Sw = new Map;

    function Cw(ww, dw) {
      var xw;
      return null === (xw = Sw.get(ww)) || void 0 === xw ? void 0 : xw[dw]
    }(0, vw.l)(sw.Wc.NewOtherEntitySettings, (ww => {
      ww.payloadKind === Kw.Cc.Msgpack && Ww.some((dw => function(ww, dw) {
        const xw = dw[0];
        for (let sw = ww.indexOf(xw); - 1 !== sw && sw + dw.length <= ww.length; sw = ww.indexOf(xw, sw + 1)) {
          let xw = 1;
          for (; xw < dw.length && ww[sw + xw] === dw[xw];) xw++;
          if (xw === dw.length) return !0
        }
        return !1
      }(ww.payload, dw))) && function(ww) {
        if (null === ww || "object" !== typeof ww || null === ww.settings || "object" !== typeof ww.settings) return;
        const dw = String(ww.eId),
          xw = ww.settings;
        let sw = Sw.get(dw);
        for (const Kw in xw) {
          if (!Ow.has(Kw)) continue;
          const ww = xw[Kw];
          null === ww || void 0 === ww ? sw && delete sw[Kw] : (sw ??= {}, sw[Kw] = ww)
        }
        sw && Sw.set(dw, sw)
      }((0, ow.c)(ww.payload))
    })), (0, vw.h)((() => {
      Sw.clear()
    }))
  },
  44862: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw
    });
    var sw = xw(42468);

    function Kw(ww) {
      const dw = (0, sw.i)();
      return null !== dw && String(ww) === String(dw.api.localId)
    }
  },
  44852: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw,
      g: () => Ww,
      h: () => Cw
    });
    var sw = xw(2831),
      Kw = xw(1691),
      ow = xw(44466),
      vw = xw(44471),
      Ow = xw(44487);
    const Ww = new class {
      constructor() {
        this.members = new Map
      }
      apply(ww) {
        const dw = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const sw of ww.av) {
          let ww = this.members.get(sw.Av);
          if (ww || (ww = {
              name: null,
              settings: {}
            }, this.members.set(sw.Av, ww), dw.added.push(sw.Av)), null !== sw.jv && (ww.name = sw.jv), null !== sw.hv || sw.qv.length > 0) {
            const xw = null === sw.hv ? {} : JSON.parse(sw.hv);
            Object.assign(ww.settings, xw);
            for (const dw of sw.qv) delete ww.settings[dw], xw[dw] = void 0;
            dw.settingChanges.push({
              playerId: sw.Av,
              settings: xw
            })
          }
        }
        for (const sw of ww.uv) {
          const ww = this.members.get(sw);
          var xw;
          if (ww) this.members.delete(sw), dw.removed.push({
            playerId: sw,
            name: null !== (xw = ww.name) && void 0 !== xw ? xw : void 0
          })
        }
        return dw
      }
      has(ww) {
        return this.members.has(ww)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ww) {
        var dw, xw;
        return null !== (dw = null === (xw = this.members.get(ww)) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : void 0
      }
      getSettings(ww) {
        var dw;
        return null === (dw = this.members.get(ww)) || void 0 === dw ? void 0 : dw.settings
      }
      getSetting(ww, dw) {
        var xw;
        return null === (xw = this.members.get(ww)) || void 0 === xw ? void 0 : xw.settings[dw]
      }
      clear() {
        this.members.clear()
      }
    };
    let Sw = {};

    function Cw(ww) {
      return Sw[ww]
    }
    const Hw = new Kw.e;

    function bw(ww) {
      return Hw.add(ww)
    }

    function mw(ww) {
      Hw.callEach(ww, "a roster listener")
    }(0, Ow.l)(ow.Z, (ww => {
      const dw = (0, vw.d)(ow.Z, ww);
      if (void 0 === dw) return;
      const xw = dw.av.some((ww => {
          let {
            Av: dw,
            jv: xw
          } = ww;
          return null !== xw && Ww.has(dw) && Ww.getName(dw) !== xw
        })),
        {
          added: Kw,
          removed: Ow,
          settingChanges: Sw
        } = Ww.apply(dw),
        Cw = new Set;
      for (const sw of Sw)
        for (const ww in sw.settings) Cw.add(ww);
      const Hw = xw || Kw.length > 0 || Ow.length > 0;
      (Hw || Cw.has("hideNameSeed")) && function() {
        const ww = new Map;
        for (const dw of Ww.ids()) {
          const xw = Ww.getName(dw),
            sw = Ww.getSetting(dw, "hideNameSeed");
          void 0 !== xw && void 0 !== sw && null !== sw && ww.set(xw, sw)
        }
        sw.d.replaceAll(ww)
      }(), mw({
        kind: "roster",
        members: Hw,
        settings: Cw
      })
    })), (0, Ow.l)(ow.K, (ww => {
      const dw = (0, vw.d)(ow.K, ww);
      if (void 0 !== dw) {
        for (const {
            MK: ww,
            nK: xw,
            VK: sw
          }
          of dw) Sw[ww] = {
          ...Sw[ww],
          [xw]: sw
        };
        mw({
          kind: "cosmetics",
          updates: dw
        })
      }
    })), (0, Ow.h)((() => {
      Ww.clear(), Sw = {}, sw.d.clear(), mw({
        kind: "reset",
        resume: !1
      })
    })), (0, Ow.j)((() => {
      Ww.clear(), mw({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44876: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Tw,
      c: () => Mw,
      d: () => Aw,
      h: () => jw
    });
    var sw = xw(1635),
      Kw = xw(460),
      ow = xw(106),
      vw = xw(8527),
      Ow = xw(44435),
      Ww = xw(44460),
      Sw = xw(42468),
      Cw = xw(44864),
      Hw = xw(44862),
      bw = xw(44852),
      mw = xw(44471),
      Dw = xw(44487);

    function Yw(ww) {
      let {
        deadEId: dw,
        killerEId: xw,
        killerLifeformType: sw,
        withItem: Kw,
        killstreak: ow
      } = ww;
      return {
        killer: Nw({
          eId: xw,
          lifeformType: sw
        }),
        victim: Nw({
          eId: dw
        }),
        withItem: Kw,
        killstreak: ow
      }
    }

    function tw(ww) {
      let {
        killer: dw,
        victim: xw,
        withItem: sw
      } = ww;
      return {
        killer: Nw(dw),
        victim: Nw(xw),
        withItem: sw,
        killstreak: 0
      }
    }

    function Mw(ww) {
      fw && pw((() => "killed" === ww.kind ? Yw(ww.body) : tw(ww.body)))
    }
    const nw = "#2727f1",
      Vw = "#912c2c";

    function Iw(ww, dw) {
      var xw;
      return bw.g.has(ww) ? null === (xw = bw.g.getSettings(ww)) || void 0 === xw ? void 0 : xw[dw] : (0, Cw.b)(ww, dw)
    }

    function Nw(ww) {
      var dw, xw, vw, Ow, Cw;
      let {
        eId: mw,
        name: Dw,
        colour: Yw,
        lifeformType: tw
      } = ww;
      if (void 0 === mw || null === mw || "" === mw) {
        const ww = Dw || null;
        return {
          id: null,
          shownName: ww,
          lifeformType: null === ww && null !== tw && void 0 !== tw ? tw : null,
          colour: Yw || null,
          local: !1,
          realName: null
        }
      }
      const Mw = String(mw),
        Nw = null === (dw = (0, Sw.i)()) || void 0 === dw ? void 0 : dw.api,
        Pw = (0, Hw.b)(Mw),
        yw = null !== (xw = bw.g.getName(Mw)) && void 0 !== xw ? xw : null,
        Ew = null !== (vw = Iw(Mw, "hideNameSeed")) && void 0 !== vw ? vw : null;
      let fw = null === yw ? null : (0, sw.d)(yw, !ow.featureFlags.canSeeRealPlayerNames, Ew) || null,
        Jw = null;
      if (null === fw && void 0 !== Nw) {
        const ww = Nw.getEntityType(Mw);
        "Player" !== ww && (fw = (0, Ww.h)(Nw, +Mw) || null), Jw = Kw.i.includes(ww) ? ww : null
      }
      return {
        id: Mw,
        shownName: fw,
        lifeformType: null === fw && null !== (Ow = null !== (Cw = Jw) && void 0 !== Cw ? Cw : tw) && void 0 !== Ow ? Ow : null,
        colour: Yw || Iw(Mw, "killfeedColour") || (Pw ? nw : Vw),
        local: Pw,
        realName: yw
      }
    }
    const Pw = 32;
    let yw = [],
      Ew = null,
      fw = !1,
      Jw = !1;

    function pw(ww) {
      null === Ew ? (yw.length === Pw && yw.shift(), yw.push(ww)) : Ew(ww())
    }

    function Tw() {
      Jw || (Jw = !0, (0, Dw.l)(vw.Wc.PlayerKilled, (ww => {
        const dw = (0, mw.f)(ww);
        (0, mw.b)(dw) && pw((() => Yw(dw)))
      })), (0, Dw.l)(vw.Wc.CustomKillfeed, (ww => {
        const dw = (0, mw.f)(ww);
        (0, mw.b)(dw) && (0, mw.b)(dw.killer) && (0, mw.b)(dw.victim) && pw((() => tw(dw)))
      })), (0, Dw.h)((() => {
        yw = []
      })))
    }
    const Uw = Object.freeze([0, 0, 0]),
      iw = [0, 0, 0],
      aw = [0, 0, 0],
      Aw = {
        kill: {
          watch(ww) {
            if (fw = !0, 0 === yw.length) return Ew = ww, () => {
              fw = !1, Ew = null
            };
            const dw = setTimeout((() => {
              const dw = yw;
              yw = [], Ew = ww;
              for (const sw of dw) try {
                ww(sw())
              } catch (xw) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", xw)
              }
            }), 0);
            return () => {
              clearTimeout(dw), fw = !1, Ew = null
            }
          }
        }
      },
      jw = {
        localPos() {
          const ww = (0, Sw.i)();
          if (null === ww) return Uw;
          const dw = ww.api.apiView;
          for (let xw = 0; xw < 3; xw++) iw[xw] = Ow.u.localPos(dw, 0, xw);
          return iw
        },
        targetedBlockPos() {
          const ww = (0, Sw.i)();
          if (null === ww || Ow.u.targetBlockId(ww.api.apiView, 0) === Ow.qd) return null;
          for (let dw = 0; dw < 3; dw++) aw[dw] = Ow.u.targetBlock(ww.api.apiView, 0, dw);
          return aw
        }
      }
  },
  42094: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw,
      g: () => ow
    });
    const sw = 1024,
      Kw = 1024 * sw;

    function ow(ww) {
      return (ww / Kw).toFixed(1)
    }
  },
  44872: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      g: () => Kw,
      k: () => vw
    });
    var sw = xw(44639);
    const Kw = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let ow = 0;

    function vw() {
      ow++
    }
    class Ow {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => ow;
        this.menus = ww, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = ww()
      }
      blurred(ww) {
        this.blurAtMs = ww
      }
      focused(ww) {
        this.focusAtMs = ww
      }
      lockChanged(ww, dw, xw) {
        this.lockLostAtMs = !ww && dw ? xw : -1, ww && (this.menusSeen = this.menus())
      }
      shown(ww) {
        this.lastShowMs = ww, this.menusSeen = this.menus()
      }
      causeAt(ww) {
        const dw = dw => dw >= 0 && dw >= this.lastShowMs && ww - dw <= 3e3 ? ww - dw : NaN,
          xw = this.focusAtMs > this.blurAtMs && this.focusAtMs <= ww ? NaN : dw(this.blurAtMs),
          sw = dw(this.lockLostAtMs);
        let Kw = "none";
        return Number.isNaN(sw) || this.menus() === this.menusSeen ? !Number.isNaN(sw) && (Number.isNaN(xw) || this.lockLostAtMs <= this.blurAtMs) ? Kw = "lock_loss_first" : Number.isNaN(xw) || (Kw = "blur") : Kw = "lock_loss_menu", {
          reason: Kw,
          blurToHideMs: xw,
          lockLossToHideMs: sw
        }
      }
      listen() {
        const ww = ww => {
            this.blurred(ww.timeStamp)
          },
          dw = ww => {
            this.focused(ww.timeStamp)
          };
        window.addEventListener("blur", ww), window.addEventListener("focus", dw);
        const xw = (0, sw.z)(((ww, dw) => {
          this.lockChanged(ww, (0, sw.f)(), dw)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", ww), window.removeEventListener("focus", dw), xw()
        }
      }
      stop() {
        var ww;
        null === (ww = this.unlisten) || void 0 === ww || ww.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);