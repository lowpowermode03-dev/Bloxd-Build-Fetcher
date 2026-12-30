export const id = 313;
export const ids = [313];
export const modules = {
  42146: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      rasterNametag: () => vw
    });
    var sw = xw(42149),
      Kw = xw(42158),
      ow = xw(42249);
    async function vw(ww) {
      var dw;
      await ow.j.load();
      const xw = {
          name: ww.name,
          info: null,
          colour: null !== (dw = ww.nameColour) && void 0 !== dw ? dw : "default",
          ranks: ww.ranks,
          effects: [],
          health: null,
          OW: null,
          hideNameSeed: null,
          player: !ww.isYou && void 0 === ww.relation
        },
        vw = document.createElement("canvas");
      vw.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ow, Ww] = (0, Kw.b)((0, Kw.f)(sw.e.Nametag, xw), vw, !0);
      return 0 === Ow || 0 === Ww ? null : {
        src: vw.toDataURL("image/png"),
        width: Ow,
        height: Ww
      }
    }
  },
  42165: (ww, dw, xw) => {
    function sw(ww, dw, xw) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ww, dw).getContext("2d", xw);
      const sw = document.createElement("canvas");
      return sw.width = ww, sw.height = dw, sw.getContext("2d", xw)
    }

    function Kw(ww, dw) {
      return ww.getContext("2d", dw)
    }
    xw.d(dw, {
      d: () => Kw,
      h: () => sw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);