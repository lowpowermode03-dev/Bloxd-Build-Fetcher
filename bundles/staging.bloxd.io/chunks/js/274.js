export const id = 274;
export const ids = [274, 275];
export const modules = {
  39655: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      logProfilePictureLayerFailure: () => cC
    });
    var IC = zC(1707),
      wC = zC(39660);

    function cC(CC, FC, zC, cC) {
      (0, IC.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: CC,
        src: FC,
        outcome: zC,
        failures: String(cC),
        ...(0, wC.deviceLogFields)()
      })
    }
  },
  39660: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      deviceLogFields: () => gC
    });
    var IC = zC(3348),
      wC = zC(1031);

    function cC(CC) {
      return "number" === typeof CC && Number.isFinite(CC) && CC > 0 ? String(CC) : "unknown"
    }

    function gC() {
      var CC;
      return {
        gpu: null !== (CC = (0, wC.z)()) && void 0 !== CC ? CC : "unknown",
        deviceMemory: cC((0, IC.u)()),
        cores: cC(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);