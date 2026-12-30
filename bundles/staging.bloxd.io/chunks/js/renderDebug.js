export const id = 67;
export const ids = [67];
export const modules = {
  8254: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km
    });
    var am = Qm(16),
      Xm = Qm(23),
      Om = Qm(1582),
      nm = Qm(2338);
    const gm = 3e4,
      Ym = 1e3;

    function cm() {
      return "visible" === document.visibilityState && "inGame" === am.e.get("gameState") && (0, Om.H)()
    }

    function Km(mm, xm) {
      (0, nm.q)() || function(mm, xm, Qm) {
        let am = 0;
        const Xm = setInterval((() => {
          xm() && (am += Ym, am >= mm && (clearInterval(Xm), Qm()))
        }), Ym)
      }(gm, cm, (() => {
        xm().then((() => {
          mm(`saved for the player after ${gm/1e3} s of play`), (0, nm.E)(), Xm.k.LK("chat", {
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
  8245: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      installRenderDebug: () => ix,
      renderDebugPlayable: () => jx,
      startRenderDebug: () => Wx,
      waitForDraw: () => qx
    });
    var am = Qm(2365),
      Xm = Qm(8254),
      Om = Qm(2338);
    const nm = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function gm(mm) {
      return 7 & mm
    }

    function Ym(mm) {
      return mm >>> 11 & 1
    }

    function cm(mm) {
      return [1 + (mm >>> 18 & 63), 1 + (mm >>> 24 & 63)]
    }
    const Km = 9 / 16,
      ym = 7 / 16,
      em = 9 / 16;

    function Fm(mm, xm) {
      const [Qm, , am] = mm, Xm = gm(am), Om = function(mm, xm, Qm) {
        return xm + (1 === (22 >>> mm & 1) ? 4 - Qm : Qm) & 3
      }(Xm, Ym(am), xm), nm = Xm >>> 1, [Fm, bm] = cm(Qm), Vm = 1 === Om || 2 === Om ? Fm : 0, Dm = Om >= 2 ? bm : 0, um = [63 & Qm, Qm >>> 6 & 63, Qm >>> 12 & 63], Pm = [...um];
      return Pm[2 === nm ? 0 : 2] += Vm, Pm[1 === nm ? 0 : 1] += Dm, Pm[1] += function(mm, xm, Qm) {
          if (mm >>> 21 & 1) return 0;
          const am = xm >>> 1 !== 1;
          return (am ? Qm >= 2 : 2 === xm) ? -(mm >>> 12 & 15) / 16 : am ? (mm >>> 24 & 15) / 16 : 0
        }(am, Xm, Om),
        function(mm, xm, Qm, am) {
          if (0 === (mm >>> 21 & 1)) return;
          const Xm = mm >>> 25 & 15;
          if (0 !== Xm) {
            const Om = 3 === (mm >>> 22 & 3),
              nm = Om ? (3 + 2 * (3 & Xm)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & Xm],
              gm = Om ? (5 + 2 * (Xm >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][Xm >>> 2],
              Ym = (mm >>> 22 & 1 ? xm >>> 1 === 2 : 1 === (mm >>> 24 & 1)) ? 0 : 2;
            am[Ym] = Qm[Ym] + (am[Ym] > Qm[Ym] ? gm : nm)
          }
          if (mm >>> 22 & 1) am[xm >>> 1] += 0 === (1 & xm) ? Km : -Km;
          else if (mm >>> 23 & 1) {
            const xm = mm >>> 24 & 1 ? 2 : 0;
            am[xm] = Qm[xm] + (am[xm] > Qm[xm] ? em : ym)
          }
        }(am, Xm, um, Pm), Pm
    }

    function bm(mm) {
      const xm = Math.max(...cm(mm[0]));
      return 1 === xm ? "1" : xm <= 4 ? "2-4" : xm <= 16 ? "5-16" : "17-64"
    }
    const Vm = 16;

    function Dm(mm) {
      let xm = 2166136261;
      for (let Qm = 0; Qm < mm.length; Qm++) xm = Math.imul(xm ^ mm[Qm], 16777619);
      return xm >>> 0
    }

    function um(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const am = Math.max(0, xm - Qm),
        Xm = Math.min(mm.length, xm + Qm),
        Om = [];
      for (let nm = am; nm < Xm; nm++) {
        const Qm = mm[nm].toString(16).padStart(2, "0");
        Om.push(nm === xm ? `[${Qm}]` : Qm)
      }
      return Om.join(" ")
    }
    var Pm = Qm(8256);
    class tm {
      constructor(mm, xm) {
        this.print = mm, this.now = xm, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.RK = [], this.dropped = 0
      }
      line(mm) {
        const xm = this.now();
        if (xm - this.second >= 1e3 && (this.second = xm, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(mm);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${mm} (the last line here: the rest go to bloxdDebug.save())` : mm)
      }
      keep(mm) {
        this.sections++, this.store(mm)
      }
      store(mm) {
        this.RK.push(`${new Date(Date.now()).toISOString()} ${mm}`), this.RK.length > 2e4 && (this.RK.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.RK].join("\n")
      }
    }
    let Jm = null;

    function Am() {
      if (null === Jm) {
        const mm = new tm((mm => {
          (0, Om.j)("render", mm)
        }), (() => performance.now()));
        (0, Om.h)("render", (() => mm.dump())), Jm = mm
      }
      return Jm
    }

    function Zm(mm) {
      Am().line(mm)
    }

    function km(mm) {
      Am().keep(mm)
    }

    function om(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return mm.length <= xm ? mm : `${mm.slice(0,xm)}... (${mm.length-xm} more characters)`
    }

    function Sm(mm, xm, Qm, am, Xm, Om) {
      const nm = Pm.M.pendingCheck;
      if (null === nm) return;
      const gm = "undefined" !== typeof WebGL2RenderingContext && mm instanceof WebGL2RenderingContext,
        Ym = {
          gl: mm,
          program: Qm,
          call: am,
          iy: Xm,
          instances: Om,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (nm.draws.push(Ym), gm) try {
        const am = function(mm) {
          const xm = [],
            Qm = new Map,
            am = Math.min(16, mm.getParameter(Pm.i.MAX_VERTEX_ATTRIBS));
          for (let Xm = 0; Xm < am; Xm++) {
            if (!mm.getVertexAttrib(Xm, Pm.i.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const am = mm.getVertexAttrib(Xm, Pm.i.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Om = mm.getVertexAttribOffset(Xm, Pm.i.VERTEX_ATTRIB_ARRAY_POINTER),
              nm = mm.getVertexAttrib(Xm, Pm.i.VERTEX_ATTRIB_ARRAY_STRIDE),
              gm = mm.getVertexAttrib(Xm, Pm.i.VERTEX_ATTRIB_ARRAY_SIZE),
              Ym = mm.getVertexAttrib(Xm, Pm.i.VERTEX_ATTRIB_ARRAY_TYPE),
              cm = "VERTEX_ATTRIB_ARRAY_INTEGER" in mm && mm.getVertexAttrib(Xm, Pm.i.VERTEX_ATTRIB_ARRAY_INTEGER),
              Km = "VERTEX_ATTRIB_ARRAY_DIVISOR" in mm ? mm.getVertexAttrib(Xm, Pm.i.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Qm.set(Xm, {
              buffer: am,
              offset: Om,
              stride: nm
            }), xm.push(`@${Xm} buf#${(0,Pm.Q)(am)} +${Om} stride ${nm} ${gm}x0x${Ym.toString(16)}${cm?" int":""} div ${Km}`)
          }
          return {
            lines: xm,
            byLocation: Qm
          }
        }(mm);
        if (Ym.attributes = am.lines, "inst" === Qm.terrain) {
          const {
            group: Xm,
            chunk: gm
          } = function(mm, xm, Qm) {
            const am = xm.get(Pm.b),
              Xm = mm.getVertexAttrib(Pm.b, Pm.i.CURRENT_VERTEX_ATTRIB),
              Om = am ? `+${am.offset}` : Xm ? Array.from(Xm).slice(0, 3).join(",") : "?";
            let nm = Qm.groups.get(Om);
            return void 0 === nm && (nm = Qm.groups.size, Qm.groups.set(Om, nm)), {
              group: nm,
              chunk: Om
            }
          }(mm, am.byLocation, nm);
          Ym.group = Xm, Ym.chunk = gm;
          for (const mm of [Pm.D, Pm.o]) {
            var cm;
            const xm = null === (cm = am.byLocation.get(mm)) || void 0 === cm ? void 0 : cm.buffer;
            xm && Ym.pages.push({
              kind: "buf",
              buffer: xm
            })
          }! function(mm, xm, Qm, am, Xm, Om, nm) {
            const gm = am.get(Pm.D),
              Ym = nm.parts.get(Om);
            if (void 0 === Ym && nm.parts.size >= Pm.p) return;
            const cm = Math.min(Xm, Pm.y, Pm.q - (null !== Ym && void 0 !== Ym ? Ym : 0));
            if (null === gm || void 0 === gm || !gm.buffer || cm <= 0) return;
            const Km = Tm(mm, xm, Qm);
            if (!Km) return;
            const ym = gm.stride || 12,
              em = fm(mm, gm.buffer, gm.offset, (cm - 1) * ym + 12),
              Fm = new DataView(em.buffer),
              bm = function(mm, xm) {
                const Qm = function(mm) {
                    const xm = Nm.get(mm);
                    if (void 0 !== xm && (null === xm || mm.isProgram(xm))) return xm;
                    Pm.M.inProbe = !0;
                    let Qm = null;
                    try {
                      Qm = rm(mm, hm, Um, "fed", "the record feed")
                    } finally {
                      Pm.M.inProbe = !1
                    }
                    return Nm.set(mm, Qm), Qm
                  }(mm),
                  am = Qm ? Gm(mm, Qm, xm, (() => {
                    mm.drawArraysInstanced(Pm.i.POINTS, 0, 1, xm)
                  }), "decode probe input (the record feed)") : null;
                return am ? new Uint32Array(am.buffer) : null
              }(mm, cm);
            bm || nm.fed.failed++;
            const Vm = Gm(mm, Km, 4 * cm, (() => {
              mm.drawArraysInstanced(Pm.i.POINTS, 0, 4, cm)
            }));
            if (!Vm) return;
            nm.parts.set(Om, (null !== Ym && void 0 !== Ym ? Ym : 0) + cm);
            for (let Dm = 0; Dm < cm; Dm++) {
              const mm = Dm * ym,
                xm = [Fm.getUint32(mm, !0), Fm.getUint32(mm + 4, !0), Fm.getUint32(mm + 8, !0)],
                Qm = bm ? [bm[3 * Dm], bm[3 * Dm + 1], bm[3 * Dm + 2]] : xm;
              bm && (nm.fed.records++, Qm.some(((mm, Qm) => mm !== xm[Qm])) && (nm.fed.differing++, nm.fed.first.length < 8 && nm.fed.first.push(`part ${Om} instance ${Dm}: fed ${Qm.map(pm).join(" ")} buffer ${xm.map(pm).join(" ")}`)));
              for (let am = 0; am < 4; am++) {
                const mm = 3 * (4 * Dm + am);
                nm.vertices.push({
                  record: Qm,
                  slot: am,
                  group: Om,
                  gpu: [Vm[mm], Vm[mm + 1], Vm[mm + 2]]
                })
              }
            }
          }(mm, xm, Qm, am.byLocation, Om, Xm, nm)
        } else {
          const am = wm(mm, xm, 16),
            Om = wm(mm, xm, 8);
          for (const mm of [am, Om]) mm && Ym.pages.push({
            kind: "tex",
            texture: mm
          });
          am && function(mm, xm, Qm, am, Xm, Om) {
            if (Om.parts.size >= Pm.p) return;
            const nm = Tm(mm, xm, Qm);
            if (!nm) return;
            let gm = 6 * Pm.q;
            const Ym = [];
            for (const [Fm, bm] of Xm) {
              const mm = Math.min(bm, gm, Math.max(6, 6 * Math.floor(Pm.q / Xm.length)));
              mm > 0 && (Ym.push([Fm, mm]), gm -= mm)
            }
            const cm = Ym.reduce(((mm, xm) => {
                let [, Qm] = xm;
                return mm + Qm
              }), 0),
              Km = Gm(mm, nm, cm, (() => {
                for (const [xm, Qm] of Ym) mm.drawArrays(Pm.i.POINTS, xm, Qm)
              }));
            if (!Km) return;
            let ym = 0;
            for (const [Fm, bm] of Ym) {
              const xm = Math.floor(Fm / 6),
                Qm = Math.floor((Fm + bm - 1) / 6) - xm + 1,
                Xm = Im(mm, am, Pm.e, xm, Qm);
              for (let mm = Fm; mm < Fm + bm; mm++, ym++) {
                var em;
                const Qm = 4 * (Math.floor(mm / 6) - xm),
                  am = [Xm[Qm], Xm[Qm + 1], Xm[Qm + 2]];
                Om.parts.set(Xm[Qm + 3], (null !== (em = Om.parts.get(Xm[Qm + 3])) && void 0 !== em ? em : 0) + (mm % 6 === 0 ? 1 : 0)), Om.vertices.push({
                  record: am,
                  slot: Pm.c[mm % 6],
                  group: Xm[Qm + 3],
                  gpu: [Km[3 * ym], Km[3 * ym + 1], Km[3 * ym + 2]]
                })
              }
            }
          }(mm, xm, Qm, am, Xm, nm)
        }
      } catch (Km) {
        Zm(`decode probe failed on program ${(0,Pm.U)(Qm)}: ${String(Km)}`)
      }
    }

    function Tm(mm, xm, Qm) {
      if (void 0 !== Qm.probe) return Qm.probe && dm(mm, xm, Qm.probe), Qm.probe;
      Qm.probe = null, Pm.M.inProbe = !0;
      try {
        Qm.probe = function(mm, xm) {
          return rm(mm, (0, Pm.T)(xm.vertex), xm.fragment, Pm.u, `program ${(0,Pm.U)(xm)}'s twin`)
        }(mm, Qm)
      } finally {
        Pm.M.inProbe = !1
      }
      return Qm.probe && dm(mm, xm, Qm.probe), Qm.probe
    }

    function rm(mm, xm, Qm, am, Xm) {
      const Om = [mm.createShader(Pm.i.VERTEX_SHADER), mm.createShader(Pm.i.FRAGMENT_SHADER)],
        nm = mm.createProgram();
      if (!nm || !Om[0] || !Om[1]) return null;
      mm.shaderSource(Om[0], xm), mm.shaderSource(Om[1], Qm);
      for (const Ym of Om) mm.compileShader(Ym), mm.attachShader(nm, Ym);
      mm.transformFeedbackVaryings(nm, [am], Pm.i.INTERLEAVED_ATTRIBS), mm.linkProgram(nm);
      for (const Ym of Om) mm.deleteShader(Ym);
      var gm;
      return mm.getProgramParameter(nm, Pm.i.LINK_STATUS) ? nm : (Zm(`decode probe: ${Xm} failed to link: ${om(null!==(gm=mm.getProgramInfoLog(nm))&&void 0!==gm?gm:"",300)}`), mm.deleteProgram(nm), null)
    }

    function dm(mm, xm, Qm) {
      const am = mm.getProgramParameter(xm, Pm.i.ACTIVE_UNIFORM_BLOCKS);
      for (let gm = 0; gm < am; gm++) {
        const am = mm.getActiveUniformBlockName(xm, gm),
          Xm = null === am ? Pm.i.INVALID_INDEX : mm.getUniformBlockIndex(Qm, am);
        Xm !== Pm.i.INVALID_INDEX && mm.uniformBlockBinding(Qm, Xm, mm.getActiveUniformBlockParameter(xm, gm, Pm.i.UNIFORM_BLOCK_BINDING))
      }
      const Xm = mm.getParameter(Pm.i.CURRENT_PROGRAM);
      mm.useProgram(Qm);
      const Om = mm.getProgramParameter(xm, Pm.i.ACTIVE_UNIFORMS),
        nm = mm.getActiveUniforms(xm, [...Array(Om).keys()], Pm.i.UNIFORM_BLOCK_INDEX);
      for (let gm = 0; gm < Om; gm++) {
        const am = mm.getActiveUniform(xm, gm);
        if (!am || -1 !== nm[gm]) continue;
        const Xm = am.name.replace(/\[0\]$/, "");
        for (let Om = 0; Om < am.size; Om++) {
          const nm = am.size > 1 ? `${Xm}[${Om}]` : am.name,
            gm = mm.getUniformLocation(xm, nm),
            Ym = mm.getUniformLocation(Qm, nm);
          gm && Ym && sm(mm, Ym, am.type, mm.getUniform(xm, gm))
        }
      }
      mm.useProgram(Xm)
    }

    function sm(mm, xm, Qm, am) {
      const Xm = ArrayBuffer.isView(am) ? Array.from(am) : [Number(am)];
      switch (Qm) {
        case Pm.i.FLOAT:
          return void mm.uniform1f(xm, Xm[0]);
        case Pm.i.FLOAT_VEC2:
          return void mm.uniform2fv(xm, Xm);
        case Pm.i.FLOAT_VEC3:
          return void mm.uniform3fv(xm, Xm);
        case Pm.i.FLOAT_VEC4:
          return void mm.uniform4fv(xm, Xm);
        case Pm.i.FLOAT_MAT3:
          return void mm.uniformMatrix3fv(xm, !1, Xm);
        case Pm.i.FLOAT_MAT4:
          return void mm.uniformMatrix4fv(xm, !1, Xm);
        case Pm.i.UNSIGNED_INT:
          return void mm.uniform1ui(xm, Xm[0]);
        case Pm.i.UNSIGNED_INT_VEC2:
          return void mm.uniform2uiv(xm, Xm);
        case Pm.i.UNSIGNED_INT_VEC3:
          return void mm.uniform3uiv(xm, Xm);
        case Pm.i.UNSIGNED_INT_VEC4:
          return void mm.uniform4uiv(xm, Xm);
        case Pm.i.INT_VEC2:
          return void mm.uniform2iv(xm, Xm);
        case Pm.i.INT_VEC3:
          return void mm.uniform3iv(xm, Xm);
        case Pm.i.INT_VEC4:
          return void mm.uniform4iv(xm, Xm);
        default:
          mm.uniform1i(xm, Xm[0])
      }
    }

    function Gm(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Om = mm.getParameter(Pm.i.CURRENT_PROGRAM),
        nm = mm.getParameter(Pm.i.TRANSFORM_FEEDBACK_BINDING),
        gm = mm.getParameter(Pm.i.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Ym = mm.getParameter(Pm.i.COPY_READ_BUFFER_BINDING),
        cm = mm.isEnabled(Pm.i.RASTERIZER_DISCARD),
        Km = mm.createTransformFeedback(),
        ym = mm.createBuffer();
      Pm.M.inProbe = !0;
      try {
        const Om = mm.getError();
        Om !== Pm.i.NO_ERROR && Zm(`GL error 0x${Om.toString(16)} pending before the decode probe (the renderer's)`), mm.useProgram(xm), mm.bindTransformFeedback(Pm.i.TRANSFORM_FEEDBACK, Km), mm.bindBuffer(Pm.i.TRANSFORM_FEEDBACK_BUFFER, ym), mm.bufferData(Pm.i.TRANSFORM_FEEDBACK_BUFFER, 12 * Qm, Pm.i.STREAM_READ), mm.bindBufferBase(Pm.i.TRANSFORM_FEEDBACK_BUFFER, 0, ym), mm.enable(Pm.i.RASTERIZER_DISCARD), mm.beginTransformFeedback(Pm.i.POINTS), am(), mm.endTransformFeedback(), mm.bindBufferBase(Pm.i.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const nm = mm.getError();
        if (nm !== Pm.i.NO_ERROR) return Zm(`${Xm}: GL error 0x${nm.toString(16)} on the feedback draw`), null;
        const gm = new Float32Array(3 * Qm);
        return mm.bindBuffer(Pm.i.COPY_READ_BUFFER, ym), mm.getBufferSubData(Pm.i.COPY_READ_BUFFER, 0, gm), gm
      } finally {
        cm || mm.disable(Pm.i.RASTERIZER_DISCARD), mm.bindTransformFeedback(Pm.i.TRANSFORM_FEEDBACK, nm), mm.bindBuffer(Pm.i.TRANSFORM_FEEDBACK_BUFFER, gm), mm.bindBuffer(Pm.i.COPY_READ_BUFFER, Ym), mm.deleteTransformFeedback(Km), mm.deleteBuffer(ym), mm.useProgram(Om), Pm.M.inProbe = !1
      }
    }

    function fm(mm, xm, Qm, am) {
      const Xm = mm.getParameter(Pm.i.COPY_READ_BUFFER_BINDING),
        Om = new Uint8Array(am);
      return mm.bindBuffer(Pm.i.COPY_READ_BUFFER, xm), mm.getBufferSubData(Pm.i.COPY_READ_BUFFER, Qm, Om), mm.bindBuffer(Pm.i.COPY_READ_BUFFER, Xm), Om
    }
    const hm = `#version 300 es\nlayout(location = ${Pm.D}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Um = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Nm = new WeakMap;

    function wm(mm, xm, Qm) {
      const am = mm.getProgramParameter(xm, Pm.i.ACTIVE_UNIFORMS),
        Xm = mm.getParameter(Pm.i.ACTIVE_TEXTURE);
      try {
        for (let Xm = 0; Xm < am; Xm++) {
          const am = mm.getActiveUniform(xm, Xm);
          if ((null === am || void 0 === am ? void 0 : am.type) !== Pm.i.UNSIGNED_INT_SAMPLER_2D) continue;
          const Om = mm.getUniformLocation(xm, am.name),
            nm = Om ? mm.getUniform(xm, Om) : -1;
          if (nm < 0) continue;
          mm.activeTexture(Pm.i.TEXTURE0 + nm);
          const gm = mm.getParameter(Pm.i.TEXTURE_BINDING_2D);
          if (gm && Pm.J.get(gm) === Qm) return gm
        }
        return null
      } finally {
        mm.activeTexture(Xm)
      }
    }

    function Im(mm, xm, Qm, am, Xm) {
      const Om = new Uint32Array(4 * Xm),
        nm = mm.getParameter(Pm.i.READ_FRAMEBUFFER_BINDING),
        gm = mm.createFramebuffer();
      mm.bindFramebuffer(Pm.i.READ_FRAMEBUFFER, gm), mm.framebufferTexture2D(Pm.i.READ_FRAMEBUFFER, Pm.i.COLOR_ATTACHMENT0, Pm.i.TEXTURE_2D, xm, 0);
      try {
        let xm = 0;
        for (; xm < Xm;) {
          const nm = am + xm,
            gm = nm % Qm,
            Ym = Math.min(Xm - xm, Qm - gm);
          mm.readPixels(gm, Math.floor(nm / Qm), Ym, 1, Pm.i.RGBA_INTEGER, Pm.i.UNSIGNED_INT, Om.subarray(4 * xm, 4 * (xm + Ym))), xm += Ym
        }
      } finally {
        mm.bindFramebuffer(Pm.i.READ_FRAMEBUFFER, nm), mm.deleteFramebuffer(gm)
      }
      return Om
    }

    function Em(mm, xm, Qm) {
      let am = 0,
        Xm = 0;
      for (let Ym = 0; Ym < xm.bytes.length; Ym += Pm.m) {
        am++;
        const mm = Math.min(Ym + Pm.m, xm.bytes.length);
        Dm(xm.bytes.subarray(Ym, mm)) !== Dm(Qm.subarray(Ym, mm)) && Xm++
      }
      const Om = `${mm} ${xm.bytes.length} B cpu ${Dm(xm.bytes).toString(16)} gpu ${Dm(Qm).toString(16)}, ${Xm}/${am} blocks differ${xm.missed?`, ${xm.missed} GPU-side writes uncopied`:""}`;
      if (0 === Xm) return Om;
      const {
        count: nm,
        offsets: gm
      } = function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const am = Math.min(mm.length, xm.length);
        let Xm = Math.abs(mm.length - xm.length);
        const Om = [];
        for (let nm = 0; nm < am; nm++) mm[nm] !== xm[nm] && (Xm++, Om.length < Qm && Om.push(nm));
        return {
          count: Xm,
          offsets: Om
        }
      }(xm.bytes, Qm);
      return km([`${Om}: ${nm} bytes differ`, ...gm.map((mm => `  +${mm}: cpu ${um(xm.bytes,mm)} | gpu ${um(Qm,mm)}`))].join("\n")), `${Om}: ${nm} bytes differ, first at ${gm.join(", ")} (context in the saved file)`
    }

    function Bm(mm) {
      if (0 === mm.vertices.length) return void Zm(`decode probe (${mm.reason}): no terrain draw probed (${mm.draws.length} seen)`);
      const xm = function(mm) {
          const xm = new Map;
          for (const am of mm) {
            const mm = xm.get(am.group);
            mm ? mm.push(am) : xm.set(am.group, [am])
          }
          const Qm = {
            vertices: mm.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [am, Xm] of xm) {
            const mm = new Map,
              xm = Xm.map((xm => {
                const Qm = Fm(xm.record, xm.slot),
                  am = [xm.gpu[0] - Qm[0], xm.gpu[1] - Qm[1], xm.gpu[2] - Qm[2]],
                  Xm = am.map((mm => Math.round(64 * mm))).join(","),
                  Om = mm.get(Xm);
                return Om ? Om.count++ : mm.set(Xm, {
                  count: 1,
                  offset: am
                }), Qm
              }));
            let Om = [0, 0, 0],
              nm = 0;
            for (const Qm of mm.values()) Qm.count > nm && (nm = Qm.count, Om = Qm.offset);
            Qm.translations.set(am, Om), Xm.forEach(((mm, am) => {
              var Xm;
              const nm = [xm[am][0] + Om[0], xm[am][1] + Om[1], xm[am][2] + Om[2]];
              if (nm.every(((xm, Qm) => {
                  return am = mm.gpu[Qm], Xm = xm, Math.abs(am - Xm) <= Math.max(.001, 1e-6 * Math.abs(Xm));
                  var am, Xm
                }))) return;
              Qm.mismatches++, Qm.byDirection[gm(mm.record[2])]++, Qm.byDiagonal[Ym(mm.record[2])]++;
              const cm = bm(mm.record);
              Qm.byBand[cm] = (null !== (Xm = Qm.byBand[cm]) && void 0 !== Xm ? Xm : 0) + 1, Qm.first.length < Vm && Qm.first.push({
                ...mm,
                expected: nm
              })
            }))
          }
          return Qm
        }(mm.vertices),
        Qm = xm.byDirection.map(((mm, xm) => mm ? `${nm[xm]} ${mm}` : "")).filter(Boolean).join(" "),
        am = Object.entries(xm.byBand).map((mm => {
          let [xm, Qm] = mm;
          return `${xm}: ${Qm}`
        })).join(" ");
      if (Zm(`decode probe (${mm.reason}): ${xm.mismatches}/${xm.vertices} vertices differ from the CPU decode over ${mm.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (xm.mismatches ? ` by direction [${Qm}] diagonal [0: ${xm.byDiagonal[0]} 1: ${xm.byDiagonal[1]}] extent [${am}]` : "")), mm.fed.records > 0 || mm.fed.failed > 0) {
        Zm(`decode probe input: ${mm.fed.differing}/${mm.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (mm.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (mm.fed.failed ? `; the feed failed on ${mm.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const xm of mm.fed.first) Zm(`  ${xm}`)
      }
      for (const Xm of xm.first) {
        const [mm, xm, Qm] = Xm.record;
        Zm(`  mismatch part ${Xm.group} r0 ${mm.toString(16)} r1 ${xm.toString(16)} r2 ${Qm.toString(16)} slot ${Xm.slot} (${nm[gm(Qm)]}): expected ${Xm.expected.map(lm).join(",")} gpu ${Xm.gpu.map(lm).join(",")}`)
      }
      km(`decode probe translations: ${[...xm.translations].map((mm=>{let[xm,Qm]=mm;return`${xm}: ${Qm.map(lm).join(",")}`})).join("; ")}`)
    }

    function pm(mm) {
      return mm.toString(16)
    }

    function lm(mm) {
      return Number.isInteger(mm) ? String(mm) : mm.toFixed(3)
    }

    function Mm(mm) {
      return null !== Pm.M.pendingCheck ? Promise.resolve() : new Promise((xm => {
        let Qm = !1;
        const am = {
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
        Pm.M.pendingCheck = am;
        const Xm = () => {
            Pm.M.pendingCheck = null;
            try {
              ! function(mm) {
                Zm(`draw ranges (${mm.reason}): ${mm.terrainDraws} terrain draws in the frame, the first ${mm.draws.length} here`);
                for (const xm of mm.draws) {
                  const mm = xm.iy.slice(0, 8).map((mm => {
                      let [xm, Qm] = mm;
                      return `${xm}+${Qm}`
                    })).join(" "),
                    Qm = xm.iy.length > 8 ? ` (+${xm.iy.length-8} ranges)` : "";
                  Zm(`  ${(0,Pm.U)(xm.program)} ${xm.program.terrain} ${xm.call} ${mm}${Qm} x${xm.instances}${xm.group>=0?` part ${xm.group} chunk ${xm.chunk}`:""} | ${xm.attributes.join(" | ")}`)
                }
              }(am), Bm(am);
              am.draws.some((mm => "undefined" !== typeof WebGL2RenderingContext && mm.gl instanceof WebGL2RenderingContext)) || 0 === am.draws.length ? function(mm) {
                const xm = [],
                  Qm = new Map;
                for (const am of mm)
                  if ("undefined" !== typeof WebGL2RenderingContext && am.gl instanceof WebGL2RenderingContext)
                    for (const mm of am.pages) Qm.set("buf" === mm.kind ? mm.buffer : mm.texture, {
                      page: mm,
                      gl: am.gl
                    });
                for (const [am, {
                    page: Xm,
                    gl: Om
                  }] of Qm) {
                  const mm = Pm.W.get(am);
                  if (!mm) {
                    xm.push(`${Xm.kind}#${(0,Pm.Q)(am)}: no CPU copy (${Pm.M.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Xm.kind) {
                    xm.push(Em(`buf#${mm.id}`, mm, fm(Om, Xm.buffer, 0, mm.bytes.length)));
                    continue
                  }
                  const Qm = Im(Om, Xm.texture, mm.width, 0, mm.width * mm.height),
                    nm = 16 === mm.texelBytes ? new Uint8Array(Qm.buffer) : new Uint8Array(new Uint16Array(Qm).buffer);
                  xm.push(Em(`tex#${mm.id} (${16===mm.texelBytes?"records":"light"})`, mm, nm))
                }
                for (const am of xm) Zm(`page readback ${am}`)
              }(am.draws) : Zm("page readback: none on WebGL1 (no buffer readback)")
            } catch (mm) {
              Zm(`check failed: ${String(mm)}`)
            }
            xm()
          },
          Om = () => {
            if (am.draws.length > 0 && !Qm) return Qm = !0, void setTimeout(Xm, 0);
            Qm || requestAnimationFrame(Om)
          };
        requestAnimationFrame(Om), setTimeout((() => {
          Qm || (Qm = !0, Xm())
        }), 5e3)
      }))
    }
    var im = Qm(8262);
    let Wm = !1;
    const jm = new WeakMap,
      qm = new WeakMap,
      zm = new WeakMap,
      Lm = {
        gl: 0,
        lost: 0
      };
    let Cm = {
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
      Rm = {
        buffer: 0,
        texture: 0
      },
      Hm = 0;

    function mx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (mm instanceof ArrayBuffer) return new Uint8Array(mm, xm, Qm || void 0);
      if (!ArrayBuffer.isView(mm)) return null;
      const am = "BYTES_PER_ELEMENT" in mm ? mm.BYTES_PER_ELEMENT : 1,
        Xm = mm.byteOffset + xm * am,
        Om = Qm ? Qm * am : mm.byteLength - xm * am;
      return new Uint8Array(mm.buffer, Xm, Math.max(0, Om))
    }

    function xx(mm, xm) {
      const Qm = function(mm) {
        switch (mm) {
          case Pm.i.ARRAY_BUFFER:
            return Pm.i.ARRAY_BUFFER_BINDING;
          case Pm.i.ELEMENT_ARRAY_BUFFER:
            return Pm.i.ELEMENT_ARRAY_BUFFER_BINDING;
          case Pm.i.COPY_READ_BUFFER:
            return Pm.i.COPY_READ_BUFFER_BINDING;
          case Pm.i.COPY_WRITE_BUFFER:
            return Pm.i.COPY_WRITE_BUFFER_BINDING;
          case Pm.i.UNIFORM_BUFFER:
            return Pm.i.UNIFORM_BUFFER_BINDING;
          case Pm.i.PIXEL_UNPACK_BUFFER:
            return Pm.i.PIXEL_UNPACK_BUFFER_BINDING;
          case Pm.i.TRANSFORM_FEEDBACK_BUFFER:
            return Pm.i.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(xm);
      return Qm ? mm.getParameter(Qm) : null
    }

    function Qx(mm) {
      const xm = Pm.W.get(mm);
      xm && (Pm.M.shadowBytes -= xm.bytes.length, Pm.W.delete(mm))
    }

    function ax(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Qx(mm), Pm.M.shadowBytes + xm > Pm.H ? Pm.M.uncopied++ : (Pm.M.shadowBytes += xm, Pm.W.set(mm, {
        id: (0, Pm.Q)(mm),
        bytes: new Uint8Array(xm),
        width: Qm,
        height: am,
        texelBytes: Xm,
        missed: 0
      }))
    }

    function Xx(mm, xm) {
      for (const Qm of ["deleteBuffer", "deleteTexture"])(0, im.j)(mm, Qm, (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        return Qm[0] && Qx(Qm[0]), (0, im.i)(mm, this, Qm)
      }));
      (0, im.j)(mm, "shaderSource", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        return Qm[0] && "string" === typeof Qm[1] && jm.set(Qm[0], Qm[1]), (0, im.i)(mm, this, Qm)
      })), (0, im.j)(mm, "attachShader", (mm => function() {
        for (var xm, Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
        const Om = am[0],
          nm = null !== (xm = qm.get(Om)) && void 0 !== xm ? xm : [];
        return nm.push(am[1]), qm.set(Om, nm), (0, im.i)(mm, this, am)
      })), (0, im.j)(mm, "linkProgram", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        const Xm = (0, im.i)(mm, this, Qm);
        return Pm.M.inProbe || function(mm, xm) {
          var Qm, am, Xm;
          "undefined" !== typeof HTMLCanvasElement && mm.canvas instanceof HTMLCanvasElement && function(mm) {
            if (cx.has(mm)) return;
            cx.add(mm);
            for (const xm of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) mm.addEventListener(xm, (mm => {
              Lm.lost < im.e && (Lm.lost++, Zm(`${xm}${"statusMessage"in mm?`: ${String(mm.statusMessage)}`:""}`))
            }))
          }(mm.canvas);
          Pm.M.context ??= mm;
          const Om = null !== (Qm = qm.get(xm)) && void 0 !== Qm ? Qm : [];
          let nm = "",
            gm = "";
          for (const Km of Om) {
            var Ym;
            const mm = null !== (Ym = jm.get(Km)) && void 0 !== Ym ? Ym : "";
            /\bgl_Position\b/.test(mm) ? nm = mm : gm = mm
          }
          const cm = {
            id: (0, Pm.Q)(xm),
            name: null !== (am = null === (Xm = Pm.B.exec(nm)) || void 0 === Xm ? void 0 : Xm[1]) && void 0 !== am ? am : null,
            gl: mm,
            vertex: nm,
            fragment: gm,
            terrain: nx(nm),
            checked: !1,
            firstDraw: !1
          };
          if (zm.set(xm, cm), Pm.S.push([xm, cm]), null !== cm.terrain) {
            const xm = Om.map((xm => {
              var Qm;
              return null !== (Qm = mm.getShaderInfoLog(xm)) && void 0 !== Qm ? Qm : ""
            })).filter((mm => "" !== mm.trim()));
            xm.length > 0 && km(`program ${(0,Pm.U)(cm)} (${cm.terrain}) shader logs:\n${om(xm.join("\n"))}`)
          }
        }(this, Qm[0]), Xm
      })), (0, im.j)(mm, "bufferData", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        const Xm = (0, im.i)(mm, this, Qm);
        if (!Pm.M.inProbe) {
          const mm = xx(this, Qm[0]);
          if (mm) {
            var Om, nm, gm;
            const xm = "number" === typeof Qm[1] ? null : mx(Qm[1], null !== (Om = Qm[3]) && void 0 !== Om ? Om : 0, null !== (nm = Qm[4]) && void 0 !== nm ? nm : 0);
            var Ym;
            if (ax(mm, "number" === typeof Qm[1] ? Qm[1] : null !== (gm = null === xm || void 0 === xm ? void 0 : xm.length) && void 0 !== gm ? gm : 0), xm) null === (Ym = Pm.W.get(mm)) || void 0 === Ym || Ym.bytes.set(xm)
          }
        }
        return Xm
      })), (0, im.j)(mm, "bufferSubData", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        const Xm = (0, im.i)(mm, this, Qm);
        if (!Pm.M.inProbe) {
          var Om, nm;
          const mm = xx(this, Qm[0]),
            xm = mm ? Pm.W.get(mm) : void 0,
            am = mx(Qm[2], null !== (Om = Qm[3]) && void 0 !== Om ? Om : 0, null !== (nm = Qm[4]) && void 0 !== nm ? nm : 0);
          if (xm && am) {
            const mm = Qm[1];
            xm.bytes.set(am.subarray(0, Math.max(0, xm.bytes.length - mm)), mm), Ox("buffer", xm, mm, am.length)
          }
        }
        return Xm
      })), xm && ((0, im.j)(mm, "copyBufferSubData", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        const Xm = (0, im.i)(mm, this, Qm);
        if (!Pm.M.inProbe) {
          const [mm, xm, am, Xm, Om] = Qm, nm = xx(this, mm), gm = xx(this, xm), Ym = nm ? Pm.W.get(nm) : void 0, cm = gm ? Pm.W.get(gm) : void 0;
          cm && (Ym ? cm.bytes.set(Ym.bytes.slice(am, am + Om), Xm) : cm.missed++)
        }
        return Xm
      })), (0, im.j)(mm, "texStorage2D", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        const Xm = (0, im.i)(mm, this, Qm),
          [, , Om, nm, gm] = Qm;
        if (!Pm.M.inProbe && (Om === Pm.i.RGBA32UI || Om === Pm.i.RGBA16UI)) {
          const mm = this.getParameter(Pm.i.TEXTURE_BINDING_2D),
            xm = Om === Pm.i.RGBA32UI ? 16 : 8;
          mm && (Pm.J.set(mm, xm), ax(mm, nm * gm * xm, nm, gm, xm))
        }
        return Xm
      })), (0, im.j)(mm, "texSubImage2D", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        const Xm = (0, im.i)(mm, this, Qm);
        return !Pm.M.inProbe && Qm.length >= 9 && Qm[0] === Pm.i.TEXTURE_2D && 0 === Qm[1] && function(mm, xm) {
          var Qm;
          const am = mm.getParameter(Pm.i.TEXTURE_BINDING_2D),
            Xm = am ? Pm.W.get(am) : void 0;
          if (!Xm) return;
          const [, , Om, nm, gm, Ym] = xm;
          let cm = mx(xm[8], null !== (Qm = xm[9]) && void 0 !== Qm ? Qm : 0);
          if (null === cm && "number" === typeof xm[8]) {
            const Qm = xx(mm, Pm.i.PIXEL_UNPACK_BUFFER),
              am = Qm ? Pm.W.get(Qm) : void 0;
            cm = am ? am.bytes.subarray(xm[8]) : null
          }
          if (null === cm) return void Xm.missed++;
          const Km = mm.getParameter(Pm.i.UNPACK_ROW_LENGTH) || gm,
            ym = mm.getParameter(Pm.i.UNPACK_SKIP_ROWS),
            em = mm.getParameter(Pm.i.UNPACK_SKIP_PIXELS),
            Fm = Xm.texelBytes;
          for (let bm = 0; bm < Ym; bm++) {
            const mm = ((ym + bm) * Km + em) * Fm,
              xm = ((nm + bm) * Xm.width + Om) * Fm;
            Xm.bytes.set(cm.subarray(mm, mm + gm * Fm), xm)
          }
          Ox("texture", Xm, (nm * Xm.width + Om) * Fm, gm * Ym * Fm)
        }(this, Qm), Xm
      })), (0, im.j)(mm, "copyTexSubImage2D", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        const Xm = Qm[0] === Pm.i.TEXTURE_2D ? this.getParameter(Pm.i.TEXTURE_BINDING_2D) : null,
          Om = Xm ? Pm.W.get(Xm) : void 0;
        return Om && Om.missed++, (0, im.i)(mm, this, Qm)
      })));
      for (const Qm of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, im.j)(mm, Qm, (mm => function() {
        for (var xm = arguments.length, am = new Array(xm), Xm = 0; Xm < xm; Xm++) am[Xm] = arguments[Xm];
        const Om = (0, im.i)(mm, this, am);
        return Pm.M.inProbe || Yx(this, Qm, am), Om
      }));
      (0, im.j)(mm, "getExtension", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        const Xm = (0, im.i)(mm, this, Qm);
        return Xm && "object" === typeof Xm && function(mm, xm, Qm) {
          const am = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(xm in am) || Qm.bloxdRenderDebug) return;
          Qm.bloxdRenderDebug = !0;
          for (const Xm of am[xm]) {
            const xm = Qm[Xm];
            "function" === typeof xm && (Qm[Xm] = function() {
              for (var am = arguments.length, Om = new Array(am), nm = 0; nm < am; nm++) Om[nm] = arguments[nm];
              const gm = (0, im.i)(xm, Qm, Om);
              return Pm.M.inProbe || Yx(mm, Xm, Om), gm
            })
          }
        }(this, Qm[0], Xm), Xm
      }))
    }

    function Ox(mm, xm, Qm, am) {
      Rm[mm] += am, Hm < 32 && xm.bytes.length >= 1 << 20 && (Hm++, km(`upload ${mm} #${xm.id} +${Qm} ${am} B`))
    }

    function nx(mm) {
      if (!mm.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(mm) || /in uvec3 _p2vs_location0\b/.test(mm) ? "inst" : "tex"
    }

    function gx(mm, xm, Qm) {
      var am;
      if (Qm.checked) return;
      Qm.checked = !0;
      const Xm = mm.getProgramParameter(xm, Pm.i.LINK_STATUS),
        Om = (null !== (am = mm.getProgramInfoLog(xm)) && void 0 !== am ? am : "").trim();
      var nm;
      null === Qm.terrain && Xm || (Zm(`program ${(0,Pm.U)(Qm)} ${null!==(nm=Qm.terrain)&&void 0!==nm?nm:"other"} link ${Xm?"ok":"FAILED"}${Om?`: ${om(Om,300)}`:""}`), Om && km(`program ${(0,Pm.U)(Qm)} link log:\n${om(Om)}`))
    }

    function Yx(mm, xm, Qm) {
      var am;
      const Xm = mm.getParameter(Pm.i.CURRENT_PROGRAM),
        Om = Xm ? zm.get(Xm) : void 0;
      if (!Xm || !Om) return;
      const nm = null !== (am = Om.terrain) && void 0 !== am ? am : "other",
        {
          iy: gm,
          instances: Ym
        } = function(mm, xm) {
          switch (mm) {
            case "drawArrays":
              return {
                iy: [
                  [xm[1], xm[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                iy: [
                  [xm[1], xm[2]]
                ], instances: xm[3]
              };
            case "drawElements":
              return {
                iy: [
                  [0, xm[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                iy: [
                  [0, xm[1]]
                ], instances: xm[4]
              };
            case "multiDrawArraysWEBGL": {
              const mm = xm[1],
                Qm = xm[3],
                am = xm[2],
                Xm = xm[4],
                Om = [];
              for (let nm = 0; nm < xm[5]; nm++) Om.push([mm[am + nm], Qm[Xm + nm]]);
              return {
                iy: Om,
                instances: 1
              }
            }
            default:
              return {
                iy: [], instances: 0
              }
          }
        }(xm, Qm),
        cm = "inst" === Om.terrain ? Ym : gm.reduce(((mm, xm) => {
          let [, Qm] = xm;
          return mm + Qm
        }), 0) / 6;
      if (Cm[nm].draws++, Cm[nm].faces += cm, null === Om.terrain) return;
      if (Pm.M.context = mm, !Om.firstDraw) {
        Om.firstDraw = !0, gx(mm, Xm, Om), vx || (vx = !0, Zm(function(mm) {
          var xm;
          const Qm = mm.getParameter(Pm.i.DEPTH_FUNC),
            am = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Xm = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in mm && mm.getParameter(Pm.i.DRAW_FRAMEBUFFER_BINDING)) {
            const xm = mm;
            Xm = xm.getFramebufferAttachmentParameter(Pm.i.DRAW_FRAMEBUFFER, Pm.i.DEPTH_ATTACHMENT, Pm.i.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(xm.getFramebufferAttachmentParameter(Pm.i.DRAW_FRAMEBUFFER,Pm.i.DEPTH_ATTACHMENT,Pm.i.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(xm.getFramebufferAttachmentParameter(Pm.i.DRAW_FRAMEBUFFER,Pm.i.DEPTH_ATTACHMENT,Pm.i.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Om = mm.getParameter(Pm.i.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(xm=am[Qm])&&void 0!==xm?xm:`0x${Qm.toString(16)}`} clear ${Om}${516===Qm||518===Qm?" (reverse-Z)":""}, samples ${String(mm.getParameter(Pm.i.SAMPLES))}, ${Xm}`
        }(mm)));
        const Qm = mm.getError();
        Qm !== Pm.i.NO_ERROR && Lm.gl < im.e && (Lm.gl++, Zm(`GL error 0x${Qm.toString(16)} after program ${(0,Pm.U)(Om)}'s first terrain draw (${xm})`))
      }
      const Km = Pm.M.pendingCheck;
      null !== Km && (Km.terrainDraws++, Km.draws.length < im.h && Sm(mm, Xm, Om, xm, gm, Ym))
    }
    let vx = !1;
    const cx = new WeakSet;
    var Kx = Qm(7614),
      yx = Qm(8273);
    const ex = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Fx = !1;
    const bx = new WeakSet,
      Vx = new WeakMap,
      Dx = new WeakMap,
      ux = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Px = 0,
      tx = !1,
      Jx = null,
      Ax = {
        draws: 0,
        faces: 0
      };

    function Zx(mm) {
      const xm = globalThis[mm];
      return null === xm || void 0 === xm ? void 0 : xm.prototype
    }

    function kx(mm) {
      return mm && "function" === typeof mm[Symbol.iterator] ? [...mm].sort().join(" ") : ""
    }

    function ox(mm, xm) {
      const Qm = null !== mm && void 0 !== mm ? mm : {},
        am = null !== xm && void 0 !== xm ? xm : Object.keys(Object.getPrototypeOf(Qm)).concat(Object.keys(Qm));
      return [...new Set(am)].filter((mm => "number" === typeof Qm[mm])).map((mm => `${mm} ${String(Qm[mm])}`)).join(", ")
    }

    function Sx(mm, xm) {
      var Qm;
      const am = null !== (Qm = xm.vertex) && void 0 !== Qm ? Qm : {};
      if (am.module && bx.has(am.module)) {
        var Xm;
        const Qm = String(null !== (Xm = am.entryPoint) && void 0 !== Xm ? Xm : "");
        if (Qm.startsWith("vs_packed") && Vx.set(mm, Qm), !tx) {
          var Om, nm, gm, Ym, cm;
          tx = !0;
          const mm = null !== (Om = xm.depthStencil) && void 0 !== Om ? Om : {},
            am = null !== (nm = xm.multisample) && void 0 !== nm ? nm : {},
            Xm = String(null !== (gm = mm.depthCompare) && void 0 !== gm ? gm : "");
          Zm(`WebGPU terrain pipeline ${Qm}: depth ${String(null!==(Ym=mm.format)&&void 0!==Ym?Ym:"none")} ${Xm}${Xm.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(cm=am.count)&&void 0!==cm?cm:1)}`)
        }
      }
    }

    function Tx(mm) {
      (0, im.j)(mm, "setPipeline", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        return Dx.set(this, Qm[0]), (0, im.i)(mm, this, Qm)
      }));
      for (const xm of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, im.j)(mm, xm, (mm => function() {
        const Qm = Dx.get(this),
          am = Qm ? Vx.get(Qm) : void 0;
        for (var Xm = arguments.length, Om = new Array(Xm), nm = 0; nm < Xm; nm++) Om[nm] = arguments[nm];
        return void 0 !== am && rx(xm, am, Om), (0, im.i)(mm, this, Om)
      }))
    }

    function rx(mm, xm, Qm) {
      var am;
      (Ax.draws++, "draw" === mm || "drawIndexed" === mm) && (Ax.faces += Qm[0] * (null !== (am = Qm[1]) && void 0 !== am ? am : 1) / 6);
      if (null !== Jx && Jx.length < im.h) {
        const am = ("draw" === mm ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === mm ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((xm, am) => {
          const Xm = mm.endsWith("Indirect") ? Qm[1] : Qm[am];
          return `${xm} ${String(null!==Xm&&void 0!==Xm?Xm:"instances"===xm?1:0)}`
        }));
        Jx.push(`  ${xm} ${mm} ${am.join(" ")}`)
      }
    }

    function dx() {
      if (Fx || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Fx = !0, (0, im.j)(Zx("GPU"), "requestAdapter", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        return (0, im.i)(mm, this, Qm).then((mm => {
          var xm;
          mm ? function(mm) {
            var xm;
            const Qm = null !== (xm = mm.info) && void 0 !== xm ? xm : {};
            Zm(`WebGPU adapter ${["vendor","architecture","device","description"].map((mm=>{var xm;return`${mm} "${String(null!==(xm=Qm[mm])&&void 0!==xm?xm:"")}"`})).join(" ")}${mm.isFallbackAdapter?" (fallback)":""}`), Zm(`WebGPU adapter features ${kx(mm.features)}`), Zm(`WebGPU adapter limits ${ox(mm.limits,ex)}`), km(`WebGPU adapter all limits ${ox(mm.limits,null)}`)
          }(mm) : Zm(`WebGPU requestAdapter(${JSON.stringify(null!==(xm=Qm[0])&&void 0!==xm?xm:{})}) gave none`);
          return mm
        }))
      })), (0, im.j)(Zx("GPUAdapter"), "requestDevice", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        return (0, im.i)(mm, this, Qm).then((mm => (function(mm) {
          Zm(`WebGPU device features ${kx(mm.features)}`), Zm(`WebGPU device limits ${ox(mm.limits,ex)}`), mm.addEventListener("uncapturederror", (mm => {
            if (ux.uncaptured < im.e) {
              var xm, Qm, am;
              ux.uncaptured++;
              const Xm = mm.error;
              Zm(`WebGPU uncaptured ${null!==(xm=null===Xm||void 0===Xm||null===(Qm=Xm.constructor)||void 0===Qm?void 0:Qm.name)&&void 0!==xm?xm:"error"}: ${om(String(null!==(am=null===Xm||void 0===Xm?void 0:Xm.message)&&void 0!==am?am:""),600)}`)
            }
          }));
          const xm = mm.lost;
          null === xm || void 0 === xm || xm.then((mm => {
            var xm;
            Zm(`WebGPU device lost (${String(mm.reason)}): ${om(String(null!==(xm=mm.message)&&void 0!==xm?xm:""),600)}`)
          }))
        }(mm), mm)), (mm => {
          throw Zm(`WebGPU requestDevice failed: ${String(mm)}`), mm
        }))
      }));
      const mm = Zx("GPUDevice");
      (0, im.j)(mm, "createShaderModule", (mm => function() {
        for (var xm, Qm, am = arguments.length, Xm = new Array(am), Om = 0; Om < am; Om++) Xm[Om] = arguments[Om];
        const nm = (0, im.i)(mm, this, Xm);
        return function(mm, xm) {
          const Qm = xm.includes("decodeQuad");
          Qm && bx.add(mm);
          const am = mm.getCompilationInfo;
          null === am || void 0 === am || am.call(mm).then((mm => {
            if (0 === mm.messages.length && !Qm) return;
            const xm = {};
            for (const Qm of mm.messages) {
              var am;
              xm[String(Qm.type)] = (null !== (am = xm[String(Qm.type)]) && void 0 !== am ? am : 0) + 1
            }
            const Xm = mm.messages.map((mm => `${String(mm.type)} ${String(mm.lineNum)}:${String(mm.linePos)} ${String(mm.message)}`)).join("\n");
            ux.compile < im.e && (ux.compile++, Zm(`WebGPU ${Qm?"terrain ":""}shader module compiled: ${JSON.stringify(xm)}${Xm?` first: ${om(Xm.split("\n")[0],300)}`:""}`)), Xm && km(`WebGPU shader module messages:\n${om(Xm)}`)
          }))
        }(nm, String(null !== (xm = (null !== (Qm = Xm[0]) && void 0 !== Qm ? Qm : {}).code) && void 0 !== xm ? xm : "")), nm
      })), (0, im.j)(mm, "createRenderPipeline", (mm => function() {
        for (var xm, Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
        const Om = (0, im.i)(mm, this, am);
        return Sx(Om, null !== (xm = am[0]) && void 0 !== xm ? xm : {}), Om
      })), (0, im.j)(mm, "createRenderPipelineAsync", (mm => function() {
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        return (0, im.i)(mm, this, Qm).then((mm => {
          var xm;
          return Sx(mm, null !== (xm = Qm[0]) && void 0 !== xm ? xm : {}), mm
        }), (mm => {
          var xm;
          throw function(mm, xm) {
            var Qm, am, Xm;
            if (ux.rejected >= im.e) return;
            ux.rejected++;
            const {
              reason: Om,
              message: nm
            } = null !== xm && void 0 !== xm ? xm : {}, gm = String(null !== (Qm = (null !== (am = mm.vertex) && void 0 !== am ? am : {}).entryPoint) && void 0 !== Qm ? Qm : "");
            Zm(`WebGPU pipeline "${String(null!==(Xm=mm.label)&&void 0!==Xm?Xm:"")}" ${gm} rejected (${String(null!==Om&&void 0!==Om?Om:"no reason")}): ${om(String(null!==nm&&void 0!==nm?nm:xm),600)}`)
          }(null !== (xm = Qm[0]) && void 0 !== xm ? xm : {}, mm), mm
        }))
      })), (0, im.j)(Zx("GPUCanvasContext"), "configure", (mm => function() {
        for (var xm, Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
        const Om = null !== (xm = am[0]) && void 0 !== xm ? xm : {};
        var nm, gm;
        Px++ < 3 && Zm(`WebGPU canvas ${String(Om.format)} ${String(null!==(nm=Om.colorSpace)&&void 0!==nm?nm:"srgb")} alpha ${String(null!==(gm=Om.alphaMode)&&void 0!==gm?gm:"opaque")}`);
        return (0, im.i)(mm, this, am)
      })), Tx(Zx("GPURenderPassEncoder")), Tx(Zx("GPURenderBundleEncoder"))
    }
    const sx = 1e4,
      Gx = 6e4,
      fx = 5e3,
      hx = 3e3,
      Ux = 100;
    let Nx = null,
      wx = !1,
      Ix = {
        ...Kx.d
      },
      Ex = !1,
      Bx = null,
      px = 0,
      lx = () => {};
    const Mx = new Promise((mm => {
      lx = mm
    }));

    function ix() {
      var mm;
      wx || (wx = !0, Ix = Object.assign(window.bloxdRenderDebug ??= {
        ...Kx.d
      }, {
        faceCull: "0" === (0, Om.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (mm = (0, Om.k)("adrenoProbe")) && void 0 !== mm ? mm : ""
      }), Zm("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Wm || "undefined" === typeof window || (Wm = !0, "undefined" !== typeof WebGL2RenderingContext && Xx(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Xx(WebGLRenderingContext.prototype, !1)), dx(), (0, Om.e)("renderProbe", (() => {
        Cx("console")
      })), zx(), setInterval(Hx, fx))
    }

    function Wx(mm) {
      var xm, Qm;
      ix(), Nx = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.backend) && void 0 !== xm ? xm : null;
      const am = `, renderer param ${null!==(Qm=(0,Om.k)("renderer"))&&void 0!==Qm?Qm:"none"}, faceCull ${"0"===Ix.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Ix.adrenoProbe||"none"}`;
      Zm(`${(0,yx.d)(mm)}${null===mm?"":am}`)
    }

    function jx() {
      const mm = performance.now(),
        xm = qx(Mx, sx, Gx).then((xm => Cx(`${Math.round((performance.now()-mm)/1e3)} s after playable${xm?"":", no terrain drawn yet"}`)));
      (0, Xm.e)(Zm, (async () => {
        await xm, await Bx
      }))
    }
    async function qx(mm, xm, Qm) {
      const Xm = (0, am.d)(Qm).then((() => !1));
      return await (0, am.d)(xm), Promise.race([mm.then((() => !0)), Xm])
    }

    function zx() {
      requestAnimationFrame((() => {
        px++, zx()
      }))
    }

    function Lx() {
      var mm, xm, Qm;
      if (Ex) return;
      (Ex = !0, Zm(`renderer caps ${null!==(mm=Ix.caps)&&void 0!==mm?mm:"(not noted)"}; terrain fetch ${null!==(xm=Ix.fetch)&&void 0!==xm?xm:"(not noted)"}`), Ix.adrenoProbe) && Zm(`adrenoProbe ${Ix.adrenoProbe} asked; in force (storage fetch only): ${null!==(Qm=Ix.probe)&&void 0!==Qm?Qm:"(not noted)"}`);
      const am = Pm.M.context;
      if (am) {
        for (const mm of function(mm) {
            var xm;
            const Qm = [],
              am = mm.getExtension("WEBGL_debug_renderer_info"),
              Xm = am ? mm.getParameter(am.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Om = am ? mm.getParameter(am.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Qm.push(`GL ${String(mm.getParameter(mm.VERSION))} | ${String(mm.getParameter(mm.SHADING_LANGUAGE_VERSION))} | ${String(mm.getParameter(mm.VENDOR))} / ${String(mm.getParameter(mm.RENDERER))}`), Qm.push(`GL unmasked ${Xm} / ${Om}`);
            const nm = [
              ["MAX_TEXTURE_SIZE", mm.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", mm.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", mm.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", mm.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", mm.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", mm.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", mm.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in mm && nm.push(["MAX_UNIFORM_BLOCK_SIZE", mm.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", mm.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", mm.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", mm.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Qm.push(`GL limits ${nm.map((xm=>{let[Qm,am]=xm;return`${Qm} ${String(mm.getParameter(am))}`})).join(", ")}`);
            const gm = (xm, Qm) => {
              const am = mm.getShaderPrecisionFormat(xm, mm.HIGH_FLOAT),
                Xm = mm.getShaderPrecisionFormat(xm, mm.HIGH_INT);
              return `${Qm} highp float ${am?`${am.rangeMin}/${am.rangeMax}/${am.precision}`:"?"} int ${Xm?`${Xm.rangeMin}/${Xm.rangeMax}/${Xm.precision}`:"?"}`
            };
            Qm.push(`GL precision ${gm(mm.VERTEX_SHADER,"VS")}, ${gm(mm.FRAGMENT_SHADER,"FS")}`);
            const Ym = mm.getContextAttributes();
            return Qm.push(`GL context ${JSON.stringify(Ym)} drawingBuffer ${mm.drawingBufferWidth}x${mm.drawingBufferHeight}${"drawingBufferFormat"in mm?` format 0x${Number(mm.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in mm?` ${String(mm.drawingBufferColorSpace)}`:""}`), Qm.push(`GL extensions ${(null!==(xm=mm.getSupportedExtensions())&&void 0!==xm?xm:[]).join(" ")}`), Qm
          }(am)) Zm(mm);
        ! function() {
          if (!Pm.M.context) return;
          let mm = 0,
            xm = 0;
          for (const [Qm, am] of Pm.S) !am.gl.isContextLost() && am.gl.isProgram(Qm) && (xm++, gx(am.gl, Qm, am), null !== am.terrain && mm++);
          Zm(`programs: ${xm} live of ${Pm.S.length} linked, ${mm} packed terrain; CPU page copies ${Math.round(Pm.M.shadowBytes/1048576)} MiB (${Pm.M.uncopied} over budget)`)
        }()
      }
    }

    function Cx(mm) {
      return Bx ??= async function(mm) {
        Lx(), "webgpu" === Nx ? (Rx(), "1" === Ix.slotCheck && Zm("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Ix.slotCheck = "1", await
          function(mm) {
            if (null !== Jx) return Promise.resolve();
            const xm = [];
            return Jx = xm, new Promise((Qm => {
              setTimeout((() => {
                Jx = null, Zm(`WebGPU draw ranges (${mm}): ${xm.length} terrain draws recorded in a second (first ${im.h}; bundles replay without new ones)`);
                for (const mm of xm) Zm(mm);
                Qm()
              }), 1e3)
            }))
          }(mm), await async function() {
            if (await (0, Kx.h)(Ix, "slotCheck", ["1"], hx, Ux), "1" === Ix.slotCheck) return void Zm(`slot check: no answer in ${hx} ms (only the storage fetch has one; a later answer logs on its own)`);
            Rx()
          }()) : await Mm(mm);
        Zm(`check (${mm}) done: bloxdDebug.save() downloads it all`)
      }(mm).catch((xm => {
        Zm(`check (${mm}) failed: ${String(xm)}`)
      })).finally((() => {
        Bx = null
      })), Bx
    }

    function Rx() {
      void 0 !== Ix.slotCheck && "1" !== Ix.slotCheck && (Zm(Ix.slotCheck), delete Ix.slotCheck)
    }

    function Hx() {
      const mm = mm => px ? (mm / px).toFixed(1) : "0",
        xm = function() {
          const mm = Ax;
          return Ax = {
            draws: 0,
            faces: 0
          }, mm
        }(),
        Qm = function() {
          const mm = Cm;
          return Cm = {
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
        am = function() {
          const mm = Rm;
          return Rm = {
            buffer: 0,
            texture: 0
          }, mm
        }();
      Rx(), ("webgpu" === Nx ? xm.draws : Qm.inst.draws + Qm.tex.draws) > 0 && lx();
      const Xm = "webgpu" === Nx ? [`terrain ${mm(xm.draws)} draws ${mm(xm.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((mm => Qm[mm].draws > 0)).map((xm => `${xm} ${mm(Qm[xm].draws)} draws ${mm(Qm[xm].faces)} faces a frame`));
      Zm(`${px} frames: ${Xm.join(", ")||"no draws"}; uploaded ${Math.round(am.buffer/1024)} KiB to buffers, ${Math.round(am.texture/1024)} KiB to data textures`), px = 0
    }
  },
  8256: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Dm,
      D: () => nm,
      H: () => bm,
      J: () => Jm,
      M: () => Am,
      Q: () => om,
      S: () => Pm,
      T: () => Om,
      U: () => um,
      W: () => tm,
      b: () => Ym,
      c: () => cm,
      e: () => Km,
      i: () => am,
      m: () => Vm,
      o: () => gm,
      p: () => ym,
      q: () => em,
      u: () => Xm,
      y: () => Fm
    });
    const am = {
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
      Xm = "_vs2fs_location0";

    function Om(mm) {
      return mm.replace(`\nvec3 ${Xm} = vec3(0);\n`, `\nout vec3 ${Xm};\n`)
    }
    const nm = 0,
      gm = 4,
      Ym = 6,
      cm = [0, 1, 2, 0, 2, 3],
      Km = 2048,
      ym = 4,
      em = 256,
      Fm = 64,
      bm = 268435456,
      Vm = 65536,
      Dm = /^#version [^\n]*\/\/ program (\S+)$/m;

    function um(mm) {
      return null === mm.name ? `#${mm.id}` : `#${mm.id} ${mm.name}`
    }
    const Pm = [],
      tm = new WeakMap,
      Jm = new WeakMap,
      Am = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Zm = 1;
    const km = new WeakMap;

    function om(mm) {
      if (null === mm) return 0;
      let xm = km.get(mm);
      return void 0 === xm && (xm = Zm++, km.set(mm, xm)), xm
    }
  },
  8262: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      h: () => Om,
      i: () => nm,
      j: () => gm
    });
    var am = Qm(8265);
    const Xm = 20,
      Om = 24,
      nm = Reflect.apply;

    function gm(mm, xm, Qm) {
      if (!mm) return;
      const Xm = mm[xm];
      if ("function" === typeof Xm) {
        const Om = Qm(Xm);
        mm[xm] = Om, (0, am.m)(Om, Xm)
      }
    }
  },
  8273: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm
    });
    var am = Qm(6586);

    function Xm(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, am.h)();
      if (null === mm) return "backend: none picked (no renderer build)";
      const Xm = mm.adapter ? `${mm.adapter.vendor}/${mm.adapter.architecture}` : "none",
        Om = null !== (xm = mm.featureLevel) && void 0 !== xm ? xm : mm.adapter ? "core" : "none",
        nm = null === Qm ? "" : `, android_compat_webgpu_v1 ${Qm}`;
      return `backend ${mm.backend}: reason ${mm.reason}, source ${mm.source}, adapter ${Xm}, featureLevel ${Om}${nm}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);