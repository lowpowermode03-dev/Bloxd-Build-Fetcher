export const id = 379;
export const ids = [379];
export const modules = {
  55759: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      _HDRTextureLoader: () => WK
    });
    var pK = iK(43891);
    class aK {
      static ConvertPanoramaToCubemap(KK, wK, iK, pK) {
        let aK, AK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          XK = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!KK) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (KK.length != wK * iK * 3) {
          if (KK.length != wK * iK * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          aK = 4
        } else aK = 3;
        return {
          front: this.CreateCubemapTexture(pK, this.FACE_FRONT, KK, wK, iK, AK, XK, aK),
          back: this.CreateCubemapTexture(pK, this.FACE_BACK, KK, wK, iK, AK, XK, aK),
          left: this.CreateCubemapTexture(pK, this.FACE_LEFT, KK, wK, iK, AK, XK, aK),
          right: this.CreateCubemapTexture(pK, this.FACE_RIGHT, KK, wK, iK, AK, XK, aK),
          up: this.CreateCubemapTexture(pK, this.FACE_UP, KK, wK, iK, AK, XK, aK),
          down: this.CreateCubemapTexture(pK, this.FACE_DOWN, KK, wK, iK, AK, XK, aK),
          size: pK,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(KK, wK, iK, pK, aK, AK, XK, VK) {
        const rK = new ArrayBuffer(KK * KK * 4 * 3),
          QK = new Float32Array(rK),
          WK = AK ? Math.max(1, Math.round(pK / 4 / KK)) : 1,
          UK = 1 / WK,
          vK = UK * UK,
          sK = wK[1].subtract(wK[0]).scale(UK / KK),
          jK = wK[3].subtract(wK[2]).scale(UK / KK),
          tK = 1 / KK;
        let RK = 0;
        for (let cK = 0; cK < KK; cK++)
          for (let AK = 0; AK < WK; AK++) {
            let AK = wK[0],
              rK = wK[2];
            for (let wK = 0; wK < KK; wK++)
              for (let UK = 0; UK < WK; UK++) {
                const WK = rK.subtract(AK).scale(RK).add(AK);
                WK.normalize();
                const UK = this.CalcProjectionSpherical(WK, iK, pK, aK, VK, XK);
                QK[cK * KK * 3 + 3 * wK + 0] += UK.r * vK, QK[cK * KK * 3 + 3 * wK + 1] += UK.g * vK, QK[cK * KK * 3 + 3 * wK + 2] += UK.b * vK, AK = AK.add(sK), rK = rK.add(jK)
              }
            RK += tK * UK
          }
        return QK
      }
      static CalcProjectionSpherical(KK, wK, iK, pK, aK, AK) {
        let XK = Math.atan2(KK.z, KK.x);
        const VK = Math.acos(KK.y);
        for (; XK < -Math.PI;) XK += 2 * Math.PI;
        for (; XK > Math.PI;) XK -= 2 * Math.PI;
        let rK = XK / Math.PI;
        const QK = VK / Math.PI;
        rK = .5 * rK + .5;
        let WK = Math.round(rK * iK);
        WK < 0 ? WK = 0 : WK >= iK && (WK = iK - 1);
        let UK = Math.round(QK * pK);
        UK < 0 ? UK = 0 : UK >= pK && (UK = pK - 1);
        const vK = AK ? pK - UK - 1 : UK;
        return {
          r: wK[vK * iK * aK + WK * aK + 0],
          g: wK[vK * iK * aK + WK * aK + 1],
          b: wK[vK * iK * aK + WK * aK + 2]
        }
      }
    }

    function AK(KK, wK, iK, pK, aK, AK) {
      aK > 0 ? (aK = function(KK, wK) {
        return wK > 1023 ? KK * Math.pow(2, 1023) * Math.pow(2, wK - 1023) : wK < -1074 ? KK * Math.pow(2, -1074) * Math.pow(2, wK + 1074) : KK * Math.pow(2, wK)
      }(1, aK - 136), KK[AK + 0] = wK * aK, KK[AK + 1] = iK * aK, KK[AK + 2] = pK * aK) : (KK[AK + 0] = 0, KK[AK + 1] = 0, KK[AK + 2] = 0)
    }

    function XK(KK, wK) {
      let iK, pK = "";
      for (let aK = wK; aK < KK.length - wK && (iK = String.fromCharCode(KK[aK]), "\n" != iK); aK++) pK += iK;
      return pK
    }

    function VK(KK) {
      let wK = XK(KK, 0);
      if ("#" != wK[0] || "?" != wK[1]) throw "Bad HDR Format.";
      let iK = !1,
        pK = !1,
        aK = 0;
      do {
        aK += wK.length + 1, wK = XK(KK, aK), "FORMAT=32-bit_rle_rgbe" == wK ? pK = !0 : 0 == wK.length && (iK = !0)
      } while (!iK);
      if (!pK) throw "HDR Bad header format, unsupported FORMAT";
      aK += wK.length + 1, wK = XK(KK, aK);
      const AK = /^-Y (.*) \+X (.*)$/g.exec(wK);
      if (!AK || AK.length < 3) throw "HDR Bad header format, no size";
      const VK = parseInt(AK[2]),
        rK = parseInt(AK[1]);
      if (VK < 8 || VK > 32767) throw "HDR Bad header format, unsupported size";
      return aK += wK.length + 1, {
        height: rK,
        width: VK,
        dataPosition: aK
      }
    }

    function rK(KK, wK) {
      return function(KK, wK) {
        let iK = wK.height;
        const pK = wK.width;
        let aK, XK, VK, rK, WK, UK, vK, sK, jK = wK.dataPosition;
        const tK = new ArrayBuffer(4 * pK),
          RK = new Uint8Array(tK),
          cK = new ArrayBuffer(wK.width * wK.height * 4 * 3),
          PK = new Float32Array(cK);
        for (; iK > 0;) {
          if (aK = KK[jK++], XK = KK[jK++], VK = KK[jK++], rK = KK[jK++], 2 != aK || 2 != XK || 128 & VK || wK.width < 8 || wK.width > 32767) return QK(KK, wK);
          if ((VK << 8 | rK) != pK) throw "HDR Bad header format, wrong scan line width";
          for (UK = 0, sK = 0; sK < 4; sK++)
            for (vK = (sK + 1) * pK; UK < vK;)
              if (aK = KK[jK++], XK = KK[jK++], aK > 128) {
                if (WK = aK - 128, 0 == WK || WK > vK - UK) throw "HDR Bad Format, bad scanline data (run)";
                for (; WK-- > 0;) RK[UK++] = XK
              } else {
                if (WK = aK, 0 == WK || WK > vK - UK) throw "HDR Bad Format, bad scanline data (non-run)";
                if (RK[UK++] = XK, --WK > 0)
                  for (let wK = 0; wK < WK; wK++) RK[UK++] = KK[jK++]
              } for (sK = 0; sK < pK; sK++) aK = RK[sK], XK = RK[sK + pK], VK = RK[sK + 2 * pK], rK = RK[sK + 3 * pK], AK(PK, aK, XK, VK, rK, (wK.height - iK) * pK * 3 + 3 * sK);
          iK--
        }
        return PK
      }(KK, wK)
    }

    function QK(KK, wK) {
      let iK = wK.height;
      const pK = wK.width;
      let aK, XK, VK, rK, QK, WK = wK.dataPosition;
      const UK = new ArrayBuffer(wK.width * wK.height * 4 * 3),
        vK = new Float32Array(UK);
      for (; iK > 0;) {
        for (QK = 0; QK < wK.width; QK++) aK = KK[WK++], XK = KK[WK++], VK = KK[WK++], rK = KK[WK++], AK(vK, aK, XK, VK, rK, (wK.height - iK) * pK * 3 + 3 * QK);
        iK--
      }
      return vK
    }
    aK.FACE_LEFT = [new pK.o(-1, -1, -1), new pK.o(1, -1, -1), new pK.o(-1, 1, -1), new pK.o(1, 1, -1)], aK.FACE_RIGHT = [new pK.o(1, -1, 1), new pK.o(-1, -1, 1), new pK.o(1, 1, 1), new pK.o(-1, 1, 1)], aK.FACE_FRONT = [new pK.o(1, -1, -1), new pK.o(1, -1, 1), new pK.o(1, 1, -1), new pK.o(1, 1, 1)], aK.FACE_BACK = [new pK.o(-1, -1, 1), new pK.o(-1, -1, -1), new pK.o(-1, 1, 1), new pK.o(-1, 1, -1)], aK.FACE_DOWN = [new pK.o(1, 1, -1), new pK.o(1, 1, 1), new pK.o(-1, 1, -1), new pK.o(-1, 1, 1)], aK.FACE_UP = [new pK.o(-1, -1, -1), new pK.o(-1, -1, 1), new pK.o(1, -1, -1), new pK.o(1, -1, 1)];
    class WK {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(KK, wK, iK) {
        const pK = new Uint8Array(KK.buffer, KK.byteOffset, KK.byteLength),
          aK = VK(pK),
          AK = rK(pK, aK),
          XK = aK.width * aK.height,
          QK = new Float32Array(4 * XK);
        for (let VK = 0; VK < XK; VK += 1) QK[4 * VK] = AK[3 * VK], QK[4 * VK + 1] = AK[3 * VK + 1], QK[4 * VK + 2] = AK[3 * VK + 2], QK[4 * VK + 3] = 1;
        iK(aK.width, aK.height, wK.generateMipMaps, !1, (() => {
          const KK = wK.RY();
          wK.type = 1, wK.format = 5, wK._gammaSpace = !1, KK._uploadDataToTextureDirectly(wK, QK)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);