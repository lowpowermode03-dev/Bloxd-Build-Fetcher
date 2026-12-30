export const id = 398;
export const ids = [398];
export const modules = {
  66585: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      postprocessVertexShaderWGSL: () => vw
    });
    var sw = xw(43801);
    const Kw = "postprocessVertexShader",
      ow = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    sw.e.ShadersStoreWGSL[Kw] || (sw.e.ShadersStoreWGSL[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);