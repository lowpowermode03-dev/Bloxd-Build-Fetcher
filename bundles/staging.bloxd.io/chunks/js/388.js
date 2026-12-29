export const id = 388;
export const ids = [388];
export const modules = {
  55856: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "clipPlaneFragment",
      kh = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  },
  55842: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "clipPlaneFragmentDeclaration",
      kh = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  },
  55865: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "fogFragment",
      kh = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  },
  55851: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "fogFragmentDeclaration",
      kh = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  },
  56018: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      colorPixelShader: () => oh
    });
    var xh = Bh(43762),
      Vh = Bh(55842),
      kh = Bh(55851),
      Oh = Bh(55856),
      vh = Bh(55865);
    const Zh = "colorPixelShader",
      Rh = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    xh.d.ShadersStore[Zh] || (xh.d.ShadersStore[Zh] = Rh);
    const nh = [Vh.d, kh.e, Oh.e, vh.e];
    for (const Wh of nh) xh.d.IncludesShadersStore[Wh.name] || (xh.d.IncludesShadersStore[Wh.name] = Wh.shader);
    const oh = {
      name: Zh,
      shader: Rh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);