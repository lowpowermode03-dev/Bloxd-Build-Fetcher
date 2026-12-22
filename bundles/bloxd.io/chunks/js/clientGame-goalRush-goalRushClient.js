export const id = 21;
export const ids = [21];
export const modules = {
  65838: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => XI
    });
    const AI = .4,
      XI = function(II, LI, eI, XI) {
        let aI, {
            localPlayerId: KI
          } = XI,
          SI = !1,
          fI = null,
          GI = null,
          uI = null,
          yI = 1,
          TI = null,
          HI = 0,
          vI = 0;

        function cI() {
          if (TI) {
            const II = TI;
            II.fade(II.getVolume(), 0, 500), setTimeout((() => {
              II.stop()
            }), 500), TI = null
          }
          vI = 0
        }

        function JI(II) {
          var LI;
          if (!fI || SI || null === GI) return void(TI && cI());
          const eI = Date.now();
          if (!TI || eI - HI > 54e3) {
            if (TI) {
              const II = TI;
              II.fade(II.getVolume(), 0, 2e3), setTimeout((() => {
                II.stop()
              }), 2e3)
            }
            TI = aI.playSound(KI, "crowdAmbience", AI, 1), HI = eI, vI = AI
          }
          const XI = function() {
              if (null === GI || null === uI || !fI) return 0;
              const II = aI.getPositionView(fI);
              if (!II) return 0;
              const LI = Math.abs(II[2] - GI),
                eI = Math.abs(II[2] - uI),
                AI = Math.min(LI, eI);
              return Math.max(0, 1 - AI / yI)
            }(),
            JI = II / 1e3;
          vI += (AI + .6 * XI - vI) * Math.min(1, 2 * JI), null === (LI = TI) || void 0 === LI || LI.setRelativeVolume(vI)
        }
        return {
          onCreate: II => {
            aI = II
          },
          onReceivedMessageFromServer: (II, LI) => {
            var eI;
            "ballState" === II ? (fI = null !== (eI = LI.eId) && void 0 !== eI ? eI : null, fI || cI()) : "frozen" === II ? SI = LI.frozen : "pitchInfo" === II && (GI = LI.goalZRed, uI = LI.goalZBlue, yI = Math.abs(uI - GI) / 2)
          },
          gy: II => {
            JI(II)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);