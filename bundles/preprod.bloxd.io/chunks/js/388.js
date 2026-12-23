export const id = 388;
export const ids = [388];
export const modules = {
  55165: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(43342);
    const iV = "clipPlaneFragment",
      lV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  },
  55156: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(43342);
    const iV = "clipPlaneFragmentDeclaration",
      lV = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  },
  55174: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(43342);
    const iV = "fogFragment",
      lV = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  },
  55158: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(43342);
    const iV = "fogFragmentDeclaration",
      lV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
    const fV = {
      name: iV,
      shader: lV
    }
  },
  55182: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      colorPixelShaderWGSL: () => XV
    });
    var kV = FV(43342),
      iV = FV(55156),
      lV = FV(55158),
      fV = FV(55165),
      KV = FV(55174);
    const yV = "colorPixelShader",
      IV = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    kV.c.ShadersStoreWGSL[yV] || (kV.c.ShadersStoreWGSL[yV] = IV);
    const dV = [iV.c, lV.c, fV.c, KV.e];
    for (const MV of dV) kV.c.IncludesShadersStoreWGSL[MV.name] || (kV.c.IncludesShadersStoreWGSL[MV.name] = MV.shader);
    const XV = {
      name: yV,
      shader: IV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);