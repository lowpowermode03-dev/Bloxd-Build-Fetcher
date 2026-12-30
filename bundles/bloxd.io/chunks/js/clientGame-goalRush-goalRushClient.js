export const id = 21;
export const ids = [21];
export const modules = {
  66455: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => aK
    });
    const pK = .4,
      aK = function(KK, wK, iK, aK) {
        let AK, {
            localPlayerId: XK
          } = aK,
          VK = !1,
          rK = null,
          QK = null,
          WK = null,
          UK = 1,
          vK = null,
          sK = 0,
          jK = 0;

        function tK() {
          if (vK) {
            const KK = vK;
            KK.fade(KK.getVolume(), 0, 500), setTimeout((() => {
              KK.stop()
            }), 500), vK = null
          }
          jK = 0
        }

        function RK(KK) {
          var wK;
          if (!rK || VK || null === QK) return void(vK && tK());
          const iK = Date.now();
          if (!vK || iK - sK > 54e3) {
            if (vK) {
              const KK = vK;
              KK.fade(KK.getVolume(), 0, 2e3), setTimeout((() => {
                KK.stop()
              }), 2e3)
            }
            vK = AK.playSound(XK, "crowdAmbience", pK, 1), sK = iK, jK = pK
          }
          const aK = function() {
              if (null === QK || null === WK || !rK) return 0;
              const KK = AK.getPositionView(rK);
              if (!KK) return 0;
              const wK = Math.abs(KK[2] - QK),
                iK = Math.abs(KK[2] - WK),
                pK = Math.min(wK, iK);
              return Math.max(0, 1 - pK / UK)
            }(),
            RK = KK / 1e3;
          jK += (pK + .6 * aK - jK) * Math.min(1, 2 * RK), null === (wK = vK) || void 0 === wK || wK.setRelativeVolume(jK)
        }
        return {
          onCreate: KK => {
            AK = KK
          },
          onReceivedMessageFromServer: (KK, wK) => {
            var iK;
            "ballState" === KK ? (rK = null !== (iK = wK.eId) && void 0 !== iK ? iK : null, rK || tK()) : "frozen" === KK ? VK = wK.frozen : "pitchInfo" === KK && (QK = wK.goalZRed, WK = wK.goalZBlue, UK = Math.abs(WK - QK) / 2)
          },
          wv: KK => {
            RK(KK)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);