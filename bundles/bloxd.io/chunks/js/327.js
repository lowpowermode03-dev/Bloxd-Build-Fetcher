export const id = 327;
export const ids = [327];
export const modules = {
  42869: (CC, FC, zC) => {
    zC.d(FC, {
      showLoginAskPopup: () => JC
    });
    var IC = zC(81),
      wC = zC(1289),
      cC = zC(921),
      gC = zC(6068),
      yC = zC(1598),
      kC = zC(7552),
      GC = zC(3131),
      vC = zC(3819),
      pC = zC(1644),
      nC = zC(1473),
      MC = zC(1449);
    const NC = [wC.e.CRAZY_GAMES];

    function iC(CC) {
      let {
        minutes: FC
      } = CC;
      const {
        t: zC
      } = (0, yC.D)(), IC = (0, gC.e)(FC), {
        userContext: wC,
        isUserContextUpdating: cC
      } = (0, nC.d)(), [kC, ...GC] = zC("loginAsk:played", {
        time: IC
      }).split(IC);
      return (0, MC.jsxs)("div", {
        className: "LoginAskPlayed SmallTextLight",
        children: [(0, MC.jsx)("div", {
          className: "LoginAskPlayedHead",
          children: !cC && (0, MC.jsx)(vC.c, {
            cosmetics: {
              ...wC.getPlayerCosmetics()
            }
          })
        }), (0, MC.jsxs)("div", {
          className: "LoginAskPlayedText",
          children: [kC, GC.length > 0 && (0, MC.jsx)("span", {
            className: "LoginAskPlayedTime",
            children: IC
          }), GC.join(IC)]
        })]
      })
    }

    function tC(CC) {
      let {
        minutes: FC
      } = CC;
      return (0, IC.useEffect)((() => {
        (0, kC.h)()
      }), []), (0, MC.jsx)(pC.d, {
        level: 2,
        surface: "sunken",
        className: "LoginAskPopupWell",
        children: (0, MC.jsx)(iC, {
          minutes: FC
        })
      })
    }

    function JC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "crazygames" === cC.siteUsed,
        IC = !1;
      const wC = (0, GC.h)({
        className: "LoginAskPopup",
        ignoreBackgroundPress: !0,
        guardsPresses: !0,
        keepsSize: !0,
        onlyTypes: zC ? NC : void 0,
        line: (0, MC.jsx)(tC, {
          minutes: CC
        }),
        onLogin: () => {
          IC = !0, (0, kC.l)()
        },
        onClose: () => {
          IC || (0, kC.d)()
        }
      });
      return wC.getResult().then(FC), wC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);