export const id = 21;
export const ids = [21];
export const modules = {
  66628: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => mD
    });
    const cD = .4,
      mD = function(DD, ED, aD, mD) {
        let kD, {
            localPlayerId: TD
          } = mD,
          vD = !1,
          nD = null,
          sD = null,
          ID = null,
          uD = 1,
          yD = null,
          SD = 0,
          CD = 0;

        function FD() {
          if (yD) {
            const DD = yD;
            DD.fade(DD.getVolume(), 0, 500), setTimeout((() => {
              DD.stop()
            }), 500), yD = null
          }
          CD = 0
        }

        function jD(DD) {
          var ED;
          if (!nD || vD || null === sD) return void(yD && FD());
          const aD = Date.now();
          if (!yD || aD - SD > 54e3) {
            if (yD) {
              const DD = yD;
              DD.fade(DD.getVolume(), 0, 2e3), setTimeout((() => {
                DD.stop()
              }), 2e3)
            }
            yD = kD.playSound(TD, "crowdAmbience", cD, 1), SD = aD, CD = cD
          }
          const mD = function() {
              if (null === sD || null === ID || !nD) return 0;
              const DD = kD.getPositionView(nD);
              if (!DD) return 0;
              const ED = Math.abs(DD[2] - sD),
                aD = Math.abs(DD[2] - ID),
                cD = Math.min(ED, aD);
              return Math.max(0, 1 - cD / uD)
            }(),
            jD = DD / 1e3;
          CD += (cD + .6 * mD - CD) * Math.min(1, 2 * jD), null === (ED = yD) || void 0 === ED || ED.setRelativeVolume(CD)
        }
        return {
          onCreate: DD => {
            kD = DD
          },
          onReceivedMessageFromServer: (DD, ED) => {
            var aD;
            "ballState" === DD ? (nD = null !== (aD = ED.eId) && void 0 !== aD ? aD : null, nD || FD()) : "frozen" === DD ? vD = ED.frozen : "pitchInfo" === DD && (sD = ED.goalZRed, ID = ED.goalZBlue, uD = Math.abs(ID - sD) / 2)
          },
          My: DD => {
            jD(DD)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);