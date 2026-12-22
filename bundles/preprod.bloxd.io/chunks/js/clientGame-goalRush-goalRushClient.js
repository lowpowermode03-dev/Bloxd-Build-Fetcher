export const id = 21;
export const ids = [21];
export const modules = {
  65758: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => hk
    });
    const Qk = .4,
      hk = function(kk, mk, Gk, hk) {
        let ck, {
            localPlayerId: xk
          } = hk,
          Hk = !1,
          Jk = null,
          dk = null,
          Zk = null,
          jk = 1,
          Mk = null,
          nk = 0,
          ek = 0;

        function Xk() {
          if (Mk) {
            const kk = Mk;
            kk.fade(kk.getVolume(), 0, 500), setTimeout((() => {
              kk.stop()
            }), 500), Mk = null
          }
          ek = 0
        }

        function Uk(kk) {
          var mk;
          if (!Jk || Hk || null === dk) return void(Mk && Xk());
          const Gk = Date.now();
          if (!Mk || Gk - nk > 54e3) {
            if (Mk) {
              const kk = Mk;
              kk.fade(kk.getVolume(), 0, 2e3), setTimeout((() => {
                kk.stop()
              }), 2e3)
            }
            Mk = ck.playSound(xk, "crowdAmbience", Qk, 1), nk = Gk, ek = Qk
          }
          const hk = function() {
              if (null === dk || null === Zk || !Jk) return 0;
              const kk = ck.getPositionView(Jk);
              if (!kk) return 0;
              const mk = Math.abs(kk[2] - dk),
                Gk = Math.abs(kk[2] - Zk),
                Qk = Math.min(mk, Gk);
              return Math.max(0, 1 - Qk / jk)
            }(),
            Uk = kk / 1e3;
          ek += (Qk + .6 * hk - ek) * Math.min(1, 2 * Uk), null === (mk = Mk) || void 0 === mk || mk.setRelativeVolume(ek)
        }
        return {
          onCreate: kk => {
            ck = kk
          },
          onReceivedMessageFromServer: (kk, mk) => {
            var Gk;
            "ballState" === kk ? (Jk = null !== (Gk = mk.eId) && void 0 !== Gk ? Gk : null, Jk || Xk()) : "frozen" === kk ? Hk = mk.frozen : "pitchInfo" === kk && (dk = mk.goalZRed, Zk = mk.goalZBlue, jk = Math.abs(Zk - dk) / 2)
          },
          kM: kk => {
            Uk(kk)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);