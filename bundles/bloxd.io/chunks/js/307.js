export const id = 307;
export const ids = [307];
export const modules = {
  41484: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      rasterNametag: () => xk
    });
    var Qk = Gk(41488),
      hk = Gk(41495),
      ck = Gk(41578);
    async function xk(kk) {
      var mk;
      await ck.l.load();
      const Gk = {
          name: kk.name,
          info: null,
          colour: null !== (mk = kk.nameColour) && void 0 !== mk ? mk : "default",
          ranks: kk.ranks,
          effects: [],
          health: null,
          Jj: null,
          hideNameSeed: null,
          player: !kk.isYou && void 0 === kk.relation
        },
        xk = document.createElement("canvas");
      xk.getContext("2d", {
        willReadFrequently: !0
      });
      const [Hk, Jk] = (0, hk.b)((0, hk.d)(Qk.e.Nametag, Gk), xk, !0);
      return 0 === Hk || 0 === Jk ? null : {
        src: xk.toDataURL("image/png"),
        width: Hk,
        height: Jk
      }
    }
  },
  41499: (kk, mk, Gk) => {
    function Qk(kk, mk, Gk) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, mk).getContext("2d", Gk);
      const Qk = document.createElement("canvas");
      return Qk.width = kk, Qk.height = mk, Qk.getContext("2d", Gk)
    }

    function hk(kk, mk) {
      return kk.getContext("2d", mk)
    }
    Gk.d(mk, {
      e: () => hk,
      i: () => Qk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);