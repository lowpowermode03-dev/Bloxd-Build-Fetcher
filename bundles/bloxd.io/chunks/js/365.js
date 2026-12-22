export const id = 365;
export const ids = [365];
export const modules = {
  54952: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      handleLobbyPromoMessage: () => NF
    });
    var EF = yF(1745),
      VF = yF(42592),
      UF = yF(2639),
      ZF = yF(1715);
    const pF = 6e5;

    function uF(FF) {
      null !== (0, VF.n)(FF) && (0, ZF.x)(EF.P, {
        maxAgeMs: pF
      }).catch((() => null)).then((FF => {
        null !== FF && UF.gameBridge.send("setLobbyPromoShown", FF)
      }))
    }
    let HF = !1;

    function NF(FF, LF) {
      FF === VF.d ? uF(LF) : FF === VF.h ? function(FF) {
        const LF = (0, VF.n)(FF);
        null !== LF && (HF = !0, yF.e(262).then((() => yF(66062))).then((FF => {
          let {
            openLobbyPromoPopup: yF
          } = FF;
          yF(LF.pack)
        })).catch((FF => {
          console.error("Lobby promo popup failed to load", FF)
        })))
      }(LF) : FF === VF.c && HF && yF.e(262).then((() => yF(66062))).then((FF => {
        let {
          closeLobbyPromoPopup: LF
        } = FF;
        LF()
      })).catch((FF => {
        console.error("Lobby promo popup failed to load", FF)
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);