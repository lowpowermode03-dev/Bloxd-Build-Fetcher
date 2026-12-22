export const id = 393;
export const ids = [393];
export const modules = {
  66286: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      postprocessVertexShaderWGSL: () => xk
    });
    var Qk = Gk(43380);
    const hk = "postprocessVertexShader",
      ck = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Qk.e.ShadersStoreWGSL[hk] || (Qk.e.ShadersStoreWGSL[hk] = ck);
    const xk = {
      name: hk,
      shader: ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);