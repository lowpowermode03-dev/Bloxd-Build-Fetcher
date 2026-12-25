export const id = 21;
export const ids = [21];
export const modules = {
  65591: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => St
    });
    const kt = .4,
      St = function(tt, rt, Bt, St) {
        let Nt, {
            localPlayerId: gt
          } = St,
          Lt = !1,
          Yt = null,
          Dt = null,
          dt = null,
          xt = 1,
          nt = null,
          Ut = 0,
          Mt = 0;

        function it() {
          if (nt) {
            const tt = nt;
            tt.fade(tt.getVolume(), 0, 500), setTimeout((() => {
              tt.stop()
            }), 500), nt = null
          }
          Mt = 0
        }

        function Wt(tt) {
          var rt;
          if (!Yt || Lt || null === Dt) return void(nt && it());
          const Bt = Date.now();
          if (!nt || Bt - Ut > 54e3) {
            if (nt) {
              const tt = nt;
              tt.fade(tt.getVolume(), 0, 2e3), setTimeout((() => {
                tt.stop()
              }), 2e3)
            }
            nt = Nt.playSound(gt, "crowdAmbience", kt, 1), Ut = Bt, Mt = kt
          }
          const St = function() {
              if (null === Dt || null === dt || !Yt) return 0;
              const tt = Nt.getPositionView(Yt);
              if (!tt) return 0;
              const rt = Math.abs(tt[2] - Dt),
                Bt = Math.abs(tt[2] - dt),
                kt = Math.min(rt, Bt);
              return Math.max(0, 1 - kt / xt)
            }(),
            Wt = tt / 1e3;
          Mt += (kt + .6 * St - Mt) * Math.min(1, 2 * Wt), null === (rt = nt) || void 0 === rt || rt.setRelativeVolume(Mt)
        }
        return {
          onCreate: tt => {
            Nt = tt
          },
          onReceivedMessageFromServer: (tt, rt) => {
            var Bt;
            "ballState" === tt ? (Yt = null !== (Bt = rt.eId) && void 0 !== Bt ? Bt : null, Yt || it()) : "frozen" === tt ? Lt = rt.frozen : "pitchInfo" === tt && (Dt = rt.goalZRed, dt = rt.goalZBlue, xt = Math.abs(dt - Dt) / 2)
          },
          kn: tt => {
            Wt(tt)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);