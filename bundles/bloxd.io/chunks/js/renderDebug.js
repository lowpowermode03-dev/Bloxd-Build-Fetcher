export const id = 67;
export const ids = [67];
export const modules = {
  8266: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm
    });
    var dm = Um(14),
      xm = Um(17),
      Am = Um(1592),
      Dm = Um(2342);
    const Bm = 3e4,
      Pm = 1e3;

    function Lm() {
      return "visible" === document.visibilityState && "inGame" === dm.d.get("gameState") && (0, Am.A)()
    }

    function Fm(mm, Hm) {
      (0, Dm.s)() || function(mm, Hm, Um) {
        let dm = 0;
        const xm = setInterval((() => {
          Hm() && (dm += Pm, dm >= mm && (clearInterval(xm), Um()))
        }), Pm)
      }(Bm, Lm, (() => {
        Hm().then((() => {
          mm(`saved for the player after ${Bm/1e3} s of play`), (0, Dm.F)(), xm.l.Oh("chat", {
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
  8259: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      installRenderDebug: () => EH,
      renderDebugPlayable: () => WH,
      startRenderDebug: () => VH,
      waitForDraw: () => OH
    });
    var dm = Um(2400),
      xm = Um(8266),
      Am = Um(2342);
    const Dm = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Bm(mm) {
      return 7 & mm
    }

    function Pm(mm) {
      return mm >>> 11 & 1
    }

    function Lm(mm) {
      return [1 + (mm >>> 18 & 63), 1 + (mm >>> 24 & 63)]
    }
    const Fm = 9 / 16,
      hm = 7 / 16,
      bm = 9 / 16;

    function am(mm, Hm) {
      const [Um, , dm] = mm, xm = Bm(dm), Am = function(mm, Hm, Um) {
        return Hm + (1 === (22 >>> mm & 1) ? 4 - Um : Um) & 3
      }(xm, Pm(dm), Hm), Dm = xm >>> 1, [am, km] = Lm(Um), Rm = 1 === Am || 2 === Am ? am : 0, lm = Am >= 2 ? km : 0, Im = [63 & Um, Um >>> 6 & 63, Um >>> 12 & 63], Nm = [...Im];
      return Nm[2 === Dm ? 0 : 2] += Rm, Nm[1 === Dm ? 0 : 1] += lm, Nm[1] += function(mm, Hm, Um) {
          if (mm >>> 21 & 1) return 0;
          const dm = Hm >>> 1 !== 1;
          return (dm ? Um >= 2 : 2 === Hm) ? -(mm >>> 12 & 15) / 16 : dm ? (mm >>> 24 & 15) / 16 : 0
        }(dm, xm, Am),
        function(mm, Hm, Um, dm) {
          if (0 === (mm >>> 21 & 1)) return;
          const xm = mm >>> 25 & 15;
          if (0 !== xm) {
            const Am = 3 === (mm >>> 22 & 3),
              Dm = Am ? (3 + 2 * (3 & xm)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & xm],
              Bm = Am ? (5 + 2 * (xm >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][xm >>> 2],
              Pm = (mm >>> 22 & 1 ? Hm >>> 1 === 2 : 1 === (mm >>> 24 & 1)) ? 0 : 2;
            dm[Pm] = Um[Pm] + (dm[Pm] > Um[Pm] ? Bm : Dm)
          }
          if (mm >>> 22 & 1) dm[Hm >>> 1] += 0 === (1 & Hm) ? Fm : -Fm;
          else if (mm >>> 23 & 1) {
            const Hm = mm >>> 24 & 1 ? 2 : 0;
            dm[Hm] = Um[Hm] + (dm[Hm] > Um[Hm] ? bm : hm)
          }
        }(dm, xm, Im, Nm), Nm
    }

    function km(mm) {
      const Hm = Math.max(...Lm(mm[0]));
      return 1 === Hm ? "1" : Hm <= 4 ? "2-4" : Hm <= 16 ? "5-16" : "17-64"
    }
    const Rm = 16;

    function lm(mm) {
      let Hm = 2166136261;
      for (let Um = 0; Um < mm.length; Um++) Hm = Math.imul(Hm ^ mm[Um], 16777619);
      return Hm >>> 0
    }

    function Im(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const dm = Math.max(0, Hm - Um),
        xm = Math.min(mm.length, Hm + Um),
        Am = [];
      for (let Dm = dm; Dm < xm; Dm++) {
        const Um = mm[Dm].toString(16).padStart(2, "0");
        Am.push(Dm === Hm ? `[${Um}]` : Um)
      }
      return Am.join(" ")
    }
    var Nm = Um(8268);
    class sm {
      constructor(mm, Hm) {
        this.print = mm, this.now = Hm, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Gh = [], this.dropped = 0
      }
      line(mm) {
        const Hm = this.now();
        if (Hm - this.second >= 1e3 && (this.second = Hm, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(mm);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${mm} (the last line here: the rest go to bloxdDebug.save())` : mm)
      }
      keep(mm) {
        this.sections++, this.store(mm)
      }
      store(mm) {
        this.Gh.push(`${new Date(Date.now()).toISOString()} ${mm}`), this.Gh.length > 2e4 && (this.Gh.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Gh].join("\n")
      }
    }
    let pm = null;

    function Mm() {
      if (null === pm) {
        const mm = new sm((mm => {
          (0, Am.j)("render", mm)
        }), (() => performance.now()));
        (0, Am.h)("render", (() => mm.dump())), pm = mm
      }
      return pm
    }

    function Km(mm) {
      Mm().line(mm)
    }

    function Qm(mm) {
      Mm().keep(mm)
    }

    function qm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return mm.length <= Hm ? mm : `${mm.slice(0,Hm)}... (${mm.length-Hm} more characters)`
    }

    function cm(mm, Hm, Um, dm, xm, Am) {
      const Dm = Nm.N.pendingCheck;
      if (null === Dm) return;
      const Bm = "undefined" !== typeof WebGL2RenderingContext && mm instanceof WebGL2RenderingContext,
        Pm = {
          gl: mm,
          program: Um,
          call: dm,
          ub: xm,
          instances: Am,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Dm.draws.push(Pm), Bm) try {
        const dm = function(mm) {
          const Hm = [],
            Um = new Map,
            dm = Math.min(16, mm.getParameter(Nm.j.MAX_VERTEX_ATTRIBS));
          for (let xm = 0; xm < dm; xm++) {
            if (!mm.getVertexAttrib(xm, Nm.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const dm = mm.getVertexAttrib(xm, Nm.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Am = mm.getVertexAttribOffset(xm, Nm.j.VERTEX_ATTRIB_ARRAY_POINTER),
              Dm = mm.getVertexAttrib(xm, Nm.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              Bm = mm.getVertexAttrib(xm, Nm.j.VERTEX_ATTRIB_ARRAY_SIZE),
              Pm = mm.getVertexAttrib(xm, Nm.j.VERTEX_ATTRIB_ARRAY_TYPE),
              Lm = "VERTEX_ATTRIB_ARRAY_INTEGER" in mm && mm.getVertexAttrib(xm, Nm.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              Fm = "VERTEX_ATTRIB_ARRAY_DIVISOR" in mm ? mm.getVertexAttrib(xm, Nm.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Um.set(xm, {
              buffer: dm,
              offset: Am,
              stride: Dm
            }), Hm.push(`@${xm} buf#${(0,Nm.Q)(dm)} +${Am} stride ${Dm} ${Bm}x0x${Pm.toString(16)}${Lm?" int":""} div ${Fm}`)
          }
          return {
            lines: Hm,
            byLocation: Um
          }
        }(mm);
        if (Pm.attributes = dm.lines, "inst" === Um.terrain) {
          const {
            group: xm,
            chunk: Bm
          } = function(mm, Hm, Um) {
            const dm = Hm.get(Nm.d),
              xm = mm.getVertexAttrib(Nm.d, Nm.j.CURRENT_VERTEX_ATTRIB),
              Am = dm ? `+${dm.offset}` : xm ? Array.from(xm).slice(0, 3).join(",") : "?";
            let Dm = Um.groups.get(Am);
            return void 0 === Dm && (Dm = Um.groups.size, Um.groups.set(Am, Dm)), {
              group: Dm,
              chunk: Am
            }
          }(mm, dm.byLocation, Dm);
          Pm.group = xm, Pm.chunk = Bm;
          for (const mm of [Nm.E, Nm.q]) {
            var Lm;
            const Hm = null === (Lm = dm.byLocation.get(mm)) || void 0 === Lm ? void 0 : Lm.buffer;
            Hm && Pm.pages.push({
              kind: "buf",
              buffer: Hm
            })
          }! function(mm, Hm, Um, dm, xm, Am, Dm) {
            const Bm = dm.get(Nm.E),
              Pm = Dm.parts.get(Am);
            if (void 0 === Pm && Dm.parts.size >= Nm.s) return;
            const Lm = Math.min(xm, Nm.x, Nm.u - (null !== Pm && void 0 !== Pm ? Pm : 0));
            if (null === Bm || void 0 === Bm || !Bm.buffer || Lm <= 0) return;
            const Fm = Xm(mm, Hm, Um);
            if (!Fm) return;
            const hm = Bm.stride || 12,
              bm = nm(mm, Bm.buffer, Bm.offset, (Lm - 1) * hm + 12),
              am = new DataView(bm.buffer),
              km = function(mm, Hm) {
                const Um = function(mm) {
                    const Hm = Jm.get(mm);
                    if (void 0 !== Hm && (null === Hm || mm.isProgram(Hm))) return Hm;
                    Nm.N.inProbe = !0;
                    let Um = null;
                    try {
                      Um = tm(mm, om, zm, "fed", "the record feed")
                    } finally {
                      Nm.N.inProbe = !1
                    }
                    return Jm.set(mm, Um), Um
                  }(mm),
                  dm = Um ? Cm(mm, Um, Hm, (() => {
                    mm.drawArraysInstanced(Nm.j.POINTS, 0, 1, Hm)
                  }), "decode probe input (the record feed)") : null;
                return dm ? new Uint32Array(dm.buffer) : null
              }(mm, Lm);
            km || Dm.fed.failed++;
            const Rm = Cm(mm, Fm, 4 * Lm, (() => {
              mm.drawArraysInstanced(Nm.j.POINTS, 0, 4, Lm)
            }));
            if (!Rm) return;
            Dm.parts.set(Am, (null !== Pm && void 0 !== Pm ? Pm : 0) + Lm);
            for (let lm = 0; lm < Lm; lm++) {
              const mm = lm * hm,
                Hm = [am.getUint32(mm, !0), am.getUint32(mm + 4, !0), am.getUint32(mm + 8, !0)],
                Um = km ? [km[3 * lm], km[3 * lm + 1], km[3 * lm + 2]] : Hm;
              km && (Dm.fed.records++, Um.some(((mm, Um) => mm !== Hm[Um])) && (Dm.fed.differing++, Dm.fed.first.length < 8 && Dm.fed.first.push(`part ${Am} instance ${lm}: fed ${Um.map(rm).join(" ")} buffer ${Hm.map(rm).join(" ")}`)));
              for (let dm = 0; dm < 4; dm++) {
                const mm = 3 * (4 * lm + dm);
                Dm.vertices.push({
                  record: Um,
                  slot: dm,
                  group: Am,
                  gpu: [Rm[mm], Rm[mm + 1], Rm[mm + 2]]
                })
              }
            }
          }(mm, Hm, Um, dm.byLocation, Am, xm, Dm)
        } else {
          const dm = um(mm, Hm, 16),
            Am = um(mm, Hm, 8);
          for (const mm of [dm, Am]) mm && Pm.pages.push({
            kind: "tex",
            texture: mm
          });
          dm && function(mm, Hm, Um, dm, xm, Am) {
            if (Am.parts.size >= Nm.s) return;
            const Dm = Xm(mm, Hm, Um);
            if (!Dm) return;
            let Bm = 6 * Nm.u;
            const Pm = [];
            for (const [am, km] of xm) {
              const mm = Math.min(km, Bm, Math.max(6, 6 * Math.floor(Nm.u / xm.length)));
              mm > 0 && (Pm.push([am, mm]), Bm -= mm)
            }
            const Lm = Pm.reduce(((mm, Hm) => {
                let [, Um] = Hm;
                return mm + Um
              }), 0),
              Fm = Cm(mm, Dm, Lm, (() => {
                for (const [Hm, Um] of Pm) mm.drawArrays(Nm.j.POINTS, Hm, Um)
              }));
            if (!Fm) return;
            let hm = 0;
            for (const [am, km] of Pm) {
              const Hm = Math.floor(am / 6),
                Um = Math.floor((am + km - 1) / 6) - Hm + 1,
                xm = Tm(mm, dm, Nm.i, Hm, Um);
              for (let mm = am; mm < am + km; mm++, hm++) {
                var bm;
                const Um = 4 * (Math.floor(mm / 6) - Hm),
                  dm = [xm[Um], xm[Um + 1], xm[Um + 2]];
                Am.parts.set(xm[Um + 3], (null !== (bm = Am.parts.get(xm[Um + 3])) && void 0 !== bm ? bm : 0) + (mm % 6 === 0 ? 1 : 0)), Am.vertices.push({
                  record: dm,
                  slot: Nm.g[mm % 6],
                  group: xm[Um + 3],
                  gpu: [Fm[3 * hm], Fm[3 * hm + 1], Fm[3 * hm + 2]]
                })
              }
            }
          }(mm, Hm, Um, dm, xm, Dm)
        }
      } catch (Fm) {
        Km(`decode probe failed on program ${(0,Nm._)(Um)}: ${String(Fm)}`)
      }
    }

    function Xm(mm, Hm, Um) {
      if (void 0 !== Um.probe) return Um.probe && jm(mm, Hm, Um.probe), Um.probe;
      Um.probe = null, Nm.N.inProbe = !0;
      try {
        Um.probe = function(mm, Hm) {
          return tm(mm, (0, Nm.W)(Hm.vertex), Hm.fragment, Nm.w, `program ${(0,Nm._)(Hm)}'s twin`)
        }(mm, Um)
      } finally {
        Nm.N.inProbe = !1
      }
      return Um.probe && jm(mm, Hm, Um.probe), Um.probe
    }

    function tm(mm, Hm, Um, dm, xm) {
      const Am = [mm.createShader(Nm.j.VERTEX_SHADER), mm.createShader(Nm.j.FRAGMENT_SHADER)],
        Dm = mm.createProgram();
      if (!Dm || !Am[0] || !Am[1]) return null;
      mm.shaderSource(Am[0], Hm), mm.shaderSource(Am[1], Um);
      for (const Pm of Am) mm.compileShader(Pm), mm.attachShader(Dm, Pm);
      mm.transformFeedbackVaryings(Dm, [dm], Nm.j.INTERLEAVED_ATTRIBS), mm.linkProgram(Dm);
      for (const Pm of Am) mm.deleteShader(Pm);
      var Bm;
      return mm.getProgramParameter(Dm, Nm.j.LINK_STATUS) ? Dm : (Km(`decode probe: ${xm} failed to link: ${qm(null!==(Bm=mm.getProgramInfoLog(Dm))&&void 0!==Bm?Bm:"",300)}`), mm.deleteProgram(Dm), null)
    }

    function jm(mm, Hm, Um) {
      const dm = mm.getProgramParameter(Hm, Nm.j.ACTIVE_UNIFORM_BLOCKS);
      for (let Bm = 0; Bm < dm; Bm++) {
        const dm = mm.getActiveUniformBlockName(Hm, Bm),
          xm = null === dm ? Nm.j.INVALID_INDEX : mm.getUniformBlockIndex(Um, dm);
        xm !== Nm.j.INVALID_INDEX && mm.uniformBlockBinding(Um, xm, mm.getActiveUniformBlockParameter(Hm, Bm, Nm.j.UNIFORM_BLOCK_BINDING))
      }
      const xm = mm.getParameter(Nm.j.CURRENT_PROGRAM);
      mm.useProgram(Um);
      const Am = mm.getProgramParameter(Hm, Nm.j.ACTIVE_UNIFORMS),
        Dm = mm.getActiveUniforms(Hm, [...Array(Am).keys()], Nm.j.UNIFORM_BLOCK_INDEX);
      for (let Bm = 0; Bm < Am; Bm++) {
        const dm = mm.getActiveUniform(Hm, Bm);
        if (!dm || -1 !== Dm[Bm]) continue;
        const xm = dm.name.replace(/\[0\]$/, "");
        for (let Am = 0; Am < dm.size; Am++) {
          const Dm = dm.size > 1 ? `${xm}[${Am}]` : dm.name,
            Bm = mm.getUniformLocation(Hm, Dm),
            Pm = mm.getUniformLocation(Um, Dm);
          Bm && Pm && Zm(mm, Pm, dm.type, mm.getUniform(Hm, Bm))
        }
      }
      mm.useProgram(xm)
    }

    function Zm(mm, Hm, Um, dm) {
      const xm = ArrayBuffer.isView(dm) ? Array.from(dm) : [Number(dm)];
      switch (Um) {
        case Nm.j.FLOAT:
          return void mm.uniform1f(Hm, xm[0]);
        case Nm.j.FLOAT_VEC2:
          return void mm.uniform2fv(Hm, xm);
        case Nm.j.FLOAT_VEC3:
          return void mm.uniform3fv(Hm, xm);
        case Nm.j.FLOAT_VEC4:
          return void mm.uniform4fv(Hm, xm);
        case Nm.j.FLOAT_MAT3:
          return void mm.uniformMatrix3fv(Hm, !1, xm);
        case Nm.j.FLOAT_MAT4:
          return void mm.uniformMatrix4fv(Hm, !1, xm);
        case Nm.j.UNSIGNED_INT:
          return void mm.uniform1ui(Hm, xm[0]);
        case Nm.j.UNSIGNED_INT_VEC2:
          return void mm.uniform2uiv(Hm, xm);
        case Nm.j.UNSIGNED_INT_VEC3:
          return void mm.uniform3uiv(Hm, xm);
        case Nm.j.UNSIGNED_INT_VEC4:
          return void mm.uniform4uiv(Hm, xm);
        case Nm.j.INT_VEC2:
          return void mm.uniform2iv(Hm, xm);
        case Nm.j.INT_VEC3:
          return void mm.uniform3iv(Hm, xm);
        case Nm.j.INT_VEC4:
          return void mm.uniform4iv(Hm, xm);
        default:
          mm.uniform1i(Hm, xm[0])
      }
    }

    function Cm(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Am = mm.getParameter(Nm.j.CURRENT_PROGRAM),
        Dm = mm.getParameter(Nm.j.TRANSFORM_FEEDBACK_BINDING),
        Bm = mm.getParameter(Nm.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Pm = mm.getParameter(Nm.j.COPY_READ_BUFFER_BINDING),
        Lm = mm.isEnabled(Nm.j.RASTERIZER_DISCARD),
        Fm = mm.createTransformFeedback(),
        hm = mm.createBuffer();
      Nm.N.inProbe = !0;
      try {
        const Am = mm.getError();
        Am !== Nm.j.NO_ERROR && Km(`GL error 0x${Am.toString(16)} pending before the decode probe (the renderer's)`), mm.useProgram(Hm), mm.bindTransformFeedback(Nm.j.TRANSFORM_FEEDBACK, Fm), mm.bindBuffer(Nm.j.TRANSFORM_FEEDBACK_BUFFER, hm), mm.bufferData(Nm.j.TRANSFORM_FEEDBACK_BUFFER, 12 * Um, Nm.j.STREAM_READ), mm.bindBufferBase(Nm.j.TRANSFORM_FEEDBACK_BUFFER, 0, hm), mm.enable(Nm.j.RASTERIZER_DISCARD), mm.beginTransformFeedback(Nm.j.POINTS), dm(), mm.endTransformFeedback(), mm.bindBufferBase(Nm.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Dm = mm.getError();
        if (Dm !== Nm.j.NO_ERROR) return Km(`${xm}: GL error 0x${Dm.toString(16)} on the feedback draw`), null;
        const Bm = new Float32Array(3 * Um);
        return mm.bindBuffer(Nm.j.COPY_READ_BUFFER, hm), mm.getBufferSubData(Nm.j.COPY_READ_BUFFER, 0, Bm), Bm
      } finally {
        Lm || mm.disable(Nm.j.RASTERIZER_DISCARD), mm.bindTransformFeedback(Nm.j.TRANSFORM_FEEDBACK, Dm), mm.bindBuffer(Nm.j.TRANSFORM_FEEDBACK_BUFFER, Bm), mm.bindBuffer(Nm.j.COPY_READ_BUFFER, Pm), mm.deleteTransformFeedback(Fm), mm.deleteBuffer(hm), mm.useProgram(Am), Nm.N.inProbe = !1
      }
    }

    function nm(mm, Hm, Um, dm) {
      const xm = mm.getParameter(Nm.j.COPY_READ_BUFFER_BINDING),
        Am = new Uint8Array(dm);
      return mm.bindBuffer(Nm.j.COPY_READ_BUFFER, Hm), mm.getBufferSubData(Nm.j.COPY_READ_BUFFER, Um, Am), mm.bindBuffer(Nm.j.COPY_READ_BUFFER, xm), Am
    }
    const om = `#version 300 es\nlayout(location = ${Nm.E}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      zm = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Jm = new WeakMap;

    function um(mm, Hm, Um) {
      const dm = mm.getProgramParameter(Hm, Nm.j.ACTIVE_UNIFORMS),
        xm = mm.getParameter(Nm.j.ACTIVE_TEXTURE);
      try {
        for (let xm = 0; xm < dm; xm++) {
          const dm = mm.getActiveUniform(Hm, xm);
          if ((null === dm || void 0 === dm ? void 0 : dm.type) !== Nm.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const Am = mm.getUniformLocation(Hm, dm.name),
            Dm = Am ? mm.getUniform(Hm, Am) : -1;
          if (Dm < 0) continue;
          mm.activeTexture(Nm.j.TEXTURE0 + Dm);
          const Bm = mm.getParameter(Nm.j.TEXTURE_BINDING_2D);
          if (Bm && Nm.J.get(Bm) === Um) return Bm
        }
        return null
      } finally {
        mm.activeTexture(xm)
      }
    }

    function Tm(mm, Hm, Um, dm, xm) {
      const Am = new Uint32Array(4 * xm),
        Dm = mm.getParameter(Nm.j.READ_FRAMEBUFFER_BINDING),
        Bm = mm.createFramebuffer();
      mm.bindFramebuffer(Nm.j.READ_FRAMEBUFFER, Bm), mm.framebufferTexture2D(Nm.j.READ_FRAMEBUFFER, Nm.j.COLOR_ATTACHMENT0, Nm.j.TEXTURE_2D, Hm, 0);
      try {
        let Hm = 0;
        for (; Hm < xm;) {
          const Dm = dm + Hm,
            Bm = Dm % Um,
            Pm = Math.min(xm - Hm, Um - Bm);
          mm.readPixels(Bm, Math.floor(Dm / Um), Pm, 1, Nm.j.RGBA_INTEGER, Nm.j.UNSIGNED_INT, Am.subarray(4 * Hm, 4 * (Hm + Pm))), Hm += Pm
        }
      } finally {
        mm.bindFramebuffer(Nm.j.READ_FRAMEBUFFER, Dm), mm.deleteFramebuffer(Bm)
      }
      return Am
    }

    function em(mm, Hm, Um) {
      let dm = 0,
        xm = 0;
      for (let Pm = 0; Pm < Hm.bytes.length; Pm += Nm.n) {
        dm++;
        const mm = Math.min(Pm + Nm.n, Hm.bytes.length);
        lm(Hm.bytes.subarray(Pm, mm)) !== lm(Um.subarray(Pm, mm)) && xm++
      }
      const Am = `${mm} ${Hm.bytes.length} B cpu ${lm(Hm.bytes).toString(16)} gpu ${lm(Um).toString(16)}, ${xm}/${dm} blocks differ${Hm.missed?`, ${Hm.missed} GPU-side writes uncopied`:""}`;
      if (0 === xm) return Am;
      const {
        count: Dm,
        offsets: Bm
      } = function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const dm = Math.min(mm.length, Hm.length);
        let xm = Math.abs(mm.length - Hm.length);
        const Am = [];
        for (let Dm = 0; Dm < dm; Dm++) mm[Dm] !== Hm[Dm] && (xm++, Am.length < Um && Am.push(Dm));
        return {
          count: xm,
          offsets: Am
        }
      }(Hm.bytes, Um);
      return Qm([`${Am}: ${Dm} bytes differ`, ...Bm.map((mm => `  +${mm}: cpu ${Im(Hm.bytes,mm)} | gpu ${Im(Um,mm)}`))].join("\n")), `${Am}: ${Dm} bytes differ, first at ${Bm.join(", ")} (context in the saved file)`
    }

    function Sm(mm) {
      if (0 === mm.vertices.length) return void Km(`decode probe (${mm.reason}): no terrain draw probed (${mm.draws.length} seen)`);
      const Hm = function(mm) {
          const Hm = new Map;
          for (const dm of mm) {
            const mm = Hm.get(dm.group);
            mm ? mm.push(dm) : Hm.set(dm.group, [dm])
          }
          const Um = {
            vertices: mm.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [dm, xm] of Hm) {
            const mm = new Map,
              Hm = xm.map((Hm => {
                const Um = am(Hm.record, Hm.slot),
                  dm = [Hm.gpu[0] - Um[0], Hm.gpu[1] - Um[1], Hm.gpu[2] - Um[2]],
                  xm = dm.map((mm => Math.round(64 * mm))).join(","),
                  Am = mm.get(xm);
                return Am ? Am.count++ : mm.set(xm, {
                  count: 1,
                  offset: dm
                }), Um
              }));
            let Am = [0, 0, 0],
              Dm = 0;
            for (const Um of mm.values()) Um.count > Dm && (Dm = Um.count, Am = Um.offset);
            Um.translations.set(dm, Am), xm.forEach(((mm, dm) => {
              var xm;
              const Dm = [Hm[dm][0] + Am[0], Hm[dm][1] + Am[1], Hm[dm][2] + Am[2]];
              if (Dm.every(((Hm, Um) => {
                  return dm = mm.gpu[Um], xm = Hm, Math.abs(dm - xm) <= Math.max(.001, 1e-6 * Math.abs(xm));
                  var dm, xm
                }))) return;
              Um.mismatches++, Um.byDirection[Bm(mm.record[2])]++, Um.byDiagonal[Pm(mm.record[2])]++;
              const Lm = km(mm.record);
              Um.byBand[Lm] = (null !== (xm = Um.byBand[Lm]) && void 0 !== xm ? xm : 0) + 1, Um.first.length < Rm && Um.first.push({
                ...mm,
                expected: Dm
              })
            }))
          }
          return Um
        }(mm.vertices),
        Um = Hm.byDirection.map(((mm, Hm) => mm ? `${Dm[Hm]} ${mm}` : "")).filter(Boolean).join(" "),
        dm = Object.entries(Hm.byBand).map((mm => {
          let [Hm, Um] = mm;
          return `${Hm}: ${Um}`
        })).join(" ");
      if (Km(`decode probe (${mm.reason}): ${Hm.mismatches}/${Hm.vertices} vertices differ from the CPU decode over ${mm.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Hm.mismatches ? ` by direction [${Um}] diagonal [0: ${Hm.byDiagonal[0]} 1: ${Hm.byDiagonal[1]}] extent [${dm}]` : "")), mm.fed.records > 0 || mm.fed.failed > 0) {
        Km(`decode probe input: ${mm.fed.differing}/${mm.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (mm.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (mm.fed.failed ? `; the feed failed on ${mm.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Hm of mm.fed.first) Km(`  ${Hm}`)
      }
      for (const xm of Hm.first) {
        const [mm, Hm, Um] = xm.record;
        Km(`  mismatch part ${xm.group} r0 ${mm.toString(16)} r1 ${Hm.toString(16)} r2 ${Um.toString(16)} slot ${xm.slot} (${Dm[Bm(Um)]}): expected ${xm.expected.map(gm).join(",")} gpu ${xm.gpu.map(gm).join(",")}`)
      }
      Qm(`decode probe translations: ${[...Hm.translations].map((mm=>{let[Hm,Um]=mm;return`${Hm}: ${Um.map(gm).join(",")}`})).join("; ")}`)
    }

    function rm(mm) {
      return mm.toString(16)
    }

    function gm(mm) {
      return Number.isInteger(mm) ? String(mm) : mm.toFixed(3)
    }

    function ym(mm) {
      return null !== Nm.N.pendingCheck ? Promise.resolve() : new Promise((Hm => {
        let Um = !1;
        const dm = {
          reason: mm,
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
        Nm.N.pendingCheck = dm;
        const xm = () => {
            Nm.N.pendingCheck = null;
            try {
              ! function(mm) {
                Km(`draw ranges (${mm.reason}): ${mm.terrainDraws} terrain draws in the frame, the first ${mm.draws.length} here`);
                for (const Hm of mm.draws) {
                  const mm = Hm.ub.slice(0, 8).map((mm => {
                      let [Hm, Um] = mm;
                      return `${Hm}+${Um}`
                    })).join(" "),
                    Um = Hm.ub.length > 8 ? ` (+${Hm.ub.length-8} ranges)` : "";
                  Km(`  ${(0,Nm._)(Hm.program)} ${Hm.program.terrain} ${Hm.call} ${mm}${Um} x${Hm.instances}${Hm.group>=0?` part ${Hm.group} chunk ${Hm.chunk}`:""} | ${Hm.attributes.join(" | ")}`)
                }
              }(dm), Sm(dm);
              dm.draws.some((mm => "undefined" !== typeof WebGL2RenderingContext && mm.gl instanceof WebGL2RenderingContext)) || 0 === dm.draws.length ? function(mm) {
                const Hm = [],
                  Um = new Map;
                for (const dm of mm)
                  if ("undefined" !== typeof WebGL2RenderingContext && dm.gl instanceof WebGL2RenderingContext)
                    for (const mm of dm.pages) Um.set("buf" === mm.kind ? mm.buffer : mm.texture, {
                      page: mm,
                      gl: dm.gl
                    });
                for (const [dm, {
                    page: xm,
                    gl: Am
                  }] of Um) {
                  const mm = Nm.bb.get(dm);
                  if (!mm) {
                    Hm.push(`${xm.kind}#${(0,Nm.Q)(dm)}: no CPU copy (${Nm.N.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === xm.kind) {
                    Hm.push(em(`buf#${mm.id}`, mm, nm(Am, xm.buffer, 0, mm.bytes.length)));
                    continue
                  }
                  const Um = Tm(Am, xm.texture, mm.width, 0, mm.width * mm.height),
                    Dm = 16 === mm.texelBytes ? new Uint8Array(Um.buffer) : new Uint8Array(new Uint16Array(Um).buffer);
                  Hm.push(em(`tex#${mm.id} (${16===mm.texelBytes?"records":"light"})`, mm, Dm))
                }
                for (const dm of Hm) Km(`page readback ${dm}`)
              }(dm.draws) : Km("page readback: none on WebGL1 (no buffer readback)")
            } catch (mm) {
              Km(`check failed: ${String(mm)}`)
            }
            Hm()
          },
          Am = () => {
            if (dm.draws.length > 0 && !Um) return Um = !0, void setTimeout(xm, 0);
            Um || requestAnimationFrame(Am)
          };
        requestAnimationFrame(Am), setTimeout((() => {
          Um || (Um = !0, xm())
        }), 5e3)
      }))
    }
    var Em = Um(8273);
    let Vm = !1;
    const Wm = new WeakMap,
      Om = new WeakMap,
      fm = new WeakMap,
      Gm = {
        gl: 0,
        lost: 0
      };
    let wm = {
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
      Ym = {
        buffer: 0,
        texture: 0
      },
      im = 0;

    function mH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (mm instanceof ArrayBuffer) return new Uint8Array(mm, Hm, Um || void 0);
      if (!ArrayBuffer.isView(mm)) return null;
      const dm = "BYTES_PER_ELEMENT" in mm ? mm.BYTES_PER_ELEMENT : 1,
        xm = mm.byteOffset + Hm * dm,
        Am = Um ? Um * dm : mm.byteLength - Hm * dm;
      return new Uint8Array(mm.buffer, xm, Math.max(0, Am))
    }

    function HH(mm, Hm) {
      const Um = function(mm) {
        switch (mm) {
          case Nm.j.ARRAY_BUFFER:
            return Nm.j.ARRAY_BUFFER_BINDING;
          case Nm.j.ELEMENT_ARRAY_BUFFER:
            return Nm.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case Nm.j.COPY_READ_BUFFER:
            return Nm.j.COPY_READ_BUFFER_BINDING;
          case Nm.j.COPY_WRITE_BUFFER:
            return Nm.j.COPY_WRITE_BUFFER_BINDING;
          case Nm.j.UNIFORM_BUFFER:
            return Nm.j.UNIFORM_BUFFER_BINDING;
          case Nm.j.PIXEL_UNPACK_BUFFER:
            return Nm.j.PIXEL_UNPACK_BUFFER_BINDING;
          case Nm.j.TRANSFORM_FEEDBACK_BUFFER:
            return Nm.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Hm);
      return Um ? mm.getParameter(Um) : null
    }

    function UH(mm) {
      const Hm = Nm.bb.get(mm);
      Hm && (Nm.N.shadowBytes -= Hm.bytes.length, Nm.bb.delete(mm))
    }

    function dH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      UH(mm), Nm.N.shadowBytes + Hm > Nm.G ? Nm.N.uncopied++ : (Nm.N.shadowBytes += Hm, Nm.bb.set(mm, {
        id: (0, Nm.Q)(mm),
        bytes: new Uint8Array(Hm),
        width: Um,
        height: dm,
        texelBytes: xm,
        missed: 0
      }))
    }

    function xH(mm, Hm) {
      for (const Um of ["deleteBuffer", "deleteTexture"])(0, Em.m)(mm, Um, (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        return Um[0] && UH(Um[0]), (0, Em.j)(mm, this, Um)
      }));
      (0, Em.m)(mm, "shaderSource", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        return Um[0] && "string" === typeof Um[1] && Wm.set(Um[0], Um[1]), (0, Em.j)(mm, this, Um)
      })), (0, Em.m)(mm, "attachShader", (mm => function() {
        for (var Hm, Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
        const Am = dm[0],
          Dm = null !== (Hm = Om.get(Am)) && void 0 !== Hm ? Hm : [];
        return Dm.push(dm[1]), Om.set(Am, Dm), (0, Em.j)(mm, this, dm)
      })), (0, Em.m)(mm, "linkProgram", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        const xm = (0, Em.j)(mm, this, Um);
        return Nm.N.inProbe || function(mm, Hm) {
          var Um, dm, xm;
          "undefined" !== typeof HTMLCanvasElement && mm.canvas instanceof HTMLCanvasElement && function(mm) {
            if (FH.has(mm)) return;
            FH.add(mm);
            for (const Hm of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) mm.addEventListener(Hm, (mm => {
              Gm.lost < Em.e && (Gm.lost++, Km(`${Hm}${"statusMessage"in mm?`: ${String(mm.statusMessage)}`:""}`))
            }))
          }(mm.canvas);
          Nm.N.context ??= mm;
          const Am = null !== (Um = Om.get(Hm)) && void 0 !== Um ? Um : [];
          let Dm = "",
            Bm = "";
          for (const Fm of Am) {
            var Pm;
            const mm = null !== (Pm = Wm.get(Fm)) && void 0 !== Pm ? Pm : "";
            /\bgl_Position\b/.test(mm) ? Dm = mm : Bm = mm
          }
          const Lm = {
            id: (0, Nm.Q)(Hm),
            name: null !== (dm = null === (xm = Nm.A.exec(Dm)) || void 0 === xm ? void 0 : xm[1]) && void 0 !== dm ? dm : null,
            gl: mm,
            vertex: Dm,
            fragment: Bm,
            terrain: DH(Dm),
            checked: !1,
            firstDraw: !1
          };
          if (fm.set(Hm, Lm), Nm.U.push([Hm, Lm]), null !== Lm.terrain) {
            const Hm = Am.map((Hm => {
              var Um;
              return null !== (Um = mm.getShaderInfoLog(Hm)) && void 0 !== Um ? Um : ""
            })).filter((mm => "" !== mm.trim()));
            Hm.length > 0 && Qm(`program ${(0,Nm._)(Lm)} (${Lm.terrain}) shader logs:\n${qm(Hm.join("\n"))}`)
          }
        }(this, Um[0]), xm
      })), (0, Em.m)(mm, "bufferData", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        const xm = (0, Em.j)(mm, this, Um);
        if (!Nm.N.inProbe) {
          const mm = HH(this, Um[0]);
          if (mm) {
            var Am, Dm, Bm;
            const Hm = "number" === typeof Um[1] ? null : mH(Um[1], null !== (Am = Um[3]) && void 0 !== Am ? Am : 0, null !== (Dm = Um[4]) && void 0 !== Dm ? Dm : 0);
            var Pm;
            if (dH(mm, "number" === typeof Um[1] ? Um[1] : null !== (Bm = null === Hm || void 0 === Hm ? void 0 : Hm.length) && void 0 !== Bm ? Bm : 0), Hm) null === (Pm = Nm.bb.get(mm)) || void 0 === Pm || Pm.bytes.set(Hm)
          }
        }
        return xm
      })), (0, Em.m)(mm, "bufferSubData", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        const xm = (0, Em.j)(mm, this, Um);
        if (!Nm.N.inProbe) {
          var Am, Dm;
          const mm = HH(this, Um[0]),
            Hm = mm ? Nm.bb.get(mm) : void 0,
            dm = mH(Um[2], null !== (Am = Um[3]) && void 0 !== Am ? Am : 0, null !== (Dm = Um[4]) && void 0 !== Dm ? Dm : 0);
          if (Hm && dm) {
            const mm = Um[1];
            Hm.bytes.set(dm.subarray(0, Math.max(0, Hm.bytes.length - mm)), mm), AH("buffer", Hm, mm, dm.length)
          }
        }
        return xm
      })), Hm && ((0, Em.m)(mm, "copyBufferSubData", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        const xm = (0, Em.j)(mm, this, Um);
        if (!Nm.N.inProbe) {
          const [mm, Hm, dm, xm, Am] = Um, Dm = HH(this, mm), Bm = HH(this, Hm), Pm = Dm ? Nm.bb.get(Dm) : void 0, Lm = Bm ? Nm.bb.get(Bm) : void 0;
          Lm && (Pm ? Lm.bytes.set(Pm.bytes.slice(dm, dm + Am), xm) : Lm.missed++)
        }
        return xm
      })), (0, Em.m)(mm, "texStorage2D", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        const xm = (0, Em.j)(mm, this, Um),
          [, , Am, Dm, Bm] = Um;
        if (!Nm.N.inProbe && (Am === Nm.j.RGBA32UI || Am === Nm.j.RGBA16UI)) {
          const mm = this.getParameter(Nm.j.TEXTURE_BINDING_2D),
            Hm = Am === Nm.j.RGBA32UI ? 16 : 8;
          mm && (Nm.J.set(mm, Hm), dH(mm, Dm * Bm * Hm, Dm, Bm, Hm))
        }
        return xm
      })), (0, Em.m)(mm, "texSubImage2D", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        const xm = (0, Em.j)(mm, this, Um);
        return !Nm.N.inProbe && Um.length >= 9 && Um[0] === Nm.j.TEXTURE_2D && 0 === Um[1] && function(mm, Hm) {
          var Um;
          const dm = mm.getParameter(Nm.j.TEXTURE_BINDING_2D),
            xm = dm ? Nm.bb.get(dm) : void 0;
          if (!xm) return;
          const [, , Am, Dm, Bm, Pm] = Hm;
          let Lm = mH(Hm[8], null !== (Um = Hm[9]) && void 0 !== Um ? Um : 0);
          if (null === Lm && "number" === typeof Hm[8]) {
            const Um = HH(mm, Nm.j.PIXEL_UNPACK_BUFFER),
              dm = Um ? Nm.bb.get(Um) : void 0;
            Lm = dm ? dm.bytes.subarray(Hm[8]) : null
          }
          if (null === Lm) return void xm.missed++;
          const Fm = mm.getParameter(Nm.j.UNPACK_ROW_LENGTH) || Bm,
            hm = mm.getParameter(Nm.j.UNPACK_SKIP_ROWS),
            bm = mm.getParameter(Nm.j.UNPACK_SKIP_PIXELS),
            am = xm.texelBytes;
          for (let km = 0; km < Pm; km++) {
            const mm = ((hm + km) * Fm + bm) * am,
              Hm = ((Dm + km) * xm.width + Am) * am;
            xm.bytes.set(Lm.subarray(mm, mm + Bm * am), Hm)
          }
          AH("texture", xm, (Dm * xm.width + Am) * am, Bm * Pm * am)
        }(this, Um), xm
      })), (0, Em.m)(mm, "copyTexSubImage2D", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        const xm = Um[0] === Nm.j.TEXTURE_2D ? this.getParameter(Nm.j.TEXTURE_BINDING_2D) : null,
          Am = xm ? Nm.bb.get(xm) : void 0;
        return Am && Am.missed++, (0, Em.j)(mm, this, Um)
      })));
      for (const Um of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Em.m)(mm, Um, (mm => function() {
        for (var Hm = arguments.length, dm = new Array(Hm), xm = 0; xm < Hm; xm++) dm[xm] = arguments[xm];
        const Am = (0, Em.j)(mm, this, dm);
        return Nm.N.inProbe || PH(this, Um, dm), Am
      }));
      (0, Em.m)(mm, "getExtension", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        const xm = (0, Em.j)(mm, this, Um);
        return xm && "object" === typeof xm && function(mm, Hm, Um) {
          const dm = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Hm in dm) || Um.bloxdRenderDebug) return;
          Um.bloxdRenderDebug = !0;
          for (const xm of dm[Hm]) {
            const Hm = Um[xm];
            "function" === typeof Hm && (Um[xm] = function() {
              for (var dm = arguments.length, Am = new Array(dm), Dm = 0; Dm < dm; Dm++) Am[Dm] = arguments[Dm];
              const Bm = (0, Em.j)(Hm, Um, Am);
              return Nm.N.inProbe || PH(mm, xm, Am), Bm
            })
          }
        }(this, Um[0], xm), xm
      }))
    }

    function AH(mm, Hm, Um, dm) {
      Ym[mm] += dm, im < 32 && Hm.bytes.length >= 1 << 20 && (im++, Qm(`upload ${mm} #${Hm.id} +${Um} ${dm} B`))
    }

    function DH(mm) {
      if (!mm.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(mm) || /in uvec3 _p2vs_location0\b/.test(mm) ? "inst" : "tex"
    }

    function BH(mm, Hm, Um) {
      var dm;
      if (Um.checked) return;
      Um.checked = !0;
      const xm = mm.getProgramParameter(Hm, Nm.j.LINK_STATUS),
        Am = (null !== (dm = mm.getProgramInfoLog(Hm)) && void 0 !== dm ? dm : "").trim();
      var Dm;
      null === Um.terrain && xm || (Km(`program ${(0,Nm._)(Um)} ${null!==(Dm=Um.terrain)&&void 0!==Dm?Dm:"other"} link ${xm?"ok":"FAILED"}${Am?`: ${qm(Am,300)}`:""}`), Am && Qm(`program ${(0,Nm._)(Um)} link log:\n${qm(Am)}`))
    }

    function PH(mm, Hm, Um) {
      var dm;
      const xm = mm.getParameter(Nm.j.CURRENT_PROGRAM),
        Am = xm ? fm.get(xm) : void 0;
      if (!xm || !Am) return;
      const Dm = null !== (dm = Am.terrain) && void 0 !== dm ? dm : "other",
        {
          ub: Bm,
          instances: Pm
        } = function(mm, Hm) {
          switch (mm) {
            case "drawArrays":
              return {
                ub: [
                  [Hm[1], Hm[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                ub: [
                  [Hm[1], Hm[2]]
                ], instances: Hm[3]
              };
            case "drawElements":
              return {
                ub: [
                  [0, Hm[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                ub: [
                  [0, Hm[1]]
                ], instances: Hm[4]
              };
            case "multiDrawArraysWEBGL": {
              const mm = Hm[1],
                Um = Hm[3],
                dm = Hm[2],
                xm = Hm[4],
                Am = [];
              for (let Dm = 0; Dm < Hm[5]; Dm++) Am.push([mm[dm + Dm], Um[xm + Dm]]);
              return {
                ub: Am,
                instances: 1
              }
            }
            default:
              return {
                ub: [], instances: 0
              }
          }
        }(Hm, Um),
        Lm = "inst" === Am.terrain ? Pm : Bm.reduce(((mm, Hm) => {
          let [, Um] = Hm;
          return mm + Um
        }), 0) / 6;
      if (wm[Dm].draws++, wm[Dm].faces += Lm, null === Am.terrain) return;
      if (Nm.N.context = mm, !Am.firstDraw) {
        Am.firstDraw = !0, BH(mm, xm, Am), LH || (LH = !0, Km(function(mm) {
          var Hm;
          const Um = mm.getParameter(Nm.j.DEPTH_FUNC),
            dm = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let xm = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in mm && mm.getParameter(Nm.j.DRAW_FRAMEBUFFER_BINDING)) {
            const Hm = mm;
            xm = Hm.getFramebufferAttachmentParameter(Nm.j.DRAW_FRAMEBUFFER, Nm.j.DEPTH_ATTACHMENT, Nm.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Hm.getFramebufferAttachmentParameter(Nm.j.DRAW_FRAMEBUFFER,Nm.j.DEPTH_ATTACHMENT,Nm.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Hm.getFramebufferAttachmentParameter(Nm.j.DRAW_FRAMEBUFFER,Nm.j.DEPTH_ATTACHMENT,Nm.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Am = mm.getParameter(Nm.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Hm=dm[Um])&&void 0!==Hm?Hm:`0x${Um.toString(16)}`} clear ${Am}${516===Um||518===Um?" (reverse-Z)":""}, samples ${String(mm.getParameter(Nm.j.SAMPLES))}, ${xm}`
        }(mm)));
        const Um = mm.getError();
        Um !== Nm.j.NO_ERROR && Gm.gl < Em.e && (Gm.gl++, Km(`GL error 0x${Um.toString(16)} after program ${(0,Nm._)(Am)}'s first terrain draw (${Hm})`))
      }
      const Fm = Nm.N.pendingCheck;
      null !== Fm && (Fm.terrainDraws++, Fm.draws.length < Em.h && cm(mm, xm, Am, Hm, Bm, Pm))
    }
    let LH = !1;
    const FH = new WeakSet;
    var hH = Um(7604),
      bH = Um(8283);
    const aH = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let kH = !1;
    const RH = new WeakSet,
      lH = new WeakMap,
      IH = new WeakMap,
      NH = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let sH = 0,
      pH = !1,
      MH = null,
      KH = {
        draws: 0,
        faces: 0
      };

    function QH(mm) {
      const Hm = globalThis[mm];
      return null === Hm || void 0 === Hm ? void 0 : Hm.prototype
    }

    function qH(mm) {
      return mm && "function" === typeof mm[Symbol.iterator] ? [...mm].sort().join(" ") : ""
    }

    function cH(mm, Hm) {
      const Um = null !== mm && void 0 !== mm ? mm : {},
        dm = null !== Hm && void 0 !== Hm ? Hm : Object.keys(Object.getPrototypeOf(Um)).concat(Object.keys(Um));
      return [...new Set(dm)].filter((mm => "number" === typeof Um[mm])).map((mm => `${mm} ${String(Um[mm])}`)).join(", ")
    }

    function vH(mm, Hm) {
      var Um;
      const dm = null !== (Um = Hm.vertex) && void 0 !== Um ? Um : {};
      if (dm.module && RH.has(dm.module)) {
        var xm;
        const Um = String(null !== (xm = dm.entryPoint) && void 0 !== xm ? xm : "");
        if (Um.startsWith("vs_packed") && lH.set(mm, Um), !pH) {
          var Am, Dm, Bm, Pm, Lm;
          pH = !0;
          const mm = null !== (Am = Hm.depthStencil) && void 0 !== Am ? Am : {},
            dm = null !== (Dm = Hm.multisample) && void 0 !== Dm ? Dm : {},
            xm = String(null !== (Bm = mm.depthCompare) && void 0 !== Bm ? Bm : "");
          Km(`WebGPU terrain pipeline ${Um}: depth ${String(null!==(Pm=mm.format)&&void 0!==Pm?Pm:"none")} ${xm}${xm.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Lm=dm.count)&&void 0!==Lm?Lm:1)}`)
        }
      }
    }

    function XH(mm) {
      (0, Em.m)(mm, "setPipeline", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        return IH.set(this, Um[0]), (0, Em.j)(mm, this, Um)
      }));
      for (const Hm of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Em.m)(mm, Hm, (mm => function() {
        const Um = IH.get(this),
          dm = Um ? lH.get(Um) : void 0;
        for (var xm = arguments.length, Am = new Array(xm), Dm = 0; Dm < xm; Dm++) Am[Dm] = arguments[Dm];
        return void 0 !== dm && tH(Hm, dm, Am), (0, Em.j)(mm, this, Am)
      }))
    }

    function tH(mm, Hm, Um) {
      var dm;
      (KH.draws++, "draw" === mm || "drawIndexed" === mm) && (KH.faces += Um[0] * (null !== (dm = Um[1]) && void 0 !== dm ? dm : 1) / 6);
      if (null !== MH && MH.length < Em.h) {
        const dm = ("draw" === mm ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === mm ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Hm, dm) => {
          const xm = mm.endsWith("Indirect") ? Um[1] : Um[dm];
          return `${Hm} ${String(null!==xm&&void 0!==xm?xm:"instances"===Hm?1:0)}`
        }));
        MH.push(`  ${Hm} ${mm} ${dm.join(" ")}`)
      }
    }

    function jH() {
      if (kH || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      kH = !0, (0, Em.m)(QH("GPU"), "requestAdapter", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        return (0, Em.j)(mm, this, Um).then((mm => {
          var Hm;
          mm ? function(mm) {
            var Hm;
            const Um = null !== (Hm = mm.info) && void 0 !== Hm ? Hm : {};
            Km(`WebGPU adapter ${["vendor","architecture","device","description"].map((mm=>{var Hm;return`${mm} "${String(null!==(Hm=Um[mm])&&void 0!==Hm?Hm:"")}"`})).join(" ")}${mm.isFallbackAdapter?" (fallback)":""}`), Km(`WebGPU adapter features ${qH(mm.features)}`), Km(`WebGPU adapter limits ${cH(mm.limits,aH)}`), Qm(`WebGPU adapter all limits ${cH(mm.limits,null)}`)
          }(mm) : Km(`WebGPU requestAdapter(${JSON.stringify(null!==(Hm=Um[0])&&void 0!==Hm?Hm:{})}) gave none`);
          return mm
        }))
      })), (0, Em.m)(QH("GPUAdapter"), "requestDevice", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        return (0, Em.j)(mm, this, Um).then((mm => (function(mm) {
          Km(`WebGPU device features ${qH(mm.features)}`), Km(`WebGPU device limits ${cH(mm.limits,aH)}`), mm.addEventListener("uncapturederror", (mm => {
            if (NH.uncaptured < Em.e) {
              var Hm, Um, dm;
              NH.uncaptured++;
              const xm = mm.error;
              Km(`WebGPU uncaptured ${null!==(Hm=null===xm||void 0===xm||null===(Um=xm.constructor)||void 0===Um?void 0:Um.name)&&void 0!==Hm?Hm:"error"}: ${qm(String(null!==(dm=null===xm||void 0===xm?void 0:xm.message)&&void 0!==dm?dm:""),600)}`)
            }
          }));
          const Hm = mm.lost;
          null === Hm || void 0 === Hm || Hm.then((mm => {
            var Hm;
            Km(`WebGPU device lost (${String(mm.reason)}): ${qm(String(null!==(Hm=mm.message)&&void 0!==Hm?Hm:""),600)}`)
          }))
        }(mm), mm)), (mm => {
          throw Km(`WebGPU requestDevice failed: ${String(mm)}`), mm
        }))
      }));
      const mm = QH("GPUDevice");
      (0, Em.m)(mm, "createShaderModule", (mm => function() {
        for (var Hm, Um, dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
        const Dm = (0, Em.j)(mm, this, xm);
        return function(mm, Hm) {
          const Um = Hm.includes("decodeQuad");
          Um && RH.add(mm);
          const dm = mm.getCompilationInfo;
          null === dm || void 0 === dm || dm.call(mm).then((mm => {
            if (0 === mm.messages.length && !Um) return;
            const Hm = {};
            for (const Um of mm.messages) {
              var dm;
              Hm[String(Um.type)] = (null !== (dm = Hm[String(Um.type)]) && void 0 !== dm ? dm : 0) + 1
            }
            const xm = mm.messages.map((mm => `${String(mm.type)} ${String(mm.lineNum)}:${String(mm.linePos)} ${String(mm.message)}`)).join("\n");
            NH.compile < Em.e && (NH.compile++, Km(`WebGPU ${Um?"terrain ":""}shader module compiled: ${JSON.stringify(Hm)}${xm?` first: ${qm(xm.split("\n")[0],300)}`:""}`)), xm && Qm(`WebGPU shader module messages:\n${qm(xm)}`)
          }))
        }(Dm, String(null !== (Hm = (null !== (Um = xm[0]) && void 0 !== Um ? Um : {}).code) && void 0 !== Hm ? Hm : "")), Dm
      })), (0, Em.m)(mm, "createRenderPipeline", (mm => function() {
        for (var Hm, Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
        const Am = (0, Em.j)(mm, this, dm);
        return vH(Am, null !== (Hm = dm[0]) && void 0 !== Hm ? Hm : {}), Am
      })), (0, Em.m)(mm, "createRenderPipelineAsync", (mm => function() {
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        return (0, Em.j)(mm, this, Um).then((mm => {
          var Hm;
          return vH(mm, null !== (Hm = Um[0]) && void 0 !== Hm ? Hm : {}), mm
        }), (mm => {
          var Hm;
          throw function(mm, Hm) {
            var Um, dm, xm;
            if (NH.rejected >= Em.e) return;
            NH.rejected++;
            const {
              reason: Am,
              message: Dm
            } = null !== Hm && void 0 !== Hm ? Hm : {}, Bm = String(null !== (Um = (null !== (dm = mm.vertex) && void 0 !== dm ? dm : {}).entryPoint) && void 0 !== Um ? Um : "");
            Km(`WebGPU pipeline "${String(null!==(xm=mm.label)&&void 0!==xm?xm:"")}" ${Bm} rejected (${String(null!==Am&&void 0!==Am?Am:"no reason")}): ${qm(String(null!==Dm&&void 0!==Dm?Dm:Hm),600)}`)
          }(null !== (Hm = Um[0]) && void 0 !== Hm ? Hm : {}, mm), mm
        }))
      })), (0, Em.m)(QH("GPUCanvasContext"), "configure", (mm => function() {
        for (var Hm, Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
        const Am = null !== (Hm = dm[0]) && void 0 !== Hm ? Hm : {};
        var Dm, Bm;
        sH++ < 3 && Km(`WebGPU canvas ${String(Am.format)} ${String(null!==(Dm=Am.colorSpace)&&void 0!==Dm?Dm:"srgb")} alpha ${String(null!==(Bm=Am.alphaMode)&&void 0!==Bm?Bm:"opaque")}`);
        return (0, Em.j)(mm, this, dm)
      })), XH(QH("GPURenderPassEncoder")), XH(QH("GPURenderBundleEncoder"))
    }
    const ZH = 1e4,
      CH = 6e4,
      nH = 5e3,
      oH = 3e3,
      zH = 100;
    let JH = null,
      uH = !1,
      TH = {
        ...hH.b
      },
      eH = !1,
      SH = null,
      rH = 0,
      gH = () => {};
    const yH = new Promise((mm => {
      gH = mm
    }));

    function EH() {
      var mm;
      uH || (uH = !0, TH = Object.assign(window.bloxdRenderDebug ??= {
        ...hH.b
      }, {
        faceCull: "0" === (0, Am.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (mm = (0, Am.n)("adrenoProbe")) && void 0 !== mm ? mm : ""
      }), Km("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Vm || "undefined" === typeof window || (Vm = !0, "undefined" !== typeof WebGL2RenderingContext && xH(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && xH(WebGLRenderingContext.prototype, !1)), jH(), (0, Am.d)("renderProbe", (() => {
        wH("console")
      })), fH(), setInterval(iH, nH))
    }

    function VH(mm) {
      var Hm, Um;
      EH(), JH = null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.backend) && void 0 !== Hm ? Hm : null;
      const dm = `, renderer param ${null!==(Um=(0,Am.n)("renderer"))&&void 0!==Um?Um:"none"}, faceCull ${"0"===TH.faceCull?"off (whole parts)":"on"}, adrenoProbe ${TH.adrenoProbe||"none"}`;
      Km(`${(0,bH.b)(mm)}${null===mm?"":dm}`)
    }

    function WH() {
      const mm = performance.now(),
        Hm = OH(yH, ZH, CH).then((Hm => wH(`${Math.round((performance.now()-mm)/1e3)} s after playable${Hm?"":", no terrain drawn yet"}`)));
      (0, xm.e)(Km, (async () => {
        await Hm, await SH
      }))
    }
    async function OH(mm, Hm, Um) {
      const xm = (0, dm.c)(Um).then((() => !1));
      return await (0, dm.c)(Hm), Promise.race([mm.then((() => !0)), xm])
    }

    function fH() {
      requestAnimationFrame((() => {
        rH++, fH()
      }))
    }

    function GH() {
      var mm, Hm, Um;
      if (eH) return;
      (eH = !0, Km(`renderer caps ${null!==(mm=TH.caps)&&void 0!==mm?mm:"(not noted)"}; terrain fetch ${null!==(Hm=TH.fetch)&&void 0!==Hm?Hm:"(not noted)"}`), TH.adrenoProbe) && Km(`adrenoProbe ${TH.adrenoProbe} asked; in force (storage fetch only): ${null!==(Um=TH.probe)&&void 0!==Um?Um:"(not noted)"}`);
      const dm = Nm.N.context;
      if (dm) {
        for (const mm of function(mm) {
            var Hm;
            const Um = [],
              dm = mm.getExtension("WEBGL_debug_renderer_info"),
              xm = dm ? mm.getParameter(dm.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Am = dm ? mm.getParameter(dm.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Um.push(`GL ${String(mm.getParameter(mm.VERSION))} | ${String(mm.getParameter(mm.SHADING_LANGUAGE_VERSION))} | ${String(mm.getParameter(mm.VENDOR))} / ${String(mm.getParameter(mm.RENDERER))}`), Um.push(`GL unmasked ${xm} / ${Am}`);
            const Dm = [
              ["MAX_TEXTURE_SIZE", mm.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", mm.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", mm.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", mm.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", mm.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", mm.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", mm.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in mm && Dm.push(["MAX_UNIFORM_BLOCK_SIZE", mm.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", mm.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", mm.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", mm.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Um.push(`GL limits ${Dm.map((Hm=>{let[Um,dm]=Hm;return`${Um} ${String(mm.getParameter(dm))}`})).join(", ")}`);
            const Bm = (Hm, Um) => {
              const dm = mm.getShaderPrecisionFormat(Hm, mm.HIGH_FLOAT),
                xm = mm.getShaderPrecisionFormat(Hm, mm.HIGH_INT);
              return `${Um} highp float ${dm?`${dm.rangeMin}/${dm.rangeMax}/${dm.precision}`:"?"} int ${xm?`${xm.rangeMin}/${xm.rangeMax}/${xm.precision}`:"?"}`
            };
            Um.push(`GL precision ${Bm(mm.VERTEX_SHADER,"VS")}, ${Bm(mm.FRAGMENT_SHADER,"FS")}`);
            const Pm = mm.getContextAttributes();
            return Um.push(`GL context ${JSON.stringify(Pm)} drawingBuffer ${mm.drawingBufferWidth}x${mm.drawingBufferHeight}${"drawingBufferFormat"in mm?` format 0x${Number(mm.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in mm?` ${String(mm.drawingBufferColorSpace)}`:""}`), Um.push(`GL extensions ${(null!==(Hm=mm.getSupportedExtensions())&&void 0!==Hm?Hm:[]).join(" ")}`), Um
          }(dm)) Km(mm);
        ! function() {
          if (!Nm.N.context) return;
          let mm = 0,
            Hm = 0;
          for (const [Um, dm] of Nm.U) !dm.gl.isContextLost() && dm.gl.isProgram(Um) && (Hm++, BH(dm.gl, Um, dm), null !== dm.terrain && mm++);
          Km(`programs: ${Hm} live of ${Nm.U.length} linked, ${mm} packed terrain; CPU page copies ${Math.round(Nm.N.shadowBytes/1048576)} MiB (${Nm.N.uncopied} over budget)`)
        }()
      }
    }

    function wH(mm) {
      return SH ??= async function(mm) {
        GH(), "webgpu" === JH ? (YH(), "1" === TH.slotCheck && Km("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), TH.slotCheck = "1", await
          function(mm) {
            if (null !== MH) return Promise.resolve();
            const Hm = [];
            return MH = Hm, new Promise((Um => {
              setTimeout((() => {
                MH = null, Km(`WebGPU draw ranges (${mm}): ${Hm.length} terrain draws recorded in a second (first ${Em.h}; bundles replay without new ones)`);
                for (const mm of Hm) Km(mm);
                Um()
              }), 1e3)
            }))
          }(mm), await async function() {
            if (await (0, hH.g)(TH, "slotCheck", ["1"], oH, zH), "1" === TH.slotCheck) return void Km(`slot check: no answer in ${oH} ms (only the storage fetch has one; a later answer logs on its own)`);
            YH()
          }()) : await ym(mm);
        Km(`check (${mm}) done: bloxdDebug.save() downloads it all`)
      }(mm).catch((Hm => {
        Km(`check (${mm}) failed: ${String(Hm)}`)
      })).finally((() => {
        SH = null
      })), SH
    }

    function YH() {
      void 0 !== TH.slotCheck && "1" !== TH.slotCheck && (Km(TH.slotCheck), delete TH.slotCheck)
    }

    function iH() {
      const mm = mm => rH ? (mm / rH).toFixed(1) : "0",
        Hm = function() {
          const mm = KH;
          return KH = {
            draws: 0,
            faces: 0
          }, mm
        }(),
        Um = function() {
          const mm = wm;
          return wm = {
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
          }, mm
        }(),
        dm = function() {
          const mm = Ym;
          return Ym = {
            buffer: 0,
            texture: 0
          }, mm
        }();
      YH(), ("webgpu" === JH ? Hm.draws : Um.inst.draws + Um.tex.draws) > 0 && gH();
      const xm = "webgpu" === JH ? [`terrain ${mm(Hm.draws)} draws ${mm(Hm.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((mm => Um[mm].draws > 0)).map((Hm => `${Hm} ${mm(Um[Hm].draws)} draws ${mm(Um[Hm].faces)} faces a frame`));
      Km(`${rH} frames: ${xm.join(", ")||"no draws"}; uploaded ${Math.round(dm.buffer/1024)} KiB to buffers, ${Math.round(dm.texture/1024)} KiB to data textures`), rH = 0
    }
  },
  8268: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => lm,
      E: () => Dm,
      G: () => km,
      J: () => pm,
      N: () => Mm,
      Q: () => qm,
      U: () => Nm,
      W: () => Am,
      _: () => Im,
      bb: () => sm,
      d: () => Pm,
      g: () => Lm,
      i: () => Fm,
      j: () => dm,
      n: () => Rm,
      q: () => Bm,
      s: () => hm,
      u: () => bm,
      w: () => xm,
      x: () => am
    });
    const dm = {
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
      xm = "_vs2fs_location0";

    function Am(mm) {
      return mm.replace(`\nvec3 ${xm} = vec3(0);\n`, `\nout vec3 ${xm};\n`)
    }
    const Dm = 0,
      Bm = 4,
      Pm = 6,
      Lm = [0, 1, 2, 0, 2, 3],
      Fm = 2048,
      hm = 4,
      bm = 256,
      am = 64,
      km = 268435456,
      Rm = 65536,
      lm = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Im(mm) {
      return null === mm.name ? `#${mm.id}` : `#${mm.id} ${mm.name}`
    }
    const Nm = [],
      sm = new WeakMap,
      pm = new WeakMap,
      Mm = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Km = 1;
    const Qm = new WeakMap;

    function qm(mm) {
      if (null === mm) return 0;
      let Hm = Qm.get(mm);
      return void 0 === Hm && (Hm = Km++, Qm.set(mm, Hm)), Hm
    }
  },
  8273: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      h: () => Am,
      j: () => Dm,
      m: () => Bm
    });
    var dm = Um(8276);
    const xm = 20,
      Am = 24,
      Dm = Reflect.apply;

    function Bm(mm, Hm, Um) {
      if (!mm) return;
      const xm = mm[Hm];
      if ("function" === typeof xm) {
        const Am = Um(xm);
        mm[Hm] = Am, (0, dm.n)(Am, xm)
      }
    }
  },
  8283: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(6497);

    function xm(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, dm.e)();
      if (null === mm) return "backend: none picked (no renderer build)";
      const xm = mm.adapter ? `${mm.adapter.vendor}/${mm.adapter.architecture}` : "none",
        Am = null !== (Hm = mm.featureLevel) && void 0 !== Hm ? Hm : mm.adapter ? "core" : "none",
        Dm = null === Um ? "" : `, android_compat_webgpu_v1 ${Um}`;
      return `backend ${mm.backend}: reason ${mm.reason}, source ${mm.source}, adapter ${xm}, featureLevel ${Am}${Dm}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);