export const id = 361;
export const ids = [361];
export const modules = {
  55005: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      harnessPackFiles: () => nm,
      harnessPresetPack: () => gm
    });
    const am = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function Xm(mm) {
      return [{
        path: "pack.wgsl",
        source: (await mm).default
      }]
    }
    const Om = {
      water: () => Xm(Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      }))),
      sway: () => Xm(Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      }))),
      crack: () => Xm(Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      }))),
      vivid: () => Xm(Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      }))),
      clouds: async () => {
        const [mm, xm] = await Promise.all([Promise.resolve().then((function() {
          var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw mm.code = "MODULE_NOT_FOUND", mm
        })), Promise.resolve().then((function() {
          var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw mm.code = "MODULE_NOT_FOUND", mm
        }))]);
        return [{
          path: "clouds.wgsl",
          source: xm.default
        }, {
          path: "pack.wgsl",
          source: mm.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function nm(mm) {
      return "swizzle" === mm ? Promise.resolve([{
        path: "surface.wgsl",
        source: am
      }]) : Om[mm]()
    }
    async function gm() {
      const [{
        checkShaderPackPreset: mm
      }, {
        loadShaderPackPreset: xm,
        toStoredPreset: am
      }] = await Promise.all([Qm.e(362).then((() => Qm(55009))), Qm.e(203).then((() => Qm(11086)))]);
      return mm(new URLSearchParams(location.search)), am(await xm("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);