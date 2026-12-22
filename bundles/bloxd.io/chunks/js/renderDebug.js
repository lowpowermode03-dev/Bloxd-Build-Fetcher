export const id = 65;
export const ids = [65];
export const modules = {
  7462: (II, LI, eI) => {
    eI.d(LI, {
      c: () => uI
    });
    var AI = eI(26),
      XI = eI(29),
      aI = eI(1565),
      KI = eI(1615);
    const SI = 3e4,
      fI = 1e3;

    function GI() {
      return "visible" === document.visibilityState && "inGame" === AI.e.get("gameState") && (0, aI.A)()
    }

    function uI(II, LI) {
      (0, KI.u)() || function(II, LI, eI) {
        let AI = 0;
        const XI = setInterval((() => {
          LI() && (AI += fI, AI >= II && (clearInterval(XI), eI()))
        }), fI)
      }(SI, GI, (() => {
        LI().then((() => {
          II(`saved for the player after ${SI/1e3} s of play`), (0, KI.D)(), XI.i.zy("chat", {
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
  7454: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      installRenderDebug: () => YL,
      renderDebugPlayable: () => RL,
      startRenderDebug: () => rL,
      waitForDraw: () => qL
    });
    var AI = eI(2416),
      XI = eI(7462),
      aI = eI(1615);
    const KI = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function SI(II) {
      return 7 & II
    }

    function fI(II) {
      return II >>> 11 & 1
    }

    function GI(II) {
      return [1 + (II >>> 18 & 63), 1 + (II >>> 24 & 63)]
    }
    const uI = 9 / 16,
      yI = 7 / 16,
      TI = 9 / 16;

    function HI(II, LI) {
      const [eI, , AI] = II, XI = SI(AI), aI = function(II, LI, eI) {
        return LI + (1 === (22 >>> II & 1) ? 4 - eI : eI) & 3
      }(XI, fI(AI), LI), KI = XI >>> 1, [HI, vI] = GI(eI), cI = 1 === aI || 2 === aI ? HI : 0, JI = aI >= 2 ? vI : 0, BI = [63 & eI, eI >>> 6 & 63, eI >>> 12 & 63], hI = [...BI];
      return hI[2 === KI ? 0 : 2] += cI, hI[1 === KI ? 0 : 1] += JI, hI[1] += function(II, LI, eI) {
          if (II >>> 21 & 1) return 0;
          const AI = LI >>> 1 !== 1;
          return (AI ? eI >= 2 : 2 === LI) ? -(II >>> 12 & 15) / 16 : AI ? (II >>> 24 & 15) / 16 : 0
        }(AI, XI, aI),
        function(II, LI, eI, AI) {
          if (0 === (II >>> 21 & 1)) return;
          const XI = II >>> 25 & 15;
          if (0 !== XI) {
            const aI = 3 === (II >>> 22 & 3),
              KI = aI ? (3 + 2 * (3 & XI)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & XI],
              SI = aI ? (5 + 2 * (XI >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][XI >>> 2],
              fI = (II >>> 22 & 1 ? LI >>> 1 === 2 : 1 === (II >>> 24 & 1)) ? 0 : 2;
            AI[fI] = eI[fI] + (AI[fI] > eI[fI] ? SI : KI)
          }
          if (II >>> 22 & 1) AI[LI >>> 1] += 0 === (1 & LI) ? uI : -uI;
          else if (II >>> 23 & 1) {
            const LI = II >>> 24 & 1 ? 2 : 0;
            AI[LI] = eI[LI] + (AI[LI] > eI[LI] ? TI : yI)
          }
        }(AI, XI, BI, hI), hI
    }

    function vI(II) {
      const LI = Math.max(...GI(II[0]));
      return 1 === LI ? "1" : LI <= 4 ? "2-4" : LI <= 16 ? "5-16" : "17-64"
    }
    const cI = 16;

    function JI(II) {
      let LI = 2166136261;
      for (let eI = 0; eI < II.length; eI++) LI = Math.imul(LI ^ II[eI], 16777619);
      return LI >>> 0
    }

    function BI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const AI = Math.max(0, LI - eI),
        XI = Math.min(II.length, LI + eI),
        aI = [];
      for (let KI = AI; KI < XI; KI++) {
        const eI = II[KI].toString(16).padStart(2, "0");
        aI.push(KI === LI ? `[${eI}]` : eI)
      }
      return aI.join(" ")
    }
    var hI = eI(7465);
    class pI {
      constructor(II, LI) {
        this.print = II, this.now = LI, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.my = [], this.dropped = 0
      }
      line(II) {
        const LI = this.now();
        if (LI - this.second >= 1e3 && (this.second = LI, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(II);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${II} (the last line here: the rest go to bloxdDebug.save())` : II)
      }
      keep(II) {
        this.sections++, this.store(II)
      }
      store(II) {
        this.my.push(`${new Date(Date.now()).toISOString()} ${II}`), this.my.length > 2e4 && (this.my.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.my].join("\n")
      }
    }
    let zI = null;

    function dI() {
      if (null === zI) {
        const II = new pI((II => {
          (0, aI.l)("render", II)
        }), (() => performance.now()));
        (0, aI.j)("render", (() => II.dump())), zI = II
      }
      return zI
    }

    function CI(II) {
      dI().line(II)
    }

    function wI(II) {
      dI().keep(II)
    }

    function mI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return II.length <= LI ? II : `${II.slice(0,LI)}... (${II.length-LI} more characters)`
    }

    function UI(II, LI, eI, AI, XI, aI) {
      const KI = hI.Q.pendingCheck;
      if (null === KI) return;
      const SI = "undefined" !== typeof WebGL2RenderingContext && II instanceof WebGL2RenderingContext,
        fI = {
          gl: II,
          program: eI,
          call: AI,
          cT: XI,
          instances: aI,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (KI.draws.push(fI), SI) try {
        const AI = function(II) {
          const LI = [],
            eI = new Map,
            AI = Math.min(16, II.getParameter(hI.l.MAX_VERTEX_ATTRIBS));
          for (let XI = 0; XI < AI; XI++) {
            if (!II.getVertexAttrib(XI, hI.l.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const AI = II.getVertexAttrib(XI, hI.l.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              aI = II.getVertexAttribOffset(XI, hI.l.VERTEX_ATTRIB_ARRAY_POINTER),
              KI = II.getVertexAttrib(XI, hI.l.VERTEX_ATTRIB_ARRAY_STRIDE),
              SI = II.getVertexAttrib(XI, hI.l.VERTEX_ATTRIB_ARRAY_SIZE),
              fI = II.getVertexAttrib(XI, hI.l.VERTEX_ATTRIB_ARRAY_TYPE),
              GI = "VERTEX_ATTRIB_ARRAY_INTEGER" in II && II.getVertexAttrib(XI, hI.l.VERTEX_ATTRIB_ARRAY_INTEGER),
              uI = "VERTEX_ATTRIB_ARRAY_DIVISOR" in II ? II.getVertexAttrib(XI, hI.l.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            eI.set(XI, {
              buffer: AI,
              offset: aI,
              stride: KI
            }), LI.push(`@${XI} buf#${(0,hI.S)(AI)} +${aI} stride ${KI} ${SI}x0x${fI.toString(16)}${GI?" int":""} div ${uI}`)
          }
          return {
            lines: LI,
            byLocation: eI
          }
        }(II);
        if (fI.attributes = AI.lines, "inst" === eI.terrain) {
          const {
            group: XI,
            chunk: SI
          } = function(II, LI, eI) {
            const AI = LI.get(hI.b),
              XI = II.getVertexAttrib(hI.b, hI.l.CURRENT_VERTEX_ATTRIB),
              aI = AI ? `+${AI.offset}` : XI ? Array.from(XI).slice(0, 3).join(",") : "?";
            let KI = eI.groups.get(aI);
            return void 0 === KI && (KI = eI.groups.size, eI.groups.set(aI, KI)), {
              group: KI,
              chunk: aI
            }
          }(II, AI.byLocation, KI);
          fI.group = XI, fI.chunk = SI;
          for (const II of [hI.H, hI.p]) {
            var GI;
            const LI = null === (GI = AI.byLocation.get(II)) || void 0 === GI ? void 0 : GI.buffer;
            LI && fI.pages.push({
              kind: "buf",
              buffer: LI
            })
          }! function(II, LI, eI, AI, XI, aI, KI) {
            const SI = AI.get(hI.H),
              fI = KI.parts.get(aI);
            if (void 0 === fI && KI.parts.size >= hI.r) return;
            const GI = Math.min(XI, hI.C, hI.u - (null !== fI && void 0 !== fI ? fI : 0));
            if (null === SI || void 0 === SI || !SI.buffer || GI <= 0) return;
            const uI = sI(II, LI, eI);
            if (!uI) return;
            const yI = SI.stride || 12,
              TI = DI(II, SI.buffer, SI.offset, (GI - 1) * yI + 12),
              HI = new DataView(TI.buffer),
              vI = function(II, LI) {
                const eI = function(II) {
                    const LI = NI.get(II);
                    if (void 0 !== LI && (null === LI || II.isProgram(LI))) return LI;
                    hI.Q.inProbe = !0;
                    let eI = null;
                    try {
                      eI = WI(II, OI, MI, "fed", "the record feed")
                    } finally {
                      hI.Q.inProbe = !1
                    }
                    return NI.set(II, eI), eI
                  }(II),
                  AI = eI ? nI(II, eI, LI, (() => {
                    II.drawArraysInstanced(hI.l.POINTS, 0, 1, LI)
                  }), "decode probe input (the record feed)") : null;
                return AI ? new Uint32Array(AI.buffer) : null
              }(II, GI);
            vI || KI.fed.failed++;
            const cI = nI(II, uI, 4 * GI, (() => {
              II.drawArraysInstanced(hI.l.POINTS, 0, 4, GI)
            }));
            if (!cI) return;
            KI.parts.set(aI, (null !== fI && void 0 !== fI ? fI : 0) + GI);
            for (let JI = 0; JI < GI; JI++) {
              const II = JI * yI,
                LI = [HI.getUint32(II, !0), HI.getUint32(II + 4, !0), HI.getUint32(II + 8, !0)],
                eI = vI ? [vI[3 * JI], vI[3 * JI + 1], vI[3 * JI + 2]] : LI;
              vI && (KI.fed.records++, eI.some(((II, eI) => II !== LI[eI])) && (KI.fed.differing++, KI.fed.first.length < 8 && KI.fed.first.push(`part ${aI} instance ${JI}: fed ${eI.map(VI).join(" ")} buffer ${LI.map(VI).join(" ")}`)));
              for (let AI = 0; AI < 4; AI++) {
                const II = 3 * (4 * JI + AI);
                KI.vertices.push({
                  record: eI,
                  slot: AI,
                  group: aI,
                  gpu: [cI[II], cI[II + 1], cI[II + 2]]
                })
              }
            }
          }(II, LI, eI, AI.byLocation, aI, XI, KI)
        } else {
          const AI = ZI(II, LI, 16),
            aI = ZI(II, LI, 8);
          for (const II of [AI, aI]) II && fI.pages.push({
            kind: "tex",
            texture: II
          });
          AI && function(II, LI, eI, AI, XI, aI) {
            if (aI.parts.size >= hI.r) return;
            const KI = sI(II, LI, eI);
            if (!KI) return;
            let SI = 6 * hI.u;
            const fI = [];
            for (const [HI, vI] of XI) {
              const II = Math.min(vI, SI, Math.max(6, 6 * Math.floor(hI.u / XI.length)));
              II > 0 && (fI.push([HI, II]), SI -= II)
            }
            const GI = fI.reduce(((II, LI) => {
                let [, eI] = LI;
                return II + eI
              }), 0),
              uI = nI(II, KI, GI, (() => {
                for (const [LI, eI] of fI) II.drawArrays(hI.l.POINTS, LI, eI)
              }));
            if (!uI) return;
            let yI = 0;
            for (const [HI, vI] of fI) {
              const LI = Math.floor(HI / 6),
                eI = Math.floor((HI + vI - 1) / 6) - LI + 1,
                XI = jI(II, AI, hI.h, LI, eI);
              for (let II = HI; II < HI + vI; II++, yI++) {
                var TI;
                const eI = 4 * (Math.floor(II / 6) - LI),
                  AI = [XI[eI], XI[eI + 1], XI[eI + 2]];
                aI.parts.set(XI[eI + 3], (null !== (TI = aI.parts.get(XI[eI + 3])) && void 0 !== TI ? TI : 0) + (II % 6 === 0 ? 1 : 0)), aI.vertices.push({
                  record: AI,
                  slot: hI.e[II % 6],
                  group: XI[eI + 3],
                  gpu: [uI[3 * yI], uI[3 * yI + 1], uI[3 * yI + 2]]
                })
              }
            }
          }(II, LI, eI, AI, XI, KI)
        }
      } catch (uI) {
        CI(`decode probe failed on program ${(0,hI._)(eI)}: ${String(uI)}`)
      }
    }

    function sI(II, LI, eI) {
      if (void 0 !== eI.probe) return eI.probe && FI(II, LI, eI.probe), eI.probe;
      eI.probe = null, hI.Q.inProbe = !0;
      try {
        eI.probe = function(II, LI) {
          return WI(II, (0, hI.W)(LI.vertex), LI.fragment, hI.y, `program ${(0,hI._)(LI)}'s twin`)
        }(II, eI)
      } finally {
        hI.Q.inProbe = !1
      }
      return eI.probe && FI(II, LI, eI.probe), eI.probe
    }

    function WI(II, LI, eI, AI, XI) {
      const aI = [II.createShader(hI.l.VERTEX_SHADER), II.createShader(hI.l.FRAGMENT_SHADER)],
        KI = II.createProgram();
      if (!KI || !aI[0] || !aI[1]) return null;
      II.shaderSource(aI[0], LI), II.shaderSource(aI[1], eI);
      for (const fI of aI) II.compileShader(fI), II.attachShader(KI, fI);
      II.transformFeedbackVaryings(KI, [AI], hI.l.INTERLEAVED_ATTRIBS), II.linkProgram(KI);
      for (const fI of aI) II.deleteShader(fI);
      var SI;
      return II.getProgramParameter(KI, hI.l.LINK_STATUS) ? KI : (CI(`decode probe: ${XI} failed to link: ${mI(null!==(SI=II.getProgramInfoLog(KI))&&void 0!==SI?SI:"",300)}`), II.deleteProgram(KI), null)
    }

    function FI(II, LI, eI) {
      const AI = II.getProgramParameter(LI, hI.l.ACTIVE_UNIFORM_BLOCKS);
      for (let SI = 0; SI < AI; SI++) {
        const AI = II.getActiveUniformBlockName(LI, SI),
          XI = null === AI ? hI.l.INVALID_INDEX : II.getUniformBlockIndex(eI, AI);
        XI !== hI.l.INVALID_INDEX && II.uniformBlockBinding(eI, XI, II.getActiveUniformBlockParameter(LI, SI, hI.l.UNIFORM_BLOCK_BINDING))
      }
      const XI = II.getParameter(hI.l.CURRENT_PROGRAM);
      II.useProgram(eI);
      const aI = II.getProgramParameter(LI, hI.l.ACTIVE_UNIFORMS),
        KI = II.getActiveUniforms(LI, [...Array(aI).keys()], hI.l.UNIFORM_BLOCK_INDEX);
      for (let SI = 0; SI < aI; SI++) {
        const AI = II.getActiveUniform(LI, SI);
        if (!AI || -1 !== KI[SI]) continue;
        const XI = AI.name.replace(/\[0\]$/, "");
        for (let aI = 0; aI < AI.size; aI++) {
          const KI = AI.size > 1 ? `${XI}[${aI}]` : AI.name,
            SI = II.getUniformLocation(LI, KI),
            fI = II.getUniformLocation(eI, KI);
          SI && fI && lI(II, fI, AI.type, II.getUniform(LI, SI))
        }
      }
      II.useProgram(XI)
    }

    function lI(II, LI, eI, AI) {
      const XI = ArrayBuffer.isView(AI) ? Array.from(AI) : [Number(AI)];
      switch (eI) {
        case hI.l.FLOAT:
          return void II.uniform1f(LI, XI[0]);
        case hI.l.FLOAT_VEC2:
          return void II.uniform2fv(LI, XI);
        case hI.l.FLOAT_VEC3:
          return void II.uniform3fv(LI, XI);
        case hI.l.FLOAT_VEC4:
          return void II.uniform4fv(LI, XI);
        case hI.l.FLOAT_MAT3:
          return void II.uniformMatrix3fv(LI, !1, XI);
        case hI.l.FLOAT_MAT4:
          return void II.uniformMatrix4fv(LI, !1, XI);
        case hI.l.UNSIGNED_INT:
          return void II.uniform1ui(LI, XI[0]);
        case hI.l.UNSIGNED_INT_VEC2:
          return void II.uniform2uiv(LI, XI);
        case hI.l.UNSIGNED_INT_VEC3:
          return void II.uniform3uiv(LI, XI);
        case hI.l.UNSIGNED_INT_VEC4:
          return void II.uniform4uiv(LI, XI);
        case hI.l.INT_VEC2:
          return void II.uniform2iv(LI, XI);
        case hI.l.INT_VEC3:
          return void II.uniform3iv(LI, XI);
        case hI.l.INT_VEC4:
          return void II.uniform4iv(LI, XI);
        default:
          II.uniform1i(LI, XI[0])
      }
    }

    function nI(II, LI, eI, AI) {
      let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const aI = II.getParameter(hI.l.CURRENT_PROGRAM),
        KI = II.getParameter(hI.l.TRANSFORM_FEEDBACK_BINDING),
        SI = II.getParameter(hI.l.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        fI = II.getParameter(hI.l.COPY_READ_BUFFER_BINDING),
        GI = II.isEnabled(hI.l.RASTERIZER_DISCARD),
        uI = II.createTransformFeedback(),
        yI = II.createBuffer();
      hI.Q.inProbe = !0;
      try {
        const aI = II.getError();
        aI !== hI.l.NO_ERROR && CI(`GL error 0x${aI.toString(16)} pending before the decode probe (the renderer's)`), II.useProgram(LI), II.bindTransformFeedback(hI.l.TRANSFORM_FEEDBACK, uI), II.bindBuffer(hI.l.TRANSFORM_FEEDBACK_BUFFER, yI), II.bufferData(hI.l.TRANSFORM_FEEDBACK_BUFFER, 12 * eI, hI.l.STREAM_READ), II.bindBufferBase(hI.l.TRANSFORM_FEEDBACK_BUFFER, 0, yI), II.enable(hI.l.RASTERIZER_DISCARD), II.beginTransformFeedback(hI.l.POINTS), AI(), II.endTransformFeedback(), II.bindBufferBase(hI.l.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const KI = II.getError();
        if (KI !== hI.l.NO_ERROR) return CI(`${XI}: GL error 0x${KI.toString(16)} on the feedback draw`), null;
        const SI = new Float32Array(3 * eI);
        return II.bindBuffer(hI.l.COPY_READ_BUFFER, yI), II.getBufferSubData(hI.l.COPY_READ_BUFFER, 0, SI), SI
      } finally {
        GI || II.disable(hI.l.RASTERIZER_DISCARD), II.bindTransformFeedback(hI.l.TRANSFORM_FEEDBACK, KI), II.bindBuffer(hI.l.TRANSFORM_FEEDBACK_BUFFER, SI), II.bindBuffer(hI.l.COPY_READ_BUFFER, fI), II.deleteTransformFeedback(uI), II.deleteBuffer(yI), II.useProgram(aI), hI.Q.inProbe = !1
      }
    }

    function DI(II, LI, eI, AI) {
      const XI = II.getParameter(hI.l.COPY_READ_BUFFER_BINDING),
        aI = new Uint8Array(AI);
      return II.bindBuffer(hI.l.COPY_READ_BUFFER, LI), II.getBufferSubData(hI.l.COPY_READ_BUFFER, eI, aI), II.bindBuffer(hI.l.COPY_READ_BUFFER, XI), aI
    }
    const OI = `#version 300 es\nlayout(location = ${hI.H}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      MI = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      NI = new WeakMap;

    function ZI(II, LI, eI) {
      const AI = II.getProgramParameter(LI, hI.l.ACTIVE_UNIFORMS),
        XI = II.getParameter(hI.l.ACTIVE_TEXTURE);
      try {
        for (let XI = 0; XI < AI; XI++) {
          const AI = II.getActiveUniform(LI, XI);
          if ((null === AI || void 0 === AI ? void 0 : AI.type) !== hI.l.UNSIGNED_INT_SAMPLER_2D) continue;
          const aI = II.getUniformLocation(LI, AI.name),
            KI = aI ? II.getUniform(LI, aI) : -1;
          if (KI < 0) continue;
          II.activeTexture(hI.l.TEXTURE0 + KI);
          const SI = II.getParameter(hI.l.TEXTURE_BINDING_2D);
          if (SI && hI.N.get(SI) === eI) return SI
        }
        return null
      } finally {
        II.activeTexture(XI)
      }
    }

    function jI(II, LI, eI, AI, XI) {
      const aI = new Uint32Array(4 * XI),
        KI = II.getParameter(hI.l.READ_FRAMEBUFFER_BINDING),
        SI = II.createFramebuffer();
      II.bindFramebuffer(hI.l.READ_FRAMEBUFFER, SI), II.framebufferTexture2D(hI.l.READ_FRAMEBUFFER, hI.l.COLOR_ATTACHMENT0, hI.l.TEXTURE_2D, LI, 0);
      try {
        let LI = 0;
        for (; LI < XI;) {
          const KI = AI + LI,
            SI = KI % eI,
            fI = Math.min(XI - LI, eI - SI);
          II.readPixels(SI, Math.floor(KI / eI), fI, 1, hI.l.RGBA_INTEGER, hI.l.UNSIGNED_INT, aI.subarray(4 * LI, 4 * (LI + fI))), LI += fI
        }
      } finally {
        II.bindFramebuffer(hI.l.READ_FRAMEBUFFER, KI), II.deleteFramebuffer(SI)
      }
      return aI
    }

    function QI(II, LI, eI) {
      let AI = 0,
        XI = 0;
      for (let fI = 0; fI < LI.bytes.length; fI += hI.o) {
        AI++;
        const II = Math.min(fI + hI.o, LI.bytes.length);
        JI(LI.bytes.subarray(fI, II)) !== JI(eI.subarray(fI, II)) && XI++
      }
      const aI = `${II} ${LI.bytes.length} B cpu ${JI(LI.bytes).toString(16)} gpu ${JI(eI).toString(16)}, ${XI}/${AI} blocks differ${LI.missed?`, ${LI.missed} GPU-side writes uncopied`:""}`;
      if (0 === XI) return aI;
      const {
        count: KI,
        offsets: SI
      } = function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const AI = Math.min(II.length, LI.length);
        let XI = Math.abs(II.length - LI.length);
        const aI = [];
        for (let KI = 0; KI < AI; KI++) II[KI] !== LI[KI] && (XI++, aI.length < eI && aI.push(KI));
        return {
          count: XI,
          offsets: aI
        }
      }(LI.bytes, eI);
      return wI([`${aI}: ${KI} bytes differ`, ...SI.map((II => `  +${II}: cpu ${BI(LI.bytes,II)} | gpu ${BI(eI,II)}`))].join("\n")), `${aI}: ${KI} bytes differ, first at ${SI.join(", ")} (context in the saved file)`
    }

    function iI(II) {
      if (0 === II.vertices.length) return void CI(`decode probe (${II.reason}): no terrain draw probed (${II.draws.length} seen)`);
      const LI = function(II) {
          const LI = new Map;
          for (const AI of II) {
            const II = LI.get(AI.group);
            II ? II.push(AI) : LI.set(AI.group, [AI])
          }
          const eI = {
            vertices: II.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [AI, XI] of LI) {
            const II = new Map,
              LI = XI.map((LI => {
                const eI = HI(LI.record, LI.slot),
                  AI = [LI.gpu[0] - eI[0], LI.gpu[1] - eI[1], LI.gpu[2] - eI[2]],
                  XI = AI.map((II => Math.round(64 * II))).join(","),
                  aI = II.get(XI);
                return aI ? aI.count++ : II.set(XI, {
                  count: 1,
                  offset: AI
                }), eI
              }));
            let aI = [0, 0, 0],
              KI = 0;
            for (const eI of II.values()) eI.count > KI && (KI = eI.count, aI = eI.offset);
            eI.translations.set(AI, aI), XI.forEach(((II, AI) => {
              var XI;
              const KI = [LI[AI][0] + aI[0], LI[AI][1] + aI[1], LI[AI][2] + aI[2]];
              if (KI.every(((LI, eI) => {
                  return AI = II.gpu[eI], XI = LI, Math.abs(AI - XI) <= Math.max(.001, 1e-6 * Math.abs(XI));
                  var AI, XI
                }))) return;
              eI.mismatches++, eI.byDirection[SI(II.record[2])]++, eI.byDiagonal[fI(II.record[2])]++;
              const GI = vI(II.record);
              eI.byBand[GI] = (null !== (XI = eI.byBand[GI]) && void 0 !== XI ? XI : 0) + 1, eI.first.length < cI && eI.first.push({
                ...II,
                expected: KI
              })
            }))
          }
          return eI
        }(II.vertices),
        eI = LI.byDirection.map(((II, LI) => II ? `${KI[LI]} ${II}` : "")).filter(Boolean).join(" "),
        AI = Object.entries(LI.byBand).map((II => {
          let [LI, eI] = II;
          return `${LI}: ${eI}`
        })).join(" ");
      if (CI(`decode probe (${II.reason}): ${LI.mismatches}/${LI.vertices} vertices differ from the CPU decode over ${II.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (LI.mismatches ? ` by direction [${eI}] diagonal [0: ${LI.byDiagonal[0]} 1: ${LI.byDiagonal[1]}] extent [${AI}]` : "")), II.fed.records > 0 || II.fed.failed > 0) {
        CI(`decode probe input: ${II.fed.differing}/${II.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (II.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (II.fed.failed ? `; the feed failed on ${II.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const LI of II.fed.first) CI(`  ${LI}`)
      }
      for (const XI of LI.first) {
        const [II, LI, eI] = XI.record;
        CI(`  mismatch part ${XI.group} r0 ${II.toString(16)} r1 ${LI.toString(16)} r2 ${eI.toString(16)} slot ${XI.slot} (${KI[SI(eI)]}): expected ${XI.expected.map(EI).join(",")} gpu ${XI.gpu.map(EI).join(",")}`)
      }
      wI(`decode probe translations: ${[...LI.translations].map((II=>{let[LI,eI]=II;return`${LI}: ${eI.map(EI).join(",")}`})).join("; ")}`)
    }

    function VI(II) {
      return II.toString(16)
    }

    function EI(II) {
      return Number.isInteger(II) ? String(II) : II.toFixed(3)
    }

    function xI(II) {
      return null !== hI.Q.pendingCheck ? Promise.resolve() : new Promise((LI => {
        let eI = !1;
        const AI = {
          reason: II,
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
        hI.Q.pendingCheck = AI;
        const XI = () => {
            hI.Q.pendingCheck = null;
            try {
              ! function(II) {
                CI(`draw ranges (${II.reason}): ${II.terrainDraws} terrain draws in the frame, the first ${II.draws.length} here`);
                for (const LI of II.draws) {
                  const II = LI.cT.slice(0, 8).map((II => {
                      let [LI, eI] = II;
                      return `${LI}+${eI}`
                    })).join(" "),
                    eI = LI.cT.length > 8 ? ` (+${LI.cT.length-8} ranges)` : "";
                  CI(`  ${(0,hI._)(LI.program)} ${LI.program.terrain} ${LI.call} ${II}${eI} x${LI.instances}${LI.group>=0?` part ${LI.group} chunk ${LI.chunk}`:""} | ${LI.attributes.join(" | ")}`)
                }
              }(AI), iI(AI);
              AI.draws.some((II => "undefined" !== typeof WebGL2RenderingContext && II.gl instanceof WebGL2RenderingContext)) || 0 === AI.draws.length ? function(II) {
                const LI = [],
                  eI = new Map;
                for (const AI of II)
                  if ("undefined" !== typeof WebGL2RenderingContext && AI.gl instanceof WebGL2RenderingContext)
                    for (const II of AI.pages) eI.set("buf" === II.kind ? II.buffer : II.texture, {
                      page: II,
                      gl: AI.gl
                    });
                for (const [AI, {
                    page: XI,
                    gl: aI
                  }] of eI) {
                  const II = hI.cb.get(AI);
                  if (!II) {
                    LI.push(`${XI.kind}#${(0,hI.S)(AI)}: no CPU copy (${hI.Q.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === XI.kind) {
                    LI.push(QI(`buf#${II.id}`, II, DI(aI, XI.buffer, 0, II.bytes.length)));
                    continue
                  }
                  const eI = jI(aI, XI.texture, II.width, 0, II.width * II.height),
                    KI = 16 === II.texelBytes ? new Uint8Array(eI.buffer) : new Uint8Array(new Uint16Array(eI).buffer);
                  LI.push(QI(`tex#${II.id} (${16===II.texelBytes?"records":"light"})`, II, KI))
                }
                for (const AI of LI) CI(`page readback ${AI}`)
              }(AI.draws) : CI("page readback: none on WebGL1 (no buffer readback)")
            } catch (II) {
              CI(`check failed: ${String(II)}`)
            }
            LI()
          },
          aI = () => {
            if (AI.draws.length > 0 && !eI) return eI = !0, void setTimeout(XI, 0);
            eI || requestAnimationFrame(aI)
          };
        requestAnimationFrame(aI), setTimeout((() => {
          eI || (eI = !0, XI())
        }), 5e3)
      }))
    }
    var YI = eI(7472);
    let rI = !1;
    const RI = new WeakMap,
      qI = new WeakMap,
      tI = new WeakMap,
      gI = {
        gl: 0,
        lost: 0
      };
    let PI = {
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
      bI = {
        buffer: 0,
        texture: 0
      },
      kI = 0;

    function oI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (II instanceof ArrayBuffer) return new Uint8Array(II, LI, eI || void 0);
      if (!ArrayBuffer.isView(II)) return null;
      const AI = "BYTES_PER_ELEMENT" in II ? II.BYTES_PER_ELEMENT : 1,
        XI = II.byteOffset + LI * AI,
        aI = eI ? eI * AI : II.byteLength - LI * AI;
      return new Uint8Array(II.buffer, XI, Math.max(0, aI))
    }

    function IL(II, LI) {
      const eI = function(II) {
        switch (II) {
          case hI.l.ARRAY_BUFFER:
            return hI.l.ARRAY_BUFFER_BINDING;
          case hI.l.ELEMENT_ARRAY_BUFFER:
            return hI.l.ELEMENT_ARRAY_BUFFER_BINDING;
          case hI.l.COPY_READ_BUFFER:
            return hI.l.COPY_READ_BUFFER_BINDING;
          case hI.l.COPY_WRITE_BUFFER:
            return hI.l.COPY_WRITE_BUFFER_BINDING;
          case hI.l.UNIFORM_BUFFER:
            return hI.l.UNIFORM_BUFFER_BINDING;
          case hI.l.PIXEL_UNPACK_BUFFER:
            return hI.l.PIXEL_UNPACK_BUFFER_BINDING;
          case hI.l.TRANSFORM_FEEDBACK_BUFFER:
            return hI.l.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(LI);
      return eI ? II.getParameter(eI) : null
    }

    function LL(II) {
      const LI = hI.cb.get(II);
      LI && (hI.Q.shadowBytes -= LI.bytes.length, hI.cb.delete(II))
    }

    function eL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      LL(II), hI.Q.shadowBytes + LI > hI.L ? hI.Q.uncopied++ : (hI.Q.shadowBytes += LI, hI.cb.set(II, {
        id: (0, hI.S)(II),
        bytes: new Uint8Array(LI),
        width: eI,
        height: AI,
        texelBytes: XI,
        missed: 0
      }))
    }

    function AL(II, LI) {
      for (const eI of ["deleteBuffer", "deleteTexture"])(0, YI.p)(II, eI, (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        return eI[0] && LL(eI[0]), (0, YI.m)(II, this, eI)
      }));
      (0, YI.p)(II, "shaderSource", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        return eI[0] && "string" === typeof eI[1] && RI.set(eI[0], eI[1]), (0, YI.m)(II, this, eI)
      })), (0, YI.p)(II, "attachShader", (II => function() {
        for (var LI, eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        const aI = AI[0],
          KI = null !== (LI = qI.get(aI)) && void 0 !== LI ? LI : [];
        return KI.push(AI[1]), qI.set(aI, KI), (0, YI.m)(II, this, AI)
      })), (0, YI.p)(II, "linkProgram", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        const XI = (0, YI.m)(II, this, eI);
        return hI.Q.inProbe || function(II, LI) {
          var eI, AI, XI;
          "undefined" !== typeof HTMLCanvasElement && II.canvas instanceof HTMLCanvasElement && function(II) {
            if (GL.has(II)) return;
            GL.add(II);
            for (const LI of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) II.addEventListener(LI, (II => {
              gI.lost < YI.e && (gI.lost++, CI(`${LI}${"statusMessage"in II?`: ${String(II.statusMessage)}`:""}`))
            }))
          }(II.canvas);
          hI.Q.context ??= II;
          const aI = null !== (eI = qI.get(LI)) && void 0 !== eI ? eI : [];
          let KI = "",
            SI = "";
          for (const uI of aI) {
            var fI;
            const II = null !== (fI = RI.get(uI)) && void 0 !== fI ? fI : "";
            /\bgl_Position\b/.test(II) ? KI = II : SI = II
          }
          const GI = {
            id: (0, hI.S)(LI),
            name: null !== (AI = null === (XI = hI.G.exec(KI)) || void 0 === XI ? void 0 : XI[1]) && void 0 !== AI ? AI : null,
            gl: II,
            vertex: KI,
            fragment: SI,
            terrain: aL(KI),
            checked: !1,
            firstDraw: !1
          };
          if (tI.set(LI, GI), hI.V.push([LI, GI]), null !== GI.terrain) {
            const LI = aI.map((LI => {
              var eI;
              return null !== (eI = II.getShaderInfoLog(LI)) && void 0 !== eI ? eI : ""
            })).filter((II => "" !== II.trim()));
            LI.length > 0 && wI(`program ${(0,hI._)(GI)} (${GI.terrain}) shader logs:\n${mI(LI.join("\n"))}`)
          }
        }(this, eI[0]), XI
      })), (0, YI.p)(II, "bufferData", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        const XI = (0, YI.m)(II, this, eI);
        if (!hI.Q.inProbe) {
          const II = IL(this, eI[0]);
          if (II) {
            var aI, KI, SI;
            const LI = "number" === typeof eI[1] ? null : oI(eI[1], null !== (aI = eI[3]) && void 0 !== aI ? aI : 0, null !== (KI = eI[4]) && void 0 !== KI ? KI : 0);
            var fI;
            if (eL(II, "number" === typeof eI[1] ? eI[1] : null !== (SI = null === LI || void 0 === LI ? void 0 : LI.length) && void 0 !== SI ? SI : 0), LI) null === (fI = hI.cb.get(II)) || void 0 === fI || fI.bytes.set(LI)
          }
        }
        return XI
      })), (0, YI.p)(II, "bufferSubData", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        const XI = (0, YI.m)(II, this, eI);
        if (!hI.Q.inProbe) {
          var aI, KI;
          const II = IL(this, eI[0]),
            LI = II ? hI.cb.get(II) : void 0,
            AI = oI(eI[2], null !== (aI = eI[3]) && void 0 !== aI ? aI : 0, null !== (KI = eI[4]) && void 0 !== KI ? KI : 0);
          if (LI && AI) {
            const II = eI[1];
            LI.bytes.set(AI.subarray(0, Math.max(0, LI.bytes.length - II)), II), XL("buffer", LI, II, AI.length)
          }
        }
        return XI
      })), LI && ((0, YI.p)(II, "copyBufferSubData", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        const XI = (0, YI.m)(II, this, eI);
        if (!hI.Q.inProbe) {
          const [II, LI, AI, XI, aI] = eI, KI = IL(this, II), SI = IL(this, LI), fI = KI ? hI.cb.get(KI) : void 0, GI = SI ? hI.cb.get(SI) : void 0;
          GI && (fI ? GI.bytes.set(fI.bytes.slice(AI, AI + aI), XI) : GI.missed++)
        }
        return XI
      })), (0, YI.p)(II, "texStorage2D", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        const XI = (0, YI.m)(II, this, eI),
          [, , aI, KI, SI] = eI;
        if (!hI.Q.inProbe && (aI === hI.l.RGBA32UI || aI === hI.l.RGBA16UI)) {
          const II = this.getParameter(hI.l.TEXTURE_BINDING_2D),
            LI = aI === hI.l.RGBA32UI ? 16 : 8;
          II && (hI.N.set(II, LI), eL(II, KI * SI * LI, KI, SI, LI))
        }
        return XI
      })), (0, YI.p)(II, "texSubImage2D", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        const XI = (0, YI.m)(II, this, eI);
        return !hI.Q.inProbe && eI.length >= 9 && eI[0] === hI.l.TEXTURE_2D && 0 === eI[1] && function(II, LI) {
          var eI;
          const AI = II.getParameter(hI.l.TEXTURE_BINDING_2D),
            XI = AI ? hI.cb.get(AI) : void 0;
          if (!XI) return;
          const [, , aI, KI, SI, fI] = LI;
          let GI = oI(LI[8], null !== (eI = LI[9]) && void 0 !== eI ? eI : 0);
          if (null === GI && "number" === typeof LI[8]) {
            const eI = IL(II, hI.l.PIXEL_UNPACK_BUFFER),
              AI = eI ? hI.cb.get(eI) : void 0;
            GI = AI ? AI.bytes.subarray(LI[8]) : null
          }
          if (null === GI) return void XI.missed++;
          const uI = II.getParameter(hI.l.UNPACK_ROW_LENGTH) || SI,
            yI = II.getParameter(hI.l.UNPACK_SKIP_ROWS),
            TI = II.getParameter(hI.l.UNPACK_SKIP_PIXELS),
            HI = XI.texelBytes;
          for (let vI = 0; vI < fI; vI++) {
            const II = ((yI + vI) * uI + TI) * HI,
              LI = ((KI + vI) * XI.width + aI) * HI;
            XI.bytes.set(GI.subarray(II, II + SI * HI), LI)
          }
          XL("texture", XI, (KI * XI.width + aI) * HI, SI * fI * HI)
        }(this, eI), XI
      })), (0, YI.p)(II, "copyTexSubImage2D", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        const XI = eI[0] === hI.l.TEXTURE_2D ? this.getParameter(hI.l.TEXTURE_BINDING_2D) : null,
          aI = XI ? hI.cb.get(XI) : void 0;
        return aI && aI.missed++, (0, YI.m)(II, this, eI)
      })));
      for (const eI of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, YI.p)(II, eI, (II => function() {
        for (var LI = arguments.length, AI = new Array(LI), XI = 0; XI < LI; XI++) AI[XI] = arguments[XI];
        const aI = (0, YI.m)(II, this, AI);
        return hI.Q.inProbe || SL(this, eI, AI), aI
      }));
      (0, YI.p)(II, "getExtension", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        const XI = (0, YI.m)(II, this, eI);
        return XI && "object" === typeof XI && function(II, LI, eI) {
          const AI = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(LI in AI) || eI.bloxdRenderDebug) return;
          eI.bloxdRenderDebug = !0;
          for (const XI of AI[LI]) {
            const LI = eI[XI];
            "function" === typeof LI && (eI[XI] = function() {
              for (var AI = arguments.length, aI = new Array(AI), KI = 0; KI < AI; KI++) aI[KI] = arguments[KI];
              const SI = (0, YI.m)(LI, eI, aI);
              return hI.Q.inProbe || SL(II, XI, aI), SI
            })
          }
        }(this, eI[0], XI), XI
      }))
    }

    function XL(II, LI, eI, AI) {
      bI[II] += AI, kI < 32 && LI.bytes.length >= 1 << 20 && (kI++, wI(`upload ${II} #${LI.id} +${eI} ${AI} B`))
    }

    function aL(II) {
      if (!II.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(II) || /in uvec3 _p2vs_location0\b/.test(II) ? "inst" : "tex"
    }

    function KL(II, LI, eI) {
      var AI;
      if (eI.checked) return;
      eI.checked = !0;
      const XI = II.getProgramParameter(LI, hI.l.LINK_STATUS),
        aI = (null !== (AI = II.getProgramInfoLog(LI)) && void 0 !== AI ? AI : "").trim();
      var KI;
      null === eI.terrain && XI || (CI(`program ${(0,hI._)(eI)} ${null!==(KI=eI.terrain)&&void 0!==KI?KI:"other"} link ${XI?"ok":"FAILED"}${aI?`: ${mI(aI,300)}`:""}`), aI && wI(`program ${(0,hI._)(eI)} link log:\n${mI(aI)}`))
    }

    function SL(II, LI, eI) {
      var AI;
      const XI = II.getParameter(hI.l.CURRENT_PROGRAM),
        aI = XI ? tI.get(XI) : void 0;
      if (!XI || !aI) return;
      const KI = null !== (AI = aI.terrain) && void 0 !== AI ? AI : "other",
        {
          cT: SI,
          instances: fI
        } = function(II, LI) {
          switch (II) {
            case "drawArrays":
              return {
                cT: [
                  [LI[1], LI[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                cT: [
                  [LI[1], LI[2]]
                ], instances: LI[3]
              };
            case "drawElements":
              return {
                cT: [
                  [0, LI[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                cT: [
                  [0, LI[1]]
                ], instances: LI[4]
              };
            case "multiDrawArraysWEBGL": {
              const II = LI[1],
                eI = LI[3],
                AI = LI[2],
                XI = LI[4],
                aI = [];
              for (let KI = 0; KI < LI[5]; KI++) aI.push([II[AI + KI], eI[XI + KI]]);
              return {
                cT: aI,
                instances: 1
              }
            }
            default:
              return {
                cT: [], instances: 0
              }
          }
        }(LI, eI),
        GI = "inst" === aI.terrain ? fI : SI.reduce(((II, LI) => {
          let [, eI] = LI;
          return II + eI
        }), 0) / 6;
      if (PI[KI].draws++, PI[KI].faces += GI, null === aI.terrain) return;
      if (hI.Q.context = II, !aI.firstDraw) {
        aI.firstDraw = !0, KL(II, XI, aI), fL || (fL = !0, CI(function(II) {
          var LI;
          const eI = II.getParameter(hI.l.DEPTH_FUNC),
            AI = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let XI = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in II && II.getParameter(hI.l.DRAW_FRAMEBUFFER_BINDING)) {
            const LI = II;
            XI = LI.getFramebufferAttachmentParameter(hI.l.DRAW_FRAMEBUFFER, hI.l.DEPTH_ATTACHMENT, hI.l.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(LI.getFramebufferAttachmentParameter(hI.l.DRAW_FRAMEBUFFER,hI.l.DEPTH_ATTACHMENT,hI.l.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(LI.getFramebufferAttachmentParameter(hI.l.DRAW_FRAMEBUFFER,hI.l.DEPTH_ATTACHMENT,hI.l.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const aI = II.getParameter(hI.l.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(LI=AI[eI])&&void 0!==LI?LI:`0x${eI.toString(16)}`} clear ${aI}${516===eI||518===eI?" (reverse-Z)":""}, samples ${String(II.getParameter(hI.l.SAMPLES))}, ${XI}`
        }(II)));
        const eI = II.getError();
        eI !== hI.l.NO_ERROR && gI.gl < YI.e && (gI.gl++, CI(`GL error 0x${eI.toString(16)} after program ${(0,hI._)(aI)}'s first terrain draw (${LI})`))
      }
      const uI = hI.Q.pendingCheck;
      null !== uI && (uI.terrainDraws++, uI.draws.length < YI.i && UI(II, XI, aI, LI, SI, fI))
    }
    let fL = !1;
    const GL = new WeakSet;
    var uL = eI(6790),
      yL = eI(7481);
    const TL = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let HL = !1;
    const vL = new WeakSet,
      cL = new WeakMap,
      JL = new WeakMap,
      BL = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let hL = 0,
      pL = !1,
      zL = null,
      dL = {
        draws: 0,
        faces: 0
      };

    function CL(II) {
      const LI = globalThis[II];
      return null === LI || void 0 === LI ? void 0 : LI.prototype
    }

    function wL(II) {
      return II && "function" === typeof II[Symbol.iterator] ? [...II].sort().join(" ") : ""
    }

    function mL(II, LI) {
      const eI = null !== II && void 0 !== II ? II : {},
        AI = null !== LI && void 0 !== LI ? LI : Object.keys(Object.getPrototypeOf(eI)).concat(Object.keys(eI));
      return [...new Set(AI)].filter((II => "number" === typeof eI[II])).map((II => `${II} ${String(eI[II])}`)).join(", ")
    }

    function UL(II, LI) {
      var eI;
      const AI = null !== (eI = LI.vertex) && void 0 !== eI ? eI : {};
      if (AI.module && vL.has(AI.module)) {
        var XI;
        const eI = String(null !== (XI = AI.entryPoint) && void 0 !== XI ? XI : "");
        if (eI.startsWith("vs_packed") && cL.set(II, eI), !pL) {
          var aI, KI, SI, fI, GI;
          pL = !0;
          const II = null !== (aI = LI.depthStencil) && void 0 !== aI ? aI : {},
            AI = null !== (KI = LI.multisample) && void 0 !== KI ? KI : {},
            XI = String(null !== (SI = II.depthCompare) && void 0 !== SI ? SI : "");
          CI(`WebGPU terrain pipeline ${eI}: depth ${String(null!==(fI=II.format)&&void 0!==fI?fI:"none")} ${XI}${XI.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(GI=AI.count)&&void 0!==GI?GI:1)}`)
        }
      }
    }

    function sL(II) {
      (0, YI.p)(II, "setPipeline", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        return JL.set(this, eI[0]), (0, YI.m)(II, this, eI)
      }));
      for (const LI of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, YI.p)(II, LI, (II => function() {
        const eI = JL.get(this),
          AI = eI ? cL.get(eI) : void 0;
        for (var XI = arguments.length, aI = new Array(XI), KI = 0; KI < XI; KI++) aI[KI] = arguments[KI];
        return void 0 !== AI && WL(LI, AI, aI), (0, YI.m)(II, this, aI)
      }))
    }

    function WL(II, LI, eI) {
      var AI;
      (dL.draws++, "draw" === II || "drawIndexed" === II) && (dL.faces += eI[0] * (null !== (AI = eI[1]) && void 0 !== AI ? AI : 1) / 6);
      if (null !== zL && zL.length < YI.i) {
        const AI = ("draw" === II ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === II ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((LI, AI) => {
          const XI = II.endsWith("Indirect") ? eI[1] : eI[AI];
          return `${LI} ${String(null!==XI&&void 0!==XI?XI:"instances"===LI?1:0)}`
        }));
        zL.push(`  ${LI} ${II} ${AI.join(" ")}`)
      }
    }

    function FL() {
      if (HL || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      HL = !0, (0, YI.p)(CL("GPU"), "requestAdapter", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        return (0, YI.m)(II, this, eI).then((II => {
          var LI;
          II ? function(II) {
            var LI;
            const eI = null !== (LI = II.info) && void 0 !== LI ? LI : {};
            CI(`WebGPU adapter ${["vendor","architecture","device","description"].map((II=>{var LI;return`${II} "${String(null!==(LI=eI[II])&&void 0!==LI?LI:"")}"`})).join(" ")}${II.isFallbackAdapter?" (fallback)":""}`), CI(`WebGPU adapter features ${wL(II.features)}`), CI(`WebGPU adapter limits ${mL(II.limits,TL)}`), wI(`WebGPU adapter all limits ${mL(II.limits,null)}`)
          }(II) : CI(`WebGPU requestAdapter(${JSON.stringify(null!==(LI=eI[0])&&void 0!==LI?LI:{})}) gave none`);
          return II
        }))
      })), (0, YI.p)(CL("GPUAdapter"), "requestDevice", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        return (0, YI.m)(II, this, eI).then((II => (function(II) {
          CI(`WebGPU device features ${wL(II.features)}`), CI(`WebGPU device limits ${mL(II.limits,TL)}`), II.addEventListener("uncapturederror", (II => {
            if (BL.uncaptured < YI.e) {
              var LI, eI, AI;
              BL.uncaptured++;
              const XI = II.error;
              CI(`WebGPU uncaptured ${null!==(LI=null===XI||void 0===XI||null===(eI=XI.constructor)||void 0===eI?void 0:eI.name)&&void 0!==LI?LI:"error"}: ${mI(String(null!==(AI=null===XI||void 0===XI?void 0:XI.message)&&void 0!==AI?AI:""),600)}`)
            }
          }));
          const LI = II.lost;
          null === LI || void 0 === LI || LI.then((II => {
            var LI;
            CI(`WebGPU device lost (${String(II.reason)}): ${mI(String(null!==(LI=II.message)&&void 0!==LI?LI:""),600)}`)
          }))
        }(II), II)), (II => {
          throw CI(`WebGPU requestDevice failed: ${String(II)}`), II
        }))
      }));
      const II = CL("GPUDevice");
      (0, YI.p)(II, "createShaderModule", (II => function() {
        for (var LI, eI, AI = arguments.length, XI = new Array(AI), aI = 0; aI < AI; aI++) XI[aI] = arguments[aI];
        const KI = (0, YI.m)(II, this, XI);
        return function(II, LI) {
          const eI = LI.includes("decodeQuad");
          eI && vL.add(II);
          const AI = II.getCompilationInfo;
          null === AI || void 0 === AI || AI.call(II).then((II => {
            if (0 === II.messages.length && !eI) return;
            const LI = {};
            for (const eI of II.messages) {
              var AI;
              LI[String(eI.type)] = (null !== (AI = LI[String(eI.type)]) && void 0 !== AI ? AI : 0) + 1
            }
            const XI = II.messages.map((II => `${String(II.type)} ${String(II.lineNum)}:${String(II.linePos)} ${String(II.message)}`)).join("\n");
            BL.compile < YI.e && (BL.compile++, CI(`WebGPU ${eI?"terrain ":""}shader module compiled: ${JSON.stringify(LI)}${XI?` first: ${mI(XI.split("\n")[0],300)}`:""}`)), XI && wI(`WebGPU shader module messages:\n${mI(XI)}`)
          }))
        }(KI, String(null !== (LI = (null !== (eI = XI[0]) && void 0 !== eI ? eI : {}).code) && void 0 !== LI ? LI : "")), KI
      })), (0, YI.p)(II, "createRenderPipeline", (II => function() {
        for (var LI, eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        const aI = (0, YI.m)(II, this, AI);
        return UL(aI, null !== (LI = AI[0]) && void 0 !== LI ? LI : {}), aI
      })), (0, YI.p)(II, "createRenderPipelineAsync", (II => function() {
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        return (0, YI.m)(II, this, eI).then((II => {
          var LI;
          return UL(II, null !== (LI = eI[0]) && void 0 !== LI ? LI : {}), II
        }), (II => {
          var LI;
          throw function(II, LI) {
            var eI, AI, XI;
            if (BL.rejected >= YI.e) return;
            BL.rejected++;
            const {
              reason: aI,
              message: KI
            } = null !== LI && void 0 !== LI ? LI : {}, SI = String(null !== (eI = (null !== (AI = II.vertex) && void 0 !== AI ? AI : {}).entryPoint) && void 0 !== eI ? eI : "");
            CI(`WebGPU pipeline "${String(null!==(XI=II.label)&&void 0!==XI?XI:"")}" ${SI} rejected (${String(null!==aI&&void 0!==aI?aI:"no reason")}): ${mI(String(null!==KI&&void 0!==KI?KI:LI),600)}`)
          }(null !== (LI = eI[0]) && void 0 !== LI ? LI : {}, II), II
        }))
      })), (0, YI.p)(CL("GPUCanvasContext"), "configure", (II => function() {
        for (var LI, eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
        const aI = null !== (LI = AI[0]) && void 0 !== LI ? LI : {};
        var KI, SI;
        hL++ < 3 && CI(`WebGPU canvas ${String(aI.format)} ${String(null!==(KI=aI.colorSpace)&&void 0!==KI?KI:"srgb")} alpha ${String(null!==(SI=aI.alphaMode)&&void 0!==SI?SI:"opaque")}`);
        return (0, YI.m)(II, this, AI)
      })), sL(CL("GPURenderPassEncoder")), sL(CL("GPURenderBundleEncoder"))
    }
    const lL = 1e4,
      nL = 6e4,
      DL = 5e3,
      OL = 3e3,
      ML = 100;
    let NL = null,
      ZL = !1,
      jL = {
        ...uL.c
      },
      QL = !1,
      iL = null,
      VL = 0,
      EL = () => {};
    const xL = new Promise((II => {
      EL = II
    }));

    function YL() {
      var II;
      ZL || (ZL = !0, jL = Object.assign(window.bloxdRenderDebug ??= {
        ...uL.c
      }, {
        faceCull: "0" === (0, aI.o)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (II = (0, aI.o)("adrenoProbe")) && void 0 !== II ? II : ""
      }), CI("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), rI || "undefined" === typeof window || (rI = !0, "undefined" !== typeof WebGL2RenderingContext && AL(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && AL(WebGLRenderingContext.prototype, !1)), FL(), (0, aI.e)("renderProbe", (() => {
        PL("console")
      })), tL(), setInterval(kL, DL))
    }

    function rL(II) {
      var LI, eI;
      YL(), NL = null !== (LI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== LI ? LI : null;
      const AI = `, renderer param ${null!==(eI=(0,aI.o)("renderer"))&&void 0!==eI?eI:"none"}, faceCull ${"0"===jL.faceCull?"off (whole parts)":"on"}, adrenoProbe ${jL.adrenoProbe||"none"}`;
      CI(`${(0,yL.b)(II)}${null===II?"":AI}`)
    }

    function RL() {
      const II = performance.now(),
        LI = qL(xL, lL, nL).then((LI => PL(`${Math.round((performance.now()-II)/1e3)} s after playable${LI?"":", no terrain drawn yet"}`)));
      (0, XI.c)(CI, (async () => {
        await LI, await iL
      }))
    }
    async function qL(II, LI, eI) {
      const XI = (0, AI.e)(eI).then((() => !1));
      return await (0, AI.e)(LI), Promise.race([II.then((() => !0)), XI])
    }

    function tL() {
      requestAnimationFrame((() => {
        VL++, tL()
      }))
    }

    function gL() {
      var II, LI, eI;
      if (QL) return;
      (QL = !0, CI(`renderer caps ${null!==(II=jL.caps)&&void 0!==II?II:"(not noted)"}; terrain fetch ${null!==(LI=jL.fetch)&&void 0!==LI?LI:"(not noted)"}`), jL.adrenoProbe) && CI(`adrenoProbe ${jL.adrenoProbe} asked; in force (storage fetch only): ${null!==(eI=jL.probe)&&void 0!==eI?eI:"(not noted)"}`);
      const AI = hI.Q.context;
      if (AI) {
        for (const II of function(II) {
            var LI;
            const eI = [],
              AI = II.getExtension("WEBGL_debug_renderer_info"),
              XI = AI ? II.getParameter(AI.UNMASKED_VENDOR_WEBGL) : "(masked)",
              aI = AI ? II.getParameter(AI.UNMASKED_RENDERER_WEBGL) : "(masked)";
            eI.push(`GL ${String(II.getParameter(II.VERSION))} | ${String(II.getParameter(II.SHADING_LANGUAGE_VERSION))} | ${String(II.getParameter(II.VENDOR))} / ${String(II.getParameter(II.RENDERER))}`), eI.push(`GL unmasked ${XI} / ${aI}`);
            const KI = [
              ["MAX_TEXTURE_SIZE", II.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", II.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", II.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", II.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", II.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", II.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", II.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in II && KI.push(["MAX_UNIFORM_BLOCK_SIZE", II.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", II.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", II.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", II.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), eI.push(`GL limits ${KI.map((LI=>{let[eI,AI]=LI;return`${eI} ${String(II.getParameter(AI))}`})).join(", ")}`);
            const SI = (LI, eI) => {
              const AI = II.getShaderPrecisionFormat(LI, II.HIGH_FLOAT),
                XI = II.getShaderPrecisionFormat(LI, II.HIGH_INT);
              return `${eI} highp float ${AI?`${AI.rangeMin}/${AI.rangeMax}/${AI.precision}`:"?"} int ${XI?`${XI.rangeMin}/${XI.rangeMax}/${XI.precision}`:"?"}`
            };
            eI.push(`GL precision ${SI(II.VERTEX_SHADER,"VS")}, ${SI(II.FRAGMENT_SHADER,"FS")}`);
            const fI = II.getContextAttributes();
            return eI.push(`GL context ${JSON.stringify(fI)} drawingBuffer ${II.drawingBufferWidth}x${II.drawingBufferHeight}${"drawingBufferFormat"in II?` format 0x${Number(II.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in II?` ${String(II.drawingBufferColorSpace)}`:""}`), eI.push(`GL extensions ${(null!==(LI=II.getSupportedExtensions())&&void 0!==LI?LI:[]).join(" ")}`), eI
          }(AI)) CI(II);
        ! function() {
          if (!hI.Q.context) return;
          let II = 0,
            LI = 0;
          for (const [eI, AI] of hI.V) !AI.gl.isContextLost() && AI.gl.isProgram(eI) && (LI++, KL(AI.gl, eI, AI), null !== AI.terrain && II++);
          CI(`programs: ${LI} live of ${hI.V.length} linked, ${II} packed terrain; CPU page copies ${Math.round(hI.Q.shadowBytes/1048576)} MiB (${hI.Q.uncopied} over budget)`)
        }()
      }
    }

    function PL(II) {
      return iL ??= async function(II) {
        gL(), "webgpu" === NL ? (bL(), "1" === jL.slotCheck && CI("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), jL.slotCheck = "1", await
          function(II) {
            if (null !== zL) return Promise.resolve();
            const LI = [];
            return zL = LI, new Promise((eI => {
              setTimeout((() => {
                zL = null, CI(`WebGPU draw ranges (${II}): ${LI.length} terrain draws recorded in a second (first ${YI.i}; bundles replay without new ones)`);
                for (const II of LI) CI(II);
                eI()
              }), 1e3)
            }))
          }(II), await async function() {
            if (await (0, uL.h)(jL, "slotCheck", ["1"], OL, ML), "1" === jL.slotCheck) return void CI(`slot check: no answer in ${OL} ms (only the storage fetch has one; a later answer logs on its own)`);
            bL()
          }()) : await xI(II);
        CI(`check (${II}) done: bloxdDebug.save() downloads it all`)
      }(II).catch((LI => {
        CI(`check (${II}) failed: ${String(LI)}`)
      })).finally((() => {
        iL = null
      })), iL
    }

    function bL() {
      void 0 !== jL.slotCheck && "1" !== jL.slotCheck && (CI(jL.slotCheck), delete jL.slotCheck)
    }

    function kL() {
      const II = II => VL ? (II / VL).toFixed(1) : "0",
        LI = function() {
          const II = dL;
          return dL = {
            draws: 0,
            faces: 0
          }, II
        }(),
        eI = function() {
          const II = PI;
          return PI = {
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
          }, II
        }(),
        AI = function() {
          const II = bI;
          return bI = {
            buffer: 0,
            texture: 0
          }, II
        }();
      bL(), ("webgpu" === NL ? LI.draws : eI.inst.draws + eI.tex.draws) > 0 && EL();
      const XI = "webgpu" === NL ? [`terrain ${II(LI.draws)} draws ${II(LI.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((II => eI[II].draws > 0)).map((LI => `${LI} ${II(eI[LI].draws)} draws ${II(eI[LI].faces)} faces a frame`));
      CI(`${VL} frames: ${XI.join(", ")||"no draws"}; uploaded ${Math.round(AI.buffer/1024)} KiB to buffers, ${Math.round(AI.texture/1024)} KiB to data textures`), VL = 0
    }
  },
  7465: (II, LI, eI) => {
    eI.d(LI, {
      C: () => HI,
      G: () => JI,
      H: () => KI,
      L: () => vI,
      N: () => zI,
      Q: () => dI,
      S: () => mI,
      V: () => hI,
      W: () => aI,
      _: () => BI,
      b: () => fI,
      cb: () => pI,
      e: () => GI,
      h: () => uI,
      l: () => AI,
      o: () => cI,
      p: () => SI,
      r: () => yI,
      u: () => TI,
      y: () => XI
    });
    const AI = {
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
      XI = "_vs2fs_location0";

    function aI(II) {
      return II.replace(`\nvec3 ${XI} = vec3(0);\n`, `\nout vec3 ${XI};\n`)
    }
    const KI = 0,
      SI = 4,
      fI = 6,
      GI = [0, 1, 2, 0, 2, 3],
      uI = 2048,
      yI = 4,
      TI = 256,
      HI = 64,
      vI = 268435456,
      cI = 65536,
      JI = /^#version [^\n]*\/\/ program (\S+)$/m;

    function BI(II) {
      return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
    }
    const hI = [],
      pI = new WeakMap,
      zI = new WeakMap,
      dI = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let CI = 1;
    const wI = new WeakMap;

    function mI(II) {
      if (null === II) return 0;
      let LI = wI.get(II);
      return void 0 === LI && (LI = CI++, wI.set(II, LI)), LI
    }
  },
  7472: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      i: () => aI,
      m: () => KI,
      p: () => SI
    });
    var AI = eI(7475);
    const XI = 20,
      aI = 24,
      KI = Reflect.apply;

    function SI(II, LI, eI) {
      if (!II) return;
      const XI = II[LI];
      if ("function" === typeof XI) {
        const aI = eI(XI);
        II[LI] = aI, (0, AI.k)(aI, XI)
      }
    }
  },
  7481: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(5786);

    function XI(II) {
      var LI;
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, AI.g)();
      if (null === II) return "backend: none picked (no renderer build)";
      const XI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none",
        aI = null !== (LI = II.featureLevel) && void 0 !== LI ? LI : II.adapter ? "core" : "none",
        KI = null === eI ? "" : `, android_compat_webgpu_v1 ${eI}`;
      return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${XI}, featureLevel ${aI}${KI}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);