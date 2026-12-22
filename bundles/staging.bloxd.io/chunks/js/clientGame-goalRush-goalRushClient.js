export const id = 21;
export const ids = [21];
export const modules = {
  65700: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => VF
    });
    const EF = .4,
      VF = function(FF, LF, yF, VF) {
        let UF, {
            localPlayerId: ZF
          } = VF,
          pF = !1,
          uF = null,
          HF = null,
          NF = null,
          rF = 1,
          AF = null,
          CF = 0,
          JF = 0;

        function GF() {
          if (AF) {
            const FF = AF;
            FF.fade(FF.getVolume(), 0, 500), setTimeout((() => {
              FF.stop()
            }), 500), AF = null
          }
          JF = 0
        }

        function eF(FF) {
          var LF;
          if (!uF || pF || null === HF) return void(AF && GF());
          const yF = Date.now();
          if (!AF || yF - CF > 54e3) {
            if (AF) {
              const FF = AF;
              FF.fade(FF.getVolume(), 0, 2e3), setTimeout((() => {
                FF.stop()
              }), 2e3)
            }
            AF = UF.playSound(ZF, "crowdAmbience", EF, 1), CF = yF, JF = EF
          }
          const VF = function() {
              if (null === HF || null === NF || !uF) return 0;
              const FF = UF.getPositionView(uF);
              if (!FF) return 0;
              const LF = Math.abs(FF[2] - HF),
                yF = Math.abs(FF[2] - NF),
                EF = Math.min(LF, yF);
              return Math.max(0, 1 - EF / rF)
            }(),
            eF = FF / 1e3;
          JF += (EF + .6 * VF - JF) * Math.min(1, 2 * eF), null === (LF = AF) || void 0 === LF || LF.setRelativeVolume(JF)
        }
        return {
          onCreate: FF => {
            UF = FF
          },
          onReceivedMessageFromServer: (FF, LF) => {
            var yF;
            "ballState" === FF ? (uF = null !== (yF = LF.eId) && void 0 !== yF ? yF : null, uF || GF()) : "frozen" === FF ? pF = LF.frozen : "pitchInfo" === FF && (HF = LF.goalZRed, NF = LF.goalZBlue, rF = Math.abs(NF - HF) / 2)
          },
          Kr: FF => {
            eF(FF)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);