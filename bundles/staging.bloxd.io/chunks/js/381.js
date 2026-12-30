export const id = 381;
export const ids = [381];
export const modules = {
  55966: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      _HDRTextureLoader: () => ID
    });
    var cD = aD(44245);
    class mD {
      static ConvertPanoramaToCubemap(DD, ED, aD, cD) {
        let mD, kD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          TD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!DD) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (DD.length != ED * aD * 3) {
          if (DD.length != ED * aD * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          mD = 4
        } else mD = 3;
        return {
          front: this.CreateCubemapTexture(cD, this.FACE_FRONT, DD, ED, aD, kD, TD, mD),
          back: this.CreateCubemapTexture(cD, this.FACE_BACK, DD, ED, aD, kD, TD, mD),
          left: this.CreateCubemapTexture(cD, this.FACE_LEFT, DD, ED, aD, kD, TD, mD),
          right: this.CreateCubemapTexture(cD, this.FACE_RIGHT, DD, ED, aD, kD, TD, mD),
          up: this.CreateCubemapTexture(cD, this.FACE_UP, DD, ED, aD, kD, TD, mD),
          down: this.CreateCubemapTexture(cD, this.FACE_DOWN, DD, ED, aD, kD, TD, mD),
          size: cD,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(DD, ED, aD, cD, mD, kD, TD, vD) {
        const nD = new ArrayBuffer(DD * DD * 4 * 3),
          sD = new Float32Array(nD),
          ID = kD ? Math.max(1, Math.round(cD / 4 / DD)) : 1,
          uD = 1 / ID,
          yD = uD * uD,
          SD = ED[1].subtract(ED[0]).scale(uD / DD),
          CD = ED[3].subtract(ED[2]).scale(uD / DD),
          FD = 1 / DD;
        let jD = 0;
        for (let VD = 0; VD < DD; VD++)
          for (let kD = 0; kD < ID; kD++) {
            let kD = ED[0],
              nD = ED[2];
            for (let ED = 0; ED < DD; ED++)
              for (let uD = 0; uD < ID; uD++) {
                const ID = nD.subtract(kD).scale(jD).add(kD);
                ID.normalize();
                const uD = this.CalcProjectionSpherical(ID, aD, cD, mD, vD, TD);
                sD[VD * DD * 3 + 3 * ED + 0] += uD.r * yD, sD[VD * DD * 3 + 3 * ED + 1] += uD.g * yD, sD[VD * DD * 3 + 3 * ED + 2] += uD.b * yD, kD = kD.add(SD), nD = nD.add(CD)
              }
            jD += FD * uD
          }
        return sD
      }
      static CalcProjectionSpherical(DD, ED, aD, cD, mD, kD) {
        let TD = Math.atan2(DD.z, DD.x);
        const vD = Math.acos(DD.y);
        for (; TD < -Math.PI;) TD += 2 * Math.PI;
        for (; TD > Math.PI;) TD -= 2 * Math.PI;
        let nD = TD / Math.PI;
        const sD = vD / Math.PI;
        nD = .5 * nD + .5;
        let ID = Math.round(nD * aD);
        ID < 0 ? ID = 0 : ID >= aD && (ID = aD - 1);
        let uD = Math.round(sD * cD);
        uD < 0 ? uD = 0 : uD >= cD && (uD = cD - 1);
        const yD = kD ? cD - uD - 1 : uD;
        return {
          r: ED[yD * aD * mD + ID * mD + 0],
          g: ED[yD * aD * mD + ID * mD + 1],
          b: ED[yD * aD * mD + ID * mD + 2]
        }
      }
    }

    function kD(DD, ED, aD, cD, mD, kD) {
      mD > 0 ? (mD = function(DD, ED) {
        return ED > 1023 ? DD * Math.pow(2, 1023) * Math.pow(2, ED - 1023) : ED < -1074 ? DD * Math.pow(2, -1074) * Math.pow(2, ED + 1074) : DD * Math.pow(2, ED)
      }(1, mD - 136), DD[kD + 0] = ED * mD, DD[kD + 1] = aD * mD, DD[kD + 2] = cD * mD) : (DD[kD + 0] = 0, DD[kD + 1] = 0, DD[kD + 2] = 0)
    }

    function TD(DD, ED) {
      let aD, cD = "";
      for (let mD = ED; mD < DD.length - ED && (aD = String.fromCharCode(DD[mD]), "\n" != aD); mD++) cD += aD;
      return cD
    }

    function vD(DD) {
      let ED = TD(DD, 0);
      if ("#" != ED[0] || "?" != ED[1]) throw "Bad HDR Format.";
      let aD = !1,
        cD = !1,
        mD = 0;
      do {
        mD += ED.length + 1, ED = TD(DD, mD), "FORMAT=32-bit_rle_rgbe" == ED ? cD = !0 : 0 == ED.length && (aD = !0)
      } while (!aD);
      if (!cD) throw "HDR Bad header format, unsupported FORMAT";
      mD += ED.length + 1, ED = TD(DD, mD);
      const kD = /^-Y (.*) \+X (.*)$/g.exec(ED);
      if (!kD || kD.length < 3) throw "HDR Bad header format, no size";
      const vD = parseInt(kD[2]),
        nD = parseInt(kD[1]);
      if (vD < 8 || vD > 32767) throw "HDR Bad header format, unsupported size";
      return mD += ED.length + 1, {
        height: nD,
        width: vD,
        dataPosition: mD
      }
    }

    function nD(DD, ED) {
      return function(DD, ED) {
        let aD = ED.height;
        const cD = ED.width;
        let mD, TD, vD, nD, ID, uD, yD, SD, CD = ED.dataPosition;
        const FD = new ArrayBuffer(4 * cD),
          jD = new Uint8Array(FD),
          VD = new ArrayBuffer(ED.width * ED.height * 4 * 3),
          eD = new Float32Array(VD);
        for (; aD > 0;) {
          if (mD = DD[CD++], TD = DD[CD++], vD = DD[CD++], nD = DD[CD++], 2 != mD || 2 != TD || 128 & vD || ED.width < 8 || ED.width > 32767) return sD(DD, ED);
          if ((vD << 8 | nD) != cD) throw "HDR Bad header format, wrong scan line width";
          for (uD = 0, SD = 0; SD < 4; SD++)
            for (yD = (SD + 1) * cD; uD < yD;)
              if (mD = DD[CD++], TD = DD[CD++], mD > 128) {
                if (ID = mD - 128, 0 == ID || ID > yD - uD) throw "HDR Bad Format, bad scanline data (run)";
                for (; ID-- > 0;) jD[uD++] = TD
              } else {
                if (ID = mD, 0 == ID || ID > yD - uD) throw "HDR Bad Format, bad scanline data (non-run)";
                if (jD[uD++] = TD, --ID > 0)
                  for (let ED = 0; ED < ID; ED++) jD[uD++] = DD[CD++]
              } for (SD = 0; SD < cD; SD++) mD = jD[SD], TD = jD[SD + cD], vD = jD[SD + 2 * cD], nD = jD[SD + 3 * cD], kD(eD, mD, TD, vD, nD, (ED.height - aD) * cD * 3 + 3 * SD);
          aD--
        }
        return eD
      }(DD, ED)
    }

    function sD(DD, ED) {
      let aD = ED.height;
      const cD = ED.width;
      let mD, TD, vD, nD, sD, ID = ED.dataPosition;
      const uD = new ArrayBuffer(ED.width * ED.height * 4 * 3),
        yD = new Float32Array(uD);
      for (; aD > 0;) {
        for (sD = 0; sD < ED.width; sD++) mD = DD[ID++], TD = DD[ID++], vD = DD[ID++], nD = DD[ID++], kD(yD, mD, TD, vD, nD, (ED.height - aD) * cD * 3 + 3 * sD);
        aD--
      }
      return yD
    }
    mD.FACE_LEFT = [new cD.p(-1, -1, -1), new cD.p(1, -1, -1), new cD.p(-1, 1, -1), new cD.p(1, 1, -1)], mD.FACE_RIGHT = [new cD.p(1, -1, 1), new cD.p(-1, -1, 1), new cD.p(1, 1, 1), new cD.p(-1, 1, 1)], mD.FACE_FRONT = [new cD.p(1, -1, -1), new cD.p(1, -1, 1), new cD.p(1, 1, -1), new cD.p(1, 1, 1)], mD.FACE_BACK = [new cD.p(-1, -1, 1), new cD.p(-1, -1, -1), new cD.p(-1, 1, 1), new cD.p(-1, 1, -1)], mD.FACE_DOWN = [new cD.p(1, 1, -1), new cD.p(1, 1, 1), new cD.p(-1, 1, -1), new cD.p(-1, 1, 1)], mD.FACE_UP = [new cD.p(-1, -1, -1), new cD.p(-1, -1, 1), new cD.p(1, -1, -1), new cD.p(1, -1, 1)];
    class ID {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(DD, ED, aD) {
        const cD = new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength),
          mD = vD(cD),
          kD = nD(cD, mD),
          TD = mD.width * mD.height,
          sD = new Float32Array(4 * TD);
        for (let vD = 0; vD < TD; vD += 1) sD[4 * vD] = kD[3 * vD], sD[4 * vD + 1] = kD[3 * vD + 1], sD[4 * vD + 2] = kD[3 * vD + 2], sD[4 * vD + 3] = 1;
        aD(mD.width, mD.height, ED.generateMipMaps, !1, (() => {
          const DD = ED.bV();
          ED.type = 1, ED.format = 5, ED._gammaSpace = !1, DD._uploadDataToTextureDirectly(ED, sD)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);