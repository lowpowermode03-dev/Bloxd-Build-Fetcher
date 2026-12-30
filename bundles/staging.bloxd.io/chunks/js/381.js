export const id = 381;
export const ids = [381];
export const modules = {
  55550: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      _HDRTextureLoader: () => Km
    });
    var am = Qm(43874);
    class Xm {
      static ConvertPanoramaToCubemap(mm, xm, Qm, am) {
        let Xm, Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          nm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!mm) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (mm.length != xm * Qm * 3) {
          if (mm.length != xm * Qm * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Xm = 4
        } else Xm = 3;
        return {
          front: this.CreateCubemapTexture(am, this.FACE_FRONT, mm, xm, Qm, Om, nm, Xm),
          back: this.CreateCubemapTexture(am, this.FACE_BACK, mm, xm, Qm, Om, nm, Xm),
          left: this.CreateCubemapTexture(am, this.FACE_LEFT, mm, xm, Qm, Om, nm, Xm),
          right: this.CreateCubemapTexture(am, this.FACE_RIGHT, mm, xm, Qm, Om, nm, Xm),
          up: this.CreateCubemapTexture(am, this.FACE_UP, mm, xm, Qm, Om, nm, Xm),
          down: this.CreateCubemapTexture(am, this.FACE_DOWN, mm, xm, Qm, Om, nm, Xm),
          size: am,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(mm, xm, Qm, am, Xm, Om, nm, gm) {
        const Ym = new ArrayBuffer(mm * mm * 4 * 3),
          cm = new Float32Array(Ym),
          Km = Om ? Math.max(1, Math.round(am / 4 / mm)) : 1,
          ym = 1 / Km,
          em = ym * ym,
          Fm = xm[1].subtract(xm[0]).scale(ym / mm),
          bm = xm[3].subtract(xm[2]).scale(ym / mm),
          Vm = 1 / mm;
        let Dm = 0;
        for (let um = 0; um < mm; um++)
          for (let Om = 0; Om < Km; Om++) {
            let Om = xm[0],
              Ym = xm[2];
            for (let xm = 0; xm < mm; xm++)
              for (let ym = 0; ym < Km; ym++) {
                const Km = Ym.subtract(Om).scale(Dm).add(Om);
                Km.normalize();
                const ym = this.CalcProjectionSpherical(Km, Qm, am, Xm, gm, nm);
                cm[um * mm * 3 + 3 * xm + 0] += ym.r * em, cm[um * mm * 3 + 3 * xm + 1] += ym.g * em, cm[um * mm * 3 + 3 * xm + 2] += ym.b * em, Om = Om.add(Fm), Ym = Ym.add(bm)
              }
            Dm += Vm * ym
          }
        return cm
      }
      static CalcProjectionSpherical(mm, xm, Qm, am, Xm, Om) {
        let nm = Math.atan2(mm.z, mm.x);
        const gm = Math.acos(mm.y);
        for (; nm < -Math.PI;) nm += 2 * Math.PI;
        for (; nm > Math.PI;) nm -= 2 * Math.PI;
        let Ym = nm / Math.PI;
        const cm = gm / Math.PI;
        Ym = .5 * Ym + .5;
        let Km = Math.round(Ym * Qm);
        Km < 0 ? Km = 0 : Km >= Qm && (Km = Qm - 1);
        let ym = Math.round(cm * am);
        ym < 0 ? ym = 0 : ym >= am && (ym = am - 1);
        const em = Om ? am - ym - 1 : ym;
        return {
          r: xm[em * Qm * Xm + Km * Xm + 0],
          g: xm[em * Qm * Xm + Km * Xm + 1],
          b: xm[em * Qm * Xm + Km * Xm + 2]
        }
      }
    }

    function Om(mm, xm, Qm, am, Xm, Om) {
      Xm > 0 ? (Xm = function(mm, xm) {
        return xm > 1023 ? mm * Math.pow(2, 1023) * Math.pow(2, xm - 1023) : xm < -1074 ? mm * Math.pow(2, -1074) * Math.pow(2, xm + 1074) : mm * Math.pow(2, xm)
      }(1, Xm - 136), mm[Om + 0] = xm * Xm, mm[Om + 1] = Qm * Xm, mm[Om + 2] = am * Xm) : (mm[Om + 0] = 0, mm[Om + 1] = 0, mm[Om + 2] = 0)
    }

    function nm(mm, xm) {
      let Qm, am = "";
      for (let Xm = xm; Xm < mm.length - xm && (Qm = String.fromCharCode(mm[Xm]), "\n" != Qm); Xm++) am += Qm;
      return am
    }

    function gm(mm) {
      let xm = nm(mm, 0);
      if ("#" != xm[0] || "?" != xm[1]) throw "Bad HDR Format.";
      let Qm = !1,
        am = !1,
        Xm = 0;
      do {
        Xm += xm.length + 1, xm = nm(mm, Xm), "FORMAT=32-bit_rle_rgbe" == xm ? am = !0 : 0 == xm.length && (Qm = !0)
      } while (!Qm);
      if (!am) throw "HDR Bad header format, unsupported FORMAT";
      Xm += xm.length + 1, xm = nm(mm, Xm);
      const Om = /^-Y (.*) \+X (.*)$/g.exec(xm);
      if (!Om || Om.length < 3) throw "HDR Bad header format, no size";
      const gm = parseInt(Om[2]),
        Ym = parseInt(Om[1]);
      if (gm < 8 || gm > 32767) throw "HDR Bad header format, unsupported size";
      return Xm += xm.length + 1, {
        height: Ym,
        width: gm,
        dataPosition: Xm
      }
    }

    function Ym(mm, xm) {
      return function(mm, xm) {
        let Qm = xm.height;
        const am = xm.width;
        let Xm, nm, gm, Ym, Km, ym, em, Fm, bm = xm.dataPosition;
        const Vm = new ArrayBuffer(4 * am),
          Dm = new Uint8Array(Vm),
          um = new ArrayBuffer(xm.width * xm.height * 4 * 3),
          Pm = new Float32Array(um);
        for (; Qm > 0;) {
          if (Xm = mm[bm++], nm = mm[bm++], gm = mm[bm++], Ym = mm[bm++], 2 != Xm || 2 != nm || 128 & gm || xm.width < 8 || xm.width > 32767) return cm(mm, xm);
          if ((gm << 8 | Ym) != am) throw "HDR Bad header format, wrong scan line width";
          for (ym = 0, Fm = 0; Fm < 4; Fm++)
            for (em = (Fm + 1) * am; ym < em;)
              if (Xm = mm[bm++], nm = mm[bm++], Xm > 128) {
                if (Km = Xm - 128, 0 == Km || Km > em - ym) throw "HDR Bad Format, bad scanline data (run)";
                for (; Km-- > 0;) Dm[ym++] = nm
              } else {
                if (Km = Xm, 0 == Km || Km > em - ym) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Dm[ym++] = nm, --Km > 0)
                  for (let xm = 0; xm < Km; xm++) Dm[ym++] = mm[bm++]
              } for (Fm = 0; Fm < am; Fm++) Xm = Dm[Fm], nm = Dm[Fm + am], gm = Dm[Fm + 2 * am], Ym = Dm[Fm + 3 * am], Om(Pm, Xm, nm, gm, Ym, (xm.height - Qm) * am * 3 + 3 * Fm);
          Qm--
        }
        return Pm
      }(mm, xm)
    }

    function cm(mm, xm) {
      let Qm = xm.height;
      const am = xm.width;
      let Xm, nm, gm, Ym, cm, Km = xm.dataPosition;
      const ym = new ArrayBuffer(xm.width * xm.height * 4 * 3),
        em = new Float32Array(ym);
      for (; Qm > 0;) {
        for (cm = 0; cm < xm.width; cm++) Xm = mm[Km++], nm = mm[Km++], gm = mm[Km++], Ym = mm[Km++], Om(em, Xm, nm, gm, Ym, (xm.height - Qm) * am * 3 + 3 * cm);
        Qm--
      }
      return em
    }
    Xm.FACE_LEFT = [new am.n(-1, -1, -1), new am.n(1, -1, -1), new am.n(-1, 1, -1), new am.n(1, 1, -1)], Xm.FACE_RIGHT = [new am.n(1, -1, 1), new am.n(-1, -1, 1), new am.n(1, 1, 1), new am.n(-1, 1, 1)], Xm.FACE_FRONT = [new am.n(1, -1, -1), new am.n(1, -1, 1), new am.n(1, 1, -1), new am.n(1, 1, 1)], Xm.FACE_BACK = [new am.n(-1, -1, 1), new am.n(-1, -1, -1), new am.n(-1, 1, 1), new am.n(-1, 1, -1)], Xm.FACE_DOWN = [new am.n(1, 1, -1), new am.n(1, 1, 1), new am.n(-1, 1, -1), new am.n(-1, 1, 1)], Xm.FACE_UP = [new am.n(-1, -1, -1), new am.n(-1, -1, 1), new am.n(1, -1, -1), new am.n(1, -1, 1)];
    class Km {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(mm, xm, Qm) {
        const am = new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength),
          Xm = gm(am),
          Om = Ym(am, Xm),
          nm = Xm.width * Xm.height,
          cm = new Float32Array(4 * nm);
        for (let gm = 0; gm < nm; gm += 1) cm[4 * gm] = Om[3 * gm], cm[4 * gm + 1] = Om[3 * gm + 1], cm[4 * gm + 2] = Om[3 * gm + 2], cm[4 * gm + 3] = 1;
        Qm(Xm.width, Xm.height, xm.generateMipMaps, !1, (() => {
          const mm = xm.mD();
          xm.type = 1, xm.format = 5, xm._gammaSpace = !1, mm._uploadDataToTextureDirectly(xm, cm)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);