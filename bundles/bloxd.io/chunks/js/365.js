export const id = 365;
export const ids = [365];
export const modules = {
  55046: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      handleLobbyPromoMessage: () => uI
    });
    var AI = eI(1698),
      XI = eI(42521),
      aI = eI(2532),
      KI = eI(1665);
    const SI = 6e5;

    function fI(II) {
      null !== (0, XI.o)(II) && (0, KI.u)(AI.G, {
        maxAgeMs: SI
      }).catch((() => null)).then((II => {
        null !== II && aI.gameBridge.send("setLobbyPromoShown", II)
      }))
    }
    let GI = !1;

    function uI(II, LI) {
      II === XI.g ? fI(LI) : II === XI.j ? function(II) {
        const LI = (0, XI.o)(II);
        null !== LI && (GI = !0, eI.e(262).then((() => eI(66189))).then((II => {
          let {
            openLobbyPromoPopup: eI
          } = II;
          eI(LI.pack)
        })).catch((II => {
          console.error("Lobby promo popup failed to load", II)
        })))
      }(LI) : II === XI.c && GI && eI.e(262).then((() => eI(66189))).then((II => {
        let {
          closeLobbyPromoPopup: LI
        } = II;
        LI()
      })).catch((II => {
        console.error("Lobby promo popup failed to load", II)
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);