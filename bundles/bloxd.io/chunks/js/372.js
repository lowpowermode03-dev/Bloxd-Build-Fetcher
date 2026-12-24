export const id = 372;
export const ids = [372];
export const modules = {
  55171: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      _IESTextureLoader: () => li
    });
    var ei = Ui(43429);

    function Ri(ii) {
      return ii.split(" ").filter((ii => "" !== ii)).map((ii => parseFloat(ii)))
    }

    function Wi(ii, ui, Ui) {
      for (; Ui.length !== ui;) {
        const ui = Ri(ii.lines[ii.index++]);
        Ui.push(...ui)
      }
    }

    function mi(ii, ui, Ui) {
      let Ri = 0,
        Wi = 0,
        mi = 0,
        li = 0,
        Gi = 0,
        Ii = 0;
      for (let ei = 0; ei < ii.numberOfHorizontalAngles - 1; ei++)
        if (Ui < ii.horizontalAngles[ei + 1] || ei === ii.numberOfHorizontalAngles - 2) {
          Wi = ei, mi = ii.horizontalAngles[ei], li = ii.horizontalAngles[ei + 1];
          break
        } for (let ei = 0; ei < ii.numberOfVerticalAngles - 1; ei++)
        if (ui < ii.verticalAngles[ei + 1] || ei === ii.numberOfVerticalAngles - 2) {
          Ri = ei, Gi = ii.verticalAngles[ei], Ii = ii.verticalAngles[ei + 1];
          break
        } const vi = li - mi,
        Si = Ii - Gi;
      if (0 === Si) return 0;
      const Pi = 0 === vi ? 0 : (Ui - mi) / vi,
        Di = (ui - Gi) / Si,
        Zi = 0 === vi ? Wi : Wi + 1,
        Xi = (0, ei.g)(ii.candelaValues[Wi][Ri], ii.candelaValues[Zi][Ri], Pi),
        Qi = (0, ei.g)(ii.candelaValues[Wi][Ri + 1], ii.candelaValues[Zi][Ri + 1], Pi);
      return (0, ei.g)(Xi, Qi, Di)
    }
    class li {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ii, ui, Ui) {
        const ei = function(ii) {
          const ui = {
              lines: new TextDecoder("utf-8").decode(ii).split("\n"),
              index: 0
            },
            Ui = {
              version: ui.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (ui.index = 1; ui.lines.length > 0 && !ui.lines[ui.index].includes("TILT=");) ui.index++;
          ui.lines[ui.index].includes("INCLUDE"), ui.index++;
          const ei = Ri(ui.lines[ui.index++]);
          Ui.numberOfLights = ei[0], Ui.lumensPerLamp = ei[1], Ui.numberOfVerticalAngles = ei[3], Ui.numberOfHorizontalAngles = ei[4], Ui.photometricType = ei[5], Ui.unitsType = ei[6], Ui.width = ei[7], Ui.length = ei[8], Ui.height = ei[9], ui.index++;
          for (let Ri = 0; Ri < Ui.numberOfHorizontalAngles; Ri++) Ui.candelaValues[Ri] = [];
          Wi(ui, Ui.numberOfVerticalAngles, Ui.verticalAngles), Wi(ui, Ui.numberOfHorizontalAngles, Ui.horizontalAngles);
          for (let Ri = 0; Ri < Ui.numberOfHorizontalAngles; Ri++) Wi(ui, Ui.numberOfVerticalAngles, Ui.candelaValues[Ri]);
          let li = -1;
          for (let Ri = 0; Ri < Ui.numberOfHorizontalAngles; Ri++)
            for (let ii = 0; ii < Ui.numberOfVerticalAngles; ii++) li = Math.max(li, Ui.candelaValues[Ri][ii]);
          if (li > 0)
            for (let Ri = 0; Ri < Ui.numberOfHorizontalAngles; Ri++)
              for (let ii = 0; ii < Ui.numberOfVerticalAngles; ii++) Ui.candelaValues[Ri][ii] /= li;
          const Gi = 180,
            Ii = 360,
            vi = new Float32Array(64800),
            Si = Ui.horizontalAngles[0],
            Pi = Ui.horizontalAngles[Ui.numberOfHorizontalAngles - 1];
          for (let Ri = 0; Ri < 64800; Ri++) {
            let ii = Ri % Ii;
            const ui = Math.floor(Ri / Ii);
            Pi - Si !== 0 && (ii < Si || ii >= Pi) && (ii %= 2 * Pi, ii > Pi && (ii = 2 * Pi - ii)), vi[ui + ii * Gi] = mi(Ui, ui, ii)
          }
          return {
            width: 180,
            height: 1,
            data: vi
          }
        }(new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength));
        Ui(ei.width, ei.height, !!ui.useMipMaps, !1, (() => {
          const ii = ui.FX();
          ui.type = 1, ui.format = 6, ui._gammaSpace = !1, ii._uploadDataToTextureDirectly(ui, ei.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);