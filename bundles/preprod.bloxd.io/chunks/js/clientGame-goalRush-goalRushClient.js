export const id = 21;
export const ids = [21];
export const modules = {
  67075: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => cU
    });
    const EU = .4,
      cU = function(UU, pU, aU, cU) {
        let XU, {
            localPlayerId: dU
          } = cU,
          HU = !1,
          sU = null,
          hU = null,
          DU = null,
          vU = 1,
          AU = null,
          nU = 0,
          MU = 0;

        function KU() {
          if (AU) {
            const UU = AU;
            UU.fade(UU.getVolume(), 0, 500), setTimeout((() => {
              UU.stop()
            }), 500), AU = null
          }
          MU = 0
        }

        function VU() {
          if (null === hU || null === DU || !sU) return 0;
          const UU = XU.getPositionView(sU);
          if (!UU) return 0;
          const pU = Math.abs(UU[2] - hU),
            aU = Math.abs(UU[2] - DU),
            EU = Math.min(pU, aU);
          return Math.max(0, 1 - EU / vU)
        }

        function bU(UU) {
          var pU;
          if (!sU || HU || null === hU) return void(AU && KU());
          const aU = Date.now();
          if (!AU || aU - nU > 54e3) {
            if (AU) {
              const UU = AU;
              UU.fade(UU.getVolume(), 0, 2e3), setTimeout((() => {
                UU.stop()
              }), 2e3)
            }
            AU = XU.playSound(dU, "crowdAmbience", EU, 1), nU = aU, MU = EU
          }
          const cU = VU(),
            DU = UU / 1e3;
          MU += (EU + .6 * cU - MU) * Math.min(1, 2 * DU), null === (pU = AU) || void 0 === pU || pU.setRelativeVolume(MU)
        }
        return {
          onCreate: UU => {
            XU = UU
          },
          onReceivedMessageFromServer: (UU, pU) => {
            var aU;
            "ballState" === UU ? (sU = null !== (aU = pU.eId) && void 0 !== aU ? aU : null, sU || KU()) : "frozen" === UU ? HU = pU.frozen : "pitchInfo" === UU && (hU = pU.goalZRed, DU = pU.goalZBlue, vU = Math.abs(DU - hU) / 2)
          },
          rA: UU => {
            bU(UU)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);