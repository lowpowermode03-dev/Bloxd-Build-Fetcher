export const id = 18;
export const ids = [18];
export const modules = {
  66001: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Kw
    });
    const sw = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Kw = function(ww, dw, xw) {
        let Kw;
        return {
          onCreate: ww => {
            Kw = ww
          },
          onPlayerAltAction: (ww, dw, xw, ow, vw, Ow) => {
            sw.some((ww => ww[0] === dw && ww[2] === ow)) && Kw.openShop(ww, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);