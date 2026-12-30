export const id = 394;
export const ids = [394];
export const modules = {
  55876: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    var sw = xw(43801);
    const Kw = "clipPlaneFragment",
      ow = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    sw.e.IncludesShadersStoreWGSL[Kw] || (sw.e.IncludesShadersStoreWGSL[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  },
  55862: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    var sw = xw(43801);
    const Kw = "clipPlaneFragmentDeclaration",
      ow = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    sw.e.IncludesShadersStoreWGSL[Kw] || (sw.e.IncludesShadersStoreWGSL[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  },
  55881: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(43801);
    const Kw = "fogFragment",
      ow = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    sw.e.IncludesShadersStoreWGSL[Kw] || (sw.e.IncludesShadersStoreWGSL[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  },
  55869: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    var sw = xw(43801);
    const Kw = "fogFragmentDeclaration",
      ow = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    sw.e.IncludesShadersStoreWGSL[Kw] || (sw.e.IncludesShadersStoreWGSL[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  },
  55899: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      colorPixelShaderWGSL: () => Hw
    });
    var sw = xw(43801),
      Kw = xw(55862),
      ow = xw(55869),
      vw = xw(55876),
      Ow = xw(55881);
    const Ww = "colorPixelShader",
      Sw = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    sw.e.ShadersStoreWGSL[Ww] || (sw.e.ShadersStoreWGSL[Ww] = Sw);
    const Cw = [Kw.c, ow.c, vw.c, Ow.d];
    for (const bw of Cw) sw.e.IncludesShadersStoreWGSL[bw.name] || (sw.e.IncludesShadersStoreWGSL[bw.name] = bw.shader);
    const Hw = {
      name: Ww,
      shader: Sw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);