export const id = 376;
export const ids = [376];
export const modules = {
  55660: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      _IESTextureLoader: () => vh
    });
    var xh = Bh(43896);

    function Vh(hh) {
      return hh.split(" ").filter((hh => "" !== hh)).map((hh => parseFloat(hh)))
    }

    function kh(hh, bh, Bh) {
      for (; Bh.length !== bh;) {
        const bh = Vh(hh.lines[hh.index++]);
        Bh.push(...bh)
      }
    }

    function Oh(hh, bh, Bh) {
      let Vh = 0,
        kh = 0,
        Oh = 0,
        vh = 0,
        Zh = 0,
        Rh = 0;
      for (let xh = 0; xh < hh.numberOfHorizontalAngles - 1; xh++)
        if (Bh < hh.horizontalAngles[xh + 1] || xh === hh.numberOfHorizontalAngles - 2) {
          kh = xh, Oh = hh.horizontalAngles[xh], vh = hh.horizontalAngles[xh + 1];
          break
        } for (let xh = 0; xh < hh.numberOfVerticalAngles - 1; xh++)
        if (bh < hh.verticalAngles[xh + 1] || xh === hh.numberOfVerticalAngles - 2) {
          Vh = xh, Zh = hh.verticalAngles[xh], Rh = hh.verticalAngles[xh + 1];
          break
        } const nh = vh - Oh,
        oh = Rh - Zh;
      if (0 === oh) return 0;
      const Wh = 0 === nh ? 0 : (Bh - Oh) / nh,
        Th = (bh - Zh) / oh,
        Hh = 0 === nh ? kh : kh + 1,
        th = (0, xh.h)(hh.candelaValues[kh][Vh], hh.candelaValues[Hh][Vh], Wh),
        fh = (0, xh.h)(hh.candelaValues[kh][Vh + 1], hh.candelaValues[Hh][Vh + 1], Wh);
      return (0, xh.h)(th, fh, Th)
    }
    class vh {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(hh, bh, Bh) {
        const xh = function(hh) {
          const bh = {
              lines: new TextDecoder("utf-8").decode(hh).split("\n"),
              index: 0
            },
            Bh = {
              version: bh.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (bh.index = 1; bh.lines.length > 0 && !bh.lines[bh.index].includes("TILT=");) bh.index++;
          bh.lines[bh.index].includes("INCLUDE"), bh.index++;
          const xh = Vh(bh.lines[bh.index++]);
          Bh.numberOfLights = xh[0], Bh.lumensPerLamp = xh[1], Bh.numberOfVerticalAngles = xh[3], Bh.numberOfHorizontalAngles = xh[4], Bh.photometricType = xh[5], Bh.unitsType = xh[6], Bh.width = xh[7], Bh.length = xh[8], Bh.height = xh[9], bh.index++;
          for (let Vh = 0; Vh < Bh.numberOfHorizontalAngles; Vh++) Bh.candelaValues[Vh] = [];
          kh(bh, Bh.numberOfVerticalAngles, Bh.verticalAngles), kh(bh, Bh.numberOfHorizontalAngles, Bh.horizontalAngles);
          for (let Vh = 0; Vh < Bh.numberOfHorizontalAngles; Vh++) kh(bh, Bh.numberOfVerticalAngles, Bh.candelaValues[Vh]);
          let vh = -1;
          for (let Vh = 0; Vh < Bh.numberOfHorizontalAngles; Vh++)
            for (let hh = 0; hh < Bh.numberOfVerticalAngles; hh++) vh = Math.max(vh, Bh.candelaValues[Vh][hh]);
          if (vh > 0)
            for (let Vh = 0; Vh < Bh.numberOfHorizontalAngles; Vh++)
              for (let hh = 0; hh < Bh.numberOfVerticalAngles; hh++) Bh.candelaValues[Vh][hh] /= vh;
          const Zh = 180,
            Rh = 360,
            nh = new Float32Array(64800),
            oh = Bh.horizontalAngles[0],
            Wh = Bh.horizontalAngles[Bh.numberOfHorizontalAngles - 1];
          for (let Vh = 0; Vh < 64800; Vh++) {
            let hh = Vh % Rh;
            const bh = Math.floor(Vh / Rh);
            Wh - oh !== 0 && (hh < oh || hh >= Wh) && (hh %= 2 * Wh, hh > Wh && (hh = 2 * Wh - hh)), nh[bh + hh * Zh] = Oh(Bh, bh, hh)
          }
          return {
            width: 180,
            height: 1,
            data: nh
          }
        }(new Uint8Array(hh.buffer, hh.byteOffset, hh.byteLength));
        Bh(xh.width, xh.height, !!bh.useMipMaps, !1, (() => {
          const hh = bh.NK();
          bh.type = 1, bh.format = 6, bh._gammaSpace = !1, hh._uploadDataToTextureDirectly(bh, xh.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);