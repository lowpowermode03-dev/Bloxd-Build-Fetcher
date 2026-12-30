export const id = 220;
export const ids = [220];
export const modules = {
  11228: (mm, Hm, Um) => {
    Um.d(Hm, {
      EmptyBannerSdkAdaptor: () => Am,
      UnusedBannerSdkAdaptor: () => Dm
    });
    var dm = Um(2420),
      xm = Um(1754);
    class Am extends xm.c {
      constructor(mm) {
        super(), this.wrapperDepth = mm, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(mm) {
        var Hm;
        const Um = document.getElementById(mm.divId);
        if (null === Um) return void console.warn(`AD ${mm.divId}: no slot for the empty box`);
        this.slots.set(mm, Um);
        ! function(mm, Hm, Um) {
          let {
            width: dm,
            height: xm
          } = Hm, Am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const Dm = document.createElement("iframe");
          Dm.style.cssText = `display:block;width:${dm}px;height:${xm}px;border:0`, Um(Dm);
          let Bm = document.createElement("div");
          Bm.append(Dm);
          for (let Pm = 0; Pm < Am; Pm++) {
            const mm = document.createElement("div");
            mm.append(Bm), Bm = mm
          }
          mm.replaceChildren(Bm)
        }(Um, null !== (Hm = "responsive" === mm.dims ? (0, dm.j)(mm.width, mm.height) : null) && void 0 !== Hm ? Hm : mm, (mm => {
          mm.title = "Empty ad place", mm.tabIndex = -1, mm.style.pointerEvents = "none", mm.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(mm) {
        var Hm;
        null === (Hm = this.slots.get(mm)) || void 0 === Hm || Hm.replaceChildren()
      }
    }
    class Dm extends xm.c {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);