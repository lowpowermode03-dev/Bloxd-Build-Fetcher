export const id = 383;
export const ids = [383];
export const modules = {
  55195: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(43430);
    const VF = "clipPlaneFragment",
      UF = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    EF.c.IncludesShadersStore[VF] || (EF.c.IncludesShadersStore[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  },
  55183: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(43430);
    const VF = "clipPlaneFragmentDeclaration",
      UF = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    EF.c.IncludesShadersStore[VF] || (EF.c.IncludesShadersStore[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  },
  55199: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF
    });
    var EF = yF(43430);
    const VF = "fogFragment",
      UF = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    EF.c.IncludesShadersStore[VF] || (EF.c.IncludesShadersStore[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  },
  55191: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(43430);
    const VF = "fogFragmentDeclaration",
      UF = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    EF.c.IncludesShadersStore[VF] || (EF.c.IncludesShadersStore[VF] = UF);
    const ZF = {
      name: VF,
      shader: UF
    }
  },
  55343: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      colorPixelShader: () => rF
    });
    var EF = yF(43430),
      VF = yF(55183),
      UF = yF(55191),
      ZF = yF(55195),
      pF = yF(55199);
    const uF = "colorPixelShader",
      HF = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    EF.c.ShadersStore[uF] || (EF.c.ShadersStore[uF] = HF);
    const NF = [VF.c, UF.d, ZF.d, pF.c];
    for (const AF of NF) EF.c.IncludesShadersStore[AF.name] || (EF.c.IncludesShadersStore[AF.name] = AF.shader);
    const rF = {
      name: uF,
      shader: HF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);