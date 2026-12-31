export const id = 383;
export const ids = [383];
export const modules = {
  56231: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      _HDRTextureLoader: () => AU
    });
    var EU = aU(44459);
    class cU {
      static ConvertPanoramaToCubemap(UU, pU, aU, EU) {
        let cU, XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          dU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (UU.length != pU * aU * 3) {
          if (UU.length != pU * aU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          cU = 4
        } else cU = 3;
        return {
          front: this.CreateCubemapTexture(EU, this.FACE_FRONT, UU, pU, aU, XU, dU, cU),
          back: this.CreateCubemapTexture(EU, this.FACE_BACK, UU, pU, aU, XU, dU, cU),
          left: this.CreateCubemapTexture(EU, this.FACE_LEFT, UU, pU, aU, XU, dU, cU),
          right: this.CreateCubemapTexture(EU, this.FACE_RIGHT, UU, pU, aU, XU, dU, cU),
          up: this.CreateCubemapTexture(EU, this.FACE_UP, UU, pU, aU, XU, dU, cU),
          down: this.CreateCubemapTexture(EU, this.FACE_DOWN, UU, pU, aU, XU, dU, cU),
          size: EU,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(UU, pU, aU, EU, cU, XU, dU, HU) {
        const sU = new ArrayBuffer(UU * UU * 4 * 3),
          hU = new Float32Array(sU),
          DU = XU ? Math.max(1, Math.round(EU / 4 / UU)) : 1,
          vU = 1 / DU,
          AU = vU * vU,
          nU = pU[1].subtract(pU[0]).scale(vU / UU),
          MU = pU[3].subtract(pU[2]).scale(vU / UU),
          KU = 1 / UU;
        let VU = 0;
        for (let bU = 0; bU < UU; bU++)
          for (let XU = 0; XU < DU; XU++) {
            let XU = pU[0],
              sU = pU[2];
            for (let pU = 0; pU < UU; pU++)
              for (let vU = 0; vU < DU; vU++) {
                const DU = sU.subtract(XU).scale(VU).add(XU);
                DU.normalize();
                const vU = this.CalcProjectionSpherical(DU, aU, EU, cU, HU, dU);
                hU[bU * UU * 3 + 3 * pU + 0] += vU.r * AU, hU[bU * UU * 3 + 3 * pU + 1] += vU.g * AU, hU[bU * UU * 3 + 3 * pU + 2] += vU.b * AU, XU = XU.add(nU), sU = sU.add(MU)
              }
            VU += KU * vU
          }
        return hU
      }
      static CalcProjectionSpherical(UU, pU, aU, EU, cU, XU) {
        let dU = Math.atan2(UU.z, UU.x);
        const HU = Math.acos(UU.y);
        for (; dU < -Math.PI;) dU += 2 * Math.PI;
        for (; dU > Math.PI;) dU -= 2 * Math.PI;
        let sU = dU / Math.PI;
        const hU = HU / Math.PI;
        sU = .5 * sU + .5;
        let DU = Math.round(sU * aU);
        DU < 0 ? DU = 0 : DU >= aU && (DU = aU - 1);
        let vU = Math.round(hU * EU);
        vU < 0 ? vU = 0 : vU >= EU && (vU = EU - 1);
        const AU = XU ? EU - vU - 1 : vU;
        return {
          r: pU[AU * aU * cU + DU * cU + 0],
          g: pU[AU * aU * cU + DU * cU + 1],
          b: pU[AU * aU * cU + DU * cU + 2]
        }
      }
    }

    function XU(UU, pU) {
      return pU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, pU - 1023) : pU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, pU + 1074) : UU * Math.pow(2, pU)
    }

    function dU(UU, pU, aU, EU, cU, dU) {
      cU > 0 ? (cU = XU(1, cU - 136), UU[dU + 0] = pU * cU, UU[dU + 1] = aU * cU, UU[dU + 2] = EU * cU) : (UU[dU + 0] = 0, UU[dU + 1] = 0, UU[dU + 2] = 0)
    }

    function HU(UU, pU) {
      let aU, EU = "";
      for (let cU = pU; cU < UU.length - pU && (aU = String.fromCharCode(UU[cU]), "\n" != aU); cU++) EU += aU;
      return EU
    }

    function sU(UU) {
      let pU = HU(UU, 0);
      if ("#" != pU[0] || "?" != pU[1]) throw "Bad HDR Format.";
      let aU = !1,
        EU = !1,
        cU = 0;
      do {
        cU += pU.length + 1, pU = HU(UU, cU), "FORMAT=32-bit_rle_rgbe" == pU ? EU = !0 : 0 == pU.length && (aU = !0)
      } while (!aU);
      if (!EU) throw "HDR Bad header format, unsupported FORMAT";
      cU += pU.length + 1, pU = HU(UU, cU);
      const XU = /^-Y (.*) \+X (.*)$/g.exec(pU);
      if (!XU || XU.length < 3) throw "HDR Bad header format, no size";
      const dU = parseInt(XU[2]),
        sU = parseInt(XU[1]);
      if (dU < 8 || dU > 32767) throw "HDR Bad header format, unsupported size";
      return cU += pU.length + 1, {
        height: sU,
        width: dU,
        dataPosition: cU
      }
    }

    function hU(UU, pU) {
      return DU(UU, pU)
    }

    function DU(UU, pU) {
      let aU = pU.height;
      const EU = pU.width;
      let cU, XU, HU, sU, hU, DU, AU, nU, MU = pU.dataPosition;
      const KU = new ArrayBuffer(4 * EU),
        VU = new Uint8Array(KU),
        bU = new ArrayBuffer(pU.width * pU.height * 4 * 3),
        CU = new Float32Array(bU);
      for (; aU > 0;) {
        if (cU = UU[MU++], XU = UU[MU++], HU = UU[MU++], sU = UU[MU++], 2 != cU || 2 != XU || 128 & HU || pU.width < 8 || pU.width > 32767) return vU(UU, pU);
        if ((HU << 8 | sU) != EU) throw "HDR Bad header format, wrong scan line width";
        for (DU = 0, nU = 0; nU < 4; nU++)
          for (AU = (nU + 1) * EU; DU < AU;)
            if (cU = UU[MU++], XU = UU[MU++], cU > 128) {
              if (hU = cU - 128, 0 == hU || hU > AU - DU) throw "HDR Bad Format, bad scanline data (run)";
              for (; hU-- > 0;) VU[DU++] = XU
            } else {
              if (hU = cU, 0 == hU || hU > AU - DU) throw "HDR Bad Format, bad scanline data (non-run)";
              if (VU[DU++] = XU, --hU > 0)
                for (let pU = 0; pU < hU; pU++) VU[DU++] = UU[MU++]
            } for (nU = 0; nU < EU; nU++) cU = VU[nU], XU = VU[nU + EU], HU = VU[nU + 2 * EU], sU = VU[nU + 3 * EU], dU(CU, cU, XU, HU, sU, (pU.height - aU) * EU * 3 + 3 * nU);
        aU--
      }
      return CU
    }

    function vU(UU, pU) {
      let aU = pU.height;
      const EU = pU.width;
      let cU, XU, HU, sU, hU, DU = pU.dataPosition;
      const vU = new ArrayBuffer(pU.width * pU.height * 4 * 3),
        AU = new Float32Array(vU);
      for (; aU > 0;) {
        for (hU = 0; hU < pU.width; hU++) cU = UU[DU++], XU = UU[DU++], HU = UU[DU++], sU = UU[DU++], dU(AU, cU, XU, HU, sU, (pU.height - aU) * EU * 3 + 3 * hU);
        aU--
      }
      return AU
    }
    cU.FACE_LEFT = [new EU.t(-1, -1, -1), new EU.t(1, -1, -1), new EU.t(-1, 1, -1), new EU.t(1, 1, -1)], cU.FACE_RIGHT = [new EU.t(1, -1, 1), new EU.t(-1, -1, 1), new EU.t(1, 1, 1), new EU.t(-1, 1, 1)], cU.FACE_FRONT = [new EU.t(1, -1, -1), new EU.t(1, -1, 1), new EU.t(1, 1, -1), new EU.t(1, 1, 1)], cU.FACE_BACK = [new EU.t(-1, -1, 1), new EU.t(-1, -1, -1), new EU.t(-1, 1, 1), new EU.t(-1, 1, -1)], cU.FACE_DOWN = [new EU.t(1, 1, -1), new EU.t(1, 1, 1), new EU.t(-1, 1, -1), new EU.t(-1, 1, 1)], cU.FACE_UP = [new EU.t(-1, -1, -1), new EU.t(-1, -1, 1), new EU.t(1, -1, -1), new EU.t(1, -1, 1)];
    class AU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(UU, pU, aU) {
        const EU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
          cU = sU(EU),
          XU = hU(EU, cU),
          dU = cU.width * cU.height,
          HU = new Float32Array(4 * dU);
        for (let sU = 0; sU < dU; sU += 1) HU[4 * sU] = XU[3 * sU], HU[4 * sU + 1] = XU[3 * sU + 1], HU[4 * sU + 2] = XU[3 * sU + 2], HU[4 * sU + 3] = 1;
        aU(cU.width, cU.height, pU.generateMipMaps, !1, (() => {
          const UU = pU.KV();
          pU.type = 1, pU.format = 5, pU._gammaSpace = !1, UU._uploadDataToTextureDirectly(pU, HU)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);