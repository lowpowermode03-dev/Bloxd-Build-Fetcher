export const id = 67;
export const ids = [67];
export const modules = {
  54804: (EE, mE, XE) => {
    XE.d(mE, {
      startRenderProbe: () => IE
    });
    var uE = XE(765),
      OE = XE(6863),
      pE = XE(1726),
      lE = XE(6978);
    const UE = 1e3,
      DE = 36e5,
      qE = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function CE(EE, mE, XE) {
      var OE, pE;
      return `${EE}; ${XE?`os ${XE.os}, gpu ${null!==(OE=XE.gpuFamily)&&void 0!==OE?OE:"unknown"} ${null!==(pE=XE.gpuModel)&&void 0!==pE?pE:"unknown"}`:"device unknown"}, version ${uE.d}; ${mE}`
    }

    function IE(EE) {
      var mE;
      const XE = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.backend) && void 0 !== mE ? mE : "none";
      if ("webgl" !== XE) {
        const EE = (0, lE.d)();
        for (const {
            field: mE
          }
          of qE) delete EE[mE];
        return void(0, pE.f)("renderprobe", `decode and particle probes not run: the renderer is ${XE}, and they read WebGL2's draws`)
      }
      const uE = (0, lE.d)();
      for (const {
          field: IE,
          name: cE
        }
        of qE)(0, lE.e)(uE, IE, ["1", "pending"], DE, UE).then((EE => {
        void 0 !== EE && (0, pE.f)("renderprobe", CE(cE, EE, (0, OE.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);