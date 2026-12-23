export const id = 312;
export const ids = [312];
export const modules = {
  41933: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(41940),
      KV = FV(4497),
      yV = FV(41935),
      IV = FV(1897),
      dV = FV(1444);
    const XV = new Map;
    const MV = 128;
    let LV = 0;

    function jV(VV) {
      let {
        src: GV,
        silhouette: FV
      } = VV;
      const [iV] = (0, kV.useState)((() => LV++)), [lV, fV] = (0, kV.useState)(!1);
      if (lV) return null;
      const KV = `AchievementArtOutline${iV}${FV?"Silhouette":""}`;
      return (0, dV.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, dV.jsxs)("filter", {
          id: KV,
          colorInterpolationFilters: "sRGB",
          children: [(0, dV.jsx)("feComponentTransfer", {
            in: FV ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, dV.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, dV.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), FV ? (0, dV.jsxs)(dV.Fragment, {
            children: [(0, dV.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, dV.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, dV.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, dV.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, dV.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, KV), (0, dV.jsx)("image", {
          href: GV,
          width: MV,
          height: MV,
          filter: `url(#${KV})`,
          onError: () => {
            fV(!0)
          }
        })]
      })
    }
    const RV = (0, kV.memo)((function(VV) {
      let {
        scope: GV,
        id: FV,
        locked: iV,
        hidden: MV = !1,
        lockBadge: LV = !0,
        className: RV
      } = VV;
      const eV = function(VV) {
          var GV;
          const [FV, iV] = (0, kV.useState)(null);
          return (0, kV.useEffect)((() => {
            if (null === VV || XV.has(VV) || !(0, yV.e)(VV)) return;
            let GV = !0;
            return (0, yV.f)(VV).then((FV => {
              null !== FV && (XV.set(VV, FV), GV && iV({
                scope: VV,
                art: FV
              }))
            })), () => {
              GV = !1
            }
          }), [VV]), null === VV ? null : (null === FV || void 0 === FV ? void 0 : FV.scope) === VV ? FV.art : null !== (GV = XV.get(VV)) && void 0 !== GV ? GV : null
        }(MV ? null : GV),
        gV = eV && Object.hasOwn(eV, FV) ? eV[FV] : null,
        YV = MV ? null : function(VV, GV) {
          var FV, kV;
          return null !== (FV = null === (kV = fV.e.getDefinition((0, KV.g)(VV, GV))) || void 0 === kV ? void 0 : kV.category) && void 0 !== FV ? FV : null
        }(GV, FV);
      return (0, dV.jsxs)("span", {
        className: lV()("AchievementIcon", YV && `AchievementTile-${YV}`, RV, {
          AchievementIconLocked: iV
        }),
        "aria-hidden": "true",
        children: [(0, dV.jsxs)("span", {
          className: "AchievementIconFace",
          children: [MV && (0, dV.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gV && (0, dV.jsx)(jV, {
            src: gV,
            silhouette: iV
          }, gV)]
        }), iV && LV && (0, dV.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, dV.jsx)(IV.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41935: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV,
      f: () => fV
    });
    var kV = FV(4500);
    const iV = new Map([
      [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
    ]);

    function lV(VV) {
      return iV.has(VV)
    }
    async function fV(VV) {
      const GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV).get(VV);
      return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
    }
  },
  55202: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      FriendsFeedAchievementIcon: () => XV,
      getFriendsFeedAchievementDescription: () => IV,
      getFriendsFeedAchievementTitle: () => yV,
      hasFriendsFeedAchievementIcon: () => dV
    });
    var kV = FV(41940),
      iV = FV(4497),
      lV = FV(41933),
      fV = FV(41935),
      KV = FV(1444);

    function yV(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.title) && void 0 !== GV ? GV : null
    }

    function IV(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.description) && void 0 !== GV ? GV : null
    }

    function dV(VV) {
      const GV = (0, iV.n)(VV);
      return null !== GV && void 0 !== kV.e.getDefinition(VV) && (0, fV.e)(GV.scope)
    }

    function XV(VV) {
      let {
        achievementKey: GV
      } = VV;
      const FV = (0, iV.n)(GV);
      return FV && kV.e.getDefinition(GV) ? (0, KV.jsx)(lV.d, {
        scope: FV.scope,
        id: FV.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);