export const id = 382;
export const ids = [382];
export const modules = {
  55034: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(43342);
    const iV = "clipPlaneFragment",
      lV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  },
  55021: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(43342);
    const iV = "clipPlaneFragmentDeclaration",
      lV = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  },
  55040: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(43342);
    const iV = "fogFragment",
      lV = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  },
  55025: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(43342);
    const iV = "fogFragmentDeclaration",
      lV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  },
  55196: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      colorPixelShader: () => XV
    });
    var kV = FV(43342),
      iV = FV(55021),
      lV = FV(55025),
      fV = FV(55034),
      KV = FV(55040);
    const yV = "colorPixelShader",
      IV = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    kV.c.ShadersStore[yV] || (kV.c.ShadersStore[yV] = IV);
    const dV = [iV.c, lV.c, fV.d, KV.d];
    for (const MV of dV) kV.c.IncludesShadersStore[MV.name] || (kV.c.IncludesShadersStore[MV.name] = MV.shader);
    const XV = {
      name: yV,
      shader: IV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);