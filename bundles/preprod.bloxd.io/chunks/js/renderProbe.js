export const id = 69;
export const ids = [69];
export const modules = {
  56061: (hh, bh, Bh) => {
    Bh.d(bh, {
      startRenderProbe: () => oh
    });
    var xh = Bh(423),
      Vh = Bh(7325),
      kh = Bh(2275),
      Oh = Bh(7456);
    const vh = 1e3,
      Zh = 36e5,
      Rh = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function nh(hh, bh, Bh) {
      var Vh, kh;
      return `${hh}; ${Bh?`os ${Bh.os}, gpu ${null!==(Vh=Bh.gpuFamily)&&void 0!==Vh?Vh:"unknown"} ${null!==(kh=Bh.gpuModel)&&void 0!==kh?kh:"unknown"}`:"device unknown"}, version ${xh.c}; ${bh}`
    }

    function oh(hh) {
      var bh;
      const Bh = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.backend) && void 0 !== bh ? bh : "none";
      if ("webgl" !== Bh) {
        const hh = (0, Oh.f)();
        for (const {
            field: bh
          }
          of Rh) delete hh[bh];
        return void(0, kh.h)("renderprobe", `decode and particle probes not run: the renderer is ${Bh}, and they read WebGL2's draws`)
      }
      const xh = (0, Oh.f)();
      for (const {
          field: oh,
          name: Wh
        }
        of Rh)(0, Oh.g)(xh, oh, ["1", "pending"], Zh, vh).then((hh => {
        void 0 !== hh && (0, kh.h)("renderprobe", nh(Wh, hh, (0, Vh.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);