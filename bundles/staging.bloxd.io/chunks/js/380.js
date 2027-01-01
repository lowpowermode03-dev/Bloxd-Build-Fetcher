export const id = 380;
export const ids = [380];
export const modules = {
  55771: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      _IESTextureLoader: () => kC
    });
    var IC = zC(44223);

    function wC(CC) {
      return CC.split(" ").filter((CC => "" !== CC)).map((CC => parseFloat(CC)))
    }

    function cC(CC, FC, zC) {
      for (; zC.length !== FC;) {
        const FC = wC(CC.lines[CC.index++]);
        zC.push(...FC)
      }
    }

    function gC(CC, FC, zC) {
      let wC = 0,
        cC = 0,
        gC = 0,
        yC = 0,
        kC = 0,
        GC = 0;
      for (let IC = 0; IC < CC.numberOfHorizontalAngles - 1; IC++)
        if (zC < CC.horizontalAngles[IC + 1] || IC === CC.numberOfHorizontalAngles - 2) {
          cC = IC, gC = CC.horizontalAngles[IC], yC = CC.horizontalAngles[IC + 1];
          break
        } for (let IC = 0; IC < CC.numberOfVerticalAngles - 1; IC++)
        if (FC < CC.verticalAngles[IC + 1] || IC === CC.numberOfVerticalAngles - 2) {
          wC = IC, kC = CC.verticalAngles[IC], GC = CC.verticalAngles[IC + 1];
          break
        } const vC = yC - gC,
        pC = GC - kC;
      if (0 === pC) return 0;
      const nC = 0 === vC ? 0 : (zC - gC) / vC,
        MC = (FC - kC) / pC,
        NC = 0 === vC ? cC : cC + 1,
        iC = (0, IC.g)(CC.candelaValues[cC][wC], CC.candelaValues[NC][wC], nC),
        tC = (0, IC.g)(CC.candelaValues[cC][wC + 1], CC.candelaValues[NC][wC + 1], nC);
      return (0, IC.g)(iC, tC, MC)
    }

    function yC(CC) {
      const FC = {
          lines: new TextDecoder("utf-8").decode(CC).split("\n"),
          index: 0
        },
        zC = {
          version: FC.lines[0],
          candelaValues: [],
          horizontalAngles: [],
          verticalAngles: [],
          numberOfHorizontalAngles: 0,
          numberOfVerticalAngles: 0
        };
      for (FC.index = 1; FC.lines.length > 0 && !FC.lines[FC.index].includes("TILT=");) FC.index++;
      FC.lines[FC.index].includes("INCLUDE"), FC.index++;
      const IC = wC(FC.lines[FC.index++]);
      zC.numberOfLights = IC[0], zC.lumensPerLamp = IC[1], zC.numberOfVerticalAngles = IC[3], zC.numberOfHorizontalAngles = IC[4], zC.photometricType = IC[5], zC.unitsType = IC[6], zC.width = IC[7], zC.length = IC[8], zC.height = IC[9], FC.index++;
      for (let wC = 0; wC < zC.numberOfHorizontalAngles; wC++) zC.candelaValues[wC] = [];
      cC(FC, zC.numberOfVerticalAngles, zC.verticalAngles), cC(FC, zC.numberOfHorizontalAngles, zC.horizontalAngles);
      for (let wC = 0; wC < zC.numberOfHorizontalAngles; wC++) cC(FC, zC.numberOfVerticalAngles, zC.candelaValues[wC]);
      let yC = -1;
      for (let wC = 0; wC < zC.numberOfHorizontalAngles; wC++)
        for (let CC = 0; CC < zC.numberOfVerticalAngles; CC++) yC = Math.max(yC, zC.candelaValues[wC][CC]);
      if (yC > 0)
        for (let wC = 0; wC < zC.numberOfHorizontalAngles; wC++)
          for (let CC = 0; CC < zC.numberOfVerticalAngles; CC++) zC.candelaValues[wC][CC] /= yC;
      const kC = 180,
        GC = 360,
        vC = new Float32Array(64800),
        pC = zC.horizontalAngles[0],
        nC = zC.horizontalAngles[zC.numberOfHorizontalAngles - 1];
      for (let wC = 0; wC < 64800; wC++) {
        let CC = wC % GC;
        const FC = Math.floor(wC / GC);
        nC - pC !== 0 && (CC < pC || CC >= nC) && (CC %= 2 * nC, CC > nC && (CC = 2 * nC - CC)), vC[FC + CC * kC] = gC(zC, FC, CC)
      }
      return {
        width: 180,
        height: 1,
        data: vC
      }
    }
    class kC {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(CC, FC, zC) {
        const IC = yC(new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength));
        zC(IC.width, IC.height, !!FC.useMipMaps, !1, (() => {
          const CC = FC.AJ();
          FC.type = 1, FC.format = 6, FC._gammaSpace = !1, CC._uploadDataToTextureDirectly(FC, IC.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);