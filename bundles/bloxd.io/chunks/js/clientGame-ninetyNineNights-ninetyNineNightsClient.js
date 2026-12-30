export const id = 26;
export const ids = [26];
export const modules = {
  66142: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Kw
    });
    var sw = xw(1417);
    const Kw = function(ww, dw, xw) {
      let Kw;
      return {
        onCreate: ww => {
          Kw = ww
        },
        onPlayerClick: (ww, dw, xw, ow, vw, Ow) => {
          dw || "Workbench" !== Kw.getMetaInfo(Ow).rootName || sw.f.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);