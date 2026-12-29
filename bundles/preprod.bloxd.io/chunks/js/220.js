export const id = 220;
export const ids = [220];
export const modules = {
  11049: (hh, bh, Bh) => {
    Bh.d(bh, {
      EmptyBannerSdkAdaptor: () => kh,
      UnusedBannerSdkAdaptor: () => Oh
    });
    var xh = Bh(2351),
      Vh = Bh(1746);
    class kh extends Vh.d {
      constructor(hh) {
        super(), this.wrapperDepth = hh, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(hh) {
        var bh;
        const Bh = document.getElementById(hh.divId);
        if (null === Bh) return void console.warn(`AD ${hh.divId}: no slot for the empty box`);
        this.slots.set(hh, Bh);
        ! function(hh, bh, Bh) {
          let {
            width: xh,
            height: Vh
          } = bh, kh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const Oh = document.createElement("iframe");
          Oh.style.cssText = `display:block;width:${xh}px;height:${Vh}px;border:0`, Bh(Oh);
          let vh = document.createElement("div");
          vh.append(Oh);
          for (let Zh = 0; Zh < kh; Zh++) {
            const hh = document.createElement("div");
            hh.append(vh), vh = hh
          }
          hh.replaceChildren(vh)
        }(Bh, null !== (bh = "responsive" === hh.dims ? (0, xh.o)(hh.width, hh.height) : null) && void 0 !== bh ? bh : hh, (hh => {
          hh.title = "Empty ad place", hh.tabIndex = -1, hh.style.pointerEvents = "none", hh.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(hh) {
        var bh;
        null === (bh = this.slots.get(hh)) || void 0 === bh || bh.replaceChildren()
      }
    }
    class Oh extends Vh.d {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);