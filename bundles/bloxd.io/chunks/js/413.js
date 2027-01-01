export const id = 413;
export const ids = [413];
export const modules = {
  66968: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      passCubePixelShader: () => gC
    });
    var IC = zC(44092);
    const wC = "passCubePixelShader",
      cC = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    IC.b.ShadersStore[wC] || (IC.b.ShadersStore[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);