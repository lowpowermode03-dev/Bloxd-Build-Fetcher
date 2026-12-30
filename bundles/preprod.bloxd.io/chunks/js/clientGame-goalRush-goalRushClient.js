export const id = 21;
export const ids = [21];
export const modules = {
  66207: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Xm
    });
    const am = .4,
      Xm = function(mm, xm, Qm, Xm) {
        let Om, {
            localPlayerId: nm
          } = Xm,
          gm = !1,
          Ym = null,
          cm = null,
          Km = null,
          ym = 1,
          em = null,
          Fm = 0,
          bm = 0;

        function Vm() {
          if (em) {
            const mm = em;
            mm.fade(mm.getVolume(), 0, 500), setTimeout((() => {
              mm.stop()
            }), 500), em = null
          }
          bm = 0
        }

        function Dm(mm) {
          var xm;
          if (!Ym || gm || null === cm) return void(em && Vm());
          const Qm = Date.now();
          if (!em || Qm - Fm > 54e3) {
            if (em) {
              const mm = em;
              mm.fade(mm.getVolume(), 0, 2e3), setTimeout((() => {
                mm.stop()
              }), 2e3)
            }
            em = Om.playSound(nm, "crowdAmbience", am, 1), Fm = Qm, bm = am
          }
          const Xm = function() {
              if (null === cm || null === Km || !Ym) return 0;
              const mm = Om.getPositionView(Ym);
              if (!mm) return 0;
              const xm = Math.abs(mm[2] - cm),
                Qm = Math.abs(mm[2] - Km),
                am = Math.min(xm, Qm);
              return Math.max(0, 1 - am / ym)
            }(),
            Dm = mm / 1e3;
          bm += (am + .6 * Xm - bm) * Math.min(1, 2 * Dm), null === (xm = em) || void 0 === xm || xm.setRelativeVolume(bm)
        }
        return {
          onCreate: mm => {
            Om = mm
          },
          onReceivedMessageFromServer: (mm, xm) => {
            var Qm;
            "ballState" === mm ? (Ym = null !== (Qm = xm.eId) && void 0 !== Qm ? Qm : null, Ym || Vm()) : "frozen" === mm ? gm = xm.frozen : "pitchInfo" === mm && (cm = xm.goalZRed, Km = xm.goalZBlue, ym = Math.abs(Km - cm) / 2)
          },
          Py: mm => {
            Dm(mm)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);