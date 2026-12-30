export const id = 370;
export const ids = [370];
export const modules = {
  55516: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      handleLobbyPromoMessage: () => nw
    });
    var sw = xw(1829),
      Kw = xw(43002),
      ow = xw(1005),
      vw = xw(2911),
      Ow = xw(2826),
      Ww = xw(1793),
      Sw = xw(1851),
      Cw = xw(4138),
      Hw = xw(858);
    let bw = null;

    function mw() {
      var ww;
      null === (ww = bw) || void 0 === ww || ww(), bw = null
    }
    const Dw = 6e5,
      Yw = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function tw(ww) {
      if (null === (0, Kw.p)(ww)) return;
      const dw = function() {
        mw();
        let ww = !1,
          dw = null;
        const {
          websocketUrl: xw,
          lobbyName: sw
        } = Ow.gameBridge.latest("connectedGame"), Kw = Ow.gameBridge.subscribe("connectedGame", (ww => {
          ww.websocketUrl === xw && ww.lobbyName === sw || ow()
        }));

        function ow() {
          var xw;
          ww = !0, null === (xw = dw) || void 0 === xw || xw(), Kw()
        }
        return bw = ow, () => {
          if (ww) return;
          (0, Hw.k)("lobby_promo_v1"), (0, Cw.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const xw = performance.now();
          dw = (0, Sw.q)((ww => {
            let {
              fps: dw,
              startMs: sw
            } = ww;
            sw >= xw && (ow(), (0, Cw.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", dw.toFixed(1)))
          }))
        }
      }();
      (0, Ww.x)(sw.P, {
        maxAgeMs: Dw
      }).catch((() => null)).then((ww => {
        if (null === ww) return;
        const xw = (0, ow.y)(),
          sw = null !== xw && Yw.has(xw),
          Kw = ww && (0, vw.purchasesAllowed)() && !sw;
        Ow.gameBridge.send("setLobbyPromoShown", Kw && "display" === Hw.c.lobby_promo_v1), Kw && dw()
      }))
    }
    let Mw = !1;

    function nw(ww, dw) {
      ww === Kw.e ? tw(dw) : ww === Kw.i ? function(ww) {
        const dw = (0, Kw.p)(ww);
        null !== dw && (Mw = !0, xw.e(268).then((() => xw(66380))).then((ww => {
          let {
            openLobbyPromoPopup: xw
          } = ww;
          xw(dw.pack)
        })).catch((ww => {
          console.error("Lobby promo popup failed to load", ww)
        })))
      }(dw) : ww === Kw.d && (mw(), Mw && xw.e(268).then((() => xw(66380))).then((ww => {
        let {
          closeLobbyPromoPopup: dw
        } = ww;
        dw()
      })).catch((ww => {
        console.error("Lobby promo popup failed to load", ww)
      })))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);