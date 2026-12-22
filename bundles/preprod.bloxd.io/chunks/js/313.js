export const id = 313;
export const ids = [313];
export const modules = {
  41908: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Xk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(41925),
      Hk = Gk(4454),
      Jk = Gk(41917),
      dk = Gk(1807),
      Zk = Gk(1322);
    const jk = new Map;
    const Mk = 128;
    let nk = 0;

    function ek(kk) {
      let {
        src: mk,
        silhouette: Gk
      } = kk;
      const [hk] = (0, Qk.useState)((() => nk++)), [ck, xk] = (0, Qk.useState)(!1);
      if (ck) return null;
      const Hk = `AchievementArtOutline${hk}${Gk?"Silhouette":""}`;
      return (0, Zk.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Zk.jsxs)("filter", {
          id: Hk,
          colorInterpolationFilters: "sRGB",
          children: [(0, Zk.jsx)("feComponentTransfer", {
            in: Gk ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Zk.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Zk.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Gk ? (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Zk.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Zk.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Zk.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Zk.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Hk), (0, Zk.jsx)("image", {
          href: mk,
          width: Mk,
          height: Mk,
          filter: `url(#${Hk})`,
          onError: () => {
            xk(!0)
          }
        })]
      })
    }
    const Xk = (0, Qk.memo)((function(kk) {
      let {
        scope: mk,
        id: Gk,
        locked: hk,
        hidden: Mk = !1,
        lockBadge: nk = !0,
        className: Xk
      } = kk;
      const Uk = function(kk) {
          var mk;
          const [Gk, hk] = (0, Qk.useState)(null);
          return (0, Qk.useEffect)((() => {
            if (null === kk || jk.has(kk) || !(0, Jk.b)(kk)) return;
            let mk = !0;
            return (0, Jk.c)(kk).then((Gk => {
              null !== Gk && (jk.set(kk, Gk), mk && hk({
                scope: kk,
                art: Gk
              }))
            })), () => {
              mk = !1
            }
          }), [kk]), null === kk ? null : (null === Gk || void 0 === Gk ? void 0 : Gk.scope) === kk ? Gk.art : null !== (mk = jk.get(kk)) && void 0 !== mk ? mk : null
        }(Mk ? null : mk),
        gk = Uk && Object.hasOwn(Uk, Gk) ? Uk[Gk] : null,
        lk = Mk ? null : function(kk, mk) {
          var Gk, Qk;
          return null !== (Gk = null === (Qk = xk.d.getDefinition((0, Hk.g)(kk, mk))) || void 0 === Qk ? void 0 : Qk.category) && void 0 !== Gk ? Gk : null
        }(mk, Gk);
      return (0, Zk.jsxs)("span", {
        className: ck()("AchievementIcon", lk && `AchievementTile-${lk}`, Xk, {
          AchievementIconLocked: hk
        }),
        "aria-hidden": "true",
        children: [(0, Zk.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Mk && (0, Zk.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gk && (0, Zk.jsx)(ek, {
            src: gk,
            silhouette: hk
          }, gk)]
        }), hk && nk && (0, Zk.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Zk.jsx)(dk.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41917: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      c: () => xk
    });
    var Qk = Gk(4458);
    const hk = new Map([
      [Qk.cb, () => Gk.e(354).then((() => Gk(54243))).then((kk => kk.default))]
    ]);

    function ck(kk) {
      return hk.has(kk)
    }
    async function xk(kk) {
      const mk = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk).get(kk);
      return mk ? mk().catch((mk => (console.error(`Failed to load achievement art for ${kk}`, mk), null))) : null
    }
  },
  55328: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      FriendsFeedAchievementIcon: () => jk,
      getFriendsFeedAchievementDescription: () => dk,
      getFriendsFeedAchievementTitle: () => Jk,
      hasFriendsFeedAchievementIcon: () => Zk
    });
    var Qk = Gk(41925),
      hk = Gk(4454),
      ck = Gk(41908),
      xk = Gk(41917),
      Hk = Gk(1322);

    function Jk(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = Qk.d.getDefinition(kk)) || void 0 === Gk ? void 0 : Gk.title) && void 0 !== mk ? mk : null
    }

    function dk(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = Qk.d.getDefinition(kk)) || void 0 === Gk ? void 0 : Gk.description) && void 0 !== mk ? mk : null
    }

    function Zk(kk) {
      const mk = (0, hk.j)(kk);
      return null !== mk && void 0 !== Qk.d.getDefinition(kk) && (0, xk.b)(mk.scope)
    }

    function jk(kk) {
      let {
        achievementKey: mk
      } = kk;
      const Gk = (0, hk.j)(mk);
      return Gk && Qk.d.getDefinition(mk) ? (0, Hk.jsx)(ck.e, {
        scope: Gk.scope,
        id: Gk.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);