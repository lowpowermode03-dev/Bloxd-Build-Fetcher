export const id = 65;
export const ids = [65];
export const modules = {
  7652: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV
    });
    var kV = FV(21),
      iV = FV(27),
      lV = FV(1690),
      fV = FV(1754);
    const KV = 3e4,
      yV = 1e3;

    function IV() {
      return "visible" === document.visibilityState && "inGame" === kV.e.get("gameState") && (0, lV.z)()
    }

    function dV(VV, GV) {
      (0, fV.s)() || function(VV, GV, FV) {
        let kV = 0;
        const iV = setInterval((() => {
          GV() && (kV += yV, kV >= VV && (clearInterval(iV), FV()))
        }), yV)
      }(KV, IV, (() => {
        GV().then((() => {
          VV(`saved for the player after ${KV/1e3} s of play`), (0, fV.C)(), iV.i.wX("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  7644: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      installRenderDebug: () => PG,
      renderDebugPlayable: () => nG,
      startRenderDebug: () => HG,
      waitForDraw: () => xG
    });
    var kV = FV(2534),
      iV = FV(7652),
      lV = FV(1754);
    const fV = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function KV(VV) {
      return 7 & VV
    }

    function yV(VV) {
      return VV >>> 11 & 1
    }

    function IV(VV) {
      return [1 + (VV >>> 18 & 63), 1 + (VV >>> 24 & 63)]
    }
    const dV = 9 / 16,
      XV = 7 / 16,
      MV = 9 / 16;

    function LV(VV, GV) {
      const [FV, , kV] = VV, iV = KV(kV), lV = function(VV, GV, FV) {
        return GV + (1 === (22 >>> VV & 1) ? 4 - FV : FV) & 3
      }(iV, yV(kV), GV), fV = iV >>> 1, [LV, jV] = IV(FV), RV = 1 === lV || 2 === lV ? LV : 0, eV = lV >= 2 ? jV : 0, gV = [63 & FV, FV >>> 6 & 63, FV >>> 12 & 63], YV = [...gV];
      return YV[2 === fV ? 0 : 2] += RV, YV[1 === fV ? 0 : 1] += eV, YV[1] += function(VV, GV, FV) {
          if (VV >>> 21 & 1) return 0;
          const kV = GV >>> 1 !== 1;
          return (kV ? FV >= 2 : 2 === GV) ? -(VV >>> 12 & 15) / 16 : kV ? (VV >>> 24 & 15) / 16 : 0
        }(kV, iV, lV),
        function(VV, GV, FV, kV) {
          if (0 === (VV >>> 21 & 1)) return;
          const iV = VV >>> 25 & 15;
          if (0 !== iV) {
            const lV = 3 === (VV >>> 22 & 3),
              fV = lV ? (3 + 2 * (3 & iV)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & iV],
              KV = lV ? (5 + 2 * (iV >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][iV >>> 2],
              yV = (VV >>> 22 & 1 ? GV >>> 1 === 2 : 1 === (VV >>> 24 & 1)) ? 0 : 2;
            kV[yV] = FV[yV] + (kV[yV] > FV[yV] ? KV : fV)
          }
          if (VV >>> 22 & 1) kV[GV >>> 1] += 0 === (1 & GV) ? dV : -dV;
          else if (VV >>> 23 & 1) {
            const GV = VV >>> 24 & 1 ? 2 : 0;
            kV[GV] = FV[GV] + (kV[GV] > FV[GV] ? MV : XV)
          }
        }(kV, iV, gV, YV), YV
    }

    function jV(VV) {
      const GV = Math.max(...IV(VV[0]));
      return 1 === GV ? "1" : GV <= 4 ? "2-4" : GV <= 16 ? "5-16" : "17-64"
    }
    const RV = 16;

    function eV(VV) {
      let GV = 2166136261;
      for (let FV = 0; FV < VV.length; FV++) GV = Math.imul(GV ^ VV[FV], 16777619);
      return GV >>> 0
    }

    function gV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const kV = Math.max(0, GV - FV),
        iV = Math.min(VV.length, GV + FV),
        lV = [];
      for (let fV = kV; fV < iV; fV++) {
        const FV = VV[fV].toString(16).padStart(2, "0");
        lV.push(fV === GV ? `[${FV}]` : FV)
      }
      return lV.join(" ")
    }
    var YV = FV(7660);
    class wV {
      constructor(VV, GV) {
        this.print = VV, this.now = GV, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.tX = [], this.dropped = 0
      }
      line(VV) {
        const GV = this.now();
        if (GV - this.second >= 1e3 && (this.second = GV, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(VV);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${VV} (the last line here: the rest go to bloxdDebug.save())` : VV)
      }
      keep(VV) {
        this.sections++, this.store(VV)
      }
      store(VV) {
        this.tX.push(`${new Date(Date.now()).toISOString()} ${VV}`), this.tX.length > 2e4 && (this.tX.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.tX].join("\n")
      }
    }
    let oV = null;

    function OV() {
      if (null === oV) {
        const VV = new wV((VV => {
          (0, lV.l)("render", VV)
        }), (() => performance.now()));
        (0, lV.h)("render", (() => VV.dump())), oV = VV
      }
      return oV
    }

    function tV(VV) {
      OV().line(VV)
    }

    function qV(VV) {
      OV().keep(VV)
    }

    function AV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return VV.length <= GV ? VV : `${VV.slice(0,GV)}... (${VV.length-GV} more characters)`
    }

    function TV(VV, GV, FV, kV, iV, lV) {
      const fV = YV.K.pendingCheck;
      if (null === fV) return;
      const KV = "undefined" !== typeof WebGL2RenderingContext && VV instanceof WebGL2RenderingContext,
        yV = {
          gl: VV,
          program: FV,
          call: kV,
          ranges: iV,
          instances: lV,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (fV.draws.push(yV), KV) try {
        const kV = function(VV) {
          const GV = [],
            FV = new Map,
            kV = Math.min(16, VV.getParameter(YV.j.MAX_VERTEX_ATTRIBS));
          for (let iV = 0; iV < kV; iV++) {
            if (!VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const kV = VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              lV = VV.getVertexAttribOffset(iV, YV.j.VERTEX_ATTRIB_ARRAY_POINTER),
              fV = VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              KV = VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_SIZE),
              yV = VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_TYPE),
              IV = "VERTEX_ATTRIB_ARRAY_INTEGER" in VV && VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              dV = "VERTEX_ATTRIB_ARRAY_DIVISOR" in VV ? VV.getVertexAttrib(iV, YV.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            FV.set(iV, {
              buffer: kV,
              offset: lV,
              stride: fV
            }), GV.push(`@${iV} buf#${(0,YV.N)(kV)} +${lV} stride ${fV} ${KV}x0x${yV.toString(16)}${IV?" int":""} div ${dV}`)
          }
          return {
            lines: GV,
            byLocation: FV
          }
        }(VV);
        if (yV.attributes = kV.lines, "inst" === FV.terrain) {
          const {
            group: iV,
            chunk: KV
          } = function(VV, GV, FV) {
            const kV = GV.get(YV.d),
              iV = VV.getVertexAttrib(YV.d, YV.j.CURRENT_VERTEX_ATTRIB),
              lV = kV ? `+${kV.offset}` : iV ? Array.from(iV).slice(0, 3).join(",") : "?";
            let fV = FV.groups.get(lV);
            return void 0 === fV && (fV = FV.groups.size, FV.groups.set(lV, fV)), {
              group: fV,
              chunk: lV
            }
          }(VV, kV.byLocation, fV);
          yV.group = iV, yV.chunk = KV;
          for (const VV of [YV.D, YV.n]) {
            var IV;
            const GV = null === (IV = kV.byLocation.get(VV)) || void 0 === IV ? void 0 : IV.buffer;
            GV && yV.pages.push({
              kind: "buf",
              buffer: GV
            })
          }! function(VV, GV, FV, kV, iV, lV, fV) {
            const KV = kV.get(YV.D),
              yV = fV.parts.get(lV);
            if (void 0 === yV && fV.parts.size >= YV.q) return;
            const IV = Math.min(iV, YV.z, YV.t - (null !== yV && void 0 !== yV ? yV : 0));
            if (null === KV || void 0 === KV || !KV.buffer || IV <= 0) return;
            const dV = cV(VV, GV, FV);
            if (!dV) return;
            const XV = KV.stride || 12,
              MV = DV(VV, KV.buffer, KV.offset, (IV - 1) * XV + 12),
              LV = new DataView(MV.buffer),
              jV = function(VV, GV) {
                const FV = function(VV) {
                    const GV = JV.get(VV);
                    if (void 0 !== GV && (null === GV || VV.isProgram(GV))) return GV;
                    YV.K.inProbe = !0;
                    let FV = null;
                    try {
                      FV = pV(VV, CV, UV, "fed", "the record feed")
                    } finally {
                      YV.K.inProbe = !1
                    }
                    return JV.set(VV, FV), FV
                  }(VV),
                  kV = FV ? mV(VV, FV, GV, (() => {
                    VV.drawArraysInstanced(YV.j.POINTS, 0, 1, GV)
                  }), "decode probe input (the record feed)") : null;
                return kV ? new Uint32Array(kV.buffer) : null
              }(VV, IV);
            jV || fV.fed.failed++;
            const RV = mV(VV, dV, 4 * IV, (() => {
              VV.drawArraysInstanced(YV.j.POINTS, 0, 4, IV)
            }));
            if (!RV) return;
            fV.parts.set(lV, (null !== yV && void 0 !== yV ? yV : 0) + IV);
            for (let eV = 0; eV < IV; eV++) {
              const VV = eV * XV,
                GV = [LV.getUint32(VV, !0), LV.getUint32(VV + 4, !0), LV.getUint32(VV + 8, !0)],
                FV = jV ? [jV[3 * eV], jV[3 * eV + 1], jV[3 * eV + 2]] : GV;
              jV && (fV.fed.records++, FV.some(((VV, FV) => VV !== GV[FV])) && (fV.fed.differing++, fV.fed.first.length < 8 && fV.fed.first.push(`part ${lV} instance ${eV}: fed ${FV.map(WV).join(" ")} buffer ${GV.map(WV).join(" ")}`)));
              for (let kV = 0; kV < 4; kV++) {
                const VV = 3 * (4 * eV + kV);
                fV.vertices.push({
                  record: FV,
                  slot: kV,
                  group: lV,
                  gpu: [RV[VV], RV[VV + 1], RV[VV + 2]]
                })
              }
            }
          }(VV, GV, FV, kV.byLocation, lV, iV, fV)
        } else {
          const kV = EV(VV, GV, 16),
            lV = EV(VV, GV, 8);
          for (const VV of [kV, lV]) VV && yV.pages.push({
            kind: "tex",
            texture: VV
          });
          kV && function(VV, GV, FV, kV, iV, lV) {
            if (lV.parts.size >= YV.q) return;
            const fV = cV(VV, GV, FV);
            if (!fV) return;
            let KV = 6 * YV.t;
            const yV = [];
            for (const [LV, jV] of iV) {
              const VV = Math.min(jV, KV, Math.max(6, 6 * Math.floor(YV.t / iV.length)));
              VV > 0 && (yV.push([LV, VV]), KV -= VV)
            }
            const IV = yV.reduce(((VV, GV) => {
                let [, FV] = GV;
                return VV + FV
              }), 0),
              dV = mV(VV, fV, IV, (() => {
                for (const [GV, FV] of yV) VV.drawArrays(YV.j.POINTS, GV, FV)
              }));
            if (!dV) return;
            let XV = 0;
            for (const [LV, jV] of yV) {
              const GV = Math.floor(LV / 6),
                FV = Math.floor((LV + jV - 1) / 6) - GV + 1,
                iV = uV(VV, kV, YV.i, GV, FV);
              for (let VV = LV; VV < LV + jV; VV++, XV++) {
                var MV;
                const FV = 4 * (Math.floor(VV / 6) - GV),
                  kV = [iV[FV], iV[FV + 1], iV[FV + 2]];
                lV.parts.set(iV[FV + 3], (null !== (MV = lV.parts.get(iV[FV + 3])) && void 0 !== MV ? MV : 0) + (VV % 6 === 0 ? 1 : 0)), lV.vertices.push({
                  record: kV,
                  slot: YV.h[VV % 6],
                  group: iV[FV + 3],
                  gpu: [dV[3 * XV], dV[3 * XV + 1], dV[3 * XV + 2]]
                })
              }
            }
          }(VV, GV, FV, kV, iV, fV)
        }
      } catch (dV) {
        tV(`decode probe failed on program ${(0,YV.W)(FV)}: ${String(dV)}`)
      }
    }

    function cV(VV, GV, FV) {
      if (void 0 !== FV.probe) return FV.probe && aV(VV, GV, FV.probe), FV.probe;
      FV.probe = null, YV.K.inProbe = !0;
      try {
        FV.probe = function(VV, GV) {
          return pV(VV, (0, YV.V)(GV.vertex), GV.fragment, YV.w, `program ${(0,YV.W)(GV)}'s twin`)
        }(VV, FV)
      } finally {
        YV.K.inProbe = !1
      }
      return FV.probe && aV(VV, GV, FV.probe), FV.probe
    }

    function pV(VV, GV, FV, kV, iV) {
      const lV = [VV.createShader(YV.j.VERTEX_SHADER), VV.createShader(YV.j.FRAGMENT_SHADER)],
        fV = VV.createProgram();
      if (!fV || !lV[0] || !lV[1]) return null;
      VV.shaderSource(lV[0], GV), VV.shaderSource(lV[1], FV);
      for (const yV of lV) VV.compileShader(yV), VV.attachShader(fV, yV);
      VV.transformFeedbackVaryings(fV, [kV], YV.j.INTERLEAVED_ATTRIBS), VV.linkProgram(fV);
      for (const yV of lV) VV.deleteShader(yV);
      var KV;
      return VV.getProgramParameter(fV, YV.j.LINK_STATUS) ? fV : (tV(`decode probe: ${iV} failed to link: ${AV(null!==(KV=VV.getProgramInfoLog(fV))&&void 0!==KV?KV:"",300)}`), VV.deleteProgram(fV), null)
    }

    function aV(VV, GV, FV) {
      const kV = VV.getProgramParameter(GV, YV.j.ACTIVE_UNIFORM_BLOCKS);
      for (let KV = 0; KV < kV; KV++) {
        const kV = VV.getActiveUniformBlockName(GV, KV),
          iV = null === kV ? YV.j.INVALID_INDEX : VV.getUniformBlockIndex(FV, kV);
        iV !== YV.j.INVALID_INDEX && VV.uniformBlockBinding(FV, iV, VV.getActiveUniformBlockParameter(GV, KV, YV.j.UNIFORM_BLOCK_BINDING))
      }
      const iV = VV.getParameter(YV.j.CURRENT_PROGRAM);
      VV.useProgram(FV);
      const lV = VV.getProgramParameter(GV, YV.j.ACTIVE_UNIFORMS),
        fV = VV.getActiveUniforms(GV, [...Array(lV).keys()], YV.j.UNIFORM_BLOCK_INDEX);
      for (let KV = 0; KV < lV; KV++) {
        const kV = VV.getActiveUniform(GV, KV);
        if (!kV || -1 !== fV[KV]) continue;
        const iV = kV.name.replace(/\[0\]$/, "");
        for (let lV = 0; lV < kV.size; lV++) {
          const fV = kV.size > 1 ? `${iV}[${lV}]` : kV.name,
            KV = VV.getUniformLocation(GV, fV),
            yV = VV.getUniformLocation(FV, fV);
          KV && yV && BV(VV, yV, kV.type, VV.getUniform(GV, KV))
        }
      }
      VV.useProgram(iV)
    }

    function BV(VV, GV, FV, kV) {
      const iV = ArrayBuffer.isView(kV) ? Array.from(kV) : [Number(kV)];
      switch (FV) {
        case YV.j.FLOAT:
          return void VV.uniform1f(GV, iV[0]);
        case YV.j.FLOAT_VEC2:
          return void VV.uniform2fv(GV, iV);
        case YV.j.FLOAT_VEC3:
          return void VV.uniform3fv(GV, iV);
        case YV.j.FLOAT_VEC4:
          return void VV.uniform4fv(GV, iV);
        case YV.j.FLOAT_MAT3:
          return void VV.uniformMatrix3fv(GV, !1, iV);
        case YV.j.FLOAT_MAT4:
          return void VV.uniformMatrix4fv(GV, !1, iV);
        case YV.j.UNSIGNED_INT:
          return void VV.uniform1ui(GV, iV[0]);
        case YV.j.UNSIGNED_INT_VEC2:
          return void VV.uniform2uiv(GV, iV);
        case YV.j.UNSIGNED_INT_VEC3:
          return void VV.uniform3uiv(GV, iV);
        case YV.j.UNSIGNED_INT_VEC4:
          return void VV.uniform4uiv(GV, iV);
        case YV.j.INT_VEC2:
          return void VV.uniform2iv(GV, iV);
        case YV.j.INT_VEC3:
          return void VV.uniform3iv(GV, iV);
        case YV.j.INT_VEC4:
          return void VV.uniform4iv(GV, iV);
        default:
          VV.uniform1i(GV, iV[0])
      }
    }

    function mV(VV, GV, FV, kV) {
      let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const lV = VV.getParameter(YV.j.CURRENT_PROGRAM),
        fV = VV.getParameter(YV.j.TRANSFORM_FEEDBACK_BINDING),
        KV = VV.getParameter(YV.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        yV = VV.getParameter(YV.j.COPY_READ_BUFFER_BINDING),
        IV = VV.isEnabled(YV.j.RASTERIZER_DISCARD),
        dV = VV.createTransformFeedback(),
        XV = VV.createBuffer();
      YV.K.inProbe = !0;
      try {
        const lV = VV.getError();
        lV !== YV.j.NO_ERROR && tV(`GL error 0x${lV.toString(16)} pending before the decode probe (the renderer's)`), VV.useProgram(GV), VV.bindTransformFeedback(YV.j.TRANSFORM_FEEDBACK, dV), VV.bindBuffer(YV.j.TRANSFORM_FEEDBACK_BUFFER, XV), VV.bufferData(YV.j.TRANSFORM_FEEDBACK_BUFFER, 12 * FV, YV.j.STREAM_READ), VV.bindBufferBase(YV.j.TRANSFORM_FEEDBACK_BUFFER, 0, XV), VV.enable(YV.j.RASTERIZER_DISCARD), VV.beginTransformFeedback(YV.j.POINTS), kV(), VV.endTransformFeedback(), VV.bindBufferBase(YV.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const fV = VV.getError();
        if (fV !== YV.j.NO_ERROR) return tV(`${iV}: GL error 0x${fV.toString(16)} on the feedback draw`), null;
        const KV = new Float32Array(3 * FV);
        return VV.bindBuffer(YV.j.COPY_READ_BUFFER, XV), VV.getBufferSubData(YV.j.COPY_READ_BUFFER, 0, KV), KV
      } finally {
        IV || VV.disable(YV.j.RASTERIZER_DISCARD), VV.bindTransformFeedback(YV.j.TRANSFORM_FEEDBACK, fV), VV.bindBuffer(YV.j.TRANSFORM_FEEDBACK_BUFFER, KV), VV.bindBuffer(YV.j.COPY_READ_BUFFER, yV), VV.deleteTransformFeedback(dV), VV.deleteBuffer(XV), VV.useProgram(lV), YV.K.inProbe = !1
      }
    }

    function DV(VV, GV, FV, kV) {
      const iV = VV.getParameter(YV.j.COPY_READ_BUFFER_BINDING),
        lV = new Uint8Array(kV);
      return VV.bindBuffer(YV.j.COPY_READ_BUFFER, GV), VV.getBufferSubData(YV.j.COPY_READ_BUFFER, FV, lV), VV.bindBuffer(YV.j.COPY_READ_BUFFER, iV), lV
    }
    const CV = `#version 300 es\nlayout(location = ${YV.D}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      UV = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      JV = new WeakMap;

    function EV(VV, GV, FV) {
      const kV = VV.getProgramParameter(GV, YV.j.ACTIVE_UNIFORMS),
        iV = VV.getParameter(YV.j.ACTIVE_TEXTURE);
      try {
        for (let iV = 0; iV < kV; iV++) {
          const kV = VV.getActiveUniform(GV, iV);
          if ((null === kV || void 0 === kV ? void 0 : kV.type) !== YV.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const lV = VV.getUniformLocation(GV, kV.name),
            fV = lV ? VV.getUniform(GV, lV) : -1;
          if (fV < 0) continue;
          VV.activeTexture(YV.j.TEXTURE0 + fV);
          const KV = VV.getParameter(YV.j.TEXTURE_BINDING_2D);
          if (KV && YV.I.get(KV) === FV) return KV
        }
        return null
      } finally {
        VV.activeTexture(iV)
      }
    }

    function uV(VV, GV, FV, kV, iV) {
      const lV = new Uint32Array(4 * iV),
        fV = VV.getParameter(YV.j.READ_FRAMEBUFFER_BINDING),
        KV = VV.createFramebuffer();
      VV.bindFramebuffer(YV.j.READ_FRAMEBUFFER, KV), VV.framebufferTexture2D(YV.j.READ_FRAMEBUFFER, YV.j.COLOR_ATTACHMENT0, YV.j.TEXTURE_2D, GV, 0);
      try {
        let GV = 0;
        for (; GV < iV;) {
          const fV = kV + GV,
            KV = fV % FV,
            yV = Math.min(iV - GV, FV - KV);
          VV.readPixels(KV, Math.floor(fV / FV), yV, 1, YV.j.RGBA_INTEGER, YV.j.UNSIGNED_INT, lV.subarray(4 * GV, 4 * (GV + yV))), GV += yV
        }
      } finally {
        VV.bindFramebuffer(YV.j.READ_FRAMEBUFFER, fV), VV.deleteFramebuffer(KV)
      }
      return lV
    }

    function rV(VV, GV, FV) {
      let kV = 0,
        iV = 0;
      for (let yV = 0; yV < GV.bytes.length; yV += YV.l) {
        kV++;
        const VV = Math.min(yV + YV.l, GV.bytes.length);
        eV(GV.bytes.subarray(yV, VV)) !== eV(FV.subarray(yV, VV)) && iV++
      }
      const lV = `${VV} ${GV.bytes.length} B cpu ${eV(GV.bytes).toString(16)} gpu ${eV(FV).toString(16)}, ${iV}/${kV} blocks differ${GV.missed?`, ${GV.missed} GPU-side writes uncopied`:""}`;
      if (0 === iV) return lV;
      const {
        count: fV,
        offsets: KV
      } = function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const kV = Math.min(VV.length, GV.length);
        let iV = Math.abs(VV.length - GV.length);
        const lV = [];
        for (let fV = 0; fV < kV; fV++) VV[fV] !== GV[fV] && (iV++, lV.length < FV && lV.push(fV));
        return {
          count: iV,
          offsets: lV
        }
      }(GV.bytes, FV);
      return qV([`${lV}: ${fV} bytes differ`, ...KV.map((VV => `  +${VV}: cpu ${gV(GV.bytes,VV)} | gpu ${gV(FV,VV)}`))].join("\n")), `${lV}: ${fV} bytes differ, first at ${KV.join(", ")} (context in the saved file)`
    }

    function ZV(VV) {
      if (0 === VV.vertices.length) return void tV(`decode probe (${VV.reason}): no terrain draw probed (${VV.draws.length} seen)`);
      const GV = function(VV) {
          const GV = new Map;
          for (const kV of VV) {
            const VV = GV.get(kV.group);
            VV ? VV.push(kV) : GV.set(kV.group, [kV])
          }
          const FV = {
            vertices: VV.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [kV, iV] of GV) {
            const VV = new Map,
              GV = iV.map((GV => {
                const FV = LV(GV.record, GV.slot),
                  kV = [GV.gpu[0] - FV[0], GV.gpu[1] - FV[1], GV.gpu[2] - FV[2]],
                  iV = kV.map((VV => Math.round(64 * VV))).join(","),
                  lV = VV.get(iV);
                return lV ? lV.count++ : VV.set(iV, {
                  count: 1,
                  offset: kV
                }), FV
              }));
            let lV = [0, 0, 0],
              fV = 0;
            for (const FV of VV.values()) FV.count > fV && (fV = FV.count, lV = FV.offset);
            FV.translations.set(kV, lV), iV.forEach(((VV, kV) => {
              var iV;
              const fV = [GV[kV][0] + lV[0], GV[kV][1] + lV[1], GV[kV][2] + lV[2]];
              if (fV.every(((GV, FV) => {
                  return kV = VV.gpu[FV], iV = GV, Math.abs(kV - iV) <= Math.max(.001, 1e-6 * Math.abs(iV));
                  var kV, iV
                }))) return;
              FV.mismatches++, FV.byDirection[KV(VV.record[2])]++, FV.byDiagonal[yV(VV.record[2])]++;
              const IV = jV(VV.record);
              FV.byBand[IV] = (null !== (iV = FV.byBand[IV]) && void 0 !== iV ? iV : 0) + 1, FV.first.length < RV && FV.first.push({
                ...VV,
                expected: fV
              })
            }))
          }
          return FV
        }(VV.vertices),
        FV = GV.byDirection.map(((VV, GV) => VV ? `${fV[GV]} ${VV}` : "")).filter(Boolean).join(" "),
        kV = Object.entries(GV.byBand).map((VV => {
          let [GV, FV] = VV;
          return `${GV}: ${FV}`
        })).join(" ");
      if (tV(`decode probe (${VV.reason}): ${GV.mismatches}/${GV.vertices} vertices differ from the CPU decode over ${VV.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (GV.mismatches ? ` by direction [${FV}] diagonal [0: ${GV.byDiagonal[0]} 1: ${GV.byDiagonal[1]}] extent [${kV}]` : "")), VV.fed.records > 0 || VV.fed.failed > 0) {
        tV(`decode probe input: ${VV.fed.differing}/${VV.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (VV.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (VV.fed.failed ? `; the feed failed on ${VV.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const GV of VV.fed.first) tV(`  ${GV}`)
      }
      for (const iV of GV.first) {
        const [VV, GV, FV] = iV.record;
        tV(`  mismatch part ${iV.group} r0 ${VV.toString(16)} r1 ${GV.toString(16)} r2 ${FV.toString(16)} slot ${iV.slot} (${fV[KV(FV)]}): expected ${iV.expected.map(vV).join(",")} gpu ${iV.gpu.map(vV).join(",")}`)
      }
      qV(`decode probe translations: ${[...GV.translations].map((VV=>{let[GV,FV]=VV;return`${GV}: ${FV.map(vV).join(",")}`})).join("; ")}`)
    }

    function WV(VV) {
      return VV.toString(16)
    }

    function vV(VV) {
      return Number.isInteger(VV) ? String(VV) : VV.toFixed(3)
    }

    function SV(VV) {
      return null !== YV.K.pendingCheck ? Promise.resolve() : new Promise((GV => {
        let FV = !1;
        const kV = {
          reason: VV,
          terrainDraws: 0,
          draws: [],
          vertices: [],
          parts: new Map,
          groups: new Map,
          fed: {
            records: 0,
            differing: 0,
            first: [],
            failed: 0
          }
        };
        YV.K.pendingCheck = kV;
        const iV = () => {
            YV.K.pendingCheck = null;
            try {
              ! function(VV) {
                tV(`draw ranges (${VV.reason}): ${VV.terrainDraws} terrain draws in the frame, the first ${VV.draws.length} here`);
                for (const GV of VV.draws) {
                  const VV = GV.ranges.slice(0, 8).map((VV => {
                      let [GV, FV] = VV;
                      return `${GV}+${FV}`
                    })).join(" "),
                    FV = GV.ranges.length > 8 ? ` (+${GV.ranges.length-8} ranges)` : "";
                  tV(`  ${(0,YV.W)(GV.program)} ${GV.program.terrain} ${GV.call} ${VV}${FV} x${GV.instances}${GV.group>=0?` part ${GV.group} chunk ${GV.chunk}`:""} | ${GV.attributes.join(" | ")}`)
                }
              }(kV), ZV(kV);
              kV.draws.some((VV => "undefined" !== typeof WebGL2RenderingContext && VV.gl instanceof WebGL2RenderingContext)) || 0 === kV.draws.length ? function(VV) {
                const GV = [],
                  FV = new Map;
                for (const kV of VV)
                  if ("undefined" !== typeof WebGL2RenderingContext && kV.gl instanceof WebGL2RenderingContext)
                    for (const VV of kV.pages) FV.set("buf" === VV.kind ? VV.buffer : VV.texture, {
                      page: VV,
                      gl: kV.gl
                    });
                for (const [kV, {
                    page: iV,
                    gl: lV
                  }] of FV) {
                  const VV = YV.Z.get(kV);
                  if (!VV) {
                    GV.push(`${iV.kind}#${(0,YV.N)(kV)}: no CPU copy (${YV.K.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === iV.kind) {
                    GV.push(rV(`buf#${VV.id}`, VV, DV(lV, iV.buffer, 0, VV.bytes.length)));
                    continue
                  }
                  const FV = uV(lV, iV.texture, VV.width, 0, VV.width * VV.height),
                    fV = 16 === VV.texelBytes ? new Uint8Array(FV.buffer) : new Uint8Array(new Uint16Array(FV).buffer);
                  GV.push(rV(`tex#${VV.id} (${16===VV.texelBytes?"records":"light"})`, VV, fV))
                }
                for (const kV of GV) tV(`page readback ${kV}`)
              }(kV.draws) : tV("page readback: none on WebGL1 (no buffer readback)")
            } catch (VV) {
              tV(`check failed: ${String(VV)}`)
            }
            GV()
          },
          lV = () => {
            if (kV.draws.length > 0 && !FV) return FV = !0, void setTimeout(iV, 0);
            FV || requestAnimationFrame(lV)
          };
        requestAnimationFrame(lV), setTimeout((() => {
          FV || (FV = !0, iV())
        }), 5e3)
      }))
    }
    var PV = FV(7668);
    let HV = !1;
    const nV = new WeakMap,
      xV = new WeakMap,
      sV = new WeakMap,
      NV = {
        gl: 0,
        lost: 0
      };
    let zV = {
        inst: {
          draws: 0,
          faces: 0
        },
        tex: {
          draws: 0,
          faces: 0
        },
        other: {
          draws: 0,
          faces: 0
        }
      },
      bV = {
        buffer: 0,
        texture: 0
      },
      hV = 0;

    function QV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (VV instanceof ArrayBuffer) return new Uint8Array(VV, GV, FV || void 0);
      if (!ArrayBuffer.isView(VV)) return null;
      const kV = "BYTES_PER_ELEMENT" in VV ? VV.BYTES_PER_ELEMENT : 1,
        iV = VV.byteOffset + GV * kV,
        lV = FV ? FV * kV : VV.byteLength - GV * kV;
      return new Uint8Array(VV.buffer, iV, Math.max(0, lV))
    }

    function VG(VV, GV) {
      const FV = function(VV) {
        switch (VV) {
          case YV.j.ARRAY_BUFFER:
            return YV.j.ARRAY_BUFFER_BINDING;
          case YV.j.ELEMENT_ARRAY_BUFFER:
            return YV.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case YV.j.COPY_READ_BUFFER:
            return YV.j.COPY_READ_BUFFER_BINDING;
          case YV.j.COPY_WRITE_BUFFER:
            return YV.j.COPY_WRITE_BUFFER_BINDING;
          case YV.j.UNIFORM_BUFFER:
            return YV.j.UNIFORM_BUFFER_BINDING;
          case YV.j.PIXEL_UNPACK_BUFFER:
            return YV.j.PIXEL_UNPACK_BUFFER_BINDING;
          case YV.j.TRANSFORM_FEEDBACK_BUFFER:
            return YV.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(GV);
      return FV ? VV.getParameter(FV) : null
    }

    function GG(VV) {
      const GV = YV.Z.get(VV);
      GV && (YV.K.shadowBytes -= GV.bytes.length, YV.Z.delete(VV))
    }

    function FG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      GG(VV), YV.K.shadowBytes + GV > YV.H ? YV.K.uncopied++ : (YV.K.shadowBytes += GV, YV.Z.set(VV, {
        id: (0, YV.N)(VV),
        bytes: new Uint8Array(GV),
        width: FV,
        height: kV,
        texelBytes: iV,
        missed: 0
      }))
    }

    function kG(VV, GV) {
      for (const FV of ["deleteBuffer", "deleteTexture"])(0, PV.k)(VV, FV, (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        return FV[0] && GG(FV[0]), (0, PV.h)(VV, this, FV)
      }));
      (0, PV.k)(VV, "shaderSource", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        return FV[0] && "string" === typeof FV[1] && nV.set(FV[0], FV[1]), (0, PV.h)(VV, this, FV)
      })), (0, PV.k)(VV, "attachShader", (VV => function() {
        for (var GV, FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        const lV = kV[0],
          fV = null !== (GV = xV.get(lV)) && void 0 !== GV ? GV : [];
        return fV.push(kV[1]), xV.set(lV, fV), (0, PV.h)(VV, this, kV)
      })), (0, PV.k)(VV, "linkProgram", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        const iV = (0, PV.h)(VV, this, FV);
        return YV.K.inProbe || function(VV, GV) {
          var FV, kV, iV;
          "undefined" !== typeof HTMLCanvasElement && VV.canvas instanceof HTMLCanvasElement && function(VV) {
            if (IG.has(VV)) return;
            IG.add(VV);
            for (const GV of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) VV.addEventListener(GV, (VV => {
              NV.lost < PV.c && (NV.lost++, tV(`${GV}${"statusMessage"in VV?`: ${String(VV.statusMessage)}`:""}`))
            }))
          }(VV.canvas);
          YV.K.context ??= VV;
          const lV = null !== (FV = xV.get(GV)) && void 0 !== FV ? FV : [];
          let fV = "",
            KV = "";
          for (const dV of lV) {
            var yV;
            const VV = null !== (yV = nV.get(dV)) && void 0 !== yV ? yV : "";
            /\bgl_Position\b/.test(VV) ? fV = VV : KV = VV
          }
          const IV = {
            id: (0, YV.N)(GV),
            name: null !== (kV = null === (iV = YV.C.exec(fV)) || void 0 === iV ? void 0 : iV[1]) && void 0 !== kV ? kV : null,
            gl: VV,
            vertex: fV,
            fragment: KV,
            terrain: lG(fV),
            checked: !1,
            firstDraw: !1
          };
          if (sV.set(GV, IV), YV.R.push([GV, IV]), null !== IV.terrain) {
            const GV = lV.map((GV => {
              var FV;
              return null !== (FV = VV.getShaderInfoLog(GV)) && void 0 !== FV ? FV : ""
            })).filter((VV => "" !== VV.trim()));
            GV.length > 0 && qV(`program ${(0,YV.W)(IV)} (${IV.terrain}) shader logs:\n${AV(GV.join("\n"))}`)
          }
        }(this, FV[0]), iV
      })), (0, PV.k)(VV, "bufferData", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        const iV = (0, PV.h)(VV, this, FV);
        if (!YV.K.inProbe) {
          const VV = VG(this, FV[0]);
          if (VV) {
            var lV, fV, KV;
            const GV = "number" === typeof FV[1] ? null : QV(FV[1], null !== (lV = FV[3]) && void 0 !== lV ? lV : 0, null !== (fV = FV[4]) && void 0 !== fV ? fV : 0);
            var yV;
            if (FG(VV, "number" === typeof FV[1] ? FV[1] : null !== (KV = null === GV || void 0 === GV ? void 0 : GV.length) && void 0 !== KV ? KV : 0), GV) null === (yV = YV.Z.get(VV)) || void 0 === yV || yV.bytes.set(GV)
          }
        }
        return iV
      })), (0, PV.k)(VV, "bufferSubData", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        const iV = (0, PV.h)(VV, this, FV);
        if (!YV.K.inProbe) {
          var lV, fV;
          const VV = VG(this, FV[0]),
            GV = VV ? YV.Z.get(VV) : void 0,
            kV = QV(FV[2], null !== (lV = FV[3]) && void 0 !== lV ? lV : 0, null !== (fV = FV[4]) && void 0 !== fV ? fV : 0);
          if (GV && kV) {
            const VV = FV[1];
            GV.bytes.set(kV.subarray(0, Math.max(0, GV.bytes.length - VV)), VV), iG("buffer", GV, VV, kV.length)
          }
        }
        return iV
      })), GV && ((0, PV.k)(VV, "copyBufferSubData", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        const iV = (0, PV.h)(VV, this, FV);
        if (!YV.K.inProbe) {
          const [VV, GV, kV, iV, lV] = FV, fV = VG(this, VV), KV = VG(this, GV), yV = fV ? YV.Z.get(fV) : void 0, IV = KV ? YV.Z.get(KV) : void 0;
          IV && (yV ? IV.bytes.set(yV.bytes.slice(kV, kV + lV), iV) : IV.missed++)
        }
        return iV
      })), (0, PV.k)(VV, "texStorage2D", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        const iV = (0, PV.h)(VV, this, FV),
          [, , lV, fV, KV] = FV;
        if (!YV.K.inProbe && (lV === YV.j.RGBA32UI || lV === YV.j.RGBA16UI)) {
          const VV = this.getParameter(YV.j.TEXTURE_BINDING_2D),
            GV = lV === YV.j.RGBA32UI ? 16 : 8;
          VV && (YV.I.set(VV, GV), FG(VV, fV * KV * GV, fV, KV, GV))
        }
        return iV
      })), (0, PV.k)(VV, "texSubImage2D", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        const iV = (0, PV.h)(VV, this, FV);
        return !YV.K.inProbe && FV.length >= 9 && FV[0] === YV.j.TEXTURE_2D && 0 === FV[1] && function(VV, GV) {
          var FV;
          const kV = VV.getParameter(YV.j.TEXTURE_BINDING_2D),
            iV = kV ? YV.Z.get(kV) : void 0;
          if (!iV) return;
          const [, , lV, fV, KV, yV] = GV;
          let IV = QV(GV[8], null !== (FV = GV[9]) && void 0 !== FV ? FV : 0);
          if (null === IV && "number" === typeof GV[8]) {
            const FV = VG(VV, YV.j.PIXEL_UNPACK_BUFFER),
              kV = FV ? YV.Z.get(FV) : void 0;
            IV = kV ? kV.bytes.subarray(GV[8]) : null
          }
          if (null === IV) return void iV.missed++;
          const dV = VV.getParameter(YV.j.UNPACK_ROW_LENGTH) || KV,
            XV = VV.getParameter(YV.j.UNPACK_SKIP_ROWS),
            MV = VV.getParameter(YV.j.UNPACK_SKIP_PIXELS),
            LV = iV.texelBytes;
          for (let jV = 0; jV < yV; jV++) {
            const VV = ((XV + jV) * dV + MV) * LV,
              GV = ((fV + jV) * iV.width + lV) * LV;
            iV.bytes.set(IV.subarray(VV, VV + KV * LV), GV)
          }
          iG("texture", iV, (fV * iV.width + lV) * LV, KV * yV * LV)
        }(this, FV), iV
      })), (0, PV.k)(VV, "copyTexSubImage2D", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        const iV = FV[0] === YV.j.TEXTURE_2D ? this.getParameter(YV.j.TEXTURE_BINDING_2D) : null,
          lV = iV ? YV.Z.get(iV) : void 0;
        return lV && lV.missed++, (0, PV.h)(VV, this, FV)
      })));
      for (const FV of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, PV.k)(VV, FV, (VV => function() {
        for (var GV = arguments.length, kV = new Array(GV), iV = 0; iV < GV; iV++) kV[iV] = arguments[iV];
        const lV = (0, PV.h)(VV, this, kV);
        return YV.K.inProbe || KG(this, FV, kV), lV
      }));
      (0, PV.k)(VV, "getExtension", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        const iV = (0, PV.h)(VV, this, FV);
        return iV && "object" === typeof iV && function(VV, GV, FV) {
          const kV = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(GV in kV) || FV.bloxdRenderDebug) return;
          FV.bloxdRenderDebug = !0;
          for (const iV of kV[GV]) {
            const GV = FV[iV];
            "function" === typeof GV && (FV[iV] = function() {
              for (var kV = arguments.length, lV = new Array(kV), fV = 0; fV < kV; fV++) lV[fV] = arguments[fV];
              const KV = (0, PV.h)(GV, FV, lV);
              return YV.K.inProbe || KG(VV, iV, lV), KV
            })
          }
        }(this, FV[0], iV), iV
      }))
    }

    function iG(VV, GV, FV, kV) {
      bV[VV] += kV, hV < 32 && GV.bytes.length >= 1 << 20 && (hV++, qV(`upload ${VV} #${GV.id} +${FV} ${kV} B`))
    }

    function lG(VV) {
      if (!VV.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(VV) || /in uvec3 _p2vs_location0\b/.test(VV) ? "inst" : "tex"
    }

    function fG(VV, GV, FV) {
      var kV;
      if (FV.checked) return;
      FV.checked = !0;
      const iV = VV.getProgramParameter(GV, YV.j.LINK_STATUS),
        lV = (null !== (kV = VV.getProgramInfoLog(GV)) && void 0 !== kV ? kV : "").trim();
      var fV;
      null === FV.terrain && iV || (tV(`program ${(0,YV.W)(FV)} ${null!==(fV=FV.terrain)&&void 0!==fV?fV:"other"} link ${iV?"ok":"FAILED"}${lV?`: ${AV(lV,300)}`:""}`), lV && qV(`program ${(0,YV.W)(FV)} link log:\n${AV(lV)}`))
    }

    function KG(VV, GV, FV) {
      var kV;
      const iV = VV.getParameter(YV.j.CURRENT_PROGRAM),
        lV = iV ? sV.get(iV) : void 0;
      if (!iV || !lV) return;
      const fV = null !== (kV = lV.terrain) && void 0 !== kV ? kV : "other",
        {
          ranges: KV,
          instances: yV
        } = function(VV, GV) {
          switch (VV) {
            case "drawArrays":
              return {
                ranges: [
                  [GV[1], GV[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                ranges: [
                  [GV[1], GV[2]]
                ], instances: GV[3]
              };
            case "drawElements":
              return {
                ranges: [
                  [0, GV[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                ranges: [
                  [0, GV[1]]
                ], instances: GV[4]
              };
            case "multiDrawArraysWEBGL": {
              const VV = GV[1],
                FV = GV[3],
                kV = GV[2],
                iV = GV[4],
                lV = [];
              for (let fV = 0; fV < GV[5]; fV++) lV.push([VV[kV + fV], FV[iV + fV]]);
              return {
                ranges: lV,
                instances: 1
              }
            }
            default:
              return {
                ranges: [], instances: 0
              }
          }
        }(GV, FV),
        IV = "inst" === lV.terrain ? yV : KV.reduce(((VV, GV) => {
          let [, FV] = GV;
          return VV + FV
        }), 0) / 6;
      if (zV[fV].draws++, zV[fV].faces += IV, null === lV.terrain) return;
      if (YV.K.context = VV, !lV.firstDraw) {
        lV.firstDraw = !0, fG(VV, iV, lV), yG || (yG = !0, tV(function(VV) {
          var GV;
          const FV = VV.getParameter(YV.j.DEPTH_FUNC),
            kV = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let iV = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in VV && VV.getParameter(YV.j.DRAW_FRAMEBUFFER_BINDING)) {
            const GV = VV;
            iV = GV.getFramebufferAttachmentParameter(YV.j.DRAW_FRAMEBUFFER, YV.j.DEPTH_ATTACHMENT, YV.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(GV.getFramebufferAttachmentParameter(YV.j.DRAW_FRAMEBUFFER,YV.j.DEPTH_ATTACHMENT,YV.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(GV.getFramebufferAttachmentParameter(YV.j.DRAW_FRAMEBUFFER,YV.j.DEPTH_ATTACHMENT,YV.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const lV = VV.getParameter(YV.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(GV=kV[FV])&&void 0!==GV?GV:`0x${FV.toString(16)}`} clear ${lV}${516===FV||518===FV?" (reverse-Z)":""}, samples ${String(VV.getParameter(YV.j.SAMPLES))}, ${iV}`
        }(VV)));
        const FV = VV.getError();
        FV !== YV.j.NO_ERROR && NV.gl < PV.c && (NV.gl++, tV(`GL error 0x${FV.toString(16)} after program ${(0,YV.W)(lV)}'s first terrain draw (${GV})`))
      }
      const dV = YV.K.pendingCheck;
      null !== dV && (dV.terrainDraws++, dV.draws.length < PV.g && TV(VV, iV, lV, GV, KV, yV))
    }
    let yG = !1;
    const IG = new WeakSet;
    var dG = FV(6982),
      XG = FV(7674);
    const MG = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let LG = !1;
    const jG = new WeakSet,
      RG = new WeakMap,
      eG = new WeakMap,
      gG = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let YG = 0,
      wG = !1,
      oG = null,
      OG = {
        draws: 0,
        faces: 0
      };

    function tG(VV) {
      const GV = globalThis[VV];
      return null === GV || void 0 === GV ? void 0 : GV.prototype
    }

    function qG(VV) {
      return VV && "function" === typeof VV[Symbol.iterator] ? [...VV].sort().join(" ") : ""
    }

    function AG(VV, GV) {
      const FV = null !== VV && void 0 !== VV ? VV : {},
        kV = null !== GV && void 0 !== GV ? GV : Object.keys(Object.getPrototypeOf(FV)).concat(Object.keys(FV));
      return [...new Set(kV)].filter((VV => "number" === typeof FV[VV])).map((VV => `${VV} ${String(FV[VV])}`)).join(", ")
    }

    function TG(VV, GV) {
      var FV;
      const kV = null !== (FV = GV.vertex) && void 0 !== FV ? FV : {};
      if (kV.module && jG.has(kV.module)) {
        var iV;
        const FV = String(null !== (iV = kV.entryPoint) && void 0 !== iV ? iV : "");
        if (FV.startsWith("vs_packed") && RG.set(VV, FV), !wG) {
          var lV, fV, KV, yV, IV;
          wG = !0;
          const VV = null !== (lV = GV.depthStencil) && void 0 !== lV ? lV : {},
            kV = null !== (fV = GV.multisample) && void 0 !== fV ? fV : {},
            iV = String(null !== (KV = VV.depthCompare) && void 0 !== KV ? KV : "");
          tV(`WebGPU terrain pipeline ${FV}: depth ${String(null!==(yV=VV.format)&&void 0!==yV?yV:"none")} ${iV}${iV.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(IV=kV.count)&&void 0!==IV?IV:1)}`)
        }
      }
    }

    function cG(VV) {
      (0, PV.k)(VV, "setPipeline", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        return eG.set(this, FV[0]), (0, PV.h)(VV, this, FV)
      }));
      for (const GV of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, PV.k)(VV, GV, (VV => function() {
        const FV = eG.get(this),
          kV = FV ? RG.get(FV) : void 0;
        for (var iV = arguments.length, lV = new Array(iV), fV = 0; fV < iV; fV++) lV[fV] = arguments[fV];
        return void 0 !== kV && pG(GV, kV, lV), (0, PV.h)(VV, this, lV)
      }))
    }

    function pG(VV, GV, FV) {
      var kV;
      (OG.draws++, "draw" === VV || "drawIndexed" === VV) && (OG.faces += FV[0] * (null !== (kV = FV[1]) && void 0 !== kV ? kV : 1) / 6);
      if (null !== oG && oG.length < PV.g) {
        const kV = ("draw" === VV ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === VV ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((GV, kV) => {
          const iV = VV.endsWith("Indirect") ? FV[1] : FV[kV];
          return `${GV} ${String(null!==iV&&void 0!==iV?iV:"instances"===GV?1:0)}`
        }));
        oG.push(`  ${GV} ${VV} ${kV.join(" ")}`)
      }
    }

    function aG() {
      if (LG || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      LG = !0, (0, PV.k)(tG("GPU"), "requestAdapter", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        return (0, PV.h)(VV, this, FV).then((VV => {
          var GV;
          VV ? function(VV) {
            var GV;
            const FV = null !== (GV = VV.info) && void 0 !== GV ? GV : {};
            tV(`WebGPU adapter ${["vendor","architecture","device","description"].map((VV=>{var GV;return`${VV} "${String(null!==(GV=FV[VV])&&void 0!==GV?GV:"")}"`})).join(" ")}${VV.isFallbackAdapter?" (fallback)":""}`), tV(`WebGPU adapter features ${qG(VV.features)}`), tV(`WebGPU adapter limits ${AG(VV.limits,MG)}`), qV(`WebGPU adapter all limits ${AG(VV.limits,null)}`)
          }(VV) : tV(`WebGPU requestAdapter(${JSON.stringify(null!==(GV=FV[0])&&void 0!==GV?GV:{})}) gave none`);
          return VV
        }))
      })), (0, PV.k)(tG("GPUAdapter"), "requestDevice", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        return (0, PV.h)(VV, this, FV).then((VV => (function(VV) {
          tV(`WebGPU device features ${qG(VV.features)}`), tV(`WebGPU device limits ${AG(VV.limits,MG)}`), VV.addEventListener("uncapturederror", (VV => {
            if (gG.uncaptured < PV.c) {
              var GV, FV, kV;
              gG.uncaptured++;
              const iV = VV.error;
              tV(`WebGPU uncaptured ${null!==(GV=null===iV||void 0===iV||null===(FV=iV.constructor)||void 0===FV?void 0:FV.name)&&void 0!==GV?GV:"error"}: ${AV(String(null!==(kV=null===iV||void 0===iV?void 0:iV.message)&&void 0!==kV?kV:""),600)}`)
            }
          }));
          const GV = VV.lost;
          null === GV || void 0 === GV || GV.then((VV => {
            var GV;
            tV(`WebGPU device lost (${String(VV.reason)}): ${AV(String(null!==(GV=VV.message)&&void 0!==GV?GV:""),600)}`)
          }))
        }(VV), VV)), (VV => {
          throw tV(`WebGPU requestDevice failed: ${String(VV)}`), VV
        }))
      }));
      const VV = tG("GPUDevice");
      (0, PV.k)(VV, "createShaderModule", (VV => function() {
        for (var GV, FV, kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
        const fV = (0, PV.h)(VV, this, iV);
        return function(VV, GV) {
          const FV = GV.includes("decodeQuad");
          FV && jG.add(VV);
          const kV = VV.getCompilationInfo;
          null === kV || void 0 === kV || kV.call(VV).then((VV => {
            if (0 === VV.messages.length && !FV) return;
            const GV = {};
            for (const FV of VV.messages) {
              var kV;
              GV[String(FV.type)] = (null !== (kV = GV[String(FV.type)]) && void 0 !== kV ? kV : 0) + 1
            }
            const iV = VV.messages.map((VV => `${String(VV.type)} ${String(VV.lineNum)}:${String(VV.linePos)} ${String(VV.message)}`)).join("\n");
            gG.compile < PV.c && (gG.compile++, tV(`WebGPU ${FV?"terrain ":""}shader module compiled: ${JSON.stringify(GV)}${iV?` first: ${AV(iV.split("\n")[0],300)}`:""}`)), iV && qV(`WebGPU shader module messages:\n${AV(iV)}`)
          }))
        }(fV, String(null !== (GV = (null !== (FV = iV[0]) && void 0 !== FV ? FV : {}).code) && void 0 !== GV ? GV : "")), fV
      })), (0, PV.k)(VV, "createRenderPipeline", (VV => function() {
        for (var GV, FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        const lV = (0, PV.h)(VV, this, kV);
        return TG(lV, null !== (GV = kV[0]) && void 0 !== GV ? GV : {}), lV
      })), (0, PV.k)(VV, "createRenderPipelineAsync", (VV => function() {
        for (var GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        return (0, PV.h)(VV, this, FV).then((VV => {
          var GV;
          return TG(VV, null !== (GV = FV[0]) && void 0 !== GV ? GV : {}), VV
        }), (VV => {
          var GV;
          throw function(VV, GV) {
            var FV, kV, iV;
            if (gG.rejected >= PV.c) return;
            gG.rejected++;
            const {
              reason: lV,
              message: fV
            } = null !== GV && void 0 !== GV ? GV : {}, KV = String(null !== (FV = (null !== (kV = VV.vertex) && void 0 !== kV ? kV : {}).entryPoint) && void 0 !== FV ? FV : "");
            tV(`WebGPU pipeline "${String(null!==(iV=VV.label)&&void 0!==iV?iV:"")}" ${KV} rejected (${String(null!==lV&&void 0!==lV?lV:"no reason")}): ${AV(String(null!==fV&&void 0!==fV?fV:GV),600)}`)
          }(null !== (GV = FV[0]) && void 0 !== GV ? GV : {}, VV), VV
        }))
      })), (0, PV.k)(tG("GPUCanvasContext"), "configure", (VV => function() {
        for (var GV, FV = arguments.length, kV = new Array(FV), iV = 0; iV < FV; iV++) kV[iV] = arguments[iV];
        const lV = null !== (GV = kV[0]) && void 0 !== GV ? GV : {};
        var fV, KV;
        YG++ < 3 && tV(`WebGPU canvas ${String(lV.format)} ${String(null!==(fV=lV.colorSpace)&&void 0!==fV?fV:"srgb")} alpha ${String(null!==(KV=lV.alphaMode)&&void 0!==KV?KV:"opaque")}`);
        return (0, PV.h)(VV, this, kV)
      })), cG(tG("GPURenderPassEncoder")), cG(tG("GPURenderBundleEncoder"))
    }
    const BG = 1e4,
      mG = 6e4,
      DG = 5e3,
      CG = 3e3,
      UG = 100;
    let JG = null,
      EG = !1,
      uG = {
        ...dG.e
      },
      rG = !1,
      ZG = null,
      WG = 0,
      vG = () => {};
    const SG = new Promise((VV => {
      vG = VV
    }));

    function PG() {
      var VV;
      EG || (EG = !0, uG = Object.assign(window.bloxdRenderDebug ??= {
        ...dG.e
      }, {
        faceCull: "0" === (0, lV.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (VV = (0, lV.n)("adrenoProbe")) && void 0 !== VV ? VV : ""
      }), tV("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), HV || "undefined" === typeof window || (HV = !0, "undefined" !== typeof WebGL2RenderingContext && kG(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && kG(WebGLRenderingContext.prototype, !1)), aG(), (0, lV.b)("renderProbe", (() => {
        zG("console")
      })), sG(), setInterval(hG, DG))
    }

    function HG(VV) {
      var GV, FV;
      PG(), JG = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.backend) && void 0 !== GV ? GV : null;
      const kV = `, renderer param ${null!==(FV=(0,lV.n)("renderer"))&&void 0!==FV?FV:"none"}, faceCull ${"0"===uG.faceCull?"off (whole parts)":"on"}, adrenoProbe ${uG.adrenoProbe||"none"}`;
      tV(`${(0,XG.d)(VV)}${null===VV?"":kV}`)
    }

    function nG() {
      const VV = performance.now(),
        GV = xG(SG, BG, mG).then((GV => zG(`${Math.round((performance.now()-VV)/1e3)} s after playable${GV?"":", no terrain drawn yet"}`)));
      (0, iV.e)(tV, (async () => {
        await GV, await ZG
      }))
    }
    async function xG(VV, GV, FV) {
      const iV = (0, kV.d)(FV).then((() => !1));
      return await (0, kV.d)(GV), Promise.race([VV.then((() => !0)), iV])
    }

    function sG() {
      requestAnimationFrame((() => {
        WG++, sG()
      }))
    }

    function NG() {
      var VV, GV, FV;
      if (rG) return;
      (rG = !0, tV(`renderer caps ${null!==(VV=uG.caps)&&void 0!==VV?VV:"(not noted)"}; terrain fetch ${null!==(GV=uG.fetch)&&void 0!==GV?GV:"(not noted)"}`), uG.adrenoProbe) && tV(`adrenoProbe ${uG.adrenoProbe} asked; in force (storage fetch only): ${null!==(FV=uG.probe)&&void 0!==FV?FV:"(not noted)"}`);
      const kV = YV.K.context;
      if (kV) {
        for (const VV of function(VV) {
            var GV;
            const FV = [],
              kV = VV.getExtension("WEBGL_debug_renderer_info"),
              iV = kV ? VV.getParameter(kV.UNMASKED_VENDOR_WEBGL) : "(masked)",
              lV = kV ? VV.getParameter(kV.UNMASKED_RENDERER_WEBGL) : "(masked)";
            FV.push(`GL ${String(VV.getParameter(VV.VERSION))} | ${String(VV.getParameter(VV.SHADING_LANGUAGE_VERSION))} | ${String(VV.getParameter(VV.VENDOR))} / ${String(VV.getParameter(VV.RENDERER))}`), FV.push(`GL unmasked ${iV} / ${lV}`);
            const fV = [
              ["MAX_TEXTURE_SIZE", VV.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", VV.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", VV.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", VV.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", VV.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", VV.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", VV.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in VV && fV.push(["MAX_UNIFORM_BLOCK_SIZE", VV.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", VV.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", VV.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", VV.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), FV.push(`GL limits ${fV.map((GV=>{let[FV,kV]=GV;return`${FV} ${String(VV.getParameter(kV))}`})).join(", ")}`);
            const KV = (GV, FV) => {
              const kV = VV.getShaderPrecisionFormat(GV, VV.HIGH_FLOAT),
                iV = VV.getShaderPrecisionFormat(GV, VV.HIGH_INT);
              return `${FV} highp float ${kV?`${kV.rangeMin}/${kV.rangeMax}/${kV.precision}`:"?"} int ${iV?`${iV.rangeMin}/${iV.rangeMax}/${iV.precision}`:"?"}`
            };
            FV.push(`GL precision ${KV(VV.VERTEX_SHADER,"VS")}, ${KV(VV.FRAGMENT_SHADER,"FS")}`);
            const yV = VV.getContextAttributes();
            return FV.push(`GL context ${JSON.stringify(yV)} drawingBuffer ${VV.drawingBufferWidth}x${VV.drawingBufferHeight}${"drawingBufferFormat"in VV?` format 0x${Number(VV.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in VV?` ${String(VV.drawingBufferColorSpace)}`:""}`), FV.push(`GL extensions ${(null!==(GV=VV.getSupportedExtensions())&&void 0!==GV?GV:[]).join(" ")}`), FV
          }(kV)) tV(VV);
        ! function() {
          if (!YV.K.context) return;
          let VV = 0,
            GV = 0;
          for (const [FV, kV] of YV.R) !kV.gl.isContextLost() && kV.gl.isProgram(FV) && (GV++, fG(kV.gl, FV, kV), null !== kV.terrain && VV++);
          tV(`programs: ${GV} live of ${YV.R.length} linked, ${VV} packed terrain; CPU page copies ${Math.round(YV.K.shadowBytes/1048576)} MiB (${YV.K.uncopied} over budget)`)
        }()
      }
    }

    function zG(VV) {
      return ZG ??= async function(VV) {
        NG(), "webgpu" === JG ? (bG(), "1" === uG.slotCheck && tV("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), uG.slotCheck = "1", await
          function(VV) {
            if (null !== oG) return Promise.resolve();
            const GV = [];
            return oG = GV, new Promise((FV => {
              setTimeout((() => {
                oG = null, tV(`WebGPU draw ranges (${VV}): ${GV.length} terrain draws recorded in a second (first ${PV.g}; bundles replay without new ones)`);
                for (const VV of GV) tV(VV);
                FV()
              }), 1e3)
            }))
          }(VV), await async function() {
            if (await (0, dG.j)(uG, "slotCheck", ["1"], CG, UG), "1" === uG.slotCheck) return void tV(`slot check: no answer in ${CG} ms (only the storage fetch has one; a later answer logs on its own)`);
            bG()
          }()) : await SV(VV);
        tV(`check (${VV}) done: bloxdDebug.save() downloads it all`)
      }(VV).catch((GV => {
        tV(`check (${VV}) failed: ${String(GV)}`)
      })).finally((() => {
        ZG = null
      })), ZG
    }

    function bG() {
      void 0 !== uG.slotCheck && "1" !== uG.slotCheck && (tV(uG.slotCheck), delete uG.slotCheck)
    }

    function hG() {
      const VV = VV => WG ? (VV / WG).toFixed(1) : "0",
        GV = function() {
          const VV = OG;
          return OG = {
            draws: 0,
            faces: 0
          }, VV
        }(),
        FV = function() {
          const VV = zV;
          return zV = {
            inst: {
              draws: 0,
              faces: 0
            },
            tex: {
              draws: 0,
              faces: 0
            },
            other: {
              draws: 0,
              faces: 0
            }
          }, VV
        }(),
        kV = function() {
          const VV = bV;
          return bV = {
            buffer: 0,
            texture: 0
          }, VV
        }();
      bG(), ("webgpu" === JG ? GV.draws : FV.inst.draws + FV.tex.draws) > 0 && vG();
      const iV = "webgpu" === JG ? [`terrain ${VV(GV.draws)} draws ${VV(GV.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((VV => FV[VV].draws > 0)).map((GV => `${GV} ${VV(FV[GV].draws)} draws ${VV(FV[GV].faces)} faces a frame`));
      tV(`${WG} frames: ${iV.join(", ")||"no draws"}; uploaded ${Math.round(kV.buffer/1024)} KiB to buffers, ${Math.round(kV.texture/1024)} KiB to data textures`), WG = 0
    }
  },
  7660: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => eV,
      D: () => fV,
      H: () => jV,
      I: () => oV,
      K: () => OV,
      N: () => AV,
      R: () => YV,
      V: () => lV,
      W: () => gV,
      Z: () => wV,
      d: () => yV,
      h: () => IV,
      i: () => dV,
      j: () => kV,
      l: () => RV,
      n: () => KV,
      q: () => XV,
      t: () => MV,
      w: () => iV,
      z: () => LV
    });
    const kV = {
        NO_ERROR: 0,
        POINTS: 0,
        ARRAY_BUFFER: 34962,
        ELEMENT_ARRAY_BUFFER: 34963,
        ARRAY_BUFFER_BINDING: 34964,
        ELEMENT_ARRAY_BUFFER_BINDING: 34965,
        COPY_READ_BUFFER: 36662,
        COPY_WRITE_BUFFER: 36663,
        COPY_READ_BUFFER_BINDING: 36662,
        COPY_WRITE_BUFFER_BINDING: 36663,
        UNIFORM_BUFFER: 35345,
        UNIFORM_BUFFER_BINDING: 35368,
        PIXEL_UNPACK_BUFFER: 35052,
        PIXEL_UNPACK_BUFFER_BINDING: 35055,
        TRANSFORM_FEEDBACK_BUFFER: 35982,
        TRANSFORM_FEEDBACK_BUFFER_BINDING: 35983,
        TRANSFORM_FEEDBACK: 36386,
        TRANSFORM_FEEDBACK_BINDING: 36389,
        INTERLEAVED_ATTRIBS: 35980,
        RASTERIZER_DISCARD: 35977,
        STREAM_READ: 35041,
        CURRENT_PROGRAM: 35725,
        LINK_STATUS: 35714,
        VERTEX_SHADER: 35633,
        FRAGMENT_SHADER: 35632,
        DEPTH_FUNC: 2932,
        DEPTH_CLEAR_VALUE: 2931,
        SAMPLES: 32937,
        DRAW_FRAMEBUFFER: 36009,
        FRAMEBUFFER: 36160,
        DEPTH_ATTACHMENT: 36096,
        FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE: 36048,
        FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE: 33302,
        FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE: 33297,
        DRAW_FRAMEBUFFER_BINDING: 36006,
        ACTIVE_UNIFORMS: 35718,
        ACTIVE_UNIFORM_BLOCKS: 35382,
        UNIFORM_BLOCK_BINDING: 35391,
        UNIFORM_BLOCK_INDEX: 35386,
        INVALID_INDEX: 4294967295,
        MAX_VERTEX_ATTRIBS: 34921,
        VERTEX_ATTRIB_ARRAY_ENABLED: 34338,
        VERTEX_ATTRIB_ARRAY_SIZE: 34339,
        VERTEX_ATTRIB_ARRAY_STRIDE: 34340,
        VERTEX_ATTRIB_ARRAY_TYPE: 34341,
        VERTEX_ATTRIB_ARRAY_POINTER: 34373,
        VERTEX_ATTRIB_ARRAY_BUFFER_BINDING: 34975,
        VERTEX_ATTRIB_ARRAY_INTEGER: 35069,
        VERTEX_ATTRIB_ARRAY_DIVISOR: 35070,
        CURRENT_VERTEX_ATTRIB: 34342,
        TEXTURE_2D: 3553,
        TEXTURE_CUBE_MAP: 34067,
        TEXTURE0: 33984,
        ACTIVE_TEXTURE: 34016,
        TEXTURE_BINDING_2D: 32873,
        READ_FRAMEBUFFER: 36008,
        READ_FRAMEBUFFER_BINDING: 36010,
        COLOR_ATTACHMENT0: 36064,
        RGBA_INTEGER: 36249,
        UNSIGNED_INT: 5125,
        RGBA32UI: 36208,
        RGBA16UI: 36214,
        UNSIGNED_INT_SAMPLER_2D: 36306,
        UNPACK_ROW_LENGTH: 3314,
        UNPACK_SKIP_ROWS: 3315,
        UNPACK_SKIP_PIXELS: 3316,
        FLOAT: 5126,
        FLOAT_VEC2: 35664,
        FLOAT_VEC3: 35665,
        FLOAT_VEC4: 35666,
        INT_VEC2: 35667,
        INT_VEC3: 35668,
        INT_VEC4: 35669,
        UNSIGNED_INT_VEC2: 36294,
        UNSIGNED_INT_VEC3: 36295,
        UNSIGNED_INT_VEC4: 36296,
        FLOAT_MAT3: 35675,
        FLOAT_MAT4: 35676
      },
      iV = "_vs2fs_location0";

    function lV(VV) {
      return VV.replace(`\nvec3 ${iV} = vec3(0);\n`, `\nout vec3 ${iV};\n`)
    }
    const fV = 0,
      KV = 4,
      yV = 6,
      IV = [0, 1, 2, 0, 2, 3],
      dV = 2048,
      XV = 4,
      MV = 256,
      LV = 64,
      jV = 268435456,
      RV = 65536,
      eV = /^#version [^\n]*\/\/ program (\S+)$/m;

    function gV(VV) {
      return null === VV.name ? `#${VV.id}` : `#${VV.id} ${VV.name}`
    }
    const YV = [],
      wV = new WeakMap,
      oV = new WeakMap,
      OV = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let tV = 1;
    const qV = new WeakMap;

    function AV(VV) {
      if (null === VV) return 0;
      let GV = qV.get(VV);
      return void 0 === GV && (GV = tV++, qV.set(VV, GV)), GV
    }
  },
  7668: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      g: () => lV,
      h: () => fV,
      k: () => KV
    });
    var kV = FV(7670);
    const iV = 20,
      lV = 24,
      fV = Reflect.apply;

    function KV(VV, GV, FV) {
      if (!VV) return;
      const iV = VV[GV];
      if ("function" === typeof iV) {
        const lV = FV(iV);
        VV[GV] = lV, (0, kV.h)(lV, iV)
      }
    }
  },
  7674: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    var kV = FV(5926);

    function iV(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kV.e)();
      if (null === VV) return "backend: none picked (no renderer build)";
      const iV = VV.adapter ? `${VV.adapter.vendor}/${VV.adapter.architecture}` : "none",
        lV = null !== (GV = VV.featureLevel) && void 0 !== GV ? GV : VV.adapter ? "core" : "none",
        fV = null === FV ? "" : `, android_compat_webgpu_v1 ${FV}`;
      return `backend ${VV.backend}: reason ${VV.reason}, source ${VV.source}, adapter ${iV}, featureLevel ${lV}${fV}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);