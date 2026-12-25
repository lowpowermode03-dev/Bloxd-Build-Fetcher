export const id = 377;
export const ids = [377];
export const modules = {
  55069: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      _TGATextureLoader: () => Lt
    });
    var kt = Bt(43394);

    function St(tt) {
      let rt = 0;
      return {
        id_length: tt[rt++],
        colormap_type: tt[rt++],
        image_type: tt[rt++],
        colormap_index: tt[rt++] | tt[rt++] << 8,
        colormap_length: tt[rt++] | tt[rt++] << 8,
        colormap_size: tt[rt++],
        origin: [tt[rt++] | tt[rt++] << 8, tt[rt++] | tt[rt++] << 8],
        width: tt[rt++] | tt[rt++] << 8,
        height: tt[rt++] | tt[rt++] << 8,
        pixel_size: tt[rt++],
        flags: tt[17]
      }
    }

    function Nt(tt, rt) {
      if (rt.length < 19) return void kt.d.Error("Unable to load TGA file - Not enough data to contain header");
      let Bt = 18;
      const Nt = St(rt);
      if (Nt.id_length + Bt > rt.length) return void kt.d.Error("Unable to load TGA file - Not enough data");
      Bt += Nt.id_length;
      let Lt, Yt = !1,
        Dt = !1,
        dt = !1;
      switch (Nt.image_type) {
        case 9:
          Yt = !0;
        case 1:
          Dt = !0;
          break;
        case 10:
          Yt = !0;
        case 2:
          break;
        case 11:
          Yt = !0;
        case 3:
          dt = !0
      }
      const xt = Nt.pixel_size >> 3,
        nt = Nt.width * Nt.height * xt;
      let Ut, Mt, it, Wt, ft, Kt, Zt;
      if (Dt && (Ut = rt.subarray(Bt, Bt += Nt.colormap_length * (Nt.colormap_size >> 3))), Yt) {
        let tt, kt, St;
        Lt = new Uint8Array(nt);
        let Nt = 0;
        const gt = new Uint8Array(xt);
        for (; Bt < nt && Nt < nt;)
          if (tt = rt[Bt++], kt = 1 + (127 & tt), 128 & tt) {
            for (St = 0; St < xt; ++St) gt[St] = rt[Bt++];
            for (St = 0; St < kt; ++St) Lt.set(gt, Nt + St * xt);
            Nt += xt * kt
          } else {
            for (kt *= xt, St = 0; St < kt; ++St) Lt[Nt + St] = rt[Bt++];
            Nt += kt
          }
      } else Lt = rt.subarray(Bt, Bt + (Dt ? Nt.width * Nt.height : nt));
      switch ((48 & Nt.flags) >> 4) {
        default:
        case 2:
          Mt = 0, Wt = 1, Zt = Nt.width, it = 0, ft = 1, Kt = Nt.height;
          break;
        case 0:
          Mt = 0, Wt = 1, Zt = Nt.width, it = Nt.height - 1, ft = -1, Kt = -1;
          break;
        case 3:
          Mt = Nt.width - 1, Wt = -1, Zt = -1, it = 0, ft = 1, Kt = Nt.height;
          break;
        case 1:
          Mt = Nt.width - 1, Wt = -1, Zt = -1, it = Nt.height - 1, ft = -1, Kt = -1
      }
      const Xt = "_getImageData" + (dt ? "Grey" : "") + Nt.pixel_size + "bits",
        Qt = gt[Xt](Nt, Ut, Lt, it, ft, Kt, Mt, Wt, Zt);
      tt.eW()._uploadDataToTextureDirectly(tt, Qt)
    }
    const gt = {
      GetTGAHeader: St,
      UploadContent: Nt,
      _getImageData8bits: function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        const Dt = Bt,
          dt = rt,
          xt = tt.width,
          nt = tt.height;
        let Ut, Mt, it, Wt = 0;
        const ft = new Uint8Array(xt * nt * 4);
        for (it = kt; it !== Nt; it += St)
          for (Mt = gt; Mt !== Yt; Mt += Lt, Wt++) Ut = Dt[Wt], ft[4 * (Mt + xt * it) + 3] = 255, ft[4 * (Mt + xt * it) + 2] = dt[3 * Ut + 0], ft[4 * (Mt + xt * it) + 1] = dt[3 * Ut + 1], ft[4 * (Mt + xt * it) + 0] = dt[3 * Ut + 2];
        return ft
      },
      _getImageData16bits: function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        const Dt = Bt,
          dt = tt.width,
          xt = tt.height;
        let nt, Ut, Mt, it = 0;
        const Wt = new Uint8Array(dt * xt * 4);
        for (Mt = kt; Mt !== Nt; Mt += St)
          for (Ut = gt; Ut !== Yt; Ut += Lt, it += 2) {
            nt = Dt[it + 0] + (Dt[it + 1] << 8);
            const tt = 255 * ((31744 & nt) >> 10) / 31 | 0,
              rt = 255 * ((992 & nt) >> 5) / 31 | 0,
              Bt = 255 * (31 & nt) / 31 | 0;
            Wt[4 * (Ut + dt * Mt) + 0] = tt, Wt[4 * (Ut + dt * Mt) + 1] = rt, Wt[4 * (Ut + dt * Mt) + 2] = Bt, Wt[4 * (Ut + dt * Mt) + 3] = 32768 & nt ? 0 : 255
          }
        return Wt
      },
      _getImageData24bits: function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        const Dt = Bt,
          dt = tt.width,
          xt = tt.height;
        let nt, Ut, Mt = 0;
        const it = new Uint8Array(dt * xt * 4);
        for (Ut = kt; Ut !== Nt; Ut += St)
          for (nt = gt; nt !== Yt; nt += Lt, Mt += 3) it[4 * (nt + dt * Ut) + 3] = 255, it[4 * (nt + dt * Ut) + 2] = Dt[Mt + 0], it[4 * (nt + dt * Ut) + 1] = Dt[Mt + 1], it[4 * (nt + dt * Ut) + 0] = Dt[Mt + 2];
        return it
      },
      _getImageData32bits: function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        const Dt = Bt,
          dt = tt.width,
          xt = tt.height;
        let nt, Ut, Mt = 0;
        const it = new Uint8Array(dt * xt * 4);
        for (Ut = kt; Ut !== Nt; Ut += St)
          for (nt = gt; nt !== Yt; nt += Lt, Mt += 4) it[4 * (nt + dt * Ut) + 2] = Dt[Mt + 0], it[4 * (nt + dt * Ut) + 1] = Dt[Mt + 1], it[4 * (nt + dt * Ut) + 0] = Dt[Mt + 2], it[4 * (nt + dt * Ut) + 3] = Dt[Mt + 3];
        return it
      },
      _getImageDataGrey8bits: function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        const Dt = Bt,
          dt = tt.width,
          xt = tt.height;
        let nt, Ut, Mt, it = 0;
        const Wt = new Uint8Array(dt * xt * 4);
        for (Mt = kt; Mt !== Nt; Mt += St)
          for (Ut = gt; Ut !== Yt; Ut += Lt, it++) nt = Dt[it], Wt[4 * (Ut + dt * Mt) + 0] = nt, Wt[4 * (Ut + dt * Mt) + 1] = nt, Wt[4 * (Ut + dt * Mt) + 2] = nt, Wt[4 * (Ut + dt * Mt) + 3] = 255;
        return Wt
      },
      _getImageDataGrey16bits: function(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        const Dt = Bt,
          dt = tt.width,
          xt = tt.height;
        let nt, Ut, Mt = 0;
        const it = new Uint8Array(dt * xt * 4);
        for (Ut = kt; Ut !== Nt; Ut += St)
          for (nt = gt; nt !== Yt; nt += Lt, Mt += 2) it[4 * (nt + dt * Ut) + 0] = Dt[Mt + 0], it[4 * (nt + dt * Ut) + 1] = Dt[Mt + 0], it[4 * (nt + dt * Ut) + 2] = Dt[Mt + 0], it[4 * (nt + dt * Ut) + 3] = Dt[Mt + 1];
        return it
      }
    };
    class Lt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(tt, rt, Bt) {
        const kt = new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength),
          gt = St(kt);
        Bt(gt.width, gt.height, rt.generateMipMaps, !1, (() => {
          Nt(rt, kt)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);