export const id = 379;
export const ids = [379];
export const modules = {
  55703: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      _HDRTextureLoader: () => nh
    });
    var xh = Bh(43880);
    class Vh {
      static ConvertPanoramaToCubemap(hh, bh, Bh, xh) {
        let Vh, kh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Oh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!hh) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (hh.length != bh * Bh * 3) {
          if (hh.length != bh * Bh * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Vh = 4
        } else Vh = 3;
        return {
          front: this.CreateCubemapTexture(xh, this.FACE_FRONT, hh, bh, Bh, kh, Oh, Vh),
          back: this.CreateCubemapTexture(xh, this.FACE_BACK, hh, bh, Bh, kh, Oh, Vh),
          left: this.CreateCubemapTexture(xh, this.FACE_LEFT, hh, bh, Bh, kh, Oh, Vh),
          right: this.CreateCubemapTexture(xh, this.FACE_RIGHT, hh, bh, Bh, kh, Oh, Vh),
          up: this.CreateCubemapTexture(xh, this.FACE_UP, hh, bh, Bh, kh, Oh, Vh),
          down: this.CreateCubemapTexture(xh, this.FACE_DOWN, hh, bh, Bh, kh, Oh, Vh),
          size: xh,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
        const Zh = new ArrayBuffer(hh * hh * 4 * 3),
          Rh = new Float32Array(Zh),
          nh = kh ? Math.max(1, Math.round(xh / 4 / hh)) : 1,
          oh = 1 / nh,
          Wh = oh * oh,
          Th = bh[1].subtract(bh[0]).scale(oh / hh),
          Hh = bh[3].subtract(bh[2]).scale(oh / hh),
          th = 1 / hh;
        let fh = 0;
        for (let Xh = 0; Xh < hh; Xh++)
          for (let kh = 0; kh < nh; kh++) {
            let kh = bh[0],
              Zh = bh[2];
            for (let bh = 0; bh < hh; bh++)
              for (let oh = 0; oh < nh; oh++) {
                const nh = Zh.subtract(kh).scale(fh).add(kh);
                nh.normalize();
                const oh = this.CalcProjectionSpherical(nh, Bh, xh, Vh, vh, Oh);
                Rh[Xh * hh * 3 + 3 * bh + 0] += oh.r * Wh, Rh[Xh * hh * 3 + 3 * bh + 1] += oh.g * Wh, Rh[Xh * hh * 3 + 3 * bh + 2] += oh.b * Wh, kh = kh.add(Th), Zh = Zh.add(Hh)
              }
            fh += th * oh
          }
        return Rh
      }
      static CalcProjectionSpherical(hh, bh, Bh, xh, Vh, kh) {
        let Oh = Math.atan2(hh.z, hh.x);
        const vh = Math.acos(hh.y);
        for (; Oh < -Math.PI;) Oh += 2 * Math.PI;
        for (; Oh > Math.PI;) Oh -= 2 * Math.PI;
        let Zh = Oh / Math.PI;
        const Rh = vh / Math.PI;
        Zh = .5 * Zh + .5;
        let nh = Math.round(Zh * Bh);
        nh < 0 ? nh = 0 : nh >= Bh && (nh = Bh - 1);
        let oh = Math.round(Rh * xh);
        oh < 0 ? oh = 0 : oh >= xh && (oh = xh - 1);
        const Wh = kh ? xh - oh - 1 : oh;
        return {
          r: bh[Wh * Bh * Vh + nh * Vh + 0],
          g: bh[Wh * Bh * Vh + nh * Vh + 1],
          b: bh[Wh * Bh * Vh + nh * Vh + 2]
        }
      }
    }

    function kh(hh, bh, Bh, xh, Vh, kh) {
      Vh > 0 ? (Vh = function(hh, bh) {
        return bh > 1023 ? hh * Math.pow(2, 1023) * Math.pow(2, bh - 1023) : bh < -1074 ? hh * Math.pow(2, -1074) * Math.pow(2, bh + 1074) : hh * Math.pow(2, bh)
      }(1, Vh - 136), hh[kh + 0] = bh * Vh, hh[kh + 1] = Bh * Vh, hh[kh + 2] = xh * Vh) : (hh[kh + 0] = 0, hh[kh + 1] = 0, hh[kh + 2] = 0)
    }

    function Oh(hh, bh) {
      let Bh, xh = "";
      for (let Vh = bh; Vh < hh.length - bh && (Bh = String.fromCharCode(hh[Vh]), "\n" != Bh); Vh++) xh += Bh;
      return xh
    }

    function vh(hh) {
      let bh = Oh(hh, 0);
      if ("#" != bh[0] || "?" != bh[1]) throw "Bad HDR Format.";
      let Bh = !1,
        xh = !1,
        Vh = 0;
      do {
        Vh += bh.length + 1, bh = Oh(hh, Vh), "FORMAT=32-bit_rle_rgbe" == bh ? xh = !0 : 0 == bh.length && (Bh = !0)
      } while (!Bh);
      if (!xh) throw "HDR Bad header format, unsupported FORMAT";
      Vh += bh.length + 1, bh = Oh(hh, Vh);
      const kh = /^-Y (.*) \+X (.*)$/g.exec(bh);
      if (!kh || kh.length < 3) throw "HDR Bad header format, no size";
      const vh = parseInt(kh[2]),
        Zh = parseInt(kh[1]);
      if (vh < 8 || vh > 32767) throw "HDR Bad header format, unsupported size";
      return Vh += bh.length + 1, {
        height: Zh,
        width: vh,
        dataPosition: Vh
      }
    }

    function Zh(hh, bh) {
      return function(hh, bh) {
        let Bh = bh.height;
        const xh = bh.width;
        let Vh, Oh, vh, Zh, nh, oh, Wh, Th, Hh = bh.dataPosition;
        const th = new ArrayBuffer(4 * xh),
          fh = new Uint8Array(th),
          Xh = new ArrayBuffer(bh.width * bh.height * 4 * 3),
          Kh = new Float32Array(Xh);
        for (; Bh > 0;) {
          if (Vh = hh[Hh++], Oh = hh[Hh++], vh = hh[Hh++], Zh = hh[Hh++], 2 != Vh || 2 != Oh || 128 & vh || bh.width < 8 || bh.width > 32767) return Rh(hh, bh);
          if ((vh << 8 | Zh) != xh) throw "HDR Bad header format, wrong scan line width";
          for (oh = 0, Th = 0; Th < 4; Th++)
            for (Wh = (Th + 1) * xh; oh < Wh;)
              if (Vh = hh[Hh++], Oh = hh[Hh++], Vh > 128) {
                if (nh = Vh - 128, 0 == nh || nh > Wh - oh) throw "HDR Bad Format, bad scanline data (run)";
                for (; nh-- > 0;) fh[oh++] = Oh
              } else {
                if (nh = Vh, 0 == nh || nh > Wh - oh) throw "HDR Bad Format, bad scanline data (non-run)";
                if (fh[oh++] = Oh, --nh > 0)
                  for (let bh = 0; bh < nh; bh++) fh[oh++] = hh[Hh++]
              } for (Th = 0; Th < xh; Th++) Vh = fh[Th], Oh = fh[Th + xh], vh = fh[Th + 2 * xh], Zh = fh[Th + 3 * xh], kh(Kh, Vh, Oh, vh, Zh, (bh.height - Bh) * xh * 3 + 3 * Th);
          Bh--
        }
        return Kh
      }(hh, bh)
    }

    function Rh(hh, bh) {
      let Bh = bh.height;
      const xh = bh.width;
      let Vh, Oh, vh, Zh, Rh, nh = bh.dataPosition;
      const oh = new ArrayBuffer(bh.width * bh.height * 4 * 3),
        Wh = new Float32Array(oh);
      for (; Bh > 0;) {
        for (Rh = 0; Rh < bh.width; Rh++) Vh = hh[nh++], Oh = hh[nh++], vh = hh[nh++], Zh = hh[nh++], kh(Wh, Vh, Oh, vh, Zh, (bh.height - Bh) * xh * 3 + 3 * Rh);
        Bh--
      }
      return Wh
    }
    Vh.FACE_LEFT = [new xh.l(-1, -1, -1), new xh.l(1, -1, -1), new xh.l(-1, 1, -1), new xh.l(1, 1, -1)], Vh.FACE_RIGHT = [new xh.l(1, -1, 1), new xh.l(-1, -1, 1), new xh.l(1, 1, 1), new xh.l(-1, 1, 1)], Vh.FACE_FRONT = [new xh.l(1, -1, -1), new xh.l(1, -1, 1), new xh.l(1, 1, -1), new xh.l(1, 1, 1)], Vh.FACE_BACK = [new xh.l(-1, -1, 1), new xh.l(-1, -1, -1), new xh.l(-1, 1, 1), new xh.l(-1, 1, -1)], Vh.FACE_DOWN = [new xh.l(1, 1, -1), new xh.l(1, 1, 1), new xh.l(-1, 1, -1), new xh.l(-1, 1, 1)], Vh.FACE_UP = [new xh.l(-1, -1, -1), new xh.l(-1, -1, 1), new xh.l(1, -1, -1), new xh.l(1, -1, 1)];
    class nh {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(hh, bh, Bh) {
        const xh = new Uint8Array(hh.buffer, hh.byteOffset, hh.byteLength),
          Vh = vh(xh),
          kh = Zh(xh, Vh),
          Oh = Vh.width * Vh.height,
          Rh = new Float32Array(4 * Oh);
        for (let vh = 0; vh < Oh; vh += 1) Rh[4 * vh] = kh[3 * vh], Rh[4 * vh + 1] = kh[3 * vh + 1], Rh[4 * vh + 2] = kh[3 * vh + 2], Rh[4 * vh + 3] = 1;
        Bh(Vh.width, Vh.height, bh.generateMipMaps, !1, (() => {
          const hh = bh.NK();
          bh.type = 1, bh.format = 5, bh._gammaSpace = !1, hh._uploadDataToTextureDirectly(bh, Rh)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);