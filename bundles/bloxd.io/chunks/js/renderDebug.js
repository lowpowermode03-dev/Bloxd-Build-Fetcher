export const id = 65;
export const ids = [65];
export const modules = {
  7561: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF
    });
    var EF = yF(15),
      VF = yF(22),
      UF = yF(1591),
      ZF = yF(1669);
    const pF = 3e4,
      uF = 1e3;

    function HF() {
      return "visible" === document.visibilityState && "inGame" === EF.b.get("gameState") && (0, UF.B)()
    }

    function NF(FF, LF) {
      (0, ZF.s)() || function(FF, LF, yF) {
        let EF = 0;
        const VF = setInterval((() => {
          LF() && (EF += uF, EF >= FF && (clearInterval(VF), yF()))
        }), uF)
      }(pF, HF, (() => {
        LF().then((() => {
          FF(`saved for the player after ${pF/1e3} s of play`), (0, ZF.G)(), VF.j.Hr("chat", {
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
  7559: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      installRenderDebug: () => sL,
      renderDebugPlayable: () => lL,
      startRenderDebug: () => SL,
      waitForDraw: () => OL
    });
    var EF = yF(2509),
      VF = yF(7561),
      UF = yF(1669);
    const ZF = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function pF(FF) {
      return 7 & FF
    }

    function uF(FF) {
      return FF >>> 11 & 1
    }

    function HF(FF) {
      return [1 + (FF >>> 18 & 63), 1 + (FF >>> 24 & 63)]
    }
    const NF = 9 / 16,
      rF = 7 / 16,
      AF = 9 / 16;

    function CF(FF, LF) {
      const [yF, , EF] = FF, VF = pF(EF), UF = function(FF, LF, yF) {
        return LF + (1 === (22 >>> FF & 1) ? 4 - yF : yF) & 3
      }(VF, uF(EF), LF), ZF = VF >>> 1, [CF, JF] = HF(yF), GF = 1 === UF || 2 === UF ? CF : 0, eF = UF >= 2 ? JF : 0, bF = [63 & yF, yF >>> 6 & 63, yF >>> 12 & 63], vF = [...bF];
      return vF[2 === ZF ? 0 : 2] += GF, vF[1 === ZF ? 0 : 1] += eF, vF[1] += function(FF, LF, yF) {
          if (FF >>> 21 & 1) return 0;
          const EF = LF >>> 1 !== 1;
          return (EF ? yF >= 2 : 2 === LF) ? -(FF >>> 12 & 15) / 16 : EF ? (FF >>> 24 & 15) / 16 : 0
        }(EF, VF, UF),
        function(FF, LF, yF, EF) {
          if (0 === (FF >>> 21 & 1)) return;
          const VF = FF >>> 25 & 15;
          if (0 !== VF) {
            const UF = 3 === (FF >>> 22 & 3),
              ZF = UF ? (3 + 2 * (3 & VF)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & VF],
              pF = UF ? (5 + 2 * (VF >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][VF >>> 2],
              uF = (FF >>> 22 & 1 ? LF >>> 1 === 2 : 1 === (FF >>> 24 & 1)) ? 0 : 2;
            EF[uF] = yF[uF] + (EF[uF] > yF[uF] ? pF : ZF)
          }
          if (FF >>> 22 & 1) EF[LF >>> 1] += 0 === (1 & LF) ? NF : -NF;
          else if (FF >>> 23 & 1) {
            const LF = FF >>> 24 & 1 ? 2 : 0;
            EF[LF] = yF[LF] + (EF[LF] > yF[LF] ? AF : rF)
          }
        }(EF, VF, bF, vF), vF
    }

    function JF(FF) {
      const LF = Math.max(...HF(FF[0]));
      return 1 === LF ? "1" : LF <= 4 ? "2-4" : LF <= 16 ? "5-16" : "17-64"
    }
    const GF = 16;

    function eF(FF) {
      let LF = 2166136261;
      for (let yF = 0; yF < FF.length; yF++) LF = Math.imul(LF ^ FF[yF], 16777619);
      return LF >>> 0
    }

    function bF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const EF = Math.max(0, LF - yF),
        VF = Math.min(FF.length, LF + yF),
        UF = [];
      for (let ZF = EF; ZF < VF; ZF++) {
        const yF = FF[ZF].toString(16).padStart(2, "0");
        UF.push(ZF === LF ? `[${yF}]` : yF)
      }
      return UF.join(" ")
    }
    var vF = yF(7567);
    class QF {
      constructor(FF, LF) {
        this.print = FF, this.now = LF, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Ar = [], this.dropped = 0
      }
      line(FF) {
        const LF = this.now();
        if (LF - this.second >= 1e3 && (this.second = LF, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(FF);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${FF} (the last line here: the rest go to bloxdDebug.save())` : FF)
      }
      keep(FF) {
        this.sections++, this.store(FF)
      }
      store(FF) {
        this.Ar.push(`${new Date(Date.now()).toISOString()} ${FF}`), this.Ar.length > 2e4 && (this.Ar.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Ar].join("\n")
      }
    }
    let MF = null;

    function wF() {
      if (null === MF) {
        const FF = new QF((FF => {
          (0, UF.i)("render", FF)
        }), (() => performance.now()));
        (0, UF.g)("render", (() => FF.dump())), MF = FF
      }
      return MF
    }

    function aF(FF) {
      wF().line(FF)
    }

    function RF(FF) {
      wF().keep(FF)
    }

    function qF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return FF.length <= LF ? FF : `${FF.slice(0,LF)}... (${FF.length-LF} more characters)`
    }

    function gF(FF, LF, yF, EF, VF, UF) {
      const ZF = vF.N.pendingCheck;
      if (null === ZF) return;
      const pF = "undefined" !== typeof WebGL2RenderingContext && FF instanceof WebGL2RenderingContext,
        uF = {
          gl: FF,
          program: yF,
          call: EF,
          AA: VF,
          instances: UF,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (ZF.draws.push(uF), pF) try {
        const EF = function(FF) {
          const LF = [],
            yF = new Map,
            EF = Math.min(16, FF.getParameter(vF.h.MAX_VERTEX_ATTRIBS));
          for (let VF = 0; VF < EF; VF++) {
            if (!FF.getVertexAttrib(VF, vF.h.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const EF = FF.getVertexAttrib(VF, vF.h.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              UF = FF.getVertexAttribOffset(VF, vF.h.VERTEX_ATTRIB_ARRAY_POINTER),
              ZF = FF.getVertexAttrib(VF, vF.h.VERTEX_ATTRIB_ARRAY_STRIDE),
              pF = FF.getVertexAttrib(VF, vF.h.VERTEX_ATTRIB_ARRAY_SIZE),
              uF = FF.getVertexAttrib(VF, vF.h.VERTEX_ATTRIB_ARRAY_TYPE),
              HF = "VERTEX_ATTRIB_ARRAY_INTEGER" in FF && FF.getVertexAttrib(VF, vF.h.VERTEX_ATTRIB_ARRAY_INTEGER),
              NF = "VERTEX_ATTRIB_ARRAY_DIVISOR" in FF ? FF.getVertexAttrib(VF, vF.h.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            yF.set(VF, {
              buffer: EF,
              offset: UF,
              stride: ZF
            }), LF.push(`@${VF} buf#${(0,vF.O)(EF)} +${UF} stride ${ZF} ${pF}x0x${uF.toString(16)}${HF?" int":""} div ${NF}`)
          }
          return {
            lines: LF,
            byLocation: yF
          }
        }(FF);
        if (uF.attributes = EF.lines, "inst" === yF.terrain) {
          const {
            group: VF,
            chunk: pF
          } = function(FF, LF, yF) {
            const EF = LF.get(vF.c),
              VF = FF.getVertexAttrib(vF.c, vF.h.CURRENT_VERTEX_ATTRIB),
              UF = EF ? `+${EF.offset}` : VF ? Array.from(VF).slice(0, 3).join(",") : "?";
            let ZF = yF.groups.get(UF);
            return void 0 === ZF && (ZF = yF.groups.size, yF.groups.set(UF, ZF)), {
              group: ZF,
              chunk: UF
            }
          }(FF, EF.byLocation, ZF);
          uF.group = VF, uF.chunk = pF;
          for (const FF of [vF.F, vF.n]) {
            var HF;
            const LF = null === (HF = EF.byLocation.get(FF)) || void 0 === HF ? void 0 : HF.buffer;
            LF && uF.pages.push({
              kind: "buf",
              buffer: LF
            })
          }! function(FF, LF, yF, EF, VF, UF, ZF) {
            const pF = EF.get(vF.F),
              uF = ZF.parts.get(UF);
            if (void 0 === uF && ZF.parts.size >= vF.p) return;
            const HF = Math.min(VF, vF.x, vF.r - (null !== uF && void 0 !== uF ? uF : 0));
            if (null === pF || void 0 === pF || !pF.buffer || HF <= 0) return;
            const NF = fF(FF, LF, yF);
            if (!NF) return;
            const rF = pF.stride || 12,
              AF = nF(FF, pF.buffer, pF.offset, (HF - 1) * rF + 12),
              CF = new DataView(AF.buffer),
              JF = function(FF, LF) {
                const yF = function(FF) {
                    const LF = WF.get(FF);
                    if (void 0 !== LF && (null === LF || FF.isProgram(LF))) return LF;
                    vF.N.inProbe = !0;
                    let yF = null;
                    try {
                      yF = tF(FF, IF, DF, "fed", "the record feed")
                    } finally {
                      vF.N.inProbe = !1
                    }
                    return WF.set(FF, yF), yF
                  }(FF),
                  EF = yF ? PF(FF, yF, LF, (() => {
                    FF.drawArraysInstanced(vF.h.POINTS, 0, 1, LF)
                  }), "decode probe input (the record feed)") : null;
                return EF ? new Uint32Array(EF.buffer) : null
              }(FF, HF);
            JF || ZF.fed.failed++;
            const GF = PF(FF, NF, 4 * HF, (() => {
              FF.drawArraysInstanced(vF.h.POINTS, 0, 4, HF)
            }));
            if (!GF) return;
            ZF.parts.set(UF, (null !== uF && void 0 !== uF ? uF : 0) + HF);
            for (let eF = 0; eF < HF; eF++) {
              const FF = eF * rF,
                LF = [CF.getUint32(FF, !0), CF.getUint32(FF + 4, !0), CF.getUint32(FF + 8, !0)],
                yF = JF ? [JF[3 * eF], JF[3 * eF + 1], JF[3 * eF + 2]] : LF;
              JF && (ZF.fed.records++, yF.some(((FF, yF) => FF !== LF[yF])) && (ZF.fed.differing++, ZF.fed.first.length < 8 && ZF.fed.first.push(`part ${UF} instance ${eF}: fed ${yF.map(zF).join(" ")} buffer ${LF.map(zF).join(" ")}`)));
              for (let EF = 0; EF < 4; EF++) {
                const FF = 3 * (4 * eF + EF);
                ZF.vertices.push({
                  record: yF,
                  slot: EF,
                  group: UF,
                  gpu: [GF[FF], GF[FF + 1], GF[FF + 2]]
                })
              }
            }
          }(FF, LF, yF, EF.byLocation, UF, VF, ZF)
        } else {
          const EF = KF(FF, LF, 16),
            UF = KF(FF, LF, 8);
          for (const FF of [EF, UF]) FF && uF.pages.push({
            kind: "tex",
            texture: FF
          });
          EF && function(FF, LF, yF, EF, VF, UF) {
            if (UF.parts.size >= vF.p) return;
            const ZF = fF(FF, LF, yF);
            if (!ZF) return;
            let pF = 6 * vF.r;
            const uF = [];
            for (const [CF, JF] of VF) {
              const FF = Math.min(JF, pF, Math.max(6, 6 * Math.floor(vF.r / VF.length)));
              FF > 0 && (uF.push([CF, FF]), pF -= FF)
            }
            const HF = uF.reduce(((FF, LF) => {
                let [, yF] = LF;
                return FF + yF
              }), 0),
              NF = PF(FF, ZF, HF, (() => {
                for (const [LF, yF] of uF) FF.drawArrays(vF.h.POINTS, LF, yF)
              }));
            if (!NF) return;
            let rF = 0;
            for (const [CF, JF] of uF) {
              const LF = Math.floor(CF / 6),
                yF = Math.floor((CF + JF - 1) / 6) - LF + 1,
                VF = cF(FF, EF, vF.e, LF, yF);
              for (let FF = CF; FF < CF + JF; FF++, rF++) {
                var AF;
                const yF = 4 * (Math.floor(FF / 6) - LF),
                  EF = [VF[yF], VF[yF + 1], VF[yF + 2]];
                UF.parts.set(VF[yF + 3], (null !== (AF = UF.parts.get(VF[yF + 3])) && void 0 !== AF ? AF : 0) + (FF % 6 === 0 ? 1 : 0)), UF.vertices.push({
                  record: EF,
                  slot: vF.d[FF % 6],
                  group: VF[yF + 3],
                  gpu: [NF[3 * rF], NF[3 * rF + 1], NF[3 * rF + 2]]
                })
              }
            }
          }(FF, LF, yF, EF, VF, ZF)
        }
      } catch (NF) {
        aF(`decode probe failed on program ${(0,vF.V)(yF)}: ${String(NF)}`)
      }
    }

    function fF(FF, LF, yF) {
      if (void 0 !== yF.probe) return yF.probe && XF(FF, LF, yF.probe), yF.probe;
      yF.probe = null, vF.N.inProbe = !0;
      try {
        yF.probe = function(FF, LF) {
          return tF(FF, (0, vF.S)(LF.vertex), LF.fragment, vF.v, `program ${(0,vF.V)(LF)}'s twin`)
        }(FF, yF)
      } finally {
        vF.N.inProbe = !1
      }
      return yF.probe && XF(FF, LF, yF.probe), yF.probe
    }

    function tF(FF, LF, yF, EF, VF) {
      const UF = [FF.createShader(vF.h.VERTEX_SHADER), FF.createShader(vF.h.FRAGMENT_SHADER)],
        ZF = FF.createProgram();
      if (!ZF || !UF[0] || !UF[1]) return null;
      FF.shaderSource(UF[0], LF), FF.shaderSource(UF[1], yF);
      for (const uF of UF) FF.compileShader(uF), FF.attachShader(ZF, uF);
      FF.transformFeedbackVaryings(ZF, [EF], vF.h.INTERLEAVED_ATTRIBS), FF.linkProgram(ZF);
      for (const uF of UF) FF.deleteShader(uF);
      var pF;
      return FF.getProgramParameter(ZF, vF.h.LINK_STATUS) ? ZF : (aF(`decode probe: ${VF} failed to link: ${qF(null!==(pF=FF.getProgramInfoLog(ZF))&&void 0!==pF?pF:"",300)}`), FF.deleteProgram(ZF), null)
    }

    function XF(FF, LF, yF) {
      const EF = FF.getProgramParameter(LF, vF.h.ACTIVE_UNIFORM_BLOCKS);
      for (let pF = 0; pF < EF; pF++) {
        const EF = FF.getActiveUniformBlockName(LF, pF),
          VF = null === EF ? vF.h.INVALID_INDEX : FF.getUniformBlockIndex(yF, EF);
        VF !== vF.h.INVALID_INDEX && FF.uniformBlockBinding(yF, VF, FF.getActiveUniformBlockParameter(LF, pF, vF.h.UNIFORM_BLOCK_BINDING))
      }
      const VF = FF.getParameter(vF.h.CURRENT_PROGRAM);
      FF.useProgram(yF);
      const UF = FF.getProgramParameter(LF, vF.h.ACTIVE_UNIFORMS),
        ZF = FF.getActiveUniforms(LF, [...Array(UF).keys()], vF.h.UNIFORM_BLOCK_INDEX);
      for (let pF = 0; pF < UF; pF++) {
        const EF = FF.getActiveUniform(LF, pF);
        if (!EF || -1 !== ZF[pF]) continue;
        const VF = EF.name.replace(/\[0\]$/, "");
        for (let UF = 0; UF < EF.size; UF++) {
          const ZF = EF.size > 1 ? `${VF}[${UF}]` : EF.name,
            pF = FF.getUniformLocation(LF, ZF),
            uF = FF.getUniformLocation(yF, ZF);
          pF && uF && kF(FF, uF, EF.type, FF.getUniform(LF, pF))
        }
      }
      FF.useProgram(VF)
    }

    function kF(FF, LF, yF, EF) {
      const VF = ArrayBuffer.isView(EF) ? Array.from(EF) : [Number(EF)];
      switch (yF) {
        case vF.h.FLOAT:
          return void FF.uniform1f(LF, VF[0]);
        case vF.h.FLOAT_VEC2:
          return void FF.uniform2fv(LF, VF);
        case vF.h.FLOAT_VEC3:
          return void FF.uniform3fv(LF, VF);
        case vF.h.FLOAT_VEC4:
          return void FF.uniform4fv(LF, VF);
        case vF.h.FLOAT_MAT3:
          return void FF.uniformMatrix3fv(LF, !1, VF);
        case vF.h.FLOAT_MAT4:
          return void FF.uniformMatrix4fv(LF, !1, VF);
        case vF.h.UNSIGNED_INT:
          return void FF.uniform1ui(LF, VF[0]);
        case vF.h.UNSIGNED_INT_VEC2:
          return void FF.uniform2uiv(LF, VF);
        case vF.h.UNSIGNED_INT_VEC3:
          return void FF.uniform3uiv(LF, VF);
        case vF.h.UNSIGNED_INT_VEC4:
          return void FF.uniform4uiv(LF, VF);
        case vF.h.INT_VEC2:
          return void FF.uniform2iv(LF, VF);
        case vF.h.INT_VEC3:
          return void FF.uniform3iv(LF, VF);
        case vF.h.INT_VEC4:
          return void FF.uniform4iv(LF, VF);
        default:
          FF.uniform1i(LF, VF[0])
      }
    }

    function PF(FF, LF, yF, EF) {
      let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const UF = FF.getParameter(vF.h.CURRENT_PROGRAM),
        ZF = FF.getParameter(vF.h.TRANSFORM_FEEDBACK_BINDING),
        pF = FF.getParameter(vF.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        uF = FF.getParameter(vF.h.COPY_READ_BUFFER_BINDING),
        HF = FF.isEnabled(vF.h.RASTERIZER_DISCARD),
        NF = FF.createTransformFeedback(),
        rF = FF.createBuffer();
      vF.N.inProbe = !0;
      try {
        const UF = FF.getError();
        UF !== vF.h.NO_ERROR && aF(`GL error 0x${UF.toString(16)} pending before the decode probe (the renderer's)`), FF.useProgram(LF), FF.bindTransformFeedback(vF.h.TRANSFORM_FEEDBACK, NF), FF.bindBuffer(vF.h.TRANSFORM_FEEDBACK_BUFFER, rF), FF.bufferData(vF.h.TRANSFORM_FEEDBACK_BUFFER, 12 * yF, vF.h.STREAM_READ), FF.bindBufferBase(vF.h.TRANSFORM_FEEDBACK_BUFFER, 0, rF), FF.enable(vF.h.RASTERIZER_DISCARD), FF.beginTransformFeedback(vF.h.POINTS), EF(), FF.endTransformFeedback(), FF.bindBufferBase(vF.h.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const ZF = FF.getError();
        if (ZF !== vF.h.NO_ERROR) return aF(`${VF}: GL error 0x${ZF.toString(16)} on the feedback draw`), null;
        const pF = new Float32Array(3 * yF);
        return FF.bindBuffer(vF.h.COPY_READ_BUFFER, rF), FF.getBufferSubData(vF.h.COPY_READ_BUFFER, 0, pF), pF
      } finally {
        HF || FF.disable(vF.h.RASTERIZER_DISCARD), FF.bindTransformFeedback(vF.h.TRANSFORM_FEEDBACK, ZF), FF.bindBuffer(vF.h.TRANSFORM_FEEDBACK_BUFFER, pF), FF.bindBuffer(vF.h.COPY_READ_BUFFER, uF), FF.deleteTransformFeedback(NF), FF.deleteBuffer(rF), FF.useProgram(UF), vF.N.inProbe = !1
      }
    }

    function nF(FF, LF, yF, EF) {
      const VF = FF.getParameter(vF.h.COPY_READ_BUFFER_BINDING),
        UF = new Uint8Array(EF);
      return FF.bindBuffer(vF.h.COPY_READ_BUFFER, LF), FF.getBufferSubData(vF.h.COPY_READ_BUFFER, yF, UF), FF.bindBuffer(vF.h.COPY_READ_BUFFER, VF), UF
    }
    const IF = `#version 300 es\nlayout(location = ${vF.F}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      DF = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      WF = new WeakMap;

    function KF(FF, LF, yF) {
      const EF = FF.getProgramParameter(LF, vF.h.ACTIVE_UNIFORMS),
        VF = FF.getParameter(vF.h.ACTIVE_TEXTURE);
      try {
        for (let VF = 0; VF < EF; VF++) {
          const EF = FF.getActiveUniform(LF, VF);
          if ((null === EF || void 0 === EF ? void 0 : EF.type) !== vF.h.UNSIGNED_INT_SAMPLER_2D) continue;
          const UF = FF.getUniformLocation(LF, EF.name),
            ZF = UF ? FF.getUniform(LF, UF) : -1;
          if (ZF < 0) continue;
          FF.activeTexture(vF.h.TEXTURE0 + ZF);
          const pF = FF.getParameter(vF.h.TEXTURE_BINDING_2D);
          if (pF && vF.J.get(pF) === yF) return pF
        }
        return null
      } finally {
        FF.activeTexture(VF)
      }
    }

    function cF(FF, LF, yF, EF, VF) {
      const UF = new Uint32Array(4 * VF),
        ZF = FF.getParameter(vF.h.READ_FRAMEBUFFER_BINDING),
        pF = FF.createFramebuffer();
      FF.bindFramebuffer(vF.h.READ_FRAMEBUFFER, pF), FF.framebufferTexture2D(vF.h.READ_FRAMEBUFFER, vF.h.COLOR_ATTACHMENT0, vF.h.TEXTURE_2D, LF, 0);
      try {
        let LF = 0;
        for (; LF < VF;) {
          const ZF = EF + LF,
            pF = ZF % yF,
            uF = Math.min(VF - LF, yF - pF);
          FF.readPixels(pF, Math.floor(ZF / yF), uF, 1, vF.h.RGBA_INTEGER, vF.h.UNSIGNED_INT, UF.subarray(4 * LF, 4 * (LF + uF))), LF += uF
        }
      } finally {
        FF.bindFramebuffer(vF.h.READ_FRAMEBUFFER, ZF), FF.deleteFramebuffer(pF)
      }
      return UF
    }

    function mF(FF, LF, yF) {
      let EF = 0,
        VF = 0;
      for (let uF = 0; uF < LF.bytes.length; uF += vF.l) {
        EF++;
        const FF = Math.min(uF + vF.l, LF.bytes.length);
        eF(LF.bytes.subarray(uF, FF)) !== eF(yF.subarray(uF, FF)) && VF++
      }
      const UF = `${FF} ${LF.bytes.length} B cpu ${eF(LF.bytes).toString(16)} gpu ${eF(yF).toString(16)}, ${VF}/${EF} blocks differ${LF.missed?`, ${LF.missed} GPU-side writes uncopied`:""}`;
      if (0 === VF) return UF;
      const {
        count: ZF,
        offsets: pF
      } = function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const EF = Math.min(FF.length, LF.length);
        let VF = Math.abs(FF.length - LF.length);
        const UF = [];
        for (let ZF = 0; ZF < EF; ZF++) FF[ZF] !== LF[ZF] && (VF++, UF.length < yF && UF.push(ZF));
        return {
          count: VF,
          offsets: UF
        }
      }(LF.bytes, yF);
      return RF([`${UF}: ${ZF} bytes differ`, ...pF.map((FF => `  +${FF}: cpu ${bF(LF.bytes,FF)} | gpu ${bF(yF,FF)}`))].join("\n")), `${UF}: ${ZF} bytes differ, first at ${pF.join(", ")} (context in the saved file)`
    }

    function hF(FF) {
      if (0 === FF.vertices.length) return void aF(`decode probe (${FF.reason}): no terrain draw probed (${FF.draws.length} seen)`);
      const LF = function(FF) {
          const LF = new Map;
          for (const EF of FF) {
            const FF = LF.get(EF.group);
            FF ? FF.push(EF) : LF.set(EF.group, [EF])
          }
          const yF = {
            vertices: FF.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [EF, VF] of LF) {
            const FF = new Map,
              LF = VF.map((LF => {
                const yF = CF(LF.record, LF.slot),
                  EF = [LF.gpu[0] - yF[0], LF.gpu[1] - yF[1], LF.gpu[2] - yF[2]],
                  VF = EF.map((FF => Math.round(64 * FF))).join(","),
                  UF = FF.get(VF);
                return UF ? UF.count++ : FF.set(VF, {
                  count: 1,
                  offset: EF
                }), yF
              }));
            let UF = [0, 0, 0],
              ZF = 0;
            for (const yF of FF.values()) yF.count > ZF && (ZF = yF.count, UF = yF.offset);
            yF.translations.set(EF, UF), VF.forEach(((FF, EF) => {
              var VF;
              const ZF = [LF[EF][0] + UF[0], LF[EF][1] + UF[1], LF[EF][2] + UF[2]];
              if (ZF.every(((LF, yF) => {
                  return EF = FF.gpu[yF], VF = LF, Math.abs(EF - VF) <= Math.max(.001, 1e-6 * Math.abs(VF));
                  var EF, VF
                }))) return;
              yF.mismatches++, yF.byDirection[pF(FF.record[2])]++, yF.byDiagonal[uF(FF.record[2])]++;
              const HF = JF(FF.record);
              yF.byBand[HF] = (null !== (VF = yF.byBand[HF]) && void 0 !== VF ? VF : 0) + 1, yF.first.length < GF && yF.first.push({
                ...FF,
                expected: ZF
              })
            }))
          }
          return yF
        }(FF.vertices),
        yF = LF.byDirection.map(((FF, LF) => FF ? `${ZF[LF]} ${FF}` : "")).filter(Boolean).join(" "),
        EF = Object.entries(LF.byBand).map((FF => {
          let [LF, yF] = FF;
          return `${LF}: ${yF}`
        })).join(" ");
      if (aF(`decode probe (${FF.reason}): ${LF.mismatches}/${LF.vertices} vertices differ from the CPU decode over ${FF.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (LF.mismatches ? ` by direction [${yF}] diagonal [0: ${LF.byDiagonal[0]} 1: ${LF.byDiagonal[1]}] extent [${EF}]` : "")), FF.fed.records > 0 || FF.fed.failed > 0) {
        aF(`decode probe input: ${FF.fed.differing}/${FF.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (FF.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (FF.fed.failed ? `; the feed failed on ${FF.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const LF of FF.fed.first) aF(`  ${LF}`)
      }
      for (const VF of LF.first) {
        const [FF, LF, yF] = VF.record;
        aF(`  mismatch part ${VF.group} r0 ${FF.toString(16)} r1 ${LF.toString(16)} r2 ${yF.toString(16)} slot ${VF.slot} (${ZF[pF(yF)]}): expected ${VF.expected.map(BF).join(",")} gpu ${VF.gpu.map(BF).join(",")}`)
      }
      RF(`decode probe translations: ${[...LF.translations].map((FF=>{let[LF,yF]=FF;return`${LF}: ${yF.map(BF).join(",")}`})).join("; ")}`)
    }

    function zF(FF) {
      return FF.toString(16)
    }

    function BF(FF) {
      return Number.isInteger(FF) ? String(FF) : FF.toFixed(3)
    }

    function oF(FF) {
      return null !== vF.N.pendingCheck ? Promise.resolve() : new Promise((LF => {
        let yF = !1;
        const EF = {
          reason: FF,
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
        vF.N.pendingCheck = EF;
        const VF = () => {
            vF.N.pendingCheck = null;
            try {
              ! function(FF) {
                aF(`draw ranges (${FF.reason}): ${FF.terrainDraws} terrain draws in the frame, the first ${FF.draws.length} here`);
                for (const LF of FF.draws) {
                  const FF = LF.AA.slice(0, 8).map((FF => {
                      let [LF, yF] = FF;
                      return `${LF}+${yF}`
                    })).join(" "),
                    yF = LF.AA.length > 8 ? ` (+${LF.AA.length-8} ranges)` : "";
                  aF(`  ${(0,vF.V)(LF.program)} ${LF.program.terrain} ${LF.call} ${FF}${yF} x${LF.instances}${LF.group>=0?` part ${LF.group} chunk ${LF.chunk}`:""} | ${LF.attributes.join(" | ")}`)
                }
              }(EF), hF(EF);
              EF.draws.some((FF => "undefined" !== typeof WebGL2RenderingContext && FF.gl instanceof WebGL2RenderingContext)) || 0 === EF.draws.length ? function(FF) {
                const LF = [],
                  yF = new Map;
                for (const EF of FF)
                  if ("undefined" !== typeof WebGL2RenderingContext && EF.gl instanceof WebGL2RenderingContext)
                    for (const FF of EF.pages) yF.set("buf" === FF.kind ? FF.buffer : FF.texture, {
                      page: FF,
                      gl: EF.gl
                    });
                for (const [EF, {
                    page: VF,
                    gl: UF
                  }] of yF) {
                  const FF = vF.W.get(EF);
                  if (!FF) {
                    LF.push(`${VF.kind}#${(0,vF.O)(EF)}: no CPU copy (${vF.N.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === VF.kind) {
                    LF.push(mF(`buf#${FF.id}`, FF, nF(UF, VF.buffer, 0, FF.bytes.length)));
                    continue
                  }
                  const yF = cF(UF, VF.texture, FF.width, 0, FF.width * FF.height),
                    ZF = 16 === FF.texelBytes ? new Uint8Array(yF.buffer) : new Uint8Array(new Uint16Array(yF).buffer);
                  LF.push(mF(`tex#${FF.id} (${16===FF.texelBytes?"records":"light"})`, FF, ZF))
                }
                for (const EF of LF) aF(`page readback ${EF}`)
              }(EF.draws) : aF("page readback: none on WebGL1 (no buffer readback)")
            } catch (FF) {
              aF(`check failed: ${String(FF)}`)
            }
            LF()
          },
          UF = () => {
            if (EF.draws.length > 0 && !yF) return yF = !0, void setTimeout(VF, 0);
            yF || requestAnimationFrame(UF)
          };
        requestAnimationFrame(UF), setTimeout((() => {
          yF || (yF = !0, VF())
        }), 5e3)
      }))
    }
    var sF = yF(7575);
    let SF = !1;
    const lF = new WeakMap,
      OF = new WeakMap,
      jF = new WeakMap,
      YF = {
        gl: 0,
        lost: 0
      };
    let xF = {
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
      TF = {
        buffer: 0,
        texture: 0
      },
      iF = 0;

    function dF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (FF instanceof ArrayBuffer) return new Uint8Array(FF, LF, yF || void 0);
      if (!ArrayBuffer.isView(FF)) return null;
      const EF = "BYTES_PER_ELEMENT" in FF ? FF.BYTES_PER_ELEMENT : 1,
        VF = FF.byteOffset + LF * EF,
        UF = yF ? yF * EF : FF.byteLength - LF * EF;
      return new Uint8Array(FF.buffer, VF, Math.max(0, UF))
    }

    function FL(FF, LF) {
      const yF = function(FF) {
        switch (FF) {
          case vF.h.ARRAY_BUFFER:
            return vF.h.ARRAY_BUFFER_BINDING;
          case vF.h.ELEMENT_ARRAY_BUFFER:
            return vF.h.ELEMENT_ARRAY_BUFFER_BINDING;
          case vF.h.COPY_READ_BUFFER:
            return vF.h.COPY_READ_BUFFER_BINDING;
          case vF.h.COPY_WRITE_BUFFER:
            return vF.h.COPY_WRITE_BUFFER_BINDING;
          case vF.h.UNIFORM_BUFFER:
            return vF.h.UNIFORM_BUFFER_BINDING;
          case vF.h.PIXEL_UNPACK_BUFFER:
            return vF.h.PIXEL_UNPACK_BUFFER_BINDING;
          case vF.h.TRANSFORM_FEEDBACK_BUFFER:
            return vF.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(LF);
      return yF ? FF.getParameter(yF) : null
    }

    function LL(FF) {
      const LF = vF.W.get(FF);
      LF && (vF.N.shadowBytes -= LF.bytes.length, vF.W.delete(FF))
    }

    function yL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      LL(FF), vF.N.shadowBytes + LF > vF.H ? vF.N.uncopied++ : (vF.N.shadowBytes += LF, vF.W.set(FF, {
        id: (0, vF.O)(FF),
        bytes: new Uint8Array(LF),
        width: yF,
        height: EF,
        texelBytes: VF,
        missed: 0
      }))
    }

    function EL(FF, LF) {
      for (const yF of ["deleteBuffer", "deleteTexture"])(0, sF.l)(FF, yF, (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        return yF[0] && LL(yF[0]), (0, sF.j)(FF, this, yF)
      }));
      (0, sF.l)(FF, "shaderSource", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        return yF[0] && "string" === typeof yF[1] && lF.set(yF[0], yF[1]), (0, sF.j)(FF, this, yF)
      })), (0, sF.l)(FF, "attachShader", (FF => function() {
        for (var LF, yF = arguments.length, EF = new Array(yF), VF = 0; VF < yF; VF++) EF[VF] = arguments[VF];
        const UF = EF[0],
          ZF = null !== (LF = OF.get(UF)) && void 0 !== LF ? LF : [];
        return ZF.push(EF[1]), OF.set(UF, ZF), (0, sF.j)(FF, this, EF)
      })), (0, sF.l)(FF, "linkProgram", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        const VF = (0, sF.j)(FF, this, yF);
        return vF.N.inProbe || function(FF, LF) {
          var yF, EF, VF;
          "undefined" !== typeof HTMLCanvasElement && FF.canvas instanceof HTMLCanvasElement && function(FF) {
            if (HL.has(FF)) return;
            HL.add(FF);
            for (const LF of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) FF.addEventListener(LF, (FF => {
              YF.lost < sF.d && (YF.lost++, aF(`${LF}${"statusMessage"in FF?`: ${String(FF.statusMessage)}`:""}`))
            }))
          }(FF.canvas);
          vF.N.context ??= FF;
          const UF = null !== (yF = OF.get(LF)) && void 0 !== yF ? yF : [];
          let ZF = "",
            pF = "";
          for (const NF of UF) {
            var uF;
            const FF = null !== (uF = lF.get(NF)) && void 0 !== uF ? uF : "";
            /\bgl_Position\b/.test(FF) ? ZF = FF : pF = FF
          }
          const HF = {
            id: (0, vF.O)(LF),
            name: null !== (EF = null === (VF = vF.B.exec(ZF)) || void 0 === VF ? void 0 : VF[1]) && void 0 !== EF ? EF : null,
            gl: FF,
            vertex: ZF,
            fragment: pF,
            terrain: UL(ZF),
            checked: !1,
            firstDraw: !1
          };
          if (jF.set(LF, HF), vF.R.push([LF, HF]), null !== HF.terrain) {
            const LF = UF.map((LF => {
              var yF;
              return null !== (yF = FF.getShaderInfoLog(LF)) && void 0 !== yF ? yF : ""
            })).filter((FF => "" !== FF.trim()));
            LF.length > 0 && RF(`program ${(0,vF.V)(HF)} (${HF.terrain}) shader logs:\n${qF(LF.join("\n"))}`)
          }
        }(this, yF[0]), VF
      })), (0, sF.l)(FF, "bufferData", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        const VF = (0, sF.j)(FF, this, yF);
        if (!vF.N.inProbe) {
          const FF = FL(this, yF[0]);
          if (FF) {
            var UF, ZF, pF;
            const LF = "number" === typeof yF[1] ? null : dF(yF[1], null !== (UF = yF[3]) && void 0 !== UF ? UF : 0, null !== (ZF = yF[4]) && void 0 !== ZF ? ZF : 0);
            var uF;
            if (yL(FF, "number" === typeof yF[1] ? yF[1] : null !== (pF = null === LF || void 0 === LF ? void 0 : LF.length) && void 0 !== pF ? pF : 0), LF) null === (uF = vF.W.get(FF)) || void 0 === uF || uF.bytes.set(LF)
          }
        }
        return VF
      })), (0, sF.l)(FF, "bufferSubData", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        const VF = (0, sF.j)(FF, this, yF);
        if (!vF.N.inProbe) {
          var UF, ZF;
          const FF = FL(this, yF[0]),
            LF = FF ? vF.W.get(FF) : void 0,
            EF = dF(yF[2], null !== (UF = yF[3]) && void 0 !== UF ? UF : 0, null !== (ZF = yF[4]) && void 0 !== ZF ? ZF : 0);
          if (LF && EF) {
            const FF = yF[1];
            LF.bytes.set(EF.subarray(0, Math.max(0, LF.bytes.length - FF)), FF), VL("buffer", LF, FF, EF.length)
          }
        }
        return VF
      })), LF && ((0, sF.l)(FF, "copyBufferSubData", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        const VF = (0, sF.j)(FF, this, yF);
        if (!vF.N.inProbe) {
          const [FF, LF, EF, VF, UF] = yF, ZF = FL(this, FF), pF = FL(this, LF), uF = ZF ? vF.W.get(ZF) : void 0, HF = pF ? vF.W.get(pF) : void 0;
          HF && (uF ? HF.bytes.set(uF.bytes.slice(EF, EF + UF), VF) : HF.missed++)
        }
        return VF
      })), (0, sF.l)(FF, "texStorage2D", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        const VF = (0, sF.j)(FF, this, yF),
          [, , UF, ZF, pF] = yF;
        if (!vF.N.inProbe && (UF === vF.h.RGBA32UI || UF === vF.h.RGBA16UI)) {
          const FF = this.getParameter(vF.h.TEXTURE_BINDING_2D),
            LF = UF === vF.h.RGBA32UI ? 16 : 8;
          FF && (vF.J.set(FF, LF), yL(FF, ZF * pF * LF, ZF, pF, LF))
        }
        return VF
      })), (0, sF.l)(FF, "texSubImage2D", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        const VF = (0, sF.j)(FF, this, yF);
        return !vF.N.inProbe && yF.length >= 9 && yF[0] === vF.h.TEXTURE_2D && 0 === yF[1] && function(FF, LF) {
          var yF;
          const EF = FF.getParameter(vF.h.TEXTURE_BINDING_2D),
            VF = EF ? vF.W.get(EF) : void 0;
          if (!VF) return;
          const [, , UF, ZF, pF, uF] = LF;
          let HF = dF(LF[8], null !== (yF = LF[9]) && void 0 !== yF ? yF : 0);
          if (null === HF && "number" === typeof LF[8]) {
            const yF = FL(FF, vF.h.PIXEL_UNPACK_BUFFER),
              EF = yF ? vF.W.get(yF) : void 0;
            HF = EF ? EF.bytes.subarray(LF[8]) : null
          }
          if (null === HF) return void VF.missed++;
          const NF = FF.getParameter(vF.h.UNPACK_ROW_LENGTH) || pF,
            rF = FF.getParameter(vF.h.UNPACK_SKIP_ROWS),
            AF = FF.getParameter(vF.h.UNPACK_SKIP_PIXELS),
            CF = VF.texelBytes;
          for (let JF = 0; JF < uF; JF++) {
            const FF = ((rF + JF) * NF + AF) * CF,
              LF = ((ZF + JF) * VF.width + UF) * CF;
            VF.bytes.set(HF.subarray(FF, FF + pF * CF), LF)
          }
          VL("texture", VF, (ZF * VF.width + UF) * CF, pF * uF * CF)
        }(this, yF), VF
      })), (0, sF.l)(FF, "copyTexSubImage2D", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        const VF = yF[0] === vF.h.TEXTURE_2D ? this.getParameter(vF.h.TEXTURE_BINDING_2D) : null,
          UF = VF ? vF.W.get(VF) : void 0;
        return UF && UF.missed++, (0, sF.j)(FF, this, yF)
      })));
      for (const yF of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, sF.l)(FF, yF, (FF => function() {
        for (var LF = arguments.length, EF = new Array(LF), VF = 0; VF < LF; VF++) EF[VF] = arguments[VF];
        const UF = (0, sF.j)(FF, this, EF);
        return vF.N.inProbe || pL(this, yF, EF), UF
      }));
      (0, sF.l)(FF, "getExtension", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        const VF = (0, sF.j)(FF, this, yF);
        return VF && "object" === typeof VF && function(FF, LF, yF) {
          const EF = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(LF in EF) || yF.bloxdRenderDebug) return;
          yF.bloxdRenderDebug = !0;
          for (const VF of EF[LF]) {
            const LF = yF[VF];
            "function" === typeof LF && (yF[VF] = function() {
              for (var EF = arguments.length, UF = new Array(EF), ZF = 0; ZF < EF; ZF++) UF[ZF] = arguments[ZF];
              const pF = (0, sF.j)(LF, yF, UF);
              return vF.N.inProbe || pL(FF, VF, UF), pF
            })
          }
        }(this, yF[0], VF), VF
      }))
    }

    function VL(FF, LF, yF, EF) {
      TF[FF] += EF, iF < 32 && LF.bytes.length >= 1 << 20 && (iF++, RF(`upload ${FF} #${LF.id} +${yF} ${EF} B`))
    }

    function UL(FF) {
      if (!FF.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(FF) || /in uvec3 _p2vs_location0\b/.test(FF) ? "inst" : "tex"
    }

    function ZL(FF, LF, yF) {
      var EF;
      if (yF.checked) return;
      yF.checked = !0;
      const VF = FF.getProgramParameter(LF, vF.h.LINK_STATUS),
        UF = (null !== (EF = FF.getProgramInfoLog(LF)) && void 0 !== EF ? EF : "").trim();
      var ZF;
      null === yF.terrain && VF || (aF(`program ${(0,vF.V)(yF)} ${null!==(ZF=yF.terrain)&&void 0!==ZF?ZF:"other"} link ${VF?"ok":"FAILED"}${UF?`: ${qF(UF,300)}`:""}`), UF && RF(`program ${(0,vF.V)(yF)} link log:\n${qF(UF)}`))
    }

    function pL(FF, LF, yF) {
      var EF;
      const VF = FF.getParameter(vF.h.CURRENT_PROGRAM),
        UF = VF ? jF.get(VF) : void 0;
      if (!VF || !UF) return;
      const ZF = null !== (EF = UF.terrain) && void 0 !== EF ? EF : "other",
        {
          AA: pF,
          instances: uF
        } = function(FF, LF) {
          switch (FF) {
            case "drawArrays":
              return {
                AA: [
                  [LF[1], LF[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                AA: [
                  [LF[1], LF[2]]
                ], instances: LF[3]
              };
            case "drawElements":
              return {
                AA: [
                  [0, LF[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                AA: [
                  [0, LF[1]]
                ], instances: LF[4]
              };
            case "multiDrawArraysWEBGL": {
              const FF = LF[1],
                yF = LF[3],
                EF = LF[2],
                VF = LF[4],
                UF = [];
              for (let ZF = 0; ZF < LF[5]; ZF++) UF.push([FF[EF + ZF], yF[VF + ZF]]);
              return {
                AA: UF,
                instances: 1
              }
            }
            default:
              return {
                AA: [], instances: 0
              }
          }
        }(LF, yF),
        HF = "inst" === UF.terrain ? uF : pF.reduce(((FF, LF) => {
          let [, yF] = LF;
          return FF + yF
        }), 0) / 6;
      if (xF[ZF].draws++, xF[ZF].faces += HF, null === UF.terrain) return;
      if (vF.N.context = FF, !UF.firstDraw) {
        UF.firstDraw = !0, ZL(FF, VF, UF), uL || (uL = !0, aF(function(FF) {
          var LF;
          const yF = FF.getParameter(vF.h.DEPTH_FUNC),
            EF = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let VF = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in FF && FF.getParameter(vF.h.DRAW_FRAMEBUFFER_BINDING)) {
            const LF = FF;
            VF = LF.getFramebufferAttachmentParameter(vF.h.DRAW_FRAMEBUFFER, vF.h.DEPTH_ATTACHMENT, vF.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(LF.getFramebufferAttachmentParameter(vF.h.DRAW_FRAMEBUFFER,vF.h.DEPTH_ATTACHMENT,vF.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(LF.getFramebufferAttachmentParameter(vF.h.DRAW_FRAMEBUFFER,vF.h.DEPTH_ATTACHMENT,vF.h.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const UF = FF.getParameter(vF.h.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(LF=EF[yF])&&void 0!==LF?LF:`0x${yF.toString(16)}`} clear ${UF}${516===yF||518===yF?" (reverse-Z)":""}, samples ${String(FF.getParameter(vF.h.SAMPLES))}, ${VF}`
        }(FF)));
        const yF = FF.getError();
        yF !== vF.h.NO_ERROR && YF.gl < sF.d && (YF.gl++, aF(`GL error 0x${yF.toString(16)} after program ${(0,vF.V)(UF)}'s first terrain draw (${LF})`))
      }
      const NF = vF.N.pendingCheck;
      null !== NF && (NF.terrainDraws++, NF.draws.length < sF.h && gF(FF, VF, UF, LF, pF, uF))
    }
    let uL = !1;
    const HL = new WeakSet;
    var NL = yF(6935),
      rL = yF(7582);
    const AL = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let CL = !1;
    const JL = new WeakSet,
      GL = new WeakMap,
      eL = new WeakMap,
      bL = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let vL = 0,
      QL = !1,
      ML = null,
      wL = {
        draws: 0,
        faces: 0
      };

    function aL(FF) {
      const LF = globalThis[FF];
      return null === LF || void 0 === LF ? void 0 : LF.prototype
    }

    function RL(FF) {
      return FF && "function" === typeof FF[Symbol.iterator] ? [...FF].sort().join(" ") : ""
    }

    function qL(FF, LF) {
      const yF = null !== FF && void 0 !== FF ? FF : {},
        EF = null !== LF && void 0 !== LF ? LF : Object.keys(Object.getPrototypeOf(yF)).concat(Object.keys(yF));
      return [...new Set(EF)].filter((FF => "number" === typeof yF[FF])).map((FF => `${FF} ${String(yF[FF])}`)).join(", ")
    }

    function gL(FF, LF) {
      var yF;
      const EF = null !== (yF = LF.vertex) && void 0 !== yF ? yF : {};
      if (EF.module && JL.has(EF.module)) {
        var VF;
        const yF = String(null !== (VF = EF.entryPoint) && void 0 !== VF ? VF : "");
        if (yF.startsWith("vs_packed") && GL.set(FF, yF), !QL) {
          var UF, ZF, pF, uF, HF;
          QL = !0;
          const FF = null !== (UF = LF.depthStencil) && void 0 !== UF ? UF : {},
            EF = null !== (ZF = LF.multisample) && void 0 !== ZF ? ZF : {},
            VF = String(null !== (pF = FF.depthCompare) && void 0 !== pF ? pF : "");
          aF(`WebGPU terrain pipeline ${yF}: depth ${String(null!==(uF=FF.format)&&void 0!==uF?uF:"none")} ${VF}${VF.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(HF=EF.count)&&void 0!==HF?HF:1)}`)
        }
      }
    }

    function fL(FF) {
      (0, sF.l)(FF, "setPipeline", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        return eL.set(this, yF[0]), (0, sF.j)(FF, this, yF)
      }));
      for (const LF of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, sF.l)(FF, LF, (FF => function() {
        const yF = eL.get(this),
          EF = yF ? GL.get(yF) : void 0;
        for (var VF = arguments.length, UF = new Array(VF), ZF = 0; ZF < VF; ZF++) UF[ZF] = arguments[ZF];
        return void 0 !== EF && tL(LF, EF, UF), (0, sF.j)(FF, this, UF)
      }))
    }

    function tL(FF, LF, yF) {
      var EF;
      (wL.draws++, "draw" === FF || "drawIndexed" === FF) && (wL.faces += yF[0] * (null !== (EF = yF[1]) && void 0 !== EF ? EF : 1) / 6);
      if (null !== ML && ML.length < sF.h) {
        const EF = ("draw" === FF ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === FF ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((LF, EF) => {
          const VF = FF.endsWith("Indirect") ? yF[1] : yF[EF];
          return `${LF} ${String(null!==VF&&void 0!==VF?VF:"instances"===LF?1:0)}`
        }));
        ML.push(`  ${LF} ${FF} ${EF.join(" ")}`)
      }
    }

    function XL() {
      if (CL || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      CL = !0, (0, sF.l)(aL("GPU"), "requestAdapter", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        return (0, sF.j)(FF, this, yF).then((FF => {
          var LF;
          FF ? function(FF) {
            var LF;
            const yF = null !== (LF = FF.info) && void 0 !== LF ? LF : {};
            aF(`WebGPU adapter ${["vendor","architecture","device","description"].map((FF=>{var LF;return`${FF} "${String(null!==(LF=yF[FF])&&void 0!==LF?LF:"")}"`})).join(" ")}${FF.isFallbackAdapter?" (fallback)":""}`), aF(`WebGPU adapter features ${RL(FF.features)}`), aF(`WebGPU adapter limits ${qL(FF.limits,AL)}`), RF(`WebGPU adapter all limits ${qL(FF.limits,null)}`)
          }(FF) : aF(`WebGPU requestAdapter(${JSON.stringify(null!==(LF=yF[0])&&void 0!==LF?LF:{})}) gave none`);
          return FF
        }))
      })), (0, sF.l)(aL("GPUAdapter"), "requestDevice", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        return (0, sF.j)(FF, this, yF).then((FF => (function(FF) {
          aF(`WebGPU device features ${RL(FF.features)}`), aF(`WebGPU device limits ${qL(FF.limits,AL)}`), FF.addEventListener("uncapturederror", (FF => {
            if (bL.uncaptured < sF.d) {
              var LF, yF, EF;
              bL.uncaptured++;
              const VF = FF.error;
              aF(`WebGPU uncaptured ${null!==(LF=null===VF||void 0===VF||null===(yF=VF.constructor)||void 0===yF?void 0:yF.name)&&void 0!==LF?LF:"error"}: ${qF(String(null!==(EF=null===VF||void 0===VF?void 0:VF.message)&&void 0!==EF?EF:""),600)}`)
            }
          }));
          const LF = FF.lost;
          null === LF || void 0 === LF || LF.then((FF => {
            var LF;
            aF(`WebGPU device lost (${String(FF.reason)}): ${qF(String(null!==(LF=FF.message)&&void 0!==LF?LF:""),600)}`)
          }))
        }(FF), FF)), (FF => {
          throw aF(`WebGPU requestDevice failed: ${String(FF)}`), FF
        }))
      }));
      const FF = aL("GPUDevice");
      (0, sF.l)(FF, "createShaderModule", (FF => function() {
        for (var LF, yF, EF = arguments.length, VF = new Array(EF), UF = 0; UF < EF; UF++) VF[UF] = arguments[UF];
        const ZF = (0, sF.j)(FF, this, VF);
        return function(FF, LF) {
          const yF = LF.includes("decodeQuad");
          yF && JL.add(FF);
          const EF = FF.getCompilationInfo;
          null === EF || void 0 === EF || EF.call(FF).then((FF => {
            if (0 === FF.messages.length && !yF) return;
            const LF = {};
            for (const yF of FF.messages) {
              var EF;
              LF[String(yF.type)] = (null !== (EF = LF[String(yF.type)]) && void 0 !== EF ? EF : 0) + 1
            }
            const VF = FF.messages.map((FF => `${String(FF.type)} ${String(FF.lineNum)}:${String(FF.linePos)} ${String(FF.message)}`)).join("\n");
            bL.compile < sF.d && (bL.compile++, aF(`WebGPU ${yF?"terrain ":""}shader module compiled: ${JSON.stringify(LF)}${VF?` first: ${qF(VF.split("\n")[0],300)}`:""}`)), VF && RF(`WebGPU shader module messages:\n${qF(VF)}`)
          }))
        }(ZF, String(null !== (LF = (null !== (yF = VF[0]) && void 0 !== yF ? yF : {}).code) && void 0 !== LF ? LF : "")), ZF
      })), (0, sF.l)(FF, "createRenderPipeline", (FF => function() {
        for (var LF, yF = arguments.length, EF = new Array(yF), VF = 0; VF < yF; VF++) EF[VF] = arguments[VF];
        const UF = (0, sF.j)(FF, this, EF);
        return gL(UF, null !== (LF = EF[0]) && void 0 !== LF ? LF : {}), UF
      })), (0, sF.l)(FF, "createRenderPipelineAsync", (FF => function() {
        for (var LF = arguments.length, yF = new Array(LF), EF = 0; EF < LF; EF++) yF[EF] = arguments[EF];
        return (0, sF.j)(FF, this, yF).then((FF => {
          var LF;
          return gL(FF, null !== (LF = yF[0]) && void 0 !== LF ? LF : {}), FF
        }), (FF => {
          var LF;
          throw function(FF, LF) {
            var yF, EF, VF;
            if (bL.rejected >= sF.d) return;
            bL.rejected++;
            const {
              reason: UF,
              message: ZF
            } = null !== LF && void 0 !== LF ? LF : {}, pF = String(null !== (yF = (null !== (EF = FF.vertex) && void 0 !== EF ? EF : {}).entryPoint) && void 0 !== yF ? yF : "");
            aF(`WebGPU pipeline "${String(null!==(VF=FF.label)&&void 0!==VF?VF:"")}" ${pF} rejected (${String(null!==UF&&void 0!==UF?UF:"no reason")}): ${qF(String(null!==ZF&&void 0!==ZF?ZF:LF),600)}`)
          }(null !== (LF = yF[0]) && void 0 !== LF ? LF : {}, FF), FF
        }))
      })), (0, sF.l)(aL("GPUCanvasContext"), "configure", (FF => function() {
        for (var LF, yF = arguments.length, EF = new Array(yF), VF = 0; VF < yF; VF++) EF[VF] = arguments[VF];
        const UF = null !== (LF = EF[0]) && void 0 !== LF ? LF : {};
        var ZF, pF;
        vL++ < 3 && aF(`WebGPU canvas ${String(UF.format)} ${String(null!==(ZF=UF.colorSpace)&&void 0!==ZF?ZF:"srgb")} alpha ${String(null!==(pF=UF.alphaMode)&&void 0!==pF?pF:"opaque")}`);
        return (0, sF.j)(FF, this, EF)
      })), fL(aL("GPURenderPassEncoder")), fL(aL("GPURenderBundleEncoder"))
    }
    const kL = 1e4,
      PL = 6e4,
      nL = 5e3,
      IL = 3e3,
      DL = 100;
    let WL = null,
      KL = !1,
      cL = {
        ...NL.d
      },
      mL = !1,
      hL = null,
      zL = 0,
      BL = () => {};
    const oL = new Promise((FF => {
      BL = FF
    }));

    function sL() {
      var FF;
      KL || (KL = !0, cL = Object.assign(window.bloxdRenderDebug ??= {
        ...NL.d
      }, {
        faceCull: "0" === (0, UF.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (FF = (0, UF.k)("adrenoProbe")) && void 0 !== FF ? FF : ""
      }), aF("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), SF || "undefined" === typeof window || (SF = !0, "undefined" !== typeof WebGL2RenderingContext && EL(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && EL(WebGLRenderingContext.prototype, !1)), XL(), (0, UF.b)("renderProbe", (() => {
        xL("console")
      })), jL(), setInterval(iL, nL))
    }

    function SL(FF) {
      var LF, yF;
      sL(), WL = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== LF ? LF : null;
      const EF = `, renderer param ${null!==(yF=(0,UF.k)("renderer"))&&void 0!==yF?yF:"none"}, faceCull ${"0"===cL.faceCull?"off (whole parts)":"on"}, adrenoProbe ${cL.adrenoProbe||"none"}`;
      aF(`${(0,rL.e)(FF)}${null===FF?"":EF}`)
    }

    function lL() {
      const FF = performance.now(),
        LF = OL(oL, kL, PL).then((LF => xL(`${Math.round((performance.now()-FF)/1e3)} s after playable${LF?"":", no terrain drawn yet"}`)));
      (0, VF.c)(aF, (async () => {
        await LF, await hL
      }))
    }
    async function OL(FF, LF, yF) {
      const VF = (0, EF.b)(yF).then((() => !1));
      return await (0, EF.b)(LF), Promise.race([FF.then((() => !0)), VF])
    }

    function jL() {
      requestAnimationFrame((() => {
        zL++, jL()
      }))
    }

    function YL() {
      var FF, LF, yF;
      if (mL) return;
      (mL = !0, aF(`renderer caps ${null!==(FF=cL.caps)&&void 0!==FF?FF:"(not noted)"}; terrain fetch ${null!==(LF=cL.fetch)&&void 0!==LF?LF:"(not noted)"}`), cL.adrenoProbe) && aF(`adrenoProbe ${cL.adrenoProbe} asked; in force (storage fetch only): ${null!==(yF=cL.probe)&&void 0!==yF?yF:"(not noted)"}`);
      const EF = vF.N.context;
      if (EF) {
        for (const FF of function(FF) {
            var LF;
            const yF = [],
              EF = FF.getExtension("WEBGL_debug_renderer_info"),
              VF = EF ? FF.getParameter(EF.UNMASKED_VENDOR_WEBGL) : "(masked)",
              UF = EF ? FF.getParameter(EF.UNMASKED_RENDERER_WEBGL) : "(masked)";
            yF.push(`GL ${String(FF.getParameter(FF.VERSION))} | ${String(FF.getParameter(FF.SHADING_LANGUAGE_VERSION))} | ${String(FF.getParameter(FF.VENDOR))} / ${String(FF.getParameter(FF.RENDERER))}`), yF.push(`GL unmasked ${VF} / ${UF}`);
            const ZF = [
              ["MAX_TEXTURE_SIZE", FF.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", FF.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", FF.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", FF.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", FF.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", FF.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", FF.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in FF && ZF.push(["MAX_UNIFORM_BLOCK_SIZE", FF.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", FF.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", FF.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", FF.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), yF.push(`GL limits ${ZF.map((LF=>{let[yF,EF]=LF;return`${yF} ${String(FF.getParameter(EF))}`})).join(", ")}`);
            const pF = (LF, yF) => {
              const EF = FF.getShaderPrecisionFormat(LF, FF.HIGH_FLOAT),
                VF = FF.getShaderPrecisionFormat(LF, FF.HIGH_INT);
              return `${yF} highp float ${EF?`${EF.rangeMin}/${EF.rangeMax}/${EF.precision}`:"?"} int ${VF?`${VF.rangeMin}/${VF.rangeMax}/${VF.precision}`:"?"}`
            };
            yF.push(`GL precision ${pF(FF.VERTEX_SHADER,"VS")}, ${pF(FF.FRAGMENT_SHADER,"FS")}`);
            const uF = FF.getContextAttributes();
            return yF.push(`GL context ${JSON.stringify(uF)} drawingBuffer ${FF.drawingBufferWidth}x${FF.drawingBufferHeight}${"drawingBufferFormat"in FF?` format 0x${Number(FF.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in FF?` ${String(FF.drawingBufferColorSpace)}`:""}`), yF.push(`GL extensions ${(null!==(LF=FF.getSupportedExtensions())&&void 0!==LF?LF:[]).join(" ")}`), yF
          }(EF)) aF(FF);
        ! function() {
          if (!vF.N.context) return;
          let FF = 0,
            LF = 0;
          for (const [yF, EF] of vF.R) !EF.gl.isContextLost() && EF.gl.isProgram(yF) && (LF++, ZL(EF.gl, yF, EF), null !== EF.terrain && FF++);
          aF(`programs: ${LF} live of ${vF.R.length} linked, ${FF} packed terrain; CPU page copies ${Math.round(vF.N.shadowBytes/1048576)} MiB (${vF.N.uncopied} over budget)`)
        }()
      }
    }

    function xL(FF) {
      return hL ??= async function(FF) {
        YL(), "webgpu" === WL ? (TL(), "1" === cL.slotCheck && aF("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), cL.slotCheck = "1", await
          function(FF) {
            if (null !== ML) return Promise.resolve();
            const LF = [];
            return ML = LF, new Promise((yF => {
              setTimeout((() => {
                ML = null, aF(`WebGPU draw ranges (${FF}): ${LF.length} terrain draws recorded in a second (first ${sF.h}; bundles replay without new ones)`);
                for (const FF of LF) aF(FF);
                yF()
              }), 1e3)
            }))
          }(FF), await async function() {
            if (await (0, NL.h)(cL, "slotCheck", ["1"], IL, DL), "1" === cL.slotCheck) return void aF(`slot check: no answer in ${IL} ms (only the storage fetch has one; a later answer logs on its own)`);
            TL()
          }()) : await oF(FF);
        aF(`check (${FF}) done: bloxdDebug.save() downloads it all`)
      }(FF).catch((LF => {
        aF(`check (${FF}) failed: ${String(LF)}`)
      })).finally((() => {
        hL = null
      })), hL
    }

    function TL() {
      void 0 !== cL.slotCheck && "1" !== cL.slotCheck && (aF(cL.slotCheck), delete cL.slotCheck)
    }

    function iL() {
      const FF = FF => zL ? (FF / zL).toFixed(1) : "0",
        LF = function() {
          const FF = wL;
          return wL = {
            draws: 0,
            faces: 0
          }, FF
        }(),
        yF = function() {
          const FF = xF;
          return xF = {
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
          }, FF
        }(),
        EF = function() {
          const FF = TF;
          return TF = {
            buffer: 0,
            texture: 0
          }, FF
        }();
      TL(), ("webgpu" === WL ? LF.draws : yF.inst.draws + yF.tex.draws) > 0 && BL();
      const VF = "webgpu" === WL ? [`terrain ${FF(LF.draws)} draws ${FF(LF.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((FF => yF[FF].draws > 0)).map((LF => `${LF} ${FF(yF[LF].draws)} draws ${FF(yF[LF].faces)} faces a frame`));
      aF(`${zL} frames: ${VF.join(", ")||"no draws"}; uploaded ${Math.round(EF.buffer/1024)} KiB to buffers, ${Math.round(EF.texture/1024)} KiB to data textures`), zL = 0
    }
  },
  7567: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => eF,
      F: () => ZF,
      H: () => JF,
      J: () => MF,
      N: () => wF,
      O: () => qF,
      R: () => vF,
      S: () => UF,
      V: () => bF,
      W: () => QF,
      c: () => uF,
      d: () => HF,
      e: () => NF,
      h: () => EF,
      l: () => GF,
      n: () => pF,
      p: () => rF,
      r: () => AF,
      v: () => VF,
      x: () => CF
    });
    const EF = {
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
      VF = "_vs2fs_location0";

    function UF(FF) {
      return FF.replace(`\nvec3 ${VF} = vec3(0);\n`, `\nout vec3 ${VF};\n`)
    }
    const ZF = 0,
      pF = 4,
      uF = 6,
      HF = [0, 1, 2, 0, 2, 3],
      NF = 2048,
      rF = 4,
      AF = 256,
      CF = 64,
      JF = 268435456,
      GF = 65536,
      eF = /^#version [^\n]*\/\/ program (\S+)$/m;

    function bF(FF) {
      return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
    }
    const vF = [],
      QF = new WeakMap,
      MF = new WeakMap,
      wF = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let aF = 1;
    const RF = new WeakMap;

    function qF(FF) {
      if (null === FF) return 0;
      let LF = RF.get(FF);
      return void 0 === LF && (LF = aF++, RF.set(FF, LF)), LF
    }
  },
  7575: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      h: () => UF,
      j: () => ZF,
      l: () => pF
    });
    var EF = yF(7578);
    const VF = 20,
      UF = 24,
      ZF = Reflect.apply;

    function pF(FF, LF, yF) {
      if (!FF) return;
      const VF = FF[LF];
      if ("function" === typeof VF) {
        const UF = yF(VF);
        FF[LF] = UF, (0, EF.m)(UF, VF)
      }
    }
  },
  7582: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF
    });
    var EF = yF(5924);

    function VF(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, EF.c)();
      if (null === FF) return "backend: none picked (no renderer build)";
      const VF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none",
        UF = null !== (LF = FF.featureLevel) && void 0 !== LF ? LF : FF.adapter ? "core" : "none",
        ZF = null === yF ? "" : `, android_compat_webgpu_v1 ${yF}`;
      return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${VF}, featureLevel ${UF}${ZF}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);