export const id = 409;
export const ids = [409];
export const modules = {
  66663: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      passCubePixelShader: () => vw
    });
    var sw = xw(43801);
    const Kw = "passCubePixelShader",
      ow = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    sw.e.ShadersStore[Kw] || (sw.e.ShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);