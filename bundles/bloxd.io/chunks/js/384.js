export const id = 384;
export const ids = [384];
export const modules = {
  55339: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi
    });
    var ei = Ui(43295);
    const Ri = "clipPlaneFragment",
      Wi = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  },
  55325: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi
    });
    var ei = Ui(43295);
    const Ri = "clipPlaneFragmentDeclaration",
      Wi = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  },
  55347: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(43295);
    const Ri = "fogFragment",
      Wi = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  },
  55333: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(43295);
    const Ri = "fogFragmentDeclaration",
      Wi = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
    const mi = {
      name: Ri,
      shader: Wi
    }
  },
  55500: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      colorPixelShader: () => Si
    });
    var ei = Ui(43295),
      Ri = Ui(55325),
      Wi = Ui(55333),
      mi = Ui(55339),
      li = Ui(55347);
    const Gi = "colorPixelShader",
      Ii = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    ei.b.ShadersStore[Gi] || (ei.b.ShadersStore[Gi] = Ii);
    const vi = [Ri.b, Wi.c, mi.b, li.e];
    for (const Pi of vi) ei.b.IncludesShadersStore[Pi.name] || (ei.b.IncludesShadersStore[Pi.name] = Pi.shader);
    const Si = {
      name: Gi,
      shader: Ii
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);