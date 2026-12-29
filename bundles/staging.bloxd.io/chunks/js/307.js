export const id = 307;
export const ids = [307];
export const modules = {
  44839: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      d: () => Oh
    });
    var xh = Bh(2653);
    let Vh = !1;

    function kh() {
      Vh = !0
    }

    function Oh() {
      Vh && (Vh = !1, (0, xh.e)())
    }
  },
  42727: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => Oh,
      g: () => vh
    });
    let xh = !1;
    const Vh = [];

    function kh() {
      return xh
    }

    function Oh(hh) {
      if (xh === hh) return !1;
      xh = hh;
      for (const bh of Vh) bh();
      return !0
    }

    function vh(hh) {
      Vh.push(hh)
    }
  },
  44836: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      g: () => kh,
      h: () => vh
    });
    var xh = Bh(44382),
      Vh = Bh(42390);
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

    function kh(hh) {
      if (hh.queries.drawCensus() < xh.qb.BYTES) return null;
      const bh = hh.memoryData(hh.scratch(), xh.qb.BYTES, 4, "the draw census");
      return null === bh ? null : {
        terrainOpaque: xh.qb.terrainOpaque(bh, 0),
        terrainTransparent: xh.qb.terrainTransparent(bh, 0),
        terrainPack: xh.qb.terrainPack(bh, 0),
        earthSky: xh.qb.earthSky(bh, 0),
        skyMeshes: xh.qb.skyMeshes(bh, 0),
        regular: xh.qb.regular(bh, 0),
        thin: xh.qb.thin(bh, 0),
        line: xh.qb.line(bh, 0),
        text: xh.qb.text(bh, 0),
        particles: xh.qb.particles(bh, 0),
        terrainParts: xh.qb.terrainParts(bh, 0),
        terrainCompiling: xh.qb.terrainCompiling(bh, 0),
        ringCopiesMax: xh.qb.ringCopiesMax(bh, 0),
        ringBusyWrites: xh.qb.ringBusyWrites(bh, 0),
        glCalls: xh.qb.glCalls(bh, 0),
        glDraws: xh.qb.glDraws(bh, 0),
        glBufferBinds: xh.qb.glBufferBinds(bh, 0),
        glRangeBinds: xh.qb.glRangeBinds(bh, 0),
        glAttributes: xh.qb.glAttributes(bh, 0),
        glUniforms: xh.qb.glUniforms(bh, 0),
        glBufferWrites: xh.qb.glBufferWrites(bh, 0),
        glBufferBytes: xh.qb.glBufferBytes(bh, 0),
        glTextureUploads: xh.qb.glTextureUploads(bh, 0),
        glTextureBytes: xh.qb.glTextureBytes(bh, 0),
        glPrograms: xh.qb.glPrograms(bh, 0),
        glTextureBinds: xh.qb.glTextureBinds(bh, 0)
      }
    }

    function Oh(hh) {
      const {
        terrainOpaque: bh,
        terrainTransparent: Bh,
        earthSky: xh,
        skyMeshes: Vh,
        regular: kh,
        thin: Oh,
        line: vh,
        text: Zh,
        particles: Rh
      } = hh;
      return bh + Bh + xh + Vh + kh + Oh + vh + Zh + Rh
    }

    function vh() {
      const hh = (0, Vh.h)();
      return !0 === (null === hh || void 0 === hh ? void 0 : hh.isCoreRunning) ? function(hh) {
        const bh = kh(hh);
        if (null === bh) return [];
        const {
          terrainOpaque: Bh,
          terrainTransparent: xh,
          terrainPack: Vh,
          earthSky: vh,
          skyMeshes: Zh,
          regular: Rh,
          thin: nh,
          line: oh,
          text: Wh,
          particles: Th
        } = bh;
        return [{
          label: "Drawn",
          value: `${Oh(bh)}`
        }, {
          label: "Terrain",
          value: `${Bh} opaque / ${xh} transparent (${Vh} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Rh} / ${nh}`
        }, {
          label: "Text / Lines",
          value: `${Wh} / ${oh}`
        }, {
          label: "Sky / Particles",
          value: `${vh+Zh} / ${Th}`
        }]
      }(hh.api) : []
    }
  },
  44801: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Hh,
      h: () => Wh,
      l: () => Th
    });
    var xh = Bh(2662),
      Vh = Bh(13467),
      kh = Bh(1587),
      Oh = Bh(44411),
      vh = Bh(44810),
      Zh = Bh(44414),
      Rh = Bh(44431);
    const nh = new kh.b;
    let oh = !1;

    function Wh() {
      oh || (oh = !0, (0, Rh.f)(Oh.k, (hh => {
        var bh, Bh;
        const xh = (0, Zh.c)(Oh.k, hh);
        if (!(0, Zh.b)(xh)) return;
        const kh = xh;
        (0, Vh.h)(kh.WB, vh.c) && Th(kh.TB, {
          icon: kh.tB,
          level: kh.XB,
          displayName: null !== (bh = kh.HB) && void 0 !== bh ? bh : null,
          durationMs: null !== (Bh = kh.fB) && void 0 !== Bh ? Bh : null
        })
      })), (0, Rh.f)(Oh.P, (hh => {
        const bh = (0, Zh.c)(Oh.P, hh);
        if (!(0, Zh.b)(bh)) return;
        const Bh = bh;
        (0, Vh.h)(Bh.WB, vh.c) && xh.d.remove(Bh.TB)
      })), (0, Rh.d)((() => {
        xh.d.clear()
      })), (0, Vh.s)((() => {
        xh.d.clear()
      })))
    }

    function Th(hh, bh) {
      xh.d.update(hh, bh), nh.forEach((bh => {
        bh(hh)
      }))
    }
    const Hh = {
      localEffectUpdated: {
        watch: hh => nh.add(hh)
      }
    }
  },
  44816: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh
    });
    var xh = Bh(8393),
      Vh = Bh(8389),
      kh = Bh(44417),
      Oh = Bh(44431);
    const vh = new Set(xh.$),
      Zh = xh.$.map((hh => (new TextEncoder).encode(hh))),
      Rh = new Map;

    function nh(hh, bh) {
      var Bh;
      return null === (Bh = Rh.get(hh)) || void 0 === Bh ? void 0 : Bh[bh]
    }(0, Oh.f)(xh.Mc.NewOtherEntitySettings, (hh => {
      hh.payloadKind === Vh.Bc.Msgpack && Zh.some((bh => function(hh, bh) {
        const Bh = bh[0];
        for (let xh = hh.indexOf(Bh); - 1 !== xh && xh + bh.length <= hh.length; xh = hh.indexOf(Bh, xh + 1)) {
          let Bh = 1;
          for (; Bh < bh.length && hh[xh + Bh] === bh[Bh];) Bh++;
          if (Bh === bh.length) return !0
        }
        return !1
      }(hh.payload, bh))) && function(hh) {
        if (null === hh || "object" !== typeof hh || null === hh.settings || "object" !== typeof hh.settings) return;
        const bh = String(hh.eId),
          Bh = hh.settings;
        let xh = Rh.get(bh);
        for (const Vh in Bh) {
          if (!vh.has(Vh)) continue;
          const hh = Bh[Vh];
          null === hh || void 0 === hh ? xh && delete xh[Vh] : (xh ??= {}, xh[Vh] = hh)
        }
        xh && Rh.set(bh, xh)
      }((0, kh.e)(hh.payload))
    })), (0, Oh.d)((() => {
      Rh.clear()
    }))
  },
  44810: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(42390);

    function Vh(hh) {
      const bh = (0, xh.h)();
      return null !== bh && String(hh) === String(bh.api.localId)
    }
  },
  44799: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      f: () => Zh,
      h: () => nh
    });
    var xh = Bh(2647),
      Vh = Bh(1587),
      kh = Bh(44411),
      Oh = Bh(44414),
      vh = Bh(44431);
    const Zh = new class {
      constructor() {
        this.members = new Map
      }
      apply(hh) {
        const bh = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const xh of hh.WO) {
          let hh = this.members.get(xh.HO);
          if (hh || (hh = {
              name: null,
              settings: {}
            }, this.members.set(xh.HO, hh), bh.added.push(xh.HO)), null !== xh.tO && (hh.name = xh.tO), null !== xh.fO || xh.XO.length > 0) {
            const Bh = null === xh.fO ? {} : JSON.parse(xh.fO);
            Object.assign(hh.settings, Bh);
            for (const bh of xh.XO) delete hh.settings[bh], Bh[bh] = void 0;
            bh.settingChanges.push({
              playerId: xh.HO,
              settings: Bh
            })
          }
        }
        for (const xh of hh.KO) {
          const hh = this.members.get(xh);
          var Bh;
          if (hh) this.members.delete(xh), bh.removed.push({
            playerId: xh,
            name: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : void 0
          })
        }
        return bh
      }
      has(hh) {
        return this.members.has(hh)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(hh) {
        var bh, Bh;
        return null !== (bh = null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : void 0
      }
      getSettings(hh) {
        var bh;
        return null === (bh = this.members.get(hh)) || void 0 === bh ? void 0 : bh.settings
      }
      getSetting(hh, bh) {
        var Bh;
        return null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.settings[bh]
      }
      clear() {
        this.members.clear()
      }
    };
    let Rh = {};

    function nh(hh) {
      return Rh[hh]
    }
    const oh = new Vh.b;

    function Wh(hh) {
      return oh.add(hh)
    }

    function Th(hh) {
      oh.callEach(hh, "a roster listener")
    }(0, vh.f)(kh.bb, (hh => {
      const bh = (0, Oh.c)(kh.bb, hh);
      if (void 0 === bh) return;
      const Bh = bh.WO.some((hh => {
          let {
            HO: bh,
            tO: Bh
          } = hh;
          return null !== Bh && Zh.has(bh) && Zh.getName(bh) !== Bh
        })),
        {
          added: Vh,
          removed: vh,
          settingChanges: Rh
        } = Zh.apply(bh),
        nh = new Set;
      for (const xh of Rh)
        for (const hh in xh.settings) nh.add(hh);
      const oh = Bh || Vh.length > 0 || vh.length > 0;
      (oh || nh.has("hideNameSeed")) && function() {
        const hh = new Map;
        for (const bh of Zh.ids()) {
          const Bh = Zh.getName(bh),
            xh = Zh.getSetting(bh, "hideNameSeed");
          void 0 !== Bh && void 0 !== xh && null !== xh && hh.set(Bh, xh)
        }
        xh.e.replaceAll(hh)
      }(), Th({
        kind: "roster",
        members: oh,
        settings: nh
      })
    })), (0, vh.f)(kh.N, (hh => {
      const bh = (0, Oh.c)(kh.N, hh);
      if (void 0 !== bh) {
        for (const {
            ZV: hh,
            RV: Bh,
            nV: xh
          }
          of bh) Rh[hh] = {
          ...Rh[hh],
          [Bh]: xh
        };
        Th({
          kind: "cosmetics",
          updates: bh
        })
      }
    })), (0, vh.d)((() => {
      Zh.clear(), Rh = {}, xh.e.clear(), Th({
        kind: "reset",
        resume: !1
      })
    })), (0, vh.e)((() => {
      Zh.clear(), Th({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44833: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => dh,
      e: () => Xh,
      g: () => ah,
      j: () => Nh
    });
    var xh = Bh(1535),
      Vh = Bh(402),
      kh = Bh(87),
      Oh = Bh(8393),
      vh = Bh(44382),
      Zh = Bh(44404),
      Rh = Bh(42390),
      nh = Bh(44816),
      oh = Bh(44810),
      Wh = Bh(44799),
      Th = Bh(44414),
      Hh = Bh(44431);

    function th(hh) {
      let {
        deadEId: bh,
        killerEId: Bh,
        killerLifeformType: xh,
        withItem: Vh,
        killstreak: kh
      } = hh;
      return {
        killer: lh({
          eId: Bh,
          lifeformType: xh
        }),
        victim: lh({
          eId: bh
        }),
        withItem: Vh,
        killstreak: kh
      }
    }

    function fh(hh) {
      let {
        killer: bh,
        victim: Bh,
        withItem: xh
      } = hh;
      return {
        killer: lh(bh),
        victim: lh(Bh),
        withItem: xh,
        killstreak: 0
      }
    }

    function Xh(hh) {
      Qh && ph((() => "killed" === hh.kind ? th(hh.body) : fh(hh.body)))
    }
    const Kh = "#2727f1",
      mh = "#912c2c";

    function wh(hh, bh) {
      var Bh;
      return Wh.f.has(hh) ? null === (Bh = Wh.f.getSettings(hh)) || void 0 === Bh ? void 0 : Bh[bh] : (0, nh.d)(hh, bh)
    }

    function lh(hh) {
      var bh, Bh, Oh, vh, nh;
      let {
        eId: Th,
        name: Hh,
        colour: th,
        lifeformType: fh
      } = hh;
      if (void 0 === Th || null === Th || "" === Th) {
        const hh = Hh || null;
        return {
          id: null,
          shownName: hh,
          lifeformType: null === hh && null !== fh && void 0 !== fh ? fh : null,
          colour: th || null,
          local: !1,
          realName: null
        }
      }
      const Xh = String(Th),
        lh = null === (bh = (0, Rh.h)()) || void 0 === bh ? void 0 : bh.api,
        Ch = (0, oh.c)(Xh),
        ih = null !== (Bh = Wh.f.getName(Xh)) && void 0 !== Bh ? Bh : null,
        Yh = null !== (Oh = wh(Xh, "hideNameSeed")) && void 0 !== Oh ? Oh : null;
      let Qh = null === ih ? null : (0, xh.c)(ih, !kh.featureFlags.canSeeRealPlayerNames, Yh) || null,
        Lh = null;
      if (null === Qh && void 0 !== lh) {
        const hh = lh.getEntityType(Xh);
        "Player" !== hh && (Qh = (0, Zh.h)(lh, +Xh) || null), Lh = Vh.h.includes(hh) ? hh : null
      }
      return {
        id: Xh,
        shownName: Qh,
        lifeformType: null === Qh && null !== (vh = null !== (nh = Lh) && void 0 !== nh ? nh : fh) && void 0 !== vh ? vh : null,
        colour: th || wh(Xh, "killfeedColour") || (Ch ? Kh : mh),
        local: Ch,
        realName: ih
      }
    }
    const Ch = 32;
    let ih = [],
      Yh = null,
      Qh = !1,
      Lh = !1;

    function ph(hh) {
      null === Yh ? (ih.length === Ch && ih.shift(), ih.push(hh)) : Yh(hh())
    }

    function dh() {
      Lh || (Lh = !0, (0, Hh.f)(Oh.Mc.PlayerKilled, (hh => {
        const bh = (0, Th.f)(hh);
        (0, Th.b)(bh) && ph((() => th(bh)))
      })), (0, Hh.f)(Oh.Mc.CustomKillfeed, (hh => {
        const bh = (0, Th.f)(hh);
        (0, Th.b)(bh) && (0, Th.b)(bh.killer) && (0, Th.b)(bh.victim) && ph((() => fh(bh)))
      })), (0, Hh.d)((() => {
        ih = []
      })))
    }
    const Ih = Object.freeze([0, 0, 0]),
      Jh = [0, 0, 0],
      Sh = [0, 0, 0],
      ah = {
        kill: {
          watch(hh) {
            if (Qh = !0, 0 === ih.length) return Yh = hh, () => {
              Qh = !1, Yh = null
            };
            const bh = setTimeout((() => {
              const bh = ih;
              ih = [], Yh = hh;
              for (const xh of bh) try {
                hh(xh())
              } catch (Bh) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Bh)
              }
            }), 0);
            return () => {
              clearTimeout(bh), Qh = !1, Yh = null
            }
          }
        }
      },
      Nh = {
        localPos() {
          const hh = (0, Rh.h)();
          if (null === hh) return Ih;
          const bh = hh.api.apiView;
          for (let Bh = 0; Bh < 3; Bh++) Jh[Bh] = vh.r.localPos(bh, 0, Bh);
          return Jh
        },
        targetedBlockPos() {
          const hh = (0, Rh.h)();
          if (null === hh || vh.r.targetBlockId(hh.api.apiView, 0) === vh.ed) return null;
          for (let bh = 0; bh < 3; bh++) Sh[bh] = vh.r.targetBlock(hh.api.apiView, 0, bh);
          return Sh
        }
      }
  },
  41996: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      c: () => Vh,
      f: () => kh
    });
    const xh = 1024,
      Vh = 1024 * xh;

    function kh(hh) {
      return (hh / Vh).toFixed(1)
    }
  },
  44824: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      e: () => Vh,
      i: () => Oh
    });
    var xh = Bh(44587);
    const Vh = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let kh = 0;

    function Oh() {
      kh++
    }
    class vh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => kh;
        this.menus = hh, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = hh()
      }
      blurred(hh) {
        this.blurAtMs = hh
      }
      focused(hh) {
        this.focusAtMs = hh
      }
      lockChanged(hh, bh, Bh) {
        this.lockLostAtMs = !hh && bh ? Bh : -1, hh && (this.menusSeen = this.menus())
      }
      shown(hh) {
        this.lastShowMs = hh, this.menusSeen = this.menus()
      }
      causeAt(hh) {
        const bh = bh => bh >= 0 && bh >= this.lastShowMs && hh - bh <= 3e3 ? hh - bh : NaN,
          Bh = this.focusAtMs > this.blurAtMs && this.focusAtMs <= hh ? NaN : bh(this.blurAtMs),
          xh = bh(this.lockLostAtMs);
        let Vh = "none";
        return Number.isNaN(xh) || this.menus() === this.menusSeen ? !Number.isNaN(xh) && (Number.isNaN(Bh) || this.lockLostAtMs <= this.blurAtMs) ? Vh = "lock_loss_first" : Number.isNaN(Bh) || (Vh = "blur") : Vh = "lock_loss_menu", {
          reason: Vh,
          blurToHideMs: Bh,
          lockLossToHideMs: xh
        }
      }
      listen() {
        const hh = hh => {
            this.blurred(hh.timeStamp)
          },
          bh = hh => {
            this.focused(hh.timeStamp)
          };
        window.addEventListener("blur", hh), window.addEventListener("focus", bh);
        const Bh = (0, xh.C)(((hh, bh) => {
          this.lockChanged(hh, (0, xh.f)(), bh)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", hh), window.removeEventListener("focus", bh), Bh()
        }
      }
      stop() {
        var hh;
        null === (hh = this.unlisten) || void 0 === hh || hh.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);