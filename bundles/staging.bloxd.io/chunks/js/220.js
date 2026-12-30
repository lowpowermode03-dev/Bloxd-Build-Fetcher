export const id = 220;
export const ids = [220];
export const modules = {
  11122: (ww, dw, xw) => {
    xw.d(dw, {
      EmptyBannerSdkAdaptor: () => ow,
      UnusedBannerSdkAdaptor: () => vw
    });
    var sw = xw(2560),
      Kw = xw(1842);
    class ow extends Kw.b {
      constructor(ww) {
        super(), this.wrapperDepth = ww, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(ww) {
        var dw;
        const xw = document.getElementById(ww.divId);
        if (null === xw) return void console.warn(`AD ${ww.divId}: no slot for the empty box`);
        this.slots.set(ww, xw);
        ! function(ww, dw, xw) {
          let {
            width: sw,
            height: Kw
          } = dw, ow = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const vw = document.createElement("iframe");
          vw.style.cssText = `display:block;width:${sw}px;height:${Kw}px;border:0`, xw(vw);
          let Ow = document.createElement("div");
          Ow.append(vw);
          for (let Ww = 0; Ww < ow; Ww++) {
            const ww = document.createElement("div");
            ww.append(Ow), Ow = ww
          }
          ww.replaceChildren(Ow)
        }(xw, null !== (dw = "responsive" === ww.dims ? (0, sw.m)(ww.width, ww.height) : null) && void 0 !== dw ? dw : ww, (ww => {
          ww.title = "Empty ad place", ww.tabIndex = -1, ww.style.pointerEvents = "none", ww.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(ww) {
        var dw;
        null === (dw = this.slots.get(ww)) || void 0 === dw || dw.replaceChildren()
      }
    }
    class vw extends Kw.b {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);