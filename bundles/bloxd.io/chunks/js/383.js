export const id = 383;
export const ids = [383];
export const modules = {
  55813: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      _HDRTextureLoader: () => nC
    });
    var IC = zC(44210);
    class wC {
      static ConvertPanoramaToCubemap(CC, FC, zC, IC) {
        let wC, cC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!CC) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (CC.length != FC * zC * 3) {
          if (CC.length != FC * zC * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          wC = 4
        } else wC = 3;
        return {
          front: this.CreateCubemapTexture(IC, this.FACE_FRONT, CC, FC, zC, cC, gC, wC),
          back: this.CreateCubemapTexture(IC, this.FACE_BACK, CC, FC, zC, cC, gC, wC),
          left: this.CreateCubemapTexture(IC, this.FACE_LEFT, CC, FC, zC, cC, gC, wC),
          right: this.CreateCubemapTexture(IC, this.FACE_RIGHT, CC, FC, zC, cC, gC, wC),
          up: this.CreateCubemapTexture(IC, this.FACE_UP, CC, FC, zC, cC, gC, wC),
          down: this.CreateCubemapTexture(IC, this.FACE_DOWN, CC, FC, zC, cC, gC, wC),
          size: IC,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(CC, FC, zC, IC, wC, cC, gC, yC) {
        const kC = new ArrayBuffer(CC * CC * 4 * 3),
          GC = new Float32Array(kC),
          vC = cC ? Math.max(1, Math.round(IC / 4 / CC)) : 1,
          pC = 1 / vC,
          nC = pC * pC,
          MC = FC[1].subtract(FC[0]).scale(pC / CC),
          NC = FC[3].subtract(FC[2]).scale(pC / CC),
          iC = 1 / CC;
        let tC = 0;
        for (let JC = 0; JC < CC; JC++)
          for (let cC = 0; cC < vC; cC++) {
            let cC = FC[0],
              kC = FC[2];
            for (let FC = 0; FC < CC; FC++)
              for (let pC = 0; pC < vC; pC++) {
                const vC = kC.subtract(cC).scale(tC).add(cC);
                vC.normalize();
                const pC = this.CalcProjectionSpherical(vC, zC, IC, wC, yC, gC);
                GC[JC * CC * 3 + 3 * FC + 0] += pC.r * nC, GC[JC * CC * 3 + 3 * FC + 1] += pC.g * nC, GC[JC * CC * 3 + 3 * FC + 2] += pC.b * nC, cC = cC.add(MC), kC = kC.add(NC)
              }
            tC += iC * pC
          }
        return GC
      }
      static CalcProjectionSpherical(CC, FC, zC, IC, wC, cC) {
        let gC = Math.atan2(CC.z, CC.x);
        const yC = Math.acos(CC.y);
        for (; gC < -Math.PI;) gC += 2 * Math.PI;
        for (; gC > Math.PI;) gC -= 2 * Math.PI;
        let kC = gC / Math.PI;
        const GC = yC / Math.PI;
        kC = .5 * kC + .5;
        let vC = Math.round(kC * zC);
        vC < 0 ? vC = 0 : vC >= zC && (vC = zC - 1);
        let pC = Math.round(GC * IC);
        pC < 0 ? pC = 0 : pC >= IC && (pC = IC - 1);
        const nC = cC ? IC - pC - 1 : pC;
        return {
          r: FC[nC * zC * wC + vC * wC + 0],
          g: FC[nC * zC * wC + vC * wC + 1],
          b: FC[nC * zC * wC + vC * wC + 2]
        }
      }
    }

    function cC(CC, FC) {
      return FC > 1023 ? CC * Math.pow(2, 1023) * Math.pow(2, FC - 1023) : FC < -1074 ? CC * Math.pow(2, -1074) * Math.pow(2, FC + 1074) : CC * Math.pow(2, FC)
    }

    function gC(CC, FC, zC, IC, wC, gC) {
      wC > 0 ? (wC = cC(1, wC - 136), CC[gC + 0] = FC * wC, CC[gC + 1] = zC * wC, CC[gC + 2] = IC * wC) : (CC[gC + 0] = 0, CC[gC + 1] = 0, CC[gC + 2] = 0)
    }

    function yC(CC, FC) {
      let zC, IC = "";
      for (let wC = FC; wC < CC.length - FC && (zC = String.fromCharCode(CC[wC]), "\n" != zC); wC++) IC += zC;
      return IC
    }

    function kC(CC) {
      let FC = yC(CC, 0);
      if ("#" != FC[0] || "?" != FC[1]) throw "Bad HDR Format.";
      let zC = !1,
        IC = !1,
        wC = 0;
      do {
        wC += FC.length + 1, FC = yC(CC, wC), "FORMAT=32-bit_rle_rgbe" == FC ? IC = !0 : 0 == FC.length && (zC = !0)
      } while (!zC);
      if (!IC) throw "HDR Bad header format, unsupported FORMAT";
      wC += FC.length + 1, FC = yC(CC, wC);
      const cC = /^-Y (.*) \+X (.*)$/g.exec(FC);
      if (!cC || cC.length < 3) throw "HDR Bad header format, no size";
      const gC = parseInt(cC[2]),
        kC = parseInt(cC[1]);
      if (gC < 8 || gC > 32767) throw "HDR Bad header format, unsupported size";
      return wC += FC.length + 1, {
        height: kC,
        width: gC,
        dataPosition: wC
      }
    }

    function GC(CC, FC) {
      return vC(CC, FC)
    }

    function vC(CC, FC) {
      let zC = FC.height;
      const IC = FC.width;
      let wC, cC, yC, kC, GC, vC, nC, MC, NC = FC.dataPosition;
      const iC = new ArrayBuffer(4 * IC),
        tC = new Uint8Array(iC),
        JC = new ArrayBuffer(FC.width * FC.height * 4 * 3),
        fC = new Float32Array(JC);
      for (; zC > 0;) {
        if (wC = CC[NC++], cC = CC[NC++], yC = CC[NC++], kC = CC[NC++], 2 != wC || 2 != cC || 128 & yC || FC.width < 8 || FC.width > 32767) return pC(CC, FC);
        if ((yC << 8 | kC) != IC) throw "HDR Bad header format, wrong scan line width";
        for (vC = 0, MC = 0; MC < 4; MC++)
          for (nC = (MC + 1) * IC; vC < nC;)
            if (wC = CC[NC++], cC = CC[NC++], wC > 128) {
              if (GC = wC - 128, 0 == GC || GC > nC - vC) throw "HDR Bad Format, bad scanline data (run)";
              for (; GC-- > 0;) tC[vC++] = cC
            } else {
              if (GC = wC, 0 == GC || GC > nC - vC) throw "HDR Bad Format, bad scanline data (non-run)";
              if (tC[vC++] = cC, --GC > 0)
                for (let FC = 0; FC < GC; FC++) tC[vC++] = CC[NC++]
            } for (MC = 0; MC < IC; MC++) wC = tC[MC], cC = tC[MC + IC], yC = tC[MC + 2 * IC], kC = tC[MC + 3 * IC], gC(fC, wC, cC, yC, kC, (FC.height - zC) * IC * 3 + 3 * MC);
        zC--
      }
      return fC
    }

    function pC(CC, FC) {
      let zC = FC.height;
      const IC = FC.width;
      let wC, cC, yC, kC, GC, vC = FC.dataPosition;
      const pC = new ArrayBuffer(FC.width * FC.height * 4 * 3),
        nC = new Float32Array(pC);
      for (; zC > 0;) {
        for (GC = 0; GC < FC.width; GC++) wC = CC[vC++], cC = CC[vC++], yC = CC[vC++], kC = CC[vC++], gC(nC, wC, cC, yC, kC, (FC.height - zC) * IC * 3 + 3 * GC);
        zC--
      }
      return nC
    }
    wC.FACE_LEFT = [new IC.j(-1, -1, -1), new IC.j(1, -1, -1), new IC.j(-1, 1, -1), new IC.j(1, 1, -1)], wC.FACE_RIGHT = [new IC.j(1, -1, 1), new IC.j(-1, -1, 1), new IC.j(1, 1, 1), new IC.j(-1, 1, 1)], wC.FACE_FRONT = [new IC.j(1, -1, -1), new IC.j(1, -1, 1), new IC.j(1, 1, -1), new IC.j(1, 1, 1)], wC.FACE_BACK = [new IC.j(-1, -1, 1), new IC.j(-1, -1, -1), new IC.j(-1, 1, 1), new IC.j(-1, 1, -1)], wC.FACE_DOWN = [new IC.j(1, 1, -1), new IC.j(1, 1, 1), new IC.j(-1, 1, -1), new IC.j(-1, 1, 1)], wC.FACE_UP = [new IC.j(-1, -1, -1), new IC.j(-1, -1, 1), new IC.j(1, -1, -1), new IC.j(1, -1, 1)];
    class nC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(CC, FC, zC) {
        const IC = new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength),
          wC = kC(IC),
          cC = GC(IC, wC),
          gC = wC.width * wC.height,
          yC = new Float32Array(4 * gC);
        for (let kC = 0; kC < gC; kC += 1) yC[4 * kC] = cC[3 * kC], yC[4 * kC + 1] = cC[3 * kC + 1], yC[4 * kC + 2] = cC[3 * kC + 2], yC[4 * kC + 3] = 1;
        zC(wC.width, wC.height, FC.generateMipMaps, !1, (() => {
          const CC = FC.AJ();
          FC.type = 1, FC.format = 5, FC._gammaSpace = !1, CC._uploadDataToTextureDirectly(FC, yC)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);