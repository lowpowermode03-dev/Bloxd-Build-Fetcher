export const id = 66;
export const ids = [66];
export const modules = {
  7839: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi
    });
    var ei = Ui(22),
      Ri = Ui(31),
      Wi = Ui(1598),
      mi = Ui(1653);
    const li = 3e4,
      Gi = 1e3;

    function Ii() {
      return "visible" === document.visibilityState && "inGame" === ei.c.get("gameState") && (0, Wi.E)()
    }

    function vi(ii, ui) {
      (0, mi.u)() || function(ii, ui, Ui) {
        let ei = 0;
        const Ri = setInterval((() => {
          ui() && (ei += Gi, ei >= ii && (clearInterval(Ri), Ui()))
        }), Gi)
      }(li, Ii, (() => {
        ui().then((() => {
          ii(`saved for the player after ${li/1e3} s of play`), (0, mi.G)(), Ri.h.dS("chat", {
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
  7835: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      installRenderDebug: () => Mu,
      renderDebugPlayable: () => Ju,
      startRenderDebug: () => bu,
      waitForDraw: () => wu
    });
    var ei = Ui(2487),
      Ri = Ui(7839),
      Wi = Ui(1653);
    const mi = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function li(ii) {
      return 7 & ii
    }

    function Gi(ii) {
      return ii >>> 11 & 1
    }

    function Ii(ii) {
      return [1 + (ii >>> 18 & 63), 1 + (ii >>> 24 & 63)]
    }
    const vi = 9 / 16,
      Si = 7 / 16,
      Pi = 9 / 16;

    function Di(ii, ui) {
      const [Ui, , ei] = ii, Ri = li(ei), Wi = function(ii, ui, Ui) {
        return ui + (1 === (22 >>> ii & 1) ? 4 - Ui : Ui) & 3
      }(Ri, Gi(ei), ui), mi = Ri >>> 1, [Di, Zi] = Ii(Ui), Xi = 1 === Wi || 2 === Wi ? Di : 0, Qi = Wi >= 2 ? Zi : 0, zi = [63 & Ui, Ui >>> 6 & 63, Ui >>> 12 & 63], Yi = [...zi];
      return Yi[2 === mi ? 0 : 2] += Xi, Yi[1 === mi ? 0 : 1] += Qi, Yi[1] += function(ii, ui, Ui) {
          if (ii >>> 21 & 1) return 0;
          const ei = ui >>> 1 !== 1;
          return (ei ? Ui >= 2 : 2 === ui) ? -(ii >>> 12 & 15) / 16 : ei ? (ii >>> 24 & 15) / 16 : 0
        }(ei, Ri, Wi),
        function(ii, ui, Ui, ei) {
          if (0 === (ii >>> 21 & 1)) return;
          const Ri = ii >>> 25 & 15;
          if (0 !== Ri) {
            const Wi = 3 === (ii >>> 22 & 3),
              mi = Wi ? (3 + 2 * (3 & Ri)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & Ri],
              li = Wi ? (5 + 2 * (Ri >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][Ri >>> 2],
              Gi = (ii >>> 22 & 1 ? ui >>> 1 === 2 : 1 === (ii >>> 24 & 1)) ? 0 : 2;
            ei[Gi] = Ui[Gi] + (ei[Gi] > Ui[Gi] ? li : mi)
          }
          if (ii >>> 22 & 1) ei[ui >>> 1] += 0 === (1 & ui) ? vi : -vi;
          else if (ii >>> 23 & 1) {
            const ui = ii >>> 24 & 1 ? 2 : 0;
            ei[ui] = Ui[ui] + (ei[ui] > Ui[ui] ? Pi : Si)
          }
        }(ei, Ri, zi, Yi), Yi
    }

    function Zi(ii) {
      const ui = Math.max(...Ii(ii[0]));
      return 1 === ui ? "1" : ui <= 4 ? "2-4" : ui <= 16 ? "5-16" : "17-64"
    }
    const Xi = 16;

    function Qi(ii) {
      let ui = 2166136261;
      for (let Ui = 0; Ui < ii.length; Ui++) ui = Math.imul(ui ^ ii[Ui], 16777619);
      return ui >>> 0
    }

    function zi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const ei = Math.max(0, ui - Ui),
        Ri = Math.min(ii.length, ui + Ui),
        Wi = [];
      for (let mi = ei; mi < Ri; mi++) {
        const Ui = ii[mi].toString(16).padStart(2, "0");
        Wi.push(mi === ui ? `[${Ui}]` : Ui)
      }
      return Wi.join(" ")
    }
    var Yi = Ui(7845);
    class di {
      constructor(ii, ui) {
        this.print = ii, this.now = ui, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.OS = [], this.dropped = 0
      }
      line(ii) {
        const ui = this.now();
        if (ui - this.second >= 1e3 && (this.second = ui, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(ii);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ii} (the last line here: the rest go to bloxdDebug.save())` : ii)
      }
      keep(ii) {
        this.sections++, this.store(ii)
      }
      store(ii) {
        this.OS.push(`${new Date(Date.now()).toISOString()} ${ii}`), this.OS.length > 2e4 && (this.OS.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.OS].join("\n")
      }
    }
    let si = null;

    function Oi() {
      if (null === si) {
        const ii = new di((ii => {
          (0, Wi.m)("render", ii)
        }), (() => performance.now()));
        (0, Wi.l)("render", (() => ii.dump())), si = ii
      }
      return si
    }

    function ti(ii) {
      Oi().line(ii)
    }

    function Ti(ii) {
      Oi().keep(ii)
    }

    function qi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ii.length <= ui ? ii : `${ii.slice(0,ui)}... (${ii.length-ui} more characters)`
    }

    function gi(ii, ui, Ui, ei, Ri, Wi) {
      const mi = Yi.N.pendingCheck;
      if (null === mi) return;
      const li = "undefined" !== typeof WebGL2RenderingContext && ii instanceof WebGL2RenderingContext,
        Gi = {
          gl: ii,
          program: Ui,
          call: ei,
          IP: Ri,
          instances: Wi,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (mi.draws.push(Gi), li) try {
        const ei = function(ii) {
          const ui = [],
            Ui = new Map,
            ei = Math.min(16, ii.getParameter(Yi.l.MAX_VERTEX_ATTRIBS));
          for (let Ri = 0; Ri < ei; Ri++) {
            if (!ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const ei = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Wi = ii.getVertexAttribOffset(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_POINTER),
              mi = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_STRIDE),
              li = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_SIZE),
              Gi = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_TYPE),
              Ii = "VERTEX_ATTRIB_ARRAY_INTEGER" in ii && ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_INTEGER),
              vi = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ii ? ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Ui.set(Ri, {
              buffer: ei,
              offset: Wi,
              stride: mi
            }), ui.push(`@${Ri} buf#${(0,Yi.Q)(ei)} +${Wi} stride ${mi} ${li}x0x${Gi.toString(16)}${Ii?" int":""} div ${vi}`)
          }
          return {
            lines: ui,
            byLocation: Ui
          }
        }(ii);
        if (Gi.attributes = ei.lines, "inst" === Ui.terrain) {
          const {
            group: Ri,
            chunk: li
          } = function(ii, ui, Ui) {
            const ei = ui.get(Yi.b),
              Ri = ii.getVertexAttrib(Yi.b, Yi.l.CURRENT_VERTEX_ATTRIB),
              Wi = ei ? `+${ei.offset}` : Ri ? Array.from(Ri).slice(0, 3).join(",") : "?";
            let mi = Ui.groups.get(Wi);
            return void 0 === mi && (mi = Ui.groups.size, Ui.groups.set(Wi, mi)), {
              group: mi,
              chunk: Wi
            }
          }(ii, ei.byLocation, mi);
          Gi.group = Ri, Gi.chunk = li;
          for (const ii of [Yi.F, Yi.o]) {
            var Ii;
            const ui = null === (Ii = ei.byLocation.get(ii)) || void 0 === Ii ? void 0 : Ii.buffer;
            ui && Gi.pages.push({
              kind: "buf",
              buffer: ui
            })
          }! function(ii, ui, Ui, ei, Ri, Wi, mi) {
            const li = ei.get(Yi.F),
              Gi = mi.parts.get(Wi);
            if (void 0 === Gi && mi.parts.size >= Yi.r) return;
            const Ii = Math.min(Ri, Yi.z, Yi.u - (null !== Gi && void 0 !== Gi ? Gi : 0));
            if (null === li || void 0 === li || !li.buffer || Ii <= 0) return;
            const vi = ri(ii, ui, Ui);
            if (!vi) return;
            const Si = li.stride || 12,
              Pi = Hi(ii, li.buffer, li.offset, (Ii - 1) * Si + 12),
              Di = new DataView(Pi.buffer),
              Zi = function(ii, ui) {
                const Ui = function(ii) {
                    const ui = Ni.get(ii);
                    if (void 0 !== ui && (null === ui || ii.isProgram(ui))) return ui;
                    Yi.N.inProbe = !0;
                    let Ui = null;
                    try {
                      Ui = ki(ii, Ei, fi, "fed", "the record feed")
                    } finally {
                      Yi.N.inProbe = !1
                    }
                    return Ni.set(ii, Ui), Ui
                  }(ii),
                  ei = Ui ? Vi(ii, Ui, ui, (() => {
                    ii.drawArraysInstanced(Yi.l.POINTS, 0, 1, ui)
                  }), "decode probe input (the record feed)") : null;
                return ei ? new Uint32Array(ei.buffer) : null
              }(ii, Ii);
            Zi || mi.fed.failed++;
            const Xi = Vi(ii, vi, 4 * Ii, (() => {
              ii.drawArraysInstanced(Yi.l.POINTS, 0, 4, Ii)
            }));
            if (!Xi) return;
            mi.parts.set(Wi, (null !== Gi && void 0 !== Gi ? Gi : 0) + Ii);
            for (let Qi = 0; Qi < Ii; Qi++) {
              const ii = Qi * Si,
                ui = [Di.getUint32(ii, !0), Di.getUint32(ii + 4, !0), Di.getUint32(ii + 8, !0)],
                Ui = Zi ? [Zi[3 * Qi], Zi[3 * Qi + 1], Zi[3 * Qi + 2]] : ui;
              Zi && (mi.fed.records++, Ui.some(((ii, Ui) => ii !== ui[Ui])) && (mi.fed.differing++, mi.fed.first.length < 8 && mi.fed.first.push(`part ${Wi} instance ${Qi}: fed ${Ui.map(Fi).join(" ")} buffer ${ui.map(Fi).join(" ")}`)));
              for (let ei = 0; ei < 4; ei++) {
                const ii = 3 * (4 * Qi + ei);
                mi.vertices.push({
                  record: Ui,
                  slot: ei,
                  group: Wi,
                  gpu: [Xi[ii], Xi[ii + 1], Xi[ii + 2]]
                })
              }
            }
          }(ii, ui, Ui, ei.byLocation, Wi, Ri, mi)
        } else {
          const ei = yi(ii, ui, 16),
            Wi = yi(ii, ui, 8);
          for (const ii of [ei, Wi]) ii && Gi.pages.push({
            kind: "tex",
            texture: ii
          });
          ei && function(ii, ui, Ui, ei, Ri, Wi) {
            if (Wi.parts.size >= Yi.r) return;
            const mi = ri(ii, ui, Ui);
            if (!mi) return;
            let li = 6 * Yi.u;
            const Gi = [];
            for (const [Di, Zi] of Ri) {
              const ii = Math.min(Zi, li, Math.max(6, 6 * Math.floor(Yi.u / Ri.length)));
              ii > 0 && (Gi.push([Di, ii]), li -= ii)
            }
            const Ii = Gi.reduce(((ii, ui) => {
                let [, Ui] = ui;
                return ii + Ui
              }), 0),
              vi = Vi(ii, mi, Ii, (() => {
                for (const [ui, Ui] of Gi) ii.drawArrays(Yi.l.POINTS, ui, Ui)
              }));
            if (!vi) return;
            let Si = 0;
            for (const [Di, Zi] of Gi) {
              const ui = Math.floor(Di / 6),
                Ui = Math.floor((Di + Zi - 1) / 6) - ui + 1,
                Ri = Ki(ii, ei, Yi.h, ui, Ui);
              for (let ii = Di; ii < Di + Zi; ii++, Si++) {
                var Pi;
                const Ui = 4 * (Math.floor(ii / 6) - ui),
                  ei = [Ri[Ui], Ri[Ui + 1], Ri[Ui + 2]];
                Wi.parts.set(Ri[Ui + 3], (null !== (Pi = Wi.parts.get(Ri[Ui + 3])) && void 0 !== Pi ? Pi : 0) + (ii % 6 === 0 ? 1 : 0)), Wi.vertices.push({
                  record: ei,
                  slot: Yi.e[ii % 6],
                  group: Ri[Ui + 3],
                  gpu: [vi[3 * Si], vi[3 * Si + 1], vi[3 * Si + 2]]
                })
              }
            }
          }(ii, ui, Ui, ei, Ri, mi)
        }
      } catch (vi) {
        ti(`decode probe failed on program ${(0,Yi.X)(Ui)}: ${String(vi)}`)
      }
    }

    function ri(ii, ui, Ui) {
      if (void 0 !== Ui.probe) return Ui.probe && ji(ii, ui, Ui.probe), Ui.probe;
      Ui.probe = null, Yi.N.inProbe = !0;
      try {
        Ui.probe = function(ii, ui) {
          return ki(ii, (0, Yi.U)(ui.vertex), ui.fragment, Yi.v, `program ${(0,Yi.X)(ui)}'s twin`)
        }(ii, Ui)
      } finally {
        Yi.N.inProbe = !1
      }
      return Ui.probe && ji(ii, ui, Ui.probe), Ui.probe
    }

    function ki(ii, ui, Ui, ei, Ri) {
      const Wi = [ii.createShader(Yi.l.VERTEX_SHADER), ii.createShader(Yi.l.FRAGMENT_SHADER)],
        mi = ii.createProgram();
      if (!mi || !Wi[0] || !Wi[1]) return null;
      ii.shaderSource(Wi[0], ui), ii.shaderSource(Wi[1], Ui);
      for (const Gi of Wi) ii.compileShader(Gi), ii.attachShader(mi, Gi);
      ii.transformFeedbackVaryings(mi, [ei], Yi.l.INTERLEAVED_ATTRIBS), ii.linkProgram(mi);
      for (const Gi of Wi) ii.deleteShader(Gi);
      var li;
      return ii.getProgramParameter(mi, Yi.l.LINK_STATUS) ? mi : (ti(`decode probe: ${Ri} failed to link: ${qi(null!==(li=ii.getProgramInfoLog(mi))&&void 0!==li?li:"",300)}`), ii.deleteProgram(mi), null)
    }

    function ji(ii, ui, Ui) {
      const ei = ii.getProgramParameter(ui, Yi.l.ACTIVE_UNIFORM_BLOCKS);
      for (let li = 0; li < ei; li++) {
        const ei = ii.getActiveUniformBlockName(ui, li),
          Ri = null === ei ? Yi.l.INVALID_INDEX : ii.getUniformBlockIndex(Ui, ei);
        Ri !== Yi.l.INVALID_INDEX && ii.uniformBlockBinding(Ui, Ri, ii.getActiveUniformBlockParameter(ui, li, Yi.l.UNIFORM_BLOCK_BINDING))
      }
      const Ri = ii.getParameter(Yi.l.CURRENT_PROGRAM);
      ii.useProgram(Ui);
      const Wi = ii.getProgramParameter(ui, Yi.l.ACTIVE_UNIFORMS),
        mi = ii.getActiveUniforms(ui, [...Array(Wi).keys()], Yi.l.UNIFORM_BLOCK_INDEX);
      for (let li = 0; li < Wi; li++) {
        const ei = ii.getActiveUniform(ui, li);
        if (!ei || -1 !== mi[li]) continue;
        const Ri = ei.name.replace(/\[0\]$/, "");
        for (let Wi = 0; Wi < ei.size; Wi++) {
          const mi = ei.size > 1 ? `${Ri}[${Wi}]` : ei.name,
            li = ii.getUniformLocation(ui, mi),
            Gi = ii.getUniformLocation(Ui, mi);
          li && Gi && ni(ii, Gi, ei.type, ii.getUniform(ui, li))
        }
      }
      ii.useProgram(Ri)
    }

    function ni(ii, ui, Ui, ei) {
      const Ri = ArrayBuffer.isView(ei) ? Array.from(ei) : [Number(ei)];
      switch (Ui) {
        case Yi.l.FLOAT:
          return void ii.uniform1f(ui, Ri[0]);
        case Yi.l.FLOAT_VEC2:
          return void ii.uniform2fv(ui, Ri);
        case Yi.l.FLOAT_VEC3:
          return void ii.uniform3fv(ui, Ri);
        case Yi.l.FLOAT_VEC4:
          return void ii.uniform4fv(ui, Ri);
        case Yi.l.FLOAT_MAT3:
          return void ii.uniformMatrix3fv(ui, !1, Ri);
        case Yi.l.FLOAT_MAT4:
          return void ii.uniformMatrix4fv(ui, !1, Ri);
        case Yi.l.UNSIGNED_INT:
          return void ii.uniform1ui(ui, Ri[0]);
        case Yi.l.UNSIGNED_INT_VEC2:
          return void ii.uniform2uiv(ui, Ri);
        case Yi.l.UNSIGNED_INT_VEC3:
          return void ii.uniform3uiv(ui, Ri);
        case Yi.l.UNSIGNED_INT_VEC4:
          return void ii.uniform4uiv(ui, Ri);
        case Yi.l.INT_VEC2:
          return void ii.uniform2iv(ui, Ri);
        case Yi.l.INT_VEC3:
          return void ii.uniform3iv(ui, Ri);
        case Yi.l.INT_VEC4:
          return void ii.uniform4iv(ui, Ri);
        default:
          ii.uniform1i(ui, Ri[0])
      }
    }

    function Vi(ii, ui, Ui, ei) {
      let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Wi = ii.getParameter(Yi.l.CURRENT_PROGRAM),
        mi = ii.getParameter(Yi.l.TRANSFORM_FEEDBACK_BINDING),
        li = ii.getParameter(Yi.l.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Gi = ii.getParameter(Yi.l.COPY_READ_BUFFER_BINDING),
        Ii = ii.isEnabled(Yi.l.RASTERIZER_DISCARD),
        vi = ii.createTransformFeedback(),
        Si = ii.createBuffer();
      Yi.N.inProbe = !0;
      try {
        const Wi = ii.getError();
        Wi !== Yi.l.NO_ERROR && ti(`GL error 0x${Wi.toString(16)} pending before the decode probe (the renderer's)`), ii.useProgram(ui), ii.bindTransformFeedback(Yi.l.TRANSFORM_FEEDBACK, vi), ii.bindBuffer(Yi.l.TRANSFORM_FEEDBACK_BUFFER, Si), ii.bufferData(Yi.l.TRANSFORM_FEEDBACK_BUFFER, 12 * Ui, Yi.l.STREAM_READ), ii.bindBufferBase(Yi.l.TRANSFORM_FEEDBACK_BUFFER, 0, Si), ii.enable(Yi.l.RASTERIZER_DISCARD), ii.beginTransformFeedback(Yi.l.POINTS), ei(), ii.endTransformFeedback(), ii.bindBufferBase(Yi.l.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const mi = ii.getError();
        if (mi !== Yi.l.NO_ERROR) return ti(`${Ri}: GL error 0x${mi.toString(16)} on the feedback draw`), null;
        const li = new Float32Array(3 * Ui);
        return ii.bindBuffer(Yi.l.COPY_READ_BUFFER, Si), ii.getBufferSubData(Yi.l.COPY_READ_BUFFER, 0, li), li
      } finally {
        Ii || ii.disable(Yi.l.RASTERIZER_DISCARD), ii.bindTransformFeedback(Yi.l.TRANSFORM_FEEDBACK, mi), ii.bindBuffer(Yi.l.TRANSFORM_FEEDBACK_BUFFER, li), ii.bindBuffer(Yi.l.COPY_READ_BUFFER, Gi), ii.deleteTransformFeedback(vi), ii.deleteBuffer(Si), ii.useProgram(Wi), Yi.N.inProbe = !1
      }
    }

    function Hi(ii, ui, Ui, ei) {
      const Ri = ii.getParameter(Yi.l.COPY_READ_BUFFER_BINDING),
        Wi = new Uint8Array(ei);
      return ii.bindBuffer(Yi.l.COPY_READ_BUFFER, ui), ii.getBufferSubData(Yi.l.COPY_READ_BUFFER, Ui, Wi), ii.bindBuffer(Yi.l.COPY_READ_BUFFER, Ri), Wi
    }
    const Ei = `#version 300 es\nlayout(location = ${Yi.F}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      fi = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Ni = new WeakMap;

    function yi(ii, ui, Ui) {
      const ei = ii.getProgramParameter(ui, Yi.l.ACTIVE_UNIFORMS),
        Ri = ii.getParameter(Yi.l.ACTIVE_TEXTURE);
      try {
        for (let Ri = 0; Ri < ei; Ri++) {
          const ei = ii.getActiveUniform(ui, Ri);
          if ((null === ei || void 0 === ei ? void 0 : ei.type) !== Yi.l.UNSIGNED_INT_SAMPLER_2D) continue;
          const Wi = ii.getUniformLocation(ui, ei.name),
            mi = Wi ? ii.getUniform(ui, Wi) : -1;
          if (mi < 0) continue;
          ii.activeTexture(Yi.l.TEXTURE0 + mi);
          const li = ii.getParameter(Yi.l.TEXTURE_BINDING_2D);
          if (li && Yi.K.get(li) === Ui) return li
        }
        return null
      } finally {
        ii.activeTexture(Ri)
      }
    }

    function Ki(ii, ui, Ui, ei, Ri) {
      const Wi = new Uint32Array(4 * Ri),
        mi = ii.getParameter(Yi.l.READ_FRAMEBUFFER_BINDING),
        li = ii.createFramebuffer();
      ii.bindFramebuffer(Yi.l.READ_FRAMEBUFFER, li), ii.framebufferTexture2D(Yi.l.READ_FRAMEBUFFER, Yi.l.COLOR_ATTACHMENT0, Yi.l.TEXTURE_2D, ui, 0);
      try {
        let ui = 0;
        for (; ui < Ri;) {
          const mi = ei + ui,
            li = mi % Ui,
            Gi = Math.min(Ri - ui, Ui - li);
          ii.readPixels(li, Math.floor(mi / Ui), Gi, 1, Yi.l.RGBA_INTEGER, Yi.l.UNSIGNED_INT, Wi.subarray(4 * ui, 4 * (ui + Gi))), ui += Gi
        }
      } finally {
        ii.bindFramebuffer(Yi.l.READ_FRAMEBUFFER, mi), ii.deleteFramebuffer(li)
      }
      return Wi
    }

    function ci(ii, ui, Ui) {
      let ei = 0,
        Ri = 0;
      for (let Gi = 0; Gi < ui.bytes.length; Gi += Yi.m) {
        ei++;
        const ii = Math.min(Gi + Yi.m, ui.bytes.length);
        Qi(ui.bytes.subarray(Gi, ii)) !== Qi(Ui.subarray(Gi, ii)) && Ri++
      }
      const Wi = `${ii} ${ui.bytes.length} B cpu ${Qi(ui.bytes).toString(16)} gpu ${Qi(Ui).toString(16)}, ${Ri}/${ei} blocks differ${ui.missed?`, ${ui.missed} GPU-side writes uncopied`:""}`;
      if (0 === Ri) return Wi;
      const {
        count: mi,
        offsets: li
      } = function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const ei = Math.min(ii.length, ui.length);
        let Ri = Math.abs(ii.length - ui.length);
        const Wi = [];
        for (let mi = 0; mi < ei; mi++) ii[mi] !== ui[mi] && (Ri++, Wi.length < Ui && Wi.push(mi));
        return {
          count: Ri,
          offsets: Wi
        }
      }(ui.bytes, Ui);
      return Ti([`${Wi}: ${mi} bytes differ`, ...li.map((ii => `  +${ii}: cpu ${zi(ui.bytes,ii)} | gpu ${zi(Ui,ii)}`))].join("\n")), `${Wi}: ${mi} bytes differ, first at ${li.join(", ")} (context in the saved file)`
    }

    function oi(ii) {
      if (0 === ii.vertices.length) return void ti(`decode probe (${ii.reason}): no terrain draw probed (${ii.draws.length} seen)`);
      const ui = function(ii) {
          const ui = new Map;
          for (const ei of ii) {
            const ii = ui.get(ei.group);
            ii ? ii.push(ei) : ui.set(ei.group, [ei])
          }
          const Ui = {
            vertices: ii.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [ei, Ri] of ui) {
            const ii = new Map,
              ui = Ri.map((ui => {
                const Ui = Di(ui.record, ui.slot),
                  ei = [ui.gpu[0] - Ui[0], ui.gpu[1] - Ui[1], ui.gpu[2] - Ui[2]],
                  Ri = ei.map((ii => Math.round(64 * ii))).join(","),
                  Wi = ii.get(Ri);
                return Wi ? Wi.count++ : ii.set(Ri, {
                  count: 1,
                  offset: ei
                }), Ui
              }));
            let Wi = [0, 0, 0],
              mi = 0;
            for (const Ui of ii.values()) Ui.count > mi && (mi = Ui.count, Wi = Ui.offset);
            Ui.translations.set(ei, Wi), Ri.forEach(((ii, ei) => {
              var Ri;
              const mi = [ui[ei][0] + Wi[0], ui[ei][1] + Wi[1], ui[ei][2] + Wi[2]];
              if (mi.every(((ui, Ui) => {
                  return ei = ii.gpu[Ui], Ri = ui, Math.abs(ei - Ri) <= Math.max(.001, 1e-6 * Math.abs(Ri));
                  var ei, Ri
                }))) return;
              Ui.mismatches++, Ui.byDirection[li(ii.record[2])]++, Ui.byDiagonal[Gi(ii.record[2])]++;
              const Ii = Zi(ii.record);
              Ui.byBand[Ii] = (null !== (Ri = Ui.byBand[Ii]) && void 0 !== Ri ? Ri : 0) + 1, Ui.first.length < Xi && Ui.first.push({
                ...ii,
                expected: mi
              })
            }))
          }
          return Ui
        }(ii.vertices),
        Ui = ui.byDirection.map(((ii, ui) => ii ? `${mi[ui]} ${ii}` : "")).filter(Boolean).join(" "),
        ei = Object.entries(ui.byBand).map((ii => {
          let [ui, Ui] = ii;
          return `${ui}: ${Ui}`
        })).join(" ");
      if (ti(`decode probe (${ii.reason}): ${ui.mismatches}/${ui.vertices} vertices differ from the CPU decode over ${ii.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (ui.mismatches ? ` by direction [${Ui}] diagonal [0: ${ui.byDiagonal[0]} 1: ${ui.byDiagonal[1]}] extent [${ei}]` : "")), ii.fed.records > 0 || ii.fed.failed > 0) {
        ti(`decode probe input: ${ii.fed.differing}/${ii.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ii.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ii.fed.failed ? `; the feed failed on ${ii.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const ui of ii.fed.first) ti(`  ${ui}`)
      }
      for (const Ri of ui.first) {
        const [ii, ui, Ui] = Ri.record;
        ti(`  mismatch part ${Ri.group} r0 ${ii.toString(16)} r1 ${ui.toString(16)} r2 ${Ui.toString(16)} slot ${Ri.slot} (${mi[li(Ui)]}): expected ${Ri.expected.map(xi).join(",")} gpu ${Ri.gpu.map(xi).join(",")}`)
      }
      Ti(`decode probe translations: ${[...ui.translations].map((ii=>{let[ui,Ui]=ii;return`${ui}: ${Ui.map(xi).join(",")}`})).join("; ")}`)
    }

    function Fi(ii) {
      return ii.toString(16)
    }

    function xi(ii) {
      return Number.isInteger(ii) ? String(ii) : ii.toFixed(3)
    }

    function ai(ii) {
      return null !== Yi.N.pendingCheck ? Promise.resolve() : new Promise((ui => {
        let Ui = !1;
        const ei = {
          reason: ii,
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
        Yi.N.pendingCheck = ei;
        const Ri = () => {
            Yi.N.pendingCheck = null;
            try {
              ! function(ii) {
                ti(`draw ranges (${ii.reason}): ${ii.terrainDraws} terrain draws in the frame, the first ${ii.draws.length} here`);
                for (const ui of ii.draws) {
                  const ii = ui.IP.slice(0, 8).map((ii => {
                      let [ui, Ui] = ii;
                      return `${ui}+${Ui}`
                    })).join(" "),
                    Ui = ui.IP.length > 8 ? ` (+${ui.IP.length-8} ranges)` : "";
                  ti(`  ${(0,Yi.X)(ui.program)} ${ui.program.terrain} ${ui.call} ${ii}${Ui} x${ui.instances}${ui.group>=0?` part ${ui.group} chunk ${ui.chunk}`:""} | ${ui.attributes.join(" | ")}`)
                }
              }(ei), oi(ei);
              ei.draws.some((ii => "undefined" !== typeof WebGL2RenderingContext && ii.gl instanceof WebGL2RenderingContext)) || 0 === ei.draws.length ? function(ii) {
                const ui = [],
                  Ui = new Map;
                for (const ei of ii)
                  if ("undefined" !== typeof WebGL2RenderingContext && ei.gl instanceof WebGL2RenderingContext)
                    for (const ii of ei.pages) Ui.set("buf" === ii.kind ? ii.buffer : ii.texture, {
                      page: ii,
                      gl: ei.gl
                    });
                for (const [ei, {
                    page: Ri,
                    gl: Wi
                  }] of Ui) {
                  const ii = Yi._.get(ei);
                  if (!ii) {
                    ui.push(`${Ri.kind}#${(0,Yi.Q)(ei)}: no CPU copy (${Yi.N.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Ri.kind) {
                    ui.push(ci(`buf#${ii.id}`, ii, Hi(Wi, Ri.buffer, 0, ii.bytes.length)));
                    continue
                  }
                  const Ui = Ki(Wi, Ri.texture, ii.width, 0, ii.width * ii.height),
                    mi = 16 === ii.texelBytes ? new Uint8Array(Ui.buffer) : new Uint8Array(new Uint16Array(Ui).buffer);
                  ui.push(ci(`tex#${ii.id} (${16===ii.texelBytes?"records":"light"})`, ii, mi))
                }
                for (const ei of ui) ti(`page readback ${ei}`)
              }(ei.draws) : ti("page readback: none on WebGL1 (no buffer readback)")
            } catch (ii) {
              ti(`check failed: ${String(ii)}`)
            }
            ui()
          },
          Wi = () => {
            if (ei.draws.length > 0 && !Ui) return Ui = !0, void setTimeout(Ri, 0);
            Ui || requestAnimationFrame(Wi)
          };
        requestAnimationFrame(Wi), setTimeout((() => {
          Ui || (Ui = !0, Ri())
        }), 5e3)
      }))
    }
    var Ai = Ui(7853);
    let Mi = !1;
    const bi = new WeakMap,
      Ji = new WeakMap,
      wi = new WeakMap,
      Bi = {
        gl: 0,
        lost: 0
      };
    let Li = {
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
      Ci = {
        buffer: 0,
        texture: 0
      },
      iu = 0;

    function uu(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ii instanceof ArrayBuffer) return new Uint8Array(ii, ui, Ui || void 0);
      if (!ArrayBuffer.isView(ii)) return null;
      const ei = "BYTES_PER_ELEMENT" in ii ? ii.BYTES_PER_ELEMENT : 1,
        Ri = ii.byteOffset + ui * ei,
        Wi = Ui ? Ui * ei : ii.byteLength - ui * ei;
      return new Uint8Array(ii.buffer, Ri, Math.max(0, Wi))
    }

    function Uu(ii, ui) {
      const Ui = function(ii) {
        switch (ii) {
          case Yi.l.ARRAY_BUFFER:
            return Yi.l.ARRAY_BUFFER_BINDING;
          case Yi.l.ELEMENT_ARRAY_BUFFER:
            return Yi.l.ELEMENT_ARRAY_BUFFER_BINDING;
          case Yi.l.COPY_READ_BUFFER:
            return Yi.l.COPY_READ_BUFFER_BINDING;
          case Yi.l.COPY_WRITE_BUFFER:
            return Yi.l.COPY_WRITE_BUFFER_BINDING;
          case Yi.l.UNIFORM_BUFFER:
            return Yi.l.UNIFORM_BUFFER_BINDING;
          case Yi.l.PIXEL_UNPACK_BUFFER:
            return Yi.l.PIXEL_UNPACK_BUFFER_BINDING;
          case Yi.l.TRANSFORM_FEEDBACK_BUFFER:
            return Yi.l.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(ui);
      return Ui ? ii.getParameter(Ui) : null
    }

    function eu(ii) {
      const ui = Yi._.get(ii);
      ui && (Yi.N.shadowBytes -= ui.bytes.length, Yi._.delete(ii))
    }

    function Ru(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      eu(ii), Yi.N.shadowBytes + ui > Yi.H ? Yi.N.uncopied++ : (Yi.N.shadowBytes += ui, Yi._.set(ii, {
        id: (0, Yi.Q)(ii),
        bytes: new Uint8Array(ui),
        width: Ui,
        height: ei,
        texelBytes: Ri,
        missed: 0
      }))
    }

    function Wu(ii, ui) {
      for (const Ui of ["deleteBuffer", "deleteTexture"])(0, Ai.i)(ii, Ui, (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        return Ui[0] && eu(Ui[0]), (0, Ai.f)(ii, this, Ui)
      }));
      (0, Ai.i)(ii, "shaderSource", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        return Ui[0] && "string" === typeof Ui[1] && bi.set(Ui[0], Ui[1]), (0, Ai.f)(ii, this, Ui)
      })), (0, Ai.i)(ii, "attachShader", (ii => function() {
        for (var ui, Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        const Wi = ei[0],
          mi = null !== (ui = Ji.get(Wi)) && void 0 !== ui ? ui : [];
        return mi.push(ei[1]), Ji.set(Wi, mi), (0, Ai.f)(ii, this, ei)
      })), (0, Ai.i)(ii, "linkProgram", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        const Ri = (0, Ai.f)(ii, this, Ui);
        return Yi.N.inProbe || function(ii, ui) {
          var Ui, ei, Ri;
          "undefined" !== typeof HTMLCanvasElement && ii.canvas instanceof HTMLCanvasElement && function(ii) {
            if (Su.has(ii)) return;
            Su.add(ii);
            for (const ui of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ii.addEventListener(ui, (ii => {
              Bi.lost < Ai.d && (Bi.lost++, ti(`${ui}${"statusMessage"in ii?`: ${String(ii.statusMessage)}`:""}`))
            }))
          }(ii.canvas);
          Yi.N.context ??= ii;
          const Wi = null !== (Ui = Ji.get(ui)) && void 0 !== Ui ? Ui : [];
          let mi = "",
            li = "";
          for (const vi of Wi) {
            var Gi;
            const ii = null !== (Gi = bi.get(vi)) && void 0 !== Gi ? Gi : "";
            /\bgl_Position\b/.test(ii) ? mi = ii : li = ii
          }
          const Ii = {
            id: (0, Yi.Q)(ui),
            name: null !== (ei = null === (Ri = Yi.B.exec(mi)) || void 0 === Ri ? void 0 : Ri[1]) && void 0 !== ei ? ei : null,
            gl: ii,
            vertex: mi,
            fragment: li,
            terrain: lu(mi),
            checked: !1,
            firstDraw: !1
          };
          if (wi.set(ui, Ii), Yi.S.push([ui, Ii]), null !== Ii.terrain) {
            const ui = Wi.map((ui => {
              var Ui;
              return null !== (Ui = ii.getShaderInfoLog(ui)) && void 0 !== Ui ? Ui : ""
            })).filter((ii => "" !== ii.trim()));
            ui.length > 0 && Ti(`program ${(0,Yi.X)(Ii)} (${Ii.terrain}) shader logs:\n${qi(ui.join("\n"))}`)
          }
        }(this, Ui[0]), Ri
      })), (0, Ai.i)(ii, "bufferData", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        const Ri = (0, Ai.f)(ii, this, Ui);
        if (!Yi.N.inProbe) {
          const ii = Uu(this, Ui[0]);
          if (ii) {
            var Wi, mi, li;
            const ui = "number" === typeof Ui[1] ? null : uu(Ui[1], null !== (Wi = Ui[3]) && void 0 !== Wi ? Wi : 0, null !== (mi = Ui[4]) && void 0 !== mi ? mi : 0);
            var Gi;
            if (Ru(ii, "number" === typeof Ui[1] ? Ui[1] : null !== (li = null === ui || void 0 === ui ? void 0 : ui.length) && void 0 !== li ? li : 0), ui) null === (Gi = Yi._.get(ii)) || void 0 === Gi || Gi.bytes.set(ui)
          }
        }
        return Ri
      })), (0, Ai.i)(ii, "bufferSubData", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        const Ri = (0, Ai.f)(ii, this, Ui);
        if (!Yi.N.inProbe) {
          var Wi, mi;
          const ii = Uu(this, Ui[0]),
            ui = ii ? Yi._.get(ii) : void 0,
            ei = uu(Ui[2], null !== (Wi = Ui[3]) && void 0 !== Wi ? Wi : 0, null !== (mi = Ui[4]) && void 0 !== mi ? mi : 0);
          if (ui && ei) {
            const ii = Ui[1];
            ui.bytes.set(ei.subarray(0, Math.max(0, ui.bytes.length - ii)), ii), mu("buffer", ui, ii, ei.length)
          }
        }
        return Ri
      })), ui && ((0, Ai.i)(ii, "copyBufferSubData", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        const Ri = (0, Ai.f)(ii, this, Ui);
        if (!Yi.N.inProbe) {
          const [ii, ui, ei, Ri, Wi] = Ui, mi = Uu(this, ii), li = Uu(this, ui), Gi = mi ? Yi._.get(mi) : void 0, Ii = li ? Yi._.get(li) : void 0;
          Ii && (Gi ? Ii.bytes.set(Gi.bytes.slice(ei, ei + Wi), Ri) : Ii.missed++)
        }
        return Ri
      })), (0, Ai.i)(ii, "texStorage2D", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        const Ri = (0, Ai.f)(ii, this, Ui),
          [, , Wi, mi, li] = Ui;
        if (!Yi.N.inProbe && (Wi === Yi.l.RGBA32UI || Wi === Yi.l.RGBA16UI)) {
          const ii = this.getParameter(Yi.l.TEXTURE_BINDING_2D),
            ui = Wi === Yi.l.RGBA32UI ? 16 : 8;
          ii && (Yi.K.set(ii, ui), Ru(ii, mi * li * ui, mi, li, ui))
        }
        return Ri
      })), (0, Ai.i)(ii, "texSubImage2D", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        const Ri = (0, Ai.f)(ii, this, Ui);
        return !Yi.N.inProbe && Ui.length >= 9 && Ui[0] === Yi.l.TEXTURE_2D && 0 === Ui[1] && function(ii, ui) {
          var Ui;
          const ei = ii.getParameter(Yi.l.TEXTURE_BINDING_2D),
            Ri = ei ? Yi._.get(ei) : void 0;
          if (!Ri) return;
          const [, , Wi, mi, li, Gi] = ui;
          let Ii = uu(ui[8], null !== (Ui = ui[9]) && void 0 !== Ui ? Ui : 0);
          if (null === Ii && "number" === typeof ui[8]) {
            const Ui = Uu(ii, Yi.l.PIXEL_UNPACK_BUFFER),
              ei = Ui ? Yi._.get(Ui) : void 0;
            Ii = ei ? ei.bytes.subarray(ui[8]) : null
          }
          if (null === Ii) return void Ri.missed++;
          const vi = ii.getParameter(Yi.l.UNPACK_ROW_LENGTH) || li,
            Si = ii.getParameter(Yi.l.UNPACK_SKIP_ROWS),
            Pi = ii.getParameter(Yi.l.UNPACK_SKIP_PIXELS),
            Di = Ri.texelBytes;
          for (let Zi = 0; Zi < Gi; Zi++) {
            const ii = ((Si + Zi) * vi + Pi) * Di,
              ui = ((mi + Zi) * Ri.width + Wi) * Di;
            Ri.bytes.set(Ii.subarray(ii, ii + li * Di), ui)
          }
          mu("texture", Ri, (mi * Ri.width + Wi) * Di, li * Gi * Di)
        }(this, Ui), Ri
      })), (0, Ai.i)(ii, "copyTexSubImage2D", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        const Ri = Ui[0] === Yi.l.TEXTURE_2D ? this.getParameter(Yi.l.TEXTURE_BINDING_2D) : null,
          Wi = Ri ? Yi._.get(Ri) : void 0;
        return Wi && Wi.missed++, (0, Ai.f)(ii, this, Ui)
      })));
      for (const Ui of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Ai.i)(ii, Ui, (ii => function() {
        for (var ui = arguments.length, ei = new Array(ui), Ri = 0; Ri < ui; Ri++) ei[Ri] = arguments[Ri];
        const Wi = (0, Ai.f)(ii, this, ei);
        return Yi.N.inProbe || Iu(this, Ui, ei), Wi
      }));
      (0, Ai.i)(ii, "getExtension", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        const Ri = (0, Ai.f)(ii, this, Ui);
        return Ri && "object" === typeof Ri && function(ii, ui, Ui) {
          const ei = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(ui in ei) || Ui.bloxdRenderDebug) return;
          Ui.bloxdRenderDebug = !0;
          for (const Ri of ei[ui]) {
            const ui = Ui[Ri];
            "function" === typeof ui && (Ui[Ri] = function() {
              for (var ei = arguments.length, Wi = new Array(ei), mi = 0; mi < ei; mi++) Wi[mi] = arguments[mi];
              const li = (0, Ai.f)(ui, Ui, Wi);
              return Yi.N.inProbe || Iu(ii, Ri, Wi), li
            })
          }
        }(this, Ui[0], Ri), Ri
      }))
    }

    function mu(ii, ui, Ui, ei) {
      Ci[ii] += ei, iu < 32 && ui.bytes.length >= 1 << 20 && (iu++, Ti(`upload ${ii} #${ui.id} +${Ui} ${ei} B`))
    }

    function lu(ii) {
      if (!ii.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ii) || /in uvec3 _p2vs_location0\b/.test(ii) ? "inst" : "tex"
    }

    function Gu(ii, ui, Ui) {
      var ei;
      if (Ui.checked) return;
      Ui.checked = !0;
      const Ri = ii.getProgramParameter(ui, Yi.l.LINK_STATUS),
        Wi = (null !== (ei = ii.getProgramInfoLog(ui)) && void 0 !== ei ? ei : "").trim();
      var mi;
      null === Ui.terrain && Ri || (ti(`program ${(0,Yi.X)(Ui)} ${null!==(mi=Ui.terrain)&&void 0!==mi?mi:"other"} link ${Ri?"ok":"FAILED"}${Wi?`: ${qi(Wi,300)}`:""}`), Wi && Ti(`program ${(0,Yi.X)(Ui)} link log:\n${qi(Wi)}`))
    }

    function Iu(ii, ui, Ui) {
      var ei;
      const Ri = ii.getParameter(Yi.l.CURRENT_PROGRAM),
        Wi = Ri ? wi.get(Ri) : void 0;
      if (!Ri || !Wi) return;
      const mi = null !== (ei = Wi.terrain) && void 0 !== ei ? ei : "other",
        {
          IP: li,
          instances: Gi
        } = function(ii, ui) {
          switch (ii) {
            case "drawArrays":
              return {
                IP: [
                  [ui[1], ui[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                IP: [
                  [ui[1], ui[2]]
                ], instances: ui[3]
              };
            case "drawElements":
              return {
                IP: [
                  [0, ui[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                IP: [
                  [0, ui[1]]
                ], instances: ui[4]
              };
            case "multiDrawArraysWEBGL": {
              const ii = ui[1],
                Ui = ui[3],
                ei = ui[2],
                Ri = ui[4],
                Wi = [];
              for (let mi = 0; mi < ui[5]; mi++) Wi.push([ii[ei + mi], Ui[Ri + mi]]);
              return {
                IP: Wi,
                instances: 1
              }
            }
            default:
              return {
                IP: [], instances: 0
              }
          }
        }(ui, Ui),
        Ii = "inst" === Wi.terrain ? Gi : li.reduce(((ii, ui) => {
          let [, Ui] = ui;
          return ii + Ui
        }), 0) / 6;
      if (Li[mi].draws++, Li[mi].faces += Ii, null === Wi.terrain) return;
      if (Yi.N.context = ii, !Wi.firstDraw) {
        Wi.firstDraw = !0, Gu(ii, Ri, Wi), vu || (vu = !0, ti(function(ii) {
          var ui;
          const Ui = ii.getParameter(Yi.l.DEPTH_FUNC),
            ei = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Ri = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ii && ii.getParameter(Yi.l.DRAW_FRAMEBUFFER_BINDING)) {
            const ui = ii;
            Ri = ui.getFramebufferAttachmentParameter(Yi.l.DRAW_FRAMEBUFFER, Yi.l.DEPTH_ATTACHMENT, Yi.l.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(ui.getFramebufferAttachmentParameter(Yi.l.DRAW_FRAMEBUFFER,Yi.l.DEPTH_ATTACHMENT,Yi.l.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(ui.getFramebufferAttachmentParameter(Yi.l.DRAW_FRAMEBUFFER,Yi.l.DEPTH_ATTACHMENT,Yi.l.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Wi = ii.getParameter(Yi.l.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(ui=ei[Ui])&&void 0!==ui?ui:`0x${Ui.toString(16)}`} clear ${Wi}${516===Ui||518===Ui?" (reverse-Z)":""}, samples ${String(ii.getParameter(Yi.l.SAMPLES))}, ${Ri}`
        }(ii)));
        const Ui = ii.getError();
        Ui !== Yi.l.NO_ERROR && Bi.gl < Ai.d && (Bi.gl++, ti(`GL error 0x${Ui.toString(16)} after program ${(0,Yi.X)(Wi)}'s first terrain draw (${ui})`))
      }
      const vi = Yi.N.pendingCheck;
      null !== vi && (vi.terrainDraws++, vi.draws.length < Ai.e && gi(ii, Ri, Wi, ui, li, Gi))
    }
    let vu = !1;
    const Su = new WeakSet;
    var Pu = Ui(7254),
      Du = Ui(7863);
    const Zu = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Xu = !1;
    const Qu = new WeakSet,
      zu = new WeakMap,
      Yu = new WeakMap,
      du = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let su = 0,
      Ou = !1,
      tu = null,
      Tu = {
        draws: 0,
        faces: 0
      };

    function qu(ii) {
      const ui = globalThis[ii];
      return null === ui || void 0 === ui ? void 0 : ui.prototype
    }

    function hu(ii) {
      return ii && "function" === typeof ii[Symbol.iterator] ? [...ii].sort().join(" ") : ""
    }

    function gu(ii, ui) {
      const Ui = null !== ii && void 0 !== ii ? ii : {},
        ei = null !== ui && void 0 !== ui ? ui : Object.keys(Object.getPrototypeOf(Ui)).concat(Object.keys(Ui));
      return [...new Set(ei)].filter((ii => "number" === typeof Ui[ii])).map((ii => `${ii} ${String(Ui[ii])}`)).join(", ")
    }

    function ru(ii, ui) {
      var Ui;
      const ei = null !== (Ui = ui.vertex) && void 0 !== Ui ? Ui : {};
      if (ei.module && Qu.has(ei.module)) {
        var Ri;
        const Ui = String(null !== (Ri = ei.entryPoint) && void 0 !== Ri ? Ri : "");
        if (Ui.startsWith("vs_packed") && zu.set(ii, Ui), !Ou) {
          var Wi, mi, li, Gi, Ii;
          Ou = !0;
          const ii = null !== (Wi = ui.depthStencil) && void 0 !== Wi ? Wi : {},
            ei = null !== (mi = ui.multisample) && void 0 !== mi ? mi : {},
            Ri = String(null !== (li = ii.depthCompare) && void 0 !== li ? li : "");
          ti(`WebGPU terrain pipeline ${Ui}: depth ${String(null!==(Gi=ii.format)&&void 0!==Gi?Gi:"none")} ${Ri}${Ri.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Ii=ei.count)&&void 0!==Ii?Ii:1)}`)
        }
      }
    }

    function ku(ii) {
      (0, Ai.i)(ii, "setPipeline", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        return Yu.set(this, Ui[0]), (0, Ai.f)(ii, this, Ui)
      }));
      for (const ui of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Ai.i)(ii, ui, (ii => function() {
        const Ui = Yu.get(this),
          ei = Ui ? zu.get(Ui) : void 0;
        for (var Ri = arguments.length, Wi = new Array(Ri), mi = 0; mi < Ri; mi++) Wi[mi] = arguments[mi];
        return void 0 !== ei && ju(ui, ei, Wi), (0, Ai.f)(ii, this, Wi)
      }))
    }

    function ju(ii, ui, Ui) {
      var ei;
      (Tu.draws++, "draw" === ii || "drawIndexed" === ii) && (Tu.faces += Ui[0] * (null !== (ei = Ui[1]) && void 0 !== ei ? ei : 1) / 6);
      if (null !== tu && tu.length < Ai.e) {
        const ei = ("draw" === ii ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ii ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((ui, ei) => {
          const Ri = ii.endsWith("Indirect") ? Ui[1] : Ui[ei];
          return `${ui} ${String(null!==Ri&&void 0!==Ri?Ri:"instances"===ui?1:0)}`
        }));
        tu.push(`  ${ui} ${ii} ${ei.join(" ")}`)
      }
    }

    function nu() {
      if (Xu || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Xu = !0, (0, Ai.i)(qu("GPU"), "requestAdapter", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        return (0, Ai.f)(ii, this, Ui).then((ii => {
          var ui;
          ii ? function(ii) {
            var ui;
            const Ui = null !== (ui = ii.info) && void 0 !== ui ? ui : {};
            ti(`WebGPU adapter ${["vendor","architecture","device","description"].map((ii=>{var ui;return`${ii} "${String(null!==(ui=Ui[ii])&&void 0!==ui?ui:"")}"`})).join(" ")}${ii.isFallbackAdapter?" (fallback)":""}`), ti(`WebGPU adapter features ${hu(ii.features)}`), ti(`WebGPU adapter limits ${gu(ii.limits,Zu)}`), Ti(`WebGPU adapter all limits ${gu(ii.limits,null)}`)
          }(ii) : ti(`WebGPU requestAdapter(${JSON.stringify(null!==(ui=Ui[0])&&void 0!==ui?ui:{})}) gave none`);
          return ii
        }))
      })), (0, Ai.i)(qu("GPUAdapter"), "requestDevice", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        return (0, Ai.f)(ii, this, Ui).then((ii => (function(ii) {
          ti(`WebGPU device features ${hu(ii.features)}`), ti(`WebGPU device limits ${gu(ii.limits,Zu)}`), ii.addEventListener("uncapturederror", (ii => {
            if (du.uncaptured < Ai.d) {
              var ui, Ui, ei;
              du.uncaptured++;
              const Ri = ii.error;
              ti(`WebGPU uncaptured ${null!==(ui=null===Ri||void 0===Ri||null===(Ui=Ri.constructor)||void 0===Ui?void 0:Ui.name)&&void 0!==ui?ui:"error"}: ${qi(String(null!==(ei=null===Ri||void 0===Ri?void 0:Ri.message)&&void 0!==ei?ei:""),600)}`)
            }
          }));
          const ui = ii.lost;
          null === ui || void 0 === ui || ui.then((ii => {
            var ui;
            ti(`WebGPU device lost (${String(ii.reason)}): ${qi(String(null!==(ui=ii.message)&&void 0!==ui?ui:""),600)}`)
          }))
        }(ii), ii)), (ii => {
          throw ti(`WebGPU requestDevice failed: ${String(ii)}`), ii
        }))
      }));
      const ii = qu("GPUDevice");
      (0, Ai.i)(ii, "createShaderModule", (ii => function() {
        for (var ui, Ui, ei = arguments.length, Ri = new Array(ei), Wi = 0; Wi < ei; Wi++) Ri[Wi] = arguments[Wi];
        const mi = (0, Ai.f)(ii, this, Ri);
        return function(ii, ui) {
          const Ui = ui.includes("decodeQuad");
          Ui && Qu.add(ii);
          const ei = ii.getCompilationInfo;
          null === ei || void 0 === ei || ei.call(ii).then((ii => {
            if (0 === ii.messages.length && !Ui) return;
            const ui = {};
            for (const Ui of ii.messages) {
              var ei;
              ui[String(Ui.type)] = (null !== (ei = ui[String(Ui.type)]) && void 0 !== ei ? ei : 0) + 1
            }
            const Ri = ii.messages.map((ii => `${String(ii.type)} ${String(ii.lineNum)}:${String(ii.linePos)} ${String(ii.message)}`)).join("\n");
            du.compile < Ai.d && (du.compile++, ti(`WebGPU ${Ui?"terrain ":""}shader module compiled: ${JSON.stringify(ui)}${Ri?` first: ${qi(Ri.split("\n")[0],300)}`:""}`)), Ri && Ti(`WebGPU shader module messages:\n${qi(Ri)}`)
          }))
        }(mi, String(null !== (ui = (null !== (Ui = Ri[0]) && void 0 !== Ui ? Ui : {}).code) && void 0 !== ui ? ui : "")), mi
      })), (0, Ai.i)(ii, "createRenderPipeline", (ii => function() {
        for (var ui, Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        const Wi = (0, Ai.f)(ii, this, ei);
        return ru(Wi, null !== (ui = ei[0]) && void 0 !== ui ? ui : {}), Wi
      })), (0, Ai.i)(ii, "createRenderPipelineAsync", (ii => function() {
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        return (0, Ai.f)(ii, this, Ui).then((ii => {
          var ui;
          return ru(ii, null !== (ui = Ui[0]) && void 0 !== ui ? ui : {}), ii
        }), (ii => {
          var ui;
          throw function(ii, ui) {
            var Ui, ei, Ri;
            if (du.rejected >= Ai.d) return;
            du.rejected++;
            const {
              reason: Wi,
              message: mi
            } = null !== ui && void 0 !== ui ? ui : {}, li = String(null !== (Ui = (null !== (ei = ii.vertex) && void 0 !== ei ? ei : {}).entryPoint) && void 0 !== Ui ? Ui : "");
            ti(`WebGPU pipeline "${String(null!==(Ri=ii.label)&&void 0!==Ri?Ri:"")}" ${li} rejected (${String(null!==Wi&&void 0!==Wi?Wi:"no reason")}): ${qi(String(null!==mi&&void 0!==mi?mi:ui),600)}`)
          }(null !== (ui = Ui[0]) && void 0 !== ui ? ui : {}, ii), ii
        }))
      })), (0, Ai.i)(qu("GPUCanvasContext"), "configure", (ii => function() {
        for (var ui, Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
        const Wi = null !== (ui = ei[0]) && void 0 !== ui ? ui : {};
        var mi, li;
        su++ < 3 && ti(`WebGPU canvas ${String(Wi.format)} ${String(null!==(mi=Wi.colorSpace)&&void 0!==mi?mi:"srgb")} alpha ${String(null!==(li=Wi.alphaMode)&&void 0!==li?li:"opaque")}`);
        return (0, Ai.f)(ii, this, ei)
      })), ku(qu("GPURenderPassEncoder")), ku(qu("GPURenderBundleEncoder"))
    }
    const Vu = 1e4,
      Hu = 6e4,
      Eu = 5e3,
      fu = 3e3,
      Nu = 100;
    let yu = null,
      Ku = !1,
      cu = {
        ...Pu.e
      },
      ou = !1,
      Fu = null,
      xu = 0,
      au = () => {};
    const Au = new Promise((ii => {
      au = ii
    }));

    function Mu() {
      var ii;
      Ku || (Ku = !0, cu = Object.assign(window.bloxdRenderDebug ??= {
        ...Pu.e
      }, {
        faceCull: "0" === (0, Wi.p)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ii = (0, Wi.p)("adrenoProbe")) && void 0 !== ii ? ii : ""
      }), ti("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Mi || "undefined" === typeof window || (Mi = !0, "undefined" !== typeof WebGL2RenderingContext && Wu(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Wu(WebGLRenderingContext.prototype, !1)), nu(), (0, Wi.e)("renderProbe", (() => {
        Lu("console")
      })), Bu(), setInterval(iU, Eu))
    }

    function bu(ii) {
      var ui, Ui;
      Mu(), yu = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.backend) && void 0 !== ui ? ui : null;
      const ei = `, renderer param ${null!==(Ui=(0,Wi.p)("renderer"))&&void 0!==Ui?Ui:"none"}, faceCull ${"0"===cu.faceCull?"off (whole parts)":"on"}, adrenoProbe ${cu.adrenoProbe||"none"}`;
      ti(`${(0,Du.b)(ii)}${null===ii?"":ei}`)
    }

    function Ju() {
      const ii = performance.now(),
        ui = wu(Au, Vu, Hu).then((ui => Lu(`${Math.round((performance.now()-ii)/1e3)} s after playable${ui?"":", no terrain drawn yet"}`)));
      (0, Ri.c)(ti, (async () => {
        await ui, await Fu
      }))
    }
    async function wu(ii, ui, Ui) {
      const Ri = (0, ei.c)(Ui).then((() => !1));
      return await (0, ei.c)(ui), Promise.race([ii.then((() => !0)), Ri])
    }

    function Bu() {
      requestAnimationFrame((() => {
        xu++, Bu()
      }))
    }

    function pu() {
      var ii, ui, Ui;
      if (ou) return;
      (ou = !0, ti(`renderer caps ${null!==(ii=cu.caps)&&void 0!==ii?ii:"(not noted)"}; terrain fetch ${null!==(ui=cu.fetch)&&void 0!==ui?ui:"(not noted)"}`), cu.adrenoProbe) && ti(`adrenoProbe ${cu.adrenoProbe} asked; in force (storage fetch only): ${null!==(Ui=cu.probe)&&void 0!==Ui?Ui:"(not noted)"}`);
      const ei = Yi.N.context;
      if (ei) {
        for (const ii of function(ii) {
            var ui;
            const Ui = [],
              ei = ii.getExtension("WEBGL_debug_renderer_info"),
              Ri = ei ? ii.getParameter(ei.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Wi = ei ? ii.getParameter(ei.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Ui.push(`GL ${String(ii.getParameter(ii.VERSION))} | ${String(ii.getParameter(ii.SHADING_LANGUAGE_VERSION))} | ${String(ii.getParameter(ii.VENDOR))} / ${String(ii.getParameter(ii.RENDERER))}`), Ui.push(`GL unmasked ${Ri} / ${Wi}`);
            const mi = [
              ["MAX_TEXTURE_SIZE", ii.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ii.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ii.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ii.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ii.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ii.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ii.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ii && mi.push(["MAX_UNIFORM_BLOCK_SIZE", ii.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ii.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ii.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ii.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Ui.push(`GL limits ${mi.map((ui=>{let[Ui,ei]=ui;return`${Ui} ${String(ii.getParameter(ei))}`})).join(", ")}`);
            const li = (ui, Ui) => {
              const ei = ii.getShaderPrecisionFormat(ui, ii.HIGH_FLOAT),
                Ri = ii.getShaderPrecisionFormat(ui, ii.HIGH_INT);
              return `${Ui} highp float ${ei?`${ei.rangeMin}/${ei.rangeMax}/${ei.precision}`:"?"} int ${Ri?`${Ri.rangeMin}/${Ri.rangeMax}/${Ri.precision}`:"?"}`
            };
            Ui.push(`GL precision ${li(ii.VERTEX_SHADER,"VS")}, ${li(ii.FRAGMENT_SHADER,"FS")}`);
            const Gi = ii.getContextAttributes();
            return Ui.push(`GL context ${JSON.stringify(Gi)} drawingBuffer ${ii.drawingBufferWidth}x${ii.drawingBufferHeight}${"drawingBufferFormat"in ii?` format 0x${Number(ii.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ii?` ${String(ii.drawingBufferColorSpace)}`:""}`), Ui.push(`GL extensions ${(null!==(ui=ii.getSupportedExtensions())&&void 0!==ui?ui:[]).join(" ")}`), Ui
          }(ei)) ti(ii);
        ! function() {
          if (!Yi.N.context) return;
          let ii = 0,
            ui = 0;
          for (const [Ui, ei] of Yi.S) !ei.gl.isContextLost() && ei.gl.isProgram(Ui) && (ui++, Gu(ei.gl, Ui, ei), null !== ei.terrain && ii++);
          ti(`programs: ${ui} live of ${Yi.S.length} linked, ${ii} packed terrain; CPU page copies ${Math.round(Yi.N.shadowBytes/1048576)} MiB (${Yi.N.uncopied} over budget)`)
        }()
      }
    }

    function Lu(ii) {
      return Fu ??= async function(ii) {
        pu(), "webgpu" === yu ? (Cu(), "1" === cu.slotCheck && ti("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), cu.slotCheck = "1", await
          function(ii) {
            if (null !== tu) return Promise.resolve();
            const ui = [];
            return tu = ui, new Promise((Ui => {
              setTimeout((() => {
                tu = null, ti(`WebGPU draw ranges (${ii}): ${ui.length} terrain draws recorded in a second (first ${Ai.e}; bundles replay without new ones)`);
                for (const ii of ui) ti(ii);
                Ui()
              }), 1e3)
            }))
          }(ii), await async function() {
            if (await (0, Pu.h)(cu, "slotCheck", ["1"], fu, Nu), "1" === cu.slotCheck) return void ti(`slot check: no answer in ${fu} ms (only the storage fetch has one; a later answer logs on its own)`);
            Cu()
          }()) : await ai(ii);
        ti(`check (${ii}) done: bloxdDebug.save() downloads it all`)
      }(ii).catch((ui => {
        ti(`check (${ii}) failed: ${String(ui)}`)
      })).finally((() => {
        Fu = null
      })), Fu
    }

    function Cu() {
      void 0 !== cu.slotCheck && "1" !== cu.slotCheck && (ti(cu.slotCheck), delete cu.slotCheck)
    }

    function iU() {
      const ii = ii => xu ? (ii / xu).toFixed(1) : "0",
        ui = function() {
          const ii = Tu;
          return Tu = {
            draws: 0,
            faces: 0
          }, ii
        }(),
        Ui = function() {
          const ii = Li;
          return Li = {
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
          }, ii
        }(),
        ei = function() {
          const ii = Ci;
          return Ci = {
            buffer: 0,
            texture: 0
          }, ii
        }();
      Cu(), ("webgpu" === yu ? ui.draws : Ui.inst.draws + Ui.tex.draws) > 0 && au();
      const Ri = "webgpu" === yu ? [`terrain ${ii(ui.draws)} draws ${ii(ui.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ii => Ui[ii].draws > 0)).map((ui => `${ui} ${ii(Ui[ui].draws)} draws ${ii(Ui[ui].faces)} faces a frame`));
      ti(`${xu} frames: ${Ri.join(", ")||"no draws"}; uploaded ${Math.round(ei.buffer/1024)} KiB to buffers, ${Math.round(ei.texture/1024)} KiB to data textures`), xu = 0
    }
  },
  7845: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => Qi,
      F: () => mi,
      H: () => Zi,
      K: () => si,
      N: () => Oi,
      Q: () => qi,
      S: () => Yi,
      U: () => Wi,
      X: () => zi,
      _: () => di,
      b: () => Gi,
      e: () => Ii,
      h: () => vi,
      l: () => ei,
      m: () => Xi,
      o: () => li,
      r: () => Si,
      u: () => Pi,
      v: () => Ri,
      z: () => Di
    });
    const ei = {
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
      Ri = "_vs2fs_location0";

    function Wi(ii) {
      return ii.replace(`\nvec3 ${Ri} = vec3(0);\n`, `\nout vec3 ${Ri};\n`)
    }
    const mi = 0,
      li = 4,
      Gi = 6,
      Ii = [0, 1, 2, 0, 2, 3],
      vi = 2048,
      Si = 4,
      Pi = 256,
      Di = 64,
      Zi = 268435456,
      Xi = 65536,
      Qi = /^#version [^\n]*\/\/ program (\S+)$/m;

    function zi(ii) {
      return null === ii.name ? `#${ii.id}` : `#${ii.id} ${ii.name}`
    }
    const Yi = [],
      di = new WeakMap,
      si = new WeakMap,
      Oi = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let ti = 1;
    const Ti = new WeakMap;

    function qi(ii) {
      if (null === ii) return 0;
      let ui = Ti.get(ii);
      return void 0 === ui && (ui = ti++, Ti.set(ii, ui)), ui
    }
  },
  7853: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      e: () => Wi,
      f: () => mi,
      i: () => li
    });
    var ei = Ui(7858);
    const Ri = 20,
      Wi = 24,
      mi = Reflect.apply;

    function li(ii, ui, Ui) {
      if (!ii) return;
      const Ri = ii[ui];
      if ("function" === typeof Ri) {
        const Wi = Ui(Ri);
        ii[ui] = Wi, (0, ei.i)(Wi, Ri)
      }
    }
  },
  7863: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(6235);

    function Ri(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, ei.f)();
      if (null === ii) return "backend: none picked (no renderer build)";
      const Ri = ii.adapter ? `${ii.adapter.vendor}/${ii.adapter.architecture}` : "none",
        Wi = null !== (ui = ii.featureLevel) && void 0 !== ui ? ui : ii.adapter ? "core" : "none",
        mi = null === Ui ? "" : `, android_compat_webgpu_v1 ${Ui}`;
      return `backend ${ii.backend}: reason ${ii.reason}, source ${ii.source}, adapter ${Ri}, featureLevel ${Wi}${mi}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);