export const id = 388;
export const ids = [388];
export const modules = {
  55906: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(43774);
    const aK = "clipPlaneFragment",
      AK = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    pK.b.IncludesShadersStore[aK] || (pK.b.IncludesShadersStore[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  },
  55893: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(43774);
    const aK = "clipPlaneFragmentDeclaration",
      AK = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    pK.b.IncludesShadersStore[aK] || (pK.b.IncludesShadersStore[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  },
  55915: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(43774);
    const aK = "fogFragment",
      AK = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    pK.b.IncludesShadersStore[aK] || (pK.b.IncludesShadersStore[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  },
  55902: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(43774);
    const aK = "fogFragmentDeclaration",
      AK = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    pK.b.IncludesShadersStore[aK] || (pK.b.IncludesShadersStore[aK] = AK);
    const XK = {
      name: aK,
      shader: AK
    }
  },
  56075: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      colorPixelShader: () => UK
    });
    var pK = iK(43774),
      aK = iK(55893),
      AK = iK(55902),
      XK = iK(55906),
      VK = iK(55915);
    const rK = "colorPixelShader",
      QK = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    pK.b.ShadersStore[rK] || (pK.b.ShadersStore[rK] = QK);
    const WK = [aK.e, AK.e, XK.b, VK.c];
    for (const vK of WK) pK.b.IncludesShadersStore[vK.name] || (pK.b.IncludesShadersStore[vK.name] = vK.shader);
    const UK = {
      name: rK,
      shader: QK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);