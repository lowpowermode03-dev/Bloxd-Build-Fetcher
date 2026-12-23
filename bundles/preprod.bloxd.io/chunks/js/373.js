export const id = 373;
export const ids = [373];
export const modules = {
  54886: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      _HDRTextureLoader: () => dV
    });
    var kV = FV(43467);
    class iV {
      static ConvertPanoramaToCubemap(VV, GV, FV, kV) {
        let iV, lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!VV) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (VV.length != GV * FV * 3) {
          if (VV.length != GV * FV * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          iV = 4
        } else iV = 3;
        return {
          front: this.CreateCubemapTexture(kV, this.FACE_FRONT, VV, GV, FV, lV, fV, iV),
          back: this.CreateCubemapTexture(kV, this.FACE_BACK, VV, GV, FV, lV, fV, iV),
          left: this.CreateCubemapTexture(kV, this.FACE_LEFT, VV, GV, FV, lV, fV, iV),
          right: this.CreateCubemapTexture(kV, this.FACE_RIGHT, VV, GV, FV, lV, fV, iV),
          up: this.CreateCubemapTexture(kV, this.FACE_UP, VV, GV, FV, lV, fV, iV),
          down: this.CreateCubemapTexture(kV, this.FACE_DOWN, VV, GV, FV, lV, fV, iV),
          size: kV,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(VV, GV, FV, kV, iV, lV, fV, KV) {
        const yV = new ArrayBuffer(VV * VV * 4 * 3),
          IV = new Float32Array(yV),
          dV = lV ? Math.max(1, Math.round(kV / 4 / VV)) : 1,
          XV = 1 / dV,
          MV = XV * XV,
          LV = GV[1].subtract(GV[0]).scale(XV / VV),
          jV = GV[3].subtract(GV[2]).scale(XV / VV),
          RV = 1 / VV;
        let eV = 0;
        for (let gV = 0; gV < VV; gV++)
          for (let lV = 0; lV < dV; lV++) {
            let lV = GV[0],
              yV = GV[2];
            for (let GV = 0; GV < VV; GV++)
              for (let XV = 0; XV < dV; XV++) {
                const dV = yV.subtract(lV).scale(eV).add(lV);
                dV.normalize();
                const XV = this.CalcProjectionSpherical(dV, FV, kV, iV, KV, fV);
                IV[gV * VV * 3 + 3 * GV + 0] += XV.r * MV, IV[gV * VV * 3 + 3 * GV + 1] += XV.g * MV, IV[gV * VV * 3 + 3 * GV + 2] += XV.b * MV, lV = lV.add(LV), yV = yV.add(jV)
              }
            eV += RV * XV
          }
        return IV
      }
      static CalcProjectionSpherical(VV, GV, FV, kV, iV, lV) {
        let fV = Math.atan2(VV.z, VV.x);
        const KV = Math.acos(VV.y);
        for (; fV < -Math.PI;) fV += 2 * Math.PI;
        for (; fV > Math.PI;) fV -= 2 * Math.PI;
        let yV = fV / Math.PI;
        const IV = KV / Math.PI;
        yV = .5 * yV + .5;
        let dV = Math.round(yV * FV);
        dV < 0 ? dV = 0 : dV >= FV && (dV = FV - 1);
        let XV = Math.round(IV * kV);
        XV < 0 ? XV = 0 : XV >= kV && (XV = kV - 1);
        const MV = lV ? kV - XV - 1 : XV;
        return {
          r: GV[MV * FV * iV + dV * iV + 0],
          g: GV[MV * FV * iV + dV * iV + 1],
          b: GV[MV * FV * iV + dV * iV + 2]
        }
      }
    }

    function lV(VV, GV, FV, kV, iV, lV) {
      iV > 0 ? (iV = function(VV, GV) {
        return GV > 1023 ? VV * Math.pow(2, 1023) * Math.pow(2, GV - 1023) : GV < -1074 ? VV * Math.pow(2, -1074) * Math.pow(2, GV + 1074) : VV * Math.pow(2, GV)
      }(1, iV - 136), VV[lV + 0] = GV * iV, VV[lV + 1] = FV * iV, VV[lV + 2] = kV * iV) : (VV[lV + 0] = 0, VV[lV + 1] = 0, VV[lV + 2] = 0)
    }

    function fV(VV, GV) {
      let FV, kV = "";
      for (let iV = GV; iV < VV.length - GV && (FV = String.fromCharCode(VV[iV]), "\n" != FV); iV++) kV += FV;
      return kV
    }

    function KV(VV) {
      let GV = fV(VV, 0);
      if ("#" != GV[0] || "?" != GV[1]) throw "Bad HDR Format.";
      let FV = !1,
        kV = !1,
        iV = 0;
      do {
        iV += GV.length + 1, GV = fV(VV, iV), "FORMAT=32-bit_rle_rgbe" == GV ? kV = !0 : 0 == GV.length && (FV = !0)
      } while (!FV);
      if (!kV) throw "HDR Bad header format, unsupported FORMAT";
      iV += GV.length + 1, GV = fV(VV, iV);
      const lV = /^-Y (.*) \+X (.*)$/g.exec(GV);
      if (!lV || lV.length < 3) throw "HDR Bad header format, no size";
      const KV = parseInt(lV[2]),
        yV = parseInt(lV[1]);
      if (KV < 8 || KV > 32767) throw "HDR Bad header format, unsupported size";
      return iV += GV.length + 1, {
        height: yV,
        width: KV,
        dataPosition: iV
      }
    }

    function yV(VV, GV) {
      return function(VV, GV) {
        let FV = GV.height;
        const kV = GV.width;
        let iV, fV, KV, yV, dV, XV, MV, LV, jV = GV.dataPosition;
        const RV = new ArrayBuffer(4 * kV),
          eV = new Uint8Array(RV),
          gV = new ArrayBuffer(GV.width * GV.height * 4 * 3),
          YV = new Float32Array(gV);
        for (; FV > 0;) {
          if (iV = VV[jV++], fV = VV[jV++], KV = VV[jV++], yV = VV[jV++], 2 != iV || 2 != fV || 128 & KV || GV.width < 8 || GV.width > 32767) return IV(VV, GV);
          if ((KV << 8 | yV) != kV) throw "HDR Bad header format, wrong scan line width";
          for (XV = 0, LV = 0; LV < 4; LV++)
            for (MV = (LV + 1) * kV; XV < MV;)
              if (iV = VV[jV++], fV = VV[jV++], iV > 128) {
                if (dV = iV - 128, 0 == dV || dV > MV - XV) throw "HDR Bad Format, bad scanline data (run)";
                for (; dV-- > 0;) eV[XV++] = fV
              } else {
                if (dV = iV, 0 == dV || dV > MV - XV) throw "HDR Bad Format, bad scanline data (non-run)";
                if (eV[XV++] = fV, --dV > 0)
                  for (let GV = 0; GV < dV; GV++) eV[XV++] = VV[jV++]
              } for (LV = 0; LV < kV; LV++) iV = eV[LV], fV = eV[LV + kV], KV = eV[LV + 2 * kV], yV = eV[LV + 3 * kV], lV(YV, iV, fV, KV, yV, (GV.height - FV) * kV * 3 + 3 * LV);
          FV--
        }
        return YV
      }(VV, GV)
    }

    function IV(VV, GV) {
      let FV = GV.height;
      const kV = GV.width;
      let iV, fV, KV, yV, IV, dV = GV.dataPosition;
      const XV = new ArrayBuffer(GV.width * GV.height * 4 * 3),
        MV = new Float32Array(XV);
      for (; FV > 0;) {
        for (IV = 0; IV < GV.width; IV++) iV = VV[dV++], fV = VV[dV++], KV = VV[dV++], yV = VV[dV++], lV(MV, iV, fV, KV, yV, (GV.height - FV) * kV * 3 + 3 * IV);
        FV--
      }
      return MV
    }
    iV.FACE_LEFT = [new kV.q(-1, -1, -1), new kV.q(1, -1, -1), new kV.q(-1, 1, -1), new kV.q(1, 1, -1)], iV.FACE_RIGHT = [new kV.q(1, -1, 1), new kV.q(-1, -1, 1), new kV.q(1, 1, 1), new kV.q(-1, 1, 1)], iV.FACE_FRONT = [new kV.q(1, -1, -1), new kV.q(1, -1, 1), new kV.q(1, 1, -1), new kV.q(1, 1, 1)], iV.FACE_BACK = [new kV.q(-1, -1, 1), new kV.q(-1, -1, -1), new kV.q(-1, 1, 1), new kV.q(-1, 1, -1)], iV.FACE_DOWN = [new kV.q(1, 1, -1), new kV.q(1, 1, 1), new kV.q(-1, 1, -1), new kV.q(-1, 1, 1)], iV.FACE_UP = [new kV.q(-1, -1, -1), new kV.q(-1, -1, 1), new kV.q(1, -1, -1), new kV.q(1, -1, 1)];
    class dV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(VV, GV, FV) {
        const kV = new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength),
          iV = KV(kV),
          lV = yV(kV, iV),
          fV = iV.width * iV.height,
          IV = new Float32Array(4 * fV);
        for (let KV = 0; KV < fV; KV += 1) IV[4 * KV] = lV[3 * KV], IV[4 * KV + 1] = lV[3 * KV + 1], IV[4 * KV + 2] = lV[3 * KV + 2], IV[4 * KV + 3] = 1;
        FV(iV.width, iV.height, GV.generateMipMaps, !1, (() => {
          const VV = GV.JR();
          GV.type = 1, GV.format = 5, GV._gammaSpace = !1, VV._uploadDataToTextureDirectly(GV, IV)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);