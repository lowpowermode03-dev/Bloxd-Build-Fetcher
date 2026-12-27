export const id = 350;
export const ids = [350];
export const modules = {
  45105: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      AchievementsMenuBody: () => SZ,
      AchievementsTabLabel: () => nZ,
      AchievementsTabShown: () => AZ,
      default: () => cZ
    });
    QZ(42554);
    var aZ = QZ(74),
      sZ = QZ(481),
      GZ = QZ(1364),
      pZ = QZ(1509),
      yZ = QZ(1937),
      rZ = QZ(44959),
      NZ = QZ(44955),
      gZ = QZ(45062),
      IZ = QZ(45078),
      CZ = QZ(45036),
      KZ = QZ(45087),
      vZ = QZ(45046),
      uZ = QZ(42612),
      qZ = QZ(45114),
      zZ = QZ(39620),
      hZ = QZ(1395);
    const oZ = 9;

    function nZ(ZZ) {
      var fZ, QZ;
      let {
        nameClassName: aZ,
        short: sZ = !1
      } = ZZ;
      const {
        t: GZ,
        selectedLanguage: yZ
      } = (0, pZ.J)(), {
        claimable: rZ
      } = (0, NZ.e)(), gZ = (0, NZ.g)(), IZ = (0, uZ.usePlayerAchievements)(gZ ? null : vZ.f), CZ = (0, vZ.i)("loaded" === IZ.status ? IZ.response : null, null), KZ = gZ ? rZ.length : null !== (fZ = null === (QZ = CZ.snapshot) || void 0 === QZ ? void 0 : QZ.claimable.length) && void 0 !== fZ ? fZ : 0, qZ = yZ.code;
      return (0, hZ.jsxs)(hZ.Fragment, {
        children: [(0, hZ.jsx)("span", {
          className: aZ,
          children: (0, hZ.jsx)("span", {
            children: GZ(sZ ? "achievements:tabShort" : "achievements:tab")
          })
        }), KZ > 0 && (0, hZ.jsx)("span", {
          className: "AchievementsTabCount",
          role: "img",
          "aria-label": GZ("achievements:toClaim", {
            count: KZ.toLocaleString(qZ)
          }),
          children: KZ > oZ ? `${oZ.toLocaleString(qZ)}+` : KZ.toLocaleString(qZ)
        })]
      })
    }
    const JZ = {
      claim: async ZZ => {
        if (!rZ.achievementClientState.claim(ZZ)) throw new Error("The claim request wasn't sent");
        (0, uZ.invalidatePlayerAchievements)()
      },
      claimAll: async () => {
        if (!rZ.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
        (0, uZ.invalidatePlayerAchievements)()
      }
    };

    function cZ() {
      const ZZ = (0, NZ.e)(),
        fZ = !0 === ZZ.hidden;
      (0, aZ.useEffect)((() => {
        fZ && GZ.f.openPage(sZ.s.SETTINGS)
      }), [fZ]);
      const QZ = (0, NZ.g)(),
        pZ = (0, KZ.g)(),
        [rZ] = (0, aZ.useState)(qZ.i);
      (0, aZ.useEffect)((() => {
        (0, yZ.reportAnalyticsClick)({
          id: "achievements.open_menu"
        }), (0, qZ.e)()
      }), []);
      const gZ = (0, uZ.usePlayerAchievements)(QZ ? null : vZ.f),
        IZ = (0, vZ.i)("loaded" === gZ.status ? gZ.response : null, vZ.c);
      return QZ || null !== IZ.snapshot ? (0, hZ.jsx)(SZ, {
        snapshot: QZ ? ZZ : IZ.snapshot,
        canChange: QZ,
        saveShowcase: QZ ? WZ : IZ.saveShowcase,
        claims: QZ ? JZ : IZ.claims,
        friends: pZ,
        openOnKey: rZ
      }) : (0, hZ.jsx)(bZ, {
        failed: "loading" !== gZ.status
      })
    }

    function bZ(ZZ) {
      let {
        failed: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, pZ.J)();
      return (0, hZ.jsx)(zZ.e, {
        className: "AchievementsMenu",
        children: (0, hZ.jsx)("div", {
          className: "AchievementsMenuInner",
          children: (0, hZ.jsx)("div", {
            className: "AchievementsMenuHeader",
            children: fZ && (0, hZ.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: QZ("achievements:loadFailed")
            })
          })
        })
      })
    }

    function AZ(ZZ) {
      let {
        children: fZ
      } = ZZ;
      const {
        hidden: QZ
      } = (0, NZ.e)();
      return !0 === QZ ? null : (0, hZ.jsx)(hZ.Fragment, {
        children: fZ
      })
    }
    async function WZ(ZZ) {
      if (!rZ.achievementClientState.setShowcase(ZZ)) throw new Error("The showcase request wasn't sent")
    }

    function SZ(ZZ) {
      let {
        snapshot: fZ,
        canChange: QZ,
        saveShowcase: aZ = (QZ ? WZ : null),
        claims: sZ = (QZ ? JZ : null),
        friends: GZ,
        openOnKey: yZ = null,
        tabsInMenuBar: rZ = !0
      } = ZZ;
      const {
        t: KZ
      } = (0, pZ.J)(), vZ = {
        claims: sZ,
        saveShowcase: aZ,
        rarities: (0, NZ.c)(),
        friends: GZ
      };
      return (0, hZ.jsx)(zZ.e, {
        className: "AchievementsMenu",
        children: (0, hZ.jsxs)("div", {
          className: "AchievementsMenuInner",
          children: [(0, hZ.jsxs)("div", {
            className: "AchievementsMenuHeader",
            children: [(0, hZ.jsx)(CZ.b, {
              level: fZ.level,
              wide: !0
            }), sZ && (0, hZ.jsx)(IZ.b, {
              snapshot: fZ,
              claims: sZ,
              className: "AchievementsMenuClaimAll",
              failedClassName: "AchievementsMenuNotice"
            }), !fZ.hasRecord && (0, hZ.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: KZ("achievements:noRecordYet")
            }), !QZ && 0 === fZ.claimable.length && fZ.unclaimed.length > 0 && (0, hZ.jsx)("span", {
              className: "AchievementsMenuNotice",
              children: KZ("achievements:readOnly")
            })]
          }), (0, hZ.jsx)(gZ.c, {
            snapshot: fZ,
            context: vZ,
            openOnKey: yZ,
            tabsInMenuBar: rZ
          })]
        })
      })
    }
  },
  45114: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => pZ,
      k: () => GZ
    });
    const aZ = 5e3;
    let sZ = null;

    function GZ(ZZ) {
      sZ = {
        key: ZZ,
        atMs: performance.now()
      }
    }

    function pZ() {
      return sZ && performance.now() - sZ.atMs < aZ ? sZ.key : null
    }

    function yZ() {
      sZ = null
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);