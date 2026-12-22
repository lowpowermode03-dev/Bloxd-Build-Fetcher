export const id = 371;
export const ids = [371];
export const modules = {
  55108: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      _IESTextureLoader: () => SI
    });
    var AI = eI(43450);

    function XI(II) {
      return II.split(" ").filter((II => "" !== II)).map((II => parseFloat(II)))
    }

    function aI(II, LI, eI) {
      for (; eI.length !== LI;) {
        const LI = XI(II.lines[II.index++]);
        eI.push(...LI)
      }
    }

    function KI(II, LI, eI) {
      let XI = 0,
        aI = 0,
        KI = 0,
        SI = 0,
        fI = 0,
        GI = 0;
      for (let AI = 0; AI < II.numberOfHorizontalAngles - 1; AI++)
        if (eI < II.horizontalAngles[AI + 1] || AI === II.numberOfHorizontalAngles - 2) {
          aI = AI, KI = II.horizontalAngles[AI], SI = II.horizontalAngles[AI + 1];
          break
        } for (let AI = 0; AI < II.numberOfVerticalAngles - 1; AI++)
        if (LI < II.verticalAngles[AI + 1] || AI === II.numberOfVerticalAngles - 2) {
          XI = AI, fI = II.verticalAngles[AI], GI = II.verticalAngles[AI + 1];
          break
        } const uI = SI - KI,
        yI = GI - fI;
      if (0 === yI) return 0;
      const TI = 0 === uI ? 0 : (eI - KI) / uI,
        HI = (LI - fI) / yI,
        vI = 0 === uI ? aI : aI + 1,
        cI = (0, AI.i)(II.candelaValues[aI][XI], II.candelaValues[vI][XI], TI),
        JI = (0, AI.i)(II.candelaValues[aI][XI + 1], II.candelaValues[vI][XI + 1], TI);
      return (0, AI.i)(cI, JI, HI)
    }
    class SI {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(II, LI, eI) {
        const AI = function(II) {
          const LI = {
              lines: new TextDecoder("utf-8").decode(II).split("\n"),
              index: 0
            },
            eI = {
              version: LI.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (LI.index = 1; LI.lines.length > 0 && !LI.lines[LI.index].includes("TILT=");) LI.index++;
          LI.lines[LI.index].includes("INCLUDE"), LI.index++;
          const AI = XI(LI.lines[LI.index++]);
          eI.numberOfLights = AI[0], eI.lumensPerLamp = AI[1], eI.numberOfVerticalAngles = AI[3], eI.numberOfHorizontalAngles = AI[4], eI.photometricType = AI[5], eI.unitsType = AI[6], eI.width = AI[7], eI.length = AI[8], eI.height = AI[9], LI.index++;
          for (let XI = 0; XI < eI.numberOfHorizontalAngles; XI++) eI.candelaValues[XI] = [];
          aI(LI, eI.numberOfVerticalAngles, eI.verticalAngles), aI(LI, eI.numberOfHorizontalAngles, eI.horizontalAngles);
          for (let XI = 0; XI < eI.numberOfHorizontalAngles; XI++) aI(LI, eI.numberOfVerticalAngles, eI.candelaValues[XI]);
          let SI = -1;
          for (let XI = 0; XI < eI.numberOfHorizontalAngles; XI++)
            for (let II = 0; II < eI.numberOfVerticalAngles; II++) SI = Math.max(SI, eI.candelaValues[XI][II]);
          if (SI > 0)
            for (let XI = 0; XI < eI.numberOfHorizontalAngles; XI++)
              for (let II = 0; II < eI.numberOfVerticalAngles; II++) eI.candelaValues[XI][II] /= SI;
          const fI = 180,
            GI = 360,
            uI = new Float32Array(64800),
            yI = eI.horizontalAngles[0],
            TI = eI.horizontalAngles[eI.numberOfHorizontalAngles - 1];
          for (let XI = 0; XI < 64800; XI++) {
            let II = XI % GI;
            const LI = Math.floor(XI / GI);
            TI - yI !== 0 && (II < yI || II >= TI) && (II %= 2 * TI, II > TI && (II = 2 * TI - II)), uI[LI + II * fI] = KI(eI, LI, II)
          }
          return {
            width: 180,
            height: 1,
            data: uI
          }
        }(new Uint8Array(II.buffer, II.byteOffset, II.byteLength));
        eI(AI.width, AI.height, !!LI.useMipMaps, !1, (() => {
          const II = LI.RJ();
          LI.type = 1, LI.format = 6, LI._gammaSpace = !1, II._uploadDataToTextureDirectly(LI, AI.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);