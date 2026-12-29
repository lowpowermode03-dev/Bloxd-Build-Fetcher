export const id = 394;
export const ids = [394];
export const modules = {
  55977: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "clipPlaneFragment",
      kh = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fragmentInputs.fClipDistance2>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE3\nelse if (fragmentInputs.fClipDistance3>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE4\nelse if (fragmentInputs.fClipDistance4>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE5\nelse if (fragmentInputs.fClipDistance5>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE6\nelse if (fragmentInputs.fClipDistance6>0.0)\n{discard;}\n#endif\n";
    xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  },
  55966: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "clipPlaneFragmentDeclaration",
      kh = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: f32;\n#endif\n#ifdef CLIPPLANE6\nvarying fClipDistance6: f32;\n#endif\n";
    xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  },
  55984: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "fogFragment",
      kh = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
    xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  },
  55974: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(43762);
    const Vh = "fogFragmentDeclaration",
      kh = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: f32=uniforms.vFogInfos.y;var fogEnd: f32=uniforms.vFogInfos.z;var fogDensity: f32=uniforms.vFogInfos.w;var fogDistance: f32=length(fragmentInputs.vFogDistance);if (FOGMODE_LINEAR==uniforms.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);}\nelse if (FOGMODE_EXP==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDensity);}\nelse if (FOGMODE_EXP2==uniforms.vFogInfos.x)\n{fogCoeff=1.0/pow(E,fogDistance*fogDistance*fogDensity*fogDensity);}\nreturn clamp(fogCoeff,0.0,1.0);}\n#endif\n";
    xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
    const Oh = {
      name: Vh,
      shader: kh
    }
  },
  56001: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      colorPixelShaderWGSL: () => oh
    });
    var xh = Bh(43762),
      Vh = Bh(55966),
      kh = Bh(55974),
      Oh = Bh(55977),
      vh = Bh(55984);
    const Zh = "colorPixelShader",
      Rh = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\n#include<clipPlaneFragment>\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nfragmentOutputs.color=input.vColor;\n#else\nfragmentOutputs.color=uniforms.color;\n#endif\n#include<fogFragment>(color,fragmentOutputs.color)\n#define CUSTOM_FRAGMENT_MAIN_END\n}";
    xh.d.ShadersStoreWGSL[Zh] || (xh.d.ShadersStoreWGSL[Zh] = Rh);
    const nh = [Vh.b, kh.b, Oh.e, vh.c];
    for (const Wh of nh) xh.d.IncludesShadersStoreWGSL[Wh.name] || (xh.d.IncludesShadersStoreWGSL[Wh.name] = Wh.shader);
    const oh = {
      name: Zh,
      shader: Rh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);