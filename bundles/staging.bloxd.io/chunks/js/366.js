export const id = 366;
export const ids = [366];
export const modules = {
  54974: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      handleLobbyPromoMessage: () => Wt
    });
    var kt = Bt(1739),
      St = Bt(42590),
      Nt = Bt(2662),
      gt = Bt(2571),
      Lt = Bt(1704),
      Yt = Bt(1761),
      Dt = Bt(3269),
      dt = Bt(831);
    let xt = null;

    function nt() {
      var tt;
      null === (tt = xt) || void 0 === tt || tt(), xt = null
    }
    const Ut = 6e5;

    function Mt(tt) {
      if (null === (0, St.o)(tt)) return;
      const rt = function() {
        nt();
        let tt = !1,
          rt = null;
        const {
          websocketUrl: Bt,
          lobbyName: kt
        } = gt.gameBridge.latest("connectedGame"), St = gt.gameBridge.subscribe("connectedGame", (tt => {
          tt.websocketUrl === Bt && tt.lobbyName === kt || Nt()
        }));

        function Nt() {
          var Bt;
          tt = !0, null === (Bt = rt) || void 0 === Bt || Bt(), St()
        }
        return xt = Nt, () => {
          if (tt) return;
          (0, dt.l)("lobby_promo_v1"), (0, Dt.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const Bt = performance.now();
          rt = (0, Yt.v)((tt => {
            let {
              fps: rt,
              startMs: kt
            } = tt;
            kt >= Bt && (Nt(), (0, Dt.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", rt.toFixed(1)))
          }))
        }
      }();
      (0, Lt.y)(kt.C, {
        maxAgeMs: Ut
      }).catch((() => null)).then((tt => {
        if (null === tt) return;
        const Bt = tt && (0, Nt.purchasesAllowed)();
        gt.gameBridge.send("setLobbyPromoShown", Bt && "display" === dt.d.lobby_promo_v1), Bt && rt()
      }))
    }
    let it = !1;

    function Wt(tt, rt) {
      tt === St.f ? Mt(rt) : tt === St.i ? function(tt) {
        const rt = (0, St.o)(tt);
        null !== rt && (it = !0, Bt.e(265).then((() => Bt(65938))).then((tt => {
          let {
            openLobbyPromoPopup: Bt
          } = tt;
          Bt(rt.pack)
        })).catch((tt => {
          console.error("Lobby promo popup failed to load", tt)
        })))
      }(rt) : tt === St.c && (nt(), it && Bt.e(265).then((() => Bt(65938))).then((tt => {
        let {
          closeLobbyPromoPopup: rt
        } = tt;
        rt()
      })).catch((tt => {
        console.error("Lobby promo popup failed to load", tt)
      })))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);