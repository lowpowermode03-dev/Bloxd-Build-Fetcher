export const id = 221;
export const ids = [221];
export const modules = {
  11226: (mm, xm, Qm) => {
    Qm.d(xm, {
      EmptyBannerSdkAdaptor: () => Om,
      UnusedBannerSdkAdaptor: () => nm
    });
    var am = Qm(2389),
      Xm = Qm(1741);
    class Om extends Xm.e {
      constructor(mm) {
        super(), this.wrapperDepth = mm, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(mm) {
        var xm;
        const Qm = document.getElementById(mm.divId);
        if (null === Qm) return void console.warn(`AD ${mm.divId}: no slot for the empty box`);
        this.slots.set(mm, Qm);
        ! function(mm, xm, Qm) {
          let {
            width: am,
            height: Xm
          } = xm, Om = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const nm = document.createElement("iframe");
          nm.style.cssText = `display:block;width:${am}px;height:${Xm}px;border:0`, Qm(nm);
          let gm = document.createElement("div");
          gm.append(nm);
          for (let Ym = 0; Ym < Om; Ym++) {
            const mm = document.createElement("div");
            mm.append(gm), gm = mm
          }
          mm.replaceChildren(gm)
        }(Qm, null !== (xm = "responsive" === mm.dims ? (0, am.h)(mm.width, mm.height) : null) && void 0 !== xm ? xm : mm, (mm => {
          mm.title = "Empty ad place", mm.tabIndex = -1, mm.style.pointerEvents = "none", mm.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(mm) {
        var xm;
        null === (xm = this.slots.get(mm)) || void 0 === xm || xm.replaceChildren()
      }
    }
    class nm extends Xm.e {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);