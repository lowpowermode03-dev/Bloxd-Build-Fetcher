export const id = 21;
export const ids = [21];
export const modules = {
  66429: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Vh
    });
    const xh = .4,
      Vh = function(hh, bh, Bh, Vh) {
        let kh, {
            localPlayerId: Oh
          } = Vh,
          vh = !1,
          Zh = null,
          Rh = null,
          nh = null,
          oh = 1,
          Wh = null,
          Th = 0,
          Hh = 0;

        function th() {
          if (Wh) {
            const hh = Wh;
            hh.fade(hh.getVolume(), 0, 500), setTimeout((() => {
              hh.stop()
            }), 500), Wh = null
          }
          Hh = 0
        }

        function fh(hh) {
          var bh;
          if (!Zh || vh || null === Rh) return void(Wh && th());
          const Bh = Date.now();
          if (!Wh || Bh - Th > 54e3) {
            if (Wh) {
              const hh = Wh;
              hh.fade(hh.getVolume(), 0, 2e3), setTimeout((() => {
                hh.stop()
              }), 2e3)
            }
            Wh = kh.playSound(Oh, "crowdAmbience", xh, 1), Th = Bh, Hh = xh
          }
          const Vh = function() {
              if (null === Rh || null === nh || !Zh) return 0;
              const hh = kh.getPositionView(Zh);
              if (!hh) return 0;
              const bh = Math.abs(hh[2] - Rh),
                Bh = Math.abs(hh[2] - nh),
                xh = Math.min(bh, Bh);
              return Math.max(0, 1 - xh / oh)
            }(),
            fh = hh / 1e3;
          Hh += (xh + .6 * Vh - Hh) * Math.min(1, 2 * fh), null === (bh = Wh) || void 0 === bh || bh.setRelativeVolume(Hh)
        }
        return {
          onCreate: hh => {
            kh = hh
          },
          onReceivedMessageFromServer: (hh, bh) => {
            var Bh;
            "ballState" === hh ? (Zh = null !== (Bh = bh.eId) && void 0 !== Bh ? Bh : null, Zh || th()) : "frozen" === hh ? vh = bh.frozen : "pitchInfo" === hh && (Rh = bh.goalZRed, nh = bh.goalZBlue, oh = Math.abs(nh - Rh) / 2)
          },
          pW: hh => {
            fh(hh)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);