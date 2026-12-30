export const id = 21;
export const ids = [21];
export const modules = {
  66462: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => xm
    });
    const dm = .4,
      xm = function(mm, Hm, Um, xm) {
        let Am, {
            localPlayerId: Dm
          } = xm,
          Bm = !1,
          Pm = null,
          Lm = null,
          Fm = null,
          hm = 1,
          bm = null,
          am = 0,
          km = 0;

        function Rm() {
          if (bm) {
            const mm = bm;
            mm.fade(mm.getVolume(), 0, 500), setTimeout((() => {
              mm.stop()
            }), 500), bm = null
          }
          km = 0
        }

        function lm(mm) {
          var Hm;
          if (!Pm || Bm || null === Lm) return void(bm && Rm());
          const Um = Date.now();
          if (!bm || Um - am > 54e3) {
            if (bm) {
              const mm = bm;
              mm.fade(mm.getVolume(), 0, 2e3), setTimeout((() => {
                mm.stop()
              }), 2e3)
            }
            bm = Am.playSound(Dm, "crowdAmbience", dm, 1), am = Um, km = dm
          }
          const xm = function() {
              if (null === Lm || null === Fm || !Pm) return 0;
              const mm = Am.getPositionView(Pm);
              if (!mm) return 0;
              const Hm = Math.abs(mm[2] - Lm),
                Um = Math.abs(mm[2] - Fm),
                dm = Math.min(Hm, Um);
              return Math.max(0, 1 - dm / hm)
            }(),
            lm = mm / 1e3;
          km += (dm + .6 * xm - km) * Math.min(1, 2 * lm), null === (Hm = bm) || void 0 === Hm || Hm.setRelativeVolume(km)
        }
        return {
          onCreate: mm => {
            Am = mm
          },
          onReceivedMessageFromServer: (mm, Hm) => {
            var Um;
            "ballState" === mm ? (Pm = null !== (Um = Hm.eId) && void 0 !== Um ? Um : null, Pm || Rm()) : "frozen" === mm ? Bm = Hm.frozen : "pitchInfo" === mm && (Lm = Hm.goalZRed, Fm = Hm.goalZBlue, hm = Math.abs(Fm - Lm) / 2)
          },
          Rb: mm => {
            lm(mm)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);