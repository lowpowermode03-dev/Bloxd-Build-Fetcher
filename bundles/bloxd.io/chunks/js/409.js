export const id = 409;
export const ids = [409];
export const modules = {
  67060: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      passCubePixelShader: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "passCubePixelShader",
      kh = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);