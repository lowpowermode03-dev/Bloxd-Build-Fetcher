export const id = 223;
export const ids = [223];
export const modules = {
  11510: (CC, FC, zC) => {
    function IC(CC, FC, zC) {
      let {
        width: IC,
        height: wC
      } = FC, cC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const gC = document.createElement("iframe");
      gC.style.cssText = `display:block;width:${IC}px;height:${wC}px;border:0`, zC(gC);
      let yC = document.createElement("div");
      yC.append(gC);
      for (let kC = 0; kC < cC; kC++) {
        const CC = document.createElement("div");
        CC.append(yC), yC = CC
      }
      CC.replaceChildren(yC)
    }
    zC.d(FC, {
      EmptyBannerSdkAdaptor: () => gC,
      UnusedBannerSdkAdaptor: () => yC
    });
    var wC = zC(2444),
      cC = zC(1814);
    class gC extends cC.b {
      constructor(CC) {
        super(), this.wrapperDepth = CC, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(CC) {
        var FC;
        const zC = document.getElementById(CC.divId);
        if (null === zC) return void console.warn(`AD ${CC.divId}: no slot for the empty box`);
        this.slots.set(CC, zC);
        IC(zC, null !== (FC = "responsive" === CC.dims ? (0, wC.m)(CC.width, CC.height) : null) && void 0 !== FC ? FC : CC, (CC => {
          CC.title = "Empty ad place", CC.tabIndex = -1, CC.style.pointerEvents = "none", CC.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(CC) {
        var FC;
        null === (FC = this.slots.get(CC)) || void 0 === FC || FC.replaceChildren()
      }
    }
    class yC extends cC.b {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);