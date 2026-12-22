export const id = 268;
export const ids = [268];
export const modules = {
  38912: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      deviceLogFields: () => ZF
    });
    var EF = yF(3127),
      VF = yF(909);

    function UF(FF) {
      return "number" === typeof FF && Number.isFinite(FF) && FF > 0 ? String(FF) : "unknown"
    }

    function ZF() {
      var FF;
      return {
        gpu: null !== (FF = (0, VF.C)()) && void 0 !== FF ? FF : "unknown",
        deviceMemory: UF((0, EF.q)()),
        cores: UF(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);