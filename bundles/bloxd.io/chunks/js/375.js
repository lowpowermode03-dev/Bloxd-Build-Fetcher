export const id = 375;
export const ids = [375];
export const modules = {
  55057: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      _HDRTextureLoader: () => dt
    });
    var kt = Bt(43504);
    class St {
      static ConvertPanoramaToCubemap(tt, rt, Bt, kt) {
        let St, Nt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!tt) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (tt.length != rt * Bt * 3) {
          if (tt.length != rt * Bt * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          St = 4
        } else St = 3;
        return {
          front: this.CreateCubemapTexture(kt, this.FACE_FRONT, tt, rt, Bt, Nt, gt, St),
          back: this.CreateCubemapTexture(kt, this.FACE_BACK, tt, rt, Bt, Nt, gt, St),
          left: this.CreateCubemapTexture(kt, this.FACE_LEFT, tt, rt, Bt, Nt, gt, St),
          right: this.CreateCubemapTexture(kt, this.FACE_RIGHT, tt, rt, Bt, Nt, gt, St),
          up: this.CreateCubemapTexture(kt, this.FACE_UP, tt, rt, Bt, Nt, gt, St),
          down: this.CreateCubemapTexture(kt, this.FACE_DOWN, tt, rt, Bt, Nt, gt, St),
          size: kt,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(tt, rt, Bt, kt, St, Nt, gt, Lt) {
        const Yt = new ArrayBuffer(tt * tt * 4 * 3),
          Dt = new Float32Array(Yt),
          dt = Nt ? Math.max(1, Math.round(kt / 4 / tt)) : 1,
          xt = 1 / dt,
          nt = xt * xt,
          Ut = rt[1].subtract(rt[0]).scale(xt / tt),
          Mt = rt[3].subtract(rt[2]).scale(xt / tt),
          it = 1 / tt;
        let Wt = 0;
        for (let ft = 0; ft < tt; ft++)
          for (let Nt = 0; Nt < dt; Nt++) {
            let Nt = rt[0],
              Yt = rt[2];
            for (let rt = 0; rt < tt; rt++)
              for (let xt = 0; xt < dt; xt++) {
                const dt = Yt.subtract(Nt).scale(Wt).add(Nt);
                dt.normalize();
                const xt = this.CalcProjectionSpherical(dt, Bt, kt, St, Lt, gt);
                Dt[ft * tt * 3 + 3 * rt + 0] += xt.r * nt, Dt[ft * tt * 3 + 3 * rt + 1] += xt.g * nt, Dt[ft * tt * 3 + 3 * rt + 2] += xt.b * nt, Nt = Nt.add(Ut), Yt = Yt.add(Mt)
              }
            Wt += it * xt
          }
        return Dt
      }
      static CalcProjectionSpherical(tt, rt, Bt, kt, St, Nt) {
        let gt = Math.atan2(tt.z, tt.x);
        const Lt = Math.acos(tt.y);
        for (; gt < -Math.PI;) gt += 2 * Math.PI;
        for (; gt > Math.PI;) gt -= 2 * Math.PI;
        let Yt = gt / Math.PI;
        const Dt = Lt / Math.PI;
        Yt = .5 * Yt + .5;
        let dt = Math.round(Yt * Bt);
        dt < 0 ? dt = 0 : dt >= Bt && (dt = Bt - 1);
        let xt = Math.round(Dt * kt);
        xt < 0 ? xt = 0 : xt >= kt && (xt = kt - 1);
        const nt = Nt ? kt - xt - 1 : xt;
        return {
          r: rt[nt * Bt * St + dt * St + 0],
          g: rt[nt * Bt * St + dt * St + 1],
          b: rt[nt * Bt * St + dt * St + 2]
        }
      }
    }

    function Nt(tt, rt, Bt, kt, St, Nt) {
      St > 0 ? (St = function(tt, rt) {
        return rt > 1023 ? tt * Math.pow(2, 1023) * Math.pow(2, rt - 1023) : rt < -1074 ? tt * Math.pow(2, -1074) * Math.pow(2, rt + 1074) : tt * Math.pow(2, rt)
      }(1, St - 136), tt[Nt + 0] = rt * St, tt[Nt + 1] = Bt * St, tt[Nt + 2] = kt * St) : (tt[Nt + 0] = 0, tt[Nt + 1] = 0, tt[Nt + 2] = 0)
    }

    function gt(tt, rt) {
      let Bt, kt = "";
      for (let St = rt; St < tt.length - rt && (Bt = String.fromCharCode(tt[St]), "\n" != Bt); St++) kt += Bt;
      return kt
    }

    function Lt(tt) {
      let rt = gt(tt, 0);
      if ("#" != rt[0] || "?" != rt[1]) throw "Bad HDR Format.";
      let Bt = !1,
        kt = !1,
        St = 0;
      do {
        St += rt.length + 1, rt = gt(tt, St), "FORMAT=32-bit_rle_rgbe" == rt ? kt = !0 : 0 == rt.length && (Bt = !0)
      } while (!Bt);
      if (!kt) throw "HDR Bad header format, unsupported FORMAT";
      St += rt.length + 1, rt = gt(tt, St);
      const Nt = /^-Y (.*) \+X (.*)$/g.exec(rt);
      if (!Nt || Nt.length < 3) throw "HDR Bad header format, no size";
      const Lt = parseInt(Nt[2]),
        Yt = parseInt(Nt[1]);
      if (Lt < 8 || Lt > 32767) throw "HDR Bad header format, unsupported size";
      return St += rt.length + 1, {
        height: Yt,
        width: Lt,
        dataPosition: St
      }
    }

    function Yt(tt, rt) {
      return function(tt, rt) {
        let Bt = rt.height;
        const kt = rt.width;
        let St, gt, Lt, Yt, dt, xt, nt, Ut, Mt = rt.dataPosition;
        const it = new ArrayBuffer(4 * kt),
          Wt = new Uint8Array(it),
          ft = new ArrayBuffer(rt.width * rt.height * 4 * 3),
          Kt = new Float32Array(ft);
        for (; Bt > 0;) {
          if (St = tt[Mt++], gt = tt[Mt++], Lt = tt[Mt++], Yt = tt[Mt++], 2 != St || 2 != gt || 128 & Lt || rt.width < 8 || rt.width > 32767) return Dt(tt, rt);
          if ((Lt << 8 | Yt) != kt) throw "HDR Bad header format, wrong scan line width";
          for (xt = 0, Ut = 0; Ut < 4; Ut++)
            for (nt = (Ut + 1) * kt; xt < nt;)
              if (St = tt[Mt++], gt = tt[Mt++], St > 128) {
                if (dt = St - 128, 0 == dt || dt > nt - xt) throw "HDR Bad Format, bad scanline data (run)";
                for (; dt-- > 0;) Wt[xt++] = gt
              } else {
                if (dt = St, 0 == dt || dt > nt - xt) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Wt[xt++] = gt, --dt > 0)
                  for (let rt = 0; rt < dt; rt++) Wt[xt++] = tt[Mt++]
              } for (Ut = 0; Ut < kt; Ut++) St = Wt[Ut], gt = Wt[Ut + kt], Lt = Wt[Ut + 2 * kt], Yt = Wt[Ut + 3 * kt], Nt(Kt, St, gt, Lt, Yt, (rt.height - Bt) * kt * 3 + 3 * Ut);
          Bt--
        }
        return Kt
      }(tt, rt)
    }

    function Dt(tt, rt) {
      let Bt = rt.height;
      const kt = rt.width;
      let St, gt, Lt, Yt, Dt, dt = rt.dataPosition;
      const xt = new ArrayBuffer(rt.width * rt.height * 4 * 3),
        nt = new Float32Array(xt);
      for (; Bt > 0;) {
        for (Dt = 0; Dt < rt.width; Dt++) St = tt[dt++], gt = tt[dt++], Lt = tt[dt++], Yt = tt[dt++], Nt(nt, St, gt, Lt, Yt, (rt.height - Bt) * kt * 3 + 3 * Dt);
        Bt--
      }
      return nt
    }
    St.FACE_LEFT = [new kt.o(-1, -1, -1), new kt.o(1, -1, -1), new kt.o(-1, 1, -1), new kt.o(1, 1, -1)], St.FACE_RIGHT = [new kt.o(1, -1, 1), new kt.o(-1, -1, 1), new kt.o(1, 1, 1), new kt.o(-1, 1, 1)], St.FACE_FRONT = [new kt.o(1, -1, -1), new kt.o(1, -1, 1), new kt.o(1, 1, -1), new kt.o(1, 1, 1)], St.FACE_BACK = [new kt.o(-1, -1, 1), new kt.o(-1, -1, -1), new kt.o(-1, 1, 1), new kt.o(-1, 1, -1)], St.FACE_DOWN = [new kt.o(1, 1, -1), new kt.o(1, 1, 1), new kt.o(-1, 1, -1), new kt.o(-1, 1, 1)], St.FACE_UP = [new kt.o(-1, -1, -1), new kt.o(-1, -1, 1), new kt.o(1, -1, -1), new kt.o(1, -1, 1)];
    class dt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(tt, rt, Bt) {
        const kt = new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength),
          St = Lt(kt),
          Nt = Yt(kt, St),
          gt = St.width * St.height,
          Dt = new Float32Array(4 * gt);
        for (let Lt = 0; Lt < gt; Lt += 1) Dt[4 * Lt] = Nt[3 * Lt], Dt[4 * Lt + 1] = Nt[3 * Lt + 1], Dt[4 * Lt + 2] = Nt[3 * Lt + 2], Dt[4 * Lt + 3] = 1;
        Bt(St.width, St.height, rt.generateMipMaps, !1, (() => {
          const tt = rt.eW();
          rt.type = 1, rt.format = 5, rt._gammaSpace = !1, tt._uploadDataToTextureDirectly(rt, Dt)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);