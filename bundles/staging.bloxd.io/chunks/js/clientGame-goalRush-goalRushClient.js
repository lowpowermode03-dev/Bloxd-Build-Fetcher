export const id = 21;
export const ids = [21];
export const modules = {
  65637: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => iV
    });
    const kV = .4,
      iV = function(VV, GV, FV, iV) {
        let lV, {
            localPlayerId: fV
          } = iV,
          KV = !1,
          yV = null,
          IV = null,
          dV = null,
          XV = 1,
          MV = null,
          LV = 0,
          jV = 0;

        function RV() {
          if (MV) {
            const VV = MV;
            VV.fade(VV.getVolume(), 0, 500), setTimeout((() => {
              VV.stop()
            }), 500), MV = null
          }
          jV = 0
        }

        function eV(VV) {
          var GV;
          if (!yV || KV || null === IV) return void(MV && RV());
          const FV = Date.now();
          if (!MV || FV - LV > 54e3) {
            if (MV) {
              const VV = MV;
              VV.fade(VV.getVolume(), 0, 2e3), setTimeout((() => {
                VV.stop()
              }), 2e3)
            }
            MV = lV.playSound(fV, "crowdAmbience", kV, 1), LV = FV, jV = kV
          }
          const iV = function() {
              if (null === IV || null === dV || !yV) return 0;
              const VV = lV.getPositionView(yV);
              if (!VV) return 0;
              const GV = Math.abs(VV[2] - IV),
                FV = Math.abs(VV[2] - dV),
                kV = Math.min(GV, FV);
              return Math.max(0, 1 - kV / XV)
            }(),
            eV = VV / 1e3;
          jV += (kV + .6 * iV - jV) * Math.min(1, 2 * eV), null === (GV = MV) || void 0 === GV || GV.setRelativeVolume(jV)
        }
        return {
          onCreate: VV => {
            lV = VV
          },
          onReceivedMessageFromServer: (VV, GV) => {
            var FV;
            "ballState" === VV ? (yV = null !== (FV = GV.eId) && void 0 !== FV ? FV : null, yV || RV()) : "frozen" === VV ? KV = GV.frozen : "pitchInfo" === VV && (IV = GV.goalZRed, dV = GV.goalZBlue, XV = Math.abs(dV - IV) / 2)
          },
          PX: VV => {
            eV(VV)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);