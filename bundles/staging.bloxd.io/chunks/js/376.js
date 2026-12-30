export const id = 376;
export const ids = [376];
export const modules = {
  55568: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      _IESTextureLoader: () => Ow
    });
    var sw = xw(43944);

    function Kw(ww) {
      return ww.split(" ").filter((ww => "" !== ww)).map((ww => parseFloat(ww)))
    }

    function ow(ww, dw, xw) {
      for (; xw.length !== dw;) {
        const dw = Kw(ww.lines[ww.index++]);
        xw.push(...dw)
      }
    }

    function vw(ww, dw, xw) {
      let Kw = 0,
        ow = 0,
        vw = 0,
        Ow = 0,
        Ww = 0,
        Sw = 0;
      for (let sw = 0; sw < ww.numberOfHorizontalAngles - 1; sw++)
        if (xw < ww.horizontalAngles[sw + 1] || sw === ww.numberOfHorizontalAngles - 2) {
          ow = sw, vw = ww.horizontalAngles[sw], Ow = ww.horizontalAngles[sw + 1];
          break
        } for (let sw = 0; sw < ww.numberOfVerticalAngles - 1; sw++)
        if (dw < ww.verticalAngles[sw + 1] || sw === ww.numberOfVerticalAngles - 2) {
          Kw = sw, Ww = ww.verticalAngles[sw], Sw = ww.verticalAngles[sw + 1];
          break
        } const Cw = Ow - vw,
        Hw = Sw - Ww;
      if (0 === Hw) return 0;
      const bw = 0 === Cw ? 0 : (xw - vw) / Cw,
        mw = (dw - Ww) / Hw,
        Dw = 0 === Cw ? ow : ow + 1,
        Yw = (0, sw.k)(ww.candelaValues[ow][Kw], ww.candelaValues[Dw][Kw], bw),
        tw = (0, sw.k)(ww.candelaValues[ow][Kw + 1], ww.candelaValues[Dw][Kw + 1], bw);
      return (0, sw.k)(Yw, tw, mw)
    }
    class Ow {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ww, dw, xw) {
        const sw = function(ww) {
          const dw = {
              lines: new TextDecoder("utf-8").decode(ww).split("\n"),
              index: 0
            },
            xw = {
              version: dw.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (dw.index = 1; dw.lines.length > 0 && !dw.lines[dw.index].includes("TILT=");) dw.index++;
          dw.lines[dw.index].includes("INCLUDE"), dw.index++;
          const sw = Kw(dw.lines[dw.index++]);
          xw.numberOfLights = sw[0], xw.lumensPerLamp = sw[1], xw.numberOfVerticalAngles = sw[3], xw.numberOfHorizontalAngles = sw[4], xw.photometricType = sw[5], xw.unitsType = sw[6], xw.width = sw[7], xw.length = sw[8], xw.height = sw[9], dw.index++;
          for (let Kw = 0; Kw < xw.numberOfHorizontalAngles; Kw++) xw.candelaValues[Kw] = [];
          ow(dw, xw.numberOfVerticalAngles, xw.verticalAngles), ow(dw, xw.numberOfHorizontalAngles, xw.horizontalAngles);
          for (let Kw = 0; Kw < xw.numberOfHorizontalAngles; Kw++) ow(dw, xw.numberOfVerticalAngles, xw.candelaValues[Kw]);
          let Ow = -1;
          for (let Kw = 0; Kw < xw.numberOfHorizontalAngles; Kw++)
            for (let ww = 0; ww < xw.numberOfVerticalAngles; ww++) Ow = Math.max(Ow, xw.candelaValues[Kw][ww]);
          if (Ow > 0)
            for (let Kw = 0; Kw < xw.numberOfHorizontalAngles; Kw++)
              for (let ww = 0; ww < xw.numberOfVerticalAngles; ww++) xw.candelaValues[Kw][ww] /= Ow;
          const Ww = 180,
            Sw = 360,
            Cw = new Float32Array(64800),
            Hw = xw.horizontalAngles[0],
            bw = xw.horizontalAngles[xw.numberOfHorizontalAngles - 1];
          for (let Kw = 0; Kw < 64800; Kw++) {
            let ww = Kw % Sw;
            const dw = Math.floor(Kw / Sw);
            bw - Hw !== 0 && (ww < Hw || ww >= bw) && (ww %= 2 * bw, ww > bw && (ww = 2 * bw - ww)), Cw[dw + ww * Ww] = vw(xw, dw, ww)
          }
          return {
            width: 180,
            height: 1,
            data: Cw
          }
        }(new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength));
        xw(sw.width, sw.height, !!dw.useMipMaps, !1, (() => {
          const ww = dw.RY();
          dw.type = 1, dw.format = 6, dw._gammaSpace = !1, ww._uploadDataToTextureDirectly(dw, sw.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);