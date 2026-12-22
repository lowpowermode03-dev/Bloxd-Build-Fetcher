export const id = 393;
export const ids = [393];
export const modules = {
  66240: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      postprocessVertexShaderWGSL: () => ZF
    });
    var EF = yF(43430);
    const VF = "postprocessVertexShader",
      UF = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    EF.c.ShadersStoreWGSL[VF] || (EF.c.ShadersStoreWGSL[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);