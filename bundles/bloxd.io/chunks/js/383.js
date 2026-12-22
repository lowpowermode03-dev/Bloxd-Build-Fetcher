export const id = 383;
export const ids = [383];
export const modules = {
  55282: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(43307);
    const XI = "clipPlaneFragment",
      aI = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    AI.c.IncludesShadersStore[XI] || (AI.c.IncludesShadersStore[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  },
  55273: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(43307);
    const XI = "clipPlaneFragmentDeclaration",
      aI = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    AI.c.IncludesShadersStore[XI] || (AI.c.IncludesShadersStore[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  },
  55288: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI
    });
    var AI = eI(43307);
    const XI = "fogFragment",
      aI = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    AI.c.IncludesShadersStore[XI] || (AI.c.IncludesShadersStore[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  },
  55279: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(43307);
    const XI = "fogFragmentDeclaration",
      aI = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    AI.c.IncludesShadersStore[XI] || (AI.c.IncludesShadersStore[XI] = aI);
    const KI = {
      name: XI,
      shader: aI
    }
  },
  55441: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      colorPixelShader: () => yI
    });
    var AI = eI(43307),
      XI = eI(55273),
      aI = eI(55279),
      KI = eI(55282),
      SI = eI(55288);
    const fI = "colorPixelShader",
      GI = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    AI.c.ShadersStore[fI] || (AI.c.ShadersStore[fI] = GI);
    const uI = [XI.d, aI.b, KI.d, SI.c];
    for (const TI of uI) AI.c.IncludesShadersStore[TI.name] || (AI.c.IncludesShadersStore[TI.name] = TI.shader);
    const yI = {
      name: fI,
      shader: GI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);