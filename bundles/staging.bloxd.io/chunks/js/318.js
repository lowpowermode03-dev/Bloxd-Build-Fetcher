export const id = 318;
export const ids = [318];
export const modules = {
  42527: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => th
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(42542),
      vh = Bh(5049),
      Zh = Bh(42535),
      Rh = Bh(1835),
      nh = Bh(1364);
    const oh = new Map;
    const Wh = 128;
    let Th = 0;

    function Hh(hh) {
      let {
        src: bh,
        silhouette: Bh
      } = hh;
      const [Vh] = (0, xh.useState)((() => Th++)), [kh, Oh] = (0, xh.useState)(!1);
      if (kh) return null;
      const vh = `AchievementArtOutline${Vh}${Bh?"Silhouette":""}`;
      return (0, nh.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, nh.jsxs)("filter", {
          id: vh,
          colorInterpolationFilters: "sRGB",
          children: [(0, nh.jsx)("feComponentTransfer", {
            in: Bh ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, nh.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, nh.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Bh ? (0, nh.jsxs)(nh.Fragment, {
            children: [(0, nh.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, nh.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, nh.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, nh.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, nh.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, vh), (0, nh.jsx)("image", {
          href: bh,
          width: Wh,
          height: Wh,
          filter: `url(#${vh})`,
          onError: () => {
            Oh(!0)
          }
        })]
      })
    }
    const th = (0, xh.memo)((function(hh) {
      let {
        scope: bh,
        id: Bh,
        locked: Vh,
        hidden: Wh = !1,
        lockBadge: Th = !0,
        className: th
      } = hh;
      const fh = function(hh) {
          var bh;
          const [Bh, Vh] = (0, xh.useState)(null);
          return (0, xh.useEffect)((() => {
            if (null === hh || oh.has(hh) || !(0, Zh.d)(hh)) return;
            let bh = !0;
            return (0, Zh.e)(hh).then((Bh => {
              null !== Bh && (oh.set(hh, Bh), bh && Vh({
                scope: hh,
                art: Bh
              }))
            })), () => {
              bh = !1
            }
          }), [hh]), null === hh ? null : (null === Bh || void 0 === Bh ? void 0 : Bh.scope) === hh ? Bh.art : null !== (bh = oh.get(hh)) && void 0 !== bh ? bh : null
        }(Wh ? null : bh),
        Xh = fh && Object.hasOwn(fh, Bh) ? fh[Bh] : null,
        Kh = Wh ? null : function(hh, bh) {
          var Bh, xh;
          return null !== (Bh = null === (xh = Oh.e.getDefinition((0, vh.i)(hh, bh))) || void 0 === xh ? void 0 : xh.category) && void 0 !== Bh ? Bh : null
        }(bh, Bh);
      return (0, nh.jsxs)("span", {
        className: kh()("AchievementIcon", Kh && `AchievementTile-${Kh}`, th, {
          AchievementIconLocked: Vh
        }),
        "aria-hidden": "true",
        children: [(0, nh.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Wh && (0, nh.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Xh && (0, nh.jsx)(Hh, {
            src: Xh,
            silhouette: Vh
          }, Xh)]
        }), Vh && Th && (0, nh.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, nh.jsx)(Rh.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42535: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      e: () => Oh
    });
    var xh = Bh(5052);
    const Vh = new Map([
      [xh.qb, () => Bh.e(358).then((() => Bh(54835))).then((hh => hh.default))]
    ]);

    function kh(hh) {
      return Vh.has(hh)
    }
    async function Oh(hh) {
      const bh = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh).get(hh);
      return bh ? bh().catch((bh => (console.error(`Failed to load achievement art for ${hh}`, bh), null))) : null
    }
  },
  56020: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      FriendsFeedAchievementIcon: () => oh,
      getFriendsFeedAchievementDescription: () => Rh,
      getFriendsFeedAchievementTitle: () => Zh,
      hasFriendsFeedAchievementIcon: () => nh
    });
    var xh = Bh(42542),
      Vh = Bh(5049),
      kh = Bh(42527),
      Oh = Bh(42535),
      vh = Bh(1364);

    function Zh(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = xh.e.getDefinition(hh)) || void 0 === Bh ? void 0 : Bh.title) && void 0 !== bh ? bh : null
    }

    function Rh(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = xh.e.getDefinition(hh)) || void 0 === Bh ? void 0 : Bh.description) && void 0 !== bh ? bh : null
    }

    function nh(hh) {
      const bh = (0, Vh.q)(hh);
      return null !== bh && void 0 !== xh.e.getDefinition(hh) && (0, Oh.d)(bh.scope)
    }

    function oh(hh) {
      let {
        achievementKey: bh
      } = hh;
      const Bh = (0, Vh.q)(bh);
      return Bh && xh.e.getDefinition(bh) ? (0, vh.jsx)(kh.e, {
        scope: Bh.scope,
        id: Bh.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);