export const id = 67;
export const ids = [67];
export const modules = {
  8232: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Cw
    });
    var sw = xw(14),
      Kw = xw(17),
      ow = xw(1688),
      vw = xw(2482);
    const Ow = 3e4,
      Ww = 1e3;

    function Sw() {
      return "visible" === document.visibilityState && "inGame" === sw.c.get("gameState") && (0, ow.F)()
    }

    function Cw(ww, dw) {
      (0, vw.p)() || function(ww, dw, xw) {
        let sw = 0;
        const Kw = setInterval((() => {
          dw() && (sw += Ww, sw >= ww && (clearInterval(Kw), xw()))
        }), Ww)
      }(Ow, Sw, (() => {
        dw().then((() => {
          ww(`saved for the player after ${Ow/1e3} s of play`), (0, vw.B)(), Kw.m.Mb("chat", {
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
  8227: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      installRenderDebug: () => Gd,
      renderDebugPlayable: () => Zd,
      startRenderDebug: () => Fd,
      waitForDraw: () => Xd
    });
    var sw = xw(2536),
      Kw = xw(8232),
      ow = xw(2482);
    const vw = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Ow(ww) {
      return 7 & ww
    }

    function Ww(ww) {
      return ww >>> 11 & 1
    }

    function Sw(ww) {
      return [1 + (ww >>> 18 & 63), 1 + (ww >>> 24 & 63)]
    }
    const Cw = 9 / 16,
      Hw = 7 / 16,
      bw = 9 / 16;

    function mw(ww, dw) {
      const [xw, , sw] = ww, Kw = Ow(sw), ow = function(ww, dw, xw) {
        return dw + (1 === (22 >>> ww & 1) ? 4 - xw : xw) & 3
      }(Kw, Ww(sw), dw), vw = Kw >>> 1, [mw, Dw] = Sw(xw), Yw = 1 === ow || 2 === ow ? mw : 0, tw = ow >= 2 ? Dw : 0, Mw = [63 & xw, xw >>> 6 & 63, xw >>> 12 & 63], nw = [...Mw];
      return nw[2 === vw ? 0 : 2] += Yw, nw[1 === vw ? 0 : 1] += tw, nw[1] += function(ww, dw, xw) {
          if (ww >>> 21 & 1) return 0;
          const sw = dw >>> 1 !== 1;
          return (sw ? xw >= 2 : 2 === dw) ? -(ww >>> 12 & 15) / 16 : sw ? (ww >>> 24 & 15) / 16 : 0
        }(sw, Kw, ow),
        function(ww, dw, xw, sw) {
          if (0 === (ww >>> 21 & 1)) return;
          const Kw = ww >>> 25 & 15;
          if (0 !== Kw) {
            const ow = 3 === (ww >>> 22 & 3),
              vw = ow ? (3 + 2 * (3 & Kw)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & Kw],
              Ow = ow ? (5 + 2 * (Kw >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][Kw >>> 2],
              Ww = (ww >>> 22 & 1 ? dw >>> 1 === 2 : 1 === (ww >>> 24 & 1)) ? 0 : 2;
            sw[Ww] = xw[Ww] + (sw[Ww] > xw[Ww] ? Ow : vw)
          }
          if (ww >>> 22 & 1) sw[dw >>> 1] += 0 === (1 & dw) ? Cw : -Cw;
          else if (ww >>> 23 & 1) {
            const dw = ww >>> 24 & 1 ? 2 : 0;
            sw[dw] = xw[dw] + (sw[dw] > xw[dw] ? bw : Hw)
          }
        }(sw, Kw, Mw, nw), nw
    }

    function Dw(ww) {
      const dw = Math.max(...Sw(ww[0]));
      return 1 === dw ? "1" : dw <= 4 ? "2-4" : dw <= 16 ? "5-16" : "17-64"
    }
    const Yw = 16;

    function tw(ww) {
      let dw = 2166136261;
      for (let xw = 0; xw < ww.length; xw++) dw = Math.imul(dw ^ ww[xw], 16777619);
      return dw >>> 0
    }

    function Mw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const sw = Math.max(0, dw - xw),
        Kw = Math.min(ww.length, dw + xw),
        ow = [];
      for (let vw = sw; vw < Kw; vw++) {
        const xw = ww[vw].toString(16).padStart(2, "0");
        ow.push(vw === dw ? `[${xw}]` : xw)
      }
      return ow.join(" ")
    }
    var nw = xw(8238);
    class Vw {
      constructor(ww, dw) {
        this.print = ww, this.now = dw, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Vb = [], this.dropped = 0
      }
      line(ww) {
        const dw = this.now();
        if (dw - this.second >= 1e3 && (this.second = dw, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(ww);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ww} (the last line here: the rest go to bloxdDebug.save())` : ww)
      }
      keep(ww) {
        this.sections++, this.store(ww)
      }
      store(ww) {
        this.Vb.push(`${new Date(Date.now()).toISOString()} ${ww}`), this.Vb.length > 2e4 && (this.Vb.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Vb].join("\n")
      }
    }
    let Iw = null;

    function Nw() {
      if (null === Iw) {
        const ww = new Vw((ww => {
          (0, ow.h)("render", ww)
        }), (() => performance.now()));
        (0, ow.g)("render", (() => ww.dump())), Iw = ww
      }
      return Iw
    }

    function Pw(ww) {
      Nw().line(ww)
    }

    function yw(ww) {
      Nw().keep(ww)
    }

    function Ew(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ww.length <= dw ? ww : `${ww.slice(0,dw)}... (${ww.length-dw} more characters)`
    }

    function fw(ww, dw, xw, sw, Kw, ow) {
      const vw = nw.R.pendingCheck;
      if (null === vw) return;
      const Ow = "undefined" !== typeof WebGL2RenderingContext && ww instanceof WebGL2RenderingContext,
        Ww = {
          gl: ww,
          program: xw,
          call: sw,
          Fb: Kw,
          instances: ow,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (vw.draws.push(Ww), Ow) try {
        const sw = function(ww) {
          const dw = [],
            xw = new Map,
            sw = Math.min(16, ww.getParameter(nw.l.MAX_VERTEX_ATTRIBS));
          for (let Kw = 0; Kw < sw; Kw++) {
            if (!ww.getVertexAttrib(Kw, nw.l.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const sw = ww.getVertexAttrib(Kw, nw.l.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              ow = ww.getVertexAttribOffset(Kw, nw.l.VERTEX_ATTRIB_ARRAY_POINTER),
              vw = ww.getVertexAttrib(Kw, nw.l.VERTEX_ATTRIB_ARRAY_STRIDE),
              Ow = ww.getVertexAttrib(Kw, nw.l.VERTEX_ATTRIB_ARRAY_SIZE),
              Ww = ww.getVertexAttrib(Kw, nw.l.VERTEX_ATTRIB_ARRAY_TYPE),
              Sw = "VERTEX_ATTRIB_ARRAY_INTEGER" in ww && ww.getVertexAttrib(Kw, nw.l.VERTEX_ATTRIB_ARRAY_INTEGER),
              Cw = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ww ? ww.getVertexAttrib(Kw, nw.l.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            xw.set(Kw, {
              buffer: sw,
              offset: ow,
              stride: vw
            }), dw.push(`@${Kw} buf#${(0,nw.V)(sw)} +${ow} stride ${vw} ${Ow}x0x${Ww.toString(16)}${Sw?" int":""} div ${Cw}`)
          }
          return {
            lines: dw,
            byLocation: xw
          }
        }(ww);
        if (Ww.attributes = sw.lines, "inst" === xw.terrain) {
          const {
            group: Kw,
            chunk: Ow
          } = function(ww, dw, xw) {
            const sw = dw.get(nw.e),
              Kw = ww.getVertexAttrib(nw.e, nw.l.CURRENT_VERTEX_ATTRIB),
              ow = sw ? `+${sw.offset}` : Kw ? Array.from(Kw).slice(0, 3).join(",") : "?";
            let vw = xw.groups.get(ow);
            return void 0 === vw && (vw = xw.groups.size, xw.groups.set(ow, vw)), {
              group: vw,
              chunk: ow
            }
          }(ww, sw.byLocation, vw);
          Ww.group = Kw, Ww.chunk = Ow;
          for (const ww of [nw.G, nw.r]) {
            var Sw;
            const dw = null === (Sw = sw.byLocation.get(ww)) || void 0 === Sw ? void 0 : Sw.buffer;
            dw && Ww.pages.push({
              kind: "buf",
              buffer: dw
            })
          }! function(ww, dw, xw, sw, Kw, ow, vw) {
            const Ow = sw.get(nw.G),
              Ww = vw.parts.get(ow);
            if (void 0 === Ww && vw.parts.size >= nw.v) return;
            const Sw = Math.min(Kw, nw.B, nw.w - (null !== Ww && void 0 !== Ww ? Ww : 0));
            if (null === Ow || void 0 === Ow || !Ow.buffer || Sw <= 0) return;
            const Cw = Jw(ww, dw, xw);
            if (!Cw) return;
            const Hw = Ow.stride || 12,
              bw = aw(ww, Ow.buffer, Ow.offset, (Sw - 1) * Hw + 12),
              mw = new DataView(bw.buffer),
              Dw = function(ww, dw) {
                const xw = function(ww) {
                    const dw = hw.get(ww);
                    if (void 0 !== dw && (null === dw || ww.isProgram(dw))) return dw;
                    nw.R.inProbe = !0;
                    let xw = null;
                    try {
                      xw = pw(ww, Aw, jw, "fed", "the record feed")
                    } finally {
                      nw.R.inProbe = !1
                    }
                    return hw.set(ww, xw), xw
                  }(ww),
                  sw = xw ? iw(ww, xw, dw, (() => {
                    ww.drawArraysInstanced(nw.l.POINTS, 0, 1, dw)
                  }), "decode probe input (the record feed)") : null;
                return sw ? new Uint32Array(sw.buffer) : null
              }(ww, Sw);
            Dw || vw.fed.failed++;
            const Yw = iw(ww, Cw, 4 * Sw, (() => {
              ww.drawArraysInstanced(nw.l.POINTS, 0, 4, Sw)
            }));
            if (!Yw) return;
            vw.parts.set(ow, (null !== Ww && void 0 !== Ww ? Ww : 0) + Sw);
            for (let tw = 0; tw < Sw; tw++) {
              const ww = tw * Hw,
                dw = [mw.getUint32(ww, !0), mw.getUint32(ww + 4, !0), mw.getUint32(ww + 8, !0)],
                xw = Dw ? [Dw[3 * tw], Dw[3 * tw + 1], Dw[3 * tw + 2]] : dw;
              Dw && (vw.fed.records++, xw.some(((ww, xw) => ww !== dw[xw])) && (vw.fed.differing++, vw.fed.first.length < 8 && vw.fed.first.push(`part ${ow} instance ${tw}: fed ${xw.map(kw).join(" ")} buffer ${dw.map(kw).join(" ")}`)));
              for (let sw = 0; sw < 4; sw++) {
                const ww = 3 * (4 * tw + sw);
                vw.vertices.push({
                  record: xw,
                  slot: sw,
                  group: ow,
                  gpu: [Yw[ww], Yw[ww + 1], Yw[ww + 2]]
                })
              }
            }
          }(ww, dw, xw, sw.byLocation, ow, Kw, vw)
        } else {
          const sw = qw(ww, dw, 16),
            ow = qw(ww, dw, 8);
          for (const ww of [sw, ow]) ww && Ww.pages.push({
            kind: "tex",
            texture: ww
          });
          sw && function(ww, dw, xw, sw, Kw, ow) {
            if (ow.parts.size >= nw.v) return;
            const vw = Jw(ww, dw, xw);
            if (!vw) return;
            let Ow = 6 * nw.w;
            const Ww = [];
            for (const [mw, Dw] of Kw) {
              const ww = Math.min(Dw, Ow, Math.max(6, 6 * Math.floor(nw.w / Kw.length)));
              ww > 0 && (Ww.push([mw, ww]), Ow -= ww)
            }
            const Sw = Ww.reduce(((ww, dw) => {
                let [, xw] = dw;
                return ww + xw
              }), 0),
              Cw = iw(ww, vw, Sw, (() => {
                for (const [dw, xw] of Ww) ww.drawArrays(nw.l.POINTS, dw, xw)
              }));
            if (!Cw) return;
            let Hw = 0;
            for (const [mw, Dw] of Ww) {
              const dw = Math.floor(mw / 6),
                xw = Math.floor((mw + Dw - 1) / 6) - dw + 1,
                Kw = uw(ww, sw, nw.i, dw, xw);
              for (let ww = mw; ww < mw + Dw; ww++, Hw++) {
                var bw;
                const xw = 4 * (Math.floor(ww / 6) - dw),
                  sw = [Kw[xw], Kw[xw + 1], Kw[xw + 2]];
                ow.parts.set(Kw[xw + 3], (null !== (bw = ow.parts.get(Kw[xw + 3])) && void 0 !== bw ? bw : 0) + (ww % 6 === 0 ? 1 : 0)), ow.vertices.push({
                  record: sw,
                  slot: nw.g[ww % 6],
                  group: Kw[xw + 3],
                  gpu: [Cw[3 * Hw], Cw[3 * Hw + 1], Cw[3 * Hw + 2]]
                })
              }
            }
          }(ww, dw, xw, sw, Kw, vw)
        }
      } catch (Cw) {
        Pw(`decode probe failed on program ${(0,nw.$)(xw)}: ${String(Cw)}`)
      }
    }

    function Jw(ww, dw, xw) {
      if (void 0 !== xw.probe) return xw.probe && Tw(ww, dw, xw.probe), xw.probe;
      xw.probe = null, nw.R.inProbe = !0;
      try {
        xw.probe = function(ww, dw) {
          return pw(ww, (0, nw.Z)(dw.vertex), dw.fragment, nw.x, `program ${(0,nw.$)(dw)}'s twin`)
        }(ww, xw)
      } finally {
        nw.R.inProbe = !1
      }
      return xw.probe && Tw(ww, dw, xw.probe), xw.probe
    }

    function pw(ww, dw, xw, sw, Kw) {
      const ow = [ww.createShader(nw.l.VERTEX_SHADER), ww.createShader(nw.l.FRAGMENT_SHADER)],
        vw = ww.createProgram();
      if (!vw || !ow[0] || !ow[1]) return null;
      ww.shaderSource(ow[0], dw), ww.shaderSource(ow[1], xw);
      for (const Ww of ow) ww.compileShader(Ww), ww.attachShader(vw, Ww);
      ww.transformFeedbackVaryings(vw, [sw], nw.l.INTERLEAVED_ATTRIBS), ww.linkProgram(vw);
      for (const Ww of ow) ww.deleteShader(Ww);
      var Ow;
      return ww.getProgramParameter(vw, nw.l.LINK_STATUS) ? vw : (Pw(`decode probe: ${Kw} failed to link: ${Ew(null!==(Ow=ww.getProgramInfoLog(vw))&&void 0!==Ow?Ow:"",300)}`), ww.deleteProgram(vw), null)
    }

    function Tw(ww, dw, xw) {
      const sw = ww.getProgramParameter(dw, nw.l.ACTIVE_UNIFORM_BLOCKS);
      for (let Ow = 0; Ow < sw; Ow++) {
        const sw = ww.getActiveUniformBlockName(dw, Ow),
          Kw = null === sw ? nw.l.INVALID_INDEX : ww.getUniformBlockIndex(xw, sw);
        Kw !== nw.l.INVALID_INDEX && ww.uniformBlockBinding(xw, Kw, ww.getActiveUniformBlockParameter(dw, Ow, nw.l.UNIFORM_BLOCK_BINDING))
      }
      const Kw = ww.getParameter(nw.l.CURRENT_PROGRAM);
      ww.useProgram(xw);
      const ow = ww.getProgramParameter(dw, nw.l.ACTIVE_UNIFORMS),
        vw = ww.getActiveUniforms(dw, [...Array(ow).keys()], nw.l.UNIFORM_BLOCK_INDEX);
      for (let Ow = 0; Ow < ow; Ow++) {
        const sw = ww.getActiveUniform(dw, Ow);
        if (!sw || -1 !== vw[Ow]) continue;
        const Kw = sw.name.replace(/\[0\]$/, "");
        for (let ow = 0; ow < sw.size; ow++) {
          const vw = sw.size > 1 ? `${Kw}[${ow}]` : sw.name,
            Ow = ww.getUniformLocation(dw, vw),
            Ww = ww.getUniformLocation(xw, vw);
          Ow && Ww && Uw(ww, Ww, sw.type, ww.getUniform(dw, Ow))
        }
      }
      ww.useProgram(Kw)
    }

    function Uw(ww, dw, xw, sw) {
      const Kw = ArrayBuffer.isView(sw) ? Array.from(sw) : [Number(sw)];
      switch (xw) {
        case nw.l.FLOAT:
          return void ww.uniform1f(dw, Kw[0]);
        case nw.l.FLOAT_VEC2:
          return void ww.uniform2fv(dw, Kw);
        case nw.l.FLOAT_VEC3:
          return void ww.uniform3fv(dw, Kw);
        case nw.l.FLOAT_VEC4:
          return void ww.uniform4fv(dw, Kw);
        case nw.l.FLOAT_MAT3:
          return void ww.uniformMatrix3fv(dw, !1, Kw);
        case nw.l.FLOAT_MAT4:
          return void ww.uniformMatrix4fv(dw, !1, Kw);
        case nw.l.UNSIGNED_INT:
          return void ww.uniform1ui(dw, Kw[0]);
        case nw.l.UNSIGNED_INT_VEC2:
          return void ww.uniform2uiv(dw, Kw);
        case nw.l.UNSIGNED_INT_VEC3:
          return void ww.uniform3uiv(dw, Kw);
        case nw.l.UNSIGNED_INT_VEC4:
          return void ww.uniform4uiv(dw, Kw);
        case nw.l.INT_VEC2:
          return void ww.uniform2iv(dw, Kw);
        case nw.l.INT_VEC3:
          return void ww.uniform3iv(dw, Kw);
        case nw.l.INT_VEC4:
          return void ww.uniform4iv(dw, Kw);
        default:
          ww.uniform1i(dw, Kw[0])
      }
    }

    function iw(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const ow = ww.getParameter(nw.l.CURRENT_PROGRAM),
        vw = ww.getParameter(nw.l.TRANSFORM_FEEDBACK_BINDING),
        Ow = ww.getParameter(nw.l.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Ww = ww.getParameter(nw.l.COPY_READ_BUFFER_BINDING),
        Sw = ww.isEnabled(nw.l.RASTERIZER_DISCARD),
        Cw = ww.createTransformFeedback(),
        Hw = ww.createBuffer();
      nw.R.inProbe = !0;
      try {
        const ow = ww.getError();
        ow !== nw.l.NO_ERROR && Pw(`GL error 0x${ow.toString(16)} pending before the decode probe (the renderer's)`), ww.useProgram(dw), ww.bindTransformFeedback(nw.l.TRANSFORM_FEEDBACK, Cw), ww.bindBuffer(nw.l.TRANSFORM_FEEDBACK_BUFFER, Hw), ww.bufferData(nw.l.TRANSFORM_FEEDBACK_BUFFER, 12 * xw, nw.l.STREAM_READ), ww.bindBufferBase(nw.l.TRANSFORM_FEEDBACK_BUFFER, 0, Hw), ww.enable(nw.l.RASTERIZER_DISCARD), ww.beginTransformFeedback(nw.l.POINTS), sw(), ww.endTransformFeedback(), ww.bindBufferBase(nw.l.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const vw = ww.getError();
        if (vw !== nw.l.NO_ERROR) return Pw(`${Kw}: GL error 0x${vw.toString(16)} on the feedback draw`), null;
        const Ow = new Float32Array(3 * xw);
        return ww.bindBuffer(nw.l.COPY_READ_BUFFER, Hw), ww.getBufferSubData(nw.l.COPY_READ_BUFFER, 0, Ow), Ow
      } finally {
        Sw || ww.disable(nw.l.RASTERIZER_DISCARD), ww.bindTransformFeedback(nw.l.TRANSFORM_FEEDBACK, vw), ww.bindBuffer(nw.l.TRANSFORM_FEEDBACK_BUFFER, Ow), ww.bindBuffer(nw.l.COPY_READ_BUFFER, Ww), ww.deleteTransformFeedback(Cw), ww.deleteBuffer(Hw), ww.useProgram(ow), nw.R.inProbe = !1
      }
    }

    function aw(ww, dw, xw, sw) {
      const Kw = ww.getParameter(nw.l.COPY_READ_BUFFER_BINDING),
        ow = new Uint8Array(sw);
      return ww.bindBuffer(nw.l.COPY_READ_BUFFER, dw), ww.getBufferSubData(nw.l.COPY_READ_BUFFER, xw, ow), ww.bindBuffer(nw.l.COPY_READ_BUFFER, Kw), ow
    }
    const Aw = `#version 300 es\nlayout(location = ${nw.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      jw = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      hw = new WeakMap;

    function qw(ww, dw, xw) {
      const sw = ww.getProgramParameter(dw, nw.l.ACTIVE_UNIFORMS),
        Kw = ww.getParameter(nw.l.ACTIVE_TEXTURE);
      try {
        for (let Kw = 0; Kw < sw; Kw++) {
          const sw = ww.getActiveUniform(dw, Kw);
          if ((null === sw || void 0 === sw ? void 0 : sw.type) !== nw.l.UNSIGNED_INT_SAMPLER_2D) continue;
          const ow = ww.getUniformLocation(dw, sw.name),
            vw = ow ? ww.getUniform(dw, ow) : -1;
          if (vw < 0) continue;
          ww.activeTexture(nw.l.TEXTURE0 + vw);
          const Ow = ww.getParameter(nw.l.TEXTURE_BINDING_2D);
          if (Ow && nw.N.get(Ow) === xw) return Ow
        }
        return null
      } finally {
        ww.activeTexture(Kw)
      }
    }

    function uw(ww, dw, xw, sw, Kw) {
      const ow = new Uint32Array(4 * Kw),
        vw = ww.getParameter(nw.l.READ_FRAMEBUFFER_BINDING),
        Ow = ww.createFramebuffer();
      ww.bindFramebuffer(nw.l.READ_FRAMEBUFFER, Ow), ww.framebufferTexture2D(nw.l.READ_FRAMEBUFFER, nw.l.COLOR_ATTACHMENT0, nw.l.TEXTURE_2D, dw, 0);
      try {
        let dw = 0;
        for (; dw < Kw;) {
          const vw = sw + dw,
            Ow = vw % xw,
            Ww = Math.min(Kw - dw, xw - Ow);
          ww.readPixels(Ow, Math.floor(vw / xw), Ww, 1, nw.l.RGBA_INTEGER, nw.l.UNSIGNED_INT, ow.subarray(4 * dw, 4 * (dw + Ww))), dw += Ww
        }
      } finally {
        ww.bindFramebuffer(nw.l.READ_FRAMEBUFFER, vw), ww.deleteFramebuffer(Ow)
      }
      return ow
    }

    function rw(ww, dw, xw) {
      let sw = 0,
        Kw = 0;
      for (let Ww = 0; Ww < dw.bytes.length; Ww += nw.o) {
        sw++;
        const ww = Math.min(Ww + nw.o, dw.bytes.length);
        tw(dw.bytes.subarray(Ww, ww)) !== tw(xw.subarray(Ww, ww)) && Kw++
      }
      const ow = `${ww} ${dw.bytes.length} B cpu ${tw(dw.bytes).toString(16)} gpu ${tw(xw).toString(16)}, ${Kw}/${sw} blocks differ${dw.missed?`, ${dw.missed} GPU-side writes uncopied`:""}`;
      if (0 === Kw) return ow;
      const {
        count: vw,
        offsets: Ow
      } = function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const sw = Math.min(ww.length, dw.length);
        let Kw = Math.abs(ww.length - dw.length);
        const ow = [];
        for (let vw = 0; vw < sw; vw++) ww[vw] !== dw[vw] && (Kw++, ow.length < xw && ow.push(vw));
        return {
          count: Kw,
          offsets: ow
        }
      }(dw.bytes, xw);
      return yw([`${ow}: ${vw} bytes differ`, ...Ow.map((ww => `  +${ww}: cpu ${Mw(dw.bytes,ww)} | gpu ${Mw(xw,ww)}`))].join("\n")), `${ow}: ${vw} bytes differ, first at ${Ow.join(", ")} (context in the saved file)`
    }

    function lw(ww) {
      if (0 === ww.vertices.length) return void Pw(`decode probe (${ww.reason}): no terrain draw probed (${ww.draws.length} seen)`);
      const dw = function(ww) {
          const dw = new Map;
          for (const sw of ww) {
            const ww = dw.get(sw.group);
            ww ? ww.push(sw) : dw.set(sw.group, [sw])
          }
          const xw = {
            vertices: ww.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [sw, Kw] of dw) {
            const ww = new Map,
              dw = Kw.map((dw => {
                const xw = mw(dw.record, dw.slot),
                  sw = [dw.gpu[0] - xw[0], dw.gpu[1] - xw[1], dw.gpu[2] - xw[2]],
                  Kw = sw.map((ww => Math.round(64 * ww))).join(","),
                  ow = ww.get(Kw);
                return ow ? ow.count++ : ww.set(Kw, {
                  count: 1,
                  offset: sw
                }), xw
              }));
            let ow = [0, 0, 0],
              vw = 0;
            for (const xw of ww.values()) xw.count > vw && (vw = xw.count, ow = xw.offset);
            xw.translations.set(sw, ow), Kw.forEach(((ww, sw) => {
              var Kw;
              const vw = [dw[sw][0] + ow[0], dw[sw][1] + ow[1], dw[sw][2] + ow[2]];
              if (vw.every(((dw, xw) => {
                  return sw = ww.gpu[xw], Kw = dw, Math.abs(sw - Kw) <= Math.max(.001, 1e-6 * Math.abs(Kw));
                  var sw, Kw
                }))) return;
              xw.mismatches++, xw.byDirection[Ow(ww.record[2])]++, xw.byDiagonal[Ww(ww.record[2])]++;
              const Sw = Dw(ww.record);
              xw.byBand[Sw] = (null !== (Kw = xw.byBand[Sw]) && void 0 !== Kw ? Kw : 0) + 1, xw.first.length < Yw && xw.first.push({
                ...ww,
                expected: vw
              })
            }))
          }
          return xw
        }(ww.vertices),
        xw = dw.byDirection.map(((ww, dw) => ww ? `${vw[dw]} ${ww}` : "")).filter(Boolean).join(" "),
        sw = Object.entries(dw.byBand).map((ww => {
          let [dw, xw] = ww;
          return `${dw}: ${xw}`
        })).join(" ");
      if (Pw(`decode probe (${ww.reason}): ${dw.mismatches}/${dw.vertices} vertices differ from the CPU decode over ${ww.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (dw.mismatches ? ` by direction [${xw}] diagonal [0: ${dw.byDiagonal[0]} 1: ${dw.byDiagonal[1]}] extent [${sw}]` : "")), ww.fed.records > 0 || ww.fed.failed > 0) {
        Pw(`decode probe input: ${ww.fed.differing}/${ww.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ww.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ww.fed.failed ? `; the feed failed on ${ww.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const dw of ww.fed.first) Pw(`  ${dw}`)
      }
      for (const Kw of dw.first) {
        const [ww, dw, xw] = Kw.record;
        Pw(`  mismatch part ${Kw.group} r0 ${ww.toString(16)} r1 ${dw.toString(16)} r2 ${xw.toString(16)} slot ${Kw.slot} (${vw[Ow(xw)]}): expected ${Kw.expected.map(Qw).join(",")} gpu ${Kw.gpu.map(Qw).join(",")}`)
      }
      yw(`decode probe translations: ${[...dw.translations].map((ww=>{let[dw,xw]=ww;return`${dw}: ${xw.map(Qw).join(",")}`})).join("; ")}`)
    }

    function kw(ww) {
      return ww.toString(16)
    }

    function Qw(ww) {
      return Number.isInteger(ww) ? String(ww) : ww.toFixed(3)
    }

    function Rw(ww) {
      return null !== nw.R.pendingCheck ? Promise.resolve() : new Promise((dw => {
        let xw = !1;
        const sw = {
          reason: ww,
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
        nw.R.pendingCheck = sw;
        const Kw = () => {
            nw.R.pendingCheck = null;
            try {
              ! function(ww) {
                Pw(`draw ranges (${ww.reason}): ${ww.terrainDraws} terrain draws in the frame, the first ${ww.draws.length} here`);
                for (const dw of ww.draws) {
                  const ww = dw.Fb.slice(0, 8).map((ww => {
                      let [dw, xw] = ww;
                      return `${dw}+${xw}`
                    })).join(" "),
                    xw = dw.Fb.length > 8 ? ` (+${dw.Fb.length-8} ranges)` : "";
                  Pw(`  ${(0,nw.$)(dw.program)} ${dw.program.terrain} ${dw.call} ${ww}${xw} x${dw.instances}${dw.group>=0?` part ${dw.group} chunk ${dw.chunk}`:""} | ${dw.attributes.join(" | ")}`)
                }
              }(sw), lw(sw);
              sw.draws.some((ww => "undefined" !== typeof WebGL2RenderingContext && ww.gl instanceof WebGL2RenderingContext)) || 0 === sw.draws.length ? function(ww) {
                const dw = [],
                  xw = new Map;
                for (const sw of ww)
                  if ("undefined" !== typeof WebGL2RenderingContext && sw.gl instanceof WebGL2RenderingContext)
                    for (const ww of sw.pages) xw.set("buf" === ww.kind ? ww.buffer : ww.texture, {
                      page: ww,
                      gl: sw.gl
                    });
                for (const [sw, {
                    page: Kw,
                    gl: ow
                  }] of xw) {
                  const ww = nw.bb.get(sw);
                  if (!ww) {
                    dw.push(`${Kw.kind}#${(0,nw.V)(sw)}: no CPU copy (${nw.R.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Kw.kind) {
                    dw.push(rw(`buf#${ww.id}`, ww, aw(ow, Kw.buffer, 0, ww.bytes.length)));
                    continue
                  }
                  const xw = uw(ow, Kw.texture, ww.width, 0, ww.width * ww.height),
                    vw = 16 === ww.texelBytes ? new Uint8Array(xw.buffer) : new Uint8Array(new Uint16Array(xw).buffer);
                  dw.push(rw(`tex#${ww.id} (${16===ww.texelBytes?"records":"light"})`, ww, vw))
                }
                for (const sw of dw) Pw(`page readback ${sw}`)
              }(sw.draws) : Pw("page readback: none on WebGL1 (no buffer readback)")
            } catch (ww) {
              Pw(`check failed: ${String(ww)}`)
            }
            dw()
          },
          ow = () => {
            if (sw.draws.length > 0 && !xw) return xw = !0, void setTimeout(Kw, 0);
            xw || requestAnimationFrame(ow)
          };
        requestAnimationFrame(ow), setTimeout((() => {
          xw || (xw = !0, Kw())
        }), 5e3)
      }))
    }
    var zw = xw(8242);
    let ew = !1;
    const Gw = new WeakMap,
      Fw = new WeakMap,
      Zw = new WeakMap,
      Xw = {
        gl: 0,
        lost: 0
      };
    let Bw = {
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
      Lw = {
        buffer: 0,
        texture: 0
      },
      gw = 0;

    function wd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ww instanceof ArrayBuffer) return new Uint8Array(ww, dw, xw || void 0);
      if (!ArrayBuffer.isView(ww)) return null;
      const sw = "BYTES_PER_ELEMENT" in ww ? ww.BYTES_PER_ELEMENT : 1,
        Kw = ww.byteOffset + dw * sw,
        ow = xw ? xw * sw : ww.byteLength - dw * sw;
      return new Uint8Array(ww.buffer, Kw, Math.max(0, ow))
    }

    function dd(ww, dw) {
      const xw = function(ww) {
        switch (ww) {
          case nw.l.ARRAY_BUFFER:
            return nw.l.ARRAY_BUFFER_BINDING;
          case nw.l.ELEMENT_ARRAY_BUFFER:
            return nw.l.ELEMENT_ARRAY_BUFFER_BINDING;
          case nw.l.COPY_READ_BUFFER:
            return nw.l.COPY_READ_BUFFER_BINDING;
          case nw.l.COPY_WRITE_BUFFER:
            return nw.l.COPY_WRITE_BUFFER_BINDING;
          case nw.l.UNIFORM_BUFFER:
            return nw.l.UNIFORM_BUFFER_BINDING;
          case nw.l.PIXEL_UNPACK_BUFFER:
            return nw.l.PIXEL_UNPACK_BUFFER_BINDING;
          case nw.l.TRANSFORM_FEEDBACK_BUFFER:
            return nw.l.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(dw);
      return xw ? ww.getParameter(xw) : null
    }

    function xd(ww) {
      const dw = nw.bb.get(ww);
      dw && (nw.R.shadowBytes -= dw.bytes.length, nw.bb.delete(ww))
    }

    function sd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      xd(ww), nw.R.shadowBytes + dw > nw.J ? nw.R.uncopied++ : (nw.R.shadowBytes += dw, nw.bb.set(ww, {
        id: (0, nw.V)(ww),
        bytes: new Uint8Array(dw),
        width: xw,
        height: sw,
        texelBytes: Kw,
        missed: 0
      }))
    }

    function Kd(ww, dw) {
      for (const xw of ["deleteBuffer", "deleteTexture"])(0, zw.l)(ww, xw, (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        return xw[0] && xd(xw[0]), (0, zw.h)(ww, this, xw)
      }));
      (0, zw.l)(ww, "shaderSource", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        return xw[0] && "string" === typeof xw[1] && Gw.set(xw[0], xw[1]), (0, zw.h)(ww, this, xw)
      })), (0, zw.l)(ww, "attachShader", (ww => function() {
        for (var dw, xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        const ow = sw[0],
          vw = null !== (dw = Fw.get(ow)) && void 0 !== dw ? dw : [];
        return vw.push(sw[1]), Fw.set(ow, vw), (0, zw.h)(ww, this, sw)
      })), (0, zw.l)(ww, "linkProgram", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        const Kw = (0, zw.h)(ww, this, xw);
        return nw.R.inProbe || function(ww, dw) {
          var xw, sw, Kw;
          "undefined" !== typeof HTMLCanvasElement && ww.canvas instanceof HTMLCanvasElement && function(ww) {
            if (Cd.has(ww)) return;
            Cd.add(ww);
            for (const dw of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ww.addEventListener(dw, (ww => {
              Xw.lost < zw.b && (Xw.lost++, Pw(`${dw}${"statusMessage"in ww?`: ${String(ww.statusMessage)}`:""}`))
            }))
          }(ww.canvas);
          nw.R.context ??= ww;
          const ow = null !== (xw = Fw.get(dw)) && void 0 !== xw ? xw : [];
          let vw = "",
            Ow = "";
          for (const Cw of ow) {
            var Ww;
            const ww = null !== (Ww = Gw.get(Cw)) && void 0 !== Ww ? Ww : "";
            /\bgl_Position\b/.test(ww) ? vw = ww : Ow = ww
          }
          const Sw = {
            id: (0, nw.V)(dw),
            name: null !== (sw = null === (Kw = nw.D.exec(vw)) || void 0 === Kw ? void 0 : Kw[1]) && void 0 !== sw ? sw : null,
            gl: ww,
            vertex: vw,
            fragment: Ow,
            terrain: vd(vw),
            checked: !1,
            firstDraw: !1
          };
          if (Zw.set(dw, Sw), nw.W.push([dw, Sw]), null !== Sw.terrain) {
            const dw = ow.map((dw => {
              var xw;
              return null !== (xw = ww.getShaderInfoLog(dw)) && void 0 !== xw ? xw : ""
            })).filter((ww => "" !== ww.trim()));
            dw.length > 0 && yw(`program ${(0,nw.$)(Sw)} (${Sw.terrain}) shader logs:\n${Ew(dw.join("\n"))}`)
          }
        }(this, xw[0]), Kw
      })), (0, zw.l)(ww, "bufferData", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        const Kw = (0, zw.h)(ww, this, xw);
        if (!nw.R.inProbe) {
          const ww = dd(this, xw[0]);
          if (ww) {
            var ow, vw, Ow;
            const dw = "number" === typeof xw[1] ? null : wd(xw[1], null !== (ow = xw[3]) && void 0 !== ow ? ow : 0, null !== (vw = xw[4]) && void 0 !== vw ? vw : 0);
            var Ww;
            if (sd(ww, "number" === typeof xw[1] ? xw[1] : null !== (Ow = null === dw || void 0 === dw ? void 0 : dw.length) && void 0 !== Ow ? Ow : 0), dw) null === (Ww = nw.bb.get(ww)) || void 0 === Ww || Ww.bytes.set(dw)
          }
        }
        return Kw
      })), (0, zw.l)(ww, "bufferSubData", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        const Kw = (0, zw.h)(ww, this, xw);
        if (!nw.R.inProbe) {
          var ow, vw;
          const ww = dd(this, xw[0]),
            dw = ww ? nw.bb.get(ww) : void 0,
            sw = wd(xw[2], null !== (ow = xw[3]) && void 0 !== ow ? ow : 0, null !== (vw = xw[4]) && void 0 !== vw ? vw : 0);
          if (dw && sw) {
            const ww = xw[1];
            dw.bytes.set(sw.subarray(0, Math.max(0, dw.bytes.length - ww)), ww), od("buffer", dw, ww, sw.length)
          }
        }
        return Kw
      })), dw && ((0, zw.l)(ww, "copyBufferSubData", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        const Kw = (0, zw.h)(ww, this, xw);
        if (!nw.R.inProbe) {
          const [ww, dw, sw, Kw, ow] = xw, vw = dd(this, ww), Ow = dd(this, dw), Ww = vw ? nw.bb.get(vw) : void 0, Sw = Ow ? nw.bb.get(Ow) : void 0;
          Sw && (Ww ? Sw.bytes.set(Ww.bytes.slice(sw, sw + ow), Kw) : Sw.missed++)
        }
        return Kw
      })), (0, zw.l)(ww, "texStorage2D", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        const Kw = (0, zw.h)(ww, this, xw),
          [, , ow, vw, Ow] = xw;
        if (!nw.R.inProbe && (ow === nw.l.RGBA32UI || ow === nw.l.RGBA16UI)) {
          const ww = this.getParameter(nw.l.TEXTURE_BINDING_2D),
            dw = ow === nw.l.RGBA32UI ? 16 : 8;
          ww && (nw.N.set(ww, dw), sd(ww, vw * Ow * dw, vw, Ow, dw))
        }
        return Kw
      })), (0, zw.l)(ww, "texSubImage2D", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        const Kw = (0, zw.h)(ww, this, xw);
        return !nw.R.inProbe && xw.length >= 9 && xw[0] === nw.l.TEXTURE_2D && 0 === xw[1] && function(ww, dw) {
          var xw;
          const sw = ww.getParameter(nw.l.TEXTURE_BINDING_2D),
            Kw = sw ? nw.bb.get(sw) : void 0;
          if (!Kw) return;
          const [, , ow, vw, Ow, Ww] = dw;
          let Sw = wd(dw[8], null !== (xw = dw[9]) && void 0 !== xw ? xw : 0);
          if (null === Sw && "number" === typeof dw[8]) {
            const xw = dd(ww, nw.l.PIXEL_UNPACK_BUFFER),
              sw = xw ? nw.bb.get(xw) : void 0;
            Sw = sw ? sw.bytes.subarray(dw[8]) : null
          }
          if (null === Sw) return void Kw.missed++;
          const Cw = ww.getParameter(nw.l.UNPACK_ROW_LENGTH) || Ow,
            Hw = ww.getParameter(nw.l.UNPACK_SKIP_ROWS),
            bw = ww.getParameter(nw.l.UNPACK_SKIP_PIXELS),
            mw = Kw.texelBytes;
          for (let Dw = 0; Dw < Ww; Dw++) {
            const ww = ((Hw + Dw) * Cw + bw) * mw,
              dw = ((vw + Dw) * Kw.width + ow) * mw;
            Kw.bytes.set(Sw.subarray(ww, ww + Ow * mw), dw)
          }
          od("texture", Kw, (vw * Kw.width + ow) * mw, Ow * Ww * mw)
        }(this, xw), Kw
      })), (0, zw.l)(ww, "copyTexSubImage2D", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        const Kw = xw[0] === nw.l.TEXTURE_2D ? this.getParameter(nw.l.TEXTURE_BINDING_2D) : null,
          ow = Kw ? nw.bb.get(Kw) : void 0;
        return ow && ow.missed++, (0, zw.h)(ww, this, xw)
      })));
      for (const xw of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, zw.l)(ww, xw, (ww => function() {
        for (var dw = arguments.length, sw = new Array(dw), Kw = 0; Kw < dw; Kw++) sw[Kw] = arguments[Kw];
        const ow = (0, zw.h)(ww, this, sw);
        return nw.R.inProbe || Wd(this, xw, sw), ow
      }));
      (0, zw.l)(ww, "getExtension", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        const Kw = (0, zw.h)(ww, this, xw);
        return Kw && "object" === typeof Kw && function(ww, dw, xw) {
          const sw = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(dw in sw) || xw.bloxdRenderDebug) return;
          xw.bloxdRenderDebug = !0;
          for (const Kw of sw[dw]) {
            const dw = xw[Kw];
            "function" === typeof dw && (xw[Kw] = function() {
              for (var sw = arguments.length, ow = new Array(sw), vw = 0; vw < sw; vw++) ow[vw] = arguments[vw];
              const Ow = (0, zw.h)(dw, xw, ow);
              return nw.R.inProbe || Wd(ww, Kw, ow), Ow
            })
          }
        }(this, xw[0], Kw), Kw
      }))
    }

    function od(ww, dw, xw, sw) {
      Lw[ww] += sw, gw < 32 && dw.bytes.length >= 1 << 20 && (gw++, yw(`upload ${ww} #${dw.id} +${xw} ${sw} B`))
    }

    function vd(ww) {
      if (!ww.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ww) || /in uvec3 _p2vs_location0\b/.test(ww) ? "inst" : "tex"
    }

    function Od(ww, dw, xw) {
      var sw;
      if (xw.checked) return;
      xw.checked = !0;
      const Kw = ww.getProgramParameter(dw, nw.l.LINK_STATUS),
        ow = (null !== (sw = ww.getProgramInfoLog(dw)) && void 0 !== sw ? sw : "").trim();
      var vw;
      null === xw.terrain && Kw || (Pw(`program ${(0,nw.$)(xw)} ${null!==(vw=xw.terrain)&&void 0!==vw?vw:"other"} link ${Kw?"ok":"FAILED"}${ow?`: ${Ew(ow,300)}`:""}`), ow && yw(`program ${(0,nw.$)(xw)} link log:\n${Ew(ow)}`))
    }

    function Wd(ww, dw, xw) {
      var sw;
      const Kw = ww.getParameter(nw.l.CURRENT_PROGRAM),
        ow = Kw ? Zw.get(Kw) : void 0;
      if (!Kw || !ow) return;
      const vw = null !== (sw = ow.terrain) && void 0 !== sw ? sw : "other",
        {
          Fb: Ow,
          instances: Ww
        } = function(ww, dw) {
          switch (ww) {
            case "drawArrays":
              return {
                Fb: [
                  [dw[1], dw[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Fb: [
                  [dw[1], dw[2]]
                ], instances: dw[3]
              };
            case "drawElements":
              return {
                Fb: [
                  [0, dw[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Fb: [
                  [0, dw[1]]
                ], instances: dw[4]
              };
            case "multiDrawArraysWEBGL": {
              const ww = dw[1],
                xw = dw[3],
                sw = dw[2],
                Kw = dw[4],
                ow = [];
              for (let vw = 0; vw < dw[5]; vw++) ow.push([ww[sw + vw], xw[Kw + vw]]);
              return {
                Fb: ow,
                instances: 1
              }
            }
            default:
              return {
                Fb: [], instances: 0
              }
          }
        }(dw, xw),
        Sw = "inst" === ow.terrain ? Ww : Ow.reduce(((ww, dw) => {
          let [, xw] = dw;
          return ww + xw
        }), 0) / 6;
      if (Bw[vw].draws++, Bw[vw].faces += Sw, null === ow.terrain) return;
      if (nw.R.context = ww, !ow.firstDraw) {
        ow.firstDraw = !0, Od(ww, Kw, ow), Sd || (Sd = !0, Pw(function(ww) {
          var dw;
          const xw = ww.getParameter(nw.l.DEPTH_FUNC),
            sw = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Kw = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ww && ww.getParameter(nw.l.DRAW_FRAMEBUFFER_BINDING)) {
            const dw = ww;
            Kw = dw.getFramebufferAttachmentParameter(nw.l.DRAW_FRAMEBUFFER, nw.l.DEPTH_ATTACHMENT, nw.l.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(dw.getFramebufferAttachmentParameter(nw.l.DRAW_FRAMEBUFFER,nw.l.DEPTH_ATTACHMENT,nw.l.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(dw.getFramebufferAttachmentParameter(nw.l.DRAW_FRAMEBUFFER,nw.l.DEPTH_ATTACHMENT,nw.l.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const ow = ww.getParameter(nw.l.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(dw=sw[xw])&&void 0!==dw?dw:`0x${xw.toString(16)}`} clear ${ow}${516===xw||518===xw?" (reverse-Z)":""}, samples ${String(ww.getParameter(nw.l.SAMPLES))}, ${Kw}`
        }(ww)));
        const xw = ww.getError();
        xw !== nw.l.NO_ERROR && Xw.gl < zw.b && (Xw.gl++, Pw(`GL error 0x${xw.toString(16)} after program ${(0,nw.$)(ow)}'s first terrain draw (${dw})`))
      }
      const Cw = nw.R.pendingCheck;
      null !== Cw && (Cw.terrainDraws++, Cw.draws.length < zw.d && fw(ww, Kw, ow, dw, Ow, Ww))
    }
    let Sd = !1;
    const Cd = new WeakSet;
    var Hd = xw(7586),
      bd = xw(8251);
    const md = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Dd = !1;
    const Yd = new WeakSet,
      td = new WeakMap,
      cd = new WeakMap,
      Md = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let nd = 0,
      Vd = !1,
      Id = null,
      Nd = {
        draws: 0,
        faces: 0
      };

    function Pd(ww) {
      const dw = globalThis[ww];
      return null === dw || void 0 === dw ? void 0 : dw.prototype
    }

    function yd(ww) {
      return ww && "function" === typeof ww[Symbol.iterator] ? [...ww].sort().join(" ") : ""
    }

    function Ed(ww, dw) {
      const xw = null !== ww && void 0 !== ww ? ww : {},
        sw = null !== dw && void 0 !== dw ? dw : Object.keys(Object.getPrototypeOf(xw)).concat(Object.keys(xw));
      return [...new Set(sw)].filter((ww => "number" === typeof xw[ww])).map((ww => `${ww} ${String(xw[ww])}`)).join(", ")
    }

    function fd(ww, dw) {
      var xw;
      const sw = null !== (xw = dw.vertex) && void 0 !== xw ? xw : {};
      if (sw.module && Yd.has(sw.module)) {
        var Kw;
        const xw = String(null !== (Kw = sw.entryPoint) && void 0 !== Kw ? Kw : "");
        if (xw.startsWith("vs_packed") && td.set(ww, xw), !Vd) {
          var ow, vw, Ow, Ww, Sw;
          Vd = !0;
          const ww = null !== (ow = dw.depthStencil) && void 0 !== ow ? ow : {},
            sw = null !== (vw = dw.multisample) && void 0 !== vw ? vw : {},
            Kw = String(null !== (Ow = ww.depthCompare) && void 0 !== Ow ? Ow : "");
          Pw(`WebGPU terrain pipeline ${xw}: depth ${String(null!==(Ww=ww.format)&&void 0!==Ww?Ww:"none")} ${Kw}${Kw.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Sw=sw.count)&&void 0!==Sw?Sw:1)}`)
        }
      }
    }

    function Jd(ww) {
      (0, zw.l)(ww, "setPipeline", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        return cd.set(this, xw[0]), (0, zw.h)(ww, this, xw)
      }));
      for (const dw of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, zw.l)(ww, dw, (ww => function() {
        const xw = cd.get(this),
          sw = xw ? td.get(xw) : void 0;
        for (var Kw = arguments.length, ow = new Array(Kw), vw = 0; vw < Kw; vw++) ow[vw] = arguments[vw];
        return void 0 !== sw && pd(dw, sw, ow), (0, zw.h)(ww, this, ow)
      }))
    }

    function pd(ww, dw, xw) {
      var sw;
      (Nd.draws++, "draw" === ww || "drawIndexed" === ww) && (Nd.faces += xw[0] * (null !== (sw = xw[1]) && void 0 !== sw ? sw : 1) / 6);
      if (null !== Id && Id.length < zw.d) {
        const sw = ("draw" === ww ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ww ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((dw, sw) => {
          const Kw = ww.endsWith("Indirect") ? xw[1] : xw[sw];
          return `${dw} ${String(null!==Kw&&void 0!==Kw?Kw:"instances"===dw?1:0)}`
        }));
        Id.push(`  ${dw} ${ww} ${sw.join(" ")}`)
      }
    }

    function Td() {
      if (Dd || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Dd = !0, (0, zw.l)(Pd("GPU"), "requestAdapter", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        return (0, zw.h)(ww, this, xw).then((ww => {
          var dw;
          ww ? function(ww) {
            var dw;
            const xw = null !== (dw = ww.info) && void 0 !== dw ? dw : {};
            Pw(`WebGPU adapter ${["vendor","architecture","device","description"].map((ww=>{var dw;return`${ww} "${String(null!==(dw=xw[ww])&&void 0!==dw?dw:"")}"`})).join(" ")}${ww.isFallbackAdapter?" (fallback)":""}`), Pw(`WebGPU adapter features ${yd(ww.features)}`), Pw(`WebGPU adapter limits ${Ed(ww.limits,md)}`), yw(`WebGPU adapter all limits ${Ed(ww.limits,null)}`)
          }(ww) : Pw(`WebGPU requestAdapter(${JSON.stringify(null!==(dw=xw[0])&&void 0!==dw?dw:{})}) gave none`);
          return ww
        }))
      })), (0, zw.l)(Pd("GPUAdapter"), "requestDevice", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        return (0, zw.h)(ww, this, xw).then((ww => (function(ww) {
          Pw(`WebGPU device features ${yd(ww.features)}`), Pw(`WebGPU device limits ${Ed(ww.limits,md)}`), ww.addEventListener("uncapturederror", (ww => {
            if (Md.uncaptured < zw.b) {
              var dw, xw, sw;
              Md.uncaptured++;
              const Kw = ww.error;
              Pw(`WebGPU uncaptured ${null!==(dw=null===Kw||void 0===Kw||null===(xw=Kw.constructor)||void 0===xw?void 0:xw.name)&&void 0!==dw?dw:"error"}: ${Ew(String(null!==(sw=null===Kw||void 0===Kw?void 0:Kw.message)&&void 0!==sw?sw:""),600)}`)
            }
          }));
          const dw = ww.lost;
          null === dw || void 0 === dw || dw.then((ww => {
            var dw;
            Pw(`WebGPU device lost (${String(ww.reason)}): ${Ew(String(null!==(dw=ww.message)&&void 0!==dw?dw:""),600)}`)
          }))
        }(ww), ww)), (ww => {
          throw Pw(`WebGPU requestDevice failed: ${String(ww)}`), ww
        }))
      }));
      const ww = Pd("GPUDevice");
      (0, zw.l)(ww, "createShaderModule", (ww => function() {
        for (var dw, xw, sw = arguments.length, Kw = new Array(sw), ow = 0; ow < sw; ow++) Kw[ow] = arguments[ow];
        const vw = (0, zw.h)(ww, this, Kw);
        return function(ww, dw) {
          const xw = dw.includes("decodeQuad");
          xw && Yd.add(ww);
          const sw = ww.getCompilationInfo;
          null === sw || void 0 === sw || sw.call(ww).then((ww => {
            if (0 === ww.messages.length && !xw) return;
            const dw = {};
            for (const xw of ww.messages) {
              var sw;
              dw[String(xw.type)] = (null !== (sw = dw[String(xw.type)]) && void 0 !== sw ? sw : 0) + 1
            }
            const Kw = ww.messages.map((ww => `${String(ww.type)} ${String(ww.lineNum)}:${String(ww.linePos)} ${String(ww.message)}`)).join("\n");
            Md.compile < zw.b && (Md.compile++, Pw(`WebGPU ${xw?"terrain ":""}shader module compiled: ${JSON.stringify(dw)}${Kw?` first: ${Ew(Kw.split("\n")[0],300)}`:""}`)), Kw && yw(`WebGPU shader module messages:\n${Ew(Kw)}`)
          }))
        }(vw, String(null !== (dw = (null !== (xw = Kw[0]) && void 0 !== xw ? xw : {}).code) && void 0 !== dw ? dw : "")), vw
      })), (0, zw.l)(ww, "createRenderPipeline", (ww => function() {
        for (var dw, xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        const ow = (0, zw.h)(ww, this, sw);
        return fd(ow, null !== (dw = sw[0]) && void 0 !== dw ? dw : {}), ow
      })), (0, zw.l)(ww, "createRenderPipelineAsync", (ww => function() {
        for (var dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        return (0, zw.h)(ww, this, xw).then((ww => {
          var dw;
          return fd(ww, null !== (dw = xw[0]) && void 0 !== dw ? dw : {}), ww
        }), (ww => {
          var dw;
          throw function(ww, dw) {
            var xw, sw, Kw;
            if (Md.rejected >= zw.b) return;
            Md.rejected++;
            const {
              reason: ow,
              message: vw
            } = null !== dw && void 0 !== dw ? dw : {}, Ow = String(null !== (xw = (null !== (sw = ww.vertex) && void 0 !== sw ? sw : {}).entryPoint) && void 0 !== xw ? xw : "");
            Pw(`WebGPU pipeline "${String(null!==(Kw=ww.label)&&void 0!==Kw?Kw:"")}" ${Ow} rejected (${String(null!==ow&&void 0!==ow?ow:"no reason")}): ${Ew(String(null!==vw&&void 0!==vw?vw:dw),600)}`)
          }(null !== (dw = xw[0]) && void 0 !== dw ? dw : {}, ww), ww
        }))
      })), (0, zw.l)(Pd("GPUCanvasContext"), "configure", (ww => function() {
        for (var dw, xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
        const ow = null !== (dw = sw[0]) && void 0 !== dw ? dw : {};
        var vw, Ow;
        nd++ < 3 && Pw(`WebGPU canvas ${String(ow.format)} ${String(null!==(vw=ow.colorSpace)&&void 0!==vw?vw:"srgb")} alpha ${String(null!==(Ow=ow.alphaMode)&&void 0!==Ow?Ow:"opaque")}`);
        return (0, zw.h)(ww, this, sw)
      })), Jd(Pd("GPURenderPassEncoder")), Jd(Pd("GPURenderBundleEncoder"))
    }
    const Ud = 1e4,
      Ad = 6e4,
      jd = 5e3,
      hd = 3e3,
      qd = 100;
    let ud = null,
      rd = !1,
      ld = {
        ...Hd.b
      },
      kd = !1,
      Qd = null,
      Rd = 0,
      zd = () => {};
    const ed = new Promise((ww => {
      zd = ww
    }));

    function Gd() {
      var ww;
      rd || (rd = !0, ld = Object.assign(window.bloxdRenderDebug ??= {
        ...Hd.b
      }, {
        faceCull: "0" === (0, ow.l)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ww = (0, ow.l)("adrenoProbe")) && void 0 !== ww ? ww : ""
      }), Pw("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ew || "undefined" === typeof window || (ew = !0, "undefined" !== typeof WebGL2RenderingContext && Kd(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Kd(WebGLRenderingContext.prototype, !1)), Td(), (0, ow.c)("renderProbe", (() => {
        gd("console")
      })), Bd(), setInterval(dx, jd))
    }

    function Fd(ww) {
      var dw, xw;
      Gd(), ud = null !== (dw = null === ww || void 0 === ww ? void 0 : ww.backend) && void 0 !== dw ? dw : null;
      const sw = `, renderer param ${null!==(xw=(0,ow.l)("renderer"))&&void 0!==xw?xw:"none"}, faceCull ${"0"===ld.faceCull?"off (whole parts)":"on"}, adrenoProbe ${ld.adrenoProbe||"none"}`;
      Pw(`${(0,bd.c)(ww)}${null===ww?"":sw}`)
    }

    function Zd() {
      const ww = performance.now(),
        dw = Xd(ed, Ud, Ad).then((dw => gd(`${Math.round((performance.now()-ww)/1e3)} s after playable${dw?"":", no terrain drawn yet"}`)));
      (0, Kw.e)(Pw, (async () => {
        await dw, await Qd
      }))
    }
    async function Xd(ww, dw, xw) {
      const Kw = (0, sw.e)(xw).then((() => !1));
      return await (0, sw.e)(dw), Promise.race([ww.then((() => !0)), Kw])
    }

    function Bd() {
      requestAnimationFrame((() => {
        Rd++, Bd()
      }))
    }

    function Ld() {
      var ww, dw, xw;
      if (kd) return;
      (kd = !0, Pw(`renderer caps ${null!==(ww=ld.caps)&&void 0!==ww?ww:"(not noted)"}; terrain fetch ${null!==(dw=ld.fetch)&&void 0!==dw?dw:"(not noted)"}`), ld.adrenoProbe) && Pw(`adrenoProbe ${ld.adrenoProbe} asked; in force (storage fetch only): ${null!==(xw=ld.probe)&&void 0!==xw?xw:"(not noted)"}`);
      const sw = nw.R.context;
      if (sw) {
        for (const ww of function(ww) {
            var dw;
            const xw = [],
              sw = ww.getExtension("WEBGL_debug_renderer_info"),
              Kw = sw ? ww.getParameter(sw.UNMASKED_VENDOR_WEBGL) : "(masked)",
              ow = sw ? ww.getParameter(sw.UNMASKED_RENDERER_WEBGL) : "(masked)";
            xw.push(`GL ${String(ww.getParameter(ww.VERSION))} | ${String(ww.getParameter(ww.SHADING_LANGUAGE_VERSION))} | ${String(ww.getParameter(ww.VENDOR))} / ${String(ww.getParameter(ww.RENDERER))}`), xw.push(`GL unmasked ${Kw} / ${ow}`);
            const vw = [
              ["MAX_TEXTURE_SIZE", ww.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ww.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ww.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ww.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ww.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ww.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ww.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ww && vw.push(["MAX_UNIFORM_BLOCK_SIZE", ww.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ww.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ww.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ww.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), xw.push(`GL limits ${vw.map((dw=>{let[xw,sw]=dw;return`${xw} ${String(ww.getParameter(sw))}`})).join(", ")}`);
            const Ow = (dw, xw) => {
              const sw = ww.getShaderPrecisionFormat(dw, ww.HIGH_FLOAT),
                Kw = ww.getShaderPrecisionFormat(dw, ww.HIGH_INT);
              return `${xw} highp float ${sw?`${sw.rangeMin}/${sw.rangeMax}/${sw.precision}`:"?"} int ${Kw?`${Kw.rangeMin}/${Kw.rangeMax}/${Kw.precision}`:"?"}`
            };
            xw.push(`GL precision ${Ow(ww.VERTEX_SHADER,"VS")}, ${Ow(ww.FRAGMENT_SHADER,"FS")}`);
            const Ww = ww.getContextAttributes();
            return xw.push(`GL context ${JSON.stringify(Ww)} drawingBuffer ${ww.drawingBufferWidth}x${ww.drawingBufferHeight}${"drawingBufferFormat"in ww?` format 0x${Number(ww.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ww?` ${String(ww.drawingBufferColorSpace)}`:""}`), xw.push(`GL extensions ${(null!==(dw=ww.getSupportedExtensions())&&void 0!==dw?dw:[]).join(" ")}`), xw
          }(sw)) Pw(ww);
        ! function() {
          if (!nw.R.context) return;
          let ww = 0,
            dw = 0;
          for (const [xw, sw] of nw.W) !sw.gl.isContextLost() && sw.gl.isProgram(xw) && (dw++, Od(sw.gl, xw, sw), null !== sw.terrain && ww++);
          Pw(`programs: ${dw} live of ${nw.W.length} linked, ${ww} packed terrain; CPU page copies ${Math.round(nw.R.shadowBytes/1048576)} MiB (${nw.R.uncopied} over budget)`)
        }()
      }
    }

    function gd(ww) {
      return Qd ??= async function(ww) {
        Ld(), "webgpu" === ud ? (wx(), "1" === ld.slotCheck && Pw("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), ld.slotCheck = "1", await
          function(ww) {
            if (null !== Id) return Promise.resolve();
            const dw = [];
            return Id = dw, new Promise((xw => {
              setTimeout((() => {
                Id = null, Pw(`WebGPU draw ranges (${ww}): ${dw.length} terrain draws recorded in a second (first ${zw.d}; bundles replay without new ones)`);
                for (const ww of dw) Pw(ww);
                xw()
              }), 1e3)
            }))
          }(ww), await async function() {
            if (await (0, Hd.h)(ld, "slotCheck", ["1"], hd, qd), "1" === ld.slotCheck) return void Pw(`slot check: no answer in ${hd} ms (only the storage fetch has one; a later answer logs on its own)`);
            wx()
          }()) : await Rw(ww);
        Pw(`check (${ww}) done: bloxdDebug.save() downloads it all`)
      }(ww).catch((dw => {
        Pw(`check (${ww}) failed: ${String(dw)}`)
      })).finally((() => {
        Qd = null
      })), Qd
    }

    function wx() {
      void 0 !== ld.slotCheck && "1" !== ld.slotCheck && (Pw(ld.slotCheck), delete ld.slotCheck)
    }

    function dx() {
      const ww = ww => Rd ? (ww / Rd).toFixed(1) : "0",
        dw = function() {
          const ww = Nd;
          return Nd = {
            draws: 0,
            faces: 0
          }, ww
        }(),
        xw = function() {
          const ww = Bw;
          return Bw = {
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
          }, ww
        }(),
        sw = function() {
          const ww = Lw;
          return Lw = {
            buffer: 0,
            texture: 0
          }, ww
        }();
      wx(), ("webgpu" === ud ? dw.draws : xw.inst.draws + xw.tex.draws) > 0 && zd();
      const Kw = "webgpu" === ud ? [`terrain ${ww(dw.draws)} draws ${ww(dw.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ww => xw[ww].draws > 0)).map((dw => `${dw} ${ww(xw[dw].draws)} draws ${ww(xw[dw].faces)} faces a frame`));
      Pw(`${Rd} frames: ${Kw.join(", ")||"no draws"}; uploaded ${Math.round(sw.buffer/1024)} KiB to buffers, ${Math.round(sw.texture/1024)} KiB to data textures`), Rd = 0
    }
  },
  8238: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => Mw,
      B: () => mw,
      D: () => tw,
      G: () => vw,
      J: () => Dw,
      N: () => Iw,
      R: () => Nw,
      V: () => Ew,
      W: () => nw,
      Z: () => ow,
      bb: () => Vw,
      e: () => Ww,
      g: () => Sw,
      i: () => Cw,
      l: () => sw,
      o: () => Yw,
      r: () => Ow,
      v: () => Hw,
      w: () => bw,
      x: () => Kw
    });
    const sw = {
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
      Kw = "_vs2fs_location0";

    function ow(ww) {
      return ww.replace(`\nvec3 ${Kw} = vec3(0);\n`, `\nout vec3 ${Kw};\n`)
    }
    const vw = 0,
      Ow = 4,
      Ww = 6,
      Sw = [0, 1, 2, 0, 2, 3],
      Cw = 2048,
      Hw = 4,
      bw = 256,
      mw = 64,
      Dw = 268435456,
      Yw = 65536,
      tw = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Mw(ww) {
      return null === ww.name ? `#${ww.id}` : `#${ww.id} ${ww.name}`
    }
    const nw = [],
      Vw = new WeakMap,
      Iw = new WeakMap,
      Nw = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Pw = 1;
    const yw = new WeakMap;

    function Ew(ww) {
      if (null === ww) return 0;
      let dw = yw.get(ww);
      return void 0 === dw && (dw = Pw++, yw.set(ww, dw)), dw
    }
  },
  8242: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      d: () => ow,
      h: () => vw,
      l: () => Ow
    });
    var sw = xw(8244);
    const Kw = 20,
      ow = 24,
      vw = Reflect.apply;

    function Ow(ww, dw, xw) {
      if (!ww) return;
      const Kw = ww[dw];
      if ("function" === typeof Kw) {
        const ow = xw(Kw);
        ww[dw] = ow, (0, sw.f)(ow, Kw)
      }
    }
  },
  8251: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(6474);

    function Kw(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, sw.e)();
      if (null === ww) return "backend: none picked (no renderer build)";
      const Kw = ww.adapter ? `${ww.adapter.vendor}/${ww.adapter.architecture}` : "none",
        ow = null !== (dw = ww.featureLevel) && void 0 !== dw ? dw : ww.adapter ? "core" : "none",
        vw = null === xw ? "" : `, android_compat_webgpu_v1 ${xw}`;
      return `backend ${ww.backend}: reason ${ww.reason}, source ${ww.source}, adapter ${Kw}, featureLevel ${ow}${vw}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);