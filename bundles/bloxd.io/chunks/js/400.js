export const id = 400;
export const ids = [400];
export const modules = {
  67196: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      postprocessVertexShaderWGSL: () => TD
    });
    var cD = aD(44113);
    const mD = "postprocessVertexShader",
      kD = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    cD.d.ShadersStoreWGSL[mD] || (cD.d.ShadersStoreWGSL[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);