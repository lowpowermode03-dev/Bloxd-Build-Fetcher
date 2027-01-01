export const id = 398;
export const ids = [398];
export const modules = {
  56065: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(44092);
    const wC = "clipPlaneFragment",
      cC = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    IC.b.IncludesShadersStoreWGSL[wC] || (IC.b.IncludesShadersStoreWGSL[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  },
  56050: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(44092);
    const wC = "clipPlaneFragmentDeclaration",
      cC = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    IC.b.IncludesShadersStoreWGSL[wC] || (IC.b.IncludesShadersStoreWGSL[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  },
  56071: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC
    });
    var IC = zC(44092);
    const wC = "fogFragment",
      cC = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    IC.b.IncludesShadersStoreWGSL[wC] || (IC.b.IncludesShadersStoreWGSL[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  },
  56059: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC
    });
    var IC = zC(44092);
    const wC = "fogFragmentDeclaration",
      cC = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    IC.b.IncludesShadersStoreWGSL[wC] || (IC.b.IncludesShadersStoreWGSL[wC] = cC);
    const gC = {
      name: wC,
      shader: cC
    }
  },
  56091: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      colorPixelShaderWGSL: () => pC
    });
    var IC = zC(44092),
      wC = zC(56050),
      cC = zC(56059),
      gC = zC(56065),
      yC = zC(56071);
    const kC = "colorPixelShader",
      GC = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    IC.b.ShadersStoreWGSL[kC] || (IC.b.ShadersStoreWGSL[kC] = GC);
    const vC = [wC.d, cC.b, gC.c, yC.b];
    for (const nC of vC) IC.b.IncludesShadersStoreWGSL[nC.name] || (IC.b.IncludesShadersStoreWGSL[nC.name] = nC.shader);
    const pC = {
      name: kC,
      shader: GC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);