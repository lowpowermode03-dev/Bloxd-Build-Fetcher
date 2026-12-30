export const id = 379;
export const ids = [379];
export const modules = {
  55613: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      _HDRTextureLoader: () => Cw
    });
    var sw = xw(43924);
    class Kw {
      static ConvertPanoramaToCubemap(ww, dw, xw, sw) {
        let Kw, ow = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          vw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ww) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ww.length != dw * xw * 3) {
          if (ww.length != dw * xw * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Kw = 4
        } else Kw = 3;
        return {
          front: this.CreateCubemapTexture(sw, this.FACE_FRONT, ww, dw, xw, ow, vw, Kw),
          back: this.CreateCubemapTexture(sw, this.FACE_BACK, ww, dw, xw, ow, vw, Kw),
          left: this.CreateCubemapTexture(sw, this.FACE_LEFT, ww, dw, xw, ow, vw, Kw),
          right: this.CreateCubemapTexture(sw, this.FACE_RIGHT, ww, dw, xw, ow, vw, Kw),
          up: this.CreateCubemapTexture(sw, this.FACE_UP, ww, dw, xw, ow, vw, Kw),
          down: this.CreateCubemapTexture(sw, this.FACE_DOWN, ww, dw, xw, ow, vw, Kw),
          size: sw,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ww, dw, xw, sw, Kw, ow, vw, Ow) {
        const Ww = new ArrayBuffer(ww * ww * 4 * 3),
          Sw = new Float32Array(Ww),
          Cw = ow ? Math.max(1, Math.round(sw / 4 / ww)) : 1,
          Hw = 1 / Cw,
          bw = Hw * Hw,
          mw = dw[1].subtract(dw[0]).scale(Hw / ww),
          Dw = dw[3].subtract(dw[2]).scale(Hw / ww),
          Yw = 1 / ww;
        let tw = 0;
        for (let Mw = 0; Mw < ww; Mw++)
          for (let ow = 0; ow < Cw; ow++) {
            let ow = dw[0],
              Ww = dw[2];
            for (let dw = 0; dw < ww; dw++)
              for (let Hw = 0; Hw < Cw; Hw++) {
                const Cw = Ww.subtract(ow).scale(tw).add(ow);
                Cw.normalize();
                const Hw = this.CalcProjectionSpherical(Cw, xw, sw, Kw, Ow, vw);
                Sw[Mw * ww * 3 + 3 * dw + 0] += Hw.r * bw, Sw[Mw * ww * 3 + 3 * dw + 1] += Hw.g * bw, Sw[Mw * ww * 3 + 3 * dw + 2] += Hw.b * bw, ow = ow.add(mw), Ww = Ww.add(Dw)
              }
            tw += Yw * Hw
          }
        return Sw
      }
      static CalcProjectionSpherical(ww, dw, xw, sw, Kw, ow) {
        let vw = Math.atan2(ww.z, ww.x);
        const Ow = Math.acos(ww.y);
        for (; vw < -Math.PI;) vw += 2 * Math.PI;
        for (; vw > Math.PI;) vw -= 2 * Math.PI;
        let Ww = vw / Math.PI;
        const Sw = Ow / Math.PI;
        Ww = .5 * Ww + .5;
        let Cw = Math.round(Ww * xw);
        Cw < 0 ? Cw = 0 : Cw >= xw && (Cw = xw - 1);
        let Hw = Math.round(Sw * sw);
        Hw < 0 ? Hw = 0 : Hw >= sw && (Hw = sw - 1);
        const bw = ow ? sw - Hw - 1 : Hw;
        return {
          r: dw[bw * xw * Kw + Cw * Kw + 0],
          g: dw[bw * xw * Kw + Cw * Kw + 1],
          b: dw[bw * xw * Kw + Cw * Kw + 2]
        }
      }
    }

    function ow(ww, dw, xw, sw, Kw, ow) {
      Kw > 0 ? (Kw = function(ww, dw) {
        return dw > 1023 ? ww * Math.pow(2, 1023) * Math.pow(2, dw - 1023) : dw < -1074 ? ww * Math.pow(2, -1074) * Math.pow(2, dw + 1074) : ww * Math.pow(2, dw)
      }(1, Kw - 136), ww[ow + 0] = dw * Kw, ww[ow + 1] = xw * Kw, ww[ow + 2] = sw * Kw) : (ww[ow + 0] = 0, ww[ow + 1] = 0, ww[ow + 2] = 0)
    }

    function vw(ww, dw) {
      let xw, sw = "";
      for (let Kw = dw; Kw < ww.length - dw && (xw = String.fromCharCode(ww[Kw]), "\n" != xw); Kw++) sw += xw;
      return sw
    }

    function Ow(ww) {
      let dw = vw(ww, 0);
      if ("#" != dw[0] || "?" != dw[1]) throw "Bad HDR Format.";
      let xw = !1,
        sw = !1,
        Kw = 0;
      do {
        Kw += dw.length + 1, dw = vw(ww, Kw), "FORMAT=32-bit_rle_rgbe" == dw ? sw = !0 : 0 == dw.length && (xw = !0)
      } while (!xw);
      if (!sw) throw "HDR Bad header format, unsupported FORMAT";
      Kw += dw.length + 1, dw = vw(ww, Kw);
      const ow = /^-Y (.*) \+X (.*)$/g.exec(dw);
      if (!ow || ow.length < 3) throw "HDR Bad header format, no size";
      const Ow = parseInt(ow[2]),
        Ww = parseInt(ow[1]);
      if (Ow < 8 || Ow > 32767) throw "HDR Bad header format, unsupported size";
      return Kw += dw.length + 1, {
        height: Ww,
        width: Ow,
        dataPosition: Kw
      }
    }

    function Ww(ww, dw) {
      return function(ww, dw) {
        let xw = dw.height;
        const sw = dw.width;
        let Kw, vw, Ow, Ww, Cw, Hw, bw, mw, Dw = dw.dataPosition;
        const Yw = new ArrayBuffer(4 * sw),
          tw = new Uint8Array(Yw),
          Mw = new ArrayBuffer(dw.width * dw.height * 4 * 3),
          nw = new Float32Array(Mw);
        for (; xw > 0;) {
          if (Kw = ww[Dw++], vw = ww[Dw++], Ow = ww[Dw++], Ww = ww[Dw++], 2 != Kw || 2 != vw || 128 & Ow || dw.width < 8 || dw.width > 32767) return Sw(ww, dw);
          if ((Ow << 8 | Ww) != sw) throw "HDR Bad header format, wrong scan line width";
          for (Hw = 0, mw = 0; mw < 4; mw++)
            for (bw = (mw + 1) * sw; Hw < bw;)
              if (Kw = ww[Dw++], vw = ww[Dw++], Kw > 128) {
                if (Cw = Kw - 128, 0 == Cw || Cw > bw - Hw) throw "HDR Bad Format, bad scanline data (run)";
                for (; Cw-- > 0;) tw[Hw++] = vw
              } else {
                if (Cw = Kw, 0 == Cw || Cw > bw - Hw) throw "HDR Bad Format, bad scanline data (non-run)";
                if (tw[Hw++] = vw, --Cw > 0)
                  for (let dw = 0; dw < Cw; dw++) tw[Hw++] = ww[Dw++]
              } for (mw = 0; mw < sw; mw++) Kw = tw[mw], vw = tw[mw + sw], Ow = tw[mw + 2 * sw], Ww = tw[mw + 3 * sw], ow(nw, Kw, vw, Ow, Ww, (dw.height - xw) * sw * 3 + 3 * mw);
          xw--
        }
        return nw
      }(ww, dw)
    }

    function Sw(ww, dw) {
      let xw = dw.height;
      const sw = dw.width;
      let Kw, vw, Ow, Ww, Sw, Cw = dw.dataPosition;
      const Hw = new ArrayBuffer(dw.width * dw.height * 4 * 3),
        bw = new Float32Array(Hw);
      for (; xw > 0;) {
        for (Sw = 0; Sw < dw.width; Sw++) Kw = ww[Cw++], vw = ww[Cw++], Ow = ww[Cw++], Ww = ww[Cw++], ow(bw, Kw, vw, Ow, Ww, (dw.height - xw) * sw * 3 + 3 * Sw);
        xw--
      }
      return bw
    }
    Kw.FACE_LEFT = [new sw.q(-1, -1, -1), new sw.q(1, -1, -1), new sw.q(-1, 1, -1), new sw.q(1, 1, -1)], Kw.FACE_RIGHT = [new sw.q(1, -1, 1), new sw.q(-1, -1, 1), new sw.q(1, 1, 1), new sw.q(-1, 1, 1)], Kw.FACE_FRONT = [new sw.q(1, -1, -1), new sw.q(1, -1, 1), new sw.q(1, 1, -1), new sw.q(1, 1, 1)], Kw.FACE_BACK = [new sw.q(-1, -1, 1), new sw.q(-1, -1, -1), new sw.q(-1, 1, 1), new sw.q(-1, 1, -1)], Kw.FACE_DOWN = [new sw.q(1, 1, -1), new sw.q(1, 1, 1), new sw.q(-1, 1, -1), new sw.q(-1, 1, 1)], Kw.FACE_UP = [new sw.q(-1, -1, -1), new sw.q(-1, -1, 1), new sw.q(1, -1, -1), new sw.q(1, -1, 1)];
    class Cw {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ww, dw, xw) {
        const sw = new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength),
          Kw = Ow(sw),
          ow = Ww(sw, Kw),
          vw = Kw.width * Kw.height,
          Sw = new Float32Array(4 * vw);
        for (let Ow = 0; Ow < vw; Ow += 1) Sw[4 * Ow] = ow[3 * Ow], Sw[4 * Ow + 1] = ow[3 * Ow + 1], Sw[4 * Ow + 2] = ow[3 * Ow + 2], Sw[4 * Ow + 3] = 1;
        xw(Kw.width, Kw.height, dw.generateMipMaps, !1, (() => {
          const ww = dw.RY();
          dw.type = 1, dw.format = 5, dw._gammaSpace = !1, ww._uploadDataToTextureDirectly(dw, Sw)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);