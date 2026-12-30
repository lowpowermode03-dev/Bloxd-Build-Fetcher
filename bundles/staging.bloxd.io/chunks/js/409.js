export const id = 409;
export const ids = [409];
export const modules = {
  67091: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      passCubePixelShader: () => XK
    });
    var pK = iK(43774);
    const aK = "passCubePixelShader",
      AK = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    pK.b.ShadersStore[aK] || (pK.b.ShadersStore[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);