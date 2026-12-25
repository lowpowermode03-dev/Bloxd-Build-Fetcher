export const id = 207;
export const ids = [207];
export const modules = {
  10644: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ct,
      f: () => bt,
      j: () => Ot,
      k: () => ht
    });
    var kt = Bt(6052);
    const St = 8,
      Nt = 3,
      gt = 1,
      Lt = 2,
      Yt = 4,
      Dt = 8,
      dt = 16,
      xt = 32,
      nt = 64,
      Ut = 128,
      Mt = 256,
      it = 512,
      Wt = 1024,
      ft = 2048,
      Kt = 16384,
      Zt = 32768,
      Xt = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kt.l, kt.j];

    function Qt(tt) {
      if (!tt) return 0;
      const rt = Xt.indexOf(tt);
      if (rt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return rt
    }

    function wt(tt) {
      if (0 === tt) return null;
      const rt = Xt[tt];
      if (void 0 === rt) throw new Error(`${tt} is not a shader pack hook function id`);
      return rt
    }

    function ht(tt) {
      const rt = kt.d.length;
      return {
        strict: tt >= rt,
        program: kt.d[tt % rt]
      }
    }

    function Ot(tt) {
      return Number(tt.strict) * kt.d.length + kt.d.indexOf(tt.program)
    }

    function jt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function Pt(tt) {
      if (null === tt) return 0;
      if (tt === kt.l) return Mt;
      if (tt === kt.j) return it;
      throw new Error(`"${tt}" is not what bloxdSky calls`)
    }

    function ct(tt) {
      const rt = {
        variantFlags: new Uint16Array(St),
        hooks: new Uint8Array(St * Nt),
        moduleCodes: Array(St).fill(""),
        reads: Array(2 * St).fill("")
      };
      for (const Bt of tt) {
        const tt = Ot(Bt.key),
          kt = (tt, rt) => null === Bt.hooks.surface || Bt.reads.fragment.includes(tt) ? 0 : rt;
        rt.variantFlags[tt] = (Bt.sceneDepth ? gt : 0) | (Bt.movesVertices ? Lt : 0) | (Bt.sunShadow ? Yt : 0) | (Bt.airShadow ? Dt : 0) | (Bt.discards ? dt : 0) | kt("localPosition", xt) | kt("enchantSpeed", nt) | kt("enchantTier", Ut) | Pt(Bt.sky) | (Bt.noise ? Wt : 0) | (Bt.stars ? ft : 0) | (Bt.texel ? Kt : 0) | (Bt.skyCells ? Zt : 0), rt.hooks[tt * Nt] = Qt(Bt.hooks.vertex), rt.hooks[tt * Nt + 1] = Qt(Bt.hooks.surface), rt.hooks[tt * Nt + 2] = Qt(Bt.hooks.light), rt.moduleCodes[tt] = Bt.moduleCode, rt.reads[2 * tt] = Bt.reads.vertex.join(" "), rt.reads[2 * tt + 1] = Bt.reads.fragment.join(" ")
      }
      if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
        const Bt = Array(St).fill("");
        for (const rt of tt) Bt[Ot(rt.key)] = rt.retryModuleCode ?? "";
        rt.moduleCodes.push(...Bt)
      }
      return rt
    }

    function bt(tt) {
      const {
        hooks: rt,
        moduleCodes: Bt,
        reads: xt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, nt) => {
        const Ut = nt * Nt,
          Xt = Bt[St + nt];
        return {
          key: ht(nt),
          hooks: {
            vertex: wt(rt[Ut]),
            surface: wt(rt[Ut + 1]),
            light: wt(rt[Ut + 2])
          },
          moduleCode: Bt[nt],
          sceneDepth: 0 !== (tt & gt),
          sunShadow: 0 !== (tt & Yt),
          airShadow: 0 !== (tt & Dt),
          movesVertices: 0 !== (tt & Lt),
          discards: 0 !== (tt & dt),
          sky: 0 !== (tt & Mt) ? kt.l : 0 !== (tt & it) ? kt.j : null,
          noise: 0 !== (tt & Wt),
          stars: 0 !== (tt & ft),
          texel: 0 !== (tt & Kt),
          skyCells: 0 !== (tt & Zt),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Bt[nt]),
          reads: {
            vertex: jt(xt[2 * nt]),
            fragment: jt(xt[2 * nt + 1])
          },
          ...Xt ? {
            retryModuleCode: Xt
          } : {}
        }
      }))
    }
  },
  42008: (tt, rt, Bt) => {
    Bt.d(rt, {
      D: () => Lt,
      H: () => Yt,
      K: () => gt,
      M: () => Zt,
      P: () => Wt,
      Q: () => ft,
      R: () => Kt,
      e: () => St,
      i: () => kt,
      k: () => it,
      n: () => Ut,
      o: () => Xt,
      q: () => dt,
      u: () => xt,
      w: () => Nt,
      z: () => Dt
    });
    const kt = 3,
      St = 0,
      Nt = 1,
      gt = 2,
      Lt = {
        uniform: 3,
        cU: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Yt = 10,
      Dt = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      dt = {
        texture: 14,
        sampler: 15
      },
      xt = 256,
      nt = "BloxdPackInputs",
      Ut = "bloxdPackInputs",
      Mt = [{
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
      it = 80;

    function Wt() {
      const tt = Mt.map((tt => {
          let {
            name: rt,
            type: Bt
          } = tt;
          return `    ${rt}: ${Bt},\n`
        })).join(""),
        rt = `@group(${kt})`,
        Bt = dt;
      return `struct ${nt} {\n${tt}}\n${rt} @binding(${St}) var<uniform> ${Ut}: ${nt};\n${rt} @binding(${Bt.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${rt} @binding(${Bt.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function ft() {
      const tt = new Uint8Array(xt * xt * 4);
      for (let rt = 0; rt < tt.length; rt++) {
        let Bt = rt ^ rt >>> 16;
        Bt = Math.imul(Bt, 2146121005), Bt ^= Bt >>> 15, Bt = Math.imul(Bt, 2221713035), tt[rt] = (Bt ^ Bt >>> 16) >>> 24
      }
      return tt
    }

    function Kt(tt, rt) {
      const Bt = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, it),
        [kt, St, Nt, gt, Lt, Yt] = Mt;
      Bt.setFloat32(kt.offset, rt.seconds, !0), Bt.setUint32(St.offset, rt.lit ? 1 : 0, !0);
      for (let Dt = 0; Dt < 3; Dt++) Bt.setInt32(Nt.offset + 4 * Dt, rt.renderOffset[Dt], !0), Bt.setFloat32(gt.offset + 4 * Dt, rt.sunDirection[Dt], !0), Bt.setFloat32(Lt.offset + 4 * Dt, rt.eyePosition[Dt], !0), Bt.setFloat32(Yt.offset + 4 * Dt, rt.shadowDirection[Dt], !0)
    }

    function Zt(tt) {
      const rt = new Uint32Array(Math.max(1, tt.length));
      return tt.forEach(((tt, Bt) => {
        let {
          id: kt,
          rotation: St
        } = tt;
        rt[Bt] = 65535 & kt | (3 & St) << 16
      })), rt
    }
    const Xt = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  54506: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      SHADER_PACK_BUILT_IN_PRESETS: () => St.d,
      SHADER_PACK_INPUTS_BINDING: () => gt.e,
      SHADER_PACK_INPUTS_GROUP: () => gt.i,
      SHADER_PACK_INPUTS_SIZE: () => gt.k,
      SHADER_PACK_INPUTS_VAR: () => gt.n,
      SHADER_PACK_MODES: () => gt.o,
      SHADER_PACK_NOISE_BINDINGS: () => gt.q,
      SHADER_PACK_NOISE_SIZE: () => gt.u,
      SHADER_PACK_PROGRAMS: () => kt.d,
      SHADER_PACK_SCENE_DEPTH_BINDING: () => gt.w,
      SHADER_PACK_SKY_BINDINGS: () => gt.z,
      SHADER_PACK_SUN_SHADOW_BINDINGS: () => gt.D,
      SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => gt.H,
      SHADER_PACK_TEXTURES_BINDING: () => gt.K,
      SKY_ACCESSOR: () => kt.g,
      SKY_DEFAULT_ACCESSOR: () => kt.j,
      SKY_HOOK: () => kt.l,
      builtInPresetId: () => St.e,
      builtInPresetLevers: () => St.g,
      builtInPresetRunsIn: () => St.i,
      encodeTextureLayers: () => gt.M,
      flattenVariants: () => Nt.b,
      hasPlantlessTwin: () => St.l,
      isBuiltInPreset: () => St.n,
      isVariantOff: () => kt.p,
      packRunsIn: () => kt.s,
      pagePackRunsIn: () => St.o,
      shaderPackInputsWgsl: () => gt.P,
      shaderPackNoiseTexels: () => gt.Q,
      shaderPackVariantKeys: () => kt.u,
      variantKeyId: () => kt.y,
      writeShaderPackInputs: () => gt.R
    });
    var kt = Bt(6052),
      St = Bt(6046),
      Nt = Bt(10644),
      gt = Bt(42008)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);