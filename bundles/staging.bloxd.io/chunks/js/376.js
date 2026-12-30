export const id = 376;
export const ids = [376];
export const modules = {
  55713: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      _IESTextureLoader: () => VK
    });
    var pK = iK(43912);

    function aK(KK) {
      return KK.split(" ").filter((KK => "" !== KK)).map((KK => parseFloat(KK)))
    }

    function AK(KK, wK, iK) {
      for (; iK.length !== wK;) {
        const wK = aK(KK.lines[KK.index++]);
        iK.push(...wK)
      }
    }

    function XK(KK, wK, iK) {
      let aK = 0,
        AK = 0,
        XK = 0,
        VK = 0,
        rK = 0,
        QK = 0;
      for (let pK = 0; pK < KK.numberOfHorizontalAngles - 1; pK++)
        if (iK < KK.horizontalAngles[pK + 1] || pK === KK.numberOfHorizontalAngles - 2) {
          AK = pK, XK = KK.horizontalAngles[pK], VK = KK.horizontalAngles[pK + 1];
          break
        } for (let pK = 0; pK < KK.numberOfVerticalAngles - 1; pK++)
        if (wK < KK.verticalAngles[pK + 1] || pK === KK.numberOfVerticalAngles - 2) {
          aK = pK, rK = KK.verticalAngles[pK], QK = KK.verticalAngles[pK + 1];
          break
        } const WK = VK - XK,
        UK = QK - rK;
      if (0 === UK) return 0;
      const vK = 0 === WK ? 0 : (iK - XK) / WK,
        sK = (wK - rK) / UK,
        jK = 0 === WK ? AK : AK + 1,
        tK = (0, pK.j)(KK.candelaValues[AK][aK], KK.candelaValues[jK][aK], vK),
        RK = (0, pK.j)(KK.candelaValues[AK][aK + 1], KK.candelaValues[jK][aK + 1], vK);
      return (0, pK.j)(tK, RK, sK)
    }
    class VK {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(KK, wK, iK) {
        const pK = function(KK) {
          const wK = {
              lines: new TextDecoder("utf-8").decode(KK).split("\n"),
              index: 0
            },
            iK = {
              version: wK.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (wK.index = 1; wK.lines.length > 0 && !wK.lines[wK.index].includes("TILT=");) wK.index++;
          wK.lines[wK.index].includes("INCLUDE"), wK.index++;
          const pK = aK(wK.lines[wK.index++]);
          iK.numberOfLights = pK[0], iK.lumensPerLamp = pK[1], iK.numberOfVerticalAngles = pK[3], iK.numberOfHorizontalAngles = pK[4], iK.photometricType = pK[5], iK.unitsType = pK[6], iK.width = pK[7], iK.length = pK[8], iK.height = pK[9], wK.index++;
          for (let aK = 0; aK < iK.numberOfHorizontalAngles; aK++) iK.candelaValues[aK] = [];
          AK(wK, iK.numberOfVerticalAngles, iK.verticalAngles), AK(wK, iK.numberOfHorizontalAngles, iK.horizontalAngles);
          for (let aK = 0; aK < iK.numberOfHorizontalAngles; aK++) AK(wK, iK.numberOfVerticalAngles, iK.candelaValues[aK]);
          let VK = -1;
          for (let aK = 0; aK < iK.numberOfHorizontalAngles; aK++)
            for (let KK = 0; KK < iK.numberOfVerticalAngles; KK++) VK = Math.max(VK, iK.candelaValues[aK][KK]);
          if (VK > 0)
            for (let aK = 0; aK < iK.numberOfHorizontalAngles; aK++)
              for (let KK = 0; KK < iK.numberOfVerticalAngles; KK++) iK.candelaValues[aK][KK] /= VK;
          const rK = 180,
            QK = 360,
            WK = new Float32Array(64800),
            UK = iK.horizontalAngles[0],
            vK = iK.horizontalAngles[iK.numberOfHorizontalAngles - 1];
          for (let aK = 0; aK < 64800; aK++) {
            let KK = aK % QK;
            const wK = Math.floor(aK / QK);
            vK - UK !== 0 && (KK < UK || KK >= vK) && (KK %= 2 * vK, KK > vK && (KK = 2 * vK - KK)), WK[wK + KK * rK] = XK(iK, wK, KK)
          }
          return {
            width: 180,
            height: 1,
            data: WK
          }
        }(new Uint8Array(KK.buffer, KK.byteOffset, KK.byteLength));
        iK(pK.width, pK.height, !!wK.useMipMaps, !1, (() => {
          const KK = wK.RY();
          wK.type = 1, wK.format = 6, wK._gammaSpace = !1, KK._uploadDataToTextureDirectly(wK, pK.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);