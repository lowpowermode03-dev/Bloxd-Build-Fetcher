export const id = 390;
export const ids = [390];
export const modules = {
  56107: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(44113);
    const mD = "clipPlaneFragment",
      kD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  },
  56097: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(44113);
    const mD = "clipPlaneFragmentDeclaration",
      kD = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  },
  56109: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    var cD = aD(44113);
    const mD = "fogFragment",
      kD = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  },
  56099: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(44113);
    const mD = "fogFragmentDeclaration",
      kD = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
    const TD = {
      name: mD,
      shader: kD
    }
  },
  56280: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      colorPixelShader: () => uD
    });
    var cD = aD(44113),
      mD = aD(56097),
      kD = aD(56099),
      TD = aD(56107),
      vD = aD(56109);
    const nD = "colorPixelShader",
      sD = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    cD.d.ShadersStore[nD] || (cD.d.ShadersStore[nD] = sD);
    const ID = [mD.d, kD.d, TD.b, vD.e];
    for (const yD of ID) cD.d.IncludesShadersStore[yD.name] || (cD.d.IncludesShadersStore[yD.name] = yD.shader);
    const uD = {
      name: nD,
      shader: sD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);