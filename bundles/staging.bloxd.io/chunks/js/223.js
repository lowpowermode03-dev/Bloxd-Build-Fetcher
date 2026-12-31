export const id = 223;
export const ids = [223];
export const modules = {
  11391: (UU, pU, aU) => {
    function EU(UU, pU, aU) {
      let {
        width: EU,
        height: cU
      } = pU, XU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const dU = document.createElement("iframe");
      dU.style.cssText = `display:block;width:${EU}px;height:${cU}px;border:0`, aU(dU);
      let HU = document.createElement("div");
      HU.append(dU);
      for (let sU = 0; sU < XU; sU++) {
        const UU = document.createElement("div");
        UU.append(HU), HU = UU
      }
      UU.replaceChildren(HU)
    }
    aU.d(pU, {
      EmptyBannerSdkAdaptor: () => dU,
      UnusedBannerSdkAdaptor: () => HU
    });
    var cU = aU(2452),
      XU = aU(1840);
    class dU extends XU.e {
      constructor(UU) {
        super(), this.wrapperDepth = UU, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(UU) {
        var pU;
        const aU = document.getElementById(UU.divId);
        if (null === aU) return void console.warn(`AD ${UU.divId}: no slot for the empty box`);
        this.slots.set(UU, aU);
        EU(aU, null !== (pU = "responsive" === UU.dims ? (0, cU.m)(UU.width, UU.height) : null) && void 0 !== pU ? pU : UU, (UU => {
          UU.title = "Empty ad place", UU.tabIndex = -1, UU.style.pointerEvents = "none", UU.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(UU) {
        var pU;
        null === (pU = this.slots.get(UU)) || void 0 === pU || pU.replaceChildren()
      }
    }
    class HU extends XU.e {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);