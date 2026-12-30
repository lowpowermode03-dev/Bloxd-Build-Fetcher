export const id = 398;
export const ids = [398];
export const modules = {
  67010: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      postprocessVertexShaderWGSL: () => XK
    });
    var pK = iK(43774);
    const aK = "postprocessVertexShader",
      AK = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    pK.b.ShadersStoreWGSL[aK] || (pK.b.ShadersStoreWGSL[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);