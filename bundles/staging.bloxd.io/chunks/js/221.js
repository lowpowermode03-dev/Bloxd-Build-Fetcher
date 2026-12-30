export const id = 221;
export const ids = [221];
export const modules = {
  11247: (DD, ED, aD) => {
    aD.d(ED, {
      EmptyBannerSdkAdaptor: () => kD,
      UnusedBannerSdkAdaptor: () => TD
    });
    var cD = aD(2453),
      mD = aD(1809);
    class kD extends mD.b {
      constructor(DD) {
        super(), this.wrapperDepth = DD, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(DD) {
        var ED;
        const aD = document.getElementById(DD.divId);
        if (null === aD) return void console.warn(`AD ${DD.divId}: no slot for the empty box`);
        this.slots.set(DD, aD);
        ! function(DD, ED, aD) {
          let {
            width: cD,
            height: mD
          } = ED, kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const TD = document.createElement("iframe");
          TD.style.cssText = `display:block;width:${cD}px;height:${mD}px;border:0`, aD(TD);
          let vD = document.createElement("div");
          vD.append(TD);
          for (let nD = 0; nD < kD; nD++) {
            const DD = document.createElement("div");
            DD.append(vD), vD = DD
          }
          DD.replaceChildren(vD)
        }(aD, null !== (ED = "responsive" === DD.dims ? (0, cD.l)(DD.width, DD.height) : null) && void 0 !== ED ? ED : DD, (DD => {
          DD.title = "Empty ad place", DD.tabIndex = -1, DD.style.pointerEvents = "none", DD.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(DD) {
        var ED;
        null === (ED = this.slots.get(DD)) || void 0 === ED || ED.replaceChildren()
      }
    }
    class TD extends mD.b {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);