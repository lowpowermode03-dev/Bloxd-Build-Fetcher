export const id = 365;
export const ids = [365];
export const modules = {
  54927: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      handleLobbyPromoMessage: () => Zk
    });
    var Qk = Gk(1698),
      hk = Gk(42502),
      ck = Gk(2579),
      xk = Gk(1655);
    const Hk = 6e5;

    function Jk(kk) {
      null !== (0, hk.l)(kk) && (0, xk.x)(Qk.H, {
        maxAgeMs: Hk
      }).catch((() => null)).then((kk => {
        null !== kk && ck.gameBridge.send("setLobbyPromoShown", kk)
      }))
    }
    let dk = !1;

    function Zk(kk, mk) {
      kk === hk.e ? Jk(mk) : kk === hk.i ? function(kk) {
        const mk = (0, hk.l)(kk);
        null !== mk && (dk = !0, Gk.e(262).then((() => Gk(66103))).then((kk => {
          let {
            openLobbyPromoPopup: Gk
          } = kk;
          Gk(mk.pack)
        })).catch((kk => {
          console.error("Lobby promo popup failed to load", kk)
        })))
      }(mk) : kk === hk.c && dk && Gk.e(262).then((() => Gk(66103))).then((kk => {
        let {
          closeLobbyPromoPopup: mk
        } = kk;
        mk()
      })).catch((kk => {
        console.error("Lobby promo popup failed to load", kk)
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);