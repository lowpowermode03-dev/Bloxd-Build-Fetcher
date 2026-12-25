export const id = 68;
export const ids = [68];
export const modules = {
  55418: (tt, rt, Bt) => {
    Bt.d(rt, {
      startRenderProbe: () => xt
    });
    var kt = Bt(469),
      St = Bt(6958),
      Nt = Bt(1652),
      gt = Bt(7088);
    const Lt = 1e3,
      Yt = 36e5,
      Dt = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function dt(tt, rt, Bt) {
      var St, Nt;
      return `${tt}; ${Bt?`os ${Bt.os}, gpu ${null!==(St=Bt.gpuFamily)&&void 0!==St?St:"unknown"} ${null!==(Nt=Bt.gpuModel)&&void 0!==Nt?Nt:"unknown"}`:"device unknown"}, version ${kt.d}; ${rt}`
    }

    function xt(tt) {
      var rt;
      const Bt = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== rt ? rt : "none";
      if ("webgl" !== Bt) {
        const tt = (0, gt.f)();
        for (const {
            field: rt
          }
          of Dt) delete tt[rt];
        return void(0, Nt.l)("renderprobe", `decode and particle probes not run: the renderer is ${Bt}, and they read WebGL2's draws`)
      }
      const kt = (0, gt.f)();
      for (const {
          field: xt,
          name: nt
        }
        of Dt)(0, gt.h)(kt, xt, ["1", "pending"], Yt, Lt).then((tt => {
        void 0 !== tt && (0, Nt.l)("renderprobe", dt(nt, tt, (0, St.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);