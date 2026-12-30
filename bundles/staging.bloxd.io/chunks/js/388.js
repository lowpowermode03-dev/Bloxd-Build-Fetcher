export const id = 388;
export const ids = [388];
export const modules = {
  55976: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(44116);
    const xm = "clipPlaneFragment",
      Am = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  },
  55966: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(44116);
    const xm = "clipPlaneFragmentDeclaration",
      Am = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  },
  55979: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm
    });
    var dm = Um(44116);
    const xm = "fogFragment",
      Am = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  },
  55969: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm
    });
    var dm = Um(44116);
    const xm = "fogFragmentDeclaration",
      Am = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    dm.e.IncludesShadersStore[xm] || (dm.e.IncludesShadersStore[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  },
  56138: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      colorPixelShader: () => hm
    });
    var dm = Um(44116),
      xm = Um(55966),
      Am = Um(55969),
      Dm = Um(55976),
      Bm = Um(55979);
    const Pm = "colorPixelShader",
      Lm = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    dm.e.ShadersStore[Pm] || (dm.e.ShadersStore[Pm] = Lm);
    const Fm = [xm.b, Am.d, Dm.e, Bm.d];
    for (const bm of Fm) dm.e.IncludesShadersStore[bm.name] || (dm.e.IncludesShadersStore[bm.name] = bm.shader);
    const hm = {
      name: Pm,
      shader: Lm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);