export const id = 306;
export const ids = [306];
export const modules = {
  41536: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => eE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(41542),
      UE = XE(4435),
      DE = XE(41540),
      qE = XE(1897),
      CE = XE(1412);
    const IE = new Map;
    const cE = 128;
    let LE = 0;

    function ME(EE) {
      let {
        src: mE,
        silhouette: XE
      } = EE;
      const [OE] = (0, uE.useState)((() => LE++)), [pE, lE] = (0, uE.useState)(!1);
      if (pE) return null;
      const UE = `AchievementArtOutline${OE}${XE?"Silhouette":""}`;
      return (0, CE.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, CE.jsxs)("filter", {
          id: UE,
          colorInterpolationFilters: "sRGB",
          children: [(0, CE.jsx)("feComponentTransfer", {
            in: XE ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, CE.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, CE.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), XE ? (0, CE.jsxs)(CE.Fragment, {
            children: [(0, CE.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, CE.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, CE.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, CE.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, CE.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, UE), (0, CE.jsx)("image", {
          href: mE,
          width: cE,
          height: cE,
          filter: `url(#${UE})`,
          onError: () => {
            lE(!0)
          }
        })]
      })
    }
    const eE = (0, uE.memo)((function(EE) {
      let {
        scope: mE,
        id: XE,
        locked: OE,
        hidden: cE = !1,
        lockBadge: LE = !0,
        className: eE
      } = EE;
      const AE = function(EE) {
          var mE;
          const [XE, OE] = (0, uE.useState)(null);
          return (0, uE.useEffect)((() => {
            if (null === EE || IE.has(EE) || !(0, DE.c)(EE)) return;
            let mE = !0;
            return (0, DE.g)(EE).then((XE => {
              null !== XE && (IE.set(EE, XE), mE && OE({
                scope: EE,
                art: XE
              }))
            })), () => {
              mE = !1
            }
          }), [EE]), null === EE ? null : (null === XE || void 0 === XE ? void 0 : XE.scope) === EE ? XE.art : null !== (mE = IE.get(EE)) && void 0 !== mE ? mE : null
        }(cE ? null : mE),
        PE = AE && Object.hasOwn(AE, XE) ? AE[XE] : null,
        oE = cE ? null : function(EE, mE) {
          var XE, uE;
          return null !== (XE = null === (uE = lE.h.getDefinition((0, UE.c)(EE, mE))) || void 0 === uE ? void 0 : uE.category) && void 0 !== XE ? XE : null
        }(mE, XE);
      return (0, CE.jsxs)("span", {
        className: pE()("AchievementIcon", oE && `AchievementTile-${oE}`, eE, {
          AchievementIconLocked: OE
        }),
        "aria-hidden": "true",
        children: [(0, CE.jsxs)("span", {
          className: "AchievementIconFace",
          children: [cE && (0, CE.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== PE && (0, CE.jsx)(ME, {
            src: PE,
            silhouette: OE
          }, PE)]
        }), OE && LE && (0, CE.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, CE.jsx)(qE.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41540: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      g: () => lE
    });
    var uE = XE(4444);
    const OE = new Map([
      [uE.bb, () => XE.e(349).then((() => XE(53621))).then((EE => EE.default))]
    ]);

    function pE(EE) {
      return OE.has(EE)
    }
    async function lE(EE) {
      const mE = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE).get(EE);
      return mE ? mE().catch((mE => (console.error(`Failed to load achievement art for ${EE}`, mE), null))) : null
    }
  },
  54761: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      FriendsFeedAchievementIcon: () => IE,
      getFriendsFeedAchievementDescription: () => qE,
      getFriendsFeedAchievementTitle: () => DE,
      hasFriendsFeedAchievementIcon: () => CE
    });
    var uE = XE(41542),
      OE = XE(4435),
      pE = XE(41536),
      lE = XE(41540),
      UE = XE(1412);

    function DE(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = uE.h.getDefinition(EE)) || void 0 === XE ? void 0 : XE.title) && void 0 !== mE ? mE : null
    }

    function qE(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = uE.h.getDefinition(EE)) || void 0 === XE ? void 0 : XE.description) && void 0 !== mE ? mE : null
    }

    function CE(EE) {
      const mE = (0, OE.f)(EE);
      return null !== mE && void 0 !== uE.h.getDefinition(EE) && (0, lE.c)(mE.scope)
    }

    function IE(EE) {
      let {
        achievementKey: mE
      } = EE;
      const XE = (0, OE.f)(mE);
      return XE && uE.h.getDefinition(mE) ? (0, UE.jsx)(pE.d, {
        scope: XE.scope,
        id: XE.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);