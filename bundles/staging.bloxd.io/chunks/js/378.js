export const id = 378;
export const ids = [378];
export const modules = {
  55926: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      _IESTextureLoader: () => vD
    });
    var cD = aD(44259);

    function mD(DD) {
      return DD.split(" ").filter((DD => "" !== DD)).map((DD => parseFloat(DD)))
    }

    function kD(DD, ED, aD) {
      for (; aD.length !== ED;) {
        const ED = mD(DD.lines[DD.index++]);
        aD.push(...ED)
      }
    }

    function TD(DD, ED, aD) {
      let mD = 0,
        kD = 0,
        TD = 0,
        vD = 0,
        nD = 0,
        sD = 0;
      for (let cD = 0; cD < DD.numberOfHorizontalAngles - 1; cD++)
        if (aD < DD.horizontalAngles[cD + 1] || cD === DD.numberOfHorizontalAngles - 2) {
          kD = cD, TD = DD.horizontalAngles[cD], vD = DD.horizontalAngles[cD + 1];
          break
        } for (let cD = 0; cD < DD.numberOfVerticalAngles - 1; cD++)
        if (ED < DD.verticalAngles[cD + 1] || cD === DD.numberOfVerticalAngles - 2) {
          mD = cD, nD = DD.verticalAngles[cD], sD = DD.verticalAngles[cD + 1];
          break
        } const ID = vD - TD,
        uD = sD - nD;
      if (0 === uD) return 0;
      const yD = 0 === ID ? 0 : (aD - TD) / ID,
        SD = (ED - nD) / uD,
        CD = 0 === ID ? kD : kD + 1,
        FD = (0, cD.e)(DD.candelaValues[kD][mD], DD.candelaValues[CD][mD], yD),
        jD = (0, cD.e)(DD.candelaValues[kD][mD + 1], DD.candelaValues[CD][mD + 1], yD);
      return (0, cD.e)(FD, jD, SD)
    }
    class vD {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(DD, ED, aD) {
        const cD = function(DD) {
          const ED = {
              lines: new TextDecoder("utf-8").decode(DD).split("\n"),
              index: 0
            },
            aD = {
              version: ED.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (ED.index = 1; ED.lines.length > 0 && !ED.lines[ED.index].includes("TILT=");) ED.index++;
          ED.lines[ED.index].includes("INCLUDE"), ED.index++;
          const cD = mD(ED.lines[ED.index++]);
          aD.numberOfLights = cD[0], aD.lumensPerLamp = cD[1], aD.numberOfVerticalAngles = cD[3], aD.numberOfHorizontalAngles = cD[4], aD.photometricType = cD[5], aD.unitsType = cD[6], aD.width = cD[7], aD.length = cD[8], aD.height = cD[9], ED.index++;
          for (let mD = 0; mD < aD.numberOfHorizontalAngles; mD++) aD.candelaValues[mD] = [];
          kD(ED, aD.numberOfVerticalAngles, aD.verticalAngles), kD(ED, aD.numberOfHorizontalAngles, aD.horizontalAngles);
          for (let mD = 0; mD < aD.numberOfHorizontalAngles; mD++) kD(ED, aD.numberOfVerticalAngles, aD.candelaValues[mD]);
          let vD = -1;
          for (let mD = 0; mD < aD.numberOfHorizontalAngles; mD++)
            for (let DD = 0; DD < aD.numberOfVerticalAngles; DD++) vD = Math.max(vD, aD.candelaValues[mD][DD]);
          if (vD > 0)
            for (let mD = 0; mD < aD.numberOfHorizontalAngles; mD++)
              for (let DD = 0; DD < aD.numberOfVerticalAngles; DD++) aD.candelaValues[mD][DD] /= vD;
          const nD = 180,
            sD = 360,
            ID = new Float32Array(64800),
            uD = aD.horizontalAngles[0],
            yD = aD.horizontalAngles[aD.numberOfHorizontalAngles - 1];
          for (let mD = 0; mD < 64800; mD++) {
            let DD = mD % sD;
            const ED = Math.floor(mD / sD);
            yD - uD !== 0 && (DD < uD || DD >= yD) && (DD %= 2 * yD, DD > yD && (DD = 2 * yD - DD)), ID[ED + DD * nD] = TD(aD, ED, DD)
          }
          return {
            width: 180,
            height: 1,
            data: ID
          }
        }(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength));
        aD(cD.width, cD.height, !!ED.useMipMaps, !1, (() => {
          const DD = ED.bV();
          ED.type = 1, ED.format = 6, ED._gammaSpace = !1, DD._uploadDataToTextureDirectly(ED, cD.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);