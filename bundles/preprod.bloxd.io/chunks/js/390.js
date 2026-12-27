export const id = 390;
export const ids = [390];
export const modules = {
  55859: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "clipPlaneFragment",
      GZ = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  },
  55848: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "clipPlaneFragmentDeclaration",
      GZ = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  },
  55863: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "fogFragment",
      GZ = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  },
  55852: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(43843);
    const sZ = "fogFragmentDeclaration",
      GZ = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
    const pZ = {
      name: sZ,
      shader: GZ
    }
  },
  55879: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      colorPixelShaderWGSL: () => IZ
    });
    var aZ = QZ(43843),
      sZ = QZ(55848),
      GZ = QZ(55852),
      pZ = QZ(55859),
      yZ = QZ(55863);
    const rZ = "colorPixelShader",
      NZ = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    aZ.c.ShadersStoreWGSL[rZ] || (aZ.c.ShadersStoreWGSL[rZ] = NZ);
    const gZ = [sZ.d, GZ.c, pZ.d, yZ.e];
    for (const CZ of gZ) aZ.c.IncludesShadersStoreWGSL[CZ.name] || (aZ.c.IncludesShadersStoreWGSL[CZ.name] = CZ.shader);
    const IZ = {
      name: rZ,
      shader: NZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);