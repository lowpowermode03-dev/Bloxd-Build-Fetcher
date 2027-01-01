export const id = 21;
export const ids = [21];
export const modules = {
  66374: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => wC
    });
    const IC = .4,
      wC = function(CC, FC, zC, wC) {
        let cC, {
            localPlayerId: gC
          } = wC,
          yC = !1,
          kC = null,
          GC = null,
          vC = null,
          pC = 1,
          nC = null,
          MC = 0,
          NC = 0;

        function iC() {
          if (nC) {
            const CC = nC;
            CC.fade(CC.getVolume(), 0, 500), setTimeout((() => {
              CC.stop()
            }), 500), nC = null
          }
          NC = 0
        }

        function tC() {
          if (null === GC || null === vC || !kC) return 0;
          const CC = cC.getPositionView(kC);
          if (!CC) return 0;
          const FC = Math.abs(CC[2] - GC),
            zC = Math.abs(CC[2] - vC),
            IC = Math.min(FC, zC);
          return Math.max(0, 1 - IC / pC)
        }

        function JC(CC) {
          var FC;
          if (!kC || yC || null === GC) return void(nC && iC());
          const zC = Date.now();
          if (!nC || zC - MC > 54e3) {
            if (nC) {
              const CC = nC;
              CC.fade(CC.getVolume(), 0, 2e3), setTimeout((() => {
                CC.stop()
              }), 2e3)
            }
            nC = cC.playSound(gC, "crowdAmbience", IC, 1), MC = zC, NC = IC
          }
          const wC = tC(),
            vC = CC / 1e3;
          NC += (IC + .6 * wC - NC) * Math.min(1, 2 * vC), null === (FC = nC) || void 0 === FC || FC.setRelativeVolume(NC)
        }
        return {
          onCreate: CC => {
            cC = CC
          },
          onReceivedMessageFromServer: (CC, FC) => {
            var zC;
            "ballState" === CC ? (kC = null !== (zC = FC.eId) && void 0 !== zC ? zC : null, kC || iC()) : "frozen" === CC ? yC = FC.frozen : "pitchInfo" === CC && (GC = FC.goalZRed, vC = FC.goalZBlue, pC = Math.abs(vC - GC) / 2)
          },
          tn: CC => {
            JC(CC)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);