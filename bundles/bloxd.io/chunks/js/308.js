export const id = 308;
export const ids = [308];
export const modules = {
  41675: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      rasterNametag: () => gt
    });
    var kt = Bt(41681),
      St = Bt(41685),
      Nt = Bt(41770);
    async function gt(tt) {
      var rt;
      await Nt.l.load();
      const Bt = {
          name: tt.name,
          info: null,
          colour: null !== (rt = tt.nameColour) && void 0 !== rt ? rt : "default",
          ranks: tt.ranks,
          effects: [],
          health: null,
          ud: null,
          hideNameSeed: null,
          player: !tt.isYou && void 0 === tt.relation
        },
        gt = document.createElement("canvas");
      gt.getContext("2d", {
        willReadFrequently: !0
      });
      const [Lt, Yt] = (0, St.b)((0, St.f)(kt.e.Nametag, Bt), gt, !0);
      return 0 === Lt || 0 === Yt ? null : {
        src: gt.toDataURL("image/png"),
        width: Lt,
        height: Yt
      }
    }
  },
  41688: (tt, rt, Bt) => {
    function kt(tt, rt, Bt) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, rt).getContext("2d", Bt);
      const kt = document.createElement("canvas");
      return kt.width = tt, kt.height = rt, kt.getContext("2d", Bt)
    }

    function St(tt, rt) {
      return tt.getContext("2d", rt)
    }
    Bt.d(rt, {
      d: () => St,
      h: () => kt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);