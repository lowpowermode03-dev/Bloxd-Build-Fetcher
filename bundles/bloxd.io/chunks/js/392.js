export const id = 392;
export const ids = [392];
export const modules = {
  66161: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      postprocessVertexShaderWGSL: () => fV
    });
    var kV = FV(43342);
    const iV = "postprocessVertexShader",
      lV = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);