export const id = 376;
export const ids = [376];
export const modules = {
  54601: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(42905);
    const OE = "clipPlaneFragment",
      pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  },
  54588: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(42905);
    const OE = "clipPlaneFragmentDeclaration",
      pE = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  },
  54605: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(42905);
    const OE = "fogFragment",
      pE = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  },
  54592: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(42905);
    const OE = "fogFragmentDeclaration",
      pE = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  },
  54754: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      colorPixelShader: () => IE
    });
    var uE = XE(42905),
      OE = XE(54588),
      pE = XE(54592),
      lE = XE(54601),
      UE = XE(54605);
    const DE = "colorPixelShader",
      qE = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    uE.d.ShadersStore[DE] || (uE.d.ShadersStore[DE] = qE);
    const CE = [OE.e, pE.c, lE.d, UE.d];
    for (const cE of CE) uE.d.IncludesShadersStore[cE.name] || (uE.d.IncludesShadersStore[cE.name] = cE.shader);
    const IE = {
      name: DE,
      shader: qE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);