export const id = 21;
export const ids = [21];
export const modules = {
  66043: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Kw
    });
    const sw = .4,
      Kw = function(ww, dw, xw, Kw) {
        let ow, {
            localPlayerId: vw
          } = Kw,
          Ow = !1,
          Ww = null,
          Sw = null,
          Cw = null,
          Hw = 1,
          bw = null,
          mw = 0,
          Dw = 0;

        function Yw() {
          if (bw) {
            const ww = bw;
            ww.fade(ww.getVolume(), 0, 500), setTimeout((() => {
              ww.stop()
            }), 500), bw = null
          }
          Dw = 0
        }

        function tw(ww) {
          var dw;
          if (!Ww || Ow || null === Sw) return void(bw && Yw());
          const xw = Date.now();
          if (!bw || xw - mw > 54e3) {
            if (bw) {
              const ww = bw;
              ww.fade(ww.getVolume(), 0, 2e3), setTimeout((() => {
                ww.stop()
              }), 2e3)
            }
            bw = ow.playSound(vw, "crowdAmbience", sw, 1), mw = xw, Dw = sw
          }
          const Kw = function() {
              if (null === Sw || null === Cw || !Ww) return 0;
              const ww = ow.getPositionView(Ww);
              if (!ww) return 0;
              const dw = Math.abs(ww[2] - Sw),
                xw = Math.abs(ww[2] - Cw),
                sw = Math.min(dw, xw);
              return Math.max(0, 1 - sw / Hw)
            }(),
            tw = ww / 1e3;
          Dw += (sw + .6 * Kw - Dw) * Math.min(1, 2 * tw), null === (dw = bw) || void 0 === dw || dw.setRelativeVolume(Dw)
        }
        return {
          onCreate: ww => {
            ow = ww
          },
          onReceivedMessageFromServer: (ww, dw) => {
            var xw;
            "ballState" === ww ? (Ww = null !== (xw = dw.eId) && void 0 !== xw ? xw : null, Ww || Yw()) : "frozen" === ww ? Ow = dw.frozen : "pitchInfo" === ww && (Sw = dw.goalZRed, Cw = dw.goalZBlue, Hw = Math.abs(Cw - Sw) / 2)
          },
          rb: ww => {
            tw(ww)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);