export const id = 374;
export const ids = [374];
export const modules = {
  55057: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      _HDRTextureLoader: () => NF
    });
    var EF = yF(43564);
    class VF {
      static ConvertPanoramaToCubemap(FF, LF, yF, EF) {
        let VF, UF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ZF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!FF) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (FF.length != LF * yF * 3) {
          if (FF.length != LF * yF * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          VF = 4
        } else VF = 3;
        return {
          front: this.CreateCubemapTexture(EF, this.FACE_FRONT, FF, LF, yF, UF, ZF, VF),
          back: this.CreateCubemapTexture(EF, this.FACE_BACK, FF, LF, yF, UF, ZF, VF),
          left: this.CreateCubemapTexture(EF, this.FACE_LEFT, FF, LF, yF, UF, ZF, VF),
          right: this.CreateCubemapTexture(EF, this.FACE_RIGHT, FF, LF, yF, UF, ZF, VF),
          up: this.CreateCubemapTexture(EF, this.FACE_UP, FF, LF, yF, UF, ZF, VF),
          down: this.CreateCubemapTexture(EF, this.FACE_DOWN, FF, LF, yF, UF, ZF, VF),
          size: EF,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(FF, LF, yF, EF, VF, UF, ZF, pF) {
        const uF = new ArrayBuffer(FF * FF * 4 * 3),
          HF = new Float32Array(uF),
          NF = UF ? Math.max(1, Math.round(EF / 4 / FF)) : 1,
          rF = 1 / NF,
          AF = rF * rF,
          CF = LF[1].subtract(LF[0]).scale(rF / FF),
          JF = LF[3].subtract(LF[2]).scale(rF / FF),
          GF = 1 / FF;
        let eF = 0;
        for (let bF = 0; bF < FF; bF++)
          for (let UF = 0; UF < NF; UF++) {
            let UF = LF[0],
              uF = LF[2];
            for (let LF = 0; LF < FF; LF++)
              for (let rF = 0; rF < NF; rF++) {
                const NF = uF.subtract(UF).scale(eF).add(UF);
                NF.normalize();
                const rF = this.CalcProjectionSpherical(NF, yF, EF, VF, pF, ZF);
                HF[bF * FF * 3 + 3 * LF + 0] += rF.r * AF, HF[bF * FF * 3 + 3 * LF + 1] += rF.g * AF, HF[bF * FF * 3 + 3 * LF + 2] += rF.b * AF, UF = UF.add(CF), uF = uF.add(JF)
              }
            eF += GF * rF
          }
        return HF
      }
      static CalcProjectionSpherical(FF, LF, yF, EF, VF, UF) {
        let ZF = Math.atan2(FF.z, FF.x);
        const pF = Math.acos(FF.y);
        for (; ZF < -Math.PI;) ZF += 2 * Math.PI;
        for (; ZF > Math.PI;) ZF -= 2 * Math.PI;
        let uF = ZF / Math.PI;
        const HF = pF / Math.PI;
        uF = .5 * uF + .5;
        let NF = Math.round(uF * yF);
        NF < 0 ? NF = 0 : NF >= yF && (NF = yF - 1);
        let rF = Math.round(HF * EF);
        rF < 0 ? rF = 0 : rF >= EF && (rF = EF - 1);
        const AF = UF ? EF - rF - 1 : rF;
        return {
          r: LF[AF * yF * VF + NF * VF + 0],
          g: LF[AF * yF * VF + NF * VF + 1],
          b: LF[AF * yF * VF + NF * VF + 2]
        }
      }
    }

    function UF(FF, LF, yF, EF, VF, UF) {
      VF > 0 ? (VF = function(FF, LF) {
        return LF > 1023 ? FF * Math.pow(2, 1023) * Math.pow(2, LF - 1023) : LF < -1074 ? FF * Math.pow(2, -1074) * Math.pow(2, LF + 1074) : FF * Math.pow(2, LF)
      }(1, VF - 136), FF[UF + 0] = LF * VF, FF[UF + 1] = yF * VF, FF[UF + 2] = EF * VF) : (FF[UF + 0] = 0, FF[UF + 1] = 0, FF[UF + 2] = 0)
    }

    function ZF(FF, LF) {
      let yF, EF = "";
      for (let VF = LF; VF < FF.length - LF && (yF = String.fromCharCode(FF[VF]), "\n" != yF); VF++) EF += yF;
      return EF
    }

    function pF(FF) {
      let LF = ZF(FF, 0);
      if ("#" != LF[0] || "?" != LF[1]) throw "Bad HDR Format.";
      let yF = !1,
        EF = !1,
        VF = 0;
      do {
        VF += LF.length + 1, LF = ZF(FF, VF), "FORMAT=32-bit_rle_rgbe" == LF ? EF = !0 : 0 == LF.length && (yF = !0)
      } while (!yF);
      if (!EF) throw "HDR Bad header format, unsupported FORMAT";
      VF += LF.length + 1, LF = ZF(FF, VF);
      const UF = /^-Y (.*) \+X (.*)$/g.exec(LF);
      if (!UF || UF.length < 3) throw "HDR Bad header format, no size";
      const pF = parseInt(UF[2]),
        uF = parseInt(UF[1]);
      if (pF < 8 || pF > 32767) throw "HDR Bad header format, unsupported size";
      return VF += LF.length + 1, {
        height: uF,
        width: pF,
        dataPosition: VF
      }
    }

    function uF(FF, LF) {
      return function(FF, LF) {
        let yF = LF.height;
        const EF = LF.width;
        let VF, ZF, pF, uF, NF, rF, AF, CF, JF = LF.dataPosition;
        const GF = new ArrayBuffer(4 * EF),
          eF = new Uint8Array(GF),
          bF = new ArrayBuffer(LF.width * LF.height * 4 * 3),
          vF = new Float32Array(bF);
        for (; yF > 0;) {
          if (VF = FF[JF++], ZF = FF[JF++], pF = FF[JF++], uF = FF[JF++], 2 != VF || 2 != ZF || 128 & pF || LF.width < 8 || LF.width > 32767) return HF(FF, LF);
          if ((pF << 8 | uF) != EF) throw "HDR Bad header format, wrong scan line width";
          for (rF = 0, CF = 0; CF < 4; CF++)
            for (AF = (CF + 1) * EF; rF < AF;)
              if (VF = FF[JF++], ZF = FF[JF++], VF > 128) {
                if (NF = VF - 128, 0 == NF || NF > AF - rF) throw "HDR Bad Format, bad scanline data (run)";
                for (; NF-- > 0;) eF[rF++] = ZF
              } else {
                if (NF = VF, 0 == NF || NF > AF - rF) throw "HDR Bad Format, bad scanline data (non-run)";
                if (eF[rF++] = ZF, --NF > 0)
                  for (let LF = 0; LF < NF; LF++) eF[rF++] = FF[JF++]
              } for (CF = 0; CF < EF; CF++) VF = eF[CF], ZF = eF[CF + EF], pF = eF[CF + 2 * EF], uF = eF[CF + 3 * EF], UF(vF, VF, ZF, pF, uF, (LF.height - yF) * EF * 3 + 3 * CF);
          yF--
        }
        return vF
      }(FF, LF)
    }

    function HF(FF, LF) {
      let yF = LF.height;
      const EF = LF.width;
      let VF, ZF, pF, uF, HF, NF = LF.dataPosition;
      const rF = new ArrayBuffer(LF.width * LF.height * 4 * 3),
        AF = new Float32Array(rF);
      for (; yF > 0;) {
        for (HF = 0; HF < LF.width; HF++) VF = FF[NF++], ZF = FF[NF++], pF = FF[NF++], uF = FF[NF++], UF(AF, VF, ZF, pF, uF, (LF.height - yF) * EF * 3 + 3 * HF);
        yF--
      }
      return AF
    }
    VF.FACE_LEFT = [new EF.t(-1, -1, -1), new EF.t(1, -1, -1), new EF.t(-1, 1, -1), new EF.t(1, 1, -1)], VF.FACE_RIGHT = [new EF.t(1, -1, 1), new EF.t(-1, -1, 1), new EF.t(1, 1, 1), new EF.t(-1, 1, 1)], VF.FACE_FRONT = [new EF.t(1, -1, -1), new EF.t(1, -1, 1), new EF.t(1, 1, -1), new EF.t(1, 1, 1)], VF.FACE_BACK = [new EF.t(-1, -1, 1), new EF.t(-1, -1, -1), new EF.t(-1, 1, 1), new EF.t(-1, 1, -1)], VF.FACE_DOWN = [new EF.t(1, 1, -1), new EF.t(1, 1, 1), new EF.t(-1, 1, -1), new EF.t(-1, 1, 1)], VF.FACE_UP = [new EF.t(-1, -1, -1), new EF.t(-1, -1, 1), new EF.t(1, -1, -1), new EF.t(1, -1, 1)];
    class NF {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(FF, LF, yF) {
        const EF = new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength),
          VF = pF(EF),
          UF = uF(EF, VF),
          ZF = VF.width * VF.height,
          HF = new Float32Array(4 * ZF);
        for (let pF = 0; pF < ZF; pF += 1) HF[4 * pF] = UF[3 * pF], HF[4 * pF + 1] = UF[3 * pF + 1], HF[4 * pF + 2] = UF[3 * pF + 2], HF[4 * pF + 3] = 1;
        yF(VF.width, VF.height, LF.generateMipMaps, !1, (() => {
          const FF = LF.pG();
          LF.type = 1, LF.format = 5, LF._gammaSpace = !1, FF._uploadDataToTextureDirectly(LF, HF)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);