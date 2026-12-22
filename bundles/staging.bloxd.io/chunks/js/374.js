export const id = 374;
export const ids = [374];
export const modules = {
  55153: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      _HDRTextureLoader: () => uI
    });
    var AI = eI(43439);
    class XI {
      static ConvertPanoramaToCubemap(II, LI, eI, AI) {
        let XI, aI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          KI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!II) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (II.length != LI * eI * 3) {
          if (II.length != LI * eI * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          XI = 4
        } else XI = 3;
        return {
          front: this.CreateCubemapTexture(AI, this.FACE_FRONT, II, LI, eI, aI, KI, XI),
          back: this.CreateCubemapTexture(AI, this.FACE_BACK, II, LI, eI, aI, KI, XI),
          left: this.CreateCubemapTexture(AI, this.FACE_LEFT, II, LI, eI, aI, KI, XI),
          right: this.CreateCubemapTexture(AI, this.FACE_RIGHT, II, LI, eI, aI, KI, XI),
          up: this.CreateCubemapTexture(AI, this.FACE_UP, II, LI, eI, aI, KI, XI),
          down: this.CreateCubemapTexture(AI, this.FACE_DOWN, II, LI, eI, aI, KI, XI),
          size: AI,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(II, LI, eI, AI, XI, aI, KI, SI) {
        const fI = new ArrayBuffer(II * II * 4 * 3),
          GI = new Float32Array(fI),
          uI = aI ? Math.max(1, Math.round(AI / 4 / II)) : 1,
          yI = 1 / uI,
          TI = yI * yI,
          HI = LI[1].subtract(LI[0]).scale(yI / II),
          vI = LI[3].subtract(LI[2]).scale(yI / II),
          cI = 1 / II;
        let JI = 0;
        for (let BI = 0; BI < II; BI++)
          for (let aI = 0; aI < uI; aI++) {
            let aI = LI[0],
              fI = LI[2];
            for (let LI = 0; LI < II; LI++)
              for (let yI = 0; yI < uI; yI++) {
                const uI = fI.subtract(aI).scale(JI).add(aI);
                uI.normalize();
                const yI = this.CalcProjectionSpherical(uI, eI, AI, XI, SI, KI);
                GI[BI * II * 3 + 3 * LI + 0] += yI.r * TI, GI[BI * II * 3 + 3 * LI + 1] += yI.g * TI, GI[BI * II * 3 + 3 * LI + 2] += yI.b * TI, aI = aI.add(HI), fI = fI.add(vI)
              }
            JI += cI * yI
          }
        return GI
      }
      static CalcProjectionSpherical(II, LI, eI, AI, XI, aI) {
        let KI = Math.atan2(II.z, II.x);
        const SI = Math.acos(II.y);
        for (; KI < -Math.PI;) KI += 2 * Math.PI;
        for (; KI > Math.PI;) KI -= 2 * Math.PI;
        let fI = KI / Math.PI;
        const GI = SI / Math.PI;
        fI = .5 * fI + .5;
        let uI = Math.round(fI * eI);
        uI < 0 ? uI = 0 : uI >= eI && (uI = eI - 1);
        let yI = Math.round(GI * AI);
        yI < 0 ? yI = 0 : yI >= AI && (yI = AI - 1);
        const TI = aI ? AI - yI - 1 : yI;
        return {
          r: LI[TI * eI * XI + uI * XI + 0],
          g: LI[TI * eI * XI + uI * XI + 1],
          b: LI[TI * eI * XI + uI * XI + 2]
        }
      }
    }

    function aI(II, LI, eI, AI, XI, aI) {
      XI > 0 ? (XI = function(II, LI) {
        return LI > 1023 ? II * Math.pow(2, 1023) * Math.pow(2, LI - 1023) : LI < -1074 ? II * Math.pow(2, -1074) * Math.pow(2, LI + 1074) : II * Math.pow(2, LI)
      }(1, XI - 136), II[aI + 0] = LI * XI, II[aI + 1] = eI * XI, II[aI + 2] = AI * XI) : (II[aI + 0] = 0, II[aI + 1] = 0, II[aI + 2] = 0)
    }

    function KI(II, LI) {
      let eI, AI = "";
      for (let XI = LI; XI < II.length - LI && (eI = String.fromCharCode(II[XI]), "\n" != eI); XI++) AI += eI;
      return AI
    }

    function SI(II) {
      let LI = KI(II, 0);
      if ("#" != LI[0] || "?" != LI[1]) throw "Bad HDR Format.";
      let eI = !1,
        AI = !1,
        XI = 0;
      do {
        XI += LI.length + 1, LI = KI(II, XI), "FORMAT=32-bit_rle_rgbe" == LI ? AI = !0 : 0 == LI.length && (eI = !0)
      } while (!eI);
      if (!AI) throw "HDR Bad header format, unsupported FORMAT";
      XI += LI.length + 1, LI = KI(II, XI);
      const aI = /^-Y (.*) \+X (.*)$/g.exec(LI);
      if (!aI || aI.length < 3) throw "HDR Bad header format, no size";
      const SI = parseInt(aI[2]),
        fI = parseInt(aI[1]);
      if (SI < 8 || SI > 32767) throw "HDR Bad header format, unsupported size";
      return XI += LI.length + 1, {
        height: fI,
        width: SI,
        dataPosition: XI
      }
    }

    function fI(II, LI) {
      return function(II, LI) {
        let eI = LI.height;
        const AI = LI.width;
        let XI, KI, SI, fI, uI, yI, TI, HI, vI = LI.dataPosition;
        const cI = new ArrayBuffer(4 * AI),
          JI = new Uint8Array(cI),
          BI = new ArrayBuffer(LI.width * LI.height * 4 * 3),
          hI = new Float32Array(BI);
        for (; eI > 0;) {
          if (XI = II[vI++], KI = II[vI++], SI = II[vI++], fI = II[vI++], 2 != XI || 2 != KI || 128 & SI || LI.width < 8 || LI.width > 32767) return GI(II, LI);
          if ((SI << 8 | fI) != AI) throw "HDR Bad header format, wrong scan line width";
          for (yI = 0, HI = 0; HI < 4; HI++)
            for (TI = (HI + 1) * AI; yI < TI;)
              if (XI = II[vI++], KI = II[vI++], XI > 128) {
                if (uI = XI - 128, 0 == uI || uI > TI - yI) throw "HDR Bad Format, bad scanline data (run)";
                for (; uI-- > 0;) JI[yI++] = KI
              } else {
                if (uI = XI, 0 == uI || uI > TI - yI) throw "HDR Bad Format, bad scanline data (non-run)";
                if (JI[yI++] = KI, --uI > 0)
                  for (let LI = 0; LI < uI; LI++) JI[yI++] = II[vI++]
              } for (HI = 0; HI < AI; HI++) XI = JI[HI], KI = JI[HI + AI], SI = JI[HI + 2 * AI], fI = JI[HI + 3 * AI], aI(hI, XI, KI, SI, fI, (LI.height - eI) * AI * 3 + 3 * HI);
          eI--
        }
        return hI
      }(II, LI)
    }

    function GI(II, LI) {
      let eI = LI.height;
      const AI = LI.width;
      let XI, KI, SI, fI, GI, uI = LI.dataPosition;
      const yI = new ArrayBuffer(LI.width * LI.height * 4 * 3),
        TI = new Float32Array(yI);
      for (; eI > 0;) {
        for (GI = 0; GI < LI.width; GI++) XI = II[uI++], KI = II[uI++], SI = II[uI++], fI = II[uI++], aI(TI, XI, KI, SI, fI, (LI.height - eI) * AI * 3 + 3 * GI);
        eI--
      }
      return TI
    }
    XI.FACE_LEFT = [new AI.l(-1, -1, -1), new AI.l(1, -1, -1), new AI.l(-1, 1, -1), new AI.l(1, 1, -1)], XI.FACE_RIGHT = [new AI.l(1, -1, 1), new AI.l(-1, -1, 1), new AI.l(1, 1, 1), new AI.l(-1, 1, 1)], XI.FACE_FRONT = [new AI.l(1, -1, -1), new AI.l(1, -1, 1), new AI.l(1, 1, -1), new AI.l(1, 1, 1)], XI.FACE_BACK = [new AI.l(-1, -1, 1), new AI.l(-1, -1, -1), new AI.l(-1, 1, 1), new AI.l(-1, 1, -1)], XI.FACE_DOWN = [new AI.l(1, 1, -1), new AI.l(1, 1, 1), new AI.l(-1, 1, -1), new AI.l(-1, 1, 1)], XI.FACE_UP = [new AI.l(-1, -1, -1), new AI.l(-1, -1, 1), new AI.l(1, -1, -1), new AI.l(1, -1, 1)];
    class uI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(II, LI, eI) {
        const AI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
          XI = SI(AI),
          aI = fI(AI, XI),
          KI = XI.width * XI.height,
          GI = new Float32Array(4 * KI);
        for (let SI = 0; SI < KI; SI += 1) GI[4 * SI] = aI[3 * SI], GI[4 * SI + 1] = aI[3 * SI + 1], GI[4 * SI + 2] = aI[3 * SI + 2], GI[4 * SI + 3] = 1;
        eI(XI.width, XI.height, LI.generateMipMaps, !1, (() => {
          const II = LI.RJ();
          LI.type = 1, LI.format = 5, LI._gammaSpace = !1, II._uploadDataToTextureDirectly(LI, GI)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);