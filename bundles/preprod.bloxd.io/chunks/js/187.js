export const id = 187;
export const ids = [187];
export const modules = {
  10601: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => cZ
    });
    var aZ = QZ(74),
      sZ = QZ(1979),
      GZ = QZ(2637),
      pZ = QZ(1364),
      yZ = QZ(1509),
      rZ = QZ(1829),
      NZ = QZ(1923),
      gZ = QZ(1970),
      IZ = QZ(1909),
      CZ = QZ(7772),
      KZ = QZ(1422),
      vZ = QZ(5343),
      uZ = QZ(10605),
      qZ = QZ(10733),
      zZ = QZ(7767),
      hZ = QZ(10735),
      oZ = QZ(10740),
      nZ = QZ(10722),
      JZ = QZ(1395);

    function cZ() {
      var ZZ;
      const {
        t: fZ
      } = (0, yZ.J)(), QZ = (0, gZ.useNavigatePreserveSearch)(), cZ = (0, sZ.y)(), {
        urlId: bZ = ""
      } = (0, sZ.H)(), {
        userContext: AZ,
        isUserContextUpdating: WZ
      } = (0, KZ.d)(), [SZ, LZ] = (0, aZ.useState)({
        status: "loading"
      }), [eZ, MZ] = (0, aZ.useState)(0), [XZ] = (0, aZ.useState)(Date.now);
      (0, aZ.useEffect)((() => {
        GZ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), pZ.f.close({
          gameState: "landingPage"
        })
      }), [cZ.key]), (0, aZ.useEffect)((() => {
        if (WZ) return;
        let ZZ = !1;
        return LZ({
          status: "loading"
        }), vZ.b.get(AZ, {
          urlId: bZ
        }).then((fZ => {
          ZZ || LZ({
            status: "loaded",
            profile: fZ
          })
        }), (fZ => {
          console.warn("Failed to load the profile of a Match history page", fZ), ZZ || LZ({
            status: "failed"
          })
        })), () => {
          ZZ = !0
        }
      }), [bZ, AZ, WZ, eZ]);
      const dZ = "loaded" !== SZ.status || WZ ? null : SZ.profile,
        EZ = null !== (ZZ = null === dZ || void 0 === dZ ? void 0 : dZ.player.name) && void 0 !== ZZ ? ZZ : null,
        tZ = null !== EZ && AZ.getPlayerName().toLowerCase() === EZ.toLowerCase(),
        iZ = (0, oZ.b)("matchHistory"),
        HZ = (0, aZ.useMemo)((() => null === EZ ? null : (0, hZ.c)(AZ, {
          urlId: bZ
        }, tZ, iZ)), [EZ, bZ, AZ, tZ, iZ]),
        PZ = (0, zZ.f)(cZ.pathname),
        UZ = (0, CZ.i)(PZ);
      return (0, JZ.jsxs)(qZ.f, {
        title: fZ("matchHistory:title"),
        owner: null === EZ || tZ ? null : EZ,
        goBack: UZ,
        children: ["failed" === SZ.status && (0, JZ.jsxs)(qZ.e, {
          children: [(0, JZ.jsx)(rZ.d, {
            name: "face-dizzy"
          }), (0, JZ.jsx)("div", {
            children: fZ("matchHistory:loadFailed")
          }), (0, JZ.jsx)(IZ.d, {
            onClick: () => {
              MZ(eZ + 1)
            },
            children: fZ("general:tryAgain")
          })]
        }), "failed" !== SZ.status && (null === EZ || null === HZ) && (0, JZ.jsx)(qZ.e, {
          children: (0, JZ.jsx)(NZ.d, {})
        }), null !== EZ && null !== HZ && (0, JZ.jsx)(nZ.b, {
          texts: (0, uZ.c)(fZ, EZ, tZ),
          source: HZ,
          now: XZ,
          onOpen: ZZ => {
            null !== EZ && null !== HZ && (0, uZ.g)({
              name: EZ,
              isOwnProfile: tZ,
              source: HZ,
              start: {
                kind: "match",
                entry: ZZ
              },
              goTo: QZ
            })
          }
        }, `${bZ}:${String(tZ)}:${String(iZ)}`)]
      })
    }
  },
  10733: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      f: () => IZ,
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(7695),
      pZ = QZ(7703),
      yZ = QZ(1509),
      rZ = QZ(1909),
      NZ = QZ(7483),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        title: fZ,
        owner: QZ,
        goBack: aZ,
        children: IZ
      } = ZZ;
      const {
        t: CZ
      } = (0, yZ.J)();
      return (0, NZ.c)(aZ), (0, gZ.jsxs)("div", {
        className: sZ()("MatchListPage", (0, GZ.n)()),
        children: [(0, gZ.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, gZ.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${pZ})`
            }
          })
        }), (0, gZ.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, gZ.jsx)(rZ.b, {
            onClick: aZ,
            children: CZ("general:back")
          })
        }), (0, gZ.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, gZ.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [fZ, null !== QZ && (0, gZ.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: QZ
            })]
          }), IZ]
        })]
      })
    }

    function CZ(ZZ) {
      let {
        children: fZ
      } = ZZ;
      return (0, gZ.jsx)("div", {
        className: "MatchListPageMessage",
        children: fZ
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);