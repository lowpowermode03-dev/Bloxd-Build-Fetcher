export const id = 402;
export const ids = [402];
export const modules = {
  66894: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      postprocessVertexShaderWGSL: () => gC
    });
    var IC = zC(44092);
    const wC = "postprocessVertexShader",
      cC = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    IC.b.ShadersStoreWGSL[wC] || (IC.b.ShadersStoreWGSL[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);