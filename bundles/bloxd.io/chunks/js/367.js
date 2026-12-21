export const id = 367;
export const ids = [367];
export const modules = {
  54470: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      _HDRTextureLoader: () => CE
    });
    var uE = XE(43025);
    class OE {
      static ConvertPanoramaToCubemap(EE, mE, XE, uE) {
        let OE, pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          lE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!EE) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (EE.length != mE * XE * 3) {
          if (EE.length != mE * XE * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          OE = 4
        } else OE = 3;
        return {
          front: this.CreateCubemapTexture(uE, this.FACE_FRONT, EE, mE, XE, pE, lE, OE),
          back: this.CreateCubemapTexture(uE, this.FACE_BACK, EE, mE, XE, pE, lE, OE),
          left: this.CreateCubemapTexture(uE, this.FACE_LEFT, EE, mE, XE, pE, lE, OE),
          right: this.CreateCubemapTexture(uE, this.FACE_RIGHT, EE, mE, XE, pE, lE, OE),
          up: this.CreateCubemapTexture(uE, this.FACE_UP, EE, mE, XE, pE, lE, OE),
          down: this.CreateCubemapTexture(uE, this.FACE_DOWN, EE, mE, XE, pE, lE, OE),
          size: uE,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(EE, mE, XE, uE, OE, pE, lE, UE) {
        const DE = new ArrayBuffer(EE * EE * 4 * 3),
          qE = new Float32Array(DE),
          CE = pE ? Math.max(1, Math.round(uE / 4 / EE)) : 1,
          IE = 1 / CE,
          cE = IE * IE,
          LE = mE[1].subtract(mE[0]).scale(IE / EE),
          ME = mE[3].subtract(mE[2]).scale(IE / EE),
          eE = 1 / EE;
        let AE = 0;
        for (let PE = 0; PE < EE; PE++)
          for (let pE = 0; pE < CE; pE++) {
            let pE = mE[0],
              DE = mE[2];
            for (let mE = 0; mE < EE; mE++)
              for (let IE = 0; IE < CE; IE++) {
                const CE = DE.subtract(pE).scale(AE).add(pE);
                CE.normalize();
                const IE = this.CalcProjectionSpherical(CE, XE, uE, OE, UE, lE);
                qE[PE * EE * 3 + 3 * mE + 0] += IE.r * cE, qE[PE * EE * 3 + 3 * mE + 1] += IE.g * cE, qE[PE * EE * 3 + 3 * mE + 2] += IE.b * cE, pE = pE.add(LE), DE = DE.add(ME)
              }
            AE += eE * IE
          }
        return qE
      }
      static CalcProjectionSpherical(EE, mE, XE, uE, OE, pE) {
        let lE = Math.atan2(EE.z, EE.x);
        const UE = Math.acos(EE.y);
        for (; lE < -Math.PI;) lE += 2 * Math.PI;
        for (; lE > Math.PI;) lE -= 2 * Math.PI;
        let DE = lE / Math.PI;
        const qE = UE / Math.PI;
        DE = .5 * DE + .5;
        let CE = Math.round(DE * XE);
        CE < 0 ? CE = 0 : CE >= XE && (CE = XE - 1);
        let IE = Math.round(qE * uE);
        IE < 0 ? IE = 0 : IE >= uE && (IE = uE - 1);
        const cE = pE ? uE - IE - 1 : IE;
        return {
          r: mE[cE * XE * OE + CE * OE + 0],
          g: mE[cE * XE * OE + CE * OE + 1],
          b: mE[cE * XE * OE + CE * OE + 2]
        }
      }
    }

    function pE(EE, mE, XE, uE, OE, pE) {
      OE > 0 ? (OE = function(EE, mE) {
        return mE > 1023 ? EE * Math.pow(2, 1023) * Math.pow(2, mE - 1023) : mE < -1074 ? EE * Math.pow(2, -1074) * Math.pow(2, mE + 1074) : EE * Math.pow(2, mE)
      }(1, OE - 136), EE[pE + 0] = mE * OE, EE[pE + 1] = XE * OE, EE[pE + 2] = uE * OE) : (EE[pE + 0] = 0, EE[pE + 1] = 0, EE[pE + 2] = 0)
    }

    function lE(EE, mE) {
      let XE, uE = "";
      for (let OE = mE; OE < EE.length - mE && (XE = String.fromCharCode(EE[OE]), "\n" != XE); OE++) uE += XE;
      return uE
    }

    function UE(EE) {
      let mE = lE(EE, 0);
      if ("#" != mE[0] || "?" != mE[1]) throw "Bad HDR Format.";
      let XE = !1,
        uE = !1,
        OE = 0;
      do {
        OE += mE.length + 1, mE = lE(EE, OE), "FORMAT=32-bit_rle_rgbe" == mE ? uE = !0 : 0 == mE.length && (XE = !0)
      } while (!XE);
      if (!uE) throw "HDR Bad header format, unsupported FORMAT";
      OE += mE.length + 1, mE = lE(EE, OE);
      const pE = /^-Y (.*) \+X (.*)$/g.exec(mE);
      if (!pE || pE.length < 3) throw "HDR Bad header format, no size";
      const UE = parseInt(pE[2]),
        DE = parseInt(pE[1]);
      if (UE < 8 || UE > 32767) throw "HDR Bad header format, unsupported size";
      return OE += mE.length + 1, {
        height: DE,
        width: UE,
        dataPosition: OE
      }
    }

    function DE(EE, mE) {
      return function(EE, mE) {
        let XE = mE.height;
        const uE = mE.width;
        let OE, lE, UE, DE, CE, IE, cE, LE, ME = mE.dataPosition;
        const eE = new ArrayBuffer(4 * uE),
          AE = new Uint8Array(eE),
          PE = new ArrayBuffer(mE.width * mE.height * 4 * 3),
          oE = new Float32Array(PE);
        for (; XE > 0;) {
          if (OE = EE[ME++], lE = EE[ME++], UE = EE[ME++], DE = EE[ME++], 2 != OE || 2 != lE || 128 & UE || mE.width < 8 || mE.width > 32767) return qE(EE, mE);
          if ((UE << 8 | DE) != uE) throw "HDR Bad header format, wrong scan line width";
          for (IE = 0, LE = 0; LE < 4; LE++)
            for (cE = (LE + 1) * uE; IE < cE;)
              if (OE = EE[ME++], lE = EE[ME++], OE > 128) {
                if (CE = OE - 128, 0 == CE || CE > cE - IE) throw "HDR Bad Format, bad scanline data (run)";
                for (; CE-- > 0;) AE[IE++] = lE
              } else {
                if (CE = OE, 0 == CE || CE > cE - IE) throw "HDR Bad Format, bad scanline data (non-run)";
                if (AE[IE++] = lE, --CE > 0)
                  for (let mE = 0; mE < CE; mE++) AE[IE++] = EE[ME++]
              } for (LE = 0; LE < uE; LE++) OE = AE[LE], lE = AE[LE + uE], UE = AE[LE + 2 * uE], DE = AE[LE + 3 * uE], pE(oE, OE, lE, UE, DE, (mE.height - XE) * uE * 3 + 3 * LE);
          XE--
        }
        return oE
      }(EE, mE)
    }

    function qE(EE, mE) {
      let XE = mE.height;
      const uE = mE.width;
      let OE, lE, UE, DE, qE, CE = mE.dataPosition;
      const IE = new ArrayBuffer(mE.width * mE.height * 4 * 3),
        cE = new Float32Array(IE);
      for (; XE > 0;) {
        for (qE = 0; qE < mE.width; qE++) OE = EE[CE++], lE = EE[CE++], UE = EE[CE++], DE = EE[CE++], pE(cE, OE, lE, UE, DE, (mE.height - XE) * uE * 3 + 3 * qE);
        XE--
      }
      return cE
    }
    OE.FACE_LEFT = [new uE.s(-1, -1, -1), new uE.s(1, -1, -1), new uE.s(-1, 1, -1), new uE.s(1, 1, -1)], OE.FACE_RIGHT = [new uE.s(1, -1, 1), new uE.s(-1, -1, 1), new uE.s(1, 1, 1), new uE.s(-1, 1, 1)], OE.FACE_FRONT = [new uE.s(1, -1, -1), new uE.s(1, -1, 1), new uE.s(1, 1, -1), new uE.s(1, 1, 1)], OE.FACE_BACK = [new uE.s(-1, -1, 1), new uE.s(-1, -1, -1), new uE.s(-1, 1, 1), new uE.s(-1, 1, -1)], OE.FACE_DOWN = [new uE.s(1, 1, -1), new uE.s(1, 1, 1), new uE.s(-1, 1, -1), new uE.s(-1, 1, 1)], OE.FACE_UP = [new uE.s(-1, -1, -1), new uE.s(-1, -1, 1), new uE.s(1, -1, -1), new uE.s(1, -1, 1)];
    class CE {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(EE, mE, XE) {
        const uE = new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength),
          OE = UE(uE),
          pE = DE(uE, OE),
          lE = OE.width * OE.height,
          qE = new Float32Array(4 * lE);
        for (let UE = 0; UE < lE; UE += 1) qE[4 * UE] = pE[3 * UE], qE[4 * UE + 1] = pE[3 * UE + 1], qE[4 * UE + 2] = pE[3 * UE + 2], qE[4 * UE + 3] = 1;
        XE(OE.width, OE.height, mE.generateMipMaps, !1, (() => {
          const EE = mE.LJ();
          mE.type = 1, mE.format = 5, mE._gammaSpace = !1, EE._uploadDataToTextureDirectly(mE, qE)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);