export const id = 314;
export const ids = [314];
export const modules = {
  42034: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Xi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(42039),
      li = Ui(4724),
      Gi = Ui(42036),
      Ii = Ui(1845),
      vi = Ui(1366);
    const Si = new Map;
    const Pi = 128;
    let Di = 0;

    function Zi(ii) {
      let {
        src: ui,
        silhouette: Ui
      } = ii;
      const [Ri] = (0, ei.useState)((() => Di++)), [Wi, mi] = (0, ei.useState)(!1);
      if (Wi) return null;
      const li = `AchievementArtOutline${Ri}${Ui?"Silhouette":""}`;
      return (0, vi.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, vi.jsxs)("filter", {
          id: li,
          colorInterpolationFilters: "sRGB",
          children: [(0, vi.jsx)("feComponentTransfer", {
            in: Ui ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, vi.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, vi.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Ui ? (0, vi.jsxs)(vi.Fragment, {
            children: [(0, vi.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, vi.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, vi.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, vi.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, vi.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, li), (0, vi.jsx)("image", {
          href: ui,
          width: Pi,
          height: Pi,
          filter: `url(#${li})`,
          onError: () => {
            mi(!0)
          }
        })]
      })
    }
    const Xi = (0, ei.memo)((function(ii) {
      let {
        scope: ui,
        id: Ui,
        locked: Ri,
        hidden: Pi = !1,
        lockBadge: Di = !0,
        className: Xi
      } = ii;
      const Qi = function(ii) {
          var ui;
          const [Ui, Ri] = (0, ei.useState)(null);
          return (0, ei.useEffect)((() => {
            if (null === ii || Si.has(ii) || !(0, Gi.d)(ii)) return;
            let ui = !0;
            return (0, Gi.e)(ii).then((Ui => {
              null !== Ui && (Si.set(ii, Ui), ui && Ri({
                scope: ii,
                art: Ui
              }))
            })), () => {
              ui = !1
            }
          }), [ii]), null === ii ? null : (null === Ui || void 0 === Ui ? void 0 : Ui.scope) === ii ? Ui.art : null !== (ui = Si.get(ii)) && void 0 !== ui ? ui : null
        }(Pi ? null : ui),
        zi = Qi && Object.hasOwn(Qi, Ui) ? Qi[Ui] : null,
        Yi = Pi ? null : function(ii, ui) {
          var Ui, ei;
          return null !== (Ui = null === (ei = mi.g.getDefinition((0, li.c)(ii, ui))) || void 0 === ei ? void 0 : ei.category) && void 0 !== Ui ? Ui : null
        }(ui, Ui);
      return (0, vi.jsxs)("span", {
        className: Wi()("AchievementIcon", Yi && `AchievementTile-${Yi}`, Xi, {
          AchievementIconLocked: Ri
        }),
        "aria-hidden": "true",
        children: [(0, vi.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Pi && (0, vi.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== zi && (0, vi.jsx)(Zi, {
            src: zi,
            silhouette: Ri
          }, zi)]
        }), Ri && Di && (0, vi.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, vi.jsx)(Ii.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42036: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      e: () => mi
    });
    var ei = Ui(4729);
    const Ri = new Map([
      [ei.mb, () => Ui.e(355).then((() => Ui(54348))).then((ii => ii.default))]
    ]);

    function Wi(ii) {
      return Ri.has(ii)
    }
    async function mi(ii) {
      const ui = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri).get(ii);
      return ui ? ui().catch((ui => (console.error(`Failed to load achievement art for ${ii}`, ui), null))) : null
    }
  },
  55506: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      FriendsFeedAchievementIcon: () => Si,
      getFriendsFeedAchievementDescription: () => Ii,
      getFriendsFeedAchievementTitle: () => Gi,
      hasFriendsFeedAchievementIcon: () => vi
    });
    var ei = Ui(42039),
      Ri = Ui(4724),
      Wi = Ui(42034),
      mi = Ui(42036),
      li = Ui(1366);

    function Gi(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.title) && void 0 !== ui ? ui : null
    }

    function Ii(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.description) && void 0 !== ui ? ui : null
    }

    function vi(ii) {
      const ui = (0, Ri.k)(ii);
      return null !== ui && void 0 !== ei.g.getDefinition(ii) && (0, mi.d)(ui.scope)
    }

    function Si(ii) {
      let {
        achievementKey: ui
      } = ii;
      const Ui = (0, Ri.k)(ui);
      return Ui && ei.g.getDefinition(ui) ? (0, li.jsx)(Wi.c, {
        scope: Ui.scope,
        id: Ui.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);