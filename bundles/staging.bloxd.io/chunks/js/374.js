export const id = 374;
export const ids = [374];
export const modules = {
  55019: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      _HDRTextureLoader: () => Zk
    });
    var Qk = Gk(43497);
    class hk {
      static ConvertPanoramaToCubemap(kk, mk, Gk, Qk) {
        let hk, ck = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          xk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!kk) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (kk.length != mk * Gk * 3) {
          if (kk.length != mk * Gk * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          hk = 4
        } else hk = 3;
        return {
          front: this.CreateCubemapTexture(Qk, this.FACE_FRONT, kk, mk, Gk, ck, xk, hk),
          back: this.CreateCubemapTexture(Qk, this.FACE_BACK, kk, mk, Gk, ck, xk, hk),
          left: this.CreateCubemapTexture(Qk, this.FACE_LEFT, kk, mk, Gk, ck, xk, hk),
          right: this.CreateCubemapTexture(Qk, this.FACE_RIGHT, kk, mk, Gk, ck, xk, hk),
          up: this.CreateCubemapTexture(Qk, this.FACE_UP, kk, mk, Gk, ck, xk, hk),
          down: this.CreateCubemapTexture(Qk, this.FACE_DOWN, kk, mk, Gk, ck, xk, hk),
          size: Qk,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
        const Jk = new ArrayBuffer(kk * kk * 4 * 3),
          dk = new Float32Array(Jk),
          Zk = ck ? Math.max(1, Math.round(Qk / 4 / kk)) : 1,
          jk = 1 / Zk,
          Mk = jk * jk,
          nk = mk[1].subtract(mk[0]).scale(jk / kk),
          ek = mk[3].subtract(mk[2]).scale(jk / kk),
          Xk = 1 / kk;
        let Uk = 0;
        for (let gk = 0; gk < kk; gk++)
          for (let ck = 0; ck < Zk; ck++) {
            let ck = mk[0],
              Jk = mk[2];
            for (let mk = 0; mk < kk; mk++)
              for (let jk = 0; jk < Zk; jk++) {
                const Zk = Jk.subtract(ck).scale(Uk).add(ck);
                Zk.normalize();
                const jk = this.CalcProjectionSpherical(Zk, Gk, Qk, hk, Hk, xk);
                dk[gk * kk * 3 + 3 * mk + 0] += jk.r * Mk, dk[gk * kk * 3 + 3 * mk + 1] += jk.g * Mk, dk[gk * kk * 3 + 3 * mk + 2] += jk.b * Mk, ck = ck.add(nk), Jk = Jk.add(ek)
              }
            Uk += Xk * jk
          }
        return dk
      }
      static CalcProjectionSpherical(kk, mk, Gk, Qk, hk, ck) {
        let xk = Math.atan2(kk.z, kk.x);
        const Hk = Math.acos(kk.y);
        for (; xk < -Math.PI;) xk += 2 * Math.PI;
        for (; xk > Math.PI;) xk -= 2 * Math.PI;
        let Jk = xk / Math.PI;
        const dk = Hk / Math.PI;
        Jk = .5 * Jk + .5;
        let Zk = Math.round(Jk * Gk);
        Zk < 0 ? Zk = 0 : Zk >= Gk && (Zk = Gk - 1);
        let jk = Math.round(dk * Qk);
        jk < 0 ? jk = 0 : jk >= Qk && (jk = Qk - 1);
        const Mk = ck ? Qk - jk - 1 : jk;
        return {
          r: mk[Mk * Gk * hk + Zk * hk + 0],
          g: mk[Mk * Gk * hk + Zk * hk + 1],
          b: mk[Mk * Gk * hk + Zk * hk + 2]
        }
      }
    }

    function ck(kk, mk, Gk, Qk, hk, ck) {
      hk > 0 ? (hk = function(kk, mk) {
        return mk > 1023 ? kk * Math.pow(2, 1023) * Math.pow(2, mk - 1023) : mk < -1074 ? kk * Math.pow(2, -1074) * Math.pow(2, mk + 1074) : kk * Math.pow(2, mk)
      }(1, hk - 136), kk[ck + 0] = mk * hk, kk[ck + 1] = Gk * hk, kk[ck + 2] = Qk * hk) : (kk[ck + 0] = 0, kk[ck + 1] = 0, kk[ck + 2] = 0)
    }

    function xk(kk, mk) {
      let Gk, Qk = "";
      for (let hk = mk; hk < kk.length - mk && (Gk = String.fromCharCode(kk[hk]), "\n" != Gk); hk++) Qk += Gk;
      return Qk
    }

    function Hk(kk) {
      let mk = xk(kk, 0);
      if ("#" != mk[0] || "?" != mk[1]) throw "Bad HDR Format.";
      let Gk = !1,
        Qk = !1,
        hk = 0;
      do {
        hk += mk.length + 1, mk = xk(kk, hk), "FORMAT=32-bit_rle_rgbe" == mk ? Qk = !0 : 0 == mk.length && (Gk = !0)
      } while (!Gk);
      if (!Qk) throw "HDR Bad header format, unsupported FORMAT";
      hk += mk.length + 1, mk = xk(kk, hk);
      const ck = /^-Y (.*) \+X (.*)$/g.exec(mk);
      if (!ck || ck.length < 3) throw "HDR Bad header format, no size";
      const Hk = parseInt(ck[2]),
        Jk = parseInt(ck[1]);
      if (Hk < 8 || Hk > 32767) throw "HDR Bad header format, unsupported size";
      return hk += mk.length + 1, {
        height: Jk,
        width: Hk,
        dataPosition: hk
      }
    }

    function Jk(kk, mk) {
      return function(kk, mk) {
        let Gk = mk.height;
        const Qk = mk.width;
        let hk, xk, Hk, Jk, Zk, jk, Mk, nk, ek = mk.dataPosition;
        const Xk = new ArrayBuffer(4 * Qk),
          Uk = new Uint8Array(Xk),
          gk = new ArrayBuffer(mk.width * mk.height * 4 * 3),
          lk = new Float32Array(gk);
        for (; Gk > 0;) {
          if (hk = kk[ek++], xk = kk[ek++], Hk = kk[ek++], Jk = kk[ek++], 2 != hk || 2 != xk || 128 & Hk || mk.width < 8 || mk.width > 32767) return dk(kk, mk);
          if ((Hk << 8 | Jk) != Qk) throw "HDR Bad header format, wrong scan line width";
          for (jk = 0, nk = 0; nk < 4; nk++)
            for (Mk = (nk + 1) * Qk; jk < Mk;)
              if (hk = kk[ek++], xk = kk[ek++], hk > 128) {
                if (Zk = hk - 128, 0 == Zk || Zk > Mk - jk) throw "HDR Bad Format, bad scanline data (run)";
                for (; Zk-- > 0;) Uk[jk++] = xk
              } else {
                if (Zk = hk, 0 == Zk || Zk > Mk - jk) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Uk[jk++] = xk, --Zk > 0)
                  for (let mk = 0; mk < Zk; mk++) Uk[jk++] = kk[ek++]
              } for (nk = 0; nk < Qk; nk++) hk = Uk[nk], xk = Uk[nk + Qk], Hk = Uk[nk + 2 * Qk], Jk = Uk[nk + 3 * Qk], ck(lk, hk, xk, Hk, Jk, (mk.height - Gk) * Qk * 3 + 3 * nk);
          Gk--
        }
        return lk
      }(kk, mk)
    }

    function dk(kk, mk) {
      let Gk = mk.height;
      const Qk = mk.width;
      let hk, xk, Hk, Jk, dk, Zk = mk.dataPosition;
      const jk = new ArrayBuffer(mk.width * mk.height * 4 * 3),
        Mk = new Float32Array(jk);
      for (; Gk > 0;) {
        for (dk = 0; dk < mk.width; dk++) hk = kk[Zk++], xk = kk[Zk++], Hk = kk[Zk++], Jk = kk[Zk++], ck(Mk, hk, xk, Hk, Jk, (mk.height - Gk) * Qk * 3 + 3 * dk);
        Gk--
      }
      return Mk
    }
    hk.FACE_LEFT = [new Qk.m(-1, -1, -1), new Qk.m(1, -1, -1), new Qk.m(-1, 1, -1), new Qk.m(1, 1, -1)], hk.FACE_RIGHT = [new Qk.m(1, -1, 1), new Qk.m(-1, -1, 1), new Qk.m(1, 1, 1), new Qk.m(-1, 1, 1)], hk.FACE_FRONT = [new Qk.m(1, -1, -1), new Qk.m(1, -1, 1), new Qk.m(1, 1, -1), new Qk.m(1, 1, 1)], hk.FACE_BACK = [new Qk.m(-1, -1, 1), new Qk.m(-1, -1, -1), new Qk.m(-1, 1, 1), new Qk.m(-1, 1, -1)], hk.FACE_DOWN = [new Qk.m(1, 1, -1), new Qk.m(1, 1, 1), new Qk.m(-1, 1, -1), new Qk.m(-1, 1, 1)], hk.FACE_UP = [new Qk.m(-1, -1, -1), new Qk.m(-1, -1, 1), new Qk.m(1, -1, -1), new Qk.m(1, -1, 1)];
    class Zk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(kk, mk, Gk) {
        const Qk = new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength),
          hk = Hk(Qk),
          ck = Jk(Qk, hk),
          xk = hk.width * hk.height,
          dk = new Float32Array(4 * xk);
        for (let Hk = 0; Hk < xk; Hk += 1) dk[4 * Hk] = ck[3 * Hk], dk[4 * Hk + 1] = ck[3 * Hk + 1], dk[4 * Hk + 2] = ck[3 * Hk + 2], dk[4 * Hk + 3] = 1;
        Gk(hk.width, hk.height, mk.generateMipMaps, !1, (() => {
          const kk = mk.rU();
          mk.type = 1, mk.format = 5, mk._gammaSpace = !1, kk._uploadDataToTextureDirectly(mk, dk)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);