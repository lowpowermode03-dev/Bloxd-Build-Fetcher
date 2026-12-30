export const id = 264;
export const ids = [264];
export const modules = {
  44782: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      e: () => nm
    });
    var am = Qm(2705);
    let Xm = !1;

    function Om() {
      Xm = !0
    }

    function nm() {
      Xm && (Xm = !1, (0, am.e)())
    }
  },
  44544: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    let am = null;

    function Xm() {
      return am ??= Qm.e(78).then((() => Qm(55979))).then((mm => {
        let {
          TEXTURE_NAMES: xm
        } = mm;
        return xm
      }), (mm => {
        throw am = null, mm
      })), am
    }
  },
  44659: (mm, xm, Qm) => {
    function am(mm) {
      return "string" === typeof mm ? mm : mm.key
    }
    Qm.d(xm, {
      c: () => Xm,
      e: () => am
    });
    class Xm {
      constructor(mm, xm) {
        this.layout = xm, this.layers = new Map;
        const Qm = mm.split("\n"),
          am = xm.imagesPerAtlas.reduce(((mm, xm) => mm + xm), 0);
        Qm.length === am && xm.blockAtlasUrls.length === xm.imagesPerAtlas.length ? Qm.forEach(((mm, xm) => {
          this.layers.set(mm, xm)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Qm.length} texture names for the built atlas's ${am} layers`)
      }
      cell(mm, xm) {
        const Qm = this.layers.get(mm);
        if (void 0 === Qm) return null;
        const {
          blockAtlasUrls: am,
          imagesPerAtlas: Xm,
          blockAtlasWidth: Om
        } = this.layout;
        let nm = 0,
          gm = Qm;
        for (; gm >= Xm[nm];) gm -= Xm[nm], nm++;
        return {
          key: `atlas:${Qm}`,
          sheetUrl: am[nm],
          top: gm * Om,
          size: Om,
          fileUrl: xm
        }
      }
    }
  },
  13911: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om
    });
    let am = null,
      Xm = null;

    function Om() {
      return am ??= Promise.all([Qm.e(314), Qm.e(1)]).then((() => Qm(44898))).then((mm => (Xm = mm, mm)), (mm => {
        throw am = null, mm
      })), am
    }
  },
  44779: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => wm,
      c: () => qm,
      wasmIconQueries: () => jm
    });
    var am = Qm(10431),
      Xm = Qm(10546),
      Om = Qm(8568);
    const nm = "particle-",
      gm = new Set(Om.c);

    function Ym(mm) {
      return gm.has(mm)
    }
    var cm = Qm(44782),
      Km = Qm(2705),
      ym = Qm(2695),
      em = Qm(42094),
      Fm = Qm(6955),
      bm = Qm(6953),
      Vm = Qm(13911);
    let Dm = null,
      um = null;

    function Pm(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = um) || void 0 === Qm ? void 0 : Qm.drawnBlockModelIconUrl(mm)) && void 0 !== xm ? xm : null
    }
    var tm = Qm(44544),
      Jm = Qm(44659);
    let Am = null,
      Zm = !1,
      km = null,
      om = null,
      Sm = null;

    function Tm() {
      return Am ??= Qm.e(9).then((() => Qm(40004))).then((mm => (Zm && (Zm = !1, (0, Km.e)()), {
        rotated: mm.rotatedBlockTextures,
        animated: mm.animatedBlockTextures,
        layout: mm
      })), (mm => (Am = null, Zm = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", mm), null))), Am
    }
    async function rm() {
      if (null === km) {
        om ??= async function() {
          try {
            const [mm, xm] = await Promise.all([Tm(), (0, tm.e)()]);
            null !== mm && (km = new Jm.c(xm, mm.layout))
          } catch (mm) {
            console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", mm)
          }
        }();
        const mm = om;
        Sm ??= new Promise((xm => {
          const Qm = setTimeout(xm, 250);
          mm.then((() => {
            clearTimeout(Qm), xm()
          }))
        })), await Sm
      }
      return km
    }
    var dm = Qm(42097),
      sm = Qm(42114);
    const Gm = "item:";
    let fm = null,
      hm = null,
      Um = null,
      Nm = !1;

    function wm() {
      return Nm || (Nm = !0, (Dm ??= Promise.all([Qm.e(314), Qm.e(3)]).then((() => Qm(65722))).then((mm => (um = mm, !0)), (mm => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", mm), !1))), Dm).then((mm => {
        mm && (0, Km.e)()
      }))), Um ??= Promise.all([(0, bm.e)(), (0, em.d)(), (0, sm.c)(), Qm.e(293).then((() => Qm(39771)))]).then((mm => {
        let [, , xm, Qm] = mm;
        xm.followBundledTextures(), fm = xm, hm = Qm, (0, Km.e)()
      }), (mm => {
        Um = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", mm)
      })), Um
    }

    function Im(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = (0, dm.h)()) || void 0 === Qm ? void 0 : Qm.textureUrl(mm)) && void 0 !== xm ? xm : fm.itemSpriteUrl(mm)
    }

    function Em(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = (0, dm.h)()) || void 0 === Qm ? void 0 : Qm.textureUrl(mm)) && void 0 !== xm ? xm : null
    }

    function Bm(mm) {
      var xm;
      return null !== (xm = Em(mm)) && void 0 !== xm ? xm : fm.blockTextureUrl(mm)
    }

    function pm(mm) {
      var xm;
      return null !== (xm = (0, bm.d)(mm)) && void 0 !== xm ? xm : mm
    }

    function lm(mm) {
      const xm = (0, dm.h)();
      return null !== xm && (null !== xm.textureUrl(pm(mm)) || function(mm) {
        var xm, Qm;
        return null !== (xm = null === (Qm = um) || void 0 === Qm ? void 0 : Qm.blockModelIconModels(mm)) && void 0 !== xm ? xm : [mm]
      }(mm).some((mm => null !== xm.modelUrl(mm))))
    }

    function Mm(mm) {
      return void 0 !== (0, Fm.e)(mm) ? mm : /^[1-9][0-9]*$/.test(mm) ? (0, Fm.f)(Number(mm)) : void 0
    }

    function im(mm) {
      var xm;
      if (mm.startsWith(Gm)) {
        var Qm;
        const xm = (0, bm.d)(mm.slice(5));
        return null !== (Qm = void 0 === xm ? null : Im(xm)) && void 0 !== Qm ? Qm : fm.notFoundUrl()
      }
      return null !== (xm = fm.particleUrl(mm)) && void 0 !== xm ? xm : fm.notFoundUrl()
    }

    function Wm(mm, xm, Qm) {
      let {
        half: am,
        pane: Om
      } = Qm;
      return Om ? (0, Xm.eb)(mm) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === xm ? xm : am ? "SlabBlock" : "CubeBlock"
    }
    const jm = {
        async blockIcon(mm) {
          var xm;
          let {
            name: Qm,
            size: am,
            lineWidth: Xm
          } = mm;
          await wm();
          const Om = null !== (xm = Mm(Qm)) && void 0 !== xm ? xm : Qm,
            nm = function(mm, xm, Qm) {
              return null !== um && um.hasBlockModelIcon(mm) ? um.getBlockModelIconUrl(mm, xm, Qm) : null
            }(Om, am, Xm);
          if (null !== nm) return nm;
          const gm = (0, em.b)(Om),
            Ym = (0, Fm.e)(Om),
            cm = void 0 === Ym || null === hm ? void 0 : hm.itemTypeNameOf(Ym);
          if (null === fm || void 0 === gm) return "";
          const Km = await rm(),
            ym = [gm.top, gm.left, gm.right].some((mm => null === Bm(mm))),
            bm = ym ? await Tm() : null;
          if (ym && null === bm) return "";
          const Dm = mm => {
              var xm;
              const Qm = Em(mm);
              if (null !== Qm) return Qm;
              const am = function(mm, xm) {
                var Qm, am, Xm;
                return null !== (Qm = null !== (am = null !== (Xm = Bm(mm)) && void 0 !== Xm ? Xm : null === xm || void 0 === xm ? void 0 : xm.rotated[mm]) && void 0 !== am ? am : null === xm || void 0 === xm ? void 0 : xm.animated[mm]) && void 0 !== Qm ? Qm : fm.notFoundUrl()
              }(mm, bm);
              return null !== (xm = null === Km || void 0 === Km ? void 0 : Km.cell(mm, am)) && void 0 !== xm ? xm : am
            },
            Pm = {
              top: Dm(gm.top),
              left: Dm(gm.left),
              right: Dm(gm.right),
              itemType: Wm(Om, cm, gm)
            },
            tm = (0, dm.f)(),
            Jm = 0 === tm ? Om : `${Om}#${tm}`;
          return (await (0, Vm.e)()).drawBlockIconUrl(Jm, am, Xm, (() => Pm))
        }
      },
      qm = {
        itemIcon: function(mm) {
          var xm, Qm, Xm, Om;
          if (null === fm) return wm(), ym.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(mm);
          if (Ym(mm)) return {
            kind: "icon",
            url: null !== (Qm = null !== (Xm = null === (Om = (0, dm.h)()) || void 0 === Om ? void 0 : Om.textureUrl(mm)) && void 0 !== Xm ? Xm : fm.ingameIconUrl(mm)) && void 0 !== Qm ? Qm : fm.notFoundUrl()
          };
          if (mm.startsWith(nm)) return {
            kind: "icon",
            url: im(mm.slice(9))
          };
          if (0 === (0, Fm.j)()) return (0, cm.c)(), ym.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(mm);
          const gm = null !== (xm = Mm(mm)) && void 0 !== xm ? xm : mm,
            Km = (0, Fm.e)(gm),
            bm = void 0 === Km ? void 0 : hm.itemTypeNameOf(Km);
          if (void 0 !== (0, em.b)(gm)) return {
            kind: "drawnBlock"
          };
          const Vm = function(mm) {
            var xm;
            return null !== (xm = Im(pm(mm))) && void 0 !== xm ? xm : fm.notFoundUrl()
          }(gm);
          if (function(mm) {
              return null !== um && um.hasBlockModelIcon(mm)
            }(gm) && !lm(gm)) return {
            kind: "model",
            url: Vm,
            drawn: Pm(gm)
          };
          if ("Gun" === bm) return {
            kind: "gun",
            url: Vm
          };
          if (void 0 !== Km && "GrayscaleArmour" === hm.itemTypeOf(Km) || Object.hasOwn(am.e, gm)) {
            var Dm;
            const xm = null !== (Dm = (0, am.f)(mm)) && void 0 !== Dm ? Dm : (0, am.f)(gm);
            if (xm) return {
              kind: "item",
              url: Vm,
              tint: xm
            }
          }
          return {
            kind: "item",
            url: Vm
          }
        },
        hasIcon: function(mm) {
          return void 0 !== Mm(mm) || Ym(mm) || mm.startsWith(nm)
        },
        isItemName: function(mm) {
          return void 0 !== Mm(mm)
        }
      }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);