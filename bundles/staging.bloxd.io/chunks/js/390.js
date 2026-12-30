export const id = 390;
export const ids = [390];
export const modules = {
  55701: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    var am = Qm(43758);
    const Xm = "clipPlaneFragment",
      Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  },
  55686: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    var am = Qm(43758);
    const Xm = "clipPlaneFragmentDeclaration",
      Om = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  },
  55707: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(43758);
    const Xm = "fogFragment",
      Om = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  },
  55694: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(43758);
    const Xm = "fogFragmentDeclaration",
      Om = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
    const nm = {
      name: Xm,
      shader: Om
    }
  },
  55876: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      colorPixelShader: () => ym
    });
    var am = Qm(43758),
      Xm = Qm(55686),
      Om = Qm(55694),
      nm = Qm(55701),
      gm = Qm(55707);
    const Ym = "colorPixelShader",
      cm = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    am.d.ShadersStore[Ym] || (am.d.ShadersStore[Ym] = cm);
    const Km = [Xm.e, Om.c, nm.e, gm.b];
    for (const em of Km) am.d.IncludesShadersStore[em.name] || (am.d.IncludesShadersStore[em.name] = em.shader);
    const ym = {
      name: Ym,
      shader: cm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);