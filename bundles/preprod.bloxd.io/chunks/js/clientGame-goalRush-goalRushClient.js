export const id = 21;
export const ids = [21];
export const modules = {
  64857: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => OE
    });
    const uE = .4,
      OE = function(EE, mE, XE, OE) {
        let pE, {
            localPlayerId: lE
          } = OE,
          UE = !1,
          DE = null,
          qE = null,
          CE = null,
          IE = 1,
          cE = null,
          LE = 0,
          ME = 0;

        function eE() {
          if (cE) {
            const EE = cE;
            EE.fade(EE.getVolume(), 0, 500), setTimeout((() => {
              EE.stop()
            }), 500), cE = null
          }
          ME = 0
        }

        function AE(EE) {
          var mE;
          if (!DE || UE || null === qE) return void(cE && eE());
          const XE = Date.now();
          if (!cE || XE - LE > 54e3) {
            if (cE) {
              const EE = cE;
              EE.fade(EE.getVolume(), 0, 2e3), setTimeout((() => {
                EE.stop()
              }), 2e3)
            }
            cE = pE.playSound(lE, "crowdAmbience", uE, 1), LE = XE, ME = uE
          }
          const OE = function() {
              if (null === qE || null === CE || !DE) return 0;
              const EE = pE.getPositionView(DE);
              if (!EE) return 0;
              const mE = Math.abs(EE[2] - qE),
                XE = Math.abs(EE[2] - CE),
                uE = Math.min(mE, XE);
              return Math.max(0, 1 - uE / IE)
            }(),
            AE = EE / 1e3;
          ME += (uE + .6 * OE - ME) * Math.min(1, 2 * AE), null === (mE = cE) || void 0 === mE || mE.setRelativeVolume(ME)
        }
        return {
          onCreate: EE => {
            pE = EE
          },
          onReceivedMessageFromServer: (EE, mE) => {
            var XE;
            "ballState" === EE ? (DE = null !== (XE = mE.eId) && void 0 !== XE ? XE : null, DE || eE()) : "frozen" === EE ? UE = mE.frozen : "pitchInfo" === EE && (qE = mE.goalZRed, CE = mE.goalZBlue, IE = Math.abs(CE - qE) / 2)
          },
          KI: EE => {
            AE(EE)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);