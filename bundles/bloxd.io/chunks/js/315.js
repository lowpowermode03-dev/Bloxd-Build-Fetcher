export const id = 315;
export const ids = [315];
export const modules = {
  42560: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => uZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(42574),
      yZ = QZ(4768),
      rZ = QZ(42565),
      NZ = QZ(1829),
      gZ = QZ(1395);
    const IZ = new Map;
    const CZ = 128;
    let KZ = 0;

    function vZ(ZZ) {
      let {
        src: fZ,
        silhouette: QZ
      } = ZZ;
      const [sZ] = (0, aZ.useState)((() => KZ++)), [GZ, pZ] = (0, aZ.useState)(!1);
      if (GZ) return null;
      const yZ = `AchievementArtOutline${sZ}${QZ?"Silhouette":""}`;
      return (0, gZ.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, gZ.jsxs)("filter", {
          id: yZ,
          colorInterpolationFilters: "sRGB",
          children: [(0, gZ.jsx)("feComponentTransfer", {
            in: QZ ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, gZ.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, gZ.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), QZ ? (0, gZ.jsxs)(gZ.Fragment, {
            children: [(0, gZ.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, gZ.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, gZ.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, gZ.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, gZ.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, yZ), (0, gZ.jsx)("image", {
          href: fZ,
          width: CZ,
          height: CZ,
          filter: `url(#${yZ})`,
          onError: () => {
            pZ(!0)
          }
        })]
      })
    }
    const uZ = (0, aZ.memo)((function(ZZ) {
      let {
        scope: fZ,
        id: QZ,
        locked: sZ,
        hidden: CZ = !1,
        lockBadge: KZ = !0,
        className: uZ
      } = ZZ;
      const qZ = function(ZZ) {
          var fZ;
          const [QZ, sZ] = (0, aZ.useState)(null);
          return (0, aZ.useEffect)((() => {
            if (null === ZZ || IZ.has(ZZ) || !(0, rZ.e)(ZZ)) return;
            let fZ = !0;
            return (0, rZ.i)(ZZ).then((QZ => {
              null !== QZ && (IZ.set(ZZ, QZ), fZ && sZ({
                scope: ZZ,
                art: QZ
              }))
            })), () => {
              fZ = !1
            }
          }), [ZZ]), null === ZZ ? null : (null === QZ || void 0 === QZ ? void 0 : QZ.scope) === ZZ ? QZ.art : null !== (fZ = IZ.get(ZZ)) && void 0 !== fZ ? fZ : null
        }(CZ ? null : fZ),
        zZ = qZ && Object.hasOwn(qZ, QZ) ? qZ[QZ] : null,
        hZ = CZ ? null : function(ZZ, fZ) {
          var QZ, aZ;
          return null !== (QZ = null === (aZ = pZ.e.getDefinition((0, yZ.e)(ZZ, fZ))) || void 0 === aZ ? void 0 : aZ.category) && void 0 !== QZ ? QZ : null
        }(fZ, QZ);
      return (0, gZ.jsxs)("span", {
        className: GZ()("AchievementIcon", hZ && `AchievementTile-${hZ}`, uZ, {
          AchievementIconLocked: sZ
        }),
        "aria-hidden": "true",
        children: [(0, gZ.jsxs)("span", {
          className: "AchievementIconFace",
          children: [CZ && (0, gZ.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== zZ && (0, gZ.jsx)(vZ, {
            src: zZ,
            silhouette: sZ
          }, zZ)]
        }), sZ && KZ && (0, gZ.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, gZ.jsx)(NZ.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42565: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      i: () => pZ
    });
    var aZ = QZ(4775);
    const sZ = new Map([
      [aZ.pb, () => QZ.e(355).then((() => QZ(54719))).then((ZZ => ZZ.default))]
    ]);

    function GZ(ZZ) {
      return sZ.has(ZZ)
    }
    async function pZ(ZZ) {
      const fZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ).get(ZZ);
      return fZ ? fZ().catch((fZ => (console.error(`Failed to load achievement art for ${ZZ}`, fZ), null))) : null
    }
  },
  55893: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      FriendsFeedAchievementIcon: () => IZ,
      getFriendsFeedAchievementDescription: () => NZ,
      getFriendsFeedAchievementTitle: () => rZ,
      hasFriendsFeedAchievementIcon: () => gZ
    });
    var aZ = QZ(42574),
      sZ = QZ(4768),
      GZ = QZ(42560),
      pZ = QZ(42565),
      yZ = QZ(1395);

    function rZ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.title) && void 0 !== fZ ? fZ : null
    }

    function NZ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = aZ.e.getDefinition(ZZ)) || void 0 === QZ ? void 0 : QZ.description) && void 0 !== fZ ? fZ : null
    }

    function gZ(ZZ) {
      const fZ = (0, sZ.i)(ZZ);
      return null !== fZ && void 0 !== aZ.e.getDefinition(ZZ) && (0, pZ.e)(fZ.scope)
    }

    function IZ(ZZ) {
      let {
        achievementKey: fZ
      } = ZZ;
      const QZ = (0, sZ.i)(fZ);
      return QZ && aZ.e.getDefinition(fZ) ? (0, yZ.jsx)(GZ.d, {
        scope: QZ.scope,
        id: QZ.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);