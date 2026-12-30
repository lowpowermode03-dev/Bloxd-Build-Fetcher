export const id = 318;
export const ids = [318];
export const modules = {
  42858: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Rm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(42873),
      Bm = Um(5127),
      Pm = Um(42864),
      Lm = Um(1844),
      Fm = Um(1361);
    const hm = new Map;
    const bm = 128;
    let am = 0;

    function km(mm) {
      let {
        src: Hm,
        silhouette: Um
      } = mm;
      const [xm] = (0, dm.useState)((() => am++)), [Am, Dm] = (0, dm.useState)(!1);
      if (Am) return null;
      const Bm = `AchievementArtOutline${xm}${Um?"Silhouette":""}`;
      return (0, Fm.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Fm.jsxs)("filter", {
          id: Bm,
          colorInterpolationFilters: "sRGB",
          children: [(0, Fm.jsx)("feComponentTransfer", {
            in: Um ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Fm.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Fm.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Um ? (0, Fm.jsxs)(Fm.Fragment, {
            children: [(0, Fm.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Fm.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Fm.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Fm.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Fm.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Bm), (0, Fm.jsx)("image", {
          href: Hm,
          width: bm,
          height: bm,
          filter: `url(#${Bm})`,
          onError: () => {
            Dm(!0)
          }
        })]
      })
    }
    const Rm = (0, dm.memo)((function(mm) {
      let {
        scope: Hm,
        id: Um,
        locked: xm,
        hidden: bm = !1,
        lockBadge: am = !0,
        className: Rm
      } = mm;
      const lm = function(mm) {
          var Hm;
          const [Um, xm] = (0, dm.useState)(null);
          return (0, dm.useEffect)((() => {
            if (null === mm || hm.has(mm) || !(0, Pm.b)(mm)) return;
            let Hm = !0;
            return (0, Pm.e)(mm).then((Um => {
              null !== Um && (hm.set(mm, Um), Hm && xm({
                scope: mm,
                art: Um
              }))
            })), () => {
              Hm = !1
            }
          }), [mm]), null === mm ? null : (null === Um || void 0 === Um ? void 0 : Um.scope) === mm ? Um.art : null !== (Hm = hm.get(mm)) && void 0 !== Hm ? Hm : null
        }(bm ? null : Hm),
        Im = lm && Object.hasOwn(lm, Um) ? lm[Um] : null,
        Nm = bm ? null : function(mm, Hm) {
          var Um, dm;
          return null !== (Um = null === (dm = Dm.i.getDefinition((0, Bm.h)(mm, Hm))) || void 0 === dm ? void 0 : dm.category) && void 0 !== Um ? Um : null
        }(Hm, Um);
      return (0, Fm.jsxs)("span", {
        className: Am()("AchievementIcon", Nm && `AchievementTile-${Nm}`, Rm, {
          AchievementIconLocked: xm
        }),
        "aria-hidden": "true",
        children: [(0, Fm.jsxs)("span", {
          className: "AchievementIconFace",
          children: [bm && (0, Fm.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Im && (0, Fm.jsx)(km, {
            src: Im,
            silhouette: xm
          }, Im)]
        }), xm && am && (0, Fm.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Fm.jsx)(Lm.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42864: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      e: () => Dm
    });
    var dm = Um(5132);
    const xm = new Map([
      [dm.cb, () => Um.e(358).then((() => Um(54945))).then((mm => mm.default))]
    ]);

    function Am(mm) {
      return xm.has(mm)
    }
    async function Dm(mm) {
      const Hm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm).get(mm);
      return Hm ? Hm().catch((Hm => (console.error(`Failed to load achievement art for ${mm}`, Hm), null))) : null
    }
  },
  56142: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      FriendsFeedAchievementIcon: () => hm,
      getFriendsFeedAchievementDescription: () => Lm,
      getFriendsFeedAchievementTitle: () => Pm,
      hasFriendsFeedAchievementIcon: () => Fm
    });
    var dm = Um(42873),
      xm = Um(5127),
      Am = Um(42858),
      Dm = Um(42864),
      Bm = Um(1361);

    function Pm(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = dm.i.getDefinition(mm)) || void 0 === Um ? void 0 : Um.title) && void 0 !== Hm ? Hm : null
    }

    function Lm(mm) {
      var Hm, Um;
      return null !== (Hm = null === (Um = dm.i.getDefinition(mm)) || void 0 === Um ? void 0 : Um.description) && void 0 !== Hm ? Hm : null
    }

    function Fm(mm) {
      const Hm = (0, xm.m)(mm);
      return null !== Hm && void 0 !== dm.i.getDefinition(mm) && (0, Dm.b)(Hm.scope)
    }

    function hm(mm) {
      let {
        achievementKey: Hm
      } = mm;
      const Um = (0, xm.m)(Hm);
      return Um && dm.i.getDefinition(Hm) ? (0, Bm.jsx)(Am.d, {
        scope: Um.scope,
        id: Um.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);