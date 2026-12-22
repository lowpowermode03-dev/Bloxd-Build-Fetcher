export const id = 376;
export const ids = [376];
export const modules = {
  55034: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      _TGATextureLoader: () => Hk
    });
    var Qk = Gk(43376);

    function hk(kk) {
      let mk = 0;
      return {
        id_length: kk[mk++],
        colormap_type: kk[mk++],
        image_type: kk[mk++],
        colormap_index: kk[mk++] | kk[mk++] << 8,
        colormap_length: kk[mk++] | kk[mk++] << 8,
        colormap_size: kk[mk++],
        origin: [kk[mk++] | kk[mk++] << 8, kk[mk++] | kk[mk++] << 8],
        width: kk[mk++] | kk[mk++] << 8,
        height: kk[mk++] | kk[mk++] << 8,
        pixel_size: kk[mk++],
        flags: kk[17]
      }
    }

    function ck(kk, mk) {
      if (mk.length < 19) return void Qk.c.Error("Unable to load TGA file - Not enough data to contain header");
      let Gk = 18;
      const ck = hk(mk);
      if (ck.id_length + Gk > mk.length) return void Qk.c.Error("Unable to load TGA file - Not enough data");
      Gk += ck.id_length;
      let Hk, Jk = !1,
        dk = !1,
        Zk = !1;
      switch (ck.image_type) {
        case 9:
          Jk = !0;
        case 1:
          dk = !0;
          break;
        case 10:
          Jk = !0;
        case 2:
          break;
        case 11:
          Jk = !0;
        case 3:
          Zk = !0
      }
      const jk = ck.pixel_size >> 3,
        Mk = ck.width * ck.height * jk;
      let nk, ek, Xk, Uk, gk, lk, pk;
      if (dk && (nk = mk.subarray(Gk, Gk += ck.colormap_length * (ck.colormap_size >> 3))), Jk) {
        let kk, Qk, hk;
        Hk = new Uint8Array(Mk);
        let ck = 0;
        const xk = new Uint8Array(jk);
        for (; Gk < Mk && ck < Mk;)
          if (kk = mk[Gk++], Qk = 1 + (127 & kk), 128 & kk) {
            for (hk = 0; hk < jk; ++hk) xk[hk] = mk[Gk++];
            for (hk = 0; hk < Qk; ++hk) Hk.set(xk, ck + hk * jk);
            ck += jk * Qk
          } else {
            for (Qk *= jk, hk = 0; hk < Qk; ++hk) Hk[ck + hk] = mk[Gk++];
            ck += Qk
          }
      } else Hk = mk.subarray(Gk, Gk + (dk ? ck.width * ck.height : Mk));
      switch ((48 & ck.flags) >> 4) {
        default:
        case 2:
          ek = 0, Uk = 1, pk = ck.width, Xk = 0, gk = 1, lk = ck.height;
          break;
        case 0:
          ek = 0, Uk = 1, pk = ck.width, Xk = ck.height - 1, gk = -1, lk = -1;
          break;
        case 3:
          ek = ck.width - 1, Uk = -1, pk = -1, Xk = 0, gk = 1, lk = ck.height;
          break;
        case 1:
          ek = ck.width - 1, Uk = -1, pk = -1, Xk = ck.height - 1, gk = -1, lk = -1
      }
      const qk = "_getImageData" + (Zk ? "Grey" : "") + ck.pixel_size + "bits",
        Ck = xk[qk](ck, nk, Hk, Xk, gk, lk, ek, Uk, pk);
      kk.rU()._uploadDataToTextureDirectly(kk, Ck)
    }
    const xk = {
      GetTGAHeader: hk,
      UploadContent: ck,
      _getImageData8bits: function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        const dk = Gk,
          Zk = mk,
          jk = kk.width,
          Mk = kk.height;
        let nk, ek, Xk, Uk = 0;
        const gk = new Uint8Array(jk * Mk * 4);
        for (Xk = Qk; Xk !== ck; Xk += hk)
          for (ek = xk; ek !== Jk; ek += Hk, Uk++) nk = dk[Uk], gk[4 * (ek + jk * Xk) + 3] = 255, gk[4 * (ek + jk * Xk) + 2] = Zk[3 * nk + 0], gk[4 * (ek + jk * Xk) + 1] = Zk[3 * nk + 1], gk[4 * (ek + jk * Xk) + 0] = Zk[3 * nk + 2];
        return gk
      },
      _getImageData16bits: function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        const dk = Gk,
          Zk = kk.width,
          jk = kk.height;
        let Mk, nk, ek, Xk = 0;
        const Uk = new Uint8Array(Zk * jk * 4);
        for (ek = Qk; ek !== ck; ek += hk)
          for (nk = xk; nk !== Jk; nk += Hk, Xk += 2) {
            Mk = dk[Xk + 0] + (dk[Xk + 1] << 8);
            const kk = 255 * ((31744 & Mk) >> 10) / 31 | 0,
              mk = 255 * ((992 & Mk) >> 5) / 31 | 0,
              Gk = 255 * (31 & Mk) / 31 | 0;
            Uk[4 * (nk + Zk * ek) + 0] = kk, Uk[4 * (nk + Zk * ek) + 1] = mk, Uk[4 * (nk + Zk * ek) + 2] = Gk, Uk[4 * (nk + Zk * ek) + 3] = 32768 & Mk ? 0 : 255
          }
        return Uk
      },
      _getImageData24bits: function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        const dk = Gk,
          Zk = kk.width,
          jk = kk.height;
        let Mk, nk, ek = 0;
        const Xk = new Uint8Array(Zk * jk * 4);
        for (nk = Qk; nk !== ck; nk += hk)
          for (Mk = xk; Mk !== Jk; Mk += Hk, ek += 3) Xk[4 * (Mk + Zk * nk) + 3] = 255, Xk[4 * (Mk + Zk * nk) + 2] = dk[ek + 0], Xk[4 * (Mk + Zk * nk) + 1] = dk[ek + 1], Xk[4 * (Mk + Zk * nk) + 0] = dk[ek + 2];
        return Xk
      },
      _getImageData32bits: function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        const dk = Gk,
          Zk = kk.width,
          jk = kk.height;
        let Mk, nk, ek = 0;
        const Xk = new Uint8Array(Zk * jk * 4);
        for (nk = Qk; nk !== ck; nk += hk)
          for (Mk = xk; Mk !== Jk; Mk += Hk, ek += 4) Xk[4 * (Mk + Zk * nk) + 2] = dk[ek + 0], Xk[4 * (Mk + Zk * nk) + 1] = dk[ek + 1], Xk[4 * (Mk + Zk * nk) + 0] = dk[ek + 2], Xk[4 * (Mk + Zk * nk) + 3] = dk[ek + 3];
        return Xk
      },
      _getImageDataGrey8bits: function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        const dk = Gk,
          Zk = kk.width,
          jk = kk.height;
        let Mk, nk, ek, Xk = 0;
        const Uk = new Uint8Array(Zk * jk * 4);
        for (ek = Qk; ek !== ck; ek += hk)
          for (nk = xk; nk !== Jk; nk += Hk, Xk++) Mk = dk[Xk], Uk[4 * (nk + Zk * ek) + 0] = Mk, Uk[4 * (nk + Zk * ek) + 1] = Mk, Uk[4 * (nk + Zk * ek) + 2] = Mk, Uk[4 * (nk + Zk * ek) + 3] = 255;
        return Uk
      },
      _getImageDataGrey16bits: function(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        const dk = Gk,
          Zk = kk.width,
          jk = kk.height;
        let Mk, nk, ek = 0;
        const Xk = new Uint8Array(Zk * jk * 4);
        for (nk = Qk; nk !== ck; nk += hk)
          for (Mk = xk; Mk !== Jk; Mk += Hk, ek += 2) Xk[4 * (Mk + Zk * nk) + 0] = dk[ek + 0], Xk[4 * (Mk + Zk * nk) + 1] = dk[ek + 0], Xk[4 * (Mk + Zk * nk) + 2] = dk[ek + 0], Xk[4 * (Mk + Zk * nk) + 3] = dk[ek + 1];
        return Xk
      }
    };
    class Hk {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".env not supported in Cube."
      }
      loadData(kk, mk, Gk) {
        const Qk = new Uint8Array(kk.buffer, kk.byteOffset, kk.byteLength),
          xk = hk(Qk);
        Gk(xk.width, xk.height, mk.generateMipMaps, !1, (() => {
          ck(mk, Qk)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);