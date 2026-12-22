export const id = 313;
export const ids = [313];
export const modules = {
  42043: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(42056),
      pF = yF(4422),
      uF = yF(42051),
      HF = yF(1824),
      NF = yF(1343);
    const rF = new Map;
    const AF = 128;
    let CF = 0;

    function JF(FF) {
      let {
        src: LF,
        silhouette: yF
      } = FF;
      const [VF] = (0, EF.useState)((() => CF++)), [UF, ZF] = (0, EF.useState)(!1);
      if (UF) return null;
      const pF = `AchievementArtOutline${VF}${yF?"Silhouette":""}`;
      return (0, NF.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, NF.jsxs)("filter", {
          id: pF,
          colorInterpolationFilters: "sRGB",
          children: [(0, NF.jsx)("feComponentTransfer", {
            in: yF ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, NF.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, NF.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), yF ? (0, NF.jsxs)(NF.Fragment, {
            children: [(0, NF.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, NF.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, NF.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, NF.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, NF.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, pF), (0, NF.jsx)("image", {
          href: LF,
          width: AF,
          height: AF,
          filter: `url(#${pF})`,
          onError: () => {
            ZF(!0)
          }
        })]
      })
    }
    const GF = (0, EF.memo)((function(FF) {
      let {
        scope: LF,
        id: yF,
        locked: VF,
        hidden: AF = !1,
        lockBadge: CF = !0,
        className: GF
      } = FF;
      const eF = function(FF) {
          var LF;
          const [yF, VF] = (0, EF.useState)(null);
          return (0, EF.useEffect)((() => {
            if (null === FF || rF.has(FF) || !(0, uF.b)(FF)) return;
            let LF = !0;
            return (0, uF.f)(FF).then((yF => {
              null !== yF && (rF.set(FF, yF), LF && VF({
                scope: FF,
                art: yF
              }))
            })), () => {
              LF = !1
            }
          }), [FF]), null === FF ? null : (null === yF || void 0 === yF ? void 0 : yF.scope) === FF ? yF.art : null !== (LF = rF.get(FF)) && void 0 !== LF ? LF : null
        }(AF ? null : LF),
        bF = eF && Object.hasOwn(eF, yF) ? eF[yF] : null,
        vF = AF ? null : function(FF, LF) {
          var yF, EF;
          return null !== (yF = null === (EF = ZF.d.getDefinition((0, pF.d)(FF, LF))) || void 0 === EF ? void 0 : EF.category) && void 0 !== yF ? yF : null
        }(LF, yF);
      return (0, NF.jsxs)("span", {
        className: UF()("AchievementIcon", vF && `AchievementTile-${vF}`, GF, {
          AchievementIconLocked: VF
        }),
        "aria-hidden": "true",
        children: [(0, NF.jsxs)("span", {
          className: "AchievementIconFace",
          children: [AF && (0, NF.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== bF && (0, NF.jsx)(JF, {
            src: bF,
            silhouette: VF
          }, bF)]
        }), VF && CF && (0, NF.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, NF.jsx)(HF.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42051: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => UF,
      f: () => ZF
    });
    var EF = yF(4427);
    const VF = new Map([
      [EF.pb, () => yF.e(354).then((() => yF(54257))).then((FF => FF.default))]
    ]);

    function UF(FF) {
      return VF.has(FF)
    }
    async function ZF(FF) {
      const LF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF).get(FF);
      return LF ? LF().catch((LF => (console.error(`Failed to load achievement art for ${FF}`, LF), null))) : null
    }
  },
  55350: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      FriendsFeedAchievementIcon: () => rF,
      getFriendsFeedAchievementDescription: () => HF,
      getFriendsFeedAchievementTitle: () => uF,
      hasFriendsFeedAchievementIcon: () => NF
    });
    var EF = yF(42056),
      VF = yF(4422),
      UF = yF(42043),
      ZF = yF(42051),
      pF = yF(1343);

    function uF(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = EF.d.getDefinition(FF)) || void 0 === yF ? void 0 : yF.title) && void 0 !== LF ? LF : null
    }

    function HF(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = EF.d.getDefinition(FF)) || void 0 === yF ? void 0 : yF.description) && void 0 !== LF ? LF : null
    }

    function NF(FF) {
      const LF = (0, VF.h)(FF);
      return null !== LF && void 0 !== EF.d.getDefinition(FF) && (0, ZF.b)(LF.scope)
    }

    function rF(FF) {
      let {
        achievementKey: LF
      } = FF;
      const yF = (0, VF.h)(LF);
      return yF && EF.d.getDefinition(LF) ? (0, pF.jsx)(UF.c, {
        scope: yF.scope,
        id: yF.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);