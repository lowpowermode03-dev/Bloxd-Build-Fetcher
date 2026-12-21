export const id = 364;
export const ids = [364];
export const modules = {
  54433: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      _IESTextureLoader: () => UE
    });
    var uE = XE(43048);

    function OE(EE) {
      return EE.split(" ").filter((EE => "" !== EE)).map((EE => parseFloat(EE)))
    }

    function pE(EE, mE, XE) {
      for (; XE.length !== mE;) {
        const mE = OE(EE.lines[EE.index++]);
        XE.push(...mE)
      }
    }

    function lE(EE, mE, XE) {
      let OE = 0,
        pE = 0,
        lE = 0,
        UE = 0,
        DE = 0,
        qE = 0;
      for (let uE = 0; uE < EE.numberOfHorizontalAngles - 1; uE++)
        if (XE < EE.horizontalAngles[uE + 1] || uE === EE.numberOfHorizontalAngles - 2) {
          pE = uE, lE = EE.horizontalAngles[uE], UE = EE.horizontalAngles[uE + 1];
          break
        } for (let uE = 0; uE < EE.numberOfVerticalAngles - 1; uE++)
        if (mE < EE.verticalAngles[uE + 1] || uE === EE.numberOfVerticalAngles - 2) {
          OE = uE, DE = EE.verticalAngles[uE], qE = EE.verticalAngles[uE + 1];
          break
        } const CE = UE - lE,
        IE = qE - DE;
      if (0 === IE) return 0;
      const cE = 0 === CE ? 0 : (XE - lE) / CE,
        LE = (mE - DE) / IE,
        ME = 0 === CE ? pE : pE + 1,
        eE = (0, uE.h)(EE.candelaValues[pE][OE], EE.candelaValues[ME][OE], cE),
        AE = (0, uE.h)(EE.candelaValues[pE][OE + 1], EE.candelaValues[ME][OE + 1], cE);
      return (0, uE.h)(eE, AE, LE)
    }
    class UE {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(EE, mE, XE) {
        const uE = function(EE) {
          const mE = {
              lines: new TextDecoder("utf-8").decode(EE).split("\n"),
              index: 0
            },
            XE = {
              version: mE.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (mE.index = 1; mE.lines.length > 0 && !mE.lines[mE.index].includes("TILT=");) mE.index++;
          mE.lines[mE.index].includes("INCLUDE"), mE.index++;
          const uE = OE(mE.lines[mE.index++]);
          XE.numberOfLights = uE[0], XE.lumensPerLamp = uE[1], XE.numberOfVerticalAngles = uE[3], XE.numberOfHorizontalAngles = uE[4], XE.photometricType = uE[5], XE.unitsType = uE[6], XE.width = uE[7], XE.length = uE[8], XE.height = uE[9], mE.index++;
          for (let OE = 0; OE < XE.numberOfHorizontalAngles; OE++) XE.candelaValues[OE] = [];
          pE(mE, XE.numberOfVerticalAngles, XE.verticalAngles), pE(mE, XE.numberOfHorizontalAngles, XE.horizontalAngles);
          for (let OE = 0; OE < XE.numberOfHorizontalAngles; OE++) pE(mE, XE.numberOfVerticalAngles, XE.candelaValues[OE]);
          let UE = -1;
          for (let OE = 0; OE < XE.numberOfHorizontalAngles; OE++)
            for (let EE = 0; EE < XE.numberOfVerticalAngles; EE++) UE = Math.max(UE, XE.candelaValues[OE][EE]);
          if (UE > 0)
            for (let OE = 0; OE < XE.numberOfHorizontalAngles; OE++)
              for (let EE = 0; EE < XE.numberOfVerticalAngles; EE++) XE.candelaValues[OE][EE] /= UE;
          const DE = 180,
            qE = 360,
            CE = new Float32Array(64800),
            IE = XE.horizontalAngles[0],
            cE = XE.horizontalAngles[XE.numberOfHorizontalAngles - 1];
          for (let OE = 0; OE < 64800; OE++) {
            let EE = OE % qE;
            const mE = Math.floor(OE / qE);
            cE - IE !== 0 && (EE < IE || EE >= cE) && (EE %= 2 * cE, EE > cE && (EE = 2 * cE - EE)), CE[mE + EE * DE] = lE(XE, mE, EE)
          }
          return {
            width: 180,
            height: 1,
            data: CE
          }
        }(new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength));
        XE(uE.width, uE.height, !!mE.useMipMaps, !1, (() => {
          const EE = mE.LJ();
          mE.type = 1, mE.format = 6, mE._gammaSpace = !1, EE._uploadDataToTextureDirectly(mE, uE.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);