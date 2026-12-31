export const id = 327;
export const ids = [327];
export const modules = {
  43129: (UU, pU, aU) => {
    aU.d(pU, {
      showLoginAskPopup: () => bU
    });
    var EU = aU(76),
      cU = aU(1243),
      XU = aU(871),
      dU = aU(6078),
      HU = aU(1609),
      sU = aU(7544),
      hU = aU(3125),
      DU = aU(3787),
      vU = aU(1651),
      AU = aU(1482),
      nU = aU(1455);
    const MU = [cU.c.CRAZY_GAMES];

    function KU(UU) {
      let {
        minutes: pU
      } = UU;
      const {
        t: aU
      } = (0, HU.J)(), EU = (0, dU.b)(pU), {
        userContext: cU,
        isUserContextUpdating: XU
      } = (0, AU.d)(), [sU, ...hU] = aU("loginAsk:played", {
        time: EU
      }).split(EU);
      return (0, nU.jsxs)("div", {
        className: "LoginAskPlayed SmallTextLight",
        children: [(0, nU.jsx)("div", {
          className: "LoginAskPlayedHead",
          children: !XU && (0, nU.jsx)(DU.e, {
            cosmetics: {
              ...cU.getPlayerCosmetics()
            }
          })
        }), (0, nU.jsxs)("div", {
          className: "LoginAskPlayedText",
          children: [sU, hU.length > 0 && (0, nU.jsx)("span", {
            className: "LoginAskPlayedTime",
            children: EU
          }), hU.join(EU)]
        })]
      })
    }

    function VU(UU) {
      let {
        minutes: pU
      } = UU;
      return (0, EU.useEffect)((() => {
        (0, sU.e)()
      }), []), (0, nU.jsx)(vU.e, {
        level: 2,
        surface: "sunken",
        className: "LoginAskPopupWell",
        children: (0, nU.jsx)(KU, {
          minutes: pU
        })
      })
    }

    function bU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "crazygames" === XU.siteUsed,
        EU = !1;
      const cU = (0, hU.d)({
        className: "LoginAskPopup",
        ignoreBackgroundPress: !0,
        guardsPresses: !0,
        keepsSize: !0,
        onlyTypes: aU ? MU : void 0,
        line: (0, nU.jsx)(VU, {
          minutes: UU
        }),
        onLogin: () => {
          EU = !0, (0, sU.g)()
        },
        onClose: () => {
          EU || (0, sU.c)()
        }
      });
      return cU.getResult().then(pU), cU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);