export const id = 394;
export const ids = [394];
export const modules = {
  56110: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm
    });
    var dm = Um(44116);
    const xm = "clipPlaneFragment",
      Am = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  },
  56100: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(44116);
    const xm = "clipPlaneFragmentDeclaration",
      Am = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  },
  56112: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(44116);
    const xm = "fogFragment",
      Am = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  },
  56108: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(44116);
    const xm = "fogFragmentDeclaration",
      Am = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    dm.e.IncludesShadersStoreWGSL[xm] || (dm.e.IncludesShadersStoreWGSL[xm] = Am);
    const Dm = {
      name: xm,
      shader: Am
    }
  },
  56124: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      colorPixelShaderWGSL: () => hm
    });
    var dm = Um(44116),
      xm = Um(56100),
      Am = Um(56108),
      Dm = Um(56110),
      Bm = Um(56112);
    const Pm = "colorPixelShader",
      Lm = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    dm.e.ShadersStoreWGSL[Pm] || (dm.e.ShadersStoreWGSL[Pm] = Lm);
    const Fm = [xm.b, Am.b, Dm.c, Bm.b];
    for (const bm of Fm) dm.e.IncludesShadersStoreWGSL[bm.name] || (dm.e.IncludesShadersStoreWGSL[bm.name] = bm.shader);
    const hm = {
      name: Pm,
      shader: Lm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);