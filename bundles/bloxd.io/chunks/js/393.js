export const id = 393;
export const ids = [393];
export const modules = {
  66358: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      postprocessVertexShaderWGSL: () => KI
    });
    var AI = eI(43307);
    const XI = "postprocessVertexShader",
      aI = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    AI.c.ShadersStoreWGSL[XI] || (AI.c.ShadersStoreWGSL[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);