export const id = 392;
export const ids = [392];
export const modules = {
  56392: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(44324);
    const cU = "clipPlaneFragment",
      XU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  },
  56377: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(44324);
    const cU = "clipPlaneFragmentDeclaration",
      XU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  },
  56396: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(44324);
    const cU = "fogFragment",
      XU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  },
  56383: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(44324);
    const cU = "fogFragmentDeclaration",
      XU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
    const dU = {
      name: cU,
      shader: XU
    }
  },
  56570: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      colorPixelShader: () => vU
    });
    var EU = aU(44324),
      cU = aU(56377),
      XU = aU(56383),
      dU = aU(56392),
      HU = aU(56396);
    const sU = "colorPixelShader",
      hU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    EU.e.ShadersStore[sU] || (EU.e.ShadersStore[sU] = hU);
    const DU = [cU.b, XU.e, dU.e, HU.e];
    for (const AU of DU) EU.e.IncludesShadersStore[AU.name] || (EU.e.IncludesShadersStore[AU.name] = AU.shader);
    const vU = {
      name: sU,
      shader: hU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);