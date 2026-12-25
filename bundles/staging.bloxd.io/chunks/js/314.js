export const id = 314;
export const ids = [314];
export const modules = {
  42105: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => it
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(42123),
      Lt = Bt(4607),
      Yt = Bt(42114),
      Dt = Bt(1815),
      dt = Bt(1338);
    const xt = new Map;
    const nt = 128;
    let Ut = 0;

    function Mt(tt) {
      let {
        src: rt,
        silhouette: Bt
      } = tt;
      const [St] = (0, kt.useState)((() => Ut++)), [Nt, gt] = (0, kt.useState)(!1);
      if (Nt) return null;
      const Lt = `AchievementArtOutline${St}${Bt?"Silhouette":""}`;
      return (0, dt.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, dt.jsxs)("filter", {
          id: Lt,
          colorInterpolationFilters: "sRGB",
          children: [(0, dt.jsx)("feComponentTransfer", {
            in: Bt ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, dt.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, dt.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Bt ? (0, dt.jsxs)(dt.Fragment, {
            children: [(0, dt.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, dt.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, dt.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, dt.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, dt.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Lt), (0, dt.jsx)("image", {
          href: rt,
          width: nt,
          height: nt,
          filter: `url(#${Lt})`,
          onError: () => {
            gt(!0)
          }
        })]
      })
    }
    const it = (0, kt.memo)((function(tt) {
      let {
        scope: rt,
        id: Bt,
        locked: St,
        hidden: nt = !1,
        lockBadge: Ut = !0,
        className: it
      } = tt;
      const Wt = function(tt) {
          var rt;
          const [Bt, St] = (0, kt.useState)(null);
          return (0, kt.useEffect)((() => {
            if (null === tt || xt.has(tt) || !(0, Yt.b)(tt)) return;
            let rt = !0;
            return (0, Yt.e)(tt).then((Bt => {
              null !== Bt && (xt.set(tt, Bt), rt && St({
                scope: tt,
                art: Bt
              }))
            })), () => {
              rt = !1
            }
          }), [tt]), null === tt ? null : (null === Bt || void 0 === Bt ? void 0 : Bt.scope) === tt ? Bt.art : null !== (rt = xt.get(tt)) && void 0 !== rt ? rt : null
        }(nt ? null : rt),
        ft = Wt && Object.hasOwn(Wt, Bt) ? Wt[Bt] : null,
        Kt = nt ? null : function(tt, rt) {
          var Bt, kt;
          return null !== (Bt = null === (kt = gt.d.getDefinition((0, Lt.f)(tt, rt))) || void 0 === kt ? void 0 : kt.category) && void 0 !== Bt ? Bt : null
        }(rt, Bt);
      return (0, dt.jsxs)("span", {
        className: Nt()("AchievementIcon", Kt && `AchievementTile-${Kt}`, it, {
          AchievementIconLocked: St
        }),
        "aria-hidden": "true",
        children: [(0, dt.jsxs)("span", {
          className: "AchievementIconFace",
          children: [nt && (0, dt.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== ft && (0, dt.jsx)(Mt, {
            src: ft,
            silhouette: St
          }, ft)]
        }), St && Ut && (0, dt.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, dt.jsx)(Dt.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42114: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      e: () => gt
    });
    var kt = Bt(4610);
    const St = new Map([
      [kt.db, () => Bt.e(355).then((() => Bt(54198))).then((tt => tt.default))]
    ]);

    function Nt(tt) {
      return St.has(tt)
    }
    async function gt(tt) {
      const rt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St).get(tt);
      return rt ? rt().catch((rt => (console.error(`Failed to load achievement art for ${tt}`, rt), null))) : null
    }
  },
  55369: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      FriendsFeedAchievementIcon: () => xt,
      getFriendsFeedAchievementDescription: () => Dt,
      getFriendsFeedAchievementTitle: () => Yt,
      hasFriendsFeedAchievementIcon: () => dt
    });
    var kt = Bt(42123),
      St = Bt(4607),
      Nt = Bt(42105),
      gt = Bt(42114),
      Lt = Bt(1338);

    function Yt(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = kt.d.getDefinition(tt)) || void 0 === Bt ? void 0 : Bt.title) && void 0 !== rt ? rt : null
    }

    function Dt(tt) {
      var rt, Bt;
      return null !== (rt = null === (Bt = kt.d.getDefinition(tt)) || void 0 === Bt ? void 0 : Bt.description) && void 0 !== rt ? rt : null
    }

    function dt(tt) {
      const rt = (0, St.l)(tt);
      return null !== rt && void 0 !== kt.d.getDefinition(tt) && (0, gt.b)(rt.scope)
    }

    function xt(tt) {
      let {
        achievementKey: rt
      } = tt;
      const Bt = (0, St.l)(rt);
      return Bt && kt.d.getDefinition(rt) ? (0, Lt.jsx)(Nt.c, {
        scope: Bt.scope,
        id: Bt.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);