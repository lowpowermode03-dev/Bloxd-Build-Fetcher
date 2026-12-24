export const id = 375;
export const ids = [375];
export const modules = {
  55214: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      _HDRTextureLoader: () => vi
    });
    var ei = Ui(43414);
    class Ri {
      static ConvertPanoramaToCubemap(ii, ui, Ui, ei) {
        let Ri, Wi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          mi = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        if (!ii) throw "ConvertPanoramaToCubemap: input cannot be null";
        if (ii.length != ui * Ui * 3) {
          if (ii.length != ui * Ui * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
          Ri = 4
        } else Ri = 3;
        return {
          front: this.CreateCubemapTexture(ei, this.FACE_FRONT, ii, ui, Ui, Wi, mi, Ri),
          back: this.CreateCubemapTexture(ei, this.FACE_BACK, ii, ui, Ui, Wi, mi, Ri),
          left: this.CreateCubemapTexture(ei, this.FACE_LEFT, ii, ui, Ui, Wi, mi, Ri),
          right: this.CreateCubemapTexture(ei, this.FACE_RIGHT, ii, ui, Ui, Wi, mi, Ri),
          up: this.CreateCubemapTexture(ei, this.FACE_UP, ii, ui, Ui, Wi, mi, Ri),
          down: this.CreateCubemapTexture(ei, this.FACE_DOWN, ii, ui, Ui, Wi, mi, Ri),
          size: ei,
          type: 1,
          format: 4,
          gammaSpace: !1
        }
      }
      static CreateCubemapTexture(ii, ui, Ui, ei, Ri, Wi, mi, li) {
        const Gi = new ArrayBuffer(ii * ii * 4 * 3),
          Ii = new Float32Array(Gi),
          vi = Wi ? Math.max(1, Math.round(ei / 4 / ii)) : 1,
          Si = 1 / vi,
          Pi = Si * Si,
          Di = ui[1].subtract(ui[0]).scale(Si / ii),
          Zi = ui[3].subtract(ui[2]).scale(Si / ii),
          Xi = 1 / ii;
        let Qi = 0;
        for (let zi = 0; zi < ii; zi++)
          for (let Wi = 0; Wi < vi; Wi++) {
            let Wi = ui[0],
              Gi = ui[2];
            for (let ui = 0; ui < ii; ui++)
              for (let Si = 0; Si < vi; Si++) {
                const vi = Gi.subtract(Wi).scale(Qi).add(Wi);
                vi.normalize();
                const Si = this.CalcProjectionSpherical(vi, Ui, ei, Ri, li, mi);
                Ii[zi * ii * 3 + 3 * ui + 0] += Si.r * Pi, Ii[zi * ii * 3 + 3 * ui + 1] += Si.g * Pi, Ii[zi * ii * 3 + 3 * ui + 2] += Si.b * Pi, Wi = Wi.add(Di), Gi = Gi.add(Zi)
              }
            Qi += Xi * Si
          }
        return Ii
      }
      static CalcProjectionSpherical(ii, ui, Ui, ei, Ri, Wi) {
        let mi = Math.atan2(ii.z, ii.x);
        const li = Math.acos(ii.y);
        for (; mi < -Math.PI;) mi += 2 * Math.PI;
        for (; mi > Math.PI;) mi -= 2 * Math.PI;
        let Gi = mi / Math.PI;
        const Ii = li / Math.PI;
        Gi = .5 * Gi + .5;
        let vi = Math.round(Gi * Ui);
        vi < 0 ? vi = 0 : vi >= Ui && (vi = Ui - 1);
        let Si = Math.round(Ii * ei);
        Si < 0 ? Si = 0 : Si >= ei && (Si = ei - 1);
        const Pi = Wi ? ei - Si - 1 : Si;
        return {
          r: ui[Pi * Ui * Ri + vi * Ri + 0],
          g: ui[Pi * Ui * Ri + vi * Ri + 1],
          b: ui[Pi * Ui * Ri + vi * Ri + 2]
        }
      }
    }

    function Wi(ii, ui, Ui, ei, Ri, Wi) {
      Ri > 0 ? (Ri = function(ii, ui) {
        return ui > 1023 ? ii * Math.pow(2, 1023) * Math.pow(2, ui - 1023) : ui < -1074 ? ii * Math.pow(2, -1074) * Math.pow(2, ui + 1074) : ii * Math.pow(2, ui)
      }(1, Ri - 136), ii[Wi + 0] = ui * Ri, ii[Wi + 1] = Ui * Ri, ii[Wi + 2] = ei * Ri) : (ii[Wi + 0] = 0, ii[Wi + 1] = 0, ii[Wi + 2] = 0)
    }

    function mi(ii, ui) {
      let Ui, ei = "";
      for (let Ri = ui; Ri < ii.length - ui && (Ui = String.fromCharCode(ii[Ri]), "\n" != Ui); Ri++) ei += Ui;
      return ei
    }

    function li(ii) {
      let ui = mi(ii, 0);
      if ("#" != ui[0] || "?" != ui[1]) throw "Bad HDR Format.";
      let Ui = !1,
        ei = !1,
        Ri = 0;
      do {
        Ri += ui.length + 1, ui = mi(ii, Ri), "FORMAT=32-bit_rle_rgbe" == ui ? ei = !0 : 0 == ui.length && (Ui = !0)
      } while (!Ui);
      if (!ei) throw "HDR Bad header format, unsupported FORMAT";
      Ri += ui.length + 1, ui = mi(ii, Ri);
      const Wi = /^-Y (.*) \+X (.*)$/g.exec(ui);
      if (!Wi || Wi.length < 3) throw "HDR Bad header format, no size";
      const li = parseInt(Wi[2]),
        Gi = parseInt(Wi[1]);
      if (li < 8 || li > 32767) throw "HDR Bad header format, unsupported size";
      return Ri += ui.length + 1, {
        height: Gi,
        width: li,
        dataPosition: Ri
      }
    }

    function Gi(ii, ui) {
      return function(ii, ui) {
        let Ui = ui.height;
        const ei = ui.width;
        let Ri, mi, li, Gi, vi, Si, Pi, Di, Zi = ui.dataPosition;
        const Xi = new ArrayBuffer(4 * ei),
          Qi = new Uint8Array(Xi),
          zi = new ArrayBuffer(ui.width * ui.height * 4 * 3),
          Yi = new Float32Array(zi);
        for (; Ui > 0;) {
          if (Ri = ii[Zi++], mi = ii[Zi++], li = ii[Zi++], Gi = ii[Zi++], 2 != Ri || 2 != mi || 128 & li || ui.width < 8 || ui.width > 32767) return Ii(ii, ui);
          if ((li << 8 | Gi) != ei) throw "HDR Bad header format, wrong scan line width";
          for (Si = 0, Di = 0; Di < 4; Di++)
            for (Pi = (Di + 1) * ei; Si < Pi;)
              if (Ri = ii[Zi++], mi = ii[Zi++], Ri > 128) {
                if (vi = Ri - 128, 0 == vi || vi > Pi - Si) throw "HDR Bad Format, bad scanline data (run)";
                for (; vi-- > 0;) Qi[Si++] = mi
              } else {
                if (vi = Ri, 0 == vi || vi > Pi - Si) throw "HDR Bad Format, bad scanline data (non-run)";
                if (Qi[Si++] = mi, --vi > 0)
                  for (let ui = 0; ui < vi; ui++) Qi[Si++] = ii[Zi++]
              } for (Di = 0; Di < ei; Di++) Ri = Qi[Di], mi = Qi[Di + ei], li = Qi[Di + 2 * ei], Gi = Qi[Di + 3 * ei], Wi(Yi, Ri, mi, li, Gi, (ui.height - Ui) * ei * 3 + 3 * Di);
          Ui--
        }
        return Yi
      }(ii, ui)
    }

    function Ii(ii, ui) {
      let Ui = ui.height;
      const ei = ui.width;
      let Ri, mi, li, Gi, Ii, vi = ui.dataPosition;
      const Si = new ArrayBuffer(ui.width * ui.height * 4 * 3),
        Pi = new Float32Array(Si);
      for (; Ui > 0;) {
        for (Ii = 0; Ii < ui.width; Ii++) Ri = ii[vi++], mi = ii[vi++], li = ii[vi++], Gi = ii[vi++], Wi(Pi, Ri, mi, li, Gi, (ui.height - Ui) * ei * 3 + 3 * Ii);
        Ui--
      }
      return Pi
    }
    Ri.FACE_LEFT = [new ei.p(-1, -1, -1), new ei.p(1, -1, -1), new ei.p(-1, 1, -1), new ei.p(1, 1, -1)], Ri.FACE_RIGHT = [new ei.p(1, -1, 1), new ei.p(-1, -1, 1), new ei.p(1, 1, 1), new ei.p(-1, 1, 1)], Ri.FACE_FRONT = [new ei.p(1, -1, -1), new ei.p(1, -1, 1), new ei.p(1, 1, -1), new ei.p(1, 1, 1)], Ri.FACE_BACK = [new ei.p(-1, -1, 1), new ei.p(-1, -1, -1), new ei.p(-1, 1, 1), new ei.p(-1, 1, -1)], Ri.FACE_DOWN = [new ei.p(1, 1, -1), new ei.p(1, 1, 1), new ei.p(-1, 1, -1), new ei.p(-1, 1, 1)], Ri.FACE_UP = [new ei.p(-1, -1, -1), new ei.p(-1, -1, 1), new ei.p(1, -1, -1), new ei.p(1, -1, 1)];
    class vi {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".hdr not supported in Cube."
      }
      loadData(ii, ui, Ui) {
        const ei = new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength),
          Ri = li(ei),
          Wi = Gi(ei, Ri),
          mi = Ri.width * Ri.height,
          Ii = new Float32Array(4 * mi);
        for (let li = 0; li < mi; li += 1) Ii[4 * li] = Wi[3 * li], Ii[4 * li + 1] = Wi[3 * li + 1], Ii[4 * li + 2] = Wi[3 * li + 2], Ii[4 * li + 3] = 1;
        Ui(Ri.width, Ri.height, ui.generateMipMaps, !1, (() => {
          const ii = ui.FX();
          ui.type = 1, ui.format = 5, ui._gammaSpace = !1, ii._uploadDataToTextureDirectly(ui, Ii)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);