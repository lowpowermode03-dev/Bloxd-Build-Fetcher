export const id = 388;
export const ids = [388];
export const modules = {
  55743: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(43801);
    const Kw = "clipPlaneFragment",
      ow = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    sw.e.IncludesShadersStore[Kw] || (sw.e.IncludesShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  },
  55735: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(43801);
    const Kw = "clipPlaneFragmentDeclaration",
      ow = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    sw.e.IncludesShadersStore[Kw] || (sw.e.IncludesShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  },
  55751: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    var sw = xw(43801);
    const Kw = "fogFragment",
      ow = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    sw.e.IncludesShadersStore[Kw] || (sw.e.IncludesShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  },
  55738: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(43801);
    const Kw = "fogFragmentDeclaration",
      ow = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    sw.e.IncludesShadersStore[Kw] || (sw.e.IncludesShadersStore[Kw] = ow);
    const vw = {
      name: Kw,
      shader: ow
    }
  },
  55904: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      colorPixelShader: () => Hw
    });
    var sw = xw(43801),
      Kw = xw(55735),
      ow = xw(55738),
      vw = xw(55743),
      Ow = xw(55751);
    const Ww = "colorPixelShader",
      Sw = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    sw.e.ShadersStore[Ww] || (sw.e.ShadersStore[Ww] = Sw);
    const Cw = [Kw.e, ow.d, vw.b, Ow.c];
    for (const bw of Cw) sw.e.IncludesShadersStore[bw.name] || (sw.e.IncludesShadersStore[bw.name] = bw.shader);
    const Hw = {
      name: Ww,
      shader: Sw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);