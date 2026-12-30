export const id = 379;
export const ids = [379];
export const modules = {
  55832: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      _HDRTextureLoader: () => Fm
    });
    var dm = Um(44226);
    class xm {
      static ConvertPanoramaToCubemap(mm, Hm, Um, dm) {
        let xm, Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Dm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!mm) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (mm.length != Hm * Um * 3) {
          if (mm.length != Hm * Um * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          xm = 4
        } else xm = 3;
        return {
          front: this.CreateCubemapTexture(dm, this.FACE_FRONT, mm, Hm, Um, Am, Dm, xm),
          back: this.CreateCubemapTexture(dm, this.FACE_BACK, mm, Hm, Um, Am, Dm, xm),
          left: this.CreateCubemapTexture(dm, this.FACE_LEFT, mm, Hm, Um, Am, Dm, xm),
          right: this.CreateCubemapTexture(dm, this.FACE_RIGHT, mm, Hm, Um, Am, Dm, xm),
          up: this.CreateCubemapTexture(dm, this.FACE_UP, mm, Hm, Um, Am, Dm, xm),
          down: this.CreateCubemapTexture(dm, this.FACE_DOWN, mm, Hm, Um, Am, Dm, xm),
          size: dm,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
        const Pm = new ArrayBuffer(mm * mm * 4 * 3),
          Lm = new Float32Array(Pm),
          Fm = Am ? Math.max(1, Math.round(dm / 4 / mm)) : 1,
          hm = 1 / Fm,
          bm = hm * hm,
          am = Hm[1].subtract(Hm[0]).scale(hm / mm),
          km = Hm[3].subtract(Hm[2]).scale(hm / mm),
          Rm = 1 / mm;
        let lm = 0;
        for (let Im = 0; Im < mm; Im++)
          for (let Am = 0; Am < Fm; Am++) {
            let Am = Hm[0],
              Pm = Hm[2];
            for (let Hm = 0; Hm < mm; Hm++)
              for (let hm = 0; hm < Fm; hm++) {
                const Fm = Pm.subtract(Am).scale(lm).add(Am);
                Fm.normalize();
                const hm = this.CalcProjectionSpherical(Fm, Um, dm, xm, Bm, Dm);
                Lm[Im * mm * 3 + 3 * Hm + 0] += hm.r * bm, Lm[Im * mm * 3 + 3 * Hm + 1] += hm.g * bm, Lm[Im * mm * 3 + 3 * Hm + 2] += hm.b * bm, Am = Am.add(am), Pm = Pm.add(km)
              }
            lm += Rm * hm
          }
        return Lm
      }
      static CalcProjectionSpherical(mm, Hm, Um, dm, xm, Am) {
        let Dm = Math.atan2(mm.z, mm.x);
        const Bm = Math.acos(mm.y);
        for (; Dm < -Math.PI;) Dm += 2 * Math.PI;
        for (; Dm > Math.PI;) Dm -= 2 * Math.PI;
        let Pm = Dm / Math.PI;
        const Lm = Bm / Math.PI;
        Pm = .5 * Pm + .5;
        let Fm = Math.round(Pm * Um);
        Fm < 0 ? Fm = 0 : Fm >= Um && (Fm = Um - 1);
        let hm = Math.round(Lm * dm);
        hm < 0 ? hm = 0 : hm >= dm && (hm = dm - 1);
        const bm = Am ? dm - hm - 1 : hm;
        return {
          r: Hm[bm * Um * xm + Fm * xm + 0],
          g: Hm[bm * Um * xm + Fm * xm + 1],
          b: Hm[bm * Um * xm + Fm * xm + 2]
        }
      }
    }

    function Am(mm, Hm, Um, dm, xm, Am) {
      xm > 0 ? (xm = function(mm, Hm) {
        return Hm > 1023 ? mm * Math.pow(2, 1023) * Math.pow(2, Hm - 1023) : Hm < -1074 ? mm * Math.pow(2, -1074) * Math.pow(2, Hm + 1074) : mm * Math.pow(2, Hm)
      }(1, xm - 136), mm[Am + 0] = Hm * xm, mm[Am + 1] = Um * xm, mm[Am + 2] = dm * xm) : (mm[Am + 0] = 0, mm[Am + 1] = 0, mm[Am + 2] = 0)
    }

    function Dm(mm, Hm) {
      let Um, dm = "";
      for (let xm = Hm; xm < mm.length - Hm && (Um = String.fromCharCode(mm[xm]), "\n" != Um); xm++) dm += Um;
      return dm
    }

    function Bm(mm) {
      let Hm = Dm(mm, 0);
      if ("#" != Hm[0] || "?" != Hm[1]) throw "Bad HDR Format.";
      let Um = !1,
        dm = !1,
        xm = 0;
      do {
        xm += Hm.length + 1, Hm = Dm(mm, xm), "FORMAT=32-bit_rle_rgbe" == Hm ? dm = !0 : 0 == Hm.length && (Um = !0)
      } while (!Um);
      if (!dm) throw "HDR Bad header format, unsupported FORMAT";
      xm += Hm.length + 1, Hm = Dm(mm, xm);
      const Am = /^-Y (.*) \+X (.*)$/g.exec(Hm);
      if (!Am || Am.length < 3) throw "HDR Bad header format, no size";
      const Bm = parseInt(Am[2]),
        Pm = parseInt(Am[1]);
      if (Bm < 8 || Bm > 32767) throw "HDR Bad header format, unsupported size";
      return xm += Hm.length + 1, {
        height: Pm,
        width: Bm,
        dataPosition: xm
      }
    }

    function Pm(mm, Hm) {
      return function(mm, Hm) {
        let Um = Hm.height;
        const dm = Hm.width;
        let xm, Dm, Bm, Pm, Fm, hm, bm, am, km = Hm.dataPosition;
        const Rm = new ArrayBuffer(4 * dm),
          lm = new Uint8Array(Rm),
          Im = new ArrayBuffer(Hm.width * Hm.height * 4 * 3),
          Nm = new Float32Array(Im);
        for (; Um > 0;) {
          if (xm = mm[km++], Dm = mm[km++], Bm = mm[km++], Pm = mm[km++], 2 != xm || 2 != Dm || 128 & Bm || Hm.width < 8 || Hm.width > 32767) return Lm(mm, Hm);
          if ((Bm << 8 | Pm) != dm) throw "HDR Bad header format, wrong scan line width";
          for (hm = 0, am = 0; am < 4; am++)
            for (bm = (am + 1) * dm; hm < bm;)
              if (xm = mm[km++], Dm = mm[km++], xm > 128) {
                if (Fm = xm - 128, 0 == Fm || Fm > bm - hm) throw "HDR Bad Format, bad scanline data (run)";
                for (; Fm-- > 0;) lm[hm++] = Dm
              } else {
                if (Fm = xm, 0 == Fm || Fm > bm - hm) throw "HDR Bad Format, bad scanline data (non-run)";
                if (lm[hm++] = Dm, --Fm > 0)
                  for (let Hm = 0; Hm < Fm; Hm++) lm[hm++] = mm[km++]
              } for (am = 0; am < dm; am++) xm = lm[am], Dm = lm[am + dm], Bm = lm[am + 2 * dm], Pm = lm[am + 3 * dm], Am(Nm, xm, Dm, Bm, Pm, (Hm.height - Um) * dm * 3 + 3 * am);
          Um--
        }
        return Nm
      }(mm, Hm)
    }

    function Lm(mm, Hm) {
      let Um = Hm.height;
      const dm = Hm.width;
      let xm, Dm, Bm, Pm, Lm, Fm = Hm.dataPosition;
      const hm = new ArrayBuffer(Hm.width * Hm.height * 4 * 3),
        bm = new Float32Array(hm);
      for (; Um > 0;) {
        for (Lm = 0; Lm < Hm.width; Lm++) xm = mm[Fm++], Dm = mm[Fm++], Bm = mm[Fm++], Pm = mm[Fm++], Am(bm, xm, Dm, Bm, Pm, (Hm.height - Um) * dm * 3 + 3 * Lm);
        Um--
      }
      return bm
    }
    xm.FACE_LEFT = [new dm.m(-1, -1, -1), new dm.m(1, -1, -1), new dm.m(-1, 1, -1), new dm.m(1, 1, -1)], xm.FACE_RIGHT = [new dm.m(1, -1, 1), new dm.m(-1, -1, 1), new dm.m(1, 1, 1), new dm.m(-1, 1, 1)], xm.FACE_FRONT = [new dm.m(1, -1, -1), new dm.m(1, -1, 1), new dm.m(1, 1, -1), new dm.m(1, 1, 1)], xm.FACE_BACK = [new dm.m(-1, -1, 1), new dm.m(-1, -1, -1), new dm.m(-1, 1, 1), new dm.m(-1, 1, -1)], xm.FACE_DOWN = [new dm.m(1, 1, -1), new dm.m(1, 1, 1), new dm.m(-1, 1, -1), new dm.m(-1, 1, 1)], xm.FACE_UP = [new dm.m(-1, -1, -1), new dm.m(-1, -1, 1), new dm.m(1, -1, -1), new dm.m(1, -1, 1)];
    class Fm {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(mm, Hm, Um) {
        const dm = new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength),
          xm = Bm(dm),
          Am = Pm(dm, xm),
          Dm = xm.width * xm.height,
          Lm = new Float32Array(4 * Dm);
        for (let Bm = 0; Bm < Dm; Bm += 1) Lm[4 * Bm] = Am[3 * Bm], Lm[4 * Bm + 1] = Am[3 * Bm + 1], Lm[4 * Bm + 2] = Am[3 * Bm + 2], Lm[4 * Bm + 3] = 1;
        Um(xm.width, xm.height, Hm.generateMipMaps, !1, (() => {
          const mm = Hm.JR();
          Hm.type = 1, Hm.format = 5, Hm._gammaSpace = !1, mm._uploadDataToTextureDirectly(Hm, Lm)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);