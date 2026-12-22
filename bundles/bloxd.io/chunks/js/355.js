export const id = 355;
export const ids = [355];
export const modules = {
  54533: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      harnessPackFiles: () => xk,
      harnessPresetPack: () => Hk
    });
    const Qk = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function hk(kk) {
      return [{
        path: "pack.wgsl",
        source: (await kk).default
      }]
    }
    const ck = {
      water: () => hk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      sway: () => hk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      crack: () => hk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      vivid: () => hk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      clouds: async () => {
        const [kk, mk] = await Promise.all([Promise.resolve().then((function() {
          var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw kk.code = "MODULE_NOT_FOUND", kk
        })), Promise.resolve().then((function() {
          var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw kk.code = "MODULE_NOT_FOUND", kk
        }))]);
        return [{
          path: "clouds.wgsl",
          source: mk.default
        }, {
          path: "pack.wgsl",
          source: kk.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function xk(kk) {
      return "swizzle" === kk ? Promise.resolve([{
        path: "surface.wgsl",
        source: Qk
      }]) : ck[kk]()
    }
    async function Hk() {
      const [{
        checkShaderPackPreset: kk
      }, {
        loadShaderPackPreset: mk,
        toStoredPreset: Qk
      }] = await Promise.all([Gk.e(356).then((() => Gk(54535))), Gk.e(197).then((() => Gk(10381)))]);
      return kk(new URLSearchParams(location.search)), Qk(await mk("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);