export const id = 318;
export const ids = [318];
export const modules = {
  42597: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Yw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(42611),
      Ow = xw(5183),
      Ww = xw(42604),
      Sw = xw(1943),
      Cw = xw(1446);
    const Hw = new Map;
    const bw = 128;
    let mw = 0;

    function Dw(ww) {
      let {
        src: dw,
        silhouette: xw
      } = ww;
      const [Kw] = (0, sw.useState)((() => mw++)), [ow, vw] = (0, sw.useState)(!1);
      if (ow) return null;
      const Ow = `AchievementArtOutline${Kw}${xw?"Silhouette":""}`;
      return (0, Cw.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Cw.jsxs)("filter", {
          id: Ow,
          colorInterpolationFilters: "sRGB",
          children: [(0, Cw.jsx)("feComponentTransfer", {
            in: xw ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Cw.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Cw.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), xw ? (0, Cw.jsxs)(Cw.Fragment, {
            children: [(0, Cw.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Cw.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Cw.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Cw.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Cw.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Ow), (0, Cw.jsx)("image", {
          href: dw,
          width: bw,
          height: bw,
          filter: `url(#${Ow})`,
          onError: () => {
            vw(!0)
          }
        })]
      })
    }
    const Yw = (0, sw.memo)((function(ww) {
      let {
        scope: dw,
        id: xw,
        locked: Kw,
        hidden: bw = !1,
        lockBadge: mw = !0,
        className: Yw
      } = ww;
      const tw = function(ww) {
          var dw;
          const [xw, Kw] = (0, sw.useState)(null);
          return (0, sw.useEffect)((() => {
            if (null === ww || Hw.has(ww) || !(0, Ww.c)(ww)) return;
            let dw = !0;
            return (0, Ww.g)(ww).then((xw => {
              null !== xw && (Hw.set(ww, xw), dw && Kw({
                scope: ww,
                art: xw
              }))
            })), () => {
              dw = !1
            }
          }), [ww]), null === ww ? null : (null === xw || void 0 === xw ? void 0 : xw.scope) === ww ? xw.art : null !== (dw = Hw.get(ww)) && void 0 !== dw ? dw : null
        }(bw ? null : dw),
        Mw = tw && Object.hasOwn(tw, xw) ? tw[xw] : null,
        nw = bw ? null : function(ww, dw) {
          var xw, sw;
          return null !== (xw = null === (sw = vw.h.getDefinition((0, Ow.e)(ww, dw))) || void 0 === sw ? void 0 : sw.category) && void 0 !== xw ? xw : null
        }(dw, xw);
      return (0, Cw.jsxs)("span", {
        className: ow()("AchievementIcon", nw && `AchievementTile-${nw}`, Yw, {
          AchievementIconLocked: Kw
        }),
        "aria-hidden": "true",
        children: [(0, Cw.jsxs)("span", {
          className: "AchievementIconFace",
          children: [bw && (0, Cw.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Mw && (0, Cw.jsx)(Dw, {
            src: Mw,
            silhouette: Kw
          }, Mw)]
        }), Kw && mw && (0, Cw.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Cw.jsx)(Sw.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42604: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      g: () => vw
    });
    var sw = xw(5185);
    const Kw = new Map([
      [sw.vb, () => xw.e(358).then((() => xw(54766))).then((ww => ww.default))]
    ]);

    function ow(ww) {
      return Kw.has(ww)
    }
    async function vw(ww) {
      const dw = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw).get(ww);
      return dw ? dw().catch((dw => (console.error(`Failed to load achievement art for ${ww}`, dw), null))) : null
    }
  },
  55910: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      FriendsFeedAchievementIcon: () => Hw,
      getFriendsFeedAchievementDescription: () => Sw,
      getFriendsFeedAchievementTitle: () => Ww,
      hasFriendsFeedAchievementIcon: () => Cw
    });
    var sw = xw(42611),
      Kw = xw(5183),
      ow = xw(42597),
      vw = xw(42604),
      Ow = xw(1446);

    function Ww(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = sw.h.getDefinition(ww)) || void 0 === xw ? void 0 : xw.title) && void 0 !== dw ? dw : null
    }

    function Sw(ww) {
      var dw, xw;
      return null !== (dw = null === (xw = sw.h.getDefinition(ww)) || void 0 === xw ? void 0 : xw.description) && void 0 !== dw ? dw : null
    }

    function Cw(ww) {
      const dw = (0, Kw.k)(ww);
      return null !== dw && void 0 !== sw.h.getDefinition(ww) && (0, vw.c)(dw.scope)
    }

    function Hw(ww) {
      let {
        achievementKey: dw
      } = ww;
      const xw = (0, Kw.k)(dw);
      return xw && sw.h.getDefinition(dw) ? (0, Ow.jsx)(ow.c, {
        scope: xw.scope,
        id: xw.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);