export const id = 382;
export const ids = [382];
export const modules = {
  54724: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(42905);
    const OE = "clipPlaneFragment",
      pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  },
  54714: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE
    });
    var uE = XE(42905);
    const OE = "clipPlaneFragmentDeclaration",
      pE = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  },
  54727: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(42905);
    const OE = "fogFragment",
      pE = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  },
  54722: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(42905);
    const OE = "fogFragmentDeclaration",
      pE = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    uE.d.IncludesShadersStoreWGSL[OE] || (uE.d.IncludesShadersStoreWGSL[OE] = pE);
    const lE = {
      name: OE,
      shader: pE
    }
  },
  54746: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      colorPixelShaderWGSL: () => IE
    });
    var uE = XE(42905),
      OE = XE(54714),
      pE = XE(54722),
      lE = XE(54724),
      UE = XE(54727);
    const DE = "colorPixelShader",
      qE = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    uE.d.ShadersStoreWGSL[DE] || (uE.d.ShadersStoreWGSL[DE] = qE);
    const CE = [OE.b, pE.c, lE.c, UE.e];
    for (const cE of CE) uE.d.IncludesShadersStoreWGSL[cE.name] || (uE.d.IncludesShadersStoreWGSL[cE.name] = cE.shader);
    const IE = {
      name: DE,
      shader: qE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);