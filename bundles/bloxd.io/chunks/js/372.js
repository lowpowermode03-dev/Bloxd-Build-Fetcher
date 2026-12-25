export const id = 372;
export const ids = [372];
export const modules = {
  55030: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      _IESTextureLoader: () => Lt
    });
    var kt = Bt(43519);

    function St(tt) {
      return tt.split(" ").filter((tt => "" !== tt)).map((tt => parseFloat(tt)))
    }

    function Nt(tt, rt, Bt) {
      for (; Bt.length !== rt;) {
        const rt = St(tt.lines[tt.index++]);
        Bt.push(...rt)
      }
    }

    function gt(tt, rt, Bt) {
      let St = 0,
        Nt = 0,
        gt = 0,
        Lt = 0,
        Yt = 0,
        Dt = 0;
      for (let kt = 0; kt < tt.numberOfHorizontalAngles - 1; kt++)
        if (Bt < tt.horizontalAngles[kt + 1] || kt === tt.numberOfHorizontalAngles - 2) {
          Nt = kt, gt = tt.horizontalAngles[kt], Lt = tt.horizontalAngles[kt + 1];
          break
        } for (let kt = 0; kt < tt.numberOfVerticalAngles - 1; kt++)
        if (rt < tt.verticalAngles[kt + 1] || kt === tt.numberOfVerticalAngles - 2) {
          St = kt, Yt = tt.verticalAngles[kt], Dt = tt.verticalAngles[kt + 1];
          break
        } const dt = Lt - gt,
        xt = Dt - Yt;
      if (0 === xt) return 0;
      const nt = 0 === dt ? 0 : (Bt - gt) / dt,
        Ut = (rt - Yt) / xt,
        Mt = 0 === dt ? Nt : Nt + 1,
        it = (0, kt.h)(tt.candelaValues[Nt][St], tt.candelaValues[Mt][St], nt),
        Wt = (0, kt.h)(tt.candelaValues[Nt][St + 1], tt.candelaValues[Mt][St + 1], nt);
      return (0, kt.h)(it, Wt, Ut)
    }
    class Lt {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(tt, rt, Bt) {
        const kt = function(tt) {
          const rt = {
              lines: new TextDecoder("utf-8").decode(tt).split("\n"),
              index: 0
            },
            Bt = {
              version: rt.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (rt.index = 1; rt.lines.length > 0 && !rt.lines[rt.index].includes("TILT=");) rt.index++;
          rt.lines[rt.index].includes("INCLUDE"), rt.index++;
          const kt = St(rt.lines[rt.index++]);
          Bt.numberOfLights = kt[0], Bt.lumensPerLamp = kt[1], Bt.numberOfVerticalAngles = kt[3], Bt.numberOfHorizontalAngles = kt[4], Bt.photometricType = kt[5], Bt.unitsType = kt[6], Bt.width = kt[7], Bt.length = kt[8], Bt.height = kt[9], rt.index++;
          for (let St = 0; St < Bt.numberOfHorizontalAngles; St++) Bt.candelaValues[St] = [];
          Nt(rt, Bt.numberOfVerticalAngles, Bt.verticalAngles), Nt(rt, Bt.numberOfHorizontalAngles, Bt.horizontalAngles);
          for (let St = 0; St < Bt.numberOfHorizontalAngles; St++) Nt(rt, Bt.numberOfVerticalAngles, Bt.candelaValues[St]);
          let Lt = -1;
          for (let St = 0; St < Bt.numberOfHorizontalAngles; St++)
            for (let tt = 0; tt < Bt.numberOfVerticalAngles; tt++) Lt = Math.max(Lt, Bt.candelaValues[St][tt]);
          if (Lt > 0)
            for (let St = 0; St < Bt.numberOfHorizontalAngles; St++)
              for (let tt = 0; tt < Bt.numberOfVerticalAngles; tt++) Bt.candelaValues[St][tt] /= Lt;
          const Yt = 180,
            Dt = 360,
            dt = new Float32Array(64800),
            xt = Bt.horizontalAngles[0],
            nt = Bt.horizontalAngles[Bt.numberOfHorizontalAngles - 1];
          for (let St = 0; St < 64800; St++) {
            let tt = St % Dt;
            const rt = Math.floor(St / Dt);
            nt - xt !== 0 && (tt < xt || tt >= nt) && (tt %= 2 * nt, tt > nt && (tt = 2 * nt - tt)), dt[rt + tt * Yt] = gt(Bt, rt, tt)
          }
          return {
            width: 180,
            height: 1,
            data: dt
          }
        }(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength));
        Bt(kt.width, kt.height, !!rt.useMipMaps, !1, (() => {
          const tt = rt.eW();
          rt.type = 1, rt.format = 6, rt._gammaSpace = !1, tt._uploadDataToTextureDirectly(rt, kt.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);