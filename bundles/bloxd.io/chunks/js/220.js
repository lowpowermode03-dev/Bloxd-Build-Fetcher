export const id = 220;
export const ids = [220];
export const modules = {
  11348: (KK, wK, iK) => {
    iK.d(wK, {
      EmptyBannerSdkAdaptor: () => AK,
      UnusedBannerSdkAdaptor: () => XK
    });
    var pK = iK(2462),
      aK = iK(1785);
    class AK extends aK.c {
      constructor(KK) {
        super(), this.wrapperDepth = KK, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(KK) {
        var wK;
        const iK = document.getElementById(KK.divId);
        if (null === iK) return void console.warn(`AD ${KK.divId}: no slot for the empty box`);
        this.slots.set(KK, iK);
        ! function(KK, wK, iK) {
          let {
            width: pK,
            height: aK
          } = wK, AK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const XK = document.createElement("iframe");
          XK.style.cssText = `display:block;width:${pK}px;height:${aK}px;border:0`, iK(XK);
          let VK = document.createElement("div");
          VK.append(XK);
          for (let rK = 0; rK < AK; rK++) {
            const KK = document.createElement("div");
            KK.append(VK), VK = KK
          }
          KK.replaceChildren(VK)
        }(iK, null !== (wK = "responsive" === KK.dims ? (0, pK.l)(KK.width, KK.height) : null) && void 0 !== wK ? wK : KK, (KK => {
          KK.title = "Empty ad place", KK.tabIndex = -1, KK.style.pointerEvents = "none", KK.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(KK) {
        var wK;
        null === (wK = this.slots.get(KK)) || void 0 === wK || wK.replaceChildren()
      }
    }
    class XK extends aK.c {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);