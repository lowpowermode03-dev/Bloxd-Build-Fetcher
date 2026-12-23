export const id = 403;
export const ids = [403];
export const modules = {
  66229: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      passCubePixelShader: () => fV
    });
    var kV = FV(43342);
    const iV = "passCubePixelShader",
      lV = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);