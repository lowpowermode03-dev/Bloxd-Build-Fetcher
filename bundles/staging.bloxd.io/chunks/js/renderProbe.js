export const id = 67;
export const ids = [67];
export const modules = {
  55370: (kk, mk, Gk) => {
    Gk.d(mk, {
      startRenderProbe: () => jk
    });
    var Qk = Gk(749),
      hk = Gk(6804),
      ck = Gk(1612),
      xk = Gk(6911);
    const Hk = 1e3,
      Jk = 36e5,
      dk = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Zk(kk, mk, Gk) {
      var hk, ck;
      return `${kk}; ${Gk?`os ${Gk.os}, gpu ${null!==(hk=Gk.gpuFamily)&&void 0!==hk?hk:"unknown"} ${null!==(ck=Gk.gpuModel)&&void 0!==ck?ck:"unknown"}`:"device unknown"}, version ${Qk.c}; ${mk}`
    }

    function jk(kk) {
      var mk;
      const Gk = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.backend) && void 0 !== mk ? mk : "none";
      if ("webgl" !== Gk) {
        const kk = (0, xk.h)();
        for (const {
            field: mk
          }
          of dk) delete kk[mk];
        return void(0, ck.m)("renderprobe", `decode and particle probes not run: the renderer is ${Gk}, and they read WebGL2's draws`)
      }
      const Qk = (0, xk.h)();
      for (const {
          field: jk,
          name: Mk
        }
        of dk)(0, xk.l)(Qk, jk, ["1", "pending"], Jk, Hk).then((kk => {
        void 0 !== kk && (0, ck.m)("renderprobe", Zk(Mk, kk, (0, hk.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);