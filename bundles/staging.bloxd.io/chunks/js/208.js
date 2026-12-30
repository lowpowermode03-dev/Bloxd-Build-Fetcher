export const id = 208;
export const ids = [208];
export const modules = {
  11002: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Tw,
      f: () => Uw,
      j: () => fw,
      l: () => Ew
    });
    var sw = xw(6436);
    const Kw = 8,
      ow = 3,
      vw = 1,
      Ow = 2,
      Ww = 4,
      Sw = 8,
      Cw = 16,
      Hw = 32,
      bw = 64,
      mw = 128,
      Dw = 256,
      Yw = 512,
      tw = 1024,
      Mw = 2048,
      nw = 4096,
      Vw = 16384,
      Iw = 32768,
      Nw = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", sw.k, sw.i];

    function Pw(ww) {
      if (!ww) return 0;
      const dw = Nw.indexOf(ww);
      if (dw <= 0) throw new Error(`"${ww}" is not a shader pack hook function`);
      return dw
    }

    function yw(ww) {
      if (0 === ww) return null;
      const dw = Nw[ww];
      if (void 0 === dw) throw new Error(`${ww} is not a shader pack hook function id`);
      return dw
    }

    function Ew(ww) {
      const dw = sw.d.length;
      return {
        strict: ww >= dw,
        program: sw.d[ww % dw]
      }
    }

    function fw(ww) {
      return Number(ww.strict) * sw.d.length + sw.d.indexOf(ww.program)
    }

    function Jw(ww) {
      return "" === ww ? [] : ww.split(" ")
    }

    function pw(ww) {
      if (null === ww) return 0;
      if (ww === sw.k) return Dw;
      if (ww === sw.i) return Yw;
      throw new Error(`"${ww}" is not what bloxdSky calls`)
    }

    function Tw(ww) {
      const dw = {
        variantFlags: new Uint16Array(Kw),
        hooks: new Uint8Array(Kw * ow),
        moduleCodes: Array(Kw).fill(""),
        reads: Array(2 * Kw).fill("")
      };
      for (const xw of ww) {
        const ww = fw(xw.key),
          sw = (ww, dw) => null === xw.hooks.surface || xw.reads.fragment.includes(ww) ? 0 : dw;
        dw.variantFlags[ww] = (xw.sceneDepth ? vw : 0) | (xw.movesVertices ? Ow : 0) | (xw.sunShadow ? Ww : 0) | (xw.airShadow ? Sw : 0) | (xw.discards ? Cw : 0) | sw("localPosition", Hw) | sw("enchantSpeed", bw) | sw("enchantTier", mw) | pw(xw.sky) | (xw.noise ? tw : 0) | (xw.stars ? Mw : 0) | (xw.fogsLast ? nw : 0) | (xw.texel ? Vw : 0) | (xw.skyCells ? Iw : 0), dw.hooks[ww * ow] = Pw(xw.hooks.vertex), dw.hooks[ww * ow + 1] = Pw(xw.hooks.surface), dw.hooks[ww * ow + 2] = Pw(xw.hooks.light), dw.moduleCodes[ww] = xw.moduleCode, dw.reads[2 * ww] = xw.reads.vertex.join(" "), dw.reads[2 * ww + 1] = xw.reads.fragment.join(" ")
      }
      if (ww.some((ww => void 0 !== ww.retryModuleCode))) {
        const xw = Array(Kw).fill("");
        for (const dw of ww) xw[fw(dw.key)] = dw.retryModuleCode ?? "";
        dw.moduleCodes.push(...xw)
      }
      return dw
    }

    function Uw(ww) {
      const {
        hooks: dw,
        moduleCodes: xw,
        reads: Hw
      } = ww;
      return Array.from(ww.variantFlags, ((ww, bw) => {
        const mw = bw * ow,
          Nw = xw[Kw + bw];
        return {
          key: Ew(bw),
          hooks: {
            vertex: yw(dw[mw]),
            surface: yw(dw[mw + 1]),
            light: yw(dw[mw + 2])
          },
          moduleCode: xw[bw],
          sceneDepth: 0 !== (ww & vw),
          sunShadow: 0 !== (ww & Ww),
          airShadow: 0 !== (ww & Sw),
          movesVertices: 0 !== (ww & Ow),
          discards: 0 !== (ww & Cw),
          sky: 0 !== (ww & Dw) ? sw.k : 0 !== (ww & Yw) ? sw.i : null,
          noise: 0 !== (ww & tw),
          stars: 0 !== (ww & Mw),
          fogsLast: 0 !== (ww & nw),
          texel: 0 !== (ww & Vw),
          skyCells: 0 !== (ww & Iw),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(xw[bw]),
          reads: {
            vertex: Jw(Hw[2 * bw]),
            fragment: Jw(Hw[2 * bw + 1])
          },
          ...Nw ? {
            retryModuleCode: Nw
          } : {}
        }
      }))
    }
  },
  42504: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Ww,
      F: () => vw,
      H: () => Vw,
      J: () => tw,
      K: () => Mw,
      M: () => nw,
      d: () => Kw,
      f: () => sw,
      g: () => Yw,
      k: () => mw,
      m: () => Iw,
      p: () => Cw,
      q: () => Hw,
      s: () => ow,
      v: () => Sw,
      x: () => Ow
    });
    const sw = 3,
      Kw = 0,
      ow = 1,
      vw = 2,
      Ow = {
        uniform: 3,
        oD: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Ww = 10,
      Sw = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Cw = {
        texture: 14,
        sampler: 15
      },
      Hw = 256,
      bw = "BloxdPackInputs",
      mw = "bloxdPackInputs",
      Dw = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      Yw = 80;

    function tw() {
      const ww = Dw.map((ww => {
          let {
            name: dw,
            type: xw
          } = ww;
          return `    ${dw}: ${xw},\n`
        })).join(""),
        dw = `@group(${sw})`,
        xw = Cw;
      return `struct ${bw} {\n${ww}}\n${dw} @binding(${Kw}) var<uniform> ${mw}: ${bw};\n${dw} @binding(${xw.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${dw} @binding(${xw.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Mw() {
      const ww = new Uint8Array(Hw * Hw * 4);
      for (let dw = 0; dw < ww.length; dw++) {
        let xw = dw ^ dw >>> 16;
        xw = Math.imul(xw, 2146121005), xw ^= xw >>> 15, xw = Math.imul(xw, 2221713035), ww[dw] = (xw ^ xw >>> 16) >>> 24
      }
      return ww
    }

    function nw(ww, dw) {
      const xw = new DataView(ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Yw),
        [sw, Kw, ow, vw, Ow, Ww] = Dw;
      xw.setFloat32(sw.offset, dw.seconds, !0), xw.setUint32(Kw.offset, dw.lit ? 1 : 0, !0);
      for (let Sw = 0; Sw < 3; Sw++) xw.setInt32(ow.offset + 4 * Sw, dw.renderOffset[Sw], !0), xw.setFloat32(vw.offset + 4 * Sw, dw.sunDirection[Sw], !0), xw.setFloat32(Ow.offset + 4 * Sw, dw.eyePosition[Sw], !0), xw.setFloat32(Ww.offset + 4 * Sw, dw.shadowDirection[Sw], !0)
    }

    function Vw(ww) {
      const dw = new Uint32Array(Math.max(1, ww.length));
      return ww.forEach(((ww, xw) => {
        let {
          id: sw,
          rotation: Kw
        } = ww;
        dw[xw] = 65535 & sw | (3 & Kw) << 16
      })), dw
    }
    const Iw = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  55041: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      SHADER_PACK_BUILT_IN_PRESETS: () => Kw.d,
      SHADER_PACK_INPUTS_BINDING: () => vw.d,
      SHADER_PACK_INPUTS_GROUP: () => vw.f,
      SHADER_PACK_INPUTS_SIZE: () => vw.g,
      SHADER_PACK_INPUTS_VAR: () => vw.k,
      SHADER_PACK_MODES: () => vw.m,
      SHADER_PACK_NOISE_BINDINGS: () => vw.p,
      SHADER_PACK_NOISE_SIZE: () => vw.q,
      SHADER_PACK_PROGRAMS: () => sw.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => vw.s,
      SHADER_PACK_SKY_BINDINGS: () => vw.v,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => vw.x,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => vw.B,
      SHADER_PACK_TEXTURES_BINDING: () => vw.F,
      SKY_ACCESSOR: () => sw.f,
      SKY_DEFAULT_ACCESSOR: () => sw.i,
      SKY_HOOK: () => sw.k,
      builtInPresetId: () => Kw.e,
      builtInPresetLevers: () => Kw.g,
      builtInPresetRunsIn: () => Kw.i,
      encodeTextureLayers: () => vw.H,
      flattenVariants: () => ow.b,
      hasPlantlessTwin: () => Kw.m,
      isBuiltInPreset: () => Kw.q,
      isVariantOff: () => sw.l,
      packRunsIn: () => sw.m,
      pagePackRunsIn: () => Kw.s,
      shaderPackInputsWgsl: () => vw.J,
      shaderPackNoiseTexels: () => vw.K,
      shaderPackVariantKeys: () => sw.o,
      variantKeyId: () => sw.q,
      writeShaderPackInputs: () => vw.M
    });
    var sw = xw(6436),
      Kw = xw(6430),
      ow = xw(11002),
      vw = xw(42504)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);