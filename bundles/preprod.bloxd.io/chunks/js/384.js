export const id = 384;
export const ids = [384];
export const modules = {
  55714: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "clipPlaneFragment",
      GZ = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fClipDistance6>0.0)\n{discard;}\n#endif\n";
    aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  },
  55702: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "clipPlaneFragmentDeclaration",
      GZ = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClipDistance5;\n#endif\n#ifdef CLIPPLANE6\nvarying float fClipDistance6;\n#endif\n";
    aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  },
  55717: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "fogFragment",
      GZ = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
    aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  },
  55709: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "fogFragmentDeclaration",
      GZ = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogInfos.y;float fogEnd=vFogInfos.z;float fogDensity=vFogInfos.w;float fogDistance=length(vFogDistance);if (FOGMODE_LINEAR==vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  },
  55891: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      colorPixelShader: () => IZ
    });
    var aZ = QZ(43843),
      sZ = QZ(55702),
      GZ = QZ(55709),
      pZ = QZ(55714),
      yZ = QZ(55717);
    const rZ = "colorPixelShader",
      NZ = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\ngl_FragColor=vColor;\n#else\ngl_FragColor=color;\n#endif\n#include<fogFragment>(color,gl_FragColor)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    aZ.c.ShadersStore[rZ] || (aZ.c.ShadersStore[rZ] = NZ);
    const gZ = [sZ.c, GZ.e, pZ.e, yZ.e];
    for (const CZ of gZ) aZ.c.IncludesShadersStore[CZ.name] || (aZ.c.IncludesShadersStore[CZ.name] = CZ.shader);
    const IZ = {
      name: rZ,
      shader: NZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);