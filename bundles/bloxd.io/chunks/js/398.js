export const id = 398;
export const ids = [398];
export const modules = {
  66967: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      postprocessVertexShaderWGSL: () => Dm
    });
    var dm = Um(44116);
    const xm = "postprocessVertexShader",
      Am = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    dm.e.ShadersStoreWGSL[xm] || (dm.e.ShadersStoreWGSL[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);