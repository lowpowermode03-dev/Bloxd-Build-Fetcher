export const id = 21;
export const ids = [21];
export const modules = {
  65734: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Ri
    });
    const ei = .4,
      Ri = function(ii, ui, Ui, Ri) {
        let Wi, {
            localPlayerId: mi
          } = Ri,
          li = !1,
          Gi = null,
          Ii = null,
          vi = null,
          Si = 1,
          Pi = null,
          Di = 0,
          Zi = 0;

        function Xi() {
          if (Pi) {
            const ii = Pi;
            ii.fade(ii.getVolume(), 0, 500), setTimeout((() => {
              ii.stop()
            }), 500), Pi = null
          }
          Zi = 0
        }

        function Qi(ii) {
          var ui;
          if (!Gi || li || null === Ii) return void(Pi && Xi());
          const Ui = Date.now();
          if (!Pi || Ui - Di > 54e3) {
            if (Pi) {
              const ii = Pi;
              ii.fade(ii.getVolume(), 0, 2e3), setTimeout((() => {
                ii.stop()
              }), 2e3)
            }
            Pi = Wi.playSound(mi, "crowdAmbience", ei, 1), Di = Ui, Zi = ei
          }
          const Ri = function() {
              if (null === Ii || null === vi || !Gi) return 0;
              const ii = Wi.getPositionView(Gi);
              if (!ii) return 0;
              const ui = Math.abs(ii[2] - Ii),
                Ui = Math.abs(ii[2] - vi),
                ei = Math.min(ui, Ui);
              return Math.max(0, 1 - ei / Si)
            }(),
            Qi = ii / 1e3;
          Zi += (ei + .6 * Ri - Zi) * Math.min(1, 2 * Qi), null === (ui = Pi) || void 0 === ui || ui.setRelativeVolume(Zi)
        }
        return {
          onCreate: ii => {
            Wi = ii
          },
          onReceivedMessageFromServer: (ii, ui) => {
            var Ui;
            "ballState" === ii ? (Gi = null !== (Ui = ui.eId) && void 0 !== Ui ? Ui : null, Gi || Xi()) : "frozen" === ii ? li = ui.frozen : "pitchInfo" === ii && (Ii = ui.goalZRed, vi = ui.goalZBlue, Si = Math.abs(vi - Ii) / 2)
          },
          xS: ii => {
            Qi(ii)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);