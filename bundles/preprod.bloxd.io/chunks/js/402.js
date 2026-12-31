export const id = 402;
export const ids = [402];
export const modules = {
  67622: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      postprocessVertexShaderWGSL: () => dU
    });
    var EU = aU(44324);
    const cU = "postprocessVertexShader",
      XU = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    EU.e.ShadersStoreWGSL[cU] || (EU.e.ShadersStoreWGSL[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);