export const id = 358;
export const ids = [358];
export const modules = {
  54367: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      handleLobbyPromoMessage: () => CE
    });
    var uE = XE(1021),
      OE = XE(42093),
      pE = XE(2630),
      lE = XE(1778);
    const UE = 6e5;

    function DE(EE) {
      null !== (0, OE.k)(EE) && (0, lE.v)(uE.y, {
        maxAgeMs: UE
      }).catch((() => null)).then((EE => {
        null !== EE && pE.gameBridge.send("setLobbyPromoShown", EE)
      }))
    }
    let qE = !1;

    function CE(EE, mE) {
      EE === OE.c ? DE(mE) : EE === OE.f ? function(EE) {
        const mE = (0, OE.k)(EE);
        null !== mE && (qE = !0, XE.e(252).then((() => XE(65196))).then((EE => {
          let {
            openLobbyPromoPopup: XE
          } = EE;
          XE(mE.pack)
        })).catch((EE => {
          console.error("Lobby promo popup failed to load", EE)
        })))
      }(mE) : EE === OE.b && qE && XE.e(252).then((() => XE(65196))).then((EE => {
        let {
          closeLobbyPromoPopup: mE
        } = EE;
        mE()
      })).catch((EE => {
        console.error("Lobby promo popup failed to load", EE)
      }))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);